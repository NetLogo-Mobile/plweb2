import { defineComponent, resolveDirective, withDirectives, type PropType, type VNode } from 'vue'
import { useI18n } from 'vue-i18n'
import { getPath } from '@services/utils'
import parseInline from '@services/pltxt2htm/commonParser'
import type { Activity, ActivityStatus } from '../../pl-serve-type-main/type/main'
import { formatActivityDate, getBonusEntries, hasActivityTarget, localize } from './activityUtils'
import styles from './ActivityDialog.module.css'

interface Props {
  activity: Activity
  status?: ActivityStatus
  claiming: string
  onClaim: (activity: Activity, index: number) => void
  onOpenTarget: (activity: Activity) => void
}

function getItemDescription(activity: Activity, index: number, t: ReturnType<typeof useI18n>['t']) {
  const item = activity.Items[index]
  if (!item) return ''
  return (
    localize(item.Description) ||
    (activity.IsAttendance
      ? t('activities.day', { count: item.Counter })
      : t('activities.task', { count: item.Counter }))
  )
}

export default defineComponent({
  name: 'ActivityContent',
  props: {
    activity: { type: Object as PropType<Activity>, required: true },
    status: { type: Object as PropType<ActivityStatus>, default: undefined },
    claiming: { type: String, required: true },
    onClaim: { type: Function as PropType<Props['onClaim']>, required: true },
    onOpenTarget: { type: Function as PropType<Props['onOpenTarget']>, required: true },
  },
  setup(props) {
    const { t, te } = useI18n()
    const richTextDirective = resolveDirective('richText')!

    function richText(element: VNode, text: string): VNode {
      return withDirectives(element, [[richTextDirective, () => parseInline(text)]])
    }

    return () => (
      <section class={styles.content} aria-label={localize(props.activity.Subject)}>
        <div class={styles.date}>
          <span>{t('activities.activityDate')}</span>
          <span>
            {formatActivityDate(props.activity.StartDate)} —{' '}
            {formatActivityDate(props.activity.FinishDate)}
          </span>
        </div>
        <h2 class={styles.heading}>{t('activities.description')}</h2>
        <div class={styles.description}>
          {props.activity.Contents.map((content, index) => {
            const text = localize(content)
            return text ? richText(<p key={`${props.activity.ID}-${index}`} />, text) : null
          })}
        </div>
        <div class={styles.rewards}>
          {props.activity.Items.map((item, index) => {
            const claimed = props.status?.Gains?.includes(index) ?? false
            const claimable = props.status?.Avails?.includes(index) ?? false
            const isClaiming = props.claiming === `${props.activity.ID}:${index}`

            return (
              <article class={styles.reward} key={`${props.activity.ID}-${index}`}>
                <div class={styles.rewardInfo}>
                  <span class={styles.rewardIndex}>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{getItemDescription(props.activity, index, t)}</h3>
                    {!props.activity.IsAttendance && item.Counter > 0 && (
                      <span class={styles.progress}>
                        {props.status?.Counters?.[index] ?? 0} / {item.Counter}
                      </span>
                    )}
                  </div>
                </div>
                <div class={styles.bonuses}>
                  {getBonusEntries(item.Bonuses).map(({ type, amount }) => (
                    <span class={styles.bonus} key={type}>
                      {type === 'Gold' || type === 'Diamond' ? (
                        <img
                          src={getPath(
                            type === 'Diamond'
                              ? '/@base/assets/icons/gems.png'
                              : '/@base/assets/icons/coins.png',
                          )}
                          alt=""
                        />
                      ) : (
                        <span class={styles.bonusType}>
                          {te(`activities.rewards.${type}`)
                            ? t(`activities.rewards.${type}`)
                            : type}
                        </span>
                      )}
                      {type === 'Diamond' && <span>{t('activities.rewards.Diamond')}</span>}
                      <strong>×{amount}</strong>
                    </span>
                  ))}
                </div>
                <button
                  class={[
                    styles.claim,
                    claimed ? styles.claimed : null,
                    !claimed && !claimable ? styles.unavailable : null,
                  ]}
                  type="button"
                  disabled={claimed || !claimable || isClaiming || !!props.claiming}
                  onClick={() => props.onClaim(props.activity, index)}
                >
                  {isClaiming
                    ? t('activities.claiming')
                    : claimed
                      ? t('activities.claimed')
                      : claimable
                        ? t('activities.claim')
                        : t('activities.unavailable')}
                </button>
              </article>
            )
          })}
        </div>
        {hasActivityTarget(props.activity) && (
          <button
            class={styles.target}
            type="button"
            onClick={() => props.onOpenTarget(props.activity)}
          >
            {localize(props.activity.TargetText)}
            <span aria-hidden="true">↗</span>
          </button>
        )}
      </section>
    )
  },
})
