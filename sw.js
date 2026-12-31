// Keeps a copy of the game on the device so it plays offline. Online, the newest version is used.
const CACHE='sundown-1',FILES=['./','privacy.html','manifest.webmanifest','v8-engine.wav','icons/icon-192.png','fonts/Barlow-Medium.woff2','fonts/Barlow-SemiBold.woff2','fonts/BarlowCondensed-SemiBold.woff2','fonts/BarlowCondensed-BoldItalic.woff2','fonts/BarlowCondensed-ExtraBoldItalic.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),page=r.mode=='navigate'&&new URL(r.url).pathname==new URL('./',location).pathname,old=await c.match(page?'./':r,{ignoreSearch:true});
  const net=fetch(r).then(x=>{if(x.ok)e.waitUntil(c.put(page?'./':r,x.clone()));return x});
  if(!old)return net;
  if(!page){net.catch(()=>{});return old}
  return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(y=>setTimeout(y,3000,old))])})())});
