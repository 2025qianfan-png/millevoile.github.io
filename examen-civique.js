// ==================== 自动登出功能变量 ====================
let inactivityTimer;
const INACTIVITY_LIMIT = 30 * 60 * 1000;
const CHECK_INTERVAL = 60 * 1000;
let lastActivityTime = Date.now();
let pageCloseDetected = false;

// ==================== 重置计时器 ====================
function resetInactivityTimer() {
    if (!isAuthenticated()) return;
    lastActivityTime = Date.now();
    if (inactivityTimer) {
        clearTimeout(inactivityTimer);
    }
    inactivityTimer = setTimeout(() => {
        handleAutoLogout('inactivity');
    }, INACTIVITY_LIMIT);
}

// ==================== 处理自动登出 ====================
function handleAutoLogout(reason = 'inactivity') {
    if (!isAuthenticated()) return;
    const messages = {
        inactivity: currentLang === 'fr' 
            ? 'Vous avez été déconnecté pour cause d\'inactivité (30 minutes).' 
            : currentLang === 'zh' ? '您因30分钟无操作已被登出。' : 'You have been logged out after 30 minutes of inactivity.',
        pageClose: currentLang === 'fr' 
            ? 'Session expirée. Veuillez vous reconnecter.' 
            : currentLang === 'zh' ? '会话已过期，请重新登录。' : 'Session expired. Please log in again.'
    };
    sessionStorage.removeItem('currentUser');
    const loginLink = document.getElementById('navLogin');
    const userInfo = document.getElementById('userInfo');
    if (loginLink) loginLink.style.display = 'inline-block';
    if (userInfo) userInfo.style.display = 'none';
    disableProtectedLinks();
    showToast(
        currentLang === 'fr' ? 'Déconnexion automatique' : currentLang === 'zh' ? '自动登出' : 'Automatic logout',
        messages[reason],
        'warning'
    );
    closeLoginModal();
    closeProfileModal();
}

// ==================== 监听用户活动 ====================
function initActivityTracking() {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(event => {
        document.addEventListener(event, () => {
            if (isAuthenticated()) {
                resetInactivityTimer();
            }
        });
    });
    if (isAuthenticated()) {
        resetInactivityTimer();
    }
}

// ==================== 检测页面关闭 ====================
function initPageCloseDetection() {
    window.addEventListener('beforeunload', function() {
        if (isAuthenticated()) {
            pageCloseDetected = true;
        }
    });
    document.addEventListener('visibilitychange', function() {
        if (document.visibilityState === 'hidden' && isAuthenticated()) {
            lastActivityTime = Date.now();
        } else if (document.visibilityState === 'visible' && isAuthenticated()) {
            const timeAway = Date.now() - lastActivityTime;
            if (timeAway > INACTIVITY_LIMIT) {
                handleAutoLogout('inactivity');
            } else {
                resetInactivityTimer();
            }
        }
    });
    setInterval(() => {
        if (isAuthenticated()) {
            const timeSinceActivity = Date.now() - lastActivityTime;
            if (timeSinceActivity > INACTIVITY_LIMIT) {
                handleAutoLogout('inactivity');
            }
        }
    }, CHECK_INTERVAL);
}

// ==================== 验证学生登录 ====================
async function validateStudent(name, password) {
    return await window.supabaseAuth.validateUser(name, password);
}

// ==================== 更新学生密码 ====================
async function updateStudentPassword(userId, currentPassword, newPassword) {
    try {
        // Comme à la connexion : on ignore les espaces invisibles du clavier /
        // de la saisie automatique (iPad), le mot de passe reste sensible à la casse.
        currentPassword = (currentPassword == null ? '' : String(currentPassword)).trim();
        newPassword = (newPassword == null ? '' : String(newPassword)).trim();
        const supabase = window.supabaseAuth.getSupabaseClient();
        const { data: user, error: fetchError } = await supabase
            .from('users')
            .select('password')
            .eq('id', userId)
            .single();
        if (fetchError || !user) {
            return { success: false, message: currentLang === 'fr' ? 'Utilisateur non trouvé' : currentLang === 'zh' ? '找不到该用户' : 'User not found' };
        }
        if ((user.password == null ? '' : String(user.password)).trim() !== currentPassword) {
            return { success: false, message: (translations[currentLang] || translations.fr).currentPasswordError };
        }
        const { data, error } = await supabase
            .from('users')
            .update({ password: newPassword })
            .eq('id', userId)
            .select()
            .single();
        if (error) {
            return { success: false, message: currentLang === 'fr' ? 'Erreur lors de la mise à jour' : currentLang === 'zh' ? '更新时出错' : 'Error during update' };
        }
        return { success: true, data };
    } catch (error) {
        return { success: false, message: currentLang === 'fr' ? 'Erreur de connexion' : currentLang === 'zh' ? '连接错误' : 'Connection error' };
    }
}

// ==================== 【新增】更新学生邮箱 ====================
async function updateStudentEmailWrapper(userId, currentPassword, newEmail) {
    try {
        const result = await window.supabaseAuth.updateStudentEmail(userId, currentPassword, newEmail);
        // updateStudentEmail renvoie ses messages en français uniquement :
        // on les traduit ici pour que la modale suive la langue courante.
        if (!result.success && result.message) {
            const t = translations[currentLang] || translations.fr;
            const map = {
                'Utilisateur non trouvé': currentLang === 'fr' ? 'Utilisateur non trouvé' : currentLang === 'zh' ? '找不到该用户' : 'User not found',
                'Mot de passe actuel incorrect': t.currentPasswordError,
                'Cet email est déjà utilisé': t.emailTakenError,
                'Erreur lors de la mise à jour': currentLang === 'fr' ? 'Erreur lors de la mise à jour' : currentLang === 'zh' ? '更新时出错' : 'Error during update',
                'Erreur de connexion': currentLang === 'fr' ? 'Erreur de connexion' : currentLang === 'zh' ? '连接错误' : 'Connection error'
            };
            if (map[result.message]) result.message = map[result.message];
        }
        return result;
    } catch (error) {
        console.error('更新邮箱失败:', error);
        return { success: false, message: currentLang === 'fr' ? 'Erreur de connexion' : currentLang === 'zh' ? '连接错误' : 'Connection error' };
    }
}

// ==================== 检查访问权限 ====================
function checkAccess(student, category) {
    category = category || 'civique';
    if (!student) return { valid: false, daysLeft: 0 };
    const timerField = category === 'francais' ? 'french_timer' : 'timer';
    const timer = student[timerField];
    if (!timer) {
        return { valid: true, daysLeft: -1 };
    }
    const expiryDate = new Date(timer);
    const currentDate = new Date();
    if (expiryDate < currentDate) {
        return { valid: false, daysLeft: 0 };
    } else {
        const timeDiff = expiryDate - currentDate;
        const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
        return { valid: true, daysLeft: daysLeft };
    }
}

