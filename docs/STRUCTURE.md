# Structure du site (fichier généré)

> Généré par `node tools/structure.mjs` à partir de `data/catalogue.js`, `data/notions.js` et des pages. **Ne pas modifier à la main** : relancer la commande après chaque ajout.
> Règles et marche à suivre : voir `CLAUDE.md` (racine) et `docs/CONVENTIONS.md`.

## Animations
### Dans la diode laser  (`diode-laser`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-11-11
- Dossier : `animations/physique/diode-laser/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#scope` Du pointeur aux atomes · `#atome-liaisons` Pourquoi un électron tient, et pourquoi les atomes se lient · `#couleur` Le dosage des atomes règle la couleur · `#blanc` La LED blanche : du bleu et de la poudre jaune
- Modèles utilisés : aucun

### Atome et liaisons  (`atome-et-liaisons`)
- Domaine : physique · niveaux : lycée, supérieur · ajout : 2026-11-16
- Dossier : `animations/physique/atome-et-liaisons/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#atomeseul` Pourquoi l'électron tient autour du noyau · `#colle` Pourquoi un électron tient deux noyaux · `#liaison` Au cœur d'une liaison Ga–P, en 3D
- Modèles utilisés : `nuage-probabilite`, `liante-antiliante`, `energie-liaison`, `corde-orbitale`, `nuage-colle`

### Les nombres quantiques : n, l, m et le spin  (`nombres-quantiques`)
- Domaine : physique · niveaux : lycée, supérieur · ajout : 2026-11-19
- Dossier : `animations/physique/nombres-quantiques/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#adresse-intro` Une adresse en quatre nombres · `#niveau-n` n : la couche, donc l'énergie · `#forme-l` l : la forme du nuage · `#orientation-m` m : vers où pointe la forme · `#spin` Le spin : deux orientations, et rien d'autre · `#adresse` Les cases d'une couche, électron par électron
- Modèles utilisés : `corde-vibrante`, `saut-electron`

### Combien de temps met la lumière ?  (`vitesse-lumiere`)
- Domaine : physique · niveaux : collège · ajout : 2026-11-11
- Dossier : `animations/physique/vitesse-lumiere/index.html`
- Sections (ancres utilisables dans `notions.js`) : aucune
- Modèles utilisés : aucun

### Ciel et diffusion : pourquoi le ciel est bleu  (`ciel-et-diffusion`)
- Domaine : physique · niveaux : lycée, supérieur · ajout : 2026-11-16
- Dossier : `animations/physique/ciel-et-diffusion/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#blanc` La lumière blanche est un mélange de couleurs · `#molecule` Une molécule d'air, secouée par la lumière · `#lambda` Et si ce n'était pas de l'air ? · `#jour` Le ciel de jour · `#soir` Le coucher de soleil · `#mie` Quand les particules grossissent : gouttes, poussières, nuages · `#arc` L'arc-en-ciel : pourquoi la pluie colore et pas le nuage · `#apps` Ce que ça explique, et les limites
- Modèles utilisés : `lumiere-blanche`, `lampes-rvb`, `molecule-secouee`, `diffusion-lambda`, `ciel-de-jour`, `densite-atmosphere`, `coucher-de-soleil`, `onde-particule`, `diffusion-mie`, `arc-en-ciel`

### L’œil et les cônes : pourquoi le bleu est moins net  (`oeil-cones`)
- Domaine : biologie · niveaux : collège, lycée · ajout : 2026-11-17
- Dossier : `animations/biologie/oeil-cones/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#images` L'œil et la rétine, en vrai · `#cones` Trois sortes de cônes · `#test` Le test de la boule blanche · `#pourquoi` Pourquoi le bleu est moins net
- Modèles utilisés : `cones-sensibilite`, `test-cones`

### Que se passe-t-il quand on touche un objet ?  (`toucher-atomes`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-11-12
- Dossier : `animations/physique/toucher-atomes/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#zoom` Zoome, zoome, zoome : du doigt aux électrons · `#vide` Un noyau minuscule dans un grand nuage · `#deux-atomes` Deux atomes qui s’approchent · `#antiliante` Pourquoi deux nuages pleins se repoussent · `#couche-incomplete` Et si la dernière couche n’est pas pleine ? · `#surfaces` Ton doigt appuie sur l’objet · `#colle` Si tout se repousse, comment marche une colle ? · `#retenir` Alors, est-ce qu’on touche vraiment ?
- Modèles utilisés : `zoom-contact`, `liante-antiliante`, `energie-liaison`, `colle-atomes`

