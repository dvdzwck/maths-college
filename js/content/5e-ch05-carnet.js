/* Carnet de cours du chapitre 5 de 5e « Utiliser une symétrie ».
   Source : la leçon de David « [cours]Utiliser une symetrie.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. La symétrie axiale, II. La symétrie centrale, III. Propriétés, IV. Centre de symétrie.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch05'];
  const { plan, sym, milieu, TRI, paire, cm, deg, FIGURES, figSvg, mot, droites, BLEU, ROUGE, VERT } = MJ.Sym;
  const { ang } = MJ.Angl;
  const cote = (f, html) => `<div class="cf-cote">${f}<div>${html}</div></div>`;
  const GRIS = '#868e96';

  /* Construction au compas : l'arc de centre O qui passe par A recoupe la demi-droite en A′ */
  const compas = (() => {
    const O = [4, 2.2], A = [.8, 1], s = { type: 'centre', O }, B = sym(A, s), G = plan(8, 4.6, { grille: false }), r = Math.hypot(3.2, 1.2), t0 = Math.atan2(1.2, 3.2), P = t => `${G.X(O[0] + r * Math.cos(t))} ${G.Y(O[1] + r * Math.sin(t))}`;
    G.seg(A, [8, O[1] + 1.5], { c: GRIS, w: 2, dash: true }).brut(`<path d="M${P(t0 - .3)} A${r * 30} ${r * 30} 0 0 0 ${P(t0 + .3)}" fill="none" stroke="${VERT}" stroke-width="3"/>`);
    return G.traits(A, O).traits(O, B).point(A, 'A', { c: BLEU, a: 180 }).point(B, 'A′', { c: ROUGE, a: 290 }).croix(O).svg({ aria: 'Construction au compas du symétrique de A par rapport à O' });
  })();
  const grille = (() => { const O = [4, 2], A = [1, 1], B = [7, 3]; return plan(8, 4).trajet(A, O, { c: BLEU }).trajet(O, B, { c: VERT }).point(A, 'A', { c: BLEU, a: 180 }).point(B, 'A′', { c: ROUGE, a: 90 }).croix(O, 'O', { a: 130 }).svg({ aria: 'Construction sur quadrillage : 3 à droite et 1 en haut, deux fois' }); })();
  const triangle = (() => { const s = { type: 'centre', O: [7, 3] }, P = [[1, 1], [5, 1], [2, 4]], G = plan(14, 6); P.forEach(p => G.seg(p, sym(p, s), { c: GRIS, w: 2, dash: true })); return G.poly(P, { noms: ['A', 'B', 'C'] }).poly(P.map(p => sym(p, s)), { c: ROUGE, noms: ['A′', 'B′', 'C′'] }).croix(s.O, 'O', { a: 270 }).svg({ classe: 'jk-large', aria: 'Le triangle ABC et son symétrique par rapport à O' }); })();
  const petite = (nom, txt) => `<div>${nom.length === 1 ? mot(nom, { sym: true }) : figSvg(FIGURES[nom])}<p>${txt}</p></div>`;
  const ligne = (f, a, c) => `<tr><td>${f}</td><td>${a}</td><td>${c}</td></tr>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Rappel : la symétrie axiale', court: 'Symétrie axiale',
      blocs: [
        { t: 'ex', titre: 'Le papillon', html: '<p>Quand on plie une feuille où l’on a déposé une tache d’encre fraîche, on obtient en dépliant un papillon : les deux moitiés se superposent par <strong>pliage</strong> le long de la pliure.</p>' },
        { t: 'def', titre: 'Symétrique par rapport à une droite', html: cote(milieu({ type: 'axe' }),
          '<p>Le symétrique d’un point A par rapport à une droite (d) est le point A′ tel que (d) est la <strong>médiatrice</strong> du segment [AA′].</p><p>Deux figures symétriques par rapport à (d) se <strong>superposent par pliage</strong> le long de (d).</p>') },
        { t: 'ret', titre: 'Ce que ça veut dire', html: '<ul><li>(d) coupe [AA′] <strong>perpendiculairement</strong>, en son <strong>milieu</strong>.</li><li>A et A′ sont à la <strong>même distance</strong> de (d).</li><li>Un point de (d) est son <strong>propre symétrique</strong>.</li></ul>' },
        { t: 'meth', titre: 'Construire A′ au compas', html: '<p>On pique le compas en <strong>deux points de (d)</strong> et on trace deux arcs passant par A. Ils se recoupent en A′.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La symétrie centrale', court: 'Symétrie centrale',
      blocs: [
        { t: 'ex', titre: 'La carte à jouer', html: '<p>Une dame de cœur se lit dans les deux sens : si on la fait tourner d’un <strong>demi-tour</strong> autour de son centre, elle reprend exactement la même apparence.</p>' },
        { t: 'def', titre: 'Symétrique par rapport à un point', html: cote(milieu(),
          '<p>Le symétrique d’un point A par rapport à un point O est le point A′ tel que O est le <strong>milieu</strong> du segment [AA′].</p><p>Le symétrique de O est O lui-même.</p><p>Deux figures symétriques par rapport à O se <strong>superposent par un demi-tour</strong> autour de O.</p>') },
        { t: 'ret', titre: 'Ce que ça veut dire', html: '<p>A, O et A′ sont <strong>alignés</strong> et OA = OA′.</p><p>Si OA = 3,5 cm, alors AA′ = 2 × 3,5 = <strong>7 cm</strong>.</p>' },
        { t: 'meth', titre: 'Avec la règle et le compas', html: cote(compas, '<ul><li>On trace la demi-droite [AO).</li><li>On pique le compas en O, avec l’écartement OA.</li><li>On reporte cette longueur de l’autre côté de O : on obtient A′.</li></ul>') },
        { t: 'meth', titre: 'Sur quadrillage', html: cote(grille, '<p>On compte le déplacement pour aller de A à O, ici <strong>3 à droite et 1 en haut</strong>, et on refait <strong>le même déplacement</strong> à partir de O.</p>') },
        { t: 'meth', titre: 'Le symétrique d’une figure', html: `${triangle}<p>On construit le symétrique de <strong>chaque sommet</strong>, puis on les relie dans le <strong>même ordre</strong>. Le triangle A′B′C′ est « à l’envers » : il a fait un demi-tour.</p><p>Pour un <strong>cercle</strong>, on construit le symétrique du centre et on garde le <strong>même rayon</strong>.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Propriétés des symétries', court: 'Propriétés',
      blocs: [
        { t: 'ex', titre: 'Le décalque', html: '<p>Une figure et sa symétrique se superposent exactement, par pliage ou par demi-tour. On peut donc les décalquer l’une sur l’autre : rien n’est déformé.</p>' },
        { t: 'prop', titre: 'Ce que les symétries conservent', html:
          `<p>La symétrie axiale et la symétrie centrale <strong>conservent</strong> :</p><ul><li>les <strong>longueurs</strong> : le symétrique d’un segment est un segment de même longueur ;</li><li>les <strong>mesures d’angles</strong> ;</li><li>les <strong>aires</strong> et les périmètres ;</li><li>l’<strong>alignement</strong> : le symétrique d’une droite est une droite.</li></ul>` },
        { t: 'ex', titre: 'Sans mesurer', html: cote(paire(TRI[0], { noms: 'RST', cotes: cm(TRI[0].cotes), angles: deg(TRI[0].angles) }),
          `<p>R′S′T′ est le symétrique de RST par rapport à O.</p><p>R′T′ = RT = <strong>5 cm</strong> et ${ang('S′R′T′')} = ${ang('SRT')} ≈ <strong>37°</strong>.</p><p>Aire : 4 × 3 ÷ 2 = <strong>6 cm²</strong> pour les deux triangles.</p>`) },
        { t: 'prop', titre: 'Spécial symétrie centrale', html: cote(droites({ points: true, pente: -.16 }), '<p>Le symétrique d’une droite par rapport à un point est une droite <strong>parallèle</strong>.</p><p>Pour tracer (d′), il suffit de construire les symétriques de <strong>deux points</strong> de (d).</p>') },
        { t: 'att', titre: 'Si O est sur la droite', html: '<p>La droite et sa symétrique sont alors <strong>confondues</strong> : c’est la même droite.</p>' }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Centre de symétrie d’une figure', court: 'Centre de symétrie',
      blocs: [
        { t: 'ex', titre: 'Les logos', html: '<p>Certains logos, comme une hélice à deux pales, sont identiques après un demi-tour. D’autres, comme un cœur, ne le sont pas, mais se superposent à eux-mêmes par pliage.</p>' },
        { t: 'def', titre: 'Centre de symétrie', html: '<p>Un point O est un <strong>centre de symétrie</strong> d’une figure si le symétrique de cette figure par rapport à O est <strong>la figure elle-même</strong>.</p><p>Autrement dit, la figure ne change pas quand on lui fait faire un demi-tour autour de O.</p>' },
        { t: 'ex', titre: 'Exemples', html: `<div class="jk-exemples">${petite('parallélogramme', 'centre : oui')}${petite('cercle', 'centre : oui')}${petite('S', 'centre : oui')}${petite('triangle équilatéral', 'centre : non')}${petite('A', 'centre : non')}</div><p>Le centre de symétrie d’un parallélogramme est le point d’intersection de ses <strong>diagonales</strong>. Celui d’un cercle est son centre.</p>` },
        { t: 'ret', titre: 'Axe ou centre ?', html: `<div class="jk-tab"><table><thead><tr><th>Figure</th><th>Axes</th><th>Centre</th></tr></thead><tbody>${ligne('Rectangle', '2 (médiatrices des côtés)', 'oui')}${ligne('Losange', '2 (diagonales)', 'oui')}${ligne('Carré', '4', 'oui')}${ligne('Parallélogramme quelconque', 'aucun', 'oui')}${ligne('Triangle équilatéral', '3', 'non')}${ligne('Cercle', 'une infinité', 'oui (son centre)')}</tbody></table></div>` },
        { t: 'meth', titre: 'Pour un mot', html: `<div class="jk-lettres">${mot('NON', { sym: true })}${mot('OXO', { sym: true })}</div><p>On regarde d’abord chaque lettre, puis l’ordre des lettres après un demi-tour. NON a un centre mais pas d’axe ; OXO a un centre et deux axes.</p>` }
      ]
    }
  ];
})(window.MJ);
