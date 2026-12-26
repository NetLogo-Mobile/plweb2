/** Minimal shape shared by backend envelopes and transport failures. */
export interface ApiErrorLike {
  Status?: number
  Message?: string
  Data?: unknown
}

/**
 * How the client should react to a failure. The backend returns message keys rather
 * than sentences, so this layer decides what the user experiences before any string
 * is shown.
 *
 * - `silent`    Recoverable on its own; do not bother the user (e.g. a stale session
 *               that recovery already replaced with a guest one).
 * - `auto`      Transient and idempotent; retrying once automatically is safe.
 * - `manual`    Transient but the action may have side effects; offer a retry button.
 * - `auth`      Needs a sign-in; prompt the login flow instead of an error.
 * - `prompt`    A permanent, user-correctable problem; explain what to fix.
 * - `inform`    The request actually succeeded but carries a notice to surface.
 */
export type ErrorStrategy = 'silent' | 'auto' | 'manual' | 'auth' | 'prompt' | 'inform'

export interface ApiErrorInfo {
  /** Message key from the backend, or a synthesized key for transport failures. */
  code: string
  /** Envelope Status, or the HTTP status for transport failures. */
  status: number
  /** Structured detail the backend attached (field names, bounds, moderation text). */
  data: unknown
  strategy: ErrorStrategy
  /** True when the same request can be sent again without user correction. */
  retryable: boolean
  /** True when retrying is safe to do automatically (once) without prompting. */
  autoRetryable: boolean
  /** True when the result is actually a success notice. */
  informational: boolean
}

/**
 * Per-code behavior. Only non-default decisions live here; everything else falls back
 * to `DEFAULT_STRATEGY` keyed by status so unknown codes still behave sanely.
 */
