/* Catalogue : niveaux, chapitres et jeux.
   Pour ajouter un chapitre jouable : lui donner un "theme" et une liste "games".
   Les titres et numéros reprennent le dossier « Mes cours de collège ».
   « calculatrice: true » affiche la calculatrice scientifique sur le chapitre (js/calculatrice.js) ;
   elle reste cachée pendant les jeux chronométrés. */
(function (MJ) {
  const ch = (num, titre, extra = {}) => ({ num, titre, id: `ch${String(num).padStart(2, '0')}`, ...extra });

  MJ.DATA = {
    niveaux: [
      {
        /* Progression de 6e : séquences du « Cahier de leçon 6e rentrée 2024 » (Drive « Mes cours de collège / 6eme ») */
        id: '6e', nom: '6e', couleur: 'linear-gradient(135deg,#2fb3a6,#1d7f9e)', ouvert: true,
        escapes: [
          {
            titre: 'Le Réveil de la cité d’Ys', periode: 'Période 1', url: 'escape/6e-p1/index.html', img: 'img/escape/6e-p1.jpg',
            resume: 'Au fond de la mer, la cité d’Ys dort depuis mille ans. Aux commandes de ton sous-marin, explore ses quatre quartiers dans l’ordre que tu veux, réveille leurs cloches et brise les chaînes qui la retiennent. Il reste 30 minutes avant la grande marée !',
            chapitres: { 1: 'écrire, décomposer et ranger les nombres entiers', 2: 'droite, demi-droite, segment, points alignés, milieu', 3: 'division euclidienne, critères de divisibilité, diviseurs communs', 4: 'droites parallèles et perpendiculaires, propriétés' }
          },
          {
            titre: 'Panique à la chocolaterie', periode: 'Période 2', url: 'escape/6e-p2/index.html', img: 'img/escape/6e-p2.jpg',
            resume: 'Premier jour à la chocolaterie Tourneboule : choisis la forme, le parfum et le décor de ton chocolat. Mais l’orgue mécanique qui commande l’usine devient fou, et le chocolat déborde ! Répare les machines, atelier par atelier, pour voir ton chocolat prendre forme, et rends ses instruments à l’orchestre de l’usine.',
            chapitres: { 5: 'lire l’heure, convertir et calculer des durées', 6: 'recettes, retour à l’unité, reconnaître la proportionnalité', 7: 'points à une distance donnée, rayon et diamètre, triangles', 8: 'fractions décimales, comparer, placer et encadrer' }
          },
          {
            titre: 'Le Trésor de la capitaine Corail', periode: 'Période 3', url: 'escape/6e-p3/index.html', img: 'img/escape/6e-p3.jpg',
            resume: 'Une tempête t’a laissé sur une île inconnue avec Compas, un perroquet bavard. Dans une bouteille, une carte presque vide : mesure des angles pour la compléter, explore le comptoir, la jungle, le temple, l’épave et le phare, puis trace deux médiatrices pour trouver où creuser. Il reste 30 minutes avant la grande marée.',
            chapitres: { 9: 'mesurer et construire un angle, bissectrice', 10: 'additionner, soustraire, multiplier, diviser par 10, 100, 1 000', 11: 'reconnaître et construire une médiatrice, équidistance', 12: 'encadrer, arrondir, estimer un ordre de grandeur' }
          },
          {
            titre: 'La Nuit des tableaux gris', periode: 'Période 4', url: 'escape/6e-p4/index.html', img: 'img/escape/6e-p4.jpg',
            resume: 'Minuit, au musée. Grisaille, le raton laveur, a lavé les tableaux les plus célèbres du monde, et toutes leurs couleurs sont parties. Tombe dans la Grande Vague de Hokusai, passe de tableau en tableau en mélangeant la bonne peinture, puis affronte Grisaille avant le lever du soleil. Il reste 30 minutes.',
            chapitres: { 13: 'choisir une unité, convertir, comparer', 14: 'reflets, axes de symétrie, propriétés', 15: 'comparer, additionner, fraction d’une quantité', 16: 'rectangle, carré, figure découpée' }
          },
          {
            titre: 'L’Archipel décroché', periode: 'Période 5', url: 'escape/6e-p5/index.html', img: 'img/escape/6e-p5.jpg',
            resume: 'Tu habites sur une île qui flotte dans le ciel, et la foudre l’a cassée en morceaux. Rallume le phare, repêche le marché, la voilerie et les citernes au grappin, accroche-les où tu veux, puis ranime le Cœur de vent avant que l’île ne tombe dans l’orage. Il reste 30 minutes, et un mouton pour t’aider.',
            chapitres: { 17: 'lire une abscisse, fractions, zoom, distances', 18: 'coefficient, échelle, pourcentages', 19: 'rectangle, losange, carré et leurs diagonales', 20: 'patron, cubes, volume, litres' }
          }
        ],
        chapitres: [
          ch(1, 'Les nombres entiers', {
            theme: 'musee',
            univers: 'Le Musée des grands nombres',
            accroche: 'Tablettes gravées, abaque romain, vases brisés : creuse avec Talpa, la taupe archéologue, et remets chaque chiffre à sa place !',
            cours: {
              titre: 'Chapitre 1 · Les nombres entiers',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1_Fc6KgxjRV3uoJIwWklse-2u-n00RK5d/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Chiffres et nombres', genre: 'Partie I', resume: 'Rangs et classes, chiffre des centaines ou nombre de centaines : la place de chaque chiffre compte !' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Lire et écrire', genre: 'Partie II', resume: 'Millions, milliards, nombres en lettres ou en chiffres : gare aux zéros et au s de quatre-vingts.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Décomposer', genre: 'Partie III', resume: '3 507, c’est 3 milliers 5 centaines 7 unités, mais aussi 35 centaines 7 unités.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Comparer et ranger', genre: 'Partie IV', resume: 'Place < ou >, range les nombres et trouve le nombre mystère.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les vitrines du musée', genre: 'Glisser-déposer', resume: 'Moins d’un million, des millions ou des milliards ? Glisse chaque étiquette dans la bonne vitrine.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles des thermes', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec la fontaine la bulle qui porte la bonne réponse.' },
              { id: 'tablette', type: 'mu-tablette', groupe: 'B', nom: 'La tablette gravée', genre: 'Partie I', resume: 'Le chiffre des centaines ? Touche-le. Le nombre de centaines ? Casse la tablette au bon endroit !' },
              { id: 'audio', type: 'mu-audio', groupe: 'B', nom: 'L’audioguide', genre: 'Partie II', resume: '« Deux millions trois-cent-mille-quinze » : écris le nombre, classe par classe, sans oublier les zéros.' },
              { id: 'abaque', type: 'mu-abaque', groupe: 'B', nom: 'L’abaque romain', genre: 'Partie III', resume: '4 milliers 12 centaines ? Échange 10 jetons contre 1, puis écris le nombre.' },
              { id: 'vase', type: 'mu-vase', groupe: 'B', nom: 'Le vase brisé', genre: 'Partie III', resume: 'Choisis les bons morceaux, comme 6 × 10 000 et 4 × 10, pour recoller le vase 60 040.' },
              { id: 'tunnel', type: 'mu-tunnel', groupe: 'B', nom: 'Le tunnel de Talpa', genre: 'Partie IV', resume: 'Le plus grand ou le plus petit ? Choisis vite la bonne galerie et creuse le plus profond possible en 60 secondes.' },
              { id: 'fouilles', type: 'mu-fouilles', groupe: 'B', nom: 'Les couches de fouilles', genre: 'Partie IV', resume: 'Plus c’est ancien, plus c’est profond : range les objets dans la terre selon leur âge.' }
            ]
          }),
          ch(2, 'Points et droites', {
            theme: 'observatoire',
            univers: 'L’Observatoire des étoiles',
            accroche: 'Relie les étoiles, décode les messages du ciel et suis la route de la comète avec Galilou, le hibou astronome !',
            cours: {
              titre: 'Chapitre 2 · Points et droites',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1iQR7AgR68RX4ZxIellFokxDHFINNtt8T/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Points et droites', genre: 'Partie I', resume: 'La notation (AB), les symboles ∈ et ∉ : le point est-il sur la droite ?' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Points alignés', genre: 'Partie II', resume: 'Trouve trois points alignés, complète la définition et la méthode avec la règle.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Segments et demi-droites', genre: 'Partie III', resume: 'Crochet ou parenthèse ? Nomme les tracés et calcule avec le milieu d’un segment.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Droites sécantes', genre: 'Partie IV', resume: 'Trouve le point d’intersection de deux droites, même quand il faut prolonger les tracés.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois coupoles', genre: 'Glisser-déposer', resume: 'Droite, demi-droite ou segment ? Glisse chaque fiche sous la bonne coupole.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'La pluie d’étoiles filantes', genre: 'Jeu de tir', resume: 'Une question s’affiche : pointe la lunette vers l’étoile qui porte la bonne réponse.' },
              { id: 'message', type: 'ob-message', groupe: 'B', nom: 'Le message codé', genre: 'Notations', resume: 'Traduis chaque phrase avec les symboles : [AB], (AB), [AB), ∈, ∉.' },
              { id: 'comete', type: 'ob-comete', groupe: 'B', nom: 'La route de la comète', genre: 'Parties I et III', resume: 'La comète suit [AB) : passera-t-elle par l’étoile M ? Réponds vite avec ∈ ou ∉.' },
              { id: 'alignes', type: 'ob-alignes', groupe: 'B', nom: 'Les étoiles alignées', genre: 'Partie II', resume: 'Trois étoiles sont alignées, et trois seulement : trouve-les avec la règle laser.' },
              { id: 'trace', type: 'ob-trace', groupe: 'B', nom: 'Le crayon laser', genre: 'Partie III', resume: 'Suis le message : trace la droite, la demi-droite et le segment demandés entre les étoiles.' },
              { id: 'satellite', type: 'ob-satellite', groupe: 'B', nom: 'Le satellite du milieu', genre: 'Partie III', resume: 'Compte les graduations et place le satellite au milieu du segment… ou retrouve l’extrémité.' },
              { id: 'rayons', type: 'ob-rayons', groupe: 'B', nom: 'Le carrefour des rayons', genre: 'Partie IV', resume: 'Où se coupent ces deux droites ? Prolonge-les dans ta tête et touche la bonne étoile.' }
            ]
          }),
          ch(3, 'Notion de multiple et de diviseur', {
            theme: 'dragons',
            univers: 'Le Royaume des dragons partageurs',
            accroche: 'Il était une fois des dragons qui partageaient tout… à condition que ça tombe juste ! Avec Braise, compte, range et partage.',
            cours: {
              titre: 'Chapitre 3 · Notion de multiple et de diviseur',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/19eclSegUyXHCokJv_4jg8CZnDMInyLHa/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'La division euclidienne', genre: 'Partie I', resume: 'Dividende, diviseur, quotient, reste : des partages, des minibus et des minutes à convertir.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Multiples et diviseurs', genre: 'Partie II', resume: 'Multiple ou diviseur ? Cherche dans les tables et trouve tous les diviseurs, par paires.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Critères de divisibilité', genre: 'Partie III', resume: 'Par 2, par 5, par 10 : un coup d’œil au chiffre des unités suffit !' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Diviseurs et multiples communs', genre: 'Partie IV', resume: 'Des bouquets identiques, deux bus au terminus, un nombre mystère : trouve ce qu’ils ont en commun.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les nids de dragons', genre: 'Glisser-déposer', resume: 'Range chaque œuf dans son nid : divisible par 2, par 5, par 10… ou par aucun des trois ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du marais', genre: 'Jeu de tir', resume: 'Le dragon crache le feu sur la bulle qui porte la bonne réponse. Vite, avant qu’elle s’envole !' },
              { id: 'bal', type: 'dg-bal', groupe: 'B', nom: 'Les carrosses du bal', genre: 'Partie I', resume: 'Combien de citrouilles pour emmener tout le monde ? Combien partent pleines ? Lis bien la question !' },
              { id: 'sentier', type: 'dg-sentier', groupe: 'B', nom: 'Le sentier des multiples', genre: 'Jeu de rapidité', resume: 'Fais traverser la rivière à la grenouille : seules les pierres qui portent un multiple sont solides.' },
              { id: 'haricots', type: 'dg-haricots', groupe: 'B', nom: 'Le haricot magique', genre: 'Partie II', resume: 'Plante les haricots en rangées complètes : chaque paire de diviseurs fait pousser deux feuilles.' },
              { id: 'forge', type: 'dg-forge', groupe: 'B', nom: 'La forge des nombres', genre: 'Partie III', resume: 'Range trois chiffres sur la lame pour forger un nombre divisible par 2, par 5 ou par 10.' },
              { id: 'tours', type: 'dg-tours', groupe: 'B', nom: 'Les deux dragons', genre: 'Partie IV', resume: 'Une flamme toutes les 4 minutes, l’autre toutes les 6 : quand cracheront-ils ensemble ?' },
              { id: 'paniers', type: 'dg-paniers', groupe: 'B', nom: 'Les paniers du Chaperon rouge', genre: 'Partie IV', resume: 'Répartis galettes et petits pots de beurre dans le plus possible de paniers identiques.' }
            ]
          }),
          ch(4, 'Droites parallèles et perpendiculaires', {
            theme: 'rails',
            univers: 'Le Grand Express des droites',
            accroche: 'Rails parallèles, traverses perpendiculaires, aiguillages sécants : en voiture pour réviser le chapitre !',
            cours: {
              titre: 'Chapitre 4 · Droites parallèles et perpendiculaires',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1qI461briAz80vZ9v-qV0b3rAio2wvQIW/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Positions relatives', genre: 'Partie I', resume: 'Sécantes, perpendiculaires ou parallèles ? Reconnais-les sur une figure et complète les définitions.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Tracer à l’équerre', genre: 'Partie II', resume: 'Trouve la bonne droite sur le quadrillage et complète les méthodes de tracé.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les propriétés', genre: 'Partie III', resume: 'Complète les trois propriétés et déduis ⊥ ou // dans des chaînes de droites.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Notations et codage', genre: 'Partie IV', resume: 'Les symboles ⊥ et //, (AB), [AB] et [AB), le codage de l’angle droit : « sont » ou « semblent » ?' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du chef de gare', genre: 'Glisser-associer', resume: 'Une notation, une phrase ou une figure : accroche les dominos qui décrivent les mêmes droites.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Charger les wagons', genre: 'Glisser-déposer', resume: 'Glisse chaque figure dans le bon wagon : perpendiculaires, parallèles ou sécantes.' },
              { id: 'aiguilleur', type: 'aiguilleur', groupe: 'B', nom: 'L’aiguilleur', genre: 'Partie I', resume: 'Un train fonce vers l’aiguillage : clique sur la voie parallèle ou perpendiculaire à la voie rouge avant qu’il arrive.' },
              { id: 'poserails', type: 'poserails', groupe: 'B', nom: 'La pose des rails', genre: 'Partie II', resume: 'Fais glisser et tourner l’équerre, puis trace la voie perpendiculaire ou parallèle qui passe par la gare.' },
              { id: 'deductions', type: 'deductions', groupe: 'B', nom: 'Le train des déductions', genre: 'Partie III', resume: 'À chaque wagon, déduis ⊥ ou // et choisis la propriété du cours qui le justifie.' },
              { id: 'controleur', type: 'controleur', groupe: 'B', nom: 'Le contrôleur', genre: 'Partie IV', resume: 'Tamponne les billets : c’est sûr (codé), ça semble seulement, ou c’est faux ?' },
              { id: 'angles', type: 'angles', groupe: 'B', nom: 'La chasse aux angles droits', genre: 'Jeu de rapidité', resume: 'Les fenêtres du train défilent : touche seulement les vraies perpendiculaires. Gare aux pièges à 80° !' },
              { id: 'plangare', type: 'plangare', groupe: 'off', nom: 'Le plan de la gare', genre: 'Quadrillage', resume: 'Trace les voies sur le quadrillage en respectant le cahier des charges : parallèle à…, perpendiculaire à…, passant par…' },
              { id: 'plaque', type: 'plaque', groupe: 'off', nom: 'La plaque tournante', genre: 'Parties I et II', resume: 'Fais tourner la plaque du dépôt pour que la locomotive parte parallèlement ou perpendiculairement à la voie demandée.' },
              { id: 'panneaux', type: 'panneaux', groupe: 'B', nom: 'Les panneaux du chantier', genre: 'Notations', resume: 'Segment [AB], demi-droite [AB) ou droite (AB) ? Plante le bon panneau à côté de chaque voie posée.' }
            ]
          }),
          ch(5, 'Heures et durées', {
            theme: 'temps',
            univers: 'La Machine à voyager dans le temps',
            accroche: 'Règle les cadrans, charge les piles et saute d’une heure à l’autre : avec Tempo, le lapin voyageur, deviens maître du temps !',
            cours: {
              titre: 'Chapitre 5 · Heures et durées',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1NZbgb2Y_JDem02jX6g7d6ufBijwCcPsx/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Horaires, durées et unités', genre: 'Partie I', resume: 'Lis une horloge, distingue horaire et durée, et retrouve les unités : une heure, c’est 60 minutes !' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Convertir des durées', genre: 'Partie II', resume: 'Des minutes aux heures et retour, sans tomber dans le piège : 1,5 h, ce n’est pas 1 h 50 min.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Calculer horaires et durées', genre: 'Partie III', resume: 'Le gâteau, le car, le programme télé : trouve l’horaire de fin, la durée ou l’horaire de début.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les valises du voyageur', genre: 'Glisser-déposer', resume: 'Horaire ou durée ? Glisse chaque billet de voyage dans la bonne valise.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles temporelles', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise dans le tunnel du temps la bulle qui porte la bonne réponse.' },
              { id: 'portails', type: 'hd-portails', groupe: 'B', nom: 'Les portails de l’heure', genre: 'Jeu de rapidité', resume: 'Lis le cadran, matin ou soir, et saute dans le portail qui affiche la même heure.' },
              { id: 'horloge', type: 'hd-horloge', groupe: 'B', nom: 'La grande horloge', genre: 'Partie I', resume: '19:45, trois heures moins le quart… Fais tourner les aiguilles pour régler la machine.' },
              { id: 'piles', type: 'hd-piles', groupe: 'B', nom: 'Les piles de 60 minutes', genre: 'Partie II', resume: '137 min, c’est combien de piles de 60, et combien de minutes restent ?' },
              { id: 'reservoir', type: 'hd-cadran', groupe: 'B', nom: 'Le réservoir à minutes', genre: 'Partie II', resume: 'Remplis le disque pour 0,75 h : la virgule est une part d’heure.' },
              { id: 'sauts', type: 'hd-sauts', groupe: 'B', nom: 'Les sauts dans le temps', genre: 'Partie III', resume: 'Fais sauter Tempo d’heure ronde en heure ronde pour trouver la durée du voyage.' },
              { id: 'tableau', type: 'hd-tableau', groupe: 'B', nom: 'Le tableau des départs', genre: 'Partie III', resume: 'Départ, durée, arrivée : glisse les bonnes étiquettes dans les cases en panne.' }
            ]
          }),
          ch(6, 'Notion de proportionnalité', {
            theme: 'patisserie',
            univers: 'La Pâtisserie des proportions',
            accroche: 'Deux fois plus de cookies, deux fois plus de farine : adapte les recettes, rends la monnaie et traque les étiquettes ratées, apprenti pâtissier !',
            cours: {
              titre: 'Chapitre 6 · Notion de proportionnalité',
              url: 'https://drive.google.com/file/d/1RDJfSPgroGPyKNMPSCf_LFK_9aB4HFlP/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Deux grandeurs proportionnelles', genre: 'Partie I', resume: 'Définition, prix au kilo, pages par minute, crêpes : proportionnel ou non ? Gare au taxi et à la taille de Léo !' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Résoudre un problème', genre: 'Partie II', resume: 'Croissants, jus d’orange, robinet qui fuit : linéarité multiplicative, additive ou retour à l’unité.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Représenter par un tableau', genre: 'Partie III', resume: 'Le marché, les cahiers, la piscine : compléter un tableau de proportionnalité ou reconnaître qu’il n’en est pas un.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du pâtissier', genre: 'Glisser-associer', resume: '2 kg pour 5 €, un petit tableau : trouve le prix d’un kilo et accroche le bon domino.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Ranger les commandes', genre: 'Glisser-déposer', resume: 'Glisse chaque situation ou tableau dans la bonne boîte : proportionnel ou pas ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de limonade', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec la poche à douille la bulle qui porte la bonne réponse.' },
              { id: 'tapis', type: 'tapis', groupe: 'B', nom: 'Le tapis roulant', genre: 'Partie I', resume: 'Les boîtes défilent : touche celles dont le prix respecte le tarif du jour, laisse passer les autres.' },
              { id: 'recette', type: 'recette', groupe: 'B', nom: 'La recette pour tous', genre: 'Partie II', resume: 'La recette est pour 4, la commande pour 10 : calcule la bonne quantité.' },
              { id: 'limonade', type: 'limonade', groupe: 'B', nom: 'La limonade parfaite', genre: 'Partie II', resume: 'Verse le bon nombre de doses d’eau pour garder exactement le goût (et la couleur) de la recette.' },
              { id: 'caisse', type: 'caisse', groupe: 'B', nom: 'La caisse du marché', genre: 'Partie II', resume: 'Trouve le prix d’un seul article, puis celui de la nouvelle commande : le retour à l’unité.' },
              { id: 'vitrine', type: 'vitrine', groupe: 'B', nom: 'L’étiquette ratée', genre: 'Partie III', resume: 'Une étiquette de la vitrine n’est pas proportionnelle aux autres : trouve-la !' }
            ]
          }),
          ch(7, 'Distance, cercle et triangles', {
            theme: 'cirque',
            univers: 'Le Cirque des compas',
            accroche: 'Entre en piste avec Pépino le clown : trace des cercles de lumière, fais sauter le tigre dans le bon cerceau et monte des chapiteaux en triangle !',
            cours: {
              titre: 'Chapitre 7 · Distance, cercle et triangles',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » (lecture). */
              url: 'https://drive.google.com/file/d/1KgPNu9jMn2xWbzzisrMYw9wJcBS8G9Ln/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Distance entre deux points', genre: 'Partie I', resume: 'Milieu d’un segment, chemin direct ou détour : calcule des distances.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Cercle et disque', genre: 'Partie II', resume: 'Rayon, diamètre, corde, cercle ou disque : le bon mot et le bon nombre.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Construire des triangles', genre: 'Partie III', resume: 'Isocèle, équilatéral, rectangle… et peut-on vraiment construire ce triangle ?' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois chapiteaux', genre: 'Glisser-déposer', resume: 'Isocèle, équilatéral ou rectangle ? Glisse chaque triangle vers son chapiteau.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons du clown', genre: 'Jeu de tir', resume: 'Une question s’affiche : fais éclater le ballon qui porte la bonne réponse.' },
              { id: 'piste', type: 'cq-piste', groupe: 'B', nom: 'La piste aux étoiles', genre: 'Partie II', resume: 'Vite ! Touche un rayon, un diamètre, une corde… et évite les pièges.' },
              { id: 'cerceaux', type: 'cq-cerceaux', groupe: 'B', nom: 'Le saut du tigre', genre: 'Partie II', resume: 'Rayon ou diamètre ? Choisis le cerceau à la bonne taille pour le tigre.' },
              { id: 'projecteur', type: 'cq-projecteur', groupe: 'B', nom: 'Le projecteur', genre: 'Partie II', resume: 'Compare les distances au rayon : quels artistes seront dans la lumière ?' },
              { id: 'lapins', type: 'cq-lapins', groupe: 'B', nom: 'Les lapins du magicien', genre: 'Partie II', resume: 'À 4 m de A et à 3 m de B : trouve les deux chapeaux où se cachent les lapins.' },
              { id: 'funambule', type: 'cq-funambule', groupe: 'B', nom: 'Le funambule', genre: 'Partie I', resume: 'Milieu, morceaux du fil, détour : calcule la distance et le funambule avance.' },
              { id: 'chapiteau', type: 'cq-chapiteau', groupe: 'B', nom: 'Monter le chapiteau', genre: 'Partie III', resume: 'Choisis la troisième perche pour que le triangle se ferme et tienne debout.' }
            ]
          }),
          ch(8, 'Fractions décimales et nombres décimaux', {
            theme: 'stade',
            univers: 'Les Olympiades des décimaux',
            accroche: 'Au stade, tout se joue au centième : lis les chronos, mesure les sauts sur la piste graduée et monte sur le podium !',
            cours: {
              titre: 'Chapitre 8 · Fractions décimales et nombres décimaux',
              url: 'https://drive.google.com/file/d/1k90HaMsP0Z313atwTB5MlTmNz8p4M6wc/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les fractions décimales', genre: 'Partie I', resume: 'Dixièmes, centièmes, millièmes : conversions express, carré-unité, décomposer et recomposer une fraction décimale.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les nombres décimaux', genre: 'Partie II', resume: 'Passer de la fraction à la virgule, le détective des chiffres, le chèque de Mamie et « qui suis-je ? ».' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La droite graduée', genre: 'Partie III', resume: 'Lire des abscisses au dixième et au centième, la règle du charpentier, les graduations pièges.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Comparer, ranger, encadrer', genre: 'Partie IV', resume: '<, > ou =, ranger les temps du karting, encadrer et intercaler : il y a toujours de la place !' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du stade', genre: 'Glisser-associer', resume: '2,35 ; 235/100 ; 2 + 3/10 + 5/100 ; 2 unités et 35 centièmes : accroche les dominos qui sont le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les vestiaires', genre: 'Glisser-déposer', resume: 'Glisse chaque dossard dans le bon vestiaire : entre 0 et 1, entre 1 et 2 ou entre 2 et 3 ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le tir aux ballons', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le lance-balles le ballon qui porte la bonne réponse.' },
              { id: 'chiffres', type: 'chiffres', groupe: 'B', nom: 'Le tableau d’affichage', genre: 'Partie II', resume: '« Le chiffre des centièmes ! » Touche le bon chiffre sur le grand tableau du stade.' },
              { id: 'saut', type: 'saut', groupe: 'B', nom: 'Le saut en longueur', genre: 'Partie III', resume: 'Touche la graduation où l’athlète doit atterrir : au dixième, puis au centième.' },
              { id: 'photo', type: 'photo', groupe: 'B', nom: 'La photo-finish', genre: 'Partie IV', resume: 'Qui a gagné ? Le plus petit temps ou la plus grande distance. Attention, 3,9 bat 3,15 !' },
              { id: 'podium', type: 'podium', groupe: 'B', nom: 'Le podium', genre: 'Partie IV', resume: 'Touche les athlètes du 1er au 4e : ordre croissant des temps, décroissant des distances.' },
              { id: 'perche', type: 'perche', groupe: 'B', nom: 'Le saut à la perche', genre: 'Partie IV', resume: 'Tape un nombre entre les deux hauteurs pour franchir la barre, ou trouve l’encadrement demandé.' }
            ]
          }),
          ch(9, 'Les angles', {
            theme: 'skate',
            univers: 'Le Skatepark des angles',
            accroche: 'Mesure les rampes, construis des tremplins au degré près et partage le spot avec Ollie, la grenouille en skate !',
            cours: {
              titre: 'Chapitre 9 · Les angles',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1GpwbDCMwAXUYyRV0KOtcFC-GywY3VlsY/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'La notion d’angle', genre: 'Partie I', resume: 'Sommet, côtés, trois lettres et un chapeau : nomme les angles et compare leur ouverture.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Mesurer un angle', genre: 'Partie II', resume: 'Lis le rapporteur sur la bonne échelle, puis dis si l’angle est aigu, droit, obtus ou plat.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Construire un angle', genre: 'Partie III', resume: 'Les étapes de la construction et le bon repère au bord du rapporteur.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'La bissectrice', genre: 'Partie IV', resume: 'Deux angles de même mesure : calcule la moitié ou le double, et lis le codage.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les quatre modules', genre: 'Glisser-déposer', resume: 'Une mesure, une figure ou une horloge : aigu, droit, obtus ou plat ? Colle chaque autocollant sur le bon module.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bombes de peinture', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise la bulle de peinture qui porte la bonne réponse.' },
              { id: 'nom', type: 'sk-nom', groupe: 'B', nom: 'Le tag des angles', genre: 'Partie I', resume: 'Peins vite l’angle demandé sur la figure : la lettre du milieu te donne son sommet.' },
              { id: 'compare', type: 'sk-compare', groupe: 'B', nom: 'Le duel des rampes', genre: 'Partie I', resume: 'Quel angle est le plus grand ? Ne te laisse pas piéger par les longues planches !' },
              { id: 'rapporteur', type: 'sk-rapporteur', groupe: 'B', nom: 'Le rapporteur géant', genre: 'Partie II', resume: 'Deux échelles, un seul bon 0 : lis la mesure de chaque angle.' },
              { id: 'horloge', type: 'sk-horloge', groupe: 'B', nom: 'L’horloge du skatepark', genre: 'Partie II', resume: '30° par heure : trouve l’angle des aiguilles, ou place la petite aiguille toi-même.' },
              { id: 'rampe', type: 'sk-rampe', groupe: 'B', nom: 'La rampe de Noé', genre: 'Partie III', resume: 'Fais tourner la planche pour construire l’angle demandé. Si la rampe est juste, on la descend !' },
              { id: 'partage', type: 'sk-partage', groupe: 'B', nom: 'Le partage du spot', genre: 'Partie IV', resume: 'Un plot tous les 10° : touche celui par où passe la bissectrice.' }
            ]
          }),
          ch(10, 'Opérations avec les nombres décimaux', {
            theme: 'jouets',
            univers: 'Le Magasin des mille jouets',
            accroche: 'Bouton l’ours cherche un vendeur : rends la monnaie, partage les tirelires, fais glisser les cubes et retrouve la virgule perdue !',
            cours: {
              titre: 'Chapitre 10 · Opérations avec les nombres décimaux',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1dsaDNmPdFp-EdsPuk7YO0arc8S8pT-_3/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Additionner et soustraire', genre: 'Partie I', resume: 'Aligne les virgules, complète à l’unité, rends la monnaie et contrôle avec un ordre de grandeur.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Par 10, 100, 1 000…', genre: 'Partie II', resume: 'Multiplier, diviser, et le piège des 0,1 et 0,01 : dans quel sens glissent les chiffres ?' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Multiplier deux décimaux', genre: 'Partie III', resume: 'Place la virgule du produit et devine s’il est plus grand ou plus petit.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'La division', genre: 'Partie IV', resume: 'Quotient et reste, puis la division qui continue après la virgule.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les coffres à jouets', genre: 'Glisser-déposer', resume: '12 × 0,8 : plus petit ou plus grand que 12 ? Range les cartons sans calculer.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de savon', genre: 'Jeu de tir', resume: 'Un calcul s’affiche : vise la bonne bulle avec le canon à bouchon.' },
              { id: 'monnaie', type: 'jo-monnaie', groupe: 'B', nom: 'Rendre la monnaie', genre: 'Partie I', resume: 'Prends les bonnes pièces dans le tiroir-caisse pour rendre la monnaie à chaque client.' },
              { id: 'bon', type: 'jo-bon', groupe: 'B', nom: 'Le bon d’achat', genre: 'Partie I', resume: 'Choisis les jouets dont les prix font exactement la valeur du bon.' },
              { id: 'assez', type: 'jo-assez', groupe: 'B', nom: 'Assez d’argent ?', genre: 'Jeu de rapidité', resume: 'Avec un ordre de grandeur, dis vite à chaque client si son argent suffit.' },
              { id: 'cubes', type: 'jo-cubes', groupe: 'B', nom: 'Les cubes glisseurs', genre: 'Partie II', resume: 'Fais glisser les chiffres sur l’étagère pour multiplier ou diviser par 10, 100, 1 000.' },
              { id: 'virgule', type: 'jo-virgule', groupe: 'B', nom: 'La virgule baladeuse', genre: 'Partie III', resume: '23 × 14 = 322, mais où va la virgule dans 2,3 × 1,4 ?' },
              { id: 'partage', type: 'jo-partage', groupe: 'B', nom: 'Le partage des tirelires', genre: 'Partie IV', resume: 'Partage les pièces de 1 €, échange ce qui reste contre des pièces de 10 c, et recommence.' }
            ]
          }),
          ch(11, 'La médiatrice d’un segment', {
            theme: 'pompiers',
            univers: 'La Brigade de la médiatrice',
            accroche: 'Un incendie à égale distance de deux casernes ? Enfile ton casque et pars en mission avec Tison, le dalmatien des pompiers !',
            cours: {
              titre: 'Chapitre 11 · La médiatrice d’un segment',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1w7xMkjnA6b-G7f1BomhItwh-YG6Zs-Ha/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Définition', genre: 'Partie I', resume: 'Angle droit et milieu : reconnais une médiatrice et complète la définition.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Équidistance', genre: 'Partie II', resume: 'Trouve des longueurs égales grâce aux points de la médiatrice.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Construire', genre: 'Partie III', resume: 'À l’équerre ou au compas : complète les étapes et choisis le bon écart.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Dans un triangle', genre: 'Partie IV', resume: 'Trois médiatrices, un seul point commun : le centre du cercle circonscrit.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois garages', genre: 'Glisser-déposer', resume: 'Médiatrice, simple angle droit ou simple milieu ? Range chaque fiche dans le bon garage.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'La lance à incendie', genre: 'Jeu de tir', resume: 'Une question s’affiche : arrose la boule de feu qui porte la bonne réponse.' },
              { id: 'alerte', type: 'pom-alerte', groupe: 'B', nom: 'Alerte à la caserne !', genre: 'Partie II', resume: 'Caserne A, caserne B ou égale distance ? Regarde la médiatrice et réponds vite.' },
              { id: 'incendie', type: 'pom-incendie', groupe: 'B', nom: 'L’incendie à égale distance', genre: 'Partie II', resume: 'Imagine la médiatrice sur le plan et touche le croisement où se trouve l’incendie.' },
              { id: 'echelles', type: 'pom-echelles', groupe: 'B', nom: 'Les grandes échelles', genre: 'Parties I et II', resume: 'Calcule la longueur des échelles : égalités, moitiés, doubles et périmètres.' },
              { id: 'lances', type: 'pom-lances', groupe: 'B', nom: 'Les deux lances', genre: 'Partie III', resume: 'Règle la portée des lances comme un compas pour construire la médiatrice.' },
              { id: 'bouches', type: 'pom-bouches', groupe: 'B', nom: 'Les bouches d’incendie', genre: 'Partie II', resume: 'Lis les distances et trouve toutes les bouches qui sont sur la médiatrice.' },
              { id: 'villages', type: 'pom-villages', groupe: 'B', nom: 'La caserne des trois villages', genre: 'Partie IV', resume: 'Trace deux médiatrices et place la caserne à égale distance des trois villages.' }
            ]
          }),
          ch(12, 'Arrondi et valeur approchée d’un nombre', {
            theme: 'sentier',
            univers: 'Le Sentier des arrondis',
            accroche: 'Entre deux refuges, lequel est le plus proche ? Chausse tes bottines et suis Siffle la marmotte : arrondir, c’est comme rejoindre le bon refuge avant la nuit !',
            cours: {
              titre: 'Chapitre 12 · Arrondi et valeur approchée d’un nombre',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1BV8Yy1PvAHxb4KKkbJxiRtvAjNi8tjHw/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Valeurs approchées', genre: 'Partie I', resume: 'Encadre un nombre, puis donne sa valeur approchée par défaut et par excès.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Arrondir', genre: 'Partie II', resume: 'À l’unité, au dixième, au centième ou à la centaine : le chiffre suivant décide !' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Quotients sans fin', genre: 'Partie III', resume: '10 ÷ 3 ne tombe pas juste : écris la fraction, puis la valeur arrondie avec ≈.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois refuges', genre: 'Glisser-déposer', resume: 'La nuit tombe ! Glisse chaque randonneur vers le refuge le plus proche : km 7, km 8 ou km 9.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du torrent', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec ta gourde la bulle qui porte la bonne réponse.' },
              { id: 'panneau', type: 'rn-panneau', groupe: 'B', nom: 'Le panneau du carrefour', genre: 'Partie I', resume: 'Le vent a arraché les planches : remets la valeur par défaut à gauche et la valeur par excès à droite.' },
              { id: 'refuge', type: 'rn-refuge', groupe: 'B', nom: 'Le refuge le plus proche', genre: 'Partie II', resume: 'Place le randonneur sur le sentier gradué, puis envoie-le au refuge le plus proche.' },
              { id: 'chiffre', type: 'rn-chiffre', groupe: 'B', nom: 'Le caillou qui décide', genre: 'Partie II', resume: 'Un seul chiffre décide de l’arrondi : touche le bon caillou, puis choisis par défaut ou par excès.' },
              { id: 'pont', type: 'rn-pont', groupe: 'B', nom: 'Le pont suspendu', genre: 'Partie II', resume: 'Choisis vite la planche qui porte le bon arrondi : les autres cassent ! Tu as 60 secondes.' },
              { id: 'sommets', type: 'rn-sommets', groupe: 'B', nom: 'La table d’orientation', genre: 'Partie II', resume: 'Le mont Blanc, environ 4 800 m : arrondis l’altitude des sommets, ou retrouve le sommet caché.' },
              { id: 'gouter', type: 'rn-gouter', groupe: 'B', nom: 'Le partage du ravitaillement', genre: 'Partie III', resume: '10 kg de fromage pour 3 marmottes : déroule la division. S’arrête-t-elle ? Sinon, arrondis !' }
            ]
          }),
          ch(13, 'Unités de longueur, de masse et de contenance', {
            theme: 'zoo',
            univers: 'Le Zoo des mesures',
            accroche: 'Grande visite médicale au zoo ! Aide Filou le panda roux à mesurer la girafe, peser le bébé panda et remplir le bain du petit hippo.',
            cours: {
              titre: 'Chapitre 13 · Unités de longueur, de masse et de contenance',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1dfLVJ5yvhjyM68wQ1WIPKPb3a6f1HmqC/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les longueurs', genre: 'Partie I', resume: 'Convertis, compare et ajoute des longueurs, du kilomètre au millimètre.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les masses', genre: 'Partie II', resume: 'Du milligramme à la tonne : convertis et résous les problèmes des soigneurs.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les contenances', genre: 'Partie III', resume: 'Litres, centilitres, millilitres : la carafe va-t-elle déborder ?' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Choisir une unité', genre: 'Partie IV', resume: 'Possible ou absurde ? Utilise tes repères pour estimer une mesure.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les brouettes du soigneur', genre: 'Glisser-déposer', resume: '950 g, 12 hg, 0,002 t : moins ou plus que 1 kg ? Range les sacs de nourriture.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du phoque', genre: 'Jeu de tir', resume: 'Une conversion s’affiche : vise la bonne bulle avec le jet d’eau.' },
              { id: 'unite', type: 'zo-unite', groupe: 'B', nom: 'Quelle unité ?', genre: 'Jeu de rapidité', resume: 'Un éléphant de 5 kg ? Absurde ! Rends vite la bonne unité à chaque pancarte.' },
              { id: 'python', type: 'zo-python', groupe: 'B', nom: 'Le python à conversions', genre: 'Parties I à III', resume: 'Pose les chiffres sur le dos du python, place la virgule et lis la conversion.' },
              { id: 'toise', type: 'zo-toise', groupe: 'B', nom: 'La grande toise', genre: 'Partie I', resume: 'La girafe mesure 460 cm : règle la barre de la toise, graduée en mètres.' },
              { id: 'balance', type: 'zo-balance', groupe: 'B', nom: 'La balance du zoo', genre: 'Partie II', resume: 'Le bébé panda pèse 1,35 kg : pose les bons poids pour équilibrer la balance.' },
              { id: 'bain', type: 'zo-bain', groupe: 'B', nom: 'Le bain du petit hippo', genre: 'Partie III', resume: '30 cL, 0,7 L, 250 mL… Choisis les récipients qui remplissent pile la bassine.' },
              { id: 'photo', type: 'zo-photo', groupe: 'B', nom: 'La photo de groupe', genre: 'Ranger', resume: '1,9 m, 185 cm, 18 dm : place les animaux dans l’ordre croissant.' }
            ]
          }),
          ch(14, 'Symétrie axiale', {
            theme: 'carnaval',
            univers: 'Le Carnaval des miroirs',
            accroche: 'Ce soir, toute la rue défile en double ! Enfile ton masque et suis Plumette le paon : de l’autre côté de l’axe, chaque costume a son reflet.',
            cours: {
              titre: 'Chapitre 14 · Symétrie axiale',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1H-W_UdKE7rYDnR3q9CpDGle85NrIhdBM/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Figures symétriques', genre: 'Partie I', resume: 'Vrai reflet ou simple glissement ? Reconnais deux figures symétriques et l’axe d’une figure.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Symétrique d’un point', genre: 'Partie II', resume: 'Médiatrice, même distance, de l’autre côté : trouve et construis le point A′.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Propriétés', genre: 'Partie III', resume: 'Longueurs, angles, périmètres et aires : ce que la symétrie conserve.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Figures usuelles', genre: 'Partie IV', resume: 'Carré, rectangle, losange, triangles, cercle : compte leurs axes de symétrie.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois loges', genre: 'Glisser-déposer', resume: 'Aucun axe, un seul ou plusieurs ? Glisse chaque dessin dans la bonne loge.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons de la parade', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise le ballon qui porte la bonne réponse avec ton canon à confettis.' },
              { id: 'reflet', type: 'ca-reflet', groupe: 'B', nom: 'Vrai reflet ou imposteur ?', genre: 'Partie I', resume: 'Image retournée, glissée ou décalée ? Démasque les imposteurs en 60 secondes.' },
              { id: 'masque', type: 'ca-masque', groupe: 'B', nom: 'Les masques à compléter', genre: 'Parties I et II', resume: 'Peins les carreaux qui manquent pour que le masque soit symétrique.' },
              { id: 'pas', type: 'ca-pas', groupe: 'B', nom: 'La danse en miroir', genre: 'Partie II', resume: 'Touche le croisement où danse le partenaire masqué, symétrique de A.' },
              { id: 'corde', type: 'ca-corde', groupe: 'B', nom: 'Où est l’axe ?', genre: 'Parties I et II', resume: 'Quatre cordes, un seul axe : retrouve celui qui échange les deux bannières.' },
              { id: 'costumes', type: 'ca-costumes', groupe: 'B', nom: 'Les costumes jumeaux', genre: 'Partie III', resume: 'Donne les mesures du costume symétrique sans rien mesurer.' },
              { id: 'papier', type: 'ca-papier', groupe: 'B', nom: 'Les papiers découpés', genre: 'Partie I', resume: 'La feuille est pliée puis découpée : devine ce qu’on voit en la dépliant.' }
            ]
          }),
          ch(15, 'Nombres en écriture fractionnaire', {
            theme: 'potager',
            univers: 'Le Potager des parts égales',
            accroche: 'Trois quarts en tomates, un quart en choux : avec Paillou l’épouvantail, partage, plante, arrose et récolte des fractions !',
            cours: {
              titre: 'Chapitre 15 · Nombres en écriture fractionnaire',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1W2iVfIu1Amt1NwZc6WRL8B-dagoTTM6N/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Fractions et partage', genre: 'Partie I', resume: 'Lis une fraction sur un dessin, écris 7/4 = 1 + 3/4 et encadre-la entre deux entiers.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La fraction, un quotient', genre: 'Partie II', resume: '4 × … = 3 : trouve le nombre manquant, puis passe de la fraction au nombre à virgule.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La demi-droite graduée', genre: 'Partie III', resume: 'Que vaut une petite graduation ? Lis l’abscisse des points et retrouve la bonne lettre.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Les fractions égales', genre: 'Partie IV', resume: 'Multiplie ou divise en haut et en bas par le même nombre : complète et simplifie.' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Comparer des fractions', genre: 'Partie V', resume: '<, > ou = ? Même dénominateur, comparaison à 1, puis range trois fractions.' },
              { id: 'partie6', type: 'exo', partie: 'p6', groupe: 'A', nom: 'Calculer avec des fractions', genre: 'Partie VI', resume: 'Additionne, soustrais, multiplie par un entier : des calculs rapides, à faire de tête.' },
              { id: 'partie7', type: 'exo', partie: 'p7', groupe: 'A', nom: 'Fraction d’une quantité', genre: 'Partie VII', resume: 'Les deux tiers de 12 œufs, trois quarts d’heure, le réservoir d’eau de pluie…' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du jardinier', genre: 'Glisser-associer', resume: '1/2 ; 2/4 ; 0,5 ou un dessin : accroche les dominos qui montrent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois cagettes', genre: 'Glisser-déposer', resume: 'Range chaque tomate dans sa cagette : entre 0 et 1, entre 1 et 2 ou entre 2 et 3.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de l’arrosoir', genre: 'Jeu de tir', resume: 'Une question s’affiche : arrose la bulle qui porte la bonne réponse avant qu’elle s’envole !' },
              { id: 'lapins', type: 'pg-lapins', groupe: 'B', nom: 'Les lapins gourmands', genre: 'Partie II', resume: '3 carottes pour 4 lapins : coupe-les en morceaux égaux et donne la même part à chacun.' },
              { id: 'escargot', type: 'pg-escargot', groupe: 'B', nom: 'L’escargot sur le cordeau', genre: 'Partie III', resume: 'Place l’escargot sur la bonne graduation : 7/4, 1 + 3/4, 1,5… ou lis où il s’est arrêté.' },
              { id: 'parcelles', type: 'pg-parcelles', groupe: 'B', nom: 'Les parcelles à planter', genre: 'Parties IV et VII', resume: 'Plante les 2/3 d’une parcelle de 12 cases en tomates. Combien de cases ? À toi de jouer !' },
              { id: 'course', type: 'pg-course', groupe: 'B', nom: 'La course des escargots', genre: 'Jeu de rapidité', resume: 'Turbo a fait 3/4 du tour, Lola 5/8 : lequel est devant ? Compare vite les fractions.' },
              { id: 'arrosoir', type: 'pg-arrosoir', groupe: 'B', nom: 'Le tonneau d’eau de pluie', genre: 'Partie VI', resume: '1/2 + 1/4… Choisis les arrosoirs pour amener l’eau exactement au repère rouge.' }
            ]
          }),
          ch(16, 'Aires et périmètres', {
            theme: 'cabanes',
            univers: 'Le Village des cabanes perchées',
            accroche: 'Un plancher à poser, une barrière à installer : avec Noisette l’écureuil, aide à construire le village dans les arbres !',
            cours: {
              titre: 'Chapitre 16 · Aires et périmètres',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/11YO2gZ8KOjLmBtRQ9ThAar_KeOxjUbO2/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Périmètres', genre: 'Partie I', resume: 'Polygones, carrés, rectangles, cercles : fais le tour de chaque figure sans oublier un côté.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Aires', genre: 'Partie II', resume: 'Compte les carreaux, utilise les formules, convertis les unités et découpe les figures.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Aire ou périmètre ?', genre: 'Partie III', resume: 'Clôturer ou carreler ? m ou m² ? Choisis la bonne grandeur, puis calcule-la.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Plancher ou barrière ?', genre: 'Glisser-déposer', resume: 'Semer du gazon, clôturer un champ, 24 m²… Range chaque pancarte : aire ou périmètre ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de la canopée', genre: 'Jeu de tir', resume: 'Lance un gland sur la bulle qui porte la bonne réponse, avant qu’elle s’envole au-dessus des arbres.' },
              { id: 'guirlande', type: 'cb-guirlande', groupe: 'B', nom: 'La guirlande de lumières', genre: 'Partie I', resume: 'Quelle longueur de guirlande pour faire le tour de la terrasse ? Trouve-la, et tout s’allume !' },
              { id: 'rondin', type: 'cb-rondin', groupe: 'B', nom: 'Le rondin qui roule', genre: 'Partie I', resume: 'Le rondin fait un tour complet : plante le drapeau là où il s’arrêtera. Pense au nombre π !' },
              { id: 'scie', type: 'cb-scie', groupe: 'B', nom: 'La scie du charpentier', genre: 'Partie II', resume: 'Scie le plancher en deux rectangles, là où tu veux, puis calcule son aire. Attention à la trappe !' },
              { id: 'lift', type: 'cb-lift', groupe: 'B', nom: 'Le monte-charge des unités', genre: 'Partie II', resume: 'De m² à dm², de cm² à mm² : multiplie ou divise par 100 à chaque branche.' },
              { id: 'terrasse', type: 'cb-terrasse', groupe: 'B', nom: 'La terrasse sur commande', genre: 'Partie III', resume: 'Aire 12 m² et périmètre 14 m ? Tire le coin de la terrasse pour lui donner la bonne taille.' },
              { id: 'duel', type: 'cb-duel', groupe: 'B', nom: 'Plancher contre barrière', genre: 'Jeu de rapidité', resume: 'Quelle cabane a le plus grand plancher ? Et la plus longue barrière ? Pas toujours la même !' }
            ]
          }),
          ch(17, 'Repérage sur une demi-droite graduée', {
            theme: 'etang',
            univers: 'L’Étang des grands bonds',
            accroche: 'Un nénuphar pour chaque nombre, un nombre pour chaque nénuphar ! Aide Rainette la grenouille à lire les graduations, à sauter au bon endroit et à mesurer ses bonds.',
            cours: {
              titre: 'Chapitre 17 · Repérage sur une demi-droite graduée',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1LdYDmasdPcM0TTFATfQ2TaMUTMf6rnyI/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le vocabulaire', genre: 'Partie I', resume: 'Origine, unité, abscisse : complète les phrases et repère les points.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Lire une abscisse', genre: 'Partie II', resume: 'Trouve la valeur d’un intervalle, puis lis l’abscisse des points.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Placer un point', genre: 'Partie III', resume: 'Entiers, décimaux, fractions : en combien partager l’unité, combien d’intervalles compter ?' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Zoomer pour intercaler', genre: 'Partie IV', resume: 'Entre deux nombres, il y en a toujours d’autres : sors la loupe !' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Distance entre deux points', genre: 'Partie V', resume: 'La plus grande abscisse moins la plus petite : calcule des distances et des milieux.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois mares', genre: 'Glisser-déposer', resume: 'Combien vaut un intervalle ? Glisse chaque graduation dans la mare 0,1, la mare 0,5 ou la mare 2.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de l’étang', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec ta sarbacane la bulle qui porte la bonne réponse.' },
              { id: 'mouches', type: 'et-mouches', groupe: 'B', nom: 'Gobe-mouches', genre: 'Partie II', resume: 'Lis vite l’abscisse de la mouche pour que Rainette la gobe. Tu as 60 secondes.' },
              { id: 'drapeaux', type: 'et-noms', groupe: 'B', nom: 'Les drapeaux de l’étang', genre: 'Glisser-associer', resume: 'Le vent a emporté les nombres : glisse chacun sur son drapeau. Attention, il y en a un en trop.' },
              { id: 'sauts', type: 'et-sauts', groupe: 'B', nom: 'De nénuphar en nénuphar', genre: 'Partie III', resume: 'Fais sauter Rainette sur le nénuphar qui a la bonne abscisse : entier, décimal ou fraction.' },
              { id: 'partage', type: 'et-partage', groupe: 'B', nom: 'Le partage de l’étang', genre: 'Partie III', resume: 'En combien de parts partager l’unité pour que chaque animal tombe sur un nénuphar ?' },
              { id: 'loupe', type: 'et-loupe', groupe: 'B', nom: 'La loupe de la libellule', genre: 'Partie IV', resume: 'Choisis l’intervalle à agrandir, puis place le nombre dans la loupe.' },
              { id: 'bonds', type: 'et-bonds', groupe: 'B', nom: 'Les grands bonds', genre: 'Partie V', resume: 'Calcule la longueur d’un bond, son départ, son arrivée ou son milieu.' }
            ]
          }),
          ch(18, 'Proportionnalité et pourcentages', {
            theme: 'epices',
            univers: 'Le Marché aux mille épices',
            accroche: 'Curry, paprika, cannelle… Règle le moulin, suis le plan du marché et compose des mélanges au pourcentage près avec Cumin le chameau !',
            cours: {
              titre: 'Chapitre 18 · Proportionnalité et pourcentages',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1PDxM96XxTDMNjCkXpFjbwDzc1PPfmsR0/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le coefficient de proportionnalité', genre: 'Partie I', resume: 'Trouve le nombre par lequel on multiplie toujours, puis complète des tableaux dans les deux sens.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Plans et cartes : l’échelle', genre: 'Partie II', resume: '1 cm sur le plan, 5 m en réalité : passe du plan à la réalité, et de la réalité au plan.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les pourcentages', genre: 'Partie III', resume: 'La moitié, le quart, le dixième : comprends, calcule et applique un pourcentage, même pendant les soldes.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos des épices', genre: 'Glisser-associer', resume: '25 %, 1/4, le quart ou un tapis de 100 carreaux : accroche les dominos qui disent la même chose.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois marchands', genre: 'Glisser-déposer', resume: 'Chaque marchand a son coefficient. Glisse chaque ticket dans la jarre du bon marchand.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du thé à la menthe', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec la théière la bulle qui porte la bonne réponse.' },
              { id: 'moulin', type: 'ep-moulin', groupe: 'B', nom: 'Le moulin à coefficient', genre: 'Partie I', resume: 'Règle le moulin sur le bon coefficient, puis trouve le nombre qui manque.' },
              { id: 'plan', type: 'ep-plan', groupe: 'B', nom: 'Le plan du marché', genre: 'Partie II', resume: 'Pose les étals à la bonne distance sur le plan, et calcule les vraies distances.' },
              { id: 'tapis', type: 'ep-tapis', groupe: 'B', nom: 'Le tisseur de tapis', genre: 'Partie III', resume: 'Colore 30 % d’un tapis de 20 carreaux, ou lis le pourcentage déjà tissé.' },
              { id: 'melange', type: 'ep-melange', groupe: 'B', nom: 'Le mélange secret', genre: 'Partie III', resume: '50 % de cumin, 25 % de paprika… Calcule les masses et remplis le bocal jusqu’au trait.' },
              { id: 'rabais', type: 'ep-rabais', groupe: 'B', nom: 'Le ruban des prix', genre: 'Partie III', resume: 'C’est les soldes : calcule la réduction, coupe le ruban et trouve le prix à payer.' }
            ]
          }),
          ch(19, 'Quadrilatères', {
            theme: 'cerfvolant',
            univers: 'Le Festival des cerfs-volants',
            accroche: 'Rectangles, losanges, carrés : sur la plage, chaque cerf-volant a sa forme ! Avec Zéphyr, croise les baguettes, tends la toile et prends ton envol.',
            cours: {
              titre: 'Chapitre 19 · Quadrilatères',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1z1bc_0EY_gLUzOjU8XuFZk6U5KbkrFOJ/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le vocabulaire', genre: 'Partie I', resume: 'Côtés opposés ou consécutifs, sommets, diagonales : parle des quadrilatères avec les bons mots.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Rectangle, losange, carré', genre: 'Partie II', resume: 'Lis les codages et utilise les propriétés des côtés, des angles et des diagonales.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Construire', genre: 'Partie III', resume: 'Équerre, compas, programme de construction : trouve les mesures et les points qui manquent.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les cabanes de plage', genre: 'Glisser-déposer', resume: 'Rectangle, losange, carré ou aucun des trois ? Glisse chaque fiche dans la bonne cabane.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons du festival', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec ta machine à vent le ballon qui porte la bonne réponse.' },
              { id: 'nom', type: 'kt-nom', groupe: 'B', nom: 'Le baptême des cerfs-volants', genre: 'Partie I', resume: 'ABCD, oui, mais ABDC ? Vérifie les noms des cerfs-volants en 60 secondes.' },
              { id: 'ficelles', type: 'kt-ficelles', groupe: 'B', nom: 'Les ficelles emmêlées', genre: 'Partie I', resume: 'Touche le côté opposé, les côtés consécutifs, la diagonale : à toi de démêler les ficelles.' },
              { id: 'etiquettes', type: 'kt-etiquettes', groupe: 'B', nom: 'L’atelier sans règle', genre: 'Glisser-associer', resume: 'La règle a disparu ! Glisse les bonnes mesures sur le plan grâce aux propriétés.' },
              { id: 'armature', type: 'kt-armature', groupe: 'B', nom: 'Les baguettes croisées', genre: 'Partie II', resume: 'Longueur, croisement, angle : règle les deux diagonales pour obtenir la toile commandée.' },
              { id: 'piquet', type: 'kt-piquet', groupe: 'B', nom: 'Le quatrième piquet', genre: 'Partie III', resume: 'Trois piquets sont plantés : où mettre le quatrième pour tendre un losange ou un carré ?' },
              { id: 'notice', type: 'kt-notice', groupe: 'B', nom: 'La notice de montage', genre: 'Partie III', resume: 'Remets le programme de construction dans l’ordre et regarde la figure se tracer.' }
            ]
          }),
          ch(20, 'Pavé droit et volume', {
            theme: 'demenageurs',
            univers: 'Les Déménageurs de Costaud',
            accroche: 'Des cartons à plier, un camion à remplir, un aquarium à transporter : avec Costaud le rhinocéros, prépare le grand déménagement !',
            cours: {
              titre: 'Chapitre 20 · Pavé droit et volume',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1R5ha9FMRcQuZPX14ELbEeH_wbD7FEKhr/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le pavé droit et le cube', genre: 'Partie I', resume: 'Faces, arêtes, sommets, perspective cavalière et patrons : décris le carton sous toutes ses faces.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Volume', genre: 'Partie II', resume: 'Compte les cubes, utilise les formules, convertis les cm³, les dm³ et les litres.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois camions', genre: 'Glisser-déposer', resume: 'Un dé, une boîte à chaussures, un ballon… Cube, pavé droit ou autre solide ? Charge le bon camion.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le papier bulle', genre: 'Jeu de tir', resume: 'Pop ! Éclate la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'scotch', type: 'dm-scotch', groupe: 'B', nom: 'Le rouleau de scotch', genre: 'Partie I', resume: 'Colle du scotch sur les bonnes arêtes et des gommettes sur les bons sommets, même cachés !' },
              { id: 'rabat', type: 'dm-rabat', groupe: 'B', nom: 'Le rabat manquant', genre: 'Partie I', resume: 'Il manque une face au patron : où la coller pour que le carton se ferme ? Regarde-le se plier.' },
              { id: 'pile', type: 'dm-pile', groupe: 'B', nom: 'La pile à compléter', genre: 'Partie II', resume: 'La caisse n’est pas pleine. Compte les cubes couche par couche et trouve combien il en manque.' },
              { id: 'camion', type: 'dm-camion', groupe: 'B', nom: 'Le camion à remplir', genre: 'Partie II', resume: 'Combien de cartons en longueur, en largeur, en hauteur ? Charge le camion sans perdre de place.' },
              { id: 'aquarium', type: 'dm-aquarium', groupe: 'B', nom: 'Le voyage de l’aquarium', genre: 'Partie II', resume: 'Bulle le poisson déménage : calcule le volume d’eau, puis donne-le en litres.' },
              { id: 'duel', type: 'dm-duel', groupe: 'B', nom: 'Le plus gros carton', genre: 'Jeu de rapidité', resume: 'Deux cartons, un seul gagnant : lequel a le plus grand volume ? Le plus haut n’est pas toujours le plus gros !' }
            ]
          })
        ]
      },
      {
        id: '5e', nom: '5e', couleur: 'linear-gradient(135deg,#ff8a3d,#e5484d)', ouvert: true,
        /* Page #/5e/escape. Image 4:3 (1120 × 840) dans img/escape/ ; le titre de chaque chapitre vient du catalogue. */
        escapes: [
          {
            titre: 'Mission Astro-6', periode: 'Période 1', url: 'escape/5e-p1/index.html', img: 'img/escape/5e-p1.jpg',
            resume: 'Une éruption solaire a coupé tous les systèmes du vaisseau Astro-6, qui dérive vers une ceinture d’astéroïdes. Il reste 30 minutes d’oxygène. Avec Véga, le robot de bord, explore cinq salles, répare les quatre systèmes, trouve les quatre cristaux et relance les moteurs.',
            chapitres: { 1: 'ranger, droite graduée, se repérer dans le plan', 2: 'inégalité triangulaire, somme des angles, aire', 3: 'priorités, distributivité, divisions', 4: 'fréquences, lecture d’un graphique, moyenne' }
          },
          {
            titre: 'Le Secret de la pyramide', periode: 'Période 2', url: 'escape/5e-p2/index.html', img: 'img/escape/5e-p2.jpg',
            resume: 'Le sable s’ouvre sous tes pieds et te voilà au fond de la pyramide de la reine Néférou, avec Zélie, l’archéologue. La seule sortie est tout en haut et ta torche ne brûlera que 30 minutes. Choisis ton chemin, dessine ton plan, méfie-toi des pièges et trouve les passages secrets.',
            chapitres: { 5: 'symétrie axiale, symétrie centrale, axe et centre', 6: 'écrire, réduire et calculer une expression, tester une égalité', 7: 'placer une fraction, écritures égales, fraction d’une quantité', 8: 'périmètres, aires, conversions' }
          },
          {
            titre: 'Le Fantôme de l’opéra Bellombre', periode: 'Période 3', url: 'escape/5e-p3/index.html', img: 'img/escape/5e-p3.jpg',
            resume: 'C’est le soir du grand gala, et un fantôme a déréglé tous les décors ! Avec Rosalie, la régisseuse, monte quatre tableaux dans l’ordre que tu veux : La Reine de la nuit, Carmen, Le Lac des cygnes et L’Antre du roi de la montagne. Puis joue-les en direct devant le public. Que cherche vraiment le fantôme ? Tu as 30 minutes.',
            chapitres: { 9: 'complémentaires, supplémentaires, alternes-internes, droites parallèles', 10: 'additionner et soustraire des fractions', 11: 'échelle, quatrième proportionnelle, pourcentages', 12: 'diviseurs, critères, nombres premiers, décomposition' }
          },
          {
            titre: 'Le Cœur sous la glace', periode: 'Période 4', url: 'escape/5e-p4/index.html', img: 'img/escape/5e-p4.jpg',
            resume: 'Panne de génératrice à la station Boréale : toutes les pièces gèlent, et un bruit sourd monte des profondeurs. Boum… boum… Avec Nouk, la chienne de traîneau, prends l’ascenseur, réchauffe la base étage par étage, retrouve le journal d’une exploratrice pris dans la glace et découvre ce qui bat à 50 mètres de fond.',
            chapitres: { 13: 'droite graduée, opposés, comparer, se repérer dans le plan', 14: 'reconnaître un solide, perspective cavalière, patrons', 15: 'pavé, prisme, cylindre, unités de volume et de contenance' }
          },
          {
            titre: 'La Fête du Grand Truqueur', periode: 'Période 5', url: 'escape/5e-p5/index.html', img: 'img/escape/5e-p5.jpg',
            resume: 'Une fête foraine est apparue cette nuit, et l’entrée est gratuite. Mais à la roue du Grand Truqueur, on perd toujours, et les perdants finissent en animaux de manège ! Monte dans le petit train, libère les visiteurs changés en bois et bats le Truqueur à son propre jeu avant l’aube.',
            chapitres: { 16: 'additions, soustractions, sommes algébriques, distances', 17: 'quatrième sommet, propriétés, rectangle, losange, carré, aire', 18: 'échelle de 0 à 1, calcul d’une probabilité, contraire, fréquences' }
          }
        ],
        chapitres: [
          ch(1, 'Utiliser les nombres décimaux', {
            theme: 'clinique',
            univers: 'La Clinique des virgules',
            accroche: 'Une virgule mal placée, et le remède ne marche plus ! Pèse, mesure et repère avec Biscuit, le chiot de la clinique.',
            cours: {
              titre: 'Chapitre 1 · Utiliser les nombres décimaux',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1USDcd7aY2rwA4VztWAc7gXmu2H3FFKGP/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Écrire un nombre décimal', genre: 'Partie I', resume: 'Chiffre ou nombre de dixièmes, fractions décimales, décompositions, chèques : chaque chiffre à son rang.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Comparer et ranger', genre: 'Partie II', resume: 'Place <, > ou =, range, encadre, intercale… et ne crois pas que 1,789 est plus grand que 1,8 !' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La droite graduée', genre: 'Partie III', resume: 'Combien vaut une graduation ? Lis l’abscisse d’un point, même entre deux graduations.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Se repérer dans le plan', genre: 'Partie IV', resume: 'Abscisse puis ordonnée : lis des coordonnées, retrouve l’os caché et le sommet manquant du carré.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du véto', genre: 'Glisser-associer', resume: '2,35, 235/100 ou 235 centièmes : accroche les dominos qui désignent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les paniers', genre: 'Glisser-déposer', resume: 'Plus léger, égal ou plus lourd que la masse de référence ? Glisse chaque médaille dans le bon panier.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le bain moussant', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec la douche la bulle de savon qui porte la bonne réponse.' },
              { id: 'dose', type: 'vet-dose', groupe: 'B', nom: 'La dose exacte', genre: 'Partie I', resume: '« 235 centièmes » de sirop : remplis la seringue avec des unités, des dixièmes, des centièmes et des millièmes.' },
              { id: 'file', type: 'vet-file', groupe: 'B', nom: 'La file d’attente', genre: 'Partie II', resume: 'Un nouveau patient arrive : intercale-le au bon endroit dans la file rangée selon la masse.' },
              { id: 'thermo', type: 'vet-thermo', groupe: 'B', nom: 'Le thermomètre', genre: 'Partie III', resume: 'Lis la température ou règle le mercure. Attention, la graduation change à chaque patient !' },
              { id: 'radio', type: 'vet-radio', groupe: 'B', nom: 'La radio de Biscuit', genre: 'Partie IV', resume: 'Clé, chaussette, grelot… Biscuit a tout avalé ! Repère les objets grâce à leurs coordonnées.' },
              { id: 'puces', type: 'vet-puces', groupe: 'B', nom: 'La chasse aux puces', genre: 'Partie IV', resume: '(2 ; 5) ou (5 ; 2) ? Attrape vite la puce qui a les bonnes coordonnées, en 60 secondes.' }
            ]
          }),
          ch(2, 'Utiliser les triangles', {
            theme: 'ruche',
            univers: 'La Ruche des triangles',
            accroche: 'Tends les fils de cire, répare les alvéoles et partage le miel : dans cette ruche, tout est affaire de triangles !',
            cours: {
              titre: 'Chapitre 2 · Utiliser les triangles',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/10KzV9BKI-ZA4rtE82lBxCm2nzzFSAhLW/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Construire un triangle', genre: 'Partie I', resume: 'Compas ou rapporteur ? Constructible, aplati ou impossible ? Prépare chaque construction.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La somme des angles', genre: 'Partie II', resume: 'Calcule l’angle qui manque dans un triangle quelconque, rectangle, isocèle ou équilatéral.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les droites remarquables', genre: 'Partie III', resume: 'Médiatrices, hauteurs, médianes, cercle circonscrit et aire d’un triangle.' },
              { id: 'carte', type: 'ru-carte', groupe: 'B', nom: 'La carte d’identité des abeilles', genre: 'Jeu de rapidité', resume: 'Petits traits, longueurs, angles : lis vite le codage. Isocèle, équilatéral, rectangle ou quelconque ?' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos de la ruche', genre: 'Glisser-associer', resume: 'Un triangle, une mesure ou une phrase : accroche les dominos qui donnent le même angle.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les baguettes de cire', genre: 'Glisser-déposer', resume: 'Trois baguettes : le triangle est-il constructible, aplati ou impossible ? Range chaque lot dans le bon pot.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les gouttes de miel', genre: 'Jeu de tir', resume: 'Regarde la figure, puis envoie l’abeille sur la bulle de miel qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'danse', type: 'ru-danse', groupe: 'B', nom: 'La danse des abeilles', genre: 'Partie III', resume: 'Médiatrice, hauteur, médiane… ou aucune ? Lis vite le codage de la droite rouge, avant la fin du temps.' },
              { id: 'fils', type: 'ru-fils', groupe: 'B', nom: 'Les fils de cire', genre: 'Partie I', resume: 'Deux abeilles tournent au bout d’un fil, comme un compas : règle les longueurs. Les arcs se coupent-ils ?' },
              { id: 'coins', type: 'ru-coins', groupe: 'B', nom: 'Les coins de cire', genre: 'Partie II', resume: 'Un triangle s’est cassé : pose le coin manquant pour que les trois angles forment un angle plat.' },
              { id: 'fontaine', type: 'ru-fontaine', groupe: 'B', nom: 'La fontaine des trois fleurs', genre: 'Partie III', resume: 'Place la fontaine à égale distance des trois fleurs : c’est le centre du cercle circonscrit.' },
              { id: 'miel', type: 'ru-miel', groupe: 'B', nom: 'Le partage du miel', genre: 'Partie III', resume: 'Trace la hauteur ou la médiane issue de C, puis calcule l’aire du champ ou d’une part.' }
            ]
          }),
          ch(3, 'Calculer avec les nombres décimaux', {
            theme: 'aeroport',
            univers: 'L’Aéroport des calculs',
            accroche: 'Quelle opération atterrit en premier ? Guide les avions, prépare les plans de vol et fais le plein : embarquement immédiat !',
            cours: {
              titre: 'Chapitre 3 · Calculer avec les nombres décimaux',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/12Z6nllp_e_vVCAmVuMxkesvCN54aS7cs/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Vocabulaire et priorités', genre: 'Partie I', resume: 'Somme, différence, produit ou quotient ? Calcule dans le bon ordre et place les parenthèses magiques.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Traduire par une expression', genre: 'Partie II', resume: 'Une phrase, un programme de calcul ou un problème : écris tout en une seule ligne.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La distributivité', genre: 'Partie III', resume: 'Développe 7 × 102, factorise 4,7 × 13 + 4,7 × 87 et calcule de tête comme un caissier.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Diviser par un décimal', genre: 'Partie IV', resume: 'Multiplie le dividende et le diviseur par 10 ou 100 : 6 ÷ 0,75 devient 600 ÷ 75.' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Carrés et cubes', genre: 'Partie V', resume: '7², 5³, 0,3² : calcule, retrouve le nombre caché et respecte la priorité des puissances.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du tarmac', genre: 'Glisser-associer', resume: '7², 7 × 7, 49 : accroche les dominos dont les calculs donnent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les tapis à bagages', genre: 'Glisser-déposer', resume: 'Somme, différence, produit ou quotient ? Pose chaque bagage sur le bon tapis.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le meeting des montgolfières', genre: 'Jeu de tir', resume: 'Un calcul s’affiche : souffle sur la montgolfière qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'tour', type: 'av-tour', groupe: 'B', nom: 'La tour de contrôle', genre: 'Partie I', resume: 'Chaque avion transporte une opération : fais atterrir en premier celle qui a la priorité.' },
              { id: 'plan', type: 'av-plan', groupe: 'B', nom: 'Le plan de vol', genre: 'Partie II', resume: 'Compose l’expression avec les étiquettes, parenthèses comprises, et l’avion décolle.' },
              { id: 'soute', type: 'av-soute', groupe: 'B', nom: 'La soute à bagages', genre: 'Partie III', resume: 'Coupe la soute en deux ou réunis deux compartiments pour calculer de tête.' },
              { id: 'plein', type: 'av-plein', groupe: 'B', nom: 'Le plein de kérosène', genre: 'Partie IV', resume: 'Rends le diviseur entier sans changer le quotient, puis compte les jerricans.' },
              { id: 'radar', type: 'av-radar', groupe: 'B', nom: 'Le radar des carrés', genre: 'Partie V', resume: 'La tour annonce 49 : touche vite l’avion qui porte 7², et pas 7 × 2 !' }
            ]
          }),
          ch(4, 'Traiter des données statistiques', {
            theme: 'savane',
            univers: 'Le Safari photo des données',
            accroche: 'Combien de zèbres, combien de girafes ? Pars en safari avec Suri, le suricate photographe : compte, dessine des graphiques et calcule des moyennes.',
            calculatrice: true,
            cours: {
              titre: 'Chapitre 4 · Traiter des données statistiques',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1cd47Sj1ByE89x6oTSwVFzjOGOATiEV8a/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Organiser des données', genre: 'Partie I', resume: 'Population, caractère, effectif, fréquence : compte les animaux et complète les tableaux.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Représenter des données', genre: 'Partie II', resume: 'Barres, disque ou courbe : lis les graphiques, calcule les angles et choisis la bonne représentation.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Calculer une moyenne', genre: 'Partie III', resume: 'Additionne, divise, égalise… et retrouve la note qui manque.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de la savane', genre: 'Glisser-associer', resume: '25 %, 0,25, 5 animaux sur 20 ou un secteur de 90° : accroche les dominos de même fréquence.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois albums', genre: 'Glisser-déposer', resume: 'Comparer, montrer une part ou une évolution ? Glisse chaque légende dans l’album du bon graphique.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de l’hippopotame', genre: 'Jeu de tir', resume: 'Une question s’affiche : photographie la bulle qui porte la bonne réponse.' },
              { id: 'cadre', type: 'sf-cadre', groupe: 'B', nom: 'Le bon cadrage', genre: 'Partie I', resume: '« Une photo avec 60 % de zèbres » : fais glisser le viseur au bon endroit, puis déclenche.' },
              { id: 'girafes', type: 'sf-girafes', groupe: 'B', nom: 'Les cous de girafes', genre: 'Partie II', resume: 'Les barres du diagramme sont des cous de girafes : étire-les jusqu’au bon effectif.' },
              { id: 'lac', type: 'sf-lac', groupe: 'B', nom: 'Le partage du lac', genre: 'Partie II', resume: 'Le lac est un disque de 360° : donne à chaque espèce un secteur du bon angle.' },
              { id: 'journee', type: 'sf-journee', groupe: 'B', nom: 'La journée au campement', genre: 'Partie II', resume: 'Quand fait-il le plus chaud ? Touche vite le bon point du graphique, en 60 secondes.' },
              { id: 'partage', type: 'sf-partage', groupe: 'B', nom: 'Le partage des pastèques', genre: 'Partie III', resume: 'Tous les éléphants veulent autant de pastèques : trouve la moyenne, ou le tas qui manque.' }
            ]
          }),
          ch(5, 'Utiliser une symétrie', {
            theme: 'jardin',
            univers: 'Le Jardin des reflets',
            accroche: 'Fais sauter la grenouille, allume les lanternes et pose les galets : dans ce jardin japonais, tout est question de pliage et de demi-tour !',
            cours: {
              titre: 'Chapitre 5 · Utiliser une symétrie',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1-sofl7HsnF9USZMs2SDrP4L0O1-nmXDy/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'La symétrie axiale', genre: 'Partie I', resume: 'Pliage, médiatrice, distances à l’axe : retrouve le symétrique d’un point par rapport à une droite.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La symétrie centrale', genre: 'Partie II', resume: 'Demi-tour, milieu, déplacement sur quadrillage : retrouve le symétrique par rapport à un point.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les propriétés', genre: 'Partie III', resume: 'Longueurs, angles, aires, droites parallèles : donne les mesures de l’image sans mesurer.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Centre de symétrie', genre: 'Partie IV', resume: 'Figures, lettres, mots et dominos : combien d’axes ? Y a-t-il un centre de symétrie ?' },
              { id: 'pliage', type: 'jk-pliage', groupe: 'B', nom: 'Le pliage du papillon', genre: 'Axe de symétrie', resume: 'Tourne la ligne de pli, puis plie le papier : les deux moitiés se superposent-elles ?' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos du jardin', genre: 'Glisser-associer', resume: 'Une figure, une longueur ou une phrase : accroche les dominos qui donnent la même longueur.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les bassins de pierre', genre: 'Glisser-déposer', resume: 'Axe de symétrie, centre, les deux ou aucun ? Glisse chaque galet dans le bon bassin.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de la carpe', genre: 'Jeu de tir', resume: 'Regarde la figure, puis touche la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'reflet', type: 'jk-reflet', groupe: 'B', nom: 'Le miroir du bassin', genre: 'Parties I et II', resume: 'Pliage, demi-tour… ou aucun des deux ? Compare vite l’animal et son image, avant la fin du temps.' },
              { id: 'saut', type: 'jk-saut', groupe: 'B', nom: 'Le saut de la grenouille', genre: 'Parties I et II', resume: 'Fais sauter la grenouille sur son symétrique, par rapport au point O ou à la droite (d).' },
              { id: 'lanterne', type: 'jk-lanterne', groupe: 'B', nom: 'La lanterne du milieu', genre: 'Partie II', resume: 'Deux massifs ont fait un demi-tour : retrouve le centre de la symétrie et allume la lanterne.' },
              { id: 'mesures', type: 'jk-mesures', groupe: 'B', nom: 'Le pont des mesures', genre: 'Partie III', resume: 'Longueur, angle, aire, périmètre : pose sur le pont les mesures du triangle symétrique.' },
              { id: 'galets', type: 'jk-galets', groupe: 'B', nom: 'Le jardin de galets', genre: 'Partie IV', resume: 'Pose les galets qui manquent pour que le jardin ait un centre ou un axe de symétrie.' }
            ]
          }),
          ch(6, 'Utiliser le calcul littéral', {
            theme: 'magie',
            univers: 'L’Académie des formules magiques',
            accroche: 'Mélange les lettres dans le chaudron, fais disparaître les signes × et démasque le miroir menteur, jeune apprenti !',
            cours: {
              titre: 'Chapitre 6 · Utiliser le calcul littéral',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1zkfFyG2z0diFwBAuKmSgYXfMVtnu_NbH/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Produire une expression', genre: 'Partie I', resume: 'Double, carré, successeur, programmes de calcul, motifs qui grandissent : écris l’expression avec une lettre.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Simplifier et réduire', genre: 'Partie II', resume: 'Supprime les signes ×, écris a² et a³, regroupe les termes de la même famille.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Substituer et tester', genre: 'Partie III', resume: 'Calcule une expression pour une valeur, teste une égalité, trouve un contre-exemple.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du grimoire', genre: 'Glisser-associer', resume: 'Une phrase, une expression simplifiée ou développée : accroche les dominos qui désignent la même expression.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Ranger les ingrédients', genre: 'Glisser-déposer', resume: 'Verse chaque ingrédient dans le bon chaudron : 6x, x + 6 ou 6x² ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du chaudron', genre: 'Jeu de tir', resume: 'Une formule s’affiche : vise avec ta baguette la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'parchemins', type: 'parchemins', groupe: 'off', nom: 'Les parchemins volants', genre: 'Partie I', resume: 'Un parchemin tombe avec une phrase : touche vite le chaudron qui porte la bonne expression.' },
              { id: 'motifs', type: 'motifs', groupe: 'B', nom: 'Les motifs magiques', genre: 'Partie I', resume: 'Les carreaux magiques grandissent : combien à l’étape 4, à l’étape 12, à l’étape n ?' },
              { id: 'fois', type: 'fois', groupe: 'B', nom: 'Les × invisibles', genre: 'Partie II', resume: 'Fais disparaître les signes × inutiles d’un coup de baguette… mais jamais entre deux nombres !' },
              { id: 'potion', type: 'potion', groupe: 'B', nom: 'La potion exacte', genre: 'Partie II', resume: 'Verse les bonnes fioles (3x, 4x, 2…) pour obtenir exactement la potion réduite demandée.' },
              { id: 'nenuphars', type: 'nenuphars', groupe: 'off', nom: 'Le crapaud sauteur', genre: 'Partie III', resume: 'La boule de cristal donne x : fais sauter le crapaud sur le nénuphar qui vaut le nombre magique.' },
              { id: 'balance', type: 'balance', groupe: 'B', nom: 'La balance de vérité', genre: 'Partie III', resume: 'Calcule les deux membres d’une égalité : la balance penche-t-elle, ou l’égalité est-elle vraie ?' },
              { id: 'miroir', type: 'miroir', groupe: 'B', nom: 'Le miroir menteur', genre: 'Contre-exemple', resume: 'Le miroir affirme des égalités : dit-il vrai ? S’il ment, prouve-le avec un contre-exemple.' }
            ]
          }),
          ch(7, 'Utiliser les fractions', {
            theme: 'pirates',
            univers: "L'île aux fractions",
            accroche: "Partage le butin, ouvre les coffres et canonne les bonnes réponses, moussaillon !",
            cours: {
              titre: 'Chapitre 7 · Utiliser les fractions',
              /* Lien vers le PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1Ey54Hb0HnouEJsetq8cEZZ3-Jmh5snaK/view'
            },
            /* groupe A : un exercice par grande partie du cours ; B : mini-jeux (8 affichés) ; off : jeu retiré de l'affichage, code conservé */
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le quotient', genre: 'Partie I', resume: 'Vocabulaire, multiplications à trou, écritures décimales, pizzas et droite graduée.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les fractions égales', genre: 'Partie II', resume: 'Compléter des égalités, simplifier, passer d’un décimal à une fraction.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Comparer', genre: 'Partie III', resume: 'Placer le bon signe <, = ou >, et compléter les propriétés.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Fraction d’une quantité', genre: 'Partie IV', resume: 'Calculer les a/b d’une quantité et résoudre des petits problèmes.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du capitaine', genre: 'Glisser-associer', resume: 'Raccroche les dominos : deux moitiés qui se touchent désignent le même nombre, écrit autrement.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Ranger le butin', genre: 'Glisser-déposer', resume: 'Glisse chaque pièce dans le bon coffre : plus petite que 1, égale à 1 ou plus grande que 1.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Canon à bulles', genre: 'Jeu de tir', resume: 'Un calcul s’affiche : tire au canon sur la bulle qui porte le bon résultat avant qu’elle s’envole.' },
              { id: 'butin', type: 'butin', groupe: 'B', nom: 'Le partage du butin', genre: 'Partie IV', resume: 'Chaque pirate réclame sa fraction du coffre : donne-lui le bon nombre de pièces avant que l’équipage se fâche.' },
              { id: 'planche', type: 'planche', groupe: 'B', nom: 'Le saut de la planche', genre: 'Partie I', resume: 'Fais atterrir le moussaillon pile sur la fraction demandée de la planche graduée. Attention aux requins !' },
              { id: 'course', type: 'course', groupe: 'off', nom: 'La course des navires', genre: 'Partie III', resume: 'Joue la carte qui fait avancer ton navire le plus loin et bats le Kraken à la course.' },
              { id: 'chemin', type: 'chemin', groupe: 'B', nom: 'Le chemin du trésor', genre: 'Partie II', resume: 'Traverse l’île en ne marchant que sur les cases égales au nombre du jour. Les autres cachent des trappes !' },
              { id: 'cuistot', type: 'cuistot', groupe: 'B', nom: 'Le cuistot du bord', genre: 'Parties I et II', resume: 'Les commandes arrivent : coupe la pizza, garnis la bonne fraction et sers avant que le client parte.' },
              { id: 'bataille', type: 'bataille', groupe: 'off', nom: 'La bataille navale', genre: 'Repérage', resume: 'Tire aux coordonnées annoncées par la vigie, ou donne celles des navires ennemis.' },
              { id: 'combinaison', type: 'combinaison', groupe: 'B', nom: 'Le coffre à combinaison', genre: 'Partie III', resume: 'Touche les fractions dans l’ordre croissant ou décroissant pour ouvrir les 6 coffres du capitaine, sans chrono.' }
            ]
          }),
          ch(8, 'Calculer des longueurs et des aires', {
            calculatrice: true,
            theme: 'ferme',
            univers: 'La Ferme des arpenteurs',
            accroche: 'Clôture les enclos, fais rouler le tracteur, mesure les parcelles et achète les meilleurs terrains : à toi de jouer, petit arpenteur !',
            cours: {
              titre: 'Chapitre 8 · Calculer des longueurs et des aires',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1R8fjWvsVMfg76TJnzKeT1sPJe7VNl6mg/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Périmètres', genre: 'Partie I', resume: 'Carré, rectangle, polygone, unités mélangées, longueur d’un cercle en valeur exacte (10π) ou approchée.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Aires', genre: 'Partie II', resume: 'Rectangle, triangle, parallélogramme, disque, figures composées : gare aux côtés obliques !' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Conversions d’aires', genre: 'Partie III', resume: 'm², dm², cm², hectares et ares : × 100 d’une unité à la suivante, le carrelage et les pièges.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du géomètre', genre: 'Glisser-associer', resume: 'Une parcelle, une aire en cm² : accroche à chaque parcelle le domino qui donne son aire.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les enclos', genre: 'Glisser-déposer', resume: 'Calcule l’aire de chaque parcelle et glisse-la dans l’enclos qui porte la bonne aire.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de la mare', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le jet d’eau la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'cloture', type: 'cloture', groupe: 'B', nom: 'La clôture du fermier', genre: 'Partie I', resume: 'Combien de mètres de clôture pour faire le tour du champ ? Attention aux unités mélangées !' },
              { id: 'roue', type: 'roue', groupe: 'B', nom: 'La roue du tracteur', genre: 'Partie I', resume: 'En un tour de roue, de combien avance le tracteur ? π × d, valeur exacte ou π ≈ 3,14.' },
              { id: 'parcelles', type: 'parcelles', groupe: 'B', nom: 'Les parcelles du géomètre', genre: 'Partie II', resume: 'Triangles, parallélogrammes, grange, parcelle en L : touche la bonne aire sans te faire piéger par les côtés obliques.' },
              { id: 'galettes', type: 'galettes', groupe: 'B', nom: 'Les galettes du four', genre: 'Partie II', resume: 'Aire exacte d’une galette (9π), demi-galette, et le rayon qui double : combien de fois plus de pâte ?' },
              { id: 'terrains', type: 'terrains', groupe: 'B', nom: 'La foire aux terrains', genre: 'Partie III', resume: 'Hectares, ares, m² : compare les terrains à vendre et achète le plus grand… ou le plus petit !' }
            ]
          }),
          ch(9, 'Utiliser les angles', {
            theme: 'chateau',
            univers: 'La Forteresse des angles',
            accroche: 'Abaisse le pont-levis, croise les épées et redresse les remparts, chevalier !',
            cours: {
              titre: 'Chapitre 9 · Utiliser les angles',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1vaZuVO_4DVcB6gv8wLP-wxGP_mM9QWB6/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Angles particuliers', genre: 'Partie I', resume: 'Adjacents, complémentaires, supplémentaires, opposés par le sommet : reconnais-les et calcule leur mesure.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Deux droites et une sécante', genre: 'Partie II', resume: 'Alternes-internes, correspondants, droites parallèles : calcule des angles et démontre que des droites sont parallèles.' },
              { id: 'lanterne', type: 'cf-lanterne', groupe: 'B', nom: 'Le guetteur de la tour', genre: 'Partie I', resume: 'Complémentaire ou supplémentaire ? Tourne la lanterne jusqu’au bon angle, puis envoie le signal.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos des chevaliers', genre: 'Glisser-associer', resume: 'Une figure, une mesure ou « supplémentaire de 120° » : accroche les dominos qui donnent la même mesure.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les bannières', genre: 'Glisser-déposer', resume: 'Angle rouge, angle bleu : glisse chaque blason sous la bannière alternes-internes, correspondants ou opposés.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du dragon', genre: 'Jeu de tir', resume: 'Regarde la figure, puis tire à l’arbalète sur la bulle de feu qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'pontlevis', type: 'pontlevis', groupe: 'B', nom: 'Le pont-levis', genre: 'Partie I', resume: 'Angle droit ou angle plat ? Tape vite la mesure manquante pour abaisser le pont du château.' },
              { id: 'epees', type: 'epees', groupe: 'B', nom: 'Le duel des épées', genre: 'Partie I', resume: 'Deux épées se croisent, un seul angle est connu : pose la bonne mesure sur les trois autres.' },
              { id: 'trebuchet', type: 'trebuchet', groupe: 'B', nom: 'Le tir au trébuchet', genre: 'Partie II', resume: 'Vise l’angle alterne-interne, correspondant ou opposé par le sommet à l’angle rouge, avant la fin du temps.' },
              { id: 'messager', type: 'messager', groupe: 'B', nom: 'Le parchemin du roi', genre: 'Partie II', resume: 'Complète la démonstration : choisis la bonne raison, puis la mesure de l’angle cherché.' },
              { id: 'macon', type: 'macon', groupe: 'B', nom: 'Le maître maçon', genre: 'Partie II', resume: 'Parallèles ou pas ? Contrôle les remparts, puis fais-les tourner jusqu’à ce que les angles le prouvent.' }
            ]
          }),
          ch(10, 'Calculer avec des fractions', {
            theme: 'orchestre',
            univers: 'Le Grand Orchestre des fractions',
            accroche: 'Blanche, noire, croche : pour jouer juste, additionne les fractions. Accorde les violons, compose tes mesures, et en scène !',
            cours: {
              titre: 'Chapitre 10 · Calculer avec des fractions',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/12sylPyJqRBPaD68Yk0F3aH_iQjarx6-k/view'
            },
            /* Vidéos de la chaîne « Maths en Jeux » : le pictogramme vient de img/videos/<niveau>.png */
            videos: [{ titre: 'Additionner des fractions', resume: 'La méthode expliquée pas à pas en moins de 2 minutes.', url: 'https://youtu.be/4YvAlKH_yVo' }],
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Même dénominateur', genre: 'Partie I', resume: 'Additionner et soustraire les numérateurs, garder le dénominateur, puis simplifier quand c’est possible.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Dénominateurs différents', genre: 'Partie II', resume: 'Chercher un dénominateur commun, transformer les fractions, puis calculer : 1/2 + 1/3, 2 − 5/7…' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Résoudre des problèmes', genre: 'Partie III', resume: 'Le budget de Léna, le collège, le réservoir, la partition : quelle part reste-t-il, et combien cela fait-il ?' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du soliste', genre: 'Glisser-associer', resume: 'Un calcul d’un côté, un résultat de l’autre : accroche à chaque somme ou différence le domino qui donne sa valeur.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les pupitres', genre: 'Glisser-déposer', resume: 'La somme est-elle plus petite que 1, égale à 1 ou plus grande que 1 ? Pose chaque partition sur le bon pupitre.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de la trompette', genre: 'Jeu de tir', resume: 'Un calcul s’affiche : vise avec la trompette la bulle qui porte le bon résultat avant qu’elle s’envole.' },
              { id: 'faussenote', type: 'or-faussenote', groupe: 'B', nom: 'La fausse note', genre: 'Jeu de rapidité', resume: 'Le chef lit une égalité : juste ou fausse note ? Gare aux dénominateurs additionnés !' },
              { id: 'accord', type: 'or-accord', groupe: 'B', nom: 'Accorder les violons', genre: 'Partie II', resume: 'Tourne les chevilles jusqu’à un dénominateur commun : les cordes sonnent juste, et tu peux calculer.' },
              { id: 'mesure', type: 'or-mesure', groupe: 'B', nom: 'Compose ta mesure', genre: 'Notes et fractions', resume: 'Blanche 1/2, noire 1/4, croche 1/8 : ajoute les notes qui manquent pour compléter la mesure, puis écoute-la.' },
              { id: 'pyramide', type: 'or-pyramide', groupe: 'B', nom: 'Les gradins de l’orchestre', genre: 'Additionner, soustraire', resume: 'Chaque case est la somme des deux cases du dessous : place les fractions manquantes sur les gradins.' },
              { id: 'billets', type: 'or-billets', groupe: 'B', nom: 'La billetterie du concert', genre: 'Partie III', resume: 'Abonnés, familles, élèves : trouve la part de places qui reste, puis le nombre de places.' }
            ]
          }),
          ch(11, 'Étudier des situations de proportionnalité', {
            theme: 'grandprix',
            univers: 'Le Grand Prix des proportions',
            accroche: 'Deux fois plus de tours, deux fois plus de carburant : fais le plein et file vers la victoire !',
            cours: {
              titre: 'Chapitre 11 · Étudier des situations de proportionnalité',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1SF-ew-fMVkoxVvZ7CBfi20vMGup0mhze/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Reconnaître la proportionnalité', genre: 'Partie I', resume: 'Définition, coefficient, quotients égaux ou pas : ce tableau est-il proportionnel ?' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Quatrième proportionnelle', genre: 'Partie II', resume: 'Multiplier une colonne, en additionner deux ou passer par l’unité pour trouver la valeur manquante.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Pourcentages', genre: 'Partie III', resume: '50 %, 25 %, 10 % de tête, les soldes et les spectateurs des tribunes.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Échelles', genre: 'Partie IV', resume: 'Du plan à la réalité et retour, en mètres ou en kilomètres. Et si on cherchait l’échelle ?' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Graphiques', genre: 'Partie V', resume: 'Des points alignés avec l’origine : reconnaître la proportionnalité et lire sur la droite.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du paddock', genre: 'Glisser-associer', resume: '50 % de 24, une valeur manquante, une distance à l’échelle : accroche à chaque calcul le domino qui donne son résultat.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Le contrôle technique', genre: 'Glisser-déposer', resume: 'Situations, tableaux, graphiques : glisse chaque fiche dans le garage « proportionnel » ou « pas proportionnel ».' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'La station de lavage', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le jet la bulle de savon qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'stand', type: 'gp-stand', groupe: 'B', nom: 'L’arrêt au stand', genre: 'Partie II', resume: 'Combien de litres pour finir la course ? Verse exactement le carburant qu’il faut, ni plus ni moins.' },
              { id: 'turbo', type: 'gp-turbo', groupe: 'B', nom: 'Le turbo des pourcentages', genre: 'Partie III', resume: 'Chaque pourcentage bien calculé donne un coup de turbo : bats la voiture bleue en 60 secondes !' },
              { id: 'boutique', type: 'gp-boutique', groupe: 'B', nom: 'La boutique du circuit', genre: 'Partie III', resume: 'C’est les soldes ! Règle l’étiquette sur le nouveau prix, ou retrouve le pourcentage de réduction.' },
              { id: 'plan', type: 'gp-plan', groupe: 'B', nom: 'Le plan du circuit', genre: 'Partie IV', resume: 'Mesure la ligne droite à la règle et utilise l’échelle : quelle est sa vraie longueur ?' },
              { id: 'telemetrie', type: 'gp-telemetrie', groupe: 'B', nom: 'La télémétrie', genre: 'Partie V', resume: 'Place le bon point sur l’écran : s’il est aligné avec l’origine, la droite se trace.' }
            ]
          }),
          ch(12, 'Utiliser la divisibilité et les nombres premiers', {
            theme: 'detective',
            univers: 'L’Enquête des nombres suspects',
            accroche: 'Des bijoux ont disparu ! Avec l’inspecteur Minuit, suis les nombres à la trace et démasque les premiers.',
            cours: {
              titre: 'Chapitre 12 · Utiliser la divisibilité et les nombres premiers',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1J4NBvueRm9cq39Ws5jfVRgHs9xgE3Gcx/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Multiples et diviseurs', genre: 'Partie I', resume: 'Quotient, reste, multiple ou diviseur, liste des diviseurs : remets de l’ordre dans les preuves.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Critères de divisibilité', genre: 'Partie II', resume: 'Par 2, 3, 5, 9 ou 10 ? Réponds sans poser de division, et retrouve les chiffres effacés.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Nombres premiers', genre: 'Partie III', resume: 'Reconnais les nombres premiers et décompose les autres en produit de facteurs premiers.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du détective', genre: 'Glisser-associer', resume: '47, 6 × 7 + 5, 2 × 2 × 3 : accroche les dominos qui cachent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les boîtes à preuves', genre: 'Glisser-déposer', resume: 'Divisible par 9, par 3 seulement, ou ni l’un ni l’autre ? Additionne les chiffres et range chaque preuve.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du brouillard', genre: 'Jeu de tir', resume: 'Éclaire avec ta lampe la bulle qui porte la bonne réponse avant qu’elle disparaisse dans la nuit.' },
              { id: 'filature', type: 'dt-filature', groupe: 'B', nom: 'La filature', genre: 'Jeu de rapidité', resume: 'Multiple de 7, diviseur de 36, nombre premier… Par quelle porte le voleur est-il passé ? Vite, il s’enfuit !' },
              { id: 'coffrets', type: 'dt-coffrets', groupe: 'B', nom: 'Les perles retrouvées', genre: 'Partie I', resume: 'Range les perles par écrins pleins. Combien d’écrins ? Combien de perles restent ? C’est une division euclidienne.' },
              { id: 'portrait', type: 'dt-portrait', groupe: 'B', nom: 'Le portrait-robot', genre: 'Parties I à III', resume: 'Huit suspects, trois témoins : barre ceux que chaque indice innocente et démasque le coupable.' },
              { id: 'plaques', type: 'dt-plaques', groupe: 'B', nom: 'Les plaques effacées', genre: 'Partie II', resume: 'Un chiffre est caché sous la boue : trouve toutes les possibilités grâce aux critères de divisibilité.' },
              { id: 'tableau', type: 'dt-tableau', groupe: 'B', nom: 'Le tableau d’enquête', genre: 'Partie III', resume: 'Tends les fils rouges d’un nombre à ses diviseurs, jusqu’à ne plus avoir que des nombres premiers.' }
            ]
          }),
          ch(13, 'Découvrir les nombres décimaux relatifs', {
            theme: 'banquise',
            univers: 'La Banquise des relatifs',
            accroche: 'Au-dessus de la mer ou sous la glace ? Avec Flocon, le petit manchot, plonge dans les nombres négatifs !',
            cours: {
              titre: 'Chapitre 13 · Découvrir les nombres décimaux relatifs',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1P0V8uKQBATyHG0tO_QZjr3UPjPF5TFvH/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les nombres relatifs', genre: 'Partie I', resume: 'Signe, distance à zéro, opposé : fais la carte d’identité d’un nombre relatif.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La droite graduée', genre: 'Partie II', resume: 'À gauche ou à droite de zéro ? Lis l’abscisse d’un point, quelle que soit la graduation.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Comparer des relatifs', genre: 'Partie III', resume: '−15 est plus petit que −8 ! Compare, range et encadre des nombres relatifs.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Se repérer dans le plan', genre: 'Partie IV', resume: 'Abscisse puis ordonnée, avec les bons signes : lis des coordonnées et suis les trajets de Flocon.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de glace', genre: 'Glisser-associer', resume: '−3, l’opposé de 3 ou 3 °C sous zéro : accroche les dominos qui désignent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois icebergs', genre: 'Glisser-déposer', resume: 'Au fond de l’eau, juste sous la glace ou à l’air libre ? Glisse chaque glaçon sur le bon iceberg.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du phoque', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec une boule de neige la bulle qui porte la bonne réponse.' },
              { id: 'plongee', type: 'bq-plongee', groupe: 'B', nom: 'La plongée de Flocon', genre: 'Partie I', resume: 'Opposé, distance à zéro, devinettes : place Flocon à la bonne altitude, au-dessus ou au-dessous de la mer.' },
              { id: 'peche', type: 'bq-peche', groupe: 'B', nom: 'La pêche au trou', genre: 'Partie II', resume: 'La banquise est une droite graduée : perce le trou à la bonne abscisse pour attraper le poisson.' },
              { id: 'froid', type: 'bq-froid', groupe: 'B', nom: 'Alerte au blizzard', genre: 'Partie III', resume: 'Où fait-il le plus froid ? Compare les températures des stations polaires, en 60 secondes.' },
              { id: 'escalier', type: 'bq-escalier', groupe: 'B', nom: 'L’escalier de glace', genre: 'Partie III', resume: 'Touche les blocs dans l’ordre croissant ou décroissant pour construire l’escalier de Flocon.' },
              { id: 'sonar', type: 'bq-sonar', groupe: 'B', nom: 'Le sonar du sous-marin', genre: 'Partie IV', resume: 'Bip… bip… Repère les échos grâce à leurs coordonnées, dans les quatre coins de l’écran.' }
            ]
          }),
          ch(14, "Représenter l'espace", {
            theme: 'batisseurs',
            univers: 'Le Chantier des solides',
            accroche: 'Avec Rabot, le chien charpentier, reconnais les solides, dessine leurs plans en perspective et découpe leurs patrons.',
            cours: {
              titre: "Chapitre 14 · Représenter l'espace",
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1i-O-4Xq8QLGPrP1q3S_QOiqloIBbeHa2/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les solides usuels', genre: 'Partie I', resume: 'Pavé droit, cube, prisme droit ou cylindre ? Nomme-les et compte leurs faces, arêtes et sommets.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La perspective cavalière', genre: 'Partie II', resume: 'Vraie grandeur, fuyantes, pointillés : retrouve les règles du dessin et les arêtes cachées.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Patrons', genre: 'Partie III', resume: 'Reconnais les vrais patrons, retrouve les faces opposées et calcule les dimensions.' },
              { id: 'pinceau', type: 'bt-pinceau', groupe: 'B', nom: 'Le pinceau de Rabot', genre: 'Partie I', resume: 'Tourne le solide, peins ses sommets, ses arêtes ou ses faces, puis donne leur nombre.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos du chantier', genre: 'Glisser-associer', resume: 'Un dessin, un nom, un nombre de faces, un patron : accroche les dominos du même solide.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les palettes à solides', genre: 'Glisser-déposer', resume: 'Pavé droit, autre prisme, cylindre ou autre solide ? Range la livraison sur les bonnes palettes.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de peinture', genre: 'Jeu de tir', resume: 'Vise la bulle qui porte la bonne réponse avant qu’elle s’envole au-dessus du chantier.' },
              { id: 'plieuse', type: 'bt-plieuse', groupe: 'B', nom: 'La plieuse de carton', genre: 'Jeu de rapidité', resume: 'Patron du cube ou pas ? Réponds vite, puis regarde la machine plier le carton.' },
              { id: 'de', type: 'bt-de', groupe: 'B', nom: 'Le dé géant', genre: 'Partie III', resume: 'Place les nombres sur le patron du dé : les faces opposées doivent faire 7.' },
              { id: 'dessin', type: 'bt-dessin', groupe: 'B', nom: 'La table à dessin', genre: 'Partie II', resume: 'Termine le dessin en perspective cavalière, avec les arêtes cachées en pointillés.' },
              { id: 'blocs', type: 'bt-parpaings', groupe: 'B', nom: 'Les blocs empilés', genre: 'Parties I et II', resume: 'Compte tous les blocs de la livraison, même ceux qu’on ne voit pas.' },
              { id: 'toles', type: 'bt-toles', groupe: 'B', nom: 'La découpe des tôles', genre: 'Partie III', resume: 'Trouve les longueurs qui manquent sur le patron d’un pavé, d’un prisme ou d’un cylindre.' }
            ]
          }),
          ch(15, 'Calculer des volumes', {
            calculatrice: true,
            theme: 'labo',
            univers: 'Le Labo de Litron',
            accroche: 'Verse, dose, fais pousser des cristaux… et surtout, ne fais rien déborder ! Litron la goutte d’eau t’attend au labo.',
            cours: {
              titre: 'Chapitre 15 · Calculer des volumes',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1Y6NgjbqzVqkXi9QZXf0L80xfRls04CRA/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Unités de volume', genre: 'Partie I', resume: 'm³, dm³, cm³, mm³, litres et millilitres : passe d’une unité à l’autre sans perdre un zéro.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Pavé droit et cube', genre: 'Partie II', resume: 'Compte les petits cubes, applique L × ℓ × h, retrouve une hauteur et remplis la piscine.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Prisme droit', genre: 'Partie III', resume: 'Aire de la base, puis volume : triangle, parallélogramme, part de gâteau et tente.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Cylindre', genre: 'Partie IV', resume: 'π × r × r × h : valeur exacte, valeur approchée, et le piège du diamètre.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du labo', genre: 'Glisser-associer', resume: 'Un pavé, des cm³, des mL ou des litres : accroche à chaque pavé le domino qui donne son volume.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les étagères du labo', genre: 'Glisser-déposer', resume: 'Moins de 1 litre, 1 litre pile ou plus de 1 litre ? Range chaque volume sur la bonne étagère.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du ballon', genre: 'Jeu de tir', resume: 'Ça bouillonne ! Vise avec le compte-gouttes la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'deborde', type: 'lv-deborde', groupe: 'B', nom: 'Ça déborde ?', genre: 'Jeu de rapidité', resume: 'Un liquide, un récipient : ça rentre ou ça déborde ? Calcule le volume et décide vite.' },
              { id: 'reglette', type: 'lv-reglette', groupe: 'B', nom: 'La réglette à unités', genre: 'Partie I', resume: 'Fais glisser les chiffres dans le tableau de conversion, puis lis le nombre dans la nouvelle unité.' },
              { id: 'cristal', type: 'lv-cristal', groupe: 'B', nom: 'Le cristal sur mesure', genre: 'Partie II', resume: 'Règle la longueur, la largeur et la hauteur pour faire pousser un cristal du volume commandé.' },
              { id: 'presse', type: 'lv-presse', groupe: 'B', nom: 'La presse à prismes', genre: 'Partie III', resume: 'Calcule l’aire du trou et regarde le prisme sortir de la presse. Quel est son volume ?' },
              { id: 'niveau', type: 'lv-niveau', groupe: 'B', nom: 'Jusqu’où monte le liquide ?', genre: 'Parties II et IV', resume: 'On verse 36π cm³ dans l’éprouvette : touche la graduation où le liquide va s’arrêter.' }
            ]
          }),
          ch(16, 'Additionner et soustraire les nombres relatifs', {
            theme: 'jetons',
            univers: 'L’Arcade Plus ou Moins',
            accroche: 'Un jeton + et un jeton − s’annulent ! Avec Cubo l’ours, additionne, soustrais et fais exploser les scores, même en dessous de zéro.',
            cours: {
              titre: 'Chapitre 16 · Additionner et soustraire les nombres relatifs',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1H4HM6rbpqYXOukb3iPYKksqQkvYmJ5gP/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Additionner deux relatifs', genre: 'Partie I', resume: 'Même signe ou signes contraires ? Applique la bonne règle : comptes, températures et scores.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Soustraire un relatif', genre: 'Partie II', resume: 'Soustraire, c’est ajouter l’opposé : transforme, calcule et trouve des écarts de température.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les sommes algébriques', genre: 'Partie III', resume: 'Supprime les parenthèses, regroupe les positifs et les négatifs, puis calcule.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'La distance entre deux points', genre: 'Partie IV', resume: 'Le plus grand moins le plus petit : droite graduée, frise historique, plongeur et goéland.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos plus ou moins', genre: 'Glisser-associer', resume: '(−4) + (+10), (+2) − (−4) ou des jetons : accroche à chaque calcul le domino qui donne son résultat.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois bornes', genre: 'Glisser-déposer', resume: 'Négatif, nul ou positif ? Devine le signe du résultat et glisse le ticket dans la bonne borne.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles pixels', genre: 'Jeu de tir', resume: 'Un calcul s’affiche : vise avec le joystick la bulle qui porte le bon résultat.' },
              { id: 'choc', type: 'jt-choc', groupe: 'B', nom: 'Le choc des jetons', genre: 'Partie I', resume: 'Les jetons + et − s’annulent deux par deux : prévois ce qui restera, même derrière le rideau.' },
              { id: 'inverseur', type: 'jt-inverseur', groupe: 'B', nom: 'L’inverseur', genre: 'Partie II', resume: 'Frappe vite l’addition égale à la soustraction affichée, puis son résultat, en 60 secondes.' },
              { id: 'ascenseur', type: 'jt-ascenseur', groupe: 'B', nom: 'L’ascenseur de la tour', genre: 'Partie III', resume: 'Étage 2, +5, −9, +3 : à quel étage l’ascenseur va-t-il s’arrêter ? Gare aux sous-sols !' },
              { id: 'carre', type: 'jt-carre', groupe: 'B', nom: 'Le carré magique', genre: 'Parties I et II', resume: 'Chaque ligne, colonne et diagonale a la même somme : retrouve les nombres effacés.' },
              { id: 'pont', type: 'jt-pont', groupe: 'B', nom: 'Le pont de pixels', genre: 'Partie IV', resume: 'Calcule la distance entre A et B et construis un pont de la bonne longueur. Trop court : plouf !' }
            ]
          }),
          ch(17, 'Connaître le parallélogramme', {
            theme: 'station',
            univers: 'La Station Parallélia',
            accroche: 'Loin au-dessus de la Terre, une station déplie ses panneaux solaires en forme de parallélogrammes. Avec Orbi, répare, arrime et fais tourner la station !',
            cours: {
              titre: 'Chapitre 17 · Connaître le parallélogramme',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1sFxrBZo1EBcTWKnsQuhKbDw8Ows44RaI/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le vocabulaire', genre: 'Partie I', resume: 'Côtés opposés, diagonales, centre : parle du parallélogramme avec les bons mots.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les propriétés', genre: 'Partie II', resume: 'Diagonales, côtés, angles : trouve les mesures sans règle ni rapporteur.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Rectangle, losange, carré', genre: 'Partie III', resume: 'Un indice sur les diagonales ou les côtés, et tu trouves le nom le plus précis.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Construire', genre: 'Partie IV', resume: 'Compas, diagonales ou équerre : où placer le quatrième sommet ?' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'L’aire', genre: 'Partie V', resume: 'Base × hauteur : choisis les bonnes longueurs et calcule de tête.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les sas de la station', genre: 'Glisser-déposer', resume: 'Parallélogramme, rectangle, losange ou carré ? Glisse chaque module dans le bon sas.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles d’apesanteur', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise la bulle d’eau qui porte la bonne réponse.' },
              { id: 'scan', type: 'sp-scan', groupe: 'B', nom: 'Le scanner d’épaves', genre: 'Partie I', resume: 'Quatre débris sur le quadrillage, un seul parallélogramme : repère-le en 60 secondes chrono.' },
              { id: 'demitour', type: 'sp-demitour', groupe: 'B', nom: 'Le demi-tour en orbite', genre: 'Partie II', resume: 'La station tourne autour de son centre : où vont arriver ses côtés, ses angles, ses sommets ?' },
              { id: 'plan', type: 'sp-plan', groupe: 'B', nom: 'Le plan effacé', genre: 'Glisser-associer', resume: 'Une tempête solaire a effacé des mesures : replace les étiquettes grâce aux propriétés.' },
              { id: 'panneau', type: 'sp-panneau', groupe: 'B', nom: 'Les panneaux à déplier', genre: 'Parties II et III', resume: 'Règle l’angle et la longueur du panneau articulé pour obtenir la forme demandée.' },
              { id: 'module', type: 'sp-module', groupe: 'B', nom: 'L’arrimage du quatrième module', genre: 'Partie IV', resume: 'Trois modules sont en place : où arrimer le quatrième pour former un parallélogramme ?' },
              { id: 'voile', type: 'sp-voile', groupe: 'B', nom: 'La voile solaire', genre: 'Partie V', resume: 'Trouve la hauteur, calcule l’aire, et regarde la voile se changer en rectangle.' }
            ]
          }),
          ch(18, "S'initier aux probabilités", {
            theme: 'oeufs',
            univers: 'Le Parc des œufs mystères',
            accroche: 'Rouge, bleu ou vert : quel œuf va éclore ? Avec Coquille le bébé tricératops, mesure tes chances et apprivoise le hasard.',
            cours: {
              titre: 'Chapitre 18 · S’initier aux probabilités',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1l4Kd2PVFbICdTUreAUlNvmIhHAcP7TiO/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le vocabulaire du hasard', genre: 'Partie I', resume: 'Expérience aléatoire, issues, événement : trouve les issues favorables et les bons mots.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'L’échelle des probabilités', genre: 'Partie II', resume: 'De 0 à 1, de l’impossible au certain : fractions, nombres décimaux et pourcentages.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Calculer une probabilité', genre: 'Partie III', resume: 'Nids, roues, dés et lettres : compte les issues favorables et pense à l’événement contraire.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Fréquence et probabilité', genre: 'Partie IV', resume: 'Pièce lancée 1 000 fois, dé de Jules : compare la fréquence observée et la probabilité.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les cinq nids', genre: 'Glisser-déposer', resume: 'Impossible, peu probable, une chance sur deux, très probable ou certain ? Range chaque fiche.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du volcan', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec ton lance-baies la bulle qui porte la bonne réponse.' },
              { id: 'couveuse', type: 'ov-incubateur', groupe: 'B', nom: 'La couveuse', genre: 'Partie I', resume: 'Réchauffe toutes les issues favorables et fais éclore les œufs, en 60 secondes.' },
              { id: 'balade', type: 'ov-balade', groupe: 'B', nom: 'La balade de 0 à 1', genre: 'Partie II', resume: 'Le sentier va de l’impossible au certain : envoie Coquille sur la bonne graduation.' },
              { id: 'coquilles', type: 'ov-coquilles', groupe: 'B', nom: 'Les coquilles cassées', genre: 'Glisser-associer', resume: '1/4, 0,25 ou 25 % ? Recolle les deux moitiés qui portent la même probabilité.' },
              { id: 'roue', type: 'ov-roue', groupe: 'B', nom: 'La roue de la gardienne', genre: 'Partie III', resume: 'Peins les secteurs pour obtenir la probabilité commandée, puis lance la roue.' },
              { id: 'os', type: 'ov-os', groupe: 'B', nom: 'L’os cassé', genre: 'Partie III', resume: 'Un os entier mesure 1 : trouve vite le morceau de l’événement contraire.' },
              { id: 'nid', type: 'ov-pondeuse', groupe: 'B', nom: 'Le nid mystère', genre: 'Partie IV', resume: 'Observe 10, 100, 1 000 œufs : la fréquence te dira de quel nid ils viennent.' }
            ]
          })
        ]
      },
      {
        /* Progression de 4e : dossiers « Chapitre N - … » du Drive « Mes cours de collège / 4e » */
        id: '4e', nom: '4e', couleur: 'linear-gradient(135deg,#7b5cff,#4b33c9)', ouvert: true,
        escapes: [
          {
            titre: 'Deux lampes au centre de la Terre', periode: 'Période 1', url: 'escape/4e-p1/index.html', img: 'img/escape/4e-p1.jpg',
            resume: 'Un éboulement sépare Zoé la gecko et Otto le tatou, chacun d’un côté d’un mur de roche. Passe la lampe de l’un à l’autre : ce que l’un découvre débloque l’autre. Galeries, géode, champignons géants, mer souterraine… descendez ensemble jusqu’au centre de la Terre, puis ressortez par un volcan !',
            chapitres: { 1: 'signe d’un produit, multiplier, diviser, enchaîner les calculs', 2: 'nombres premiers, décomposition, diviseurs communs', 3: 'carrés parfaits, encadrer et calculer des racines carrées', 4: 'calculer une longueur, réciproque de Pythagore' }
          }
        ],
        chapitres: [
          ch(1, 'Nombres relatifs', {
            theme: 'abysses',
            univers: 'Le Sous-marin des abysses',
            accroche: 'Moins par moins donne plus ? Embarque avec Lumo la baudroie : multiplie, divise et enchaîne les calculs jusqu’au fond de l’océan.',
            cours: {
              titre: 'Chapitre 1 · Nombres relatifs',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1l128Qe9y-CHCKJg69CVD1tOWWtTbgdrM/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Additionner et soustraire', genre: 'Partie I', resume: 'Les rappels de 5e : jetons, dette effacée et sommes à regrouper.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Multiplier', genre: 'Partie II', resume: 'Applique la règle des signes, même avec trois, quatre ou trente facteurs.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Diviser', genre: 'Partie III', resume: 'Quotients, fractions et facteurs manquants : la règle des signes est la même.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Enchaîner les opérations', genre: 'Partie IV', resume: 'Parenthèses, × et ÷, puis + et − : respecte les priorités et méfie-toi des carrés.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois bathyscaphes', genre: 'Glisser-déposer', resume: 'Même signe ou signes contraires ? Glisse chaque produit ou quotient vers son résultat.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du scaphandrier', genre: 'Jeu de tir', resume: 'Un calcul s’affiche : vise avec le projecteur la bulle qui porte la bonne réponse.' },
              { id: 'plongee', type: 'aby-plongee', groupe: 'B', nom: 'Le sous-marin volant', genre: 'Partie II', resume: 'Il descend de 15 m par minute : où était-il il y a 4 minutes ? Surprise au-dessus de l’eau !' },
              { id: 'lanterne', type: 'aby-lanterne', groupe: 'B', nom: 'La lanterne de Lumo', genre: 'Partie II', resume: 'Chaque facteur négatif allume ou éteint la lanterne : trouve vite le signe du produit, en 60 secondes.' },
              { id: 'pyramide', type: 'aby-pyramide', groupe: 'B', nom: 'La pyramide engloutie', genre: 'Parties II et III', resume: 'Chaque brique est le produit des deux du dessous : retrouve celles que l’océan a emportées.' },
              { id: 'coffre', type: 'aby-coffre', groupe: 'B', nom: 'Le coffre de l’épave', genre: 'Partie III', resume: '(−8) × ? = 40 : règle le signe et le nombre manquant pour ouvrir le coffre.' },
              { id: 'machines', type: 'aby-machines', groupe: 'B', nom: 'La salle des machines', genre: 'Partie IV', resume: 'Touche l’opération à faire en premier et réduis le calcul, étape par étape.' },
              { id: 'journal', type: 'aby-journal', groupe: 'B', nom: 'Le journal de bord', genre: 'Partie IV', resume: 'Le capitaine Poulpe s’est trompé quelque part : trouve la première ligne fausse.' }
            ]
          }),
          ch(2, 'Arithmétique et nombres premiers', {
            theme: 'bonbons',
            univers: 'La Fabrique de bonbons',
            accroche: 'Tapis roulant, moules et brochettes : avec Praline le hamster, casse les nombres en facteurs premiers et partage tout sans reste.',
            cours: {
              titre: 'Chapitre 2 · Arithmétique et nombres premiers',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1ElT7XU01-KpVhoOSDgoFVvtkBm2DLihk/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Multiples et diviseurs', genre: 'Partie I', resume: 'Rangées complètes, liste des diviseurs et critères de divisibilité.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Nombres premiers', genre: 'Partie II', resume: 'Exactement deux diviseurs : démasque les nombres premiers, leurs jumeaux et les faux amis.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Décomposer', genre: 'Partie III', resume: 'Casse les nombres en facteurs premiers et lis une décomposition sans rien calculer.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Utiliser les décompositions', genre: 'Partie IV', resume: 'Fractions irréductibles, sachets identiques et phares : cherche les facteurs communs.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Le contrôle des étiquettes', genre: 'Glisser-déposer', resume: 'Bien emballé, à recasser ou recette ratée ? Vérifie chaque décomposition.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de chewing-gum', genre: 'Jeu de tir', resume: 'Une question s’affiche : éclate la bulle qui porte la bonne réponse.' },
              { id: 'tapis', type: 'bb-tapis', groupe: 'B', nom: 'Le tapis d’emballage', genre: 'Partie I', resume: 'Boîtes de 3, de 5 ou de 9 ? Emballe chaque lot sans reste avant le bout du tapis.' },
              { id: 'moule', type: 'bb-moule', groupe: 'B', nom: 'Le moule à chocolat', genre: 'Parties I et II', resume: 'Moule toutes les tablettes possibles : s’il n’y en a qu’une, le nombre est premier.' },
              { id: 'goldbach', type: 'bb-goldbach', groupe: 'B', nom: 'Le distributeur de Goldbach', genre: 'Partie II', resume: 'Trouve deux nombres premiers qui donnent la somme affichée. Gare aux intrus !' },
              { id: 'brochette', type: 'bb-brochette', groupe: 'B', nom: 'La brochette de bonbons', genre: 'Partie III', resume: 'Décroche les facteurs qui donnent 14, 15 ou 28… ou annonce que c’est impossible.' },
              { id: 'presse', type: 'bb-presse', groupe: 'B', nom: 'La presse à fractions', genre: 'Partie IV', resume: 'Divise en haut et en bas jusqu’à obtenir une fraction irréductible.' },
              { id: 'nougat', type: 'bb-nougat', groupe: 'B', nom: 'Le nougat sans chute', genre: 'Partie IV', resume: 'Découpe la plaque en carrés identiques, les plus grands possibles.' }
            ]
          }),
          ch(3, 'Racine carrée', {
            theme: 'foret',
            univers: 'La Forêt des racines magiques',
            accroche: 'Sous la mousse, chaque racine cache un nombre. Avec Radix le gnome, plante des carrés parfaits et fais pousser les racines au bon endroit !',
            cours: {
              titre: 'Chapitre 3 · Racine carrée',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1eVXcNhYgIsXo8n10uK1TXO41xxi3g8ny/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Carrés parfaits', genre: 'Partie I', resume: '7², 0,3², (−9)² : calcule des carrés et reconnais les carrés parfaits.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La racine carrée', genre: 'Partie II', resume: 'Calcule, encadre entre deux entiers, choisis entre valeur exacte et valeur approchée.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Racine carrée et géométrie', genre: 'Partie III', resume: 'De l’aire au côté ou au rayon : clairières, clôtures et agrandissements.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois souches', genre: 'Glisser-déposer', resume: 'Un nombre entier, pas un entier, ou une racine qui n’existe pas ? Range chaque feuille.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de mousse', genre: 'Glisser-associer', resume: '√25, 5 ou 10 ÷ 2 : accroche les écritures d’un même nombre.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles des lucioles', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec ton lance-glands la bulle qui porte la bonne réponse.' },
              { id: 'tapis', type: 'rm-tapis', groupe: 'B', nom: 'Le tapis de champignons', genre: 'Partie I', resume: '27 champignons : quel est le plus grand carré à planter, et combien en reste-t-il ?' },
              { id: 'pousse', type: 'rm-pousse', groupe: 'B', nom: 'La racine qui pousse', genre: 'Partie II', resume: '√30 pousse sous la terre : dans quel terrier, entre quels entiers, va-t-elle arriver ?' },
              { id: 'lanternes', type: 'rm-lanternes', groupe: 'B', nom: 'Les lanternes des lucioles', genre: 'Partie II', resume: 'Trop petit ou trop grand ? Allume 4 lanternes au plus pour coincer √2 entre deux dixièmes.' },
              { id: 'hibou', type: 'rm-hibou', groupe: 'B', nom: 'Les énigmes du hibou', genre: 'Vrai ou faux', resume: '√16 = 8 ? √9 + √16 = √25 ? Déjoue les pièges du hibou en 60 secondes.' },
              { id: 'clairiere', type: 'rm-clairiere', groupe: 'B', nom: 'La clairière des gnomes', genre: 'Partie III', resume: 'Côté, barrière, agrandissement : trouve la bonne longueur à partir de l’aire.' }
            ]
          }),
          ch(4, 'Théorème de Pythagore', {
            calculatrice: true,   // cachée dans les jeux chronométrés
            theme: 'grece',
            univers: 'Les Bâtisseurs de Samos',
            accroche: 'Sur l’île de Pythagore, un temple sort de terre. Corde à nœuds, échelles et mosaïques : avec Hypo la chèvre, trouve l’hypoténuse et trace des angles parfaitement droits !',
            cours: {
              titre: 'Chapitre 4 · Théorème de Pythagore',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1kj-3WIDCvUJGKi3S_oFGpzWQtn3Ufgu1/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le théorème', genre: 'Partie I', resume: 'Repère l’hypoténuse, écris l’égalité de Pythagore et comprends le puzzle des carrés.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Calculer une longueur', genre: 'Partie II', resume: 'Ajouter ou soustraire les carrés ? Échelle, raccourci, ficelle : calcule la longueur qui manque.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Rectangle ou non ?', genre: 'Partie III', resume: 'Réciproque ou contraposée : prouve qu’un triangle est rectangle, ou qu’il ne l’est pas.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois jarres', genre: 'Glisser-déposer', resume: 'Théorème, réciproque ou contraposée ? Glisse chaque tablette dans la bonne jarre.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de la mer Égée', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec la corne la bulle qui porte la bonne réponse.' },
              { id: 'fronde', type: 'gr-fronde', groupe: 'B', nom: 'La fronde de l’hypoténuse', genre: 'Partie I', resume: 'Touche l’hypoténuse de chaque triangle rectangle avec ta pierre, en 60 secondes chrono.' },
              { id: 'mosaique', type: 'gr-mosaique', groupe: 'B', nom: 'La mosaïque des trois carrés', genre: 'Parties I et II', resume: 'Un carré sur chaque côté du triangle : trouve l’aire qui manque, puis la longueur du côté.' },
              { id: 'echelle', type: 'gr-echelle', groupe: 'B', nom: 'Les défis du chantier', genre: 'Partie II', resume: 'Échelle, mât, rampe, raccourci : choisis la bonne égalité, puis calcule la longueur.' },
              { id: 'escargot', type: 'gr-escargot', groupe: 'B', nom: 'L’escargot de Pythagore', genre: 'Partie II', resume: '√2, √3, 2, √5… : fais grandir la coquille, un triangle rectangle à la fois.' },
              { id: 'corde', type: 'gr-corde', groupe: 'B', nom: 'La corde des bâtisseurs', genre: 'Partie III', resume: 'Partage les nœuds de la corde entre les côtés pour obtenir un angle droit, sans équerre.' },
              { id: 'parchemin', type: 'gr-parchemin', groupe: 'B', nom: 'Le parchemin de la preuve', genre: 'Glisser-associer', resume: 'Rédige la démonstration ligne par ligne : ce triangle est-il vraiment rectangle ?' }
            ]
          }),
          ch(5, 'Fractions', {
            theme: 'pizzeria',
            univers: 'La Pizzeria de Calzone',
            accroche: 'Couper, partager, retourner, livrer : dans la pizzeria de Calzone le chat, les fractions se dégustent. Enfile ton tablier et passe en cuisine !',
            cours: {
              titre: 'Chapitre 5 · Fractions',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1CAOHku2jXPTJ2QRSN8_c2wWeodZg5SRr/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Nombres rationnels', genre: 'Partie I', resume: 'Le signe d’un quotient, les quotients égaux, et la comparaison de deux nombres, même négatifs.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Additionner, soustraire', genre: 'Partie II', resume: 'Même dénominateur d’abord ! Puis on ajoute ou on soustrait les numérateurs.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Multiplier', genre: 'Partie III', resume: 'La part de la part, la fraction d’une quantité, et l’art de simplifier avant de calculer.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Diviser', genre: 'Partie IV', resume: 'Inverse ou opposé ? Diviser, c’est multiplier par l’inverse.' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Enchaîner les opérations', genre: 'Partie V', resume: 'Priorités, « reste du reste », bouteilles et robinets : résous des problèmes.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du menu', genre: 'Glisser-associer', resume: '−3/4, 3/(−4), −6/8 ou −0,75 : un même nombre a plusieurs écritures. Attention aux signes !' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Du congélateur au four', genre: 'Glisser-déposer', resume: 'Compare chaque nombre à −1, à 0 et à 1, puis range-le au bon endroit de la cuisine.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de sauce tomate', genre: 'Jeu de tir', resume: 'La sauce bout ! Lance une olive sur la bulle qui porte la bonne réponse.' },
              { id: 'scooter', type: 'pz-scooter', groupe: 'B', nom: 'La livraison à scooter', genre: 'Partie II', resume: 'Avance ou recule sur l’avenue graduée : à quelle adresse arrive la pizza ?' },
              { id: 'taglio', type: 'pz-taglio', groupe: 'B', nom: 'La pizza al taglio', genre: 'Partie III', resume: 'Les 2/3 des 4/5 d’une pizza ? Coupe, sers et trouve la fraction de la pizza entière.' },
              { id: 'lancer', type: 'pz-lancer', groupe: 'B', nom: 'Le lancer de pizza', genre: 'Partie IV', resume: 'Hop ! La pizza se retourne et la fraction devient son inverse : change la division en multiplication.' },
              { id: 'tickets', type: 'pz-tickets', groupe: 'B', nom: 'Les tickets jumeaux', genre: 'Partie IV', resume: 'Inverses, opposés, ou ni l’un ni l’autre ? Tamponne le plus de paires possible en 60 secondes.' },
              { id: 'commande', type: 'pz-commande', groupe: 'B', nom: 'Le bon de commande', genre: 'Partie V', resume: 'Deux opérations, une seule à faire en premier : touche-la et déroule le calcul.' }
            ]
          }),
          ch(6, 'Proportionnalité et fonctions', {
            theme: 'montgolfieres',
            univers: 'Le Grand Envol des montgolfières',
            accroche: 'Montauciel le mouton, le canard et le coq préparent leur vol. Règle le brûleur, lis les altitudes et trace les plans de vol : le festival commence !',
            cours: {
              titre: 'Chapitre 6 · Proportionnalité et fonctions',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1CSovn5a_tR8HJ8pKkJQfN7g0RqJmMQQW/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Calculer', genre: 'Partie I', resume: 'Coefficient, quatrième proportionnelle, pourcentages et échelles : dix calculs à faire de tête.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Proportionnalité et graphiques', genre: 'Partie II', resume: 'Des points alignés avec l’origine ? Reconnais la proportionnalité et lis le coefficient.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'En fonction de', genre: 'Partie III', resume: 'Écris une formule, calcule avec elle, et lis la température d’un four sur un graphique.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois pilotes', genre: 'Glisser-déposer', resume: 'Phrase, tableau, graphique : glisse chaque fiche vers le pilote dont elle décrit la formule.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons de la fête', genre: 'Jeu de tir', resume: 'Une question s’affiche : lance un bouchon sur le ballon qui porte la bonne réponse.' },
              { id: 'bruleur', type: 'mtg-bruleur', groupe: 'B', nom: 'Le brûleur', genre: 'Partie I', resume: 'Combien de minutes de flamme pour atteindre l’anneau ? Trop, et tu passes au-dessus !' },
              { id: 'cible', type: 'mtg-cible', groupe: 'B', nom: 'La cible d’atterrissage', genre: 'Partie I', resume: '12 réussites sur 20 ou 13 sur 25 ? Ramène tout à 100 pour trouver le meilleur équipage.' },
              { id: 'decollage', type: 'mtg-decollage', groupe: 'B', nom: 'Au décollage !', genre: 'Partie II', resume: 'Proportionnel ? Le ballon s’envole. Sinon, il reste au sol. Tu as 60 secondes !' },
              { id: 'formule', type: 'mtg-formule', groupe: 'B', nom: 'L’atelier de couture', genre: 'Partie III', resume: 'Lis l’histoire et couds la bonne formule sur la toile du ballon, étiquette par étiquette.' },
              { id: 'profil', type: 'mtg-profil', groupe: 'B', nom: 'Le carnet de vol', genre: 'Partie III', resume: 'Fais glisser le ballon le long de la courbe : à quel instant est-il à 110 m d’altitude ?' },
              { id: 'trace', type: 'mtg-trace', groupe: 'B', nom: 'Le plan de vol', genre: 'Partie III', resume: 'Une formule, un tableau de valeurs, des points à placer : la courbe du vol se trace sous tes yeux.' }
            ]
          }),
          ch(7, 'Calcul littéral', {
            theme: 'ninja',
            univers: 'Le Dojo des lettres masquées',
            accroche: 'Derrière chaque x se cache un nombre. Développe, factorise et perce les secrets du dojo avec Kata le hibou ninja !',
            cours: {
              titre: 'Chapitre 7 · Calcul littéral',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1m5uG5L994QFnM5bOD1aDFPjzBn8unRwu/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Sommes et produits', genre: 'Partie I', resume: 'Somme ou produit ? Cherche la dernière opération, puis réduis des sommes et des produits.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Développer', genre: 'Partie II', resume: 'Le facteur se distribue à chaque terme, et le signe − change tous les signes de la parenthèse.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Factoriser', genre: 'Partie III', resume: 'Trouve le facteur commun, n’oublie pas le 1, et calcule 37 × 13 + 37 × 87 en un éclair.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Démontrer', genre: 'Partie IV', resume: 'Tour de magie, calendrier, programmes : prouve pour tous les nombres, ou trouve un contre-exemple.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du dojo', genre: 'Glisser-associer', resume: '3(x + 2), 3x + 6 ou 6 + 3x : accroche les dominos qui portent la même expression.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les deux portiques', genre: 'Glisser-déposer', resume: 'Somme ou produit ? Glisse chaque rouleau sous le bon portique.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les lanternes du dojo', genre: 'Jeu de tir', resume: 'Réduis, développe ou factorise de tête, puis lance ton shuriken sur la bonne lanterne.' },
              { id: 'intrus', type: 'nj-intrus', groupe: 'B', nom: 'L’intrus masqué', genre: 'Partie I', resume: 'Trois ninjas portent la même expression, le quatrième ment : démasque-le, en 60 secondes.' },
              { id: 'cibles', type: 'nj-shuriken', groupe: 'B', nom: 'Les deux cibles', genre: 'Partie II', resume: 'Un facteur, deux termes, donc deux cibles : lance les bons produits pour développer.' },
              { id: 'tatamis', type: 'nj-tatamis', groupe: 'B', nom: 'Les tatamis du dojo', genre: 'Partie III', resume: 'Range les tatamis en rectangle sans trou : le nombre de rangées est le facteur commun.' },
              { id: 'planche', type: 'nj-planche', groupe: 'B', nom: 'La planche à casser', genre: 'Partie III', resume: 'Frappe avec le plus grand facteur commun pour casser la planche, puis factorise.' },
              { id: 'maitre', type: 'nj-sensei', groupe: 'B', nom: 'Le tour du maître', genre: 'Partie IV', resume: 'Perce le secret des tours de magie, et départage deux programmes de calcul.' }
            ]
          }),
          ch(8, 'Triangles égaux', {
            theme: 'vitraux',
            univers: 'L’Atelier des vitraux jumeaux',
            accroche: 'Dans l’atelier du maître verrier, chaque pièce cassée doit retrouver sa jumelle. Avec Iris le caméléon, repère les triangles égaux, dicte tes commandes et prouve ce que tu affirmes !',
            cours: {
              titre: 'Chapitre 8 · Triangles égaux',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1Awf4rYSJSeBpexD5-7rq-wGxQZMUauHB/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Des triangles superposables', genre: 'Partie I', resume: 'Triangles égaux, sommets, côtés et angles homologues : qui se place sur qui ?' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les trois cas d’égalité', genre: 'Partie II', resume: 'Trois côtés, un angle entre deux côtés, un côté entre deux angles : reconnais chaque cas.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Démontrer', genre: 'Partie III', resume: 'Rivière, cerf-volant, médiatrice : justifie, puis trouve la longueur ou l’angle qui manque.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les casiers du verrier', genre: 'Glisser-déposer', resume: 'Quel cas d’égalité ? Range chaque paire de verres, et méfie-toi des paires pas sûres.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du souffleur', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise la bulle de verre qui porte la bonne réponse.' },
              { id: 'jumelle', type: 'vx-jumelle', groupe: 'B', nom: 'La pièce jumelle', genre: 'Partie I', resume: 'Tournée, retournée ou plus petite ? Trouve le verre égal au modèle, en 60 secondes chrono.' },
              { id: 'homologue', type: 'vx-homologue', groupe: 'B', nom: 'Qui va sur qui ?', genre: 'Partie I', resume: 'Un côté ou un angle brille : touche son homologue, puis regarde les verres se superposer.' },
              { id: 'etiquettes', type: 'vx-etiquettes', groupe: 'B', nom: 'Les étiquettes de l’atelier', genre: 'Glisser-associer', resume: 'Les étiquettes du second verre sont tombées : raccroche chaque mesure à sa place.' },
              { id: 'message', type: 'vx-message', groupe: 'B', nom: 'Le message de Sam', genre: 'Partie II', resume: 'Trois mesures au téléphone, pas plus : lesquelles dicter pour obtenir un verre égal ?' },
              { id: 'verriere', type: 'vx-verriere', groupe: 'B', nom: 'La verrière à colorier', genre: 'Parties I et II', resume: 'Peins de la même couleur tous les triangles égaux de la verrière.' },
              { id: 'preuve', type: 'vx-preuve', groupe: 'B', nom: 'La vitre de la preuve', genre: 'Partie III', resume: 'Justifie, choisis le cas, conclus : chaque ligne juste allume un carreau.' }
            ]
          }),
          ch(9, 'Statistiques', {
            theme: 'football',
            univers: 'Le FC Médiane',
            accroche: 'Qui doit tirer le penalty ? Qui est pile au milieu ? Rejoins le club de Rebond le kangourou : avec les bonnes statistiques, on gagne des matchs !',
            calculatrice: true,
            cours: {
              titre: 'Chapitre 9 · Statistiques',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1l9j_FPbxcVBN90Nfgh30rQ0aaF6Q6q0o/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Effectifs et fréquences', genre: 'Partie I', resume: 'Buts, tirs, victoires : calcule des fréquences en fraction, en décimal et en pourcentage.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Diagrammes circulaires', genre: 'Partie II', resume: 'De l’angle au pourcentage, et de l’effectif à l’angle : lis et prépare des diagrammes.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Moyenne et médiane', genre: 'Partie III', resume: 'Moyenne pondérée, note manquante, valeur du milieu et stars trop chères.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois vestiaires', genre: 'Glisser-déposer', resume: 'Fréquence, moyenne ou médiane ? Glisse chaque fiche dans le bon vestiaire.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons volants', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le lance-ballons la bulle qui porte la bonne réponse.' },
              { id: 'penalty', type: 'fb-penalty', groupe: 'B', nom: 'Le tireur de penalty', genre: 'Partie I', resume: '3 buts sur 4 tirs ou 8 buts sur 20 ? Envoie vite le joueur le plus efficace, en 60 secondes.' },
              { id: 'var', type: 'fb-var', groupe: 'B', nom: 'L’arbitrage vidéo', genre: 'Partie II', resume: 'Le commentateur dit-il vrai ? Regarde le diagramme, puis valide ou refuse, en 60 secondes.' },
              { id: 'rond', type: 'fb-rond', groupe: 'B', nom: 'Le rond central', genre: 'Partie II', resume: 'Calcule les angles et construis un diagramme circulaire au milieu du terrain.' },
              { id: 'passe', type: 'fb-passe', groupe: 'B', nom: 'L’action collective', genre: 'Partie III', resume: 'Quatre passes pour calculer une moyenne pondérée : la dernière est un tir au but !' },
              { id: 'milieu', type: 'fb-milieu', groupe: 'B', nom: 'Le ballon du milieu', genre: 'Partie III', resume: 'Un ballon par match : compte-les et touche la médiane, dans une colonne ou entre deux.' },
              { id: 'mercato', type: 'fb-mercato', groupe: 'B', nom: 'Le mercato', genre: 'Partie III', resume: 'Compose une équipe dont les prix ont la moyenne et la médiane demandées. Attention aux stars !' }
            ]
          }),
          ch(10, 'Équations du premier degré', {
            theme: 'caravane',
            univers: 'La Caravane des sables',
            accroche: 'Combien pèse une jarre ? Où est la vraie oasis ? Traverse le désert avec Babouche le chameau et démasque l’inconnue x !',
            cours: {
              titre: 'Chapitre 10 · Équations du premier degré',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/16bEmlSGL1vjAOfVoic7QPy0NfEV4n4at/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Tester une solution', genre: 'Partie I', resume: 'Calcule chaque membre séparément : le nombre proposé est-il solution ?' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Résoudre une équation', genre: 'Partie II', resume: 'Une étape, deux étapes, puis l’inconnue des deux côtés : garde toujours l’équilibre.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Mettre un problème en équation', genre: 'Partie III', resume: 'Choisis l’inconnue, traduis, résous et vérifie : prix, âges, périmètres et nombres mystères.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois tentes', genre: 'Glisser-déposer', resume: 'Solution négative, nulle ou positive ? Résous de tête et glisse chaque équation vers sa tente.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de l’oasis', genre: 'Jeu de tir', resume: 'Une question s’affiche : arrose avec la gourde la bulle qui porte la bonne réponse.' },
              { id: 'mirage', type: 'sah-mirage', groupe: 'B', nom: 'Oasis ou mirage ?', genre: 'Partie I', resume: 'Teste vite la valeur affichée : solution, c’est une oasis ; sinon, c’est un mirage. En 60 secondes.' },
              { id: 'chargement', type: 'sah-chargement', groupe: 'B', nom: 'Le chameau bien chargé', genre: 'Partie II', resume: 'Enlève la même chose des deux côtés pour garder l’équilibre et trouve la masse d’une jarre.' },
              { id: 'retour', type: 'sah-retour', groupe: 'B', nom: 'Le chemin du retour', genre: 'Partie II', resume: 'Reviens sur tes pas : chaque opération se défait avec son contraire, jusqu’à la tente x.' },
              { id: 'tapis', type: 'sah-tapis', groupe: 'B', nom: 'Le tapis du marchand', genre: 'Partie II', resume: 'Tisse la résolution ligne après ligne, et méfie-toi de la bande qui contient une erreur.' },
              { id: 'loueur', type: 'sah-loueur', groupe: 'B', nom: 'Les deux loueurs de chameaux', genre: 'Partie III', resume: 'Un prix par jour, ou une somme au départ ? Trouve quand les deux loueurs coûtent le même prix.' },
              { id: 'message', type: 'sah-message', groupe: 'B', nom: 'Le message dans le sable', genre: 'Partie III', resume: 'Écris l’équation du problème avec des pierres gravées, puis résous-la.' }
            ]
          }),
          ch(11, 'Translations et parallélogrammes', {
            theme: 'patinoire',
            univers: 'La Patinoire d’Axel',
            accroche: 'Sur la glace, tout glisse sans tourner ! Avec Axel le gorfou patineur, trouve où s’arrête le palet, règle un ballet synchronisé et pave la patinoire.',
            cours: {
              titre: 'Chapitre 11 · Translations et parallélogrammes',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1AxQEN93tH11jg5NsRIlDb96hZV-R-WA9/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Translation', genre: 'Partie I', resume: 'Direction, sens, longueur : lis une translation sur un quadrillage et trouve des images.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Translation et parallélogramme', genre: 'Partie II', resume: 'Sans quadrillage : parallélogramme, hexagone et compas pour trouver l’image d’un point.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Propriétés de la translation', genre: 'Partie III', resume: 'Longueurs, angles, aires : tout est conservé. Donne les mesures de l’image.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Frises et pavages', genre: 'Partie IV', resume: 'Repère le motif, compte les répétitions et les décalages, découpe à la manière d’Escher.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les casiers du vestiaire', genre: 'Glisser-déposer', resume: 'Glissée, tournée, retournée ou déformée ? Range chaque figure dans le bon casier.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de givre', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec une boule de neige la bulle qui porte la bonne réponse.' },
              { id: 'palet', type: 'pat-palet', groupe: 'B', nom: 'Le tir au palet', genre: 'Partie I', resume: 'Le palet glisse comme la flèche : touche vite l’endroit où il s’arrête, en 60 secondes.' },
              { id: 'figure', type: 'pat-figure', groupe: 'B', nom: 'La figure imposée', genre: 'Partie I', resume: 'Fais glisser le calque, sans le tourner, jusqu’à l’image de la figure.' },
              { id: 'choregraphie', type: 'pat-choregraphie', groupe: 'B', nom: 'La chorégraphie', genre: 'Partie I', resume: 'Trois glissades d’affilée : quelle translation les remplace d’un seul coup ?' },
              { id: 'ballet', type: 'pat-ballet', groupe: 'B', nom: 'Le ballet synchronisé', genre: 'Partie II', resume: 'Deux patineurs, la même glissade : trouve le point d’arrivée grâce aux parallélogrammes.' },
              { id: 'frise', type: 'pat-frise', groupe: 'B', nom: 'La frise de la balustrade', genre: 'Partie IV', resume: 'Règle le rouleau sur le plus petit motif et déroule la même frise que le modèle.' },
              { id: 'plaques', type: 'pat-plaques', groupe: 'B', nom: 'Les plaques de glace', genre: 'Partie IV', resume: 'Une seule plaque peut paver la patinoire, sans trou ni superposition. Laquelle ?' }
            ]
          }),
          ch(12, 'Puissances', {
            theme: 'monstres',
            univers: 'L’Élevage des petits monstres',
            accroche: 'Un monstre, puis 2, puis 4, puis 8… Dans la ferme de Doublon, tout se multiplie ! Dompte les très grands nombres et les tout petits avec les puissances.',
            cours: {
              titre: 'Chapitre 12 · Puissances',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1NaIJI39b4fnNAmNksPF09dtKK5d2tnXg/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Puissances d’un nombre', genre: 'Partie I', resume: 'Exposant, carré, cube, signes et priorités : 3⁴ n’est pas 3 × 4 !' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Puissances de 10', genre: 'Partie II', resume: 'Exposants positifs ou négatifs, virgule qui se déplace, et préfixes du nano au giga.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Notation scientifique', genre: 'Partie III', resume: 'Un seul chiffre non nul avant la virgule : écris, compare et range des planètes et des atomes.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos des monstres', genre: 'Glisser-associer', resume: '10⁻³, 0,001 ou milli : accroche les dominos qui portent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Le pèse-monstre', genre: 'Glisser-déposer', resume: 'Trop gros, trop petit ou parfait ? Trouve les vraies notations scientifiques.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de chewing-gum', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise la bulle qui porte la bonne réponse.' },
              { id: 'clones', type: 'mn-clones', groupe: 'B', nom: 'La nurserie', genre: 'Partie I', resume: 'Combien de petits par monstre, et combien de nuits, pour obtenir exactement 81 monstres ?' },
              { id: 'repas', type: 'mn-repas', groupe: 'B', nom: 'Le goûter de Glouton', genre: 'Partie I', resume: 'Glouton dévore 7 + 2 × 3² bouchée par bouchée : par quelle opération commence-t-il ?' },
              { id: 'humeur', type: 'mn-humeur', groupe: 'B', nom: 'Câlin ou grognon ?', genre: 'Parties I et II', resume: 'Positif, il veut un câlin. Négatif, il grogne ! Trouve vite le signe, en 60 secondes.' },
              { id: 'rayon', type: 'mn-rayon', groupe: 'B', nom: 'Le rayon à grandir', genre: 'Parties II et III', resume: '× 10⁴ ou × 10⁻² ? Fais glisser les chiffres du bon nombre de rangs, et le monstre change de taille.' },
              { id: 'echelle', type: 'mn-echelle', groupe: 'B', nom: 'L’échelle des tailles', genre: 'Glisser-associer', resume: 'De l’atome au Soleil, place chaque objet sur le barreau de sa puissance de 10.' }
            ]
          }),
          ch(13, 'Théorème de Thalès', {
            theme: 'theatre',
            univers: 'Le Théâtre des ombres',
            accroche: 'Une lampe, une marionnette, et l’ombre devient géante ! Avec Pénombre le raton laveur, règle les lumières, redresse les tringles et calcule tout avec Thalès.',
            cours: {
              titre: 'Chapitre 13 · Théorème de Thalès',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1agvqKtujkRd1eSIH-UFOcKvqdKaG7LEu/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le théorème de Thalès', genre: 'Partie I', resume: 'Écris les trois quotients égaux, puis calcule une longueur, ou la hauteur d’un arbre.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Parallèles ou non ?', genre: 'Partie II', resume: 'Compare deux quotients pour prouver que des droites sont parallèles, ou qu’elles ne le sont pas.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Agrandir et réduire', genre: 'Partie III', resume: 'Rapport, longueurs, angles et aires : que devient une figure agrandie ou réduite ?' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les malles des coulisses', genre: 'Glisser-déposer', resume: 'Théorème, réciproque ou conséquence ? Glisse chaque plan dans la bonne malle.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du spectacle', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le projecteur la bulle qui porte la bonne réponse.' },
              { id: 'taille', type: 'om-taille', groupe: 'B', nom: 'L’ombre à la bonne taille', genre: 'Partie I', resume: 'Glisse la marionnette entre la lampe et l’écran : son ombre doit remplir le contour.' },
              { id: 'quotients', type: 'om-quotients', groupe: 'B', nom: 'Les quotients en lumière', genre: 'Partie I', resume: 'Touche sur la figure les segments qui manquent dans l’égalité de Thalès.' },
              { id: 'decors', type: 'om-spectacle', groupe: 'B', nom: 'Les grands décors', genre: 'Partie I', resume: 'Arbre, tyrolienne, étang, échelle : choisis la bonne égalité, puis calcule la longueur.' },
              { id: 'tringle', type: 'om-droite', groupe: 'B', nom: 'La tringle penchée', genre: 'Partie II', resume: 'Parallèle, ou ça penche ? Compare vite les deux quotients, en 60 secondes.' },
              { id: 'atelier', type: 'om-atelier', groupe: 'B', nom: 'L’atelier des marionnettes', genre: 'Glisser-associer', resume: 'Accroche les mesures de la copie agrandie ou réduite. Attention à l’angle et à l’aire !' },
              { id: 'rideau', type: 'om-rideau', groupe: 'B', nom: 'Le rideau partagé', genre: 'Parties I et III', resume: 'Place un anneau aux 2/5 de la tringle sans la mesurer, avec des repères et une parallèle.' }
            ]
          }),
          ch(14, 'Probabilités', {
            theme: 'manoir',
            univers: 'Le Manoir des mille portes',
            accroche: 'Bonbon ou araignée ? Suis Drapo le fantôme dans son manoir pas très effrayant, mesure tes chances et démasque le chat tricheur !',
            cours: {
              titre: 'Chapitre 14 · Probabilités',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1Uua6qwF__Jro3Aq3COsI9L6rlDGmAW8A/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Le vocabulaire du hasard', genre: 'Partie I', resume: 'Issue, événement, contraire, certain, impossible : trouve les bons mots et les bonnes issues.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Calculer une probabilité', genre: 'Partie II', resume: 'Bocaux, cartes, roues, parquet et dés : fraction, décimal ou pourcentage, à toi de calculer.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Fréquence et probabilité', genre: 'Partie III', resume: 'Prévois un résultat, calcule une fréquence et décide si un dé est truqué.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois armoires', genre: 'Glisser-déposer', resume: 'Moins d’une chance sur deux, exactement une sur deux, ou plus ? Range chaque étiquette.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles d’ectoplasme', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le lance-gelée la bulle qui porte la bonne réponse.' },
              { id: 'portes', type: 'mah-portes', groupe: 'B', nom: 'Les portes mystères', genre: 'Partie II', resume: 'Quelle porte donne le plus de chances d’avoir un bonbon ? Choisis vite, en 60 secondes.' },
              { id: 'miroir', type: 'mah-miroir', groupe: 'B', nom: 'Le miroir des contraires', genre: 'Glisser-associer', resume: 'Ces miroirs hantés montrent le contraire : glisse le bon événement dans chaque reflet.' },
              { id: 'horloge', type: 'mah-horloge', groupe: 'B', nom: 'L’horloge de minuit', genre: 'Partie II', resume: 'Règle l’angle du secteur vert pour obtenir la probabilité demandée, puis lance l’aiguille folle.' },
              { id: 'tapis', type: 'mah-tapis', groupe: 'B', nom: 'Le tapis du salon', genre: 'Partie II', resume: 'Déroule un tapis sur le parquet de 100 dalles : quelle probabilité que le fantôme tombe dessus ?' },
              { id: 'course', type: 'mah-course', groupe: 'B', nom: 'La course des fantômes', genre: 'Parties II et III', resume: 'Deux dés font avancer les fantômes : compte les cases du tableau et parie sur le favori.' },
              { id: 'tricheur', type: 'mah-tricheur', groupe: 'B', nom: 'Le chat tricheur', genre: 'Partie III', resume: 'Dé, pièce ou roue : fais des centaines d’essais et décide si le chat a truqué ses jeux.' }
            ]
          }),
          ch(15, 'Cosinus d’un angle aigu', {
            calculatrice: true,   // cachée dans les jeux chronométrés
            theme: 'himalaya',
            univers: 'L’Expédition du mont Cosinus',
            accroche: 'Cordes, échelles et tyroliennes : là-haut, chaque pente cache un triangle rectangle. Avec Cosmo le yak, relie les longueurs et les angles pour atteindre le sommet !',
            cours: {
              titre: 'Chapitre 15 · Cosinus d’un angle aigu',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1rih2PYwp9GzWDnwE6UTM93_eZErCYHVE/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Définition du cosinus', genre: 'Partie I', resume: 'Repère l’hypoténuse et le côté adjacent, puis écris le cosinus sous forme de quotient.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Calculer une longueur', genre: 'Partie II', resume: 'Multiplier ou diviser par le cosinus ? Toit, cerf-volant, phare : trouve la longueur qui manque.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Calculer un angle', genre: 'Partie III', resume: 'Du cosinus à l’angle avec arccos ou la table du guide. L’échelle du pompier est-elle stable ?' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois sacs à dos', genre: 'Glisser-déposer', resume: 'Hypoténuse, côté adjacent ou autre côté ? Range chaque carte dans le bon sac.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de la source chaude', genre: 'Jeu de tir', resume: 'Pause au chaud avec Cosmo : vise la bulle qui porte la bonne réponse.' },
              { id: 'piolet', type: 'hm-piolet', groupe: 'B', nom: 'Plante ton piolet', genre: 'Partie I', resume: 'Hypoténuse ou côté adjacent : touche vite le bon côté du triangle gravé dans la glace, en 60 secondes.' },
              { id: 'mousquetons', type: 'hm-mousquetons', groupe: 'B', nom: 'Les deux mousquetons', genre: 'Glisser-associer', resume: 'Accroche les deux bonnes longueurs pour écrire le cosinus, même quand une hauteur coupe le triangle.' },
              { id: 'tyrolienne', type: 'hm-tyrolienne', groupe: 'B', nom: 'La tyrolienne de Cosmo', genre: 'Partie II', resume: 'Longueur du câble et angle connus : pose le camp là où Cosmo va atterrir.' },
              { id: 'corde', type: 'hm-corde', groupe: 'B', nom: 'La corde sur mesure', genre: 'Partie II', resume: 'Choisis la bonne égalité, puis le bon calcul, pour couper la corde à la bonne longueur.' },
              { id: 'echelle', type: 'hm-echelle', groupe: 'B', nom: 'L’échelle de glace', genre: 'Partie III', resume: 'Calcule le cosinus, lis l’angle dans la table et dresse l’échelle pile sur le fanion.' },
              { id: 'corniche', type: 'hm-corniche', groupe: 'B', nom: 'Les deux versants', genre: 'Jeu de rapidité', resume: 'Plus c’est raide, plus le cosinus est petit : choisis le bon versant en 60 secondes.' }
            ]
          }),
          ch(16, 'Vitesses, débits et grandeurs composées', {
            theme: 'velo',
            univers: 'La Ronde des cinq étapes',
            accroche: 'Le départ est donné ! Règle ton allure, évite le piège de la moyenne et remplis les bidons à temps avec Braquet la girafe.',
            cours: {
              titre: 'Chapitre 16 · Vitesses, débits et grandeurs composées',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1woh8SNTMtE6f4fZ0a26R5StqJA-dAyVz/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Vitesse moyenne', genre: 'Partie I', resume: 'Vitesse, distance, durée : choisis le bon calcul et convertis les minutes en heures.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Convertir des vitesses', genre: 'Partie II', resume: 'Des km/h aux m/s et retour : convertis la distance et la durée, puis compare les coureurs.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Autres grandeurs composées', genre: 'Partie III', resume: 'Débits, masses volumiques et énergie : on divise ou on multiplie ? L’unité te le dit.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois bidons', genre: 'Glisser-déposer', resume: 'Vitesse, distance ou durée : quelle grandeur manque ? Glisse chaque dossard vers le bon calcul.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons de l’arrivée', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec la pompe à vélo le ballon qui porte la bonne réponse.' },
              { id: 'derailleur', type: 'vl-derailleur', groupe: 'B', nom: 'Le dérailleur', genre: 'Partie I', resume: '1,4 h, ce n’est pas 1 h 40 min ! Fais sauter la chaîne sur le bon pignon. En 60 secondes.' },
              { id: 'allure', type: 'vl-allure', groupe: 'B', nom: 'Pile à l’heure', genre: 'Partie I', resume: 'Règle la vitesse, la distance ou la durée, puis lance le cycliste : arrivera-t-il à temps ?' },
              { id: 'col', type: 'vl-col', groupe: 'B', nom: 'La moyenne piège', genre: 'Partie I', resume: 'Lent dans la montée, rapide dans la descente : quelle est la vraie vitesse moyenne ?' },
              { id: 'animaux', type: 'vl-animaux', groupe: 'B', nom: 'La course des animaux', genre: 'Partie II', resume: 'Guépard, autruche, lièvre ou tortue : convertis les vitesses et compose le podium.' },
              { id: 'citerne', type: 'vl-citerne', groupe: 'B', nom: 'Le ravitaillement', genre: 'Partie III', resume: 'Ouvre les bons robinets pour remplir la citerne juste avant le passage du peloton.' },
              { id: 'flotte', type: 'vl-flotte', groupe: 'B', nom: 'Flotte ou coule ?', genre: 'Partie III', resume: 'Un colis mystère tombe du pont : compare sa masse volumique à celle de l’eau. En 60 secondes.' }
            ]
          }),
          ch(17, 'Pyramides, cônes et volumes', {
            theme: 'volcan',
            univers: 'L’Île du volcan mystérieux',
            accroche: 'Avec Piton le toucan, explore l’île, remplis tes pelles de sable et perce le secret du « divisé par 3 » !',
            cours: {
              titre: 'Chapitre 17 · Pyramides, cônes et volumes',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1mjJrDslRw0yDtbRJMow2QwkBz8B5mMWv/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Décrire et représenter', genre: 'Partie I', resume: 'Faces, sommets, arêtes, hauteur, génératrice et patrons : apprends à lire ces solides.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Calculer un volume', genre: 'Partie II', resume: 'Aire de la base × hauteur ÷ 3 : pyramides, cônes, silo et hauteurs à retrouver.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Se repérer dans un pavé droit', genre: 'Partie III', resume: 'Abscisse, ordonnée, altitude : trois nombres pour un point de l’espace.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Agrandir et réduire', genre: 'Partie IV', resume: 'Longueurs × k, aires × k², volumes × k³ : maquettes, pizzas et cornets géants.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois grottes', genre: 'Glisser-déposer', resume: 'Pyramide, cône ou autre solide ? Range les dessins, les patrons et les devinettes.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bombes de lave', genre: 'Jeu de tir', resume: 'Une question s’affiche : lance une noix de coco sur la bombe qui porte la bonne réponse.' },
              { id: 'gardien', type: 'iv-gardien', groupe: 'B', nom: 'Le gardien du temple', genre: 'Partie I', resume: 'Combien de faces, de sommets, d’arêtes ? Réponds vite au gardien de pierre, en 60 secondes.' },
              { id: 'patron', type: 'iv-patron', groupe: 'B', nom: 'Les tentes de la plage', genre: 'Partie I', resume: 'Quatre toiles à plat sur le sable : laquelle se replie exactement en la tente demandée ?' },
              { id: 'sable', type: 'iv-sable', groupe: 'B', nom: 'L’expérience du sable', genre: 'Partie II', resume: 'Combien de fois verser la pyramide pour remplir le réservoir à ras bord ? Prévois, puis verse !' },
              { id: 'rituel', type: 'iv-rituel', groupe: 'B', nom: 'Le rituel du volcan', genre: 'Partie II', resume: 'Choisis le bon calcul, fais fondre le « ÷ 3 » et trouve le volume de tête.' },
              { id: 'vol', type: 'iv-fouilles', groupe: 'B', nom: 'Le vol de Piton', genre: 'Partie III', resume: 'Pilote le toucan jusqu’au point (3 ; 1 ; 2), ou lis les coordonnées du coffre.' },
              { id: 'statue', type: 'iv-statue', groupe: 'B', nom: 'Les statues géantes', genre: 'Glisser-associer', resume: 'La statue grandit : trouve sa hauteur, son aire à peindre et son volume de pierre.' }
            ]
          }),
          ch(18, 'Algorithmique et programmation', {
            theme: 'mars',
            univers: 'Mission Mars : le rover Sillon',
            accroche: 'Sillon n’obéit qu’à tes programmes ! Boucles, variables et conditions : guide le petit rover à travers les cratères et rapporte les cristaux.',
            cours: {
              titre: 'Chapitre 18 · Algorithmique et programmation',
              /* PDF du cours, partagé « Tous les utilisateurs disposant du lien ». */
              url: 'https://drive.google.com/file/d/1YdjBZ46I5oSekPuI_Di8uTLkZ4vE56Fp/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Algorithme et programme', genre: 'Partie I', resume: 'Suis les instructions dans l’ordre et pilote le rover avec les touches du clavier.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les boucles', genre: 'Partie II', resume: 'Polygones, escaliers et rosaces : combien de répétitions, et de quel angle tourner ?' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les variables', genre: 'Partie III', resume: 'Mettre, ajouter, multiplier : suis la valeur d’une variable, passage après passage.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Les conditions', genre: 'Partie IV', resume: 'Si… alors… sinon : prix du cinéma, nombres pairs, et toujours la valeur limite !' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les quatre capsules', genre: 'Glisser-déposer', resume: 'Événement, boucle, variable ou condition ? Glisse chaque bloc dans la bonne capsule.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les météorites', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise avec le rayon la météorite qui porte la bonne réponse.' },
              { id: 'ordre', type: 'rov-ordre', groupe: 'B', nom: 'Les instructions mélangées', genre: 'Partie I', resume: 'Remets les blocs dans l’ordre pour mener Sillon au cristal sans tomber dans un cratère.' },
              { id: 'radio', type: 'rov-radio', groupe: 'B', nom: 'La télécommande martienne', genre: 'Partie I', resume: 'Quatre touches, quatre programmes : appuie vite sur la bonne, en 60 secondes.' },
              { id: 'message', type: 'rov-message', groupe: 'B', nom: 'Le message compressé', genre: 'Partie II', resume: 'Repère le motif qui se répète et transforme un long programme en une petite boucle.' },
              { id: 'traces', type: 'rov-traces', groupe: 'B', nom: 'Les traces dans le sable', genre: 'Partie II', resume: 'Une figure est tracée dans le sable : quel programme l’a dessinée ?' },
              { id: 'batterie', type: 'rov-batterie', groupe: 'B', nom: 'La batterie de Sillon', genre: 'Partie III', resume: 'Prévois la valeur finale de la variable « énergie », puis lance le programme.' },
              { id: 'detecteur', type: 'rov-detecteur', groupe: 'B', nom: 'Le détecteur de cristaux', genre: 'Partie IV', resume: 'Trouve la condition qui ramasse tous les cristaux et laisse les cailloux.' }
            ]
          })
        ]
      },
      {
        /* Progression de 3e : dossiers « Chapitre N - … » du Drive « Mes cours de collège » */
        id: '3e', nom: '3e', couleur: 'linear-gradient(135deg,#ff5fa2,#b8327a)', ouvert: true,
        escapes: [
          {
            titre: 'Le Diamant de l’Express de nuit', periode: 'Période 1', url: 'escape/3e-p1/index.html', img: 'img/escape/3e-p1.jpg',
            resume: 'En pleine montagne, l’Étoile des Neiges, le diamant de la diva Hippolyta, disparaît à bord d’un train de nuit. Il reste 30 minutes avant l’arrivée en gare. Avec Basile, le contrôleur, interroge six voyageurs, trouve cinq preuves, innocente cinq personnes et rattrape le voleur sur le toit du train.',
            chapitres: { 1: 'diviseurs communs, multiples, nombres premiers', 2: 'triangles emboîtés, configuration papillon', 3: 'image et antécédent, tableau et graphique', 4: 'exécuter, compléter et écrire un script Scratch' }
          },
          {
            titre: 'La Chambre qui n’existe pas', periode: 'Période 2', url: 'escape/3e-p2/index.html', img: 'img/escape/3e-p2.jpg',
            resume: 'Une panne, la pluie, un vieux palace… et la porte tambour ramène toujours dans le hall. Au Grand Hôtel Vertigo, chaque pièce est un point de l’espace et l’ascenseur va dans toutes les directions. Choisis ton chemin grâce aux coordonnées, aide les clients, rends-leur leurs objets et trouve la chambre qui n’est sur aucun plan.',
            chapitres: { 5: 'simple et double distributivité, calcul de tête', 6: 'vocabulaire, calcul d’une longueur et d’un angle', 7: 'moyenne, médiane, étendue et fréquence', 8: 'coordonnées dans un pavé droit, latitude et longitude' }
          },
          {
            titre: 'Paradoxe à l’Observatoire', periode: 'Période 3', url: 'escape/3e-p3/index.html', img: 'img/escape/3e-p3.jpg',
            resume: 'La grande horloge de l’observatoire s’est arrêtée, et trois siècles se sont mélangés. Avec la montre de Philéas la tortue, on visite le même lieu en 1889, en 2027 et en 2189. Ce que l’on répare dans le passé change le présent et le futur : il faut retrouver une pièce de l’horloge à chaque époque, avant minuit.',
            chapitres: { 9: 'image, antécédent, droite, fonctions linéaires et affines', 10: 'équations, produit nul et factorisation', 11: 'droites parallèles ou non, configuration papillon', 12: 'rapport positif ou négatif, longueurs et aires', 13: '« si… alors », « sinon », « et », « ou »' }
          },
          {
            titre: 'Le Cœur du géant', periode: 'Période 4', url: 'escape/3e-p4/index.html', img: 'img/escape/3e-p4.jpg',
            resume: 'Une créature immense nage vers Port-Brume, et le vieux géant de fer dort depuis cent ans. Il lui manque un œil, une main, une voix et un cœur. Avec Boulon le petit robot, fouille le port, l’atelier, la fonderie, la citerne et le phare dans l’ordre que tu veux, retrouve ses quatre pièces et réveille-le avant qu’elle arrive.',
            chapitres: { 14: 'les trois identités remarquables, calcul mental', 15: 'calculer une probabilité, événement contraire, expérience à deux épreuves', 16: 'sections de solides, effet d’un agrandissement sur les aires et les volumes', 17: 'calculer une vitesse, une durée, un débit' }
          },
          {
            titre: 'De l’atome aux étoiles', periode: 'Période 5', url: 'escape/3e-p5/index.html', img: 'img/escape/3e-p5.jpg',
            resume: 'Dans le labo de la professeure Iota, un bouton rouge réduit l’élève à un millimètre. Avec Hector le tardigrade, il faut descendre de la mousse à la cellule, puis à l’ADN, pour retrouver les trois lentilles de la machine. Au retour, elle s’emballe : le voilà grand comme une galaxie. Il reste à redescendre jusqu’à un mètre, exactement.',
            chapitres: { 18: 'puissances de 10 et de 2, écriture scientifique, ordres de grandeur', 19: 'choisir l’outil : trigonométrie, Thalès, Pythagore, calcul littéral', 20: 'boucles, variables, programme de calcul, tableau de valeurs' }
          }
        ],
        chapitres: [
          ch(1, 'Arithmétique et nombres premiers', {
            /* Calculatrice avec la touche DÉCOMP, seulement pour les applications (partie IV, messages chiffrés, rendez-vous) :
               dans les autres jeux, elle donnerait directement la réponse. */
            calculatrice: { decomp: true },
            theme: 'agents',
            univers: 'L’Agence des codes secrets',
            accroche: 'Les codes secrets d’Internet reposent sur les nombres premiers. Diviseurs, critères, décompositions : casse les codes de l’agence avec l’inspecteur Pingouin !',
            cours: {
              titre: 'Chapitre 1 · Arithmétique et nombres premiers',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1YUfRgnwD9u8mkmTzoZ_LJdnZPKIn2Zsc/view'
            },
            videos: [
              { titre: '1/3 : décomposer en facteurs premiers', resume: 'Deux méthodes : le tableau de divisions et l’arbre.', url: 'https://youtu.be/w1oVIpG3uyc' },
              { titre: '2/3 : fraction irréductible', resume: 'Décomposer le haut et le bas, puis barrer les facteurs communs.', url: 'https://youtu.be/dWF51bb4-xw' },
              { titre: '3/3 : problème de partage', resume: 'Combien de paniers identiques peut-on faire, sans reste ?', url: 'https://youtu.be/VjHWCDLhXKQ' }
            ],
            games: [
              { id: 'partie1', type: 'exo', calculatrice: false, partie: 'p1', groupe: 'A', nom: 'Multiples, diviseurs et divisibilité', genre: 'Partie I', resume: 'Division euclidienne, multiple ou diviseur, liste des diviseurs, critères de divisibilité et chiffre manquant.' },
              { id: 'partie2', type: 'exo', calculatrice: false, partie: 'p2', groupe: 'A', nom: 'Les nombres premiers', genre: 'Partie II', resume: 'Définition, premier ou pas, nombres premiers entre deux nombres, la méthode des carrés et le code 77 = 7 × 11.' },
              { id: 'partie3', type: 'exo', calculatrice: false, partie: 'p3', groupe: 'A', nom: 'Décomposer en facteurs premiers', genre: 'Partie III', resume: 'Décomposer avec des puissances, retrouver le nombre, divisions successives, divisible sans calculer.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Fractions et problèmes', genre: 'Partie IV', resume: 'Rendre une fraction irréductible, partager en paquets identiques, phares et engrenages.' },
              { id: 'dominos', type: 'dominos', calculatrice: false, groupe: 'B', nom: 'Les dominos de l’agence', genre: 'Glisser-associer', resume: '72 ; 2³ × 3² ; 8 × 9 ; 2 × 2 × 2 × 3 × 3 : accroche les dominos qui codent le même nombre.' },
              { id: 'tri', type: 'tri', calculatrice: false, groupe: 'B', nom: 'Le classement des dossiers', genre: 'Glisser-déposer', resume: 'Premier, pair non premier ou impair non premier ? Range chaque nombre dans le bon tiroir. Gare à 1, 2 et 51 !' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du laboratoire', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise avec le projecteur la bulle qui porte la bonne réponse.' },
              { id: 'crible', type: 'crible', groupe: 'B', nom: 'Le scanner des nombres premiers', genre: 'Partie II', resume: 'Neuf écrans, neuf nombres : touche vite tous les nombres premiers, sans te faire piéger par 51 ou 87.' },
              { id: 'serrures', type: 'serrures', calculatrice: false, groupe: 'B', nom: 'Les serrures du coffre', genre: 'Partie I', resume: 'Active exactement les serrures 2, 3, 4, 5, 9 ou 10 qui divisent le code du jour, puis ouvre le coffre.' },
              { id: 'casseur', type: 'casseur', calculatrice: false, groupe: 'B', nom: 'Le casseur de code', genre: 'Partie III', resume: 'Divise le code par des nombres premiers jusqu’à 1 : le tableau se remplit et la décomposition apparaît.' },
              { id: 'messages', type: 'messages', groupe: 'B', nom: 'Les messages chiffrés', genre: 'Partie IV', resume: 'Barre les facteurs premiers communs en haut et en bas pour rendre la fraction irréductible.' },
              { id: 'rendezvous', type: 'rendezvous', groupe: 'B', nom: 'Le rendez-vous des agents', genre: 'Problèmes', resume: 'Partage ou répétition ? Diviseur commun ou multiple commun ? Résous les missions de tête.' }
            ]
          }),
          ch(2, 'Théorème de Thalès', {
            calculatrice: true,
            theme: 'egypte',
            univers: 'L’Expédition de Thalès',
            accroche: 'Il y a 2 600 ans, Thalès a mesuré la grande pyramide avec un simple bâton et deux ombres. Prends ton chapeau d’exploratrice : à ton tour !',
            cours: {
              titre: 'Chapitre 2 · Le théorème de Thalès',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1kZkasLlCos8mRr-0DVS6Xiuh4gLjTPqE/view'
            },
            videos: [
              { titre: '1/4 : bien rédiger', resume: 'Les droites sécantes, les parallèles, puis les trois rapports égaux.', url: 'https://youtu.be/xI9N2ZNEQvk' },
              { titre: '2/4 : calculer une longueur', resume: 'La méthode étape par étape, avec le produit en croix.', url: 'https://youtu.be/wTEuXsD7JNA' },
              { titre: '3/4 : le papillon', resume: 'Quand les deux triangles sont de chaque côté du sommet commun.', url: 'https://youtu.be/RTHvIIZBwgw' },
              { titre: '4/4 : exercice de brevet', resume: 'La rampe de skate : un problème rédigé jusqu’à la phrase réponse.', url: 'https://youtu.be/vHSSeBoyErQ' }
            ],
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les configurations', genre: 'Partie I', resume: 'Sécantes et parallèles : reconnais une configuration emboîtée, papillon, ou pas de Thalès du tout.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Le théorème', genre: 'Partie II', resume: 'Écris l’égalité des trois rapports, puis calcule une longueur étape par étape. Gare au piège de MB !' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Résoudre des problèmes', genre: 'Partie III', resume: 'Ombres, arbre, pyramide, panneau de basket, charpente : fais apparaître la configuration et convertis les unités.' },
              { id: 'poutre', type: 'th-poutre', groupe: 'B', nom: 'La poutre du sphinx', genre: 'Partie II', resume: 'Une pyramide à étages, une base connue : à quel étage poser la poutre que demande le sphinx ?' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois temples', genre: 'Glisser-déposer', resume: 'Glisse chaque figure dans son temple : configuration emboîtée, papillon, ou pas de Thalès.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de l’oasis', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'sphinx', type: 'thsphinx', groupe: 'B', nom: 'L’énigme du sphinx', genre: 'Jeu de rapidité', resume: 'Le sphinx affirme une égalité de rapports ou un type de configuration : vrai ou faux ? Réponds vite !' },
              { id: 'scribe', type: 'thscribe', groupe: 'B', nom: 'Le scribe des rapports', genre: 'Partie II', resume: 'Le scribe a laissé un trou dans son égalité de rapports : quel côté du triangle doit-il écrire ?' },
              { id: 'cordes', type: 'thcordes', groupe: 'B', nom: 'Les cordes de l’arpenteur', genre: 'Partie II', resume: 'Combien de fois le grand triangle est-il plus grand ? Trouve-le, puis calcule la corde qui manque.' },
              { id: 'ombre', type: 'thombre', groupe: 'B', nom: 'L’ombre de la pyramide', genre: 'Partie III', resume: 'Comme Thalès : un bâton, deux ombres, et la hauteur de la pyramide, de l’obélisque ou du palmier.' },
              { id: 'chantier', type: 'thchantier', groupe: 'B', nom: 'Le chantier du temple', genre: 'Partie III', resume: 'Charpente, rampe et poteaux, passerelle en papillon : résous les problèmes du maître d’œuvre.' }
            ]
          }),
          ch(3, 'Fonctions : image et antécédent', {
            theme: 'inventeurs',
            univers: 'L’Atelier des Inventeurs',
            accroche: 'Un nombre entre dans la machine, un seul ressort : son image. Retrouve les antécédents, lis les tableaux et les courbes avec Effix le robot !',
            cours: {
              titre: 'Chapitre 3 · Fonctions : image et antécédent',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1hOrMFwndkkXWUvzA54fa-lDMwJr4_G6t/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Notion de fonction', genre: 'Partie I', resume: 'Programmes de calcul, notation f(x), la variable, la courbe de température du randonneur.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Image et antécédent', genre: 'Partie II', resume: 'Calculer une image, trouver un ou plusieurs antécédents, traduire f(a) = b par une phrase.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Tableau, courbe, formule', genre: 'Partie III', resume: 'Lire un tableau de valeurs et une courbe, calculer avec une formule, le point est-il sur la courbe ?' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Situations concrètes', genre: 'Partie IV', resume: 'Taxi, location, saut à l’élastique, aire du carré : image ou antécédent ?' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de l’atelier', genre: 'Glisser-associer', resume: 'f(3) = 7, « l’image de 3 est 7 », 3 ⟼ 7, le point (3 ; 7) : accroche les dominos qui disent la même chose.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les casiers à pièces', genre: 'Glisser-déposer', resume: 'Une image, un antécédent, un programme de calcul : calcule et glisse chaque pièce dans le casier de son résultat.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles de vapeur', genre: 'Jeu de tir', resume: 'Une question s’affiche : touche la bulle de vapeur qui porte la bonne réponse avant qu’elle s’échappe.' },
              { id: 'transfo', type: 'transfo', groupe: 'B', nom: 'La machine à transformer', genre: 'Partie I', resume: 'Un nombre passe dans deux engrenages : quel nombre ressort ? Quelle est la formule de la machine ?' },
              { id: 'loupe', type: 'loupe', groupe: 'B', nom: 'La loupe à antécédents', genre: 'Partie II', resume: 'La machine a fabriqué 9 : retrouve tous les nombres de départ possibles, ou aucun !' },
              { id: 'cadrans', type: 'cadrans', groupe: 'B', nom: 'Le tableau de bord', genre: 'Tableau de valeurs', resume: 'Le robot demande une image ou des antécédents : touche vite les bonnes cases du tableau.' },
              { id: 'oscillo', type: 'oscillo', groupe: 'B', nom: 'L’oscilloscope', genre: 'Lecture graphique', resume: 'Une courbe s’affiche sur l’écran : touche l’image sur l’axe vertical, ou tous les antécédents sur l’axe horizontal.' },
              { id: 'devis', type: 'devis', groupe: 'B', nom: 'Les commandes de l’atelier', genre: 'Partie IV', resume: 'Prix d’une location, quantité pour un budget, fusée à eau : réponds aux clients avec la bonne fonction.' }
            ]
          }),
          ch(4, 'Algorithmique : Scratch, déplacements et boucles', {
            theme: 'robots',
            univers: 'L’Atelier des robots',
            accroche: 'Avancer, tourner, répéter : programme Pixel et ses amis robots pour tracer des figures et retenir des nombres dans leur mémoire !',
            cours: {
              titre: 'Chapitre 4 · Scratch, déplacements et boucles',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1pYh59WFyNXKJ6bIHJA5QBX-qsNc27UYi/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Se repérer sur la scène', genre: 'Partie I', resume: 'Coins de la scène, position du robot sur le quadrillage, orientations 0, 90, 180 et −90.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Les instructions de base', genre: 'Partie II', resume: 'Où est le lutin ? Aller à, avancer, tourner, ajouter à x, stylo posé ou relevé, le trajet du drone.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La boucle « répéter »', genre: 'Partie III', resume: 'Quelle figure ? Compléter le script, l’angle de 360 ÷ n, l’erreur d’Inès, la frise de créneaux.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Utiliser une variable', genre: 'Partie IV', resume: 'Mettre et ajouter, la spirale carrée, l’escalier qui grandit, la tirelire, demander une réponse.' },
              { id: 'panne', type: 'ro-panne', groupe: 'B', nom: 'Le robot en panne', genre: 'Parties II et III', resume: 'Le dessin du robot est raté : compare avec le modèle et touche le bloc à réparer.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos de l’atelier', genre: 'Glisser-associer', resume: 'Hexagone, tourner de 60°, 360 ÷ 6, la figure : accroche les dominos qui décrivent le même polygone régulier.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Le tri des programmes', genre: 'Glisser-déposer', resume: 'Triangle, carré, hexagone, ou une figure qui ne se referme pas ? Glisse chaque programme dans le bon bac.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les boulons de l’atelier', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : attrape avec l’aimant le boulon qui porte la bonne réponse.' },
              { id: 'boussole', type: 'boussole', groupe: 'B', nom: 'La boussole du robot', genre: 'Jeu de rapidité', resume: 'Orientation, flèche, virages ↻ et ↺ : réponds vite pour faire tourner le robot géant.' },
              { id: 'pilote', type: 'pilote', groupe: 'B', nom: 'Où va le robot ?', genre: 'Parties I et II', resume: 'Lis le script et touche le point de la grille où le robot va s’arrêter, puis regarde-le rouler.' },
              { id: 'programme', type: 'programme', groupe: 'B', nom: 'Programme le robot', genre: 'Partie II', resume: 'Assemble les blocs avancer et tourner pour amener Pixel jusqu’à la batterie, sans glisser dans l’huile.' },
              { id: 'polygones', type: 'polygones', groupe: 'B', nom: 'La fabrique de polygones', genre: 'Partie III', resume: 'Complète « répéter … fois » et l’angle, puis lance le crayon-robot : la figure se referme-t-elle ?' },
              { id: 'memoire', type: 'memoire', groupe: 'B', nom: 'La mémoire du robot', genre: 'Partie IV', resume: 'Compteur, spirale, tirelire : prévois sans exécuter la valeur finale de la variable.' }
            ]
          }),
          ch(5, 'Calcul littéral : distributivité simple et double', {
            theme: 'ocean',
            univers: 'Le Récif de la pieuvre',
            accroche: 'Huit bras pour distribuer le facteur sur chaque terme ! Plonge avec Octavie la pieuvre : réduis, fais faire demi-tour aux signes, développe et prouve tes calculs pour tous les nombres.',
            cours: {
              titre: 'Chapitre 5 · Calcul littéral : distributivité simple et double',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/103tnqcPqhwRYciAYGkw7EUS34YyZa3RL/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Réduire une expression', genre: 'Partie I', resume: 'Regroupe les termes de même famille (x², x, nombres), réduis des sommes et des produits comme 3x × 4x.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Opposé et parenthèses', genre: 'Partie II', resume: 'Écris l’opposé d’une expression, supprime des parenthèses précédées d’un + ou d’un −, puis réduis.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La simple distributivité', genre: 'Partie III', resume: 'Développe k(a + b), avec des signes et des x², utilise le rectangle des aires et calcule de tête 7 × 102.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'La double distributivité', genre: 'Partie IV', resume: 'Développe et réduis (a + b)(c + d) pas à pas : les 4 produits, le rectangle des aires, le potager agrandi.' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Prouver avec le calcul littéral', genre: 'Partie V', resume: 'Le tour de magie, la conjecture de Tom, le carré troué : démontre pour tous les nombres ou trouve un contre-exemple.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du récif', genre: 'Glisser-associer', resume: '3(x + 2), 3x + 6, 6 + 3x : accroche les dominos qui portent la même expression, développée ou non.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les perles et les coquillages', genre: 'Glisser-déposer', resume: 'Glisse chaque perle dans le coquillage de sa forme réduite : x² + 5x + 6, 5x + 6 ou 6x² ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du plongeur', genre: 'Jeu de tir', resume: 'Une expression s’affiche : vise la bulle qui porte sa forme réduite ou développée.' },
              { id: 'banc', type: 'banc', groupe: 'B', nom: 'Le banc de poissons', genre: 'Partie II', resume: 'Un signe − devant la parenthèse ? Tous les poissons-signes font demi-tour : touche-les, puis choisis l’expression réduite.' },
              { id: 'pieuvre', type: 'pieuvre', groupe: 'B', nom: 'Les bras de la pieuvre', genre: 'Partie III', resume: 'Octavie la pieuvre distribue le facteur sur chaque terme de la parenthèse : choisis chaque produit.' },
              { id: 'corail', type: 'corail', groupe: 'B', nom: 'Le jardin de corail', genre: 'Partie IV', resume: 'Place l’aire des 4 parcelles du jardin (x + 2)(x + 3) pour faire fleurir le corail, puis réduis.' },
              { id: 'courant', type: 'courant', groupe: 'B', nom: 'Le courant marin', genre: 'Jeu de rapidité', resume: 'Touche les bouteilles à la mer égales à la carte du plongeur et laisse passer les messages trompeurs.' },
              { id: 'tortue', type: 'tortue', groupe: 'B', nom: 'La tortue sage', genre: 'Partie V', resume: 'Toujours vrai ou faux ? Démontre l’affirmation de la vieille tortue, ou prouve qu’elle est fausse par un contre-exemple.' }
            ]
          }),
          ch(6, 'Trigonométrie', {
            calculatrice: true,
            theme: 'montagne',
            univers: 'La station des Trois Pentes',
            accroche: 'Pistes, câbles et tremplins : chaque pente cache un triangle rectangle. CAH, SOH, TOA, et en piste avec Lila la snowboardeuse !',
            cours: {
              titre: 'Chapitre 6 · Trigonométrie',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1Rep91gy7GkYUBn1S9Ow-Bu2BsqCAichI/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Vocabulaire du triangle rectangle', genre: 'Partie I', resume: 'Hypoténuse, côté adjacent, côté opposé : nomme les côtés par rapport à l’angle marqué, et gare quand l’angle change !' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Cosinus, sinus et tangente', genre: 'Partie II', resume: 'CAH – SOH – TOA : écris cos, sin et tan avec les lettres ou les longueurs, valeurs à connaître et propriétés.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Calculer une longueur', genre: 'Partie III', resume: 'Choisir la formule, puis multiplier ou diviser : le cerf-volant, l’échelle, le côté au dénominateur.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Calculer un angle', genre: 'Partie IV', resume: 'Le toboggan, la rampe, la pente de la route : calcule le rapport puis retrouve l’angle avec cos⁻¹, sin⁻¹ ou tan⁻¹.' },
              { id: 'remonte', type: 'tr-remonte', groupe: 'B', nom: 'Le remonte-pente', genre: 'Partie II', resume: 'Choisis cos, sin ou tan, puis touche les deux côtés du rapport sur le triangle. Rien à calculer !' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos du moniteur', genre: 'Glisser-associer', resume: 'Figure cotée, fraction, écriture décimale, cos 60° : accroche les dominos qui valent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les remontées mécaniques', genre: 'Glisser-déposer', resume: 'Un côté connu, un côté cherché : envoie chaque skieur vers la remontée cosinus, sinus ou tangente.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les boules de neige', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : lance une boule de neige sur le flocon qui porte la bonne réponse.' },
              { id: 'pisteur', type: 'pisteur', groupe: 'B', nom: 'Le pisteur', genre: 'Partie I', resume: 'Le triangle tourne et change de lettres : touche vite l’hypoténuse, le côté adjacent ou le côté opposé.' },
              { id: 'telepherique', type: 'telepherique', groupe: 'B', nom: 'La gare du téléphérique', genre: 'Partie II', resume: 'Chaque cabine porte un cos, un sin ou un tan à écrire : choisis le bon rapport pour la faire monter.' },
              { id: 'telesiege', type: 'telesiege', groupe: 'B', nom: 'Le télésiège', genre: 'Partie III', resume: 'Câble, fil du cerf-volant, échelle, tremplin : choisis la formule et calcule de tête la longueur cherchée.' },
              { id: 'pentes', type: 'pentes', groupe: 'B', nom: 'Les pentes de la station', genre: 'Partie IV', resume: 'Calcule le rapport, puis lis l’angle dans la bonne colonne du tableau, comme la touche tan⁻¹.' },
              { id: 'slalom', type: 'slalom', groupe: 'B', nom: 'Le slalom', genre: 'Jeu de rapidité', resume: 'Une affirmation sur la trigonométrie : passe vite par la porte VRAI ou la porte FAUX.' }
            ]
          }),
          ch(7, 'Statistiques', {
            calculatrice: true,
            theme: 'foire',
            univers: 'La Fête foraine des statistiques',
            accroche: 'À chaque stand ses données à résumer : fréquences, moyenne, médiane, étendue et quartiles. Moustache le chat t’attend à la boîte à moustaches !',
            cours: {
              titre: 'Chapitre 7 · Statistiques',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1t9O6dmDk15lU0fslAH0Rng5cs7RQ_2q3/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Effectifs et fréquences', genre: 'Partie I', resume: 'Effectif total, fréquence en fraction, en décimal et en pourcentage, le sac de billes, la fréquence disparue.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La moyenne', genre: 'Partie II', resume: 'Moyenne simple, pondérée par des effectifs ou des coefficients, moyenne de deux groupes et le problème inverse.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La médiane', genre: 'Partie III', resume: 'Séries rangées dans l’ordre croissant : effectif pair ou impair, tableau des effectifs cumulés croissants, interpréter une médiane.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'L’étendue', genre: 'Partie IV', resume: 'Calculer une étendue, position ou dispersion, Brest ou Strasbourg, Léo ou Maya : qui est le plus régulier ?' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Quartiles et boîte à moustaches', genre: 'Partie V', resume: 'Rangs de Q₁ et Q₃, quartiles d’une série ou d’un tableau, lire une boîte à moustaches et l’interpréter.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de la fête', genre: 'Glisser-associer', resume: '40 % ; 0,4 ; 2/5 ; 12 sur 30 : accroche les dominos qui donnent la même fréquence.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les guichets des tickets', genre: 'Glisser-déposer', resume: 'Chaque ticket porte une série : déjà rangée dans l’ordre croissant : glisse-le dans le guichet de sa médiane.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le tir aux ballons', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise le ballon qui porte la bonne réponse avant qu’il s’envole.' },
              { id: 'canards', type: 'canards', groupe: 'B', nom: 'La pêche aux canards', genre: 'Partie I', resume: 'Compte les canards de la couleur demandée et touche leur fréquence, en fraction, en décimal ou en pourcentage.' },
              { id: 'chamboule', type: 'chamboule', groupe: 'B', nom: 'Le chamboule-tout', genre: 'Partie II', resume: 'Combien de boîtes faire tomber au dernier lancer pour avoir la moyenne qui gagne le nounours ?' },
              { id: 'file', type: 'file', groupe: 'B', nom: 'La file du carrousel', genre: 'Partie III', resume: 'Les enfants sont rangés du plus petit au plus grand : trouve la taille médiane de la file.' },
              { id: 'duel', type: 'duel', groupe: 'B', nom: 'Le duel des archers', genre: 'Partie IV', resume: 'Même moyenne, mais qui est le plus régulier ? Étendue, moyenne, médiane : arbitre le duel.' },
              { id: 'moustaches', type: 'moustaches', groupe: 'B', nom: 'La boîte à moustaches', genre: 'Partie V', resume: 'Avec Moustache le chat, place min, Q₁, Me, Q₃ et max sur l’axe, ou lis une boîte déjà tracée.' }
            ]
          }),
          ch(8, 'Repérage dans l’espace', {
            theme: 'globe',
            univers: 'Les Globe-Trotteurs',
            accroche: 'Trois nombres pour livrer un colis en drone, deux angles pour faire le tour du monde : en route, explorateur !',
            cours: {
              titre: 'Chapitre 8 · Se repérer dans l’espace',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1rJv5x0cSBfR6yao79XtrIj5TDn-vMFmj/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Se repérer dans un pavé droit', genre: 'Partie I', resume: 'Abscisse, ordonnée, altitude : lis et écris les coordonnées des sommets, des milieux et du centre d’un pavé.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Se repérer sur la Terre', genre: 'Partie II', resume: 'Équateur, méridiens, parallèles : lis une latitude et une longitude, calcule la longueur de l’équateur.' },
              { id: 'avion', type: 'gl-avion', groupe: 'B', nom: 'L’avion fantôme', genre: 'Partie II', resume: 'Six points sur le radar, trois indices : retrouve l’avion avec sa latitude et sa longitude.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos du globe-trotteur', genre: 'Glisser-associer', resume: 'Coordonnées, nom du point, figure, ville sur la carte : accroche les dominos qui désignent le même endroit.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Le courrier des quatre coins du monde', genre: 'Glisser-déposer', resume: 'Glisse chaque carte postale dans la boîte de son quart de globe : Nord-Est, Nord-Ouest, Sud-Est ou Sud-Ouest.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les ballons-sondes', genre: 'Jeu de tir', resume: 'Une question sur les coordonnées s’affiche : vise le ballon qui porte la bonne réponse avant qu’il s’envole.' },
              { id: 'drone', type: 'drone', groupe: 'B', nom: 'Le drone livreur', genre: 'Partie I', resume: 'Pilote le drone dans l’entrepôt jusqu’à l’adresse (x ; y ; z) et livre le colis. Aide-toi de son ombre au sol !' },
              { id: 'entrepot', type: 'entrepot', groupe: 'B', nom: 'L’entrepôt des colis', genre: 'Partie I', resume: 'Un colis sur un sommet, un milieu ou un centre : retrouve vite ses coordonnées. Gare à l’ordre des nombres !' },
              { id: 'sauvetage', type: 'sauvetage', groupe: 'B', nom: 'Mission sauvetage', genre: 'Partie II', resume: 'Un bateau envoie un SOS avec sa latitude et sa longitude : clique sur le planisphère pour envoyer l’hélicoptère.' },
              { id: 'vigie', type: 'vigie', groupe: 'B', nom: 'Le globe de la vigie', genre: 'Partie II', resume: 'Le globe tourne et s’arrête sur un point : lis sa latitude et sa longitude sur les parallèles et les méridiens.' },
              { id: 'navigateur', type: 'navigateur', groupe: 'B', nom: 'Le carnet de bord', genre: 'Déplacements', resume: '40° vers le sud, puis 30° vers l’est : où arrive le voilier ? Attention à l’équateur et à Greenwich !' }
            ]
          }),
          ch(9, 'Fonctions affines et linéaires', {
            theme: 'espace',
            univers: 'La base spatiale Affine',
            accroche: 'Rampe de lancement b, trajectoire de pente a : règle tes fusées et pilote les fonctions affines !',
            cours: {
              titre: 'Chapitre 9 · Fonctions affines et linéaires',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1lFHnsPTIAnEweNAXWnUWS-90o3fJy4Jj/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Fonctions linéaires', genre: 'Partie I', resume: 'Reconnaître une fonction linéaire, son coefficient, images, antécédents, pourcentages et lecture graphique.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Fonctions affines', genre: 'Partie II', resume: 'Trouver a et b, calculer images et antécédents, lire une droite, déterminer f à partir de deux points.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Modéliser et comparer', genre: 'Partie III', resume: 'Streaming, taxi, salle de sport : modéliser, calculer et choisir l’offre la moins chère.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de la station', genre: 'Glisser-associer', resume: 'Expression, droite, valeurs de a et b, images : accroche les dominos qui décrivent la même fonction.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Ranger les cargaisons', genre: 'Glisser-déposer', resume: 'Expressions, droites, tableaux, situations : linéaire, affine, ou ni l’une ni l’autre ?' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Canon à bulles d’oxygène', genre: 'Jeu de tir', resume: 'Une question sur une fonction s’affiche : tire sur la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'radar', type: 'radar', groupe: 'B', nom: 'Le radar', genre: 'Lecture graphique', resume: 'Un astéroïde fonce en ligne droite : trouve l’équation de sa trajectoire, ou la trajectoire d’une équation.' },
              { id: 'trajectoire', type: 'trajectoire', groupe: 'B', nom: 'Le plan de vol', genre: 'Représentation graphique', resume: 'Place deux points de la droite f(x) = ax + b sur le quadrillage, puis lance la fusée sur sa trajectoire.' },
              { id: 'teleporteur', type: 'teleporteur', groupe: 'B', nom: 'Le téléporteur', genre: 'Images et antécédents', resume: 'Calcule le numéro de sortie f(x) des astronautes, ou retrouve leur numéro d’entrée quand la machine s’inverse.' },
              { id: 'amarrage', type: 'amarrage', groupe: 'off', nom: 'L’amarrage', genre: 'Déterminer f', resume: 'Règle a et b de la navette pour passer par les deux balises de la station.' },
              { id: 'marche', type: 'marche', groupe: 'B', nom: 'Le marché galactique', genre: 'Partie III', resume: 'Deux offres, des clients pressés : conseille l’offre la moins chère, avec ou sans graphique.' },
              { id: 'decodeur', type: 'decodeur', groupe: 'B', nom: 'Le décodeur de signaux', genre: 'Tableau de valeurs', resume: 'Une soucoupe envoie un tableau de valeurs : retrouve la fonction affine f(x) = ax + b qui code le signal.' },
              { id: 'carburant', type: 'carburant', groupe: 'off', nom: 'Le ravitaillement', genre: 'Pourcentages', resume: 'Hausse de 20 %, baisse de 15 % : trouve le bon coefficient pour remplir le réservoir et faire décoller la fusée.' }
            ]
          }),
          ch(10, 'Équations, équation produit nul et factorisation', {
            theme: 'farwest',
            univers: 'La Ruée vers l’inconnue',
            accroche: 'Au Far West, la pépite à trouver s’appelle x ! Pèse, factorise, lance tes fers à cheval et résous les messages du télégraphe.',
            cours: {
              titre: 'Chapitre 10 · Équations, équation produit nul et factorisation',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1f34i56lsOMDN4pmzJW3z1G5oL6SnwreS/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Équation et solution', genre: 'Partie I', resume: 'Équation, inconnue, solution, membres : apprends le vocabulaire et teste si un nombre est solution.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Équations du premier degré', genre: 'Partie II', resume: 'Applique les règles de la balance, regroupe les x d’un côté et les nombres de l’autre, puis divise.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Produit nul et factorisation', genre: 'Partie III', resume: 'Un des facteurs est nul ! Résous (2x − 6)(x + 5) = 0 et factorise d’abord x² − 7x = 0.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Équations x² = a', genre: 'Partie IV', resume: 'Deux solutions, une seule ou aucune ? Racines carrées, champs carrés et carrelages.' },
              { id: 'partie5', type: 'exo', partie: 'p5', groupe: 'A', nom: 'Mettre un problème en équation', genre: 'Partie V', resume: 'Choisis l’inconnue, écris l’équation, résous et conclus : cagnotte, diligence, enclos, âge de Lucas…' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du saloon', genre: 'Glisser-associer', resume: '3x + 2 = 14, x + 3 = 7, solution 4 : accroche les dominos qui ont les mêmes solutions.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les wagonnets de la mine', genre: 'Glisser-déposer', resume: 'Aucune, une ou deux solutions ? Glisse chaque équation dans le bon wagonnet.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les pépites au lasso', genre: 'Jeu de tir', resume: 'Une équation s’affiche : attrape au lasso la pépite qui porte la bonne réponse.' },
              { id: 'avis', type: 'fw-avis', groupe: 'B', nom: 'Avis de recherche', genre: 'Partie I', resume: 'Trois suspects, une équation : démasque vite la valeur qui rend l’égalité vraie.' },
              { id: 'balance', type: 'fw-balance', groupe: 'B', nom: 'La balance du chercheur d’or', genre: 'Partie II', resume: 'Retire, partage, garde l’équilibre : choisis l’opération à faire des deux côtés pour isoler un sac x.' },
              { id: 'mine', type: 'fw-mine', groupe: 'B', nom: 'La mine aux deux galeries', genre: 'Partie III', resume: 'A × B = 0 : factorise si besoin, puis accroche dans chaque galerie la lanterne qui annule son facteur.' },
              { id: 'fers', type: 'fw-fers', groupe: 'B', nom: 'Le lancer de fers à cheval', genre: 'Partie IV', resume: 'x² = 49 : touche toutes les solutions avant de lancer, ou le cactus s’il n’y en a aucune.' },
              { id: 'telegraphe', type: 'fw-telegraphe', groupe: 'B', nom: 'Le télégraphe', genre: 'Partie V', resume: 'Un message arrive : choisis l’équation qui le traduit, résous-la et envoie la réponse.' }
            ]
          }),
          ch(11, 'Réciproque de Thalès', {
            calculatrice: true,
            theme: 'chantier',
            univers: 'Le Grand Chantier des parallèles',
            accroche: 'Cette poutre est-elle bien parallèle au sol ? Sur un chantier, on ne juge pas à l’œil : mesure, compare les rapports et prouve-le !',
            cours: {
              titre: 'Chapitre 11 · Réciproque et contraposée du théorème de Thalès',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1Dc-p6lcdYRumYmKfdDtj7SqtOBBVx0a6/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Rappel : le théorème', genre: 'Partie I', resume: 'Les droites sont parallèles : écris l’égalité des rapports et calcule une longueur, comme l’ombre du lampadaire.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La réciproque', genre: 'Partie II', resume: 'Compare deux quotients sans arrondir, vérifie l’ordre des points et prouve que deux droites sont parallèles.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'La contraposée', genre: 'Partie III', resume: 'Rapports différents ? Prouve que les droites ne sont pas parallèles, et choisis le bon outil.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du maçon', genre: 'Glisser-associer', resume: '1,5/2 ; 3/4 ; 0,75 ; AM = 6 et AB = 8 : accroche les dominos dont les quotients sont égaux.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois bennes', genre: 'Glisser-déposer', resume: 'Théorème, réciproque ou contraposée ? Glisse chaque plan dans la benne du bon outil.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du niveau', genre: 'Jeu de tir', resume: 'Le niveau à bulle s’est ouvert ! Vise la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'inspecteur', type: 'rcinspecteur', groupe: 'B', nom: 'L’inspecteur du chantier', genre: 'Jeu de rapidité', resume: 'Parallèles ou pas ? Compare vite les rapports, et gare à l’ordre des points !' },
              { id: 'etagere', type: 'rcetagere', groupe: 'B', nom: 'L’étagère du menuisier', genre: 'Partie II', resume: 'Choisis le trou N pour que l’étagère soit parallèle au sol. Si elle penche, la bille roule !' },
              { id: 'grue', type: 'rcgrue', groupe: 'B', nom: 'La grue des produits en croix', genre: 'Parties II et III', resume: 'Calcule les deux produits en croix, pèse-les avec la grue, puis conclus.' },
              { id: 'mur', type: 'rcmur', groupe: 'B', nom: 'Le mur de la démonstration', genre: 'Parties II et III', resume: 'Monte la démonstration brique par brique, sans te laisser piéger par les briques fêlées.' },
              { id: 'missions', type: 'rcmissions', groupe: 'B', nom: 'Les missions du chef de chantier', genre: 'Problèmes', resume: 'Étagère, toboggan, pupitre, pont : prouve que c’est parallèle, puis calcule la longueur manquante.' }
            ]
          }),
          ch(12, 'Homothéties', {
            theme: 'cinema',
            univers: 'Le Studio Grand Écran',
            accroche: 'Une petite image sur la pellicule, une géante sur l’écran : c’est la magie du projecteur… et des homothéties. Silence, moteur, action !',
            cours: {
              titre: 'Chapitre 12 · Homothéties',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/15OWx8Ej5kSsvL5XpxV1h8qzAG-TZ_-1T/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Définition', genre: 'Partie I', resume: 'Centre, rapport positif ou négatif : place l’image d’un point, calcule OM′ et retrouve le rapport.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Propriétés', genre: 'Partie II', resume: 'Ce qui est conservé, et ce qui change : longueurs × |k|, aires × k², volumes × |k|³.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Triangles semblables', genre: 'Partie III', resume: 'Longueurs proportionnelles, angles égaux : reconnais des triangles semblables et mesure un immeuble.' },
              { id: 'zoom', type: 'ci-zoom', groupe: 'B', nom: 'Le zoom de la caméra', genre: 'Partie I', resume: 'Règle le rapport k pour que l’acteur remplisse exactement le cadre, puis lance le zoom.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos du clap', genre: 'Glisser-associer', resume: 'k = −2, une fraction, une figure, deux distances : accroche les dominos qui donnent le même rapport.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les boîtes à bobines', genre: 'Glisser-déposer', resume: 'Agrandissement, réduction ou même taille ? Range chaque homothétie dans sa boîte.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'La fontaine à soda', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise la bulle de soda qui porte la bonne réponse.' },
              { id: 'projecteur', type: 'ciprojecteur', groupe: 'B', nom: 'Le projecteur du studio', genre: 'Partie I', resume: 'Place A′, B′ et C′ sur le quadrillage, puis allume le projecteur : l’image est-elle parfaite ?' },
              { id: 'centre', type: 'cicentre', groupe: 'B', nom: 'Le projecteur caché', genre: 'Parties I et II', resume: 'Un triangle et son image : retrouve où se cache le centre, puis le rapport.' },
              { id: 'ecran', type: 'ciecran', groupe: 'B', nom: 'Règle l’écran', genre: 'Parties I et II', resume: 'Fais glisser l’écran à la bonne distance de la lampe pour que l’ombre du dinosaure ait la taille voulue.' },
              { id: 'effets', type: 'cieffets', groupe: 'B', nom: 'Les effets spéciaux', genre: 'Partie II', resume: 'Le monstre change de taille : complète sa nouvelle hauteur, son aire et son volume.' },
              { id: 'doublures', type: 'cidoublures', groupe: 'B', nom: 'Le casting des doublures', genre: 'Partie III', resume: 'La vedette est un triangle : engage la doublure qui a la même forme, le triangle semblable.' }
            ]
          }),
          ch(13, 'Algorithmique : instructions conditionnelles', {
            theme: 'arcade',
            univers: 'La Salle d’arcade Pixel Club',
            accroche: 'Si tu as un jeton, alors tu joues, sinon tu regardes ! Conditions, capteurs et boucles : apprends aux machines à décider avec Bip.',
            cours: {
              titre: 'Chapitre 13 · Algorithmique : instructions conditionnelles',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1y_1IIpGDD5li5-8hEklT_EszHoV8l7fT/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les conditions', genre: 'Partie I', resume: 'Vraie ou fausse ? Compare, combine avec et, ou, non, et traduis « x ⩾ 10 » pour Scratch.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Si… alors… sinon', genre: 'Partie II', resume: 'Le prix du cinéma, la livraison gratuite, glace ou vapeur : que dit le lutin ? Complète les scripts.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Capteurs et « répéter jusqu’à »', genre: 'Partie III', resume: 'Quand la boucle s’arrête-t-elle ? Nombre mystère, Syracuse, voiture autonome et labyrinthe.' },
              { id: 'jetons', type: 'ar-jetons', groupe: 'B', nom: 'Les jetons gagnants', genre: 'Partie I', resume: 'Lis la condition en blocs Scratch et touche tous les jetons de 1 à 9 qui la rendent vraie.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos du Pixel Club', genre: 'Glisser-associer', resume: 'x ⩾ 10, « au moins 10 », x > 9, non (x < 10) : accroche les dominos qui disent la même chose.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les bornes à brancher', genre: 'Glisser-déposer', resume: 'Si… alors, si… sinon ou répéter jusqu’à ? Glisse chaque règle du jeu dans la borne du bon bloc.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les capsules folles', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise avec le joystick laser la capsule qui porte la bonne réponse.' },
              { id: 'buzzer', type: 'ar-buzzer', groupe: 'B', nom: 'Le buzzer logique', genre: 'Jeu de rapidité', resume: 'a = 7 et b = −3 : la condition affichée est-elle vraie ou fausse ? Frappe vite le bon buzzer.' },
              { id: 'portique', type: 'ar-portique', groupe: 'B', nom: 'Le portique', genre: 'Partie I', resume: 'Règle la condition du portique pour laisser entrer les bons visiteurs. Gare aux valeurs limites !' },
              { id: 'flipper', type: 'ar-flipper', groupe: 'B', nom: 'Le flipper à tickets', genre: 'Partie II', resume: 'La bille part vers vrai ou vers faux à chaque bumper : dans quelle sortie va-t-elle tomber ?' },
              { id: 'pince', type: 'ar-pince', groupe: 'B', nom: 'La pince à peluches', genre: 'Partie III', resume: 'La pince avance jusqu’à ce que la condition soit vraie : quelle peluche va-t-elle attraper ?' },
              { id: 'labyrinthe', type: 'ar-laby', groupe: 'B', nom: 'Le labyrinthe des néons', genre: 'Parties II et III', resume: 'Complète le programme de Bip : tourner à chaque dalle de couleur, et s’arrêter sur le trophée.' }
            ]
          }),
          ch(14, 'Identités remarquables', {
            theme: 'chimie',
            univers: 'Le Labo des identités',
            accroche: 'Trois formules à connaître, et 99² se calcule de tête ! Enfile ta blouse : dose, mélange et sépare les expressions pour développer, factoriser et résoudre.',
            cours: {
              titre: 'Chapitre 14 · Identités remarquables',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1HphlwBkwBDp_6NL0in_L2CKnvC5TdzSe/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les trois identités remarquables', genre: 'Partie I', resume: 'Complète les trois identités, vérifie-les avec des nombres et sur le carré découpé, évite l’erreur classique.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Développer', genre: 'Partie II', resume: 'Repère a et b, développe (x + 5)², (3x − 2)² ou (2x + 7)(2x − 7), et calcule 98² de tête.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Factoriser', genre: 'Partie III', resume: 'Transforme a² − b² en (a + b)(a − b), reconnais ce qui se factorise et retrouve les côtés d’un rectangle.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Résoudre une équation', genre: 'Partie IV', resume: 'Résous x² = 49 ou 4x² − 25 = 0 en factorisant : deux solutions, une seule ou aucune ?' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos du labo', genre: 'Glisser-associer', resume: '(x + 3)², x² + 6x + 9, (x + 3)(x + 3) : accroche les dominos qui portent la même expression.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Le classement des échantillons', genre: 'Glisser-déposer', resume: '(a + b)², (a − b)² ou (a + b)(a − b) ? Glisse chaque échantillon dans le flacon de son identité.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du bécher', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise la bulle qui porte la bonne réponse avant qu’elle s’échappe.' },
              { id: 'etiquettes', type: 'labetiquettes', groupe: 'B', nom: 'Le contrôle des étiquettes', genre: 'Jeu de rapidité', resume: '(x + 2)² = x² + 4 ? Vérifie vite l’égalité collée sur chaque flacon : juste ou fausse ?' },
              { id: 'dosage', type: 'labdosage', groupe: 'B', nom: 'Le dosage exact', genre: 'Partie II', resume: '(x + ?)² = x² + 10x + ? : verse les nombres manquants dans la formule, puis mélange.' },
              { id: 'eclair', type: 'labeclair', groupe: 'B', nom: 'Le calcul éclair', genre: 'Calcul mental', resume: '99², 52 × 48, 35² − 34² : trouve la bonne décomposition et calcule de tête comme le savant.' },
              { id: 'separateur', type: 'labseparateur', groupe: 'B', nom: 'Le séparateur', genre: 'Partie III', resume: 'Choisis a et b pour séparer 9x² − 16 en deux facteurs. Attention aux expressions qui ne se séparent pas !' },
              { id: 'thermo', type: 'labthermo', groupe: 'B', nom: 'Le thermomètre à solutions', genre: 'Partie IV', resume: 'Place toutes les solutions de l’équation sur le thermomètre gradué, ou prouve qu’il n’y en a aucune.' }
            ]
          }),
          ch(15, 'Probabilités', {
            theme: 'explorateurs',
            univers: 'La Jungle du hasard',
            accroche: 'Totems, sacs de fruits, dalles du temple : dans la jungle, tout est affaire de chances. Calcule les probabilités pour guider l’expédition !',
            cours: {
              titre: 'Chapitre 15 · Probabilités',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1VF5OlfcyWWaSTf1rggWKwSXopPwPZcIo/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les mots du hasard', genre: 'Partie I', resume: 'Issue, événement, contraire, incompatibles : apprends le vocabulaire avec un dé, une roue et des lettres.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Calculer une probabilité', genre: 'Partie II', resume: 'Issues favorables ÷ total, événement contraire, fraction, décimal ou pourcentage : pioche dans les sacs de fruits.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Deux épreuves', genre: 'Partie III', resume: 'Pièces, dés, cadenas, tirage sans remise : compte les cases d’un tableau à double entrée.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Fréquence et probabilité', genre: 'Partie IV', resume: 'Estime une probabilité avec un grand nombre d’essais et démasque les dés truqués.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de la jungle', genre: 'Glisser-associer', resume: '3/4 ; 0,75 ; 75 % ; un sac de fruits : accroche les dominos qui donnent la même probabilité.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois totems', genre: 'Glisser-déposer', resume: 'Impossible, possible ou certain ? Glisse chaque tablette devant le bon totem.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le lancer de noix de coco', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise le fruit géant qui porte la bonne réponse avant qu’il s’envole.' },
              { id: 'totem', type: 'hz-totem', groupe: 'B', nom: 'Le totem aux huit pierres', genre: 'Partie I', resume: 'Le totem annonce un événement ou son contraire : allume vite toutes les issues favorables.' },
              { id: 'sacs', type: 'hz-sacs', groupe: 'B', nom: 'Le choix du gorille', genre: 'Partie II', resume: 'Sac A ou sac B ? Trouve celui qui donne le plus de chances au gorille. Attention aux pièges !' },
              { id: 'recette', type: 'hz-recette', groupe: 'B', nom: 'Le sac sur mesure', genre: 'Partie II', resume: 'Ajoute ou retire des fruits pour obtenir exactement la probabilité demandée.' },
              { id: 'temple', type: 'hz-temple', groupe: 'B', nom: 'Les dalles du temple', genre: 'Partie III', resume: 'Allume toutes les dalles favorables du tableau à double entrée, puis donne la probabilité.' },
              { id: 'mystere', type: 'hz-mystere', groupe: 'B', nom: 'Le sac mystère', genre: 'Partie IV', resume: 'Pioche 10, 100, 1 000 fois, regarde la fréquence se stabiliser et devine ce que cache le sac.' }
            ]
          }),
          ch(16, 'Agrandissements, réductions et sections de solides', {
            calculatrice: true,
            theme: 'dinos',
            univers: 'Le Parc des dinosaures',
            accroche: 'Un bébé T-rex trois fois plus grand pèse vingt-sept fois plus lourd ! Coupe des fossiles, couve des œufs ronds et fais grandir les dinosaures.',
            cours: {
              titre: 'Chapitre 16 · Agrandissements, réductions et sections de solides',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/197Opo0lgPp1gmHEmffaOG0K8Vk_xcde2/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Sections planes de solides', genre: 'Partie I', resume: 'Disque, rectangle, carré ou triangle ? Reconnais la section, calcule ses dimensions et coupe une boule avec Pythagore.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Volume d’une boule', genre: 'Partie II', resume: 'V = 4/3 × π × r³ : trouve le rayon, calcule le volume exact d’un œuf rond, d’une demi-boule et d’un cornet.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Agrandissements et réductions', genre: 'Partie III', resume: 'Longueurs × k, aires × k², volumes × k³ : petit cône, pyramide tronquée, maquette et abreuvoir à moitié rempli.' },
              { id: 'potion', type: 'dn-potion', groupe: 'B', nom: 'La potion de croissance', genre: 'Partie III', resume: 'L’œuf grandit ! Dose la peinture de sa coquille (une aire) et l’eau qui le remplit (un volume).' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos des fossiles', genre: 'Glisser-associer', resume: 'k = 1/2, aires × 1/4, volumes × 1/8, un cône coupé : accroche les dominos qui donnent le même rapport.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois enclos', genre: 'Glisser-déposer', resume: 'Rectangle, disque ou triangle ? Glisse chaque fossile coupé vers l’enclos de sa section.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du geyser', genre: 'Jeu de tir', resume: 'Une question sur le chapitre s’affiche : vise la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'course', type: 'dncourse', groupe: 'B', nom: 'La fuite devant le T-rex', genre: 'Jeu de rapidité', resume: 'Il a faim et il se rapproche ! Passe par la bonne porte pour garder ton avance.' },
              { id: 'scie', type: 'dnscie', groupe: 'B', nom: 'La scie à fossiles', genre: 'Parties I et III', resume: 'Règle la scie à la bonne hauteur pour obtenir exactement la section demandée.' },
              { id: 'nids', type: 'dnnids', groupe: 'B', nom: 'Les nids de la couveuse', genre: 'Partie II', resume: 'Rayon ou diamètre ? Calcule le volume de chaque œuf rond et pose-le dans le bon nid.' },
              { id: 'croissance', type: 'dncroissance', groupe: 'B', nom: 'La machine à grandir', genre: 'Partie III', resume: 'Le bébé devient géant : × k, × k² ou × k³ ? Tire le bon levier pour ses griffes, sa peau et sa masse.' },
              { id: 'volcan', type: 'dnvolcan', groupe: 'B', nom: 'Le volcan décapité', genre: 'Parties I et III', resume: 'L’éruption a emporté le sommet du cône : calcule le cratère, le petit cône disparu et ce qui reste.' }
            ]
          }),
          ch(17, 'Grandeurs composées : vitesses et débits', {
            calculatrice: true,
            theme: 'heros',
            univers: 'Les Super-Héros de Turboville',
            accroche: 'Comète fonce à 50 m/s, Aqua déverse 60 litres par minute, Volt compte les kilowattheures : calcule vite et bien pour sauver la ville !',
            cours: {
              titre: 'Chapitre 17 · Grandeurs composées : vitesses et débits',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1APGJBtJgHU2HvwvwLFmY5u-fBHYZtfx_/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Produit ou quotient ?', genre: 'Partie I', resume: 'kWh, €/kg, g/cm³, hab/km² : lis l’unité pour savoir s’il faut multiplier ou diviser.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'La vitesse moyenne', genre: 'Partie II', resume: 'Calcule une vitesse, une distance ou une durée, et ne confonds plus 1,5 h avec 1 h 50 min.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Le débit', genre: 'Partie III', resume: 'Baignoire, piscine, téléchargement : combien de litres, combien de temps avant que ça déborde ?' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Les conversions', genre: 'Partie IV', resume: 'Des km/h aux m/s, des L/min aux m³/h : change d’unité sans te tromper de sens.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos de la ligue', genre: 'Glisser-associer', resume: '36 km/h et 10 m/s ; 30 km en 30 min et 60 km/h : accroche les dominos qui disent la même chose.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois blasons', genre: 'Glisser-déposer', resume: 'Grandeur simple, produit ou quotient ? Glisse chaque fiche sur le bon blason.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Le canon à eau d’Aqua', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise la bulle qui porte la bonne réponse avant qu’elle s’envole.' },
              { id: 'duel', type: 'sh-duel', groupe: 'B', nom: 'Le duel des bolides', genre: 'Partie IV', resume: '25 m/s contre 80 km/h : qui gagne la course ? Convertis de tête et touche le plus rapide.' },
              { id: 'sauvetage', type: 'sh-sauvetage', groupe: 'B', nom: 'Le sauvetage express', genre: 'Partie II', resume: 'Règle la vitesse ou la distance de vol de Comète pour arriver pile à temps sur le toit.' },
              { id: 'horloge', type: 'sh-horloge', groupe: 'B', nom: 'L’horloge de la mairie', genre: 'Partie II', resume: 'Le Professeur Bouchon a déréglé l’horloge ! Calcule la durée et remets les aiguilles à l’heure d’arrivée.' },
              { id: 'lances', type: 'sh-lances', groupe: 'B', nom: 'Les lances d’Aqua', genre: 'Partie III', resume: 'Ouvre les bonnes lances à eau pour remplir le réservoir exactement dans le temps prévu.' },
              { id: 'centrale', type: 'sh-centrale', groupe: 'B', nom: 'La centrale de Volt', genre: 'Partie I', resume: 'Puissance × durée = énergie : règle la durée des machines pour vider la batterie sans gaspiller.' }
            ]
          }),
          ch(18, 'Puissances et écriture scientifique', {
            calculatrice: true,   // cachée dans les jeux où elle donnerait la réponse
            theme: 'insectes',
            univers: 'La Fourmilière des puissances',
            accroche: 'Une fourmi, puis 3, puis 9, puis 27… Du virus à la galaxie, les insectes t’apprennent à dompter les très grands et les très petits nombres !',
            cours: {
              titre: 'Chapitre 18 · Puissances et écriture scientifique',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1ezTp4Ck3sCYBMq9Kxdk7zQSbeoKniedg/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Puissances d’un nombre', genre: 'Partie I', resume: '2⁵, (−3)², 5⁻² ou 7⁰ : calcule de tête, repère le signe et ne tombe pas dans le piège des parenthèses.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Règles de calcul', genre: 'Partie II', resume: 'Produit, quotient, puissance de puissance : compte les facteurs pour écrire une seule puissance.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Puissances de 10 et préfixes', genre: 'Partie III', resume: 'De nano à giga : passe de 10⁻⁶ à 0,000 001, convertis des micromètres et des gigaoctets.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Écriture scientifique', genre: 'Partie IV', resume: 'Écris 45 000 ou 0,000 52 en écriture scientifique, compare et calcule avec les puissances de 10.' },
              { id: 'dominos', type: 'dominos', groupe: 'B', nom: 'Les dominos des ouvrières', genre: 'Glisser-associer', resume: '10³, 1 000, kilo : accroche les dominos qui désignent le même nombre.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les trois galeries', genre: 'Glisser-déposer', resume: 'Négatif, entre 0 et 1, ou 1 et plus ? Range chaque graine dans la bonne galerie.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les gouttes de rosée', genre: 'Jeu de tir', resume: 'Une question s’affiche : vise la goutte qui porte la bonne réponse avant qu’elle s’évapore.' },
              { id: 'bonds', type: 'fm-bonds', groupe: 'B', nom: 'Les bonds de la sauterelle', genre: 'Partie III', resume: '0,001, méga, 10⁵ × 10⁻⁷ : fais vite sauter la sauterelle sur la bonne puissance de 10.' },
              { id: 'nid', type: 'fm-nid', groupe: 'B', nom: 'Le nid qui grandit', genre: 'Partie I', calculatrice: false, resume: 'La colonie triple chaque jour : quel exposant pour 81 fourmis ? Et s’il ne reste que 1/8 de la feuille ?' },
              { id: 'chenille', type: 'fm-chenille', groupe: 'B', nom: 'La chenille aux facteurs', genre: 'Partie II', calculatrice: false, resume: 'Un anneau par facteur : donne à la chenille la bonne longueur pour écrire une seule puissance.' },
              { id: 'virgule', type: 'fm-virgule', groupe: 'B', nom: 'La coccinelle virgule', genre: 'Partie IV', calculatrice: false, resume: 'Pose la coccinelle après le bon chiffre et règle l’exposant : voilà l’écriture scientifique !' },
              { id: 'defile', type: 'fm-defile', groupe: 'B', nom: 'Le défilé des tailles', genre: 'Partie IV', resume: 'Du virus au Soleil : range quatre tailles en écriture scientifique, de la plus petite à la plus grande.' }
            ]
          }),
          ch(19, 'Problèmes ouverts : trigonométrie, Thalès et calcul littéral', {
            calculatrice: true,
            theme: 'vikings',
            univers: 'Le Village viking des énigmes',
            accroche: 'Hauteur d’un sapin, corde du mât, enclos des moutons : comprends, dessine, choisis ton outil, et tout le village t’acclamera !',
            cours: {
              titre: 'Chapitre 19 · Problèmes ouverts : trigonométrie, Thalès et calcul littéral',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1CnM-uRSU0jbmMFRvhEnCtoj_HoeltRsU/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'La démarche', genre: 'Partie I', resume: 'Comprendre, schématiser, choisir un outil, calculer, conclure : les cinq étapes d’un problème.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Le bon outil', genre: 'Partie II', resume: 'Pythagore, trigonométrie, Thalès ou équation ? Reconnais l’outil, puis calcule de tête.' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les problèmes rédigés', genre: 'Partie III', resume: 'Complète des solutions entières, de la figure jusqu’à la phrase de conclusion.' },
              { id: 'croquis', type: 'vk-croquis', groupe: 'B', nom: 'Le croquis du scalde', genre: 'Étape « figure »', resume: 'Une histoire, trois croquis : lequel la traduit ? Aucun calcul, juste bien placer les nombres.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos des runes', genre: 'Glisser-associer', resume: 'Une figure, une longueur : accroche chaque problème à sa réponse.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les quatre boucliers', genre: 'Glisser-déposer', resume: 'Pythagore, trigonométrie, Thalès ou équation : glisse chaque problème sur le bon bouclier.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les bulles du fjord', genre: 'Jeu de tir', resume: 'Charge la catapulte et vise la bulle qui porte la bonne réponse.' },
              { id: 'drakkar', type: 'vk-sac', groupe: 'B', nom: 'Le chargement du drakkar', genre: 'Partie I', resume: 'Embarque les données utiles, laisse les autres à quai, puis choisis le bon outil.' },
              { id: 'saga', type: 'vk-saga', groupe: 'B', nom: 'La saga dans l’ordre', genre: 'Parties I et III', resume: 'Le conteur a mélangé sa solution : remets les cinq étapes dans l’ordre.' },
              { id: 'loki', type: 'vk-loki', groupe: 'B', nom: 'Loki bluffe-t-il ?', genre: 'Partie I', resume: 'Un sapin de 150 m, une hauteur plus longue que l’échelle… Repère les résultats impossibles !' },
              { id: 'sapin', type: 'vk-sapin', groupe: 'B', nom: 'Le pont de sapin', genre: 'Parties II et III', resume: 'Calcule la hauteur du sapin et plante le drapeau là où la cime va tomber.' },
              { id: 'coffre', type: 'vk-tresor', groupe: 'B', nom: 'Le coffre du jarl', genre: 'Partie II', resume: 'Trouve l’équation qui traduit l’énigme, puis règle le cadenas sur la solution.' }
            ]
          }),
          ch(20, 'Algorithmique : sujets DNB Scratch', {
            theme: 'lutins',
            univers: 'L’Atelier des lutins de Noël',
            accroche: 'Pistache programme l’atelier du Père Noël avec Scratch ! Suis les variables, dessine des guirlandes, invente tes blocs et dompte le hasard, comme au brevet.',
            cours: {
              titre: 'Chapitre 20 · Algorithmique : sujets DNB Scratch',
              /* PDF du cours. Le fichier doit être partagé « Tous les utilisateurs disposant du lien » pour que les élèves puissent l'ouvrir. */
              url: 'https://drive.google.com/file/d/1ohlYZ_JIM_udX4GnS1SIfzAaCa59NPju/view'
            },
            games: [
              { id: 'partie1', type: 'exo', partie: 'p1', groupe: 'A', nom: 'Les briques de base', genre: 'Partie I', resume: 'Variables, boucles, conditions : fais le tableau de suivi et traduis un programme de calcul par une expression.' },
              { id: 'partie2', type: 'exo', partie: 'p2', groupe: 'A', nom: 'Se déplacer et dessiner', genre: 'Partie II', resume: 'Polygones, angles de rotation, escaliers : où est le lutin, et que dessine-t-il ?' },
              { id: 'partie3', type: 'exo', partie: 'p3', groupe: 'A', nom: 'Les blocs personnalisés', genre: 'Partie III', resume: 'Un nom, un paramètre, et le bloc fait tout le travail : lis et complète les frises du brevet.' },
              { id: 'partie4', type: 'exo', partie: 'p4', groupe: 'A', nom: 'Le hasard', genre: 'Partie IV', resume: 'Nombre aléatoire, simulation de dé, nombre mystère et jeu de la cible : prévois les résultats.' },
              { id: 'dire', type: 'lu-dire', groupe: 'B', nom: 'Que dit le lutin ?', genre: 'Partie I', resume: 'Un petit script en vrais blocs : suis-le de haut en bas et touche le nombre que le lutin va dire.' },
              { id: 'dominos', type: 'dominos', groupe: 'off', nom: 'Les dominos des lutins', genre: 'Glisser-associer', resume: 'Une suite de calculs, une expression factorisée ou développée : accroche les programmes qui donnent le même résultat.' },
              { id: 'tri', type: 'tri', groupe: 'B', nom: 'Les jouets à réparer', genre: 'Glisser-déposer', resume: 'Un programme, une erreur : compteur, angle, condition ou départ ? Porte le jouet sur le bon établi.' },
              { id: 'bulles', type: 'bulles', groupe: 'B', nom: 'Les boules du sapin', genre: 'Jeu de tir', resume: 'Une question flash s’affiche : lance une boule de neige sur la boule qui porte la bonne réponse.' },
              { id: 'suivi', type: 'lu-suivi', groupe: 'B', nom: 'La chaîne des jouets', genre: 'Partie I', resume: 'Remplis le tableau de suivi des variables, passage après passage, pour faire tourner la chaîne.' },
              { id: 'colis', type: 'lu-colis', groupe: 'B', nom: 'Le tri des colis', genre: 'Jeu de rapidité', resume: 'Pair, multiple de 5, plus grand que 20 ? Suis le programme et envoie vite le colis dans le bon traîneau.' },
              { id: 'guirlande', type: 'lu-guirlande', groupe: 'B', nom: 'La guirlande programmée', genre: 'Partie II', resume: 'Règle les nombres du programme pour que la guirlande suive exactement le modèle.' },
              { id: 'vitrine', type: 'lu-vitrine', groupe: 'B', nom: 'La vitrine de Noël', genre: 'Partie III', resume: 'Compose un programme avec les blocs « cadeau » et « sapin » pour reproduire la vitrine.' },
              { id: 'hotte', type: 'lu-hotte', groupe: 'B', nom: 'La hotte du hasard', genre: 'Partie IV', resume: 'Règle la condition pour fabriquer environ 300 oursons sur 1 000 jouets, puis lance la simulation.' }
            ]
          })
        ]
      }
    ]
  };

  MJ.DATA.niveau = id => MJ.DATA.niveaux.find(n => n.id === id);
  MJ.DATA.chapitre = (nid, cid) => (MJ.DATA.niveau(nid) || { chapitres: [] }).chapitres.find(c => c.id === cid);
})(window.MJ);
