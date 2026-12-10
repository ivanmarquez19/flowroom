/* FlowRoom: funciona sin conexión con lo último que se haya visitado. Siempre intenta primero la red, así los cambios se ven al momento. */
const V='flowroom-v1';
const BASE=['./','index.html','estilo.css','fuentes.css','comun.js','config.js','fonts/inter-500.woff','fonts/inter-700.woff','fonts/inter-900.woff','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
