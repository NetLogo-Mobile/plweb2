export default {
  login: {
    emailOrPhone: 'Email / Phone',
    password: 'Password 6~20 chars',
    confirm: 'Confirm',
    rememberMe: 'Remember me',
    token: 'Token',
    authCode: 'AuthCode',
    login: 'Login',
    loginByToken: 'Token Login',
    signup: 'Sign Up',
    signupClosed: 'Registration is not open yet',
    passwordAgain: 'Confirm Password',
    loginFailed: 'Login failed',
    autoLoginFailed: 'Auto login failed',
    loginError: 'Error occurred during login',
    wrong: 'incorrect username or password',
    loginRequired: 'Login required',
    loginContent:
      'You need to log in to access this page, or you can close this pop-up window and not log in for now',
    terms: 'I have read and agree to the {termsOfUse} and {privacyPolicy}',
    termsOfUse: 'Terms of Use',
    privacyPolicy: 'Privacy Policy',
    accountRequired: 'Enter your email address or phone number.',
    accountInvalid: 'Enter a valid email address or phone number.',
    passwordRequired: 'Enter your password.',
    termsRequired: 'Please accept the Terms of Use and Privacy Policy to continue.',
    forgotPassword: 'Forgot your password?',
    passwordHelp:
      'You can’t reset your password on the web. Get help in the Physics Lab app or contact support on the official website.',
    website: 'Physics Lab website',
    reLogin: 'Log back in to enable the latest configuration',
    reLoginContent:
      'The configuration item needs to be logged in again before it can be enabled, or you can close this pop-up window and not enable it for the time being',
  },
  cookieNotice: {
    title: 'Cookie notice',
    message:
      'We may use cookies or browser features to support sign-in, security, language preferences, and performance. This notice is informational only and does not save your choice separately.',
    dismiss: 'Got it',
  },
  networkStatus: {
    offline: {
      title: 'You are offline',
      message: 'No network connection is available. Cached data will be shown where possible.',
    },
    poor: {
      title: 'Poor network connection',
      message: 'Your connection is slow or data saving is enabled. Cached data may be shown.',
    },
  },
  circuitLab: {
    electromagnetismTitle: 'Electromagnetism lab',
    back: 'Go back',
    export: 'Export circuit',
    starting: 'Starting…',
    loading: 'Preparing the circuit workspace…',
    invalidDocument: 'This community item is not a readable circuit save.',
    loadFailed: 'Unable to load the community experiment.',
    startupFailed: 'The circuit editor failed to start.',
    startupProgress: 'Editor startup: {stage} ({state})',
    startupLastStage: 'Last reported startup stage: {stage}.',
    startupStages: {
      bootstrap: 'Bootstrap',
      catalog: 'Component catalog',
      scene: 'Scene resources',
      'engine-js': 'Engine JavaScript',
      wasm: 'WASM initialization',
      'editor-ready': 'First frame',
    },
    startupStates: {
      loading: 'in progress',
      ready: 'completed',
      failed: 'failed',
    },
    startupErrors: {
      network: 'The resource request was interrupted or failed.',
      http: 'The resource server returned an HTTP error.',
      mime: 'The resource has an unsupported content type.',
      parse: 'The resource could not be parsed.',
      runtime: 'Initialization or rendering failed.',
      unknown: 'The browser did not provide safe error details.',
    },
    failureStages: {
      startup: 'Editor startup',
      summary: 'Community summary request',
      experiment: 'Community save download',
      document: 'Save validation',
      import: 'Editor import',
    },
    failureTimedOut: 'The request timed out after {seconds} seconds.',
    failureNetwork: 'The network request was interrupted or failed.',
    failureEmptyResponse: 'The server returned no experiment data.',
    failureApiResponse: 'The server returned status {status} ({code}).',
    failureResourceStatus: 'A resource request returned HTTP {status}.',
    failureUnknown: 'The browser did not provide safe error details.',
    exportFailureStage: 'Export snapshot',
    continueEditing: 'Continue editing',
    retry: 'Retry',
    iframeTitle: 'Circuit experiment editor',
  },
  user: {
    logout: 'Log out',
    level: 'Level',
    clickToLogin: 'Click to login',
    noSignature: "there's nothing",
  },
  blackhole: {
    title: 'blackhole',
    participate: 'co-development',
  },
  worklist: {
    search: 'Search',
    titleFilter: 'Filter loaded works by title',
    author: 'Author ID',
    tag: 'Tags (comma-separated)',
    category: 'Category',
    sort: 'Sort by',
    reset: 'Reset',
    empty: 'No matching works',
    loadMore: 'Load more',
    latestWorks: 'Latest works',
    title: 'Work List',
    more: 'More »',
    sortDefault: 'Latest',
    sortPopularity: 'Popular',
    sortRandom: 'Random',
    categoryExperiment: 'Experiment',
    categoryDiscussion: 'Discussion',
    categoryModel: 'Model',
    works: 'Works',
    specialFavorite: 'Favorites',
    specialSupport: 'Supported',
    specialStar: 'Starred',
  },
  profile: {
    roles: {
      user: 'User',
      Oldtimer: 'Longtime Member',
      Volunteer: 'Volunteer',
      Junior: 'Junior Member',
      Emeritus: 'Emeritus Member',
      Editor: 'Editor',
      Administrator: 'Administrator',
      Banned: 'Banned',
      Teacher: 'Teacher',
    },
    fans: 'C-followers {count}', // C- marks an already-localized label for TagLarger.
    follows: 'C-following {count}', // TagLarger strips this prefix before display.
    coverTip: 'Click to enter cover works',
    works: 'works',
    comments: 'message board({count})',
    copyInternalLink: 'Copy Internal Link',
    copyExternalLink: 'Copy External Link',
    copyID: 'Copy ID',
    changeAvatar: 'Change Avatar',
  },
  comments: {
    send: 'Post comment',
    placeholder: 'Leave a message...',
    home: 'Home',
    area: 'Comment Area',
    title: "{name}'s {category}",
  },
  notfound: {
    title: '404 Not Found',
  },
  notifications: {
    title: 'Notifications',
    all: 'All',
    system: 'System Messages',
    comments: 'Replies and Comments',
    friends: 'Followers and Following',
    works: 'Works',
    admin: 'Admin Notifications',
  },
  friends: {
    title: 'Friends',
    following: 'Following',
    follower: 'Followers',
    volunteers: 'Volunteers',
    editors: 'Editors and Admins',
    retired: 'Retired Editors',
    baned: 'Banned',
    blocklist: 'My blocklist',
    search: 'Search friends',
    searchPlaceholder: 'Enter a nickname',
    noMatches: 'No matching friends',
    loadMore: 'Load more',
  },
  messagesI18n: {
    delete: 'Delete',
    errorOnDelete: 'Failed to delete message, please try again later',
  },
  errors: {
    unknownError:
      'An unknown error occurred, you can try refreshing the page,or use the settings to enable error display for more details',
    networkError: 'Network error, please check your connection',
    serverError: 'Server error, please try again later',
    contentFilter: 'The content you entered "...{word}..." contains inappropriate words',
    apiErrorTitle: 'Request Error',
    apiErrorMessage: '{path} returned {status}: {message}',
    tagNotFound: 'Tag {tag} not found',
    requestTimeout: 'Request timed out',
    retry: 'Retry',
    dismiss: 'Got it',
    goLogin: 'Sign in',
    api: {
      'Server.Exception': {
        title: 'The server hiccupped',
        message:
          'Something went wrong while the server handled this request. Try again in a moment — it usually recovers.',
      },
      'Server.Offline': {
        title: 'Server temporarily unavailable',
        message:
          'Online features may be unavailable for now. You can still browse what has loaded. Please try again later.',
      },
      'Network.Offline': {
        title: 'You appear to be offline',
        message: 'Check your Wi-Fi or mobile data, then try again once you are back online.',
      },
      'Request.Timeout': {
        title: 'The request timed out',
        message: 'The network was slow and the server did not respond in time. Please try again.',
      },
      'Request.Timeout.Uncertain': {
        title: 'Check whether the upload completed',
        message:
          'The server may have received this upload before the request timed out. Check the content status before trying again.',
      },
      'Standard.500': {
        title: 'The server hiccupped',
        message: 'The server hit an internal error. Please try again later.',
      },
      'Standard.503': {
        title: 'Service temporarily unavailable',
        message: 'The server is busy or under maintenance. Please try again later.',
      },
      'Input.Too.Large': {
        title: 'That is too large',
        message:
          'What you are sending exceeds the size the server allows. Please trim it and try again.',
      },
      'Input.Parsing.Failed': {
        title: 'The content could not be read',
        message:
          'The server could not parse this submission. Try again; if it keeps happening, please report it to us.',
      },
      'Input.Field.Missing': {
        title: 'A required field is empty',
        message: '{field} cannot be empty. Please fill it in and try again.',
      },
      'Input.Field.Invalid': {
        title: 'A field is not valid',
        message: '{field} is not in a valid format. Please check it and try again.',
      },
      'Input.Field.Illegal': {
        title: 'A field is not allowed',
        message: '{field} does not meet the requirements. Please edit it and try again.',
      },
      'Input.Missing': {
        title: 'Required information is missing',
        message: 'This request is missing required information. Please go back and try again.',
      },
      'Input.Invalid.Url': {
        title: 'Invalid link',
        message: 'The URL provided is not valid. Please check it and try again.',
      },
      'Input.Invalid.Xml': {
        title: 'Invalid file content',
        message: 'The XML content provided is not valid. Please check it and try again.',
      },
      'Input.Outof.Bound': {
        title: 'A value is out of range',
        message: '{field} must be between {min} and {max}. Please adjust it and try again.',
      },
      'Login.Required': {
        title: 'Sign-in required',
        message: 'You need to sign in to do this. Please sign in first.',
      },
      'Login.Expired': {
        title: 'Your session expired',
        message: 'You have been switched to guest. Sign in again to continue.',
      },
      'Login.Invalid': {
        title: 'Wrong account or password',
        message: 'Please check the account and password, then try again.',
      },
      'Login.Password.Invalid': {
        title: 'Wrong password',
        message: 'The password is incorrect. Please enter it again.',
      },
      'Login.Not.Bound': {
        title: 'No sign-in method bound',
        message:
          'This account has no email, phone, or other sign-in method bound yet. Please bind one in Settings.',
      },
      'Register.Failed': {
        title: 'Registration did not finish',
        message: 'Registration was interrupted. Please try again.',
      },
      'Social.Verification.Failed': {
        title: 'Social account verification failed',
        message:
          'We could not verify that social account. Please try again or use another sign-in method.',
      },
      'Social.Already.Binded': {
        title: 'Social account already bound',
        message:
          'This social account is already bound to another account. Please use a different one or sign in directly.',
      },
      'Social.Email.Banned': {
        title: 'Email provider not supported',
        message: 'This email provider is not allowed. Please use a different email.',
      },
      'Nickname.Duplicated': {
        title: 'Nickname taken',
        message: 'That nickname is already in use. Please choose another.',
      },
      'user.save.duplicate_login': {
        title: 'Already registered',
        message: 'This email or phone is already registered. Please sign in instead.',
      },
      'validation.token_error': {
        title: 'Wrong verification code',
        message: 'The verification code is incorrect. Please enter it again.',
      },
      'validation.too_often': {
        title: 'Too many attempts',
        message: 'A code was just sent. Please wait a moment before requesting another.',
      },
      'Stopword.Blocked': {
        title: 'Content contains inappropriate words',
        message:
          'Your content includes words that are not allowed. Please revise it and submit again.',
      },
      'Stopword.Blocked.Details': {
        title: 'Content contains inappropriate words',
        message: '{field} contains words that are not allowed. Please revise it and submit again.',
      },
      'Stopword.Blocked.Moderated': {
        title: 'Content did not pass review',
        message: 'This content touches on sensitive information. Please revise it and try again.',
      },
      'Content.Not.Found': {
        title: 'Content not found',
        message: 'This content may have been deleted, or you do not have permission to view it.',
      },
      'Content.Invalid': {
        title: 'Content unavailable',
        message: 'This content cannot be accessed right now. Please go back and try again.',
      },
      'Comment.Not.Allowed': {
        title: 'Cannot comment',
        message: 'Commenting is not allowed here — it may be closed or you may lack permission.',
      },
      'Comment.Cannot.Remove': {
        title: 'Cannot delete comment',
        message: 'You do not have permission to delete this comment.',
      },
      'Comment.Maximum': {
        title: 'Comment limit reached',
        message: 'This content has reached its reply limit, so no more comments can be added.',
      },
      'Upload.Illegal': {
        title: 'Upload not allowed',
        message:
          'The content to upload does not meet the requirements. Please check it and try again.',
      },
      'Upload.Cancelled': {
        title: 'Upload did not finish',
        message: 'The upload was interrupted. Please try again.',
      },
      'User.Not.Allowed': {
        title: 'Not permitted',
        message: 'You do not have permission to access this content or perform this action.',
      },
      'User.Not.Found': {
        title: 'User not found',
        message: 'We could not find that user. Please check and try again.',
      },
      'Block.Not.Allowed': {
        title: 'Cannot block this user',
        message: 'You cannot block administrators.',
      },
      'Collaborator.Maximum': {
        title: 'Too many collaborators',
        message: 'A work can have at most {max} collaborators.',
      },
      'Collaborator.Existed': {
        title: 'Already a collaborator',
        message: 'The selected user is already a collaborator on this work.',
      },
      'Activity.Not.Started': {
        title: 'Activity has not started',
        message: 'This activity has not started yet. Please come back later.',
      },
      'Activity.Already.Finished': {
        title: 'Activity has ended',
        message: 'This activity is already over. Catch it earlier next time!',
      },
      'Activity.Bonus.Not.Available': {
        title: 'Requirement not met yet',
        message: 'You have not met the requirements to claim this reward yet.',
      },
      'Activity.Bonus.Received': {
        title: 'Reward already claimed',
        message: 'You have already claimed this reward.',
      },
      'Cash.Not.Sufficient': {
        title: 'Not enough balance',
        message: 'You do not have enough coins for this action. Earn more coins first.',
      },
      'Experience.Not.Enough': {
        title: 'Not enough experience',
        message: 'Your experience is not enough to claim this reward.',
      },
      'Redeem.Succeeded': {
        title: 'Redeemed successfully',
        message: 'Your reward was redeemed successfully. Take a look!',
      },
      'Redeem.Failed': {
        title: 'Redemption failed',
        message: 'The code does not exist or has been used. Please check and try again.',
      },
      'Invitation.Handled': {
        title: 'Invitation handled',
        message: 'The invitation was handled successfully.',
      },
      'Invitation.Already.Handled': {
        title: 'Invitation already handled',
        message: 'This invitation was already handled earlier.',
      },
      'Report.Already': {
        title: 'Already reported',
        message: 'You have already reported this content.',
      },
      'Report.Too.Frequent': {
        title: 'Reporting too often',
        message: 'To prevent abuse, you can report once every {minutes} minutes.',
      },
      'Publish.Failed.1': {
        title: 'Title missing',
        message: 'Please enter a title for {field} before publishing.',
      },
      'Publish.Failed.2': {
        title: 'Description missing',
        message: 'Please enter a description for {field} before publishing.',
      },
      'Publish.Failed.3': {
        title: 'Tag missing',
        message: 'Please select at least one tag before publishing.',
      },
      'Publish.Failed.4': {
        title: 'Wrong category',
        message: 'Please choose a valid category before publishing.',
      },
      'Publish.Failed.5': {
        title: 'Content too small',
        message: '{field} needs at least two elements.',
      },
      'Publish.Failed.6': {
        title: 'Wrong tag',
        message: 'Please choose one of these tags: {options}.',
      },
      'Publish.Failed.7': {
        title: 'Publishing too often',
        message: 'Please do not publish too frequently. Try again later.',
      },
      'Publish.Failed.8': {
        title: 'Publish limit reached',
        message:
          'You have published too many works in a short time. Save locally and publish again later.',
      },
      'Switch.Region.China': {
        title: 'Switch to the China region',
        message:
          'This action must be done in the China region, operated by Turtle Sim LLC under US and Illinois law.',
      },
      'Switch.Region.China.Migrate': {
        title: 'Switch to the China region',
        message:
          'This action must be done in the China region and creates a linked account. To sign in there, rebind your email, phone, or other method. Operated by Turtle Sim LLC.',
      },
      'Switch.Region.US': {
        title: 'Switch to the Global region',
        message:
          'This action must be done in the Global region, operated by Turtle Sim LLC under US and Illinois law.',
      },
      'Switch.Region.US.Migrate': {
        title: 'Switch to the Global region',
        message:
          'This action must be done in the Global region and creates a linked account. To sign in there, rebind your email, phone, or other method. Operated by Turtle Sim LLC.',
      },
      'Client.Incompatible': {
        title: 'App version too old',
        message:
          'Your app version is not compatible with the server. Please update to the latest version and try again.',
      },
      'Demo.Version.Limited': {
        title: 'Demo limitations',
        message: 'You are on the demo version, so some features are unavailable.',
      },
      'IAP.Failed.1': {
        title: 'Cannot start purchase',
        message: 'In-app purchases are not enabled on your device.',
      },
      'IAP.Failed.2': {
        title: 'Purchase cancelled',
        message: 'You cancelled this purchase.',
      },
      'IAP.Failed.3': {
        title: 'Invalid purchase info',
        message: 'The purchase identifier is invalid. Please try again.',
      },
      'IAP.Failed.4': {
        title: 'Purchase not allowed',
        message: 'This device is not allowed to make purchases.',
      },
      'IAP.Failed.5': {
        title: 'Unavailable in your region',
        message: 'This purchase item is not available in your region.',
      },
      'IAP.Failed.6': {
        title: 'Nothing to restore',
        message: 'No in-app purchase order was found to restore.',
      },
      'IAP.Failed.7': {
        title: 'Store is getting ready',
        message: 'Waiting for the store service to be ready. Please try again shortly.',
      },
      'Receipt.Validation.Failed': {
        title: 'Order verification failed',
        message: 'We could not verify your in-app purchase order. Please contact our support.',
      },
      'Receipt.Server.Failed': {
        title: 'Order verification failed',
        message: 'The verification service is temporarily unavailable. Please try again later.',
      },
      'Sync.Not.Authorized': {
        title: 'Not allowed to sync',
        message: 'This sync request is not authorized.',
      },
      'Sync.Already.Running': {
        title: 'Sync already running',
        message: 'A sync task is already running. Please try again later.',
      },
      'Configuration.Sync.Failed': {
        title: 'Configuration sync failed',
        message: 'The configuration sync did not finish. Please try again later.',
      },
      'Configuration.Translate.Failed': {
        title: 'Translation write-back failed',
        message: 'The translation result could not be written. Please try again later.',
      },
      'Configuration.Download.Failed': {
        title: 'Configuration download failed',
        message: 'The configuration download did not finish. Please try again later.',
      },
      'Translate.Unknown.Type': {
        title: 'Unknown translation type',
        message: 'An unsupported translation type was requested. Please check and try again.',
      },
      'Wrong.Service.Token': {
        title: 'Service token rejected',
        message: 'Service token validation failed. Please check the configuration.',
      },
      'Timestamp.Expired': {
        title: 'Request expired',
        message: 'The request timestamp has expired. Please try again.',
      },
      'Survey.Unavailable': {
        title: 'Survey unavailable',
        message: 'This survey cannot be filled in right now; it may be closed.',
      },
      'Survey.Completed': {
        title: 'Survey already submitted',
        message: 'You have already submitted this survey.',
      },
      'OAuth.Invalid.Client': {
        title: 'App authorization failed',
        message: 'The authorizing app credentials are invalid, so sign-in cannot complete.',
      },
      'OAuth.Invalid.Code': {
        title: 'Invalid authorization code',
        message: 'The authorization code is invalid or expired. Please authorize again.',
      },
      fallback: {
        title: 'The request failed',
        message:
          'The action did not complete ({status}). Please try again later; if it keeps failing, report it to us.',
      },
    },
  },
  expeSummary: {
    enterExp: 'Enter experience ',
    introTab: 'Intro',
    intro: 'Experiment Introduction',
    wordCount: 'Word Count: {count}',
    comments: 'comments',
    copyID: 'Copy Work ID',
    copyInternalLink: 'Copy Internal Link',
    copyExternalLink: 'Copy External Link',
    changeCover: 'Change Cover',
    editWork: 'Edit Work',
    confirmOpenApp: 'Open the Physics Lab app? If it is not installed, cancel to keep reading here.',
    readContent: 'Read full content',
    unsupportedExperiment: 'This experiment is not supported in the web lab yet',
  },
  date: {
    justNow: 'Just now',
    minutesAgo: '{minutes} minutes ago',
    hoursAgo: '{hours} hours ago',
    yesterday: 'Yesterday',
    dayBeforeYesterday: 'The day before yesterday',
  },
  userCard: {
    follow: 'Follow user',
    unFollow: 'Unfollow user',
    cantFollowYourself: 'You cannot follow yourself',
    following: 'Following',
    follower: 'Followers',
    viewProfile: 'View profile',
    stars: 'Stars',
    fragments: 'Fragments',
  },
  settings: {
    language: 'Language',
    settings: 'settings',
    general: 'General',
    developer: 'Developer Options',
    mermaid: 'Mermaid Rendering',
    apiBaseUrl: 'Custom Server Base URL',
    staticBaseUrl: 'Image Host Base URL',
    debugger: 'Collect Debug Logs',
    autoOpenCopiedLink: 'Auto-open copied work/user links',
    exportLogs: 'Export Error Logs',
    languageChangeTitle: 'Language Changed',
    languageChangeContent: 'Some features need to re-login to apply the new language completely',
    languageOptions: {
      chinese: '简体中文',
      english: 'English',
      german: 'Deutsch',
      japanese: '日本語',
      french: 'Français',
    },
    debuggerOptions: {
      on: 'On',
      off: 'Off',
    },
  },
  mdEditor: {
    title: 'Markdown Editor',
    refreshWorks: 'Refresh',
    workListAria: 'Work list',
    searchPlaceholder: 'Search works',
    emptyWorks: 'No editable works.',
    subjectPlaceholder: 'Title',
    publish: 'Publish',
    previewTitle: 'Preview',
    rendering: 'Rendering...',
    selectWork: 'Select a work on the left.',
    loginRequiredTitle: 'Login required',
    loginRequiredContent: 'Log in before editing works.',
    login: 'Login',
    save: 'Save',
    saveSuccess: 'Saved',
    emptyPreview: 'No content',
    untitled: 'Untitled',
    noPermission: 'This account cannot edit this work.',
    readSummaryFailed: 'Failed to read work summary: {status}',
    fetchWorksFailed: 'Failed to fetch works: {status}',
    readWorkspaceFailed: 'Failed to read workspace: {status}',
    saveWorkFailed: 'Failed to save work: {status}',
    changeCover: 'Change Cover',
    uploadImgHint: 'Image upload is not supported yet',
    editTags: 'Edit Tags',
    tagPlaceholder: 'Type tag and press Enter',
  },
  about: {
    slogan1: 'Build',
    slogan2: 'Community',
    slogan3: 'Together',
    type1: 'Connect community everywhere',
    type2: 'More advanced features',
    type3: 'do i need to write sth more?',
    type4: 'What are you waiting for?',
    type5: 'There will be nothing......',
    type6: 'Boom!',
    type7: 'Just kidding....',
    type8: 'You will not receive an achievement',
  },
  footer: {
    home: 'Home',
    blackHole: 'Black Hole',
    friends: 'Friends',
    notifications: 'Notifications',
  },
  ui: {
    messages: {
      loading: 'Loading...',
      noMore: 'No more',
      followSuccess: 'Follow successful',
      unfollowSuccess: 'Unfollow successful',
      rateLimitExceeded: 'Too frequent requests',
      copySuccess: 'Copied',
      copyIDSuccess: 'ID copied successfully',
      copyInternalLinkSuccess: 'Internal link copied successfully',
      copyFailed: 'Failed to copy text',
      uploadSuccess: 'Cover changed successfully',
      uploadFailed: 'Failed to upload file',
      changeCoverFailed: 'Failed to change cover, please try again later',
      avatarUploadSuccess: 'Avatar changed successfully',
      avatarUploadFailed: 'Failed to change avatar, please try again later',
      avatarFileTypeInvalid: 'Only image files are supported',
      avatarFileSizeExceeded: 'Image must be 1MB or smaller',
      replyToUser: 'Reply ',
      loginRequiredFirst: 'Please login first',
      openLinkFailed: 'Failed to open link',
    },
    labels: {
      my: 'My',
      circuitExp: 'Circuit Experiment',
      astrophysicsExp: 'Astrophysics Experiment',
      electromagneticsExp: 'Electromagnetics Experiment',
    },
    ok: 'OK',
    cancel: 'Cancel',
    close: 'Close',
    retrying: 'Retrying...',
    retrySuccess: 'Retry succeeded',
    retryFailed: 'Retry failed',
  },
}
