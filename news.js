// ============================================================
// MVNews — Actualités / annonces de la page d'accueil
// Réglées dans l'admin (Outils → Actualités), stockées dans la
// table site_news (voir SQL fourni à l'administrateur).
// Page d'accueil : carrousel des 5 dernières actualités activées.
// Table absente / base injoignable / aucune actualité activée :
// la section reste masquée, le site ne casse jamais.
// ============================================================
(function () {
  'use strict';
  var SUPABASE_URL = 'https://pokwxlbntoxoxogptned.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_pu4aBS3wXF2e3ckgENTt4g_9_HvSG_v';
  var TABLE = 'site_news';
  var BUCKET = 'site-news-images';
  var LANGS = ['fr', 'zh', 'en'];
  var LABELS = {
    fr: { tag: 'ACTUALITÉS', title: 'Actualités Mille Voiles', nav: 'Actualités', prev: 'Actualité précédente', next: 'Actualité suivante', more: 'En savoir plus' },
    zh: { tag: '新闻速递', title: '千帆协会新闻速递', nav: '新闻速递', prev: '上一条新闻', next: '下一条新闻', more: '了解更多' },
    en: { tag: 'NEWS', title: 'Mille Voiles News', nav: 'News', prev: 'Previous news item', next: 'Next news item', more: 'Learn more' }
  };

  function headers(extra) {
    var h = { 'apikey': SUPABASE_PUBLISHABLE_KEY, 'Authorization': 'Bearer ' + SUPABASE_PUBLISHABLE_KEY };
    if (extra) for (var k in extra) h[k] = extra[k];
    return h;
  }
  function request(path, options) {
    options = options || {};
    options.headers = headers(options.headers);
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
    if (ctrl) options.signal = ctrl.signal;
    return fetch(SUPABASE_URL + '/rest/v1/' + path, options).then(function (res) {
      if (timer) clearTimeout(timer);
      if (!res.ok) {
        return res.text().then(function (txt) { throw new Error('HTTP ' + res.status + ' ' + txt.slice(0, 200)); });
      }
      if (res.status === 204) return null;
      return res.json();
    }).catch(function (err) { if (timer) clearTimeout(timer); throw err; });
  }

  // Toutes les actualités (admin), ordre d'affichage puis récentes d'abord.
  function listAll() {
    return request(TABLE + '?select=*&order=sort_order.asc,created_at.desc');
  }
  // Les 5 dernières activées (page d'accueil).
  function listLatest(limit) {
    return request(TABLE + '?select=*&enabled=eq.true&order=sort_order.asc,created_at.desc&limit=' + (limit || 5));
  }
  function clean(row) {
    var out = {};
    ['title_fr','title_zh','title_en','body_fr','body_zh','body_en','image_url','link_url'].forEach(function (f) {
      out[f] = String(row && row[f] != null ? row[f] : '').trim();
    });
    out.enabled = !!(row && row.enabled);
    out.sort_order = parseInt(row && row.sort_order, 10) || 0;
    return out;
  }
  function create(row) {
    return request(TABLE, { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Prefer': 'return=representation' },
      body: JSON.stringify(clean(row)) }).then(function (rows) { return rows && rows[0]; });
  }
  function update(id, row) {
    return request(TABLE + '?id=eq.' + encodeURIComponent(id), { method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Prefer': 'return=representation' },
      body: JSON.stringify(clean(row)) }).then(function (rows) { return rows && rows[0]; });
  }
  function remove(id) {
    return request(TABLE + '?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }
  // Échange l'ordre d'affichage de deux actualités.
  function swapOrder(a, b) {
    var ao = parseInt(a.sort_order, 10) || 0, bo = parseInt(b.sort_order, 10) || 0;
    if (ao === bo) { ao = 0; bo = 1; }
    return update(a.id, Object.assign({}, a, { sort_order: bo }))
      .then(function () { return update(b.id, Object.assign({}, b, { sort_order: ao })); });
  }


  // Téléverse une image dans le bucket Storage, renvoie l'URL publique.
  function uploadImage(file) {
    var ext = '';
    var m = /\.([a-zA-Z0-9]{1,5})$/.exec(file && file.name || '');
    if (m) ext = '.' + m[1].toLowerCase();
    else if (file && file.type === 'image/png') ext = '.png';
    else if (file && file.type === 'image/webp') ext = '.webp';
    else if (file && file.type === 'image/gif') ext = '.gif';
    else ext = '.jpg';
    var path = Date.now() + '-' + Math.random().toString(36).slice(2, 10) + ext;
    return fetch(SUPABASE_URL + '/storage/v1/object/' + BUCKET + '/' + path, {
      method: 'POST',
      headers: headers({ 'Content-Type': (file && file.type) || 'application/octet-stream', 'x-upsert': 'false' }),
      body: file
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (txt) { throw new Error('HTTP ' + res.status + ' ' + txt.slice(0, 200)); });
      }
      return SUPABASE_URL + '/storage/v1/object/public/' + BUCKET + '/' + path;
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pick(row, field, lang) {
    return String(row[field + '_' + lang] || row[field + '_fr'] || row[field + '_zh'] || row[field + '_en'] || '').trim();
  }
  function safeUrl(u) {
    u = String(u || '').trim();
    return /^https?:\/\//i.test(u) ? u : '';
  }

  // ---- Carrousel page d'accueil ----
  var items = [], index = 0, timer = null, lang = 'fr';
  function currentLang() {
    var l = (window.MVLang && MVLang.get) ? MVLang.get() : (localStorage.getItem('siteLang') || 'fr');
    return LANGS.indexOf(l) >= 0 ? l : 'fr';
  }
  function render() {
    var section = document.getElementById('newsSection');
    if (!section) return;
    var navLink = document.getElementById('navNewsLink');
    if (!items.length) {
      section.hidden = true; stopAuto();
      if (navLink) navLink.hidden = true;
      var emptyTrack = document.getElementById('newsTrack');
      var emptyDots = document.getElementById('newsDots');
      if (emptyTrack) emptyTrack.innerHTML = '';
      if (emptyDots) emptyDots.innerHTML = '';
      return;
    }
    lang = currentLang();
    var L = LABELS[lang];
    section.hidden = false;
    if (navLink) navLink.hidden = false;
    var navLabel = document.getElementById('navNews');
    if (navLabel) navLabel.textContent = L.nav;
    var tag = document.getElementById('newsTag'), title = document.getElementById('newsTitle');
    if (tag) tag.textContent = L.tag;
    if (title) title.textContent = L.title;
    var track = document.getElementById('newsTrack');
    track.innerHTML = items.map(function (row) {
      var img = safeUrl(row.image_url), link = safeUrl(row.link_url);
      var t = pick(row, 'title', lang), b = pick(row, 'body', lang);
      return '<article class="news-slide">' +
        (img ? '<div class="news-img"><img src="' + esc(img) + '" alt="" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></div>' : '') +
        '<div class="news-text"><h3>' + esc(t) + '</h3>' +
        (b ? '<p>' + esc(b).replace(/\n/g, '<br>') + '</p>' : '') +
        (link ? '<a class="news-more" href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(L.more) + ' →</a>' : '') +
        '</div></article>';
    }).join('');
    var dots = document.getElementById('newsDots');
    dots.innerHTML = items.map(function (_, i) {
      return '<button type="button" class="news-dot" data-i="' + i + '" aria-label="' + (i + 1) + '">' + (i + 1) + '</button>';
    }).join('');
    dots.querySelectorAll('.news-dot').forEach(function (d) {
      d.addEventListener('click', function () { go(parseInt(d.dataset.i, 10)); restartAuto(); });
    });
    var prev = document.getElementById('newsPrev'), next = document.getElementById('newsNext');
    if (prev) prev.setAttribute('aria-label', L.prev);
    if (next) next.setAttribute('aria-label', L.next);
    var multi = items.length > 1;
    [prev, next, dots].forEach(function (el) { if (el) el.style.display = multi ? '' : 'none'; });
    if (index >= items.length) index = 0;
    go(index);
  }
  function go(i) {
    if (!items.length) return;
    index = ((i % items.length) + items.length) % items.length;
    var track = document.getElementById('newsTrack');
    if (track) track.style.transform = 'translateX(-' + (index * 100) + '%)';
    document.querySelectorAll('#newsDots .news-dot').forEach(function (d, di) {
      d.classList.toggle('active', di === index);
    });
  }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
  function restartAuto() {
    // Défilement automatique lent (9 s par actualité). Tout clic
    // (bouton numéroté, flèche, balayage) reste sur l'actualité
    // choisie et relance le compte à rebours depuis zéro.
    stopAuto();
    if (items.length < 2) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(function () { go(index + 1); }, 9000);
  }
  function initHome() {
    var section = document.getElementById('newsSection');
    if (!section) return;
    section.hidden = true;
    var prev = document.getElementById('newsPrev'), next = document.getElementById('newsNext');
    if (prev) prev.addEventListener('click', function () { go(index - 1); restartAuto(); });
    if (next) next.addEventListener('click', function () { go(index + 1); restartAuto(); });
    var startX = null;
    section.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; stopAuto(); }, { passive: true });
    section.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX; startX = null;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      restartAuto();
    }, { passive: true });
    section.addEventListener('mouseenter', stopAuto);
    section.addEventListener('mouseleave', restartAuto);
    document.addEventListener('mv:langchange', function () { render(); });
    listLatest(5).then(function (rows) {
      items = (rows || []).filter(function (r) {
        return LANGS.some(function (l) { return pick(r, 'title', l) || pick(r, 'body', l); });
      });
      render(); restartAuto();
    }).catch(function () { items = []; render(); });
  }

  window.MVNews = { listAll: listAll, listLatest: listLatest, create: create,
    update: update, remove: remove, swapOrder: swapOrder, pick: pick, initHome: initHome, uploadImage: uploadImage, bucket: BUCKET };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHome);
  else initHome();
})();
