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
            'ex.imagePreview': 'Aperçu de l\'image',
            'ex.grammaireSub': 'Maîtrisez la grammaire du A1 au C2 avec des leçons, exercices et quiz',
            'ex.lectureSub': 'Entraînez-vous avec des textes authentiques du TCF',
            'ex.ecouteSub': 'Entraînez-vous avec des audios authentiques du TCF',
            'ex.ecritureSub': 'Entraînez-vous aux 3 tâches du DELF avec correction IA',
            'ex.level': 'Niveau :',
            'ex.rule': 'Règle',
            'ex.tip': 'Astuce',
            'ex.examples': 'Exemples',
            'ex.commonMistakes': 'Erreurs fréquentes',
            'ex.markLearned': 'Marquer comme appris',
            'ex.chooseQuiz': 'Choisissez un quiz',
            'ex.finish': 'Terminer',
            'ex.correctCount': '✅ Bonnes réponses :',
            'ex.wrongCount': '❌ Erreurs :',
            'ex.answerDetails': 'Détail des réponses',
            'ex.noImage': 'Aucune image',
            'ex.selectTopicHint': 'Sélectionnez un sujet dans la liste',
            'ex.yourWriting': 'Votre production',
            'ex.example': 'Exemple',
            'ex.detail': 'Détail',
            'ex.correcting': 'Correction en cours...',
            'ex.correctingSub': 'Cela peut prendre quelques secondes',
            'ex.min': 'min',
            'ex.topics': 'Sujets',
            'ex.topicDetail': 'Détail du sujet',
            'ex.selectTopic': 'Sélectionnez un sujet',
            'ex.training': 'Entraînement',
            'ex.speak': 'Parler',
            'ex.stop': 'Arrêter',
            'ex.finishEvaluate': 'Terminer & Évaluer',
            'ex.report': 'Rapport d\'évaluation',
            'ex.processing': 'Traitement en cours...',
            'ex.pleaseWait': 'Veuillez patienter',
            'ex.micHint': 'Appuyez sur le micro pour commencer',
            'ex.task1Pts': '4 pts',
            'ex.task2Pts': '6 pts',
            'ex.task3Pts': '10 pts',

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
            'dev.msg': 'Cette section est en cours de développement. Revenez bientôt !'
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
            'ex.imagePreview': '图片预览',
            'ex.grammaireSub': '通过课程、练习和测验，掌握 A1 到 C2 的语法',
            'ex.lectureSub': '使用 TCF 真实文章进行训练',
            'ex.ecouteSub': '使用 TCF 真实音频进行训练',
            'ex.ecritureSub': '针对 DELF 的 3 个任务进行训练，AI 批改',
            'ex.level': '级别：',
            'ex.rule': '规则',
            'ex.tip': '提示',
            'ex.examples': '例句',
            'ex.commonMistakes': '常见错误',
            'ex.markLearned': '标记为已学',
            'ex.chooseQuiz': '请选择一个测验',
            'ex.finish': '交卷',
            'ex.correctCount': '✅ 答对：',
            'ex.wrongCount': '❌ 错误：',
            'ex.answerDetails': '答案详情',
            'ex.noImage': '暂无图片',
            'ex.selectTopicHint': '请从列表中选择一个题目',
            'ex.yourWriting': '您的习作',
            'ex.example': '范文',
            'ex.detail': '详情',
            'ex.correcting': '批改中…',
            'ex.correctingSub': '可能需要几秒钟',
            'ex.min': '分钟',
            'ex.topics': '题目',
            'ex.topicDetail': '题目详情',
            'ex.selectTopic': '请选择一个题目',
            'ex.training': '训练',
            'ex.speak': '说话',
            'ex.stop': '停止',
            'ex.finishEvaluate': '结束并评分',
            'ex.report': '评估报告',
            'ex.processing': '处理中…',
            'ex.pleaseWait': '请稍候',
            'ex.micHint': '点击麦克风开始',
            'ex.task1Pts': '4 分',
            'ex.task2Pts': '6 分',
            'ex.task3Pts': '10 分',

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
            'dev.msg': '该板块正在开发中，敬请期待！'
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
            'ex.imagePreview': 'Image preview',
            'ex.grammaireSub': 'Master grammar from A1 to C2 with lessons, exercises and quizzes',
            'ex.lectureSub': 'Practise with authentic TCF texts',
            'ex.ecouteSub': 'Practise with authentic TCF audio',
            'ex.ecritureSub': 'Practise the 3 DELF tasks with AI correction',
            'ex.level': 'Level:',
            'ex.rule': 'Rule',
            'ex.tip': 'Tip',
            'ex.examples': 'Examples',
            'ex.commonMistakes': 'Common mistakes',
            'ex.markLearned': 'Mark as learned',
            'ex.chooseQuiz': 'Choose a quiz',
            'ex.finish': 'Finish',
            'ex.correctCount': '✅ Correct answers:',
            'ex.wrongCount': '❌ Mistakes:',
            'ex.answerDetails': 'Answer details',
            'ex.noImage': 'No image',
            'ex.selectTopicHint': 'Select a topic from the list',
            'ex.yourWriting': 'Your writing',
            'ex.example': 'Example',
            'ex.detail': 'Details',
            'ex.correcting': 'Correcting...',
            'ex.correctingSub': 'This may take a few seconds',
            'ex.min': 'min',
            'ex.topics': 'Topics',
            'ex.topicDetail': 'Topic details',
            'ex.selectTopic': 'Select a topic',
            'ex.training': 'Practice',
            'ex.speak': 'Speak',
            'ex.stop': 'Stop',
            'ex.finishEvaluate': 'Finish & Evaluate',
            'ex.report': 'Evaluation report',
            'ex.processing': 'Processing...',
            'ex.pleaseWait': 'Please wait',
            'ex.micHint': 'Tap the microphone to start',
            'ex.task1Pts': '4 pts',
            'ex.task2Pts': '6 pts',
            'ex.task3Pts': '10 pts',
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
            // Ne jamais écraser un <select> ni un compteur dynamique (nombre
            // affiché) : ce sont des valeurs gérées par le code de la page,
            // pas des libellés.
            if (el.tagName === 'SELECT') return;
            var v = lookup(key, lang);
            if (v === undefined) {
                if (window.console) console.warn('[lang.js] clé manquante :', key);
                return;
            }
            // Conteneur (icônes, badges, enfants) : ne pas l'écraser avec une
            // valeur en texte brut — mais si la traduction contient du HTML,
            // elle remplace tout le contenu, enfants compris, comme prévu
            // (sinon un libellé traduit une fois, ex. <strong>…</strong>,
            // ne pourrait plus jamais changer de langue).
            if (el.childElementCount > 0 && !hasHtml(v)) return;
            var txt = (el.textContent || '').trim();
            if (txt !== '' && /^[\d\s.,%+\-]+$/.test(txt)) return;
            applyToEl(el, v);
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
        st.textContent = '.mv-lang-toggle{display:flex;gap:6px;align-items:center;margin-left:auto;flex-shrink:0;order:3}'
            + '.lang-toggle,.language-toggle,.mv-lang-toggle{display:flex;gap:4px;align-items:center;flex-shrink:0;order:3}'
            + '.lang-toggle .lang-btn,.language-toggle .lang-btn,.mv-lang-toggle .lang-btn{padding:5px 9px;font-size:.78rem;font-weight:600;min-width:40px;min-height:34px;border:1.5px solid currentColor;border-radius:30px;background:transparent;color:inherit;cursor:pointer;opacity:.75;white-space:nowrap;line-height:1.2}'
            + '.lang-toggle .lang-btn i,.language-toggle .lang-btn i,.mv-lang-toggle .lang-btn i{display:none}'
            + '.lang-toggle .lang-btn.active,.language-toggle .lang-btn.active,.mv-lang-toggle .lang-btn.active{background:#ffd633!important;border-color:#8a6d00!important;color:#004080!important;opacity:1;font-weight:800;box-shadow:0 0 0 1px #8a6d00}'
            + '.lang-toggle .lang-btn.active::before,.language-toggle .lang-btn.active::before,.mv-lang-toggle .lang-btn.active::before{content:"✓";margin-right:2px;font-size:.65rem;font-weight:800}'
            + '.lang-toggle .lang-btn:hover:not(.active),.language-toggle .lang-btn:hover:not(.active),.mv-lang-toggle .lang-btn:hover:not(.active){opacity:1}'
            + '@media (max-width:768px){.lang-toggle,.language-toggle,.mv-lang-toggle{gap:3px}.lang-toggle .lang-btn,.language-toggle .lang-btn,.mv-lang-toggle .lang-btn{padding:3px 6px;font-size:.72rem;min-width:34px;min-height:30px}}';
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
    //
    // Quand une nouvelle version prend le contrôle (controllerchange),
    // la page ouverte tourne encore avec l'ancien JS : on recharge
    // une fois pour afficher la nouvelle version complète. SAUF si
    // l'utilisateur est en train de remplir un formulaire (saisie en
    // cours ou brouillon de pré-inscription non envoyé) : on ne le
    // dérange pas, il verra la nouvelle version à sa prochaine visite.
    // ------------------------------------------------------------------
    var swFormTouched = false;
    function markFormTouched(e) {
        var t = e && e.target;
        if (!t || !t.tagName) return;
        var tag = t.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable) {
            swFormTouched = true;
        }
    }
    function swUserIsFillingForm() {
        if (swFormTouched) return true;
        var a = document.activeElement;
        if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT' || a.isContentEditable)) return true;
        try {
            // Brouillon de pré-inscription non envoyé : ne pas interrompre.
            var draft = window.localStorage && localStorage.getItem('mv_preinscrit_draft_v1');
            if (draft && draft.length > 2) return true;
        } catch (e) { /* stockage indisponible : ignoré */ }
        return false;
    }
    function checkServiceWorker() {
        if (!('serviceWorker' in navigator)) return;
        try {
            document.addEventListener('input', markFormTouched, true);
            document.addEventListener('change', markFormTouched, true);

            // Première prise de contrôle (première installation) : la
            // page vient du réseau, inutile de recharger. Les suivantes
            // sont des mises à jour : recharger une fois, sauf saisie.
            var hadController = !!navigator.serviceWorker.controller;
            var swReloading = false;
            navigator.serviceWorker.addEventListener('controllerchange', function () {
                if (!hadController) { hadController = true; return; }
                if (swReloading) return;
                if (swUserIsFillingForm()) return;
                try {
                    var last = Number(sessionStorage.getItem('mv_sw_reloaded_at') || 0);
                    if (Date.now() - last < 60000) return; // anti-boucle
                    sessionStorage.setItem('mv_sw_reloaded_at', String(Date.now()));
                } catch (e) { /* ignore */ }
                swReloading = true;
                window.location.reload();
            });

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

    // Nom d'affichage : first_name + last_name, repli sur l'identifiant (name).
    function displayName(u, fallback) {
        if (window.MVIdentity && window.MVIdentity.displayName) return window.MVIdentity.displayName(u, fallback);
        if (!u) return fallback || '';
        if (typeof u === 'string') return u;
        var first = String(u.first_name || u.frist_name || u.firstName || '').trim();
        var last = String(u.last_name || u.lastName || '').trim();
        var full = (first + ' ' + last).trim();
        return full || String(u.name || fallback || '').trim();
    }
    if (!window.MVDisplayName) window.MVDisplayName = displayName;

    window.MVLang = {
        get: getLang,
        set: setLang,
        apply: applyLang,
        register: register,
        shared: shared,
        displayName: displayName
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

/* ============================================================================
   MVTranslate — 学生评论实时翻译（Google Reviews 样式）
   ----------------------------------------------------------------------------
   自动生效，无需各页改代码。lang.js 全站加载，本模块启动后自动扫描：
     1. .feedback-card-comment —— 公开学生评价（examen-civique / francais，
        数据来自 Supabase student_feedback 表，is_public=true）
     2. #teacherCommentContent —— 学生页老师评语弹窗（student.html）
     3. .detail-item 里的 Élève: "..." / Vous: "..." —— 教师页课程卡片
   每条评论下面加一个小小的翻译按钮（简约链接样式，照谷歌评论的样子）。
   默认只显示原文，绝不自动翻译；学生想看就点一下，实时翻成当前界面
   语言（siteLang）；再点一下切回原文。新加载、新写出来的评论由
   MutationObserver 自动补按钮。
   翻译接口：Google 翻译免费接口（translate.googleapis.com，client=gtx，
   无需 API key、不花钱、允许浏览器跨域，2026-12-11 实测法↔中双向可用）；
   失败时回退 MyMemory 免费接口；两者都失败则保留原文并提示。
   离线时不可用。评论原文一个字都不改、不上传、不保存。
   ========================================================================== */
(function () {
    'use strict';

    var LABELS = {
        fr: { translate: 'Traduire', showOriginal: "Voir l'original", translating: 'Traduction…', byGoogle: 'Traduit par Google', byMyMemory: 'Traduit par MyMemory', failed: 'Traduction impossible, réessayez', already: 'Ce commentaire est déjà dans cette langue' },
        zh: { translate: '翻译', showOriginal: '显示原文', translating: '翻译中…', byGoogle: '由 Google 翻译', byMyMemory: '由 MyMemory 翻译', failed: '翻译失败，请检查网络后重试', already: '该评论已是当前语言' },
        en: { translate: 'Translate', showOriginal: 'Show original', translating: 'Translating…', byGoogle: 'Translated by Google', byMyMemory: 'Translated by MyMemory', failed: 'Translation failed, check your connection and retry', already: 'This comment is already in this language' }
    };
    var TARGET = { fr: 'fr', zh: 'zh-CN', en: 'en' };

    function getLang() {
        try {
            if (window.MVLang && typeof window.MVLang.get === 'function') return window.MVLang.get();
            var s = localStorage.getItem('siteLang');
            if (s === 'fr' || s === 'zh' || s === 'en') return s;
        } catch (e) { /* ignore */ }
        return 'fr';
    }
    function L() { return LABELS[getLang()] || LABELS.fr; }
    function targetCode() { return TARGET[getLang()] || 'fr'; }

    var cache = {};

    /* ---------- 翻译引擎 ---------- */
    function decodeEntities(s) {
        try {
            var ta = document.createElement('textarea');
            ta.innerHTML = s;
            return ta.value;
        } catch (e) { return s; }
    }

    function guessSource(text) {
        if (/[\u4e00-\u9fff]/.test(text)) return 'zh-CN';
        if (/[àâäéèêëîïôöùûüçœæ]/i.test(text) || /\b(le|la|les|de|des|une|est|pour|avec|vous|merci|très)\b/i.test(text)) return 'fr';
        return 'en';
    }

    function splitChunks(text, maxLen) {
        if (text.length <= maxLen) return [text];
        var parts = text.match(/[^。.!?！？\n]+[。.!?！？\n]?/g) || [text];
        var chunks = [], cur = '';
        parts.forEach(function (p) {
            if ((cur + p).length > maxLen && cur) { chunks.push(cur); cur = p; }
            else cur += p;
        });
        if (cur) chunks.push(cur);
        return chunks.length ? chunks : [text];
    }

    function googleTranslate(text, target) {
        var chunks = splitChunks(text, 1200);
        var jobs = chunks.map(function (chunk) {
            var url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' + encodeURIComponent(target) + '&dt=t&q=' + encodeURIComponent(chunk);
            return fetch(url).then(function (r) {
                if (!r.ok) throw new Error('gtx http ' + r.status);
                return r.json();
            }).then(function (data) {
                var out = '';
                if (data && data[0]) data[0].forEach(function (seg) { if (seg && seg[0]) out += seg[0]; });
                return { text: out, detected: (data && data[2]) || '' };
            });
        });
        return Promise.all(jobs).then(function (parts) {
            return { text: parts.map(function (p) { return p.text; }).join(''), detected: parts[0] ? parts[0].detected : '', provider: 'google' };
        });
    }

    function myMemoryTranslate(text, target) {
        var src = guessSource(text);
        if (src === target) return Promise.resolve({ text: text, detected: src, provider: 'mymemory', same: true });
        var url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + encodeURIComponent(src + '|' + target);
        return fetch(url).then(function (r) {
            if (!r.ok) throw new Error('mymemory http ' + r.status);
            return r.json();
        }).then(function (data) {
            var t = data && data.responseData && data.responseData.translatedText;
            if (!t || /QUERY LENGTH LIMIT EXCEEDED|NO QUERY SPECIFIED/i.test(t)) throw new Error('mymemory empty');
            return { text: decodeEntities(t), detected: src, provider: 'mymemory' };
        });
    }

    function translateText(text, target) {
        var key = target + '::' + text;
        if (cache[key]) return Promise.resolve(cache[key]);
        return googleTranslate(text, target).then(function (res) {
            if (!res.text || res.text.trim() === '') throw new Error('gtx empty');
            var norm = function (c) { return (c || '').toLowerCase().replace('_', '-'); };
            if (norm(res.detected) === norm(target) || res.text.trim() === text.trim()) res.same = true;
            cache[key] = res;
            return res;
        }).catch(function () {
            return myMemoryTranslate(text, target).then(function (res) {
                if (!res.text || res.text.trim() === '') throw new Error('mymemory empty');
                if (res.text.trim() === text.trim()) res.same = true;
                cache[key] = res;
                return res;
            });
        });
    }

    /* ---------- 样式（自带，不依赖各页变量） ---------- */
    var CSS = [
        '.mv-translate-btn{background:none;border:0;padding:0;margin:6px 0 0;color:#6b7c8d;cursor:pointer;font-size:.8rem;line-height:1.4;font-style:normal;text-decoration:underline;text-underline-offset:2px;display:inline-flex;align-items:center;gap:4px;font-family:inherit}',
        '.mv-translate-btn:hover{color:#004080}',
        '.mv-translate-btn:disabled{opacity:.6;cursor:wait;text-decoration:none}',
        '.mv-translate-note{display:block;font-size:.72rem;color:#9aa5b1;margin-top:4px}'
    ].join('\n');
    function ensureStyle() {
        if (document.getElementById('mv-translate-style')) return;
        var st = document.createElement('style');
        st.id = 'mv-translate-style';
        st.textContent = CSS;
        (document.head || document.documentElement).appendChild(st);
    }

    /* ---------- 按钮行为 ---------- */
    function setBtnLabel(btn, mode) {
        var lab = L();
        if (mode === 'loading') { btn.textContent = '🌐 ' + lab.translating; btn.disabled = true; }
        else if (mode === 'translated') { btn.textContent = '🌐 ' + lab.showOriginal; btn.disabled = false; }
        else { btn.textContent = '🌐 ' + lab.translate; btn.disabled = false; }
    }

    function showNote(scope, text) {
        if (!scope) return;
        var note = scope.querySelector('.mv-translate-note');
        if (!note) {
            note = document.createElement('span');
            note.className = 'mv-translate-note';
            scope.appendChild(note);
        }
        note.textContent = text || '';
        note.style.display = text ? 'block' : 'none';
    }

    function resetButton(btn, span) {
        try {
            var orig = decodeURIComponent(span.getAttribute('data-mv-original') || '');
            if (orig) span.textContent = orig;
        } catch (e) { /* ignore */ }
        btn.setAttribute('data-mv-state', 'orig');
        setBtnLabel(btn, 'orig');
        var scope = btn.closest('.mv-comment-scope') || btn.parentElement;
        showNote(scope, '');
    }

    function onTranslateClick(btn, span) {
        try {
            var scope = btn.closest('.mv-comment-scope') || btn.parentElement;
            var state = btn.getAttribute('data-mv-state') || 'orig';
            if (state === 'loading') return;
            if (state === 'translated') { resetButton(btn, span); return; }
            var orig = '';
            try { orig = decodeURIComponent(span.getAttribute('data-mv-original') || ''); } catch (e) { orig = span.textContent; }
            if (!orig || !orig.trim()) return;
            btn.setAttribute('data-mv-state', 'loading');
            setBtnLabel(btn, 'loading');
            translateText(orig, targetCode()).then(function (res) {
                var lab = L();
                if (res.same) {
                    showNote(scope, lab.already);
                    setBtnLabel(btn, 'orig');
                    btn.setAttribute('data-mv-state', 'orig');
                    setTimeout(function () { if (btn.getAttribute('data-mv-state') === 'orig') showNote(scope, ''); }, 2500);
                    return;
                }
                span.textContent = res.text;
                btn.setAttribute('data-mv-state', 'translated');
                setBtnLabel(btn, 'translated');
                showNote(scope, res.provider === 'mymemory' ? lab.byMyMemory : lab.byGoogle);
            }).catch(function (err) {
                if (window.console) console.warn('[MVTranslate] failed:', err && err.message);
                showNote(scope, L().failed);
                setBtnLabel(btn, 'orig');
                btn.setAttribute('data-mv-state', 'orig');
            });
        } catch (e) {
            if (window.console) console.warn('[MVTranslate] click failed:', e);
        }
    }

    function makeButton(span) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mv-translate-btn';
        btn.setAttribute('data-mv-state', 'orig');
        setBtnLabel(btn, 'orig');
        btn.addEventListener('click', function () { onTranslateClick(btn, span); });
        return btn;
    }

    /* ---------- 扫描与注入 ---------- */
    function wrapTextNode(node) {
        var text = (node.nodeValue || '').replace(/^\s+|\s+$/g, '');
        if (!text) return null;
        var span = document.createElement('span');
        span.className = 'mv-comment-text';
        span.setAttribute('data-mv-original', encodeURIComponent(text));
        span.textContent = text;
        node.parentNode.replaceChild(span, node);
        return span;
    }

    function attachToFeedbackCard(box) {
        if (box.getAttribute('data-mv-bound')) return;
        box.setAttribute('data-mv-bound', '1');
        box.classList.add('mv-comment-scope');
        var span = null;
        Array.prototype.slice.call(box.childNodes).forEach(function (n) {
            if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) {
                var s = wrapTextNode(n);
                if (s && !span) span = s;
            }
        });
        if (!span) return;
        box.appendChild(makeButton(span));
    }

    function attachToTeacherModal() {
        var host = document.getElementById('teacherCommentContent');
        if (!host) return;
        if (host.querySelector('.mv-translate-btn')) return; // 已绑定，等内容换掉再重绑
        var commentDiv = null;
        Array.prototype.slice.call(host.children).forEach(function (el) {
            if (commentDiv) return;
            if (el.tagName !== 'DIV') return;
            if (el.querySelector && el.querySelector('.fa-comment-slash')) return; // 无评语占位
            if (el.textContent && el.textContent.trim()) commentDiv = el;
        });
        if (!commentDiv) return;
        host.classList.add('mv-comment-scope');
        var span = null;
        Array.prototype.slice.call(commentDiv.childNodes).forEach(function (n) {
            if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) {
                var s = wrapTextNode(n);
                if (s && !span) span = s;
            }
        });
        if (!span) return;
        host.appendChild(makeButton(span));
    }

    function attachToDetailItem(item) {
        if (item.getAttribute('data-mv-bound')) return;
        var done = false;
        Array.prototype.slice.call(item.childNodes).forEach(function (n) {
            if (done || n.nodeType !== 3) return;
            var m = (n.nodeValue || '').match(/["“]([^"”]+)["”]/);
            if (!m) return;
            var before = document.createTextNode((n.nodeValue || '').slice(0, m.index) + '“');
            var span = document.createElement('span');
            span.className = 'mv-comment-text';
            span.setAttribute('data-mv-original', encodeURIComponent(m[1]));
            span.textContent = m[1];
            var after = document.createTextNode('”' + (n.nodeValue || '').slice(m.index + m[0].length));
            var parent = n.parentNode;
            parent.insertBefore(before, n);
            parent.insertBefore(span, n);
            parent.insertBefore(after, n);
            parent.removeChild(n);
            item.classList.add('mv-comment-scope');
            item.appendChild(makeButton(span));
            done = true;
        });
        if (done) item.setAttribute('data-mv-bound', '1');
    }

    function scan(root) {
        try {
            ensureStyle();
            var doc = root || document;
            var boxes = doc.querySelectorAll ? doc.querySelectorAll('.feedback-card-comment') : [];
            Array.prototype.forEach.call(boxes, attachToFeedbackCard);
            attachToTeacherModal();
            var items = doc.querySelectorAll ? doc.querySelectorAll('.detail-item') : [];
            Array.prototype.forEach.call(items, function (item) {
                var txt = item.textContent || '';
                if (txt.indexOf('Élève:') >= 0 || txt.indexOf('Vous:') >= 0) attachToDetailItem(item);
            });
        } catch (e) {
            if (window.console) console.warn('[MVTranslate] scan failed:', e);
        }
    }

    function resetAll() {
        try {
            Array.prototype.forEach.call(document.querySelectorAll('.mv-translate-btn'), function (btn) {
                var scope = btn.closest('.mv-comment-scope');
                var span = scope ? scope.querySelector('.mv-comment-text') : null;
                if (span) resetButton(btn, span);
                else setBtnLabel(btn, 'orig');
            });
            scan(document);
        } catch (e) { /* ignore */ }
    }

    /* ---------- 启动 ---------- */
    var scanTimer = null;
    function scheduleScan() {
        if (scanTimer) return;
        scanTimer = setTimeout(function () { scanTimer = null; scan(document); }, 120);
    }
    try {
        if (document.documentElement) {
            var observer = new MutationObserver(function (muts) {
                for (var i = 0; i < muts.length; i++) {
                    if (muts[i].addedNodes && muts[i].addedNodes.length) { scheduleScan(); break; }
                }
            });
            observer.observe(document.documentElement, { childList: true, subtree: true });
        }
        document.addEventListener('mv:langchange', resetAll);
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () { scan(document); });
        } else {
            scan(document);
        }
    } catch (e) {
        if (window.console) console.warn('[MVTranslate] init failed:', e);
    }

    window.MVTranslate = {
        translate: translateText,
        refresh: function () { scan(document); },
        getTarget: targetCode
    };
})();


