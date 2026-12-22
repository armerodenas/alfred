// App de Alfred: guarda solo la cáscara (sin datos). Primero la red; sin red, la copia.
const C = 'alfred-nube-v1', F = ['./', './manifest.webmanifest', './icono-192.png', './icono-512.png', './icono-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys()   // no tocar las cachés de otras apps (la de márgenes)
  .then(k => Promise.all(k.filter(x => x.startsWith('alfred-nube-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const clave = r.mode === 'navigate' ? './' : r;
  e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(clave, y))); } return x; })
    .catch(() => caches.match(clave).then(m => m || Response.error())));
});
