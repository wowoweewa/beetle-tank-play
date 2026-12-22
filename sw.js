// Beetle Tank's game lives at play/ now, with a worker of its own there. This one retires.
self.addEventListener('install', e => { e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^beetle-tank-[0-9a-f]{12}$/.test(k)).map(k => caches.delete(k)))).then(() => self.registration.unregister())); });
