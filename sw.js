/* Auto-generated Service Worker (Network-First for HTML & JSON) */
const CACHE_NAME = "osaka-trip-v1.14.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./trip.json",
  "./trip.ics",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/day1.webp",
  "./images/day2.webp",
  "./images/day3.webp",
  "./images/day4.webp",
  "./images/day5.webp",
  "./images/doc_license_ben_redacted.webp",
  "./images/doc_license_wife_redacted.webp",
  "./images/opt_castle.webp",
  "./images/opt_cupnoodles.webp",
  "./images/opt_expocity.webp",
  "./images/opt_haruka.webp",
  "./images/opt_kidsplaza.webp",
  "./images/opt_limobus.webp",
  "./images/opt_onsen.webp",
  "./images/opt_teamlab.webp",
  "./images/opt_umeda_food.webp",
  "./images/opt_westin.webp",
  "./images/overview.webp"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k.startsWith("osaka-trip-v") && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Offline", { status: 503, statusText: "Offline" });
        })
      )
  );
});
