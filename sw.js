// The service worker: a small helper that sits between the app and the internet.
// It tries the internet first, so updates arrive by themselves, and keeps a copy of
// everything for when there is no signal.
const CACHE = 'pages-from-the-deep';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

// app.js sends the list of files the page used, and we save a copy of each
self.addEventListener('message', event => {
  if (event.data?.type !== 'save') return;
  event.waitUntil(caches.open(CACHE).then(cache =>
    Promise.allSettled(event.data.urls.map(url => cache.add(url)))));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  // only look after this app's own files, never the journal database
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    const online = fetch(request).then(reply => {
      if (reply.ok) cache.put(request, reply.clone());
      return reply;
    });
    if (!saved) return online;
    // a saved copy exists: give the internet three seconds, then use the copy
    const wait = new Promise(done => setTimeout(() => done(saved), 3000));
    return Promise.race([online.catch(() => saved), wait]);
  })());
});