// ==================== 工具函数 ====================
function escapeHtml(s) {
    if (!s) return '';
    return s.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// ==================== 变量 ====================
let currentLang = (function () {
    try {
        if (window.MVLang) return MVLang.get();
        const saved = localStorage.getItem('siteLang');
        if (saved === 'fr' || saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return ((navigator.language || '').toLowerCase().indexOf('zh') === 0) ? 'zh' : 'fr';
})();
let deferredPrompt;
let isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
let isAndroid = /Android/.test(navigator.userAgent);
let isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

// ==================== 教学评价变量 ====================
let allFeedbacks = [];
let feedbackDisplayCount = 5;
const FEEDBACK_INCREMENT = 5;

// ==================== Toast 通知 ====================
function showToast(title, message, type = 'warning') {
    const container = document.getElementById('toastContainer');
    const toastId = 'toast_' + Date.now();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.id = toastId;
    let iconClass = 'fa-exclamation-circle';
    if (type === 'success') iconClass = 'fa-check-circle';
    if (type === 'error') iconClass = 'fa-times-circle';
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${iconClass}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${escapeHtml(title)}</div>
            <div class="toast-message">${escapeHtml(message)}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        const toastElement = document.getElementById(toastId);
        if (toastElement) toastElement.remove();
    }, 3000);
}

// ==================== 翻译 ====================
const translations = {
    fr: {
        mainTitle: "Examen Civique Français",
        mainSubtitle: "Association Mille Voiles - Préparation à l'examen civique obligatoire 2026",
        logoText: "Mille Voiles",
        adminSpace: "Administration",
        teacherSpace: "Espace intervenant",
        studentSpace: "Espace étudiant",
        footerWechat: "WeChat: qfparis",
        navHome: "Accueil",
        navTests: "Tests en ligne",
        navThemes: "Thématiques",
        navSituation: "Mises en situation",
        navPolicy: "Nouvelle politique",
        navFAQ: "FAQ",
        navContact: "Contact",
        navLoginText: "Connexion",
        navAdminText: "Administration",
        profileMenuItem: "Mon profil",
        learningProgressMenuItem: "📊 Mon apprentissage",
        logoutMenuItem: "Déconnexion",
        homePageText: "Accueil",
        heroTitle: "Préparez-vous à l'examen civique 2026",
        heroText: "Depuis le 1er janvier 2026, tous les étrangers souhaitant obtenir une carte de séjour pluriannuelle, une carte de résident ou la naturalisation française doivent réussir un examen civique. Préparez-vous dès maintenant avec nos tests en ligne.",
        heroBtn: "Commencer maintenant",
        heroBtn2: "Voir les formations",
        testsTitle: "Choisissez votre test",
        testsSubtitle: "Trois options adaptées à vos besoins : test gratuit, test officiel ou test complet pour nos étudiants",
        freeTestTitle: "Test Gratuit",
        freeTestPrice: "GRATUIT",
        freeTestDesc: "Évaluation de niveau",
        feature1: "20 questions adaptatives",
        feature2: "Durée : 20 minutes",
        feature3: "Correction immédiate",
        feature4: "Recommandation de cours",
        feature5: "Sans engagement",
        passwordInfoFree: '<i class="fas fa-key"></i> <strong>Accès protégé :</strong> Pour obtenir le mot de passe, contactez-nous à <a href="mailto:2025qianfan@gmail.com">2025qianfan@gmail.com</a>',
        freeTestBtn: '<i class="fas fa-play-circle"></i> Commencer le test',
        annalesTestTitle: "Test officiel",
        annalesTestPrice: "ACCÈS LIMITÉ",
        annalesTestDesc: "Sujets d'examen réels",
        annalesFeature1: "40 questions officielles",
        annalesFeature2: "Correction immédiate",
        annalesFeature3: "Explications détaillées",
        annalesFeature4: "Statistiques de réussite",
        annalesFeature5: "Renouvelé mensuellement",
        passwordInfoAnnales: '<i class="fas fa-key"></i> <strong>Accès protégé :</strong> Mot de passe disponible après inscription (contactez-nous)',
        annalesTestBtnText: '<i class="fas fa-play-circle"></i> Commencer le test',
        studentTestTitle: "Test Étudiant",
        studentTestPrice: "ACCÈS LIMITÉ",
        studentTestDesc: "Pour nos étudiants inscrits",
        feature6: "40 questions conformes",
        feature7: "Durée : 45 minutes",
        feature8: "Simulation réelle",
        feature9: "2000 questions de type examen",
        feature10: "Révision des erreurs",
        passwordInfoStudent: '<i class="fas fa-lock"></i> <strong>Accès réservé :</strong> Mot de passe fourni après inscription aux cours de l\'association',
        studentTestBtnText: '<i class="fas fa-play-circle"></i> Commencer le test',
        themesTitle: "Thématiques de l'examen",
        themesSubtitle: "Les 5 thématiques principales que vous devrez maîtriser pour réussir l'examen civique",
        theme1: "Principes et valeurs",
        theme1Desc: "La devise et les symboles de la République, la laïcité, les valeurs fondamentales de la France.",
        theme2: "Institutions",
        theme2Desc: "Organisation de la République française, l'Union européenne et ses institutions politiques.",
        theme3: "Droits et devoirs",
        theme3Desc: "Les droits fondamentaux, les obligations et devoirs des personnes résidant en France.",
        theme4: "Culture française",
        theme4Desc: "L'Histoire, la géographie et la culture françaises, patrimoine culturel national.",
        theme5: "Vie sociale",
        theme5Desc: "L'autorité parentale, système éducatif, travail en France et services publics.",
        link1Text: "En savoir plus",
        link2Text: "En savoir plus",
        link3Text: "En savoir plus",
        link4Text: "En savoir plus",
        link5Text: "En savoir plus",
        articleTitle: "Un nouvel examen civique pour les étrangers souhaitant s'installer en France",
        articleDate: "Publié le 18 décembre 2025",
        articleSource: "Service Public / Direction de l'information légale et administrative (Premier ministre)",
        imageCaption: "Examen civique - Nouvelle exigence pour les étrangers souhaitant s'installer en France",
        imageCitation: "Crédit: LP/ Jean-Baptiste Quentin",
        introPara: "Pour obtenir une carte de séjour pluriannuelle, une carte de résident ou la naturalisation française, les étrangers doivent avoir réussi un examen civique depuis le 1er janvier 2026. Ce test vise notamment à évaluer leur connaissance des principes et valeurs de la République, ainsi que des droits et devoirs des personnes résidant en France.",
        section1Title: "Contexte légal",
        section1Text1: "La loi du 26 janvier 2024 pour contrôler l'immigration, améliorer l'intégration a notamment créé un examen civique.",
        section1Text2: "Cette épreuve, d'une durée de 45 minutes maximum et réalisée sur support numérique, se présente sous la forme d'un questionnaire à choix multiples (QCM) comprenant 40 questions (28 questions de connaissances générales et 12 questions de mises en situation) ; à chaque fois, une seule réponse est correcte parmi les 4 options proposées. Pour valider l'examen, il faut avoir obtenu au moins 32 bonnes réponses (soit 80 % de réussite).",
        section2Title: "Qui est concerné ?",
        section2Text1: "Depuis le 1er janvier 2026, la réussite à cet examen est obligatoire pour :",
        highlight1Title: "Obligations depuis le 1er janvier 2026 :",
        obligation1: "• Obtenir la naturalisation française",
        obligation2: "• Acquérir un titre de séjour pluriannuel (carte de séjour pluriannuelle ou carte de résident), si vous êtes un ressortissant d'un pays non-membre de l'Union européenne",
        highlight2Title: "Exceptions :",
        exception1: "• Vous n'aurez pas à passer l'examen civique si vous demandez le renouvellement de votre carte de séjour pluriannuelle ou de votre carte de résident",
        exception2: "• Vous n'êtes pas concerné par cet examen si vous êtes bénéficiaire d'une protection internationale, notamment",
        section3Title: "Quand passer l'examen civique ?",
        section3Text1: "L'examen civique devra être passé avant le dépôt de la demande de titre de séjour ou de naturalisation.",
        section3Text2: "Pour les personnes souhaitant obtenir un titre de séjour pluriannuel, l'examen interviendra obligatoirement en conclusion d'une formation civique (d'une durée de 24 heures, réparties sur 4 jours). Actuellement, cette formation est suivie par les étrangers après l'obtention de leur titre de séjour, dans le cadre de leur contrat d'intégration républicaine. Depuis le 1er janvier 2026, ils doivent donc suivre cette formation avant l'obtention de leur titre de séjour.",
        highlight3Title: "Important :",
        highlight3Text: "L'attestation de réussite à l'examen civique n'aura pas une durée de validité limitée.",
        section4Title: "Thématiques de l'examen",
        section4Text: "Chaque QCM composant l'examen civique comprendra des questions sur les 5 thématiques étudiées lors de la formation civique :",
        resourceText: "Vous pouvez trouver des fiches pour préparer l'examen civique, et prendre connaissance des centres agréés au sein desquels il est possible de passer l'examen sur le site formation-civique.interieur.gouv.fr.",
        faqTitle: "Questions fréquentes",
        faqSubtitle: "Trouvez rapidement des réponses à vos questions sur le nouvel examen civique",
        faq1Q: "Qui doit passer l'examen civique ?",
        faq2Q: "Combien de questions dans l'examen officiel ?",
        faq3Q: "L'examen civique remplace-t-il le test de langue ?",
        loginModalTitle: "Connexion Élève",
        nameLabel: "Identifiant",
        passwordLabel: "Mot de passe",
        loginBtnText: "Se connecter",
        loginNamePh: "Entrez votre identifiant",
        loginPasswordPh: "Entrez votre mot de passe",
        articleAlt: "Examen civique en France",
        loginHelp: "Contactez l'association si vous n'avez pas de compte",
        preRegisterLink: "Pas encore de compte ? Pré-inscrivez-vous en ligne",
        errorMessage: "Identifiant ou mot de passe incorrect",
        noAccessMessage: "Ce compte n'a pas accès à l'examen civique. Veuillez vous connecter depuis la page de français.",
        profileModalTitle: "Mon Profil",
        infoSectionTitle: "Informations du compte",
        editSectionTitle: "Modifier mes informations",
        typeLabel: "Type",
        expiryLabel: "Accès jusqu'au",
        usernameLabel: "Identifiant",
        firstNameLabel: "Prénom",
        lastNameLabel: "Nom",
        nameUpdated: "Prénom et nom mis à jour",
        currentEmailLabel: "Email actuel",
        currentPasswordLabel: "Mot de passe actuel",
        newEmailLabel: "Nouvel email",
        newPasswordLabel: "Nouveau mot de passe",
        confirmPasswordLabel: "Confirmer le mot de passe",
        newEmailHelp: "Laissez vide pour ne pas modifier",
        newPasswordHelp: "Minimum 6 caractères - Laissez vide pour ne pas modifier",
        updateBtnText: "Mettre à jour",
        cancelBtnText: "Annuler",
        profileSuccessMessage: "Informations mises à jour avec succès",
        passwordMismatch: "Les mots de passe ne correspondent pas",
        currentPasswordError: "Mot de passe actuel incorrect",
        emailTakenError: "Cet email est déjà utilisé",
        passwordUpdated: "Mot de passe mis à jour",
        emailUpdated: "Email mis à jour",
        loginRequired: "Connexion requise",
        loginRequiredMessage: "Veuillez vous connecter pour accéder à cette ressource",
        footerAbout: "À propos",
        footerAboutText: "L'association Mille Voiles accompagne les communautés chinoises en France dans leurs démarches d'intégration, d'apprentissage du français et de préparation aux examens officiels.",
        footerLinks: "Liens rapides",
        footerLink1: "Accueil",
        footerLink2: "Tests en ligne",
        footerLink3: "Thématiques",
        footerLink4: "Nouvelle politique",
        footerLink5: "FAQ",
        footerLink6: "Administration",
        footerContact: "Contact",
        footerEmail: "2025qianfan@gmail.com",
        footerAddress: "Association enregistrée à Paris",
        footerCopyright: "© 2026 Association Mille Voiles - Tous droits réservés.",
        courseTitle: "📚 Nos formations civiques",
        courseSubtitle: "Des cursus adaptés à votre niveau et vos besoins",
        course1Title: "📘 Initiation",
        course1Duration: "8 séances · 16 heures",
        course1Group: "Groupe 4-8 pers.",
        course1Desc: "Cours complet couvrant toutes les bases de l'examen civique. Idéal pour les débutants ou ceux qui découvrent l'examen pour la première fois.",
        course1Feature1: "Système français et valeurs",
        course1Feature2: "Constitution et institutions",
        course1Feature3: "Droits et devoirs des citoyens",
        course1Feature4: "Culture et histoire de France",
        course1Feature5: "Vie sociale et services publics",
        course1Btn: "En savoir plus",
        course2Title: "📘 Perfectionnement",
        course2Duration: "4 séances · 8 heures",
        course2Group: "Groupe 4-8 pers.",
        course2Desc: "Renforcez vos connaissances, approfondissez les points clés et surmontez les difficultés spécifiques de l'examen.",
        course2Feature1: "Analyse approfondie des sujets clés",
        course2Feature2: "Entraînement avec des sujets réels",
        course2Feature3: "Techniques de réponse",
        course2Feature4: "Renforcement des points faibles",
        course2Feature5: "Simulations d'examen",
        course2Btn: "En savoir plus",
        course3Title: "📘 Expertise",
        course3Duration: "2 séances · 4 heures",
        course3Group: "Groupe 2-6 pers.",
        course3Desc: "Synthèse des connaissances, sessions intensives et préparation finale avant l'examen.",
        course3Feature1: "Synthèse des sujets et pronostics",
        course3Feature2: "Analyse des erreurs fréquentes",
        course3Feature3: "Tests en temps limité",
        course3Feature4: "Accompagnement personnalisé",
        course3Feature5: "Conseils de préparation mentale",
        course3Btn: "En savoir plus",
        course1Level: "Débutant",
        course2Level: "Intermédiaire",
        course3Level: "Avancé",
        course1Badge: "⭐ Populaire",
        situationBadge: "⭐ Nouveau",
        statStudentLabel: "👨‍🎓 Élèves",
        statSuccessLabel: "✅ Taux de réussite (1er passage)",
        fbAvgLabelStat: "⭐ Évaluations",
        installBtnText: "Installer l'app",
        installGuideTitle: "Installer l'application",
        iosStep1: "Ouvrez Safari",
        iosStep1Desc: "Accédez à cette page via Safari sur votre iPhone",
        iosStep2: "Cliquez sur \"Partager\"",
        iosStep2Desc: "Appuyez sur l'icône <i class='fas fa-share'></i> en bas de l'écran",
        iosStep3: "Ajouter à l'écran d'accueil",
        iosStep3Desc: "Faites défiler et sélectionnez \"Sur l'écran d'accueil\"",
        iosStep4: "Confirmer l'installation",
        iosStep4Desc: "Appuyez sur \"Ajouter\" en haut à droite",
        androidStep1: "Ouvrez Chrome",
        androidStep1Desc: "Accédez à cette page via Chrome sur votre Android",
        androidStep2: "Menu des options",
        androidStep2Desc: "Appuyez sur les trois points <i class='fas fa-ellipsis-v'></i> en haut à droite",
        androidStep3: "Installer l'app",
        androidStep3Desc: "Sélectionnez \"Ajouter à l'écran d'accueil\" ou \"Installer l'application\"",
        androidStep4: "Confirmer",
        androidStep4Desc: "Appuyez sur \"Installer\" pour confirmer",
        closeGuideBtn: "Fermer",
        installPwaBtn: "Installer maintenant",
        offlineText: "Mode hors ligne - Vous pouvez continuer à utiliser l'application",
        situationTitle: "🎯 Mises en situation",
        situationSubtitle: "Entraînez-vous avec des questions pratiques basées sur des scénarios réels de la vie quotidienne en France",
        situationCardTitle: "Mises en situation",
        situationCardDesc: "20 questions basées sur des scénarios de la vie quotidienne pour tester votre compréhension des valeurs républicaines, des droits et des devoirs en France.",
        situationFeature1: "20 questions de mise en situation",
        situationFeature2: "Scénarios réalistes de la vie quotidienne",
        situationFeature3: "Correction immédiate avec explications",
        situationFeature4: "Pas de limite de temps",
        situationFeature5: "Seuil de réussite : 16/20 (80%)",
        situationPasswordInfo: '<i class="fas fa-key"></i> <strong>Accès protégé :</strong> Mot de passe disponible après inscription',
        situationBtnText: "Commencer le test",
        situationInfo1Title: "20 questions",
        situationInfo1Desc: "Questions basées sur des scénarios réels",
        situationInfo2Title: "Tous niveaux",
        situationInfo2Desc: "Adapté aux débutants comme aux avancés",
        situationInfo3Title: "Suivi des progrès",
        situationInfo3Desc: "Historique de vos résultats et erreurs",
        preRegisterTitle: "📝 Prêt à commencer ?",
        preRegisterDesc: "Inscrivez-vous dès maintenant pour réserver votre place dans nos formations civiques et bénéficier d'un suivi personnalisé.",
        preRegisterBtnText: "Je m'inscris maintenant",
        footerSituationLink: "Mises en situation",
        feedbackTitle: "⭐ Avis des étudiants",
        feedbackCountLabel: "avis",
        loadMoreText: "Voir plus d'avis",
        feedbackEmptyTitle: "Aucun avis",
        feedbackEmptyText: "Soyez le premier à laisser un avis !",
        feedbackAnonymous: "Anonyme",
        feedbackExamType: "Examen",
        feedbackShowcaseTitle: "⭐ Avis des étudiants",
        feedbackShowcaseSubtitle: "Ce que nos étudiants pensent de nos formations",
        feedbackScore: "Score",
        videoTitle: "🎬 Découvrez l'examen civique en vidéo",
        videoSubtitle: "Découvrez l'examen civique en vidéo et familiarisez-vous avec son contenu"
    },
    zh: {
        feedbackShowcaseTitle: "⭐ 学生评价",
        feedbackShowcaseSubtitle: "我们的学生怎么说",
        mainTitle: "法国公民考试",
        mainSubtitle: "千帆协会 - 2026年强制性公民考试准备",
        logoText: "千帆协会",
        adminSpace: "管理后台",
        teacherSpace: "教师空间",
        studentSpace: "学生空间",
        footerWechat: "微信号: qfparis",
        navHome: "首页",
        navTests: "在线测试",
        navThemes: "考试主题",
        navSituation: "情景题专项",
        navPolicy: "新政解读",
        navFAQ: "常见问题",
        navContact: "联系我们",
        navLoginText: "登录",
        navAdminText: "管理后台",
        profileMenuItem: "我的资料",
        learningProgressMenuItem: "📊 我的学习进度",
        logoutMenuItem: "退出登录",
        homePageText: "首页",
        heroTitle: "为2026年公民考试做好准备",
        heroText: "从2026年1月1日起，所有希望获得多年居留卡、长期居留卡或法国国籍的外国人都必须通过一项公民考试。立即使用我们的在线测试开始准备。",
        heroBtn: "立即开始",
        heroBtn2: "查看课程",
        testsTitle: "选择您的测试",
        testsSubtitle: "三种选项满足您的需求：免费测试、真题训练或为学员提供的完整测试",
        freeTestTitle: "免费测试",
        freeTestPrice: "免费",
        freeTestDesc: "水平评估",
        feature1: "20道自适应题目",
        feature2: "时长：20分钟",
        feature3: "即时批改",
        feature4: "课程推荐",
        feature5: "无绑定",
        passwordInfoFree: '<i class="fas fa-key"></i> <strong>受保护访问：</strong> 要获取密码，请通过邮件联系我们 <a href="mailto:2025qianfan@gmail.com">2025qianfan@gmail.com</a>',
        freeTestBtn: '<i class="fas fa-play-circle"></i> 开始测试',
        annalesTestTitle: "真题训练",
        annalesTestPrice: "限时访问",
        annalesTestDesc: "学员反馈真题模拟",
        annalesFeature1: "40道官方真题",
        annalesFeature2: "即时批改",
        annalesFeature3: "详细解析",
        annalesFeature4: "通过率统计",
        annalesFeature5: "每月更新",
        passwordInfoAnnales: '<i class="fas fa-key"></i> <strong>受保护访问：</strong> 报名后获取密码（联系我们）',
        annalesTestBtnText: '<i class="fas fa-play-circle"></i> 开始测试',
        studentTestTitle: "学员测试",
        studentTestPrice: "限时访问",
        studentTestDesc: "供我们已注册学员使用",
        feature6: "40道符合标准的题目",
        feature7: "时长：45分钟",
        feature8: "真实模拟",
        feature9: "2000道原题加模拟试题",
        feature10: "错题回顾",
        passwordInfoStudent: '<i class="fas fa-lock"></i> <strong>受限访问：</strong> 报名参加协会课程后提供密码',
        studentTestBtnText: '<i class="fas fa-play-circle"></i> 开始测试',
        themesTitle: "考试主题",
        themesSubtitle: "您必须掌握的5个主要主题才能通过公民考试",
        theme1: "原则与价值观",
        theme1Desc: "共和国的格言和象征，政教分离，法国的基本价值观。",
        theme2: "机构",
        theme2Desc: "法国共和国的组织，欧盟及其政治机构。",
        theme3: "权利与义务",
        theme3Desc: "基本权利，在法国居住者的义务和责任。",
        theme4: "法国文化",
        theme4Desc: "法国的历史、地理和文化，国家文化遗产。",
        theme5: "社会生活",
        theme5Desc: "父母权威，教育体系，在法国工作和公共服务。",
        link1Text: "了解更多",
        link2Text: "了解更多",
        link3Text: "了解更多",
        link4Text: "了解更多",
        link5Text: "了解更多",
        articleTitle: "面向希望在法国定居的外国人的新公民考试",
        articleDate: "发布于2025年12月18日",
        articleSource: "公共服务 / 总理府法律与行政信息局",
        imageCaption: "公民考试 - 希望在法国定居的外国人的新要求",
        imageCitation: "图片来源：LP/ Jean-Baptiste Quentin",
        introPara: "从2026年1月1日起，外国人必须通过公民考试才能获得多年居留卡、长期居留卡或法国国籍。此考试旨在评估他们对共和国原则和价值观，以及在法国居住者的权利和义务的了解。",
        section1Title: "法律背景",
        section1Text1: "2024年1月26日颁布的《控制移民，改善融合法》特别设立了这项公民考试。",
        section1Text2: "这项考试最长持续45分钟，在数字设备上进行，形式为包含40道题（28道一般知识题和12道情境题）的多项选择题（QCM）；每道题提供4个选项，只有一个正确答案。要通过考试，必须获得至少32个正确答案（即80%的正确率）。",
        section2Title: "谁受影响？",
        section2Text1: "从2026年1月1日起，以下情况必须通过此考试：",
        highlight1Title: "从2026年1月1日起的义务：",
        obligation1: "• 获得法国国籍",
        obligation2: "• 获取多年居留许可（多年居留卡或长期居留卡），如果您是非欧盟成员国公民",
        highlight2Title: "例外情况：",
        exception1: "• 如果您申请更新您的多年居留卡或长期居留卡，则无需参加公民考试",
        exception2: "• 如果您是国际保护受益人（例如），则不受此考试影响",
        section3Title: "何时参加公民考试？",
        section3Text1: "公民考试必须在提交居留许可或入籍申请之前通过。",
        section3Text2: "对于希望获得多年居留许可的人员，考试必须在公民培训（为期24小时，分4天进行）结束后进行。目前，外国人在获得居留许可后，在其共和融合合同框架内参加此培训。从2026年1月1日起，他们必须在获得居留许可之前参加此培训。",
        highlight3Title: "重要提示：",
        highlight3Text: "公民考试通过证明没有有效期限。",
        section4Title: "考试主题",
        section4Text: "构成公民考试的每套多项选择题将涵盖公民培训期间学习的5个主题：",
        resourceText: "您可以在网站 formation-civique.interieur.gouv.fr 上找到准备公民考试的资料，并了解可以参加考试的认证中心。",
        faqTitle: "常见问题",
        faqSubtitle: "快速找到关于新公民考试的问题答案",
        faq1Q: "谁必须参加公民考试？",
        faq2Q: "官方考试有多少道题？",
        faq3Q: "公民考试会取代语言测试吗？",
        loginModalTitle: "学生登录",
        nameLabel: "登录账号",
        passwordLabel: "密码",
        loginBtnText: "登录",
        loginNamePh: "请输入登录账号",
        loginPasswordPh: "请输入密码",
        articleAlt: "法国公民考试",
        loginHelp: "如果您没有账户，请联系协会",
        preRegisterLink: "还没有账户？在线预注册",
        errorMessage: "登录账号或密码错误",
        noAccessMessage: "这个账号没有公民考试权限，请到法语页面登录。",
        profileModalTitle: "我的资料",
        infoSectionTitle: "账户信息",
        editSectionTitle: "修改我的信息",
        typeLabel: "类型",
        expiryLabel: "访问有效期至",
        usernameLabel: "登录账号",
        firstNameLabel: "名字（Prénom）",
        lastNameLabel: "姓氏（Nom）",
        nameUpdated: "名字和姓氏已更新",
        currentEmailLabel: "当前邮箱",
        currentPasswordLabel: "当前密码",
        newEmailLabel: "新邮箱",
        newPasswordLabel: "新密码",
        confirmPasswordLabel: "确认新密码",
        newEmailHelp: "留空则不修改",
        newPasswordHelp: "最少6个字符 - 留空则不修改",
        updateBtnText: "更新",
        cancelBtnText: "取消",
        profileSuccessMessage: "信息更新成功",
        passwordMismatch: "两次输入的密码不匹配",
        currentPasswordError: "当前密码错误",
        emailTakenError: "该邮箱已被使用",
        passwordUpdated: "密码已更新",
        emailUpdated: "邮箱已更新",
        loginRequired: "需要登录",
        loginRequiredMessage: "请登录后访问此资源",
        footerAbout: "关于我们",
        footerAboutText: "千帆协会一直协助在法华人社区进行融合程序、法语学习以及官方考试准备。",
        footerLinks: "快速链接",
        footerLink1: "首页",
        footerLink2: "在线测试",
        footerLink3: "考试主题",
        footerLink4: "新政解读",
        footerLink5: "常见问题",
        footerLink6: "管理后台",
        footerContact: "联系我们",
        footerEmail: "2025qianfan@gmail.com",
        footerAddress: "注册于巴黎的协会",
        footerCopyright: "© 2026 千帆协会 - 版权所有。",
        courseTitle: "📚 我们的公民课程",
        courseSubtitle: "适合您水平和需求的课程",
        course1Title: "📘 初级课程 · 启蒙",
        course1Duration: "8节课 · 16小时",
        course1Group: "小组 4-8人",
        course1Desc: "全面讲解公民考试基础知识，系统梳理考试要点。适合零基础或初次接触公民考试的学员。",
        course1Feature1: "法国制度与价值观",
        course1Feature2: "宪法与政体结构",
        course1Feature3: "公民权利与义务",
        course1Feature4: "法国文化与历史",
        course1Feature5: "社会生活与公共服务",
        course1Btn: "了解更多",
        course2Title: "📘 中级课程 · 提升",
        course2Duration: "4节课 · 8小时",
        course2Group: "小组 4-8人",
        course2Desc: "巩固核心知识，强化重点考点，针对性突破难点。适合已有基础、希望系统提升的学员。",
        course2Feature1: "核心考点深度解析",
        course2Feature2: "真题实战训练",
        course2Feature3: "答题技巧精讲",
        course2Feature4: "薄弱环节强化",
        course2Feature5: "模拟考试演练",
        course2Btn: "了解更多",
        course3Title: "📘 高级课程 · 精通",
        course3Duration: "2节课 · 4小时",
        course3Group: "小组 2-6人",
        course3Desc: "考点速通，专项突破，考前冲刺强化。适合已完成系统学习、准备冲刺考试的学员。",
        course3Feature1: "考点梳理与押题",
        course3Feature2: "高频易错题精讲",
        course3Feature3: "限时模拟测试",
        course3Feature4: "一对一答疑指导",
        course3Feature5: "考前心理辅导",
        course3Btn: "了解更多",
        course1Level: "初级",
        course2Level: "中级",
        course3Level: "高级",
        course1Badge: "⭐ 热门",
        situationBadge: "⭐ 最新",
        statStudentLabel: "👨‍🎓 学员",
        statSuccessLabel: "✅ 通过率 (一次性通过)",
        fbAvgLabelStat: "⭐ 评价",
        installBtnText: "安装应用",
        installGuideTitle: "安装应用程序",
        iosStep1: "打开Safari",
        iosStep1Desc: "在您的iPhone上通过Safari访问此页面",
        iosStep2: "点击\"分享\"",
        iosStep2Desc: "点击屏幕底部的分享图标 <i class='fas fa-share'></i>",
        iosStep3: "添加到主屏幕",
        iosStep3Desc: "滚动并选择\"添加到主屏幕\"",
        iosStep4: "确认安装",
        iosStep4Desc: "点击右上角的\"添加\"",
        androidStep1: "打开Chrome",
        androidStep1Desc: "在您的Android设备上通过Chrome访问此页面",
        androidStep2: "选项菜单",
        androidStep2Desc: "点击右上角的三个点 <i class='fas fa-ellipsis-v'></i>",
        androidStep3: "安装应用",
        androidStep3Desc: "选择\"添加到主屏幕\"或\"安装应用\"",
        androidStep4: "确认",
        androidStep4Desc: "点击\"安装\"进行确认",
        closeGuideBtn: "关闭",
        installPwaBtn: "立即安装",
        offlineText: "离线模式 - 您可以继续使用应用程序",
        situationTitle: "🎯 情景题专项练习",
        situationSubtitle: "通过基于法国日常生活真实场景的实践题目进行训练",
        situationCardTitle: "情景题专项训练",
        situationCardDesc: "20道基于日常生活场景的题目，测试您对共和国价值观、权利和义务的理解。",
        situationFeature1: "20道情景题",
        situationFeature2: "真实的日常生活场景",
        situationFeature3: "即时批改并附详细解析",
        situationFeature4: "无时间限制",
        situationFeature5: "通过标准：16/20 (80%)",
        situationPasswordInfo: '<i class="fas fa-key"></i> <strong>受保护访问：</strong> 报名后获取密码',
        situationBtnText: "开始测试",
        situationInfo1Title: "20道情景题",
        situationInfo1Desc: "基于真实场景的题目",
        situationInfo2Title: "适合所有水平",
        situationInfo2Desc: "初学者和进阶者均可使用",
        situationInfo3Title: "进度追踪",
        situationInfo3Desc: "查看您的成绩和错题历史",
        preRegisterTitle: "📝 准备开始了吗？",
        preRegisterDesc: "立即注册，预定您在公民培训课程中的名额，享受个性化跟踪指导。",
        preRegisterBtnText: "立即注册",
        footerSituationLink: "情景题专项",
        feedbackTitle: "⭐ 学生评价",
        feedbackCountLabel: "条评价",
        loadMoreText: "查看更多评价",
        feedbackEmptyTitle: "暂无评价",
        feedbackEmptyText: "成为第一个留下评价的人！",
        feedbackAnonymous: "匿名",
        feedbackExamType: "考试类型",
        feedbackScore: "分数",
        videoTitle: "🎬 通过视频了解公民考试",
        videoSubtitle: "通过视频了解公民考试，提前熟悉考试内容"
    },
    en: {
        mainTitle: "French Civic Exam",
        mainSubtitle: "Mille Voiles Association - Preparation for the mandatory 2026 civic exam",
        logoText: "Mille Voiles",
        adminSpace: "Administration",
        teacherSpace: "Teacher space",
        studentSpace: "Student space",
        footerWechat: "WeChat: qfparis",
        navHome: "Home",
        navTests: "Online tests",
        navThemes: "Topics",
        navSituation: "Situational questions",
        navPolicy: "New policy",
        navFAQ: "FAQ",
        navContact: "Contact",
        navLoginText: "Login",
        navAdminText: "Administration",
        profileMenuItem: "My profile",
        learningProgressMenuItem: "📊 My learning",
        logoutMenuItem: "Logout",
        homePageText: "Home",
        heroTitle: "Get ready for the 2026 civic exam",
        heroText: "Since 1 January 2026, all foreign nationals who wish to obtain a multi-year residence permit, a resident card or French nationality must pass a civic exam. Start preparing now with our online tests.",
        heroBtn: "Start now",
        heroBtn2: "See the courses",
        testsTitle: "Choose your test",
        testsSubtitle: "Three options to suit your needs: free test, official test or full test for our students",
        freeTestTitle: "Free Test",
        freeTestPrice: "FREE",
        freeTestDesc: "Level assessment",
        feature1: "20 adaptive questions",
        feature2: "Duration: 20 minutes",
        feature3: "Instant correction",
        feature4: "Course recommendation",
        feature5: "No commitment",
        passwordInfoFree: '<i class="fas fa-key"></i> <strong>Protected access:</strong> To get the password, contact us at <a href="mailto:2025qianfan@gmail.com">2025qianfan@gmail.com</a>',
        freeTestBtn: '<i class="fas fa-play-circle"></i> Start the test',
        annalesTestTitle: "Official Test",
        annalesTestPrice: "LIMITED ACCESS",
        annalesTestDesc: "Real exam papers",
        annalesFeature1: "40 official questions",
        annalesFeature2: "Instant correction",
        annalesFeature3: "Detailed explanations",
        annalesFeature4: "Success statistics",
        annalesFeature5: "Updated monthly",
        passwordInfoAnnales: '<i class="fas fa-key"></i> <strong>Protected access:</strong> Password available after registration (contact us)',
        annalesTestBtnText: '<i class="fas fa-play-circle"></i> Start the test',
        studentTestTitle: "Student Test",
        studentTestPrice: "LIMITED ACCESS",
        studentTestDesc: "For our registered students",
        feature6: "40 exam-style questions",
        feature7: "Duration: 45 minutes",
        feature8: "Real simulation",
        feature9: "2000 exam-type questions",
        feature10: "Review of mistakes",
        passwordInfoStudent: '<i class="fas fa-lock"></i> <strong>Restricted access:</strong> Password provided after registering for the association\'s courses',
        studentTestBtnText: '<i class="fas fa-play-circle"></i> Start the test',
        themesTitle: "Exam topics",
        themesSubtitle: "The 5 main topics you need to master to pass the civic exam",
        theme1: "Principles and values",
        theme1Desc: "The motto and symbols of the Republic, secularism, and the fundamental values of France.",
        theme2: "Institutions",
        theme2Desc: "How the French Republic is organised, the European Union and its political institutions.",
        theme3: "Rights and duties",
        theme3Desc: "Fundamental rights, and the obligations and duties of people living in France.",
        theme4: "French culture",
        theme4Desc: "French history, geography and culture, and the national cultural heritage.",
        theme5: "Social life",
        theme5Desc: "Parental authority, the education system, working in France and public services.",
        link1Text: "Learn more",
        link2Text: "Learn more",
        link3Text: "Learn more",
        link4Text: "Learn more",
        link5Text: "Learn more",
        articleTitle: "A new civic exam for foreign nationals who wish to settle in France",
        articleDate: "Published on 18 December 2025",
        articleSource: "Service Public / Directorate of Legal and Administrative Information (Prime Minister's office)",
        imageCaption: "Civic exam - New requirement for foreign nationals who wish to settle in France",
        imageCitation: "Credit: LP/ Jean-Baptiste Quentin",
        introPara: "Since 1 January 2026, foreign nationals must have passed a civic exam to obtain a multi-year residence permit, a resident card or French nationality. This test assesses their knowledge of the principles and values of the Republic, as well as the rights and duties of people living in France.",
        section1Title: "Legal background",
        section1Text1: "The law of 26 January 2024 on controlling immigration and improving integration created a civic exam.",
        section1Text2: "This test lasts a maximum of 45 minutes, is taken on a digital device, and is a multiple-choice questionnaire (MCQ) of 40 questions (28 general knowledge questions and 12 situational questions); each time, only one answer is correct out of the 4 options. To pass the exam, you need at least 32 correct answers (an 80% pass rate).",
        section2Title: "Who is affected?",
        section2Text1: "Since 1 January 2026, passing this exam is mandatory for:",
        highlight1Title: "Obligations since 1 January 2026:",
        obligation1: "• Obtaining French nationality",
        obligation2: "• Obtaining a multi-year residence permit (multi-year residence card or resident card), if you are a national of a country outside the European Union",
        highlight2Title: "Exceptions:",
        exception1: "• You will not have to take the civic exam if you are applying to renew your multi-year residence card or your resident card",
        exception2: "• You are not affected by this exam if you are a beneficiary of international protection, in particular",
        section3Title: "When should you take the civic exam?",
        section3Text1: "The civic exam must be taken before you submit your residence permit or naturalisation application.",
        section3Text2: "For people who wish to obtain a multi-year residence permit, the exam must be taken at the end of a civic training course (24 hours, spread over 4 days). Currently, foreign nationals take this training after obtaining their residence permit, as part of their Republican integration contract. Since 1 January 2026, they must therefore complete this training before obtaining their residence permit.",
        highlight3Title: "Important:",
        highlight3Text: "The civic exam pass certificate has no expiry date.",
        section4Title: "Exam topics",
        section4Text: "Each MCQ in the civic exam will include questions on the 5 topics studied during the civic training:",
        resourceText: "You can find study sheets to prepare for the civic exam, and information about the approved centres where you can take the exam, on the website formation-civique.interieur.gouv.fr.",
        faqTitle: "Frequently asked questions",
        faqSubtitle: "Quickly find answers to your questions about the new civic exam",
        faq1Q: "Who has to take the civic exam?",
        faq2Q: "How many questions are in the official exam?",
        faq3Q: "Does the civic exam replace the language test?",
        loginModalTitle: "Student Login",
        nameLabel: "Username (identifiant)",
        passwordLabel: "Password",
        loginBtnText: "Login",
        loginNamePh: "Enter your username",
        loginPasswordPh: "Enter your password",
        articleAlt: "French civic exam",
        loginHelp: "Contact the association if you don't have an account",
        preRegisterLink: "No account yet? Pre-register online",
        errorMessage: "Incorrect username or password",
        noAccessMessage: "This account does not have access to the civic exam. Please sign in from the French page.",
        profileModalTitle: "My Profile",
        infoSectionTitle: "Account information",
        editSectionTitle: "Edit my information",
        typeLabel: "Type",
        expiryLabel: "Access until",
        usernameLabel: "Username (identifiant)",
        firstNameLabel: "First name",
        lastNameLabel: "Last name",
        nameUpdated: "First and last name updated",
        currentEmailLabel: "Current email",
        currentPasswordLabel: "Current password",
        newEmailLabel: "New email",
        newPasswordLabel: "New password",
        confirmPasswordLabel: "Confirm password",
        newEmailHelp: "Leave empty to keep unchanged",
        newPasswordHelp: "Minimum 6 characters - Leave empty to keep unchanged",
        updateBtnText: "Update",
        cancelBtnText: "Cancel",
        profileSuccessMessage: "Information updated successfully",
        passwordMismatch: "The passwords do not match",
        currentPasswordError: "Current password is incorrect",
        emailTakenError: "This email is already in use",
        passwordUpdated: "Password updated",
        emailUpdated: "Email updated",
        loginRequired: "Login required",
        loginRequiredMessage: "Please log in to access this resource",
        footerAbout: "About",
        footerAboutText: "The Mille Voiles association supports Chinese communities in France with their integration procedures, learning French and preparing for official exams.",
        footerLinks: "Quick links",
        footerLink1: "Home",
        footerLink2: "Online tests",
        footerLink3: "Topics",
        footerLink4: "New policy",
        footerLink5: "FAQ",
        footerLink6: "Administration",
        footerContact: "Contact",
        footerEmail: "2025qianfan@gmail.com",
        footerAddress: "Association registered in Paris",
        footerCopyright: "© 2026 Mille Voiles Association - All rights reserved.",
        courseTitle: "📚 Our civic courses",
        courseSubtitle: "Courses adapted to your level and needs",
        course1Title: "📘 Foundation",
        course1Duration: "8 sessions · 16 hours",
        course1Group: "Group of 4-8 people",
        course1Desc: "A complete course covering all the basics of the civic exam. Ideal for beginners or those discovering the exam for the first time.",
        course1Feature1: "French system and values",
        course1Feature2: "Constitution and institutions",
        course1Feature3: "Citizens' rights and duties",
        course1Feature4: "French culture and history",
        course1Feature5: "Social life and public services",
        course1Btn: "Learn more",
        course2Title: "📘 Intermediate",
        course2Duration: "4 sessions · 8 hours",
        course2Group: "Group of 4-8 people",
        course2Desc: "Strengthen your knowledge, go deeper into the key points and overcome the specific difficulties of the exam.",
        course2Feature1: "In-depth analysis of key topics",
        course2Feature2: "Practice with real exam papers",
        course2Feature3: "Answer techniques",
        course2Feature4: "Strengthening weak points",
        course2Feature5: "Exam simulations",
        course2Btn: "Learn more",
        course3Title: "📘 Advanced",
        course3Duration: "2 sessions · 4 hours",
        course3Group: "Group of 2-6 people",
        course3Desc: "Knowledge review, intensive sessions and final preparation before the exam.",
        course3Feature1: "Topic review and forecasts",
        course3Feature2: "Analysis of common mistakes",
        course3Feature3: "Timed tests",
        course3Feature4: "Personalised support",
        course3Feature5: "Mental preparation advice",
        course3Btn: "Learn more",
        course1Level: "Beginner",
        course2Level: "Intermediate",
        course3Level: "Advanced",
        course1Badge: "⭐ Popular",
        situationBadge: "⭐ New",
        statStudentLabel: "👨‍🎓 Students",
        statSuccessLabel: "✅ Success rate (first attempt)",
        fbAvgLabelStat: "⭐ Reviews",
        installBtnText: "Install the app",
        installGuideTitle: "Install the app",
        iosStep1: "Open Safari",
        iosStep1Desc: "Open this page in Safari on your iPhone",
        iosStep2: "Tap \"Share\"",
        iosStep2Desc: "Tap the share icon <i class='fas fa-share'></i> at the bottom of the screen",
        iosStep3: "Add to Home Screen",
        iosStep3Desc: "Scroll down and select \"Add to Home Screen\"",
        iosStep4: "Confirm installation",
        iosStep4Desc: "Tap \"Add\" at the top right",
        androidStep1: "Open Chrome",
        androidStep1Desc: "Open this page in Chrome on your Android device",
        androidStep2: "Options menu",
        androidStep2Desc: "Tap the three dots <i class='fas fa-ellipsis-v'></i> at the top right",
        androidStep3: "Install the app",
        androidStep3Desc: "Select \"Add to Home Screen\" or \"Install app\"",
        androidStep4: "Confirm",
        androidStep4Desc: "Tap \"Install\" to confirm",
        closeGuideBtn: "Close",
        installPwaBtn: "Install now",
        offlineText: "Offline mode - You can continue using the app",
        situationTitle: "🎯 Situational questions",
        situationSubtitle: "Practise with questions based on real-life scenarios in France",
        situationCardTitle: "Situational questions",
        situationCardDesc: "20 questions based on everyday scenarios to test your understanding of republican values, rights and duties in France.",
        situationFeature1: "20 situational questions",
        situationFeature2: "Realistic everyday scenarios",
        situationFeature3: "Instant correction with explanations",
        situationFeature4: "No time limit",
        situationFeature5: "Pass mark: 16/20 (80%)",
        situationPasswordInfo: '<i class="fas fa-key"></i> <strong>Protected access:</strong> Password available after registration',
        situationBtnText: "Start the test",
        situationInfo1Title: "20 questions",
        situationInfo1Desc: "Questions based on real scenarios",
        situationInfo2Title: "All levels",
        situationInfo2Desc: "Suitable for beginners and advanced learners alike",
        situationInfo3Title: "Progress tracking",
        situationInfo3Desc: "History of your results and mistakes",
        preRegisterTitle: "📝 Ready to start?",
        preRegisterDesc: "Register now to reserve your place in our civic courses and benefit from personalised support.",
        preRegisterBtnText: "Register now",
        footerSituationLink: "Situational questions",
        feedbackTitle: "⭐ Student reviews",
        feedbackCountLabel: "reviews",
        loadMoreText: "See more reviews",
        feedbackEmptyTitle: "No reviews yet",
        feedbackEmptyText: "Be the first to leave a review!",
        feedbackAnonymous: "Anonymous",
        feedbackExamType: "Exam",
        feedbackShowcaseTitle: "⭐ Student reviews",
        feedbackShowcaseSubtitle: "What our students think of our courses",
        feedbackScore: "Score",
        videoTitle: "🎬 Discover the civic exam in video",
        videoSubtitle: "Watch the video to learn about the civic exam and familiarise yourself with its content"
    }
};

// ==================== 认证函数 ====================
function getCurrentUser() {
    const userData = sessionStorage.getItem('currentUser');
    if (!userData) return null;
    try {
        const user = JSON.parse(userData);
        if (user.expiryDate) {
            const expiryDate = new Date(user.expiryDate);
            const today = new Date();
            if (expiryDate < today) {
                console.log("账户已过期，清除本地存储");
                sessionStorage.removeItem('currentUser');
                setTimeout(() => {
                    showToast(
                        currentLang === 'fr' ? 'Compte expiré' : currentLang === 'zh' ? '账户已过期' : 'Account expired',
                        currentLang === 'fr' ? 'Votre compte a expiré. Veuillez contacter l\'association.' : currentLang === 'zh' ? '您的账户已过期，请联系协会。' : 'Your account has expired. Please contact the association.',
                        'error'
                    );
                }, 500);
                return null;
            }
        }
        return user;
    } catch {
        return null;
    }
}

function isAuthenticated() {
    const user = getCurrentUser();
    if (!user) return false;
    if (user.expiryDate) {
        const expiryDate = new Date(user.expiryDate);
        const today = new Date();
        if (expiryDate < today) {
            sessionStorage.removeItem('currentUser');
            return false;
        }
    }
    return true;
}

// 公民考入口权限：管理员全通；modules 为权威字段（含 civique 才可进）；
// modules 为空时按 role 兜底（stu/stu_all 与会员 user 可进，stu_fr 不可，teacher 无 modules 视为未分配公民考）。
function hasCiviqueAccess(user) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    var mods = Array.isArray(user.modules) ? user.modules : [];
    if (mods.length) return mods.includes('civique');
    return user.role === 'stu' || user.role === 'stu_all' || user.role === 'user';
}

