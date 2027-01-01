import { computed, defineComponent, onActivated, reactive, ref, shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import getTagName from '@i18n/getTagName'
import { decodeHrefToQueryObj, getPath } from '@services/utils'
import type { ExperimentQuery } from '../pl-serve-type-main/type/main'
import Header from '../components/utils/Header.tsx'
import WorksList from '../components/projects/wortList.tsx'
import { useResponsive } from '../layout/useResponsive'
import styles from './WorkList.module.css'

type Query = Partial<ExperimentQuery>
type Translate = ReturnType<typeof useI18n>['t']

function sortCode(sort: unknown) {
  if (sort === 'Popularity' || sort === '1' || sort === 1) return 1
  if (sort === 'Random' || sort === '2' || sort === 2) return 2
  return 0
}

function listTitle(query: Query, t: Translate) {
  const sort = sortCode(query.Sort)
  const tags = query.Tags ?? []
  if (query.Category === 'Discussion' && !sort && !tags.length && !query.Special && !query.UserID) {
    return t('worklist.latestWorks')
  }
  const parts = [
    [t('worklist.sortDefault'), t('worklist.sortPopularity'), t('worklist.sortRandom')][sort],
  ]
  if (query.Special === 'Favorite') parts.push(t('worklist.specialFavorite'))
  if (query.Special === 'Support') parts.push(t('worklist.specialSupport'))
  if (query.Special === 'Star') parts.push(t('worklist.specialStar'))
  if (tags.length)
    parts.push(
      tags.map((tag) => (tag.startsWith('C-') ? tag.slice(2) : getTagName(tag) || tag)).join(', '),
    )
  else if (query.Category === 'Experiment') parts.push(t('worklist.categoryExperiment'))
  else if (query.Category === 'Discussion') parts.push(t('worklist.categoryDiscussion'))
  else if (query.Category === 'Model') parts.push(t('worklist.categoryModel'))
  parts.push(t('worklist.works'))
  return parts.join(/\s/.test(t('worklist.title')) ? ' ' : '')
}

function initialFilters(source: Query) {
  // Legacy lists omitted Tags for the featured feed. Search and author links explicitly use null.
  const tags = source.Tags === undefined ? ['精选'] : source.Tags
  return {
    category: source.Category ?? 'Discussion',
    sort: sortCode(source.Sort),
    author: typeof source.UserID === 'string' ? source.UserID : '',
    tags: Array.isArray(tags) ? tags.filter((tag) => typeof tag === 'string').join(', ') : '',
  }
}

export default defineComponent({
  name: 'WorkList',
  setup() {
    const route = useRoute()
    const { t } = useI18n()
    const { maxProjectsPerLine } = useResponsive()
    // App keys cached list pages by fullPath. A hidden page must keep its own query and cursor.
    const source = decodeHrefToQueryObj(route.params.config as string) as Query
    const filters = reactive(initialFilters(source))
    const titleFilter = ref('')
    const searchField = ref<HTMLInputElement>()
    const focusSearch = () => searchField.value?.focus()
    onActivated(() => {
      if (route.query.search === '1') focusSearch()
    })

    function buildQuery(): Query {
      const tags = filters.tags
        .split(/[,，]/)
        .map((tag) => tag.trim())
        .filter(Boolean)
      return {
        ...source,
        Category: filters.category,
        Sort: Number(filters.sort),
        Tags: tags.length ? tags : null,
        UserID: filters.author.trim() || undefined,
      }
    }
    const applied = shallowRef(buildQuery())
    const heading = computed(() => listTitle(applied.value, t))

    function apply(event: Event) {
      event.preventDefault()
      applied.value = buildQuery()
    }

    function reset() {
      Object.assign(filters, initialFilters(source))
      titleFilter.value = ''
      applied.value = buildQuery()
    }

    return () => (
      <>
        <Header focusSearch={focusSearch}>
          <img
            src={getPath('/@base/assets/library/Navigation-Return.png')}
            style={{ width: '2.7em' }}
            onClick={() => window.history.back()}
          />
          <h2 class={['title', styles.heading]} title={heading.value}>
            {heading.value}
          </h2>
        </Header>
        <main class={styles.list}>
          <form
            class={styles.filters}
            role="search"
            aria-label={t('worklist.search')}
            onSubmit={apply}
          >
            <input
              type="search"
              name="title"
              ref={searchField}
              v-model={titleFilter.value}
              placeholder={t('worklist.titleFilter')}
              aria-label={t('worklist.titleFilter')}
            />
            <input
              type="search"
              name="author"
              v-model={filters.author}
              placeholder={t('worklist.author')}
              aria-label={t('worklist.author')}
            />
            <input
              type="search"
              name="tags"
              v-model={filters.tags}
              placeholder={t('worklist.tag')}
              aria-label={t('worklist.tag')}
            />
            <select name="category" v-model={filters.category} aria-label={t('worklist.category')}>
              <option value="Experiment">{t('worklist.categoryExperiment')}</option>
              <option value="Discussion">{t('worklist.categoryDiscussion')}</option>
              {source.Category === 'Model' && (
                <option value="Model">{t('worklist.categoryModel')}</option>
              )}
            </select>
            <select name="sort" v-model={filters.sort} aria-label={t('worklist.sort')}>
              <option value={0}>{t('worklist.sortDefault')}</option>
              <option value={1}>{t('worklist.sortPopularity')}</option>
              <option value={2}>{t('worklist.sortRandom')}</option>
            </select>
            <button type="submit">{t('worklist.search')}</button>
            <button type="button" onClick={reset}>
              {t('worklist.reset')}
            </button>
          </form>
          <WorksList
            key={JSON.stringify(applied.value)}
            row={maxProjectsPerLine.value}
            q={applied.value}
            titleFilter={titleFilter.value}
          />
        </main>
      </>
    )
  },
})
