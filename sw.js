const C="pst-test-2.0",F=["./","index.html","style.css","zh.js","app.js","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("pst-test-")).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* newest version when there is internet, saved version when not */
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),k=u.pathname;try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)c.put(k,r.clone());return r}catch(x){return await c.match(k)||await c.match(e.request,{ignoreSearch:true})||Response.error()}})())});
