/* Carnet de cours du chapitre 15 de 5e « Calculer des volumes ».
   Source : la leçon de David « [cours]Calculer des volumes » (Drive, Mes cours de collège, 5e).
   Le carnet suit son plan, ses situations et ses exemples : I. Unités, II. Pavé droit et cube, III. Prisme droit, IV. Cylindre.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch15'];
  const { pave, cube, cubes, prisme, cylindre, v } = MJ.Vol, { frac } = MJ.U;
  const L = v('L'), l = v('l'), h = v('h'), c = v('c'), r = v('r'), V = v('V'), Ab = `${v('A')}<sub>base</sub>`;
  const cote = (fig, html) => `<div class="lv-cote-a-cote">${fig}<div>${html}</div></div>`;

  /* Tableau de conversion : 3 colonnes par unité, avec 3,5 dm³ = 3 500 cm³ */
  const tableau = () => `<div class="lv-tab-wrap"><table class="lv-conv"><thead><tr>${['m³', 'dm³', 'cm³', 'mm³'].map(u => `<th colspan="3">${u}</th>`).join('')}</tr></thead>
    <tbody><tr>${['', '', '', '', '', '3', '5', '0', '0', '', '', ''].map((x, i) => `<td class="${i % 3 === 2 ? 'lv-fin' : ''}">${x}</td>`).join('')}</tr></tbody></table></div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Unités de volume et de contenance', court: 'Unités',
      blocs: [
        { t: 'ex', titre: 'Le sucre', html:
          `<p>Un morceau de sucre a presque la forme d’un cube de 1 cm d’arête : son volume est d’environ 1 cm³.</p>
           <p>Une boîte cubique de 10 cm d’arête peut contenir 10 × 10 × 10 = 1 000 morceaux.</p><p class="lv-q">→ 1 dm³ = 1 000 cm³.</p>` },
        { t: 'def', titre: 'Volume', html:
          `<p>Le <strong>volume</strong> d’un solide est la mesure de l’espace qu’il occupe. L’unité de référence est le <strong>mètre cube</strong> (m³) : volume d’un cube de 1 m d’arête.</p>` },
        { t: 'prop', titre: 'Changer d’unité', html:
          `<p>Pour passer d’une unité de volume à l’unité immédiatement inférieure, on <strong>multiplie par 1 000</strong>.</p>${tableau()}
           <p>Chaque unité occupe <strong>3 colonnes</strong> : ici 3,5 dm³ = 3 500 cm³.</p>` },
        { t: 'ex', titre: 'Conversions', html:
          `<ul><li>1 m³ = 1 000 dm³</li><li>3,5 dm³ = 3 500 cm³</li><li>250 cm³ = 0,25 dm³</li><li>12 000 mm³ = 12 cm³</li></ul>` },
        { t: 'def', titre: 'Contenance', html:
          `<p>La <strong>contenance</strong> (ou capacité) d’un récipient est le volume de liquide qu’il peut contenir. On utilise le litre (L) :</p>
           <p class="c-big">1 L = 1 dm³ &nbsp;&nbsp; 1 mL = 1 cm³ &nbsp;&nbsp; 1 m³ = 1 000 L</p>` },
        { t: 'ex', titre: 'La canette et la piscine', html:
          `<ul><li>Une canette de 33 cL contient 330 mL, soit 330 cm³.</li><li>Une piscine de 50 m³ contient 50 000 L.</li></ul>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Volume d’un pavé droit et d’un cube', court: 'Pavé et cube',
      blocs: [
        { t: 'ex', titre: 'Compter par couches', html:
          cote(cubes(4, 3, 2, { e: 26 }), `<p>Une couche contient 4 × 3 = 12 cubes de 1 cm³, et il y a 2 couches : 12 × 2 = 24 cm³.</p>
           <p>Pour une boîte à chaussures de 30 cm sur 20 cm sur 12 cm : 30 × 20 = 600 cubes par couche et 12 couches.</p><p class="lv-q">→ 600 × 12 = 7 200 cm³.</p>`) },
        { t: 'prop', titre: 'Pavé droit', html: cote(pave({ L: 8, l: 6, h: 5, lab: { L, l, h } }), `<p class="c-big">${V} = ${L} × ${l} × ${h}</p><p>Les trois longueurs doivent être exprimées dans la <strong>même unité</strong>.</p>`) },
        { t: 'prop', titre: 'Cube', html: cote(cube(1, c), `<p class="c-big">${V} = ${c} × ${c} × ${c} = ${c}³</p>`) },
        { t: 'ex', titre: 'Calculs', html:
          `<ul><li>Pavé de 8 cm, 5 cm et 2,5 cm : ${V} = 8 × 5 × 2,5 = 100 cm³.</li><li>Cube de 3 m d’arête : ${V} = 3 × 3 × 3 = 27 m³.</li></ul>` },
        { t: 'att', titre: 'Même unité partout !', html:
          `<p>Pavé de 1,2 m, 50 cm et 40 cm : on convertit d’abord, 1,2 m = 120 cm.</p><p class="lv-q">→ ${V} = 120 × 50 × 40 = 240 000 cm³ = 240 L.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Volume d’un prisme droit', court: 'Prisme',
      blocs: [
        { t: 'ex', titre: 'La part de gâteau', html:
          `<p>Un gâteau rectangulaire est coupé en deux en suivant une diagonale : chaque moitié est un prisme droit à base triangulaire, de volume deux fois plus petit que le gâteau.</p>
           <p class="lv-q">→ Son volume est l’aire du triangle de base multipliée par la hauteur.</p>` },
        { t: 'prop', titre: 'Prisme droit', html: cote(prisme({ base: 'tri', d: { b: 8, h: 6 }, H: 9, lab: h }), `<p class="c-big">${V} = ${Ab} × ${h}</p>
           <p>${Ab} est l’aire d’une <strong>base</strong> (en rouge) et ${h} est la <strong>hauteur du prisme</strong>, la distance entre les deux bases.</p>
           <p>Le pavé droit est un prisme particulier dont la base est un rectangle.</p>`) },
        { t: 'ex', titre: 'Base : un triangle rectangle', html:
          cote(prisme({ base: 'trirect', d: { a: 4, b: 3, ta: '4 cm', tb: '3 cm' }, H: 10, lab: '10 cm' }), `<p>${Ab} = ${frac('3 × 4', '2')} = 6 cm²</p><p>${V} = 6 × 10 = 60 cm³</p>`) },
        { t: 'att', titre: 'Deux hauteurs différentes', html:
          `<p>Quand la base est un triangle, il y a la hauteur <strong>du triangle</strong> (pour calculer l’aire de la base) et la hauteur <strong>du prisme</strong>. Et n’oublie pas de diviser par 2 pour l’aire du triangle !</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Volume d’un cylindre', court: 'Cylindre',
      blocs: [
        { t: 'ex', titre: 'La pile de pièces', html:
          `<p>Une pile de pièces de monnaie forme un cylindre. Chaque pièce est un disque, et on empile des disques sur une hauteur ${h}.</p>
           <p class="lv-q">→ Comme pour le prisme, on multiplie l’aire de la base par la hauteur.</p>` },
        { t: 'prop', titre: 'Cylindre', html: cote(cylindre({ r: 4, h: 7, lab: { r, h } }), `<p>Cylindre de rayon ${r} et de hauteur ${h} :</p><p class="c-big">${V} = ${Ab} × ${h} = π × ${r} × ${r} × ${h}</p>`) },
        { t: 'ex', titre: 'La boîte de conserve', html:
          cote(cylindre({ r: 4, h: 11, lab: { r: '4 cm', h: '11 cm' }, py: 130 }), `<p>${V} = π × 4 × 4 × 11 = 176π <small>(valeur exacte)</small></p><p>${V} ≈ 552,9 cm³, soit environ 0,55 L.</p>`) },
        { t: 'att', titre: 'Rayon ou diamètre ?', html:
          `<p>Un verre de 6 cm de <strong>diamètre</strong> a un rayon de 3 cm. S’il mesure 10 cm de haut : ${V} = π × 3 × 3 × 10 = 90π ≈ 283 cm³.</p><p class="lv-q">→ On ne peut pas y verser une canette de 33 cL (330 cm³).</p>` }
      ]
    }
  ];
})(window.MJ);
