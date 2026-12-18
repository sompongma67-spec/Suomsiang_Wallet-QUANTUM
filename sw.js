const C="suomsiang-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","icon-512.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// เอาของใหม่จากเน็ตก่อน ออฟไลน์ค่อยใช้แคช และไม่ยุ่งกับ RPC/ราคา
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin||r.url.includes("/music/"))return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r)))});
