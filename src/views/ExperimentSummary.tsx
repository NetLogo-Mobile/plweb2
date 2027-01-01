import {
  computed,
  defineComponent,
  onActivated,
  onDeactivated,
  onMounted,
  onUnmounted,
  ref,
  resolveDirective,
  withDirectives,
  type VNode,
} from 'vue'
import { NButton, NInput, NTabPane, NTabs } from 'naive-ui'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getRouteCategory } from '../router/category'
import { canEditSummary } from '@services/editor/cloudWorks'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { removeToken } from '@services/utils.ts'
import Tag from '../components/utils/TagLarger.tsx'
import MessageList from '../components/messages/MessageList.tsx'
import parse from '@services/pltxt2htm/advancedParser'
import parseInline from '@services/pltxt2htm/commonParser'
import showUserCard from '@popup/userProfileDialog.ts'
import postComment from '@services/postComment.ts'
import { copyText, getCoverUrl, getUserUrl, getPath } from '@services/utils.ts'
import BiLayout from '../layout/BiLayout.tsx'
import '../layout/BiLayout.css'
import showActionSheet from '@popup/actionSheet.ts'
import { showMessage } from '@popup/naiveui'
import storageManager from '@storage/index.ts'
import Emitter from '@services/eventEmitter.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import type { Category, CommentResult, Summary } from '@services/../pl-serve-type-main/type/main'
import styles from './ExperimentSummary.module.css'

