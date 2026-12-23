/* Carnet de cours du chapitre 10 de 6e « Opérations avec les nombres décimaux ».
   Source : la leçon de David « [cours]Operations avec les nombres decimaux » (Drive, Mes cours de collège, 6e).
   Le carnet suit son plan, ses situations et ses exemples : I. Additionner et soustraire, II. Multiplier et diviser par 10, 100, 1 000,
   III. Multiplier deux nombres décimaux, IV. La division. */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch10'];
  const { v } = MJ.Arith;
  const { poser } = MJ.Ope;
  const a = v('a'), b = v('b'), q = v('q'), r = v('r');

  const RG = ['milliers', 'centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes'];
  const tableau = lignes => `<div class="jo-tab-wrap"><table class="jo-tab"><thead><tr>${RG.map((n, i) => `<th${i > 3 ? ' class="jo-d"' : ''}>${n}</th>`).join('')}<th></th></tr></thead><tbody>
    ${lignes.map(([c, t]) => `<tr>${[...c].map((x, i) => `<td${i > 3 ? ' class="jo-d"' : ''}>${x === '.' ? '' : x}</td>`).join('')}<td class="jo-eg">${t}</td></tr>`).join('')}</tbody></table></div>`;
  /* Division posée : [colonne de gauche…], diviseur, quotient */
  const division = (gauche, d, quo, nom) => `<table class="jo-div" aria-label="${nom}"><tbody>${gauche.map((g, i) => `<tr><td>${g}</td><td>${i === 0 ? d : i === 1 ? quo : ''}</td></tr>`).join('')}</tbody></table>`;
  /* Le potager : 2,3 m sur 1,4 m, quadrillé en décimètres */
  const potager = () => {
    const c = 11, W = 23 * c, H = 14 * c; let s = '';
    for (let i = 1; i < 23; i++) s += `<path d="M${i * c} 0 V${H}"/>`;
    for (let i = 1; i < 14; i++) s += `<path d="M0 ${i * c} H${W}"/>`;
    return `<svg class="jo-potager" viewBox="-6 -26 ${W + 74} ${H + 32}" role="img" aria-label="Rectangle de 2,3 m sur 1,4 m, quadrillé en décimètres"><rect width="${W}" height="${H}" fill="#cdeccf"/><g stroke="#7fb98a" stroke-width="1">${s}</g><rect width="${10 * c}" height="${10 * c}" fill="#ffc84588" stroke="#2b2d52" stroke-width="2" stroke-dasharray="6 4"/><rect width="${W}" height="${H}" fill="none" stroke="#2b2d52" stroke-width="3"/>
      <g font-family="Baloo 2" font-weight="800" font-size="16" fill="#2b2d52" text-anchor="middle"><text x="${W / 2}" y="-8">2,3 m = 23 dm</text><text x="${W + 34}" y="${H / 2 - 4}">1,4 m</text><text x="${W + 34}" y="${H / 2 + 15}">14 dm</text><text x="${5 * c}" y="${5 * c + 6}">1 m²</text></g></svg>`;
  };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Additionner et soustraire', court: 'Addition',
      blocs: [
        { t: 'ex', titre: 'Le ticket de caisse', html: '<p>Inès achète un livre à 12,45 € et un stylo à 3,8 €. Elle paie avec un billet de 20 €. Combien dépense-t-elle ? Combien lui rend-on ?</p>' },
        { t: 'meth', titre: 'Poser une addition ou une soustraction', html:
          `<ul><li>On aligne les <strong>virgules</strong> les unes sous les autres : unités sous unités, dixièmes sous dixièmes…</li><li>On peut compléter avec des zéros pour avoir autant de chiffres après la virgule.</li><li>On calcule comme avec des entiers et on place la virgule du résultat sous les autres.</li></ul>` },
        { t: 'ex', titre: 'La réponse pour Inès', html:
          `<div class="jo-cote">${poser(['12,45', '+ 3,80', '16,25'], '12,45 plus 3,80 égale 16,25')}${poser(['20,00', '−16,25', '3,75'], '20,00 moins 16,25 égale 3,75')}</div>
           <p class="jo-q">→ Inès dépense 16,25 € ; on lui rend 3,75 €.</p>` },
        { t: 'def', titre: 'Ordre de grandeur', html: '<p>Un <strong>ordre de grandeur</strong> d’un résultat est une valeur approchée simple, obtenue en remplaçant les nombres par des nombres proches faciles à calculer. Il permet de <strong>contrôler</strong> un résultat.</p>' },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>38,7 + 21,4 : environ 40 + 20 = 60. Résultat exact : 60,1.</li><li>102,5 − 49,8 : environ 100 − 50 = 50. Résultat exact : 52,7.</li></ul>` },
        { t: 'att', titre: 'Le caddie de Tom', html: '<p>Tom a 15 €. Son caddie : 2,95 € ; 7,10 € ; 4,98 €. Environ 3 + 7 + 5 = 15 : c’est trop juste pour décider ! Le calcul exact donne 15,03 € : il lui manque 3 centimes.</p>' },
        { t: 'ret', titre: 'Astuces de calcul mental', html: '<p>4,7 + 2,3 = 7 : on cherche les <strong>compléments à l’unité</strong>.<br>9,8 + 5 = 9,8 + 0,2 + 4,8 = 14,8.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Multiplier et diviser par 10, 100, 1 000…', court: '× et ÷ 10',
      blocs: [
        { t: 'ex', titre: 'Le paquet de bonbons', html: '<p>Un bonbon pèse 3,25 g. Dix bonbons pèsent 3,25 × 10 = 32,5 g. Cent bonbons pèsent 3,25 × 100 = 325 g.</p><p class="jo-q">→ Chaque chiffre devient 10 fois (ou 100 fois) plus grand : il se décale vers la gauche dans le tableau.</p>' },
        { t: 'prop', titre: 'Par 10, 100 ou 1 000', html:
          `<ul><li><strong>Multiplier</strong> par 10, 100 ou 1 000 : chaque chiffre devient 10, 100 ou 1 000 fois plus grand. Les chiffres se décalent de 1, 2 ou 3 rangs vers la <strong>gauche</strong>.</li>
           <li><strong>Diviser</strong> par 10, 100 ou 1 000 : chaque chiffre devient 10, 100 ou 1 000 fois plus petit. Les chiffres se décalent de 1, 2 ou 3 rangs vers la <strong>droite</strong>.</li></ul><p>On ajoute des zéros si besoin.</p>` },
        { t: 'ex', titre: 'Dans le tableau', html:
          `${tableau([['...473.', '4,73'], ['.473...', '4,73 × 100 = 473'], ['...0473', '4,73 ÷ 10 = 0,473']])}<p>0,6 × 1 000 = 600 &nbsp; ; &nbsp; 52 ÷ 100 = 0,52 &nbsp; ; &nbsp; 7,1 ÷ 1 000 = 0,0071</p>` },
        { t: 'ex', titre: 'Un dixième de…', html: '<p>Prendre 0,1 (un dixième) de 35 €, c’est partager 35 € en 10 : 35 × 0,1 = 35 ÷ 10 = 3,5 €.</p>' },
        { t: 'prop', titre: 'Par 0,1 ; 0,01 ; 0,001', html: '<p class="c-big">× 0,1 &nbsp;c’est&nbsp; ÷ 10<br>× 0,01 &nbsp;c’est&nbsp; ÷ 100<br>× 0,001 &nbsp;c’est&nbsp; ÷ 1 000</p><p>48 × 0,1 = 4,8 &nbsp; ; &nbsp; 6,2 × 0,01 = 0,062 &nbsp; ; &nbsp; 1 500 × 0,001 = 1,5</p>' },
        { t: 'att', titre: 'Attention', html: '<p>Multiplier par 0,1 <strong>ne rend pas</strong> le nombre plus grand !</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Multiplier deux nombres décimaux', court: 'Produit',
      blocs: [
        { t: 'ex', titre: 'Le potager', html:
          `<p>Un potager rectangulaire mesure 2,3 m sur 1,4 m.</p>${potager()}<p>En décimètres : 23 × 14 = 322 dm². Or 1 m² = 100 dm², donc l’aire est 3,22 m².</p>
           <p class="jo-q">→ 2,3 × 1,4 = 3,22 : on a calculé 23 × 14, puis divisé par 10 × 10 = 100.</p>` },
        { t: 'meth', titre: 'Calculer le produit de deux décimaux', html:
          `<ul><li>On effectue la multiplication <strong>sans tenir compte des virgules</strong>.</li><li>On compte le nombre total de chiffres après la virgule dans les deux facteurs.</li><li>Le résultat a <strong>autant de chiffres après la virgule</strong>.</li></ul><p>On contrôle toujours avec un <strong>ordre de grandeur</strong>.</p>` },
        { t: 'ex', titre: '4,35 × 2,6', html:
          `<div class="jo-cote">${poser(['435', '×  26', '2610', '+ 8700', '11310'], '435 fois 26 égale 11 310')}<div><p>435 × 26 = 11 310.</p><p>2 chiffres après la virgule dans 4,35 et 1 dans 2,6 : 3 en tout.</p><p class="c-big">4,35 × 2,6 = 11,310 = 11,31</p><p class="jo-q">→ Ordre de grandeur : 4 × 3 = 12. C’est cohérent.</p></div></div>` },
        { t: 'ex', titre: 'Le ruban', html: '<p>Le mètre de ruban coûte 4 €. Pour 0,5 m, on paie 4 × 0,5 = 2 € : moins que 4 € !</p>' },
        { t: 'prop', titre: 'Le produit n’est pas toujours plus grand', html:
          `<ul><li>Multiplier un nombre par un nombre <strong>plus petit que 1</strong> donne un résultat <strong>plus petit</strong> que ce nombre.</li><li>Multiplier un nombre par un nombre <strong>plus grand que 1</strong> donne un résultat <strong>plus grand</strong>.</li></ul>
           <p>12 × 0,8 = 9,6 &lt; 12 &nbsp; ; &nbsp; 12 × 1,5 = 18 &gt; 12 &nbsp; ; &nbsp; 12 × 1 = 12</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'La division', court: 'Division',
      blocs: [
        { t: 'ex', titre: 'Les boîtes d’œufs', html: '<p>On range 147 œufs dans des boîtes de 12. 12 × 12 = 144 et 147 − 144 = 3.</p><p class="jo-q">→ 12 boîtes pleines et 3 œufs restants.</p>' },
        { t: 'def', titre: 'Division euclidienne', html:
          `<p>Effectuer la <strong>division euclidienne</strong> d’un entier ${a} (le <strong>dividende</strong>) par un entier ${b} non nul (le <strong>diviseur</strong>), c’est trouver deux entiers ${q} (le <strong>quotient</strong>) et ${r} (le <strong>reste</strong>) tels que :</p><p class="c-big">${a} = ${b} × ${q} + ${r} &nbsp; avec &nbsp; ${r} &lt; ${b}</p>` },
        { t: 'ex', titre: '147 ÷ 12', html:
          `<div class="jo-cote">${division(['147', '<u>− 12<i>7</i></u>', '27', '<u>− 24</u>', '<b>3</b>'], '12', '12', '147 divisé par 12 : quotient 12, reste 3')}<div><p>Quotient 12, reste 3.</p><p class="jo-q">→ Vérification : 147 = 12 × 12 + 3 et 3 &lt; 12.</p></div></div>` },
        { t: 'ex', titre: 'Partager l’addition', html: '<p>Trois amis partagent une addition de 43,5 € au restaurant. Chacun paie 43,5 ÷ 3.</p>' },
        { t: 'meth', titre: 'Diviser un nombre décimal par un entier', html:
          `<p>On divise comme pour une division euclidienne. Quand on « abaisse » le premier chiffre après la virgule du dividende, on place la <strong>virgule au quotient</strong>.</p><p>On peut continuer en ajoutant des zéros au dividende, jusqu’à un reste nul ou à la précision voulue.</p>` },
        { t: 'ex', titre: '43,5 ÷ 3 et 7 ÷ 4', html:
          `<div class="jo-cote">${division(['43,5', '13<i>,5</i>', '1<i>,</i>5', '<b>0</b>'], '3', '14,5', '43,5 divisé par 3 égale 14,5')}${division(['7,00', '3<i>,</i>0<i>0</i>', '20', '<b>0</b>'], '4', '1,75', '7 divisé par 4 égale 1,75')}</div>
           <p class="jo-q">→ 43,5 ÷ 3 = 14,5 : chacun paie 14,50 €. &nbsp; 7 ÷ 4 = 1,75 (on écrit 7 = 7,00).</p>` }
      ]
    }
  ];
})(window.MJ);
