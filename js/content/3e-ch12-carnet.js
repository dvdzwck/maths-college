/* Carnet de cours du chapitre 12 de 3e « Homothéties ».
   Source : la leçon de David « [cours]Homotheties.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Définition, II. Propriétés, III. Triangles semblables.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch12'];
  const { frac } = MJ.U;
  const { v, K, ligne, image, lampe, triangle, rectangle, cube, duo, droite, grille, BLEU, ROUGE, VERT } = MJ.Hom;
  const abs = `|${K}|`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Définition', court: 'Définition',
      blocs: [
        { t: 'ex', titre: 'Le vidéoprojecteur', html:
          `<p>Un vidéoprojecteur O projette une image sur un mur. Un carré de 2 cm dessiné sur la lentille devient un carré de 1,5 m sur le mur. Plus on recule le projecteur, plus l’image est grande, mais elle garde toujours la <strong>même forme</strong>.</p>
           <p class="ci-q">→ Tous les rayons partent du même point O : c’est le principe de l’<strong>homothétie</strong>.</p>` },
        { t: 'ex', titre: 'La lampe torche et les ombres chinoises', html:
          `${lampe({ d: 1, D: 3, labels: { d: '1 m', D: '3 m' }, classe: 'ci-fig-carnet' })}
           <p>Dans le noir, on éclaire une silhouette avec une lampe. L’ombre sur le mur a la même forme mais elle est plus grande. Si la silhouette est à 1 m de la lampe et le mur à 3 m, chaque point de l’ombre est 3 fois plus loin de la lampe que le point correspondant de la silhouette.</p>
           <p class="ci-q">→ Un centre (la lampe), un coefficient d’agrandissement 3 : c’est une <strong>homothétie</strong> de rapport 3.</p>` },
        { t: 'def', titre: 'Homothétie de rapport positif', html:
          `<p>Soient O un point et ${K} un nombre <strong>positif</strong> non nul. L’<strong>homothétie de centre O et de rapport ${K}</strong> transforme un point M en un point M′ tel que :</p>
           <ul><li>M′ appartient à la demi-droite [OM) ;</li><li>OM′ = ${K} × OM.</li></ul>
           ${ligne({ k: 3, om: 'OM', om2: `OM′ = 3 × OM`, classe: 'ci-fig-carnet' })}` },
        { t: 'def', titre: 'Homothétie de rapport négatif', html:
          `<p>Si ${K} est <strong>négatif</strong>, M′ est sur la droite (OM), <strong>de l’autre côté</strong> de O par rapport à M, et OM′ = (−${K}) × OM.</p>
           ${ligne({ k: -2, om: 'OM', om2: `OM′ = 2 × OM`, classe: 'ci-fig-carnet' })}<p class="ci-leg">Ici ${K} = −2.</p>` },
        { t: 'ret', titre: `Effet selon la valeur du rapport`, html:
          `<table class="ci-tab">
             <tr><th>${K} &gt; 1 ou ${K} &lt; −1</th><td><strong>agrandissement</strong></td></tr>
             <tr><th>−1 &lt; ${K} &lt; 1 (${K} ≠ 0)</th><td><strong>réduction</strong></td></tr>
             <tr><th>${K} = 1</th><td>la figure ne bouge pas</td></tr>
             <tr><th>${K} = −1</th><td>symétrie centrale de centre O</td></tr>
           </table>` },
        { t: 'meth', titre: 'Construire l’image d’un triangle', html:
          `<ol>
             <li>Tracer les droites (OA), (OB), (OC).</li>
             <li>Mesurer OA, puis placer A′ sur (OA) avec OA′ = ${abs} × OA : du même côté que A si ${K} &gt; 0, de l’autre côté si ${K} &lt; 0.</li>
             <li>Faire de même pour B′ et C′, puis tracer le triangle A′B′C′.</li>
           </ol>
           <div class="ci-deux"><figure>${image({ k: 2, inc: 0, classe: 'ci-fig-carnet' })}<figcaption>${K} = 2</figcaption></figure><figure>${image({ k: -1, inc: 0, classe: 'ci-fig-carnet' })}<figcaption>${K} = −1</figcaption></figure></div>` },
        { t: 'ex', titre: 'Sur une droite graduée', html:
          `${droite(-5, 7, [{ x: 0, l: 'O' }, { x: 2, l: 'A', c: BLEU }, { x: 6, l: 'A₁', c: ROUGE }, { x: 1, l: 'A₂', c: ROUGE }, { x: -4, l: 'A₃', c: ROUGE }], { classe: 'ci-fig-carnet' })}
           <p>A est à 2 unités de O. A₁ est son image dans le rapport 3 (3 × 2 = 6), A₂ dans le rapport 0,5 (0,5 × 2 = 1) et A₃ dans le rapport −2 (à 4 unités, de l’autre côté).</p>` },
        { t: 'meth', titre: 'Retrouver le centre', html:
          `<p>Si A′B′C′ est l’image de ABC, on trace les droites (AA′), (BB′) et (CC′) : elles se coupent au <strong>centre O</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Propriétés', court: 'Propriétés',
      blocs: [
        { t: 'ex', titre: 'La maquette du stade', html:
          `<p>Un architecte construit la maquette d’un stade à l’échelle ${frac(1, 500)} : c’est une réduction de rapport ${K} = 0,002. Les tribunes gardent la même forme et les mêmes angles. Mais faut-il 500 fois moins de gazon pour couvrir la pelouse de la maquette ?</p>
           <p class="ci-q">→ Non : la longueur <strong>et</strong> la largeur sont divisées par 500, donc l’aire est divisée par 500 × 500 = 250 000.</p>` },
        { t: 'prop', titre: 'Ce que conserve une homothétie', html:
          `<ul><li>l’<strong>alignement</strong> des points ;</li><li>les <strong>mesures des angles</strong> (la forme de la figure) ;</li><li>le <strong>parallélisme</strong> : l’image d’une droite est une droite qui lui est parallèle.</li></ul>` },
        { t: 'att', titre: '', html: `<p>Une homothétie <strong>ne conserve pas les longueurs</strong> (sauf si ${K} = 1 ou ${K} = −1).</p>` },
        { t: 'prop', titre: 'Longueurs, aires et volumes', html:
          `<p>Dans une homothétie de rapport ${K} :</p>
           <table class="ci-tab"><tr><th>les <strong>longueurs</strong> sont multipliées par</th><td>${abs}</td></tr><tr><th>les <strong>aires</strong> sont multipliées par</th><td>${K}²</td></tr><tr><th>les <strong>volumes</strong> sont multipliés par</th><td>${abs}³</td></tr></table>` },
        { t: 'ex', titre: 'La photo agrandie', html:
          `${duo(rectangle(10, 15, { taille: 70, l: '10 cm', h: '15 cm' }), rectangle(25, 37.5, { taille: 150, l: '25 cm', h: '37,5 cm', col: ROUGE }), '× 2,5')}
           <p>Une photo de 10 cm sur 15 cm est agrandie avec un rapport ${K} = 2,5. Nouvelles dimensions : 10 × 2,5 = 25 cm et 15 × 2,5 = 37,5 cm.</p>
           <p>Aire de départ : 150 cm². Nouvelle aire : 150 × 2,5² = 150 × 6,25 = 937,5 cm².</p>
           <p class="ci-q">Vérification : 25 × 37,5 = 937,5 cm². L’aire n’est <strong>pas</strong> multipliée par 2,5 !</p>` },
        { t: 'ex', titre: 'Le cube réduit', html:
          `${duo(cube('4 cm', { taille: 90 }), cube('2 cm', { taille: 45, col: ROUGE }), '× 0,5')}
           <p>Un cube de 4 cm d’arête est réduit dans le rapport 0,5. Son arête mesure 4 × 0,5 = 2 cm. Son volume passe de 64 cm³ à 8 cm³ : il est multiplié par 0,5³ = 0,125, donc <strong>divisé par 8</strong>.</p>` },
        { t: 'ret', titre: 'Lien avec Thalès', html:
          `<p>Si [A′B′] est l’image de [AB] par l’homothétie de centre O et de rapport ${K}, alors (AB) // (A′B′) et</p>
           <p class="c-big">${frac('OA′', 'OA')} = ${frac('OB′', 'OB')} = ${frac('A′B′', 'AB')} = ${abs}</p>
           <p class="ci-q">La configuration de Thalès est donc une homothétie dont le centre est le point d’intersection des droites. Le papillon correspond à un rapport négatif.</p>` },
        { t: 'meth', titre: 'Retrouver le rapport', html:
          `<p>Si A′ est l’image de A par une homothétie de centre O, alors ${abs} = ${frac('OA′', 'OA')}. Le rapport ${K} est positif si A et A′ sont du même côté de O, négatif sinon.</p>
           <p>Avec les aires : si une figure de 5 cm² a une image de 45 cm², alors ${K}² = ${frac(45, 5)} = 9, donc ${K} = 3 ou ${K} = −3.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Triangles semblables', court: 'Triangles semblables',
      blocs: [
        { t: 'ex', titre: 'La photo et son agrandissement', html:
          `${duo(triangle({ c: [4, 3, 5], lab: ['4', '3', '5'], taille: 70, rot: 0 }), triangle({ c: [10, 7.5, 12.5], lab: ['10', '7,5', '12,5'], taille: 150, rot: 0, col: ROUGE }))}
           <p>Sur une photo, une rampe de skate forme un triangle de côtés 3 cm, 4 cm et 5 cm. Sur le poster, le même triangle mesure 7,5 cm, 10 cm et 12,5 cm.</p>
           <p class="c-big">${frac('7,5', 3)} = 2,5 &nbsp;&nbsp; ${frac(10, 4)} = 2,5 &nbsp;&nbsp; ${frac('12,5', 5)} = 2,5</p>
           <p class="ci-q">→ Les deux triangles ont la même forme mais pas la même taille : on dit qu’ils sont <strong>semblables</strong>.</p>` },
        { t: 'def', titre: 'Triangles semblables', html:
          `<p>Deux triangles sont <strong>semblables</strong> si les longueurs de leurs côtés sont <strong>proportionnelles</strong>. Le coefficient de proportionnalité est le <strong>rapport</strong> d’agrandissement ou de réduction.</p>` },
        { t: 'prop', titre: 'Avec les angles', html:
          `<p>Deux triangles sont semblables si et seulement si leurs angles sont <strong>égaux deux à deux</strong>.</p>
           <p>Il suffit de vérifier <strong>deux</strong> paires d’angles égaux : la troisième suit, car la somme des angles d’un triangle vaut 180°.</p>
           <p>Les sommets qui se correspondent sont dits <strong>homologues</strong> ; les côtés opposés à des angles égaux aussi.</p>` },
        { t: 'meth', titre: 'Semblables ou pas ?', html:
          `<ol><li><strong>Avec les longueurs</strong> : ranger les côtés de chaque triangle du plus petit au plus grand, puis calculer les trois quotients. S’ils sont égaux, les triangles sont semblables.</li>
           <li><strong>Avec les angles</strong> : calculer le troisième angle de chaque triangle, puis comparer.</li></ol>
           <p>Exemple : 4 ; 6 ; 7 et 10 ; 15 ; 17,5. Les quotients ${frac(10, 4)}, ${frac(15, 6)} et ${frac('17,5', 7)} valent 2,5 : semblables.</p>` },
        { t: 'ex', titre: 'Mesurer une hauteur', html:
          `<p>Un bâton vertical de 1,5 m a une ombre de 2 m ; au même moment, l’ombre d’un immeuble mesure 24 m. Les rayons du soleil sont parallèles : les deux triangles (objet, ombre, rayon) ont un angle droit et le même angle avec le sol. Ils sont donc semblables.</p>
           ${MJ.Hom.ombres({ h: '1,5 m', o: '2 m', O: '24 m', H: '?', classe: 'ci-fig-carnet' })}
           <p>Rapport : ${frac(24, 2)} = 12, donc la hauteur de l’immeuble est 1,5 × 12 = 18 m.</p>` },
        { t: 'ret', titre: '', html: `<p>Une configuration de Thalès donne toujours deux triangles semblables, et l’image d’un triangle par une homothétie lui est semblable.</p>` }
      ]
    }
  ];
})(window.MJ);
