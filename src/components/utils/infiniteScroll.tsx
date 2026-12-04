import { defineComponent, onMounted, onUnmounted, ref, watch, type PropType } from 'vue'
import styles from './infiniteScroll.module.css'

export default defineComponent({
  name: 'InfiniteScroll',
  props: {
    initialItems: { type: Array as PropType<unknown[]>, default: () => [] },
    hasMore: { type: Boolean, required: true },
    scrollTarget: { type: String as PropType<string | null>, default: null },
    marginTop: { type: Number, default: -800 },
  },
  emits: ['load'],
  setup(props, { emit, expose, slots }) {
    const sentinel = ref<HTMLElement | null>(null)
    const items = ref([...props.initialItems])
    const loading = ref(false)
    const noMore = ref(!props.hasMore)
    let observer: IntersectionObserver | undefined

    const handleLoad = async () => {
      try {
        loading.value = true
        emit('load')
      } finally {
        loading.value = false
      }
    }

    const reset = () => {
      items.value = [...props.initialItems]
      noMore.value = !props.hasMore
    }

    watch(
      () => props.hasMore,
      (hasMore) => {
        noMore.value = !hasMore
      },
    )

    watch(
      () => props.initialItems,
      (initialItems) => {
        items.value = [...initialItems]
      },
      { deep: true },
    )

    onMounted(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !loading.value && !noMore.value) {
              void handleLoad()
            }
          })
        },
        {
          root: props.scrollTarget ? document.querySelector(props.scrollTarget) : null,
          rootMargin: '30%',
          threshold: 0,
        },
      )

      if (sentinel.value) observer.observe(sentinel.value)
      sentinel.value?.style.setProperty('margin-top', `${props.marginTop}px`)
    })

    onUnmounted(() => observer?.disconnect())

    expose({ reset })

    return () => (
      <div class={`scroll-container ${styles['scroll-container']}`}>
        {slots.default?.({ items: items.value })}
        <div ref={sentinel} class={styles['observer-element']} />
      </div>
    )
  },
})
