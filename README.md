# Maths en jeux · collège

Site statique (HTML, CSS, JavaScript sans dépendance) de mini-jeux de mathématiques, organisé par niveau puis par chapitre.

## Ouvrir le site
Double-cliquer sur `index.html`, ou le publier tel quel sur GitHub Pages.

## Organisation
- `js/data.js` : niveaux, chapitres et jeux de chaque chapitre.
- `js/content/` : un fichier par chapitre avec les questions (ex. `5e-ch07-fractions.js`).
- `js/art/` : un fichier par univers graphique (`pirates.js` pour les fractions de 5e, `rails.js` pour les droites de 6e, `espace.js` pour les fonctions affines de 3e, `magie.js` pour le calcul littéral de 5e, `globe.js` pour le repérage dans l’espace de 3e, `patisserie.js` pour la proportionnalité de 6e, `stade.js` pour les nombres décimaux de 6e, `foire.js` pour les statistiques de 3e, `ferme.js` pour les longueurs et aires de 5e, `egypte.js` pour le théorème de Thalès de 3e), illustrations en SVG.
- `css/theme-*.css` : couleurs et animations de chaque univers.
- `js/content/<chapitre>-carnet.js` : le carnet de cours, un onglet par grande partie.
- `js/content/<chapitre>-exos.js` : les exercices à trous (un par grande partie) et les dominos.
- `js/carnet.js` : l'affichage du carnet de cours.
- `js/games/` : les moteurs de jeux (exo, dominos, tri, bulles, butin, planche, course, chemin, cuistot, bataille, combinaison ; pour les droites de 6e : aiguilleur, poserails, deductions, controleur, angles, plangare, plaque, panneaux, avec `rails-outils.js` ; pour les fonctions de 3e : radar, trajectoire, teleporteur, amarrage, marche, decodeur, carburant ; pour le calcul littéral de 5e : parchemins, motifs, fois, potion, nenuphars, balance, miroir ; pour le repérage de 3e : drone, entrepot, sauvetage, vigie, navigateur ; pour la proportionnalité de 6e : tapis, recette, limonade, caisse, vitrine ; pour les nombres décimaux de 6e : chiffres, saut, photo, podium, perche, avec `stade-outils.js` ; pour les statistiques de 3e : canards, chamboule, file (`grandhuit.js`), duel, moustaches, avec `foire-outils.js` ; pour les longueurs et aires de 5e : cloture, roue, parcelles, galettes, terrains, avec `ferme-outils.js` ; pour le théorème de Thalès de 3e : th-sphinx, th-scribe, th-cordes, th-ombre, th-chantier, avec `egypte-outils.js`). La page d'un chapitre a deux sections de jeux : « S’entraîner sur le cours » (`groupe: 'A'`, un exercice par partie) et « Mini-jeux » (`groupe: 'B'`), exactement 8 jeux affichés en 2 rangées de 4 (classe `.games.mini`), qui mélange jeux d'association (dominos, tri) et vrais mini-jeux. Un jeu en `groupe: 'off'` n'est plus affiché mais son code est conservé (il reste ouvrable par son adresse `#/niveau/chapitre/jeu`).
- `js/content/3e-ch09-fonctions.js` : `MJ.Repere` (repère, droites, points) et `MJ.Aff` (écriture de ax + b et lecture des expressions tapées : 2x−1, −1+2x, x/4…), réutilisables pour d’autres chapitres de fonctions.
- `js/content/3e-ch08-reperage.js` : `MJ.Esp`, pour le repérage dans l’espace : écriture et lecture des coordonnées tapées ((4 ; 1,5 ; 2), 4;1.5;2, 45° N, 45 nord, 30 W…), pavé droit en perspective cavalière (`MJ.Esp.Pave`), planisphère (`MJ.Esp.Planis`) et globe en perspective (`MJ.Esp.Globe`). Les contours des continents (Natural Earth, domaine public) sont dans `js/content/terre-contours.js`.
- `js/content/6e-ch06-propor.js` : `MJ.Prop`, pour la proportionnalité : écriture des prix (10,50 €), lecture des nombres tapés (10,5 = 10,50 = 10.50 € = 21/2 ; unités ignorées), tableaux de proportionnalité (`MJ.Prop.tableau`), situations « proportionnel ou non ». À réutiliser pour « Proportionnalité et pourcentages » (6e, chapitre 18) et la proportionnalité de 5e.
- `js/content/6e-ch08-decimaux.js` : `MJ.Dec`, pour les nombres décimaux : nombres en millièmes entiers (2,35 → 2350), écriture (3 052,718), fractions décimales, décompositions, droite graduée en SVG (`MJ.Dec.droite`), carré-unité, tableau de numération, lecture des réponses tapées (2,5 = 2,50 = 2.5 = 25/10) et trous « un nombre entre a et b ». À réutiliser pour « Opérations avec les nombres décimaux », « Arrondi » et « Repérage sur une demi-droite graduée » (6e).
- `js/content/3e-ch07-stats.js` : `MJ.Stat`, pour les statistiques : moyenne (simple, pondérée), médiane, quartiles (rang N/4 et 3N/4 arrondi au-dessus), étendue, tableaux d’effectifs avec ECC (`MJ.Stat.tableau`), boîte à moustaches en SVG (`MJ.Stat.boite`), lecture des réponses tapées (0,4 = 2/5 = 12/30 = 40 % ; 15 = 15/20 pour une note ; 13,33 pour 40/3). À réutiliser pour les statistiques de 6e, 5e et 4e.
- `js/content/5e-ch06-litteral.js` : `MJ.Lit`, la lecture des expressions littérales tapées par l’élève (3x + 2, 2 + 3x, 3*x+2, x², x^2, 3(x + 2)…). Deux expressions sont comparées pour toutes les valeurs des lettres ; on peut aussi exiger l’écriture simplifiée (sans × inutile) ou réduite. Contient aussi les motifs qui grandissent (`MJ.Lit.motif`). À réutiliser pour le calcul littéral de 4e et 3e.

