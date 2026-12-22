// Beetle Tank's worker (made by web/build-web.js): keeps the game for playing with no network.
const CACHE = 'beetle-tank-play-0c817dc7513f', FILES = ['./', 'manifest.webmanifest', '../icon-180.png', '../icon-192.png'];
const KEPT = FILES.map(f => new URL(f, location).pathname);
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('beetle-tank-play-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // only the game's own few files are kept, each once: an address with a question mark after it keeps no copy of its own
  const keeps = !u.search && KEPT.includes(u.pathname);
  // the newest page when the network answers, the kept one when it does not
  e.respondWith(fetch(e.request).then(r => { if (r.ok && keeps) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(err => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : null)).then(r => { if (r) return r; throw err; })));
});
