import { defineConfig } from 'vite'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { VitePWA } from 'vite-plugin-pwa'
import { execSync } from 'child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import electron from 'vite-plugin-electron'
import { notBundle, esmShim } from 'vite-plugin-electron/plugin'

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'))

let buildHash = 'unknown'
try {
  buildHash = execSync('git rev-parse --short HEAD').toString().trim()
} catch {
  // Keep the fallback hash when Git metadata is unavailable.
}

export default defineConfig(({ mode }) => {
  const isElectron = mode === 'electron' || mode === 'electron-build'
  // Keep app defaults on China; Playwright CI can point only its dev proxy at Global.
  const apiTarget = process.env.API_TARGET || 'https://physics-api-cn.turtlesim.com'
  const staticTarget = process.env.STATIC_TARGET || 'https://physics-static-cn.turtlesim.com'

  let portalChunks = new Set<string>()
  let shellFile = ''
  let shellIntegrity = ''

  return {
    base: './',
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
      __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
      __BUILD_HASH__: JSON.stringify(buildHash),
      ...(isElectron ? { __ELECTRON__: 'true' } : {}),
    },
    plugins: [
      vueJsx(),
      {
        name: 'plweb:offline-shell',
        apply: 'build',
        generateBundle: {
          order: 'post',
          handler(_, bundle) {
            if (isElectron) return
            // Pin the final HTML to the same release as its chunks, even when the
            // mutable index and the worker arrive via different proxy caches.
            const html = bundle['index.html']
            if (html?.type !== 'asset') throw new Error('Missing portal HTML')
            const hash = createHash('sha256').update(html.source).digest()
            shellFile = `pwa-shell-${hash.toString('hex')}.html`
            shellIntegrity = `sha256-${hash.toString('base64')}`
            this.emitFile({ type: 'asset', fileName: shellFile, source: html.source })

            // Follow static imports from the app and its own lazy routes. A vendor's
            // optional dynamic imports (e.g. individual diagrams) must not gate install.
            const required = new Set<string>()
            function include(file: string) {
              const chunk = bundle[file]
              if (chunk?.type !== 'chunk' || required.has(file)) return
              required.add(file)
              chunk.imports.forEach(include)
            }
            for (const chunk of Object.values(bundle)) {
              if (chunk.type !== 'chunk') continue
              const source = chunk.facadeModuleId?.replaceAll('\\', '/')
              if (
                chunk.isEntry ||
                (source?.includes('/src/') && !source.includes('/node_modules/'))
              ) {
                include(chunk.fileName)
              }
            }
            portalChunks = required
          },
        },
      },
      VitePWA({
        disable: isElectron,
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'autoUpdate',
        injectRegister: null,
        devOptions: {
          enabled: false,
        },

        manifest: {
          name: 'plweb2',
          short_name: 'plweb',
          description: 'Physics Lab Web - Online community',
          theme_color: '#3397e9',
          background_color: '#ffffff',
          display: 'standalone',
          start_url: '.',
          icons: [
            {
              src: 'assets/icons/logo-192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any maskable',
            },
            {
              src: 'assets/icons/logo-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable',
            },
          ],
          screenshots: [
            {
              src: 'assets/mobile.png',
              sizes: '818x1339',
              type: 'image/png',
            },
            {
              src: 'assets/desktop.png',
              sizes: '1033x698',
              type: 'image/png',
              form_factor: 'wide',
            },
          ],
        },

        injectManifest: {
          globPatterns: [
            'pwa-shell-*.html',
            'assets/**/*.{js,css,wasm}',
            'assets/user/default-avatar.png',
            'assets/messages/Experiment-Default.png',
          ],
          // Public images do not carry a content hash in their filename.
          dontCacheBustURLsMatching: /^assets\/.+-[\w-]{8}\.(js|css|wasm)$/,
          manifestTransforms: [
            (entries) => {
              const shell = entries.find((entry) => entry.url === shellFile)
              if (!shell || !portalChunks.size) throw new Error('Incomplete portal precache')
              shell.integrity = shellIntegrity
              return {
                manifest: entries.filter(
                  ({ url }) => !url.endsWith('.js') || portalChunks.has(url),
                ),
              }
            },
          ],
        },
      }),
      // The Electron plugin is enabled in development and packaged-build modes.
      ...(isElectron
        ? [
            electron([
              {
                entry: { main: 'electron/main/index.ts' },
                vite: {
                  plugins: [notBundle(), esmShim()],
                },
              },
              {
                vite: {
                  build: {
                    outDir: 'dist-electron',
                    rollupOptions: {
                      input: 'electron/preload/index.ts',
                      output: {
                        format: 'cjs',
                        entryFileNames: 'preload.mjs',
                      },
                    },
                  },
                  plugins: [notBundle()],
                },
                onstart(args) {
                  args.reload()
                },
              },
            ]),
          ]
        : []),
    ],
    resolve: {
      alias: {
        '@popup': '/src/services/popup',
        '@api': '/src/services/api',
        '@storage': '/src/services/storage',
        '@services': '/src/services',
        '@components': '/src/components',
        '@views': '/src/views',
        '@i18n': '/src/i18n',
      },
    },
    server: {
      host: '0.0.0.0',
      port: pkg.config.devPort,
      strictPort: true,
      watch: {
        ignored: ['**/out/**', '**/dist_electron/**'],
      },
      proxy: {
        '/static': {
          target: staticTarget,
          changeOrigin: true,
          rewrite: (path) => {
            return path.replace('/static', '')
          },
          headers: {
            Referer: 'https://www.turtlesim.com/',
          },
          secure: false, // Do not verify the proxy target's TLS certificate.
        },
        '/api': {
          target: apiTarget,
          changeOrigin: true,
          rewrite: (path) => {
            console.log(path.replace('/api', ''))
            return path.replace('/api', '')
          },
          headers: {
            Referer: 'https://www.turtlesim.com/',
          },
        },
      },
    },
    // Vite preview has a separate host allowlist for *.monkeycode-ai.online deployments.
    preview: {
      allowedHosts: ['.monkeycode-ai.online'],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes('highlight.js')) {
              return 'highlightjs'
            }
          },
        },
      },
    },
  }
})
