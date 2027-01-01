import { defineComponent, onMounted, onUnmounted, ref, watch, type PropType } from 'vue'
import styles from './infiniteScroll.module.css'

export default defineComponent({
  name: 'InfiniteScroll',
  props: {
    initialItems: { type: Array as PropType<unknown[]>, default: () => [] },
    hasMore: { type: Boolean, required: true },
    recheckKey: { type: Number, default: 0 },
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
      [() => props.hasMore, () => props.recheckKey],
      ([hasMore, key], [, previousKey]) => {
        noMore.value = !hasMore
        if (!hasMore || !sentinel.value) return
        // Normally observe only resumes missed intersections. A refreshed list can opt into a
        // fresh measurement even when its sentinel never left the viewport.
        if (key !== previousKey) observer?.unobserve(sentinel.value)
        observer?.observe(sentinel.value)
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
            if (!entry.isIntersecting) return
            if (noMore.value) observer?.unobserve(entry.target)
            else if (!loading.value) void handleLoad()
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
