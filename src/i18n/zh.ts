export default {
  login: {
    emailOrPhone: '邮箱 / 手机',
    password: '密码 6~20 位',
    confirm: '确认',
    rememberMe: '记住我',
    token: 'Token',
    authCode: 'AuthCode',
    login: '登录',
    loginByToken: 'Token登录',
    signup: '注册',
    signupClosed: '暂不开放注册功能',
    passwordAgain: '确认密码',
    loginFailed: '登录失败',
    autoLoginFailed: '自动登录失败',
    loginError: '登录过程中发生错误',
    wrong: '用户名或密码错误',
    loginRequired: '需要登录',
    loginContent: '您需要登录才能访问此页面，或者可以关闭此弹窗暂时不登录',
    terms:
      "请阅读并同意我们的<a href='http://www.turtlesim.com/products/Term-Of-Use.txt' target='_blank'>使用条款</a>和<a href='https://turtlesim.com/products/Privacy-Policy.txt' target='_blank'>隐私政策</a>",
    reLogin: '重新登录以启用最新配置',
    reLoginContent: '配置项需要重新登录以后才能启用，也可以关闭此弹窗暂时不启用',
  },
  cookieNotice: {
    title: 'Cookie 提示',
    message: '我们使用 Cookie ！',
    dismiss: '知道了',
  },
  networkStatus: {
    offline: {
      title: '当前处于离线状态',
      message: '未检测到网络连接，我们将在可用时读取并显示缓存数据。',
    },
    poor: {
      title: '当前网络连接较差',
      message: '网络速度较慢或已启用流量节省，我们可能会读取并显示缓存数据。',
    },
  },
  circuitLab: {
    electromagnetismTitle: '电磁实验',
    back: '返回',
    export: '导出存档',
    starting: '正在启动…',
    loading: '正在准备电路实验空间…',
    invalidDocument: '该社区作品不是可读取的电路存档。',
    loadFailed: '无法读取社区实验。',
    startupFailed: '电路编辑器启动失败。',
    startupProgress: '编辑器启动：{stage}（{state}）',
    startupLastStage: '最后报告的启动阶段：{stage}。',
    startupStages: {
      bootstrap: '启动引导',
      catalog: '元件目录',
      scene: '场景资源',
      'engine-js': '引擎 JavaScript',
      wasm: 'WASM 初始化',
      'editor-ready': '首帧渲染',
    },
    startupStates: {
      loading: '进行中',
      ready: '已完成',
      failed: '失败',
    },
    startupErrors: {
      network: '资源请求中断或失败。',
      http: '资源服务器返回 HTTP 错误。',
      mime: '资源的内容类型不受支持。',
      parse: '无法解析资源内容。',
      runtime: '初始化或渲染失败。',
      unknown: '浏览器没有提供可安全显示的错误详情。',
    },
    failureStages: {
      startup: '编辑器启动',
      summary: '读取社区摘要',
      experiment: '下载社区存档',
      document: '解析存档',
      import: '导入编辑器',
    },
    failureTimedOut: '请求在 {seconds} 秒后超时。',
    failureNetwork: '网络请求中断或失败。',
    failureEmptyResponse: '服务器未返回实验数据。',
    failureApiResponse: '服务器返回状态 {status}（{code}）。',
    failureResourceStatus: '资源请求返回 HTTP {status}。',
    failureUnknown: '浏览器没有提供可安全显示的错误详情。',
    exportFailureStage: '导出快照',
    continueEditing: '继续编辑',
    retry: '重试',
    iframeTitle: '电路实验编辑器',
  },
  user: {
    level: '等级',
    clickToLogin: '点击登录',
    noSignature: '这个人很神秘，什么也没有写',
  },
  blackhole: {
    title: '黑洞',
    participate: '参与开发',
  },
  worklist: {
    title: '作品列表',
    more: '更多 »',
    sortDefault: '最新',
    sortPopularity: '热门',
    sortRandom: '随机',
    categoryExperiment: '实验',
    categoryDiscussion: '讨论',
    categoryModel: '模型',
    works: '作品',
    specialFavorite: '收藏',
    specialSupport: '支持',
    specialStar: '星标',
  },
  profile: {
    fans: 'C-粉丝 {count}', // C- marks an already-localized label for TagLarger.
    follows: 'C-关注 {count}', // TagLarger strips this prefix before display.
    coverTip: '点击进入封面作品',
    works: '作品',
    comments: '留言板({count})',
    copyInternalLink: '复制用户链接',
    copyExternalLink: '复制分享链接',
    copyID: '复制ID',
    changeAvatar: '更换头像',
  },
  comments: {
    placeholder: '发布一条友善的言论',
    home: '主页',
    area: '评论区',
    title: '{name} 的 {category}',
  },
  notfound: {
    title: '404 未找到',
  },
  notifications: {
    title: '通知',
    all: '全部',
    system: '系统消息',
    comments: '回复和评论',
    friends: '关注和粉丝',
    works: '作品',
    admin: '管理通知',
  },
  friends: {
    title: '好友',
    following: '关注',
    follower: '粉丝',
    volunteers: '志愿者',
    editors: '编辑和管理员',
    retired: '荣休编辑',
    baned: '小黑屋',
  },
  messagesI18n: {
    delete: '删除',
    errorOnDelete: '删除消息失败，请稍后再试',
  },
  errors: {
    unknownError: '发生未知错误，可以尝试刷新页面，或者在设置内打卡显示错误查看详细信息',
    networkError: '网络错误，请检查您的网络连接',
    serverError: '服务器发生错误，请稍后再试',
    contentFilter: '您输入的内容"...{word}..."中包含不适合词句',
    apiErrorTitle: '请求错误',
    apiErrorMessage: '{path} 返回 {status}：{message}',
    tagNotFound: '标签 {tag} 未找到',
    requestTimeout: '请求超时',
    retry: '重试',
    dismiss: '我知道了',
    goLogin: '去登录',
    api: {
      'Server.Exception': {
        title: '服务器开小差了',
        message: '服务器处理这次请求时出了点问题。稍等片刻再试一次，通常就能恢复。',
      },
      'Server.Offline': {
        title: '服务器暂时不可用',
        message: '联网功能可能暂时无法使用，你仍可浏览已加载的内容。请稍后再试。',
      },
      'Network.Offline': {
        title: '网络似乎断开了',
        message: '请检查 Wi-Fi 或移动数据是否正常，恢复网络后再试。',
      },
      'Request.Timeout': {
        title: '请求超时了',
        message: '网络有点慢，服务器没能及时响应。请稍后重试。',
      },
      'Request.Timeout.Uncertain': {
        title: '请先确认上传结果',
        message: '请求超时前，服务器可能已收到这次上传。请先查看内容状态，再决定是否重试。',
      },
      'Standard.500': {
        title: '服务器开小差了',
        message: '服务器内部出错，请稍后重试。',
      },
      'Standard.503': {
        title: '服务暂时不可用',
        message: '服务器正在维护或繁忙，请稍后重试。',
      },
      'Input.Too.Large': {
        title: '内容太大了',
        message: '要发送的内容超过了服务器允许的大小，请精简后再试。',
      },
      'Input.Parsing.Failed': {
        title: '内容格式有误',
        message: '服务器无法解析这次提交的内容，请重试；若反复出现，请反馈给我们。',
      },
      'Input.Field.Missing': {
        title: '有必填项没填',
        message: '{field} 不能为空，请补充后再试。',
      },
      'Input.Field.Invalid': {
        title: '有一项填写不正确',
        message: '{field} 的格式不正确，请检查后重试。',
      },
      'Input.Field.Illegal': {
        title: '有一项内容不合规',
        message: '{field} 的内容不符合要求，请修改后重试。',
      },
      'Input.Missing': {
        title: '缺少必要信息',
        message: '这次请求缺少必要的信息，请返回重试。',
      },
      'Input.Invalid.Url': {
        title: '链接无效',
        message: '提供的网址格式不正确，请检查后重试。',
      },
      'Input.Invalid.Xml': {
        title: '文件内容有误',
        message: '提供的 XML 内容格式不正确，请检查后重试。',
      },
      'Input.Outof.Bound': {
        title: '有一项超出范围',
        message: '{field} 需要在 {min} 到 {max} 之间，请修改后重试。',
      },
      'Login.Required': {
        title: '需要登录',
        message: '登录后才能进行这项操作，请先登录。',
      },
      'Login.Expired': {
        title: '登录已过期',
        message: '你的登录状态已过期，已切换为游客。重新登录后即可继续。',
      },
      'Login.Invalid': {
        title: '账号或密码错误',
        message: '请检查输入的账号和密码后重试。',
      },
      'Login.Password.Invalid': {
        title: '密码错误',
        message: '密码不正确，请重新输入。',
      },
      'Login.Not.Bound': {
        title: '还没有绑定登录方式',
        message: '这个账号尚未绑定邮箱、手机或其他登录方式，请先在设置中绑定。',
      },
      'Register.Failed': {
        title: '注册没有完成',
        message: '注册过程被打断了，请重试。',
      },
      'Social.Verification.Failed': {
        title: '社交账号验证失败',
        message: '未能验证该社交账号，请重试或换一个登录方式。',
      },
      'Social.Already.Binded': {
        title: '社交账号已被绑定',
        message: '这个社交账号已经绑定到其他账号了，请更换或直接登录。',
      },
      'Social.Email.Banned': {
        title: '邮箱服务商不支持',
        message: '当前邮箱服务商不可用，请更换其他邮箱。',
      },
      'Nickname.Duplicated': {
        title: '昵称已被使用',
        message: '这个昵称已经有人用了，换一个再试。',
      },
      'user.save.duplicate_login': {
        title: '该信息已被注册',
        message: '这个邮箱或手机号已经注册过了，请直接登录。',
      },
      'validation.token_error': {
        title: '验证码不正确',
        message: '输入的验证码有误，请重新输入。',
      },
      'validation.too_often': {
        title: '操作太频繁了',
        message: '验证码刚发过，请稍等片刻再获取。',
      },
      'Stopword.Blocked': {
        title: '内容包含不适宜字句',
        message: '你输入的内容里有不适宜的词语，请修改后再提交。',
      },
      'Stopword.Blocked.Details': {
        title: '内容包含不适宜字句',
        message: '{field} 中包含不适宜的词语，请修改后再提交。',
      },
      'Stopword.Blocked.Moderated': {
        title: '内容未通过审核',
        message: '这段内容涉及敏感信息，请修改后重试。',
      },
      'Content.Not.Found': {
        title: '内容不存在',
        message: '该内容可能已被删除，或者你没有查看权限。',
      },
      'Content.Invalid': {
        title: '内容不可用',
        message: '该内容当前无法访问，请返回后重试。',
      },
      'Comment.Not.Allowed': {
        title: '无法评论',
        message: '这项内容当前不允许评论，可能已关闭评论或你没有权限。',
      },
      'Comment.Cannot.Remove': {
        title: '无法删除评论',
        message: '你没有权限删除这条评论。',
      },
      'Comment.Maximum': {
        title: '评论数量已满',
        message: '这个内容已经达到回复上限，无法再评论了。',
      },
      'Upload.Illegal': {
        title: '上传内容不合规',
        message: '待上传的内容不符合要求，请检查后重试。',
      },
      'Upload.Cancelled': {
        title: '上传没有完成',
        message: '上传被中断了，请重试。',
      },
      'User.Not.Allowed': {
        title: '没有操作权限',
        message: '你没有权限访问该内容或执行这项操作。',
      },
      'User.Not.Found': {
        title: '找不到该用户',
        message: '没有找到你要查找的用户，请确认后重试。',
      },
      'Block.Not.Allowed': {
        title: '无法屏蔽该用户',
        message: '你不能屏蔽管理人员。',
      },
      'Collaborator.Maximum': {
        title: '合作者已达上限',
        message: '作品最多只能有 {max} 位合作者。',
      },
      'Collaborator.Existed': {
        title: '已经是合作者',
        message: '你选择的用户已经是该作品的合作者了。',
      },
      'Activity.Not.Started': {
        title: '活动还没开始',
        message: '这个活动尚未开始，请稍后再来。',
      },
      'Activity.Already.Finished': {
        title: '活动已结束',
        message: '这个活动已经结束了，下次记得早点来。',
      },
      'Activity.Bonus.Not.Available': {
        title: '还没达成领取条件',
        message: '你还没有满足领取奖励的条件，继续努力吧。',
      },
      'Activity.Bonus.Received': {
        title: '奖励已领取',
        message: '这项奖励你已经领过了。',
      },
      'Cash.Not.Sufficient': {
        title: '余额不足',
        message: '当前的金币不足以完成这次操作，请先获取更多金币。',
      },
      'Experience.Not.Enough': {
        title: '经验值不足',
        message: '你的经验值还不足以领取该奖励。',
      },
      'Redeem.Succeeded': {
        title: '兑换成功',
        message: '奖励已经兑换成功，去看看吧。',
      },
      'Redeem.Failed': {
        title: '兑换失败',
        message: '兑换码不存在或已被使用，请检查后重试。',
      },
      'Invitation.Handled': {
        title: '已处理邀请',
        message: '邀请已成功处理。',
      },
      'Invitation.Already.Handled': {
        title: '邀请已处理过',
        message: '这条邀请之前已经处理过了。',
      },
      'Report.Already': {
        title: '已经上报过了',
        message: '你已经上报过这项内容了。',
      },
      'Report.Too.Frequent': {
        title: '上报太频繁了',
        message: '为了避免滥用，每 {minutes} 分钟只能上报一次。',
      },
      'Publish.Failed.1': {
        title: '缺少标题',
        message: '请填写 {field} 的标题后再发布。',
      },
      'Publish.Failed.2': {
        title: '缺少介绍',
        message: '请填写 {field} 的介绍内容后再发布。',
      },
      'Publish.Failed.3': {
        title: '缺少标签',
        message: '请至少选择一个标签后再发布。',
      },
      'Publish.Failed.4': {
        title: '分类不正确',
        message: '请选择正确的分类后再发布。',
      },
      'Publish.Failed.5': {
        title: '作品内容太少',
        message: '{field} 至少需要包含两个元件。',
      },
      'Publish.Failed.6': {
        title: '标签选择不正确',
        message: '请从下列标签中选择一个：{options}。',
      },
      'Publish.Failed.7': {
        title: '发布太频繁了',
        message: '请不要过于频繁地发布内容，稍后再试。',
      },
      'Publish.Failed.8': {
        title: '发布次数已达上限',
        message: '短时间内发布的作品过多，请先保存到本地，等一会儿再发布。',
      },
      'Switch.Region.China': {
        title: '需要切换到中文区',
        message:
          '这项操作需要在中文区进行。中文区由 Turtle Sim LLC 运营，按美国和伊利诺伊州法律法规运作。',
      },
      'Switch.Region.China.Migrate': {
        title: '需要切换到中文区',
        message:
          '这项操作需要在中文区进行，并会创建一个关联账号。若要在中文区登录，需要重新绑定邮箱、手机或其他登录方式。中文区由 Turtle Sim LLC 运营。',
      },
      'Switch.Region.US': {
        title: '需要切换到全球区',
        message:
          '这项操作需要在全球区进行。全球区由 Turtle Sim LLC 运营，按美国和伊利诺伊州法律法规运作。',
      },
      'Switch.Region.US.Migrate': {
        title: '需要切换到全球区',
        message:
          '这项操作需要在全球区进行，并会创建一个关联账号。若要在全球区登录，需要重新绑定邮箱、手机或其他登录方式。全球区由 Turtle Sim LLC 运营。',
      },
      'Client.Incompatible': {
        title: '客户端版本过旧',
        message: '当前客户端版本与服务器不兼容，请升级到最新版本后再试。',
      },
      'Demo.Version.Limited': {
        title: '演示版功能受限',
        message: '你正在使用演示版本，部分功能不可用。',
      },
      'IAP.Failed.1': {
        title: '无法发起内购',
        message: '你的设备上未启用应用内购买。',
      },
      'IAP.Failed.2': {
        title: '已取消充值',
        message: '你取消了本次充值。',
      },
      'IAP.Failed.3': {
        title: '购买信息无效',
        message: '提交的购买标识无效，请重试。',
      },
      'IAP.Failed.4': {
        title: '不允许发起充值',
        message: '当前设备未获准发起充值。',
      },
      'IAP.Failed.5': {
        title: '该地区不可用',
        message: '这个充值项目在你的所在区域暂不支持。',
      },
      'IAP.Failed.6': {
        title: '没有可恢复的订单',
        message: '没有找到可以恢复的内购订单。',
      },
      'IAP.Failed.7': {
        title: '商城正在准备',
        message: '正在等待商城服务就绪，请稍候重试。',
      },
      'Receipt.Validation.Failed': {
        title: '订单验证失败',
        message: '未能验证你的内购订单，请联系我们的客服处理。',
      },
      'Receipt.Server.Failed': {
        title: '订单验证暂时失败',
        message: '验证服务暂时不可用，请稍后重试。',
      },
      'Sync.Not.Authorized': {
        title: '没有同步权限',
        message: '这次同步请求未获授权。',
      },
      'Sync.Already.Running': {
        title: '同步正在进行',
        message: '已有同步任务在运行，请稍后再试。',
      },
      'Configuration.Sync.Failed': {
        title: '配置同步失败',
        message: '配置同步未能完成，请稍后重试。',
      },
      'Configuration.Translate.Failed': {
        title: '翻译写入失败',
        message: '翻译结果未能写入，请稍后重试。',
      },
      'Configuration.Download.Failed': {
        title: '配置下载失败',
        message: '配置下载未能完成，请稍后重试。',
      },
      'Translate.Unknown.Type': {
        title: '未知的翻译类型',
        message: '请求了不受支持的翻译类型，请检查后重试。',
      },
      'Wrong.Service.Token': {
        title: '服务凭证错误',
        message: '服务凭证验证失败，请检查配置。',
      },
      'Timestamp.Expired': {
        title: '请求已过期',
        message: '请求的时间戳已过期，请重试。',
      },
      'Survey.Unavailable': {
        title: '问卷不可用',
        message: '这份问卷当前无法填写，可能已关闭。',
      },
      'Survey.Completed': {
        title: '问卷已提交',
        message: '你已经提交过这份问卷了。',
      },
      'OAuth.Invalid.Client': {
        title: '应用授权失败',
        message: '授权应用的凭据无效，无法完成登录。',
      },
      'OAuth.Invalid.Code': {
        title: '授权码无效',
        message: '授权码无效或已过期，请重新授权。',
      },
      fallback: {
        title: '请求没有成功',
        message: '操作未能完成（{status}），请稍后重试；若持续出错，请反馈给我们。',
      },
    },
  },
  expeSummary: {
    enterExp: '进入实验 ',
    introTab: '简介',
    intro: '实验介绍',
    wordCount: '字数统计：{count}',
    comments: '评论',
    copyID: '复制作品ID',
    copyInternalLink: '复制内部链接',
    copyExternalLink: '复制外部链接',
    changeCover: '更换封面',
    editWork: '编辑作品',
  },
  date: {
    justNow: '刚刚',
    minutesAgo: '{minutes} 分钟前',
    hoursAgo: '{hours} 小时前',
    yesterday: '昨天',
    dayBeforeYesterday: '前天',
  },
  userCard: {
    follow: '关注用户',
    unFollow: '取消关注用户',
    cantFollowYourself: '不能关注你自己',
    following: '关注',
    follower: '粉丝',
  },
  settings: {
    language: '界面语言',
    settings: '应用设置',
    general: '通用设置',
    developer: '开发人员选项',
    mermaid: 'Mermaid 渲染',
    apiBaseUrl: '自定义服务器 Base URL',
    staticBaseUrl: '图床 Base URL',
    debugger: '收集调试信息',
    autoOpenCopiedLink: '粘贴后自动打开作品/用户链接',
    exportLogs: '导出错误日志',
    languageChangeTitle: '语言已切换',
    languageChangeContent: '部分功能需要重新登录才能完全应用新语言',
    languageOptions: {
      chinese: '简体中文',
      english: 'English',
      german: 'Deutsch',
      japanese: '日本語',
      french: 'Français',
    },
    debuggerOptions: {
      on: '开启',
      off: '关闭',
    },
  },
  mdEditor: {
    title: 'Markdown 编辑器',
    refreshWorks: '刷新作品',
    workListAria: '作品列表',
    searchPlaceholder: '搜索作品',
    emptyWorks: '没有可编辑的作品。',
    subjectPlaceholder: '标题',
    publish: '发布',
    previewTitle: '预览',
    rendering: '渲染中...',
    selectWork: '请从左侧选择作品。',
    loginRequiredTitle: '需要登录',
    loginRequiredContent: '请先登录后再编辑作品。',
    login: '去登录',
    save: '保存',
    saveSuccess: '保存成功',
    emptyPreview: '暂无内容',
    untitled: '未命名',
    noPermission: '当前账号没有编辑该作品的权限。',
    readSummaryFailed: '读取作品摘要失败：{status}',
    fetchWorksFailed: '获取作品列表失败：{status}',
    readWorkspaceFailed: '读取工作区失败：{status}',
    saveWorkFailed: '保存作品失败：{status}',
    changeCover: '更换封面',
    uploadImgHint: '暂不支持图片上传',
    editTags: '编辑标签',
    tagPlaceholder: '输入标签后回车',
  },
  about: {
    slogan1: '一起',
    slogan2: '建设',
    slogan3: '社区',
    type1: '连接世界各地的社区',
    type2: '更多高级功能',
    type3: '还需要写点什么吗？',
    type4: '你还在等什么？',
    type5: '这里什么都不会有……',
    type6: '砰！',
    type7: '开个玩笑……',
    type8: '你不会获得任何成就',
  },
  footer: {
    home: '首页',
    blackHole: '黑洞',
    friends: '好友',
    notifications: '通知',
  },
  ui: {
    messages: {
      loading: '加载中...',
      noMore: '没有更多了',
      followSuccess: '关注成功',
      unfollowSuccess: '取关成功',
      rateLimitExceeded: '服务器繁忙，请稍等。',
      copySuccess: '复制成功',
      copyIDSuccess: '用户ID复制成功',
      copyInternalLinkSuccess: '内部链接复制成功',
      copyFailed: '复制失败',
      uploadSuccess: '封面更换成功',
      uploadFailed: '上传失败',
      changeCoverFailed: '更换封面失败，请稍后再试',
      avatarUploadSuccess: '头像更换成功',
      avatarUploadFailed: '更换头像失败，请稍后再试',
      avatarFileTypeInvalid: '仅支持图片文件',
      avatarFileSizeExceeded: '图片大小不能超过 1MB',
      replyToUser: '回复 ',
      loginRequiredFirst: '请先登录',
      openLinkFailed: '打开链接失败',
    },
    labels: {
      my: '我的',
      circuitExp: '电学实验',
      astrophysicsExp: '天体物理实验',
      electromagneticsExp: '电与磁实验',
    },
    ok: '确定',
    cancel: '取消',
    retrying: '重试中...',
    retrySuccess: '重试成功',
    retryFailed: '重试失败',
  },
}