### Tout ce qui fait tenir la matière  (`liaisons`)
- Domaine : chimie · niveaux : collège, lycée, supérieur · ajout : 2026-12-23
- Dossier : `animations/chimie/liaisons/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#types` Sept façons de tenir ensemble · `#objets` Quelle liaison casse quand…
- Modèles utilisés : `types-liaisons`

### Pourquoi la fréquence du réseau monte et descend  (`frequence-reseau`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/physique/frequence-reseau/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#alternateur` Dans un alternateur : pousser et freiner · `#commandes` Tiens le réseau à 50 Hz · `#retenir` Trois cas
- Modèles utilisés : `alternateur-frein`, `reseau-frequence`

### D’où vient la chaleur d’une réaction ?  (`energie-reactions-chimiques`)
- Domaine : chimie · niveaux : collège, lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/chimie/energie-reactions/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#compter` Compter les liens · `#voir` Un vrai instant de flamme · `#retenir` Trois phrases
- Modèles utilisés : `energie-reactions`, `reaction-reelle`

### La fusion nucléaire : d’où sort la chaleur ?  (`fusion-nucleaire`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/physique/fusion-nucleaire/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#film` Une fusion, pas à pas · `#vallee` Tous les noyaux sont dans une vallée · `#echelle` Chimie contre noyau
- Modèles utilisés : `fusion-noyaux`, `vallee-noyaux`

### Se couper, saigner, cicatriser  (`corps-cicatrisation`)
- Domaine : biologie · niveaux : collège, lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/biologie/cicatrisation/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#hemostase` L’hémostase primaire : le clou plaquettaire · `#cicatriser` La cicatrisation : un chantier en plusieurs équipes · `#retenir` L’ordre du chantier
- Modèles utilisés : `hemostase-primaire`, `cicatrisation`

### Les plantes, le CO₂ et la mangrove  (`plantes-co2`)
- Domaine : biologie · niveaux : collège, lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/biologie/plantes-co2/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#feuille` De l’arbre à la chlorophylle, et retour · `#bascule` Une forêt peut-elle rejeter plus de CO₂ qu’elle n’en prend ? · `#mangrove` La mangrove calédonienne, un coffre de vase
- Modèles utilisés : `feuille-co2`, `bascule-co2`, `mangrove-nc`

### Dans le panneau solaire  (`panneau-solaire`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/physique/panneau-solaire/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#microscope` Du toit à l’électron, et retour · `#bilan` Pourquoi pas 100 % ? · `#photoelectrique` L’effet photoélectrique · `#retenir` Le même photon, deux destins
- Modèles utilisés : `microscope-solaire`, `bilan-solaire`, `effet-photoelectrique`

### D’où vient le nombre i  (`nombre-i`)
- Domaine : maths · niveaux : lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/maths/nombre-i/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#histoire` De la racine impossible au quart de tour · `#tourner` Multiplier, c’est tourner · `#retenir` Trois gestes
- Modèles utilisés : `histoire-de-i`, `quart-de-tour`

### Pourquoi tourner s’écrit avec une exponentielle  (`exponentielle-complexe`)
- Domaine : maths · niveaux : lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/maths/exponentielle-complexe/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#pourquoi` D’une course en ligne droite au cercle · `#essayer` Un point dans le plan, une vibration · `#retenir` L’exposant dit comment ça bouge
- Modèles utilisés : `exponentielle-tourne`, `plan-exposants`

### Pourquoi passer en complexes avec les ondes  (`ondes-complexes`)
- Domaine : maths · niveaux : lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/maths/ondes-complexes/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#fleches` L’onde est l’ombre d’une flèche · `#essayer` Deux ondes, un décalage · `#retenir` Un aller-retour par le plan
- Modèles utilisés : `ondes-fleches`, `somme-ondes`

