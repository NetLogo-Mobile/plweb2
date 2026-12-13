import { defineComponent, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import storageManager from '@services/storage'
import { isLoggedIn } from '@services/session.ts'
import { getUserUrl } from '@services/utils'
import Emitter from '@services/eventEmitter'
import styles from './My.module.css'

const queryPath = (query: Record<string, unknown>) => {
  const bytes = new TextEncoder().encode(JSON.stringify(query))
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('')
  return `/l/${btoa(binary).replace(/\//g, 'DEVIDER')}`
}

export default defineComponent({
  name: 'My',
  setup() {
    const { t } = useI18n()
    const user = ref(isLoggedIn() ? storageManager.getObj('userInfo').value : null)

    function refreshUser() {
      user.value = isLoggedIn() ? storageManager.getObj('userInfo').value : null
    }

    Emitter.on('userLogin', refreshUser)
    Emitter.on('userLogout', refreshUser)
    onUnmounted(() => {
      Emitter.off('userLogin', refreshUser)
      Emitter.off('userLogout', refreshUser)
    })

    return () => {
      const cards = [
        { title: t('my.favorites'), query: { Special: 'Favorite', Category: 'Experiment' } },
        {
          title: t('my.supportedDiscussions'),
          query: { Special: 'Support', Category: 'Discussion' },
        },
      ]

      return (
        <>
          <Header>
            <h1>{t('my.title')}</h1>
          </Header>
          <main class={styles.page}>
            {user.value && (
              <RouterLink class={styles.profile} to={`/u/${user.value.ID}`}>
                <img src={getUserUrl(user.value)} alt="" />
                <span>
                  <strong>{user.value.Nickname}</strong>
                  <small>{user.value.Signature || t('user.noSignature')}</small>
                </span>
                <span class={styles.arrow} aria-hidden="true">
                  ›
                </span>
              </RouterLink>
            )}
            <section class={styles.card}>
              <div class={styles.cardHeading}>
                <h2>{t('my.localExperiments')}</h2>
                <span>{t('my.bridgePending')}</span>
              </div>
              <p>{t('my.localExperimentsEmpty')}</p>
            </section>
            {cards.map((card) => (
              <section key={card.title} class={styles.card}>
                <RouterLink
                  class={styles.cardHeading}
                  to={queryPath({ Languages: [], Tags: [], ...card.query })}
                >
                  <h2>{card.title}</h2>
                  <span>{t('worklist.more')}</span>
                </RouterLink>
                <RouterLink
                  class={styles.openLink}
                  to={queryPath({ Languages: [], Tags: [], ...card.query })}
                >
                  {t('my.openList')} <span aria-hidden="true">›</span>
                </RouterLink>
              </section>
            ))}
          </main>
          <Footer />
        </>
      )
    }
  },
})
