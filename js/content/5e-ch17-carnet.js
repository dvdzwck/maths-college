/* Carnet de cours du chapitre 17 de 5e « Connaître le parallélogramme ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Connaitre le parallelogramme.tex ») : I. Définition et vocabulaire, II. Propriétés, III. Parallélogrammes particuliers, IV. Construire, V. Aire. */
(function (MJ) {
  const { T, sur, vers } = MJ.Ciel, { fig, pose, angle } = MJ.Para, Z = MJ.Quad;
  const C = MJ.CONTENT['5e/ch17'], N = 'ABCD', n1 = x => Math.round(x * 10) / 10;
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const cas = (svg, txt) => `<figure class="kt-cas">${svg}<figcaption>${txt}</figcaption></figure>`;
  const cours = o => fig(Object.assign({ L: 4, l: 2.9, ang: 59, noms: N }, o));

  /* Les trois méthodes pour placer C : les tracés de construction en gris, le dernier point trouvé en C */
  const base = (plus, o = {}) => { const w = 340, h = 230, P = pose(5, 3, 60, { w, h, m: 42 }); return Z.fig(Object.assign({ type: 'quelconque', P, noms: N, w, h, classe: 'sp-fig', aria: 'Construction du quatrième sommet C' }, o, { plus: plus(P) })); };
  const arc = (c, p) => { const r = Math.hypot(p[0] - c[0], p[1] - c[1]), a = Math.atan2(p[1] - c[1], p[0] - c[0]), q = t => `${n1(c[0] + r * Math.cos(t))} ${n1(c[1] + r * Math.sin(t))}`; return `<path d="M${q(a - 13 / r)} A${n1(r)} ${n1(r)} 0 0 1 ${q(a + 13 / r)}" fill="none" stroke="#d6336c" stroke-width="3"/>`; };
  const droite = (p, q) => { const u = vers(p, q), a = sur(p, u, -26), b = sur(q, u, 11); return `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="#d6336c" stroke-width="2.6" stroke-dasharray="8 6"/>`; };

  /* Découper et recoller : le triangle de gauche passe à droite */
  function decoupe() {
    const y0 = 118, y1 = 30, p = L => L.map(q => q.join()).join(' '), T1 = 'fill="#ffd8a8" stroke="#1d2350" stroke-width="3" stroke-linejoin="round"', T2 = 'fill="#d0ebff" stroke="#1d2350" stroke-width="3" stroke-linejoin="round"';
    const t = (x, y, s, c = '#2b8a3e') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="17" fill="${c}" class="ob-mes">${s}</text>`;
    return `<svg class="ob-fig sp-decoupe" viewBox="0 0 520 150" role="img" aria-label="On coupe un triangle à gauche du parallélogramme et on le recolle à droite : on obtient un rectangle"><rect width="520" height="150" rx="10" fill="#fff"/>
      <polygon points="${p([[62, y1], [212, y1], [162, y0], [62, y0]])}" ${T2}/><polygon points="${p([[12, y0], [62, y1], [62, y0]])}" ${T1}/>${t(87, 141, 'base')}${t(100, 80, 'hauteur', '#d6336c')}
      <path d="M232 74 H278 m-13 -10 l13 10 l-13 10" fill="none" stroke="#1d2350" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="${p([[318, y1], [468, y1], [418, y0], [318, y0]])}" ${T2}/><polygon points="${p([[418, y0], [468, y1], [468, y0]])}" ${T1}/>${t(393, 141, 'base')}${t(356, 80, 'hauteur', '#d6336c')}</svg>`;
  }

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Définition et vocabulaire', court: 'Définition',
      blocs: [
        { t: 'ex', titre: 'Le panneau qui se déplie', html: '<p>Quand un panneau solaire articulé (ou une barrière extensible) se déplie, il change de forme, mais ses côtés opposés restent toujours <strong>parallèles</strong>.</p>' },
        { t: 'def', titre: 'Parallélogramme', html: '<p>Un <strong>parallélogramme</strong> est un quadrilatère dont les <strong>côtés opposés sont parallèles</strong> deux à deux.</p>' },
        { t: 'ret', titre: 'Les mots à connaître', html: cote(cours({ diag: true, centre: 'O' }), '<p>$ABCD$ est un parallélogramme : $(AB)$ // $(DC)$ et $(AD)$ // $(BC)$.</p><ul><li>$[AB]$ et $[DC]$ sont des <strong>côtés opposés</strong>.</li><li>$A$ et $C$ sont des <strong>sommets opposés</strong>.</li><li>$[AC]$ et $[BD]$ sont les <strong>diagonales</strong>.</li><li>Elles se coupent en $O$, le <strong>centre</strong> du parallélogramme.</li></ul>') },
        { t: 'att', titre: 'L’ordre des lettres', html: T('<p>On cite les sommets en tournant autour de la figure : $ABCD$ ou $BCDA$, mais <strong>pas</strong> $ABDC$.</p>') }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Propriétés du parallélogramme', court: 'Propriétés',
      blocs: [
        { t: 'prop', titre: 'Centre de symétrie et diagonales', html: cote(cours({ diag: true, centre: 'O', codeDiag: true }), '<ul><li>Un parallélogramme a un <strong>centre de symétrie</strong> : le point où ses diagonales se coupent.</li><li>Ses <strong>diagonales ont le même milieu</strong> : $OA$ = $OC$ et $OB$ = $OD$.</li></ul><p>Si $AC$ = 7 cm, alors $OA$ = 7 ÷ 2 = 3,5 cm.</p>') },
        { t: 'prop', titre: 'Côtés et angles', html: cote(cours({ cotes: true, h: 230, mes: { AB: '4 cm', BC: '2,9 cm' }, angle: { A: '59°', B: '121°', C: '59°' } }), `<ul><li>Les <strong>côtés opposés</strong> ont la <strong>même longueur</strong> : $DC$ = 4 cm et $AD$ = 2,9 cm.</li><li>Les <strong>angles opposés</strong> ont la <strong>même mesure</strong> : ${angle(N, 2)} = ${angle(N, 0)} = 59°.</li><li>Deux <strong>angles consécutifs</strong> ont une somme de <strong>180°</strong> : ${angle(N, 1)} = 180° − 59° = 121°.</li></ul>`) },
        { t: 'ret', titre: 'Pour prouver que c’est un parallélogramme', html: '<ul><li>Si les <strong>diagonales</strong> d’un quadrilatère ont le <strong>même milieu</strong>, alors c’est un parallélogramme.</li><li>Si un quadrilatère non croisé a ses <strong>côtés opposés de même longueur</strong> deux à deux, alors c’est un parallélogramme.</li></ul>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Parallélogrammes particuliers', court: 'Particuliers',
      blocs: [
        { t: 'def', titre: 'Le rectangle', html: cote(Z.fig({ type: 'rectangle', noms: N, angles: true, diag: true, codeDiag: true }), '<p>Un quadrilatère qui a <strong>4 angles droits</strong>.</p><p>Ses diagonales ont le même milieu et la <strong>même longueur</strong>.</p>') },
        { t: 'def', titre: 'Le losange', html: cote(Z.fig({ type: 'losange', noms: N, cotes: true, diag: true, perp: true, a: 105, b: 68 }), '<p>Un quadrilatère qui a <strong>4 côtés de même longueur</strong>.</p><p>Ses diagonales ont le même milieu et sont <strong>perpendiculaires</strong>.</p>') },
        { t: 'def', titre: 'Le carré', html: cote(Z.fig({ type: 'carre', noms: N, cotes: true, angles: true, diag: true, perp: true, a: 72 }), '<p>À la fois <strong>rectangle et losange</strong>.</p><p>Ses diagonales ont le même milieu, la même longueur et sont perpendiculaires.</p>') },
        { t: 'ret', titre: 'Reconnaître un parallélogramme particulier', html: '<p>Un parallélogramme…</p><ul><li>dont les diagonales ont la <strong>même longueur</strong> (ou qui a un angle droit) est un <strong>rectangle</strong> ;</li><li>dont les diagonales sont <strong>perpendiculaires</strong> (ou qui a deux côtés consécutifs égaux) est un <strong>losange</strong> ;</li><li>qui est les deux à la fois est un <strong>carré</strong>.</li></ul>' }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Construire un parallélogramme', court: 'Construire',
      blocs: [
        { t: 'ex', titre: 'Le quatrième sommet', html: T('<p>On connaît trois sommets : $A$, $B$ et $D$. Où placer $C$ pour que $ABCD$ soit un parallélogramme ? Il y a trois méthodes.</p>') },
        { t: 'meth', titre: 'Avec le compas', html: cote(base(P => arc(P[1], P[2]) + arc(P[3], P[2]), { mes: { AB: '5 cm', DA: '3 cm' } }), '<p>Les côtés opposés ont la même longueur.</p><ol class="kt-etapes"><li>Un arc de centre $B$ et de rayon $AD$ (3 cm).</li><li>Un arc de centre $D$ et de rayon $AB$ (5 cm).</li><li>Ils se coupent en $C$.</li></ol>') },
        { t: 'meth', titre: 'Avec les diagonales', html: cote(base(() => '', { diag: true, centre: 'O', codeDiag: true, type: 'parallelogramme' }), '<p>Les diagonales ont le même milieu.</p><ol class="kt-etapes"><li>Je place le milieu $O$ de $[BD]$.</li><li>Sur la demi-droite $[AO)$, je place $C$ tel que $OC$ = $OA$.</li></ol>') },
        { t: 'meth', titre: 'Avec la règle et l’équerre', html: cote(base(P => droite(P[3], P[2]) + droite(P[1], P[2])), '<p>Les côtés opposés sont parallèles.</p><ol class="kt-etapes"><li>La parallèle à $(AB)$ passant par $D$.</li><li>La parallèle à $(AD)$ passant par $B$.</li><li>Elles se coupent en $C$.</li></ol>') },
        { t: 'ret', titre: 'Sur un quadrillage', html: T('<p>Pour aller de $A$ à $D$, on fait le <strong>même déplacement</strong> que pour aller de $B$ à $C$.</p>') }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Aire d’un parallélogramme', court: 'Aire',
      blocs: [
        { t: 'ex', titre: 'Découper et recoller', html: `${decoupe()}<p>On découpe un triangle à gauche et on le recolle à droite : on obtient un <strong>rectangle de même aire</strong>.</p>` },
        { t: 'prop', titre: 'Formule', html: '<p class="sp-formule">Aire = base × hauteur</p><p>La hauteur est la distance entre la base et le côté opposé : elle est <strong>perpendiculaire</strong> à la base.</p>' },
        { t: 'ex', titre: 'Un calcul', html: cote(fig({ L: 5, l: Math.hypot(1.6, 3), ang: Math.atan2(3, 1.6) * 180 / Math.PI, noms: N, hauteur: '3 cm', pied: 'H', mes: { AB: '5 cm' } }), '<p>La base $[AB]$ mesure 5 cm et la hauteur $[DH]$ mesure 3 cm.</p><p>Aire = 5 × 3 = <strong>15 cm²</strong>.</p>') },
        { t: 'att', titre: 'Le piège', html: T('<p>On n’utilise <strong>pas</strong> la longueur $AD$ : ce côté n’est pas perpendiculaire à la base.</p>') }
      ]
    }
  ];
})(window.MJ);
