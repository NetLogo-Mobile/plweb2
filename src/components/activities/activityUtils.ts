import i18n from '@i18n/index'
import { getPath } from '@services/utils'
import type { Activity, ActivityItem, Lang10 } from '../../pl-serve-type-main/type/main'

const DATE_LOCALE: Record<string, string> = {
  Chinese: 'zh-CN',
  English: 'en-US',
  German: 'de-DE',
  Japanese: 'ja-JP',
  French: 'fr-FR',
}

export function localize(value: Lang10 | string | null | undefined): string {
  if (typeof value === 'string') return value
  if (!value) return ''
  const locale = i18n.global.locale.value as keyof Lang10
  return value[locale] || value.English || Object.values(value).find(Boolean) || ''
}

export function getBonusEntries(bonuses: ActivityItem['Bonuses']) {
  return Object.entries(bonuses ?? {}).flatMap(([type, amount]) =>
    amount ? [{ type, amount }] : [],
  )
}

export function formatActivityDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(DATE_LOCALE[i18n.global.locale.value] || 'en-US', {
    dateStyle: 'medium',
  }).format(date)
}

export function getActivityLink(link: string): string | null {
  if (link === 'internal://forum') return 'https://pl.turtlesim.com'
  if (link === 'internal://co-dev') return getPath('/@root/about')
  if (!/^https?:\/\//i.test(link)) return null

  try {
    const url = new URL(link)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

export function hasActivityTarget(activity: Activity): boolean {
  return Boolean(localize(activity.TargetText) && getActivityLink(localize(activity.TargetLink)))
}
