// Naikkan VERSION setiap kali index.html diubah, supaya update langsung masuk.
const VERSION='1.0.8';
const C='amil100-'+VERSION;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([new Request('./',{cache:'reload'}),...['index.html','manifest.json','ikon-v2-192.png','ikon-v2-512.png','ikon-v2-maskable-512.png','ikon-v2-apple-180.png'].map(u=>new Request(u,{cache:'reload'}))])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('amil100-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).catch(()=>c.match('./')))))});
