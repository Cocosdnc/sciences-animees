# Sciences animées : mode d'emploi pour l'IA

Site statique (HTML/CSS/JS, **aucune étape de construction**) d'animations scientifiques interactives, en français.
Publié par GitHub Pages depuis `main` : https://cocosdnc.github.io/sciences-animees/

## À lire en premier
1. `docs/STRUCTURE.md` : plan complet et à jour (animations et leurs ancres, modèles, arbre des notions, notions « à venir »). **Ne pas explorer le dépôt à la main : tout est là.**
2. `docs/CONVENTIONS.md` : règles de pédagogie, de dessin et d'écriture (à respecter).
3. `README.md` : organisation des dossiers.

## Règles du propriétaire
- **Toujours pousser chaque modification sur `main`** (pas de branche de travail), avec un message de commit clair en français.
- Écrire en français simple, tutoiement dans les consignes, pas de remplissage.
- Expliquer le *pourquoi*, donner les vrais chiffres avec unités, dire honnêtement ce qui est simplifié, citer des sources.
- Une animation ne compte comme « explication » d'une notion que si elle l'explique vraiment (sinon : `applications`).
- Rappeler que l'onde de l'électron est une onde de probabilité, et que son signe négatif n'est pas une probabilité négative (le carré donne la probabilité).
- Animations les plus réalistes possible, le moins de simplifications. Ne jamais casser `retouche.js` ni `.github/workflows/retouche.yml` (correction du site depuis le site).

## Carte rapide
| Je veux… | Je touche à… |
|---|---|
| ajouter une animation | `animations/<domaine>/<id>/index.html` (copier `animations/_modele/`), `data/catalogue.js`, `assets/js/vignettes.js`, `data/notions.js` |
| ajouter un modèle réutilisable | `assets/js/blocs/<id>.js` (`Labo.defineBloc('<id>',{titre,mount(el){…}})`) + entrée `blocs` de `data/catalogue.js` |
| ajouter une notion à la carte | `data/notions.js` (`noeuds` + `liens`) |
| changer les styles communs | `assets/css/base.css` (jetons de couleur en tête) |
| changer les outils de dessin | `assets/js/labo.js` (`window.Labo`) |
| faire un objet en vraie 3D | `assets/js/labo3d.js` (`window.Labo3D`, mode d’emploi en tête du fichier) ; exemple : `blocs/bobine-inductance.js` |
| faire un film ou un tracé à plat (maths, courbes) | `assets/js/film2d.js` (`window.Labo2D`, mode d’emploi en tête) ; exemple : `blocs/histoire-de-i.js` |
| changer l'app installable (PWA) | `manifest.webmanifest`, `sw.js` (hors ligne), `assets/js/app.js` (enregistrement, bouton « Installer l'app »), `assets/app/` (icônes) |

