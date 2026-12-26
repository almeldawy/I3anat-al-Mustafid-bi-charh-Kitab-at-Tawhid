const P='kitab-tawhid-',C=P+'a7ec0246525e';
const FILES=["./", "chapitre-01.html", "chapitre-02.html", "chapitre-03.html", "chapitre-04.html", "chapitre-05.html", "chapitre-06.html", "chapitre-07.html", "chapitre-08.html", "chapitre-09.html", "chapitre-10.html", "chapitre-11.html", "chapitre-12.html", "chapitre-13.html", "chapitre-14.html", "chapitre-15.html", "chapitre-16.html", "chapitre-17.html", "chapitre-18.html", "chapitre-19.html", "chapitre-20.html", "chapitre-21.html", "chapitre-22.html", "chapitre-23.html", "chapitre-24.html", "chapitre-25.html", "chapitre-26.html", "chapitre-27.html", "chapitre-28.html", "chapitre-29.html", "chapitre-30.html", "chapitre-31.html", "chapitre-32.html", "chapitre-33.html", "chapitre-34.html", "chapitre-35.html", "chapitre-36.html", "chapitre-37.html", "chapitre-38.html", "chapitre-39.html", "chapitre-40.html", "chapitre-41.html", "chapitre-42.html", "chapitre-43.html", "chapitre-44.html", "chapitre-45.html", "chapitre-46.html", "chapitre-47.html", "chapitre-48.html", "chapitre-49.html", "chapitre-50.html", "chapitre-51.html", "chapitre-52.html", "chapitre-53.html", "chapitre-54.html", "chapitre-55.html", "chapitre-56.html", "chapitre-57.html", "chapitre-58.html", "chapitre-59.html", "chapitre-60.html", "chapitre-61.html", "chapitre-62.html", "chapitre-63.html", "chapitre-64.html", "chapitre-65.html", "chapitre-66.html", "chapitre-67.html", "index.html", "introduction-commentateur.html", "introduction.html", "assets/app.js", "assets/pwa.js", "assets/style.css", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/eb-garamond-latin-400-italic.woff2", "fonts/eb-garamond-latin-400-normal.woff2", "fonts/eb-garamond-latin-700-normal.woff2", "fonts/eb-garamond-latin-ext-400-italic.woff2", "fonts/eb-garamond-latin-ext-400-normal.woff2", "fonts/eb-garamond-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-192.png", "icons/icon-maskable-512.png", "favicon.svg", "manifest.webmanifest"];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:200,headers:r.headers})}
async function tell(m){(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(c=>c.postMessage(m))}
let job=null;
function fill(){return job||(job=doFill().finally(()=>{job=null}))}
async function doFill(){const c=await caches.open(C);let done=0;const missing=[],queue=FILES.slice();
async function worker(){while(queue.length){const f=queue.shift();let ok=!!(await c.match(f,{ignoreVary:true}));
for(let i=0;!ok&&i<3;i++){try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await c.put(f,await clean(r));ok=true}else if(r.status===404)break}catch(e){}}
if(ok)done++;else missing.push(f);await tell({type:'offline',done,total:FILES.length,missing,end:false})}}
await Promise.all([worker(),worker(),worker(),worker()]);
if(!missing.length)for(const n of await caches.keys())if(n.startsWith(P)&&n!==C)await caches.delete(n);
await tell({type:'offline',done,total:FILES.length,missing,end:true})}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('tawhid-'))await caches.delete(n);await self.clients.claim()})())});
self.addEventListener('message',e=>{if(e.data==='sync')e.waitUntil(fill())});
async function answer(req){const o={ignoreSearch:true,ignoreVary:true},c=await caches.open(C);
let r=await c.match(req,o);if(r)return r;
try{r=await fetch(req);if(r.ok&&r.status===200){const k=await clean(r.clone());await c.put(req.url.split(/[?#]/)[0],k)}return req.mode==='navigate'?clean(r):r}
catch(e){r=await caches.match(req,o);if(r)return r;
if(req.mode==='navigate'){const u=new URL(req.url);if(!/\.\w+$|\/$/.test(u.pathname)){r=await caches.match(u.pathname+'.html',o);if(r)return r}r=await caches.match(new URL('index.html',self.registration.scope).href,o);if(r)return r}
return Response.error()}}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(answer(e.request))});
