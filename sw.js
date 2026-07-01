const CACHE_NAME = "handball-program-v4";
const ASSETS = ["./index.html","./app.js","./data.js","./timer.js","./manifest.json","./icon.svg"];

self.addEventListener("install", (event)=>{
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache=>cache.addAll(ASSETS)).catch(()=>{})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event)=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))
  );
  self.clients.claim();
});

// Network-first : on va toujours chercher la dernière version en ligne d'abord,
// et on ne retombe sur le cache que si le réseau est indisponible (offline).
self.addEventListener("fetch", (event)=>{
  event.respondWith(
    fetch(event.request)
      .then(res=>{
        const resClone = res.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(event.request, resClone));
        return res;
      })
      .catch(()=>caches.match(event.request))
  );
});
