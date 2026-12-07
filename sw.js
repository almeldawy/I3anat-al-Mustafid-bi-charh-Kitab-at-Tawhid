/* Service worker — lecture hors connexion d'Iʿânat al-Mustafîd.
   À chaque mise à jour du site, change VERSION (par ex. la date) pour que les lecteurs reçoivent les nouveaux fichiers. */
const VERSION = 'tawhid-20261207';
const FICHIERS = [
  "./",
  "chapitre-01.html",
  "chapitre-02.html",
  "chapitre-03.html",
  "chapitre-04.html",
  "chapitre-05.html",
  "chapitre-06.html",
  "chapitre-07.html",
  "chapitre-08.html",
  "chapitre-09.html",
  "chapitre-10.html",
  "chapitre-11.html",
  "chapitre-12.html",
  "chapitre-13.html",
  "chapitre-14.html",
  "chapitre-15.html",
  "chapitre-16.html",
  "chapitre-17.html",
  "chapitre-18.html",
  "chapitre-19.html",
  "chapitre-20.html",
  "chapitre-21.html",
  "chapitre-22.html",
  "chapitre-23.html",
  "chapitre-24.html",
  "chapitre-25.html",
  "chapitre-26.html",
  "chapitre-27.html",
  "chapitre-28.html",
  "chapitre-29.html",
  "chapitre-30.html",
  "chapitre-31.html",
  "chapitre-32.html",
  "chapitre-33.html",
  "chapitre-34.html",
  "chapitre-35.html",
  "chapitre-36.html",
  "chapitre-37.html",
  "chapitre-38.html",
  "chapitre-39.html",
  "chapitre-40.html",
  "chapitre-41.html",
  "chapitre-42.html",
  "chapitre-43.html",
  "chapitre-44.html",
  "chapitre-45.html",
  "chapitre-46.html",
  "chapitre-47.html",
  "chapitre-48.html",
  "chapitre-49.html",
  "chapitre-50.html",
  "chapitre-51.html",
  "chapitre-52.html",
  "chapitre-53.html",
  "chapitre-54.html",
  "chapitre-55.html",
  "chapitre-56.html",
  "chapitre-57.html",
  "chapitre-58.html",
  "chapitre-59.html",
  "chapitre-60.html",
  "chapitre-61.html",
  "chapitre-62.html",
  "chapitre-63.html",
  "chapitre-64.html",
  "chapitre-65.html",
  "chapitre-66.html",
  "chapitre-67.html",
  "favicon.svg",
  "fonts/amiri-arabic-400-normal.woff2",
  "fonts/amiri-arabic-700-normal.woff2",
  "fonts/amiri-latin-400-normal.woff2",
  "fonts/amiri-latin-700-normal.woff2",
  "fonts/amiri-latin-ext-400-normal.woff2",
  "fonts/amiri-latin-ext-700-normal.woff2",
  "fonts/cormorant-garamond-latin-500-normal.woff2",
  "fonts/cormorant-garamond-latin-600-normal.woff2",
  "fonts/cormorant-garamond-latin-700-normal.woff2",
  "fonts/cormorant-garamond-latin-ext-500-normal.woff2",
  "fonts/cormorant-garamond-latin-ext-600-normal.woff2",
  "fonts/cormorant-garamond-latin-ext-700-normal.woff2",
  "fonts/fonts.css",
  "fonts/source-serif-4-latin-400-italic.woff2",
  "fonts/source-serif-4-latin-400-normal.woff2",
  "fonts/source-serif-4-latin-600-normal.woff2",
  "fonts/source-serif-4-latin-ext-400-italic.woff2",
  "fonts/source-serif-4-latin-ext-400-normal.woff2",
  "fonts/source-serif-4-latin-ext-600-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "index.html",
  "introduction-commentateur.html",
  "introduction.html",
  "manifest.webmanifest",
  "sommaire.js",
  "style.css"
];

/* Enregistre les fichiers un par un : un fichier manquant n'empêche plus d'enregistrer les autres. */
async function toutEnregistrer() {
  const cache = await caches.open(VERSION);
  await Promise.all(FICHIERS.map(async (f) => {
    if (await cache.match(f)) return;
    try {
      const rep = await fetch(new Request(f, { cache: 'reload' }));
      if (rep.ok) await cache.put(f, await propre(rep));
    } catch (e) { /* réessayé plus tard */ }
  }));
}

/* Une réponse issue d'une redirection ne peut pas servir à une navigation (Safari) : on la recopie. */
async function propre(rep) {
  if (!rep.redirected) return rep;
  const corps = await rep.blob();
  return new Response(corps, { status: rep.status, statusText: rep.statusText, headers: rep.headers });
}

async function etat() {
  const cache = await caches.open(VERSION);
  let n = 0;
  for (const f of FICHIERS) if (await cache.match(f)) n++;
  return { total: FICHIERS.length, enCache: n };
}

self.addEventListener('install', (e) => {
  e.waitUntil(toutEnregistrer().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('tawhid-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => toutEnregistrer())
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'etat') {
    e.waitUntil(etat().then((r) => { if (e.source) e.source.postMessage({ type: 'etat', ...r }); }));
  } else if (e.data === 'completer') {
    e.waitUntil(toutEnregistrer());
  }
});

function cle(url) {
  // Les ?v=... ne servent qu'à contourner le cache du navigateur ; un dossier (…/) correspond à index.html.
  let p = url.pathname;
  const base = new URL(self.registration.scope).pathname;
  if (p === base || p === base.replace(/\/$/, '')) p = base + 'index.html';
  return url.origin + p;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const k = cle(url);
    const enCache = (await cache.match(k)) || (await caches.match(req, { ignoreSearch: true }));
    const reseau = fetch(req).then(async (rep) => {
      if (rep && rep.ok && rep.type === 'basic') await cache.put(k, await propre(rep.clone()));
      return rep;
    });
    if (enCache) { e.waitUntil(reseau.catch(() => {})); return enCache; }
    try { return await reseau; }
    catch (err) {
      if (req.mode === 'navigate') {
        const accueil = await cache.match('index.html');
        if (accueil) return accueil;
      }
      return new Response('Hors connexion : cette page n’est pas encore enregistrée sur cet appareil.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
