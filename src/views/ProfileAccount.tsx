import { defineComponent, nextTick, onBeforeUnmount, ref, toRaw, type PropType } from 'vue'
import { NModal, NButton } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import type { UserInfo } from '../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData'
import type { APIResult } from '@services/api/types'
import { readUserCache, writeUserCache } from '@services/api/cache'
import {
  changeAvatar,
  AVATAR_FILE_SIZE_EXCEEDED,
  AVATAR_FILE_TYPE_INVALID,
} from '@services/changeAvatar'
import { isLoggedIn, logoutForReload } from '@services/session'
import storageManager from '@services/storage'
import { getUserUrl, getPath } from '@services/utils'
import { showApiError, showInputDialog } from '@popup/index'
import { showMessage } from '@popup/naiveui'
import styles from './ProfileAccount.module.css'

type Field = 'Nickname' | 'Signature'
type Panel = 'basic' | 'security' | Field

function owns(ID: string) {
  return isLoggedIn() && storageManager.getObj('userInfo').value?.ID === ID
}

async function syncCache(user: UserInfo) {
  const path = '/Users/GetUser'
  const body = { ID: user.ID }
  const cached = await readUserCache<APIResult<typeof path>>(path, body)
  if (cached?.Data && owns(user.ID)) {
    await writeUserCache(path, body, { ...cached, Data: { ...cached.Data, User: user } })
  }
}

