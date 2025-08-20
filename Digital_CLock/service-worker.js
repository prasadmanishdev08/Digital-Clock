/* Simple, robust service worker for offline support.
   - Caches core assets on install
   - Cleans up old caches on activate
   - Serves from cache, falls back to network
*/
const CACHE_NAME = "smart-clock-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => (k === CACHE_NAME ? null : caches.delete(k)))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Only handle GET
  if (req.method !== "GET") return;

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        // Cache a copy of same-origin requests
        try {
          const url = new URL(req.url);
          if (url.origin === location.origin) {
            const resClone = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, resClone));
          }
        } catch {}
        return res;
      }).catch(() => {
        // Optional: offline fallback
        if (req.mode === "navigate") return caches.match("./index.html");
      })
    })
  );
});
