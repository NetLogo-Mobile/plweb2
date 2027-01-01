import { defineComponent } from 'vue'

// Bell from Footer; remaining outlines follow the original notifications_* artwork.
const icons: Record<number, { color: string; path: string }> = {
  1: {
    color: '#ed0051',
    path: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  },
  2: {
    color: '#ff5900',
    path: 'M12 19C9 17.5 2.5 13.5 2.5 8a5.5 5.5 0 0 1 9.5-3.8A5.5 5.5 0 0 1 21.5 8q0 1.5-1 3M15 16l2.5 2.5L22 14',
  },
  3: {
    color: '#693623',
    path: 'M4 17a9.5 9.5 0 1 1 4 3.5L4 21zM7.5 12h.1m4.4 0h.1m4.4 0h.1',
  },
  4: {
    color: '#003994',
    path: 'M12 20c0-2-2-3-4-3H3V4h5c2 0 4 1 4 3v13c0-2 2-3 4-3h5V4h-5c-2 0-4 1-4 3',
  },
  5: {
    color: '#ff1933',
    path: 'M3 8h4l6-6v18l-6-5H3zM16.5 7a6 6 0 0 1 0 8M19 4a10 10 0 0 1 0 14',
  },
}

export default defineComponent({
  name: 'NotificationIcon',
  props: { category: { type: Number, required: true } },
  setup(props) {
    return () => {
      const icon = icons[props.category]
      if (!icon) return null
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          color={icon.color}
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      )
    }
  },
})
