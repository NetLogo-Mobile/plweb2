export default {
  login: {
    emailOrPhone: 'メール / 電話',
    password: 'パスワード 6~20 文字',
    confirm: '確認',
    rememberMe: 'ログイン情報を保存',
    token: 'トークン',
    authCode: '認証コード',
    login: 'ログイン',
    loginByToken: 'トークンでログイン',
    signup: 'サインアップ',
    signupClosed: '登録は現在利用できません',
    passwordAgain: 'パスワードを確認',
    loginFailed: 'ログインに失敗しました',
    autoLoginFailed: '自動ログインに失敗しました',
    loginError: 'ログイン中にエラーが発生しました',
    wrong: 'ユーザー名またはパスワードが正しくありません',
    loginRequired: 'ログインが必要です',
    loginContent:
      'このページにアクセスするにはログインする必要があります。ポップアップを閉じてスキップすることもできます',
    terms: '{termsOfUse}と{privacyPolicy}を読み、同意します',
    termsOfUse: '利用規約',
    privacyPolicy: 'プライバシーポリシー',
    accountRequired: 'メールアドレスまたは電話番号を入力してください。',
    accountInvalid: '有効なメールアドレスまたは電話番号を入力してください。',
    passwordRequired: 'パスワードを入力してください。',
    termsRequired: '利用規約とプライバシーポリシーに同意してください。',
    forgotPassword: 'パスワードをお忘れですか？',
    passwordHelp: 'ウェブ版ではパスワードを再設定できません。Physics Lab アプリのヘルプをご覧になるか、公式サイトからサポートにお問い合わせください。',
    website: 'Physics Lab 公式サイト',
    reLogin: '最新の設定を有効にするために再度ログインしてください',
    reLoginContent:
      '設定を有効にするには再度ログインする必要があります。ポップアップを閉じてスキップすることもできます',
  },
  cookieNotice: {
    title: 'Cookie に関するお知らせ',
    message:
      'ログイン、セキュリティ、言語設定、パフォーマンスをサポートするために、Cookie またはブラウザー機能を使用する場合があります。このお知らせは案内のみで、選択内容を別途保存しません。',
    dismiss: '了解しました',
  },
  networkStatus: {
    offline: {
      title: 'オフラインです',
      message: 'ネットワーク接続がありません。利用可能な場合はキャッシュされたデータを表示します。',
    },
    poor: {
      title: 'ネットワーク接続が不安定です',
      message:
        '接続が遅いかデータセーバーが有効です。キャッシュされたデータを表示する場合があります。',
    },
  },
  circuitLab: {
    electromagnetismTitle: '電磁気実験室',
    back: '戻る',
    export: '回路をエクスポート',
    starting: '起動中…',
    loading: '回路ワークスペースを準備中…',
    invalidDocument: 'この作品は読み込み可能な回路データではありません。',
    loadFailed: 'コミュニティの実験を読み込めません。',
    startupFailed: '回路エディターを起動できませんでした。',
    startupProgress: 'エディター起動：{stage}（{state}）',
    startupLastStage: '最後に報告された起動段階：{stage}。',
    startupStages: {
      bootstrap: '起動準備',
      catalog: '部品カタログ',
      scene: 'シーンのリソース',
      'engine-js': 'エンジン JavaScript',
      wasm: 'WASM 初期化',
      'editor-ready': '最初のフレーム',
    },
    startupStates: {
      loading: '処理中',
      ready: '完了',
      failed: '失敗',
    },
    startupErrors: {
      network: 'リソース要求が中断または失敗しました。',
      http: 'リソースサーバーが HTTP エラーを返しました。',
      mime: 'リソースのコンテンツタイプはサポートされていません。',
      parse: 'リソースを解析できませんでした。',
      runtime: '初期化または描画に失敗しました。',
      unknown: 'ブラウザーから表示可能な安全なエラー情報がありません。',
    },
    failureStages: {
      startup: 'エディターの起動',
      summary: 'コミュニティ概要の取得',
      experiment: '実験データの取得',
      document: '保存データの検証',
      import: 'エディターへの読み込み',
    },
    failureTimedOut: '{seconds} 秒でリクエストがタイムアウトしました。',
    failureNetwork: 'ネットワークリクエストが中断または失敗しました。',
    failureEmptyResponse: 'サーバーから実験データが返されませんでした。',
    failureApiResponse: 'サーバーがステータス {status}（{code}）を返しました。',
    failureResourceStatus: 'リソース要求が HTTP {status} を返しました。',
    failureUnknown: 'ブラウザーから表示可能な安全なエラー情報がありません。',
    exportFailureStage: 'スナップショットのエクスポート',
    continueEditing: '編集を続ける',
    retry: '再試行',
    iframeTitle: '回路実験エディター',
  },
  user: {
    logout: 'ログアウト',
    level: 'レベル',
    clickToLogin: 'ログインするをクリック',
    noSignature: 'このアカウントには説明がありません',
  },
  blackhole: {
    title: 'ブラックホール',
    participate: '共同開発',
  },
  worklist: {
    search: '検索',
    titleFilter: '読み込み済みの作品をタイトルで絞り込む',
    author: '作者ID',
    tag: 'タグ（カンマ区切り）',
    category: 'カテゴリー',
    sort: '並び順',
    reset: 'リセット',
    empty: '該当する作品はありません',
    loadMore: 'さらに読み込む',
    latestWorks: '最新の作品',
    title: '作品リスト',
    more: 'もっと見る »',
    sortDefault: '最新',
    sortPopularity: '人気',
    sortRandom: 'ランダム',
    categoryExperiment: '実験',
    categoryDiscussion: '議論',
    categoryModel: 'モデル',
    works: '作品',
    specialFavorite: 'お気に入り',
    specialSupport: '支持',
    specialStar: 'スター',
  },
  profile: {
    roles: {
      user: 'ユーザー',
      Oldtimer: '古参メンバー',
      Volunteer: 'ボランティア',
      Junior: 'ジュニアメンバー',
      Emeritus: '名誉メンバー',
      Editor: '編集者',
      Administrator: '管理者',
      Banned: '利用停止',
      Teacher: '教師',
    },
    fans: 'C-フォロワー {count}',
    follows: 'C-フォロー {count}',
    coverTip: 'カバー作品を表示するをクリック',
    works: '作品',
    comments: 'ゲストブック({count})',
    copyInternalLink: '内部リンクをコピー',
    copyExternalLink: '外部リンクをコピー',
    copyID: 'IDをコピー',
    changeAvatar: 'アバターを変更',
  },
  comments: {
    send: 'コメントを投稿',
    placeholder: '親切なメッセージを残してください',
    home: 'ホーム',
    area: 'コメント欄',
    title: '{name}の{category}',
  },
  notfound: {
    title: '404 ページが見つかりません',
  },
  notifications: {
    title: '通知',
    all: 'すべて',
    system: 'システムメッセージ',
    comments: '返信とコメント',
    friends: 'フォロワーとフォロー中',
    works: '作品',
    admin: '管理通知',
  },
  friends: {
    title: '友人',
    following: 'フォロー中',
    follower: 'フォロワー',
    volunteers: 'ボランティア',
    editors: '編集者と管理者',
    retired: '退職した編集者',
    baned: '利用停止中',
    blocklist: 'ブロックリスト',
    search: '友人を検索',
    searchPlaceholder: 'ニックネームを入力してください',
    noMatches: '該当する友人がいません',
    loadMore: 'さらに読み込む',
  },
  messagesI18n: {
    delete: '削除',
    errorOnDelete: 'メッセージの削除に失敗しました。後でもう一度お試しください',
  },
  errors: {
    unknownError:
      '不明なエラーが発生しました。ページを更新するか、設定でエラー表示を有効にしてください',
    networkError: 'ネットワークエラーです。接続を確認してください',
    serverError: 'サーバーエラーが発生しました。後でもう一度お試しください',
    contentFilter: '入力したコンテンツ "...{word}..." に不適切な単語が含まれています',
    apiErrorTitle: 'リクエストエラー',
    apiErrorMessage: '{path} が {status} を返しました: {message}',
    tagNotFound: 'タグ {tag} が見つかりません',
    requestTimeout: 'リクエストがタイムアウトしました',
    retry: '再試行',
    dismiss: '了解しました',
    goLogin: 'ログイン',
    api: {
      'Server.Exception': {
        title: 'サーバーで問題が発生しました',
        message:
          'このリクエストの処理中に問題が起きました。少し待ってから再試行すると、たいてい回復します。',
      },
      'Server.Offline': {
        title: 'サーバーが一時的に利用できません',
        message:
          'オンライン機能が一時的に使えない場合があります。読み込み済みの内容は引き続き閲覧できます。しばらくしてから再試行してください。',
      },
      'Network.Offline': {
        title: 'オフラインのようです',
        message: 'Wi-Fi またはモバイルデータ通信を確認し、接続が戻ってから再試行してください。',
      },
      'Request.Timeout': {
        title: 'タイムアウトしました',
        message:
          'ネットワークが遅く、サーバーが時間内に応答しませんでした。もう一度お試しください。',
      },
      'Request.Timeout.Uncertain': {
        title: 'アップロードの完了を確認してください',
        message:
          'タイムアウト前にサーバーがアップロードを受信した可能性があります。再試行する前に状態を確認してください。',
      },
      'Standard.500': {
        title: 'サーバーで問題が発生しました',
        message: 'サーバー内部エラーです。しばらくしてから再試行してください。',
      },
      'Standard.503': {
        title: 'サービスが一時的に利用できません',
        message: 'サーバーが混雑しているかメンテナンス中です。しばらくしてから再試行してください。',
      },
      'Input.Too.Large': {
        title: 'サイズが大きすぎます',
        message:
          '送信する内容がサーバーの許容サイズを超えています。内容を減らして再試行してください。',
      },
      'Input.Parsing.Failed': {
        title: '内容を読み取れませんでした',
        message:
          'サーバーがこの送信内容を解析できませんでした。再試行してください。繰り返す場合はお知らせください。',
      },
      'Input.Field.Missing': {
        title: '必須項目が空です',
        message: '{field} は空にできません。入力してから再試行してください。',
      },
      'Input.Field.Invalid': {
        title: '項目の形式が正しくありません',
        message: '{field} の形式が正しくありません。確認して再試行してください。',
      },
      'Input.Field.Illegal': {
        title: '項目の内容が不適切です',
        message: '{field} が要件を満たしていません。修正して再試行してください。',
      },
      'Input.Missing': {
        title: '必要な情報が不足しています',
        message: 'このリクエストには必要な情報が欠けています。前の画面に戻って再試行してください。',
      },
      'Input.Invalid.Url': {
        title: 'リンクが無効です',
        message: '指定された URL の形式が正しくありません。確認して再試行してください。',
      },
      'Input.Invalid.Xml': {
        title: 'ファイルの内容が正しくありません',
        message: '指定された XML の形式が正しくありません。確認して再試行してください。',
      },
      'Input.Outof.Bound': {
        title: '範囲外の値があります',
        message:
          '{field} は {min} から {max} の間である必要があります。修正して再試行してください。',
      },
      'Login.Required': {
        title: 'ログインが必要です',
        message: 'この操作にはログインが必要です。先にログインしてください。',
      },
      'Login.Expired': {
        title: 'ログインの有効期限が切れました',
        message:
          'ログイン状態が期限切れとなり、ゲストに切り替わりました。続けるには再度ログインしてください。',
      },
      'Login.Invalid': {
        title: 'アカウントまたはパスワードが違います',
        message: 'アカウントとパスワードを確認して再試行してください。',
      },
      'Login.Password.Invalid': {
        title: 'パスワードが違います',
        message: 'パスワードが正しくありません。もう一度入力してください。',
      },
      'Login.Not.Bound': {
        title: 'ログイン方法が未連携です',
        message:
          'このアカウントにはメール・電話などのログイン方法がまだ連携されていません。設定で連携してください。',
      },
      'Register.Failed': {
        title: '登録が完了しませんでした',
        message: '登録が中断されました。再試行してください。',
      },
      'Social.Verification.Failed': {
        title: 'ソーシャルアカウントの確認に失敗しました',
        message:
          'ソーシャルアカウントを確認できませんでした。再試行するか、別のログイン方法をお使いください。',
      },
      'Social.Already.Binded': {
        title: 'ソーシャルアカウントは連携済みです',
        message:
          'このソーシャルアカウントは既に別のアカウントに連携されています。別のものを使用するか、直接ログインしてください。',
      },
      'Social.Email.Banned': {
        title: 'メールプロバイダが許可されていません',
        message: 'このメールプロバイダは使用できません。別のメールをご利用ください。',
      },
      'Nickname.Duplicated': {
        title: '名前は既に使われています',
        message: 'この名前は既に使われています。別の名前を選んでください。',
      },
      'user.save.duplicate_login': {
        title: '既に登録済みです',
        message: 'このメールまたは電話番号は既に登録されています。直接ログインしてください。',
      },
      'validation.token_error': {
        title: '確認コードが違います',
        message: '確認コードが正しくありません。もう一度入力してください。',
      },
      'validation.too_often': {
        title: '試行が多すぎます',
        message: 'コードを送信したばかりです。少し待ってから再度リクエストしてください。',
      },
      'Stopword.Blocked': {
        title: '不適切な語句が含まれています',
        message: '入力内容に許可されていない語句が含まれています。修正して再送信してください。',
      },
      'Stopword.Blocked.Details': {
        title: '不適切な語句が含まれています',
        message: '{field} に許可されていない語句が含まれています。修正して再送信してください。',
      },
      'Stopword.Blocked.Moderated': {
        title: '内容が審査を通過しませんでした',
        message: 'この内容は機密情報に関わります。修正して再試行してください。',
      },
      'Content.Not.Found': {
        title: '内容が見つかりません',
        message: 'この内容は削除されたか、閲覧権限がない可能性があります。',
      },
      'Content.Invalid': {
        title: '内容を利用できません',
        message: 'この内容には現在アクセスできません。戻ってから再試行してください。',
      },
      'Comment.Not.Allowed': {
        title: 'コメントできません',
        message: 'ここではコメントできません。コメントが閉じられているか、権限がありません。',
      },
      'Comment.Cannot.Remove': {
        title: 'コメントを削除できません',
        message: 'このコメントを削除する権限がありません。',
      },
      'Comment.Maximum': {
        title: 'コメント上限に達しました',
        message: 'この内容は返信上限に達しており、これ以上コメントできません。',
      },
      'Upload.Illegal': {
        title: 'アップロードが不適切です',
        message: 'アップロードする内容が要件を満たしていません。確認して再試行してください。',
      },
      'Upload.Cancelled': {
        title: 'アップロードが完了しませんでした',
        message: 'アップロードが中断されました。再試行してください。',
      },
      'User.Not.Allowed': {
        title: '権限がありません',
        message: 'この内容へのアクセス、またはこの操作を行う権限がありません。',
      },
      'User.Not.Found': {
        title: 'ユーザーが見つかりません',
        message: '該当するユーザーが見つかりません。確認して再試行してください。',
      },
      'Block.Not.Allowed': {
        title: 'このユーザーはブロックできません',
        message: '管理者をブロックすることはできません。',
      },
      'Collaborator.Maximum': {
        title: '共同編集者が上限に達しました',
        message: '作品の共同編集者は最大 {max} 人までです。',
      },
      'Collaborator.Existed': {
        title: '既に共同編集者です',
        message: '選択したユーザーは既にこの作品の共同編集者です。',
      },
      'Activity.Not.Started': {
        title: 'イベントはまだ始まっていません',
        message: 'このイベントはまだ開始されていません。しばらくしてからお越しください。',
      },
      'Activity.Already.Finished': {
        title: 'イベントは終了しました',
        message: 'このイベントは既に終了しました。次回は早めにご参加ください！',
      },
      'Activity.Bonus.Not.Available': {
        title: '条件を満たしていません',
        message: 'この報酬を受け取る条件をまだ満たしていません。',
      },
      'Activity.Bonus.Received': {
        title: '報酬は受け取り済みです',
        message: 'この報酬は既に受け取り済みです。',
      },
      'Cash.Not.Sufficient': {
        title: '残高が不足しています',
        message: 'この操作に必要なコインが足りません。まずコインを増やしてください。',
      },
      'Experience.Not.Enough': {
        title: '経験値が不足しています',
        message: 'この報酬を受け取るには経験値が足りません。',
      },
      'Redeem.Succeeded': {
        title: '引き換えに成功しました',
        message: '報酬の引き換えに成功しました。確認してみてください。',
      },
      'Redeem.Failed': {
        title: '引き換えに失敗しました',
        message: 'コードが存在しないか、既に使用されています。確認して再試行してください。',
      },
      'Invitation.Handled': {
        title: '招待を処理しました',
        message: '招待は正常に処理されました。',
      },
      'Invitation.Already.Handled': {
        title: '招待は処理済みです',
        message: 'この招待は既に処理済みです。',
      },
      'Report.Already': {
        title: '既に通報済みです',
        message: 'この内容は既に通報済みです。',
      },
      'Report.Too.Frequent': {
        title: '通報が頻繁すぎます',
        message: '悪用防止のため、通報は {minutes} 分に一度までです。',
      },
      'Publish.Failed.1': {
        title: 'タイトルがありません',
        message: '公開する前に {field} のタイトルを入力してください。',
      },
      'Publish.Failed.2': {
        title: '紹介文がありません',
        message: '公開する前に {field} の紹介文を入力してください。',
      },
      'Publish.Failed.3': {
        title: 'タグがありません',
        message: '公開する前にタグを 1 つ以上選択してください。',
      },
      'Publish.Failed.4': {
        title: 'カテゴリが正しくありません',
        message: '公開する前に正しいカテゴリを選択してください。',
      },
      'Publish.Failed.5': {
        title: '内容が少なすぎます',
        message: '{field} には少なくとも 2 つの要素が必要です。',
      },
      'Publish.Failed.6': {
        title: 'タグの選択が正しくありません',
        message: '次のタグから 1 つ選択してください: {options}。',
      },
      'Publish.Failed.7': {
        title: '公開が頻繁すぎます',
        message: 'あまり頻繁に公開しないでください。後で再試行してください。',
      },
      'Publish.Failed.8': {
        title: '公開数の上限に達しました',
        message: '短時間に公開した作品が多すぎます。まずローカルに保存し、後で公開してください。',
      },
      'Switch.Region.China': {
        title: '中国リージョンへの切り替えが必要です',
        message:
          'この操作は中国リージョンで行う必要があります。中国リージョンは Turtle Sim LLC が米国・イリノイ州法に基づき運営しています。',
      },
      'Switch.Region.China.Migrate': {
        title: '中国リージョンへの切り替えが必要です',
        message:
          'この操作は中国リージョンで行う必要があり、連携アカウントが作成されます。そこでログインするにはメール・電話などの方法を再連携する必要があります。運営: Turtle Sim LLC。',
      },
      'Switch.Region.US': {
        title: 'グローバルリージョンへの切り替えが必要です',
        message:
          'この操作はグローバルリージョンで行う必要があります。グローバルリージョンは Turtle Sim LLC が米国・イリノイ州法に基づき運営しています。',
      },
      'Switch.Region.US.Migrate': {
        title: 'グローバルリージョンへの切り替えが必要です',
        message:
          'この操作はグローバルリージョンで行う必要があり、連携アカウントが作成されます。そこでログインするにはメール・電話などの方法を再連携する必要があります。運営: Turtle Sim LLC。',
      },
      'Client.Incompatible': {
        title: 'アプリのバージョンが古すぎます',
        message:
          'お使いのアプリはサーバーと互換性がありません。最新バージョンに更新して再試行してください。',
      },
      'Demo.Version.Limited': {
        title: 'デモ版の制限',
        message: 'デモ版を使用中のため、一部機能が利用できません。',
      },
      'IAP.Failed.1': {
        title: '購入を開始できません',
        message: 'お使いの端末でアプリ内課金が有効になっていません。',
      },
      'IAP.Failed.2': {
        title: '購入をキャンセルしました',
        message: '今回の購入をキャンセルしました。',
      },
      'IAP.Failed.3': {
        title: '購入情報が無効です',
        message: '購入識別子が無効です。再試行してください。',
      },
      'IAP.Failed.4': {
        title: '購入が許可されていません',
        message: 'この端末は購入を許可されていません。',
      },
      'IAP.Failed.5': {
        title: 'お住まいの地域では利用できません',
        message: 'この購入アイテムは現在の地域では利用できません。',
      },
      'IAP.Failed.6': {
        title: '復元できる注文がありません',
        message: '復元できるアプリ内課金の注文が見つかりませんでした。',
      },
      'IAP.Failed.7': {
        title: 'ストアを準備中です',
        message: 'ストアサービスの準備を待っています。しばらくしてから再試行してください。',
      },
      'Receipt.Validation.Failed': {
        title: '注文の検証に失敗しました',
        message: 'アプリ内課金の注文を検証できませんでした。サポートまでお問い合わせください。',
      },
      'Receipt.Server.Failed': {
        title: '注文の検証に失敗しました',
        message: '検証サービスが一時的に利用できません。後で再試行してください。',
      },
      'Sync.Not.Authorized': {
        title: '同期の権限がありません',
        message: 'この同期リクエストは許可されていません。',
      },
      'Sync.Already.Running': {
        title: '同期は既に実行中です',
        message: '既に同期タスクが実行中です。後で再試行してください。',
      },
      'Configuration.Sync.Failed': {
        title: '設定の同期に失敗しました',
        message: '設定の同期が完了しませんでした。後で再試行してください。',
      },
      'Configuration.Translate.Failed': {
        title: '翻訳の書き込みに失敗しました',
        message: '翻訳結果を書き込めませんでした。後で再試行してください。',
      },
      'Configuration.Download.Failed': {
        title: '設定のダウンロードに失敗しました',
        message: '設定のダウンロードが完了しませんでした。後で再試行してください。',
      },
      'Translate.Unknown.Type': {
        title: '不明な翻訳タイプです',
        message: 'サポートされていない翻訳タイプが要求されました。確認して再試行してください。',
      },
      'Wrong.Service.Token': {
        title: 'サービストークンが無効です',
        message: 'サービストークンの検証に失敗しました。設定を確認してください。',
      },
      'Timestamp.Expired': {
        title: 'リクエストの有効期限が切れました',
        message: 'リクエストのタイムスタンプが期限切れです。再試行してください。',
      },
      'Survey.Unavailable': {
        title: 'アンケートは利用できません',
        message: 'このアンケートは現在回答できません。閉鎖された可能性があります。',
      },
      'Survey.Completed': {
        title: 'アンケートは送信済みです',
        message: 'このアンケートは既に送信済みです。',
      },
      'OAuth.Invalid.Client': {
        title: 'アプリの認可に失敗しました',
        message: '認可アプリの資格情報が無効なため、ログインを完了できません。',
      },
      'OAuth.Invalid.Code': {
        title: '認可コードが無効です',
        message: '認可コードが無効または期限切れです。再度認可してください。',
      },
      fallback: {
        title: 'リクエストに失敗しました',
        message:
          '操作を完了できませんでした（{status}）。後で再試行してください。繰り返す場合はお知らせください。',
      },
    },
  },
  expeSummary: {
    enterExp: '実験を開始 ',
    introTab: '紹介',
    intro: '実験紹介',
    wordCount: '単語数：{count}',
    comments: 'コメント',
    copyID: '作品IDをコピー',
    copyInternalLink: '内部リンクをコピー',
    copyExternalLink: '外部リンクをコピー',
    changeCover: 'カバーを変更',
    editWork: '作品を編集',
    confirmOpenApp: 'Physics Lab アプリを開きますか？未インストールの場合はキャンセルすると、このページで引き続き閲覧できます。',
    readContent: '全文を読む',
    unsupportedExperiment: 'この実験はウェブ実験室ではまだサポートされていません',
  },
  date: {
    justNow: 'たった今',
    minutesAgo: '{minutes} 分前',
    hoursAgo: '{hours} 時間前',
    yesterday: '昨日',
    dayBeforeYesterday: '一昨日',
  },
  userCard: {
    follow: 'ユーザーをフォロー',
    unFollow: 'ユーザーをフォロー解除',
    cantFollowYourself: '自分自身をフォローすることはできません',
    following: 'フォロー中',
    follower: 'フォロワー',
    viewProfile: 'プロフィールを見る',
    stars: 'スター',
    fragments: 'フラグメント',
  },
  settings: {
    language: '言語',
    settings: '設定',
    general: '一般',
    developer: '開発者オプション',
    mermaid: 'Mermaid レンダリング',
    apiBaseUrl: 'カスタムサーバー Base URL',
    staticBaseUrl: '画像ホスト Base URL',
    debugger: 'デバッグログを収集',
    autoOpenCopiedLink: 'コピーした作品/ユーザーリンクを自動で開く',
    exportLogs: 'エラーログをエクスポート',
    languageChangeTitle: '言語が変更されました',
    languageChangeContent:
      '一部の機能は新しい言語を完全に適用するために再度ログインする必要があります',
    languageOptions: {
      chinese: '简体中文',
      english: 'English',
      german: 'Deutsch',
      japanese: '日本語',
      french: 'Français',
    },
    debuggerOptions: {
      on: 'オン',
      off: 'オフ',
    },
  },
  mdEditor: {
    title: 'Markdown エディター',
    refreshWorks: '更新',
    workListAria: '作品リスト',
    searchPlaceholder: '作品を検索',
    emptyWorks: '編集できる作品がありません。',
    subjectPlaceholder: 'タイトル',
    publish: '公開',
    previewTitle: 'プレビュー',
    rendering: 'レンダリング中...',
    selectWork: '左側から作品を選択してください。',
    loginRequiredTitle: 'ログインが必要です',
    loginRequiredContent: '作品を編集する前にログインしてください。',
    login: 'ログイン',
    save: '保存',
    saveSuccess: '保存しました',
    emptyPreview: '内容がありません',
    untitled: '無題',
    noPermission: 'このアカウントではこの作品を編集できません。',
    readSummaryFailed: '作品概要の読み込みに失敗しました: {status}',
    fetchWorksFailed: '作品一覧の取得に失敗しました: {status}',
    readWorkspaceFailed: 'ワークスペースの読み込みに失敗しました: {status}',
    saveWorkFailed: '作品の保存に失敗しました: {status}',
    changeCover: 'カバーを変更',
    uploadImgHint: '画像アップロードは未対応',
    editTags: 'タグを編集',
    tagPlaceholder: 'タグを入力してEnter',
  },
  about: {
    slogan1: 'みんなで',
    slogan2: 'コミュニティを',
    slogan3: '築こう',
    type1: '世界中のコミュニティをつなぐ',
    type2: 'より高度な機能',
    type3: 'まだ何か書く必要がある？',
    type4: '何を待っているの？',
    type5: '何もありません......',
    type6: 'ドーン！',
    type7: '冗談です....',
    type8: '実績はもらえません',
  },
  footer: {
    home: 'ホーム',
    blackHole: 'ブラックホール',
    friends: '友人',
    notifications: '通知',
  },
  ui: {
    messages: {
      loading: '読み込み中...',
      noMore: 'これ以上ありません',
      followSuccess: 'フォローに成功しました',
      unfollowSuccess: 'フォロー解除に成功しました',
      rateLimitExceeded: 'リクエストが多すぎます',
      copySuccess: 'コピーしました',
      copyIDSuccess: 'IDのコピーに成功しました',
      copyInternalLinkSuccess: '内部リンクのコピーに成功しました',
      copyFailed: 'テキストのコピーに失敗しました',
      uploadSuccess: 'カバーの変更に成功しました',
      uploadFailed: 'ファイルのアップロードに失敗しました',
      changeCoverFailed: 'カバーの変更に失敗しました。しばらくしてから再試行してください',
      avatarUploadSuccess: 'アバターの変更に成功しました',
      avatarUploadFailed: 'アバターの変更に失敗しました。しばらくしてから再試行してください',
      avatarFileTypeInvalid: '画像ファイルのみサポートされています',
      avatarFileSizeExceeded: '画像サイズは1MB以下にしてください',
      replyToUser: 'に返信 ',
      loginRequiredFirst: '先にログインしてください',
      openLinkFailed: 'リンクを開けませんでした',
    },
    labels: {
      my: 'マイ',
      circuitExp: '回路実験',
      astrophysicsExp: '天体物理学実験',
      electromagneticsExp: '電磁気学実験',
    },
    ok: '確認',
    cancel: 'キャンセル',
    close: '閉じる',
    retrying: '再試行中...',
    retrySuccess: '再試行に成功しました',
    retryFailed: '再試行に失敗しました',
  },
}