## Ajouter une animation : marche à suivre
1. Copier `animations/_modele/` vers `animations/<domaine>/<id>/` (domaines : `physique`, `chimie`, `biologie`, `terre-univers`, `maths`).
2. Une `<section id="ancre">` par idée (l'ancre sert à la carte des notions). Panneau = `.panel` avec `.view` (canevas), `.lc` (réglages), `.caption`, puis `.infobar` + `.infobox` (boutons « i » : notions nouvelles, **ce qui est simplifié**, sources). `Labo.mountBlocs()` range la colonne « Comprendre » à gauche.
3. `data/catalogue.js` : entrée `animations` (id, titre, domaine, niveaux, themes, resume, chemin, signe, ajout, blocs).
4. `assets/js/vignettes.js` : une vignette SVG 300×120 (clé = id). Le vérificateur refuse une animation sans vignette.
5. `data/notions.js` : rattacher aux notions (`ressources` = explique, `applications` = utilise). Format `{type:'animation',id,ancre,titre}`. Une même ressource ne peut pas être à la fois explication et application.
6. `node tools/verifier.mjs` (doit afficher « Catalogue valide » et « Carte valide »), puis `node tools/structure.mjs` pour régénérer `docs/STRUCTURE.md`.
7. Relire avec la liste de `docs/CONVENTIONS.md`, commit, **push sur `main`**.

## Outils de dessin (`Labo`, dans `assets/js/labo.js`)
`Labo.setup(idCanevas,W,H)` → `{ctx,base()}` (appeler `V.base()` à chaque image) · `Labo.onFrame(dt=>…, V.cv)` (boucle, ne calcule rien hors écran) · `bgLab`, `vignette` (fond et vignettage) · `sph`, `glow`, `elec` (sphères, halos, électron) · `line`, `arrow`, `poly`, `rr`, `wave`, `beam` · `txt`, `tag`, `lead` (étiquettes) · `infoBar(barre,boite,clés,INFO)` · `mountBlocs()` · `Labo.reduce` (respecter « réduire les animations ») · `Labo.C` (couleurs).

## Couleurs fixes (ne pas en changer le sens)
électron libre rouge lumineux `#FF4A40` · électron de liaison rose pâle · trou anneau ambre `#FFB547` · onde positive `#FF8A80` · onde négative `#6FB6FF` · noyau point blanc · couche p violet, n vert, zone active rouge.

## Pièges connus
- Le dépôt GitHub est `Cocosdnc/sciences-animees` (pas `science-animation`). Compte personnel `cocosdnc`, pas `neocodeconsulting-gif`.
- Les ancres de `notions.js` doivent exister dans la page (`id="…"`), sinon `verifier.mjs` échoue.
- Les accents dans `catalogue.js` : utiliser `’` pour l'apostrophe typographique dans les chaînes entre apostrophes.
- Largeur téléphone 390 px : rien ne doit déborder horizontalement.
- Pas d'installation de paquets : tout tient en JS/CSS natifs, polices via Google Fonts.
- App installable : chaque page HTML garde, avant `</head>`, les 5 lignes « app » (manifeste, `theme-color`, icône, `apple-touch-icon`, `assets/js/app.js`) avec des chemins relatifs justes ; `verifier.mjs` le contrôle. Le modèle `_modele` est à `../../` : à la copie en `animations/<domaine>/<id>/`, passer **tous** ses chemins à `../../../`.
- Hors ligne : `sw.js` lit la liste des pages dans `catalogue.js` (champs `chemin` et `script`) ; rien à déclarer ailleurs. Ne pas changer ces noms de champs sans adapter `sw.js`. Ne monter `NUMERO` dans `sw.js` que si sa logique change.

## Chantiers en cours
- Aucun. Dernier ajout : quatre pages de maths, `exponentielle-complexe` (blocs `exponentielle-tourne`, `plan-exposants`), `ondes-complexes` (`ondes-fleches`, `somme-ondes`), `transformee-fourier` (`fourier-enroule`), `transformee-laplace` (`laplace-voiture`, `reglage-amortisseur`), branche « Transformations » de la carte ; `film2d.js` a gagné `formule`, `lignes`, `trace`, `zones`, `plan`. Idées : Laplace avec une force extérieure (route, échelon), Fourier d’un vrai son enregistré. Avant : page `puissance-reseaux` refaite de zéro (bloc `enquete-cable`, film et `data-mode="essai"` ; anciens blocs `puissance-aller-retour` et `triangle-puissances` supprimés). Retour du propriétaire : partir d’un problème humain concret (qu’est-ce qui se passe, pourquoi on se pose la question), et dire ce qui est réel et ce qui n’est qu’un mot de calcul. Avant : page `cicatrisation` (id `corps-cicatrisation`, blocs `hemostase-primaire`, `cicatrisation`), thème « Le corps humain ». Avant : page `frequence-reseau` (blocs `alternateur-frein`, `reseau-frequence`). Avant : pages `energie-reactions` (chimie ; blocs `energie-reactions`, `reaction-reelle` avec trajectoires quantiques dans `data-reactions.js`) et `fusion-nucleaire` (blocs `fusion-noyaux`, `vallee-noyaux`). Option `hCourbe` de `Labo3D.bloc` et `film` : hauteur de la courbe. Avant : page `plantes-co2` (blocs `feuille-co2`, `bascule-co2`, `mangrove-nc`) ; `Labo3D.pinceau` et `Labo3D.emboite` servent au zoom continu entre niveaux. Avant : page `panneau-solaire` (blocs `microscope-solaire` : niveaux 3D emboîtés avec zoom continu, fonction `pinceau` réutilisable ; `bilan-solaire` ; `effet-photoelectrique`). Avant : bloc `nuage-colle` (section `#colle` de `atome-et-liaisons`), H₂⁺ résolu pour de vrai (`data-h2plus.js`). Retour du propriétaire : ne jamais expliquer une liaison par « le signe devient négatif », montrer les forces et ce qu’on peut toucher. Avant : premières pages de maths, `nombre-i` (blocs `histoire-de-i`, `quart-de-tour`) et `integrale` (blocs `histoire-integrale`, `somme-ordonnees`), avec `film2d.js`. Avant : page `detente-gaz` (blocs `gaz-detente`, vraie dynamique moléculaire, et `joule-thomson`). Avant : page `liaisons` (bloc `types-liaisons` : covalente, ionique, métallique, hydrogène, Keesom, Debye, London) et étape « colle » de `toucher-atomes` (bloc `colle-atomes`). Avant : page SVT `nickel-caledonien` (blocs `nouvelle-caledonie-plaques`, `laterite-nickel`, tranches de terrain avec `Labo3D.dalle`), bloc `inox-passif` (rouille, chrome, nickel) dans `nickel-alliages`, et `nickel-usages` avec les vrais réseaux CC / CFC. Retour du propriétaire : quand on compare deux métaux, c’est la **structure** qui doit changer à l’image, pas seulement la couleur des atomes. Avant : films 3D qui partent de zéro (`Labo3D.film`) : `champ-magnetique`, `zoom-contact`, `couleur-matiere` (réutilisable : `data-matiere`, ajouter une matière = une entrée dans `MATIERES` ; deux modèles : ion entouré de six voisins, ou `type:'chaine'` pour une molécule allongée ; lumières dans `LUM`), page `nickel-alliages`. Idée : colorants et pigments à liaisons, chlorophylle dans `couleur-matiere`. Avant : page `composants-electroniques` refaite en vraie 3D (WebGL, `labo3d.js`) : photo du composant, objet, objet ouvert, électrons et champs. Retour du propriétaire : pas de saut entre l’objet et l’intérieur (zoom continu, mêmes couleurs), et expliquer le quoi, le comment et le pourquoi pas à pas (voir les « films » à chapitres de `bobine-inductance`). Un bloc 3D exige `labo3d.js` avant lui dans la page, et dans la liste `deps` de `blocs/voir.html`. Avant : bloc `saut-electron` (hydrogène en 3D, couches translucides, électron en nuage / points / onde de Bohr, absorption et émission, raies sombres), utilisé dans `nickel` et `nombres-quantiques`. Idée suivante demandée : un bloc sur l’absorption par les liaisons des molécules (vibrations, infrarouge). Avant : page `nickel` (photos, étape du vert, fer/nickel/inox en 3D). Avant : page `nombres-quantiques` (n, l, m, spin / Stern et Gerlach). Idées pour la suite : orbitales f, structure fine et couplage spin-orbite, règles de Hund et de Klechkowski (ordre de remplissage), tableau périodique interactif relié aux cases.
