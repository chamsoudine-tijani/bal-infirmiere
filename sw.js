const CACHE = "bal-infirmiere-v1";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png"])));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copie = resp.clone();
      caches.open(CACHE).then(c => c.put(e.request, copie)).catch(()=>{});
      return resp;
    }).catch(() => caches.match("./index.html")))
  );
});