### Fourier : retrouver les notes dans un son  (`transformee-fourier`)
- Domaine : maths · niveaux : lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/maths/transformee-fourier/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#enrouler` Enrouler la courbe, regarder son centre · `#retenir` Trois gestes
- Modèles utilisés : `fourier-enroule`

### Laplace : une équation de mouvement devient une division  (`transformee-laplace`)
- Domaine : maths · niveaux : lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/maths/transformee-laplace/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#voiture` Prévoir le rebond d’une voiture · `#essayer` Règle l’amortisseur · `#retenir` Le détour, en quatre temps
- Modèles utilisés : `laplace-voiture`, `reglage-amortisseur`

### D’où vient l’intégrale  (`integrale`)
- Domaine : maths · niveaux : lycée, supérieur · ajout : 2026-12-27
- Dossier : `animations/maths/integrale/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#histoire` De l’aire à la somme des ordonnées · `#essayer` La hauteur en haut, la somme en bas · `#lire` Lire ∫ y dx
- Modèles utilisés : `histoire-integrale`, `somme-ordonnees`

### Pourquoi un gaz refroidit quand il se détend  (`detente-gaz`)
- Domaine : physique · niveaux : lycée, supérieur · ajout : 2026-12-23
- Dossier : `animations/physique/detente-gaz/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#payer` Trois détentes, le même volume qui double · `#bouchon` À travers un bouchon : la détente de Joule-Thomson · `#retenir` Qui paie, qui ne paie pas
- Modèles utilisés : `gaz-detente`, `joule-thomson`

### Coller deux métaux, est-ce faire un alliage ?  (`alliage`)
- Domaine : chimie · niveaux : collège, lycée, supérieur · ajout : 2026-11-12
- Dossier : `animations/chimie/alliage/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#froid` Presser deux blocs à froid · `#chauffer` Chauffer : les atomes sautent de trou en trou · `#fondre` Comment on fait vraiment : fondre, mélanger, refroidir · `#retenir` Coller, souder, allier
- Modèles utilisés : aucun

### Le nickel dans l’acier : des plans d’atomes qui glissent  (`nickel`)
- Domaine : chimie · niveaux : lycée, supérieur · ajout : 2026-12-13
- Dossier : `animations/chimie/nickel/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#usages` À quoi sert le nickel dans les alliages · `#images` Le nickel, du minerai vert au métal gris · `#vert` Pourquoi l’ion nickel est vert · `#austenite` Fer en cube centré, nickel en cube à faces centrées · `#glissement` Un plan d’oranges qui glisse sur un autre · `#froid` Pourquoi l’acier ordinaire casse au froid, et pas l’inox · `#retenir` Ce que fait le nickel
- Modèles utilisés : `couleur-matiere`, `saut-electron`

### Les composants électroniques, vus de l’intérieur  (`composants-electroniques`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-12-16
- Dossier : `animations/physique/composants-electroniques/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#resistance` La résistance : des électrons déviés par les atomes · `#champ` C’est quoi, un champ magnétique ? · `#bobine` La bobine : un champ magnétique qui résiste au changement · `#condensateur` Le condensateur : trop d’électrons d’un côté, pas assez de l’autre · `#fil` Le fil : des électrons lents, une énergie très rapide · `#retenir` Ce que fait chaque composant
- Modèles utilisés : `resistance-electrique`, `champ-magnetique`, `bobine-inductance`, `condensateur-capacite`, `fil-electrique`

### À quoi sert le nickel dans les alliages ?  (`nickel-alliages`)
- Domaine : chimie · niveaux : collège, lycée, supérieur · ajout : 2026-12-23
- Dossier : `animations/chimie/nickel-alliages/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#metiers` Le même objet, avec et sans nickel · `#rouille` Nickel chrome : qui protège l’inox ? · `#pourquoi` Pourquoi un peu de nickel change tout
- Modèles utilisés : `nickel-usages`, `inox-passif`

### D’où vient le nickel de Nouvelle-Calédonie ?  (`nickel-caledonien`)
- Domaine : terre-univers · niveaux : collège, lycée, supérieur · ajout : 2026-12-23
- Dossier : `animations/terre-univers/nickel-caledonien/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#plaques` Le fond de l’océan passe par-dessus · `#terre-rouge` La terre rouge : la pluie rassemble le nickel · `#retenir` Deux coups de chance à la suite
- Modèles utilisés : `nouvelle-caledonie-plaques`, `laterite-nickel`