const KNOWN: Record<string, Partial<ApiErrorInfo>> = {
  // Session / auth: recovery in getData handles these; never as a raw error dialog.
  'Login.Required': { strategy: 'auth', retryable: false },
  'Login.Expired': { strategy: 'auth', retryable: false },
  'Login.Invalid': { strategy: 'prompt', retryable: false },
  'Login.Password.Invalid': { strategy: 'prompt', retryable: false },
  'Login.Not.Bound': { strategy: 'prompt', retryable: false },
  'Register.Failed': { strategy: 'manual', retryable: true },
  'Social.Verification.Failed': { strategy: 'manual', retryable: true },
  'Social.Validation.Failed': { strategy: 'manual', retryable: true },
  'Social.Blocked': { strategy: 'prompt', retryable: false },
  'Social.Already.Binded': { strategy: 'prompt', retryable: false },
  'Social.Email.Banned': { strategy: 'prompt', retryable: false },
  'Nickname.Duplicated': { strategy: 'prompt', retryable: false },
  'user.save.duplicate_login': { strategy: 'prompt', retryable: false },
  'validation.token_error': { strategy: 'prompt', retryable: false },
  'validation.too_often': { strategy: 'manual', retryable: true },

  // Transport / server: transient, worth an explicit retry, never auto for writes.
  'Server.Exception': { strategy: 'manual', retryable: true },
  'Server.Offline': { strategy: 'manual', retryable: true },
  'Network.Offline': { strategy: 'manual', retryable: true },
  'Request.Timeout': { strategy: 'manual', retryable: true },
  'Request.Timeout.Uncertain': { strategy: 'prompt', retryable: false },
  'Message.Send.Failed': { strategy: 'manual', retryable: true },
  'Standard.500': { strategy: 'manual', retryable: true },
  'Standard.503': { strategy: 'manual', retryable: true },
  'Input.Too.Large': { strategy: 'prompt', retryable: false },
  'Input.Parsing.Failed': { strategy: 'manual', retryable: true },

  // Input corrections the user can fix themselves.
  'Input.Field.Missing': { strategy: 'prompt', retryable: false },
  'Input.Field.Invalid': { strategy: 'prompt', retryable: false },
  'Input.Field.Illegal': { strategy: 'prompt', retryable: false },
  'Input.Missing': { strategy: 'prompt', retryable: false },
  'Input.Invalid.Url': { strategy: 'prompt', retryable: false },
  'Input.Invalid.Xml': { strategy: 'prompt', retryable: false },

  // Content / moderation.
  'Stopword.Blocked': { strategy: 'prompt', retryable: false },
  'Stopword.Blocked.Details': { strategy: 'prompt', retryable: false },
  'Stopword.Blocked.Moderated': { strategy: 'prompt', retryable: false },
  'Content.Not.Found': { strategy: 'prompt', retryable: false },
  'Content.Invalid': { strategy: 'prompt', retryable: false },
  'Comment.Not.Allowed': { strategy: 'prompt', retryable: false },
  'Comment.Cannot.Remove': { strategy: 'prompt', retryable: false },
  'Comment.Maximum': { strategy: 'prompt', retryable: false },
  'Upload.Illegal': { strategy: 'prompt', retryable: false },
  'Upload.Cancelled': { strategy: 'manual', retryable: true },

  // Permissions and roles.
  'User.Not.Allowed': { strategy: 'prompt', retryable: false },
  'User.Not.Found': { strategy: 'prompt', retryable: false },
  'Block.Not.Allowed': { strategy: 'prompt', retryable: false },
  'Collaborator.Maximum': { strategy: 'prompt', retryable: false },
  'Collaborator.Existed': { strategy: 'prompt', retryable: false },

  // Activity / economy.
  'Activity.Not.Started': { strategy: 'prompt', retryable: false },
  'Activity.Already.Finished': { strategy: 'prompt', retryable: false },
  'Activity.Bonus.Not.Available': { strategy: 'prompt', retryable: false },
  'Activity.Bonus.Received': { strategy: 'inform', retryable: false },
  'Cash.Not.Sufficient': { strategy: 'prompt', retryable: false },
  'Experience.Not.Enough': { strategy: 'prompt', retryable: false },
  'Redeem.Succeeded': { strategy: 'inform', retryable: false },
  'Redeem.Failed': { strategy: 'prompt', retryable: false },
  'Invitation.Handled': { strategy: 'inform', retryable: false },
  'Invitation.Already.Handled': { strategy: 'prompt', retryable: false },

  // Publish / report.
  'Report.Already': { strategy: 'prompt', retryable: false },
  'Report.Too.Frequent': { strategy: 'prompt', retryable: false },
  'Publish.Failed.1': { strategy: 'prompt', retryable: false },
  'Publish.Failed.2': { strategy: 'prompt', retryable: false },
  'Publish.Failed.3': { strategy: 'prompt', retryable: false },
  'Publish.Failed.4': { strategy: 'prompt', retryable: false },
  'Publish.Failed.5': { strategy: 'prompt', retryable: false },
  'Publish.Failed.6': { strategy: 'prompt', retryable: false },
  'Publish.Failed.7': { strategy: 'manual', retryable: true },
  'Publish.Failed.8': { strategy: 'prompt', retryable: false },

  // Region switching: needs a deliberate user decision.
  'Switch.Region.China': { strategy: 'prompt', retryable: false },
  'Switch.Region.China.Migrate': { strategy: 'prompt', retryable: false },
  'Switch.Region.US': { strategy: 'prompt', retryable: false },
  'Switch.Region.US.Migrate': { strategy: 'prompt', retryable: false },

  // Client / version.
  'Client.Incompatible': { strategy: 'prompt', retryable: false },
  'Demo.Version.Limited': { strategy: 'prompt', retryable: false },

  // In-app purchase.
  'IAP.Failed.1': { strategy: 'prompt', retryable: false },
  'IAP.Failed.2': { strategy: 'prompt', retryable: false },
  'IAP.Failed.3': { strategy: 'manual', retryable: true },
  'IAP.Failed.4': { strategy: 'prompt', retryable: false },
  'IAP.Failed.5': { strategy: 'prompt', retryable: false },
  'IAP.Failed.6': { strategy: 'prompt', retryable: false },
  'IAP.Failed.7': { strategy: 'manual', retryable: true },
  'Receipt.Validation.Failed': { strategy: 'prompt', retryable: false },
  'Receipt.Server.Failed': { strategy: 'manual', retryable: true },

  // Cross-service / sync (mostly backend-to-backend; surfaced for completeness).
  'Sync.Not.Authorized': { strategy: 'prompt', retryable: false },
  'Sync.Already.Running': { strategy: 'manual', retryable: true },
  'Configuration.Sync.Failed': { strategy: 'manual', retryable: true },
  'Configuration.Translate.Failed': { strategy: 'manual', retryable: true },
  'Configuration.Download.Failed': { strategy: 'manual', retryable: true },
  'Translate.Unknown.Type': { strategy: 'prompt', retryable: false },
  'Wrong.Service.Token': { strategy: 'prompt', retryable: false },
  'Timestamp.Expired': { strategy: 'manual', retryable: true },

  // Survey / feedback.
  'Survey.Unavailable': { strategy: 'prompt', retryable: false },
  'Survey.Completed': { strategy: 'inform', retryable: false },

  // OAuth.
  'OAuth.Invalid.Client': { strategy: 'prompt', retryable: false },
  'OAuth.Invalid.Code': { strategy: 'prompt', retryable: false },
}

