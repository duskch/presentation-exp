// Garde l'appli sur l'appareil : elle s'ouvre aussi sans connexion.
const C='presentations';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icone-192.png','logo-connexion.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/contenu-'))return;
  const r=e.request.mode==='navigate'?new Request('./'):e.request;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(async x=>{if(x.ok)await(await caches.open(C)).put(r,x.clone());return x}).catch(async()=>await caches.match(r)||Response.error()));
});
