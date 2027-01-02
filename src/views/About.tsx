import { computed, defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import sysConfig from '../config/system.config'
import styles from './About.module.css'
import scene from './rainy-night.html?raw'

// The template only uses placeholders in text nodes and double-quoted attributes.
function escapeText(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

export default defineComponent({
  name: 'About',
  setup() {
    const { t } = useI18n()
    // Keep the standalone canvas document in the lazy route's offline bundle.
    const srcdoc = computed(() =>
      scene.replace(/\{\{(\w+)\}\}/g, (_, key: string) =>
        escapeText(key === 'lang' ? document.documentElement.lang : t(`about.${key}`)),
      ),
    )

    return () => (
      <main class={styles.page}>
        <iframe
          class={styles.scene}
          title={t('about.title')}
          sandbox="allow-scripts"
          srcdoc={srcdoc.value}
          data-testid="about-scene"
        />
        <a
          class={styles.version}
          href={sysConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="about-version"
        >
          plweb2 v{sysConfig.version} ({sysConfig.buildHash}) <span aria-hidden="true">↗</span>
        </a>
      </main>
    )
  },
})
