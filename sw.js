const V = 'kontrakan-v15';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'rumah.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Online: ambil versi terbaru. Offline atau jaringan lambat (>4 detik): pakai salinan tersimpan.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const buka = caches.open(V);
  const net = buka.then(async cache => {
    const res = await fetch(req.url, { cache: 'no-cache' });
    if (res.ok) await cache.put(req, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(buka.then(async cache => {
    const simpanan = () => cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    const batas = new Promise(ok => setTimeout(ok, 4000)).then(simpanan);
    try {
      return (await Promise.race([net.then(r => r.ok ? r : simpanan().then(c => c || r)), batas])) || await net;
    } catch (err) {
      const c = await simpanan();
      if (c) return c;
      throw err;
    }
  }));
});
