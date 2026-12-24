/* Carnet de cours du chapitre 13 de 4e « Théorème de Thalès ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Theoreme de Thales.pdf ») : I. Le théorème de Thalès, II. Prouver que des droites sont parallèles, ou non, III. Agrandissement et réduction. */
(function (MJ) {
  const { T } = MJ.Ciel, O = MJ.Omb, { quot, val, para, droites, fig, sol, partage } = O;
  const C = MJ.CONTENT['4e/ch13'], n = O.noms('AMNBC'), q = (a, b) => quot(n, a, b);
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig om-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const F = o => fig(Object.assign({ n, sens: 'haut', droit: true, para: true, fs: 20 }, o));

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Le théorème de Thalès', court: 'Le théorème',
      blocs: [
        { t: 'ex', titre: 'Le bâton et l’arbre', html: cote(sol({ n, L: { SM: 2, SB: 8 }, cotes: { SM: '2 m', SB: '12 m', MN: '1,5 m', BC: '?' }, petit: 'baton', grand: 'arbre' }), '<p>Un bâton de 1,5 m a une ombre de 2 m. L’ombre de l’arbre mesure 12 m : elle est 12 ÷ 2 = <strong>6 fois</strong> plus longue.</p><p>L’arbre est donc 6 fois plus haut : 6 × 1,5 = <strong>9 m</strong>.</p>') },
        { t: 'prop', titre: 'Théorème de Thalès (triangles emboîtés)', html: cote(F(), `<p>$ABC$ est un triangle, $M$ est un point de $[AB]$ et $N$ un point de $[AC]$.</p><p>Si les droites ${droites(n)} sont <strong>parallèles</strong>, alors :</p><p class="om-egal">${q('SM', 'SB')} = ${q('SN', 'SC')} = ${q('MN', 'BC')}</p>`) },
        { t: 'ret', titre: 'Petit en haut, grand en bas', html: T('<p>Au numérateur, les côtés du <strong>petit</strong> triangle $AMN$. Au dénominateur, ceux du <strong>grand</strong> triangle $ABC$. Les longueurs des deux triangles sont <strong>proportionnelles</strong>.</p>') },
        { t: 'meth', titre: 'Calculer une longueur', html: cote(F({ k: .4, cotes: { SM: '3', SB: '7,5', SN: '?', SC: '9', MN: '2,4', BC: '?' } }), `<p>${para(n)}, $AM$ = 3 cm, $AB$ = 7,5 cm, $AC$ = 9 cm, $MN$ = 2,4 cm.</p><p class="om-egal">${val(3, 7.5)} = ${MJ.U.frac(O.nom(n, 'SN'), 9)} = ${MJ.U.frac('2,4', O.nom(n, 'BC'))}</p><p>$AN$ = 9 × 3 ÷ 7,5 = <strong>3,6 cm</strong><br>$BC$ = 2,4 × 7,5 ÷ 3 = <strong>6 cm</strong></p>`) },
        { t: 'att', titre: 'Pas le petit morceau !', html: T(`<p>Le dénominateur est le côté <strong>entier</strong> $AB$, pas le morceau $MB$. Si on donne $AM$ = 6 et $MB$ = 4, on calcule d’abord $AB$ = 6 + 4 = <strong>10</strong>.</p>`) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Prouver que des droites sont parallèles, ou non', court: 'Parallèles ou non ?',
      blocs: [
        { t: 'prop', titre: 'Réciproque du théorème de Thalès', html: T(`<p>$M$ est un point de $[AB]$ et $N$ un point de $[AC]$.</p><p>Si ${q('SM', 'SB')} = ${q('SN', 'SC')}, alors les droites ${droites(n)} sont <strong>parallèles</strong>.</p>`) },
        { t: 'prop', titre: 'Conséquence du théorème', html: T(`<p>Si ${q('SM', 'SB')} ≠ ${q('SN', 'SC')}, alors les droites ${droites(n)} <strong>ne sont pas parallèles</strong>. (C’est la contraposée du théorème.)</p>`) },
        { t: 'ex', titre: 'Quotients égaux', html: cote(F({ para: false, k: .4, cotes: { SM: '2', SB: '5', SN: '2,8', SC: '7' } }), `<p>D’une part ${q('SM', 'SB')} = ${val(2, 5)} = <strong>0,4</strong>.</p><p>D’autre part ${q('SN', 'SC')} = ${val(2.8, 7)} = <strong>0,4</strong>.</p><p>Les quotients sont égaux : d’après la réciproque du théorème de Thalès, ${para(n)}.</p>`) },
        { t: 'ex', titre: 'Quotients différents', html: cote(F({ para: false, k: .66, dN: -.05, cotes: { SM: '3', SB: '4', SN: '5', SC: '7' } }), `<p>${q('SM', 'SB')} = ${val(3, 4)} = ${val(21, 28)} et ${q('SN', 'SC')} = ${val(5, 7)} = ${val(20, 28)}.</p><p>Les quotients sont différents : ${droites(n)} ne sont pas parallèles.</p>`) },
        { t: 'att', titre: 'Jamais d’arrondi', html: `<p>On compare des <strong>valeurs exactes</strong> : ${val(2, 3)} n’est pas égal à 0,66. On peut aussi comparer les produits en croix : 3 × 7 = 21 et 4 × 5 = 20.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Agrandissement et réduction', court: 'Agrandir, réduire',
      blocs: [
        { t: 'def', titre: 'Rapport k', html: T('<p>Multiplier toutes les longueurs d’une figure par un nombre $k$ positif, c’est en faire :</p><ul><li>un <strong>agrandissement</strong> si $k$ &gt; 1 ;</li><li>une <strong>réduction</strong> si $k$ &lt; 1.</li></ul>') },
        { t: 'prop', titre: 'Ce qui change, ce qui ne change pas', html: T('<ul><li>Les <strong>angles</strong>, le parallélisme et la perpendicularité sont <strong>conservés</strong>.</li><li>Les <strong>longueurs</strong> sont multipliées par $k$.</li><li>Les <strong>aires</strong> sont multipliées par $k$².</li></ul>') },
        { t: 'ex', titre: 'Le zoom', html: '<p>Une photo de 10 cm sur 15 cm est agrandie 3 fois : elle mesure 30 cm sur 45 cm. Son aire passe de 150 cm² à 1 350 cm² : elle est multipliée par <strong>9</strong>, c’est-à-dire par 3².</p>' },
        { t: 'ex', titre: 'Le lien avec Thalès', html: T(`<p>Si ${para(n)} et ${q('SM', 'SB')} = 0,4, le triangle $AMN$ est une <strong>réduction</strong> de $ABC$ de rapport 0,4.</p><p>Si l’aire de $ABC$ est 25 cm², celle de $AMN$ est 25 × 0,4² = 25 × 0,16 = <strong>4 cm²</strong>.</p>`) },
        { t: 'meth', titre: 'Partager un segment sans mesurer', html: cote(partage({ nb: 3, q: 3, p: 1, relie: true, pose: true, tout: true }), '<p>Pour partager $[AB]$ en trois parties égales, on reporte trois fois la même ouverture de compas sur une demi-droite $[Ax)$.</p><p>On relie le repère 3 à $B$, puis on trace les parallèles : d’après le théorème de Thalès, $M$ est au tiers de $[AB]$.</p>') }
      ]
    }
  ];
})(window.MJ);
