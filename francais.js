// ============================================================
// DICTIONNAIRE BILINGUE
// ============================================================
const dict = {
    fr: {
        mainTitle: "Français · FLE",
        mainSubtitle: "Association Mille Voiles - Formation en français langue étrangère",
        navBrand: "Mille Voiles",
        navHome: "Accueil",
        navExams: "Examens",
        navCourses: "Cours",
        navResources: "Ressources",
        navContact: "Contact",
        navLoginText: "Connexion",
        profileMenuItem: "Mon profil",
        logoutMenuItem: "Déconnexion",
        heroTag: "🇫🇷 Français Langue Étrangère",
        heroTitle: "Maîtrisez le français <br><span class=\"highlight\">pour réussir en France</span>",
        heroDesc: "Des cours adaptés à tous les niveaux, une préparation aux examens officiels et un accompagnement personnalisé pour votre intégration en France.",
        heroBtn1: "Découvrir les examens",
        heroBtn2: "Nos cours",
        heroBadge: "DELF · DALF · TCF · TCF IRN",
        examsTag: "EXAMENS OFFICIELS",
        examsTitle: "Les certifications en français",
        examsSubtitle: "Choisissez l'examen qui correspond à vos objectifs",
        coursesTag: "NOS FORMATIONS",
        coursesTitle: "Des cours adaptés à tous",
        coursesSubtitle: "Du débutant à l'expert, trouvez la formation qui vous convient",
        course1Title: "Débutant",
        course1Desc: "Acquérir les bases de la communication en français : vocabulaire quotidien, expressions essentielles et grammaire fondamentale.",
        course1Duration: "30 heures",
        course1Group: "6-12 pers.",
        course2Title: "Intermédiaire",
        course2Desc: "Maîtriser la communication courante, comprendre des sujets complexes et s'exprimer avec aisance au travail et dans la vie quotidienne.",
        course2Duration: "40 heures",
        course2Group: "6-10 pers.",
        course3Title: "Avancé",
        course3Desc: "Perfectionner votre français pour des études supérieures en France ou des postes à responsabilité nécessitant une maîtrise approfondie.",
        course3Duration: "50 heures",
        course3Group: "4-8 pers.",
        course4Title: "Français Pro",
        course4Desc: "Français des affaires, rédaction professionnelle, prise de parole en réunion et communication en milieu professionnel français.",
        course4Duration: "35 heures",
        course4Group: "4-8 pers.",
        pricingTag: "NOS TARIFS",
        pricingTitle: "Des formules simples et claires",
        pricingSubtitle: "Des forfaits tout compris ou des cours à la carte, à vous de choisir",
        price1Title: "Débutant",
        price1Level: "Forfait · 20 séances",
        price1Desc: "Pour bien démarrer : les bases du français, pas à pas.",
        price1Hours: "40 heures · 2 h / séance",
        price1Price: "600 €",
        price2Title: "Intermédiaire",
        price2Level: "Forfait · 10 séances",
        price2Desc: "Pour gagner en aisance à l'oral et à l'écrit, au travail comme au quotidien.",
        price2Hours: "20 heures · 2 h / séance",
        price2Price: "300 €",
        price3Title: "Avancé",
        price3Level: "Forfait · 5 séances",
        price3Desc: "Pour perfectionner votre français et viser l'excellence.",
        price3Hours: "10 heures · 2 h / séance",
        price3Price: "150 €",
        price4Title: "À la carte",
        price4Level: "Sur mesure",
        price4Desc: "Vous choisissez le nombre de séances, selon vos besoins et votre rythme.",
        price4Rate: "35 € / heure",
        
        price4Price: "35 €",
        price4Note: "/ heure",
        resourcesTag: "RESSOURCES",
        resourcesTitle: "Compétences linguistiques",
        resourcesSubtitle: "Entraînez-vous sur les 5 compétences clés du français",
        res1Title: "🎧 Compréhension orale",
        res1Desc: "Podcasts, dialogues et exercices d'écoute pour améliorer votre compréhension du français parlé.",
        res2Title: "📘 Grammaire",
        res2Desc: "Quiz, exercices et fiches pour maîtriser la grammaire française du A1 au C2.",
        res3Title: "📖 Compréhension écrite",
        res3Desc: "Textes, articles et exercices de lecture pour développer votre compréhension des écrits.",
        res4Title: "✍️ Expression écrite",
        res4Desc: "Exercices de rédaction, modèles de lettres et conseils pour améliorer votre écrit.",
        res5Title: "💬 Expression orale",
        res5Desc: "Ateliers de conversation, simulations et exercices de prononciation.",
        res6Title: "Examen blanc",
        res6Desc: "Écoute, lecture, écriture et oral en une seule session, avec bilan de niveau CECRL par l'IA.",
        roleExam: "Examen blanc",
        footerAbout: "Association d'intégration et de formation",
        footerAddr: "Paris, France",
        footerYear: "Fondée en 2025",
        footerContactTitle: "Contact",
        footerNavTitle: "Navigation",
        fNav1: "Accueil",
        fNav2: "Examens",
        fNav3: "Cours",
        fNav4: "Ressources",
        footerCopy: "© 2025-2026 Mille Voiles · Tous droits réservés",
        loginModalTitle: "Connexion Élève",
        nameLabel: "Identifiant",
        passwordLabel: "Mot de passe",
        loginBtnText: "Se connecter",
        loginHelp: "Contactez l'association si vous n'avez pas de compte",
        errorMessage: "Identifiant ou mot de passe incorrect",
        noAccessMessage: "Ce compte n'a pas accès aux cours de français. Veuillez vous connecter depuis la page de l'examen civique.",
        profileModalTitle: "Mon Profil",
        infoSectionTitle: "Informations du compte",
        typeLabel: "Type",
        expiryLabel: "Accès jusqu'au",
        usernameLabel: "Identifiant",
        firstNameLabel: "Prénom",
        lastNameLabel: "Nom",
        nameUpdated: "Prénom et nom mis à jour",
        currentEmailLabel: "Email actuel",
        newEmailLabel: "Nouvel email",
        newEmailHelp: "Laissez vide pour ne pas modifier",
        emailUpdated: "Email mis à jour",
        emailInvalid: "Veuillez entrer une adresse email valide",
        profileUpdated: "Informations mises à jour",
        editSectionTitle: "Modifier mes informations",
        currentPasswordLabel: "Mot de passe actuel",
        newPasswordLabel: "Nouveau mot de passe",
        confirmPasswordLabel: "Confirmer",
        updateBtnText: "Mettre à jour",
        cancelBtnText: "Annuler",
        devTitle: "En développement",
        devMsg: "Cette section est en cours de développement. Revenez bientôt !",
        devBtn: "Fermer",
        loginRequired: "Veuillez vous connecter pour accéder à cette section",
        clickToDiscover: "Cliquez pour découvrir",

        // Feedback
        feedbackTitle: "⭐ Avis des étudiants",
        feedbackSubtitle: "Ce que nos étudiants pensent de nos formations",
        feedbackEmptyTitle: "Aucun avis",
        feedbackEmptyText: "Soyez le premier à laisser un avis !",
        feedbackAnonymous: "Anonyme",
        feedbackExamType: "Examen",
        feedbackScore: "Score",
        loadMoreText: "Voir plus d'avis",

        // Roles
        roleAdmin: "Administration",
        roleTeacher: "Espace intervenant",
        roleStudent: "Espace étudiant",
        roleMember: "Devenir membre",
        roleMemberLocked: "Accès réservé aux membres",

        // Page (titres, placeholders, états dynamiques)
        pageTitle: "Français · FLE - Association Mille Voiles",
        feedbackTag: "AVIS ÉTUDIANTS",
        loadingSpinner: "<i class=\"fas fa-spinner fa-spin\"></i> Chargement...",
        loginNamePh: "Entrez votre identifiant",
        loginPasswordPh: "Entrez votre mot de passe",
        currentPasswordPh: "Mot de passe actuel",
        newPasswordPh: "Nouveau mot de passe",
        confirmPasswordPh: "Confirmer",
        examConfigError: "Erreur de configuration",
        examEmpty: "Aucun examen disponible",
        examLoadError: "Erreur de chargement",
        examAdvanced: "AVANCÉ",
        examLocked: "🔒 Accès réservé",
        examFree: "✅ Accès libre",
        examLockedBtn: "Accès réservé",
        examMoreBtn: "En savoir plus",
        welcomeFallback: "Élève",
        profileRoleAdmin: "Administrateur",
        profileRoleTeacher: "Intervenant",
        profileRoleStudent: "Élève",
        unlimited: "Illimité",
        welcomeToast: "Bienvenue {name} !",
        logoutToast: "Déconnecté",
        pwdTooShort: "Le mot de passe doit contenir au moins 6 caractères.",
        pwdMismatch: "Les mots de passe ne correspondent pas.",
        pwdUpdated: "Mot de passe mis à jour avec succès !"
    },
    zh: {
        mainTitle: "法语 · FLE",
        mainSubtitle: "千帆协会 - 对外法语培训",
        navBrand: "千帆协会",
        navHome: "首页",
        navExams: "法语考试",
        navCourses: "课程",
        navResources: "学习资源",
        navContact: "联系我们",
        navLoginText: "登录",
        profileMenuItem: "我的账户",
        logoutMenuItem: "退出登录",
        heroTag: "🇫🇷 对外法语",
        heroTitle: "掌握法语 <br><span class=\"highlight\">在法国取得成功</span>",
        heroDesc: "适合所有水平的课程，备考官方考试，为您的融入提供个性化支持。",
        heroBtn1: "了解考试",
        heroBtn2: "我们的课程",
        heroBadge: "DELF · DALF · TCF · TCF IRN",
        examsTag: "官方考试",
        examsTitle: "法语认证考试",
        examsSubtitle: "选择符合您目标和水平的考试",
        coursesTag: "我们的课程",
        coursesTitle: "适合所有人的课程",
        coursesSubtitle: "从初学者到专家，找到适合您的培训",
        course1Title: "初级",
        course1Desc: "掌握法语交流基础：日常词汇、基本表达和基础语法。",
        course1Duration: "30小时",
        course1Group: "6-12人",
        course2Title: "中级",
        course2Desc: "掌握日常交流，理解复杂话题，在工作与生活中自如表达。",
        course2Duration: "40小时",
        course2Group: "6-10人",
        course3Title: "高级",
        course3Desc: "完善法语能力，为法国高等教育或需要深入掌握的责任岗位做准备。",
        course3Duration: "50小时",
        course3Group: "4-8人",
        course4Title: "商务法语",
        course4Desc: "商务法语、专业写作、会议发言及法国职场沟通。",
        course4Duration: "35小时",
        course4Group: "4-8人",
        pricingTag: "培训费用",
        pricingTitle: "简单明了的收费",
        pricingSubtitle: "套餐全包，或按需自选，任您选择",
        price1Title: "初级课程",
        price1Level: "套餐 · 20 节课",
        price1Desc: "从零开始，一步一步打好法语基础。",
        price1Hours: "共 40 小时 · 每节 2 小时",
        price1Price: "600 €",
        price2Title: "中级课程",
        price2Level: "套餐 · 10 节课",
        price2Desc: "口语写作更流利，工作生活都自如。",
        price2Hours: "共 20 小时 · 每节 2 小时",
        price2Price: "300 €",
        price3Title: "高级课程",
        price3Level: "套餐 · 5 节课",
        price3Desc: "精进法语，追求卓越。",
        price3Hours: "共 10 小时 · 每节 2 小时",
        price3Price: "150 €",
        price4Title: "自选课程",
        price4Level: "按需定制",
        price4Desc: "上多少节课由您自己选，按您的需求和节奏来。",
        price4Rate: "35 欧 / 小时",
        
        price4Price: "35 €",
        price4Note: "/ 小时",
        resourcesTag: "学习资源",
        resourcesTitle: "语言技能",
        resourcesSubtitle: "训练法语的5大核心技能",
        res1Title: "🎧 听力理解",
        res1Desc: "播客、对话和听力练习，提升您的法语听力水平。",
        res2Title: "📘 语法",
        res2Desc: "测验、练习和语法卡片，从A1到C2全面掌握法语语法。",
        res3Title: "📖 阅读理解",
        res3Desc: "文章、文本和阅读练习，提升您的阅读理解能力。",
        res4Title: "✍️ 写作表达",
        res4Desc: "写作练习、信件模板和写作技巧，提升您的法语写作水平。",
        res5Title: "💬 口语表达",
        res5Desc: "会话工作坊、情景模拟和发音练习，提升您的法语口语。",
        res6Title: "模拟考试",
        res6Desc: "听力、阅读、写作、口语一次完成，AI 给出 CECRL 水平评估报告。",
        roleExam: "模拟考试",
        footerAbout: "融入与培训协会",
        footerAddr: "法国巴黎",
        footerYear: "成立于2025年",
        footerContactTitle: "联系我们",
        footerNavTitle: "导航",
        fNav1: "首页",
        fNav2: "法语考试",
        fNav3: "课程",
        fNav4: "学习资源",
        footerCopy: "© 2025-2026 千帆协会 · 版权所有",
        loginModalTitle: "学员登录",
        nameLabel: "登录账号",
        passwordLabel: "密码",
        loginBtnText: "登录",
        loginHelp: "如果没有账户请联系协会",
        errorMessage: "登录账号或密码错误",
        noAccessMessage: "这个账号没有法语课程权限，请到公民考试页面登录。",
        profileModalTitle: "我的账户",
        infoSectionTitle: "账户信息",
        typeLabel: "类型",
        expiryLabel: "有效期至",
        usernameLabel: "登录账号",
        firstNameLabel: "名字（Prénom）",
        lastNameLabel: "姓氏（Nom）",
        nameUpdated: "名字和姓氏已更新",
        currentEmailLabel: "当前邮箱",
        newEmailLabel: "新邮箱",
        newEmailHelp: "不修改请留空",
        emailUpdated: "邮箱已更新",
        emailInvalid: "请输入有效的邮箱地址",
        profileUpdated: "资料已更新",
        editSectionTitle: "修改我的资料",
        currentPasswordLabel: "当前密码",
        newPasswordLabel: "新密码",
        confirmPasswordLabel: "确认密码",
        updateBtnText: "更新",
        cancelBtnText: "取消",
        devTitle: "开发中",
        devMsg: "该板块正在开发中，敬请期待！",
        devBtn: "关闭",
        loginRequired: "请登录后访问此板块",
        clickToDiscover: "点击探索",

        // Feedback
        feedbackTitle: "⭐ 学生评价",
        feedbackSubtitle: "我们的学生怎么说",
        feedbackEmptyTitle: "暂无评价",
        feedbackEmptyText: "成为第一个留下评价的人！",
        feedbackAnonymous: "匿名",
        feedbackExamType: "考试类型",
        feedbackScore: "分数",
        loadMoreText: "查看更多评价",

        // Roles
        roleAdmin: "管理后台",
        roleTeacher: "教师空间",
        roleStudent: "学生空间",
        roleMember: "成为会员",
        roleMemberLocked: "仅限会员访问",

        // Page (titres, placeholders, états dynamiques)
        pageTitle: "法语 · FLE - 千帆协会",
        feedbackTag: "学生评价",
        loadingSpinner: "<i class=\"fas fa-spinner fa-spin\"></i> 加载中...",
        loginNamePh: "请输入登录账号",
        loginPasswordPh: "请输入密码",
        currentPasswordPh: "当前密码",
        newPasswordPh: "新密码",
        confirmPasswordPh: "确认密码",
        examConfigError: "配置错误",
        examEmpty: "暂无考试",
        examLoadError: "加载失败",
        examAdvanced: "高级",
        examLocked: "🔒 仅限会员",
        examFree: "✅ 自由访问",
        examLockedBtn: "仅限会员",
        examMoreBtn: "了解更多",
        welcomeFallback: "学员",
        profileRoleAdmin: "管理员",
        profileRoleTeacher: "教师",
        profileRoleStudent: "学员",
        unlimited: "无期限",
        welcomeToast: "欢迎{name}！",
        logoutToast: "已退出",
        pwdTooShort: "密码至少需要6个字符。",
        pwdMismatch: "两次输入的密码不一致。",
        pwdUpdated: "密码更新成功！"
    },
    en: {
        mainTitle: "French · FLE",
        mainSubtitle: "Mille Voiles Association - French as a foreign language training",
        navBrand: "Mille Voiles",
        navHome: "Home",
        navExams: "Exams",
        navCourses: "Courses",
        navResources: "Resources",
        navContact: "Contact",
        navLoginText: "Log in",
        profileMenuItem: "My profile",
        logoutMenuItem: "Log out",
        heroTag: "🇫🇷 French as a Foreign Language",
        heroTitle: "Master French <br><span class=\"highlight\">to succeed in France</span>",
        heroDesc: "Courses for every level, preparation for official exams and personalised support for your integration in France.",
        heroBtn1: "Discover the exams",
        heroBtn2: "Our courses",
        heroBadge: "DELF · DALF · TCF · TCF IRN",
        examsTag: "OFFICIAL EXAMS",
        examsTitle: "French certifications",
        examsSubtitle: "Choose the exam that matches your goals",
        coursesTag: "OUR COURSES",
        coursesTitle: "Courses for everyone",
        coursesSubtitle: "From beginner to expert, find the training that suits you",
        course1Title: "Beginner",
        course1Desc: "Learn the basics of communicating in French: everyday vocabulary, essential phrases and core grammar.",
        pageTitle: "French · FLE - Mille Voiles Association",
        feedbackTag: "STUDENT REVIEWS",
        loadingSpinner: "<i class=\"fas fa-spinner fa-spin\"></i> Loading...",
        loginNamePh: "Enter your username",
        loginPasswordPh: "Enter your password",
        currentPasswordPh: "Current password",
        newPasswordPh: "New password",
        confirmPasswordPh: "Confirm",
        examConfigError: "Configuration error",
        examEmpty: "No exams available",
        examLoadError: "Loading error",
        examAdvanced: "ADVANCED",
        examLocked: "🔒 Members only",
        examFree: "✅ Open access",
        examLockedBtn: "Members only",
        examMoreBtn: "Learn more",
        welcomeFallback: "Student",
        profileRoleAdmin: "Administrator",
        profileRoleTeacher: "Teacher",
        profileRoleStudent: "Student",
        unlimited: "Unlimited",
        welcomeToast: "Welcome {name}!",
        logoutToast: "Logged out",
        pwdTooShort: "The password must be at least 6 characters.",
        pwdMismatch: "The passwords do not match.",
        pwdUpdated: "Password updated successfully!",
        course1Duration: "30 hours",
        course1Group: "6-12 people",
        course2Title: "Intermediate",
        course2Desc: "Master everyday communication, understand complex topics and express yourself with ease at work and in daily life.",
        course2Duration: "40 hours",
        course2Group: "6-10 people",
        course3Title: "Advanced",
        course3Desc: "Perfect your French for higher education in France or positions of responsibility requiring an in-depth command.",
        course3Duration: "50 hours",
        course3Group: "4-8 people",
        course4Title: "Business French",
        course4Desc: "Business French, professional writing, speaking up in meetings and communicating in a French professional environment.",
        course4Duration: "35 hours",
        course4Group: "4-8 people",
        pricingTag: "OUR PRICES",
        pricingTitle: "Simple, clear pricing",
        pricingSubtitle: "All-inclusive packages or à la carte lessons — the choice is yours",
        price1Title: "Beginner",
        price1Level: "Package · 20 lessons",
        price1Desc: "Start from scratch: the basics of French, step by step.",
        price1Hours: "40 hours · 2 h / lesson",
        price1Price: "€600",
        price2Title: "Intermediate",
        price2Level: "Package · 10 lessons",
        price2Desc: "Gain fluency in speaking and writing, at work and in everyday life.",
        price2Hours: "20 hours · 2 h / lesson",
        price2Price: "€300",
        price3Title: "Advanced",
        price3Level: "Package · 5 lessons",
        price3Desc: "Perfect your French and aim for excellence.",
        price3Hours: "10 hours · 2 h / lesson",
        price3Price: "€150",
        price4Title: "À la carte",
        price4Level: "Tailor-made",
        price4Desc: "You choose how many lessons you take, at your own pace.",
        price4Rate: "€35 / hour",
        
        price4Price: "€35",
        price4Note: "/ hour",
        resourcesTag: "RESOURCES",
        resourcesTitle: "Language skills",
        resourcesSubtitle: "Practise the 5 key French skills",
        res1Title: "🎧 Listening comprehension",
        res1Desc: "Podcasts, dialogues and listening exercises to improve your understanding of spoken French.",
        res2Title: "📘 Grammar",
        res2Desc: "Quizzes, exercises and revision sheets to master French grammar from A1 to C2.",
        res3Title: "📖 Reading comprehension",
        res3Desc: "Texts, articles and reading exercises to develop your understanding of written French.",
        res4Title: "✍️ Writing",
        res4Desc: "Writing exercises, letter templates and tips to improve your written French.",
        res5Title: "💬 Speaking",
        res5Desc: "Conversation workshops, simulations and pronunciation exercises.",
        res6Title: "Mock exam",
        res6Desc: "Listening, reading, writing and speaking in a single session, with a CEFR level report by AI.",
        roleExam: "Mock exam",
        footerAbout: "Integration and training association",
        footerAddr: "Paris, France",
        footerYear: "Founded in 2025",
        footerContactTitle: "Contact",
        footerNavTitle: "Navigation",
        fNav1: "Home",
        fNav2: "Exams",
        fNav3: "Courses",
        fNav4: "Resources",
        footerCopy: "© 2025-2026 Mille Voiles · All rights reserved",
        loginModalTitle: "Student Log in",
        nameLabel: "Username (identifiant)",
        passwordLabel: "Password",
        loginBtnText: "Log in",
        loginHelp: "Contact the association if you do not have an account",
        errorMessage: "Incorrect username or password",
        noAccessMessage: "This account does not have access to the French courses. Please sign in from the civic exam page.",
        profileModalTitle: "My Profile",
        infoSectionTitle: "Account information",
        typeLabel: "Type",
        expiryLabel: "Access until",
        usernameLabel: "Username (identifiant)",
        firstNameLabel: "First name",
        lastNameLabel: "Last name",
        nameUpdated: "First and last name updated",
        currentEmailLabel: "Current email",
        newEmailLabel: "New email",
        newEmailHelp: "Leave empty to keep unchanged",
        emailUpdated: "Email updated",
        emailInvalid: "Please enter a valid email address",
        profileUpdated: "Profile updated",
        editSectionTitle: "Edit my information",
        currentPasswordLabel: "Current password",
        newPasswordLabel: "New password",
        confirmPasswordLabel: "Confirm",
        updateBtnText: "Update",
        cancelBtnText: "Cancel",
        devTitle: "In development",
        devMsg: "This section is under development. Please come back soon!",
        devBtn: "Close",
        loginRequired: "Please log in to access this section",
        clickToDiscover: "Click to discover",
        feedbackTitle: "⭐ Student reviews",
        feedbackSubtitle: "What our students think of our courses",
        feedbackEmptyTitle: "No reviews yet",
        feedbackEmptyText: "Be the first to leave a review!",
        feedbackAnonymous: "Anonymous",
        feedbackExamType: "Exam",
        feedbackScore: "Score",
        loadMoreText: "See more reviews",
        roleAdmin: "Administration",
        roleTeacher: "Teacher space",
        roleStudent: "Student space",
        roleMember: "Become a member",
        roleMemberLocked: "Members only"
    }
};

