import { computed, onScopeDispose, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { describeApiError } from '@i18n/apiErrorText.ts'
import { showMessage } from '@popup/naiveui.ts'
import type { RelationList } from '../pl-serve-type-main/type/main'
import { getData } from './api/getData.ts'
import Emitter from './eventEmitter.ts'
import { getSession, isLoggedIn, isLoginRequired } from './session.ts'

// The card mounts in a separate Vue app. Share state only while a row, card or
// in-flight mutation owns it, not as a second persistent user cache.
const active = new Map<string, ReturnType<typeof createRelation>>()

function createRelation(id: string, token?: string) {
  const state = {
    token,
    owners: 0,
    revision: 0,
    relation: ref<number>(),
    profile: shallowRef<RelationList>(),
    pending: ref(false),
    load,
  }
  let lookup: Promise<'login' | undefined> | undefined

  async function readProfile(): Promise<'login' | undefined> {
    const revision = state.revision
    // The five-minute cache can still describe the relation before our last action.
    const result = await getData(
      '/Users/GetUser',
      { ID: id },
      { skipUserCache: true, skipUserCacheFallback: true },
    ).catch(() => null)
    if (isLoginRequired(result)) return 'login'
    if (result?.Status !== 200 || !result.Data || getSession()?.token !== token) return
    if (result.Data.User && result.Data.User.ID !== id) return
    state.profile.value = result.Data
    // Refresh other fields even if this lookup predates a follow/unfollow.
    if (!state.pending.value && revision === state.revision && result.Data.Relation != null) {
      state.relation.value = result.Data.Relation
    }
  }

  function load() {
    lookup ??= readProfile().finally(() => {
      lookup = undefined
    })
    return lookup
  }

  return state
}

export function useUserRelation(id: string, initial?: number) {
  const { t } = useI18n()
  const token = getSession()?.token
  const current = active.get(id)
  const state = current && current.token === token ? current : createRelation(id, token)
  const { relation, pending, load, profile } = state
  if (relation.value == null) relation.value = initial
  else if (initial != null && initial !== relation.value && !pending.value) {
    // Two mounted lists can contain snapshots taken at different times. Neither
    // may overwrite a newer action just because its row mounted last.
    void load()
  }
  const following = computed(() => relation.value === 1 || relation.value === 3)
  const label = computed(() => t(following.value ? 'userCard.unFollow' : 'userCard.follow'))

  function release() {
    if (!state.owners && !pending.value && active.get(id) === state) active.delete(id)
  }
  active.set(id, state)
  state.owners++
  onScopeDispose(() => {
    state.owners--
    release()
  })

  async function toggle() {
    if (!id || pending.value || relation.value == null) return
    if (!isLoggedIn()) return Emitter.emit('loginRequired')
    if (getSession()?.token !== token) return
    const previous = relation.value
    const action = following.value ? 0 : 1
    pending.value = true
    // Bit 0 is our follow, bit 1 is theirs (0 ↔ 1, 2 ↔ 3).
    relation.value = (previous & 2) | action
    try {
      const result = await getData(
        '/Users/Follow',
        { TargetID: id, Action: action },
        { skipAuthRetry: true },
      ).catch(() => ({ Status: 0, Message: 'Network.Offline', Data: null }))
      if (result.Status !== 200 || getSession()?.token !== token) {
        relation.value = previous
        handleFailure(result)
        return
      }
      state.revision++
      window.$Logger.logEvent({
        category: 'Social',
        action: action ? 'Follow' : 'Unfollow',
        label: id,
        timestamp: Date.now(),
      })
      showMessage(
        'success',
        t(action ? 'ui.messages.followSuccess' : 'ui.messages.unfollowSuccess'),
      )
    } finally {
      pending.value = false
      release()
    }
  }

  function handleFailure(result: { Status: number; Message: string; Data: unknown }) {
    if (isLoginRequired(result)) {
      if (!isLoggedIn()) Emitter.emit('loginRequired')
    } else if (getSession()?.token === token) {
      const self = result.Status === 400 && result.Data === 'TargetID'
      showMessage(
        'error',
        self ? t('userCard.cantFollowYourself') : describeApiError(result).message,
      )
    }
  }

  return { relation, following, pending, label, toggle, profile, load }
}
