// Keeps a copy of the app so it opens without a signal. Always tries the network first.
const C='cathlab-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-heart.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cathlab-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname),mine=u.origin==location.origin&&u.pathname.startsWith(new URL('./',location).pathname);
 if(!font&&!mine)return;
 const key=font?r.url:u.origin+u.pathname.replace(/index\.html$/,'');
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
  const net=fetch(r).then(x=>{if(x.ok||x.type=='opaque')e.waitUntil(c.put(key,x.clone()));return x});
  if(!old)return net;
  if(font){net.catch(()=>{});return old}
  return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(f=>setTimeout(f,3500,old))])})())});
