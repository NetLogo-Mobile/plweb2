export default {
  login: {
    emailOrPhone: 'E-Mail / Telefon',
    password: 'Passwort 6~20 Zeichen',
    confirm: 'Bestätigen',
    rememberMe: 'Anmeldedaten speichern',
    token: 'Token',
    authCode: 'Authentifizierungscode',
    login: 'Anmelden',
    loginByToken: 'Mit Token anmelden',
    signup: 'Registrieren',
    signupClosed: 'Registrierung derzeit nicht verfügbar',
    passwordAgain: 'Passwort bestätigen',
    loginFailed: 'Anmeldung fehlgeschlagen',
    autoLoginFailed: 'Automatische Anmeldung fehlgeschlagen',
    loginError: 'Fehler bei der Anmeldung',
    wrong: 'Benutzername oder Passwort falsch',
    loginRequired: 'Anmeldung erforderlich',
    loginContent:
      'Sie müssen sich anmelden, um auf diese Seite zuzugreifen, oder Sie können dieses Pop-up schließen',
    terms: 'Ich habe die {termsOfUse} und {privacyPolicy} gelesen und stimme ihnen zu',
    termsOfUse: 'Nutzungsbedingungen',
    privacyPolicy: 'Datenschutzerklärung',
    accountRequired: 'Geben Sie Ihre E-Mail-Adresse oder Telefonnummer ein.',
    accountInvalid: 'Geben Sie eine gültige E-Mail-Adresse oder Telefonnummer ein.',
    passwordRequired: 'Geben Sie Ihr Passwort ein.',
    termsRequired: 'Bitte lesen und akzeptieren Sie die Nutzungsbedingungen und die Datenschutzerklärung.',
    forgotPassword: 'Passwort vergessen?',
    passwordHelp:
      'Ihr Passwort kann im Web nicht zurückgesetzt werden. Holen Sie sich Hilfe in der Physics-Lab-App oder wenden Sie sich über die offizielle Website an den Support.',
    website: 'Physics-Lab-Website',
    reLogin: 'Melden Sie sich erneut an, um die neueste Konfiguration zu aktivieren',
    reLoginContent:
      'Die Konfiguration muss erneut aktiviert werden, oder Sie können dieses Pop-up schließen',
  },
  cookieNotice: {
    title: 'Cookie-Hinweis',
    message:
      'Wir können Cookies oder Browserfunktionen verwenden, um Anmeldung, Sicherheit, Spracheinstellungen und Leistung zu unterstützen. Dieser Hinweis dient nur zur Information und speichert deine Auswahl nicht zusätzlich.',
    dismiss: 'Verstanden',
  },
  networkStatus: {
    offline: {
      title: 'Sie sind offline',
      message:
        'Es ist keine Netzwerkverbindung verfügbar. Wenn möglich, werden Daten aus dem Cache angezeigt.',
    },
    poor: {
      title: 'Schlechte Netzwerkverbindung',
      message:
        'Die Verbindung ist langsam oder der Datensparmodus ist aktiv. Möglicherweise werden Daten aus dem Cache angezeigt.',
    },
  },
  circuitLab: {
    electromagnetismTitle: 'Elektromagnetismuslabor',
    back: 'Zurück',
    export: 'Schaltung exportieren',
    starting: 'Wird gestartet…',
    loading: 'Schaltungsarbeitsbereich wird vorbereitet…',
    invalidDocument: 'Dieser Community-Beitrag enthält keine lesbare Schaltungsdatei.',
    loadFailed: 'Das Community-Experiment konnte nicht geladen werden.',
    startupFailed: 'Der Schaltungseditor konnte nicht gestartet werden.',
    startupProgress: 'Editorstart: {stage} ({state})',
    startupLastStage: 'Zuletzt gemeldete Startphase: {stage}.',
    startupStages: {
      bootstrap: 'Startvorbereitung',
      catalog: 'Bauteilkatalog',
      scene: 'Szenenressourcen',
      'engine-js': 'Engine-JavaScript',
      wasm: 'WASM-Initialisierung',
      'editor-ready': 'Erstes Bild',
    },
    startupStates: {
      loading: 'in Bearbeitung',
      ready: 'abgeschlossen',
      failed: 'fehlgeschlagen',
    },
    startupErrors: {
      network: 'Die Ressourcenanfrage wurde unterbrochen oder ist fehlgeschlagen.',
      http: 'Der Ressourcenserver hat einen HTTP-Fehler zurückgegeben.',
      mime: 'Der Inhaltstyp der Ressource wird nicht unterstützt.',
      parse: 'Die Ressource konnte nicht verarbeitet werden.',
      runtime: 'Die Initialisierung oder Darstellung ist fehlgeschlagen.',
      unknown: 'Der Browser hat keine sicher anzeigbaren Fehlerdetails geliefert.',
    },
    failureStages: {
      startup: 'Editorstart',
      summary: 'Community-Zusammenfassung',
      experiment: 'Experimentdatei herunterladen',
      document: 'Experimentdatei prüfen',
      import: 'In den Editor importieren',
    },
    failureTimedOut: 'Die Anfrage wurde nach {seconds} Sekunden abgebrochen.',
    failureNetwork: 'Die Netzwerkanfrage wurde unterbrochen oder ist fehlgeschlagen.',
    failureEmptyResponse: 'Der Server hat keine Experimentdaten zurückgegeben.',
    failureApiResponse: 'Der Server hat Status {status} ({code}) zurückgegeben.',
    failureResourceStatus: 'Eine Ressourcenanfrage hat HTTP {status} zurückgegeben.',
    failureUnknown: 'Der Browser hat keine sicher anzeigbaren Fehlerdetails geliefert.',
    exportFailureStage: 'Schnappschuss exportieren',
    continueEditing: 'Weiter bearbeiten',
    retry: 'Erneut versuchen',
    iframeTitle: 'Schaltungsexperiment-Editor',
  },
  user: {
    logout: 'Abmelden',
    level: 'Stufe',
    clickToLogin: 'Zum Anmelden klicken',
    noSignature: 'Dieses Konto hat keine Beschreibung',
  },
  blackhole: {
    title: 'Schwarzes Loch',
    participate: 'Co-Entwicklung',
  },
  worklist: {
    search: 'Suchen',
    titleFilter: 'Geladene Werke nach Titel filtern',
    author: 'Autor-ID',
    tag: 'Tags (durch Kommas getrennt)',
    category: 'Kategorie',
    sort: 'Sortierung',
    reset: 'Zurücksetzen',
    empty: 'Keine passenden Werke',
    loadMore: 'Mehr laden',
    latestWorks: 'Neueste Werke',
    title: 'Werkliste',
    more: 'Mehr »',
    sortDefault: 'Neueste',
    sortPopularity: 'Beliebt',
    sortRandom: 'Zufällig',
    categoryExperiment: 'Experiment',
    categoryDiscussion: 'Diskussion',
    categoryModel: 'Modell',
    works: 'Werke',
    specialFavorite: 'Favoriten',
    specialSupport: 'Unterstützt',
    specialStar: 'Markierte',
  },
  profile: {
    roles: {
      user: 'Nutzer',
      Oldtimer: 'Langjähriges Mitglied',
      Volunteer: 'Freiwilliger',
      Junior: 'Junior-Mitglied',
      Emeritus: 'Ehrenmitglied',
      Editor: 'Redakteur',
      Administrator: 'Administrator',
      Banned: 'Gesperrt',
      Teacher: 'Lehrkraft',
    },
    fans: 'C-Follower {count}',
    follows: 'C-Folgen {count}',
    coverTip: 'Zum Anzeigen des Cover-Werks klicken',
    works: 'Werke',
    comments: 'Gästebuch ({count})',
    copyInternalLink: 'Internen Link kopieren',
    copyExternalLink: 'Externen Link kopieren',
    copyID: 'ID kopieren',
    changeAvatar: 'Avatar ändern',
  },
  comments: {
    send: 'Kommentar senden',
    placeholder: 'Hinterlassen Sie eine freundliche Nachricht',
    home: 'Startseite',
    area: 'Kommentarbereich',
    title: '{category} von {name}',
  },
  notfound: {
    title: '404 Nicht gefunden',
  },
  notifications: {
    title: 'Benachrichtigungen',
    all: 'Alle',
    system: 'Systemmeldungen',
    comments: 'Antworten und Kommentare',
    friends: 'Follower und Folgende',
    works: 'Werke',
    admin: 'Admin-Benachrichtigungen',
  },
  friends: {
    title: 'Freunde',
    following: 'Folgen',
    follower: 'Follower',
    volunteers: 'Freiwillige',
    editors: 'Redakteure und Administratoren',
    retired: 'Emeritierte Redakteure',
    baned: 'Gesperrt',
    blocklist: 'Meine Blockliste',
    search: 'Freunde suchen',
    searchPlaceholder: 'Spitznamen eingeben',
    noMatches: 'Keine passenden Freunde gefunden',
    loadMore: 'Mehr laden',
  },
  messagesI18n: {
    delete: 'Löschen',
    errorOnDelete: 'Fehler beim Löschen der Nachricht, bitte versuchen Sie es später',
  },
  errors: {
    unknownError:
      'Es ist ein unbekannter Fehler aufgetreten. Versuchen Sie, die Seite zu aktualisieren, oder aktivieren Sie die Fehleranzeige in den Einstellungen',
    networkError: 'Netzwerkfehler, bitte überprüfen Sie Ihre Verbindung',
    serverError: 'Serverfehler, bitte versuchen Sie es später',
    contentFilter: 'Der eingegebene Inhalt "...{word}..." enthält unangemessene Wörter',
    apiErrorTitle: 'Fehler bei der Anfrage',
    apiErrorMessage: '{path} hat {status} zurückgegeben: {message}',
    tagNotFound: 'Tag {tag} nicht gefunden',
    requestTimeout: 'Zeitüberschreitung der Anfrage',
    retry: 'Erneut versuchen',
    dismiss: 'Verstanden',
    goLogin: 'Anmelden',
    api: {
      'Server.Exception': {
        title: 'Der Server hatte ein Problem',
        message:
          'Bei der Verarbeitung dieser Anfrage ist etwas schiefgelaufen. Versuchen Sie es gleich noch einmal – meist erholt es sich dann.',
      },
      'Server.Offline': {
        title: 'Server vorübergehend nicht verfügbar',
        message:
          'Online-Funktionen sind eventuell gerade nicht verfügbar. Bereits geladene Inhalte bleiben sichtbar. Bitte später erneut versuchen.',
      },
      'Network.Offline': {
        title: 'Sie scheinen offline zu sein',
        message:
          'Prüfen Sie WLAN oder mobile Daten und versuchen Sie es erneut, sobald Sie wieder online sind.',
      },
      'Request.Timeout': {
        title: 'Zeitüberschreitung',
        message:
          'Das Netzwerk war langsam und der Server hat nicht rechtzeitig geantwortet. Bitte erneut versuchen.',
      },
      'Request.Timeout.Uncertain': {
        title: 'Prüfen Sie, ob der Upload abgeschlossen wurde',
        message:
          'Der Server könnte den Upload vor der Zeitüberschreitung erhalten haben. Prüfen Sie den Status, bevor Sie es erneut versuchen.',
      },
      'Standard.500': {
        title: 'Der Server hatte ein Problem',
        message: 'Interner Serverfehler. Bitte später erneut versuchen.',
      },
      'Standard.503': {
        title: 'Dienst vorübergehend nicht verfügbar',
        message: 'Der Server ist ausgelastet oder wird gewartet. Bitte später erneut versuchen.',
      },
      'Input.Too.Large': {
        title: 'Zu groß',
        message:
          'Der Inhalt überschreitet die vom Server erlaubte Größe. Bitte kürzen und erneut versuchen.',
      },
      'Input.Parsing.Failed': {
        title: 'Inhalt konnte nicht gelesen werden',
        message:
          'Der Server konnte diese Übermittlung nicht verarbeiten. Bitte erneut versuchen; tritt es wiederholt auf, melden Sie es uns.',
      },
      'Input.Field.Missing': {
        title: 'Pflichtfeld fehlt',
        message: '{field} darf nicht leer sein. Bitte ausfüllen und erneut versuchen.',
      },
      'Input.Field.Invalid': {
        title: 'Ein Feld ist ungültig',
        message: 'Das Format von {field} ist ungültig. Bitte prüfen und erneut versuchen.',
      },
      'Input.Field.Illegal': {
        title: 'Ein Feld ist nicht zulässig',
        message: '{field} entspricht nicht den Anforderungen. Bitte ändern und erneut versuchen.',
      },
      'Input.Missing': {
        title: 'Pflichtangaben fehlen',
        message: 'Dieser Anfrage fehlen Pflichtangaben. Bitte zurückgehen und erneut versuchen.',
      },
      'Input.Invalid.Url': {
        title: 'Ungültiger Link',
        message: 'Die angegebene URL ist ungültig. Bitte prüfen und erneut versuchen.',
      },
      'Input.Invalid.Xml': {
        title: 'Ungültiger Dateiinhalt',
        message: 'Der XML-Inhalt ist ungültig. Bitte prüfen und erneut versuchen.',
      },
      'Input.Outof.Bound': {
        title: 'Ein Wert liegt außerhalb des Bereichs',
        message:
          '{field} muss zwischen {min} und {max} liegen. Bitte anpassen und erneut versuchen.',
      },
      'Login.Required': {
        title: 'Anmeldung erforderlich',
        message: 'Für diese Aktion müssen Sie angemeldet sein. Bitte zuerst anmelden.',
      },
      'Login.Expired': {
        title: 'Sitzung abgelaufen',
        message:
          'Ihre Anmeldung ist abgelaufen und Sie wurden als Gast eingestuft. Bitte erneut anmelden, um fortzufahren.',
      },
      'Login.Invalid': {
        title: 'Konto oder Passwort falsch',
        message: 'Bitte Konto und Passwort prüfen und erneut versuchen.',
      },
      'Login.Password.Invalid': {
        title: 'Falsches Passwort',
        message: 'Das Passwort ist falsch. Bitte erneut eingeben.',
      },
      'Login.Not.Bound': {
        title: 'Keine Anmeldemethode verknüpft',
        message:
          'Für dieses Konto ist noch keine E-Mail, Telefonnummer oder andere Anmeldemethode verknüpft. Bitte in den Einstellungen verknüpfen.',
      },
      'Register.Failed': {
        title: 'Registrierung nicht abgeschlossen',
        message: 'Die Registrierung wurde unterbrochen. Bitte erneut versuchen.',
      },
      'Social.Verification.Failed': {
        title: 'Social-Konto nicht bestätigt',
        message:
          'Das Social-Konto konnte nicht bestätigt werden. Bitte erneut versuchen oder eine andere Anmeldemethode wählen.',
      },
      'Social.Already.Binded': {
        title: 'Social-Konto bereits verknüpft',
        message:
          'Dieses Social-Konto ist bereits mit einem anderen Konto verknüpft. Bitte ein anderes nutzen oder direkt anmelden.',
      },
      'Social.Email.Banned': {
        title: 'E-Mail-Anbieter nicht erlaubt',
        message: 'Dieser E-Mail-Anbieter ist nicht zulässig. Bitte eine andere E-Mail verwenden.',
      },
      'Nickname.Duplicated': {
        title: 'Name bereits vergeben',
        message: 'Dieser Name ist bereits vergeben. Bitte einen anderen wählen.',
      },
      'user.save.duplicate_login': {
        title: 'Bereits registriert',
        message: 'Diese E-Mail oder Telefonnummer ist bereits registriert. Bitte direkt anmelden.',
      },
      'validation.token_error': {
        title: 'Falscher Bestätigungscode',
        message: 'Der Bestätigungscode ist falsch. Bitte erneut eingeben.',
      },
      'validation.too_often': {
        title: 'Zu viele Versuche',
        message:
          'Es wurde gerade ein Code gesendet. Bitte kurz warten, bevor Sie einen neuen anfordern.',
      },
      'Stopword.Blocked': {
        title: 'Inhalt enthält unzulässige Wörter',
        message: 'Ihr Inhalt enthält nicht erlaubte Wörter. Bitte überarbeiten und erneut senden.',
      },
      'Stopword.Blocked.Details': {
        title: 'Inhalt enthält unzulässige Wörter',
        message: '{field} enthält nicht erlaubte Wörter. Bitte überarbeiten und erneut senden.',
      },
      'Stopword.Blocked.Moderated': {
        title: 'Inhalt hat die Prüfung nicht bestanden',
        message:
          'Dieser Inhalt betrifft sensible Informationen. Bitte überarbeiten und erneut versuchen.',
      },
      'Content.Not.Found': {
        title: 'Inhalt nicht gefunden',
        message: 'Dieser Inhalt wurde möglicherweise gelöscht, oder Sie haben keine Berechtigung.',
      },
      'Content.Invalid': {
        title: 'Inhalt nicht verfügbar',
        message:
          'Auf diesen Inhalt kann gerade nicht zugegriffen werden. Bitte zurückgehen und erneut versuchen.',
      },
      'Comment.Not.Allowed': {
        title: 'Kommentieren nicht möglich',
        message: 'Hier ist Kommentieren nicht erlaubt – evtl. geschlossen oder ohne Berechtigung.',
      },
      'Comment.Cannot.Remove': {
        title: 'Kommentar kann nicht gelöscht werden',
        message: 'Sie haben keine Berechtigung, diesen Kommentar zu löschen.',
      },
      'Comment.Maximum': {
        title: 'Kommentarlimit erreicht',
        message:
          'Dieser Inhalt hat das Antwortlimit erreicht, weitere Kommentare sind nicht möglich.',
      },
      'Upload.Illegal': {
        title: 'Upload nicht zulässig',
        message:
          'Der hochzuladende Inhalt entspricht nicht den Anforderungen. Bitte prüfen und erneut versuchen.',
      },
      'Upload.Cancelled': {
        title: 'Upload nicht abgeschlossen',
        message: 'Der Upload wurde unterbrochen. Bitte erneut versuchen.',
      },
      'User.Not.Allowed': {
        title: 'Keine Berechtigung',
        message:
          'Sie haben keine Berechtigung, auf diesen Inhalt zuzugreifen oder diese Aktion auszuführen.',
      },
      'User.Not.Found': {
        title: 'Benutzer nicht gefunden',
        message: 'Der Benutzer wurde nicht gefunden. Bitte prüfen und erneut versuchen.',
      },
      'Block.Not.Allowed': {
        title: 'Benutzer kann nicht blockiert werden',
        message: 'Administratoren können nicht blockiert werden.',
      },
      'Collaborator.Maximum': {
        title: 'Zu viele Mitwirkende',
        message: 'Ein Werk kann höchstens {max} Mitwirkende haben.',
      },
      'Collaborator.Existed': {
        title: 'Bereits Mitwirkender',
        message: 'Der gewählte Benutzer ist bereits Mitwirkender dieses Werks.',
      },
      'Activity.Not.Started': {
        title: 'Aktivität noch nicht gestartet',
        message: 'Diese Aktivität hat noch nicht begonnen. Bitte später wiederkommen.',
      },
      'Activity.Already.Finished': {
        title: 'Aktivität beendet',
        message: 'Diese Aktivität ist bereits vorbei. Nächstes Mal früher dabei sein!',
      },
      'Activity.Bonus.Not.Available': {
        title: 'Voraussetzung nicht erfüllt',
        message: 'Sie erfüllen die Voraussetzungen für diese Belohnung noch nicht.',
      },
      'Activity.Bonus.Received': {
        title: 'Belohnung bereits erhalten',
        message: 'Sie haben diese Belohnung bereits erhalten.',
      },
      'Cash.Not.Sufficient': {
        title: 'Guthaben reicht nicht',
        message: 'Sie haben nicht genug Münzen für diese Aktion. Sammeln Sie zuerst mehr Münzen.',
      },
      'Experience.Not.Enough': {
        title: 'Nicht genug Erfahrung',
        message: 'Ihre Erfahrung reicht nicht aus, um diese Belohnung zu erhalten.',
      },
      'Redeem.Succeeded': {
        title: 'Erfolgreich eingelöst',
        message: 'Ihre Belohnung wurde erfolgreich eingelöst. Schauen Sie vorbei!',
      },
      'Redeem.Failed': {
        title: 'Einlösen fehlgeschlagen',
        message:
          'Der Code existiert nicht oder wurde bereits verwendet. Bitte prüfen und erneut versuchen.',
      },
      'Invitation.Handled': {
        title: 'Einladung bearbeitet',
        message: 'Die Einladung wurde erfolgreich bearbeitet.',
      },
      'Invitation.Already.Handled': {
        title: 'Einladung bereits bearbeitet',
        message: 'Diese Einladung wurde zuvor bereits bearbeitet.',
      },
      'Report.Already': {
        title: 'Bereits gemeldet',
        message: 'Sie haben diesen Inhalt bereits gemeldet.',
      },
      'Report.Too.Frequent': {
        title: 'Zu häufige Meldungen',
        message: 'Zur Missbrauchsvermeidung können Sie alle {minutes} Minuten einmal melden.',
      },
      'Publish.Failed.1': {
        title: 'Titel fehlt',
        message: 'Bitte geben Sie vor dem Veröffentlichen einen Titel für {field} ein.',
      },
      'Publish.Failed.2': {
        title: 'Beschreibung fehlt',
        message: 'Bitte geben Sie vor dem Veröffentlichen eine Beschreibung für {field} ein.',
      },
      'Publish.Failed.3': {
        title: 'Tag fehlt',
        message: 'Bitte wählen Sie vor dem Veröffentlichen mindestens ein Tag.',
      },
      'Publish.Failed.4': {
        title: 'Falsche Kategorie',
        message: 'Bitte wählen Sie vor dem Veröffentlichen eine gültige Kategorie.',
      },
      'Publish.Failed.5': {
        title: 'Inhalt zu klein',
        message: '{field} benötigt mindestens zwei Elemente.',
      },
      'Publish.Failed.6': {
        title: 'Falsches Tag',
        message: 'Bitte wählen Sie eines dieser Tags: {options}.',
      },
      'Publish.Failed.7': {
        title: 'Zu häufiges Veröffentlichen',
        message: 'Bitte nicht zu häufig veröffentlichen. Versuchen Sie es später erneut.',
      },
      'Publish.Failed.8': {
        title: 'Veröffentlichungslimit erreicht',
        message:
          'Sie haben in kurzer Zeit zu viele Werke veröffentlicht. Speichern Sie lokal und veröffentlichen Sie später erneut.',
      },
      'Switch.Region.China': {
        title: 'Zur China-Region wechseln',
        message:
          'Diese Aktion muss in der China-Region erfolgen, betrieben von Turtle Sim LLC nach US- und Illinois-Recht.',
      },
      'Switch.Region.China.Migrate': {
        title: 'Zur China-Region wechseln',
        message:
          'Diese Aktion muss in der China-Region erfolgen und erstellt ein verknüpftes Konto. Zur Anmeldung dort müssen Sie E-Mail, Telefon oder eine andere Methode neu verknüpfen. Betrieben von Turtle Sim LLC.',
      },
      'Switch.Region.US': {
        title: 'Zur Global-Region wechseln',
        message:
          'Diese Aktion muss in der Global-Region erfolgen, betrieben von Turtle Sim LLC nach US- und Illinois-Recht.',
      },
      'Switch.Region.US.Migrate': {
        title: 'Zur Global-Region wechseln',
        message:
          'Diese Aktion muss in der Global-Region erfolgen und erstellt ein verknüpftes Konto. Zur Anmeldung dort müssen Sie E-Mail, Telefon oder eine andere Methode neu verknüpfen. Betrieben von Turtle Sim LLC.',
      },
      'Client.Incompatible': {
        title: 'App-Version zu alt',
        message:
          'Ihre App-Version ist nicht mit dem Server kompatibel. Bitte aktualisieren Sie auf die neueste Version und versuchen Sie es erneut.',
      },
      'Demo.Version.Limited': {
        title: 'Demo-Einschränkungen',
        message: 'Sie nutzen die Demo-Version, daher sind einige Funktionen nicht verfügbar.',
      },
      'IAP.Failed.1': {
        title: 'Kauf nicht möglich',
        message: 'In-App-Käufe sind auf Ihrem Gerät nicht aktiviert.',
      },
      'IAP.Failed.2': {
        title: 'Kauf abgebrochen',
        message: 'Sie haben diesen Kauf abgebrochen.',
      },
      'IAP.Failed.3': {
        title: 'Ungültige Kaufdaten',
        message: 'Die Kaufkennung ist ungültig. Bitte erneut versuchen.',
      },
      'IAP.Failed.4': {
        title: 'Kauf nicht erlaubt',
        message: 'Dieses Gerät darf keine Käufe tätigen.',
      },
      'IAP.Failed.5': {
        title: 'In Ihrer Region nicht verfügbar',
        message: 'Dieser Kaufartikel ist in Ihrer Region nicht verfügbar.',
      },
      'IAP.Failed.6': {
        title: 'Nichts wiederherzustellen',
        message: 'Es wurde keine In-App-Kaufbestellung zum Wiederherstellen gefunden.',
      },
      'IAP.Failed.7': {
        title: 'Store wird vorbereitet',
        message: 'Warten auf den Store-Dienst. Bitte gleich erneut versuchen.',
      },
      'Receipt.Validation.Failed': {
        title: 'Bestellprüfung fehlgeschlagen',
        message:
          'Ihre In-App-Kaufbestellung konnte nicht bestätigt werden. Bitte kontaktieren Sie unseren Support.',
      },
      'Receipt.Server.Failed': {
        title: 'Bestellprüfung fehlgeschlagen',
        message: 'Der Prüfdienst ist vorübergehend nicht verfügbar. Bitte später erneut versuchen.',
      },
      'Sync.Not.Authorized': {
        title: 'Keine Sync-Berechtigung',
        message: 'Diese Sync-Anfrage ist nicht autorisiert.',
      },
      'Sync.Already.Running': {
        title: 'Sync läuft bereits',
        message: 'Es läuft bereits eine Sync-Aufgabe. Bitte später erneut versuchen.',
      },
      'Configuration.Sync.Failed': {
        title: 'Konfigurations-Sync fehlgeschlagen',
        message:
          'Der Konfigurations-Sync wurde nicht abgeschlossen. Bitte später erneut versuchen.',
      },
      'Configuration.Translate.Failed': {
        title: 'Übersetzung speichern fehlgeschlagen',
        message:
          'Das Übersetzungsergebnis konnte nicht gespeichert werden. Bitte später erneut versuchen.',
      },
      'Configuration.Download.Failed': {
        title: 'Konfigurations-Download fehlgeschlagen',
        message:
          'Der Konfigurations-Download wurde nicht abgeschlossen. Bitte später erneut versuchen.',
      },
      'Translate.Unknown.Type': {
        title: 'Unbekannter Übersetzungstyp',
        message:
          'Ein nicht unterstützter Übersetzungstyp wurde angefordert. Bitte prüfen und erneut versuchen.',
      },
      'Wrong.Service.Token': {
        title: 'Dienst-Token abgelehnt',
        message: 'Die Dienst-Token-Prüfung ist fehlgeschlagen. Bitte die Konfiguration prüfen.',
      },
      'Timestamp.Expired': {
        title: 'Anfrage abgelaufen',
        message: 'Der Anfrage-Zeitstempel ist abgelaufen. Bitte erneut versuchen.',
      },
      'Survey.Unavailable': {
        title: 'Umfrage nicht verfügbar',
        message: 'Diese Umfrage kann gerade nicht ausgefüllt werden; sie ist evtl. geschlossen.',
      },
      'Survey.Completed': {
        title: 'Umfrage bereits gesendet',
        message: 'Sie haben diese Umfrage bereits gesendet.',
      },
      'OAuth.Invalid.Client': {
        title: 'App-Autorisierung fehlgeschlagen',
        message:
          'Die Zugangsdaten der autorisierenden App sind ungültig, die Anmeldung kann nicht abgeschlossen werden.',
      },
      'OAuth.Invalid.Code': {
        title: 'Ungültiger Autorisierungscode',
        message: 'Der Autorisierungscode ist ungültig oder abgelaufen. Bitte erneut autorisieren.',
      },
      fallback: {
        title: 'Anfrage fehlgeschlagen',
        message:
          'Die Aktion wurde nicht abgeschlossen ({status}). Bitte später erneut versuchen; bei wiederholtem Fehler melden Sie es uns.',
      },
    },
  },
  expeSummary: {
    enterExp: 'Experiment eingeben ',
    introTab: 'Einführung',
    intro: 'Versuchsbeschreibung',
    wordCount: 'Wortanzahl: {count}',
    comments: 'Kommentare',
    copyID: 'Werk-ID kopieren',
    copyInternalLink: 'Internen Link kopieren',
    copyExternalLink: 'Externen Link kopieren',
    changeCover: 'Cover ändern',
    editWork: 'Werk bearbeiten',
    confirmOpenApp: 'Physics Lab öffnen? Wenn die App nicht installiert ist, brechen Sie ab, um hier weiterzulesen.',
    readContent: 'Inhalt lesen',
    unsupportedExperiment: 'Dieses Experiment wird im Weblabor noch nicht unterstützt',
  },
  date: {
    justNow: 'Gerade eben',
    minutesAgo: 'vor {minutes} Minuten',
    hoursAgo: 'vor {hours} Stunden',
    yesterday: 'Gestern',
    dayBeforeYesterday: 'Vorgestern',
  },
  userCard: {
    follow: 'Benutzer folgen',
    unFollow: 'Benutzer entfolgen',
    cantFollowYourself: 'Sie können sich nicht selbst folgen',
    following: 'Folge',
    follower: 'Follower',
    viewProfile: 'Profil ansehen',
    stars: 'Sterne',
    fragments: 'Fragmente',
  },
  settings: {
    language: 'Sprache',
    settings: 'Einstellungen',
    general: 'Allgemein',
    developer: 'Entwickleroptionen',
    mermaid: 'Mermaid-Rendering',
    apiBaseUrl: 'Benutzerdefinierte Server-Base-URL',
    staticBaseUrl: 'Bild-Host-Base-URL',
    debugger: 'Debug-Protokolle sammeln',
    autoOpenCopiedLink: 'Kopierte Werk-/Benutzerlinks automatisch öffnen',
    exportLogs: 'Fehlerprotokolle exportieren',
    languageChangeTitle: 'Sprache geändert',
    languageChangeContent:
      'Einige Funktionen erfordern eine erneute Anmeldung, um die neue Sprache vollständig anzuwenden',
    languageOptions: {
      chinese: '简体中文',
      english: 'English',
      german: 'Deutsch',
      japanese: '日本語',
      french: 'Français',
    },
    debuggerOptions: {
      on: 'Ein',
      off: 'Aus',
    },
  },
  mdEditor: {
    title: 'Markdown-Editor',
    refreshWorks: 'Aktualisieren',
    workListAria: 'Werkliste',
    searchPlaceholder: 'Werke suchen',
    emptyWorks: 'Keine bearbeitbaren Werke.',
    subjectPlaceholder: 'Titel',
    publish: 'Veröffentlichen',
    previewTitle: 'Vorschau',
    rendering: 'Wird gerendert...',
    selectWork: 'Wählen Sie links ein Werk aus.',
    loginRequiredTitle: 'Anmeldung erforderlich',
    loginRequiredContent: 'Melden Sie sich an, bevor Sie Werke bearbeiten.',
    login: 'Anmelden',
    save: 'Speichern',
    saveSuccess: 'Gespeichert',
    emptyPreview: 'Kein Inhalt',
    untitled: 'Ohne Titel',
    noPermission: 'Dieses Konto kann dieses Werk nicht bearbeiten.',
    readSummaryFailed: 'Werkzusammenfassung konnte nicht gelesen werden: {status}',
    fetchWorksFailed: 'Werke konnten nicht geladen werden: {status}',
    readWorkspaceFailed: 'Arbeitsbereich konnte nicht gelesen werden: {status}',
    saveWorkFailed: 'Werk konnte nicht gespeichert werden: {status}',
    changeCover: 'Cover ändern',
    uploadImgHint: 'Bild-Upload wird noch nicht unterstützt',
    editTags: 'Tags bearbeiten',
    tagPlaceholder: 'Tag eingeben und Enter drücken',
  },
  about: {
    slogan1: 'Gemeinsam',
    slogan2: 'Community',
    slogan3: 'aufbauen',
    type1: 'Verbinde Gemeinschaften überall',
    type2: 'Mehr erweiterte Funktionen',
    type3: 'Muss ich noch mehr schreiben?',
    type4: 'Worauf wartest du?',
    type5: 'Es wird nichts geben......',
    type6: 'Bumm!',
    type7: 'Nur ein Scherz....',
    type8: 'Du wirst keinen Erfolg erhalten',
  },
  footer: {
    home: 'Startseite',
    blackHole: 'Schwarzes Loch',
    friends: 'Freunde',
    notifications: 'Benachrichtigungen',
  },
  ui: {
    messages: {
      loading: 'Wird geladen...',
      noMore: 'Keine weiteren Einträge',
      followSuccess: 'Erfolgreich gefolgt',
      unfollowSuccess: 'Erfolgreich entfolgt',
      rateLimitExceeded: 'Zu viele Anfragen',
      copySuccess: 'Kopiert',
      copyIDSuccess: 'ID erfolgreich kopiert',
      copyInternalLinkSuccess: 'Interner Link erfolgreich kopiert',
      copyFailed: 'Text konnte nicht kopiert werden',
      uploadSuccess: 'Cover erfolgreich geändert',
      uploadFailed: 'Datei-Upload fehlgeschlagen',
      changeCoverFailed: 'Cover konnte nicht geändert werden, bitte später erneut versuchen',
      avatarUploadSuccess: 'Avatar erfolgreich geändert',
      avatarUploadFailed: 'Avatar konnte nicht geändert werden, bitte später erneut versuchen',
      avatarFileTypeInvalid: 'Es werden nur Bilddateien unterstützt',
      avatarFileSizeExceeded: 'Das Bild darf höchstens 1MB groß sein',
      replyToUser: 'Antwort an ',
      loginRequiredFirst: 'Bitte melden Sie sich zuerst an',
      openLinkFailed: 'Link konnte nicht geöffnet werden',
    },
    labels: {
      my: 'Mein',
      circuitExp: 'Schaltkreisexperiment',
      astrophysicsExp: 'Astrophysik-Experiment',
      electromagneticsExp: 'Elektromagnetismus-Experiment',
    },
    ok: 'OK',
    cancel: 'Abbrechen',
    close: 'Schließen',
    retrying: 'Wiederholung...',
    retrySuccess: 'Wiederholung erfolgreich',
    retryFailed: 'Wiederholung fehlgeschlagen',
  },
}
