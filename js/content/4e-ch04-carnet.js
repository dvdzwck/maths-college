/* Carnet de cours du chapitre 4 de 4e « Théorème de Pythagore ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Theoreme de Pythagore.pdf ») : I. Le théorème de Pythagore, II. Calculer une longueur, III. Démontrer qu'un triangle est rectangle ou non. */
(function (MJ) {
  const { T } = MJ.Ciel, { fig, carres, puzzle, rac } = MJ.Pyth;
  const C = MJ.CONTENT['4e/ch04'];
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const F = o => fig(Object.assign({ w: 300, h: 210 }, o));
  /* corde à 12 nœuds, tendue en triangle 3-4-5 */
  const corde = () => `<svg class="ob-fig" viewBox="0 0 300 210" role="img" aria-label="Une corde à 12 nœuds tendue en triangle de côtés 3, 4 et 5 intervalles"><rect width="300" height="210" rx="10" fill="#fff"/>${MJ.ART.grece.corde(74, 162, 42)}<path d="M74 146 h16 v16" fill="none" stroke="#1f2f56" stroke-width="2.6"/>${[[158, 196, 4], [48, 107, 3], [178, 88, 5]].map(([x, y, n]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="24" fill="#2b8a3e" class="ob-mes">${n}</text>`).join('')}</svg>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Le théorème de Pythagore', court: 'Le théorème',
      blocs: [
        { t: 'ex', titre: 'La corde des bâtisseurs', html: cote(corde(), '<p>Pour tracer un angle droit, les bâtisseurs tendaient une corde à 12 nœuds en triangle de côtés 3, 4 et 5.</p><p>3² + 4² = 9 + 16 = <strong>25</strong> et 5² = <strong>25</strong> : ce n’est pas un hasard !</p>') },
        { t: 'def', titre: 'Hypoténuse', html: cote(F({ noms: 'ABC', a: 4, b: 3, hyp: true }), '<p>Dans un triangle rectangle, le côté <strong>opposé à l’angle droit</strong> s’appelle l’<strong>hypoténuse</strong>. C’est toujours le <strong>plus long</strong> des trois côtés.</p><p>Ici, l’hypoténuse est $[BC]$.</p>') },
        { t: 'prop', titre: 'Théorème de Pythagore', html: cote(carres({ a: 4, b: 3, w: 300, h: 236, txt: ['AB²', 'AC²', 'BC²'], mini: 17 }), '<p>Si un triangle est <strong>rectangle</strong>, alors le carré de la longueur de l’hypoténuse est égal à la <strong>somme des carrés</strong> des longueurs des deux autres côtés.</p><p>Si $ABC$ est rectangle en $A$, alors :</p><p class="gr-formule">$BC$² = $AB$² + $AC$²</p>') },
        { t: 'ex', titre: 'Pourquoi ? Le puzzle des deux carrés', html: `${puzzle()}<p>Les deux grands carrés sont identiques. On enlève 4 triangles identiques dans chacun : il reste la <strong>même aire</strong>, donc a² + b² = c².</p>` },
        { t: 'att', titre: 'Avant d’écrire l’égalité', html: '<p>Repère d’abord l’<strong>angle droit</strong>, puis l’hypoténuse en face. Elle est toute seule de son côté du signe =.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer une longueur', court: 'Longueurs',
      blocs: [
        { t: 'ex', titre: 'Calculer l’hypoténuse', html: cote(F({ noms: 'FEG', a: 8, b: 6, mes: { FE: '8 cm', FG: '6 cm', EG: '?' } }), '<p>Le triangle $EFG$ est rectangle en $F$. D’après le théorème de Pythagore :</p><p>$EG$² = $EF$² + $FG$²<br>$EG$² = 8² + 6² = 64 + 36 = 100</p><p>$EG$ est une longueur, donc $EG$ = √100 = <strong>10 cm</strong>.</p>') },
        { t: 'ex', titre: 'Calculer un côté de l’angle droit', html: cote(F({ noms: 'MPH', a: 5, b: 12, mes: { MP: '5 m', MH: '?', PH: '13 m' } }), '<p>Le triangle $PMH$ est rectangle en $M$. D’après le théorème de Pythagore :</p><p>$PH$² = $PM$² + $MH$²<br>13² = 5² + $MH$²<br>$MH$² = 169 − 25 = 144</p><p>Donc $MH$ = √144 = <strong>12 m</strong>.</p>') },
        { t: 'meth', titre: 'Les 4 étapes', html: '<ol class="kt-etapes"><li>Dire dans quel triangle on travaille et où est l’<strong>angle droit</strong>.</li><li>Citer le théorème et écrire l’<strong>égalité</strong> avec les lettres de la figure.</li><li>Remplacer par les valeurs et calculer le <strong>carré</strong> cherché : on <strong>ajoute</strong> pour l’hypoténuse, on <strong>soustrait</strong> pour un autre côté.</li><li>Prendre la <strong>racine carrée</strong>, arrondir si besoin, et vérifier que l’hypoténuse est le plus long côté.</li></ol>' },
        { t: 'ret', titre: 'Valeur exacte ou arrondie', html: `<p>Si $x$² = 28, la valeur <strong>exacte</strong> est $x$ = ${rac(28)}. Comme 5² = 25 et 6² = 36, ${rac(28)} est entre 5 et 6. La calculatrice donne ${rac(28)} ≈ 5,29.</p>`.replace(/\$x\$/g, T('$x$')) },
        { t: 'ret', titre: 'Les carrés à connaître', html: `<div class="gr-table">${Array.from({ length: 15 }, (_, i) => `<span>${i + 1}² = <strong>${(i + 1) ** 2}</strong></span>`).join('')}</div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Démontrer qu’un triangle est rectangle ou non', court: 'Rectangle ?',
      blocs: [
        { t: 'prop', titre: 'Réciproque du théorème de Pythagore', html: '<p>Si, dans un triangle, le carré de la longueur du <strong>plus grand côté</strong> est <strong>égal</strong> à la somme des carrés des longueurs des deux autres côtés, alors ce triangle est <strong>rectangle</strong>, et l’angle droit est opposé au plus grand côté.</p>' },
        { t: 'ex', titre: 'L’étagère d’Alan', html: cote(F({ noms: 'RST', a: 42, b: 40, droit: false, ang: 88, mes: { RS: '42', RT: '40', TS: '58' }, rot: 0, flip: false }), '<p>Dans le triangle $RST$, le plus grand côté est $[TS]$. On calcule <strong>séparément</strong> :</p><p>$TS$² = 58² = 3 364<br>$RS$² + $TR$² = 42² + 40² = 1 764 + 1 600 = 3 364</p><p>On constate que $TS$² = $RS$² + $TR$². D’après la <strong>réciproque</strong> du théorème de Pythagore, le triangle $RST$ est <strong>rectangle en $R$</strong>.</p>') },
        { t: 'prop', titre: 'Contraposée du théorème de Pythagore', html: '<p>Si, dans un triangle, le carré de la longueur du <strong>plus grand côté</strong> n’est <strong>pas égal</strong> à la somme des carrés des longueurs des deux autres côtés, alors ce triangle <strong>n’est pas rectangle</strong>.</p>' },
        { t: 'ex', titre: 'Un triangle presque rectangle', html: cote(F({ noms: 'VUW', a: 6, b: 7, droit: false, ang: 87, mes: { UV: '6 cm', VW: '7 cm', UW: '9 cm' } }), '<p>Le plus grand côté est $[UW]$.</p><p>$UW$² = 9² = 81<br>$UV$² + $VW$² = 6² + 7² = 36 + 49 = 85</p><p>On constate que $UW$² ≠ $UV$² + $VW$². D’après la <strong>contraposée</strong> du théorème de Pythagore, $UVW$ n’est <strong>pas rectangle</strong>.</p>') },
        { t: 'ret', titre: 'Un peu de logique', html: '<ul><li>« Si Médor est un chien, alors c’est un animal » : vrai.</li><li><strong>Réciproque</strong> : « Si Médor est un animal, alors c’est un chien » : faux, il peut être un chat.</li><li><strong>Contraposée</strong> : « Si Médor n’est pas un animal, alors ce n’est pas un chien » : vrai.</li></ul><p>Quand une propriété est vraie, sa contraposée l’est toujours, mais pas forcément sa réciproque !</p>' },
        { t: 'att', titre: 'Les pièges', html: '<ul><li>Mets toutes les longueurs dans la <strong>même unité</strong>.</li><li>La figure ne prouve rien : seul le <strong>calcul</strong> compte.</li></ul>' }
      ]
    }
  ];
})(window.MJ);