### Le câble chauffe, mais le compteur ne bouge pas  (`puissance-reseaux`)
- Domaine : physique · niveaux : collège, lycée, supérieur · ajout : 2026-12-16
- Dossier : `animations/physique/puissance-reseaux/index.html`
- Sections (ancres utilisables dans `notions.js`) : `#enquete` Suivre l’énergie dans le câble · `#essai` Refroidis le câble sans ralentir la scie · `#reel` Ce qui est réel, et ce qui n’est qu’un mot · `#concerne` Est-ce que ça me concerne ?
- Modèles utilisés : `enquete-cable`

## Modèles réutilisables (blocs)
| id | titre | domaines | fichier | utilisé par |
|---|---|---|---|---|
| `saut-electron` | Un électron qui saute de couche : absorber et rendre la lumière | physique, chimie | `assets/js/blocs/saut-electron.js` | `nombres-quantiques`, `nickel` |
| `creux-atome` | Le creux de l’atome | physique, chimie | `assets/js/blocs/creux-atome.js` | — |
| `corde-vibrante` | La corde vibrante | physique, chimie | `assets/js/blocs/corde-vibrante.js` | `nombres-quantiques` |
| `nuage-probabilite` | Où trouve-t-on l’électron ? | chimie, physique | `assets/js/blocs/nuage-probabilite.js` | `atome-et-liaisons` |
| `nuage-colle` | Pourquoi un électron tient deux noyaux | physique, chimie | `assets/js/blocs/nuage-colle.js` | `atome-et-liaisons` |
| `liante-antiliante` | Liante et antiliante : où est l’électron entre deux atomes ? | chimie, physique | `assets/js/blocs/liante-antiliante.js` | `atome-et-liaisons`, `toucher-atomes` |
| `energie-liaison` | Pourquoi l’énergie baisse, et où elle part | chimie, physique | `assets/js/blocs/energie-liaison.js` | `atome-et-liaisons`, `toucher-atomes` |
| `corde-orbitale` | De la corde à l’orbitale | physique, chimie | `assets/js/blocs/corde-orbitale.js` | `atome-et-liaisons` |
| `pendules-couples` | Deux pendules couplés, un électron partagé | physique, chimie | `assets/js/blocs/pendules-couples.js` | — |
| `lumiere-blanche` | La lumière blanche contient toutes les couleurs | physique | `assets/js/blocs/lumiere-blanche.js` | `ciel-et-diffusion` |
| `lampes-rvb` | Trois lampes qui donnent du blanc | physique | `assets/js/blocs/lampes-rvb.js` | `ciel-et-diffusion` |
| `molecule-secouee` | Une molécule d’air secouée par la lumière | physique, chimie | `assets/js/blocs/molecule-secouee.js` | `ciel-et-diffusion` |
| `diffusion-lambda` | Et pour une autre molécule ? | physique, chimie | `assets/js/blocs/diffusion-lambda.js` | `ciel-et-diffusion` |
| `ciel-de-jour` | Pourquoi le ciel est bleu, et pas violet | physique | `assets/js/blocs/ciel-de-jour.js` | `ciel-et-diffusion` |
| `densite-atmosphere` | Combien d’air un rayon traverse-t-il ? | physique | `assets/js/blocs/densite-atmosphere.js` | `ciel-et-diffusion` |
| `coucher-de-soleil` | Le coucher de soleil | physique | `assets/js/blocs/coucher-de-soleil.js` | `ciel-et-diffusion` |
| `diffusion-mie` | Gouttes, poussières, nuages : quand la particule grossit | physique | `assets/js/blocs/diffusion-mie.js` | `ciel-et-diffusion` |
| `onde-particule` | L’onde et la particule : le champ se construit sous tes yeux | physique | `assets/js/blocs/onde-particule.js` | `ciel-et-diffusion` |
| `arc-en-ciel` | L’arc-en-ciel : une goutte de pluie, une goutte de nuage | physique | `assets/js/blocs/arc-en-ciel.js` | `ciel-et-diffusion` |
| `cones-sensibilite` | Les trois sortes de cônes | biologie, physique | `assets/js/blocs/cones-sensibilite.js` | `oeil-cones` |
| `test-cones` | Test : une boule blanche éclairée en bleu, en vert, en rouge | biologie, physique | `assets/js/blocs/test-cones.js` | `oeil-cones` |
| `resistance-electrique` | La résistance : des électrons freinés par des atomes en désordre | physique | `assets/js/blocs/resistance-electrique.js` | `composants-electroniques` |
| `bobine-inductance` | La bobine : pourquoi le courant traîne, et l’étincelle à la coupure | physique | `assets/js/blocs/bobine-inductance.js` | `composants-electroniques` |
| `condensateur-capacite` | Le condensateur : des électrons entassés d’un côté, qui manquent de l’autre | physique | `assets/js/blocs/condensateur-capacite.js` | `composants-electroniques` |
| `fil-electrique` | Le fil électrique : des électrons lents, une énergie très rapide | physique | `assets/js/blocs/fil-electrique.js` | `composants-electroniques` |
| `champ-magnetique` | C’est quoi, un champ magnétique ? | physique | `assets/js/blocs/champ-magnetique.js` | `composants-electroniques` |
| `enquete-cable` | L’enquête : où passe le courant ? | physique | `assets/js/blocs/enquete-cable.js` | `puissance-reseaux` |
| `zoom-contact` | Un doigt sur une table : zoom jusqu’aux électrons | physique, chimie, biologie | `assets/js/blocs/zoom-contact.js` | `toucher-atomes` |
| `couleur-matiere` | De la lumière blanche à la couleur d’une matière | chimie, physique | `assets/js/blocs/couleur-matiere.js` | `nickel` |
| `nickel-usages` | Avec ou sans nickel : cinq métiers d’un métal | chimie | `assets/js/blocs/nickel-usages.js` | `nickel-alliages` |
| `inox-passif` | Pourquoi l’inox ne rouille pas : le chrome et le nickel | chimie | `assets/js/blocs/inox-passif.js` | `nickel-alliages` |
| `nouvelle-caledonie-plaques` | Nouvelle-Calédonie : le fond de l’océan passé par-dessus | terre-univers | `assets/js/blocs/nouvelle-caledonie-plaques.js` | `nickel-caledonien` |
| `laterite-nickel` | De la roche verte à la terre rouge : le nickel se rassemble | terre-univers, chimie | `assets/js/blocs/laterite-nickel.js` | `nickel-caledonien` |
| `colle-atomes` | C’est quoi, une colle ? | physique, chimie | `assets/js/blocs/colle-atomes.js` | `toucher-atomes` |
| `types-liaisons` | Sept façons de tenir ensemble | chimie, physique | `assets/js/blocs/types-liaisons.js` | `liaisons` |
| `alternateur-frein` | La consommation est un frein | physique | `assets/js/blocs/alternateur-frein.js` | `frequence-reseau` |
| `reseau-frequence` | Aux commandes d’un réseau insulaire | physique | `assets/js/blocs/reseau-frequence.js` | `frequence-reseau` |
| `energie-reactions` | Casser coûte, refaire rapporte | chimie | `assets/js/blocs/energie-reactions.js` | `energie-reactions-chimiques` |
| `reaction-reelle` | Une étape de flamme, électrons compris | chimie | `assets/js/blocs/reaction-reelle.js` | `energie-reactions-chimiques` |
| `fusion-noyaux` | Fusionner deux noyaux, pas à pas | physique | `assets/js/blocs/fusion-noyaux.js` | `fusion-nucleaire` |
| `vallee-noyaux` | La vallée des noyaux : pourquoi la fusion chauffe | physique | `assets/js/blocs/vallee-noyaux.js` | `fusion-nucleaire` |
| `hemostase-primaire` | Boucher un vaisseau en quelques minutes | biologie | `assets/js/blocs/hemostase-primaire.js` | `corps-cicatrisation` |
| `cicatrisation` | De la plaie à la cicatrice | biologie | `assets/js/blocs/cicatrisation.js` | `corps-cicatrisation` |
| `feuille-co2` | Un arbre respire et se nourrit d’air | biologie | `assets/js/blocs/feuille-co2.js` | `plantes-co2` |
| `bascule-co2` | Trop de CO₂, ou trop chaud ? Essaie | biologie, terre-univers | `assets/js/blocs/bascule-co2.js` | `plantes-co2` |
| `mangrove-nc` | La mangrove calédonienne : un coffre de vase | biologie, terre-univers | `assets/js/blocs/mangrove-nc.js` | `plantes-co2` |
| `microscope-solaire` | Du panneau à l’électron, et retour | physique | `assets/js/blocs/microscope-solaire.js` | `panneau-solaire` |
| `bilan-solaire` | Où part l’énergie du soleil ? | physique | `assets/js/blocs/bilan-solaire.js` | `panneau-solaire` |
| `effet-photoelectrique` | L’effet photoélectrique : la couleur, pas la quantité | physique | `assets/js/blocs/effet-photoelectrique.js` | `panneau-solaire` |
| `histoire-de-i` | D’où vient i : 250 ans d’histoire | maths | `assets/js/blocs/histoire-de-i.js` | `nombre-i` |
| `quart-de-tour` | Multiplier par i : essaie | maths | `assets/js/blocs/quart-de-tour.js` | `nombre-i` |
| `exponentielle-tourne` | Pourquoi tourner s’écrit avec une exponentielle | maths | `assets/js/blocs/exponentielle-tourne.js` | `exponentielle-complexe` |
| `plan-exposants` | Choisir un exposant, voir la vibration | maths | `assets/js/blocs/plan-exposants.js` | `exponentielle-complexe` |
| `ondes-fleches` | Une onde est l’ombre d’une flèche qui tourne | maths | `assets/js/blocs/ondes-fleches.js` | `ondes-complexes` |
| `somme-ondes` | Additionner deux ondes : essaie | maths | `assets/js/blocs/somme-ondes.js` | `ondes-complexes` |
| `fourier-enroule` | Fourier : retrouver les notes dans un mélange | maths | `assets/js/blocs/fourier-enroule.js` | `transformee-fourier` |
| `laplace-voiture` | Laplace : une équation avec des vitesses devient une division | maths | `assets/js/blocs/laplace-voiture.js` | `transformee-laplace` |
| `reglage-amortisseur` | Régler l’amortisseur : essaie | maths | `assets/js/blocs/reglage-amortisseur.js` | `transformee-laplace` |
| `histoire-integrale` | D’où vient l’intégrale : une somme d’ordonnées | maths | `assets/js/blocs/histoire-integrale.js` | `integrale` |
| `somme-ordonnees` | Additionner les ordonnées : essaie | maths | `assets/js/blocs/somme-ordonnees.js` | `integrale` |
| `gaz-detente` | Un gaz se détend : qui paie ? | physique | `assets/js/blocs/gaz-detente.js` | `detente-gaz` |
| `joule-thomson` | Joule-Thomson : à travers le bouchon | physique | `assets/js/blocs/joule-thomson.js` | `detente-gaz` |

