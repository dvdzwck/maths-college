/* Carnet de cours du chapitre 4 de 5e « Traiter des données statistiques ».
   Source : la leçon de David « [cours]Traiter des donnees statistiques.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Organiser des données, II. Représenter des données, III. Calculer une moyenne.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch04'];
  const { frac } = MJ.U, { tab, barres, camembert, courbe } = MJ.Safari;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Organiser des données', court: 'Organiser',
      blocs: [
        { t: 'ex', titre: 'L’enquête des délégués', html:
          `<p>Les délégués ont demandé à chaque élève de la classe combien de frères et sœurs il a : 1 ; 0 ; 2 ; 1 ; 1 ; 3 ; 0 ; 1 ; 2… Pour y voir clair, il faut <strong>ranger</strong> ces données.</p>` },
        { t: 'def', html:
          `<ul>
             <li>La <strong>population</strong> est l’ensemble étudié (ici : les élèves de la classe). Le <strong>caractère</strong> est ce que l’on étudie (le nombre de frères et sœurs).</li>
             <li>L’<strong>effectif</strong> d’une valeur est le nombre de fois où cette valeur apparaît. L’<strong>effectif total</strong> est le nombre total de données.</li>
             <li>La <strong>fréquence</strong> d’une valeur est :</li>
           </ul>
           <p class="c-big">fréquence = ${frac('effectif de la valeur', 'effectif total')}</p>
           <p>Elle peut s’écrire sous forme de <strong>fraction</strong>, de nombre <strong>décimal</strong> ou de <strong>pourcentage</strong>. La somme des fréquences vaut 1 (100 %).</p>` },
        { t: 'ex', html:
          `${tab([
            ['Frères et sœurs', '0', '1', '2', '3', 'Total'],
            ['Effectif', 5, 10, 6, 4, 25],
            ['Fréquence (fraction)', frac(5, 25), frac(10, 25), frac(6, 25), frac(4, 25), 1],
            ['Fréquence (décimal)', '0,2', '0,4', '0,24', '0,16', 1],
            ['Fréquence (%)', '20 %', '40 %', '24 %', '16 %', '100 %']])}
           <p>10 élèves sur 25 ont un seul frère ou une seule sœur : c’est ${frac(10, 25)} = 0,4 = <strong>40 %</strong> de la classe.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Représenter des données', court: 'Représenter',
      blocs: [
        { t: 'meth', titre: 'Diagramme en barres', html:
          `<p>Chaque valeur est représentée par une barre dont la <strong>hauteur est proportionnelle à l’effectif</strong>. On choisit une échelle sur l’axe vertical et on donne un titre au diagramme.</p>
           ${barres({ labels: ['0', '1', '2', '3'], vals: [5, 10, 6, 4], pas: 2, max: 10, axe: 'effectif', titre: 'frères et sœurs' })}
           <p>Il permet de <strong>comparer</strong> facilement les effectifs.</p>` },
        { t: 'meth', titre: 'Diagramme circulaire', html:
          `<p>Chaque valeur est représentée par un secteur dont l’<strong>angle est proportionnel à l’effectif</strong>. Le disque entier (360°) représente l’effectif total.</p>
           <p class="c-big">angle = fréquence × 360°</p>
           <p>Il permet de visualiser la <strong>part</strong> de chaque valeur dans le tout.</p>` },
        { t: 'ex', titre: 'Comment venez-vous au collège ?', html:
          `${tab([['Transport', 'pied', 'vélo', 'bus', 'voiture', 'Total'], ['Effectif', 9, 3, 12, 6, 30], ['Angle', '108°', '36°', '144°', '72°', '360°']])}
           <ul><li>30 élèves ↔ 360°, donc 1 élève ↔ 360 ÷ 30 = <strong>12°</strong>.</li><li>Pied : 9 × 12 = 108° ; bus : 12 × 12 = 144°…</li></ul>
           ${camembert([{ nom: 'pied', val: 9 }, { nom: 'vélo', val: 3 }, { nom: 'bus', val: 12 }, { nom: 'voiture', val: 6 }])}` },
        { t: 'meth', titre: 'Graphique cartésien', html:
          `<p>Quand on suit l’<strong>évolution</strong> d’une grandeur (dans le temps, par exemple), on place des points dans un repère puis on les relie.</p>
           ${courbe({ xs: [0, 3, 6, 9, 12, 15, 18, 21, 24], ys: [6, 4, 5, 11, 16, 18, 14, 10, 7], pas: 4, max: 20, ux: ' h', axe: 'température (°C)', titre: 'heure de la journée' })}
           <ul><li>La température maximale est 18 °C, atteinte à 15 h ; la minimale est 4 °C, à 3 h.</li><li>Entre 6 h et 15 h, la température augmente ; ensuite, elle diminue.</li></ul>` },
        { t: 'ret', titre: 'Choisir sa représentation', html:
          `<ul>
             <li><strong>comparer</strong> des effectifs : diagramme en barres ;</li>
             <li>montrer la <strong>part</strong> de chaque valeur dans un tout : diagramme circulaire ;</li>
             <li>montrer une <strong>évolution</strong> : graphique cartésien.</li>
           </ul><p>Un tableur (comme LibreOffice Calc) permet de construire ces représentations rapidement.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Calculer une moyenne', court: 'Moyenne',
      blocs: [
        { t: 'ex', titre: 'Le basket', html:
          `<p>Sur ses 5 derniers matchs, Ayoub a marqué 12 ; 8 ; 15 ; 6 et 14 points. Combien de points marque-t-il « en moyenne » par match ?</p>` },
        { t: 'def', html:
          `<p>La <strong>moyenne</strong> d’une série de données est le quotient de la <strong>somme de toutes les données</strong> par l’<strong>effectif total</strong> :</p>
           <p class="c-big">moyenne = ${frac('somme des valeurs', 'nombre de valeurs')}</p>
           <p>C’est la valeur que prendrait chaque donnée si toutes étaient égales (on « égalise » les valeurs).</p>` },
        { t: 'ex', titre: 'Le basket, suite', html:
          `<p>${frac('12 + 8 + 15 + 6 + 14', 5)} = ${frac(55, 5)} = 11</p><p>Ayoub marque en moyenne <strong>11 points</strong> par match.</p>` },
        { t: 'ex', titre: 'Avec un tableau', html:
          `<p>Pour la classe des frères et sœurs, on multiplie chaque valeur par son effectif :</p>
           ${tab([['Frères et sœurs', '0', '1', '2', '3', 'Total'], ['Effectif', 5, 10, 6, 4, 25]])}
           <p>${frac('0 × 5 + 1 × 10 + 2 × 6 + 3 × 4', 25)} = ${frac(34, 25)} = <strong>1,36</strong></p>` },
        { t: 'att', html: `<p>En moyenne, il y a 1,36 frère ou sœur par élève : une moyenne n’est <strong>pas forcément</strong> une des valeurs de la série !</p>` }
      ]
    }
  ];
})(window.MJ);
