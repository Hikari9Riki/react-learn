const prefix = 'nota-' + self.registration.scope + '::'
const name = prefix + '58f17fc6f4c61295'
const assets = ["./course.webp","./icon-1024.png","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./nota.svg","./THIRD-PARTY.txt","./assets/index-BgxTH-6r.js","./assets/index-CFxgoHNF.css","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2"]
const home = new URL('./index.html', self.registration.scope).href
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) =>
        cache.addAll(assets.map((path) => new Request(new URL(path, home), { cache: 'reload' }))),
      ),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names.filter((n) => n.startsWith(prefix) && n !== name).map((n) => caches.delete(n)),
      )
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('message', (event) => {
  if (event.data === 'activate') event.waitUntil(self.skipWaiting())
})
self.addEventListener('fetch', (event) => {
  const r = event.request
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(name)
      const response = await cache.match(r.mode === 'navigate' ? home : r)
      return response || fetch(r)
    })(),
  )
})