async function loginUser(name, password) {
    try {
        const student = await validateStudent(name, password);
        if (!student) {
            return { success: false, message: (translations[currentLang] || translations.fr).errorMessage };
        }
        if (!hasCiviqueAccess(student)) {
            return { success: false, message: (translations[currentLang] || translations.fr).noAccessMessage };
        }
        const accessCheck = checkAccess(student, 'civique');
        if (!accessCheck.valid) {
            return { 
                success: false, 
                message: currentLang === 'fr' 
                    ? 'Votre compte a expiré. Veuillez contacter l\'association.' 
                    : currentLang === 'zh' ? '您的账户已过期，请联系协会。' : 'Your account has expired. Please contact the association.'
            };
        }
        const userData = {
            id: student.id,
            name: student.name,
            type: student.type || 'etudiant',
            role: student.role || 'user',
            expiryDate: student.timer,
            email: student.email || '',
            modules: student.modules || [],
            accessValid: accessCheck.valid,
            daysLeft: accessCheck.daysLeft
        };
        sessionStorage.setItem('currentUser', JSON.stringify(userData));
        return { success: true, user: userData };
    } catch (error) {
        return { success: false, message: (translations[currentLang] || translations.fr).errorMessage };
    }
}

function logoutUser() {
    sessionStorage.removeItem('currentUser');
    if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
    }
    window.location.reload();
}

