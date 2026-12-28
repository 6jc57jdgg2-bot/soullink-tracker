// Legt die ganze App auf dem Gerät ab, damit sie ohne Internet startet.
// Die Runs liegen in localStorage und werden hier nie angefasst.
// Nach jeder Änderung an der App: node version.mjs (setzt VERSION neu).
// Eine neue Fassung wird im Hintergrund geladen und gilt ab dem nächsten Start.
const VERSION = "379fd63d2b37";
const PREFIX = "soullink-app-";
const CACHE = PREFIX + VERSION;
const FILES = ["./", "index.html", "spiele.js", "entwicklungen.js", "arenaleiter.js", "exo2.woff2",
  "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", event => {
  // Schlägt eine Datei fehl, bleibt die bisherige Fassung aktiv.
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(file => new Request(file, { cache: "reload" })))));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))));
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request.mode === "navigate" ? "./" : request, { ignoreSearch: true });
    return hit ?? fetch(request);
  })());
});
