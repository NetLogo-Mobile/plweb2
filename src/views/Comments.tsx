import { computed, defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import MessagesList from '../components/messages/MessageList.tsx'
import Header from '../components/utils/Header.tsx'
import CommentComposer from '../components/utils/CommentComposer.tsx'
import parse from '@services/pltxt2htm/commonParser'
import postComment from '@services/postComment.ts'
import { isLoggedIn } from '@services/session.ts'
import Emitter from '@services/eventEmitter.ts'
import { getPath } from '@services/utils'
import { getRouteCategory } from '../router/category'
import type { Category, CommentResult } from '@services/../pl-serve-type-main/type/main'
import styles from './Comments.module.css'

export default defineComponent({
  name: 'Comments',
  setup() {
    const { t } = useI18n()
    const route = useRoute()
    const routeCategory = computed(() => getRouteCategory(route, 'Discussion'))
    const isLoading = ref(false)
    const replyID = ref('')
    const upDate = ref(0)
    const title = ref('')
    const comment = ref('')
    const loginRequired = ref(!isLoggedIn())

    function refreshLoginState() {
      loginRequired.value = !isLoggedIn()
    }

    function handleLoginRequired() {
      loginRequired.value = true
    }

    Emitter.on('userLogin', refreshLoginState)
    Emitter.on('userLogout', refreshLoginState)
    Emitter.on('loginRequired', handleLoginRequired)
    onUnmounted(() => {
      Emitter.off('userLogin', refreshLoginState)
      Emitter.off('userLogout', refreshLoginState)
      Emitter.off('loginRequired', handleLoginRequired)
    })

    onMounted(async () => {
      const parsedName = await parse(route.params.name as string)
      title.value = t('comments.title', {
        name: parsedName,
        category: routeCategory.value === 'User' ? t('comments.home') : t('comments.area'),
      })
    })

    function goBack() {
      window.history.back()
    }

    function handleMsgClick(item: CommentResult) {
      replyID.value = item.UserID
      comment.value = `${t('ui.messages.replyToUser')}@${item.Nickname}: `
    }

    async function handleEnter() {
      await postComment(
        comment,
        isLoading,
        routeCategory.value as Category,
        route.params.id as string,
        replyID,
        upDate,
      )
    }

    return () => (
      <>
        <Header>
          <div class={styles.header}>
            <img
              src={getPath('/@base/assets/library/Navigation-Return.png')}
              style={{ width: '3em' }}
              onClick={goBack}
            />
            <div class={styles.title}>{title.value}</div>
            <img
              src={getPath('/@base/assets/library/Button-Category.png')}
              style={{ width: '3em', marginLeft: 'auto' }}
            />
          </div>
        </Header>

        <div class={styles.content}>
          <div class={styles.list}>
            <MessagesList
              Category={routeCategory.value}
              ID={route.params.id as string}
              upDate={upDate.value}
              onMsgClick={handleMsgClick}
            />
          </div>

          <CommentComposer
            modelValue={comment.value}
            class="comments-page__composer"
            maxlength={300}
            loading={isLoading.value}
            disabled={!loginRequired.value && !comment.value.trim()}
            loginRequired={loginRequired.value}
            placeholder={
              loginRequired.value ? t('ui.messages.loginRequiredFirst') : t('comments.placeholder')
            }
            onUpdate:modelValue={(value: string) => {
              comment.value = value
            }}
            onLoginRequired={() => Emitter.emit('loginRequired')}
            onSubmit={handleEnter}
          />
        </div>
      </>
    )
  },
})
