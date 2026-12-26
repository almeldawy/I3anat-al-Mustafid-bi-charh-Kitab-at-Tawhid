# Iʿânat al-Mustafîd bi-charh Kitâb at-Tawhîd — traduction française

Site de lecture de la traduction française du commentaire du Cheikh Sâlih ibn Fawzân al-Fawzân sur le *Kitâb at-Tawhîd* du Cheikh Muhammad ibn ʿAbd al-Wahhâb.

## Mise en page

Depuis le 27/12/2026, le site reprend la présentation d’Al-Fiqh al-Muyassar : menu vert à gauche (Sommaire, Marque-pages, Progression), recherche, thème Clair / Sombre / Auto, taille du texte A− / A+, page en carte. Fichiers communs : `assets/style.css`, `assets/app.js`, `assets/pwa.js`. Les anciens `sommaire.js`, `style.css` et `fonts/fonts.css` ne servent plus qu’à l’outil `ajouter-chapitre.html`.

## Organisation du dépôt

Tous les fichiers sont à la racine du dépôt :

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil : présentation du livre, avancement, sommaire |
| `introduction.html` | Introduction du livre |
| `introduction-commentateur.html` | Introduction du commentateur |
| `chapitre-01.html` … `chapitre-67.html` | Un fichier par chapitre |
| `sommaire.js` | **La liste des pages** : menu de gauche, sommaire de l'accueil, boutons précédent/suivant |
| `style.css` | La mise en forme commune à toutes les pages |
| `fonts/` | Les polices du site (hébergées avec le site, sans appel à Google) — à déposer avec le reste |
| `favicon.svg` | L'icône du site dans l'onglet du navigateur |

## Ajouter un nouveau chapitre

### Méthode simple (recommandée)