// ============================================================
// 全局变量
// ============================================================
let currentLang = (window.MVLang ? MVLang.get() : 'fr');
let currentUser = null;

// Langue globale : dictionnaire de la page enregistré dans lang.js (clé unique siteLang).
if (window.MVLang) MVLang.register(dict);
document.addEventListener('mv:langchange', function (e) {
    currentLang = e.detail.lang;
    if (typeof renderFeedbacks === 'function' && allFeedbacks.length > 0) renderFeedbacks();
});

// ============================================================
// 工具函数
// ============================================================
// Lecture sûre dans le dictionnaire : retombe sur le français si la
// clé manque dans la langue courante (évite les undefined en anglais).
function L(key) {
    var d = dict[currentLang];
    if (d && d[key] !== undefined) return d[key];
    if (dict.fr[key] !== undefined) return dict.fr[key];
    if (dict.zh[key] !== undefined) return dict.zh[key];
    return key;
}

// Format de date selon la langue du site.
function dateLocale() {
    return currentLang === 'zh' ? 'zh-CN' : currentLang === 'en' ? 'en-GB' : 'fr-FR';
}

function escapeHtml(s) {
    if (!s) return '';
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ============================================================
// 语言切换
// ============================================================
function switchLanguage(lang) {
    if (window.MVLang) { MVLang.set(lang); return; }
    // Secours si lang.js n'est pas chargé : ancien comportement local.
    currentLang = lang;
    const data = dict[lang] || dict.fr;

    document.querySelectorAll('[id]').forEach(el => {
        const key = el.id;
        if (data[key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = data[key];
            } else {
                el.innerHTML = data[key];
            }
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    var _activeBtn = document.getElementById(lang === 'fr' ? 'langFr' : (lang === 'en' ? 'langEn' : 'langZh'));
    if (_activeBtn) _activeBtn.classList.add('active');

    // Re-render feedbacks (stars etc.)
    if (typeof renderFeedbacks === 'function' && allFeedbacks.length > 0) {
        renderFeedbacks();
    }
}

// ============================================================
// Toast 通知
// ============================================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(40px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================================
// 认证功能
// ============================================================
function getCurrentUser() {
    if (currentUser) return currentUser;
    const stored = sessionStorage.getItem('french_user');
    if (stored) {
        try {
            currentUser = JSON.parse(stored);
            return currentUser;
        } catch (e) { return null; }
    }
    return null;
}

function checkAuth() {
    const user = getCurrentUser();
    if (user) {
        updateUIForUser();
        return true;
    }
    return false;
}

function updateUIForUser() {
    const user = getCurrentUser();
    const userInfo = document.getElementById('userInfo');
    const navLogin = document.getElementById('navLogin');
    const welcomeMsg = document.getElementById('welcomeMessage');

    if (user) {
        userInfo.style.display = 'flex';
        navLogin.style.display = 'none';
        welcomeMsg.textContent = user.name || L('welcomeFallback');
        if (window.MVIdentity && window.supabaseAuth) {
            window.MVIdentity.fetchNames(window.supabaseAuth.getSupabaseClient(), user.userId || user.id).then(function (n) {
                if (n) welcomeMsg.textContent = MVDisplayName(n) || user.name || L('welcomeFallback');
            });
        }

        const profileType = document.getElementById('profileType');
        if (profileType) {
            profileType.value = user.role === 'admin' ? L('profileRoleAdmin') :
                user.role === 'teacher' ? L('profileRoleTeacher') : L('profileRoleStudent');
        }

        // 生成 token
        const tokenData = {
            userId: user.userId || user.id,
            name: user.name,
            role: user.role,
            type: user.type || 'n',
            modules: user.modules || [],
            expiry: user.expiry || user.timer,
            timestamp: Date.now()
        };
        const token = btoa(encodeURIComponent(JSON.stringify(tokenData)));

        const roleMenu = document.getElementById('roleBasedMenu');
        const t = dict[currentLang];

        if (user.role === 'admin') {
            roleMenu.innerHTML = `<a href="../admin.html?from=francais&token=${token}&from=francais"><i class="fas fa-cog"></i> ${t.roleAdmin || 'Administration'}</a>`;
        } else if (user.role === 'teacher') {
            roleMenu.innerHTML = `<a href="../teacher.html?cat=francais&from=francais&token=${token}"><i class="fas fa-chalkboard-user"></i> ${t.roleTeacher || 'Espace intervenant'}</a>`;
        } else if (user.role === 'stu_fr' || user.role === 'stu_all') {
            roleMenu.innerHTML = `<a href="../student.html?cat=francais&from=francais&token=${token}"><i class="fas fa-user-graduate"></i> ${t.roleStudent || 'Espace étudiant'}</a>` +
                `<a href="/examen/?token=${token}"><i class="fas fa-flag-checkered"></i> ${t.roleExam || 'Examen blanc'}</a>`;
        } else {
            roleMenu.innerHTML = `<a href="#" onclick="showToast('${t.roleMemberLocked || 'Accès réservé aux membres'}', 'warning')"><i class="fas fa-info-circle"></i> ${t.roleMember || 'Devenir membre'}</a>`;
        }
    } else {
        userInfo.style.display = 'none';
        navLogin.style.display = 'inline';
    }
}

function openLoginModal() {
    document.getElementById('loginModal').classList.add('show');
    document.getElementById('loginError').style.display = 'none';
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('show');
}

// 法语入口权限：管理员全通；modules 为权威字段（含 francais 才可进）；
// modules 为空时按 role 兜底（stu_fr/stu_all 可进，stu/user 不可，teacher 无 modules 视为未分配法语）。
function hasFrancaisAccess(user) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    var mods = Array.isArray(user.modules) ? user.modules : [];
    if (mods.length) return mods.includes('francais');
    return user.role === 'stu_fr' || user.role === 'stu_all';
}

async function handleLogin(event) {
    event.preventDefault();
    const name = document.getElementById('loginName').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const errorEl = document.getElementById('loginError');

    const user = await window.supabaseAuth.validateFrenchUser(name, password);

    if (!user) {
        errorEl.style.display = 'block';
        errorEl.querySelector('span').textContent = L('errorMessage');
        return;
    }

    // 🔥 不是法语的学生/老师在法语这边登录不了（直接拒绝，明确提示，不是密码错误）
    if (!hasFrancaisAccess(user)) {
        errorEl.style.display = 'block';
        errorEl.querySelector('span').textContent = L('noAccessMessage');
        return;
    }

    currentUser = {
        userId: user.id,
        name: user.name,
        role: user.role || 'stu_fr',
        type: user.type || 'n',
        expiry: user.french_timer || user.timer,
        modules: user.modules || [],
        email: user.email || '',
        level: user.level || 'A1'
    };
    sessionStorage.setItem('french_user', JSON.stringify(currentUser));
    closeLoginModal();
    updateUIForUser();
    showToast(L('welcomeToast').replace('{name}', window.MVDisplayName ? MVDisplayName(user) : user.name), 'success');
    renderAllSections();
}

async function logout() {
    if (window.MV && !(await MV.confirm({fr:'Se déconnecter ?', zh:'退出登录？', en:'Log out?'}, '', 'warning', 'francais'))) return;
    sessionStorage.removeItem('french_user');
    currentUser = null;
    document.getElementById('userInfo').style.display = 'none';
    document.getElementById('navLogin').style.display = 'inline';
    document.getElementById('userDropdown').classList.remove('show');
    showToast(L('logoutToast'), 'info');
    renderAllSections();
}

function toggleUserMenu() {
    document.getElementById('userDropdown').classList.toggle('show');
}

// ============================================================
// Profile Modal
// ============================================================
function showProfileModal() {
    document.getElementById('userDropdown').classList.remove('show');
    const modal = document.getElementById('profileModal');
    modal.classList.add('show');

    if (currentUser) {
        document.getElementById('profileType').value = currentUser.role === 'admin' ? L('profileRoleAdmin') :
            currentUser.role === 'teacher' ? L('profileRoleTeacher') : L('profileRoleStudent');
        document.getElementById('profileExpiry').value = currentUser.expiry ? new Date(currentUser.expiry).toLocaleDateString(dateLocale()) : L('unlimited');
        document.getElementById('profileUsername').value = currentUser.name || '';
        var _pe = document.getElementById('profileEmail'); if (_pe) _pe.value = currentUser.email || '';
        var _ne = document.getElementById('newEmail'); if (_ne) _ne.value = '';
        if (_pe && !currentUser.email && window.supabaseAuth) {
            window.supabaseAuth.getSupabaseClient().from('users').select('email').eq('id', currentUser.userId || currentUser.id).single()
                .then(function (r) { if (r && r.data && r.data.email) { _pe.value = r.data.email; currentUser.email = r.data.email; } });
        }
        var _pf = document.getElementById('profileFirstName'); if (_pf) _pf.value = '';
        var _pl = document.getElementById('profileLastName'); if (_pl) _pl.value = '';
        if (window.MVIdentity && window.supabaseAuth) {
            window.MVIdentity.fetchNames(window.supabaseAuth.getSupabaseClient(), currentUser.userId || currentUser.id).then(function (n) {
                if (!n) return;
                if (_pf) _pf.value = n.first_name || '';
                if (_pl) _pl.value = n.last_name || '';
                currentUser._firstName = n.first_name || ''; currentUser._lastName = n.last_name || '';
            });
        }
    }

    document.getElementById('profileError').style.display = 'none';
    document.getElementById('profileSuccess').style.display = 'none';
}

function closeProfileModal() {
    document.getElementById('profileModal').classList.remove('show');
}

async function updateProfile(event) {
    event.preventDefault();
    // 个人资料规则（与公民考那边一致）：只能改姓、名、邮箱、密码；
    // 身份 type/role、有效期、identifiant 只显示不能改，保存时不写入这些列。
    // 改邮箱/密码需输入当前密码验证；只改姓名不需要。
    const currentPwd = document.getElementById('currentPassword').value.trim();
    const newPwd = document.getElementById('newPassword').value.trim();
    const confirmPwd = document.getElementById('confirmPassword').value.trim();
    const newEmail = (document.getElementById('newEmail') || {}).value ? document.getElementById('newEmail').value.trim() : '';
    const errorEl = document.getElementById('profileError');
    const successEl = document.getElementById('profileSuccess');
    const newFirstName = (document.getElementById('profileFirstName') || {}).value ? document.getElementById('profileFirstName').value.trim() : '';
    const newLastName = (document.getElementById('profileLastName') || {}).value ? document.getElementById('profileLastName').value.trim() : '';
    const me = currentUser || getCurrentUser();
    if (!me) return;
    const namesChanged = newFirstName !== (me._firstName || '') || newLastName !== (me._lastName || '');
    const emailChanged = !!newEmail && newEmail !== (me.email || '');

    errorEl.style.display = 'none';
    successEl.style.display = 'none';

    if (newEmail && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(newEmail)) {
        errorEl.textContent = L('emailInvalid');
        errorEl.style.display = 'block';
        return;
    }
    if (newPwd && newPwd.length < 6) {
        errorEl.textContent = L('pwdTooShort');
        errorEl.style.display = 'block';
        return;
    }
    if (newPwd && newPwd !== confirmPwd) {
        errorEl.textContent = L('pwdMismatch');
        errorEl.style.display = 'block';
        return;
    }
    if (!newPwd && !emailChanged && !namesChanged) {
        errorEl.textContent = L('errorMessage');
        errorEl.style.display = 'block';
        return;
    }

    try {
        const supabase = window.supabaseAuth.getSupabaseClient();
        // 改邮箱或密码：先验当前密码
        if (newPwd || emailChanged) {
            const ok = await window.supabaseAuth.validateFrenchUser(me.name, currentPwd);
            if (!ok) {
                errorEl.textContent = L('errorMessage');
                errorEl.style.display = 'block';
                return;
            }
        }
        const patch = {};
        if (namesChanged) { patch.first_name = newFirstName || null; patch.last_name = newLastName || null; }
        if (emailChanged) patch.email = newEmail;
        if (newPwd) patch.password = newPwd;
        const res = window.MVIdentity
            ? await window.MVIdentity.update(supabase, 'users', patch, me.userId || me.id)
            : await supabase.from('users').update(patch).eq('id', me.userId || me.id);
        if (res && res.error) throw res.error;
        if (namesChanged) {
            me._firstName = newFirstName; me._lastName = newLastName;
            if (window.MVIdentity) window.MVIdentity.rememberNames(me.userId || me.id, newFirstName, newLastName, me.name);
        }
        if (emailChanged) {
            me.email = newEmail;
            var _pe = document.getElementById('profileEmail'); if (_pe) _pe.value = newEmail;
            try { sessionStorage.setItem('french_user', JSON.stringify(me)); } catch (e) {}
        }
        currentUser = me;
        updateUIForUser();
        successEl.textContent = newPwd ? L('pwdUpdated') : emailChanged ? L('emailUpdated') : L('nameUpdated');
        successEl.style.display = 'block';
    } catch (e) {
        console.error('更新个人资料失败:', e);
        errorEl.textContent = L('errorMessage');
        errorEl.style.display = 'block';
        return;
    }
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    var _ne2 = document.getElementById('newEmail'); if (_ne2) _ne2.value = '';
}

// ============================================================
// Developing Modal
// ============================================================
function openDevelopingModal() {
    const modal = document.getElementById('developingModal');
    modal.style.display = 'flex';
    modal.classList.add('show');
}

function closeDevelopingModal() {
    const modal = document.getElementById('developingModal');
    modal.style.display = 'none';
    modal.classList.remove('show');
}

// ============================================================
// RENDER EXAMS - 从数据库读取
// ============================================================
async function renderExams() {
    const container = document.getElementById('examsContainer');
    if (!container) return;
    try {
        if (typeof window.supabaseAuth.getFrenchExams !== 'function') {
            console.error('❌ getFrenchExams 不是函数');
            container.innerHTML = `<div class="empty-state"><i class="fas fa-exclamation-triangle"></i> <p>${L('examConfigError')}</p></div>`;
            return;
        }

        const exams = await window.supabaseAuth.getFrenchExams();

        if (!exams || exams.length === 0) {
            container.innerHTML = `<div class="empty-state"><i class="fas fa-info-circle"></i> <p>${L('examEmpty')}</p></div>`;
            return;
        }

        container.innerHTML = exams.map(exam => `
            <div class="exam-card ${exam.is_locked ? 'featured' : ''}">
                ${exam.is_locked ? `<div class="featured-badge">${L('examAdvanced')}</div>` : ''}
                <div class="exam-icon"><i class="fas ${exam.icon || 'fa-certificate'}"></i></div>
                <h3>${exam.name}</h3>
                <div class="exam-level">${exam.level || ''}</div>
                <p>${exam.description || ''}</p>
                <div class="exam-details">
                    <span><i class="fas fa-clock"></i> ${exam.duration || '-'}</span>
                    <span><i class="fas fa-euro-sign"></i> ${exam.price || '-'}</span>
                    <span><i class="fas fa-globe"></i> ${exam.validity || '-'}</span>
                </div>
                <div class="exam-access">
                    <span class="access-tag ${exam.is_locked ? 'locked' : 'free'}">
                        ${exam.is_locked ? L('examLocked') : L('examFree')}
                    </span>
                    <a href="#" class="exam-btn ${exam.is_locked ? 'locked-btn' : ''}" 
                       onclick="handleExamClick(event, '${exam.id}')">
                        ${exam.is_locked ? L('examLockedBtn') : L('examMoreBtn')}
                    </a>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('加载考试失败:', error);
        container.innerHTML = `<div class="empty-state"><i class="fas fa-exclamation-triangle"></i> <p>${L('examLoadError')}</p></div>`;
    }
}

// ============================================================
// 考试点击处理
// ============================================================
function handleExamClick(event, examId) {
    event.preventDefault();
    const user = getCurrentUser();

    if (!user) {
        showToast(dict[currentLang].loginRequired, 'warning');
        openLoginModal();
        return;
    }
    if (!hasFrancaisAccess(user) && !(user.role === 'teacher' && !user.modules)) {
        showToast(L('noAccessMessage'), 'warning');
        return;
    }

    openDevelopingModal();
}

// ============================================================
// RENDER COURS
// ============================================================
function renderCourses() {
    const container = document.getElementById('coursesContainer');
    if (!container) return;

    const courseItems = [
        { icon: 'fa-seedling', title: dict[currentLang].course1Title, level: 'A1 · A2', desc: dict[currentLang].course1Desc, duration: dict[currentLang].course1Duration, group: dict[currentLang].course1Group },
        { icon: 'fa-rocket', title: dict[currentLang].course2Title, level: 'B1 · B2', desc: dict[currentLang].course2Desc, duration: dict[currentLang].course2Duration, group: dict[currentLang].course2Group },
        { icon: 'fa-crown', title: dict[currentLang].course3Title, level: 'C1 · C2', desc: dict[currentLang].course3Desc, duration: dict[currentLang].course3Duration, group: dict[currentLang].course3Group },
        { icon: 'fa-handshake', title: dict[currentLang].course4Title, level: 'B2 · C1', desc: dict[currentLang].course4Desc, duration: dict[currentLang].course4Duration, group: dict[currentLang].course4Group }
    ];

    container.innerHTML = courseItems.map((item, index) => `
        <div class="course-card ${index === 1 ? 'featured' : ''}" onclick="handleCourseClick(event)">
            <div class="course-icon"><i class="fas ${item.icon}"></i></div>
            <h3>${item.title}</h3>
            <div class="course-level">${item.level}</div>
            <p>${item.desc}</p>
            <div class="course-meta">
                <span><i class="fas fa-clock"></i> ${item.duration}</span>
                <span><i class="fas fa-users"></i> ${item.group}</span>
            </div>
            <span class="click-hint">
                <i class="fas fa-arrow-right"></i> ${dict[currentLang].clickToDiscover}
            </span>
        </div>
    `).join('');
}

// ============================================================
// 课程点击处理
// ============================================================
function handleCourseClick(event) {
    const user = getCurrentUser();

    if (!user) {
        showToast(dict[currentLang].loginRequired, 'warning');
        openLoginModal();
        return;
    }

    openDevelopingModal();
}

// ============================================================
// RENDER RESSOURCES - 5大技能
// ============================================================
function renderRessources() {
    const container = document.getElementById('resourcesContainer');
    if (!container) return;

    const resourceItems = [
        { icon: 'fa-headphones', title: L('res1Title'), desc: dict[currentLang].res1Desc, type: 'listening' },
        { icon: 'fa-book', title: L('res2Title'), desc: dict[currentLang].res2Desc, type: 'grammar' },
        { icon: 'fa-eye', title: L('res3Title'), desc: dict[currentLang].res3Desc, type: 'reading' },
        { icon: 'fa-pen-fancy', title: L('res4Title'), desc: dict[currentLang].res4Desc, type: 'writing' },
        { icon: 'fa-comments', title: L('res5Title'), desc: dict[currentLang].res5Desc, type: 'speaking' },
        { icon: 'fa-flag-checkered', title: dict[currentLang].res6Title, desc: dict[currentLang].res6Desc, type: 'mock' }
    ];

    container.innerHTML = resourceItems.map(item => `
        <div class="resource-card" onclick="handleResourceClick(event, '${item.type}')">
            <div class="icon-wrapper">
                <i class="fas ${item.icon}"></i>
            </div>
            <h3>${item.title}</h3>
            <div class="card-desc">${item.desc}</div>
            <span class="click-hint">
                <i class="fas fa-arrow-right"></i> ${dict[currentLang].clickToDiscover}
            </span>
        </div>
    `).join('');
}

// ============================================================
// 资源点击处理 - 带 token 跳转
// ============================================================
function handleResourceClick(event, type) {
    const user = getCurrentUser();

    if (!user) {
        showToast(dict[currentLang].loginRequired, 'warning');
        openLoginModal();
        return;
    }

    const tokenData = {
        userId: user.userId || user.id,
        name: user.name,
        role: user.role,
        type: user.type || 'n',
        modules: user.modules || [],
        expiry: user.expiry || user.timer,
        timestamp: Date.now()
    };
    const token = btoa(encodeURIComponent(JSON.stringify(tokenData)));

    if (type === 'writing') {
        window.location.href = `/ecriture/?token=${token}`;
    } else if (type === 'grammar') {
        window.location.href = `/grammaire/?token=${token}`;
    } else if (type === 'reading') {
        window.location.href = `/lecture/?token=${token}`;
    } else if (type === 'listening') {
        window.location.href = `/ecoute/?token=${token}`;
    }else if (type === 'speaking') {
    window.location.href = `/tcf-oral/?token=${token}`;
    } else if (type === 'mock') {
        window.location.href = `/examen/?token=${token}`;
    } else {
        window.location.href = `/developpement/?token=${token}&type=${type}`;
    }
}

// ============================================================
// 🔥 学生评价（只显示法语课）
// ============================================================
let allFeedbacks = [];
let feedbackDisplayCount = 5;
const FEEDBACK_INCREMENT = 5;

async function loadFeedbacks() {
    const listContainer = document.getElementById('feedbackList');
    if (!listContainer) return;

    try {
        const supabase = window.supabaseAuth.getSupabaseClient();

        // 🔥 只查法语课评价
        const francaisExamTypes = ['delf', 'dalf', 'tcf', 'tcf_irn'];

        const { data, error } = await supabase
            .from('student_feedback')
            .select('*')
            .eq('is_public', true)
            .in('exam_type', francaisExamTypes)
            .order('created_at', { ascending: false });

        if (error) throw error;

        allFeedbacks = data || [];
        feedbackDisplayCount = 5;
        renderFeedbacks();

    } catch (error) {
        console.error('加载评价失败:', error);
        listContainer.innerHTML = `
            <div class="feedback-empty">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>${L('feedbackEmptyTitle')}</h3>
                <p>${L('feedbackEmptyText')}</p>
            </div>
        `;
    }
}

function renderFeedbacks() {
    const listContainer = document.getElementById('feedbackList');
    const loadMoreBtn = document.getElementById('loadMoreFeedbackBtn');
    if (!listContainer) return;

    const displayFeedbacks = allFeedbacks.slice(0, feedbackDisplayCount);

    if (displayFeedbacks.length === 0) {
        listContainer.innerHTML = `
            <div class="feedback-empty">
                <i class="fas fa-star"></i>
                <h3>${L('feedbackEmptyTitle')}</h3>
                <p>${L('feedbackEmptyText')}</p>
            </div>
        `;
        if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        return;
    }

    let html = '';
    displayFeedbacks.forEach(fb => {
        const avg = fb.total_score || 0;
        const starsHtml = renderPreciseStars(avg);

        const examMap = {
            'delf': '📝 DELF',
            'dalf': '📝 DALF',
            'tcf': '📝 TCF',
            'tcf_irn': '📝 TCF IRN'
        };
        const examLabel = examMap[fb.exam_type] || fb.exam_type || '';

        const displayName = fb.is_public ? fb.student_name : L('feedbackAnonymous');
        const isAnonymous = !fb.is_public;

        html += `
            <div class="feedback-card">
                <div class="feedback-card-header">
                    <div class="feedback-card-name">
                        ${escapeHtml(displayName)}
                        ${isAnonymous ? `<span class="badge-anonymous">${L('feedbackAnonymous')}</span>` : ''}
                    </div>
                    <div class="feedback-card-score">
                        <span class="total">${avg.toFixed(1)}</span>
                        <span class="stars">${starsHtml}</span>
                    </div>
                </div>
                <div class="feedback-card-meta">
                    ${examLabel ? `<span class="badge-exam">${examLabel}</span>` : ''}
                    ${fb.exam_score !== null && fb.exam_score !== undefined ? `<span>📝 ${L('feedbackScore')}: ${fb.exam_score}/40</span>` : ''}
                    <span>📅 ${new Date(fb.created_at).toLocaleDateString(dateLocale())}</span>
                </div>
                ${fb.comment ? `
                    <div class="feedback-card-comment">
                        <i class="fas fa-quote-left"></i>
                        ${escapeHtml(fb.comment)}
                    </div>
                ` : ''}
            </div>
        `;
    });

    listContainer.innerHTML = html;

    if (loadMoreBtn) {
        if (feedbackDisplayCount < allFeedbacks.length) {
            loadMoreBtn.style.display = 'inline-flex';
            const span = loadMoreBtn.querySelector('span');
            if (span) {
                span.textContent = L('loadMoreText');
            }
        } else {
            loadMoreBtn.style.display = 'none';
        }
    }
}

function renderPreciseStars(score) {
    const clamped = Math.max(0, Math.min(5, score));
    const fullStars = Math.floor(clamped);
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '★';
    for (let i = fullStars; i < 5; i++) html += '☆';
    return html;
}

function loadMoreFeedback() {
    feedbackDisplayCount += FEEDBACK_INCREMENT;
    renderFeedbacks();
}

// ============================================================
// RENDER ALL SECTIONS
// ============================================================
function renderAllSections() {
    renderExams();
    renderCourses();
    renderRessources();
}

// ============================================================
// 关闭模态框（点击外部）
// ============================================================
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
            if (this.id === 'developingModal') {
                this.style.display = 'none';
            }
        }
    });
});

// ============================================================
// 关闭用户下拉菜单（点击外部）
// ============================================================
document.addEventListener('click', function(e) {
    const userInfo = document.querySelector('.user-info');
    const dropdown = document.getElementById('userDropdown');
    if (userInfo && !userInfo.contains(e.target)) {
        dropdown.classList.remove('show');
    }
});

// ============================================================
// 导航高亮
// ============================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not([href*="index"])');

window.addEventListener('scroll', () => {
    let current = '';
    const navHeight = document.querySelector('.main-nav').offsetHeight;
    const offset = navHeight + 50;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - offset;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================================
// 初始化
// ============================================================
// ============================================
// HAMBURGER MENU (mobile drawer, <=768px)
// Same pattern as index_script.js initHamburger()
// ============================================
function initHamburger() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (!hamburgerBtn || !navLinks) return;

    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        navLinks.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        document.body.classList.remove('menu-open');
    }

    hamburgerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const willOpen = !navLinks.classList.contains('active');
        hamburgerBtn.classList.toggle('active', willOpen);
        navLinks.classList.toggle('active', willOpen);
        hamburgerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        document.body.style.overflow = willOpen ? 'hidden' : '';
        document.body.classList.toggle('menu-open', willOpen);
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) closeMenu();
        });
    });

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 &&
            navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            !hamburgerBtn.contains(e.target)) {
            closeMenu();
        }
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) closeMenu();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // 汉堡先绑：语言切换 / 登录检查 / 渲染抛错也不能让汉堡失效
    try { initHamburger(); } catch (e) { if (window.console) console.error('[francais] initHamburger failed:', e); }
    try { switchLanguage(currentLang); } catch (e) { if (window.console) console.error('[francais] switchLanguage failed:', e); }
    try { checkAuth(); } catch (e) { if (window.console) console.error('[francais] checkAuth failed:', e); }
    try { renderAllSections(); } catch (e) { if (window.console) console.error('[francais] renderAllSections failed:', e); }
    try { loadFeedbacks(); } catch (e) { if (window.console) console.error('[francais] loadFeedbacks failed:', e); }
});

// ============================================================
// 暴露函数给 HTML
// ============================================================
window.switchLanguage = switchLanguage;
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
window.handleLogin = handleLogin;
window.logout = logout;
window.toggleUserMenu = toggleUserMenu;
window.showProfileModal = showProfileModal;
window.closeProfileModal = closeProfileModal;
window.updateProfile = updateProfile;
window.showToast = showToast;
window.openDevelopingModal = openDevelopingModal;
window.closeDevelopingModal = closeDevelopingModal;
window.handleExamClick = handleExamClick;
window.handleCourseClick = handleCourseClick;
window.handleResourceClick = handleResourceClick;
window.getCurrentUser = getCurrentUser;
window.loadMoreFeedback = loadMoreFeedback;
window.loadFeedbacks = loadFeedbacks;