/* Explore Pakistan - offline cache */
const CACHE = 'ep-v1';
const ASSETS = ['./', 'index.html', 'css/style.css', 'js/script.js',
  'images/hunza.jpeg', 'images/skardu.jpeg', 'images/swat.jpeg', 'images/lahore.jpeg',
  'images/gwadar.jpeg', 'images/baltit-fort.jpeg', 'images/walled-city.jpeg', 'images/deosai.jpeg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(a)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
