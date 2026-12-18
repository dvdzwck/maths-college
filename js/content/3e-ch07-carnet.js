/* Carnet de cours du chapitre 7 de 3e « Statistiques ».
   Source : la leçon de David « [cours]Statistiques.tex » (Drive, Mes cours de collège, 3e).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Effectifs et fréquences, II. Moyenne, III. Médiane, IV. Étendue, V. Quartiles et boîte à moustaches.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch07'];
  const { frac } = MJ.U;
  const { tableau, boite } = MJ.Stat;
  const f = frac;
  const ac = (t, n) => `<span class="st-acc"><span>${t}</span><small>${n}</small></span>`;   // accolade « 3 valeurs »

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Effectifs et fréquences d’une donnée', court: 'Fréquences',
      blocs: [
        { t: 'def', titre: 'Population, effectif et fréquence', html:
          `<p>Lors d’une enquête statistique, on recueille une liste de valeurs : les <strong>données</strong>.</p>
           <ul>
             <li>L’<strong>effectif</strong> d’une donnée est le nombre de fois où cette donnée apparaît dans la série.</li>
             <li>L’<strong>effectif total</strong> est le nombre total de données de la série (la somme de tous les effectifs).</li>
             <li>La <strong>fréquence</strong> d’une donnée est la proportion de son effectif par rapport à l’effectif total.</li>
           </ul>` },
        { t: 'ex', titre: 'Le temps passé à faire ses devoirs le week-end', html:
          `<table class="st-tab"><tr><th>Temps passé</th><td>0 min</td><td>30 min</td><td>1 h</td><td>2 h</td><td>3 h</td><th>Total</th></tr>
             <tr><th>Effectif</th><td>3</td><td>5</td><td>9</td><td>6</td><td>2</td><td class="st-tot">25</td></tr>
             <tr><th>Fréquence</th><td>${f(3, 25)} = 0,12</td><td>${f(5, 25)} = 0,2</td><td>${f(9, 25)} = 0,36</td><td>${f(6, 25)} = 0,24</td><td>${f(2, 25)} = 0,08</td><td class="st-tot">1</td></tr></table>
           <p class="st-q">Effectif : 6 élèves ont passé 2 h à faire leurs devoirs.<br>
           Effectif total : 3 + 5 + 9 + 6 + 2 = 25 élèves ont répondu.<br>
           Fréquence : la fréquence des élèves ayant passé 30 min est ${f(5, 25)} = 0,2, soit 20 %.</p>` },
        { t: 'prop', titre: 'Formules de la fréquence', html:
          `<p class="c-big">Fréquence = ${f('effectif de la donnée', 'effectif total')} &nbsp;&nbsp; Fréquence en % = ${f('effectif', 'effectif total')} × 100</p>
           <ul>
             <li>Une fréquence est toujours comprise entre <strong>0 et 1</strong> (ou entre 0 % et 100 %).</li>
             <li>La somme de toutes les fréquences d’une série est toujours égale à <strong>1</strong> (ou à <strong>100 %</strong>).</li>
           </ul>` },
        { t: 'ex', titre: 'Le nombre de prénoms dans une classe', html:
          `${tableau({ titre: 'Nombre de prénoms', valeurs: [1, 2, 3, 4], effectifs: [3, 12, 9, 6], lignes: ['eff', 'freq'], total: true })}
           <p>12 élèves sur 30 ont deux prénoms. La fréquence s’écrit :</p>
           <p class="c-big">en fraction ${f(12, 30)} = ${f(2, 5)} &nbsp;·&nbsp; en écriture décimale 12 ÷ 30 = 0,4 &nbsp;·&nbsp; en pourcentage 0,4 × 100 = 40 %</p>` },
        { t: 'ex', titre: 'À toi de jouer : le sac de billes', html:
          `<p>Dans un sac de 40 billes, il y a 10 billes rouges, 18 bleues et des vertes.</p>
           <p class="st-q">Billes vertes : 40 − (10 + 18) = 12. Fréquence des bleues : ${f(18, 40)} = ${f(9, 20)} = 0,45 = 45 %.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Moyenne d’une série statistique', court: 'Moyenne',
      blocs: [
        { t: 'def', titre: 'Moyenne simple', html:
          `<p>La <strong>moyenne</strong> d’une série est le quotient de la somme de toutes les valeurs par l’effectif total :</p>
           <p class="c-big">Moyenne = ${f('somme de toutes les valeurs', 'effectif total')} &nbsp;⟺&nbsp; Somme des valeurs = moyenne × effectif total</p>` },
        { t: 'ex', titre: 'Les notes d’anglais de Damien', html:
          `<p>Damien a eu 15 ; 20 ; 12 et 3. Moyenne = ${f('15 + 20 + 12 + 3', 4)} = ${f(50, 4)} = <strong>12,5</strong>.</p>
           <p class="st-q">→ Pour obtenir le même total de 50 points en 4 devoirs, Damien aurait pu avoir 12,5 à chaque contrôle.</p>
           <p><strong>Problème inverse :</strong> quelle note au 5<sup>e</sup> contrôle pour avoir 13 de moyenne ?<br>
           Il faut au total 13 × 5 = 65 points ; il en a déjà 50 ; il lui manque 65 − 50 = <strong>15 points</strong> : au moins 15/20.</p>` },
        { t: 'def', titre: 'Moyenne pondérée', html:
          `<p>Quand la série est donnée par un tableau d’effectifs, ou que les valeurs ont des coefficients, on calcule une <strong>moyenne pondérée</strong> :</p>
           <p class="c-big">Moyenne pondérée = ${f('somme des produits (valeur × effectif ou coefficient)', 'somme des effectifs ou des coefficients')}</p>` },
        { t: 'ex', titre: 'Les notes à coefficients de Camille', html:
          `<p>Brevet blanc 12/20 (coef. 6) ; contrôles 9,5/20 et 14/20 (coef. 4) ; interrogations 16/20 et 18/20 (coef. 1).</p>
           <p class="c-big">${f('12 × 6 + 9,5 × 4 + 14 × 4 + 16 × 1 + 18 × 1', '6 + 4 + 4 + 1 + 1')} = ${f(200, 16)} = <strong>12,5</strong></p>
           <p class="st-q">Pour 13 de moyenne avec un 3<sup>e</sup> contrôle (coef. 4) : 20 × 13 = 260 points, il en manque 260 − 200 = 60, soit 60 ÷ 4 = 15/20.</p>` },
        { t: 'att', titre: 'Moyenne de moyennes', html:
          `<p>31 élèves ont ramassé en moyenne 11 kg de déchets, 19 autres en moyenne 5 kg. On ne fait <strong>pas</strong> ${f('11 + 5', 2)} = 8 : les deux classes n’ont pas le même effectif !</p>
           <p class="c-big">${f('31 × 11 + 19 × 5', '31 + 19')} = ${f(436, 50)} = <strong>8,72 kg</strong></p>` },
        { t: 'ret', titre: 'Bien interpréter une moyenne', html:
          `<p>Une classe qui a 12 de moyenne n’a pas que des 12 : si l’on répartissait équitablement tous les points entre les élèves, chacun aurait 12.<br>
           Pour 27 élèves ayant 12 de moyenne, la somme des notes vaut 27 × 12 = 324 points.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Médiane d’une série statistique', court: 'Médiane',
      blocs: [
        { t: 'def', titre: 'Médiane d’une série', html:
          `<p>Les valeurs étant rangées dans l’<strong>ordre croissant</strong>, la <strong>médiane</strong> (notée <em>Me</em>) est un nombre qui partage la série en <strong>deux groupes de même effectif</strong> :</p>
           <ul><li>un groupe de valeurs <strong>inférieures ou égales</strong> à la médiane ;</li><li>un groupe de valeurs <strong>supérieures ou égales</strong> à la médiane.</li></ul>` },
        { t: 'att', titre: 'On range d’abord !', html: `<p>Avant de chercher une médiane, il est <strong>obligatoire</strong> de ranger les valeurs dans l’ordre croissant.</p>` },
        { t: 'ex', titre: 'Effectif impair, effectif pair', html:
          `<p><strong>7 notes</strong> de Camille : 10 ; 8 ; 15 ; 11 ; 13 ; 9 ; 14. Rangées :</p>
           <p class="c-big">${ac('8 ; 9 ; 10', '3 valeurs')} ; <span class="st-me">11</span> ; ${ac('13 ; 14 ; 15', '3 valeurs')}</p>
           <p>La 4<sup>e</sup> valeur partage la série en deux groupes de 3 : <strong>Me = 11</strong>. <span class="st-q">Effectif impair : la médiane est une valeur de la série.</span></p>
           <p><strong>8 notes</strong> (Camille a eu 17 en plus) :</p>
           <p class="c-big">${ac('8 ; 9 ; 10 ; <b>11</b>', '4 valeurs')} &nbsp;|&nbsp; ${ac('<b>13</b> ; 14 ; 15 ; 17', '4 valeurs')}</p>
           <p>La médiane est entre la 4<sup>e</sup> (11) et la 5<sup>e</sup> valeur (13) : on prend leur moyenne, Me = ${f('11 + 13', 2)} = <strong>12</strong>.<br>
           <span class="st-q">Effectif pair : la médiane n’est pas forcément une valeur de la série.</span></p>` },
        { t: 'meth', titre: 'Beaucoup de valeurs : les effectifs cumulés croissants', html:
          `<p>40 notes d’un devoir commun, regroupées dans un tableau. Les <strong>ECC</strong> (effectifs cumulés croissants) donnent le rang de chaque note :</p>
           ${tableau({ titre: 'Notes', valeurs: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], effectifs: [2, 3, 4, 7, 3, 5, 6, 3, 1, 4, 2], lignes: ['eff', 'ecc'] })}
           <p>Les 6 occupent les rangs 1 et 2, les 7 les rangs 3 à 5, les 8 les rangs 6 à 9… La 13<sup>e</sup> valeur est 9 (rangs 10 à 16).</p>
           <p>Effectif 40 (pair) : deux groupes de 20. Les rangs 20 et 21 valent tous deux 11 (rangs 20 à 24), donc <strong>Me = ${f('11 + 11', 2)} = 11</strong>.</p>` },
        { t: 'ret', titre: 'Interpréter une médiane', html:
          `<p>Si la note médiane d’un contrôle est 13, <strong>au moins la moitié</strong> (50 %) des élèves ont une note inférieure ou égale à 13, et au moins la moitié ont une note supérieure ou égale à 13.</p>` },
        { t: 'ex', titre: 'À toi de jouer', html:
          `<p>Série A : 18 ; 7 ; 12 ; 15 ; 9 → 7 ; 9 ; <strong>12</strong> ; 15 ; 18, Me = 12.<br>
           Série B : 24 ; 19 ; 31 ; 20 ; 28 ; 22 → 19 ; 20 ; <strong>22 | 24</strong> ; 28 ; 31, Me = ${f('22 + 24', 2)} = 23.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Étendue d’une série statistique', court: 'Étendue',
      blocs: [
        { t: 'def', titre: 'Étendue', html:
          `<p>L’<strong>étendue</strong> d’une série est la différence entre la plus grande et la plus petite valeur :</p>
           <p class="c-big">Étendue = valeur maximale − valeur minimale</p>
           <ul>
             <li>La moyenne et la médiane sont des indicateurs de <strong>position</strong> : elles résument le niveau global.</li>
             <li>L’étendue est un indicateur de <strong>dispersion</strong> : plus elle est petite, plus les valeurs sont regroupées (série homogène) ; plus elle est grande, plus elles sont dispersées (série hétérogène).</li>
           </ul>` },
        { t: 'ex', titre: 'Comparer deux classes', html:
          `<p>En 3<sup>e</sup> A, les notes vont de 4 à 19 : étendue 19 − 4 = <strong>15 points</strong>.<br>
           En 3<sup>e</sup> B, les notes vont de 9 à 15 : étendue 15 − 9 = <strong>6 points</strong>.</p>
           <p class="st-q">→ Les résultats de la 3<sup>e</sup> B sont beaucoup plus homogènes (resserrés).</p>` },
        { t: 'ex', titre: 'Brest ou Strasbourg ?', html:
          `<p>Brest : 14 ; 15 ; 16 ; 15 ; 17 ; 16 ; 15 °C → étendue 17 − 14 = 3 °C.<br>
           Strasbourg : 8 ; 11 ; 18 ; 22 ; 19 ; 12 ; 15 °C → étendue 22 − 8 = 14 °C.</p>
           <p class="st-q">C’est à Brest que les températures ont été les plus régulières.</p>` },
        { t: 'ex', titre: 'Les archers Léo et Maya', html:
          `<p>Léo : 22 ; 24 ; 23 ; 25 ; 24 ; 23 ; 27. Maya : 12 ; 29 ; 15 ; 28 ; 30 ; 24 ; 30.</p>
           <p>Même moyenne (168 ÷ 7 = 24), mais médianes 24 et 28, étendues <strong>5</strong> et <strong>18</strong>.</p>
           <p class="st-q">Pour choisir l’archer le plus régulier, on regarde l’étendue : c’est Léo.</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Quartiles et boîte à moustaches', court: 'Quartiles',
      blocs: [
        { t: 'def', titre: 'Premier et troisième quartiles', html:
          `<p>Les valeurs étant rangées dans l’ordre croissant (effectif total <em>N</em>) :</p>
           <ul>
             <li>le <strong>premier quartile Q<sub>1</sub></strong> est la plus petite valeur de la série telle qu’<strong>au moins un quart (25 %)</strong> des données soient inférieures ou égales à Q<sub>1</sub> ;</li>
             <li>le <strong>troisième quartile Q<sub>3</sub></strong> est la plus petite valeur de la série telle qu’<strong>au moins trois quarts (75 %)</strong> des données soient inférieures ou égales à Q<sub>3</sub> ;</li>
             <li>l’<strong>écart interquartile</strong> est la différence <strong>Q<sub>3</sub> − Q<sub>1</sub></strong> : il mesure la dispersion autour de la médiane.</li>
           </ul>` },
        { t: 'meth', titre: 'Le rang de Q₁ et de Q₃', html:
          `<ol>
             <li>On calcule ${f('<em>N</em>', 4)} : le rang de Q<sub>1</sub> est l’entier égal ou juste au-dessus.</li>
             <li>On calcule ${f('3<em>N</em>', 4)} : le rang de Q<sub>3</sub> est l’entier égal ou juste au-dessus.</li>
           </ol>
           <p class="st-q">Contrairement à la médiane, Q<sub>1</sub> et Q<sub>3</sub> sont toujours des valeurs de la série.</p>` },
        { t: 'ex', titre: 'Dix notes', html:
          `<p class="c-big">6 ; 8 ; <span class="st-me">9</span> ; 10 ; 11 ; 12 ; 14 ; <span class="st-me">15</span> ; 16 ; 18</p>
           <p>${f(10, 4)} = 2,5 → 3<sup>e</sup> valeur : <strong>Q<sub>1</sub> = 9</strong>. Au moins 25 % des élèves ont une note inférieure ou égale à 9.<br>
           ${f('3 × 10', 4)} = 7,5 → 8<sup>e</sup> valeur : <strong>Q<sub>3</sub> = 15</strong>. Au moins 75 % des élèves ont une note inférieure ou égale à 15.<br>
           Écart interquartile : 15 − 9 = <strong>6</strong>.</p>` },
        { t: 'ex', titre: 'Avec les ECC (40 notes)', html:
          `${tableau({ titre: 'Notes', valeurs: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], effectifs: [2, 3, 4, 7, 3, 5, 6, 3, 1, 4, 2], lignes: ['ecc'] })}
           <p>${f(40, 4)} = 10 : Q<sub>1</sub> est la 10<sup>e</sup> valeur, <strong>Q<sub>1</sub> = 9</strong> (rangs 10 à 16).<br>
           ${f('3 × 40', 4)} = 30 : Q<sub>3</sub> est la 30<sup>e</sup> valeur, <strong>Q<sub>3</sub> = 12</strong> (rangs 25 à 30).</p>` },
        { t: 'def', titre: 'La boîte à moustaches', html:
          `<p>Une <strong>boîte à moustaches</strong> (ou diagramme en boîte) résume une série sur un axe gradué avec 5 indicateurs : le <strong>minimum</strong>, <strong>Q<sub>1</sub></strong>, la <strong>médiane</strong>, <strong>Q<sub>3</sub></strong> et le <strong>maximum</strong>.</p>
           ${boite({ min: 5, q1: 10, me: 17, q3: 25, max: 40 }, { de: 0, a: 44, pas: 1, grand: 5, noms: true, valeurs: true })}
           <p class="st-q">Les trajets de 16 élèves (en min) : 5 ; 8 ; 10 ; 10 ; 12 ; 15 ; 15 ; 16 | 18 ; 20 ; 22 ; 25 ; 28 ; 30 ; 35 ; 40.<br>
           Environ 50 % des valeurs sont dans la boîte, entre Q<sub>1</sub> et Q<sub>3</sub>. Étendue 35 min, écart interquartile 15 min.</p>` }
      ]
    }
  ];
})(window.MJ);
