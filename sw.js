// Offline after the first visit, but always prefer the freshest copy when online.
// The cache name is versioned per publish: raise it and the new worker takes over at once and drops the older one.
// Every app on this site shares one origin, so this worker only ever deletes the banjo's own caches: its older builds, and
// what the first banjo app left when it lived here (its caches were named banjo-mastery-book-*).
const C = 'banjo-root-20261227130448';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });

self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => (k.startsWith('banjo-root-') || k.startsWith('banjo-mastery-book-')) && k !== C).map(k => caches.delete(k)));
  await self.clients.claim();                                                // control open pages right away
})()));

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).pathname.includes('/classic/')) return;   // the first banjo app looks after itself
  e.respondWith((async () => {
    try {
      // bypass the browser's HTTP cache for page loads so a new publish is never hidden behind max-age
      const fresh = await fetch(req, req.mode === 'navigate' ? {cache: 'reload'} : {});
      (await caches.open(C)).put(req, fresh.clone());
      return fresh;
    } catch (err) {
      const own = await caches.open(C), hit = await own.match(req);
      return hit || (req.mode === 'navigate' ? own.match('index.html') : Promise.reject(err));
    }
  })());
});
