/* Carnet de cours du chapitre 17 de 4e « Pyramides, cônes et volumes ». Un onglet par grande partie, sur le plan de la leçon de David :
   I. Décrire et représenter, II. Calculer un volume, III. Se repérer dans un pavé droit, IV. Effet d'un agrandissement ou d'une réduction. */
(function (MJ) {
  const { pyramide, cone, boite, patronPyr, patronCone, repere } = MJ.Ile, { v } = MJ.Aire, { frac } = MJ.U;
  const C = MJ.CONTENT['4e/ch17'];
  const cote = (fig, txt) => `<div class="iv-cote-a-cote">${fig}<div>${txt}</div></div>`;
  const V = v('V'), r = v('r'), h = v('h'), k = v('k'), x = v('x'), y = v('y'), z = v('z');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Décrire et représenter', court: 'Les solides',
      blocs: [
        { t: 'ex', titre: 'La pyramide du Louvre', html: '<p>Elle a une base <strong>carrée</strong> et quatre faces de verre <strong>triangulaires</strong>, qui se rejoignent en un point.</p>' },
        { t: 'def', titre: 'Pyramide', html: cote(pyramide({ a: 5, b: 5, h: 6, noms: 'SABCDH' }), '<p>Une <strong>pyramide</strong> de sommet S est un solide dont :</p><ul><li>la <strong>base</strong> est un polygone qui ne contient pas S ;</li><li>les <strong>faces latérales</strong> sont des triangles de sommet S.</li></ul><p>La <strong>hauteur</strong> est la longueur SH, où [SH] est perpendiculaire à la base.</p>') },
        { t: 'def', titre: 'Cône de révolution', html: cote(cone({ r: 3, h: 5, noms: true, lab: { g: 'génératrice' } }), '<p>On l’obtient en faisant tourner un triangle SOA, <strong>rectangle en O</strong>, autour de la droite (SO).</p><ul><li>Sa base est le <strong>disque</strong> de centre O et de rayon OA.</li><li>Sa <strong>hauteur</strong> est SO.</li><li>Le segment [SA] est une <strong>génératrice</strong>.</li></ul>') },
        { t: 'meth', titre: 'Compter les faces, les sommets, les arêtes', html: `<p>Pour une base à 6 côtés :</p><ul><li>faces : 6 triangles + la base = <strong>7</strong> ;</li><li>sommets : 6 + le sommet S = <strong>7</strong> ;</li><li>arêtes : 6 à la base + 6 vers S = <strong>12</strong>.</li></ul>` },
        { t: 'ex', titre: 'Le patron d’une pyramide', html: cote(patronPyr(4, 60, 80, { lab: { c: '3 cm', l: '4 cm' } }), '<p>Base carrée : un carré et quatre triangles isocèles superposables.</p><p>Ici, le carré a 3 cm de côté et les côtés égaux des triangles mesurent 4 cm.</p>') },
        { t: 'ex', titre: 'Le patron d’un cône', html: cote(patronCone(33, 99, { lab: { g: '9 cm', r: '3 cm', ang: '120°' } }), '<p>Un <strong>disque</strong> et une <strong>portion de disque</strong>. La longueur de l’arc est égale au <strong>périmètre du disque</strong> de base (en rouge).</p><p>Arc : 2 × π × 3 = 6π. Cercle entier de rayon 9 cm : 18π. L’arc en est le tiers, donc l’angle mesure 360° ÷ 3 = 120°.</p>') }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer un volume', court: 'Volumes',
      blocs: [
        { t: 'ex', titre: 'L’expérience du sable', html: `<div class="iv-duo">${pyramide({ a: 1, b: 1, px: 80, hpx: 90, plein: true, sansHauteur: true })}<span class="iv-fois">× 3 =</span>${boite({ a: 1, b: 1, px: 80, hpx: 90, niveau: 1 })}</div><p>La pyramide et le prisme ont la même base et la même hauteur. Il faut verser exactement <strong>trois fois</strong> la pyramide pour remplir le prisme. C’est pareil avec un cône et un cylindre.</p>` },
        { t: 'prop', titre: 'Volume d’une pyramide et d’un cône', html: `<p class="c-big">${V} = ${frac('aire de la base × hauteur', '3')}</p><p>Pour un cône, la base est un disque de rayon ${r} :</p><p class="c-big">${V} = ${frac(`π × ${r}² × ${h}`, '3')}</p>` },
        { t: 'ex', titre: 'La pyramide de Khéops', html: `<p>À l’origine : base carrée de 230 m de côté, hauteur d’environ 147 m.</p><p>${V} = ${frac('230² × 147', '3')} = 2 592 100 m³.</p>` },
        { t: 'ex', titre: 'Le cornet de glace', html: cote(cone({ r: 3, h: 12, lab: { d: '6 cm', h: '12 cm' }, hpx: 130, rpx: 42 }), `<p>Diamètre 6 cm, donc rayon <strong>3 cm</strong>.</p><p>${V} = ${frac('π × 3² × 12', '3')} = 36π ≈ 113 cm³.</p>`) },
        { t: 'meth', titre: 'Astuce de calcul mental', html: '<p>Divise par 3 <strong>avant</strong> de multiplier, avec un nombre qui est un multiple de 3 :</p><p>25 × 9 ÷ 3 = 25 × 3 = 75.</p>' },
        { t: 'att', titre: 'Deux pièges', html: '<ul><li>Rayon ou diamètre ? La formule utilise le <strong>rayon</strong>.</li><li>Les longueurs doivent être dans la <strong>même unité</strong>.</li></ul>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Se repérer dans un pavé droit', court: 'Repérage',
      blocs: [
        { t: 'ex', titre: 'Le drone dans l’entrepôt', html: '<p>Pour envoyer un drone vers un carton, deux nombres suffisent pour l’emplacement au sol. Mais il faut aussi dire à quelle <strong>hauteur</strong> il doit voler : on a besoin d’un troisième nombre.</p>' },
        { t: 'def', titre: 'Abscisse, ordonnée, altitude', html: `<p>On choisit un sommet du pavé comme <strong>origine</strong> et les trois arêtes issues de ce sommet comme axes.</p><p>Tout point est repéré par trois nombres : son <strong>abscisse</strong> ${x}, son <strong>ordonnée</strong> ${y} et son <strong>altitude</strong> ${z}. On note M(${x} ; ${y} ; ${z}).</p>` },
        { t: 'ex', titre: 'Avec AB = 6, AD = 4 et AE = 3', html: cote(repere(6, 4, 3, { pts: [{ p: [3, 0, 3], nom: 'M' }] }), '<ul><li>A(0 ; 0 ; 0), B(6 ; 0 ; 0), D(0 ; 4 ; 0), E(0 ; 0 ; 3)</li><li>C(6 ; 4 ; 0) et G(6 ; 4 ; 3)</li><li>M, milieu de [EF] : M(3 ; 0 ; 3)</li></ul>') },
        { t: 'ret', titre: 'Toujours dans le même ordre', html: '<p>D’abord l’abscisse, puis l’ordonnée, puis l’altitude. Un point posé sur le sol a pour altitude <strong>0</strong>.</p>' }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Effet d’un agrandissement ou d’une réduction', court: 'Agrandir, réduire',
      blocs: [
        { t: 'ex', titre: 'Le cube qui double', html: `<div class="iv-duo">${boite({ a: 1, b: 1, px: 40, hpx: 40, lab: { a: '1 cm' } })}<span class="iv-fois">→</span>${boite({ a: 1, b: 1, px: 80, hpx: 80, lab: { a: '2 cm' } })}</div><p>On double l’arête d’un cube de 1 cm. On peut ranger 8 petits cubes dans le grand : le volume est multiplié par 2³ = <strong>8</strong>, et l’aire d’une face par 2² = <strong>4</strong>.</p>` },
        { t: 'prop', titre: `Effet d’un rapport k`, html: `<p>Si toutes les longueurs d’un solide sont multipliées par ${k}, alors :</p><p class="c-big">les aires sont multipliées par ${k}²</p><p class="c-big">le volume est multiplié par ${k}³</p>` },
        { t: 'ex', titre: 'Réduire au tiers', html: `<p>Un pavé droit de 12 cm × 6 cm × 4 cm a un volume de 288 cm³. On le réduit au tiers : ${k} = ${frac(1, 3)}.</p><ul><li>Volume × ${frac(1, 27)} : 288 ÷ 27 ≈ 10,7 cm³.</li><li>Aire de la grande face × ${frac(1, 9)} : 72 ÷ 9 = 8 cm².</li></ul>` },
        { t: 'meth', titre: 'Couper le sommet', html: `<p>Si on coupe une pyramide par un plan <strong>parallèle à sa base</strong>, la petite pyramide du haut est une réduction de la grande.</p><p>Hauteurs 4 cm et 12 cm : ${k} = 4 ÷ 12 = ${frac(1, 3)}. Le petit volume est 27 fois plus petit que le grand.</p>` },
        { t: 'att', titre: 'Ne confonds pas !', html: '<p>Doubler les dimensions d’un cornet, ce n’est pas doubler la glace : il y en a <strong>8 fois plus</strong> !</p>' }
      ]
    }
  ];
})(window.MJ);
