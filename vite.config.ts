import { defineConfig } from 'vite'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { VitePWA } from 'vite-plugin-pwa'
import { execSync } from 'child_process'
import { readFileSync } from 'fs'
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
  // Dev proxy targets default to the China region; override with env vars to test the
  // Global (US) region locally without editing this file.
  const apiTarget = process.env.API_TARGET || 'https://physics-api-cn.turtlesim.com'
  const staticTarget = process.env.STATIC_TARGET || 'https://physics-static-cn.turtlesim.com'

  return {
    base: './',
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
      __BUILD_HASH__: JSON.stringify(buildHash),
      ...(isElectron ? { __ELECTRON__: 'true' } : {}),
    },
    plugins: [
      vueJsx(),
      VitePWA({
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
          // Include wasm so the rich-text parser remains available when the app is offline.
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,webp,wasm}'],
          globIgnores: ['assets/icons/logo-192.png', 'assets/icons/logo-512.png'],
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