function generatePageToken(page, user) {
    let expiryTimestamp = null;
    if (user.expiryDate) {
        expiryTimestamp = new Date(user.expiryDate).getTime();
    }
    const data = {
        page: page,
        userId: user.id,
        name: user.name || "",
        type: user.type,
        role: user.role || 'user',
        daysLeft: user.daysLeft,
        expiry: expiryTimestamp,
        modules: user.modules || [],
        timestamp: Date.now()
    };
    const jsonString = JSON.stringify(data);
    const utf8String = encodeURIComponent(jsonString);
    return btoa(utf8String);
}

// ==================== 初始化认证UI ====================
function initAuthUI() {
    const user = getCurrentUser();
    const loginLink = document.getElementById('navLogin');
    const userInfo = document.getElementById('userInfo');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const userDropdown = document.getElementById('userDropdown');
    const roleMenuContainer = document.getElementById('roleBasedMenu');
    
    if (user) {
        loginLink.style.display = 'none';
        userInfo.style.display = 'flex';
        welcomeMessage.textContent = user.name;
        if (window.MVIdentity && window.supabaseAuth) {
            window.MVIdentity.fetchNames(window.supabaseAuth.getSupabaseClient(), user.id).then(function (n) {
                if (n) welcomeMessage.textContent = MVDisplayName(n) || user.name;
            });
        }
        enableProtectedLinks(user);
        
        if (userDropdown) {
            const t = translations[currentLang] || translations.fr;
            const userToken = generatePageToken('dashboard', user);
            let menuItems = '';
            
            menuItems += `
                <a href="#" onclick="showProfileModal()">
                    <i class="fas fa-user-cog"></i> <span>${t.profileMenuItem || 'Mon profil'}</span>
                </a>
            `;
            
            const studentTypes = ['t', 'm', 'r', 'n', 'etudiant', 'stu'];
            if (studentTypes.includes(user.type) || studentTypes.includes(user.role)) {
                const dashboardToken = generatePageToken('dashboard', user);
                menuItems += `
                    <a href="/dashboard-etudiant.html?token=${dashboardToken}&type=${user.type}" 
                       class="progress-link"
                       style="border-bottom: 1px solid var(--light-gray);">
                        <i class="fas fa-chart-line" style="color: #6c5ce7;"></i> 
                        <span style="font-weight: 600;">${t.learningProgressMenuItem || '📊 Mon apprentissage'}</span>
                    </a>
                `;
            }
            
            if (roleMenuContainer) {
                roleMenuContainer.innerHTML = '';
                const userRole = user.role || user.type || '';
                let roleMenuHtml = '';
                
                if (userRole === 'admin') {
                    roleMenuHtml = `
                        <a href="/admin.html?from=civique&token=${userToken}" style="border-bottom: 1px solid var(--light-gray);">    <i class="fas fa-shield-alt"></i> 
                            <span>${t.adminSpace || 'Administration'}</span>
                        </a>
                    `;
                } else if (userRole === 'teacher') {
                    roleMenuHtml = `
                        <a href="/teacher.html?cat=civique&from=civique&token=${encodeURIComponent(userToken)}" style="border-bottom: 1px solid var(--light-gray);">
                            <i class="fas fa-chalkboard-user"></i> 
                            <span>${t.teacherSpace || 'Espace intervenant'}</span>
                        </a>
                    `;
               } else if (userRole === 'stu' || userRole === 'stu_all') {
                roleMenuHtml = `
                    <a href="/student.html?cat=civique&from=civique&token=${encodeURIComponent(userToken)}" style="border-bottom: 1px solid var(--light-gray);">
                        <i class="fas fa-user-graduate"></i> 
                        <span>${t.studentSpace || 'Espace étudiant'}</span>
                    </a>
                `;
            }
                
                if (roleMenuHtml) {
                    roleMenuContainer.innerHTML = roleMenuHtml;
                    menuItems += roleMenuHtml;
                }
            }
            
            menuItems += `
                <a href="#" onclick="logout()" class="logout-link" style="border-top: 1px solid var(--light-gray); margin-top: 4px; padding-top: 14px;">
                    <i class="fas fa-sign-out-alt" style="color: var(--red);"></i> 
                    <span>${t.logoutMenuItem || 'Déconnexion'}</span>
                </a>
            `;
            
            userDropdown.innerHTML = menuItems;
        }
        
        resetInactivityTimer();
    } else {
        loginLink.style.display = 'inline-block';
        userInfo.style.display = 'none';
        disableProtectedLinks();
        if (roleMenuContainer) {
            roleMenuContainer.innerHTML = '';
        }
        if (inactivityTimer) {
            clearTimeout(inactivityTimer);
            inactivityTimer = null;
        }
    }
}

