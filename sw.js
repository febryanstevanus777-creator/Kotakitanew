const CACHE='kotakita-v146';
const FILES=['./','index.html','manifest.webmanifest','three.min.js','OutlineEffect.js','icon-192.png','icon-512.png','kota-kita-show.mp3','maskable-512.png','apple-touch-icon.png',
'musik-pagi.mp3','musik-malam.mp3','kota-siang.mp3','jalan-raya.mp3','pasar.mp3','jalan-malam.mp3','jangkrik.mp3','orang-ngobrol.mp3','motor-lewat.mp3','godzilla.glb','godzilla-roar.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin===location.origin){
  if(req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html')){e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html').then(r=>r||caches.match('./'))));return}
  const range=req.headers.get('range');
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(async r=>{
   if(r&&range){const buf=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(range),s=+m[1],en=m[2]?Math.min(+m[2],buf.byteLength-1):buf.byteLength-1;
    return new Response(buf.slice(s,en+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${s}-${en}/${buf.byteLength}`,'Content-Length':String(en-s+1),'Accept-Ranges':'bytes'}})}
   return r||fetch(req).then(res=>{if(res.ok&&!range){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res}).catch(()=>caches.match('index.html'))}));
  return}
 if(url.hostname.includes('fonts.g')){e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(req);const net=fetch(req).then(res=>{c.put(req,res.clone());return res}).catch(()=>hit);return hit||net}))}
});


