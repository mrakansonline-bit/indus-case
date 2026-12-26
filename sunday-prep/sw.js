// Keeps the app working offline. The page itself is fetched fresh when there is a connection,
// so updates arrive on the next open; everything else comes from the saved copy.
// Change the version whenever an icon, font or the manifest changes.
const CACHE = "sunday-prep-v1";
const FILES = ["./", "manifest.webmanifest", "bricolage-grotesque.woff2", "figtree.woff2",
  "apple-touch-icon.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("sunday-prep-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function page(request) {
  const cache = await caches.open(CACHE);
  try {
    // Weak store signal: give up after 3 seconds and open the saved copy.
    const res = await fetch(request, { signal: AbortSignal.timeout(3000) });
    if (res.ok) await cache.put("./", res.clone());
    return res.ok ? res : (await cache.match("./")) || res;
  } catch {
    return (await cache.match("./")) || Response.error();
  }
}

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(e.request.mode === "navigate" ? page(e.request)
    : caches.match(e.request).then(hit => hit || fetch(e.request)));
});
