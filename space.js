/* ============================================================================
   space.js — Mille Voiles · 千帆协会 · Espace unifié (une page, des onglets)
   ----------------------------------------------------------------------------
   Remplace la modale profil + ses liens « Mes pages » (examen-civique) par
   une vraie page, par rôle :
     - étudiant      : Informations personnelles | Progression | Mes cours
     - enseignant    : Informations personnelles | Mes cours et élèves
     - administrateur: Informations personnelles | Administration
   Les onglets Progression / Cours / Administration intègrent les pages
   existantes (dashboard-etudiant.html, student.html, teacher.html,
   admin.html) en iframe même origine, avec le même token que les liens
   d'avant : aucune fonction n'est perdue, rien n'est réécrit.
   L'onglet Informations personnelles reprend le formulaire de la modale
   profil (examen-civique.js : updateProfile) avec les mêmes règles :
   mot de passe actuel vérifié avant toute modification, écriture par id
   dans la table users, sessionStorage synchronisé, MV.alert trilingue.
   Authentification : on ne crée rien de nouveau. Token ?token= décodé
   comme dans student.html / dashboard-etudiant.html, sinon
   sessionStorage.currentUser (posé à la connexion). Sans les deux :
   alerte + retour vers /examen-civique/ (comme les autres pages).
   Langue : dictionnaire propre enregistré via MVLang.register, clé
   unique siteLang, une seule langue affichée à la fois.
   ========================================================================== */
