import { computed, defineComponent, withModifiers } from 'vue'
import router from '../../router'
import { EncodeAPITargetLink } from '@services/utils'
import getTagName from '@i18n/getTagName'
import styles from './Tag.module.css'

export default defineComponent({
  name: 'Tag',
  props: {
    tag: { type: String, required: true },
    category: { type: String, required: true },
  },
  setup(props) {
    const tagName = computed(() => getTagName(props.tag))
    const apiLink = computed(() => `${props.category.toLowerCase()}://Tags/${props.tag}`)
    const jump = () => {
      router.push(`/l/${EncodeAPITargetLink(apiLink.value)}`)
    }

    return () =>
      props.tag && !props.tag.startsWith('Type-') ? (
        <div class={styles.tag} onClick={withModifiers(jump, ['stop', 'prevent'])}>
          {props.tag.startsWith('C-') ? props.tag.slice(2) : tagName.value}
        </div>
      ) : null
  },
})
