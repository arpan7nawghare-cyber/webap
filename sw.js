/* =========================================
   Village Voice - Service Worker (PWA)
   Caches the website files so it works offline.
   ========================================= */

const CACHE_NAME = "sparsh-setu-v2";

// Files to cache for offline use
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./images/hero-bg.svg",
  "./images/hero-illustration.svg",
  "./images/IMG_2507.jpg",
  "./images/4c711cd9-f77e-49dc-9bab-0889ebb72b06.jpg",
  "./images/a7fd4b23-2656-4221-b2bc-52deca0f5422.jpg",
  "./images/f83b515d-d3b6-4790-bfd7-d496c2d75ce1.jpg",
  "./images/gallery-5.svg",
  "./images/gallery-6.svg",
  "./images/icon-192.svg",
  "./images/icon-512.svg",
];

/* ===== Install: cache all the files ===== */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

/* ===== Activate: clean up old caches ===== */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (cacheNames) {
      return Promise.all(
        cacheNames.map(function (name) {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    })
  );
  self.clients.claim();
});

/* ===== Fetch: serve from cache, fall back to network ===== */
self.addEventListener("fetch", function (event) {
  // Only handle GET requests
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(function (cachedResponse) {
      // Return cached file if found, otherwise try the network
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(function () {
        // If both cache and network fail, return the cached home page
        return caches.match("./index.html");
      });
    })
  );
});
