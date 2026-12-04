import { computed, defineComponent, withModifiers } from 'vue'
import router from '../../router'
import { EncodeAPITargetLink } from '@services/utils'
import getTagName from '@i18n/getTagName'
import styles from './TagLarger.module.css'

export default defineComponent({
  name: 'TagLarger',
  props: {
    tag: { type: String, required: true },
    category: { type: String, required: true },
  },
  setup(props) {
    const tagName = computed(() => getTagName(props.tag))
    const apiLink = computed(() => `${props.category.toLowerCase()}://Tags/${props.tag}`)
    const jump = () => {
      if (props.category === 'User') return
      router.push(`/l/${EncodeAPITargetLink(apiLink.value)}`)
    }

    return () =>
      props.tag && !props.tag.startsWith('Type-') ? (
        <div class={styles.tag} onClick={withModifiers(jump, ['stop'])}>
          {props.tag.startsWith('C-') ? props.tag.slice(2) : tagName.value}
        </div>
      ) : null
  },
})
