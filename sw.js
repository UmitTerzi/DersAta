const CACHE = 'dersata-v2';
const CORE = ['./', './DersAta.html', './manifest.webmanifest', './icon.svg',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isPage = req.mode === 'navigate' || (sameOrigin && url.pathname.endsWith('.html'));
  const store = res => {
    if (res && (res.status === 200 || res.type === 'opaque')) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
    }
    return res;
  };
  if (isPage) {
    // Sayfa önce ağdan alınır (güncellemeler hemen görünür), çevrimdışıyken önbellekten açılır.
    e.respondWith(
      fetch(req).then(store).catch(() =>
        caches.match(req).then(r => r || caches.match('./DersAta.html') || caches.match('./')))
    );
    return;
  }
  if (!sameOrigin && url.hostname !== 'cdnjs.cloudflare.com') return;
  e.respondWith(
    caches.match(req).then(c => c || fetch(req).then(store).catch(() => c))
  );
});
