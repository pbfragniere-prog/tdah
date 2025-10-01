self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('tdah-checklist').then(cache => {
      return cache.addAll([
        'checklist_tdah.html',
        'manifest.json'
      ]);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
