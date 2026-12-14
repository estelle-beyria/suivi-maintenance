// Garde la page de saisie en mémoire pour qu'elle s'ouvre même sans réseau.
const CACHE = 'suivi-maintenance-saisie-v1';
const PAGE = './saisie.html';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.add(PAGE))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.endsWith('/saisie.html')) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(PAGE, copy)); return r; })
      .catch(() => caches.match(PAGE))
  );
});
