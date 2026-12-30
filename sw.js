const C='lat-tre-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const b=r.clone();caches.open(C).then(c=>c.put(e.request,b))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
