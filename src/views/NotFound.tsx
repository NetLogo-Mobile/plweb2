import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { getPath } from '@services/utils'

export default defineComponent({
  name: 'NotFound',
  setup() {
    const { t } = useI18n()

    return () => (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>{t('notfound.title')}</h1>
        <img src={getPath('/@base/assets/messages/Message-Default.png')} />
      </div>
    )
  },
})