// ==================== 保护链接管理 ====================
function disableProtectedLinks() {
    document.querySelectorAll('.protected-link').forEach(link => {
        link.classList.add('disabled');
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        newLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast(
                (translations[currentLang] || translations.fr).loginRequired,
                (translations[currentLang] || translations.fr).loginRequiredMessage,
                'warning'
            );
            openLoginModal();
        });
    });
}

function enableProtectedLinks(user) {
    document.querySelectorAll('.protected-link').forEach(link => {
        link.classList.remove('disabled');
        const page = link.dataset.page;
        const href = link.dataset.href;
        const needsUserInfo = link.dataset.needsUserinfo === 'true';
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        newLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (needsUserInfo) {
                const token = generatePageToken(page, user);
                window.location.href = href + '?token=' + token + '&type=' + user.type;
            } else {
                window.location.href = href;
            }
        });
    });
}

// ==================== 模态框 ====================
function openLoginModal() {
    document.getElementById('loginModal').classList.add('show');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('show');
    document.getElementById('loginForm').reset();
    document.getElementById('loginError').style.display = 'none';
}

async function handleLogin(event) {
    event.preventDefault();
    const name = document.getElementById('loginName').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    const errorMessageSpan = document.getElementById('errorMessage');
    const loginBtn = document.getElementById('loginBtn');
    errorDiv.style.display = 'none';
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'fr' ? 'Connexion...' : currentLang === 'zh' ? '登录中...' : 'Signing in...');
    try {
        const student = await window.supabaseAuth.validateUser(name, password);
        if (!student) {
            errorMessageSpan.textContent = (translations[currentLang] || translations.fr).errorMessage;
            errorDiv.style.display = 'flex';
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> ' + (translations[currentLang] || translations.fr).loginBtnText;
            return;
        }
        if (!hasCiviqueAccess(student)) {
            errorMessageSpan.textContent = (translations[currentLang] || translations.fr).noAccessMessage;
            errorDiv.style.display = 'flex';
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> ' + (translations[currentLang] || translations.fr).loginBtnText;
            return;
        }
        const accessCheck = window.supabaseAuth.checkAccess(student, 'civique');
        if (!accessCheck.valid) {
            errorMessageSpan.textContent = currentLang === 'fr' 
                ? 'Votre compte a expiré. Veuillez contacter l\'association.' 
                : currentLang === 'zh' ? '您的账户已过期，请联系协会。' : 'Your account has expired. Please contact the association.';
            errorDiv.style.display = 'flex';
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> ' + (translations[currentLang] || translations.fr).loginBtnText;
            return;
        }
        const userData = {
            id: student.id,
            name: student.name,
            type: student.type || 'etudiant',
            role: student.role || 'user',
            expiryDate: student.timer,
            email: student.email || '',
            modules: student.modules || [],
            accessValid: accessCheck.valid,
            daysLeft: accessCheck.daysLeft
        };
        sessionStorage.setItem('currentUser', JSON.stringify(userData));
        closeLoginModal();
        initAuthUI();
        showToast(
            currentLang === 'fr' ? 'Connexion réussie' : currentLang === 'zh' ? '登录成功' : 'Login successful',
            currentLang === 'fr' ? `Bienvenue ${window.MVDisplayName ? MVDisplayName(student) : userData.name}` : currentLang === 'zh' ? `欢迎 ${window.MVDisplayName ? MVDisplayName(student) : userData.name}` : `Welcome ${window.MVDisplayName ? MVDisplayName(student) : userData.name}`,
            'success'
        );
    } catch (error) {
        console.error('登录错误:', error);
        errorMessageSpan.textContent = currentLang === 'fr' 
            ? 'Une erreur est survenue. Veuillez réessayer.' 
            : currentLang === 'zh' ? '发生错误，请重试。' : 'An error occurred. Please try again.';
        errorDiv.style.display = 'flex';
    } finally {
        loginBtn.disabled = false;
        loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> ' + (translations[currentLang] || translations.fr).loginBtnText;
    }
}