## Carte des notions (domaine › thème › sous-thème › notion)
### Physique (`physique`)
- `lumiere` Lumière — 26 ressources
  - `propagation` Propagation de la lumière — 1 ressource
    - `vitesse-lumiere` Vitesse de la lumière — 1 ressource
  - `emission-lumiere` Émission de lumière — 3 ressources
    - `emission` Émission spontanée et stimulée — 2 ressources
    - `fluorescence` Absorber puis réémettre — 1 ressource
  - `photoelectrique` Effet photoélectrique — 1 ressource
  - `couleur-spectre` Couleur et spectre — 5 ressources
    - `longueur-onde` Longueur d’onde, énergie et couleur — 1 ressource
    - `couleur-ions` La couleur des ions métalliques — 3 ressources · 1 application
    - `synthese-additive` Synthèse additive — 1 ressource · 1 application
  - `diffusion-lumiere` Diffusion de la lumière — 14 ressources
    - `rayleigh` Diffusion de Rayleigh — 4 ressources
    - `ciel-couleur` La couleur du ciel — 2 ressources
    - `coucher-soleil` Le coucher de soleil — 3 ressources
    - `mie` Diffusion de Mie — 3 ressources
    - `arc-en-ciel` L’arc-en-ciel — 2 ressources
    - `applications-diffusion` Applications — application
  - `applications-lumiere` Applications — application
    - `led` LED — application · 1 application
    - `laser` Laser — application
    - `led-blanche` LED blanche — application
