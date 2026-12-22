const CACHE='swasa-v30-1';
const SHELL=["./", "./index.html", "./assets/media-36b7e5354784.woff2", "./assets/media-f74287ff6929.png", "./assets/media-47e12ecb2128.webp", "./assets/media-f960ca8871c5.png"];

self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('swasa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(req.mode==='navigate'){
   try{const r=await fetch(req);if(r.ok)await cache.put(new URL('index.html',self.registration.scope).href,r.clone());return r;}
   catch{return await cache.match(new URL('index.html',self.registration.scope).href)||Response.error();}
  }
  if(!u.pathname.includes('/assets/'))return fetch(req);
  const cached=await cache.match(req.url);
  const range=req.headers.get('Range');
  if(cached&&range){
   const b=await cached.arrayBuffer(),m=/^bytes=(\d*)-(\d*)$/.exec(range);
   if(!m)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.byteLength}});
   const start=m[1]?Number(m[1]):Math.max(0,b.byteLength-Number(m[2]));
   const end=m[1]&&m[2]?Math.min(Number(m[2]),b.byteLength-1):b.byteLength-1;
   if(start>end||start>=b.byteLength)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.byteLength}});
   return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':cached.headers.get('Content-Type')||'application/octet-stream','Content-Range':`bytes ${start}-${end}/${b.byteLength}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
  }
  if(cached)return cached;
  const r=await fetch(req);
  if(r.status===200)await cache.put(req.url,r.clone());
  return r;
 })());
});
