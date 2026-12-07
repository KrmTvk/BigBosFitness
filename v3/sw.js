// BigBos Fitness v3: always try the network first so updates arrive automatically; fall back to cache offline.
const C='bbf-v3';
const CORE=['./','index.html','manifest.json','lib.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bbf-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin!==location.origin&&!u.host.includes('fonts.g'))return; // APIs (GitHub, Claude) go straight to the network
 if(u.origin===location.origin&&u.pathname.includes('/g/')){ // exercise animations: cache first, they never change
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res})));return}
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok&&(u.origin===location.origin||u.host.includes('fonts.g'))){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
