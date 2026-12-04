// Service worker generado en el build (vite.config.js → offlineServiceWorker).
// Guarda toda la experiencia en las gafas: después funciona sin conexión.
const VERSION = '79e22bd60343';
const CACHE = `halcon-${VERSION}`;
const FILES = [
  "./assets/desert/dawn.webp",
  "./assets/desert/desert.json",
  "./assets/desert/dunes.webp",
  "./assets/falcon.glb",
  "./assets/glove.glb",
  "./assets/index-DX_hbxkX.js",
  "./assets/sfx/chirp_1.m4a",
  "./assets/sfx/chirp_2.m4a",
  "./assets/sfx/chirp_3.m4a",
  "./assets/sfx/chirp_4.m4a",
  "./assets/sfx/chirp_5.m4a",
  "./assets/sfx/chirp_6.m4a",
  "./assets/sfx/chirp_7.m4a",
  "./assets/sfx/chitter_1.m4a",
  "./assets/sfx/chitter_2.m4a",
  "./assets/sfx/chitter_3.m4a",
  "./assets/sfx/chup_1.m4a",
  "./assets/sfx/chup_2.m4a",
  "./assets/sfx/flutter_1.m4a",
  "./assets/sfx/flutter_2.m4a",
  "./assets/sfx/flutter_3.m4a",
  "./assets/sfx/kak_1.m4a",
  "./assets/sfx/kak_2.m4a",
  "./assets/sfx/kak_3.m4a",
  "./assets/sfx/kak_4.m4a",
  "./assets/sfx/kree_1.m4a",
  "./assets/sfx/kree_2.m4a",
  "./assets/sfx/kree_3.m4a",
  "./assets/sfx/kree_4.m4a",
  "./assets/sfx/kree_5.m4a",
  "./assets/sfx/kree_6.m4a",
  "./assets/sfx/squawk_1.m4a",
  "./assets/sfx/squawk_2.m4a",
  "./assets/sfx/squawk_3.m4a",
  "./assets/sfx/squawk_4.m4a",
  "./assets/sfx/squawk_5.m4a",
  "./assets/sfx/squawk_6.m4a",
  "./assets/sfx/takeoff_1.m4a",
  "./assets/sfx/takeoff_2.m4a",
  "./assets/sfx/takeoff_3.m4a",
  "./assets/sfx/wail_1.m4a",
  "./assets/sfx/wail_2.m4a",
  "./assets/sfx/wail_3.m4a",
  "./assets/sfx/wingloop.wav",
  "./assets/tex/falcon_color.webp",
  "./assets/tex/falcon_normal.webp",
  "./assets/tex/falcon_rough.webp",
  "./assets/tex/feather_alpha.webp",
  "./assets/tex/feather_normal.webp",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./",
  "./manifest.webmanifest"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('halcon-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'status') {
    caches.open(CACHE).then(async (cache) => {
      const keys = await cache.keys();
      event.source.postMessage({ type: 'status', version: VERSION, cached: keys.length, total: FILES.length });
    });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navegación: siempre la página guardada (funciona sin red)
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./', { ignoreSearch: true }).then((cached) => cached || fetch(req)),
    );
    return;
  }

  // Resto: primero la caché; si no está (p.ej. audios opcionales), red; sin red → 404
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => new Response('', { status: 404, statusText: 'offline' }));
    }),
  );
});
