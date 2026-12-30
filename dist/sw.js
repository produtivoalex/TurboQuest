const CACHE = 'turboquest-v122-lousa-velocidade';
const AUDIO_CACHE = 'turboquest-audio-v1';
const CORE = ['/', '/engine.js', '/sfx.js', '/app.js', '/manifest.webmanifest', '/data/lousa-gcm.json', '/data/lousa-audio.json', '/data/caderno-vivo-piloto.json', '/assets/owl-icon.svg', '/assets/owl-192.png', '/assets/owl-512.png', '/assets/bg-arcade-hub.webp', '/assets/bg-gcm-parnaiba.webp', '/assets/bg-quiz-arena.webp'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())));
// O cache de áudios sobrevive às versões: clipe baixado não é rebaixado
// a cada release. Só caches antigos do app são apagados.
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE && key !== AUDIO_CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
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
  const put = (cacheName, response) => {
    if (response.ok) { const copy = response.clone(); caches.open(cacheName).then(cache => cache.put(event.request, copy)); }
    return response;
  };
  // Áudios: cache-first permanente.
  if (path.startsWith('/audio/')) {
    event.respondWith(caches.open(AUDIO_CACHE).then(cache => cache.match(event.request)
      .then(cached => cached || fetch(event.request).then(r => put(AUDIO_CACHE, r)))));
    return;
  }
  // Navegação, código e catálogo: rede primeiro, cache como reserva.
  const fresh = event.request.mode === 'navigate' || event.request.headers.get('accept')?.includes('text/html')
    || path === '/app.js' || path === '/engine.js' || path === '/sfx.js' || path.endsWith('/catalog.json');
  if (fresh) {
    event.respondWith(fetch(event.request).then(r => put(CACHE, r)).catch(() => caches.match(event.request)));
    return;
  }
  // Dados e imagens: cache da versão, revalida em segundo plano.
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request).then(cached => {
    const network = fetch(event.request).then(r => put(CACHE, r)).catch(() => cached);
    return cached || network;
  })));
});
