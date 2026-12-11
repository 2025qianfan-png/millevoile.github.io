// ============================================================================
// lang.js — Mille Voiles · 千帆协会 共享语言系统
//
// Règle unique : UNE seule clé, `siteLang` ('fr' | 'zh' | 'en'), lue au chargement
// de chaque page. Chaque page enregistre ensuite son propre dictionnaire
// (MVLang.register) ; le dictionnaire partagé ci-dessous couvre la
// navigation, le pied de page et les libellés communs.
// - Le sélecteur de langue vit DANS la barre de navigation (jamais en
//   barre sticky séparée). Si une page a une <nav class="main-nav"> sans
//   sélecteur, lang.js en injecte un automatiquement.
// - Langue anglaise ('en') : troisième langue, même clé siteLang.
// - Chaîne manquante : on garde le texte d'origine (jamais de blanc), et
//   un avertissement est émis en console pour compléter le dictionnaire.
// - Les contenus pédagogiques ne sont pas traduits ici : les énoncés
//   d'examen restent en français (décision), seuls l'interface et les
//  解析 / explications sont traduits.
// ============================================================================
(function () {
    'use strict';

    var KEY = 'siteLang';

    // ------------------------------------------------------------------
    // Lecture / écriture de la langue du site
    // ------------------------------------------------------------------
    function getLang() {
        try {
            var saved = localStorage.getItem(KEY);
            if (saved === 'fr' || saved === 'zh' || saved === 'en') return saved;
        } catch (e) { /* stockage indisponible : on reste en français */ }
        return 'fr';
    }

    function saveLang(lang) {
        try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
    }

    // ------------------------------------------------------------------
    // Dictionnaire partagé : navigation / pied de page / libellés communs.
    // Les clés utilisent un préfixe pointé (nav., btn., footer. ...) pour
    // ne jamais entrer en collision avec les id des dictionnaires de page.
    // ------------------------------------------------------------------
    var shared = {
        fr: {
            'nav.home': 'Accueil',
            'nav.back': 'Retour',
            'nav.cours': 'Cours',
            'nav.users': 'Utilisateurs',
            'nav.french': 'Français',
            'nav.civique': 'Civique',
            'nav.flashcards': 'Flashcards',
            'nav.valeurs': 'Valeurs',
            'nav.droits': 'Droits',
            'nav.histoireCulture': 'Histoire & Culture',
            'nav.institutions': 'Institutions',
            'nav.test': 'Test',
            'nav.contact': 'Contact',
            'nav.about': 'Association',
            'nav.formations': 'Nos formations',
            'nav.why': 'Pourquoi nous',
            'nav.login': 'Connexion',
            'nav.logout': 'Déconnexion',

            'btn.check': 'Vérifier',
            'btn.clear': 'Effacer',
            'btn.copy': 'Copier',
            'btn.next': 'Suivant',
            'btn.prev': 'Précédent',
            'btn.restart': 'Recommencer',
            'btn.instructions': 'Instructions',
            'btn.home': 'Accueil',
            'btn.homeLong': "Retour à l'accueil",
            'btn.close': 'Fermer',
            'btn.cancel': 'Annuler',
            'btn.save': 'Enregistrer',
            'btn.submit': 'Envoyer',
            'btn.start': 'Commencer',
            'btn.back': 'Retour',
            'btn.login': 'Connexion',
            'btn.logout': 'Déconnexion',
            'btn.refresh': 'Rafraîchir',
            'common.loading': 'Chargement...',

            'footer.aboutTitle': 'À propos',
            'footer.aboutText': "L'association Mille Voiles accompagne les communautés chinoises en France dans leurs démarches d'intégration, d'apprentissage du français et de préparation aux examens officiels.",
            'footer.themesTitle': 'Thématiques',
            'footer.contactTitle': 'Contact',
            'footer.navTitle': 'Navigation',
            'footer.copyShort': '© 2025 Association Mille Voiles / 千帆协会 - Tous droits réservés.',
            'footer.legal': 'Mentions légales',
            'footer.privacy': 'Politique de confidentialité',

            'ex.ecouteTitle': '🎧 Compréhension orale',
            'ex.grammaireTitle': '📘 Grammaire française',
            'ex.lectureTitle': '📖 Compréhension écrite',
            'ex.ecritureTitle': '✍️ Expression écrite',
            'ex.examenTitle': '🏁 Examen blanc',
            'ex.examenSub': 'Évaluation complète : écoute, lecture, écriture, oral',
            'ex.tcfOralTitle': 'TCF IRN · Expression orale',
            'ex.tcfOralSub': 'Entraînement aux 3 tâches avec examinateur IA',
            'ex.task1': 'Tâche 1',
            'ex.task2': 'Tâche 2',
            'ex.task3': 'Tâche 3',
            'ex.task1Sub': 'Présentation',
            'ex.task2Sub': 'Interaction',
            'ex.task3Sub': 'Opinion',
            'ex.transcript': 'Voir la transcription',
            'ex.newSeries': 'Nouvelle série',
            'ex.history': 'Historique',
            'ex.aiCorrection': 'Correction IA',
            'ex.chooseTopic': 'Choisissez un sujet pour commencer',
            'ex.writePlaceholder': 'Sélectionnez un sujet et commencez à écrire...',
            'ex.learn': 'Apprendre',
            'ex.backToQuizList': 'Retour aux quiz',
            'ex.viewDetails': 'Voir les détails',
            'ex.practice': "S'entraîner",
            'ex.test': 'Tester',

            'test.instructions': 'Instructions',
            'test.restart': 'Recommencer',
            'test.home': 'Accueil',
            'test.homeLong': "Retour à l'accueil",
            'test.noLimit': '20 questions - Pas de limite de temps',
            'test.titleHistoire': 'Histoire et Culture Française',
            'test.titleDroits': 'Droits et Obligations des Résidents',
            'test.titleInstallation': 'Vie Pratique en France',
            'test.titleInstitutions': 'Organisation de la République et Institutions Européennes',
            'test.titleValeurs': 'Valeurs de la République et Laïcité',
            'test.titleAnnales': 'Entraînement aux Annales',
            'test.titleSituation': 'Mises en situation',
            'test.titleGratuit': 'Test Civique Français',
            'test.subGratuit': 'Examen blanc pour la carte de séjour pluriannuelle',
            'test.titleEtudiant': 'Test Civique',
            'test.chooseTitle': 'Choisissez votre test',

            'backend.teacherTitle': 'Espace Intervenant',
            'backend.adminFrTitle': 'Administration Français',
            'backend.studentTitleFr': 'Espace Étudiant - Français',
            'backend.studentTitle': 'Espace Étudiant',
            'backend.back': 'Retour',
            'backend.logout': 'Déconnexion',
            'backend.tabCivique': '📘 Civique',
            'backend.tabFrancais': '🇫🇷 Français',
            'backend.tabCalendar': '📅 Calendrier',
            'backend.tabStudents': '👨‍🎓 Mes élèves',
            'backend.statUpcoming': '📅 À venir',
            'backend.statInProgress': '🔄 En cours',
            'backend.statCompleted': '✅ Terminés',
            'backend.statRemaining': '📚 Restant',
            'backend.statAvgStar': '⭐ Note moyenne',
            'backend.statHours': '📚 Heures dispensées',
            'backend.statStudents': '👨‍🎓 Élèves',
            'backend.coursesTitle': 'Gestion des cours',
            'backend.coursesSub': 'Association Mille Voiles - Planning et suivi des cours',
            'backend.statTotal': 'Total cours',
            'backend.statMonth': 'Ce mois',
            'backend.statRate': 'Taux complétion',
            'backend.statAvg': 'Note moyenne',

            'error.title': 'Page introuvable',
            'error.home': "Retour à l'accueil",

            'dev.title': 'En développement',
            'dev.msg': 'Cette section est en cours de développement. Revenez bientôt !',

            // Test gratuit (test-gratuit) — FR
            'tg.accept': "J'accepte et je continue",
            'tg.agreeLabel': "J'ai lu et compris toutes les informations ci-dessus, et j'accepte les conditions.",
            'tg.back': 'Retour',
            'tg.backHome': 'Retour au site principal',
            'tg.counterSub': 'Examen civique pour carte de séjour pluriannuelle',
            'tg.decline': 'Je refuse et je quitte',
            'tg.discAttention': 'Attention',
            'tg.discDuration': 'Durée recommandée',
            'tg.discDurationText': 'Durée recommandée : 20 minutes.',
            'tg.discQuestions': 'Nombre de questions',
            'tg.discQuestionsText': 'Nombre de questions : 16 toutes correctes pour réussir.',
            'tg.discReco': 'Recommandations',
            'tg.discTitle': 'Test de positionnement pour la formation à l’examen civique',
            'tg.discWarning': "Cet examen est un test blanc à visée prédictive, destiné à évaluer le niveau des apprenants de l'association Qianfan afin de recommander le cours le plus approprié. Il est strictement interdit de le divulguer ou de l'utiliser à d'autres fins.",
            'tg.emailError': 'Veuillez entrer une adresse email valide',
            'tg.emailLabel': 'Votre email *',
            'tg.emailNote': "<strong>Note importante :</strong> Une copie de vos résultats sera automatiquement envoyée à <strong>2025qianfan@gmail.com</strong> pour archivage par l'association.",
            'tg.firstName': 'Prénom *',
            'tg.footerNote': 'Ce test est un examen blanc à visée prédictive pour la carte de séjour pluriannuelle. Temps limité : 20 minutes.',
            'tg.lastMin': 'Dernière minute !',
            'tg.lastName': 'Nom de famille *',
            'tg.nameText': 'Veuillez entrer vos informations personnelles pour que nous puissions vous envoyer vos résultats.',
            'tg.nameTitle': 'Informations du candidat',
            'tg.next': 'Question suivante',
            'tg.phEmail': 'votre.email@exemple.com',
            'tg.phFirstName': 'Votre prénom',
            'tg.phLastName': 'Votre nom de famille',
            'tg.phPassword': 'Entrez le mot de passe',
            'tg.prev': 'Précédente',
            'tg.progress': 'Progression :',
            'tg.pwdError': 'Mot de passe incorrect. Veuillez réessayer.',
            'tg.pwdGo': 'Accéder au test',
            'tg.pwdText': "Pour accéder au Test Civique, veuillez entrer le mot de passe fourni par l'association Mille Voiles.",
            'tg.pwdTitle': 'Accès au Test Civique',
            'tg.qOf': 'sur',
            'tg.qWord': 'Question',
            'tg.reco1': "<strong>Moins de 14 réponses correctes : </strong> il est conseillé de suivre le cours complet avec explications détaillées, afin d'aider les candidats à réussir l'examen civique de manière efficace et sereine.",
            'tg.reco2': "<strong>Entre 14 — 18 réponses correctes :</strong> il est conseillé de s'inscrire au cours accéléré du centre d'examen.",
            'tg.reco3': "<strong>Plus de 18 réponses correctes :</strong> votre niveau est excellent, vous êtes prêt pour l'examen officiel !",
            'tg.recoTitle': 'Recommandation de cours',
            'tg.retry': 'Refaire le test',
            'tg.saveContinue': 'Enregistrer et continuer',
            'tg.submit': 'Terminer le test',
            'tg.timeLeft': 'Temps restant',
            'tg.warn5': 'Plus que 5 minutes !'
        },
        zh: {
            'nav.home': '首页',
            'nav.back': '返回',
            'nav.cours': '课程',
            'nav.users': '用户',
            'nav.french': '法语',
            'nav.civique': '公民考试',
            'nav.flashcards': '闪卡',
            'nav.valeurs': '价值观',
            'nav.droits': '权利',
            'nav.histoireCulture': '历史与文化',
            'nav.institutions': '机构',
            'nav.test': '测试',
            'nav.contact': '联系我们',
            'nav.about': '协会介绍',
            'nav.formations': '我们的课程',
            'nav.why': '为什么选择我们',
            'nav.login': '登录',
            'nav.logout': '退出登录',

            'btn.check': '核对',
            'btn.clear': '清除',
            'btn.copy': '复制',
            'btn.next': '下一步',
            'btn.prev': '上一步',
            'btn.restart': '重新开始',
            'btn.instructions': '说明',
            'btn.home': '首页',
            'btn.homeLong': '返回首页',
            'btn.close': '关闭',
            'btn.cancel': '取消',
            'btn.save': '保存',
            'btn.submit': '提交',
            'btn.start': '开始',
            'btn.back': '返回',
            'btn.login': '登录',
            'btn.logout': '退出登录',
            'btn.refresh': '刷新',
            'common.loading': '加载中...',

            'footer.aboutTitle': '关于我们',
            'footer.aboutText': '千帆协会帮助在法华人融入法国社会、学习法语并备考各类官方考试。',
            'footer.themesTitle': '主题',
            'footer.contactTitle': '联系我们',
            'footer.navTitle': '导航',
            'footer.copyShort': '© 2025 千帆协会 / Association Mille Voiles - 版权所有。',
            'footer.legal': '法律声明',
            'footer.privacy': '隐私政策',

            'ex.ecouteTitle': '🎧 听力理解',
            'ex.grammaireTitle': '📘 法语语法',
            'ex.lectureTitle': '📖 阅读理解',
            'ex.ecritureTitle': '✍️ 书面表达',
            'ex.examenTitle': '🏁 模拟考试',
            'ex.examenSub': '全面评估：听力、阅读、写作、口语',
            'ex.tcfOralTitle': 'TCF IRN · 口语表达',
            'ex.tcfOralSub': '3 项任务口语训练，AI 考官陪练',
            'ex.task1': '任务 1',
            'ex.task2': '任务 2',
            'ex.task3': '任务 3',
            'ex.task1Sub': '自我介绍',
            'ex.task2Sub': '互动交流',
            'ex.task3Sub': '表达观点',
            'ex.transcript': '查看文本',
            'ex.newSeries': '换一组题',
            'ex.history': '历史记录',
            'ex.aiCorrection': 'AI 批改',
            'ex.chooseTopic': '先选择一个题目开始',
            'ex.writePlaceholder': '选择题目后开始写作...',
            'ex.learn': '学习',
            'ex.backToQuizList': '返回测验列表',
            'ex.viewDetails': '查看详情',
            'ex.practice': '练习',
            'ex.test': '测试',

            'test.instructions': '说明',
            'test.restart': '重新开始',
            'test.home': '首页',
            'test.homeLong': '返回首页',
            'test.noLimit': '20 道题 · 不限时',
            'test.titleHistoire': '法国历史与文化',
            'test.titleDroits': '居民权利与义务',
            'test.titleInstallation': '在法日常生活',
            'test.titleInstitutions': '共和国组织与欧洲机构',
            'test.titleValeurs': '共和国价值观与世俗主义',
            'test.titleAnnales': '历年真题训练',
            'test.titleSituation': '情景模拟',
            'test.titleGratuit': '法国公民考试模拟',
            'test.subGratuit': '多年居留卡模拟考试',
            'test.titleEtudiant': '公民考试模拟',
            'test.chooseTitle': '选择您的测试',

            'backend.teacherTitle': '教师空间',
            'backend.adminFrTitle': '法语管理后台',
            'backend.studentTitleFr': '法语学生空间',
            'backend.studentTitle': '学生空间',
            'backend.back': '返回',
            'backend.logout': '退出登录',
            'backend.tabCivique': '📘 公民考试',
            'backend.tabFrancais': '🇫🇷 法语',
            'backend.tabCalendar': '📅 日历',
            'backend.tabStudents': '👨‍🎓 我的学生',
            'backend.statUpcoming': '📅 即将开始',
            'backend.statInProgress': '🔄 进行中',
            'backend.statCompleted': '✅ 已完成',
            'backend.statRemaining': '📚 剩余',
            'backend.statAvgStar': '⭐ 平均分',
            'backend.statHours': '📚 已授课时',
            'backend.statStudents': '👨‍🎓 学生',
            'backend.coursesTitle': '课程管理',
            'backend.coursesSub': '千帆协会 - 课程安排与跟进',
            'backend.statTotal': '课程总数',
            'backend.statMonth': '本月',
            'backend.statRate': '完成率',
            'backend.statAvg': '平均分',

            'error.title': '页面未找到',
            'error.home': '返回首页',

            'dev.title': '开发中',
            'dev.msg': '该板块正在开发中，敬请期待！',

            // Test gratuit (test-gratuit) — ZH
            'tg.accept': '我接受并继续',
            'tg.agreeLabel': '我已阅读并理解上述所有信息，并接受相关条款。',
            'tg.back': '返回',
            'tg.backHome': '返回主站',
            'tg.counterSub': '多年居留卡公民考试',
            'tg.decline': '我拒绝并退出',
            'tg.discAttention': '注意',
            'tg.discDuration': '建议时长',
            'tg.discDurationText': '建议时长：20 分钟。',
            'tg.discQuestions': '题目数量',
            'tg.discQuestionsText': '题目数量：答对 16 题方可通过。',
            'tg.discReco': '建议',
            'tg.discTitle': '公民考试培训定位测试',
            'tg.discWarning': '本考试为预测性模拟考试，用于评估千帆协会学员的水平，以便推荐最合适的课程。严禁泄露或挪作他用。',
            'tg.emailError': '请输入有效的电子邮箱地址',
            'tg.emailLabel': '您的邮箱 *',
            'tg.emailNote': '<strong>重要提示：</strong>您的成绩副本将自动发送至 <strong>2025qianfan@gmail.com</strong>，由协会存档。',
            'tg.firstName': '名 *',
            'tg.footerNote': '本测试为多年居留卡预测性模拟考试。限时：20 分钟。',
            'tg.lastMin': '最后一分钟！',
            'tg.lastName': '姓 *',
            'tg.nameText': '请输入您的个人信息，以便我们向您发送成绩。',
            'tg.nameTitle': '考生信息',
            'tg.next': '下一题',
            'tg.phEmail': 'votre.email@exemple.com',
            'tg.phFirstName': '您的名',
            'tg.phLastName': '您的姓',
            'tg.phPassword': '请输入密码',
            'tg.prev': '上一题',
            'tg.progress': '进度：',
            'tg.pwdError': '密码不正确，请重试。',
            'tg.pwdGo': '进入测试',
            'tg.pwdText': '要进入公民测试，请输入千帆协会提供的密码。',
            'tg.pwdTitle': '进入公民测试',
            'tg.qOf': '/',
            'tg.qWord': '题目',
            'tg.reco1': '<strong>答对少于 14 题：</strong>建议参加完整课程（含详细讲解），帮助考生高效、从容地通过公民考试。',
            'tg.reco2': '<strong>答对 14 至 18 题：</strong>建议报名考试中心的速成课程。',
            'tg.reco3': '<strong>答对 18 题以上：</strong>您的水平非常出色，已准备好参加正式考试！',
            'tg.recoTitle': '课程推荐',
            'tg.retry': '重新测试',
            'tg.saveContinue': '保存并继续',
            'tg.submit': '提交测试',
            'tg.timeLeft': '剩余时间',
            'tg.warn5': '仅剩 5 分钟！'
        },
        en: {
            'nav.home': 'Home',
            'nav.back': 'Back',
            'nav.cours': 'Courses',
            'nav.users': 'Users',
            'nav.french': 'French',
            'nav.civique': 'Civic Exam',
            'nav.flashcards': 'Flashcards',
            'nav.valeurs': 'Values',
            'nav.droits': 'Rights',
            'nav.histoireCulture': 'History & Culture',
            'nav.institutions': 'Institutions',
            'nav.test': 'Test',
            'nav.contact': 'Contact',
            'nav.about': 'About',
            'nav.formations': 'Our courses',
            'nav.why': 'Why us',
            'nav.login': 'Log in',
            'nav.logout': 'Log out',
            'btn.check': 'Check',
            'btn.clear': 'Clear',
            'btn.copy': 'Copy',
            'btn.next': 'Next',
            'btn.prev': 'Previous',
            'btn.restart': 'Restart',
            'btn.instructions': 'Instructions',
            'btn.home': 'Home',
            'btn.homeLong': 'Back to home',
            'btn.close': 'Close',
            'btn.cancel': 'Cancel',
            'btn.save': 'Save',
            'btn.submit': 'Submit',
            'btn.start': 'Start',
            'btn.back': 'Back',
            'btn.login': 'Log in',
            'btn.logout': 'Log out',
            'btn.refresh': 'Refresh',
            'common.loading': 'Loading...',
            'footer.aboutTitle': 'About',
            'footer.aboutText': 'Mille Voiles helps the Chinese community in France integrate, learn French and prepare for official exams.',
            'footer.themesTitle': 'Topics',
            'footer.contactTitle': 'Contact',
            'footer.navTitle': 'Navigation',
            'footer.copyShort': '© 2025 Mille Voiles Association / 千帆协会 - All rights reserved.',
            'footer.legal': 'Legal notice',
            'footer.privacy': 'Privacy policy',
            'ex.ecouteTitle': '🎧 Listening comprehension',
            'ex.grammaireTitle': '📘 French grammar',
            'ex.lectureTitle': '📖 Reading comprehension',
            'ex.ecritureTitle': '✍️ Writing',
            'ex.examenTitle': '🏁 Mock exam',
            'ex.examenSub': 'Full assessment: listening, reading, writing, speaking',
            'ex.tcfOralTitle': 'TCF IRN · Speaking',
            'ex.tcfOralSub': 'Practice the 3 tasks with an AI examiner',
            'ex.task1': 'Task 1',
            'ex.task2': 'Task 2',
            'ex.task3': 'Task 3',
            'ex.task1Sub': 'Introduction',
            'ex.task2Sub': 'Interaction',
            'ex.task3Sub': 'Opinion',
            'ex.transcript': 'View transcript',
            'ex.newSeries': 'New set',
            'ex.history': 'History',
            'ex.aiCorrection': 'AI correction',
            'ex.chooseTopic': 'Choose a topic to start',
            'ex.writePlaceholder': 'Select a topic and start writing...',
            'ex.learn': 'Learn',
            'ex.backToQuizList': 'Back to quiz list',
            'ex.viewDetails': 'View details',
            'ex.practice': 'Practise',
            'ex.test': 'Test',
            'test.instructions': 'Instructions',
            'test.restart': 'Restart',
            'test.home': 'Home',
            'test.homeLong': 'Back to home',
            'test.noLimit': '20 questions - No time limit',
            'test.titleHistoire': 'French History and Culture',
            'test.titleDroits': 'Rights and Obligations of Residents',
            'test.titleInstallation': 'Everyday Life in France',
            'test.titleInstitutions': 'Organisation of the Republic and European Institutions',
            'test.titleValeurs': 'Values of the Republic and Secularism',
            'test.titleAnnales': 'Past Papers Practice',
            'test.titleSituation': 'Situational Exercises',
            'test.titleGratuit': 'French Civic Test',
            'test.subGratuit': 'Mock exam for the multi-year residence permit',
            'test.titleEtudiant': 'Civic Test',
            'test.chooseTitle': 'Choose your test',
            'backend.teacherTitle': 'Teacher Space',
            'backend.adminFrTitle': 'French Administration',
            'backend.studentTitleFr': 'Student Space - French',
            'backend.studentTitle': 'Student Space',
            'backend.back': 'Back',
            'backend.logout': 'Log out',
            'backend.tabCivique': '📘 Civic Exam',
            'backend.tabFrancais': '🇫🇷 French',
            'backend.tabCalendar': '📅 Calendar',
            'backend.tabStudents': '👨‍🎓 My students',
            'backend.statUpcoming': '📅 Upcoming',
            'backend.statInProgress': '🔄 In progress',
            'backend.statCompleted': '✅ Completed',
            'backend.statRemaining': '📚 Remaining',
            'backend.statAvgStar': '⭐ Average score',
            'backend.statHours': '📚 Hours taught',
            'backend.statStudents': '👨‍🎓 Students',
            'backend.coursesTitle': 'Course management',
            'backend.coursesSub': 'Mille Voiles Association - Course planning and tracking',
            'backend.statTotal': 'Total courses',
            'backend.statMonth': 'This month',
            'backend.statRate': 'Completion rate',
            'backend.statAvg': 'Average score',
            'error.title': 'Page not found',
            'error.home': 'Back to home',
            'dev.title': 'In development',
            'dev.msg': 'This section is under development. Please come back soon!',

            // Test gratuit (test-gratuit) — EN
            'tg.accept': 'I accept and continue',
            'tg.agreeLabel': 'I have read and understood all the information above, and I accept the terms.',
            'tg.back': 'Back',
            'tg.backHome': 'Back to the main site',
            'tg.counterSub': 'Civic exam for the multi-year residence permit',
            'tg.decline': 'I decline and leave',
            'tg.discAttention': 'Please note',
            'tg.discDuration': 'Recommended duration',
            'tg.discDurationText': 'Recommended duration: 20 minutes.',
            'tg.discQuestions': 'Number of questions',
            'tg.discQuestionsText': 'Number of questions: 16 correct answers to pass.',
            'tg.discReco': 'Recommendations',
            'tg.discTitle': 'Placement test for civic exam training',
            'tg.discWarning': 'This exam is a predictive mock test, designed to assess the level of Qianfan Association learners in order to recommend the most suitable course. It is strictly forbidden to disclose it or use it for any other purpose.',
            'tg.emailError': 'Please enter a valid email address',
            'tg.emailLabel': 'Your email *',
            'tg.emailNote': '<strong>Important note:</strong> A copy of your results will automatically be sent to <strong>2025qianfan@gmail.com</strong> for archiving by the association.',
            'tg.firstName': 'First name *',
            'tg.footerNote': 'This test is a predictive mock exam for the multi-year residence permit. Time limit: 20 minutes.',
            'tg.lastMin': 'Last minute!',
            'tg.lastName': 'Last name *',
            'tg.nameText': 'Please enter your personal information so we can send you your results.',
            'tg.nameTitle': 'Candidate information',
            'tg.next': 'Next question',
            'tg.phEmail': 'votre.email@exemple.com',
            'tg.phFirstName': 'Your first name',
            'tg.phLastName': 'Your last name',
            'tg.phPassword': 'Enter the password',
            'tg.prev': 'Previous',
            'tg.progress': 'Progress:',
            'tg.pwdError': 'Incorrect password. Please try again.',
            'tg.pwdGo': 'Access the test',
            'tg.pwdText': 'To access the Civic Test, please enter the password provided by the Mille Voiles association.',
            'tg.pwdTitle': 'Access to the Civic Test',
            'tg.qOf': 'of',
            'tg.qWord': 'Question',
            'tg.reco1': '<strong>Fewer than 14 correct answers:</strong> we recommend taking the full course with detailed explanations, to help candidates pass the civic exam effectively and with confidence.',
            'tg.reco2': '<strong>Between 14 and 18 correct answers:</strong> we recommend enrolling in the exam centre’s accelerated course.',
            'tg.reco3': '<strong>More than 18 correct answers:</strong> your level is excellent, you are ready for the official exam!',
            'tg.recoTitle': 'Course recommendation',
            'tg.retry': 'Retake the test',
            'tg.saveContinue': 'Save and continue',
            'tg.submit': 'Submit the test',
            'tg.timeLeft': 'Time remaining',
            'tg.warn5': 'Only 5 minutes left!'
        }
    };

    // Dictionnaires de page enregistrés via MVLang.register({fr:{},zh:{},en:{}})
    // ('en' facultatif : sans lui, la langue anglaise retombe sur le français).
    // (le dernier enregistré gagne en cas de clé en double).
    var pageDicts = [];

    function register(dict) {
        if (dict && dict.fr && dict.zh) pageDicts.push(dict);
    }

    // Recherche : dictionnaires de page d'abord, puis dictionnaire partagé,
    // puis l'autre langue (pour ne jamais laisser un blanc).
    // Recherche : langue demandée d'abord (dictionnaires de page puis
    // partagé), puis langues de secours — pour 'en' on retombe sur le
    // français (langue d'origine du site, et langue des énoncés d'examen),
    // puis le chinois. Ne laisse jamais un blanc.
    var FALLBACKS = { fr: ['zh', 'en'], zh: ['fr', 'en'], en: ['fr', 'zh'] };
    function lookup(key, lang) {
        var langs = [lang].concat(FALLBACKS[lang] || ['fr', 'zh']);
        var i, j, v;
        for (j = 0; j < langs.length; j++) {
            for (i = pageDicts.length - 1; i >= 0; i--) {
                v = pageDicts[i][langs[j]] && pageDicts[i][langs[j]][key];
                if (v !== undefined) return v;
            }
            v = shared[langs[j]] && shared[langs[j]][key];
            if (v !== undefined) return v;
        }
        return undefined;
    }

    function hasHtml(s) { return /<[a-z][\s\S]*>/i.test(s); }

    function applyToEl(el, val) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = val;
            return;
        }
        if (hasHtml(val)) el.innerHTML = val;
        else el.textContent = val;
    }

    function langOfBtn(btn) {
        if (btn.getAttribute('data-lang')) return btn.getAttribute('data-lang');
        if (btn.id === 'langFr') return 'fr';
        if (btn.id === 'langZh') return 'zh';
        if (btn.id === 'langEn') return 'en';
        return null;
    }

    function applyLang(lang) {
        lang = (lang === 'fr' || lang === 'zh' || lang === 'en') ? lang : getLang();
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : (lang === 'en' ? 'en' : 'fr');

        // 1) Attributs data-i18n / data-i18n-placeholder
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var v = lookup(el.getAttribute('data-i18n'), lang);
            if (v !== undefined) applyToEl(el, v);
            else if (window.console) console.warn('[lang.js] clé manquante :', el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var v = lookup(el.getAttribute('data-i18n-placeholder'), lang);
            if (v !== undefined) el.placeholder = v;
        });

        // 2) Dictionnaires de page / partagé, par id d'élément
        var keys = {};
        pageDicts.forEach(function (d) {
            Object.keys(d.fr || {}).forEach(function (k) { keys[k] = true; });
            Object.keys(d.zh || {}).forEach(function (k) { keys[k] = true; });
            Object.keys(d.en || {}).forEach(function (k) { keys[k] = true; });
        });
        Object.keys(keys).forEach(function (key) {
            var el = document.getElementById(key);
            if (!el || el.hasAttribute('data-i18n') || el.hasAttribute('data-i18n-placeholder')) return;
            // Ne jamais écraser un conteneur (icônes, badges, enfants) ni un
            // compteur dynamique (nombre affiché) : ce sont des valeurs gérées
            // par le code de la page, pas des libellés. Idem pour les <select>.
            if (el.tagName === 'SELECT' || el.childElementCount > 0) return;
            var txt = (el.textContent || '').trim();
            if (txt !== '' && /^[\d\s.,%+\-]+$/.test(txt)) return;
            var v = lookup(key, lang);
            if (v !== undefined) applyToEl(el, v);
            else if (window.console) console.warn('[lang.js] clé manquante :', key);
        });

        // 3) État des boutons de langue
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            var l = langOfBtn(btn);
            if (!l) return;
            btn.classList.toggle('active', l === lang);
            btn.setAttribute('aria-pressed', String(l === lang));
        });
    }

    // ------------------------------------------------------------------
    // Sélecteur injecté : uniquement si la page a une <nav class="main-nav">
    // sans aucun sélecteur de langue. Il vit dans la navigation, jamais
    // en barre séparée. Style minimal, neutre, limité au sélecteur injecté.
    // ------------------------------------------------------------------
    var injectedStyle = false;
    function ensureSwitcherStyle() {
        if (injectedStyle) return;
        injectedStyle = true;
        var st = document.createElement('style');
        // Style unique et simple pour TOUS les sélecteurs de langue du site
        // (FR / 中文 / EN) : mêmes taille, police, espacement, rayon et états,
        // compact pour tenir sur une ligne en mobile sans couvrir le logo
        // ni le hamburger. Injecté en dernier dans <head>, il prime sur les
        // règles de même spécificité des pages.
        st.textContent = '.mv-lang-toggle{display:flex;gap:6px;align-items:center;margin-left:auto;flex-shrink:0}'
            + '.lang-toggle,.language-toggle,.mv-lang-toggle{display:flex;gap:4px;align-items:center;flex-shrink:0}'
            + '.lang-toggle .lang-btn,.language-toggle .lang-btn,.mv-lang-toggle .lang-btn{padding:5px 10px;font-size:.78rem;font-weight:600;min-width:44px;min-height:34px;border:1.5px solid currentColor;border-radius:30px;background:transparent;color:inherit;cursor:pointer;opacity:.75;white-space:nowrap;line-height:1.2}'
            + '.lang-toggle .lang-btn i,.language-toggle .lang-btn i,.mv-lang-toggle .lang-btn i{display:none}'
            + '.lang-toggle .lang-btn.active,.language-toggle .lang-btn.active,.mv-lang-toggle .lang-btn.active{background:#ffd633!important;border-color:#8a6d00!important;color:#004080!important;opacity:1;font-weight:800;box-shadow:0 0 0 1px #8a6d00}'
            + '.lang-toggle .lang-btn.active::before,.language-toggle .lang-btn.active::before,.mv-lang-toggle .lang-btn.active::before{content:"✓";margin-right:3px;font-size:.7rem;font-weight:800}'
            + '.lang-toggle .lang-btn:hover:not(.active),.language-toggle .lang-btn:hover:not(.active),.mv-lang-toggle .lang-btn:hover:not(.active){opacity:1}'
            + '@media (max-width:768px){.lang-toggle .lang-btn,.language-toggle .lang-btn,.mv-lang-toggle .lang-btn{padding:4px 8px;font-size:.75rem;min-width:40px;min-height:32px}}';
        document.head.appendChild(st);
    }
    function bindStaticSwitchers() {
        // Sélecteurs posés en dur dans le HTML (ex. en-têtes de test) :
        // on les branche sur MVLang.set, sauf s'ils ont déjà un onclick.
        document.querySelectorAll('.mv-lang-toggle .lang-btn:not([onclick])').forEach(function (btn) {
            btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
        });
    }
    // Ajoute un bouton EN à chaque sélecteur déjà présent en dur dans le
    // HTML (FR / 中文), et normalise data-lang sur les boutons existants.
    // Ne touche pas aux conteneurs sans bouton de langue (ex. bouton
    // « Retour au site » des pages légales).
    function ensureEnButtons() {
        document.querySelectorAll('.lang-toggle, .language-toggle, .mv-lang-toggle').forEach(function (wrap) {
            var btns = wrap.querySelectorAll('.lang-btn');
            if (!btns.length) return;
            var hasLang = false;
            btns.forEach(function (b) {
                if (b.getAttribute('data-lang') || b.id === 'langFr' || b.id === 'langZh'
                    || (b.getAttribute('onclick') || '').indexOf('switchLanguage') >= 0) hasLang = true;
            });
            if (!hasLang) return;
            btns.forEach(function (b) {
                if (!b.getAttribute('data-lang')) {
                    if (b.id === 'langFr') b.setAttribute('data-lang', 'fr');
                    else if (b.id === 'langZh') b.setAttribute('data-lang', 'zh');
                }
            });
            if (wrap.querySelector('[data-lang="en"]')) return;
            var en = document.createElement('button');
            en.type = 'button';
            en.className = 'lang-btn';
            if (!document.getElementById('langEn')) en.id = 'langEn';
            en.setAttribute('data-lang', 'en');
            en.setAttribute('aria-label', 'English');
            en.textContent = 'EN';
            en.addEventListener('click', function () { setLang('en'); });
            wrap.appendChild(en);
        });
    }

    function injectSwitcher() {
        if (document.querySelector('.lang-btn, .language-toggle, .language-control')) return;
        var nav = document.querySelector('nav.main-nav');
        if (!nav) return;
        var wrap = document.createElement('div');
        wrap.className = 'lang-toggle mv-lang-toggle';
        wrap.innerHTML = '<button type="button" class="lang-btn" data-lang="fr">FR</button>'
            + '<button type="button" class="lang-btn" data-lang="zh">中文</button>'
            + '<button type="button" class="lang-btn" data-lang="en">EN</button>';
        wrap.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
        });
        var host = nav.querySelector('.nav-container, .container') || nav;
        host.appendChild(wrap);
    }

    function fire(lang) {
        try {
            document.dispatchEvent(new CustomEvent('mv:langchange', { detail: { lang: lang } }));
        } catch (e) { /* anciens navigateurs : ignoré */ }
    }

    function setLang(lang) {
        if (lang !== 'fr' && lang !== 'zh' && lang !== 'en') return;
        saveLang(lang);
        applyLang(lang);
        fire(lang);
    }

    // Les pages qui gardent leur propre switchLanguage (ex. examen-civique)
    // signalent le changement via cet événement : on applique alors les
    // dictionnaires partagés/enregistrés pour rester synchronisé.
    document.addEventListener('mv:langchange', function (e) {
        if (e && e.detail && (e.detail.lang === 'fr' || e.detail.lang === 'zh' || e.detail.lang === 'en')) applyLang(e.detail.lang);
    });


    // ------------------------------------------------------------------
    // Service Worker : enregistrement + vérification de mise à jour.
    // lang.js est chargé par (presque) toutes les pages, c'est donc le
    // bon endroit pour s'assurer que le SW est à jour : register() est
    // sans effet s'il est déjà installé, et update() force la
    // vérification d'une nouvelle version (nouveau CACHE_NAME).
    // ------------------------------------------------------------------
    function checkServiceWorker() {
        if (!('serviceWorker' in navigator)) return;
        try {
            navigator.serviceWorker.register('/service-worker.js', { scope: '/' })
                .then(function (reg) {
                    if (reg && reg.update) reg.update().catch(function () {});
                })
                .catch(function () { /* SW indisponible : navigation normale */ });
        } catch (e) { /* ignore */ }
    }

    function init() {
        ensureSwitcherStyle();
        bindStaticSwitchers();
        injectSwitcher();
        ensureEnButtons();
        applyLang(getLang());
        checkServiceWorker();
    }

    window.MVLang = {
        get: getLang,
        set: setLang,
        apply: applyLang,
        register: register,
        shared: shared
    };
    // Compatibilité : les anciens onclick="switchLanguage('fr')" continuent
    // de fonctionner, mais passent désormais par la clé unique siteLang.
    window.switchLanguage = setLang;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
