const CACHE = 'movyq-pages-2.2.0-1d4b76fe5d69';
const BASE = '/MovyQ/';
const SHELL = ["/MovyQ/", "/MovyQ/index.html", "/MovyQ/manifest.json", "/MovyQ/favicon.ico", "/MovyQ/logo192.png", "/MovyQ/logo512.png", "/MovyQ/main.fddc34f5.js", "/MovyQ/main.e60c9930.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('movyq-pages-') && k !== CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e => {
  const r=e.request, u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(BASE)||r.headers.has('Authorization')) return;
  if(r.mode==='navigate') {
    e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match(BASE+'index.html'))));
    return;
  }
  if(!/^\/MovyQ\/(?:main\.[a-f0-9]+\.(?:js|css)|[0-9]+\.[a-f0-9]+\.chunk\.js)$/.test(u.pathname)&&!u.pathname.startsWith(BASE+'ocr/')&&!SHELL.includes(u.pathname)) return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const cached=await c.match(r);
    if(cached)return cached;
    const response=await fetch(r);
    if(response.ok && response.type === 'basic'){await c.put(r,response.clone());}
    return response;
  }));
});
