const CACHE = 'learnpath-v9';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './features.js',
  './app.js',
  './manifest.json',
  './assets/hero-books.jpg',
  './assets/help-spot.jpg',
  './data/python.js',
  './data/dsa.js',
  './data/sql.js',
  './data/java.js',
  './data/cpp.js',
  './data/web.js',
  './data/javascript.js',
  './data/c.js',
  './data/gitlinux.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const isSameOrigin = new URL(event.request.url).origin === location.origin;
  if (!isSameOrigin) return;
  event.respondWith(
    fetch(event.request).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(event.request, copy));
      }
      return res;
    }).catch(() => caches.match(event.request))
  );
});