/* ============================================================================
   MV Safe Area — pas de vide au-dessus de la barre de navigation (mobile)
   Sur les téléphones à encoche, sans viewport-fit=cover la barre collée en
   haut laisse un liseré vide au-dessus d'elle ; ce bloc :
   1. ajoute viewport-fit=cover au meta viewport (si absent) ;
   2. peint le fond html en blanc pour que tout liseré éventuel soit blanc ;
   3. décale les barres du haut de env(safe-area-inset-top) pour que leur
      contenu passe sous l'encoche et que le liseré au-dessus soit blanc.
   Sur les téléphones sans encoche, env(...) vaut 0 : aucun changement.
   (.app-h de test-etudiant gère déjà env() via son padding : exclu.)
   ========================================================================== */
(function () {
    try {
        /* 1. viewport-fit=cover */
        var meta = document.querySelector('meta[name="viewport"]');
        if (meta) {
            var c = meta.getAttribute('content') || '';
            if (c.indexOf('viewport-fit') === -1) {
                meta.setAttribute('content', c + ', viewport-fit=cover');
            }
        }
        /* 2. + 3. fond blanc + décalage des barres du haut
           Navigateur : env(safe-area-inset-top) vaut 0 (le navigateur réserve
           la barre de statut), le margin-top ne change rien.
           PWA plein écran (standalone, statut black-translucent) : env(...)
           vaut la hauteur de l'encoche (~50px). Un margin-top pousse alors la
           barre vers le bas en laissant une bande blanche au-dessus d'elle
           (barre « trop haute ») ; on met donc le décalage en padding-top
           dans la barre elle-même : son fond remplit la zone de statut et
           son contenu passe sous l'encoche, sans bande blanche. */
        var standalone = (window.navigator && window.navigator.standalone) ||
            (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches ||
                                   window.matchMedia('(display-mode: fullscreen)').matches));
        /* Toutes les barres du haut du site (audit 2026-12-12, 54 pages
           réelles chargent lang.js ; les 42 .html racine sont des redirections).
           IMPORTANT : l'inset ne doit être appliqué qu'UNE fois. L'ancien code
           mettait padding-top:env(...) sur CHAQUE barre : sur les pages
           header + nav (+ onglets), l'encoche était comptée 2 à 3 fois et la
           barre paraissait beaucoup trop haute, sauf sur l'accueil.
           Nouveau modèle :
           - 1re barre du haut : padding-top = son padding d'origine + inset
             (son fond remplit la zone de statut, contenu sous l'encoche) ;
           - barres sticky suivantes (nav/hamburger, onglets) : aucun inset
             au repos ; quand elles sont collées en haut après défilement,
             la classe .mv-sa-stuck ajoute l'inset pour passer sous l'encoche.
           .app-h (test-etudiant) gère déjà env() : exclue. */
        var bars = '.main-header,.main-nav,.dashboard-header,.test-header,' +
            '.admin-tabs,.tabs-container,.module-tabs,.game-topbar,.lang-topbar,' +
            '.oral-header,.oral-tabs,header.header,body>header';
        /* NAV-sticky (2026-12-12, retour utilisateur : seule la nav de
           l'accueil et de l'examen civique suivait le défilement) :
           cause racine = `html,body{overflow-x:hidden}` dans les CSS de
           francais/chinois/ia/cours-civique/ecoute/ecriture/lecture/
           grammaire — sur iOS Safari, overflow-x:hidden sur <html> casse
           position:sticky. index_style.css et examen-civique.css ne le
           mettent que sur body, d'où les 2 seules pages qui suivaient.
           Correctifs : CSS corrigés (body seul) + filet central ici :
           html en overflow-x:visible forcé (écrase tout overflow-x:hidden
           restant sur html dans les styles inline des pages, sans créer
           de conteneur de défilement) et nav/onglets forcés sticky top:0.
           NE PAS mettre overflow-x:clip/hidden sur html : v3.91 l'a fait
           (clip) et iOS Safari a cassé sticky sur TOUTES les pages, y
           compris l'accueil et l'examen civique qui suivaient avant —
           le root avec un overflow non-visible devient le conteneur de
           défilement et sticky ne suit plus le scroll de la page.
           .admin-tabs : position forcée mais top laissé à la page
           (student.html : top:var(--header-h) sous son header sticky). */
        var css =
            'html{background:#fff!important;overflow-x:visible!important}' +
            '.main-nav,.module-tabs,.oral-tabs,.tabs-container,.test-header{' +
            'position:sticky!important;top:0!important}' +
            '.admin-tabs{position:sticky!important}' +
            '.mv-sa-first{margin-top:0!important;' +
            'padding-top:calc(var(--mv-pt,0px) + env(safe-area-inset-top,0px))!important}' +
            '.mv-sa-stuck{padding-top:calc(var(--mv-pt,0px) + env(safe-area-inset-top,0px))!important}';
        var scrollBound = false, stickyEls = [];
        function markBars() {
            try {
                var els = document.querySelectorAll(bars);
                var first = document.querySelector('.mv-sa-first'), stickies = [];
                for (var i = 0; i < els.length; i++) {
                    var el = els[i];
                    if (el.closest && el.closest('.mv-sa-first') && el !== first) continue;
                    if (!el.style.getPropertyValue('--mv-pt')) {
                        var pt = 0;
                        try { pt = parseFloat(window.getComputedStyle(el).paddingTop) || 0; } catch (e2) {}
                        el.style.setProperty('--mv-pt', pt + 'px');
                    }
                    /* 1re barre = 1re barre VISIBLE (les test-header et
                       admin-tabs démarrent en display:none : leur donner
                       l'inset laissait la vraie barre du haut sans rien) */
                    var disp = '';
                    try { disp = window.getComputedStyle(el).display; } catch (e5) {}
                    if (!first && disp !== 'none') { first = el; el.classList.add('mv-sa-first'); }
                    else if (el !== first) {
                        var pos = '';
                        try { pos = window.getComputedStyle(el).position; } catch (e3) {}
                        if (pos === 'sticky' || pos === 'fixed') stickies.push(el);
                    }
                }
                stickyEls = stickies;
                if (standalone && !scrollBound) {
                    scrollBound = true;
                    var ticking = false;
                    var onScroll = function () {
                        if (ticking) return; ticking = true;
                        window.requestAnimationFrame(function () {
                            ticking = false;
                            stickyEls.forEach(function (el) {
                                var stuck = window.scrollY > 4 &&
                                    el.getBoundingClientRect().top <= 1;
                                el.classList.toggle('mv-sa-stuck', !!stuck);
                            });
                        });
                    };
                    window.addEventListener('scroll', onScroll, { passive: true });
                    onScroll();
                }
            } catch (e4) { /* ignore */ }
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', markBars);
        } else { markBars(); }
        /* barres affichées après coup (test-header, onglets admin…) */
        window.addEventListener('load', markBars);
        setTimeout(markBars, 800);
        setTimeout(markBars, 2500);
        /* 4. metas PWA si absentes (installation plein écran homogène) */
        var head = document.head || document.documentElement;
        if (!document.querySelector('link[rel="manifest"]')) {
            var mf = document.createElement('link');
            mf.rel = 'manifest'; mf.href = '/manifest.json';
            head.appendChild(mf);
        }
        [['theme-color', '#004080'],
         ['apple-mobile-web-app-capable', 'yes'],
         ['apple-mobile-web-app-status-bar-style', 'black-translucent'],
         ['mobile-web-app-capable', 'yes'],
         ['apple-mobile-web-app-title', 'Mille Voiles']].forEach(function (pair) {
            if (!document.querySelector('meta[name="' + pair[0] + '"]')) {
                var m = document.createElement('meta');
                m.name = pair[0]; m.content = pair[1];
                head.appendChild(m);
            }
        });
        if (!document.querySelector('link[rel="apple-touch-icon"]')) {
            var ati = document.createElement('link');
            ati.rel = 'apple-touch-icon'; ati.href = '/icons/icon-192x192.png';
            head.appendChild(ati);
        }
        var st = document.createElement('style');
        st.id = 'mv-safe-area';
        st.textContent = css;
        (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* ignore */ }
})();


