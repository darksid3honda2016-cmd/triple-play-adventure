/* pictures are cached for fast loading; the page itself is fetched fresh when online */
const C='tpa-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const net=()=>fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res});
 e.respondWith(r.mode==='navigate'?net().catch(()=>caches.match(r)):caches.match(r).then(hit=>{if(!hit)return net();net().catch(()=>{});return hit}))});
