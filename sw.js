/* WBD Quiz — offline support.
   Pages are fetched fresh whenever there's a connection (so updates arrive straight away),
   and the last copy is used when there isn't. Icons and fonts are kept once seen.
   Live game traffic (Firebase) is never cached. */
const CACHE='wbdquiz-v4';
const CORE=['./','./index.html','./host.html','./play/','./play/index.html','./icon-180.png','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function fresh(req,ms){return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),ms);
  fetch(req).then(r=>{clearTimeout(t);ok(r)},err=>{clearTimeout(t);no(err)})})}
const pageOf=u=>{const p=u.pathname;if(/\/host\.html$/.test(p))return'./host.html';if(/\/play\/(index\.html)?$/.test(p))return'./play/index.html';if(/\/xmas\//.test(p))return null;return/\/(index\.html)?$/.test(p)?'./index.html':null};
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  // version.json must always be fresh; music is left to the browser (iPhones stream it in pieces)
  if(url.origin===location.origin&&/(version\.json|\.mp3)$/.test(url.pathname))return;
  // the app pages: network first (5 s), else the saved copy of that same page
  if(url.origin===location.origin&&(req.mode==='navigate'||pageOf(url))){const page=pageOf(url);if(!page)return;
    e.respondWith(fresh(req,5000).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(page,c))}return r})
      .catch(()=>caches.match(page).then(r=>r||Response.error())));return}
  // icons and fonts: saved copy first, refreshed in the background
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit=>{const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(k=>k.put(req,c))}return r}).catch(()=>hit);return hit||net}))}});
