/* Service Worker: offline caching and push hooks
   Edit cache names and routes as needed */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('routeopt-static-v1').then((cache) => cache.addAll([
      '/',
      '/manifest.json'
    ]))
  )
})
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => resp || fetch(event.request))
  )
})

