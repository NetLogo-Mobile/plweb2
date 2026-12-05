import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import type { Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import storageManager from '@storage/index'
import sysConfig from '../config/system.config'
import styles from './About.module.css'

type TypingStep =
  | { text: string; action: 'type' }
  | { text: string; action: 'backspace' }
  | { text: string; action: 'wait'; duration: number }

type Translate = ReturnType<typeof useI18n>['t']

function createTimerManager() {
  const timeoutIds = new Set<ReturnType<typeof setTimeout>>()
  const intervalIds = new Set<ReturnType<typeof setInterval>>()

  return {
    scheduleTimeout(callback: () => void, delay: number) {
      const timeoutId = setTimeout(() => {
        timeoutIds.delete(timeoutId)
        callback()
      }, delay)
      timeoutIds.add(timeoutId)
    },
    scheduleInterval(callback: () => void, delay: number) {
      const intervalId = setInterval(callback, delay)
      intervalIds.add(intervalId)
      return intervalId
    },
    clearInterval(intervalId: ReturnType<typeof setInterval>) {
      clearInterval(intervalId)
      intervalIds.delete(intervalId)
    },
    clearAll() {
      for (const timeoutId of timeoutIds) clearTimeout(timeoutId)
      for (const intervalId of intervalIds) clearInterval(intervalId)
      timeoutIds.clear()
      intervalIds.clear()
    },
  }
}

function buildTypingQueue(t: Translate): TypingStep[] {
  const typingPhrases = [
    'about.type1',
    'about.type2',
    'about.type3',
    'about.type4',
    'about.type5',
    'about.type6',
    'about.type7',
    'about.type8',
  ]
  const queue: TypingStep[] = []
  for (const key of typingPhrases) {
    const text = t(key)
    const isBoom = key === 'about.type6'
    queue.push({ text, action: 'type' })
    queue.push({ text, action: 'wait', duration: isBoom ? 12000 : 800 })
    queue.push({ text, action: 'backspace' })
  }
  return queue
}

function startTypingEffect(
  typedText: Ref<string>,
  t: Translate,
  timers: ReturnType<typeof createTimerManager>,
  callback: () => void,
) {
  const typingQueue = buildTypingQueue(t)
  let step = 0

  function executeNext() {
    if (step >= typingQueue.length) {
      callback()
      return
    }

    const current = typingQueue[step]!
    if (current.action === 'type') {
      let i = 0
      const intervalId = timers.scheduleInterval(() => {
        typedText.value += current.text[i]!
        i++
        if (i >= current.text.length) {
          timers.clearInterval(intervalId)
          step++
          timers.scheduleTimeout(executeNext, 200)
        }
      }, 60)
    } else if (current.action === 'backspace') {
      let text = typedText.value
      const intervalId = timers.scheduleInterval(() => {
        text = text.substring(0, text.length - 1)
        typedText.value = text
        if (text.length === 0) {
          timers.clearInterval(intervalId)
          step++
          timers.scheduleTimeout(executeNext, 300)
        }
      }, 30)
    } else {
      timers.scheduleTimeout(() => {
        step++
        executeNext()
      }, current.duration)
    }
  }

  executeNext()
}

interface AboutViewState {
  stageRef: Ref<HTMLDivElement | null>
  charContainerRef: Ref<HTMLDivElement | null>
  searchBarRef: Ref<HTMLDivElement | null>
  searchLogoPlaceholderRef: Ref<HTMLDivElement | null>
  banknoteCardRef: Ref<HTMLDivElement | null>
  typedText: string
  searchActive: boolean
  banknoteShow: boolean
  sloganShow: boolean
  userId: string | undefined
  slogans: [string, string, string]
  openGithubLink: () => void
}

function renderBulbWatermark() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      <path
        d="M 28 46 A 22 22 0 1 1 72 46"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M 28 54 C 28 65, 38 71, 38 75"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M 72 54 C 72 65, 62 71, 62 75"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M 18 50 L 37 50 L 42 38 L 47 62 L 52 28 L 57 58 L 62 50 L 82 50"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      <path
        d="M 38 75 C 38 75, 50 77, 62 75"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M 39 81 C 39 81, 50 83, 61 81"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M 43 87 C 43 87, 50 89, 57 87"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  )
}

