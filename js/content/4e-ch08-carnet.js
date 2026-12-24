/* Carnet de cours du chapitre 8 de 4e « Triangles égaux ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Triangles egaux.pdf ») : I. Des triangles superposables, II. Les trois cas d'égalité, III. Démontrer avec les triangles égaux. */
(function (MJ) {
  const { T } = MJ.Ciel, X = MJ.Verre, { ang, figDuo, duo, deCotes, paire, config } = X;
  const C = MJ.CONTENT['4e/ch08'];
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig">${svg}</div><div>${T(txt)}</div></div>`;
  const t = { c: [7, 8, 5], a: X.angles([7, 8, 5]) }, D = (o = {}) => duo(t, Object.assign({ w: 340, h: 200, m: 30, rot1: 0, rot2: 160, flip2: true }, o));
  const cas = s => paire(s, { t: deCotes([7, 8, 5]), i: 0, w: 300, h: 150, m: 20, rot1: 0, rot2: 200, flip2: false, noms: false, fs: 17 }).svg;
  const codes = { ticks: { 0: 1, 1: 2, 2: 3 }, arcs: { 0: 1, 1: 2, 2: 3 }, r: 15 };
  const kerf = config('cerf', 'ABCD'), riv = config('riviere', 'ABCDM'), iso = config('iso', 'ABCM');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Des triangles superposables', court: 'Superposables',
      blocs: [
        { t: 'ex', titre: 'Les pièces de rechange', html: '<p>Un verrier découpe des pièces triangulaires avec le même patron. On peut les faire <strong>glisser</strong>, les <strong>tourner</strong> ou les <strong>retourner</strong> : posées l’une sur l’autre, elles coïncident parfaitement.</p>' },
        { t: 'def', titre: 'Triangles égaux', html: cote(figDuo(D(), Object.assign({ N: 'ABC' }, codes), Object.assign({ N: 'DEF' }, codes)), '<p>Deux triangles sont <strong>égaux</strong> s’ils sont <strong>superposables</strong>, éventuellement après retournement.</p><p>Leurs côtés ont alors deux à deux la <strong>même longueur</strong> et leurs angles ont deux à deux la <strong>même mesure</strong>.</p>') },
        { t: 'def', titre: 'Éléments homologues', html: T('<p>Dans deux triangles égaux, on appelle <strong>homologues</strong> les sommets, les côtés et les angles qui se superposent.</p>') + `<table class="vx-table"><tr><th>Sommets</th><th>Côtés</th><th>Angles</th></tr>${[['$A$ et $D$', '$BC$ = $EF$', 'BAC', 'EDF'], ['$B$ et $E$', '$AC$ = $DF$', 'ABC', 'DEF'], ['$C$ et $F$', '$AB$ = $DE$', 'ACB', 'DFE']].map(([s, c, a, z]) => `<tr><td>${T(s)}</td><td>${T(c)}</td><td>${ang(a)} = ${ang(z)}</td></tr>`).join('')}</table>` },
        { t: 'meth', titre: 'Trouver le côté homologue', html: T('<p>On remplace chaque lettre par sa lettre homologue. Si $A$ va sur $D$ et $B$ va sur $E$, alors $[AB]$ est homologue de $[DE]$.</p>') },
        { t: 'ret', titre: 'Le troisième angle', html: '<p>La somme des angles d’un triangle vaut <strong>180°</strong>. Avec deux angles de 48° et 85°, le troisième mesure 180 − 48 − 85 = <strong>47°</strong>.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les trois cas d’égalité', court: 'Les trois cas',
      blocs: [
        { t: 'ex', titre: 'Le message téléphoné', html: '<p>Au téléphone, Sam doit faire construire à Zoé un triangle identique au sien. Un triangle a six mesures : trois côtés et trois angles. Pas besoin de donner les six : <strong>trois mesures bien choisies</strong> suffisent !</p>' },
        { t: 'prop', titre: '1er cas : trois côtés', html: cote(cas('CCC'), '<p>Si deux triangles ont leurs <strong>trois côtés</strong> deux à deux de même longueur, alors ils sont égaux.</p>') },
        { t: 'prop', titre: '2e cas : un angle entre deux côtés', html: cote(cas('CAC'), '<p>Si deux triangles ont un angle de même mesure <strong>compris entre deux côtés</strong> deux à deux de même longueur, alors ils sont égaux.</p>') },
        { t: 'prop', titre: '3e cas : un côté entre deux angles', html: cote(cas('ACA'), '<p>Si deux triangles ont un côté de même longueur <strong>compris entre deux angles</strong> deux à deux de même mesure, alors ils sont égaux.</p>') },
        { t: 'att', titre: 'Trois angles ne suffisent pas !', html: cote(cas('AAA'), '<p>Deux triangles qui ont les mêmes angles n’ont pas forcément la <strong>même taille</strong> : ils ne sont pas toujours égaux.</p>') },
        { t: 'att', titre: 'Compris entre…', html: '<p>L’angle doit être <strong>entre</strong> les deux côtés, et le côté <strong>entre</strong> les deux angles. Sinon, on ne peut pas conclure directement : on peut parfois calculer le troisième angle pour y arriver.</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Démontrer avec les triangles égaux', court: 'Démontrer',
      blocs: [
        { t: 'meth', titre: 'Démontrer que deux longueurs (ou deux angles) sont égales', html: '<ol class="kt-etapes"><li><strong>Repérer</strong> deux triangles qui contiennent ces longueurs (ou ces angles).</li><li>Trouver <strong>trois informations</strong> correspondant à un cas d’égalité, et justifier chacune.</li><li><strong>Conclure</strong> que les triangles sont égaux, puis que les éléments homologues sont égaux.</li></ol>' },
        { t: 'ex', titre: 'La largeur de la rivière', html: cote(riv.svg({ mes: { AB: '?' } }), `<p>$A$ est un arbre sur l’autre rive. Dans les triangles $ABM$ et $DCM$ :</p><ul><li>${ang('ABM')} = ${ang('DCM')} = 90° ;</li><li>$BM$ = $CM$ par construction ;</li><li>${ang('AMB')} = ${ang('DMC')} car ces angles sont opposés par le sommet.</li></ul><p>Un côté est compris entre deux angles : les triangles sont <strong>égaux</strong>. $[AB]$ et $[DC]$ sont homologues, donc <strong>$AB$ = $DC$</strong> : il suffit de mesurer $DC$ !</p>`) },
        { t: 'ex', titre: 'Le triangle isocèle', html: cote(iso.svg(), `<p>$AB$ = $AC$ (triangle isocèle), $BM$ = $CM$ ($M$ milieu) et $[AM]$ est un <strong>côté commun</strong>.</p><p>Trois côtés : $ABM$ et $ACM$ sont égaux. Donc ${ang('ABM')} = ${ang('ACM')}, et $(AM)$ est la bissectrice de ${ang('BAC')}.</p>`) },
        { t: 'ret', titre: 'Où trouver des informations ?', html: '<ul><li>un <strong>côté commun</strong> aux deux triangles ;</li><li>un <strong>milieu</strong>, une médiatrice, une bissectrice ;</li><li>des angles <strong>opposés par le sommet</strong> ou <strong>alternes-internes</strong> (droites parallèles) ;</li><li>les <strong>côtés opposés</strong> d’un parallélogramme ou d’un rectangle.</li></ul>' },
        { t: 'ex', titre: 'Le cerf-volant', html: cote(kerf.svg(), `<p>$AB$ = $AD$, $CB$ = $CD$ et $[AC]$ est un côté commun : $ABC$ et $ADC$ sont égaux (trois côtés).</p><p>Donc ${ang('ABC')} = ${ang('ADC')} : si l’un mesure 105°, l’autre aussi.</p>`) }
      ]
    }
  ];
})(window.MJ);
