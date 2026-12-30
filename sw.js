// Hält die App bereit, wenn gerade kein Internet da ist
const LAGER = "my-life-1";
const DATEIEN = ["./", "manifest.webmanifest", "icon-192.png", "poppins-400.woff2", "poppins-500.woff2", "poppins-600.woff2", "poppins-700.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(LAGER).then((l) => l.addAll(DATEIEN))); self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((namen) => Promise.all(namen.filter((n) => n.startsWith("my-life-") && n !== LAGER).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
// Erst das Netz fragen (damit Updates sofort ankommen), sonst die gespeicherte Fassung nehmen
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then((antwort) => {
    if (antwort.ok) { const kopie = antwort.clone(); caches.open(LAGER).then((l) => l.put(e.request, kopie)); }
    return antwort;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