function renderAboutView({
  stageRef,
  charContainerRef,
  searchBarRef,
  searchLogoPlaceholderRef,
  banknoteCardRef,
  typedText,
  searchActive,
  banknoteShow,
  sloganShow,
  userId,
  slogans,
  openGithubLink,
}: AboutViewState) {
  return (
    <div id="stage" ref={stageRef} class={styles.stage}>
      {/* Dots that morph into the logo. */}
      <div
        id="charContainer"
        ref={charContainerRef}
        class={[styles['character-container'], styles.bouncing]}
      >
        <div id="dot1" class={[styles['dot-wrapper'], styles.dot1]}>
          <div class={styles['inner-dot']}></div>
        </div>
        <div id="dot2" class={[styles['dot-wrapper'], styles.dot2]}>
          <div class={styles['inner-dot']}></div>
        </div>
        <div id="dot3" class={[styles['dot-wrapper'], styles.dot3]}>
          <div class={styles['inner-dot']}></div>
        </div>
        <div id="dot4" class={[styles['dot-wrapper'], styles.dot4]}>
          <div class={styles['inner-dot']}></div>
        </div>
        <div id="dot5" class={[styles['dot-wrapper'], styles.dot5]}>
          <div class={styles['inner-dot']}></div>
        </div>
      </div>

      {/* Search animation with a typed phrase. */}
      <div
        id="searchBar"
        ref={searchBarRef}
        class={[styles['search-bar'], searchActive ? styles.active : '']}
      >
        <div
          id="searchLogoPlaceholder"
          ref={searchLogoPlaceholderRef}
          class={styles['search-logo']}
        ></div>
        <div class={styles['search-input-container']}>
          <span id="typed-text" class={styles['typed-text']}>
            {typedText}
          </span>
          <div class={styles.cursor}></div>
        </div>
        <svg class={styles['search-icon']} viewBox="0 0 24 24" onClick={openGithubLink}>
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
        </svg>
      </div>

      {/* Version card revealed after the typing sequence. */}
      <div
        id="banknoteCard"
        ref={banknoteCardRef}
        class={[styles['banknote-card'], banknoteShow ? styles.show : '']}
      >
        <div class={styles['card-header']}>
          <div class={styles.denom}>plweb2</div>
          <div class={styles['card-meta']}>
            <div onClick={openGithubLink}>hosted by netlogo-mobile</div>
          </div>
        </div>
        <div class={styles['card-bg-geometric']}></div>
        <div class={styles['bulb-watermark']}>{renderBulbWatermark()}</div>
        <div class={styles['card-footer']}>
          <div class={styles.serial}>No. {userId}</div>
          <div class={styles['card-brand']}>
            v{sysConfig.version} ({sysConfig.buildHash})
          </div>
        </div>
      </div>

      {/* Slogan revealed alongside the version card. */}
      <div id="sloganText" class={[styles.slogan, sloganShow ? styles.show : '']}>
        <span>{slogans[0]}</span> <span>{slogans[1]}</span>
        <span>{slogans[2]}</span>
      </div>
    </div>
  )
}

export default defineComponent({
  name: 'About',
  setup() {
    const { t } = useI18n()
    const userId = storageManager.getObj('userInfo').value?.ID
    const timers = createTimerManager()
    const stageRef = ref<HTMLDivElement | null>(null)
    const charContainerRef = ref<HTMLDivElement | null>(null)
    const searchBarRef = ref<HTMLDivElement | null>(null)
    const searchLogoPlaceholderRef = ref<HTMLDivElement | null>(null)
    const banknoteCardRef = ref<HTMLDivElement | null>(null)
    const typedText = ref('')
    const searchActive = ref(false)
    const banknoteShow = ref(false)
    const sloganShow = ref(false)

    function openGithubLink() {
      window.open(sysConfig.links.github, '_blank')
    }

    function showCardAndSlogan() {
      timers.scheduleTimeout(() => {
        const stage = stageRef.value
        if (stage) stage.classList.add(styles['stage-up']!)
        banknoteShow.value = true
        sloganShow.value = true
        timers.scheduleTimeout(() => {
          searchActive.value = false
        }, 200)
      }, 500)
    }

    function startTyping() {
      startTypingEffect(typedText, t, timers, showCardAndSlogan)
    }

    function startAnimation() {
      const charContainer = charContainerRef.value
      if (charContainer) charContainer.classList.remove(styles.bouncing!)
      if (charContainer) charContainer.classList.add(styles.morphing!)
    }

    function moveLogoIntoSearchBar() {
      const charContainer = charContainerRef.value
      const searchLogoPlaceholder = searchLogoPlaceholderRef.value
      if (searchLogoPlaceholder && charContainer) {
        searchLogoPlaceholder.appendChild(charContainer)
      }
      searchActive.value = true
    }

    onMounted(() => {
      timers.scheduleTimeout(startAnimation, 2500)
      timers.scheduleTimeout(moveLogoIntoSearchBar, 4200)
      timers.scheduleTimeout(startTyping, 5200)
    })

    onUnmounted(timers.clearAll)

    return () =>
      renderAboutView({
        stageRef,
        charContainerRef,
        searchBarRef,
        searchLogoPlaceholderRef,
        banknoteCardRef,
        typedText: typedText.value,
        searchActive: searchActive.value,
        banknoteShow: banknoteShow.value,
        sloganShow: sloganShow.value,
        userId,
        slogans: [t('about.slogan1'), t('about.slogan2'), t('about.slogan3')],
        openGithubLink,
      })
  },
})
