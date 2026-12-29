/**
 * Never Ending Films Music — Service Worker
 *
 * Caching strategy:
 *  - App shell (HTML, CSS, JS): Cache first, then network
 *  - Static assets (images, icons): Cache first
 *  - Release artwork: Cache first
 *  - External streaming URLs: NEVER cached
 *  - Offline fallback: Served when network fails for navigation
 *
 * Cache versions:
 *  - STATIC_CACHE: App shell and immutable assets
 *  - ARTWORK_CACHE: Release artwork images
 */

const CACHE_NAME = "nef-music-v3";
const STATIC_CACHE = "nef-music-static-v3";
const ARTWORK_CACHE = "nef-music-artwork-v3";

// App shell files to cache on install (must all exist in public/ — addAll
// rejects the whole install on a single 404, which would break the SW)
const APP_SHELL_URLS = [
  "/",
  "/about",
  "/contact",
  "/manifest.json",
  "/icon-192x192.svg",
  "/icon-512x512.svg",
  "/maskable-icon.svg",
  "/apple-touch-icon.svg",
  "/favicon.png",
];

// Official release artwork pre-cached so it is available in the installed PWA.
const ARTWORK_URLS = ["/naya-saal-naya-bawaal.png", "/shiv-mein-sama-gaya.png"];

// Patterns that should NOT be cached (external streaming, dynamic content)
const NON_CACHEABLE_PATTERNS = [
  "youtube.com",
  "youtu.be",
  "music.youtube.com",
  "open.spotify.com",
  "jiosaavn.com",
  "gaana.com",
  "music.apple.com",
  "music.amazon.in",
];

function isNonCacheable(urlString) {
  return NON_CACHEABLE_PATTERNS.some((domain) => urlString.includes(domain));
}

// Install: cache app shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then((cache) => cache.addAll(APP_SHELL_URLS)),
      caches.open(ARTWORK_CACHE).then((cache) => cache.addAll(ARTWORK_URLS)),
    ]).then(() => self.skipWaiting()),
  );
});

// Activate: clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== STATIC_CACHE && name !== ARTWORK_CACHE)
            .map((name) => caches.delete(name)),
        );
      })
      .then(() => self.clients.claim()),
  );
});

// Fetch: network-first for navigation, cache-first for static assets
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== "GET") {
    return;
  }

  // Skip external streaming domains — never cache them
  if (isNonCacheable(url.href)) {
    return;
  }

  // Skip non-http(s) protocols
  if (!url.protocol.startsWith("http")) {
    return;
  }

  // Navigation requests (HTML) — network first, fallback to cached route then shell
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cachedRoute = await caches.match(request, { ignoreSearch: true });
        if (cachedRoute) {
          return cachedRoute;
        }
        return (await caches.match("/")) || (await caches.match("index.html"));
      }),
    );
    return;
  }

  // Static assets and artwork — cache first, then network
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(request).then((networkResponse) => {
        // Cache artwork images and static assets for future offline use
        if (
          networkResponse.ok &&
          (request.destination === "image" ||
            request.destination === "style" ||
            request.destination === "script" ||
            request.destination === "font")
        ) {
          const responseClone = networkResponse.clone();
          const cacheName = request.destination === "image" ? ARTWORK_CACHE : STATIC_CACHE;
          caches.open(cacheName).then((cache) => {
            cache.put(request, responseClone);
          });
        }
        return networkResponse;
      });
    }),
  );
});
