import { defineComponent, onActivated, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import storageManager from '@services/storage'
import { isLoggedIn } from '@services/session.ts'
import { EncodeAPITargetLink } from '@services/utils'
import Emitter from '@services/eventEmitter'
import WorksList from '../components/projects/wortList.tsx'
import type { ExperimentQuery } from '@services/../pl-serve-type-main/type/main'
import styles from './My.module.css'

export default defineComponent({
  name: 'My',
  setup() {
    const { t } = useI18n()
    const user = ref(isLoggedIn() ? storageManager.getObj('userInfo').value : null)

    function refreshUser() {
      user.value = isLoggedIn() ? storageManager.getObj('userInfo').value : null
    }

    onActivated(refreshUser)
    Emitter.on('userLogin', refreshUser)
    Emitter.on('userLogout', refreshUser)
    onUnmounted(() => {
      Emitter.off('userLogin', refreshUser)
      Emitter.off('userLogout', refreshUser)
    })

    return () => {
      const sections: {
        title: string
        targetLink: string
        query: Partial<ExperimentQuery>
      }[] = user.value
        ? [
            {
              title: t('my.experiments'),
              targetLink: `experiment://UserID/${user.value.ID}`,
              query: { Tags: null, UserID: user.value.ID, Category: 'Experiment' },
            },
            {
              title: t('my.discussions'),
              targetLink: `discussion://UserID/${user.value.ID}`,
              query: { Tags: null, UserID: user.value.ID, Category: 'Discussion' },
            },
            {
              title: t('my.supportedExperiments'),
              targetLink: 'experiment://Special/Support',
              query: { Tags: null, Special: 'Support', Category: 'Experiment' },
            },
            {
              title: t('my.supportedDiscussions'),
              targetLink: 'discussion://Special/Support',
              query: { Tags: null, Special: 'Support', Category: 'Discussion' },
            },
            {
              title: t('my.favorites'),
              targetLink: 'experiment://Special/Favorite',
              query: { Tags: null, Special: 'Favorite', Category: 'Experiment' },
            },
          ]
        : []

      return (
        <>
          <Header>
            <h1>{t('my.title')}</h1>
          </Header>
          <main class={styles.page}>
            <section class={[styles.card, styles.localCard]}>
              <div class={styles.cardHeading}>
                <h2>{t('my.localExperiments')}</h2>
                <span>{t('my.bridgePending')}</span>
              </div>
              <p>{t('my.localExperimentsEmpty')}</p>
            </section>
            {sections.map((section) => {
              const link = `/l/${EncodeAPITargetLink(section.targetLink)}`
              return (
                <section
                  key={`${user.value?.ID}:${section.targetLink}`}
                  class={[styles.card, styles.listCard]}
                >
                  <RouterLink class={styles.cardHeading} to={link}>
                    <h2>{section.title}</h2>
                    <span>{t('my.openList')}</span>
                  </RouterLink>
                  <div class={styles.listBody}>
                    <WorksList row={1} q={section.query} preview />
                  </div>
                </section>
              )
            })}
          </main>
          <Footer />
        </>
      )
    }
  },
})
