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
// ============================================================================
const CACHE_NAME = 'civique-exam-v3.23-20261211';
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
        return cache.addAll(urlsToCache);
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
self.addEventListener('fetch', event => {
  // 跳过非 GET 请求
  if (event.request.method !== 'GET') {
    return;
  }
  
  // 跳过 Supabase API 请求
  if (event.request.url.includes('supabase.co')) {
    return;
  }
  
  // 跳过后台管理相关请求（保持实时性）
  if (event.request.url.includes('/admin.html') || 
      event.request.url.includes('/student.html') || 
      event.request.url.includes('/teacher.html') ||
      event.request.url.includes('/cours.html')) {
    // 对于这些页面，优先网络，失败时使用缓存
    event.respondWith(
      fetch(event.request)
        .catch(() => caches.match(event.request))
    );
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request)
          .then(response => {
            if (!response || response.status !== 200) {
              return response;
            }
            if (event.request.url.startsWith(self.location.origin)) {
              const responseToCache = response.clone();
              caches.open(CACHE_NAME)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }
            return response;
          });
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
