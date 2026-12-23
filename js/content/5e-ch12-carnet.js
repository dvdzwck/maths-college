/* Carnet de cours du chapitre 12 de 5e « Utiliser la divisibilité et les nombres premiers ».
   Source : la leçon de David « [cours]Utiliser la divisibilite et les nombres premiers » (Drive, Mes cours de collège, 5e).
   Le carnet suit son plan, ses situations et ses exemples : I. Multiples et diviseurs, II. Critères de divisibilité, III. Nombres premiers.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch12'];
  const { v, frac, estPremier } = MJ.Arith;
  const { rectangle } = MJ.Enq;
  const a = v('a'), b = v('b'), q = v('q'), r = v('r'), k = v('k');
  const barre = x => `<span class="dt-barre">${x}</span>`;

  /* Le crible d'Ératosthène de 1 à 100 */
  const crible = () => `<div class="dt-crible" role="img" aria-label="Tableau des nombres de 1 à 100, les nombres premiers sont entourés">${
    Array.from({ length: 100 }, (_, i) => `<span class="${estPremier(i + 1) ? 'dt-p' : ''}">${i + 1}</span>`).join('')}</div>`;
  /* 47 œufs dans des boîtes de 6 */
  const oeuf = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.5" fill="#fff3dc" stroke="#2a1f1a" stroke-width="1.6"/>`;
  const oeufs = () => {
    let s = '';
    for (let i = 0; i < 8; i++) {
      const x = 6 + (i % 4) * 62, y = 6 + Math.floor(i / 4) * 46, plein = i < 7;
      if (plein) s += `<rect x="${x}" y="${y}" width="52" height="38" rx="6" fill="#c08a4a" stroke="#2a1f1a" stroke-width="2.5"/>`;
      for (let j = 0; j < (plein ? 6 : 5); j++) s += oeuf(x + 11 + (j % 3) * 15, y + 11 + Math.floor(j / 3) * 16);
    }
    return `<svg class="dt-oeufs" viewBox="0 0 254 96" role="img" aria-label="7 boîtes de 6 œufs et 5 œufs qui restent">${s}</svg>`;
  };
  const tabDiv = () => `<table class="dt-tabdiv"><tbody>${[[180, 2], [90, 2], [45, 3], [15, 3], [5, 5], [1, '']].map(([x, p]) => `<tr><td>${x}</td><td>${p}</td></tr>`).join('')}</tbody></table>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Multiples et diviseurs', court: 'Multiples',
      blocs: [
        { t: 'ex', titre: 'Les œufs en boîtes', html:
          `<p>Une poule a pondu 47 œufs. On les range dans des boîtes de 6.</p>${oeufs()}
           <p class="dt-q">→ On remplit 7 boîtes et il reste 5 œufs : 47 = 6 × 7 + 5.</p>` },
        { t: 'def', titre: 'Division euclidienne', html:
          `<p>Effectuer la division euclidienne d’un nombre entier ${a} (le <strong>dividende</strong>) par un nombre entier ${b} non nul (le <strong>diviseur</strong>), c’est trouver deux entiers ${q} (le <strong>quotient</strong>) et ${r} (le <strong>reste</strong>) tels que :</p>
           <p class="c-big">${a} = ${b} × ${q} + ${r} &nbsp; avec &nbsp; ${r} &lt; ${b}</p>` },
        { t: 'ex', titre: '207 divisé par 8', html:
          `<p class="c-big">207 = 8 × 25 + 7 &nbsp; avec &nbsp; 7 &lt; 8</p><p>Le quotient est 25 et le reste est 7. Vérification : 8 × 25 + 7 = 200 + 7 = 207.</p>` },
        { t: 'att', titre: 'Le reste est plus petit que le diviseur', html:
          `<p>47 = 6 × 6 + 11 est une égalité vraie, mais 11 &gt; 6 : avec 11 œufs, on peut encore remplir une boîte !</p>` },
        { t: 'def', titre: 'Multiple, diviseur, divisible', html:
          `<p>Si le <strong>reste</strong> de la division euclidienne de ${a} par ${b} est <strong>nul</strong>, c’est-à-dire si ${a} = ${b} × ${k} avec ${k} entier, on dit que&nbsp;:</p>
           <ul><li>${a} est un <strong>multiple</strong> de ${b} ;</li><li>${b} est un <strong>diviseur</strong> de ${a} ;</li><li>${a} est <strong>divisible</strong> par ${b}.</li></ul>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>63 = 7 × 9 : 63 est un multiple de 7 (et de 9) ; 7 est un diviseur de 63 ; 63 est divisible par 7.</li>
           <li>50 = 7 × 7 + 1 : 50 n’est pas divisible par 7.</li></ul>` },
        { t: 'meth', titre: 'Trouver tous les diviseurs', html:
          `<p>On les cherche <strong>par paires</strong>. Pour 24 : 1 × 24, 2 × 12, 3 × 8, 4 × 6.</p>
           <p class="dt-q">→ Les diviseurs de 24 sont 1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 12 ; 24.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Critères de divisibilité', court: 'Critères',
      blocs: [
        { t: 'ex', titre: 'Le partage du butin', html:
          `<p>Des pirates ont trouvé 5 421 pièces d’or. Peuvent-ils les partager équitablement à 2 ? à 3 ? à 5 ? à 9 ?</p>
           <p class="dt-q">→ Pas besoin de poser la division : on répond grâce aux critères !</p>` },
        { t: 'prop', titre: 'On regarde le chiffre des unités', html:
          `<table class="dt-crit"><tbody>
             <tr><td>par 2</td><td>le chiffre des unités est 0, 2, 4, 6 ou 8 (nombre pair)</td></tr>
             <tr><td>par 5</td><td>le chiffre des unités est 0 ou 5</td></tr>
             <tr><td>par 10</td><td>le chiffre des unités est 0</td></tr></tbody></table>` },
        { t: 'prop', titre: 'On additionne les chiffres', html:
          `<table class="dt-crit"><tbody>
             <tr><td>par 3</td><td>la somme des chiffres est divisible par 3</td></tr>
             <tr><td>par 9</td><td>la somme des chiffres est divisible par 9</td></tr></tbody></table>` },
        { t: 'ex', titre: 'Le nombre 5 421', html:
          `<ul><li>Chiffre des unités : 1. Il n’est divisible ni par 2, ni par 5, ni par 10.</li>
           <li>5 + 4 + 2 + 1 = 12 : 12 est divisible par 3 mais pas par 9. Donc 5 421 est divisible par 3 (5 421 = 3 × 1 807), pas par 9.</li></ul>
           <p class="dt-q">→ Les pirates peuvent partager à 3, pas à 2, 5 ou 9.</p>` },
        { t: 'att', titre: 'Par 3 ne veut pas dire par 9', html:
          `<p>Un nombre divisible par 9 est toujours divisible par 3. Mais 12 est divisible par 3 et pas par 9 : <strong>l’inverse est faux</strong>.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Nombres premiers', court: 'Premiers',
      blocs: [
        { t: 'ex', titre: 'Les rectangles de carreaux', html:
          `<p>Avec 12 carreaux, on peut construire plusieurs rectangles :</p>
           <div class="dt-rects"><figure>${rectangle(1, 12, { k: .8 })}<figcaption>1 × 12</figcaption></figure><figure>${rectangle(2, 6, { k: .8 })}<figcaption>2 × 6</figcaption></figure><figure>${rectangle(3, 4, { k: .8 })}<figcaption>3 × 4</figcaption></figure></div>
           <p>Avec 7 carreaux, un seul rectangle est possible :</p>
           <div class="dt-rects"><figure>${rectangle(1, 7, { k: .8, fill: '#c9505d' })}<figcaption>1 × 7 seulement</figcaption></figure></div>` },
        { t: 'def', titre: 'Nombre premier', html:
          `<p>Un <strong>nombre premier</strong> est un nombre entier qui a <strong>exactement deux diviseurs</strong> : 1 et lui-même.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>7 est premier : ses seuls diviseurs sont 1 et 7.</li><li>15 n’est pas premier : il est divisible par 3 et 5.</li></ul>` },
        { t: 'att', titre: 'Attention à 1 et à 2', html:
          `<ul><li><strong>1 n’est pas premier</strong> : il n’a qu’un seul diviseur.</li><li><strong>2 est le seul nombre premier pair.</strong></li></ul>` },
        { t: 'meth', titre: 'Le crible d’Ératosthène', html:
          `<p>Dans la liste des entiers de 2 à 100, on garde 2 et on barre tous ses multiples, puis on garde 3 et on barre ses multiples, et ainsi de suite avec le premier nombre non barré. Les nombres qui restent sont premiers.</p>${crible()}
           <p class="dt-q">→ Les nombres premiers inférieurs à 50 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.</p>` },
        { t: 'prop', titre: 'Décomposition en produit de facteurs premiers', html:
          `<p>Tout nombre entier supérieur ou égal à 2 peut s’écrire comme un <strong>produit de nombres premiers</strong>. Cette décomposition est <strong>unique</strong> (à l’ordre près).</p>
           <p>60 = 6 × 10 = 2 × 3 × 2 × 5 : on ne peut pas aller plus loin, tous les facteurs sont premiers.</p>` },
        { t: 'meth', titre: 'Décomposer 180', html:
          `<div class="dt-cote">${tabDiv()}<div><p>On divise successivement par les plus petits nombres premiers possibles.</p><p class="c-big">180 = 2 × 2 × 3 × 3 × 5</p></div></div>` },
        { t: 'ex', titre: 'Simplifier une fraction', html:
          `<p class="c-big">${frac(60, 180)} = ${frac(`${barre('2')} × ${barre('2')} × ${barre('3')} × ${barre('5')}`, `${barre('2')} × ${barre('2')} × ${barre('3')} × 3 × ${barre('5')}`)} = ${frac(1, 3)}</p>` }
      ]
    }
  ];
})(window.MJ);
