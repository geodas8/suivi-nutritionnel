const V='suivi-nutritionnel-v0.10';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./favicon.png'];
const isCfg=u=>/\/config\.js(\?|$)/.test(u);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES).then(()=>c.add('./config.js').catch(()=>{}))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(isCfg(e.request.url)){e.respondWith(fetch(e.request).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put(e.request,cp));return x;}).catch(()=>caches.match(e.request).then(r=>r||new Response('',{headers:{'Content-Type':'text/javascript'}}))));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put(e.request,cp));return x;}).catch(()=>caches.match('./index.html'))));});
