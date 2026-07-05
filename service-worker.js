const CACHE_NAME = 'akata-network-mobile-v1';
const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/style.css',
  './assets/js/app-data.js',
  './assets/js/app.js',
  './assets/img/logo-akata-blue.png',
  './assets/img/hero-property.png',
  './assets/img/cat-perumahan.png',
  './assets/img/cat-rumah.png',
  './assets/img/cat-kos.png',
  './assets/img/cat-villa.png',
  './assets/img/cat-tanah.png',
  './assets/img/cat-hotel.png',
  './assets/img/invest-villa.png',
  './assets/img/invest-kos.png',
  './assets/img/invest-tanah.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
