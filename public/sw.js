/* Indukcja – service worker: aplikacja na ekranie telefonu i nauka bez internetu.
   Strony: najpierw sieć, bez sieci kopia. Pliki (skrypty, dane, obrazki, czcionki): kopia od razu, w tle odświeżenie.
   Inne domeny (Firebase, Google) nie przechodzą przez pamięć podręczną. */
const C='indukcja-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','kurs-ekg','manifest.webmanifest','img/ikona-192.png']).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function keep(c,req,res){if(!res||!res.ok||res.type==='opaque')return;const u=new URL(req.url);await c.put(req,res.clone());
 // ten sam plik w starszej wersji (?v=…) usuwamy, żeby pamięć nie rosła z każdą aktualizacją
 if(u.search)for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname===u.pathname&&o.search!==u.search)c.delete(k)}}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C);try{const n=await fetch(r,{cache:'no-cache'});keep(c,new Request(u.pathname),n.clone());return n}catch(x){return (await c.match(u.pathname))||(await c.match('./'))||Response.error()}})());return}
 e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(r),net=fetch(r).then(n=>{keep(c,r,n.clone());return n}).catch(()=>hit);if(hit){e.waitUntil(net);return hit}return net})())});
