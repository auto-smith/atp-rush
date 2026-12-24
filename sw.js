// Keeps a copy of the game on the phone, so it opens without internet.
// Each version has its own copy. tools/release.js writes the version and checks this list.
importScripts("version.js");

const CACHE = "atp-rush-" + self.VERSION;
const FILES = [
  "index.html", "manifest.webmanifest", "version.js", "config.js", "data/questions.js", "css/style.css",
  "js/rules.js", "js/store.js", "js/art.js", "js/sound.js", "js/lines.js", "js/question.js", "js/app.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"
];

// All files are saved, or none: a half-downloaded version is never used.
self.addEventListener("install", e => e.waitUntil((async () => {
  const got = await Promise.all(FILES.map(async f => {
    const res = await fetch(`${f}?v=${self.VERSION}`, { cache: "reload" });
    if (!res.ok) throw new Error(f + " " + res.status);
    // Some hosts redirect index.html to "/". Browsers refuse to open a page from a redirected copy, so make a plain one.
    return [f, res.redirected ? new Response(await res.blob(), { headers: { "Content-Type": res.headers.get("Content-Type") } }) : res];
  }));
  const cache = await caches.open(CACHE);
  await Promise.all(got.map(([f, res]) => cache.put(f, res)));
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith("atp-rush-") && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

// The game sends this when the player is on the map, never during a level.
self.addEventListener("message", e => { if (e.data === "use-new-version") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url), scope = new URL(self.registration.scope);
  if (e.request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const file = url.pathname.slice(scope.pathname.length) || "index.html";
  if (!FILES.includes(file)) return;
  e.respondWith((async () => (await (await caches.open(CACHE)).match(file)) || fetch(e.request))());
});
