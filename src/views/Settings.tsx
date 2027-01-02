import { defineComponent, onActivated, reactive } from 'vue'
import { NInput, NSelect } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import { settingsConfig as sharedSettingsConfig } from '../config/user.config'
import sysConfig from '../config/system.config'
import storageManager from '../services/storage'
import i18n from '@i18n/index'
import { getPath } from '@services/utils'
import styles from './Settings.module.css'

type SettingsItem = {
  key: string
  type: 'link' | 'toggle' | 'button' | 'input'
  value?: string
  options?: Array<{ label: string; value: string }>
  callBack?: (value?: string) => void
}

type SettingsSection = {
  title: string
  items: SettingsItem[]
}

type SettingsHandlers = {
  selectChange: (item: SettingsItem, newValue: string) => void
  inputChange: (item: SettingsItem, newValue: string) => void
  toggleChange: (item: SettingsItem, event: Event) => void
  buttonClick: (item: SettingsItem) => void
  goBack: () => void
}

type SettingsTranslator = ReturnType<typeof useI18n>['t']

function renderSettingsPage(
  settingsConfig: SettingsSection[],
  t: SettingsTranslator,
  handlers: SettingsHandlers,
) {
  return (
    <div class={styles['settings-wrapper']}>
      <div class={styles['settings-container']}>
        <div class={styles['settings-header']}>
          <img
            src={getPath('/@base/assets/library/Navigation-Return.png')}
            alt="back"
            class={styles['back-icon']}
            onClick={handlers.goBack}
          />
          <h1 class={styles['page-title']}>{t('settings.settings')}</h1>
        </div>

        <div class={styles['settings-content']}>
          {settingsConfig.map((section) => (
            <div key={section.title} class={styles['settings-section']}>
              <h2 class={styles['section-title']}>{t(`settings.${section.title}`)}</h2>
              <div class={styles['section-items']}>
                {section.items.map((item) => (
                  <div key={item.key} class={styles['setting-item']}>
                    <span class={styles['item-label']}>{t(`settings.${item.key}`)}</span>

                    {item.type === 'link' ? (
                      <div class={styles['item-control']}>
                        <NSelect
                          options={item.options}
                          size="small"
                          value={item.value as string}
                          style={{ width: '150px' }}
                          onUpdate:value={(newValue) =>
                            handlers.selectChange(item, newValue as string)
                          }
                        />
                      </div>
                    ) : item.type === 'input' ? (
                      <div class={styles['item-control']}>
                        <NInput
                          value={(item.value as string) || ''}
                          size="small"
                          clearable
                          style={{ width: '250px' }}
                          onUpdate:value={(newValue) => handlers.inputChange(item, newValue)}
                        />
                      </div>
                    ) : item.type === 'toggle' ? (
                      <label class={styles['toggle-wrapper']}>
                        <input
                          type="checkbox"
                          checked={item.value === 'on'}
                          onChange={(event) => handlers.toggleChange(item, event)}
                        />
                        <span class={styles['toggle-slider']} />
                      </label>
                    ) : item.type === 'button' ? (
                      <button
                        class={styles['export-button']}
                        onClick={() => handlers.buttonClick(item)}
                      >
                        {t(`settings.${item.key}`)}
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div class={styles['settings-footer']}>
          <span class={styles['version-info']}>
            v{sysConfig.version} · {sysConfig.buildDate} ({sysConfig.buildHash})
          </span>
        </div>
      </div>
    </div>
  )
}

export default defineComponent({
  name: 'Settings',
  setup() {
    const { t } = useI18n()
    const settingsConfig = reactive(sharedSettingsConfig as SettingsSection[])

    const savedValues = storageManager.getObj('userConfig')?.value || {}
    settingsConfig.forEach((section) => {
      section.items.forEach((item) => {
        const savedValue = savedValues[item.key]
        if (item.type !== 'button' && typeof savedValue === 'string') {
          item.value = savedValue
        }
      })
    })

    if (savedValues.language) {
      i18n.global.locale.value = savedValues.language as typeof i18n.global.locale.value
    }

    function saveSettings() {
      const currentConfig = storageManager.getObj('userConfig')?.value || {}
      const saveData: Record<string, string | boolean | undefined> = {
        ...currentConfig,
      }
      settingsConfig.forEach((section) => {
        section.items.forEach((item) => {
          if (item.type !== 'button') {
            saveData[item.key] = item.value
          }
        })
      })
      storageManager.setObj('userConfig', saveData)
    }

    function handleSelectChange(item: SettingsItem, newValue: string) {
      item.value = newValue
      saveSettings()
      if (item.callBack) {
        item.callBack(newValue)
      }
    }

    function handleToggleChange(item: SettingsItem, event: Event) {
      const target = event.target as HTMLInputElement
      item.value = target.checked ? 'on' : 'off'
      saveSettings()
      if (item.callBack) {
        item.callBack(target.checked ? 'on' : 'off')
      }
    }

    function handleInputChange(item: SettingsItem, newValue: string) {
      item.value = newValue
      saveSettings()
      if (item.callBack) {
        item.callBack(newValue)
      }
    }

    function handleButtonClick(item: SettingsItem) {
      if (item.callBack) {
        item.callBack()
      }
    }

    function goBack() {
      window.history.back()
    }

    onActivated(() => {
      if (window.$Logger) {
        window.$Logger.logPageView({
          pageLink: '/s',
          timeStamp: Date.now(),
        })
      }
    })

    const handlers: SettingsHandlers = {
      selectChange: handleSelectChange,
      inputChange: handleInputChange,
      toggleChange: handleToggleChange,
      buttonClick: handleButtonClick,
      goBack,
    }

    return () => renderSettingsPage(settingsConfig, t, handlers)
  },
})
