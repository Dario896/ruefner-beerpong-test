const CACHE='ruefner-test-neon-podium-icons-10';
const FILES=['./','./index.html','./style.css?v=test-podium-icons-10','./app.js?v=test-extra-icons-9',
 './manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./reglement.pdf',
 './ruefner-avatar.jpg','./assets/neon/table-gold.webp?v=1','./assets/neon/cup-blue.png?v=polish-1',
 './assets/neon/cup-red.png?v=polish-1','./assets/neon/actions.png?v=polish-1','./assets/neon/stats.png?v=polish-1','./assets/neon/menu.webp','./assets/neon/detail.webp','./assets/neon/utility.webp','./assets/neon/formations.webp','./assets/neon/extra.webp?v=1','./assets/neon/podium.webp?v=1','./icon-vorschau.html','./assets/awards/sheet-1.webp?v=hd1','./assets/awards/sheet-2.webp?v=hd1','./assets/awards/sheet-3.webp?v=hd1','./assets/awards/sheet-4.webp?v=hd1','./assets/awards/sheet-5.webp?v=hd1','./assets/awards/sheet-6.webp?v=hd1','./assets/awards/dampfwalze.webp?v=1','./online.html','./online.js?v=neon-general-1','./pl-admin.js?v=498','./online-config.js','./test-storage.js?v=1','./test-local.js?v=3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ruefner-test-neon-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}
  return r;
 }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))));
});
