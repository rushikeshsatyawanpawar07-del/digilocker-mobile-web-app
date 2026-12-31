/* DigiLocker service worker — offline caching */
const CACHE = "digilocker-v9";

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./logo.png",
  "./logo-white.png",
  "./emblem.png",
  "./emblem-lions.png",
  "./emblem-lions-white.png",
  "./emblem-lions-purple.png",
  "./favicon.ico",
  "./apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./digilocker_mobile_app/code.html",
  "./digilocker_driving_license/code.html",
  "./digilocker_search_documents/code.html",
  "./digilocker_profile_settings/code.html",
];

/* Launch assets (pages, manifest, icons) are always fetched fresh so the
   phone never shows a stale purple launch screen / old app icon.
   Everything else is cache-first with background refresh. */
function isLaunchAsset(url) {
  return (
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("manifest.json") ||
    url.pathname.includes("/icons/") ||
    url.pathname.endsWith("favicon.ico") ||
    url.pathname.endsWith("apple-touch-icon.png")
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (isLaunchAsset(url)) {
    /* network-first: always current, cache fallback for offline */
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
