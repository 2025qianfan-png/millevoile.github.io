/* ============================================================================
   modal.js — Mille Voiles · 千帆协会 · 共享个性化弹框
   模板：test-etudiant/index.html 的 modal / showAlert / showConfirm
   （白卡 + 顶部彩色边框 + 大图标 + 居中 + 按钮行），样式照抄，不重新设计。
   用途：替代全站系统默认弹框 alert() / confirm() / prompt()，
   并让所有弹框文案跟着全局语言切换走（lang.js，唯一 key siteLang）。
   用法：
     MV.alert({fr:'Titre', zh:'标题', en:'Title'}, {fr:'Message', zh:'消息', en:'Message'}, 'info')
     MV.confirm({fr:'...', zh:'...', en:'...'}, {fr:'...', zh:'...', en:'...'}, 'warning')
       -> Promise<boolean>（确定 true / 取消 false）
     标题/消息也可以直接传字符串（原样显示，用于已按当前语言翻译好的文本，
     例如 admin.js 的 t() 返回值）。
   语言：siteLang 为 'zh' 显示中文，'en' 显示英文，其余显示法语。
   注意：prompt() 全站没有使用（只有 PWA 的 deferredPrompt），故不提供。
   ========================================================================== */
(function () {
    'use strict';

    var COLORS = {
        blue: '#004080', blue2: '#0066cc', yellow: '#ffd633',
        red: '#e74c3c', orange: '#f39c12', green: '#27ae60',
        dark: '#1f2a37', mid: '#666666', bg: '#f5f7fa'
    };

    var CSS = [
        '.mv-ov{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:1000;display:none;align-items:center;justify-content:center;padding:16px}',
        '.mv-ov.on{display:flex}',
        '.mv-mdl{background:#fff;border-radius:12px;padding:34px 28px;max-width:500px;width:100%;max-height:90dvh;overflow-y:auto;text-align:center;border-top:8px solid #004080;box-shadow:0 25px 80px rgba(0,0,0,.4);font-family:Montserrat,Open Sans,system-ui,-apple-system,"Segoe UI",sans-serif}',
        '.mv-mdl.warning{border-top-color:#f39c12}.mv-mdl.danger,.mv-mdl.error{border-top-color:#e74c3c}.mv-mdl.success{border-top-color:#27ae60}',
        '.mv-mi2{font-size:4rem;color:#004080;margin-bottom:10px;line-height:1}',
        '.mv-mdl.warning .mv-mi2{color:#f39c12}.mv-mdl.danger .mv-mi2,.mv-mdl.error .mv-mi2{color:#e74c3c}.mv-mdl.success .mv-mi2{color:#27ae60}',
        '.mv-mdl h3{margin:0 0 10px;color:#1f2a37;font-size:1.5rem;line-height:1.3}',
        '.mv-mm{color:#666;font-size:1rem;white-space:pre-line;text-align:center;line-height:1.6}',
        '.mv-mb{display:flex;gap:12px;justify-content:center;margin-top:22px}',
        '.mv-btn{flex:1;padding:12px 16px;border:0;border-radius:8px;cursor:pointer;font-weight:600;font-size:1rem;min-height:44px;font-family:inherit}',
        '.mv-btn.p{background:#004080;color:#fff}.mv-btn.p:hover{background:#0066cc}',
        '.mv-btn.d{background:#e74c3c;color:#fff}',
        '.mv-btn.g{background:#eef2f7;color:#1f2a37;border:1px solid #d5dce5}',
        '.mv-mdl.theme-francais{border-top-color:#e67e22}.mv-mdl.theme-francais .mv-mi2{color:#e67e22}.mv-mdl.theme-francais .mv-btn.p{background:#e67e22}.mv-mdl.theme-francais .mv-btn.p:hover{background:#f39c12}',
        '.mv-mdl.theme-civique{border-top-color:#004080}.mv-mdl.theme-civique .mv-mi2{color:#004080}.mv-mdl.theme-civique .mv-btn.p{background:#004080}.mv-mdl.theme-civique .mv-btn.p:hover{background:#0066cc}',
        '@media (max-width:480px){.mv-mdl{padding:28px 20px}.mv-mdl h3{font-size:1.3rem}.mv-mi2{font-size:3rem}}'
    ].join('\n');

    var ICONS = {
        info: 'info-circle', warning: 'question-circle', danger: 'exclamation-triangle',
        error: 'times-circle', success: 'check-circle'
    };

    var LABELS = {
        fr: { cancel: 'Annuler', ok: 'Confirmer', confirmTitle: 'Confirmation', infoTitle: 'Information' },
        zh: { cancel: '取消', ok: '确认', confirmTitle: '确认', infoTitle: '提示' },
        en: { cancel: 'Cancel', ok: 'Confirm', confirmTitle: 'Confirmation', infoTitle: 'Information' }
    };

    function lang() {
        try {
            var v = (window.localStorage && localStorage.getItem('siteLang')) || 'fr';
            v = String(v).toLowerCase();
            if (v.indexOf('zh') === 0) return 'zh';
            if (v.indexOf('en') === 0) return 'en';
        } catch (e) { /* localStorage 不可用时默认法语 */ }
        return 'fr';
    }

    function pick(v) {
        if (v && typeof v === 'object') {
            var l = lang();
            return v[l] != null ? v[l] : (v.fr != null ? v.fr : '');
        }
        return v == null ? '' : v;
    }

    function ensureStyle() {
        if (document.getElementById('mv-modal-style')) return;
        var s = document.createElement('style');
        s.id = 'mv-modal-style';
        s.textContent = CSS;
        document.head.appendChild(s);
    }

    function ensureOverlay() {
        ensureStyle();
        var ov = document.getElementById('mv-ov');
        if (ov) return ov;
        ov = document.createElement('div');
        ov.className = 'mv-ov';
        ov.id = 'mv-ov';
        ov.innerHTML = '<div class="mv-mdl" id="mv-mdl" role="dialog" aria-modal="true"></div>';
        document.body.appendChild(ov);
        return ov;
    }

    var currentResolve = null;

    function close(result) {
        var ov = document.getElementById('mv-ov');
        if (ov) ov.classList.remove('on');
        if (currentResolve) { var r = currentResolve; currentResolve = null; r(result); }
    }

    function modal(opts) {
        opts = opts || {};
        var type = opts.type || 'info';
        var ov = ensureOverlay();
        var m = document.getElementById('mv-mdl');
        // theme: 'francais' 橙色（法语课主题色 #e67e22）/ 'civique' 蓝色（公民考主题色 #004080）
        var theme = (opts.theme === 'francais' || opts.theme === 'civique') ? ' theme-' + opts.theme : '';
        m.className = 'mv-mdl' + (type === 'info' ? '' : ' ' + type) + theme;
        var icon = ICONS[type] || ICONS.info;
        var title = pick(opts.title);
        var msg = pick(opts.msg);
        m.innerHTML = '';
        var ic = document.createElement('div');
        ic.className = 'mv-mi2';
        ic.innerHTML = '<i class="fas fa-' + icon + '"></i>';
        m.appendChild(ic);
        if (title) {
            var h = document.createElement('h3');
            h.textContent = title;
            m.appendChild(h);
        }
        if (msg) {
            var d = document.createElement('div');
            d.className = 'mv-mm';
            d.textContent = msg;
            m.appendChild(d);
        }
        var mb = document.createElement('div');
        mb.className = 'mv-mb';
        m.appendChild(mb);
        return { ov: ov, mdl: m, mb: mb };
    }

    function alert_(title, msg, type, theme) {
        return new Promise(function (resolve) {
            var l = LABELS[lang()];
            var u = modal({ title: title || l.infoTitle, msg: msg, type: type || 'info', theme: theme });
            var b = document.createElement('button');
            b.className = 'mv-btn p';
            b.textContent = 'OK';
            b.onclick = function () { close(true); };
            u.mb.appendChild(b);
            currentResolve = resolve;
            u.ov.classList.add('on');
            b.focus();
        });
    }

    function confirm_(title, msg, type, theme) {
        return new Promise(function (resolve) {
            var l = LABELS[lang()];
            var u = modal({ title: title || l.confirmTitle, msg: msg, type: type || 'warning', theme: theme });
            var cancel = document.createElement('button');
            cancel.className = 'mv-btn g';
            cancel.innerHTML = '<i class="fas fa-times"></i> ' + l.cancel;
            cancel.onclick = function () { close(false); };
            var ok = document.createElement('button');
            ok.className = 'mv-btn ' + (type === 'danger' ? 'd' : 'p');
            ok.innerHTML = '<i class="fas fa-check"></i> ' + l.ok;
            ok.onclick = function () { close(true); };
            u.mb.appendChild(cancel);
            u.mb.appendChild(ok);
            currentResolve = resolve;
            u.ov.onclick = function (e) { if (e.target === u.ov) close(false); };
            u.ov.classList.add('on');
            ok.focus();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && currentResolve) close(false);
    });

    window.MV = {
        lang: lang,
        t: pick,
        modal: modal,
        alert: alert_,
        confirm: confirm_
    };
})();
