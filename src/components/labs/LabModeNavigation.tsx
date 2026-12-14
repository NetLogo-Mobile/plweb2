import { defineComponent } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import styles from './LabModeNavigation.module.css'

type LabMode = 'circuit' | 'electromagnetism'

export default defineComponent({
  name: 'LabModeNavigation',
  props: {
    active: { type: String, required: true },
  },
  setup(props) {
    const { t } = useI18n()

    function linkClass(mode: LabMode) {
      return [styles.link, props.active === mode && styles.active]
    }

    return () => (
      <nav
        class={styles.navigation}
        aria-label={t('circuitLab.modeNavigation')}
        data-testid="lab-mode-navigation"
      >
        <RouterLink
          to="/lab"
          class={linkClass('circuit')}
          aria-label={t('circuitLab.title')}
          aria-current={props.active === 'circuit' ? 'page' : undefined}
          title={t('circuitLab.title')}
        >
          {t('circuitLab.circuitMode')}
        </RouterLink>
        <RouterLink
          to="/lab/electromagnetism"
          class={linkClass('electromagnetism')}
          aria-label={t('circuitLab.electromagnetismTitle')}
          aria-current={props.active === 'electromagnetism' ? 'page' : undefined}
          title={t('circuitLab.electromagnetismTitle')}
        >
          {t('circuitLab.electromagnetismMode')}
        </RouterLink>
      </nav>
    )
  },
})
