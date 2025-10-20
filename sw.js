const CACHE_NAME = 'math-trainer-v1';
const urlsToCache = [
  '/',
  '/index.html',
  // Note: The main JS and CSS are loaded from CDNs and will be cached by the browser.
  // We are caching the main entry points for the app shell.
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
