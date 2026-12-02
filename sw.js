// Mamento offline cache. Bump VERSION when you publish a new index.html so phones refresh.
const VERSION = "mamento-v173";
const SHELL = ["./", "index.html", "data.js", "img/thor.jpg", "img/poe.jpg", "img/fig4.jpg", "img/stand.jpg", "img/kneel.jpg", "img/ta.jpg", "img/bird.jpg", "img/dead.jpg", "img/bridge.jpg", "manifest.webmanifest", "icons/blank-192.png", "icons/blank-512.png", "icons/icon-maskable-192.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (r.mode === "navigate" || u.pathname.endsWith("/data.js")) { // pages and data: try the network first so updates arrive, fall back to the cache offline
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(VERSION).then(x => x.put(r.mode === "navigate" ? "index.html" : r, c)); return res; }).catch(() => caches.match(r.mode === "navigate" ? "index.html" : r).then(m => m || caches.match("./"))));
    return;
  }
  if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { // icons, fonts: cache first
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(VERSION).then(x => x.put(r, c)); } return res; }).catch(() => m)));
  }
});