export default defineComponent({
  name: 'ProfileAccount',
  props: { user: { type: Object as PropType<UserInfo>, required: true } },
  emits: { updated: (user: UserInfo) => !!user.ID },
  setup(props, { emit }) {
    const { t } = useI18n()
    const router = useRouter()
    const panel = ref<Panel>()
    const draft = ref('')
    const signatureInput = ref<HTMLTextAreaElement>()
    const busy = ref(false)
    const fileInput = ref<HTMLInputElement>()
    const labels = {
      basic: 'basic',
      security: 'security',
      Nickname: 'nickname',
      Signature: 'signature',
    }
    const label = (key: string) => t(`profile.${key}`)

    let closeRename: (() => void) | undefined
    onBeforeUnmount(() => closeRename?.())

    function edit(field: Field) {
      draft.value = props.user[field] ?? ''
      panel.value = field
      if (field === 'Signature') {
        void nextTick(() => signatureInput.value?.focus())
        return
      }
      closeRename = showInputDialog(
        { title: label('nickname'), placeholder: label('nickname'), initialValue: draft.value },
        (value) => {
          draft.value = value
          panel.value = 'basic'
          if (value.trim() && value.trim() !== props.user.Nickname) void save('Nickname')
        },
        () => {
          panel.value = 'basic'
        },
      )
    }

    async function update(patch: Partial<UserInfo>) {
      const user = { ...toRaw(props.user), ...patch }
      if (!owns(props.user.ID) || user.ID !== props.user.ID) return
      const local = storageManager.getObj('userInfo').value
      storageManager.setObj('userInfo', { ...local, ...patch })
      emit('updated', user)
      await syncCache(user).catch((error) => console.warn('Profile cache update failed', error))
    }

    async function save(field: Field) {
      const UserID = props.user.ID
      const Target = field === 'Nickname' ? draft.value.trim() : draft.value
      if (busy.value || !owns(UserID) || (field === 'Nickname' && !Target)) return
      busy.value = true
      try {
        const result =
          field === 'Nickname'
            ? await getData('/Users/Rename', { UserID, Target }, { skipAuthRetry: true })
            : await getData(
                '/Users/ModifyInformation',
                { Field: field, Target },
                { skipAuthRetry: true },
              )
        if (result.Status !== 200) return showApiError(result)
        if (!owns(UserID)) return
        await update({ [field]: result.Data?.User?.[field] ?? Target })
        panel.value = 'basic'
        showMessage('success', t('mdEditor.saveSuccess'))
      } catch {
        showMessage('error', label('saveFailed'))
      } finally {
        busy.value = false
      }
    }

    async function upload() {
      const input = fileInput.value
      const file = input?.files?.[0]
      if (!input || !file || busy.value || !owns(props.user.ID)) return
      input.value = ''
      busy.value = true
      const loading = showMessage('loading', t('ui.messages.loading'), { duration: 30000 })
      try {
        const user = await changeAvatar(file)
        await update({
          Avatar: user.Avatar,
          AvatarRegion: user.AvatarRegion ?? props.user.AvatarRegion,
        })
        showMessage('success', t('ui.messages.avatarUploadSuccess'))
      } catch (error) {
        const code = error instanceof Error ? error.message : ''
        const key =
          code === AVATAR_FILE_TYPE_INVALID
            ? 'avatarFileTypeInvalid'
            : code === AVATAR_FILE_SIZE_EXCEEDED
              ? 'avatarFileSizeExceeded'
              : 'avatarUploadFailed'
        if (owns(props.user.ID)) showMessage('error', t(`ui.messages.${key}`))
      } finally {
        loading.destroy()
        busy.value = false
      }
    }

    function disabledRows(keys: string[]) {
      return keys.map((key) => (
        <button key={key} class={styles.row} disabled>
          <span>{label(key)}</span>
          <small>{label('unavailable')}</small>
        </button>
      ))
    }

    function basic() {
      const user = props.user
      return (
        <>
          <div class={styles.identity}>
            <input
              hidden
              type="file"
              ref={fileInput}
              accept="image/jpeg,image/png,image/webp"
              onChange={upload}
            />
            <button
              class={styles.avatar}
              aria-label={label('changeAvatar')}
              title={label('changeAvatar')}
              disabled={busy.value}
              onClick={() => fileInput.value?.click()}
            >
              <img
                src={getUserUrl(user)}
                alt=""
                referrerpolicy="no-referrer"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement
                  if (!img.src.includes('default-avatar'))
                    img.src = getPath('/@base/assets/user/default-avatar.png')
                }}
              />
            </button>
            <button
              class={styles.name}
              aria-label={label('nickname')}
              disabled={busy.value}
              onClick={() => edit('Nickname')}
            >
              <span>
                {user.Nickname}
                <small>{t(`profile.roles.${user.Verification || 'user'}`)}</small>
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3 17.25V21h3.75L18 9.75 14.25 6zM20.7 7.05a1 1 0 000-1.42l-2.33-2.33a1 1 0 00-1.42 0l-1.83 1.83 3.75 3.75z" />
              </svg>
            </button>
          </div>
          <button class={styles.row} disabled={busy.value} onClick={() => edit('Signature')}>
            {label('signature')}
            <span class={styles.signature}>{user.Signature || '—'}</span>
          </button>
          {disabledRows(['subscription', 'terms', 'privacy', 'community'])}
        </>
      )
    }

    async function logout() {
      if (busy.value || !owns(props.user.ID)) return
      logoutForReload()
      await router.push({ name: 'Home' })
      window.location.reload()
    }

    function content(current: Panel) {
      if (current === 'basic' || current === 'Nickname') return basic()
      if (current === 'security')
        return (
          <>
            {disabledRows(['email', 'phone', 'password'])}
            <button type="button" class={styles.row} disabled={busy.value} onClick={logout}>
              {label('logout')}
            </button>
            {disabledRows(['deleteAccount'])}
            <div class={styles.heading}>{label('linked')}</div>
            {disabledRows(['qq', 'wechat'])}
          </>
        )
      return (
        <form
          class={styles.editor}
          onSubmit={(e) => {
            e.preventDefault()
            void save('Signature')
          }}
        >
          <textarea
            ref={signatureInput}
            rows={4}
            aria-label={label('signature')}
            value={draft.value}
            onInput={(e) => (draft.value = (e.target as HTMLTextAreaElement).value)}
            disabled={busy.value}
            placeholder={label('signature')}
          />
          <div>
            <NButton disabled={busy.value} onClick={() => (panel.value = 'basic')}>
              {t('ui.cancel')}
            </NButton>
            <NButton attrType="submit" type="primary" loading={busy.value}>
              {t('mdEditor.save')}
            </NButton>
          </div>
        </form>
      )
    }

    return () => (
      <div class={styles.actions}>
        <button onClick={() => (panel.value = 'basic')}>{label('basic')}</button>
        <button onClick={() => (panel.value = 'security')}>{label('security')}</button>
        <NModal
          show={!!panel.value && panel.value !== 'Nickname'}
          maskClosable={!busy.value}
          closeOnEsc={!busy.value}
          onUpdate:show={(v) => {
            if (!v) panel.value = undefined
          }}
        >
          {/* NModal's focus trap looks for a div as its content root. */}
          <div
            class={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label={label(labels[panel.value ?? 'basic'])}
          >
            <div class={styles.heading}>
              {label(labels[panel.value ?? 'basic'])}
              <button
                aria-label={label('close')}
                disabled={busy.value}
                onClick={() => (panel.value = undefined)}
              >
                ×
              </button>
            </div>
            <div class={styles.body} key={panel.value}>
              {panel.value && content(panel.value)}
            </div>
          </div>
        </NModal>
      </div>
    )
  },
})
