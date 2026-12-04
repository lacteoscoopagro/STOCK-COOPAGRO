// Permite instalar la app. Guarda la pantalla para que abra rápido; los datos siempre se piden en vivo.
const CACHE = 'stock-coop-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html', './manifest.json', './icono-192.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;  // la API no se toca
  e.respondWith(fetch(req).then(r => {                     // primero la red, así siempre ves la última versión
    const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return r;
  }).catch(() => caches.match(req)));
});
