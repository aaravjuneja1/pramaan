/* Keeps the app itself on the phone so it opens with no internet. Records never go in here.
   Change the version number whenever you upload new files. */
const V = 'pramaan-10', FILES = ['./', 'index.html', 'style.css', 'config.js', 'lib/qrcode.js', 'lib/jsQR.js', 'lib/leaflet.js', 'lib/leaflet.css', 'maps.js', 'backend.js', 'core.js', 'docs.js', 'gov.js', 'work.js', 'app.js', 'demo.js', 'main.js', 'manifest.webmanifest', 'fonts/anek-devanagari.woff2', 'fonts/anek-latin.woff2', 'img/icon-192.png', 'img/red.webp', 'img/black.webp', 'img/white.webp', 'fonts/wide-devanagari.woff2', 'fonts/wide-latin.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* Newest first, saved copy if there is no internet. */
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
