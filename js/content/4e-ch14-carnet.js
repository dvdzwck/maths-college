/* Carnet de cours du chapitre 14 de 4e « Probabilités ».
   Source : la leçon de David « [cours]Probabilites.pdf » (Drive, 4e, chapitre 14).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Le vocabulaire du hasard, II. Calculer une probabilité, III. Fréquence et probabilité. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch14'];
  const { frac } = MJ.U, { contraire } = MJ.Proba, { horloge, parquet } = MJ.Manoir;
  const A = contraire('A');

  /* Une suite de 1 000 lancers toujours identique, pour que la figure du cours ne change pas */
  const lancers = () => {
    let g = 11, s = 0; const pts = [];
    for (let n = 1; n <= 1000; n++) { g = (g * 16807) % 2147483647; if (g / 2147483647 < .5) s++; if (n < 20 || n % 20 === 0) pts.push([n, s / n]); }
    return MJ.Oeufs.courbe(pts, { droites: [[.5, '1/2', '#b35300']], max: 1000, quoi: 'de lancers' });
  };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Le vocabulaire du hasard', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'Lancer un dé', html: '<p>On lance un dé équilibré à six faces. On ne peut pas prévoir le résultat, mais on connaît tous les résultats possibles : 1, 2, 3, 4, 5 et 6.</p>' },
        { t: 'def', titre: 'Expérience aléatoire, issue, événement', html:
          `<ul><li>Une <strong>expérience aléatoire</strong> est une expérience dont on connaît tous les résultats possibles, mais dont on ne peut pas prévoir le résultat. Chaque résultat possible est une <strong>issue</strong>.</li>
           <li>Un <strong>événement</strong> est constitué d’une ou de plusieurs issues. Il est <strong>réalisé</strong> quand l’issue obtenue en fait partie.</li>
           <li>Un événement est <strong>impossible</strong> s’il ne peut pas se réaliser, et <strong>certain</strong> s’il se réalise toujours.</li>
           <li>L’événement <strong>contraire</strong> de A est celui qui se réalise quand A ne se réalise pas. On le note ${A} ou « non A ».</li></ul>` },
        { t: 'ex', titre: 'Avec le dé', html:
          `<ul><li>A : « obtenir un nombre pair » est réalisé par 2, 4 et 6. Son contraire est ${A} : « obtenir un nombre impair ».</li>
           <li>« Obtenir 7 » est impossible. « Obtenir un nombre inférieur à 10 » est certain.</li>
           <li>Le contraire de « obtenir au moins 5 » est « obtenir 4 ou moins ».</li></ul>` },
        { t: 'att', titre: 'Au moins, au plus', html: '<p>« Au moins 5 » veut dire 5 ou plus : le 5 est compris. « Plus de 5 » ne comprend pas le 5.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer une probabilité', court: 'Calculer',
      blocs: [
        { t: 'ex', titre: 'Le jeu de la fête foraine', html:
          `<p>Urne A : 3 boules rouges sur 8. Urne B : 4 boules rouges sur 12. Il faut tirer une rouge.</p>
           <p>${frac(3, 8)} = 0,375 et ${frac(4, 12)} ≈ 0,333. Il vaut mieux jouer avec l’urne A, même si elle contient <strong>moins</strong> de boules rouges.</p>` },
        { t: 'def', titre: 'Équiprobabilité', html:
          `<p>Quand toutes les issues ont la <strong>même chance</strong> de se réaliser, on dit qu’il y a <strong>équiprobabilité</strong>. Alors :</p>
           <p>P(A) = ${frac('nombre d’issues favorables', 'nombre total d’issues')}</p>` },
        { t: 'ex', titre: 'Un jeu de 32 cartes', html:
          `<p>P(roi) = ${frac(4, 32)} = ${frac(1, 8)} = 0,125 et P(cœur) = ${frac(8, 32)} = ${frac(1, 4)} = 0,25 = 25 %.</p><p>Une probabilité peut s’écrire en fraction, en décimal ou en pourcentage.</p>` },
        { t: 'prop', titre: 'Entre 0 et 1', html:
          `<ul><li>Une probabilité est toujours comprise entre <strong>0</strong> (impossible) et <strong>1</strong> (certain).</li><li>La somme des probabilités de toutes les issues est égale à <strong>1</strong>.</li>
           <li>Pour deux événements contraires : <strong>P(${A}) = 1 − P(A)</strong>.</li></ul>${MJ.Oeufs.echelle({ reperes: [[0, '0'], [.25, '0,25'], [.5, '0,5'], [.75, '0,75'], [1, '1']] })}` },
        { t: 'ex', titre: 'La météo', html: '<p>La probabilité qu’il pleuve demain est 0,3. La probabilité qu’il ne pleuve pas est 1 − 0,3 = 0,7.</p>' },
        { t: 'meth', titre: 'Quand les issues n’ont pas la même chance', html:
          `<div class="hz-duo">${horloge([{ deg: 180, c: 'o' }, { deg: 120, c: 'm' }, { deg: 60, c: 'v' }], { aiguille: 40 })}<div><p>Les secteurs n’ont pas la même taille : la probabilité est <strong>proportionnelle à l’angle</strong>. On divise par 360°.</p>
           <p>P(orange) = ${frac(180, 360)} = ${frac(1, 2)}<br>P(mauve) = ${frac(120, 360)} = ${frac(1, 3)}<br>P(vert) = ${frac(60, 360)} = ${frac(1, 6)}</p><p>On vérifie : ${frac(1, 2)} + ${frac(1, 3)} + ${frac(1, 6)} = 1.</p></div></div>` },
        { t: 'ex', titre: 'Avec des aires', html:
          `<div class="hz-duo">${parquet(4, 4)}<div><p>Un carré de 10 sur 10 contient un carré de 4 sur 4. On touche un point au hasard : on compare les <strong>aires</strong>.</p><p>P(petit carré) = ${frac('4 × 4', '10 × 10')} = ${frac(16, 100)} = 0,16.<br>P(à côté) = 1 − 0,16 = 0,84.</p></div></div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Fréquence et probabilité', court: 'Fréquence',
      blocs: [
        { t: 'ex', titre: 'Pile ou face', html: `<p>On lance une pièce équilibrée 1 000 fois et on note la fréquence de « pile », au fur et à mesure.</p>${lancers()}` },
        { t: 'prop', titre: 'Stabilisation des fréquences', html: '<p>Quand on répète un <strong>grand nombre</strong> de fois une expérience aléatoire, la <strong>fréquence</strong> d’un événement se rapproche de sa <strong>probabilité</strong>.</p>' },
        { t: 'meth', titre: 'Prévoir un effectif', html: `<p>On lance 600 fois un dé équilibré. On peut s’attendre à environ 600 × ${frac(1, 6)} = <strong>100</strong> fois la face 6. Ce n’est pas certain : le nombre obtenu sera sans doute proche de 100.</p>` },
        { t: 'att', titre: 'Le hasard n’a pas de mémoire', html: `<p>Si « pile » est sorti cinq fois de suite, la probabilité d’obtenir « pile » au lancer suivant est toujours ${frac(1, 2)}.</p>` },
        { t: 'ret', titre: 'Un dé truqué ?', html: `<p>92 fois la face 6 sur 300 lancers : la fréquence ≈ 0,31 est loin de ${frac(1, 6)} ≈ 0,17. Le dé est très probablement truqué. Mais 4 fois la face 6 sur <strong>12</strong> lancers ne permettent pas de conclure : c’est trop peu d’essais.</p>` }
      ]
    }
  ];
})(window.MJ);
