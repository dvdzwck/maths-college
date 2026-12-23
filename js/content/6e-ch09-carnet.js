/* Carnet de cours du chapitre 9 de 6e « Les angles ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Les angles.tex ») : I. La notion d'angle, II. Mesurer un angle, III. Construire un angle de mesure donnée, IV. La bissectrice. */
(function (MJ) {
  const { it, dd, ang, figAngle, figPoly, planches, figBis, figRap, horloge } = MJ.Skate;
  const C = MJ.CONTENT['6e/ch09'];
  const cote = (fig, txt) => `<div class="cf-cote sk-cote">${fig}<div>${txt}</div></div>`;
  const RST = { R: [0, 0], S: [175, 15], T: [70, 110] };
  const type = (a, nom, mes) => `<div>${figAngle({ a, L: 84 })}<strong>${nom}</strong><br>${mes}</div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'La notion d’angle', court: 'La notion d’angle',
      blocs: [
        { t: 'ex', titre: 'Les ciseaux', html: '<p>Quand on ouvre une paire de ciseaux, les lames tournent autour de la vis. Plus on ouvre, plus l’<strong>angle</strong> est grand, mais la longueur des lames ne change pas !</p>' },
        { t: 'def', titre: 'Un angle', html: cote(figAngle({ a: 40, noms: ['x', 'O', 'y'], pts: ['A', 'B'], L: 150 }),
          `<p>Un <strong>angle</strong> est formé par deux demi-droites de même origine.</p>
           <p>• L’origine commune ${it('O')} est le <strong>sommet</strong>.<br>• Les demi-droites ${dd('O', 'x')} et ${dd('O', 'y')} sont les <strong>côtés</strong>.</p>
           <p>On le note ${ang('xOy')} ou ${ang('yOx')}, ou encore ${ang('AOB')}.</p>`) },
        { t: 'att', titre: 'Le sommet au milieu', html: `<p>Dans le nom d’un angle, <strong>la lettre du sommet est toujours au milieu</strong>.</p>` },
        { t: 'ex', titre: 'Dans un triangle', html: cote(figPoly({ pts: RST, marques: [{ t: 'RST' }, { t: 'STR', c: MJ.Angl.BLEU, r: 24 }] }),
          `<p>L’angle rouge, de sommet ${it('S')}, se note ${ang('RST')} ou ${ang('TSR')}.</p><p>L’angle bleu, de sommet ${it('T')}, se note ${ang('STR')} ou ${ang('RTS')}.</p>`) },
        { t: 'prop', titre: 'Comparer des angles', html: `<div class="cf-deux"><div>${planches({ a: 30, L: 150, txt: '30°', aria: 'Un angle de 30 degrés aux longs côtés' })}</div><div>${planches({ a: 45, L: 70, txt: '45°', aria: 'Un angle de 45 degrés aux côtés courts' })}</div></div>
          <p>La grandeur d’un angle <strong>ne dépend pas de la longueur de ses côtés</strong> : elle dépend seulement de leur écartement. Le second angle est le plus grand, même si ses côtés sont plus courts.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Mesurer un angle', court: 'Mesurer un angle',
      blocs: [
        { t: 'def', titre: 'Le degré', html: '<p>Un <strong>rapporteur</strong> est un demi-disque partagé en 180 parts égales. Chaque part correspond à un angle de 1 <strong>degré</strong>, noté 1°. Il porte deux graduations, une dans chaque sens.</p>' },
        { t: 'meth', titre: 'Mesurer avec un rapporteur', html: `${figRap({ a: 50, arc: true })}
          <p>1. Je place le <strong>centre</strong> du rapporteur sur le <strong>sommet</strong> de l’angle.<br>
          2. J’aligne la graduation 0 sur un <strong>côté</strong> de l’angle.<br>
          3. Je lis la mesure sur l’<strong>autre côté</strong>, sur l’échelle qui part de ce 0.</p><p>Ici, ${ang('xOy')} = 50°.</p>` },
        { t: 'att', titre: 'Choisir la bonne échelle', html: `${figRap({ a: 40, sens: 'g', arc: true })}<p>Ici, ${dd('O', 'x')} passe par le 0 de gauche : on lit l’échelle <strong>orange</strong>, ${ang('xOy')} = 40°. Un angle qui a l’air petit ne peut pas mesurer 140° !</p>` },
        { t: 'def', titre: 'Les différents types d’angles', html: `<div class="sk-types">${type(35, 'aigu', 'entre 0° et 90°')}${type(90, 'droit', '90°')}${type(130, 'obtus', 'entre 90° et 180°')}${type(180, 'plat', '180°')}</div>` },
        { t: 'ex', titre: 'L’horloge', html: `<div class="sk-types">${[[1, '1 h', '30°, aigu'], [3, '3 h', '90°, droit'], [5, '5 h', '150°, obtus'], [6, '6 h', '180°, plat']].map(([h, t, m]) => `<div>${horloge(h, { arc: true })}<strong>${t}</strong><br>${m}</div>`).join('')}</div><p>Entre deux heures qui se suivent, il y a 360 ÷ 12 = 30°.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Construire un angle de mesure donnée', court: 'Construire un angle',
      blocs: [
        { t: 'ex', titre: 'La rampe de skate', html: '<p>Pour fabriquer une rampe, Noé doit découper une planche avec un angle de 35°. Il doit savoir <strong>construire</strong> cet angle avec précision.</p>' },
        { t: 'meth', titre: 'Construire un angle de 35°', html: `<p>1. Je trace une demi-droite ${dd('O', 'x')}.<br>2. Je place le <strong>centre</strong> du rapporteur sur ${it('O')} et le <strong>0</strong> sur ${dd('O', 'x')}.<br>
          3. Je fais un <strong>repère</strong> à la graduation 35, sur l’échelle qui part de ${dd('O', 'x')}.</p>${figRap({ a: null, reps: [{ a: 35, nom: '' }] })}
          <p>4. Je trace la demi-droite ${dd('O', 'y')} qui passe par ce repère, puis je code l’angle.</p>${figAngle({ a: 35, noms: ['x', 'O', 'y'], txt: '35°', L: 150, r: 44 })}` },
        { t: 'att', titre: 'Vérifier à l’œil', html: '<p>Avant de ranger le rapporteur, je vérifie : un angle de 35° est aigu, il doit être plus fermé qu’un angle droit. Un angle de 145° est obtus, il doit être plus ouvert.</p>' }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'La bissectrice d’un angle', court: 'La bissectrice',
      blocs: [
        { t: 'ex', titre: 'Le partage de la pizza', html: '<p>Deux amis partagent équitablement une part de pizza en forme d’angle de 60°. Ils la coupent en deux angles de 30° : ils ont tracé la <strong>bissectrice</strong> de l’angle.</p>' },
        { t: 'def', titre: 'La bissectrice', html: cote(figBis({ a1: 35, t1: '35°', t2: '35°' }),
          `<p>La <strong>bissectrice</strong> d’un angle est la demi-droite qui partage cet angle en <strong>deux angles de même mesure</strong>.</p>
           <p>Ici, ${dd('O', 'z')} est la bissectrice de ${ang('xOy')} :<br>${ang('xOz')} = ${ang('zOy')} = ${ang('xOy')} ÷ 2.</p><p>On code les deux angles égaux par le même symbole.</p>`) },
        { t: 'meth', titre: 'Tracer une bissectrice au rapporteur', html: `<p>1. Je mesure l’angle : par exemple ${ang('xOy')} = 70°.<br>2. Je calcule la moitié : 70 ÷ 2 = 35°.<br>3. Je construis la demi-droite ${dd('O', 'z')} telle que ${ang('xOz')} = 35°, puis je code.</p>` },
        { t: 'ret', titre: 'À connaître', html: '<p>La bissectrice d’un angle droit le partage en deux angles de 45°.<br>La bissectrice d’un angle plat le partage en deux angles droits.</p>' }
      ]
    }
  ];
})(window.MJ);
