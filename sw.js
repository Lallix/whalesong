/* Newest version first, saved copy when offline or slow. Caches are shared by every app on this
   address, so only ever delete the ones that start with "whalesong-". */
const NAME='whalesong-4',FILES=['./','app.css','lessons.js','install.js','core.js','pages.js','sound.js','game.js','songs.js','songs.css','crew.js','crew.css','main.js','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('whalesong-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
 e.respondWith((async()=>{
  const c=await caches.open(NAME),key=r.mode==='navigate'?'./':r,old=await c.match(key);
  if(font&&old)return old;
  const net=(font?fetch(r):fetch(r.url,{cache:'no-cache'})).then(x=>{if(x.ok)c.put(key,x.clone());return x});
  if(!old)return net;
  net.catch(()=>{});
  return Promise.race([net,new Promise(s=>setTimeout(()=>s(old),4000))]).then(x=>x.ok?x:old).catch(()=>old);
 })());
});