1. Ouvrez la page **`ajouter-chapitre.html`** du site (lien discret en bas de l'accueil).
2. Déposez le fichier Word du chapitre (ou collez son texte), vérifiez le numéro et le titre, ajoutez le titre arabe.
3. Cliquez sur **Mettre en forme** : un aperçu s'affiche avec la présentation du site.
4. **Téléchargez** la page (`chapitre-12.html`…) et déposez-la sur GitHub (*Add file → Upload files*).
5. **Copiez la ligne** proposée et collez-la à la fin de la liste `PAGES` dans `sommaire.js` (crayon ✎ sur GitHub).

### Si vous déposez directement votre propre fichier HTML

Nommez-le `chapitre-12.html` (toujours deux chiffres), ajoutez sa ligne dans `sommaire.js`, et vérifiez qu'il contient la ligne
`<script src="sommaire.js" defer></script>` avant `</body>`. La mise en forme est alors corrigée automatiquement à l'affichage
(polices, espaces, guillemets, retours à la ligne, arabe, poèmes) et le titre est ajouté d'après `sommaire.js`.

### Ce que la mise en forme automatique corrige

- polices et couleurs venant de Word / Google Docs (supprimées : toutes les pages ont la même police) ;
- espaces en trop, espaces insécables avant « : ; ! ? » et à l'intérieur des « guillemets » ;
- apostrophes typographiques (’), points de suspension (…), guillemets droits "…" → « … » ;
- paragraphes coupés au milieu d'une phrase (recollés) et doubles retours à la ligne ;
- versets et hadiths en arabe placés dans des encadrés, suivis de leur traduction ;
- arabe mélangé au français dans un même paragraphe (séparé) ;
- vers de poésie arabe regroupés (deux hémistiches par ligne) avec leur traduction regroupée.

## Mise en forme du texte arabe dans un chapitre

```html
<!-- Verset du Coran -->
<p class="ar-bloc coran" dir="rtl" lang="ar">﴿ ... ﴾</p>
<p class="trad">« Traduction du verset. »</p>

<!-- Hadith ou poème -->
<p class="ar-bloc" dir="rtl" lang="ar">...</p>
<p class="trad">« Traduction. »</p>

<!-- Mot arabe dans une phrase française -->
<span class="ar" lang="ar" dir="rtl">ﷺ</span>

<!-- Intertitre -->
<h2>Les enseignements de ce chapitre</h2>
```

## Publication avec GitHub Pages

Paramètres du dépôt → **Pages** → Source : *Deploy from a branch* → branche `main`, dossier `/ (root)`.

## Marque-pages et suivi de lecture

- La position de lecture de chaque chapitre est mémorisée automatiquement ; en rouvrant un chapitre, le site propose de reprendre au bon endroit.
- Un chapitre lu jusqu'au bout est marqué « ✓ lu » (on peut aussi le marquer à la main en fin de chapitre).
- L'icône 🔖 de la barre du haut ouvre le panneau des marque-pages : marquer le passage affiché (avec une note facultative), retrouver ou supprimer ses marque-pages, et les exporter/importer pour passer d'un appareil à l'autre.
- Tout est enregistré dans le navigateur du lecteur (aucun compte, aucun serveur).
- Le site s'adapte aux ordinateurs, tablettes et smartphones (menu fixe sur grand écran, menu coulissant sur tablette et téléphone).

## Application hors connexion (PWA)

- `manifest.webmanifest` + `icons/` : permettent d'installer le site comme une application (« Ajouter à l'écran d'accueil » sur téléphone, icône « Installer » dans Chrome/Edge sur PC).
- `sw.js` (service worker) : à la première visite, tout le livre (pages, polices, styles, icônes) est enregistré sur l'appareil ; ensuite il se lit sans connexion.
- **À chaque mise à jour du site** : changer `VERSION` en haut de `sw.js` (par ex. `tawhid-AAAAMMJJ`). Si vous ajoutez un nouveau fichier, ajoutez aussi son nom à la liste `FICHIERS` de `sw.js` (les pages visitées sont de toute façon mises en cache automatiquement).
- Le service worker ne fonctionne qu'en ligne via https (GitHub Pages) ou `localhost`, pas en ouvrant les fichiers directement depuis le disque.
- Accueil : bouton « Installer l'application » (Android, PC — Chrome/Edge, apparaît seulement si l'installation est possible) ; sur iPhone/iPad, rappel « Partager → Sur l'écran d'accueil ». Rien n'est affiché si l'application est déjà ouverte en mode installé.
- Sur l'accueil, une ligne indique l'état : « Enregistrement du livre pour la lecture hors connexion… 45 / 99 », puis « ✓ Le livre est enregistré sur cet appareil ». Attendre le ✓ (en ligne) avant de couper la connexion. Sur iPhone/iPad, l'application installée a son propre stockage : l'ouvrir une fois en ligne depuis l'icône.

## Application Android (APK) construite automatiquement

- `.github/workflows/apk.yml` : à chaque envoi (push) sur GitHub, GitHub Actions construit l'APK du livre (Capacitor, livre entièrement inclus, lisible hors connexion) et le publie dans l'onglet **Releases** du dépôt (`kitab-at-tawhid.apk`). Le numéro de version augmente à chaque construction ; un téléphone qui a déjà l'appli se met à jour en installant le nouvel APK.
- Lien permanent vers la dernière version : `https://github.com/<compte>/<dépôt>/releases/latest/download/kitab-at-tawhid.apk` (affiché automatiquement sur l'accueil quand on visite le site depuis un téléphone Android).
- `apk/res/` : icônes et écran de démarrage de l'appli. `apk/kitab-tawhid.keystore` : clé de signature (ne pas la supprimer ni la remplacer, sinon les mises à jour de l'appli ne s'installeront plus par-dessus l'ancienne). Pour la garder privée, on peut la mettre dans les secrets du dépôt (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`) : le workflow les utilise en priorité.
- `apk/MainActivity.java` : dans l'appli, la lecture se fait en plein écran (barres du téléphone masquées, réaffichées d'un glissement depuis le bord de l'écran) et l'écran reste allumé tant que le livre est ouvert.
- Le dossier `.github` est caché sur certains ordinateurs : s'il n'apparaît pas lors de l'envoi sur GitHub, créez le fichier à la main (« Add file → Create new file », nom `.github/workflows/apk.yml`) et collez-y le contenu.
