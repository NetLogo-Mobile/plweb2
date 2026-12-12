// Minimal typed publish/subscribe event emitter.

import type { ContentTag, ResultOf, UserInfo, Users } from '../pl-serve-type-main/type/main'

type Events =
  | 'loginRequired'
  | 'updateTagConfig'
  | 'updateUserConfig'
  | 'notificationUnreadChanged'
  | 'openActivities'
  | 'activityRewardReceived'
  | 'userLogin'
  | 'userLogout'

type EventHandlerMap = {
  loginRequired: () => void
  updateTagConfig: (data: ContentTag[]) => void
  updateUserConfig: (data: Record<string, unknown>) => void
  notificationUnreadChanged: (hasUnread: boolean) => void
  openActivities: () => void
  activityRewardReceived: (user: UserInfo) => void
  userLogin: (res: ResultOf<Users['Authenticate']>) => void
  userLogout: () => void
}

class EventEmitter {
  private events: Partial<Record<Events, Set<EventHandlerMap[Events]>>> = {}

  emit<K extends Events>(event: K, ...args: Parameters<EventHandlerMap[K]>) {
    const listeners = this.events[event]
    if (listeners) {
      listeners.forEach((listener) => {
        ;(listener as any)(...args)
      })
    }
  }

  on<K extends Events>(event: K, listener: EventHandlerMap[K]) {
    if (!this.events[event]) {
      this.events[event] = new Set()
    }
    this.events[event]?.add(listener)
  }

  off<K extends Events>(event: K, listener: EventHandlerMap[K]) {
    const listeners = this.events[event]
    if (listeners) {
      listeners.delete(listener)
    }
  }
}

const Emitter = new EventEmitter()

export default Emitter
