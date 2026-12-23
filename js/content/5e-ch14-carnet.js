/* Carnet de cours du chapitre 14 de 5e « Représenter l'espace ».
   Source : la leçon de David « [cours]Representer l espace » (Drive, Mes cours de collège, 5e).
   Le carnet suit son plan, ses situations et ses exemples : I. Les solides usuels, II. La perspective cavalière, III. Patrons.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch14'], B = MJ.Bati;
  const fig = (svg, leg) => `<figure>${svg}<figcaption>${leg}</figcaption></figure>`, ligne = (...f) => `<div class="bt-figs">${f.join('')}</div>`;
  const O = '#33261d', trait = (x1, y1, x2, y2, p) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${p ? '#8d7f70' : O}" stroke-width="2.8" stroke-linecap="round"${p ? ' stroke-dasharray="6 6"' : ''}/>`;

  /* Les trois étapes du dessin d'un pavé 4 × 2 × 3 (1 cm = 30 px ; fuyantes de 1,5 cm à 45°) */
  const etape = n => {
    const f = 31.8, L = 120, H = 60, y0 = 94, x0 = 6, X = x0 + L, Y = y0 - H;
    let s = `<rect x="${x0}" y="${Y}" width="${L}" height="${H}" fill="#ffd9a0" stroke="${O}" stroke-width="2.8"/>`;
    if (n > 1) s += trait(x0, Y, x0 + f, Y - f) + trait(X, Y, X + f, Y - f) + trait(X, y0, X + f, y0 - f) + trait(x0, y0, x0 + f, y0 - f, true);
    if (n > 2) s += trait(x0 + f, Y - f, X + f, Y - f) + trait(X + f, Y - f, X + f, y0 - f) + trait(x0 + f, y0 - f, X + f, y0 - f, true) + trait(x0 + f, y0 - f, x0 + f, Y - f, true);
    return `<svg class="bt-fig" viewBox="0 0 166 100" style="--w:166px" role="img" aria-label="Étape ${n} du dessin d’un pavé droit">${s}</svg>`;
  };
  const cube = B.deCarres([[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]]);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Les solides usuels', court: 'Solides',
      blocs: [
        { t: 'ex', titre: 'Le dé à jouer', html:
          `<p>Un dé est un cube. On peut le poser sur 6 <strong>faces</strong> ; il a 12 <strong>arêtes</strong> (ses « bords ») et 8 <strong>sommets</strong> (ses « coins »).</p>
           ${ligne(fig(B.pave(2, 2, 2, { px: 115, face: 0 }), 'une face'), fig(B.pave(2, 2, 2, { px: 115, arete: [1, 2] }), 'une arête'), fig(B.pave(2, 2, 2, { px: 115, sommet: 3 }), 'un sommet'))}` },
        { t: 'def', titre: 'Pavé droit et cube', html:
          `<ul><li>Un <strong>pavé droit</strong> est un solide dont les 6 faces sont des rectangles. Il a 12 arêtes et 8 sommets.</li>
           <li>Un <strong>cube</strong> est un pavé droit dont toutes les faces sont des carrés.</li></ul>
           ${ligne(fig(B.pave(3, 1.8, 2, { px: 140 }), 'Pavé droit'), fig(B.pave(2, 2, 2, { px: 115 }), 'Cube'))}` },
        { t: 'def', titre: 'Prisme droit', html:
          `<p>Un <strong>prisme droit</strong> est un solide qui a deux <strong>bases</strong> superposables (des polygones) et parallèles, reliées par des <strong>faces latérales</strong> rectangulaires. Sa <strong>hauteur</strong> est la longueur d’une arête latérale.</p>
           ${ligne(fig(B.prisme(3, 'face', { px: 130, face: 0 }), 'Base : un triangle'), fig(B.prisme(6, 'debout', { px: 130, arete: [0, 6] }), 'Une arête latérale : la hauteur'))}` },
        { t: 'def', titre: 'Cylindre de révolution', html:
          `<p>Un <strong>cylindre</strong> de révolution a deux bases qui sont des disques superposables, reliés par une surface courbe.</p>${ligne(fig(B.cylindre({ px: 125 }), 'Debout'), fig(B.cylindreFace({ px: 130 }), 'Couché'))}` },
        { t: 'ex', titre: 'Autour de nous', html: '<p>Une boîte à chaussures est un pavé droit, un Toblerone est un prisme droit à base triangulaire, une boîte de conserve est un cylindre.</p>' },
        { t: 'meth', titre: 'Compter dans un prisme droit', html:
          `<p>Si la base a 6 côtés (un hexagone) :</p><ul><li><strong>faces</strong> : 6 faces latérales + 2 bases = 8 ;</li><li><strong>arêtes</strong> : 6 en haut + 6 en bas + 6 latérales = 18 ;</li><li><strong>sommets</strong> : 6 en haut + 6 en bas = 12.</li></ul>
           <p class="bt-q">→ Vérification : faces + sommets − arêtes = 8 + 12 − 18 = 2. On trouve toujours 2 !</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La perspective cavalière', court: 'Perspective',
      blocs: [
        { t: 'ex', titre: 'Dessiner une boîte', html: '<p>Quand on dessine une boîte sur une feuille, on ne voit pas toutes ses faces. Pour donner l’illusion du relief, on applique des règles précises : c’est la <strong>perspective cavalière</strong>.</p>' },
        { t: 'prop', titre: 'Les règles', html:
          `<ul><li>La face avant (et la face arrière) sont dessinées en <strong>vraie grandeur</strong>.</li>
           <li>Les arêtes <strong>parallèles</strong> dans la réalité restent <strong>parallèles</strong> sur le dessin.</li>
           <li>Les arêtes « <strong>fuyantes</strong> » (vers l’arrière) sont dessinées en oblique (souvent à 45°) et sont réduites (souvent de moitié).</li>
           <li>Les arêtes <strong>cachées</strong> sont dessinées en <strong>pointillés</strong>.</li></ul>` },
        { t: 'meth', titre: 'Dessiner un pavé de 4 cm × 2 cm × 3 cm', html:
          ligne(fig(etape(1), '<b>1.</b> La face avant en vraie grandeur'), fig(etape(2), '<b>2.</b> Les fuyantes à 45°, de longueur 1,5 cm'), fig(etape(3), '<b>3.</b> La face arrière, arêtes cachées en pointillés')) },
        { t: 'att', titre: 'Ce que le dessin ne montre pas', html:
          `<p>Dans le pavé ABCDEFGH, la face BCGF est un <strong>rectangle</strong>, mais elle est dessinée comme un parallélogramme : elle n’est pas en vraie grandeur.</p>
           ${ligne(fig(B.pave(4, 2, 3, { px: 210, lettres: B.LETTRES }), 'Arêtes cachées : [AD], [DC] et [DH]'))}` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Patrons', court: 'Patrons',
      blocs: [
        { t: 'ex', titre: 'La boîte de céréales', html: '<p>Si l’on découpe une boîte de céréales le long de certaines arêtes, on peut la mettre à plat : on obtient un <strong>patron</strong>.</p>' },
        { t: 'def', titre: 'Patron d’un solide', html: '<p>Le <strong>patron</strong> d’un solide est une figure plane qui permet, après pliage, de fabriquer ce solide (sans que les faces se chevauchent). Un même solide peut avoir plusieurs patrons.</p>' },
        { t: 'ex', titre: 'Pavé droit et cube', html:
          `${ligne(fig(B.aplat(B.patronPave(4, 3, 2, 0), { px: 250 }), 'Un patron du pavé 4 × 3 × 2'), fig(B.aplat(cube, { px: 170 }), 'Un patron du cube'))}
           <p class="bt-q">→ Les arêtes qui se rejoignent au pliage doivent avoir la même longueur. Il existe 11 patrons différents du cube !</p>` },
        { t: 'ex', titre: 'Le pliage d’un cube', html: ligne(...[0, .35, .7, 1].map((t, i) => fig(B.pliage(cube, { px: 150, t }), ['À plat', 'On plie…', '… encore…', 'Le cube !'][i]))) },
        { t: 'prop', titre: 'Prisme droit', html:
          `<p>Deux bases (des polygones) et des faces latérales rectangulaires, <strong>de même hauteur</strong>.</p>${ligne(fig(B.aplat(B.patron345(1, 4), { px: 230, cotes: [{ x: 1.5, y: 1.8, t: '3' }, { x: 5, y: 1.8, t: '4' }, { x: 9.5, y: 1.8, t: '5' }] }), 'Prisme à base triangulaire (3, 4, 5)'))}` },
        { t: 'prop', titre: 'Cylindre', html:
          `<p>Deux disques et un <strong>rectangle</strong> dont une dimension est la hauteur et l’autre le <strong>périmètre</strong> du disque de base.</p>${ligne(fig(B.patronCylindre({ px: 270, py: 220, r: 1, h: 2.6, L: 'périmètre du disque', H: 'hauteur' }), 'Un patron du cylindre'))}` },
        { t: 'meth', titre: 'Les dimensions du rectangle', html: '<p>Un cylindre a pour rayon 2 cm et pour hauteur 5 cm. Le rectangle de son patron mesure 5 cm sur 2 × π × 2 ≈ 4 × 3,14 = <strong>12,56 cm</strong>.</p>' },
        { t: 'att', titre: 'Les deux bases, chacune de son côté', html:
          `<p>Dans le patron d’un prisme, si les deux bases sont du même côté, elles se superposent au pliage : le solide n’est pas fermé.</p>${ligne(fig(B.aplat(B.patronRegulier(3, 1.6, 1.8, 0, true), { px: 190 }), 'Faux patron !'), fig(B.aplat(B.patronRegulier(3, 1.6, 1.8), { px: 160 }), 'Vrai patron'))}` }
      ]
    }
  ];
})(window.MJ);
