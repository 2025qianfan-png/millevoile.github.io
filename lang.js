// ============================================================================
// lang.js — Mille Voiles · 千帆协会 共享语言系统
//
// Règle unique : UNE seule clé, `siteLang` ('fr' | 'zh'), lue au chargement
// de chaque page. Chaque page enregistre ensuite son propre dictionnaire
// (MVLang.register) ; le dictionnaire partagé ci-dessous couvre la
// navigation, le pied de page et les libellés communs.
// - Le sélecteur de langue vit DANS la barre de navigation (jamais en
//   barre sticky séparée). Si une page a une <nav class="main-nav"> sans
//   sélecteur, lang.js en injecte un automatiquement.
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
            if (saved === 'fr' || saved === 'zh') return saved;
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
        }
    };

    // Dictionnaires de page enregistrés via MVLang.register({fr:{},zh:{}})
    // (le dernier enregistré gagne en cas de clé en double).
    var pageDicts = [];

    function register(dict) {
        if (dict && dict.fr && dict.zh) pageDicts.push(dict);
    }

    // Recherche : dictionnaires de page d'abord, puis dictionnaire partagé,
    // puis l'autre langue (pour ne jamais laisser un blanc).
    function lookup(key, lang) {
        var other = lang === 'fr' ? 'zh' : 'fr';
        var i, v;
        for (i = pageDicts.length - 1; i >= 0; i--) {
            v = pageDicts[i][lang] && pageDicts[i][lang][key];
            if (v !== undefined) return v;
        }
        v = shared[lang] && shared[lang][key];
        if (v !== undefined) return v;
        for (i = pageDicts.length - 1; i >= 0; i--) {
            v = pageDicts[i][other] && pageDicts[i][other][key];
            if (v !== undefined) return v;
        }
        v = shared[other] && shared[other][key];
        if (v !== undefined) return v;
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
        return null;
    }

    function applyLang(lang) {
        lang = (lang === 'fr' || lang === 'zh') ? lang : getLang();
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'fr';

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
        });
        Object.keys(keys).forEach(function (key) {
            var el = document.getElementById(key);
            if (!el || el.hasAttribute('data-i18n')) return;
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
        st.textContent = '.mv-lang-toggle{display:flex;gap:6px;align-items:center;margin-left:auto;flex-shrink:0}'
            + '.mv-lang-toggle .lang-btn{background:transparent;border:1.5px solid currentColor;border-radius:30px;padding:4px 14px;font-weight:600;font-size:.8rem;color:inherit;cursor:pointer;opacity:.75}'
            + '.mv-lang-toggle .lang-btn.active{background:#004080;border-color:#004080;color:#fff;opacity:1}'
            + '.mv-lang-toggle .lang-btn:hover:not(.active){opacity:1}';
        document.head.appendChild(st);
    }
    function bindStaticSwitchers() {
        // Sélecteurs posés en dur dans le HTML (ex. en-têtes de test) :
        // on les branche sur MVLang.set, sauf s'ils ont déjà un onclick.
        document.querySelectorAll('.mv-lang-toggle .lang-btn:not([onclick])').forEach(function (btn) {
            btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
        });
    }
    function injectSwitcher() {
        if (document.querySelector('.lang-btn, .language-toggle, .language-control')) return;
        var nav = document.querySelector('nav.main-nav');
        if (!nav) return;
        var wrap = document.createElement('div');
        wrap.className = 'lang-toggle mv-lang-toggle';
        wrap.innerHTML = '<button type="button" class="lang-btn" data-lang="fr">FR</button>'
            + '<button type="button" class="lang-btn" data-lang="zh">中文</button>';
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
        if (lang !== 'fr' && lang !== 'zh') return;
        saveLang(lang);
        applyLang(lang);
        fire(lang);
    }

    // Les pages qui gardent leur propre switchLanguage (ex. examen-civique)
    // signalent le changement via cet événement : on applique alors les
    // dictionnaires partagés/enregistrés pour rester synchronisé.
    document.addEventListener('mv:langchange', function (e) {
        if (e && e.detail && (e.detail.lang === 'fr' || e.detail.lang === 'zh')) applyLang(e.detail.lang);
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
