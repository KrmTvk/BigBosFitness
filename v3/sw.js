// BigBos Fitness v3: always try the network first so updates arrive automatically; fall back to cache offline.
const C='bbf-v3';// push-bbf cache is kept: it does not start with bbf-
const CORE=['./','index.html','manifest.json','lib.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bbf-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.host==='cdn.jsdelivr.net'&&(u.pathname.includes('/@mediapipe/')||u.pathname.includes('/zxing-wasm@'))){ // pose model and barcode reader: pinned versions, keep them for offline use
  e.respondWith(caches.open('mp-bbf').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 if(u.origin!==location.origin&&!u.host.includes('fonts.g'))return; // APIs (GitHub, Claude) go straight to the network
 if(u.origin===location.origin&&u.pathname.includes('/g/')){ // exercise animations: cache first, they never change
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res})));return}
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok&&(u.origin===location.origin||u.host.includes('fonts.g'))){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});

// Notifications: GitHub's scheduler sends {k, fb}; the app leaves today's texts in the "push-bbf" cache.
const PKEY=self.location.origin+'/__bbf_push_today';
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
self.addEventListener('push',e=>{let p={};try{p=e.data?e.data.json():{}}catch(x){}
 e.waitUntil((async()=>{let t=null;try{const c=await caches.open('push-bbf'),r=await c.match(PKEY);if(r)t=await r.json()}catch(x){}
  const m=(t&&t.d===day()&&t.m&&(t.m[p.s]||t.m[p.k]))||p.fb||{title:'BigBos Fitness',body:'Bugünkü programın hazır.',v:'bugun'};
  // the home workout reminder comes every hour (20:00–23:00) under one tag, so a new one replaces the last
  const tag='bbf-'+(p.k==='aksam'?'aksam':(p.s||p.k||'x')),o={body:m.body||'',icon:'icon-192.png',badge:'icon-192.png',tag,data:{v:m.v||'bugun'}};
  if(p.k==='aksam'&&m.q){ // today's workout is saved or it is a rest day: stay quiet (a push must still show something, so show and close it)
   await self.registration.showNotification(m.title||'BigBos Fitness',Object.assign(o,{silent:true}));
   try{(await self.registration.getNotifications({tag})).forEach(n=>n.close())}catch(x){}return}
  await self.registration.showNotification((p.r===3?'Son hatırlatma · ':'')+(m.title||'BigBos Fitness'),Object.assign(o,p.r?{renotify:true}:{}))})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const v=(e.notification.data&&e.notification.data.v)||'bugun',url=new URL('./#'+v,self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>x.url.startsWith(self.registration.scope));if(c){c.postMessage({go:v});return c.focus()}return self.clients.openWindow(url)}))});
