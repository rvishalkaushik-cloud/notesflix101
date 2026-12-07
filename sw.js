/* Notesflix 101 — keeps the site readable without a connection.
   Bump CACHE when you change index.html so students get the new version. */
const CACHE = "notesflix-v788";
const CORE = ["./", "./index.html", "./auth-config.js", "./login.html", "./updates.json", "./manifest.json", "./img/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // videos stream straight from the network (the browser asks for byte ranges, which cannot be cached as a whole file)
  if (/\.mp4$/i.test(new URL(req.url).pathname) || req.headers.has("range")) return;

  // CBSE updates: always try the network first so students see the latest, cached when offline
  if (new URL(req.url).pathname.endsWith("/updates.json") || new URL(req.url).pathname.endsWith("/pay-config.js") || new URL(req.url).pathname.endsWith("/nf-promo.js") || new URL(req.url).pathname.endsWith("/nf-lock.js") || new URL(req.url).pathname.endsWith("/nf-lock.css") || new URL(req.url).pathname.endsWith("/nf-feedback.js") || new URL(req.url).pathname.endsWith("/auth-config.js") || new URL(req.url).pathname.endsWith("/home-auth.js") || new URL(req.url).pathname.includes("/marathon/") || new URL(req.url).pathname.includes("/tests/") || new URL(req.url).pathname.includes("/arcade/") || new URL(req.url).pathname.includes("/arena/") || new URL(req.url).pathname.includes("/lab/") || new URL(req.url).pathname.includes("/writing") || new URL(req.url).pathname.includes("/pyq") || new URL(req.url).pathname.includes("/samples") || new URL(req.url).pathname.includes("/comics/")) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // the home page: fresh when online, cached when not
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
    return;
  }

  // notes and pictures: serve from cache, and keep a copy of whatever is opened
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
