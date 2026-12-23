/* Carnet de cours du chapitre 19 de 6e « Quadrilatères ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Quadrilateres.tex ») : I. Vocabulaire, II. Les quadrilatères particuliers, III. Construire. */
(function (MJ) {
  const { T } = MJ.Ciel, { fig } = MJ.Quad;
  const C = MJ.CONTENT['6e/ch19'];
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const cas = (svg, txt) => `<figure class="kt-cas">${svg}<figcaption>${txt}</figcaption></figure>`;
  /* étapes finies d'un programme de construction (les mêmes dessins que le jeu « La notice de montage ») */
  const plan = (type, ...v) => MJ.Quad.programme(type, ...v).dessin(4);
  const liste = L => `<ol class="kt-etapes">${L.map(x => `<li>${x}</li>`).join('')}</ol>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vocabulaire des quadrilatères', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'Autour de nous', html: '<p>Un terrain de football, une feuille de papier, un écran de téléphone, un cerf-volant… ont tous <strong>4 côtés</strong>.</p>' },
        { t: 'def', titre: 'Quadrilatère', html: cote(fig({ type: 'quelconque', noms: 'ABCD', diag: true, b: 72 }), '<p>Un <strong>quadrilatère</strong> est une figure fermée formée de 4 segments, ses <strong>côtés</strong>. Leurs extrémités sont les <strong>sommets</strong>.</p><p>Une <strong>diagonale</strong> relie deux sommets opposés : $[AC]$ et $[BD]$.</p>') },
        { t: 'def', titre: 'Consécutifs ou opposés ?', html: T('<ul><li>Deux côtés qui ont un sommet commun sont <strong>consécutifs</strong> : $[AB]$ et $[BC]$.</li><li>Deux côtés qui n’ont pas de sommet commun sont <strong>opposés</strong> : $[AB]$ et $[CD]$.</li><li>Deux sommets non consécutifs sont <strong>opposés</strong> : $A$ et $C$.</li></ul>') },
        { t: 'att', titre: 'Bien le nommer', html: T('<p>On cite les sommets <strong>dans l’ordre</strong>, en tournant autour de la figure : $ABCD$, $BCDA$ ou $DCBA$, mais <strong>pas</strong> $ABDC$.</p>') }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les quadrilatères particuliers', court: 'Particuliers',
      blocs: [
        { t: 'def', titre: 'Le rectangle', html: cote(fig({ type: 'rectangle', noms: 'ABCD', angles: true, cotes: true, diag: true, codeDiag: true }), '<p>Un <strong>rectangle</strong> est un quadrilatère qui a <strong>4 angles droits</strong>.</p><ul><li>Ses côtés opposés ont la même longueur.</li><li>Ses diagonales ont la <strong>même longueur</strong> et se coupent en leur <strong>milieu</strong>.</li><li>Il a <strong>2 axes</strong> de symétrie.</li></ul>') },
        { t: 'def', titre: 'Le losange', html: cote(fig({ type: 'losange', noms: 'ABCD', cotes: true, diag: true, codeDiag: true, perp: true, a: 105, b: 68 }), '<p>Un <strong>losange</strong> est un quadrilatère qui a <strong>4 côtés de même longueur</strong>.</p><ul><li>Ses diagonales sont <strong>perpendiculaires</strong> et se coupent en leur <strong>milieu</strong>.</li><li>Ses diagonales sont ses <strong>2 axes</strong> de symétrie.</li><li>Ses angles opposés ont la même mesure.</li></ul>') },
        { t: 'def', titre: 'Le carré', html: cote(fig({ type: 'carre', noms: 'ABCD', cotes: true, angles: true, diag: true, perp: true, a: 72 }), '<p>Un <strong>carré</strong> a <strong>4 angles droits</strong> et <strong>4 côtés de même longueur</strong>.</p><p>C’est à la fois un rectangle et un losange : il a <strong>toutes leurs propriétés</strong>. Il a <strong>4 axes</strong> de symétrie.</p>') },
        { t: 'ret', titre: 'Les axes de symétrie', html: `<div class="kt-trois">${cas(fig({ type: 'rectangle', axes: true, a: 88, b: 52 }), 'rectangle : 2')}${cas(fig({ type: 'losange', axes: true, a: 88, b: 56 }), 'losange : 2')}${cas(fig({ type: 'carre', axes: true, a: 58 }), 'carré : 4')}</div>` },
        { t: 'ret', titre: 'Bien ranger la famille', html: '<div class="kt-famille"><span>Quadrilatère</span><div><span>Rectangle<small>4 angles droits</small></span><span>Losange<small>4 côtés égaux</small></span></div><span class="kt-les2">Carré<small>les deux à la fois</small></span></div><p>Un carré est un rectangle particulier, mais un rectangle n’est pas toujours un carré !</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Construire des quadrilatères', court: 'Construire',
      blocs: [
        { t: 'meth', titre: 'Un rectangle, à l’équerre', html: cote(plan('rectPerp', 5, 3), `<p>$AB$ = 5 cm et $BC$ = 3 cm.</p>${liste(['Je trace $[AB]$ de 5 cm.', 'À l’équerre, je trace la perpendiculaire à $(AB)$ passant par $B$. Je place $C$ à 3 cm de $B$.', 'De même en $A$ : je place $D$ à 3 cm de $A$, du même côté.', 'Je trace $[CD]$ et je vérifie : $CD$ = 5 cm.'])}`) },
        { t: 'meth', titre: 'Un losange, au compas', html: cote(plan('losCompas', 3, 5), `<p>Côté 3 cm et $AC$ = 5 cm.</p>${liste(['Je trace la diagonale $[AC]$ de 5 cm.', 'Je trace deux arcs de centre $A$ et de rayon 3 cm, de chaque côté de $[AC]$.', 'Avec le même écartement, je trace deux arcs de centre $C$ : ils coupent les premiers en $B$ et $D$.', 'Je trace les quatre côtés.'])}`) },
        { t: 'def', titre: 'Programme de construction', html: '<p>C’est une suite d’<strong>instructions précises</strong> qui permet de tracer une figure. On le lit en entier, on fait une <strong>figure à main levée</strong>, puis on construit étape par étape avec les instruments.</p>' },
        { t: 'ex', titre: 'Un carré à partir de ses diagonales', html: cote(plan('carreDiag', 2), `${liste(['Je trace deux droites perpendiculaires qui se coupent en $O$.', 'Je trace le cercle de centre $O$ et de rayon 2 cm.', 'Il coupe les droites en $A$, $B$, $C$, $D$, dans cet ordre en tournant.', 'Je trace $ABCD$.'])}<p>Les diagonales ont la même longueur (4 cm), le même milieu $O$ et sont perpendiculaires : $ABCD$ est un <strong>carré</strong>.</p>`) }
      ]
    }
  ];
})(window.MJ);
