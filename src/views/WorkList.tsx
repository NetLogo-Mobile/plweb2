import { computed, defineComponent } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import getTagName from '@i18n/getTagName'
import { decodeHrefToQueryObj, getPath } from '@services/utils'
import type { ExperimentQuery } from '../pl-serve-type-main/type/main'
import page from '../layout/Page.module.css'
import WorksList from '../components/projects/wortList.tsx'
import { useResponsive } from '../layout/useResponsive'
import styles from './WorkList.module.css'

export default defineComponent({
  name: 'WorkList',
  setup() {
    const route = useRoute()
    const { t } = useI18n()
    const { maxProjectsPerLine } = useResponsive()

    const decodedQuery = computed<Partial<ExperimentQuery>>(() => {
      const config = route.params.config as string
      return config ? (decodeHrefToQueryObj(config) as Partial<ExperimentQuery>) : {}
    })

    const getSortTitle = (sort: unknown) => {
      if (sort === 0 || sort === '0' || sort === 'Default') return t('worklist.sortDefault')
      if (sort === 1 || sort === '1' || sort === 'Popularity') return t('worklist.sortPopularity')
      if (sort === 2 || sort === '2' || sort === 'Random') return t('worklist.sortRandom')
      return undefined
    }

    const getSpecialTitle = (special: Partial<ExperimentQuery>['Special']) => {
      if (special === 'Favorite') return t('worklist.specialFavorite')
      if (special === 'Support') return t('worklist.specialSupport')
      if (special === 'Star') return t('worklist.specialStar')
      return undefined
    }

    const getTagOrCategoryTitle = (query: Partial<ExperimentQuery>) => {
      if (query.Tags?.length) {
        const tag = query.Tags[0]
        if (tag !== undefined) return tag.startsWith('C-') ? tag.slice(2) : getTagName(tag)
      } else if (query.Category) {
        const key = `worklist.category${query.Category}`
        const category = t(key)
        if (category !== key) return category
      }
      return undefined
    }

    const detailedTitle = computed(() => {
      const query = decodedQuery.value
      const parts: string[] = []

      const sortTitle = getSortTitle(query.Sort)
      if (sortTitle) parts.push(sortTitle)

      const specialTitle = getSpecialTitle(query.Special)
      if (specialTitle) parts.push(specialTitle)

      const tagOrCategoryTitle = getTagOrCategoryTitle(query)
      if (tagOrCategoryTitle !== undefined) parts.push(tagOrCategoryTitle)

      if (!parts.length) return t('worklist.title')

      parts.push(t('worklist.works'))
      return parts.join('')
    })

    const goBack = () => {
      window.history.back()
    }

    return () => (
      <>
        <header class={page.toolbar}>
          <img
            src={getPath('/@base/assets/library/Navigation-Return.png')}
            style={{ width: '2.7em' }}
            onClick={goBack}
          />
          <h2 style={{ marginRight: 'auto', marginLeft: '20px' }} class="title">
            <span class={styles['title-detailed']}>{detailedTitle.value}</span>
            <span class={styles['title-generic']}>{t('worklist.title')}</span>
          </h2>
        </header>

        <div class={styles.list}>
          <WorksList row={maxProjectsPerLine.value} q={decodedQuery.value} />
        </div>
      </>
    )
  },
})