/* ============================================================================
   MV Token — propagation du token de session dans la navigation interne
   ----------------------------------------------------------------------------
   Contexte : après connexion, les pages protégées (thématiques, astuces,
   tests, flashcards, espaces étudiant/enseignant/admin…) reçoivent le token
   en ?token= dans l'URL ; sans token, elles redirigent vers 404.html.
   Plusieurs liens de retour / liens internes étaient écrits en dur sans
   token (ex. retour des astuces culture/installation vers la thématique,
   liens de pied de page entre thématiques) : le token était perdu et la
   page d'arrivée affichait 404 alors que l'utilisateur était connecté.

   Ce bloc, chargé par toutes les pages via lang.js :
   - lit le token présent dans l'URL courante (il ne le crée pas, ne le
     valide pas et ne le stocke nulle part : ni localStorage, ni
     sessionStorage) ;
   - l'ajoute à tous les liens internes (même origine) qui ne l'ont pas
     déjà, au chargement et au clic (liens créés dynamiquement) ;
   - expose window.MVWithToken(url) pour les navigations en JavaScript
     (boutons retour en location.href, replis de history.back(), …).
   Sans token dans l'URL (visiteur non connecté), rien ne change.
   Jamais ajouté : liens externes, ancres (#…), mailto/tel/javascript/data,
   fichiers (css/js/images/pdf…), téléchargements, target="_blank"
   (cours en visio, supports…), 404.html et sign-contract.html (lien de
   signature destiné à être envoyé à l'élève).
   ========================================================================== */
