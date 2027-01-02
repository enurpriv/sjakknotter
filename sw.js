// Tjenestearbeider: gjør at spillet kan installeres som app og spilles uten internett.
// Den henter alltid nyeste versjon fra nettet, og bruker en lagret kopi hvis nettet mangler.
const LAGER = "sjakknotter-v2";
const FILER = ["./", "index.html", "sprak.js", "sjakk.js", "brikker.js", "scener.js", "kamp.js", "notter.js", "spill.js", "manifest.json", "icon-192.png", "icon-512.png", "fredoka.woff2", "nunito.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(LAGER).then(c => c.addAll(FILER)));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(svar => {
        const kopi = svar.clone();
        caches.open(LAGER).then(c => c.put(e.request, kopi));
        return svar;
      })
      .catch(() => caches.match(e.request))
  );
});