// Libellé du type d'utilisateur (rôle) dans la langue courante.
// users.role : admin = administrateur, teacher = enseignant,
// stu / stu_all / stu_fr / user = étudiant.
function getUserRoleLabel(role) {
    const r = (role || 'user').toLowerCase();
    if (r === 'admin') {
        return currentLang === 'fr' ? 'Administrateur' : currentLang === 'zh' ? '管理员' : 'Administrator';
    }
    if (r === 'teacher') {
        return currentLang === 'fr' ? 'Enseignant' : currentLang === 'zh' ? '教师' : 'Teacher';
    }
    return currentLang === 'fr' ? 'Étudiant' : currentLang === 'zh' ? '学生' : 'Student';
}

// ==================== 显示个人资料模态框 ====================
function showProfileModal() {
    const user = getCurrentUser();
    if (!user) return;

    // Type : le type d'utilisateur (rôle), pas le type d'examen.
    // On lit users.role : admin / teacher / stu / stu_all / stu_fr / user.
    // Le champ reste en lecture seule (readonly dans le HTML) : il ne
    // peut pas être modifié. Le type d'examen (n/m/r/t : DELF, DALF,
    // TCF, TCF IRN) ne s'affiche plus ici.
    document.getElementById('profileType').value = getUserRoleLabel(user.role);
    document.getElementById('profileExpiry').value = user.expiryDate ?
        new Date(user.expiryDate).toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : currentLang === 'zh' ? 'zh-CN' : 'en-GB') :
        (currentLang === 'fr' ? 'Illimité' : currentLang === 'zh' ? '无限期' : 'Unlimited');
    document.getElementById('profileUsername').value = user.name;
    var _pf = document.getElementById('profileFirstName'); if (_pf) _pf.value = '';
    var _pl = document.getElementById('profileLastName'); if (_pl) _pl.value = '';
    if (window.MVIdentity && window.supabaseAuth) {
        window.MVIdentity.fetchNames(window.supabaseAuth.getSupabaseClient(), user.id).then(function (n) {
            if (!n) return;
            if (_pf) _pf.value = n.first_name || '';
            if (_pl) _pl.value = n.last_name || '';
            user._firstName = n.first_name || ''; user._lastName = n.last_name || '';
        });
    }
    document.getElementById('profileEmail').value = user.email || '';
    document.getElementById('profileModal').classList.add('show');
    document.getElementById('userDropdown').classList.remove('show');
}

function closeProfileModal() {
    document.getElementById('profileModal').classList.remove('show');
    document.getElementById('profileForm').reset();
    document.getElementById('profileError').style.display = 'none';
    document.getElementById('profileSuccess').style.display = 'none';
}

// ==================== 更新个人资料 ====================
async function updateProfile(event) {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) return;
    
    // On ignore les espaces invisibles du clavier / de la saisie automatique
    // (iPad), comme à la connexion (le mot de passe reste sensible à la casse).
    const currentPassword = document.getElementById('currentPassword').value.trim();
    const newPassword = document.getElementById('newPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const newEmail = document.getElementById('newEmail').value.trim();
    const newFirstName = (document.getElementById('profileFirstName') || {}).value ? document.getElementById('profileFirstName').value.trim() : '';
    const newLastName = (document.getElementById('profileLastName') || {}).value ? document.getElementById('profileLastName').value.trim() : '';
    const namesChanged = newFirstName !== (user._firstName || '') || newLastName !== (user._lastName || '');
    
    const errorDiv = document.getElementById('profileError');
    const errorMessage = document.getElementById('profileErrorMessage');
    const successDiv = document.getElementById('profileSuccess');
    const t = translations[currentLang] || translations.fr;
    
    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';
    
    if (!newPassword && !newEmail && !namesChanged) {
        errorDiv.style.display = 'flex';
        errorMessage.textContent = currentLang === 'fr' ? 
            'Veuillez modifier au moins un champ' : 
            currentLang === 'zh' ? '请至少修改一项' : 'Please change at least one field';
        return;
    }
    
    if (newEmail) {
        const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        if (!emailRegex.test(newEmail)) {
            errorDiv.style.display = 'flex';
            errorMessage.textContent = currentLang === 'fr' ? 
                'Veuillez entrer une adresse email valide' : 
                currentLang === 'zh' ? '请输入有效的邮箱地址' : 'Please enter a valid email address';
            return;
        }
    }
    
    if (newPassword && newPassword.length < 6) {
        errorDiv.style.display = 'flex';
        errorMessage.textContent = currentLang === 'fr' ? 
            'Le mot de passe doit contenir au moins 6 caractères' : 
            currentLang === 'zh' ? '密码至少需要6个字符' : 'The password must contain at least 6 characters';
        return;
    }
    
    if (newPassword && newPassword !== confirmPassword) {
        errorDiv.style.display = 'flex';
        errorMessage.textContent = t.passwordMismatch;
        return;
    }
    
    const updateBtn = document.getElementById('updateProfileBtn');
    updateBtn.disabled = true;
    updateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'fr' ? 'Mise à jour...' : currentLang === 'zh' ? '更新中...' : 'Updating...');
    
    try {
        let hasError = false;
        let errorMsg = '';
        const changed = [];
        
        if (newEmail && newEmail !== user.email) {
            const emailResult = await updateStudentEmailWrapper(user.id, currentPassword, newEmail);
            if (!emailResult.success) {
                hasError = true;
                errorMsg = emailResult.message;
            } else {
                user.email = newEmail;
                changed.push(t.emailUpdated);
                sessionStorage.setItem('currentUser', JSON.stringify(user));
            }
        }
        
        if (namesChanged && !hasError) {
            try {
                const supabase = window.supabaseAuth.getSupabaseClient();
                const nameRes = window.MVIdentity
                    ? await window.MVIdentity.update(supabase, 'users', { first_name: newFirstName || null, last_name: newLastName || null }, user.id)
                    : await supabase.from('users').update({ first_name: newFirstName || null, last_name: newLastName || null }).eq('id', user.id);
                if (nameRes.error) throw nameRes.error;
                user._firstName = newFirstName;
                user._lastName = newLastName;
                if (window.MVIdentity) window.MVIdentity.rememberNames(user.id, newFirstName, newLastName, user.name);
                var _wm = document.getElementById('welcomeMessage');
                if (_wm) _wm.textContent = (newFirstName + ' ' + newLastName).trim() || user.name;
                changed.push(t.nameUpdated || t.profileSuccessMessage);
            } catch (e) {
                hasError = true;
                errorMsg = currentLang === 'fr' ? 'Erreur lors de la mise à jour' : currentLang === 'zh' ? '更新时出错' : 'Error during update';
            }
        }

        if (newPassword && !hasError) {
            const pwdResult = await updateStudentPassword(user.id, currentPassword, newPassword);
            if (!pwdResult.success) {
                hasError = true;
                errorMsg = pwdResult.message;
            } else {
                changed.push(t.passwordUpdated);
            }
        }
        
        if (hasError) {
            errorDiv.style.display = 'flex';
            errorMessage.textContent = errorMsg;
            // Retour personnalisé (modal.js, trilingue) : la modale profil
            // (z-index 2000) recouvre l'overlay MV (z-index 1000), on la
            // masque le temps de l'alerte puis on la rouvre, formulaire intact.
            if (window.MV && window.MV.alert) {
                const modal = document.getElementById('profileModal');
                try {
                    modal.classList.remove('show');
                    window.MV.alert(
                        { fr: 'Échec de la mise à jour', zh: '更新失败', en: 'Update failed' },
                        errorMsg, 'error'
                    ).then(function () { modal.classList.add('show'); });
                } catch (e) {
                    modal.classList.add('show');
                }
            }
        } else {
            initAuthUI();
            const successText = changed.length ? joinChanged(changed) : t.profileSuccessMessage;
            // Succès : on ferme la modale profil puis on affiche l'alerte
            // personnalisée (modal.js, trilingue, suit la langue courante).
            if (window.MV && window.MV.alert) {
                closeProfileModal();
                window.MV.alert(
                    { fr: 'Succès', zh: '成功', en: 'Success' },
                    successText, 'success'
                );
            } else {
                successDiv.style.display = 'flex';
                document.getElementById('profileSuccessMessage').textContent = successText;
                setTimeout(() => {
                    closeProfileModal();
                }, 1500);
            }
        }
    } catch (error) {
        errorDiv.style.display = 'flex';
        errorMessage.textContent = currentLang === 'fr' ? 
            'Une erreur est survenue' : 
            currentLang === 'zh' ? '发生错误' : 'An error occurred';
    } finally {
        updateBtn.disabled = false;
        updateBtn.innerHTML = '<i class="fas fa-save"></i> ' + t.updateBtnText;
    }
}

// Joint les éléments modifiés : « A et B » / « A、B和C » / « A, B and C ».
function joinChanged(parts) {
    if (parts.length <= 1) return parts[0] || '';
    if (currentLang === 'zh') return parts.slice(0, -1).join('、') + '和' + parts[parts.length - 1];
    if (currentLang === 'en') return parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
    return parts.slice(0, -1).join(', ') + ' et ' + parts[parts.length - 1];
}

function toggleUserMenu() {
    document.getElementById('userDropdown').classList.toggle('show');
}

async function logout() {
    if (window.MV && !(await MV.confirm({fr:'Se déconnecter ?', zh:'退出登录？', en:'Log out?'}, '', 'warning', 'civique'))) return;
    logoutUser();
}

// ==================== 汉堡菜单 ====================
function initHamburger() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
                document.body.classList.add('menu-open');
            } else {
                document.body.style.overflow = '';
                document.body.classList.remove('menu-open');
            }
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 1024) {
                    hamburgerBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                    document.body.classList.remove('menu-open');
                }
            });
        });
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 1024 && 
                navLinks.classList.contains('active') && 
                !navLinks.contains(e.target) && 
                !hamburgerBtn.contains(e.target)) {
                hamburgerBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
                document.body.classList.remove('menu-open');
            }
        });
        window.addEventListener('resize', function() {
            if (window.innerWidth > 1024) {
                hamburgerBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
                document.body.classList.remove('menu-open');
            }
        });
    }
}

