/* Carnet de cours du chapitre 14 de 6e « Symétrie axiale ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Symetrie axiale.tex ») : I. Figures symétriques, II. Symétrique d'un point, III. Propriétés, IV. Axes des figures usuelles. */
(function (MJ) {
  const { T } = MJ.Ciel, { plan, sym, paire, milieu, TRI, cm, deg, BLEU, ROUGE, VERT, VIOLET, INK } = MJ.Sym, { forme, FORMES } = MJ.Carn;
  const C = MJ.CONTENT['6e/ch14'];
  const cote = (svg, txt) => `<div class="c-fig ca-cote"><div class="ca-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const cas = (svg, txt) => `<figure class="ca-cas">${svg}<figcaption>${txt}</figcaption></figure>`;

  /* Le chalet et son reflet dans le lac (la situation de la leçon) */
  const chalet = `<path d="M60 90 V48 L105 16 L150 48 V90 Z" fill="#d9a066"/><rect x="94" y="60" width="22" height="30" fill="#ffe066"/>`;
  const lac = `<svg class="ca-lac" viewBox="0 0 230 180" role="img" aria-label="Un chalet et son reflet dans un lac, symétriques par rapport à la rive (d)"><rect width="230" height="90" fill="#fff3dc"/><rect y="90" width="230" height="90" fill="#cfe8fb"/><g stroke="${INK}" stroke-width="3" stroke-linejoin="round">${chalet}<g transform="translate(0 180) scale(1 -1)" opacity=".5">${chalet}</g></g><path d="M4 90 H200" stroke="${VIOLET}" stroke-width="4" stroke-dasharray="9 6"/><text x="213" y="96" text-anchor="middle" font-size="18" fill="${VIOLET}" class="cf-nom">(d)</text></svg>`;

  const Q4 = [[1, 1], [3, 1], [4, 3], [2, 4]], ax = { type: 'vert', x: 5 };
  const oui = plan(10, 5).axe(ax).poly(Q4).poly(Q4.map(p => sym(p, ax)), { c: ROUGE }).svg({ aria: 'Deux figures symétriques' });
  const non = plan(10, 5).axe(ax).poly(Q4).poly(Q4.map(p => [p[0] + 5, p[1]]), { c: ROUGE }).svg({ aria: 'Une figure qui a glissé' });

  const quad = (() => { const G = plan(8, 4), s = { type: 'vert', x: 4 }; return G.axe(s).point([1, 2], 'A', { c: BLEU, a: 110 }).point([7, 2], 'A′', { c: ROUGE, a: 70 }).fleche([1, 2], [4, 2]).fleche([4, 2], [7, 2]).texte([2.5, 1.4], '3', VERT).texte([5.5, 1.4], '3', VERT).svg({ aria: 'A et A′ à 3 carreaux de l’axe' }); })();
  const diago = (() => { const G = plan(6, 4), s = { type: 'diag', O: [1, 0] }; return G.axe(s).seg([1, 3], [4, 0], { c: VERT, w: 2.5, dash: true }).point([1, 3], 'B', { c: BLEU, a: 110 }).point([4, 0], 'B′', { c: ROUGE, a: 30 }).svg({ aria: 'B et B′ symétriques par rapport à une diagonale des carreaux' }); })();
  const compas = (() => {
    const G = plan(9, 6, { grille: false }), M = [1.5, 3], N = [7, 3], A = [3.5, 5.2], B = [3.5, .8];
    const arc = (c, sens) => { const r = Math.hypot(A[0] - c[0], A[1] - c[1]), a = Math.atan2(A[1] - c[1], A[0] - c[0]), e = .22 * sens, q = t => `${G.X(c[0] + r * Math.cos(t))} ${G.Y(c[1] + r * Math.sin(t))}`; G.brut(`<path d="M${q(a + e)} A${r * G.K} ${r * G.K} 0 0 ${sens > 0 ? 1 : 0} ${q(a - e * 1.2)} M${q(-a + e)} A${r * G.K} ${r * G.K} 0 0 ${sens > 0 ? 1 : 0} ${q(-a - e * 1.2)}" fill="none" stroke="#5c677d" stroke-width="2.6"/>`, 'bas'); };
    G.axe({ type: 'horiz', y: 3 }); arc(M, 1); arc(N, -1);
    return G.point(M, 'M', { a: 250 }).point(N, 'N', { a: 290 }).point(A, 'A', { c: BLEU, a: 90 }).point(B, 'A′', { c: ROUGE, a: 270 }).svg({ aria: 'Construction de A′ au compas avec deux points M et N de l’axe' });
  })();
  const cercles = plan(10, 4, { grille: false }).axe({ type: 'vert', x: 5 }).cercle([2, 2], 1.7).cercle([8, 2], 1.7, { c: ROUGE }).seg([2, 2], [8, 2], { c: '#868e96', w: 2, dash: true }).point([2, 2], 'O', { c: BLEU, a: 270 }).point([8, 2], 'O′', { c: ROUGE, a: 270 }).svg({ aria: 'Un cercle de centre O et son symétrique de centre O′' });
  const table = L => `<div class="ca-formes">${L.map(([n, t]) => cas(forme(n, { axes: true }), `<strong>${n}</strong><br>${t}`)).join('')}</div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Figures symétriques', court: 'Figures',
      blocs: [
        { t: 'ex', titre: 'Le reflet dans le lac', html: cote(lac, '<p>Un chalet se reflète dans l’eau calme. Si on pliait la photo le long de la rive, le chalet et son reflet se superposeraient exactement.</p><p>Ils sont <strong>symétriques</strong> par rapport à la rive.</p>') },
        { t: 'def', titre: 'Deux figures symétriques', html: T('<p>Deux figures sont <strong>symétriques par rapport à une droite</strong> $(d)$ si elles se <strong>superposent</strong> quand on plie le long de $(d)$.</p><p>La droite $(d)$ est l’<strong>axe de symétrie</strong>. Chaque figure est l’<strong>image</strong> de l’autre.</p>') },
        { t: 'att', titre: 'Retournée, pas seulement glissée', html: `<div class="ca-deux">${cas(oui, '✔ symétriques')}${cas(non, '✘ simple glissement')}</div>` },
        { t: 'def', titre: 'Axe de symétrie d’une figure', html: `<p>Une droite est un <strong>axe de symétrie</strong> d’une figure si, en pliant le long de cette droite, les deux parties de la figure se superposent.</p><p>Une figure peut avoir <strong>aucun</strong>, <strong>un</strong> ou <strong>plusieurs</strong> axes.</p><div class="ca-formes">${cas(forme('masque', { axes: true }), '1 axe')}${cas(forme('rectangle', { axes: true }), '2 axes')}${cas(forme('parallélogramme'), 'aucun axe')}</div>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Symétrique d’un point', court: 'Point',
      blocs: [
        { t: 'ex', titre: 'Le trou d’épingle', html: T('<p>On plie une feuille le long de $(d)$ et on la perce en $A$. En dépliant, on voit un deuxième trou $A′$. La droite $(d)$ coupe $[AA′]$ en son <strong>milieu</strong>, à <strong>angle droit</strong>.</p>') },
        { t: 'def', titre: 'Le symétrique d’un point', html: cote(milieu({ type: 'axe' }), '<p>$A′$ est le symétrique de $A$ par rapport à $(d)$ quand $(d)$ est la <strong>médiatrice</strong> de $[AA′]$ : elle est <strong>perpendiculaire</strong> à $[AA′]$ et passe par son <strong>milieu</strong>.</p><p>Si $A$ est <strong>sur</strong> $(d)$, son symétrique est <strong>lui-même</strong>.</p>') },
        { t: 'meth', titre: 'Sur un quadrillage', html: `<div class="ca-deux">${cas(quad, 'On compte les carreaux : même distance, de l’autre côté.')}${cas(diago, 'Axe en diagonale : on suit les diagonales des carreaux.')}</div>` },
        { t: 'meth', titre: 'Au compas', html: cote(compas, '<p>1. Je choisis deux points $M$ et $N$ sur $(d)$.<br>2. Je trace un arc de centre $M$ qui passe par $A$.<br>3. Je trace un arc de centre $N$ qui passe par $A$.<br>4. Les deux arcs se coupent en $A$ et en $A′$.</p>') },
        { t: 'meth', titre: 'À l’équerre', html: T('<p>Je trace la perpendiculaire à $(d)$ qui passe par $A$, puis je reporte la même distance de l’autre côté de $(d)$ avec le compas.</p>') }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Propriétés de la symétrie axiale', court: 'Propriétés',
      blocs: [
        { t: 'ex', titre: 'Le triangle retourné', html: cote(paire(TRI[0], { mode: 'axe', noms: 'ABC', cotes: cm(TRI[0].cotes), cotes2: cm(TRI[0].cotes) }), '<p>$AB$ = $A′B′$, $AC$ = $A′C′$, $BC$ = $B′C′$, et les angles ont la même mesure.</p><p>Le triangle a été <strong>retourné</strong>, mais pas déformé.</p>') },
        { t: 'prop', titre: 'Ce que la symétrie conserve', html: '<p>La symétrie axiale <strong>conserve</strong> :</p><ul><li>les <strong>longueurs</strong> : le symétrique d’un segment est un segment de même longueur ;</li><li>les <strong>angles</strong> : deux angles symétriques ont la même mesure ;</li><li>l’<strong>alignement</strong> : le symétrique d’une droite est une droite ;</li><li>les <strong>aires</strong> et les <strong>périmètres</strong>.</li></ul>' },
        { t: 'prop', titre: 'Symétrique d’un cercle', html: cote(cercles, '<p>Le symétrique d’un cercle est un cercle de <strong>même rayon</strong>. Son centre $O′$ est le symétrique de $O$.</p>') },
        { t: 'meth', titre: 'Construire le symétrique d’un segment', html: T('<p>Pour le segment $[AB]$ : je construis $A′$ et $B′$, puis je trace $[A′B′]$.</p>') }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Axes de symétrie des figures usuelles', court: 'Usuelles',
      blocs: [
        { t: 'ret', titre: 'Segment et triangles', html: table([['segment', '2 axes : sa médiatrice et la droite qui le porte'], ['triangle isocèle', '1 axe'], ['triangle équilatéral', '3 axes']]) },
        { t: 'ret', titre: 'Quadrilatères', html: table([['rectangle', '2 axes'], ['losange', '2 axes : ses diagonales'], ['carré', '4 axes']]) },
        { t: 'ret', titre: 'Le cercle', html: `<div class="ca-formes">${cas(forme('cercle', { axes: true }), '<strong>une infinité</strong> d’axes : toutes les droites qui passent par le centre')}</div>` },
        { t: 'att', titre: 'Le piège du rectangle', html: `<div class="ca-formes">${cas(forme('rectangle', { droite: 30 }), '✘ La diagonale d’un rectangle n’est pas un axe de symétrie : essaie de plier une feuille !')}</div>` }
      ]
    }
  ];
})(window.MJ);
