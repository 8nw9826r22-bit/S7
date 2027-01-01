// Opens from the phone first (works with no signal), then quietly checks for a newer version in the background.
const V='music-v7',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
const tidy=()=>caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x))));   // remove offline copies of older versions
self.addEventListener('activate',e=>{e.waitUntil(tidy());self.clients.claim()});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 const key=q.mode==='navigate'?new URL('./',self.registration.scope).href:u.origin+u.pathname;
 const fresh=fetch(q.mode==='navigate'?key:q.url,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected){const c=await caches.open(V);await c.put(key,r.clone())}return r});
 e.waitUntil(fresh.catch(()=>{}));if(q.mode==='navigate')e.waitUntil(tidy().catch(()=>{}));
 e.respondWith(caches.open(V).then(c=>c.match(key)).then(r=>r||fresh))});
