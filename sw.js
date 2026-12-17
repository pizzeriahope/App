const CACHE_NAME = 'pizzeria-hope-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Permite funcionar siempre en línea con prioridad de red para Supabase
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
