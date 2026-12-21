const CACHE = 'turboquest-v110-piracuruca-lousa';
const CORE = ['/', '/engine.js', '/sfx.js', '/app.js', '/manifest.webmanifest', '/data/lousa-gcm.json', '/data/lousa-audio.json', '/data/caderno-vivo-piloto.json', '/assets/owl-icon.svg', '/assets/owl-192.png', '/assets/owl-512.png', '/assets/bg-arcade-hub.jpg', '/assets/bg-gcm-parnaiba.jpg', '/assets/bg-quiz-arena.jpg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) {
      if ('focus' in client) return client.focus();
    }
    return self.clients.openWindow('/');
  }));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url), path = url.pathname;
  if (url.origin !== self.location.origin || path.startsWith('/api/')) return;
  const fresh = event.request.mode === 'navigate' || event.request.headers.get('accept')?.includes('text/html') || path.startsWith('/content/') || path === '/app.js' || path === '/engine.js' || path === '/sfx.js';
  event.respondWith(fresh
    ? fetch(event.request).then(response => { if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); } return response; }).catch(() => caches.match(event.request))
    : caches.match(event.request).then(cached => cached || fetch(event.request).then(response => { if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); } return response; })));
});
