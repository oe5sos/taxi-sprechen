// Bewertungskarte: aus dem Speicher zeigen, im Hintergrund auffrischen. Gilt nur für diesen Ordner, nicht fürs Tagebuch.
const LAGER = "bewertung-1", DATEIEN = ["./", "symbol-180.png", "manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(LAGER).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith("bewertung-") && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(LAGER).then(async (c) => {
    const alt = await c.match(e.request, { ignoreSearch: true });
    const neu = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (alt) { e.waitUntil(neu.catch(() => {})); return alt; }
    return neu;
  }));
});
