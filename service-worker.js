const CACHE='gulnar-service-v15-shell';
const ROOT=new URL('./',self.location.href);
const SHELL=[new URL('./index.html',ROOT).href,new URL('./manifest.webmanifest',ROOT).href,new URL('./gulnar-icon.jpg',ROOT).href];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gulnar-service-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(new URL('./index.html',ROOT).href,copy));return res}).catch(()=>caches.match(new URL('./index.html',ROOT).href)));return;}
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok)caches.open(CACHE).then(c=>c.put(req,res.clone()));return res})));});
