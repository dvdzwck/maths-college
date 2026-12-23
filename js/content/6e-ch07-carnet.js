/* Carnet de cours du chapitre 7 de 6e « Distance, cercle et triangles ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Distance, cercle et triangles.tex ») : I. Distance entre deux points, II. Cercle et disque, III. Construire des triangles. */
(function (MJ) {
  const { T } = MJ.Ciel, { cercle, triangle } = MJ.Cirq;
  const C = MJ.CONTENT['6e/ch07'];
  const cote = (svg, txt) => `<div class="c-fig ob-cote"><div class="ob-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const avec = (o, txt) => cote(cercle(Object.assign({ w: 280, h: 170 }, o)), txt);
  const surC = (c, r, deg) => [c[0] + r * Math.cos(deg * Math.PI / 180), c[1] - r * Math.sin(deg * Math.PI / 180)];
  const O = [140, 100], R = 72;
  const M = 40 * (9 - 4 + 16) / 8, My = Math.sqrt(120 * 120 - M * M);   // AM = 3, BM = 2, AB = 4, 1 unité = 40

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Distance entre deux points', court: 'Distance',
      blocs: [
        { t: 'ex', titre: 'À vol d’oiseau', html: `<p>Adam fait 1,2 km par les rues pour aller au collège. À vol d’oiseau, le collège n’est qu’à 800 m : la distance entre deux points, c’est <strong>la ligne droite</strong>, le plus court chemin.</p>` },
        { t: 'def', titre: 'La distance entre deux points', html: T(`<p>La <strong>distance</strong> entre deux points $A$ et $B$ est la longueur du segment $[AB]$. On la note $AB$.</p>`) },
        { t: 'def', titre: 'Le milieu d’un segment', html: avec({ h: 130, pts: { A: [40, 80], I: [140, 65], B: [240, 50] }, traits: [{ t: 's', p: ['A', 'B'] }], marques: [['A', 'I'], ['I', 'B']] },
          `<p>Le <strong>milieu</strong> $I$ du segment $[AB]$ est le point <strong>de ce segment</strong> situé à la <strong>même distance</strong> de $A$ et de $B$.</p>
           <p>$I ∈ [AB]$ et $IA$ = $IB$ = $AB$ ÷ 2.</p>`) },
        { t: 'ex', titre: 'Calculer avec le milieu', html: T(`<p>$M$ est le milieu de $[EF]$ et $EF$ = 6,4 cm. Alors $EM$ = 6,4 ÷ 2 = 3,2 cm.</p>`) },
        { t: 'prop', titre: 'Le chemin direct est le plus court', html: avec({ pts: { A: [35, 130], B: [125, 40], C: [245, 122] }, traits: [{ t: 's', p: ['A', 'C'] }, { t: 's', p: ['A', 'B'], c: 'rouge', dash: true }, { t: 's', p: ['B', 'C'], c: 'rouge', dash: true }] },
          `<p>Pour aller de $A$ à $C$, passer par $B$ est plus long que d’aller tout droit : $AC$ &lt; $AB$ + $BC$.</p>
           <p>Il y a <strong>égalité</strong> seulement si $B$ est sur le segment $[AC]$ : alors $AC$ = $AB$ + $BC$.</p>`) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Cercle et disque', court: 'Cercle et disque',
      blocs: [
        { t: 'def', titre: 'Le cercle', html: avec({ h: 200, cercles: [{ c: 'O', r: R }], pts: { O, A: surC(O, R, 55), C: surC(O, R, 155), D: surC(O, R, 235), E: surC(O, R, 190), F: surC(O, R, 10) },
          traits: [{ t: 's', p: ['O', 'A'], c: 'rouge' }, { t: 's', p: ['C', 'D'], c: 'bleu' }, { t: 's', p: ['E', 'F'], c: 'vert' }] },
          `<p>Le <strong>cercle</strong> de centre $O$ et de rayon $r$ est l’ensemble de <strong>tous</strong> les points situés à la distance $r$ du point $O$.</p>
           <p>Un <strong>rayon</strong> joint le centre à un point du cercle : $[OA]$.<br>
           Une <strong>corde</strong> joint deux points du cercle : $[CD]$.<br>
           Un <strong>diamètre</strong> est une corde qui passe par le centre : $[EF]$.</p>`) },
        { t: 'prop', titre: 'Rayon et diamètre', html: `<p><strong>Diamètre = 2 × rayon.</strong> Un cercle de rayon 3 cm a un diamètre de 6 cm. Un cercle de diamètre 7 cm a un rayon de 3,5 cm.</p>` },
        { t: 'meth', titre: 'Tracer un cercle', html: T(`<p>Pour un cercle de rayon 3 cm : on écarte le <strong>compas</strong> de 3 cm et on pique la pointe sur le centre $O$.</p>`) },
        { t: 'def', titre: 'Le disque', html: avec({ cercles: [{ c: 'O', r: 62, fond: '#ffe8a3' }], pts: { O: [140, 85] } },
          `<p>Le <strong>disque</strong> de centre $O$ et de rayon $r$ est l’ensemble de tous les points situés à une distance <strong>inférieure ou égale</strong> à $r$ du point $O$.</p>
           <p>C’est toute la surface, <strong>bord compris</strong>.</p>`) },
        { t: 'ex', titre: 'Dedans, dehors ou sur le cercle ?', html: avec({ w: 300, h: 180, cercles: [{ c: 'O', r: 66 }], pts: { O: [130, 92], M: surC([130, 92], 66, 120), N: surC([130, 92], 44, 330), P: surC([130, 92], 110, 20) } },
          `<p>Le cercle a pour centre $O$ et pour rayon 3 cm.<br>$OM$ = 3 cm : $M$ est <strong>sur</strong> le cercle.<br>$ON$ = 2 cm : $N$ est à l’<strong>intérieur</strong>.<br>$OP$ = 5 cm : $P$ est à l’<strong>extérieur</strong>.</p>`) },
        { t: 'meth', titre: 'Placer un point avec deux distances', html: avec({ w: 330, h: 260, cercles: [{ c: 'A', r: 120, col: 'bleu', w: 2 }, { c: 'B', r: 80, col: 'rouge', w: 2 }], pts: { A: [70, 130], B: [230, 130], M: [70 + M, 130 - My], N: [70 + M, 130 + My] }, traits: [{ t: 's', p: ['A', 'B'], c: '#1b2145' }] },
          `<p>On cherche les points à 3 cm de $A$ <strong>et</strong> à 2 cm de $B$.</p>
           <p>Ils sont sur le cercle de centre $A$ et de rayon 3 cm, et sur le cercle de centre $B$ et de rayon 2 cm : ce sont les <strong>points d’intersection</strong> des deux cercles. En général, il y a <strong>deux</strong> solutions, ici $M$ et $N$.</p>`) }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Construire des triangles', court: 'Triangles',
      blocs: [
        { t: 'def', titre: 'Sommets et côtés', html: T(`<p>Un triangle $ABC$ a trois <strong>sommets</strong> ($A$, $B$ et $C$) et trois <strong>côtés</strong> ($[AB]$, $[BC]$ et $[AC]$).</p>`) },
        { t: 'def', titre: 'Le triangle isocèle', html: cote(triangle({ w: 260, h: 170, m: 34, L: [4, 5, 5], noms: ['A', 'B', 'C'], marques: ['AC', 'BC'], angle: 0, miroir: false }),
          `<p>Il a <strong>deux côtés de même longueur</strong>. Ici, $CA$ = $CB$ : il est isocèle <strong>en</strong> $C$. $C$ est le <strong>sommet principal</strong> et $[AB]$ est la <strong>base</strong>.</p>`) },
        { t: 'def', titre: 'Le triangle équilatéral', html: cote(triangle({ w: 260, h: 170, m: 34, L: [5, 5, 5], noms: ['D', 'E', 'F'], marques: ['AB', 'AC', 'BC'], angle: 0, miroir: false }),
          `<p>Il a <strong>trois côtés de même longueur</strong> : $DE$ = $EF$ = $FD$.</p>`) },
        { t: 'def', titre: 'Le triangle rectangle', html: cote(triangle({ w: 260, h: 170, m: 34, L: [5, 3.6, Math.hypot(5, 3.6)], noms: ['R', 'S', 'T'], droit: 'A', angle: 0, miroir: false }),
          `<p>Il a <strong>un angle droit</strong>. Ici, il est rectangle <strong>en</strong> $R$. Le côté $[ST]$, en face de l’angle droit, est l’<strong>hypoténuse</strong>.</p>`) },
        { t: 'meth', titre: 'Construire un triangle avec ses trois longueurs', html: cote(triangle({ w: 290, h: 200, m: 40, L: [6, 5, 4], noms: ['A', 'B', 'C'], mes: { AB: '6 cm', AC: '5 cm', BC: '4 cm' }, angle: 0, miroir: false }),
          `<p>1. On trace à la règle $[AB]$ de 6 cm.<br>2. On trace un arc de cercle de centre $A$ et de rayon 5 cm.<br>3. On trace un arc de cercle de centre $B$ et de rayon 4 cm.<br>4. $C$ est à l’<strong>intersection</strong> des deux arcs : on trace $[AC]$ et $[BC]$.</p>`) },
        { t: 'prop', titre: 'Le triangle est-il constructible ?', html:
          `<p>On peut construire un triangle si la <strong>plus grande</strong> longueur est <strong>strictement inférieure à la somme des deux autres</strong>.</p>
           <p>3 cm, 4 cm, 6 cm : 6 &lt; 3 + 4, c’est <strong>possible</strong>.<br>2 cm, 3 cm, 7 cm : 7 &gt; 2 + 3, c’est <strong>impossible</strong>, les arcs ne se coupent pas.</p>` },
        { t: 'meth', titre: 'Construire un triangle particulier', html:
          `<p><strong>Isocèle</strong> : on trace la base, puis deux arcs de même rayon.<br><strong>Équilatéral</strong> : on trace un côté, puis deux arcs de rayon égal à ce côté.<br><strong>Rectangle</strong> : on trace un côté, puis l’angle droit avec l’<strong>équerre</strong>.</p>` }
      ]
    }
  ];
})(window.MJ);