- `ondes` Ondes — 3 ressources
  - `onde-stationnaire` Ondes stationnaires — 2 ressources
  - `oscillateurs-couples` Oscillateurs couplés — 1 ressource
  - `interferences` Interférences — **à venir** · 2 applications
- `electricite` Électricité — 25 ressources
  - `tension-acceleration` Tension et accélération des électrons — 1 ressource
  - `semi-conducteurs` Semi-conducteurs — 5 ressources
    - `dopage` Dopage n et p — 1 ressource
    - `photovoltaique` Effet photovoltaïque — 2 ressources
    - `jonction-pn` Jonction p-n — 1 ressource
    - `bandes` Bandes d’énergie et gap — 1 ressource · 1 application
  - `applications-electricite` Applications — application
    - `diode` Diodes électroluminescentes et laser — application
    - `tube-cathodique` Canon à électrons — application
  - `composants-passifs` Composants passifs : R, L, C — 8 ressources
    - `resistance` La résistance — 2 ressources
    - `champ-magnetique` Le champ magnétique — 2 ressources
    - `bobine` La bobine et l’inductance — 2 ressources · 1 application
    - `condensateur` Le condensateur et la capacité — 2 ressources · 1 application
  - `fil-electrique` Le fil électrique — 2 ressources
  - `reseau-electrique` Le réseau électrique — 4 ressources
    - `alternateur` Alternateur — 2 ressources
    - `frequence` Fréquence du réseau — 2 ressources
  - `puissance-alternatif` L’énergie dans une prise — 4 ressources
    - `dephasage-bobine-condensateur` L’énergie qui fait des allers-retours — 2 ressources
    - `triangle-puissances` Active, réactive, apparente — 1 ressource
    - `compensation-reactive` Soulager le câble — 1 ressource · 1 application
