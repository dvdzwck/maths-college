/* Carnet de cours du chapitre 15 de 4e « Cosinus d'un angle aigu ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Cosinus d un angle.pdf ») : I. Définition du cosinus, II. Calculer une longueur, III. Calculer la mesure d'un angle. */
(function (MJ) {
  const { frac } = MJ.U, { T } = MJ.Ciel, { ang, fig } = MJ.Trigo, X = MJ.Cordee;
  const C = MJ.CONTENT['4e/ch15'];
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  /* triangle nommé [D (angle droit), E (angle marqué), F] : a = [DE], b = [DF] */
  const F = ([D, E, G], deg, o = {}) => fig({ t: { D, E, F: G }, a: Math.cos(deg * X.RAD), b: Math.sin(deg * X.RAD), angle: E, flip: true, fill: '#e6f3fc', fs: 18, classe: 'hm-carnet', ...o });
  const q = (a, b) => frac(`$${a}$`, `$${b}$`);
  const ADJ = '#2b8a3e', HYP = '#d6336c';

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Définition du cosinus', court: 'Définition',
      blocs: [
        { t: 'ex', titre: 'L’échelle du pompier', html: '<p>Une échelle de 13 m est appuyée contre un mur. Son pied est à 5 m du mur. Avec Pythagore, on trouve la hauteur : 12 m. Mais quel <strong>angle</strong> fait-elle avec le sol ? Pythagore ne donne que des longueurs : il faut un nouvel outil, le <strong>cosinus</strong>.</p>' },
        { t: 'def', titre: 'Les côtés d’un triangle rectangle', html: cote(F('ABC', 37, { cotes: { e: 'adjacent', h: 'hypoténuse' }, couleurs: { e: ADJ, h: HYP }, pad: 62 }), `<p>Dans un triangle $ABC$ rectangle en $A$ :</p><ul><li>l’<strong>hypoténuse</strong> est le côté opposé à l’angle droit : $[BC]$ ;</li><li>le <strong>côté adjacent</strong> à l’angle aigu ${ang('ABC')} est le côté de cet angle qui n’est pas l’hypoténuse : $[AB]$.</li></ul>`) },
        { t: 'att', titre: 'Le côté adjacent change avec l’angle', html: `<p>${T(`Dans ce même triangle, le côté adjacent à l’angle ${ang('ACB')} est $[AC]$. L’hypoténuse, elle, reste $[BC]$.`)}</p>` },
        { t: 'ex', titre: 'Un quotient qui ne dépend que de l’angle', html: cote(X.emboites({ OA: '5', OM: '4', OB: '10', ON: 'ON = 8' }), `<p>Les triangles $OAM$ et $OBN$ ont le même angle en $O$.</p><p>${q('OM', 'OA')} = ${frac(4, 5)} = 0,8 et ${q('ON', 'OB')} = ${frac(8, 10)} = 0,8.</p><p>Le quotient est <strong>le même</strong> dans les deux triangles.</p>`) },
        { t: 'def', titre: 'Cosinus d’un angle aigu', html: `<p>Dans un triangle rectangle, le cosinus d’un angle aigu est le quotient :</p><p class="hm-formule">cos(angle) = ${frac('longueur du côté adjacent à cet angle', 'longueur de l’hypoténuse')}</p><p>Dans le triangle ci-dessus : ${T(`cos(${ang('ABC')}) = ${q('AB', 'BC')} et cos(${ang('ACB')}) = ${q('AC', 'BC')}`)}.</p>` },
        { t: 'ret', titre: 'Entre 0 et 1', html: '<p>Le cosinus n’a <strong>pas d’unité</strong>. L’hypoténuse est le plus grand côté, donc le cosinus d’un angle aigu est toujours <strong>compris entre 0 et 1</strong>. Quand l’angle augmente, son cosinus diminue.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer une longueur', court: 'Longueur',
      blocs: [
        { t: 'meth', titre: 'Les 3 étapes', html: '<ol class="kt-etapes"><li>Préciser le <strong>triangle rectangle</strong>, puis écrire la définition du cosinus de l’angle connu.</li><li><strong>Remplacer</strong> par les valeurs connues, puis calculer la longueur par un produit en croix.</li><li>Utiliser la touche <strong>cos</strong> de la calculatrice, réglée en <strong>degrés</strong>, et arrondir seulement à la fin.</li></ol>' },
        { t: 'ex', titre: 'Calculer le côté adjacent', html: cote(F('ABC', 35, { angleTxt: '35°', cotes: { e: '?', h: '8 cm' } }), `<p>$ABC$ est rectangle en $A$.</p><p>cos(${ang('ABC')}) = ${q('AB', 'BC')}, donc cos(35°) = ${frac('$AB$', 8)}</p><p>$AB$ = 8 × cos(35°) ≈ <strong>6,6 cm</strong></p>`) },
        { t: 'ex', titre: 'Calculer l’hypoténuse', html: cote(F('EFG', 62, { angleTxt: '62°', cotes: { e: '5 cm', h: '?' } }), `<p>$EFG$ est rectangle en $E$.</p><p>cos(${ang('EFG')}) = ${q('EF', 'FG')}, donc cos(62°) = ${frac(5, '$FG$')}</p><p>$FG$ = ${frac(5, 'cos(62°)')} ≈ <strong>10,7 cm</strong></p>`) },
        { t: 'ret', titre: 'Multiplier ou diviser ?', html: '<ul><li>On cherche le <strong>côté adjacent</strong> : hypoténuse <strong>×</strong> cosinus.</li><li>On cherche l’<strong>hypoténuse</strong> : côté adjacent <strong>÷</strong> cosinus.</li></ul><p>À la fin, vérifie que l’hypoténuse est bien le plus grand côté.</p>' },
        { t: 'ret', titre: 'La table du guide (valeurs arrondies au dixième)', html: X.table() + '<p>Dans les jeux du chapitre, ces valeurs permettent de calculer de tête. La valeur cos(60°) = 0,5 est exacte.</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Calculer la mesure d’un angle', court: 'Angle',
      blocs: [
        { t: 'meth', titre: 'Les 2 étapes', html: '<ol class="kt-etapes"><li>Écrire le <strong>cosinus</strong> de l’angle cherché avec les longueurs connues.</li><li>Utiliser la touche <strong>arccos</strong> ou <strong>cos⁻¹</strong> (souvent « seconde » puis « cos ») et arrondir.</li></ol>' },
        { t: 'ex', titre: 'Retour à l’échelle du pompier', html: cote(F('MPH', 67, { angleTxt: '?', cotes: { e: '5 m', h: '13 m' } }), `<p>$PMH$ est rectangle en $M$.</p><p>cos(${ang('MPH')}) = ${q('PM', 'PH')} = ${frac(5, 13)}</p><p>Avec la touche arccos : ${ang('MPH')} ≈ <strong>67°</strong>.</p><p>67° est compris entre 65° et 75° : l’échelle est bien placée.</p>`) },
        { t: 'prop', titre: 'L’autre angle aigu', html: cote(F('ABC', 39, { angleTxt: '39°', cotes: { e: '7 cm', h: '9 cm' } }), `<p>Les deux angles aigus d’un triangle rectangle sont <strong>complémentaires</strong> : leur somme est 90°.</p><p>cos(${ang('ABC')}) = ${frac(7, 9)}, donc ${ang('ABC')} ≈ 39°.</p><p>${ang('ACB')} ≈ 90° − 39° = <strong>51°</strong></p>`) },
        { t: 'att', titre: 'S’il manque l’hypoténuse', html: '<p>Si on connaît seulement les deux côtés de l’angle droit, on calcule d’abord l’hypoténuse avec le <strong>théorème de Pythagore</strong>, puis le cosinus.</p>' },
        { t: 'ret', titre: 'cos ou arccos ?', html: '<ul><li>Je connais l’angle, je veux son cosinus : touche <strong>cos</strong>.</li><li>Je connais le cosinus, je veux l’angle : touche <strong>arccos</strong>.</li></ul>' }
      ]
    }
  ];
})(window.MJ);
