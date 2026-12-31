const CACHE = 'turboquest-v137-continuar-card';
const AUDIO_CACHE = 'turboquest-audio-v1';
const VIDEO_CACHE = 'turboquest-video-v2';
const CORE = ['/', '/engine.js', '/sfx.js', '/app.js', '/manifest.webmanifest', '/data/lousa-gcm.json', '/data/lousa-audio.json', '/data/caderno-vivo-piloto.json', '/assets/owl-icon.svg', '/assets/owl-192.png', '/assets/owl-512.png', '/assets/bg-arcade-hub.webp', '/assets/bg-gcm-parnaiba.webp', '/assets/bg-quiz-arena.webp'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())));
// O cache de áudios sobrevive às versões: clipe baixado não é rebaixado
// a cada release. Só caches antigos do app são apagados.
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE && key !== AUDIO_CACHE && key !== VIDEO_CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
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
    // 206 (Range) não pode ir para o Cache API; só a resposta inteira.
    if (response.ok && response.status !== 206) { const copy = response.clone(); caches.open(cacheName).then(cache => cache.put(event.request.url, copy)); }
    return response;
  };
  // Áudios: cache-first permanente, com Range fatiado do cache.
  // O elemento de áudio pede trechos (Range) para posicionar nos
  // segmentos da lousa; responder a resposta inteira (200) a um
  // pedido Range quebra o seek no Chrome e o clipe recomeça do
  // início — era parte do "pausa e começa de novo" nas transições.
  const isVideo = path.startsWith('/assets/') && path.endsWith('.mp4');
  if (path.startsWith('/audio/') || isVideo) {
    const mediaCache = isVideo ? VIDEO_CACHE : AUDIO_CACHE;
    event.respondWith((async () => {
      const cache = await caches.open(mediaCache);
      let cached = await cache.match(event.request.url);
      if (!cached) {
        // Baixa o arquivo inteiro uma vez (mesmo se o pedido veio com
        // Range) e guarda: daí em diante vem do aparelho, instantâneo.
        const full = await fetch(event.request.url);
        if (!full.ok) return full;
        await cache.put(event.request.url, full.clone());
        cached = full;
      }
      const range = event.request.headers.get('range');
      if (!range) return cached;
      const buf = await cached.arrayBuffer();
      const total = buf.byteLength;
      const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (!m) return new Response(buf, { status: 200, headers: { 'Content-Type': cached.headers.get('Content-Type') || (isVideo ? 'video/mp4' : 'audio/mpeg'), 'Accept-Ranges': 'bytes', 'Content-Length': String(total) } });
      let start = m[1] === '' ? Math.max(0, total - Number(m[2] || 0)) : Number(m[1]);
      let end = m[1] === '' || m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1);
      if (start > end || start >= total) {
        return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
      }
      return new Response(buf.slice(start, end + 1), {
        status: 206,
        headers: {
          'Content-Type': cached.headers.get('Content-Type') || (isVideo ? 'video/mp4' : 'audio/mpeg'),
          'Accept-Ranges': 'bytes',
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Content-Length': String(end - start + 1)
        }
      });
    })());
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