(function () {
    'use strict';

    function currentToken() {
        try {
            var m = /[?&]token=([^&#]*)/.exec(window.location.search || '');
            if (!m || !m[1]) return null;
            try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
        } catch (e) { return null; }
    }

    var ASSET_RE = /\.(?:css|js|mjs|json|png|jpe?g|gif|svg|webp|ico|pdf|mp4|mp3|wav|zip|txt|xml)$/i;
    var SKIP_PAGE_RE = /(?:^|\/)(?:404|sign-contract)\.html$/i;

    function withToken(url) {
        var token = currentToken();
        if (!token || !url || typeof url !== 'string') return url;
        var trimmed = url.trim();
        if (!trimmed || trimmed.charAt(0) === '#') return url;
        if (/^(?:mailto:|tel:|javascript:|data:|blob:)/i.test(trimmed)) return url;
        try {
            var u = new URL(trimmed, window.location.href);
            if (u.origin !== window.location.origin) return url;
            if (u.searchParams.get('token')) return url;
            if (ASSET_RE.test(u.pathname)) return url;
            if (SKIP_PAGE_RE.test(u.pathname)) return url;
            u.searchParams.set('token', token);
            return u.pathname + u.search + u.hash;
        } catch (e) { return url; }
    }

    window.MVWithToken = withToken;

    function rewrite(a) {
        if (!a || !a.getAttribute) return;
        if (a.hasAttribute('download')) return;
        if ((a.getAttribute('target') || '').toLowerCase() === '_blank') return;
        var href = a.getAttribute('href');
        if (!href) return;
        var next = withToken(href);
        if (next !== href) a.setAttribute('href', next);
    }

    function rewriteAll() {
        if (!currentToken()) return;
        Array.prototype.forEach.call(document.querySelectorAll('a[href]'), rewrite);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', rewriteAll);
    } else {
        rewriteAll();
    }
    /* Liens créés après le chargement (menus, pieds de page dynamiques…) :
       on réécrit le lien cliqué juste avant la navigation. */
    document.addEventListener('click', function (e) {
        var t = e.target;
        var a = (t && t.closest) ? t.closest('a[href]') : null;
        if (a) rewrite(a);
    }, true);
})();

/* ============================================================================
   MVExplain — 解析多语种分开显示（中 / 英 / 法跟着 siteLang，只显示一种）
   ----------------------------------------------------------------------------
   题库 explanation 原文是中法混排一个字符串（A/B/C/D 分块，FR : / 中：交替，
   也有 a) 法语原文 + 中：、✅ A. 选项 等写法），本函数按当前语言只抽一种：
     fr -> 只抽法语段；zh -> 只抽中文段（或 explanation_zh）；
     en -> explanation_en，没有就回退法语段。缺失一律回退法语，不空白。
   入参可以是题目对象 {question, options, answer, explanation,
   question_zh/en, options_zh/en, explanation_zh/en}，也可以是错题记录
   {question, options, correct_answer, explanation}（旧记录 explanation 是
   中法混排快照，新记录可能是 JSON 字符串带翻译字段），或纯字符串。
   解析区顶部：中文/英文界面下显示题干和选项的翻译（连原题一块翻译）；
   做题时题干选项仍是法语，这里只在答完看解析/回顾时调用。
   返回已转义的 HTML；MVExplainPlain 返回纯文本（邮件等场景）。
   ============================================================================ */
(function () {
    'use strict';
    function lang() {
        try {
            if (window.MVLang && typeof window.MVLang.get === 'function') return window.MVLang.get();
            var s = localStorage.getItem('siteLang');
            if (s === 'fr' || s === 'zh' || s === 'en') return s;
        } catch (e) { /* ignore */ }
        return 'fr';
    }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function hasCJK(s) { return /[㐀-鿿]/.test(s); }

    // 把混排解析拆成 A/B/C/D 块，每块含 fr/zh/en 段；拆不出块返回 null
    function parseBlocks(text) {
        if (!text) return null;
        var lines = String(text).split(/\r?\n/);
        var blocks = [], cur = null, curLang = null, preamble = [];
        lines.forEach(function (raw) {
            var line = raw.trim();
            if (!line) return;
            var m = line.match(/^(✅|❌)?\s*([A-Da-d])\s*[).]\s*(✅|❌)?\s*(.*)$/);
            // 块头：字母后跟 ) 或 .；避免把正文里 "A. ..." 误判——块头字母须递进
            if (m && !blocks.some(function (b) { return b.letter === m[2].toUpperCase(); })) {
                cur = { letter: m[2].toUpperCase(), mark: m[1] || m[3] || '', head: (m[4] || '').trim(), seg: { fr: [], zh: [], en: [] } };
                blocks.push(cur); curLang = null;
                return;
            }
            var t = line.match(/^(FR|EN|ZH)\s*[:：]\s*(.*)$/i) || line.match(/^(中)\s*[:：]\s*(.*)$/);
            if (t && cur) {
                curLang = (t[1] === '中' || t[1].toUpperCase() === 'ZH') ? 'zh' : t[1].toLowerCase();
                if (t[2]) cur.seg[curLang].push(t[2].trim());
                return;
            }
            if (!cur) { preamble.push(line); return; }
            var lg = hasCJK(line) ? 'zh' : (curLang === 'en' ? 'en' : 'fr');
            curLang = lg;
            cur.seg[lg].push(line);
        });
        if (blocks.length < 2) return null;
        return { blocks: blocks, preamble: preamble };
    }

    function blockText(b, lg) {
        var seg = b.seg[lg] || [];
        if (seg.length) return seg.join(' ');
        if (lg === 'fr') return b.head || '';
        return '';
    }

    // 归一化入参 -> {q, opts, answer, expl, explZh, explEn, qZh, qEn, optsZh, optsEn}
    function normalize(input) {
        var o = { q: '', opts: [], answer: -1, expl: '', explZh: '', explEn: '', qZh: '', qEn: '', optsZh: null, optsEn: null };
        if (!input) return o;
        if (typeof input === 'string') { o.expl = input; return o; }
        o.q = input.question || '';
        o.opts = input.options || [];
        o.answer = (typeof input.answer === 'number') ? input.answer
            : (typeof input.correct_answer === 'number' ? input.correct_answer : -1);
        o.expl = input.explanation || '';
        o.explZh = input.explanation_zh || '';
        o.explEn = input.explanation_en || '';
        o.qZh = input.question_zh || '';
        o.qEn = input.question_en || '';
        o.optsZh = input.options_zh || null;
        o.optsEn = input.options_en || null;
        // 错题新记录：explanation 是 JSON 字符串，带翻译字段
        if (typeof o.expl === 'string' && o.expl.charAt(0) === '{') {
            try {
                var j = JSON.parse(o.expl);
                if (j && (j.explanation || j.explanation_en || j.explanation_zh)) {
                    o.expl = j.explanation || '';
                    o.explZh = o.explZh || j.explanation_zh || '';
                    o.explEn = o.explEn || j.explanation_en || '';
                    o.qZh = o.qZh || j.question_zh || '';
                    o.qEn = o.qEn || j.question_en || '';
                    o.optsZh = o.optsZh || j.options_zh || null;
                    o.optsEn = o.optsEn || j.options_en || null;
                }
            } catch (e) { /* 不是 JSON，按原文处理 */ }
        }
        return o;
    }

    function render(input, plain) {
        var o = normalize(input);
        var lg = lang();
        var out = [];

        // 顶部：题干 + 选项翻译（仅中文/英文界面且有翻译时）
        var qT = lg === 'zh' ? o.qZh : (lg === 'en' ? o.qEn : '');
        var optsT = lg === 'zh' ? o.optsZh : (lg === 'en' ? o.optsEn : null);
        if (qT) {
            if (plain) {
                out.push(qT);
                if (optsT && optsT.length) {
                    optsT.forEach(function (op, i) {
                        out.push('ABCD'[i] + ') ' + (i === o.answer ? '✅ ' : '') + op);
                    });
                }
                out.push('');
            } else {
                var head = '<div class="mv-explain-q" style="margin-bottom:10px"><div style="font-weight:700;margin-bottom:6px">' + esc(qT) + '</div>';
                if (optsT && optsT.length) {
                    head += optsT.map(function (op, i) {
                        return '<div style="margin:2px 0">' + 'ABCD'[i] + ') ' + (i === o.answer ? '✅ ' : '') + esc(op) + '</div>';
                    }).join('');
                }
                head += '</div>';
                out.push(head);
            }
        }

        // 解析正文：优先当前语言的整块翻译字段，否则从混排原文抽段
        var srcText = lg === 'zh' && o.explZh ? o.explZh
            : lg === 'en' && o.explEn ? o.explEn
            : o.expl;
        var parsed = parseBlocks(srcText);
        if (!parsed && srcText !== o.expl) parsed = parseBlocks(o.expl);
        if (parsed) {
            parsed.blocks.forEach(function (b, i) {
                var body = blockText(b, lg) || blockText(b, 'fr');
                var title = '';
                if (lg === 'fr') {
                    // 法语：块头是选项原文时作标题；块头本身是解析时已并入正文
                    if (b.seg.fr.length && b.head) title = b.head;
                } else if (optsT && optsT[i]) {
                    title = optsT[i];
                }
                var mark = b.mark || (o.answer === i ? '✅' : (o.answer >= 0 ? '❌' : ''));
                if (plain) {
                    out.push(b.letter + ') ' + (mark ? mark + ' ' : '') + title);
                    if (body) out.push(body);
                    out.push('');
                } else {
                    out.push('<div class="mv-explain-block" style="margin:8px 0">'
                        + '<div style="font-weight:700">' + b.letter + ') ' + (mark ? mark + ' ' : '') + esc(title) + '</div>'
                        + (body ? '<p style="margin:4px 0 0;line-height:1.65">' + esc(body) + '</p>' : '')
                        + '</div>');
                }
            });
        } else {
            // 无分块（单句解析等）：当前语言字段优先，缺失回退法语原文
            var txt = (lg === 'zh' && o.explZh) || (lg === 'en' && o.explEn) || o.expl || '';
            // 原文若是混排但拆不出块，按行过滤语言
            if (txt === o.expl && /中：/.test(txt)) {
                var keep = String(txt).split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).filter(function (line) {
                    if (lg === 'zh') return hasCJK(line);
                    return !hasCJK(line);
                }).map(function (line) { return line.replace(/^(FR|EN|中)\s*[:：]\s*/i, ''); });
                if (keep.length) txt = keep.join('\n');
            }
            if (txt) out.push(plain ? txt : '<p style="margin:4px 0;line-height:1.65">' + esc(txt).replace(/\n/g, '<br>') + '</p>');
        }
        return out.join(plain ? '\n' : '').trim();
    }

    // Rendu « vivant » : MVExplain mémorise la question (données de la
    // banque) et enveloppe le HTML rendu. Quand l'utilisateur change de
    // langue EN COURS de test (mv:langchange), chaque explication déjà
    // affichée est ré-extraite de la banque dans la nouvelle langue —
    // pas besoin de régler la langue avant d'entrer, ni de recharger.
    // Les questions suivantes sont rendues à l'affichage, donc aussi
    // dans la langue courante. Le libellé « Explication / 解析 /
    // Explanation » juste avant l'explication suit aussi.
    var liveSeq = 0, liveInputs = {};
    var LABELS = { fr: 'Explication', zh: '解析', en: 'Explanation' };
    function updateLabel(el) {
        var parent = el.parentElement;
        if (!parent) return;
        var lab = parent.querySelector('strong, h5');
        if (!lab || el.contains(lab)) return;
        var txt = (lab.textContent || '').trim();
        if (!/^(Explication|解析|解释|Explanation)\s*[:：]?$/.test(txt)) return;
        var colon = /[:：]\s*$/.test(txt) ? (lang() === 'zh' ? '：' : (lang() === 'fr' ? ' :' : ':')) : '';
        var done = false;
        lab.childNodes.forEach(function (n) {
            if (!done && n.nodeType === 3 && n.textContent.trim()) {
                n.textContent = (n.textContent.match(/^\s*/) || [''])[0] + LABELS[lang()] + colon;
                done = true;
            }
        });
        if (!done) lab.textContent = LABELS[lang()] + colon;
    }
    document.addEventListener('mv:langchange', function () {
        document.querySelectorAll('.mv-explain-live').forEach(function (el) {
            var input = liveInputs[el.getAttribute('data-mv-explain')];
            if (input !== undefined) el.innerHTML = render(input, false);
            updateLabel(el);
        });
    });
    window.MVExplain = function (input) {
        var id = ++liveSeq;
        liveInputs[id] = input;
        return '<div class="mv-explain-live" data-mv-explain="' + id + '">' + render(input, false) + '</div>';
    };
    window.MVExplainPlain = function (input) { return render(input, true); };
})();

