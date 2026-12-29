const CACHE='manoranjan-portfolio-v67';
const CORE=['./','./index.html','./profile.html','./projects.html','./career.html','./contact.html','./site.webmanifest','./v66-executive-suite.js','./v66-executive-suite.css','./v67-new-year.js','./v67-new-year.css','./manoranjan-singh-logo.png','./bg-transmission-tower-only.jpg','./hvdc-800kv-cinematic-hero.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match('./index.html')))))});
