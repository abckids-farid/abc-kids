const CACHE='abc-kids-v6';
const CORE=["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "audio/q1_ar.mp3", "audio/q2_ar.mp3", "audio/praise.mp3", "audio/retry.mp3", "audio/done.mp3"];
const LETTERS=["icons/a_letter.png", "icons/b_letter.png", "icons/c_letter.png", "icons/d_letter.png", "icons/e_letter.png", "icons/f_letter.png", "icons/g_letter.png", "icons/h_letter.png", "icons/i_letter.png", "icons/j_letter.png", "icons/k_letter.png", "icons/l_letter.png", "icons/m_letter.png", "icons/n_letter.png", "icons/o_letter.png", "icons/p_letter.png", "icons/q_letter.png", "icons/r_letter.png", "icons/s_letter.png", "icons/t_letter.png", "icons/u_letter.png", "icons/v_letter.png", "icons/w_letter.png", "icons/x_letter.png", "icons/y_letter.png", "icons/z_letter.png"];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).catch(()=>{})
  .then(()=>Promise.all(LETTERS.map(u=>c.add(u).catch(()=>{}))))
  .then(()=>self.skipWaiting())));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==location.origin)return;
 const isDoc = req.mode==='navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
 if(isDoc){
  e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));
  return;
 }
 e.respondWith(caches.match(req).then(m=>{
  if(m)return m;
  return fetch(req).then(r=>{if(r&&r.ok&&r.type==='basic'){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r});
 }));
});