export default defineComponent({
  name: 'ExperimentSummary',
  // eslint-disable-next-line max-lines-per-function
  setup() {
    const comment = ref('')
    const isLoading = ref(false)
    // This value is watched to refresh the comment list.
    const upDate = ref(1)
    const replyID = ref('')
    const selectedTab = ref('Intro')
    const nickname = ref<HTMLElement | null>(null)
    const route = useRoute()
    const router = useRouter()
    const initialRoutePath = route.fullPath
    const routeId = route.params.id
    const summaryId = Array.isArray(routeId) ? routeId[0] || '' : routeId || ''
    const summaryCategory = getRouteCategory(route, 'Experiment')
    const isActive = ref(true)
    const { t, locale } = useI18n()
    const returnImagePath = ref(getPath('/@base/assets/library/Navigation-Return.png'))
    const defaultAvatarUrl = getPath('/@base/assets/user/default-avatar.png')
    const routeCategory = computed(() => summaryCategory)

    function isCurrentSummary() {
      return isActive.value && route.fullPath === initialRoutePath
    }
    let awaitingLogin = false
    let fetchingSummary = false
    const summaryLoaded = ref(false)
    const summaryUnavailable = ref(false)

    const data = ref<Summary>({
      $type: 'Quantum.Models.Contents.Summary, Quantum Models',
      Type: 0,
      ContentID: '642cf37a494746375aae306a',
      Coauthors: [],
      Description: ['Loading...'],
      LocalizedDescription: null,
      Tags: ['C-Loading'],
      Visits: 0,
      Stars: 0,
      Supports: 0,
      Remixes: 0,
      Comments: 0,
      Price: 0,
      Popularity: 0,
      ID: '',
      Category: 'Discussion',
      Subject: 'Loading...',
      LocalizedSubject: null,
      Image: 0,
      ImageRegion: 0,
      Version: 0,
      Language: 'Chinese',
      UpdateDate: 0,
      Visibility: 0,
      SortingDate: 0,
      CreationDate: 0,
      Multilingual: false,
      User: {
        ID: '0',
        Nickname: 'Loading...',
        Signature: 'Loading...',
        Avatar: 0,
        AvatarRegion: 0,
        Decoration: 0,
        Verification: 'Banned',
      },
    })

    const defaultCoverUrl = getPath('/@base/assets/messages/Experiment-Default.png')
    const coverUrl = ref(defaultCoverUrl)
    const avatarUrl = ref(defaultAvatarUrl)
    const avatarLoaded = ref(false)
    const richTextDirective = resolveDirective('richText')!

    const descriptionSource = computed(() => {
      const description = data.value.Description as Summary['Description'] | string | undefined
      return Array.isArray(description) ? description.join('\n') : description || ''
    })

    const descriptionWordCount = computed(() => countReadableWords(descriptionSource.value))
    const canEdit = computed(() => canEditSummary(data.value))
    const tagCategory = computed(() => data.value.Category ?? routeCategory.value)
    const isDiscussion = computed(() => tagCategory.value === 'Discussion')
    const contentIntroLabel = computed(() =>
      isDiscussion.value ? t('expeSummary.introTab') : t('expeSummary.intro'),
    )
    const contentActionLabel = computed(() =>
      isDiscussion.value ? t('expeSummary.readContent') : t('expeSummary.enterExp'),
    )

    function countReadableWords(source: string): number {
      const plainText = source
        .replace(/```[\s\S]*?```/gu, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/gu, ' ')
        .replace(/\[([^\]]*)\]\([^)]*\)/gu, ' $1 ')
        .replace(/<[^>]+>/gu, ' ')
        .replace(/`([^`]*)`/gu, ' $1 ')
        .replace(/[#>*_~|=\-]+/gu, ' ')
      const readableUnits = plainText.match(
        /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]|[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu,
      )
      return readableUnits?.reduce((count) => count + 1, 0) ?? 0
    }

    function goToEditor() {
      router.push(`/e/${routeCategory.value}/${summaryId}?sidebar=0`)
    }

    function handleAvatarError() {
      if (avatarUrl.value !== defaultAvatarUrl) {
        avatarUrl.value = defaultAvatarUrl
        avatarLoaded.value = false
        return
      }
      avatarLoaded.value = true
    }

    async function fetchSummary() {
      if (fetchingSummary || !summaryId || !isCurrentSummary()) return
      fetchingSummary = true
      try {
        const res = await getData('/Contents/GetSummary', {
          ContentID: summaryId,
          Category: summaryCategory,
        })
        if (!isCurrentSummary()) {
          awaitingLogin = true
          return
        }
        if (res.Status !== 200) {
          showApiError(res, fetchSummary)
          // Login-required is a handled gate, not an API error.
          if (isLoginRequired(res)) {
            awaitingLogin = true
            data.value = {
              ...data.value,
              Subject: '',
              Description: [],
              Tags: [],
              User: { ...data.value.User, Nickname: '', Signature: '' },
            }
            return
          }
          summaryUnavailable.value = true
          const _req = removeToken({
            ContentID: summaryId,
            Category: summaryCategory,
          })
          const _res = removeToken(res)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/GetSummary',
            res.Status,
            _res,
            _req,
          )
          console.error(`/Contents/GetSummary returned ${res.Status}`, _res)
          return
        }
        if (!res.Data) {
          summaryUnavailable.value = true
          return
        }
        awaitingLogin = false
        summaryUnavailable.value = false
        data.value = res.Data
        summaryLoaded.value = true
        avatarUrl.value = getUserUrl(data.value.User) || defaultAvatarUrl
        avatarLoaded.value = false
        await fetch(getCoverUrl(res.Data), {
          referrerPolicy: 'no-referrer',
          mode: 'no-cors',
        })
        if (!isCurrentSummary()) {
          awaitingLogin = true
          return
        }
        coverUrl.value = getCoverUrl(res.Data)
      } catch (error) {
        if (isCurrentSummary()) summaryUnavailable.value = true
        console.error('Failed to load experiment summary', error)
      } finally {
        fetchingSummary = false
      }
    }

    function handleUserLogin() {
      if (!awaitingLogin || !isCurrentSummary() || !isLoggedIn()) return
      void fetchSummary()
    }

    Emitter.on('userLogin', handleUserLogin)
    onUnmounted(() => Emitter.off('userLogin', handleUserLogin))

    onDeactivated(() => {
      isActive.value = false
    })
    onActivated(() => {
      isActive.value = true
      if (awaitingLogin) handleUserLogin()
    })

    onMounted(() => {
      void fetchSummary()
    })

    function handleMsgClick(item: CommentResult) {
      replyID.value = item.UserID
      comment.value = `${t('ui.messages.replyToUser')}@${item.Nickname}: `
    }

    async function handleEnter() {
      await postComment(
        comment,
        isLoading,
        routeCategory.value as Category,
        summaryId,
        replyID,
        upDate,
      )
    }

    function goBack() {
      window.history.back()
    }

    function openPhysicsContent() {
      const category = routeCategory.value.toLowerCase()
      const contentType = category === 'experiment' ? 'experiment' : 'discussion'
      const target = `physics://chinese/${contentType}/${summaryId}`
      const message =
        locale.value === 'Chinese'
          ? '将尝试打开物理实验室应用；若未安装，请取消并留在网页端阅读详情。是否继续？'
          : 'This will try to open the Physics Lab app. If it is not installed, cancel and read the detail page here. Continue?'
      selectedTab.value = 'Intro'
      if (!window.confirm(message)) return
      window.location.href = target
    }

    function goToExperiment() {
      if (!summaryLoaded.value && !summaryUnavailable.value) return
      if (summaryLoaded.value) {
        const query = {
          category: routeCategory.value,
          id: summaryId,
          title: data.value.Subject || '',
        }
        if (data.value.Type === 0) {
          void router.push({ name: 'CircuitLab', query })
          return
        }
        if (data.value.Type === 4) {
          void router.push({ name: 'ElectromagnetismLab', query })
          return
        }
        if (data.value.Type === 3) {
          showMessage('info', t('expeSummary.unsupportedExperiment'), { duration: 2000 })
          return
        }
      }
      if (!summaryLoaded.value) {
        showMessage('info', t('ui.messages.openLinkFailed'), { duration: 2000 })
        return
      }
      openPhysicsContent()
    }

    async function copy(text: string) {
      const ok = await copyText(text)
      if (ok) {
        showMessage('info', t('ui.messages.copySuccess'), { duration: 1000 })
      } else {
        showMessage('error', t('ui.messages.copyFailed'), { duration: 2000 })
      }
    }

    // eslint-disable-next-line max-lines-per-function, complexity
    async function handleCoverChange(event: Event) {
      try {
        const target = event.target as HTMLInputElement | null
        const file = target?.files?.[0]
        if (!file) return
        const summaryRes = await getData('/Contents/GetSummary', {
          ContentID: summaryId,
          Category: routeCategory.value,
        })
        if (summaryRes.Status !== 200) {
          showApiError(summaryRes, async () => {
            return getData('/Contents/GetSummary', {
              ContentID: summaryId,
              Category: routeCategory.value,
            })
          })
          if (isLoginRequired(summaryRes)) return
          const _req = removeToken({
            ContentID: summaryId,
            Category: routeCategory.value,
          })
          const _res = removeToken(summaryRes)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/GetSummary',
            summaryRes.Status,
            _res,
            _req,
          )
          console.error(`/Contents/GetSummary returned ${summaryRes.Status}`, _res)
          return
        }
        const summary = summaryRes.Data
        if (!summary) return
        const imageIndex = (summary.Image || 0) + 1
        const confirmRes = await getData('/Contents/ConfirmExperiment', {
          Category: routeCategory.value,
          SummaryID: summaryId,
          Image: imageIndex,
          Extension: '.png',
        })
        if (confirmRes.Status !== 200) {
          if (isLoginRequired(confirmRes)) {
            Emitter.emit('loginRequired')
            return
          }
          showApiError(confirmRes, async () => {
            return getData('/Contents/ConfirmExperiment', {
              Category: routeCategory.value,
              SummaryID: summaryId,
              Image: imageIndex,
              Extension: '.png',
            })
          })
          const _req = removeToken({
            Category: routeCategory.value,
            SummaryID: summaryId,
            Image: imageIndex,
            Extension: '.png',
          })
          const _res = removeToken(confirmRes)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/ConfirmExperiment',
            confirmRes.Status,
            _res,
            _req,
          )
          console.error(`/Contents/ConfirmExperiment returned ${confirmRes.Status}`, _res)
          return
        }
        const submitRes = await getData('/Contents/SubmitExperiment', {
          Request: {
            FileSize: 0 - Math.abs(file.size),
            Extension: '.jpg',
          },
          Summary: summary,
        })
        if (submitRes.Status !== 200) {
          if (isLoginRequired(submitRes)) {
            Emitter.emit('loginRequired')
            return
          }
          showApiError(submitRes, async () => {
            return getData('/Contents/SubmitExperiment', {
              Request: {
                FileSize: 0 - Math.abs(file.size),
                Extension: '.jpg',
              },
              Summary: summary,
            })
          })
          const _req = removeToken({
            Request: {
              FileSize: 0 - Math.abs(file.size),
              Extension: '.jpg',
            },
            Summary: summary,
          })
          const _res = removeToken(submitRes)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/SubmitExperiment',
            submitRes.Status,
            _res,
            _req,
          )
          console.error(`/Contents/SubmitExperiment returned ${submitRes.Status}`, _res)
          return
        }
        try {
          const form = new FormData()
          form.append('authorization', submitRes.Data?.Token?.Authorization || '')
          form.append('policy', submitRes.Data?.Token?.Policy || '')
          form.append('file', file, 'cover.jpg')
          await fetch('https://v0.api.upyun.com/qphysics', {
            method: 'POST',
            body: form,
          })
          const confirmRes2 = await getData('/Contents/ConfirmExperiment', {
            Category: routeCategory.value,
            SummaryID: summaryId,
            Image: imageIndex,
            Extension: '.png',
          })
          if (confirmRes2.Status !== 200) {
            if (isLoginRequired(confirmRes2)) {
              Emitter.emit('loginRequired')
              return
            }
            showApiError(confirmRes2, async () => {
              return getData('/Contents/ConfirmExperiment', {
                Category: routeCategory.value,
                SummaryID: summaryId,
                Image: imageIndex,
                Extension: '.png',
              })
            })
            const _req = removeToken({
              Category: routeCategory.value,
              SummaryID: summaryId,
              Image: imageIndex,
              Extension: '.png',
            })
            const _res = removeToken(confirmRes2)
            window.$ErrorLogger.captureApiError(
              'POST',
              '/Contents/ConfirmExperiment',
              confirmRes2.Status,
              _res,
              _req,
            )
            console.error(`/Contents/ConfirmExperiment returned ${confirmRes2.Status}`, _res)
            return
          }
        } catch (_upErr) {
          showMessage('error', t('ui.messages.uploadFailed'), {
            duration: 2000,
          })
          return
        }
        showMessage('success', t('ui.messages.uploadSuccess'), {
          duration: 2000,
        })
        setTimeout(async () => {
          const refreshed = await getData('/Contents/GetSummary', {
            ContentID: summaryId,
            Category: routeCategory.value,
          })
          if (refreshed.Status !== 200) {
            showApiError(refreshed, async () => {
              return getData('/Contents/GetSummary', {
                ContentID: summaryId,
                Category: routeCategory.value,
              })
            })
            if (isLoginRequired(refreshed)) return
            const _req = removeToken({
              ContentID: summaryId,
              Category: routeCategory.value,
            })
            const _res = removeToken(refreshed)
            window.$ErrorLogger.captureApiError(
              'POST',
              '/Contents/GetSummary',
              refreshed.Status,
              _res,
              _req,
            )
            console.error(`/Contents/GetSummary returned ${refreshed.Status}`, _res)
            return
          }
          coverUrl.value = getCoverUrl(refreshed.Data as Summary)
        }, 800)
      } catch (_err) {
        showMessage('error', t('ui.messages.changeCoverFailed'), {
          duration: 2000,
        })
      }
    }

    function changeCover() {
      try {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = 'image/*'
        input.onchange = handleCoverChange
        input.click()
      } catch (_error) {
        showMessage('error', t('errors.unknownError'), {
          duration: 2000,
        })
      }
    }

    function copySubject() {
      const list: { label: string }[] = [
        { label: t('expeSummary.copyID') },
        { label: t('expeSummary.copyInternalLink') },
        { label: t('expeSummary.copyExternalLink') },
      ]
      if (data.value.User.ID === storageManager.getObj('userInfo')?.value?.ID) {
        list.push({ label: t('expeSummary.changeCover') })
      }
      if (canEdit.value) {
        list.push({ label: t('expeSummary.editWork') })
      }
      showActionSheet(list, (idx) => {
        const action = list[idx]?.label
        if (action === t('expeSummary.copyID')) {
          void copy(data.value.ID)
        } else if (action === t('expeSummary.copyInternalLink')) {
          void copy(
            `<${routeCategory.value.toLowerCase()}=${summaryId}>${data.value.Subject}</${routeCategory.value.toLowerCase()}>`,
          )
        } else if (action === t('expeSummary.copyExternalLink')) {
          void copy(`<external=${window.location.href}>${data.value.Subject}[web]</external>`)
        } else if (action === t('expeSummary.changeCover')) {
          changeCover()
        } else if (action === t('expeSummary.editWork')) {
          goToEditor()
        }
      })
    }

    onActivated(() => {
      window.$Logger.logPageView({
        pageLink: `/${routeCategory.value}/${summaryId}/`,
        timeStamp: Date.now(),
      })
    })

    function richText(element: VNode, content: () => Promise<string>): VNode {
      return withDirectives(element, [[richTextDirective, content]])
    }

    function renderLeft() {
      return (
        <div
          ref={nickname}
          class={[styles.cover, 'cover']}
          style={{
            backgroundImage: `url(${coverUrl.value}), url(${defaultCoverUrl})`,
          }}
        >
          <div>
            <img src={returnImagePath.value} class={[styles.return, 'return']} onClick={goBack} />
            {richText(<div class={[styles.title, 'title']} onClick={copySubject} />, () =>
              parseInline(data.value.Subject || ''),
            )}
            <div class={[styles.tagContainer, 'tagContainer']}>
              {routeCategory.value && (
                <Tag
                  tag={`C-${routeCategory.value}`}
                  style="color: aquamarine; font-weight: bold"
                  category={tagCategory.value}
                />
              )}
              {data.value.Tags.filter((tag) => !!tag).map((tag, index) => (
                <Tag key={index} tag={tag} category={tagCategory.value} />
              ))}
            </div>
          </div>
          <div style={{ marginTop: 'auto' }} class="coverBottom">
            <div class="btns" style={{ display: 'flex', justifyContent: 'space-around' }}>
              <NButton
                type="info"
                strong
                round
                class={[styles.enter, 'enter']}
                disabled={!summaryLoaded.value && !summaryUnavailable.value}
                onClick={goToExperiment}
              >
                {contentActionLabel.value}
              </NButton>
            </div>
          </div>
        </div>
      )
    }

    // eslint-disable-next-line max-lines-per-function
    function renderRight() {
      return (
        <div class={[styles.context, 'context']}>
          <NTabs
            value={selectedTab.value}
            justifyContent="space-evenly"
            type="line"
            onUpdate:value={(value: string) => {
              selectedTab.value = value
            }}
          >
            <NTabPane name="Intro" tab={t('expeSummary.introTab')}>
              <div class={[styles.gray, 'gray']}>
                <div
                  style={{
                    display: 'flex',
                    height: '60px',
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    margin: '5px',
                  }}
                  onClick={() => showUserCard(data.value.User.ID)}
                >
                  <div
                    style={{
                      margin: 'auto 10px',
                      height: '90%',
                      aspectRatio: '1',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      background: '#e8e8e8',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={avatarUrl.value}
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        transition: 'opacity 0.25s',
                        opacity: avatarLoaded.value ? 1 : 0,
                      }}
                      onLoad={() => {
                        avatarLoaded.value = true
                      }}
                      onError={handleAvatarError}
                    />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <p
                      style={{
                        color: '#007bff',
                        margin: '2% 0 2% 0',
                        width: '100%',
                        fontSize: '16px',
                      }}
                    >
                      {data.value.User.Nickname}
                    </p>
                    {richText(<p style={{ color: 'gray', margin: '0%', width: '100%' }} />, () =>
                      parseInline(data.value.User.Signature),
                    )}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: '3%',
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    padding: '10px',
                    margin: '5px',
                  }}
                >
                  <h3
                    style={{
                      color: '#007bff',
                      textAlign: 'left',
                      marginTop: '2px',
                      marginBottom: '2px',
                    }}
                  >
                    {contentIntroLabel.value}
                  </h3>
                  {richText(<div class={[styles.intro, 'intro']} />, () =>
                    parse(descriptionSource.value, {
                      project: data.value.Subject ?? '',
                      visitorId: storageManager.getObj('userInfo')?.value?.ID ?? '',
                      authorId: data.value.User.ID,
                      coauthorIds: data.value.Coauthors.map((user) => user.ID),
                    }),
                  )}
                  <div class={[styles['word-count'], 'word-count']}>
                    {t('expeSummary.wordCount', { count: descriptionWordCount.value })}
                  </div>
                </div>
              </div>
            </NTabPane>
            <NTabPane name="Comment" tab={`${t('expeSummary.comments')}(${data.value.Comments})`}>
              <div class="right-bottom-container">
                <div class="message-wrapper">
                  {summaryId && (
                    <MessageList
                      ID={summaryId}
                      Category={routeCategory.value}
                      upDate={upDate.value}
                      onMsgClick={handleMsgClick}
                    />
                  )}
                </div>
                <div class={[styles.sendComment, 'sendComment']}>
                  <NInput
                    value={comment.value}
                    style="text-align: left"
                    type="text"
                    placeholder={t('comments.placeholder')}
                    showCount
                    maxlength={400}
                    loading={isLoading.value}
                    disabled={isLoading.value}
                    onUpdate:value={(value: string) => {
                      comment.value = value
                    }}
                    onKeyup={(event: KeyboardEvent) => {
                      if (event.key === 'Enter') void handleEnter()
                    }}
                  />
                </div>
              </div>
            </NTabPane>
          </NTabs>
        </div>
      )
    }

    return () => <BiLayout v-slots={{ left: renderLeft, right: renderRight }} />
  },
})
