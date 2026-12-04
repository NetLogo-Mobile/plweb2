import {
  computed,
  defineComponent,
  h,
  onActivated,
  onMounted,
  onUnmounted,
  reactive,
  ref,
  watch,
} from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import { MdEditor, type ToolbarNames } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'
import { NButton, NInput, NModal, NSpin, NTag } from 'naive-ui'
import { showMessage } from '@popup/naiveui'
import showActionSheet from '@popup/actionSheet'
import type { Category } from '@services/../pl-serve-type-main/type/main'
import { checkLogin, getCoverUrl, getPath } from '@services/utils'
import parse from '@services/pltxt2htm/advancedParser'
import storageManager from '@storage/index'
import {
  fetchEditableWork,
  fetchEditableWorks,
  getCurrentUserId,
  loadWorkDetail,
  publishEditorWork,
  type CategoryCursor,
  type EditorWork,
} from '@services/editor/cloudWorks'
import getTagName from '@i18n/getTagName'
import { getRouteCategory } from '../router/category'
import styles from './Editor.module.css'

export default defineComponent({
  name: 'Editor',
  setup() {
    const route = useRoute()
    const { t, locale } = useI18n()

    const hideWorkSidebar = computed(() => route.query.sidebar === '0')
    const activeTab = ref<Category>('Discussion')

    const worksByCategory = reactive<Record<string, EditorWork[]>>({
      Discussion: [],
      Experiment: [],
    })
    const cursorsByCategory = reactive<Record<string, CategoryCursor[]>>({
      Discussion: [{ category: 'Discussion' as Category }],
      Experiment: [{ category: 'Experiment' as Category }],
    })
    const hasMoreByCategory = reactive<Record<string, boolean>>({
      Discussion: true,
      Experiment: true,
    })
    const loadingMoreByCategory = reactive<Record<string, boolean>>({
      Discussion: false,
      Experiment: false,
    })

    const selectedId = ref('')
    const loading = ref(true)
    const saving = ref(false)
    const detailLoading = ref(false)
    const editSubject = ref('')
    const editMarkdown = ref('')
    const searchKeyword = ref('')
    const isLoggedIn = ref(checkLogin(false))
    const showSidebar = ref(false)
    const coverUrl = ref('')
    const defaultCover = getPath('/@base/assets/messages/Experiment-Default.png')

    const tagModalVisible = ref(false)
    const editTags = ref<string[]>([])
    const newTag = ref('')

    const PAGE_SIZE = 20

    const isMobile = ref(window.innerWidth < 768)
    const isLandscape = ref(
      window.innerWidth >= 768 || (window.matchMedia?.('(orientation: landscape)').matches ?? true),
    )

    function updateViewState() {
      isMobile.value = window.innerWidth < 768
      isLandscape.value = isMobile.value
        ? (window.matchMedia?.('(orientation: landscape)').matches ?? true)
        : true
    }

    const showPreview = computed(() => !isMobile.value)

    const toolbarPortrait: ToolbarNames[] = [
      'bold',
      'italic',
      'underline',
      'code',
      'link',
      'fullscreen',
      'previewOnly',
    ]
    const toolbarLandscape: ToolbarNames[] = [
      'bold',
      'italic',
      'underline',
      'strikeThrough',
      'title',
      'unorderedList',
      'orderedList',
      'code',
      'link',
      'fullscreen',
      'preview',
      'previewOnly',
    ]

    const toolbars = computed(() => (isLandscape.value ? toolbarLandscape : toolbarPortrait))

    const editorLocale = computed(() => {
      const map: Record<string, string> = {
        Chinese: 'zh-CN',
        English: 'en-US',
        German: 'de-DE',
        Japanese: 'ja-JP',
        French: 'fr-FR',
      }
      return map[locale.value] || 'zh-CN'
    })

    const allWorks = computed(() => [
      ...(worksByCategory.Discussion ?? []),
      ...(worksByCategory.Experiment ?? []),
    ])

    const selectedWork = computed(
      () => allWorks.value.find((work) => work.id === selectedId.value) || null,
    )

    const dirty = computed(() => {
      const work = selectedWork.value
      return !!work && (work.subject !== editSubject.value || work.markdown !== editMarkdown.value)
    })

    const currentTabWorks = computed(() => {
      const kw = searchKeyword.value.trim().toLowerCase()
      const items = worksByCategory[activeTab.value] || []
      if (!kw) return items
      return items.filter((work) => work.subject.toLowerCase().includes(kw))
    })

    function toggleSidebar() {
      showSidebar.value = !showSidebar.value
    }

    function goBack() {
      window.history.back()
    }

    function applyWork(work: EditorWork) {
      editSubject.value = work.subject
      editMarkdown.value = work.markdown
      coverUrl.value = work.rawSummary ? getCoverUrl(work.rawSummary) : defaultCover
    }

    function getWorkMeta(work: EditorWork) {
      return work.tags.map((tag) => (tag.startsWith('Type-') ? '' : getTagName(tag))).join(' ')
    }

    let selectTicket = 0

    async function selectWork(id: string) {
      if (id === selectedId.value) return
      selectedId.value = id

      const work = allWorks.value.find((w) => w.id === id)
      if (!work) return

      const ticket = ++selectTicket
      history.replaceState(null, '', `#/e/${work.category}/${work.id}`)

      showSidebar.value = false
      detailLoading.value = true

      try {
        const updated = await loadWorkDetail(work)
        if (ticket !== selectTicket) return
        const cat = updated.category
        const idx = worksByCategory[cat]!.findIndex((w) => w.id === updated.id)
        if (idx >= 0) {
          worksByCategory[cat]![idx] = updated
        }
      } catch (error) {
        if (ticket === selectTicket) {
          showMessage('error', (error as Error).message, { duration: 4000 })
        }
        detailLoading.value = false
        return
      }
      applyWork(selectedWork.value!)
      detailLoading.value = false
    }

    async function loadCategory(category: Category) {
      const result = await fetchEditableWorks(cursorsByCategory[category]!, PAGE_SIZE)
      cursorsByCategory[category] = result.cursors
      worksByCategory[category] = result.works
      hasMoreByCategory[category] = result.hasMore
    }

    async function loadWorks() {
      if (!checkLogin(true)) {
        isLoggedIn.value = false
        return
      }
      isLoggedIn.value = true
      loading.value = true
      try {
        await Promise.all([loadCategory('Discussion'), loadCategory('Experiment')])
        const firstWork = allWorks.value[0]
        if (firstWork) {
          selectWork(firstWork.id)
        } else {
          selectedId.value = ''
        }
      } catch (error) {
        showMessage('error', (error as Error).message, { duration: 4000 })
      } finally {
        loading.value = false
      }
    }

    async function loadMoreWorks(category: Category) {
      const key = category
      if (loadingMoreByCategory[key] || !hasMoreByCategory[key]) return
      loadingMoreByCategory[key] = true
      try {
        const result = await fetchEditableWorks(cursorsByCategory[key]!, PAGE_SIZE)
        cursorsByCategory[key] = result.cursors
        worksByCategory[key]!.push(...result.works)
        hasMoreByCategory[key] = result.hasMore
      } catch (error) {
        showMessage('error', (error as Error).message, { duration: 4000 })
      } finally {
        loadingMoreByCategory[key] = false
      }
    }

    function buildPreviewContext(work: EditorWork | null) {
      return {
        project: editSubject.value,
        visitorId: storageManager.getObj('userInfo').value?.ID || getCurrentUserId(),
        authorId: work?.rawSummary?.User?.ID || '',
        coauthorIds: work?.rawSummary?.Coauthors?.map((user) => user.ID) || [],
      }
    }

    const PreviewRenderer = defineComponent({
      name: 'CustomPreview',
      props: {
        id: String,
        class: String,
      },
      setup(props) {
        const html = ref('')
        let ticket = 0

        watch(
          [editMarkdown, editSubject, selectedId],
          async () => {
            const cur = ++ticket
            try {
              const result = await parse(
                editMarkdown.value,
                buildPreviewContext(selectedWork.value),
              )
              if (cur !== ticket) return
              html.value = result || `<p class="empty-preview">${t('mdEditor.emptyPreview')}</p>`
            } catch (error) {
              if (cur !== ticket) return
              html.value = `<p class="preview-error">${(error as Error).message}</p>`
            }
          },
          { immediate: true },
        )

        return () => h('div', { id: props.id, class: props.class, innerHTML: html.value })
      },
    })

    async function saveCurrentWork() {
      const work = selectedWork.value
      if (!work) return
      saving.value = true
      try {
        const result = await publishEditorWork(work, editMarkdown.value, editSubject.value)
        const cat = result.updatedWork.category
        const idx = worksByCategory[cat]!.findIndex((w) => w.id === result.updatedWork.id)
        if (idx >= 0) {
          worksByCategory[cat]![idx] = result.updatedWork
        }
        showMessage('success', t('mdEditor.saveSuccess'), { duration: 2500 })
      } catch (error) {
        showMessage('error', (error as Error).message, { duration: 5000 })
      } finally {
        saving.value = false
      }
    }

    function handleUploadImg(_files: File[], _callback: (urls: string[]) => void) {
      showMessage('info', t('mdEditor.uploadImgHint'), { duration: 3000 })
    }

    function onWorkContextMenu(_event: MouseEvent, work: EditorWork) {
      showActionSheet([{ label: t('mdEditor.editTags') }], (idx) => {
        if (idx === 0) {
          openTagEditor(work)
        }
      })
    }

    function openTagEditor(work: EditorWork) {
      editTags.value = [...work.tags]
      newTag.value = ''
      tagModalVisible.value = true
    }

    function addTag() {
      const tag = newTag.value.trim()
      if (tag && !editTags.value.includes(tag)) {
        editTags.value.push(tag)
      }
      newTag.value = ''
    }

    async function updateTags() {
      const work = selectedWork.value
      if (!work) return
      const cat = work.category
      const idx = worksByCategory[cat]!.findIndex((w) => w.id === work.id)
      if (idx < 0) return

      const updatedRaw = { ...work.rawSummary!, Tags: [...editTags.value] }
      worksByCategory[cat]![idx] = {
        ...worksByCategory[cat]![idx]!,
        tags: [...editTags.value],
        rawSummary: updatedRaw,
      }

      try {
        await publishEditorWork(
          { ...work, rawSummary: updatedRaw },
          editMarkdown.value,
          editSubject.value,
        )
        showMessage('success', t('mdEditor.saveSuccess'), { duration: 2000 })
      } catch (error) {
        showMessage('error', (error as Error).message, { duration: 5000 })
      }
      tagModalVisible.value = false
    }

    async function loadWorkById(category: Category, id: string) {
      loading.value = true
      try {
        const [work, discResult, expResult] = await Promise.all([
          fetchEditableWork(category, id),
          fetchEditableWorks(cursorsByCategory.Discussion!, PAGE_SIZE),
          fetchEditableWorks(cursorsByCategory.Experiment!, PAGE_SIZE),
        ])

        cursorsByCategory.Discussion = discResult.cursors
        cursorsByCategory.Experiment = expResult.cursors
        worksByCategory.Discussion = discResult.works
        worksByCategory.Experiment = expResult.works
        hasMoreByCategory.Discussion = discResult.hasMore
        hasMoreByCategory.Experiment = expResult.hasMore

        const seen = new Set(allWorks.value.map((w) => w.id))
        if (!seen.has(work.id)) {
          worksByCategory[work.category]!.unshift(work)
        }

        selectedId.value = work.id
        applyWork(work)
        detailLoading.value = false
      } catch (error) {
        showMessage('error', (error as Error).message, { duration: 5000 })
        loadWorks()
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      updateViewState()
      window.addEventListener('resize', updateViewState)

      if (isLoggedIn.value) {
        const category = getRouteCategory(route, 'Discussion')
        const id = route.params.id as string
        if (id) {
          loadWorkById(category, id)
        } else {
          loadWorks()
        }
      } else {
        loading.value = false
      }
    })

    onUnmounted(() => {
      window.removeEventListener('resize', updateViewState)
    })

    onActivated(() => {
      isLoggedIn.value = checkLogin(false)
      window.$Logger?.logPageView({
        pageLink: '/markdown-editor',
        timeStamp: Date.now(),
      })
    })

    const discSentinelRef = ref<HTMLElement | null>(null)
    const discListRef = ref<HTMLElement | null>(null)
    const expSentinelRef = ref<HTMLElement | null>(null)
    const expListRef = ref<HTMLElement | null>(null)

    function setupTabObserver(
      sentinelRef: typeof discSentinelRef,
      listRef: typeof discListRef,
      category: Category,
    ) {
      watch(
        sentinelRef,
        (el, _previousEl, onCleanup) => {
          if (!el) return
          const root = listRef.value || el.parentElement
          if (!root) return
          const obs = new IntersectionObserver(
            (entries) => {
              if (entries[0]!.isIntersecting) {
                loadMoreWorks(category)
              }
            },
            { root, rootMargin: '200px' },
          )
          obs.observe(el)
          onCleanup(() => obs.disconnect())
        },
        { flush: 'post' },
      )
    }

    setupTabObserver(discSentinelRef, discListRef, 'Discussion')
    setupTabObserver(expSentinelRef, expListRef, 'Experiment')

    function renderTabWorkList(
      sentinelRef: typeof discSentinelRef,
      listRef: typeof discListRef,
      category: 'Discussion' | 'Experiment',
    ) {
      const active = activeTab.value === category

      return (
        <div
          ref={listRef}
          class={styles['tab-work-list']}
          style={{ display: active ? undefined : 'none' }}
        >
          {currentTabWorks.value.map((work) => (
            <button
              key={work.id}
              class={[styles['work-item'], work.id === selectedId.value && styles.active]}
              type="button"
              onClick={() => selectWork(work.id)}
              onContextmenu={(event: MouseEvent) => {
                event.preventDefault()
                onWorkContextMenu(event, work)
              }}
            >
              <span class={styles['work-title']}>{work.subject}</span>
              <span class={styles['work-meta']}>{getWorkMeta(work)}</span>
            </button>
          ))}
          <div ref={sentinelRef} class={styles.sentinel} />
          {!loading.value && currentTabWorks.value.length === 0 && (
            <p class={styles['empty-tip']}>{t('mdEditor.emptyWorks')}</p>
          )}
          {loadingMoreByCategory[activeTab.value] && (
            <p class={styles['loading-more']}>{t('mdEditor.rendering')}</p>
          )}
        </div>
      )
    }

    return () => (
      <div class={styles['md-editor-page']}>
        <header class={styles['editor-header']}>
          {!hideWorkSidebar.value && (
            <button
              class={[styles['toolbar-icon'], styles['menu-button']]}
              type="button"
              onClick={toggleSidebar}
            >
              <span>{showSidebar.value ? '✕' : '☰'}</span>
            </button>
          )}
          <button
            class={[styles['toolbar-icon'], styles['back-button']]}
            type="button"
            onClick={goBack}
          >
            ‹
          </button>
          <h1>{t('mdEditor.title')}</h1>
          {!hideWorkSidebar.value && (
            <button
              class={styles['primary-button']}
              type="button"
              disabled={!isLoggedIn.value}
              onClick={loadWorks}
            >
              {t('mdEditor.refreshWorks')}
            </button>
          )}
        </header>

        {isLoggedIn.value ? (
          <main class={styles['editor-shell']}>
            {!hideWorkSidebar.value && (
              <aside class={[styles['work-sidebar'], showSidebar.value && styles.open]}>
                <div class={styles['sidebar-header']}>
                  <NInput
                    value={searchKeyword.value}
                    placeholder={t('mdEditor.searchPlaceholder')}
                    clearable
                    onUpdate:value={(value) => (searchKeyword.value = value)}
                  />
                </div>

                <div class={styles['tab-bar']}>
                  <button
                    class={[styles['tab-btn'], activeTab.value === 'Discussion' && styles.active]}
                    onClick={() => (activeTab.value = 'Discussion')}
                  >
                    {t('worklist.categoryDiscussion')}
                  </button>
                  <button
                    class={[styles['tab-btn'], activeTab.value === 'Experiment' && styles.active]}
                    onClick={() => (activeTab.value = 'Experiment')}
                  >
                    {t('worklist.categoryExperiment')}
                  </button>
                </div>

                {renderTabWorkList(discSentinelRef, discListRef, 'Discussion')}
                {renderTabWorkList(expSentinelRef, expListRef, 'Experiment')}
              </aside>
            )}

            <section
              class={[styles['editor-main'], hideWorkSidebar.value && styles['editor-full']]}
            >
              {selectedWork.value && !detailLoading.value && (
                <div class={styles['editor-toolbar']}>
                  <NInput
                    value={editSubject.value}
                    placeholder={t('mdEditor.subjectPlaceholder')}
                    class={styles['subject-input']}
                    onUpdate:value={(value) => (editSubject.value = value)}
                  />
                  <NButton
                    type="primary"
                    loading={saving.value}
                    disabled={!dirty.value}
                    onClick={saveCurrentWork}
                  >
                    {t('mdEditor.publish')}
                  </NButton>
                </div>
              )}

              {selectedWork.value && !detailLoading.value ? (
                <div class={styles['editor-card']}>
                  <MdEditor
                    modelValue={editMarkdown.value}
                    language={editorLocale.value}
                    preview={showPreview.value}
                    previewTheme="github"
                    htmlPreview={false}
                    noKatex
                    noMermaid
                    noHighlight
                    toolbars={toolbars.value}
                    previewComponent={PreviewRenderer}
                    onUpdate:modelValue={(value: string) => (editMarkdown.value = value)}
                    onOnUploadImg={handleUploadImg}
                  />
                </div>
              ) : detailLoading.value ? (
                <div class={styles['placeholder-card']}>
                  <NSpin size="large" />
                </div>
              ) : (
                <div class={styles['placeholder-card']}>
                  {loading.value ? <NSpin size="large" /> : <p>{t('mdEditor.selectWork')}</p>}
                </div>
              )}
            </section>
          </main>
        ) : (
          <section class={styles['login-required']}>
            <h2>{t('mdEditor.loginRequiredTitle')}</h2>
            <p>{t('mdEditor.loginRequiredContent')}</p>
            <RouterLink to="/">
              <NButton type="primary">{t('mdEditor.login')}</NButton>
            </RouterLink>
          </section>
        )}

        {showSidebar.value && !hideWorkSidebar.value && (
          <div class={styles['sidebar-overlay']} onClick={() => (showSidebar.value = false)} />
        )}

        <NModal
          show={tagModalVisible.value}
          title={t('mdEditor.editTags')}
          preset="card"
          style={{ width: '400px' }}
          onUpdate:show={(value) => (tagModalVisible.value = value)}
        >
          <div class={styles['tag-edit']}>
            <div class={styles['tag-list']}>
              {editTags.value.map((tag, index) => (
                <NTag key={index} closable onClose={() => editTags.value.splice(index, 1)}>
                  {tag}
                </NTag>
              ))}
            </div>
            <div class={styles['tag-input-row']}>
              <NInput
                value={newTag.value}
                placeholder={t('mdEditor.tagPlaceholder')}
                onUpdate:value={(value) => (newTag.value = value)}
                onKeyup={(event: KeyboardEvent) => {
                  if (event.key === 'Enter') addTag()
                }}
              />
              <NButton size="small" onClick={addTag}>
                +
              </NButton>
            </div>
            <NButton type="primary" size="small" onClick={updateTags}>
              {t('mdEditor.save')}
            </NButton>
          </div>
        </NModal>
      </div>
    )
  },
})
