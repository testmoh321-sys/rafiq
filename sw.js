const V='rafiq-v22';
const FILES=["./", "adhan.umd.min.js", "app.js", "cities.js", "content.js", "data/quran-ar.json", "data/quran-en.json", "data/quran-search.json", "data/pages.json", "data/surahs.json", "fonts/amiri-quran.woff2", "fonts/plex-ar-400.woff2", "fonts/plex-ar-600.woff2", "fonts/plex-ar-700.woff2", "fonts/plex-la-400.woff2", "fonts/plex-la-600.woff2", "fonts/plex-la-700.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res;})));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():clients.openWindow('./')))});