- `forces-contact` Forces et contact — 8 ressources
  - `contact-atomes` Pourquoi deux objets se touchent sans se traverser — 3 ressources
  - `adhesion` Coller ou se repousser — 4 ressources
  - `surface-reelle` Surface de contact réelle — 1 ressource
- `thermodynamique` Thermodynamique — 4 ressources
  - `detente-energie` Détente et énergie interne — 2 ressources
  - `enthalpie` Enthalpie et Joule-Thomson — 2 ressources
- `atome-liaisons` Atome et liaisons — 33 ressources
  - `dualite` Onde ou particule — 2 ressources
    - `electron-onde` L’électron est une onde — 1 ressource
    - `de-broglie` Longueur d’onde de de Broglie — 1 ressource
  - `atome-quantique` L’atome quantique — 5 ressources
    - `creux` Pourquoi l’électron ne tombe pas — 2 ressources
    - `couches` Couches et orbitales — 2 ressources
    - `pauli` Principe de Pauli — 1 ressource · 2 applications
  - `nombres-quantiques` Les nombres quantiques — 7 ressources
    - `nq-n` n : la couche et l’énergie — 3 ressources
    - `nq-l` l : la forme du nuage — 1 ressource
    - `nq-m` m : l’orientation et l’effet Zeeman — 1 ressource
    - `nq-spin` Le spin et l’expérience de Stern et Gerlach — 1 ressource
    - `nq-adresse` L’adresse complète d’un électron — 1 ressource
  - `structure-atome` Structure de l’atome — 3 ressources
    - `noyau-nuage` Noyau et nuage électronique — 2 ressources
    - `valence` Électrons de valence — 1 ressource
  - `liaison-chimique` Liaison chimique — 14 ressources
    - `covalente` Liaison covalente — 3 ressources
    - `orbitales-mol` Orbitales liantes et antiliantes — 5 ressources
    - `octet` La règle des 8 — 1 ressource
    - `van-der-waals` Forces de van der Waals — 2 ressources · 1 application
    - `liaison-ionique` Liaison ionique — 1 ressource
    - `liaison-metallique` Liaison métallique — 1 ressource
    - `liaison-hydrogene` Liaison hydrogène — 1 ressource
  - `applications-atome` Applications — application
    - `atome-lumiere-diode` La lumière des LED et du laser — application
