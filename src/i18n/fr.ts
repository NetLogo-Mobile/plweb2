export default {
  login: {
    emailOrPhone: 'E-mail / Téléphone',
    password: 'Mot de passe 6~20 caractères',
    confirm: 'Confirmer',
    rememberMe: 'Se souvenir de moi',
    token: 'Jeton',
    authCode: "Code d'authentification",
    login: 'Connexion',
    loginByToken: 'Connexion par jeton',
    signup: "S'inscrire",
    signupClosed: "L'inscription n'est pas disponible actuellement",
    passwordAgain: 'Confirmer le mot de passe',
    loginFailed: 'Échec de la connexion',
    autoLoginFailed: 'Échec de la connexion automatique',
    loginError: "Une erreur s'est produite lors de la connexion",
    wrong: "Nom d'utilisateur ou mot de passe incorrect",
    loginRequired: 'Connexion requise',
    loginContent:
      'Vous devez vous connecter pour accéder à cette page, ou vous pouvez fermer cette fenêtre contextuelle',
    terms: 'J’ai lu et j’accepte les {termsOfUse} et la {privacyPolicy}',
    termsOfUse: 'conditions d’utilisation',
    privacyPolicy: 'politique de confidentialité',
    accountRequired: 'Saisissez votre adresse e-mail ou votre numéro de téléphone.',
    accountInvalid: 'Saisissez une adresse e-mail ou un numéro de téléphone valide.',
    passwordRequired: 'Saisissez votre mot de passe.',
    termsRequired: 'Veuillez accepter les conditions d’utilisation et la politique de confidentialité.',
    forgotPassword: 'Mot de passe oublié ?',
    passwordHelp: 'La réinitialisation du mot de passe n’est pas disponible sur le Web. Utilisez l’application Physics Lab ou contactez l’assistance sur le site officiel.',
    website: 'Site officiel de Physics Lab',
    reLogin: 'Reconnectez-vous pour activer la dernière configuration',
    reLoginContent:
      'La configuration doit être réactivée, ou vous pouvez fermer cette fenêtre contextuelle',
  },
  cookieNotice: {
    title: 'Avis sur les cookies',
    message:
      'Nous pouvons utiliser des cookies ou des fonctionnalités du navigateur pour la connexion, la sécurité, les préférences linguistiques et les performances. Cet avis est uniquement informatif et n’enregistre pas votre choix séparément.',
    dismiss: 'Compris',
  },
  networkStatus: {
    offline: {
      title: 'Vous êtes hors ligne',
      message:
        'Aucune connexion réseau n’est disponible. Les données en cache seront affichées lorsque cela est possible.',
    },
    poor: {
      title: 'Connexion réseau faible',
      message:
        'La connexion est lente ou l’économiseur de données est activé. Des données en cache peuvent être affichées.',
    },
  },
  circuitLab: {
    electromagnetismTitle: 'Laboratoire d’électromagnétisme',
    back: 'Retour',
    export: 'Exporter le circuit',
    starting: 'Démarrage…',
    loading: 'Préparation de l’espace de circuit…',
    invalidDocument: 'Cette création ne contient pas de circuit lisible.',
    loadFailed: 'Impossible de charger l’expérience communautaire.',
    startupFailed: 'Impossible de démarrer l’éditeur de circuits.',
    startupProgress: 'Démarrage : {stage} ({state})',
    startupLastStage: 'Dernière étape de démarrage signalée : {stage}.',
    startupStages: {
      bootstrap: 'Préparation du démarrage',
      catalog: 'Catalogue des composants',
      scene: 'Ressources de la scène',
      'engine-js': 'JavaScript du moteur',
      wasm: 'Initialisation WASM',
      'editor-ready': 'Première image',
    },
    startupStates: {
      loading: 'en cours',
      ready: 'terminée',
      failed: 'échec',
    },
    startupErrors: {
      network: 'La requête de ressource a été interrompue ou a échoué.',
      http: 'Le serveur de ressources a renvoyé une erreur HTTP.',
      mime: 'Le type de contenu de la ressource n’est pas pris en charge.',
      parse: 'La ressource n’a pas pu être analysée.',
      runtime: 'L’initialisation ou le rendu a échoué.',
      unknown: 'Le navigateur n’a fourni aucun détail sûr à afficher.',
    },
    failureStages: {
      startup: 'Démarrage de l’éditeur',
      summary: 'Résumé communautaire',
      experiment: 'Téléchargement de la sauvegarde',
      document: 'Validation de la sauvegarde',
      import: 'Importation dans l’éditeur',
    },
    failureTimedOut: 'La requête a expiré après {seconds} secondes.',
    failureNetwork: 'La requête réseau a été interrompue ou a échoué.',
    failureEmptyResponse: 'Le serveur n’a renvoyé aucune donnée d’expérience.',
    failureApiResponse: 'Le serveur a renvoyé le statut {status} ({code}).',
    failureResourceStatus: 'Une ressource a renvoyé le statut HTTP {status}.',
    failureUnknown: 'Le navigateur n’a fourni aucun détail sûr à afficher.',
    exportFailureStage: 'Export de l’instantané',
    continueEditing: 'Continuer la modification',
    retry: 'Réessayer',
    iframeTitle: 'Éditeur d’expériences de circuits',
  },
  user: {
    logout: 'Se déconnecter',
    level: 'Niveau',
    clickToLogin: 'Cliquez pour vous connecter',
    noSignature: "Ce compte n'a pas de description",
  },
  blackhole: {
    title: 'Trou noir',
    participate: 'Co-développement',
  },
  worklist: {
    search: 'Rechercher',
    titleFilter: 'Filtrer les œuvres chargées par titre',
    author: 'ID de l’auteur',
    tag: 'Tags (séparés par des virgules)',
    category: 'Catégorie',
    sort: 'Trier par',
    reset: 'Réinitialiser',
    empty: 'Aucune œuvre correspondante',
    loadMore: 'Charger la suite',
    latestWorks: 'Œuvres récentes',
    title: "Liste d'œuvres",
    more: 'Plus »',
    sortDefault: 'Nouveautés',
    sortPopularity: 'Populaires',
    sortRandom: 'Aléatoire',
    categoryExperiment: 'Expérience',
    categoryDiscussion: 'Discussion',
    categoryModel: 'Modèle',
    works: 'Œuvres',
    specialFavorite: 'Favoris',
    specialSupport: 'Soutenu',
    specialStar: 'Starifié',
  },
  profile: {
    roles: {
      user: 'Utilisateur',
      Oldtimer: 'Membre de longue date',
      Volunteer: 'Bénévole',
      Junior: 'Membre junior',
      Emeritus: 'Membre émérite',
      Editor: 'Éditeur',
      Administrator: 'Administrateur',
      Banned: 'Banni',
      Teacher: 'Enseignant',
    },
    fans: 'C-Abonnés {count}',
    follows: 'C-Abonnements {count}',
    coverTip: "Cliquez pour afficher l'œuvre de couverture",
    works: 'Œuvres',
    comments: "Livre d'or ({count})",
    copyInternalLink: 'Copier le lien interne',
    copyExternalLink: 'Copier le lien de partage',
    copyID: "Copier l'ID",
    changeAvatar: "Changer d'avatar",
  },
  comments: {
    send: 'Publier le commentaire',
    placeholder: 'Laissez un message bienveillant',
    home: 'Accueil',
    area: 'Zone de commentaires',
    title: '{category} de {name}',
  },
  notfound: {
    title: '404 Non trouvé',
  },
  notifications: {
    title: 'Notifications',
    all: 'Tous',
    system: 'Messages système',
    comments: 'Réponses et commentaires',
    friends: 'Abonnés et abonnements',
    works: 'Œuvres',
    admin: 'Notifications administratives',
  },
  friends: {
    title: 'Amis',
    following: 'Abonnements',
    follower: 'Abonnés',
    volunteers: 'Bénévoles',
    editors: 'Éditeurs et administrateurs',
    retired: 'Éditeurs retraités',
    baned: 'Comptes suspendus',
    blocklist: 'Ma liste noire',
    search: 'Rechercher des amis',
    searchPlaceholder: 'Saisissez un pseudo',
    noMatches: 'Aucun ami correspondant',
    loadMore: 'Charger plus',
  },
  messagesI18n: {
    delete: 'Supprimer',
    errorOnDelete: 'Échec de la suppression du message, veuillez réessayer plus tard',
  },
  errors: {
    unknownError:
      "Une erreur inconnue s'est produite. Vous pouvez essayer d'actualiser la page ou activer l'affichage des erreurs dans les paramètres",
    networkError: 'Erreur réseau, veuillez vérifier votre connexion',
    serverError: 'Erreur serveur, veuillez réessayer plus tard',
    contentFilter: 'Le contenu que vous avez saisi "...{word}..." contient des mots inappropriés',
    apiErrorTitle: 'Erreur de requête',
    apiErrorMessage: '{path} a retourné {status} : {message}',
    tagNotFound: 'Balise {tag} non trouvée',
    requestTimeout: 'La requête a expiré',
    retry: 'Réessayer',
    dismiss: "J'ai compris",
    goLogin: 'Se connecter',
    api: {
      'Server.Exception': {
        title: 'Le serveur a rencontré un problème',
        message:
          'Une erreur est survenue lors du traitement de cette requête. Réessayez dans un instant, cela se rétablit généralement.',
      },
      'Server.Offline': {
        title: 'Serveur temporairement indisponible',
        message:
          'Les fonctions en ligne peuvent être indisponibles. Le contenu déjà chargé reste consultable. Réessayez plus tard.',
      },
      'Network.Offline': {
        title: 'Vous semblez hors ligne',
        message: 'Vérifiez votre Wi-Fi ou vos données mobiles, puis réessayez une fois reconnecté.',
      },
      'Request.Timeout': {
        title: 'Délai de la requête dépassé',
        message: "Le réseau était lent et le serveur n'a pas répondu à temps. Veuillez réessayer.",
      },
      'Request.Timeout.Uncertain': {
        title: 'Vérifiez si l’envoi est terminé',
        message:
          'Le serveur a peut-être reçu cet envoi avant le délai dépassé. Vérifiez son état avant de réessayer.',
      },
      'Standard.500': {
        title: 'Le serveur a rencontré un problème',
        message: 'Erreur interne du serveur. Veuillez réessayer plus tard.',
      },
      'Standard.503': {
        title: 'Service temporairement indisponible',
        message: 'Le serveur est occupé ou en maintenance. Veuillez réessayer plus tard.',
      },
      'Input.Too.Large': {
        title: 'Contenu trop volumineux',
        message:
          'Ce que vous envoyez dépasse la taille autorisée par le serveur. Réduisez-le et réessayez.',
      },
      'Input.Parsing.Failed': {
        title: 'Contenu illisible',
        message:
          "Le serveur n'a pas pu analyser cet envoi. Réessayez ; si cela se répète, signalez-le nous.",
      },
      'Input.Field.Missing': {
        title: 'Un champ obligatoire est vide',
        message: '{field} ne peut pas être vide. Remplissez-le puis réessayez.',
      },
      'Input.Field.Invalid': {
        title: 'Un champ est invalide',
        message: 'Le format de {field} est invalide. Vérifiez-le puis réessayez.',
      },
      'Input.Field.Illegal': {
        title: 'Un champ n’est pas autorisé',
        message: '{field} ne respecte pas les exigences. Modifiez-le puis réessayez.',
      },
      'Input.Missing': {
        title: 'Informations requises manquantes',
        message: 'Cette requête manque d’informations requises. Revenez en arrière et réessayez.',
      },
      'Input.Invalid.Url': {
        title: 'Lien invalide',
        message: "L'URL fournie est invalide. Vérifiez-la puis réessayez.",
      },
      'Input.Invalid.Xml': {
        title: 'Contenu de fichier invalide',
        message: 'Le contenu XML fourni est invalide. Vérifiez-le puis réessayez.',
      },
      'Input.Outof.Bound': {
        title: 'Une valeur est hors limites',
        message: '{field} doit être compris entre {min} et {max}. Ajustez-la puis réessayez.',
      },
      'Login.Required': {
        title: 'Connexion requise',
        message: 'Vous devez être connecté pour effectuer cette action. Connectez-vous d’abord.',
      },
      'Login.Expired': {
        title: 'Session expirée',
        message:
          'Votre session a expiré et vous êtes passé en invité. Reconnectez-vous pour continuer.',
      },
      'Login.Invalid': {
        title: 'Compte ou mot de passe incorrect',
        message: 'Vérifiez le compte et le mot de passe, puis réessayez.',
      },
      'Login.Password.Invalid': {
        title: 'Mot de passe incorrect',
        message: 'Le mot de passe est incorrect. Veuillez le saisir à nouveau.',
      },
      'Login.Not.Bound': {
        title: 'Aucune méthode de connexion liée',
        message:
          'Ce compte n’a encore aucune adresse e-mail, téléphone ou autre méthode de connexion liée. Liez-en une dans les paramètres.',
      },
      'Register.Failed': {
        title: 'Inscription inachevée',
        message: "L'inscription a été interrompue. Veuillez réessayer.",
      },
      'Social.Verification.Failed': {
        title: 'Échec de vérification du compte social',
        message:
          'Impossible de vérifier ce compte social. Réessayez ou utilisez une autre méthode de connexion.',
      },
      'Social.Already.Binded': {
        title: 'Compte social déjà lié',
        message:
          'Ce compte social est déjà lié à un autre compte. Utilisez-en un autre ou connectez-vous directement.',
      },
      'Social.Email.Banned': {
        title: 'Fournisseur e-mail non autorisé',
        message: 'Ce fournisseur e-mail n’est pas autorisé. Utilisez une autre adresse e-mail.',
      },
      'Nickname.Duplicated': {
        title: 'Pseudo déjà pris',
        message: 'Ce pseudo est déjà utilisé. Choisissez-en un autre.',
      },
      'user.save.duplicate_login': {
        title: 'Déjà inscrit',
        message: 'Cet e-mail ou numéro est déjà inscrit. Connectez-vous plutôt.',
      },
      'validation.token_error': {
        title: 'Code de vérification incorrect',
        message: 'Le code de vérification est incorrect. Veuillez le saisir à nouveau.',
      },
      'validation.too_often': {
        title: 'Trop de tentatives',
        message: 'Un code vient d’être envoyé. Patientez un instant avant d’en demander un autre.',
      },
      'Stopword.Blocked': {
        title: 'Contenu avec des mots inappropriés',
        message: 'Votre contenu contient des mots non autorisés. Modifiez-le et renvoyez.',
      },
      'Stopword.Blocked.Details': {
        title: 'Contenu avec des mots inappropriés',
        message: '{field} contient des mots non autorisés. Modifiez-le et renvoyez.',
      },
      'Stopword.Blocked.Moderated': {
        title: 'Contenu non validé',
        message: 'Ce contenu touche à des informations sensibles. Modifiez-le et réessayez.',
      },
      'Content.Not.Found': {
        title: 'Contenu introuvable',
        message:
          'Ce contenu a peut-être été supprimé, ou vous n’avez pas l’autorisation de le voir.',
      },
      'Content.Invalid': {
        title: 'Contenu indisponible',
        message: 'Ce contenu est inaccessible pour le moment. Revenez en arrière et réessayez.',
      },
      'Comment.Not.Allowed': {
        title: 'Commentaire impossible',
        message:
          'Les commentaires ne sont pas autorisés ici — ils sont peut-être fermés ou vous n’avez pas la permission.',
      },
      'Comment.Cannot.Remove': {
        title: 'Suppression impossible',
        message: 'Vous n’avez pas la permission de supprimer ce commentaire.',
      },
      'Comment.Maximum': {
        title: 'Limite de commentaires atteinte',
        message:
          'Ce contenu a atteint sa limite de réponses, plus aucun commentaire n’est possible.',
      },
      'Upload.Illegal': {
        title: 'Envoi non autorisé',
        message: 'Le contenu à envoyer ne respecte pas les exigences. Vérifiez-le et réessayez.',
      },
      'Upload.Cancelled': {
        title: 'Envoi inachevé',
        message: "L'envoi a été interrompu. Veuillez réessayer.",
      },
      'User.Not.Allowed': {
        title: 'Accès non autorisé',
        message:
          "Vous n'avez pas la permission d'accéder à ce contenu ou d'effectuer cette action.",
      },
      'User.Not.Found': {
        title: 'Utilisateur introuvable',
        message: 'Cet utilisateur est introuvable. Vérifiez puis réessayez.',
      },
      'Block.Not.Allowed': {
        title: 'Blocage impossible',
        message: 'Vous ne pouvez pas bloquer les administrateurs.',
      },
      'Collaborator.Maximum': {
        title: 'Trop de collaborateurs',
        message: 'Une œuvre peut avoir au plus {max} collaborateurs.',
      },
      'Collaborator.Existed': {
        title: 'Déjà collaborateur',
        message: 'L’utilisateur sélectionné est déjà collaborateur de cette œuvre.',
      },
      'Activity.Not.Started': {
        title: 'Activité pas encore commencée',
        message: 'Cette activité n’a pas encore commencé. Revenez plus tard.',
      },
      'Activity.Already.Finished': {
        title: 'Activité terminée',
        message: 'Cette activité est déjà terminée. Soyez plus tôt la prochaine fois !',
      },
      'Activity.Bonus.Not.Available': {
        title: 'Conditions non remplies',
        message: 'Vous ne remplissez pas encore les conditions pour cette récompense.',
      },
      'Activity.Bonus.Received': {
        title: 'Récompense déjà reçue',
        message: 'Vous avez déjà reçu cette récompense.',
      },
      'Cash.Not.Sufficient': {
        title: 'Solde insuffisant',
        message:
          'Vous n’avez pas assez de pièces pour cette action. Gagnez d’abord plus de pièces.',
      },
      'Experience.Not.Enough': {
        title: 'Expérience insuffisante',
        message: 'Votre expérience est insuffisante pour recevoir cette récompense.',
      },
      'Redeem.Succeeded': {
        title: 'Échange réussi',
        message: 'Votre récompense a été échangée avec succès. Allez voir !',
      },
      'Redeem.Failed': {
        title: 'Échec de l’échange',
        message: 'Le code n’existe pas ou a déjà été utilisé. Vérifiez puis réessayez.',
      },
      'Invitation.Handled': {
        title: 'Invitation traitée',
        message: 'L’invitation a été traitée avec succès.',
      },
      'Invitation.Already.Handled': {
        title: 'Invitation déjà traitée',
        message: 'Cette invitation a déjà été traitée auparavant.',
      },
      'Report.Already': {
        title: 'Déjà signalé',
        message: 'Vous avez déjà signalé ce contenu.',
      },
      'Report.Too.Frequent': {
        title: 'Signalements trop fréquents',
        message:
          'Pour éviter les abus, vous pouvez signaler une fois toutes les {minutes} minutes.',
      },
      'Publish.Failed.1': {
        title: 'Titre manquant',
        message: 'Saisissez un titre pour {field} avant de publier.',
      },
      'Publish.Failed.2': {
        title: 'Description manquante',
        message: 'Saisissez une description pour {field} avant de publier.',
      },
      'Publish.Failed.3': {
        title: 'Balise manquante',
        message: 'Sélectionnez au moins une balise avant de publier.',
      },
      'Publish.Failed.4': {
        title: 'Catégorie incorrecte',
        message: 'Choisissez une catégorie valide avant de publier.',
      },
      'Publish.Failed.5': {
        title: 'Contenu trop petit',
        message: '{field} doit contenir au moins deux éléments.',
      },
      'Publish.Failed.6': {
        title: 'Balise incorrecte',
        message: 'Choisissez l’une de ces balises : {options}.',
      },
      'Publish.Failed.7': {
        title: 'Publications trop fréquentes',
        message: 'Ne publiez pas trop fréquemment. Réessayez plus tard.',
      },
      'Publish.Failed.8': {
        title: 'Limite de publication atteinte',
        message:
          'Vous avez publié trop d’œuvres en peu de temps. Enregistrez en local et publiez plus tard.',
      },
      'Switch.Region.China': {
        title: 'Passer à la région Chine',
        message:
          'Cette action doit se faire dans la région Chine, exploitée par Turtle Sim LLC selon le droit américain et de l’Illinois.',
      },
      'Switch.Region.China.Migrate': {
        title: 'Passer à la région Chine',
        message:
          'Cette action doit se faire dans la région Chine et crée un compte lié. Pour vous y connecter, reliez à nouveau votre e-mail, téléphone ou autre méthode. Exploitée par Turtle Sim LLC.',
      },
      'Switch.Region.US': {
        title: 'Passer à la région mondiale',
        message:
          'Cette action doit se faire dans la région mondiale, exploitée par Turtle Sim LLC selon le droit américain et de l’Illinois.',
      },
      'Switch.Region.US.Migrate': {
        title: 'Passer à la région mondiale',
        message:
          'Cette action doit se faire dans la région mondiale et crée un compte lié. Pour vous y connecter, reliez à nouveau votre e-mail, téléphone ou autre méthode. Exploitée par Turtle Sim LLC.',
      },
      'Client.Incompatible': {
        title: 'Version de l’application trop ancienne',
        message:
          'Votre application n’est pas compatible avec le serveur. Mettez-la à jour vers la dernière version et réessayez.',
      },
      'Demo.Version.Limited': {
        title: 'Limites de la démo',
        message:
          'Vous utilisez la version de démonstration, certaines fonctions sont donc indisponibles.',
      },
      'IAP.Failed.1': {
        title: 'Achat impossible',
        message: 'Les achats intégrés ne sont pas activés sur votre appareil.',
      },
      'IAP.Failed.2': {
        title: 'Achat annulé',
        message: 'Vous avez annulé cet achat.',
      },
      'IAP.Failed.3': {
        title: 'Informations d’achat invalides',
        message: 'L’identifiant d’achat est invalide. Veuillez réessayer.',
      },
      'IAP.Failed.4': {
        title: 'Achat non autorisé',
        message: 'Cet appareil n’est pas autorisé à effectuer des achats.',
      },
      'IAP.Failed.5': {
        title: 'Indisponible dans votre région',
        message: 'Cet article n’est pas disponible dans votre région.',
      },
      'IAP.Failed.6': {
        title: 'Rien à restaurer',
        message: 'Aucune commande d’achat intégré à restaurer n’a été trouvée.',
      },
      'IAP.Failed.7': {
        title: 'Boutique en préparation',
        message: 'En attente de la boutique. Veuillez réessayer dans un instant.',
      },
      'Receipt.Validation.Failed': {
        title: 'Échec de vérification de la commande',
        message:
          'Nous n’avons pas pu vérifier votre commande d’achat intégré. Contactez notre support.',
      },
      'Receipt.Server.Failed': {
        title: 'Échec de vérification de la commande',
        message: 'Le service de vérification est temporairement indisponible. Réessayez plus tard.',
      },
      'Sync.Not.Authorized': {
        title: 'Synchronisation non autorisée',
        message: 'Cette requête de synchronisation n’est pas autorisée.',
      },
      'Sync.Already.Running': {
        title: 'Synchronisation déjà en cours',
        message: 'Une tâche de synchronisation est déjà en cours. Réessayez plus tard.',
      },
      'Configuration.Sync.Failed': {
        title: 'Échec de synchronisation de la configuration',
        message: 'La synchronisation de la configuration n’a pas abouti. Réessayez plus tard.',
      },
      'Configuration.Translate.Failed': {
        title: 'Échec d’écriture de la traduction',
        message: 'Le résultat de traduction n’a pas pu être écrit. Réessayez plus tard.',
      },
      'Configuration.Download.Failed': {
        title: 'Échec de téléchargement de la configuration',
        message: 'Le téléchargement de la configuration n’a pas abouti. Réessayez plus tard.',
      },
      'Translate.Unknown.Type': {
        title: 'Type de traduction inconnu',
        message: 'Un type de traduction non pris en charge a été demandé. Vérifiez puis réessayez.',
      },
      'Wrong.Service.Token': {
        title: 'Jeton de service rejeté',
        message: 'La vérification du jeton de service a échoué. Vérifiez la configuration.',
      },
      'Timestamp.Expired': {
        title: 'Requête expirée',
        message: 'L’horodatage de la requête a expiré. Veuillez réessayer.',
      },
      'Survey.Unavailable': {
        title: 'Sondage indisponible',
        message: 'Ce sondage ne peut pas être rempli pour le moment ; il est peut-être fermé.',
      },
      'Survey.Completed': {
        title: 'Sondage déjà envoyé',
        message: 'Vous avez déjà envoyé ce sondage.',
      },
      'OAuth.Invalid.Client': {
        title: 'Échec d’autorisation de l’application',
        message:
          'Les identifiants de l’application d’autorisation sont invalides, la connexion ne peut pas aboutir.',
      },
      'OAuth.Invalid.Code': {
        title: 'Code d’autorisation invalide',
        message: 'Le code d’autorisation est invalide ou expiré. Veuillez réautoriser.',
      },
      fallback: {
        title: 'Échec de la requête',
        message:
          'L’action n’a pas abouti ({status}). Réessayez plus tard ; si cela persiste, signalez-le nous.',
      },
    },
  },
  expeSummary: {
    enterExp: "Entrer dans l'expérience ",
    introTab: 'Introduction',
    intro: "Description de l'expérience",
    wordCount: 'Nombre de mots : {count}',
    comments: 'Commentaires',
    copyID: "Copier l'ID de l'œuvre",
    copyInternalLink: 'Copier le lien interne',
    copyExternalLink: 'Copier le lien de partage',
    changeCover: 'Changer la couverture',
    editWork: "Modifier l'œuvre",
    confirmOpenApp: 'Ouvrir l’application Physics Lab ? Si elle n’est pas installée, annulez pour poursuivre la lecture ici.',
    readContent: 'Lire le contenu',
    unsupportedExperiment: "Cette expérience n'est pas encore prise en charge dans le laboratoire web",
  },
  date: {
    justNow: "À l'instant",
    minutesAgo: 'Il y a {minutes} minutes',
    hoursAgo: 'Il y a {hours} heures',
    yesterday: 'Hier',
    dayBeforeYesterday: 'Avant-hier',
  },
  userCard: {
    follow: "S'abonner à l'utilisateur",
    unFollow: "Se désabonner de l'utilisateur",
    cantFollowYourself: 'Vous ne pouvez pas vous abonner à vous-même',
    following: 'Abonnement',
    follower: 'Abonné',
    viewProfile: 'Voir le profil',
    stars: 'Étoiles',
    fragments: 'Fragments',
  },
  settings: {
    language: 'Langue',
    settings: 'Paramètres',
    general: 'Général',
    developer: 'Options développeur',
    mermaid: 'Rendu Mermaid',
    apiBaseUrl: 'URL de base serveur personnalisée',
    staticBaseUrl: "URL de base de l'hébergeur d'images",
    debugger: 'Collecter les journaux de débogage',
    autoOpenCopiedLink: 'Ouvrir automatiquement les liens œuvre/utilisateur copiés',
    exportLogs: "Exporter les journaux d'erreurs",
    languageChangeTitle: 'Langue modifiée',
    languageChangeContent:
      'Certaines fonctionnalités doivent être réactivées après la reconnexion pour appliquer la nouvelle langue complètement',
    languageOptions: {
      chinese: '简体中文',
      english: 'English',
      german: 'Deutsch',
      japanese: '日本語',
      french: 'Français',
    },
    debuggerOptions: {
      on: 'Activé',
      off: 'Désactivé',
    },
  },
  mdEditor: {
    title: 'Éditeur Markdown',
    refreshWorks: 'Actualiser',
    workListAria: 'Liste des œuvres',
    searchPlaceholder: 'Rechercher des œuvres',
    emptyWorks: 'Aucune œuvre modifiable.',
    subjectPlaceholder: 'Titre',
    publish: 'Publier',
    previewTitle: 'Aperçu',
    rendering: 'Rendu...',
    selectWork: 'Sélectionnez une œuvre à gauche.',
    loginRequiredTitle: 'Connexion requise',
    loginRequiredContent: 'Connectez-vous avant de modifier des œuvres.',
    login: 'Connexion',
    save: 'Enregistrer',
    saveSuccess: 'Enregistré',
    emptyPreview: 'Aucun contenu',
    untitled: 'Sans titre',
    noPermission: 'Ce compte ne peut pas modifier cette œuvre.',
    readSummaryFailed: 'Impossible de lire le résumé de l’œuvre : {status}',
    fetchWorksFailed: 'Impossible de charger les œuvres : {status}',
    readWorkspaceFailed: 'Impossible de lire l’espace de travail : {status}',
    saveWorkFailed: "Impossible d'enregistrer l'œuvre : {status}",
    changeCover: 'Changer la couverture',
    uploadImgHint: "Le téléchargement d'image n'est pas encore pris en charge",
    editTags: 'Modifier les étiquettes',
    tagPlaceholder: 'Saisir une étiquette et appuyer sur Entrée',
  },
  about: {
    slogan1: 'Construisons',
    slogan2: 'la communauté',
    slogan3: 'ensemble',
    type1: 'Connecter les communautés partout',
    type2: 'Plus de fonctionnalités avancées',
    type3: 'Dois-je écrire plus de choses ?',
    type4: "Qu'attendez-vous ?",
    type5: "Il n'y aura rien......",
    type6: 'Boum !',
    type7: 'Je plaisante....',
    type8: 'Vous ne recevrez aucun succès',
  },
  footer: {
    home: 'Accueil',
    blackHole: 'Trou noir',
    friends: 'Amis',
    notifications: 'Notifications',
  },
  ui: {
    messages: {
      loading: 'Chargement...',
      noMore: "Pas d'autres entrées",
      followSuccess: 'Abonnement réussi',
      unfollowSuccess: 'Désabonnement réussi',
      rateLimitExceeded: 'Trop de demandes',
      copySuccess: 'Copié',
      copyIDSuccess: 'ID copié avec succès',
      copyInternalLinkSuccess: 'Lien interne copié avec succès',
      copyFailed: 'Échec de la copie du texte',
      uploadSuccess: 'Couverture modifiée avec succès',
      uploadFailed: 'Échec du téléversement du fichier',
      changeCoverFailed: 'Échec du changement de couverture, veuillez réessayer plus tard',
      avatarUploadSuccess: 'Avatar modifié avec succès',
      avatarUploadFailed: "Échec du changement d'avatar, veuillez réessayer plus tard",
      avatarFileTypeInvalid: 'Seuls les fichiers image sont pris en charge',
      avatarFileSizeExceeded: "L'image doit faire au plus 1 Mo",
      replyToUser: 'Répondre à : ',
      loginRequiredFirst: 'Veuillez d’abord vous connecter',
      openLinkFailed: "Échec de l'ouverture du lien",
    },
    labels: {
      my: 'Mon',
      circuitExp: 'Expérience de circuit',
      astrophysicsExp: "Expérience d'astrophysique",
      electromagneticsExp: "Expérience d'électromagnétisme",
    },
    ok: 'OK',
    cancel: 'Annuler',
    close: 'Fermer',
    retrying: 'Nouvelle tentative...',
    retrySuccess: 'Nouvelle tentative réussie',
    retryFailed: 'Nouvelle tentative échouée',
  },
}
