const C='vivibox';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// сначала свежая версия из сети, без интернета сохранённая копия
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok){const c=a.clone();caches.open(C).then(x=>x.put(r,c))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})))});
