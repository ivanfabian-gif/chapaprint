// Service Worker ligero para habilitar la instalación PWA en PC y móvil
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Mantiene la carga normal por red
  event.respondWith(fetch(event.request));
});