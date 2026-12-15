# Maths en jeux · collège

Site statique (HTML, CSS, JavaScript sans dépendance) de mini-jeux de mathématiques, organisé par niveau puis par chapitre.

## Ouvrir le site
Double-cliquer sur `index.html`, ou le publier tel quel sur GitHub Pages.

## Organisation
- `js/data.js` : niveaux, chapitres et jeux de chaque chapitre.
- `js/content/` : un fichier par chapitre avec les questions (ex. `5e-ch07-fractions.js`).
- `js/art/` : un fichier par univers graphique (`pirates.js` pour les fractions de 5e, `rails.js` pour les droites de 6e, `espace.js` pour les fonctions affines de 3e), illustrations en SVG.
- `css/theme-*.css` : couleurs et animations de chaque univers.
- `js/content/<chapitre>-carnet.js` : le carnet de cours, un onglet par grande partie.
- `js/content/<chapitre>-exos.js` : les exercices à trous (un par grande partie) et les dominos.
- `js/carnet.js` : l'affichage du carnet de cours.
- `js/games/` : les moteurs de jeux (exo, dominos, tri, bulles, butin, planche, course, chemin, cuistot, bataille, combinaison ; pour les droites de 6e : aiguilleur, poserails, deductions, controleur, angles, plangare, plaque, panneaux, avec `rails-outils.js` ; pour les fonctions de 3e : radar, trajectoire, teleporteur, amarrage, marche, decodeur, carburant). La section « Mini-jeux » de chaque chapitre compte 8 jeux, affichés en 2 rangées de 4 (classe `.games.mini`).
- `js/content/3e-ch09-fonctions.js` : `MJ.Repere` (repère, droites, points) et `MJ.Aff` (écriture de ax + b et lecture des expressions tapées : 2x−1, −1+2x, x/4…), réutilisables pour d’autres chapitres de fonctions.

Les consignes de David pour tous les chapitres sont dans `plan/consignes-david.md`.

## Données personnelles
Le site ne demande qu'un pseudo. Pseudo et scores restent dans le navigateur (localStorage) ; rien n'est envoyé.
La correspondance pseudo ↔ élève est tenue par l'enseignant, hors du site.

## Images libres de droits
Les images téléchargées sont rangées dans `img/<univers>/` (ex. `img/pirates/`, `img/rails/`, `img/espace/`).
Les figures de géométrie (droites, codage de l’angle droit, quadrillage) sont dessinées par `MJ.Geo.fig`, dans `js/content/6e-ch04-droites.js`.
Chaque image doit être déclarée dans `ART.credits` du fichier `js/art/<univers>.js` : elle apparaît alors automatiquement sur la page `#/credits`.
Sources utilisées (CC0 uniquement) : Kenney (kenney.nl, aussi publié sur OpenGameArt), Openclipart, FreeSVG, OpenGameArt (fichiers CC0), Pixabay.
