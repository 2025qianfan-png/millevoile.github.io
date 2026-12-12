// ============================================================
// MVVideo — Sources vidéo configurables (page d'accueil + examen civique)
// Réglées dans l'admin (Outils → Vidéos), stockées dans app_config
// (clés video_home_fr/zh/en, video_civique_fr/zh/en ; valeur = lien
// YouTube ou identifiant). Sans ligne de configuration en base
// (SQL pas encore exécuté, base injoignable…), repli sur les vidéos
// historiques ci-dessous : le site ne casse jamais.
// ============================================================
(function () {
  'use strict';
  var SUPABASE_URL = 'https://pokwxlbntoxoxogptned.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_pu4aBS3wXF2e3ckgENTt4g_9_HvSG_v';

  var DEFAULTS = {
    home:    { fr: 'SD0Wb4K7PQU', zh: '', en: '' },
    civique: { fr: 'duVrbm8ZAqo', zh: '', en: '' }
  };
  var PAGES = ['home', 'civique'];
  var LANGS = ['fr', 'zh', 'en'];

  function keyFor(page, lang) { return 'video_' + page + '_' + lang; }

  // Accepte un lien YouTube complet (watch, youtu.be, embed, shorts, live)
  // ou un identifiant brut de 11 caractères. Retourne l'identifiant ou ''.
  function parseYouTubeId(input) {
    var s = String(input == null ? '' : input).trim();
    if (!s) return '';
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    var m = s.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  function headers(extra) {
    var h = { 'apikey': SUPABASE_PUBLISHABLE_KEY, 'Authorization': 'Bearer ' + SUPABASE_PUBLISHABLE_KEY };
    if (extra) for (var k in extra) h[k] = extra[k];
    return h;
  }

  var loadPromise = null;
  // → { configured: bool, sources: {home:{fr,zh,en}, civique:{...}} }
  // sources = valeurs brutes en base (lien ou id, '' si absent).
  function load(force) {
    if (loadPromise && !force) return loadPromise;
    var sources = { home: { fr: '', zh: '', en: '' }, civique: { fr: '', zh: '', en: '' } };
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 5000) : null;
    loadPromise = fetch(SUPABASE_URL + '/rest/v1/app_config?select=key,value&key=like.video_%25', {
      headers: headers(), signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (rows) {
      if (timer) clearTimeout(timer);
      var configured = false;
      (rows || []).forEach(function (row) {
        PAGES.forEach(function (page) {
          LANGS.forEach(function (lang) {
            if (row.key === keyFor(page, lang)) {
              sources[page][lang] = String(row.value == null ? '' : row.value).trim();
              configured = true;
            }
          });
        });
      });
      return { configured: configured, sources: sources };
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return { configured: false, sources: sources };
    });
    return loadPromise;
  }

  // Identifiant à jouer pour une page + langue.
  // Langue non réglée → version française. Base non configurée →
  // vidéos historiques. Configuré mais tout vide → '' (masquer la section).
  function resolve(result, page, lang) {
    var src = (result && result.sources && result.sources[page]) || {};
    var id = parseYouTubeId(src[lang]) || parseYouTubeId(src.fr);
    if (id) return id;
    // Configuration absente, partielle ou entièrement vide : toujours
    // repli sur la vidéo historique, la section ne disparaît jamais.
    return DEFAULTS[page] ? DEFAULTS[page].fr : '';
  }

  // Enregistre les 6 sources (admin). values = {home:{fr,zh,en}, civique:{...}}
  // Valeurs normalisées en lien YouTube complet ; vide = pas de version.
  function save(values) {
    var rows = [];
    PAGES.forEach(function (page) {
      LANGS.forEach(function (lang) {
        var raw = values && values[page] ? String(values[page][lang] || '').trim() : '';
        var id = parseYouTubeId(raw);
        rows.push({ key: keyFor(page, lang), value: id ? 'https://www.youtube.com/watch?v=' + id : '' });
      });
    });
    return fetch(SUPABASE_URL + '/rest/v1/app_config?on_conflict=key', {
      method: 'POST',
      headers: headers({ 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(rows)
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (txt) { throw new Error('HTTP ' + res.status + ' ' + txt.slice(0, 200)); });
      }
      loadPromise = null;
      return true;
    });
  }

  window.MVVideo = {
    DEFAULTS: DEFAULTS, PAGES: PAGES, LANGS: LANGS,
    parseYouTubeId: parseYouTubeId, load: load, resolve: resolve, save: save
  };
})();
