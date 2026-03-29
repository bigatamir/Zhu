const CACHE = 'biga-tamir-v32-cloudflare';
const CORE = [
  './',
  './index.html',
  './config.js',
  './manifest.json',
  './is-takip.html',
  './dusakabin.html',
  './kornish.html',
  './sineklik.html',
  './gelir-gider.html',
  './stok-takip.html',
  './raporlar.html',
  './finans.html',
  './cam-balkon.html',
  './pvc-cizim.html',
  './boya.html',
  './musteri.html',
  './theo.html',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      for (const url of CORE) {
        try {
          await cache.add(url);
        } catch (err) {
          console.warn('Cache eklenemedi:', url, err);
        }
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;

  if (req.method !== 'GET') return;

  if (req.url.includes('supabase.co')) {
    e.respondWith(fetch(req));
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          const fallback = await caches.match('./index.html');
          return fallback || new Response('Sayfa açılamadı', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;

      return fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => new Response('', { status: 504, statusText: 'Offline or fetch failed' }));
    })
  );
});
