/* Carnet de cours du chapitre 2 de 5e « Utiliser les triangles ».
   Source : la leçon de David « [cours]Utiliser les triangles.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Construire un triangle, II. La somme des angles, III. Les droites remarquables.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch02'];
  const { v, ang, dessin, BLEU, VERT, INK } = MJ.Angl;
  const { fig, deAngles, deCotes, dist, dir, pied, droit, segment, remarquable, figAire, figMediane, figCirconscrit, traits, poly, milieu } = MJ.Tri;
  const cote = (f, html) => `<div class="cf-cote">${f}<div>${html}</div></div>`;
  const ABC = ['A', 'B', 'C'];

  /* ABC avec AB = 5, AC = 4, BC = 3,5 et ses deux arcs de compas */
  const arcs = (() => {
    const pts = deCotes(5, 4, 3.5), k = dist(pts[0], pts[1]) / 5;
    return fig({ pts, noms: ABC, cotes: ['5 cm', { txt: '3,5 cm', c: VERT }, { txt: '4 cm', c: BLEU }], plus: F => {
      const arc = (p, r, a, c) => { const q = t => [p[0] + r * Math.cos(t * Math.PI / 180), -(p[1] + r * Math.sin(t * Math.PI / 180))], [x1, y1] = q(a - 14), [x2, y2] = q(a + 14); F.brut(`<path d="M${x1} ${y1} A${r} ${r} 0 0 0 ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="3"/>`, Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)); };
      arc(pts[0], 4 * k, dir(pts[0], pts[2]), BLEU); arc(pts[1], 3.5 * k, dir(pts[1], pts[2]), VERT);
    } });
  })();
  /* La démonstration : la hauteur issue de C coupe ABC en deux triangles rectangles */
  const demo = (() => {
    const pts = deAngles(62, 40), [A, B, S] = pts, H = pied(S, A, B);
    return fig({ pts, noms: ABC, avant: F => { poly(F, [A, H, S], '#ffd54f'); poly(F, [H, B, S], '#9ccc65'); }, plus: F => { segment(F, S, H, { w: 3, c: BLEU }); droit(F, H, 0, BLEU); droit(F, H, 90, BLEU); F.point(H, 'H', 270); } });
  })();
  const rect = (() => {
    const F = dessin(), P = [[0, 0], [190, 0], [190, 110], [0, 110]];
    poly(F, P.slice(0, 3), '#ffd54f'); poly(F, [P[0], P[2], P[3]], '#9ccc65');
    P.forEach((p, i) => { F.secteur(p, i * 90, i * 90 + 90, { droit: true, r: 22 }); F.ligne(p, i * 90, 0, i % 2 ? 110 : 190); });
    segment(F, P[0], P[2], { c: BLEU });
    return F.svg({ classe: 'ru-fig', aria: 'Un rectangle coupé par sa diagonale en deux triangles rectangles' });
  })();
  const N = t => t.split('');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Construire un triangle', court: 'Construire un triangle',
      blocs: [
        { t: 'ex', titre: 'Le plan du menuisier', html: '<p>Un menuisier doit découper une équerre de toit. Selon ce qu’il connaît (trois longueurs, deux longueurs et un angle, ou une longueur et deux angles), il n’utilise pas les mêmes instruments.</p>' },
        { t: 'meth', titre: 'On connaît les trois longueurs', html: cote(arcs,
          `<p>Exemple : ${v('ABC')} avec AB = 5 cm, AC = 4 cm et BC = 3,5 cm.</p>
           <ul><li>On trace [AB] à la règle.</li><li>Au <strong>compas</strong> : un arc de centre A et de rayon 4 cm, un arc de centre B et de rayon 3,5 cm.</li><li>Ils se coupent en C.</li></ul>`) },
        { t: 'meth', titre: 'On connaît deux longueurs et l’angle compris entre elles', html: cote(
          fig({ pts: (() => { const x = 4.5 * Math.cos(50 * Math.PI / 180), y = 4.5 * Math.sin(50 * Math.PI / 180); return deCotes(6, 4.5, Math.hypot(6 - x, y)); })(), noms: N('DEF'), angles: ['50°'], cotes: ['6 cm', null, '4,5 cm'] }),
          '<ul><li>On trace un côté.</li><li>On trace l’angle au <strong>rapporteur</strong>.</li><li>On reporte la deuxième longueur sur le côté de l’angle.</li></ul>') },
        { t: 'meth', titre: 'On connaît une longueur et les deux angles adjacents', html: cote(
          fig({ pts: deAngles(35, 110), noms: N('GHI'), angles: ['35°', '110°'], cotes: ['7 cm'] }),
          '<ul><li>On trace le côté.</li><li>On trace les deux angles au <strong>rapporteur</strong>.</li><li>Le troisième sommet est à l’intersection des deux demi-droites.</li></ul>') },
        { t: 'ret', titre: 'Avant de tracer', html: '<p>On commence toujours par un <strong>schéma à main levée codé</strong> !</p>' },
        { t: 'prop', titre: 'Inégalité triangulaire', html:
          `<p>On peut construire un triangle si la longueur du <strong>plus grand côté</strong> est <strong>inférieure à la somme</strong> des longueurs des deux autres, et seulement dans ce cas.</p>
           <p>Si elle est <strong>égale</strong> à cette somme, les trois points sont <strong>alignés</strong> : le triangle est « aplati ».</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>6 cm, 4 cm, 3 cm : 4 + 3 = 7 et 6 &lt; 7. Le triangle est <strong>constructible</strong>.</li>
           <li>9 cm, 4,5 cm, 3 cm : 4,5 + 3 = 7,5 et 9 &gt; 7,5. <strong>Impossible</strong> : les arcs ne se coupent pas.</li>
           <li>8 cm, 5,2 cm, 2,8 cm : 5,2 + 2,8 = 8. Les trois points sont <strong>alignés</strong>.</li></ul>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La somme des angles d’un triangle', court: 'Somme des angles',
      blocs: [
        { t: 'ex', titre: 'Les coins déchirés', html: '<p>Quand on déchire les trois coins d’un triangle en papier et qu’on les place côte à côte, ils forment toujours un angle plat.</p>' },
        { t: 'prop', titre: 'Somme des angles', html: cote(fig({ pts: deAngles(62, 48), noms: ABC, angles: [{ txt: ' ' }, { txt: ' ', c: BLEU }, { txt: ' ', c: VERT }] }),
          `<p>Dans un triangle, la <strong>somme des mesures des trois angles</strong> est égale à <strong>180°</strong>.</p><p>${ang('A')} + ${ang('B')} + ${ang('C')} = 180°</p>`) },
        { t: 'ex', titre: 'Démonstration', html:
          `<div class="cf-deux"><div>${rect}<p><strong>1. Triangle rectangle.</strong> Un rectangle a quatre angles droits : 4 × 90 = 360°. Sa diagonale le coupe en deux triangles rectangles superposables : 360 ÷ 2 = 180°.</p></div>
           <div>${demo}<p><strong>2. Triangle quelconque.</strong> La hauteur issue de C le coupe en deux triangles rectangles : 180 + 180 = 360°. On enlève les deux angles droits en H : 360 − 90 − 90 = 180°.</p></div></div>` },
        { t: 'meth', titre: 'Calculer le troisième angle', html: cote(fig({ pts: deAngles(48, 75), noms: N('RST'), angles: ['48°', '75°', '?'] }),
          `<p>Dans le triangle ${v('RST')}, ${ang('R')} = 48° et ${ang('S')} = 75°.</p><p>${ang('T')} = 180 − (48 + 75) = 180 − 123 = <strong>57°</strong>.</p>`) },
        { t: 'prop', titre: 'Triangles particuliers', html:
          `<ul><li>Dans un <strong>triangle rectangle</strong>, les deux angles aigus ont pour somme 90° : ils sont <strong>complémentaires</strong>.</li>
           <li>Dans un <strong>triangle isocèle</strong>, les deux <strong>angles à la base</strong> ont la même mesure.</li>
           <li>Dans un <strong>triangle équilatéral</strong>, les trois angles mesurent <strong>60°</strong> (180 ÷ 3 = 60).</li></ul>` },
        { t: 'ex', titre: 'Un triangle isocèle', html: cote(fig({ pts: deAngles(70, 70, 0, 190), noms: N('LMK'), angles: ['?', '?', '40°'], ticks: [0, 1, 1] }),
          `<p>${v('KLM')} est isocèle en ${v('K')} et ${ang('K')} = 40°.</p><p>${ang('L')} = ${ang('M')} = (180 − 40) ÷ 2 = 140 ÷ 2 = <strong>70°</strong>.</p>`) },
        { t: 'att', titre: 'Deux angles obtus ?', html: '<p>Un angle obtus mesure plus de 90°. Deux angles obtus feraient déjà plus de 180° : c’est impossible dans un triangle.</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Les droites remarquables du triangle', court: 'Droites remarquables',
      blocs: [
        { t: 'ex', titre: 'L’arroseur automatique', html: '<p>Un jardinier veut placer un arroseur à égale distance de trois massifs de fleurs A, B et C. Il doit être sur la médiatrice de [AB] <strong>et</strong> sur celle de [BC] : c’est leur point d’intersection !</p>' },
        { t: 'def', titre: 'Médiatrice', html: cote(remarquable('mediatrice', { noms: ABC, rot: 0 }).svg,
          '<p>La <strong>médiatrice</strong> d’un segment est la droite <strong>perpendiculaire</strong> à ce segment en son <strong>milieu</strong>.</p><p>Tout point de la médiatrice est à égale distance des extrémités du segment.</p>') },
        { t: 'prop', titre: 'Cercle circonscrit', html: cote(figCirconscrit({ noms: ABC, droites: 3 }),
          `<p>Les trois médiatrices d’un triangle sont <strong>concourantes</strong> : elles se coupent en un même point O. C’est le centre du <strong>cercle circonscrit</strong>, qui passe par les trois sommets.</p>
           <p class="cf-q">Il suffit de tracer deux médiatrices pour trouver O.</p>`) },
        { t: 'ret', titre: 'Dans un triangle rectangle', html: cote(figCirconscrit({ noms: ABC, rect: true }), '<p>Le centre du cercle circonscrit est le <strong>milieu de l’hypoténuse</strong>.</p>') },
        { t: 'def', titre: 'Hauteur', html: cote(remarquable('hauteur', { noms: ABC, rot: 0, pied: 'H' }).svg,
          '<p>Une <strong>hauteur</strong> passe par un <strong>sommet</strong> et est <strong>perpendiculaire au côté opposé</strong>.</p><p>Les trois hauteurs sont concourantes en un point appelé l’<strong>orthocentre</strong>.</p>') },
        { t: 'prop', titre: 'Aire d’un triangle', html: cote(figAire(6, 3.5, { noms: ABC, pied: 'H' }),
          `<p>Aire = <strong>base × hauteur ÷ 2</strong> (la hauteur est celle relative à la base choisie).</p><p>Avec AB = 6 cm et CH = 3,5 cm : 6 × 3,5 ÷ 2 = 21 ÷ 2 = <strong>10,5 cm²</strong>.</p>`) },
        { t: 'att', titre: 'Une hauteur à l’extérieur', html: cote(remarquable('hauteur', { noms: ABC, rot: 0, obtus: true, pied: 'H' }).svg, '<p>Quand le triangle a un angle obtus, une hauteur peut tomber à l’extérieur : il faut prolonger le côté.</p>') },
        { t: 'def', titre: 'Médiane', html: cote(figMediane({ noms: ABC, pied: 'I' }),
          `<p>Une <strong>médiane</strong> passe par un <strong>sommet</strong> et par le <strong>milieu du côté opposé</strong>. Les trois médianes sont concourantes.</p>
           <p>Une médiane partage le triangle en <strong>deux triangles de même aire</strong> : AI = IB et les deux parts ont la même hauteur.</p>`) }
      ]
    }
  ];
})(window.MJ);
