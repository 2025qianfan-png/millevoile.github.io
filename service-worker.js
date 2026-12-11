// ============================================================================
// service-worker.js — Mille Voiles · 千帆协会
// CACHE_NAME : à chaque modification du site, monter la version pour que
// les navigateurs téléchargent le nouveau cache (ancien cache supprimé
// à l'activation). Format : civique-exam-vX.YY-AAAAMMJJ
// (ex. v3.00-20261211). NE JAMAIS réutiliser un numéro déjà déployé.
// Règle : toute URL listée ici DOIT exister, sinon cache.addAll() échoue
// entièrement. Ne pas mettre : videos/* (trop lourds), question*.js,
// /icons/icon-128x128.png (fichier absent du dépôt).
// Les 42 pages publiques sont en URL propres /slug/ ; les 9 pages
// d'administration restent en .html à la racine.
// Stratégie fetch (v3.30) : HTML + JS + CSS + JSON/XML/TXT en
// réseau d'abord (revalidation), repli sur le cache hors-ligne ;
// images/icônes en cache d'abord ; vidéos, requêtes range et
// cross-origin non interceptées. But : une page et ses scripts
// arrivent toujours de la même version, jamais de mélange
// nouveau HTML + ancien JS après une montée de version.
// ============================================================================
const CACHE_NAME = 'civique-exam-v3.43-20261211';
const urlsToCache = [
  '/',

  '/404.html',
  '/robots.txt',
  '/index.html',
  '/sitemap.xml',
  '/manifest.json',
  '/supabase-config.js',
  '/lang.js',
  '/admin.html',
  '/student.html',
  '/teacher.html',
  '/cours.html',
  '/french-admin.html',
  '/french-student.html',
  '/french-teacher.html',
  '/dashboard-etudiant.html',
  '/sign-contract.html',
  '/admin.js',
  '/examen.js',
  '/examen-civique.js',
  '/examen-civique.css',
  '/francais.js',
  '/francais.css',
  '/tcf-oral.js',
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png',
  '/astuces-examen-culture/',
  '/astuces-examen-droits/',
  '/astuces-examen-installation/',
  '/astuces-examen-institutions/',
  '/astuces-examen-societe/',
  '/astuces-examen-valeur/',
  '/chinois/',
  '/confidentialite/',
  '/cours-civique/',
  '/developpement/',
  '/ecoute/',
  '/ecriture/',
  '/examen-civique/',
  '/examen/',
  '/flashcards-unit1/',
  '/flashcards-unit2/',
  '/flashcards-unit3/',
  '/flashcards-unit4/',
  '/flashcards-unit5/',
  '/francais/',
  '/game/',
  '/grammaire/',
  '/ia/',
  '/lecture/',
  '/mentions-legales/',
  '/preinscrit/',
  '/tcf-oral/',
  '/test-annales/',
  '/test-etudiant/',
  '/test-gratuit/',
  '/test-rapide-droits/',
  '/test-rapide-histoire/',
  '/test-rapide-installation/',
  '/test-rapide-institutions/',
  '/test-rapide-valeurs/',
  '/test-situation/',
  '/thematique-culture/',
  '/thematique-droits/',
  '/thematique-institutions/',
  '/thematique-societe/',
  '/thematique-valeurs/',
  '/video/'
];

// 安装 Service Worker
self.addEventListener('install', event => {
  console.log('Service Worker: 安装中...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: 缓存文件');
        // 'reload' : contourner le cache HTTP pour que le pack
        // pré-caché soit intégralement la nouvelle version.
        return cache.addAll(urlsToCache.map(u => new Request(u, { cache: 'reload' })));
      })
      .catch(err => {
        console.error('缓存失败:', err);
      })
      .then(() => self.skipWaiting())
  );
});

// 激活 Service Worker
self.addEventListener('activate', event => {
  console.log('Service Worker: 激活中...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: 删除旧缓存', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 拦截请求
// HTML et ses JS/CSS doivent avancer ensemble : réseau d'abord
// (avec revalidation) pour tout ce qui détermine l'interface,
// repli sur le cache si hors-ligne. Images/icônes : cache d'abord.
const NETWORK_FIRST_RE = /\.(?:html?|js|mjs|css|json|xml|txt)$/i;
const MEDIA_RE = /\.(?:mp4|webm|mov|m4v|mp3|wav|ogg)$/i;

function isNetworkFirst(url, request) {
  if (request.mode === 'navigate') return true;
  if (url.pathname.endsWith('/')) return true; // pages /slug/
  return NETWORK_FIRST_RE.test(url.pathname);
}

self.addEventListener('fetch', event => {
  const request = event.request;

  // 跳过非 GET 请求
  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  // 跳过 Supabase API 请求和跨域请求（浏览器默认处理）
  if (url.hostname.includes('supabase.co') || url.origin !== self.location.origin) {
    return;
  }

  // Vidéos / médias et requêtes range : ne pas intercepter
  // (streaming intact, pas de gros fichiers dans le cache).
  if (request.headers.has('range') || MEDIA_RE.test(url.pathname)) {
    return;
  }

  if (isNetworkFirst(url, request)) {
    // Réseau d'abord, revalidation systématique ; le cache ne sert
    // qu'hors-ligne. HTML et scripts viennent donc toujours de la
    // même version après une montée de CACHE_NAME.
    // Navigation : requête d'origine telle quelle (construire une
    // Request 'navigate' avec un init lève une erreur ; un reload
    // revalide de toute façon). Sous-ressources : 'no-cache' force
    // la revalidation auprès du serveur à chaque chargement.
    const networkFetch = request.mode === 'navigate'
      ? fetch(request)
      : fetch(request, { cache: 'no-cache' });
    event.respondWith(
      networkFetch
        .then(response => {
          if (response && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, responseToCache);
            });
          }
          return response;
        })
        .catch(() =>
          // Hors-ligne : repli cache. ignoreSearch pour les pages
          // ouvertes avec ?token=... (le shell précaché suffit).
          caches.match(request, { ignoreSearch: request.mode === 'navigate' })
        )
    );
    return;
  }

  // Images, icônes, polices : cache d'abord, réseau en secours,
  // mise à jour du cache au passage.
  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request)
        .then(response => {
          if (response && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

// 推送通知
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Nouvelle notification',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    }
  };
  
  event.waitUntil(
    self.registration.showNotification('Mille Voiles', options)
  );
});

// 通知点击
self.addEventListener('notificationclick', event => {
  console.log('Notification click reçu');
  event.waitUntil(
    clients.openWindow('/')
  );
});
