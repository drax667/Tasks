const C = 'tasks-v1';
self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.add('./')).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  e.respondWith(fetch(r).then(res => {
    const copy = res.clone();
    e.waitUntil(caches.open(C).then(c => c.put(r, copy)).catch(() => {}));
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || Response.error())));
});