- `noyau` Le noyau — 4 ressources
  - `fusion` Fusion nucléaire — 2 ressources
  - `stabilite-noyaux` Stabilité des noyaux — 2 ressources

### Chimie (`chimie`)
- `reactions` Réactions chimiques — 4 ressources
  - `energie-reaction` Énergie d’une réaction — 2 ressources
  - `activation` Énergie d’activation — 2 ressources
- `solides` Solides et cristaux — 10 ressources
  - `cristaux` Cristaux et réseaux — **à venir** · 1 application
  - `cc-cfc` Cube centré et cube à faces centrées — 1 ressource · 1 application
  - `corrosion` Rouille et inox — 2 ressources
  - `substitution-insertion` Atomes en substitution et en insertion — 1 ressource
  - `dislocations` Glissement et dislocations — 1 ressource
  - `ductile-fragile` Ductile ou fragile au froid — 1 ressource
  - `alliage-metal` Fabriquer un alliage — 2 ressources
  - `diffusion-solide` Diffusion dans les solides — 1 ressource
  - `alliages` Alliages III-V et couleur — 1 ressource

### Biologie (`biologie`)
- `vision` La vision — 3 ressources
  - `cones` Les cônes et la couleur — 3 ressources · 1 application
- `corps-humain` Le corps humain — 4 ressources
  - `hemostase` Hémostase — 2 ressources
  - `cicatriser` Cicatrisation — 2 ressources
- `plantes` Les plantes — 3 ressources
  - `photosynthese` Photosynthèse — 2 ressources
  - `respiration-plantes` Respiration des plantes — 1 ressource
- `ecosystemes` Écosystèmes et carbone — 4 ressources
  - `puits-carbone` Puits ou source de carbone — 2 ressources
  - `mangrove` Mangrove et carbone bleu — 2 ressources
- `sens` Les sens — **à venir**
  - `toucher` Le toucher — **à venir** · 1 application

### Terre et Univers (`terre-univers`)
- `systeme-solaire` Système solaire — **à venir**
  - `distances` Distances dans le système solaire — **à venir** · 1 application
- `etoiles` Étoiles — **à venir**
  - `spectres-etoiles` La lumière des étoiles — **à venir**
- `geologie` Plaques et roches — 4 ressources
  - `subduction-obduction` Subduction et obduction — 2 ressources
  - `alteration-laterite` Altération et terre rouge — 2 ressources

### Mathématiques (`maths`)
- `fonctions` Fonctions — 5 ressources
  - `sinus` Fonctions sinus et ondes — 2 ressources
  - `exponentielle` Exponentielle — 1 ressource
  - `integrale` Intégrale — 2 ressources
- `nombres` Nombres — 4 ressources
  - `nombre-i` Le nombre i — 1 ressource
  - `plan-complexe` Plan complexe — 1 ressource
  - `forme-exponentielle` Forme exponentielle — 2 ressources
- `transformations` Transformations — 3 ressources
  - `fourier` Transformée de Fourier — 1 ressource
  - `laplace` Transformée de Laplace — 1 ressource
  - `poles` Pôles et stabilité — 1 ressource

## Feuille de route : notions sans explication (« à venir »)
- `interferences` Interférences (sous `ondes`) : Des ondes qui se renforcent ou s’annulent selon leur décalage.
- `cristaux` Cristaux et réseaux (sous `solides`) : Un empilement régulier d’atomes.
- `toucher` Le toucher (sous `sens`) : Des capteurs sous la peau détectent sa déformation quand elle appuie sur un objet.
- `distances` Distances dans le système solaire (sous `systeme-solaire`) : 384 400 km jusqu’à la Lune, 150 millions de km jusqu’au Soleil.
- `spectres-etoiles` La lumière des étoiles (sous `etoiles`) : Raies et couleurs : la composition et la température des étoiles.

_27 animations · 62 modèles · 131 notions · 106 liens._
