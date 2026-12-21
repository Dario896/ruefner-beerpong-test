const CACHE='ruefner-test-neon-1-bluefix';
const FILES=['./','./index.html','./style.css?v=neon-test-1-bluefix','./app.js?v=neon-test-1',
 './manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./reglement.pdf',
 './ruefner-avatar.jpg','./assets/neon/table.png','./assets/neon/cup-blue.png',
 './assets/neon/cup-red.png','./online-config.js','./test-storage.js?v=1','./test-local.js?v=2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ruefner-test-neon-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}
  return r;
 }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))));
});