// ============================================================================
// MV Password Eye — œil afficher/masquer sur TOUS les champs mot de passe
// Centralisé ici (lang.js est chargé partout) : scan initial +
// MutationObserver pour les modales créées dynamiquement (connexion,
// pré-inscription, profil ancien/nouveau mot de passe, admin...).
// Ne touche ni à la valeur, ni au trim, ni au token, ni à la connexion.
// ============================================================================
(function () {
    'use strict';
    var LABELS = {
        fr: { show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe' },
        zh: { show: '显示密码', hide: '隐藏密码' },
        en: { show: 'Show password', hide: 'Hide password' }
    };
    var EYE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    var EYE_OFF = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
    function curLang() {
        try { var l = localStorage.getItem('siteLang'); if (l === 'zh' || l === 'en' || l === 'fr') return l; } catch (e) {}
        return 'fr';
    }
    function injectStyle() {
        if (document.getElementById('mv-pw-eye-style')) return;
        var st = document.createElement('style');
        st.id = 'mv-pw-eye-style';
        st.textContent =
            '.mv-pw-wrap{position:relative;display:block;width:100%}' +
            '.mv-pw-wrap>input{box-sizing:border-box;padding-right:52px !important}' +
            '.mv-pw-eye{position:absolute;right:2px;top:50%;transform:translateY(-50%);width:44px;height:44px;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;background:transparent;border:none;padding:0;margin:0;cursor:pointer;color:inherit;opacity:.65;-webkit-tap-highlight-color:transparent}' +
            '.mv-pw-eye:hover,.mv-pw-eye:focus-visible{opacity:1}' +
            '.mv-pw-eye svg{display:block;pointer-events:none}';
        (document.head || document.documentElement).appendChild(st);
    }
    function refreshBtn(btn, input) {
        var shown = input.type === 'text';
        btn.innerHTML = shown ? EYE : EYE_OFF;
        btn.setAttribute('aria-label', LABELS[curLang()][shown ? 'hide' : 'show']);
        btn.setAttribute('aria-pressed', shown ? 'true' : 'false');
        btn.title = btn.getAttribute('aria-label');
    }
    function enhance(input) {
        if (!input || input.dataset.mvPwEye) return;
        input.dataset.mvPwEye = '1';
        injectStyle();
        var wrap = document.createElement('span');
        wrap.className = 'mv-pw-wrap';
        if (input.parentNode) input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mv-pw-eye';
        btn.tabIndex = -1;
        refreshBtn(btn, input);
        btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var start = null, end = null;
            try { start = input.selectionStart; end = input.selectionEnd; } catch (err) {}
            input.type = (input.type === 'password') ? 'text' : 'password';
            refreshBtn(btn, input);
            try { input.focus(); if (start !== null) input.setSelectionRange(start, end); } catch (err) {}
        });
        wrap.appendChild(btn);
    }
    function scan(root) {
        if (!root || !root.querySelectorAll) return;
        if (root.nodeType === 1 && root.matches && root.matches('input[type="password"]')) enhance(root);
        root.querySelectorAll('input[type="password"]').forEach(enhance);
    }
    function init() {
        scan(document);
        if (window.MutationObserver && document.documentElement) {
            new MutationObserver(function (muts) {
                muts.forEach(function (m) {
                    m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); });
                });
            }).observe(document.documentElement, { childList: true, subtree: true });
        }
        document.addEventListener('mv:langchange', function () {
            document.querySelectorAll('.mv-pw-eye').forEach(function (btn) {
                var input = btn.parentNode && btn.parentNode.querySelector('input');
                if (input) refreshBtn(btn, input);
            });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();

/* ============================================================================
   MV Subject Gate — 科目权限门控（法语 / 公民考）
   规则：不是法语的学生/老师用不了法语内容，只报法语的用不了公民考内容，
   双门两边都能用，管理员全通。登录入口已分别拒绝（francais.js /
   examen-civique.js），这里再挡直接带 token 进内容页的越界访问。
   判断：token.role=admin 放行；token.modules 非空为权威；为空按 role 兜底
   （stu=公民考、stu_fr=法语、stu_all=双门、user 会员=公民考）；
   teacher 无 modules 时按 id 查 users 表确认，查不到保守拒绝。
   无 token 时不介入（各页原有未登录处理不变）；免费测试不门控。
   ========================================================================== */
(function () {
    'use strict';
    var FR = ['ecoute', 'lecture', 'grammaire', 'ecriture', 'tcf-oral', 'examen', 'developpement'];
    function subjectForPath() {
        var p = (window.location.pathname || '').toLowerCase();
        var seg = p.split('/').filter(Boolean);
        var last = seg.length ? seg[seg.length - 1].replace(/\.html$/, '') : '';
        var first = seg.length ? seg[0] : '';
        var name = (last && last !== 'index') ? last : first;
        if (FR.indexOf(name) !== -1) return 'francais';
        if (name === 'dashboard-etudiant' || name === 'game' ||
            name.indexOf('test-etudiant') === 0 || name.indexOf('test-annales') === 0 ||
            name.indexOf('test-situation') === 0 || name.indexOf('test-rapide-') === 0 ||
            name.indexOf('thematique-') === 0 || name.indexOf('astuces-examen-') === 0 ||
            name.indexOf('flashcards-unit') === 0) return 'civique';
        return null;
    }
    function decision(user, subject) {
        if (!user) return 'deny';
        if (user.role === 'admin') return 'allow';
        var mods = Array.isArray(user.modules) ? user.modules : [];
        if (mods.length) return mods.indexOf(subject) !== -1 ? 'allow' : 'deny';
        if (user.role === 'stu_all') return 'allow';
        if (user.role === 'stu') return subject === 'civique' ? 'allow' : 'deny';
        if (user.role === 'stu_fr') return subject === 'francais' ? 'allow' : 'deny';
        if (user.role === 'user') return subject === 'civique' ? 'allow' : 'deny';
        if (user.role === 'teacher') return 'unknown';
        return 'deny';
    }
    window.MVSubjectAccess = decision;
    var subject = subjectForPath();
    if (!subject) return;
    var token = null;
    try { token = new URLSearchParams(window.location.search).get('token'); } catch (e) {}
    if (!token) return;
    var user = null;
    try { user = JSON.parse(decodeURIComponent(atob(token))); }
    catch (e) { try { user = JSON.parse(atob(token)); } catch (e2) { return; } }
    if (!user) return;
    var d = decision(user, subject);
    if (d === 'allow') return;
    // 先遮住内容，避免无权限内容闪现/被操作
    try { document.documentElement.style.visibility = 'hidden'; } catch (e) {}
    function lang() {
        try {
            var v = String(localStorage.getItem('siteLang') || 'fr').toLowerCase();
            if (v.indexOf('zh') === 0) return 'zh';
            if (v.indexOf('en') === 0) return 'en';
        } catch (e) {}
        return 'fr';
    }
    function showDeny() {
        var l = lang();
        var fr = subject === 'francais';
        var title = fr
            ? { fr: 'Accès réservé aux cours de français', zh: '仅限法语课程学员', en: 'Reserved for French course students' }
            : { fr: 'Accès réservé à l\'examen civique', zh: '仅限公民考试学员', en: 'Reserved for civic exam students' };
        var msg = fr
            ? { fr: 'Votre compte n\'a pas accès à ce contenu. Veuillez retourner à la page de votre cours ou contacter l\'association.', zh: '您的账号没有这部分内容的权限，请返回您所报课程的页面，或联系协会。', en: 'Your account does not have access to this content. Please return to your course page or contact the association.' }
            : { fr: 'Votre compte n\'a pas accès à ce contenu. Veuillez retourner à la page de votre cours ou contacter l\'association.', zh: '您的账号没有这部分内容的权限，请返回您所报课程的页面，或联系协会。', en: 'Your account does not have access to this content. Please return to your course page or contact the association.' };
        var btn = { fr: 'Retour à mon cours', zh: '返回我的课程', en: 'Back to my course' };
        var dest = fr ? '/examen-civique/' : '/francais/';
        if (window.MVWithToken) dest = MVWithToken(dest);
        var color = fr ? '#e67e22' : '#004080';
        function render() {
            document.documentElement.style.visibility = '';
            var ov = document.createElement('div');
            ov.setAttribute('role', 'dialog');
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;font-family:Montserrat,Open Sans,system-ui,sans-serif';
            ov.innerHTML = '<div style="background:#fff;border-radius:12px;padding:34px 28px;max-width:500px;width:100%;text-align:center;border-top:8px solid ' + color + ';box-shadow:0 25px 80px rgba(0,0,0,.4)">' +
                '<h3 style="margin:0 0 10px;color:#1f2a37;font-size:1.4rem;line-height:1.3"></h3>' +
                '<p style="color:#666;font-size:1rem;line-height:1.6;margin:0"></p>' +
                '<a style="display:block;margin-top:22px;padding:12px 16px;border-radius:8px;background:' + color + ';color:#fff;font-weight:600;text-decoration:none;min-height:44px;line-height:20px"></a></div>';
            ov.querySelector('h3').textContent = title[l];
            ov.querySelector('p').textContent = msg[l];
            var a = ov.querySelector('a');
            a.textContent = btn[l];
            a.href = dest;
            document.body.appendChild(ov);
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
        else render();
    }
    if (d === 'deny') { showDeny(); return; }
    // teacher 且 token 无 modules：查 users 表确认，查不到保守拒绝
    function lookup() {
        var id = user.userId || user.id;
        if (!id || !window.supabaseAuth || !window.supabaseAuth.getSupabaseClient) { showDeny(); return; }
        try {
            window.supabaseAuth.getSupabaseClient().from('users').select('role,modules').eq('id', id).single()
                .then(function (r) {
                    if (r && !r.error && r.data && decision(r.data, subject) === 'allow') {
                        document.documentElement.style.visibility = '';
                    } else showDeny();
                }, showDeny);
        } catch (e) { showDeny(); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lookup);
    else lookup();
})();

/* ============================================================================
   MV Session — 会话过期（关浏览器取消登录 + 30 分钟无操作自动退出）
   - 登录状态只认 sessionStorage（currentUser / french_user / adminToken）：
     关浏览器/关标签页即失效。旧版 localStorage french_user 一律清理，
     不再跨浏览器会话保留登录（公民考/法语/中文/IA 一致）。
   - URL token 带 timestamp：无本标签页登录状态时，token 超过 30 分钟
     （或旧 token 无 timestamp）视为过期，复制到新浏览器不能长期用；
     本标签页已登录时活动会刷新 URL 里 token 的 timestamp，站内跳转
     带 token 的正常流程不受影响。
   - 30 分钟无操作（点击/按键/触摸/滚动）自动注销，三语提示，
     提前 1 分钟横幅提醒。活动时间经 localStorage 在标签页间共享
     （只存时间戳、不存登录状态），一个标签页空闲退出会同步其他标签页。
   ========================================================================== */
(function () {
    'use strict';
    var IDLE_LIMIT = 30 * 60 * 1000;
    var WARN_BEFORE = 60 * 1000;
    var ACT_KEY = 'mv_last_activity';
    var LOGOUT_KEY = 'mv_logout_at';
    try { localStorage.removeItem('french_user'); } catch (e) {}
    function lang() {
        try {
            var v = String(localStorage.getItem('siteLang') || 'fr').toLowerCase();
            if (v.indexOf('zh') === 0) return 'zh';
            if (v.indexOf('en') === 0) return 'en';
        } catch (e) {}
        return 'fr';
    }
    function sessionLogin() {
        try {
            return !!(sessionStorage.getItem('currentUser') ||
                      sessionStorage.getItem('french_user') ||
                      sessionStorage.getItem('adminToken'));
        } catch (e) { return false; }
    }
    function urlToken() {
        try { return new URLSearchParams(window.location.search).get('token'); } catch (e) { return null; }
    }
    function decodeToken(tok) {
        try { return JSON.parse(decodeURIComponent(atob(tok))); }
        catch (e) { try { return JSON.parse(atob(tok)); } catch (e2) { return null; } }
    }
    function pageName() {
        var seg = (window.location.pathname || '').toLowerCase().split('/').filter(Boolean);
        var last = seg.length ? seg[seg.length - 1].replace(/\.html$/, '') : '';
        return (last && last !== 'index') ? last : (seg[0] || '');
    }
    var FR_PAGES = ['francais', 'ecoute', 'lecture', 'grammaire', 'ecriture', 'tcf-oral', 'examen', 'developpement'];
    function isFrenchContext() {
        var name = pageName();
        if (FR_PAGES.indexOf(name) !== -1) return true;
        try {
            var q = new URLSearchParams(window.location.search);
            if (q.get('from') === 'francais' || q.get('cat') === 'francais') return true;
        } catch (e) {}
        return false;
    }
    function entryUrl() { return isFrenchContext() ? '/francais/' : '/examen-civique/'; }
    function isProtected() {
        var name = pageName();
        if (name === 'sign-contract' || name === 'test-gratuit') return false;
        if (FR_PAGES.indexOf(name) !== -1 && name !== 'francais') return true;
        return name === 'student' || name === 'teacher' || name === 'admin' ||
            name === 'dashboard-etudiant' || name === 'game' ||
            name.indexOf('test-') === 0 || name.indexOf('thematique-') === 0 ||
            name.indexOf('astuces-examen-') === 0 || name.indexOf('flashcards-unit') === 0;
    }
    function clearLogin() {
        try {
            sessionStorage.removeItem('currentUser');
            sessionStorage.removeItem('french_user');
            sessionStorage.removeItem('adminToken');
            localStorage.removeItem('french_user');
            localStorage.removeItem(ACT_KEY);
        } catch (e) {}
    }
    var banner = null;
    function showBanner(text, color) {
        hideBanner();
        function render() {
            banner = document.createElement('div');
            banner.setAttribute('role', 'alert');
            banner.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99998;background:#fff;color:#1f2a37;border:2px solid ' + color + ';border-radius:12px;padding:14px 16px;font-family:Montserrat,Open Sans,system-ui,sans-serif;font-size:.95rem;font-weight:600;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.25);max-width:560px;margin:0 auto';
            banner.textContent = text;
            document.body.appendChild(banner);
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
        else render();
    }
    function hideBanner() { if (banner) { banner.remove(); banner = null; } }
    var MSG = {
        expired: { fr: 'Session expirée pour inactivité (30 minutes). Veuillez vous reconnecter.', zh: '您因 30 分钟无操作已被自动退出，请重新登录。', en: 'You have been logged out after 30 minutes of inactivity. Please sign in again.' },
        warn: { fr: 'Votre session expirera dans 1 minute sans activité.', zh: '还有 1 分钟无操作将自动退出，点一下页面即可继续。', en: 'Your session will expire in 1 minute without activity.' }
    };
    var loggedOut = false;
    function doLogout(redirect) {
        if (loggedOut) return;
        loggedOut = true;
        clearLogin();
        try { localStorage.setItem(LOGOUT_KEY, String(Date.now())); } catch (e) {}
        var dest = entryUrl() + '?sessionExpired=1';
        if (redirect || isProtected()) { window.location.replace(dest); return; }
        try {
            var u = new URL(window.location.href);
            u.searchParams.delete('token');
            window.history.replaceState(null, '', u.toString());
        } catch (e) {}
        showBanner(MSG.expired[lang()], isFrenchContext() ? '#e67e22' : '#004080');
    }
    // 过期提示参数：显示一次后去掉，避免刷新重复弹
    try {
        var q0 = new URLSearchParams(window.location.search);
        if (q0.get('sessionExpired') === '1') {
            showBanner(MSG.expired[lang()], isFrenchContext() ? '#e67e22' : '#004080');
            q0.delete('sessionExpired');
            var qs = q0.toString();
            window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
            setTimeout(hideBanner, 8000);
        }
    } catch (e) {}
    // URL token 过期校验（无本标签页登录状态时）
    var tok = urlToken();
    if (tok && pageName() !== 'sign-contract' && pageName() !== 'test-gratuit' && !sessionLogin()) {
        var data = decodeToken(tok);
        var ts = data && Number(data.timestamp);
        if (!ts || (Date.now() - ts > IDLE_LIMIT)) {
            clearLogin();
            if (isProtected()) { window.location.replace(entryUrl() + '?sessionExpired=1'); return; }
            try {
                var u2 = new URL(window.location.href);
                u2.searchParams.delete('token');
                window.history.replaceState(null, '', u2.toString());
            } catch (e) {}
            tok = null;
        }
    }
    function lastActivity() {
        var a = 0, b = 0;
        try { a = Number(sessionStorage.getItem(ACT_KEY) || 0); } catch (e) {}
        try { b = Number(localStorage.getItem(ACT_KEY) || 0); } catch (e) {}
        return Math.max(a, b);
    }
    var lastWrite = 0, lastTokenRefresh = 0;
    function refreshTokenTimestamp() {
        var t = urlToken();
        if (!t || !sessionLogin()) return;
        var d = decodeToken(t);
        if (!d) return;
        d.timestamp = Date.now();
        try {
            var u = new URL(window.location.href);
            u.searchParams.set('token', btoa(encodeURIComponent(JSON.stringify(d))));
            window.history.replaceState(null, '', u.toString());
        } catch (e) {}
    }
    function markActivity() {
        if (!sessionLogin() && !urlToken()) return;
        var now = Date.now();
        hideBanner();
        if (now - lastWrite < 5000) return;
        lastWrite = now;
        try { sessionStorage.setItem(ACT_KEY, String(now)); } catch (e) {}
        try { localStorage.setItem(ACT_KEY, String(now)); } catch (e) {}
        if (now - lastTokenRefresh > 60000) { lastTokenRefresh = now; refreshTokenTimestamp(); }
    }
    ['mousedown', 'keydown', 'touchstart', 'scroll', 'click'].forEach(function (ev) {
        document.addEventListener(ev, markActivity, { passive: true, capture: true });
    });
    window.addEventListener('storage', function (e) {
        if (e.key === LOGOUT_KEY && e.newValue && (sessionLogin() || urlToken())) doLogout(true);
    });
    if (sessionLogin() || tok) {
        if (!lastActivity()) markActivity();
        lastTokenRefresh = Date.now();
    }
    setInterval(function () {
        if (loggedOut) return;
        if (!sessionLogin() && !urlToken()) return;
        var last = lastActivity();
        if (!last) { markActivity(); return; }
        var idle = Date.now() - last;
        if (idle > IDLE_LIMIT) { doLogout(true); return; }
        if (idle > IDLE_LIMIT - WARN_BEFORE && !banner) {
            showBanner(MSG.warn[lang()], isFrenchContext() ? '#e67e22' : '#004080');
        }
    }, 15000);
    window.MVSession = { logout: function () { doLogout(true); }, idleLimitMs: IDLE_LIMIT };
})();


/* ============================================================================
   MV Install — bouton « Installer » (PWA), PAGE D'ACCUEIL UNIQUEMENT
   - Uniquement sur la page d'accueil (/ ou /index.html) : aucune autre page
     n'affiche le bouton (demande utilisateur 2026-12-12).
   - Android / Chrome : capture beforeinstallprompt, un tap installe ;
     libellé « Android · Installer… » selon la langue.
   - iOS Safari : pas d'API d'installation, libellé « iPhone · Écran
     d'accueil… » et jolie modale d'étapes trilingue (jamais d'alert() natif).
   - Masqué si déjà installé (standalone) et sur ordinateur.
   ========================================================================== */
(function () {
    'use strict';
    try {
        var path = (window.location.pathname || '').toLowerCase();
        if (path !== '/' && path !== '/index.html' && path !== '') return;
        var standalone = (window.navigator && window.navigator.standalone) ||
            (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches ||
                                   window.matchMedia('(display-mode: fullscreen)').matches));
        if (standalone) return;
        var ua = navigator.userAgent || '';
        var isIOS = /iphone|ipad|ipod/i.test(ua) ||
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        var isAndroid = /android/i.test(ua);
        var isMobile = isIOS || isAndroid ||
            (window.matchMedia && window.matchMedia('(pointer: coarse)').matches &&
             window.matchMedia('(max-width: 820px)').matches);
        if (!isMobile) return;
        /* Pas de masquage persistant : sur la page d'accueil mobile,
           le bouton doit toujours être visible (sauf app déjà installée).
           Le × ne le cache que pour la visite en cours. */

        var TXT = {
            fr: { androidLabel: "Android · Installer l'app",
                  iosLabel: "iPhone · Installer l'app",
                  label: "Installer l'app",
                  title: "Installer l'application Mille Voiles",
                  subAndroid: "Android — installation en un toucher",
                  subIos: "iPhone / iPad — ajout à l'écran d'accueil",
                  ok: "J'ai compris",
                  iosSteps: [
                      "Touchez le bouton Partager, en bas de Safari (le carré avec une flèche vers le haut).",
                      "Faites défiler la liste et touchez « Sur l'écran d'accueil ».",
                      "Touchez « Ajouter » : l'icône Mille Voiles apparaîtra sur votre écran d'accueil."],
                  androidSteps: [
                      "Touchez le menu ⋮ en haut à droite du navigateur.",
                      "Touchez « Installer l'application » ou « Ajouter à l'écran d'accueil ».",
                      "Confirmez : l'icône Mille Voiles apparaîtra sur votre écran d'accueil."] },
            zh: { androidLabel: '安卓 · 安装 APP',
                  iosLabel: 'iPhone · 安装 APP',
                  label: '安装 APP',
                  title: '安装千帆协会 APP',
                  subAndroid: '安卓 — 点一下即可安装',
                  subIos: 'iPhone / iPad — 添加到主屏幕',
                  ok: '知道了',
                  iosSteps: [
                      '点 Safari 底部的「分享」按钮（方框加向上箭头）。',
                      '向下滑动，点「添加到主屏幕」。',
                      '点「添加」，桌面上就会出现千帆协会图标。'],
                  androidSteps: [
                      '点浏览器右上角的 ⋮ 菜单。',
                      '点「安装应用」或「添加到主屏幕」。',
                      '确认后，桌面上就会出现千帆协会图标。'] },
            en: { androidLabel: 'Android · Install app',
                  iosLabel: 'iPhone · Install app',
                  label: 'Install app',
                  title: 'Install the Mille Voiles app',
                  subAndroid: 'Android — one-tap install',
                  subIos: 'iPhone / iPad — add to Home Screen',
                  ok: 'Got it',
                  iosSteps: [
                      'Tap the Share button at the bottom of Safari (square with an upward arrow).',
                      'Scroll down and tap “Add to Home Screen”.',
                      'Tap “Add”: the Mille Voiles icon will appear on your home screen.'],
                  androidSteps: [
                      'Tap the ⋮ menu at the top right of your browser.',
                      'Tap “Install app” or “Add to Home screen”.',
                      'Confirm: the Mille Voiles icon will appear on your home screen.'] }
        };
        function lang() {
            try {
                var v = localStorage.getItem('siteLang');
                if (v === 'zh' || v === 'en') return v;
            } catch (e) {}
            return 'fr';
        }
        function label() {
            var t = TXT[lang()];
            return isIOS ? t.iosLabel : (isAndroid ? t.androidLabel : t.label);
        }

        var ICONS = {
            share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4"/><path d="m7 8 5-5 5 5"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/></svg>',
            plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
            menu: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
            download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="m6.5 10 5.5 5.5L17.5 10"/><path d="M4 20h16"/></svg>',
            check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>'
        };

        var deferredPrompt = null;
        var wrap = null, btn = null, labelSpan = null, modal = null;

        function showInstructions() {
            var t = TXT[lang()];
            var steps = isIOS ? t.iosSteps : t.androidSteps;
            var icons = isIOS ? [ICONS.share, ICONS.plus, ICONS.check]
                              : [ICONS.menu, ICONS.download, ICONS.check];
            if (modal) modal.remove();
            modal = document.createElement('div');
            modal.className = 'mv-install-modal';
            var rows = steps.map(function (txt, i) {
                return '<div class="mv-step"><span class="mv-step-num">' + (i + 1) + '</span>' +
                    '<span class="mv-step-ico">' + icons[i] + '</span>' +
                    '<p>' + txt + '</p></div>';
            }).join('');
            modal.innerHTML =
                '<div class="mv-install-card" role="dialog" aria-modal="true">' +
                '<button type="button" class="mv-install-x" aria-label="Fermer / 关闭 / Close">×</button>' +
                '<div class="mv-install-head">' +
                '<img src="/icons/icon-192x192.png" alt="" width="54" height="54">' +
                '<div><h3>' + t.title + '</h3><p class="mv-install-sub">' +
                (isIOS ? t.subIos : t.subAndroid) + '</p></div></div>' +
                '<div class="mv-steps">' + rows + '</div>' +
                '<button type="button" class="mv-install-ok">' + t.ok + '</button></div>';
            document.body.appendChild(modal);
            var close = function () { if (modal) { modal.remove(); modal = null; } };
            modal.querySelector('.mv-install-x').addEventListener('click', close);
            modal.querySelector('.mv-install-ok').addEventListener('click', close);
            modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
        }
        function hide() { if (wrap) wrap.style.display = 'none'; }

        function build() {
            if (wrap || !document.body) return;
            var css = document.createElement('style');
            css.id = 'mv-install-css';
            css.textContent =
                '#mv-install-wrap{position:fixed;left:10px;z-index:950;display:flex;align-items:center;gap:6px;width:auto;max-width:calc(100vw - 20px);' +
                'bottom:calc(10px + env(safe-area-inset-bottom,0px))}' +
                '#mv-install-btn{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;min-height:42px;padding:0;' +
                'background:linear-gradient(135deg,#004080,#0a5ab5);color:#fff;border:1.5px solid #ffd633;' +
                'border-radius:50%;cursor:pointer;box-shadow:0 4px 14px rgba(0,32,64,.32);' +
                'font:600 12.5px/1.15 Montserrat,Open Sans,system-ui,-apple-system,"Segoe UI",sans-serif}' +
                '#mv-install-btn:active{transform:scale(.97)}' +
                '#mv-install-btn .mv-ico{display:flex;align-items:center;justify-content:center;width:30px;height:30px;' +
                'border-radius:50%;background:#ffd633;color:#004080;flex:0 0 auto}' +
                '#mv-install-btn .mv-ico svg{width:18px;height:18px}' +
                '#mv-install-close{width:26px;height:26px;flex:0 0 auto;padding:0;background:#fff;color:#004080;' +
                'border:1.5px solid #004080;border-radius:50%;cursor:pointer;font-size:13px;line-height:1;' +
                'box-shadow:0 3px 10px rgba(0,32,64,.22)}' +
                '.mv-install-modal{position:fixed;inset:0;background:rgba(0,20,45,.72);z-index:1001;display:flex;' +
                'align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(3px)}' +
                '.mv-install-card{position:relative;background:#fff;border-radius:22px;padding:26px 22px 22px;' +
                'max-width:430px;width:100%;max-height:92dvh;overflow-y:auto;border-top:8px solid #ffd633;' +
                'box-shadow:0 28px 70px rgba(0,0,0,.45);font-family:Montserrat,Open Sans,system-ui,sans-serif}' +
                '.mv-install-x{position:absolute;top:10px;right:12px;width:38px;height:38px;border:0;border-radius:50%;' +
                'background:#eef3fa;color:#004080;font-size:20px;cursor:pointer;line-height:1}' +
                '.mv-install-head{display:flex;align-items:center;gap:14px;margin-bottom:20px;padding-right:34px}' +
                '.mv-install-head img{border-radius:14px;box-shadow:0 4px 14px rgba(0,32,64,.22)}' +
                '.mv-install-head h3{margin:0;color:#004080;font-size:1.3rem;line-height:1.25}' +
                '.mv-install-sub{margin:4px 0 0;color:#5b6b82;font-size:.88rem;font-weight:600}' +
                '.mv-steps{display:flex;flex-direction:column;gap:12px}' +
                '.mv-step{display:flex;align-items:flex-start;gap:12px;background:#f4f8fd;border:1px solid #dbe7f5;' +
                'border-radius:16px;padding:14px}' +
                '.mv-step-num{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#004080;color:#ffd633;' +
                'font-weight:700;font-size:.9rem;display:flex;align-items:center;justify-content:center;margin-top:2px}' +
                '.mv-step-ico{flex:0 0 auto;width:38px;height:38px;border-radius:12px;background:#fff;color:#004080;' +
                'border:1px solid #dbe7f5;display:flex;align-items:center;justify-content:center}' +
                '.mv-step-ico svg{width:21px;height:21px}' +
                '.mv-step p{margin:0;color:#24344d;line-height:1.55;font-size:.96rem}' +
                '.mv-install-ok{margin-top:20px;width:100%;min-height:52px;border:0;border-radius:999px;' +
                'background:linear-gradient(135deg,#004080,#0a5ab5);color:#fff;font-weight:700;font-size:1rem;cursor:pointer}';
            document.head.appendChild(css);
            wrap = document.createElement('div');
            wrap.id = 'mv-install-wrap';
            btn = document.createElement('button');
            btn.id = 'mv-install-btn';
            btn.type = 'button';
            btn.innerHTML = '<span class="mv-ico">' + ICONS.download + '</span>';
            btn.setAttribute('aria-label', label());
            btn.title = label();
            btn.addEventListener('click', function () {
                if (deferredPrompt) {
                    var p = deferredPrompt;
                    deferredPrompt = null;
                    p.prompt();
                    if (p.userChoice && p.userChoice.then) {
                        p.userChoice.then(function (choice) {
                            if (choice && choice.outcome === 'accepted') hide();
                            else showInstructions();
                        }).catch(function () { showInstructions(); });
                    }
                } else {
                    showInstructions();
                }
            });
            var close = document.createElement('button');
            close.id = 'mv-install-close';
            close.type = 'button';
            close.textContent = '×';
            close.setAttribute('aria-label', 'Fermer / 关闭 / Close');
            close.addEventListener('click', function () {
                hide(); /* visite en cours uniquement, aucun masquage durable */
            });
            wrap.appendChild(btn);
            wrap.appendChild(close);
            document.body.appendChild(wrap);
        }

        window.addEventListener('beforeinstallprompt', function (e) {
            e.preventDefault();
            deferredPrompt = e;
            build();
        });
        window.addEventListener('appinstalled', function () {
            deferredPrompt = null;
            hide();
        });
        document.addEventListener('mv:langchange', function () {
            if (btn) {
                btn.setAttribute('aria-label', label());
                btn.title = label();
            }
            if (modal) showInstructions();
        });
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', build);
        } else {
            build();
        }
    } catch (e) { /* ignore */ }
})();
