// Garde les pages de saisie en mémoire pour qu'elles s'ouvrent même sans réseau.
const CACHE = 'suivi-maintenance-v2';
const PAGES = ['saisie.html', 'appli.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGES.map(p => './' + p)).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const page = PAGES.find(p => u.pathname.endsWith('/' + p));
  if (e.request.method !== 'GET' || u.origin !== location.origin || !page) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./' + page, copy)); return r; })
      .catch(() => caches.match('./' + page))
  );
});