(function () {
    'use strict';

    // ------------------------------------------------------------------
    // Dictionnaire trilingue (enregistré dans lang.js, clé unique siteLang)
    // ------------------------------------------------------------------
    var DICT = {
        fr: {
            'space.pageTitle': 'Mon espace',
            'space.pageTitleStudent': 'Espace étudiant',
            'space.pageTitleTeacher': 'Espace enseignant',
            'space.pageTitleAdmin': 'Espace administrateur',
            'space.back': 'Retour',
            'space.backConfirmTitle': 'Retourner à la page précédente ?',
            'space.backToCivique': "Retour à l'examen civique",
            'space.tabProfile': 'Informations personnelles',
            'space.tabProgress': 'Progression',
            'space.tabCourses': 'Mes cours',
            'space.tabCoursesTeacher': 'Mes cours et élèves',
            'space.tabAdmin': 'Administration',
            'space.infoTitle': 'Informations du compte',
            'space.typeLabel': 'Type',
            'space.expiryLabel': "Accès jusqu'au",
            'space.unlimited': 'Illimité',
            'space.usernameLabel': "Nom d'utilisateur",
            'space.emailLabel': 'Email actuel',
            'space.editTitle': 'Modifier mes informations',
            'space.currentPasswordLabel': 'Mot de passe actuel',
            'space.currentPasswordPh': 'Entrez votre mot de passe actuel',
            'space.newUsernameLabel': "Nouveau nom d'utilisateur",
            'space.newUsernamePh': "Entrez votre nouveau nom d'utilisateur",
            'space.newUsernameHelp': 'Laissez vide pour ne pas modifier',
            'space.newEmailLabel': 'Nouvel email',
            'space.newEmailPh': 'Entrez votre nouvel email',
            'space.newEmailHelp': 'Laissez vide pour ne pas modifier',
            'space.newPasswordLabel': 'Nouveau mot de passe',
            'space.newPasswordPh': 'Entrez votre nouveau mot de passe',
            'space.newPasswordHelp': 'Minimum 6 caractères - Laissez vide pour ne pas modifier',
            'space.confirmPasswordLabel': 'Confirmer le mot de passe',
            'space.confirmPasswordPh': 'Confirmez votre nouveau mot de passe',
            'space.save': 'Mettre à jour',
            'space.reset': 'Réinitialiser',
            'space.saving': 'Mise à jour...',
            'space.noChange': 'Veuillez modifier au moins un champ',
            'space.usernameTooShort': "Le nom d'utilisateur doit contenir au moins 2 caractères",
            'space.emailInvalid': 'Veuillez entrer une adresse email valide',
            'space.passwordTooShort': 'Le mot de passe doit contenir au moins 6 caractères',
            'space.passwordMismatch': 'Les mots de passe ne correspondent pas',
            'space.userNotFound': 'Utilisateur non trouvé',
            'space.updateError': 'Erreur lors de la mise à jour',
            'space.connectionError': 'Erreur de connexion',
            'space.currentPasswordError': 'Mot de passe actuel incorrect',
            'space.nameTakenError': "Ce nom d'utilisateur est déjà utilisé",
            'space.emailTakenError': 'Cet email est déjà utilisé',
            'space.nameUpdated': "Nom d'utilisateur mis à jour",
            'space.emailUpdated': 'Email mis à jour',
            'space.passwordUpdated': 'Mot de passe mis à jour',
            'space.profileSuccess': 'Informations mises à jour avec succès',
            'space.updateFailedTitle': 'Échec de la mise à jour',
            'space.successTitle': 'Succès',
            'space.tokenMissing': 'Veuillez vous connecter pour accéder à votre espace.',
            'space.errorTitle': 'Erreur',
            'space.frameLoading': 'Chargement...',
            'space.roleStudent': 'Étudiant',
            'space.roleTeacher': 'Enseignant',
            'space.roleAdmin': 'Administrateur'
        },
        zh: {
            'space.pageTitle': '我的空间',
            'space.pageTitleStudent': '学生空间',
            'space.pageTitleTeacher': '教师空间',
            'space.pageTitleAdmin': '管理空间',
            'space.back': '返回',
            'space.backConfirmTitle': '返回上一页？',
            'space.backToCivique': '返回公民考试页',
            'space.tabProfile': '个人信息',
            'space.tabProgress': '学习进度',
            'space.tabCourses': '我的课程',
            'space.tabCoursesTeacher': '我的课程与学生',
            'space.tabAdmin': '管理后台',
            'space.infoTitle': '账户信息',
            'space.typeLabel': '类型',
            'space.expiryLabel': '有效期至',
            'space.unlimited': '无限期',
            'space.usernameLabel': '用户名',
            'space.emailLabel': '当前邮箱',
            'space.editTitle': '修改我的信息',
            'space.currentPasswordLabel': '当前密码',
            'space.currentPasswordPh': '请输入当前密码',
            'space.newUsernameLabel': '新用户名',
            'space.newUsernamePh': '请输入新用户名',
            'space.newUsernameHelp': '留空表示不修改',
            'space.newEmailLabel': '新邮箱',
            'space.newEmailPh': '请输入新邮箱',
            'space.newEmailHelp': '留空表示不修改',
            'space.newPasswordLabel': '新密码',
            'space.newPasswordPh': '请输入新密码',
            'space.newPasswordHelp': '最少6个字符 - 留空表示不修改',
            'space.confirmPasswordLabel': '确认密码',
            'space.confirmPasswordPh': '请再次输入新密码',
            'space.save': '保存',
            'space.reset': '重置',
            'space.saving': '更新中...',
            'space.noChange': '请至少修改一项',
            'space.usernameTooShort': '用户名至少需要2个字符',
            'space.emailInvalid': '请输入有效的邮箱地址',
            'space.passwordTooShort': '密码至少需要6个字符',
            'space.passwordMismatch': '两次输入的密码不匹配',
            'space.userNotFound': '找不到该用户',
            'space.updateError': '更新时出错',
            'space.connectionError': '连接错误',
            'space.currentPasswordError': '当前密码错误',
            'space.nameTakenError': '该用户名已被使用',
            'space.emailTakenError': '该邮箱已被使用',
            'space.nameUpdated': '用户名已更新',
            'space.emailUpdated': '邮箱已更新',
            'space.passwordUpdated': '密码已更新',
            'space.profileSuccess': '信息更新成功',
            'space.updateFailedTitle': '更新失败',
            'space.successTitle': '成功',
            'space.tokenMissing': '请先登录以访问您的空间。',
            'space.errorTitle': '错误',
            'space.frameLoading': '加载中...',
            'space.roleStudent': '学生',
            'space.roleTeacher': '教师',
            'space.roleAdmin': '管理员'
        },
        en: {
            'space.pageTitle': 'My space',
            'space.pageTitleStudent': 'Student space',
            'space.pageTitleTeacher': 'Teacher space',
            'space.pageTitleAdmin': 'Admin space',
            'space.back': 'Back',
            'space.backConfirmTitle': 'Go back to the previous page?',
            'space.backToCivique': 'Back to the civic exam page',
            'space.tabProfile': 'Personal information',
            'space.tabProgress': 'My progress',
            'space.tabCourses': 'My courses',
            'space.tabCoursesTeacher': 'My courses & students',
            'space.tabAdmin': 'Administration',
            'space.infoTitle': 'Account information',
            'space.typeLabel': 'Type',
            'space.expiryLabel': 'Access until',
            'space.unlimited': 'Unlimited',
            'space.usernameLabel': 'Username',
            'space.emailLabel': 'Current email',
            'space.editTitle': 'Edit my information',
            'space.currentPasswordLabel': 'Current password',
            'space.currentPasswordPh': 'Enter your current password',
            'space.newUsernameLabel': 'New username',
            'space.newUsernamePh': 'Enter your new username',
            'space.newUsernameHelp': 'Leave empty to keep unchanged',
            'space.newEmailLabel': 'New email',
            'space.newEmailPh': 'Enter your new email',
            'space.newEmailHelp': 'Leave empty to keep unchanged',
            'space.newPasswordLabel': 'New password',
            'space.newPasswordPh': 'Enter your new password',
            'space.newPasswordHelp': 'Minimum 6 characters - Leave empty to keep unchanged',
            'space.confirmPasswordLabel': 'Confirm password',
            'space.confirmPasswordPh': 'Confirm your new password',
            'space.save': 'Save',
            'space.reset': 'Reset',
            'space.saving': 'Updating...',
            'space.noChange': 'Please change at least one field',
            'space.usernameTooShort': 'The username must contain at least 2 characters',
            'space.emailInvalid': 'Please enter a valid email address',
            'space.passwordTooShort': 'The password must contain at least 6 characters',
            'space.passwordMismatch': 'The passwords do not match',
            'space.userNotFound': 'User not found',
            'space.updateError': 'Error during update',
            'space.connectionError': 'Connection error',
            'space.currentPasswordError': 'Current password is incorrect',
            'space.nameTakenError': 'This username is already taken',
            'space.emailTakenError': 'This email is already in use',
            'space.nameUpdated': 'Username updated',
            'space.emailUpdated': 'Email updated',
            'space.passwordUpdated': 'Password updated',
            'space.profileSuccess': 'Information updated successfully',
            'space.updateFailedTitle': 'Update failed',
            'space.successTitle': 'Success',
            'space.tokenMissing': 'Please sign in to access your space.',
            'space.errorTitle': 'Error',
            'space.frameLoading': 'Loading...',
            'space.roleStudent': 'Student',
            'space.roleTeacher': 'Teacher',
            'space.roleAdmin': 'Administrator'
        }
    };

    if (window.MVLang && typeof window.MVLang.register === 'function') {
        window.MVLang.register(DICT);
    }

    function lang() {
        try {
            if (window.MVLang && typeof window.MVLang.get === 'function') return window.MVLang.get();
        } catch (e) { /* ignore */ }
        try {
            var s = localStorage.getItem('siteLang');
            if (s === 'zh' || s === 'en' || s === 'fr') return s;
        } catch (e) { /* ignore */ }
        return 'fr';
    }

    function t(key) {
        var l = lang();
        if (DICT[l] && DICT[l][key] !== undefined) return DICT[l][key];
        if (DICT.fr[key] !== undefined) return DICT.fr[key];
        return key;
    }

    function esc(s) {
        if (s === null || s === undefined) return '';
        return String(s).replace(/[&<>]/g, function (m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            return '&gt;';
        });
    }

    // ------------------------------------------------------------------
    // Utilisateur courant : token ?token= d'abord, sinon sessionStorage
    // (même décodage que student.html / dashboard-etudiant.html).
    // ------------------------------------------------------------------
    var currentUser = null;
    var currentRole = 'student'; // 'student' | 'teacher' | 'admin'
    var currentTab = null;
    var resizeTimer = null;

    function decodeToken(token) {
        if (!token) return null;
        try {
            return JSON.parse(decodeURIComponent(atob(token)));
        } catch (e) {
            try { return JSON.parse(atob(token)); } catch (e2) {
                try { return JSON.parse(decodeURIComponent(token)); } catch (e3) { return null; }
            }
        }
    }

    function getCurrentUser() {
        var params = new URLSearchParams(window.location.search);
        var tokenData = decodeToken(params.get('token'));
        if (tokenData && tokenData.userId) {
            return {
                id: tokenData.userId,
                name: tokenData.name || '',
                type: tokenData.type || '',
                role: tokenData.role || 'user',
                expiryDate: tokenData.expiry ? new Date(tokenData.expiry).toISOString() : null,
                email: tokenData.email || '',
                modules: tokenData.modules || [],
                daysLeft: tokenData.daysLeft
            };
        }
        try {
            var raw = sessionStorage.getItem('currentUser');
            if (raw) {
                var u = JSON.parse(raw);
                if (u && u.id) return u;
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    // Même format que examen-civique.js generatePageToken : les pages
    // intégrées en iframe le décodent de la même façon.
    function generatePageToken(page, user) {
        var expiryTimestamp = null;
        if (user.expiryDate) expiryTimestamp = new Date(user.expiryDate).getTime();
        var data = {
            page: page,
            userId: user.id,
            name: user.name || '',
            type: user.type,
            role: user.role || 'user',
            daysLeft: user.daysLeft,
            expiry: expiryTimestamp,
            modules: user.modules || [],
            timestamp: Date.now()
        };
        return btoa(encodeURIComponent(JSON.stringify(data)));
    }

    function resolveRole(user) {
        var role = (user && user.role) || '';
        if (role === 'admin') return 'admin';
        if (role === 'teacher') return 'teacher';
        return 'student';
    }

    function roleLabel() {
        if (currentRole === 'admin') return t('space.roleAdmin');
        if (currentRole === 'teacher') return t('space.roleTeacher');
        return t('space.roleStudent');
    }

    function pageTitleKey() {
        if (currentRole === 'admin') return 'space.pageTitleAdmin';
        if (currentRole === 'teacher') return 'space.pageTitleTeacher';
        return 'space.pageTitleStudent';
    }

    // ------------------------------------------------------------------
    // Onglets par rôle (mêmes destinations que l'ancien menu « Mes pages »)
    // ------------------------------------------------------------------
    function tabConfig() {
        var token = generatePageToken('dashboard', currentUser);
        var enc = encodeURIComponent(token);
        var typeParam = '&type=' + encodeURIComponent(currentUser.type || '');
        if (currentRole === 'admin') {
            return [
                { id: 'profile', cat: 'profile', icon: 'fa-user-pen', labelKey: 'space.tabProfile' },
                { id: 'admin', cat: 'admin', icon: 'fa-shield-alt', labelKey: 'space.tabAdmin',
                  frame: 'frameAdmin', src: '/admin.html?token=' + enc }
            ];
        }
        if (currentRole === 'teacher') {
            return [
                { id: 'profile', cat: 'profile', icon: 'fa-user-pen', labelKey: 'space.tabProfile' },
                { id: 'courses', cat: 'courses', icon: 'fa-chalkboard-user', labelKey: 'space.tabCoursesTeacher',
                  frame: 'frameCourses', src: '/teacher.html?token=' + enc }
            ];
        }
        return [
            { id: 'profile', cat: 'profile', icon: 'fa-user-pen', labelKey: 'space.tabProfile' },
            { id: 'progress', cat: 'progress', icon: 'fa-chart-line', labelKey: 'space.tabProgress',
              frame: 'frameProgress', src: '/dashboard-etudiant.html?token=' + enc + typeParam },
            { id: 'courses', cat: 'courses', icon: 'fa-graduation-cap', labelKey: 'space.tabCourses',
              frame: 'frameCourses', src: '/student.html?token=' + enc + typeParam }
        ];
    }

    var tabs = [];

    function buildTabs() {
        tabs = tabConfig();
        var list = document.getElementById('tabsList');
        list.innerHTML = '';
        tabs.forEach(function (tab) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'admin-tab';
            btn.setAttribute('data-cat', tab.cat);
            btn.setAttribute('data-tab', tab.id);
            btn.innerHTML = '<i class="fas ' + tab.icon + '"></i> <span>' + esc(t(tab.labelKey)) + '</span>';
            btn.addEventListener('click', function () { switchTab(tab.id); });
            list.appendChild(btn);
        });
        document.getElementById('tabsNav').style.display = 'block';
    }

    function switchTab(tabId) {
        currentTab = tabId;
        document.querySelectorAll('#tabsList .admin-tab').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
        });
        document.querySelectorAll('.space-panel').forEach(function (panel) {
            panel.classList.toggle('active', panel.id === 'panel-' + tabId);
        });
        var tab = null;
        tabs.forEach(function (x) { if (x.id === tabId) tab = x; });
        if (tab && tab.frame) loadFrame(tab);
        if (resizeTimer) { clearInterval(resizeTimer); resizeTimer = null; }
        if (tab && tab.frame) {
            // Les pages intégrées chargent leurs données après coup :
            // on réajuste la hauteur tant que l'onglet est visible.
            resizeTimer = setInterval(function () {
                var f = document.getElementById(tab.frame);
                if (f) resizeFrame(f);
            }, 2000);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function loadFrame(tab) {
        var frame = document.getElementById(tab.frame);
        if (!frame) return;
        var loading = document.getElementById(tab.id + 'Loading');
        if (!frame.getAttribute('src')) {
            frame.addEventListener('load', function () {
                if (loading) loading.style.display = 'none';
                frame.style.display = 'block';
                resizeFrame(frame);
            });
            frame.setAttribute('src', tab.src);
        } else {
            if (loading) loading.style.display = 'none';
            frame.style.display = 'block';
            resizeFrame(frame);
        }
    }

    function resizeFrame(frame) {
        try {
            var doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
            if (!doc) return;
            var h = Math.max(
                doc.documentElement ? doc.documentElement.scrollHeight : 0,
                doc.body ? doc.body.scrollHeight : 0
            );
            if (h > 400) frame.style.height = Math.min(h + 20, 6000) + 'px';
        } catch (e) {
            // Origine différente ou contenu pas encore prêt : hauteur fixe.
            if (!frame.style.height || frame.style.height === '700px') frame.style.height = '1400px';
        }
    }

    // ------------------------------------------------------------------
    // Onglet Informations personnelles (ex-modale profil)
    // ------------------------------------------------------------------
    function fillProfile() {
        var u = currentUser;
        var typeLabel = u.type || '-';
        try {
            if (window.supabaseAuth && typeof window.supabaseAuth.getTypeLabel === 'function') {
                typeLabel = window.supabaseAuth.getTypeLabel(u.type);
            }
        } catch (e) { /* ignore */ }
        document.getElementById('spType').value = typeLabel;
        document.getElementById('spExpiry').value = u.expiryDate
            ? new Date(u.expiryDate).toLocaleDateString(lang() === 'fr' ? 'fr-FR' : lang() === 'zh' ? 'zh-CN' : 'en-GB')
            : t('space.unlimited');
        document.getElementById('spUsername').value = u.name || '';
        document.getElementById('spEmail').value = u.email || '';
    }

    function renderUserLine() {
        document.getElementById('spaceUserName').textContent = currentUser.name || '';
        var badge = document.getElementById('spaceRoleBadge');
        badge.textContent = roleLabel();
        badge.style.display = 'inline-block';
        // Le titre visible suit le rôle (comme l'ancien libellé du menu) ;
        // lang.js le remettrait à « Mon espace » générique, on repasse après.
        var titleEl = document.querySelector('[data-i18n="space.pageTitle"]');
        if (titleEl) titleEl.textContent = t(pageTitleKey());
        document.title = t(pageTitleKey()) + ' · Mille Voiles';
    }

    function syncTabsTop() {
        var header = document.getElementById('mainHeader');
        var tabsNav = document.getElementById('tabsNav');
        if (header && tabsNav) tabsNav.style.top = header.offsetHeight + 'px';
    }

    // --- Mêmes vérifications que examen-civique.js (par id, mot de passe
    // actuel vérifié dans la table users, espaces invisibles ignorés). ---
    async function updateStudentPassword(userId, currentPassword, newPassword) {
        try {
            currentPassword = (currentPassword == null ? '' : String(currentPassword)).trim();
            newPassword = (newPassword == null ? '' : String(newPassword)).trim();
            var supabase = window.supabaseAuth.getSupabaseClient();
            var fetched = await supabase.from('users').select('password').eq('id', userId).single();
            if (fetched.error || !fetched.data) {
                return { success: false, message: t('space.userNotFound') };
            }
            if ((fetched.data.password == null ? '' : String(fetched.data.password)).trim() !== currentPassword) {
                return { success: false, message: t('space.currentPasswordError') };
            }
            var updated = await supabase.from('users').update({ password: newPassword }).eq('id', userId).select().single();
            if (updated.error) return { success: false, message: t('space.updateError') };
            return { success: true, data: updated.data };
        } catch (e) {
            return { success: false, message: t('space.connectionError') };
        }
    }

    async function updateStudentName(userId, currentPassword, newName) {
        try {
            var supabase = window.supabaseAuth.getSupabaseClient();
            var fetched = await supabase.from('users').select('password').eq('id', userId).single();
            if (fetched.error || !fetched.data) {
                return { success: false, message: t('space.userNotFound') };
            }
            if ((fetched.data.password == null ? '' : String(fetched.data.password)).trim() !== (currentPassword == null ? '' : String(currentPassword)).trim()) {
                return { success: false, message: t('space.currentPasswordError') };
            }
            var check = await supabase.from('users').select('id').eq('name', newName).neq('id', userId).maybeSingle();
            if (check.data) return { success: false, message: t('space.nameTakenError') };
            var updated = await supabase.from('users').update({ name: newName }).eq('id', userId).select().single();
            if (updated.error) return { success: false, message: t('space.updateError') };
            return { success: true, data: updated.data };
        } catch (e) {
            return { success: false, message: t('space.connectionError') };
        }
    }

    async function updateStudentEmailWrapper(userId, currentPassword, newEmail) {
        try {
            var result = await window.supabaseAuth.updateStudentEmail(userId, currentPassword, newEmail);
            // updateStudentEmail renvoie ses messages en français uniquement :
            // on les traduit ici pour que la page suive la langue courante.
            if (!result.success && result.message) {
                var map = {
                    'Utilisateur non trouvé': t('space.userNotFound'),
                    'Mot de passe actuel incorrect': t('space.currentPasswordError'),
                    'Cet email est déjà utilisé': t('space.emailTakenError'),
                    'Erreur lors de la mise à jour': t('space.updateError'),
                    'Erreur de connexion': t('space.connectionError')
                };
                if (map[result.message]) result.message = map[result.message];
            }
            return result;
        } catch (e) {
            return { success: false, message: t('space.connectionError') };
        }
    }

    function showProfileError(msg) {
        var box = document.getElementById('spError');
        document.getElementById('spErrorMessage').textContent = msg;
        box.style.display = 'flex';
        document.getElementById('spSuccess').style.display = 'none';
    }

    function showProfileSuccess(msg) {
        var box = document.getElementById('spSuccess');
        document.getElementById('spSuccessMessage').textContent = msg;
        box.style.display = 'flex';
        document.getElementById('spError').style.display = 'none';
    }

    async function updateSpaceProfile(event) {
        event.preventDefault();
        var user = currentUser;
        if (!user) return;
        // Comme à la connexion : on ignore les espaces invisibles du clavier
        // / de la saisie automatique (iPad), le mot de passe reste sensible
        // à la casse.
        var currentPassword = document.getElementById('spCurrentPassword').value.trim();
        var newPassword = document.getElementById('spNewPassword').value.trim();
        var confirmPassword = document.getElementById('spConfirmPassword').value.trim();
        var newEmail = document.getElementById('spNewEmail').value.trim();
        var newUsername = document.getElementById('spNewUsername').value.trim();

        document.getElementById('spError').style.display = 'none';
        document.getElementById('spSuccess').style.display = 'none';

        if (!newPassword && !newEmail && !newUsername) {
            showProfileError(t('space.noChange'));
            return;
        }
        if (newUsername && newUsername.length < 2) {
            showProfileError(t('space.usernameTooShort'));
            return;
        }
        if (newEmail) {
            var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
            if (!emailRegex.test(newEmail)) {
                showProfileError(t('space.emailInvalid'));
                return;
            }
        }
        if (newPassword && newPassword.length < 6) {
            showProfileError(t('space.passwordTooShort'));
            return;
        }
        if (newPassword && newPassword !== confirmPassword) {
            showProfileError(t('space.passwordMismatch'));
            return;
        }

        var saveBtn = document.getElementById('spSaveBtn');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + esc(t('space.saving'));

        try {
            var hasError = false;
            var errorMsg = '';
            var changed = [];

            if (newEmail && newEmail !== user.email) {
                var emailResult = await updateStudentEmailWrapper(user.id, currentPassword, newEmail);
                if (!emailResult.success) {
                    hasError = true;
                    errorMsg = emailResult.message;
                } else {
                    user.email = newEmail;
                    changed.push(t('space.emailUpdated'));
                    syncSessionUser(user);
                }
            }

            if (newUsername && newUsername !== user.name && !hasError) {
                var nameResult = await updateStudentName(user.id, currentPassword, newUsername);
                if (!nameResult.success) {
                    hasError = true;
                    errorMsg = nameResult.message;
                } else {
                    user.name = newUsername;
                    changed.push(t('space.nameUpdated'));
                    syncSessionUser(user);
                }
            }

            if (newPassword && !hasError) {
                var pwdResult = await updateStudentPassword(user.id, currentPassword, newPassword);
                if (!pwdResult.success) {
                    hasError = true;
                    errorMsg = pwdResult.message;
                } else {
                    changed.push(t('space.passwordUpdated'));
                }
            }

            if (hasError) {
                showProfileError(errorMsg);
                if (window.MV && window.MV.alert) {
                    window.MV.alert(
                        { fr: 'Échec de la mise à jour', zh: '更新失败', en: 'Update failed' },
                        errorMsg, 'error'
                    );
                }
            } else {
                fillProfile();
                renderUserLine();
                var successText = changed.length ? changed.join(' · ') : t('space.profileSuccess');
                showProfileSuccess(successText);
                document.getElementById('spaceProfileForm').reset();
                if (window.MV && window.MV.alert) {
                    window.MV.alert(
                        { fr: 'Succès', zh: '成功', en: 'Success' },
                        successText, 'success'
                    );
                }
            }
        } catch (e) {
            showProfileError(t('space.connectionError'));
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>' + esc(t('space.save')) + '</span>';
        }
    }

    function syncSessionUser(user) {
        try {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
        } catch (e) { /* ignore */ }
    }

    // ------------------------------------------------------------------
    // Initialisation
    // ------------------------------------------------------------------
    async function init() {
        // Attendre supabase-config (comme student.html).
        var retries = 0;
        while (!window.supabaseAuth && retries < 20) {
            await new Promise(function (r) { setTimeout(r, 300); });
            retries++;
        }

        currentUser = getCurrentUser();
        if (!currentUser) {
            document.getElementById('noTokenBox').style.display = 'block';
            if (window.MV && window.MV.alert) {
                window.MV.alert(
                    { fr: 'Erreur', zh: '错误', en: 'Error' },
                    { fr: 'Veuillez vous connecter pour accéder à votre espace.',
                      zh: '请先登录以访问您的空间。',
                      en: 'Please sign in to access your space.' },
                    'error'
                ).then(function () { window.location.href = '/examen-civique/'; });
            } else {
                setTimeout(function () { window.location.href = '/examen-civique/'; }, 2000);
            }
            return;
        }

        currentRole = resolveRole(currentUser);
        renderUserLine();
        fillProfile();
        buildTabs();
        syncTabsTop();
        window.addEventListener('resize', syncTabsTop);
        switchTab('profile');

        document.getElementById('spResetBtn').addEventListener('click', function () {
            document.getElementById('spaceProfileForm').reset();
            document.getElementById('spError').style.display = 'none';
            document.getElementById('spSuccess').style.display = 'none';
        });

        document.getElementById('backBtn').addEventListener('click', async function () {
            if (window.MV && window.MV.confirm) {
                var ok = await window.MV.confirm(
                    { fr: 'Retourner à la page précédente ?', zh: '返回上一页？', en: 'Go back to the previous page?' },
                    '', 'warning'
                );
                if (!ok) return;
            }
            if (window.history.length > 1) window.history.back();
            else window.location.href = '/examen-civique/';
        });

        // Changement de langue : les libellés data-i18n sont repris par
        // lang.js ; on ne réaffiche que les valeurs dynamiques.
        document.addEventListener('mv:langchange', function () {
            renderUserLine();
            fillProfile();
            syncTabsTop();
            tabs.forEach(function (tab) {
                var btn = document.querySelector('#tabsList .admin-tab[data-tab="' + tab.id + '"] span');
                if (btn) btn.textContent = t(tab.labelKey);
            });
            if (currentTab) {
                var saveSpan = document.querySelector('#spSaveBtn span');
                if (saveSpan && !document.getElementById('spSaveBtn').disabled) saveSpan.textContent = t('space.save');
            }
        });
    }

    window.updateSpaceProfile = updateSpaceProfile;
    window.spaceSwitchTab = switchTab;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