/** Base decision by envelope status before per-code overrides are applied. */
const DEFAULT_STRATEGY: Record<number, ErrorStrategy> = {
  200: 'inform',
  400: 'prompt',
  401: 'prompt',
  403: 'prompt',
  404: 'prompt',
  409: 'manual',
  413: 'prompt',
  429: 'manual',
  500: 'manual',
  502: 'manual',
  503: 'manual',
  504: 'manual',
}

/** Splits a backend key such as `Stopword.Blocked.Details|limit` into its base code. */
export function baseCode(message: string): string {
  const pipe = message.indexOf('|')
  return pipe >= 0 ? message.slice(0, pipe) : message
}

/** Returns the detail segment a `Code|detail` message carries, or null. */
export function codeDetail(message: string): string | null {
  const pipe = message.indexOf('|')
  return pipe >= 0 ? message.slice(pipe + 1) : null
}

function inferStatusStrategy(status: number): ErrorStrategy {
  if (status === 0) return 'manual'
  return DEFAULT_STRATEGY[status] ?? (status >= 500 ? 'manual' : 'prompt')
}

/**
 * Classifies a backend envelope or transport failure into a behavior. Message keys may
 * carry a `|detail` suffix for moderation/limit details; the base code drives behavior.
 */
export function classifyApiError(result: ApiErrorLike | null | undefined): ApiErrorInfo {
  const status = typeof result?.Status === 'number' ? result.Status : 0
  const rawMessage = typeof result?.Message === 'string' ? result.Message : ''
  const networkFailure = status === 0 && (!rawMessage || rawMessage === 'Network Error')
  const code = baseCode(networkFailure ? 'Network.Offline' : rawMessage || `Standard.${status}`)
  const base = inferStatusStrategy(status)
  const known = KNOWN[code] ?? {}
  // `Input.<Type>.Outof.Bound` shares one behavior across field/text variants.
  const outOfBound = /^Input\.[A-Za-z]+\.Outof\.Bound$/.test(code)
    ? { strategy: 'prompt' as ErrorStrategy, retryable: false }
    : {}
  const strategy = (known.strategy ?? outOfBound.strategy ?? base) as ErrorStrategy
  const informational = strategy === 'inform'
  const retryable = known.retryable ?? (strategy === 'manual' || strategy === 'auto')
  const autoRetryable = strategy === 'auto'
  return {
    code,
    status,
    data: result?.Data ?? null,
    strategy,
    retryable,
    autoRetryable,
    informational,
  }
}