- `js/content/5e-ch08-aires.js` : `MJ.Aire`, pour les longueurs et les aires : lecture des réponses tapées (31,4 = 31.4 cm ; valeur exacte 10π = 10 pi = π × 10 ; 350 dm² ; 2,4 ha ; une unité de longueur est refusée quand on attend une aire), trous « valeur exacte » et « valeur approchée » (π ≈ 3,14 ou arrondi), formules (b × h ÷ 2 = b*h/2) et figures cotées en SVG (`MJ.Aire.fig` : rectangle, carré, triangle avec hauteur, triangle rectangle, parallélogramme, disque, polygone, figures composées). À réutiliser pour « Aires et périmètres » (6e) et « Calculer des volumes » (5e).

- `js/content/3e-ch02-thales.js` : `MJ.Th`, pour le théorème de Thalès : configurations aux longueurs simples (rapport p/q, calculs de tête), figures emboîtée, papillon ou « pas de Thalès » en SVG (`MJ.Th.fig`, noms des points au hasard, longueurs écrites sur les côtés), schémas d’ombres et de visée (`MJ.Th.ombre` : pyramide, arbre, obélisque, panneau, poteaux), noms de segments tapés (AM = MA = [AM]) et égalité des trois rapports tapée (`MJ.Th.memeRapports`). À réutiliser pour la réciproque de Thalès et l’agrandissement-réduction.

- `js/content/3e-ch03-fonctions.js` : `MJ.Fn`, pour « Fonctions : image et antécédent » (3e, chapitre 3, univers « L’Atelier des Inventeurs », `js/art/inventeurs.js`, images dans `img/inventeurs/`) : lettres en italique (`MJ.Fn.v('x')`), images et antécédents tapés (−3 = -3 ; « 2 et −2 », « aucun »), formules (via `MJ.Lit`), tableaux de valeurs et courbes lisses sans dépassement (`MJ.Fn.graphe`). Mini-jeux : transfo, loupe, cadrans, oscillo, devis, avec `atelier-outils.js`.
- `js/calculatrice.js` : la calculatrice scientifique (bouton flottant en bas à droite) : + − × ÷, parenthèses, x², x³, puissance, racine carrée, sin/cos/tan en degrés et leurs inverses, π, ×10ⁿ, Ans, fractions exactes avec la touche S⇔D, et un lien vers l’émulateur ClassWiz de Casio (nouvel onglet). Elle n’apparaît que sur les chapitres marqués `calculatrice: true` dans `js/data.js`, et se cache d’elle-même dans tout jeu qui affiche un chrono (⏱). Un jeu peut forcer son choix avec `calculatrice: true` ou `calculatrice: false`.

Les consignes de David pour tous les chapitres sont dans `plan/consignes-david.md`.

## Données personnelles
Le site ne demande qu'un pseudo. Pseudo et scores restent dans le navigateur (localStorage) ; rien n'est envoyé.
La correspondance pseudo ↔ élève est tenue par l'enseignant, hors du site.

## Images libres de droits
Les images téléchargées sont rangées dans `img/<univers>/` (ex. `img/pirates/`, `img/rails/`, `img/espace/`, `img/magie/`, `img/globe/`, `img/patisserie/`, `img/stade/`, `img/foire/`, `img/ferme/`, `img/egypte/`).
Les figures de géométrie (droites, codage de l’angle droit, quadrillage) sont dessinées par `MJ.Geo.fig`, dans `js/content/6e-ch04-droites.js`.
Chaque image doit être déclarée dans `ART.credits` du fichier `js/art/<univers>.js` : elle apparaît alors automatiquement sur la page `#/credits`.
Sources utilisées (CC0 uniquement) : Kenney (kenney.nl, aussi publié sur OpenGameArt), Openclipart, FreeSVG, OpenGameArt (fichiers CC0), Pixabay.
