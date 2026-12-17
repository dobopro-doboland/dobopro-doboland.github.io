self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const cache = await caches.open('pineapple-202612091606');
  for (const request of await cache.keys()) if (request.url.startsWith(self.registration.scope)) await cache.delete(request);
  await self.clients.claim();
  await self.registration.unregister();
})()));