// ==================== FAQ ====================
function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        const btn = item.querySelector('.faq-question');
        if (!btn) return;
        btn.addEventListener('click', function() {
            const willOpen = !item.classList.contains('active');
            items.forEach(other => {
                other.classList.remove('active');
                const ob = other.querySelector('.faq-question');
                if (ob) ob.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

// ==================== 语言切换 ====================
function switchLanguage(lang) {
    currentLang = lang;
    try { localStorage.setItem('siteLang', lang); } catch (e) {}
    // Prévient lang.js pour appliquer les dictionnaires partagés/enregistrés.
    try { document.dispatchEvent(new CustomEvent('mv:langchange', { detail: { lang: lang } })); } catch (e) {}
    document.documentElement.lang = (lang === 'zh') ? 'zh-CN' : (lang === 'en') ? 'en' : 'fr';
    
    document.getElementById('langFr').classList.toggle('active', lang === 'fr');
    document.getElementById('langZh').classList.toggle('active', lang === 'zh');
    document.getElementById('langFr').setAttribute('aria-pressed', String(lang === 'fr'));
    document.getElementById('langZh').setAttribute('aria-pressed', String(lang === 'zh'));
    const langEnBtn = document.getElementById('langEn');
    if (langEnBtn) {
        langEnBtn.classList.toggle('active', lang === 'en');
        langEnBtn.setAttribute('aria-pressed', String(lang === 'en'));
    }
    
    const data = translations[lang] || translations.fr;
    
    for (const [key, value] of Object.entries(data)) {
        const element = document.getElementById(key);
        if (element) {
            if (key.includes('Btn') || key.includes('Info') || key.includes('Title') || 
                key.includes('Desc') || key.includes('Text') || key.includes('Password') ||
                key.includes('Subtitle') || key.includes('Message') || key.includes('Help')) {
                element.innerHTML = value;
            } else {
                element.textContent = value;
            }
        }
    }
    
    fixTestButtons();
    toggleFAQAnswers(lang);
    
    const user = getCurrentUser();
    if (user) {
        const t = translations[currentLang] || translations.fr;
        const allSpans = document.querySelectorAll('.user-dropdown span');
        allSpans.forEach(span => {
            const parent = span.closest('a');
            if (!parent) return;
            const html = parent.innerHTML;
            if (html.includes('fa-user-cog')) {
                span.textContent = t.profileMenuItem || 'Mon profil';
            } else if (html.includes('fa-chart-line')) {
                span.textContent = t.learningProgressMenuItem || '📊 Mon apprentissage';
            } else if (html.includes('fa-sign-out-alt')) {
                span.textContent = t.logoutMenuItem || 'Déconnexion';
            } else if (html.includes('fa-shield-alt')) {
                span.textContent = t.adminSpace || 'Administration';
            } else if (html.includes('fa-chalkboard-user')) {
                span.textContent = t.teacherSpace || 'Espace intervenant';
            } else if (html.includes('fa-user-graduate')) {
                span.textContent = t.studentSpace || 'Espace étudiant';
            }
        });
    }
    
    const feedbackTitle = document.getElementById('feedbackShowcaseTitle');
    if (feedbackTitle) {
        feedbackTitle.textContent = data.feedbackShowcaseTitle || '⭐ Avis des étudiants';
    }
    const feedbackSubtitle = document.getElementById('feedbackShowcaseSubtitle');
    if (feedbackSubtitle) {
        feedbackSubtitle.textContent = data.feedbackShowcaseSubtitle || 'Ce que nos étudiants pensent de nos formations';
    }
    
    const navLogin = document.getElementById('navLogin');
    if (navLogin) {
        const span = navLogin.querySelector('span');
        if (span) {
            span.textContent = data.navLoginText || (lang === 'fr' ? 'Connexion' : lang === 'zh' ? '登录' : 'Login');
        }
    }
    
    const navSituation = document.getElementById('navSituation');
    if (navSituation) {
        navSituation.textContent = data.navSituation || (lang === 'fr' ? 'Mises en situation' : lang === 'zh' ? '情景题专项' : 'Situational questions');
    }
    
    const footerSituationLink = document.getElementById('footerSituationLink');
    if (footerSituationLink) {
        footerSituationLink.textContent = data.footerSituationLink || (lang === 'fr' ? 'Mises en situation' : lang === 'zh' ? '情景题专项' : 'Situational questions');
    }

    // Placeholders de connexion + alt de l'image : en dur dans le HTML, on les cale sur la langue.
    var _ln = document.getElementById('loginName'); if (_ln) _ln.placeholder = data.loginNamePh || 'Entrez votre identifiant';
    var _lp = document.getElementById('loginPassword'); if (_lp) _lp.placeholder = data.loginPasswordPh || 'Entrez votre mot de passe';
    var _ai = document.getElementById('articleImage'); if (_ai) _ai.alt = data.articleAlt || 'Examen civique en France';
    document.title = (data.mainTitle || 'Examen Civique') + ' · Mille Voiles';

    // Titre / sous-titre vidéo : en dur dans le HTML (FR + ZH mélangés) -> on les cale sur la langue.
    const videoTitleEl = document.querySelector('.video-section .section-title h2');
    if (videoTitleEl) {
        videoTitleEl.textContent = data.videoTitle || "🎬 Découvrez l'examen civique en vidéo";
    }
    const videoSubtitleEl = document.querySelector('.video-section .section-title p');
    if (videoSubtitleEl) {
        videoSubtitleEl.textContent = data.videoSubtitle || "Découvrez l'examen civique en vidéo et familiarisez-vous avec son contenu";
    }
    
    // 切换语言只需重新渲染已有评价，不重新查库
    if (typeof allFeedbacks !== 'undefined' && allFeedbacks.length) renderFeedbacks();
    
    console.log(`🌐 Langue: ${lang === 'fr' ? 'Français' : lang === 'zh' ? '中文' : 'English'}`);
}

// ==================== 修复测试按钮 ====================
function fixTestButtons() {
    const t = translations[currentLang] || translations.fr;
    const freeBtn = document.getElementById('freeTestBtn');
    if (freeBtn) {
        freeBtn.innerHTML = t.freeTestBtn || '<i class="fas fa-play-circle"></i> Commencer le test';
    }
    const annalesBtn = document.getElementById('annalesTestBtn');
    if (annalesBtn) {
        annalesBtn.innerHTML = t.annalesTestBtnText || '<i class="fas fa-play-circle"></i> Commencer le test';
    }
    const studentBtn = document.getElementById('studentTestBtn');
    if (studentBtn) {
        studentBtn.innerHTML = t.studentTestBtnText || '<i class="fas fa-play-circle"></i> Commencer le test';
    }
    const situationBtn = document.querySelector('.situation-btn');
    if (situationBtn) {
        situationBtn.innerHTML = t.situationBtnText || '<i class="fas fa-play-circle"></i> Commencer le test';
    }
    const heroBtn = document.getElementById('heroBtn');
    if (heroBtn) {
        heroBtn.textContent = t.heroBtn || 'Commencer maintenant';
    }
}

// ==================== 切换FAQ回答 ====================
function toggleFAQAnswers(lang) {
    const faqContainers = document.querySelectorAll('.faq-answer > div');
    faqContainers.forEach(container => {
        const showId = lang === 'zh' ? 'Zh' : lang === 'en' ? 'En' : 'Fr';
        container.style.display = container.id && container.id.includes(showId) ? 'block' : 'none';
    });
}

// ==================== 教学评价功能 ====================
async function loadFeedbacks() {
    const listContainer = document.getElementById('feedbackList');
    if (!listContainer) return;
    
    try {
        const supabase = window.supabaseAuth.getSupabaseClient();
        
        // 🔥 只查公民课的评价
        const civiqueExamTypes = ['carte_sejour_4ans', 'carte_resident_10ans', 'nationalite_francaise'];
        
        const { data, error } = await supabase
            .from('student_feedback')
            .select('*')
            .eq('is_public', true)
            .in('exam_type', civiqueExamTypes)
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        allFeedbacks = data || [];
        feedbackDisplayCount = 5;
        renderFeedbacks();
        updateFeedbackCount();
        
    } catch (error) {
        console.error('加载评价失败:', error);
        listContainer.innerHTML = `
            <div class="feedback-empty">
                <i class="fas fa-exclamation-triangle" style="color: rgba(255,255,255,0.3);"></i>
                <h3>${currentLang === 'fr' ? 'Erreur de chargement' : currentLang === 'zh' ? '加载失败' : 'Loading error'}</h3>
                <p>${currentLang === 'fr' ? 'Impossible de charger les évaluations' : currentLang === 'zh' ? '无法加载评价' : 'Could not load the reviews'}</p>
            </div>
        `;
    }
}

function renderFeedbacks() {
    const listContainer = document.getElementById('feedbackList');
    const loadMoreBtn = document.getElementById('loadMoreFeedbackBtn');
    
    if (!listContainer) return;
    
    const t = translations[currentLang] || translations.fr;
    const displayFeedbacks = allFeedbacks.slice(0, feedbackDisplayCount);
    
    if (displayFeedbacks.length === 0) {
        listContainer.innerHTML = `
            <div class="feedback-empty">
                <i class="fas fa-star" style="color: rgba(255,255,255,0.2);"></i>
                <h3>${t.feedbackEmptyTitle || 'Aucun avis'}</h3>
                <p>${t.feedbackEmptyText || 'Soyez le premier à laisser un avis !'}</p>
            </div>
        `;
        if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        return;
    }
    
    let html = '';
    displayFeedbacks.forEach(fb => {
        const avg = fb.total_score || 0;
        const starsHtml = renderPreciseStars(avg);
        
        let examLabel = fb.exam_type || '';
        let examClass = '';
        if (examLabel === 'carte_resident_10ans') {
            examLabel = currentLang === 'fr' ? 'Carte 10 ans' : currentLang === 'zh' ? '十年居留' : '10-year card';
            examClass = 'type-resident';
        } else if (examLabel === 'carte_sejour_4ans') {
            examLabel = currentLang === 'fr' ? 'Carte 2-4 ans' : currentLang === 'zh' ? '多年居留' : '2-4 year card';
            examClass = 'type-sejour';
        } else if (examLabel === 'nationalite_francaise') {
            examLabel = currentLang === 'fr' ? 'Nationalité' : currentLang === 'zh' ? '法国国籍' : 'Nationality';
            examClass = 'type-nationalite';
        }
        
        const displayName = fb.is_public ? fb.student_name : (currentLang === 'fr' ? 'Anonyme' : currentLang === 'zh' ? '匿名' : 'Anonymous');
        const isAnonymous = !fb.is_public;
        
        html += `
            <div class="feedback-card">
                <div class="feedback-card-header">
                    <div class="feedback-card-name">
                        ${escapeHtml(displayName)}
                        ${isAnonymous ? `<span class="badge-anonymous">${t.feedbackAnonymous || 'Anonyme'}</span>` : ''}
                    </div>
                    <div class="feedback-card-score">
                        <span class="total">${avg.toFixed(1)}</span>
                        <span class="stars">${starsHtml}</span>
                    </div>
                </div>
                <div class="feedback-card-meta">
                    ${examLabel ? `<span class="badge-exam ${examClass}">${t.feedbackExamType || 'Examen'}: ${escapeHtml(examLabel)}</span>` : ''}
                    ${fb.exam_score !== null && fb.exam_score !== undefined ? `<span>📝 ${t.feedbackScore || 'Score'}: ${fb.exam_score}/40</span>` : ''}
                    <span>📅 ${new Date(fb.created_at).toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : currentLang === 'zh' ? 'zh-CN' : 'en-GB')}</span>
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
            loadMoreBtn.style.display = 'block';
            const span = loadMoreBtn.querySelector('span');
            if (span) {
                span.textContent = t.loadMoreText || 'Voir plus d\'avis';
            }
        } else {
            loadMoreBtn.style.display = 'none';
        }
    }
}

function renderPreciseStars(score) {
    const clampedScore = Math.max(0, Math.min(5, score));
    const fullStars = Math.floor(clampedScore);
    const decimalPart = clampedScore - fullStars;
    
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '★';
    }
    
    if (clampedScore < 5 && fullStars < 5) {
        starsHtml += '⯨';
    }
    
    const remaining = 5 - fullStars - (clampedScore < 5 && fullStars < 5 ? 1 : 0);
    for (let i = 0; i < remaining; i++) {
        starsHtml += '☆';
    }
    
    return starsHtml;
}

function loadMoreFeedback() {
    feedbackDisplayCount += FEEDBACK_INCREMENT;
    renderFeedbacks();
}

function updateFeedbackCount() {
    const countEl = document.getElementById('feedbackCount');
    const t = translations[currentLang] || translations.fr;
    if (countEl) {
        countEl.textContent = `${allFeedbacks.length} ${t.feedbackCountLabel || 'avis'}`;
    }
}

// ==================== 平滑滚动 ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== 窗口大小变化 ====================
function initResizeHandler() {
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024) {
            const hamburgerBtn = document.getElementById('hamburgerBtn');
            const navLinks = document.getElementById('navLinks');
            if (hamburgerBtn && navLinks) {
                hamburgerBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
}

// ==================== PWA功能 ====================
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .catch(error => {
                    console.log('Service Worker注册失败:', error);
                });
        });
    }
}

function copyWechat() {
    const wechatText = 'qfparis';
    navigator.clipboard.writeText(wechatText).then(() => {
        showToast(
            currentLang === 'fr' ? 'WeChat copié' : currentLang === 'zh' ? '微信号已复制' : 'WeChat copied',
            currentLang === 'fr' ? 'ID WeChat copié dans le presse-papier' : currentLang === 'zh' ? '微信号已复制到剪贴板' : 'WeChat ID copied to clipboard',
            'success'
        );
    }).catch(() => {
        showToast(
            currentLang === 'fr' ? 'Erreur' : currentLang === 'zh' ? '复制失败' : 'Copy failed',
            currentLang === 'fr' ? 'Impossible de copier' : currentLang === 'zh' ? '无法复制微信号' : 'Could not copy the WeChat ID',
            'error'
        );
    });
}

function checkPWAInstallable() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        document.getElementById('pwa-install-button').style.display = 'block';
    });
    if (isIOS && !isStandalone) {
        document.getElementById('pwa-install-button').style.display = 'block';
    }
}

function showInstallGuide() {
    document.getElementById('pwa-install-guide').style.display = 'flex';
    showInstructions(isIOS ? 'ios' : 'android');
}

function closeInstallGuide() {
    document.getElementById('pwa-install-guide').style.display = 'none';
}

function showInstructions(device) {
    document.getElementById('iosBtn').classList.toggle('active', device === 'ios');
    document.getElementById('androidBtn').classList.toggle('active', device === 'android');
    document.getElementById('ios-instructions').classList.toggle('active', device === 'ios');
    document.getElementById('android-instructions').classList.toggle('active', device === 'android');
}

function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                document.getElementById('pwa-install-button').style.display = 'none';
                closeInstallGuide();
            }
            deferredPrompt = null;
        });
    } else {
        showInstallGuide();
    }
}

function updateOnlineStatus() {
    const offlineNotice = document.getElementById('offline-notice');
    if (offlineNotice) {
        offlineNotice.style.display = navigator.onLine ? 'none' : 'block';
    }
}

// ==================== 加载统计数据 ====================
async function loadStats() {
    try {
        const supabase = window.supabaseAuth.getSupabaseClient();
        
        const { count: totalCount, error: totalError } = await supabase
            .from('users')
            .select('*', { count: 'exact', head: true })
            .in('role', ['stu', 'stu_all', 'user']);
        if (totalError) throw totalError;
        
        const studentCount = totalCount || 0;
        let avgScore = 0;
        try {
            const { data: feedbackData, error: feedbackError } = await supabase
                .from('student_feedback')
                .select('total_score');
            if (!feedbackError && feedbackData && feedbackData.length > 0) {
                const total = feedbackData.reduce((sum, f) => sum + (f.total_score || 0), 0);
                avgScore = total / feedbackData.length;
            }
        } catch (e) {
            console.log('评价数据加载跳过');
        }
        
        const studentNumberEl = document.getElementById('statStudentNumber');
        const avgScoreEl = document.getElementById('fbAvgScoreStat');
        
        if (studentNumberEl) studentNumberEl.textContent = studentCount > 0 ? studentCount : '—';
        if (avgScoreEl) avgScoreEl.textContent = avgScore > 0 ? avgScore.toFixed(1) : '—';
        
        console.log('📊 KPI加载成功:', { students: studentCount, avgScore: avgScore.toFixed(1) });
        
    } catch (error) {
        console.error('加载统计数据失败:', error);
        const studentNumberEl = document.getElementById('statStudentNumber');
        const avgScoreEl = document.getElementById('fbAvgScoreStat');
        if (studentNumberEl) studentNumberEl.textContent = '—';
        if (avgScoreEl) avgScoreEl.textContent = '—';
    }
}

// ==================== DOM加载完成 ====================
document.addEventListener('DOMContentLoaded', function() {
    // 语言切换抛错也不能阻断后面的 initAuthUI / initHamburger
    try { switchLanguage(currentLang); } catch (e) { if (window.console) console.error('[examen-civique] switchLanguage failed:', e); }
    
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.expiryDate) {
        const expiryDate = new Date(currentUser.expiryDate);
        const today = new Date();
        if (expiryDate < today) {
            sessionStorage.removeItem('currentUser');
            console.log("页面加载时发现过期账户，已清除");
            setTimeout(() => {
                showToast(
                    currentLang === 'fr' ? 'Compte expiré' : currentLang === 'zh' ? '账户已过期' : 'Account expired',
                    currentLang === 'fr' ? 'Votre compte a expiré. Veuillez vous reconnecter.' : currentLang === 'zh' ? '您的账户已过期，请重新登录。' : 'Your account has expired. Please log in again.',
                    'error'
                );
            }, 500);
        }
    }
    
    initAuthUI();
    initHamburger();
    initFAQ();
    initSmoothScroll();
    initResizeHandler();
    registerServiceWorker();
    // Installation PWA : bouton unique géré par lang.js (MV Install).
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();
    
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('userDropdown');
        const userInfo = document.getElementById('userInfo');
        if (dropdown && userInfo && !userInfo.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key !== 'Escape') return;
        closeLoginModal();
        closeProfileModal();
        closeInstallGuide();
        const dd = document.getElementById('userDropdown');
        if (dd) dd.classList.remove('show');
    });
    
    loadStats();
    loadFeedbacks();
});

// ==================== 暴露全局函数 ====================
window.switchLanguage = switchLanguage;
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
window.handleLogin = handleLogin;
window.showProfileModal = showProfileModal;
window.closeProfileModal = closeProfileModal;
window.updateProfile = updateProfile;
window.toggleUserMenu = toggleUserMenu;
window.logout = logout;
window.showInstallGuide = showInstallGuide;
window.closeInstallGuide = closeInstallGuide;
window.showInstructions = showInstructions;
window.installPWA = installPWA;
window.copyWechat = copyWechat;
window.fixTestButtons = fixTestButtons;
window.toggleFAQAnswers = toggleFAQAnswers;
window.loadMoreFeedback = loadMoreFeedback;
window.loadFeedbacks = loadFeedbacks;

// ============================================
// PROMO VIDEO (copié de index_script.js) : YouTube, source selon la langue (admin → Outils → Vidéos)
// Vidéo YouTube : duVrbm8ZAqo — mêmes réglages que la vidéo promo de l'accueil
// ============================================
const promoVideoEl = document.getElementById('promoVideo');
const vpSlot     = document.getElementById('vpSlot');
const vpPlayer   = document.getElementById('vpPlayer');
const vpSurface  = document.getElementById('vpSurface');
const vpPlay     = document.getElementById('vpPlay');
const vpMute     = document.getElementById('vpMute');
const vpClose    = document.getElementById('vpClose');
const vpBack     = document.getElementById('vpBack');
const vpProgress = document.getElementById('vpProgress');
const vpFill     = document.getElementById('vpFill');
const videoSection = promoVideoEl ? promoVideoEl.closest('.video-section') : null;

// Lecteur YouTube uniquement (plus de secours MP4 local)
const vid = { kind: null, yt: null, ytState: -1 };
let userPaused = false;
let dismissed  = false;
let currentVideoId = promoVideoEl ? (promoVideoEl.dataset.youtubeId || '') : '';
const fallbackVideoId = currentVideoId;
let desiredVideoId = currentVideoId;
let videoConfigPromise = null;

const V = {
  ready()    { return vid.kind !== null; },
  playing()  { return vid.kind === 'yt' && (vid.ytState === 1 || vid.ytState === 3); },
  ended()    { return vid.kind === 'yt' && vid.ytState === 0; },
  muted()    { return vid.kind === 'yt' ? vid.yt.isMuted() : true; },
  duration() { return vid.kind === 'yt' ? vid.yt.getDuration() : 0; },
  time()     { return vid.kind === 'yt' ? vid.yt.getCurrentTime() : 0; },
  seek(t)    { if (vid.kind === 'yt') vid.yt.seekTo(t, true); },
  play()     { if (vid.kind === 'yt') vid.yt.playVideo(); },
  pause()    { if (vid.kind === 'yt') vid.yt.pauseVideo(); },
  setMuted(m) {
    if (vid.kind === 'yt') { m ? vid.yt.mute() : (vid.yt.unMute(), vid.yt.getVolume() === 0 && vid.yt.setVolume(100)); }
  }
};

// Source selon la langue d'interface (réglée dans l'admin, app_config).
// Sans configuration en base : repli sur la vidéo historique du data-youtube-id.
function applyVideoSource() {
  if (!promoVideoEl || !window.MVVideo) return Promise.resolve();
  if (!videoConfigPromise) videoConfigPromise = MVVideo.load();
  return videoConfigPromise.then(result => {
    const id = MVVideo.resolve(result, 'civique', currentLang) || fallbackVideoId;
    desiredVideoId = id;
    if (!id) return; // ne jamais masquer la section vidéo
    if (videoSection) videoSection.style.display = '';
    if (id === currentVideoId) return;
    currentVideoId = id;
    if (vid.kind === 'yt' && vid.yt) {
      vid.ytState = -1;
      if (userPaused || dismissed) vid.yt.cueVideoById(id);
      else vid.yt.loadVideoById(id);
      updateVideoUI();
    }
  }).catch(() => {});
}

function setLabel(el, text) {
  el.setAttribute('aria-label', text);
  el.setAttribute('title', text);
}

function updateVideoUI() {
  if (!promoVideoEl) return;
  // Libellés du lecteur (cette page n'a pas le `dict` de l'accueil : libellés locaux FR/ZH/EN)
  const vidLabels = {
    fr: { vidLblPlay: 'Lecture', vidLblPause: 'Pause', vidLblMute: 'Couper le son', vidLblUnmute: 'Activer le son', vidLblClose: 'Fermer', vidLblBack: 'Retour à la vidéo', vidLblSeek: 'Progression' },
    zh: { vidLblPlay: '播放', vidLblPause: '暂停', vidLblMute: '静音', vidLblUnmute: '取消静音', vidLblClose: '关闭', vidLblBack: '回到视频', vidLblSeek: '进度' },
    en: { vidLblPlay: 'Play', vidLblPause: 'Pause', vidLblMute: 'Mute', vidLblUnmute: 'Unmute', vidLblClose: 'Close', vidLblBack: 'Back to video', vidLblSeek: 'Progress' }
  };
  const t = vidLabels[currentLang] || vidLabels.fr;
  const playing = V.playing();
  vpPlayer.classList.toggle('is-paused', !playing);
  vpPlayer.classList.toggle('is-muted', V.muted());
  const playLabel = playing ? t.vidLblPause : t.vidLblPlay;
  setLabel(vpSurface, playLabel);
  setLabel(vpPlay, playLabel);
  setLabel(vpMute, V.muted() ? t.vidLblUnmute : t.vidLblMute);
  setLabel(vpClose, t.vidLblClose);
  setLabel(vpBack, t.vidLblBack);
  vpProgress.setAttribute('aria-label', t.vidLblSeek);
}

function tickProgress() {
  const d = V.duration();
  vpFill.style.width = d ? (V.time() / d * 100) + '%' : '0%';
}
let progressTimer = null;
function startProgress() { if (!progressTimer) progressTimer = setInterval(tickProgress, 250); }
function stopProgress()  { clearInterval(progressTimer); progressTimer = null; tickProgress(); }
function onStateChange() { V.playing() ? startProgress() : stopProgress(); updateVideoUI(); }

let videoFallbackTried = false;
function hideVideoSection() {
  // Ne jamais faire disparaître la section : garder l'affichage et,
  // si la vidéo configurée échoue, revenir une fois à la vidéo historique.
  if (videoSection) videoSection.style.display = '';
  if (!videoFallbackTried && fallbackVideoId && currentVideoId !== fallbackVideoId) {
    videoFallbackTried = true;
    currentVideoId = fallbackVideoId; desiredVideoId = fallbackVideoId;
    if (vid.kind === 'yt' && vid.yt) { try { vid.yt.loadVideoById(fallbackVideoId); } catch (e) {} }
  }
}

// ----- Lecteur YouTube (source selon la langue, réglée dans l'admin) -----
function useYouTube() {
  window.onYouTubeIframeAPIReady = function () {
    if (!desiredVideoId) desiredVideoId = fallbackVideoId;
    vid.yt = new YT.Player(promoVideoEl, {
      host: 'https://www.youtube-nocookie.com',
      videoId: desiredVideoId,
      playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, playsinline: 1,
                    rel: 0, iv_load_policy: 3, modestbranding: 1, fs: 0 },
      events: {
        onReady: () => { vid.kind = 'yt'; tickProgress(); updateVideoUI(); applyVideoSource(); },
        onStateChange: e => { vid.ytState = e.data; onStateChange(); },
        onError: hideVideoSection // vidéo privée, supprimée, intégration désactivée…
      }
    });
  };
  const api = document.createElement('script');
  api.src = 'https://www.youtube.com/iframe_api';
  api.onerror = hideVideoSection;
  document.head.appendChild(api);
}

if (promoVideoEl) {
  // Lire la configuration d'abord (max ~2,5 s), sinon vidéo historique,
  // puis applyVideoSource() basculera dès que la config arrive.
  Promise.race([
    applyVideoSource(),
    new Promise(r => setTimeout(r, 2500))
  ]).then(useYouTube);
  document.addEventListener('mv:langchange', function () { applyVideoSource(); });

  function togglePlay() {
    if (!V.ready()) return;
    if (V.playing()) { userPaused = true; V.pause(); }
    else { userPaused = false; if (V.ended()) V.seek(0); V.play(); }
  }
  vpSurface.addEventListener('click', togglePlay);
  vpPlay.addEventListener('click', togglePlay);

  vpMute.addEventListener('click', () => {
    if (!V.ready()) return;
    V.setMuted(!V.muted());
    updateVideoUI();
    setTimeout(updateVideoUI, 60); // YouTube met à jour isMuted() avec un léger décalage
  });

  vpProgress.addEventListener('click', e => {
    const d = V.duration(); if (!d) return;
    const r = vpProgress.getBoundingClientRect();
    V.seek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * d);
    setTimeout(tickProgress, 100);
  });
  vpProgress.addEventListener('keydown', e => {
    const d = V.duration(); if (!d) return;
    if (e.key === 'ArrowRight') V.seek(Math.min(d, V.time() + 5));
    if (e.key === 'ArrowLeft')  V.seek(Math.max(0, V.time() - 5));
    setTimeout(tickProgress, 100);
  });

  // ----- Fenêtre flottante -----
  const setFloating = on => vpPlayer.classList.toggle('is-floating', on);
  vpClose.addEventListener('click', () => { dismissed = true; userPaused = true; V.pause(); setFloating(false); });
  vpBack.addEventListener('click', () => {
    const navOffset = document.querySelector('.main-nav')?.offsetHeight || 0;
    window.scrollTo({ top: vpSlot.getBoundingClientRect().top + window.pageYOffset - navOffset - 30, behavior: 'smooth' });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      // Règle : dès que l'emplacement d'origine n'est plus à l'écran
      // (défilement vers le bas OU vers le haut), la vidéo suit en
      // fenêtre flottante ; dès qu'il redevient visible, elle y retourne.
      setFloating(!entry.isIntersecting && !dismissed);
    }, { threshold: 0 }).observe(vpSlot);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) V.pause();
    else if (!userPaused && !V.ended()) V.play();
  });

  updateVideoUI();
}
