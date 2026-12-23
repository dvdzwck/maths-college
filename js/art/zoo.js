/* Univers « Le Zoo des mesures » (6e · chapitre 13 Unités de longueur, de masse et de contenance).
   Un parc animalier un jour de visite médicale : on mesure la girafe à la toise, on pèse l'éléphant, on remplit le bassin de l'hippopotame.
   Filou, le panda roux, aide les soigneurs : c'est la mascotte. À ne pas confondre avec le thème `savane` (5e, safari photo) ni `clinique` (5e, vétérinaire).
   Palette : vert feuille, sable, orange terre cuite, bleu bassin, vert très foncé pour les contours. */
(function (MJ) {
  const O = '#22382c';
  const ART = {};
  const IMG = 'img/zoo/';
  ART.img = Object.fromEntries(['kangourou', 'girafe', 'zebre', 'autruche', 'hippo', 'manchot', 'koala', 'loutre', 'phoque', 'flamant', 'tortue', 'filou', 'elephant', 'lionceau', 'panda', 'crocodile', 'perroquet', 'paon', 'ecureuil', 'carotte', 'banane', 'foin', 'pomme', 'pasteque', 'robinet'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.girafe;
  ART.img.guide = ART.img.robinet;
  ART.mascot = ART.img.filou;
  ART.mascotAlt = 'Filou, le panda roux, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"${cl ? ` class="${cl}"` : ''}/>`;
  const trait = (e = 4) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;

  /* Poids en laiton. g : masse en grammes ; (x, y) : milieu du bas ; e : échelle */
  ART.poids = (g, x = 0, y = 0, e = 1) => {
    const [w, h] = { 2000: [50, 50], 1000: [44, 44], 500: [38, 38], 200: [32, 32], 100: [30, 28], 50: [28, 24] }[g] || [26, 22];
    return `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-6" y="${-h - 9}" width="12" height="10" rx="4" fill="#e0a52c" ${trait(2.5)}/><path d="M${-w / 2} 0 L${-w / 2 + 4} ${-h} H${w / 2 - 4} L${w / 2} 0 Z" fill="#ffcc4d" ${trait(2.5)}/>${txt(0, -h / 2 + 5, g >= 1000 ? `${g / 1000} kg` : g, g >= 1000 ? 15 : 14)}</g>`;
  };

  /* Récipient à moitié opaque, choisi d'après sa contenance (mL) */
  ART.recipient = ml => {
    const eau = '#4db8e8', v = '#eefaff';
    const f = ml <= 250 ? `<path d="M22 24 h36 l-5 60 h-26 Z" fill="${v}"/><path d="M24 40 h32 l-4 44 h-24 Z" fill="${eau}"/><path d="M22 24 h36 l-5 60 h-26 Z" fill="none" ${trait(3)}/>`
      : ml <= 600 ? `<path d="M26 32 h28 v46 q0 6 -6 6 h-16 q-6 0 -6 -6 Z" fill="${eau}"/><path d="M26 32 h28 v46 q0 6 -6 6 h-16 q-6 0 -6 -6 Z" fill="none" ${trait(3)}/><rect x="23" y="22" width="34" height="10" rx="3" fill="#f0803c" ${trait(3)}/><path d="M34 22 q0 -14 6 -14 q6 0 6 14 Z" fill="#ffd9a8" ${trait(3)}/><path d="M48 44 h6 M46 56 h8 M48 68 h6" ${trait(2)}/>`
        : ml <= 1200 ? `<path d="M34 8 h12 v14 q12 6 12 18 v38 q0 6 -6 6 h-24 q-6 0 -6 -6 v-38 q0 -12 12 -18 Z" fill="${v}"/><path d="M22 40 h36 v38 q0 6 -6 6 h-24 q-6 0 -6 -6 Z" fill="${eau}"/><path d="M34 8 h12 v14 q12 6 12 18 v38 q0 6 -6 6 h-24 q-6 0 -6 -6 v-38 q0 -12 12 -18 Z" fill="none" ${trait(3)}/><rect x="32" y="3" width="16" height="8" rx="3" fill="#2f8f5b" ${trait(3)}/>`
          : `<path d="M14 32 q26 -40 52 0" fill="none" ${trait(3)}/><path d="M12 32 h56 l-7 52 h-42 Z" fill="#f0803c" ${trait(3)}/><ellipse cx="40" cy="32" rx="28" ry="7" fill="${eau}" ${trait(3)}/>`;
    return `<svg viewBox="0 0 80 90" aria-hidden="true">${f}</svg>`;
  };

  const arbre = (x, y, e, c = '#4fa45c') => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-9 0 L-6 -70 H6 L9 0 Z" fill="#9a6235" ${trait(4)}/><path d="M-52 -66 q-20 -34 14 -46 q2 -36 38 -32 q38 -6 40 32 q32 14 12 46 q-52 18 -104 0 Z" fill="${c}" ${trait(4)}/></g>`;
  const barriere = (x, y, w) => `<g fill="#d9a15e" ${trait(3)}>${Array.from({ length: Math.floor(w / 34) + 1 }, (_, i) => `<path d="M${x + i * 34 - 5} ${y} v-34 l5 -7 l5 7 v34 Z"/>`).join('')}<rect x="${x - 8}" y="${y - 28}" width="${w + 12}" height="7" rx="3"/><rect x="${x - 8}" y="${y - 13}" width="${w + 12}" height="7" rx="3"/></g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Le zoo : une girafe sous une toise graduée en mètres, un éléphant sur une balance qui affiche 5 tonnes, un hippopotame dans son bassin gradué, un kangourou, un manchot, un flamant rose et un perroquet">
    <defs><linearGradient id="zoCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd4f0"/><stop offset="1" stop-color="#e6f7ea"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#zoCiel)"/>
    <g fill="#fff" opacity=".9" class="zo-nuage"><ellipse cx="820" cy="52" rx="52" ry="17"/><ellipse cx="850" cy="40" rx="32" ry="18"/><ellipse cx="610" cy="78" rx="38" ry="12"/></g>
    <path d="M0 250 Q220 196 460 240 T900 226 T1200 236 V420 H0 Z" fill="#8ccf87" ${trait(4)}/>
    ${arbre(90, 292, 1.1)}${arbre(250, 280, .85, '#66b56b')}${arbre(905, 256, .8, '#66b56b')}${arbre(1160, 268, 1)}
    <path d="M0 322 Q300 286 640 304 T1200 298 V420 H0 Z" fill="#f0d196" ${trait(4)}/>
    ${barriere(20, 330, 380)}
    <g><rect x="488" y="40" width="26" height="276" fill="#ffe9b0" ${trait(4)}/>${Array.from({ length: 26 }, (_, i) => `<path d="M488 ${312 - i * 10.4} h${i % 5 ? 8 : 16}" ${trait(i % 5 ? 2 : 3.5)}/>`).join('')}${[1, 2, 3, 4, 5].map(i => txt(470, 318 - i * 52, i, 19)).join('')}<path d="M484 52 H610" ${trait(8)}/>${txt(500, 32, 'm', 20)}</g>
    ${im('girafe', 512, 56, 138, 260, 'zo-girafe')}
    <g><rect x="668" y="300" width="188" height="20" rx="6" fill="#d8593a" ${trait(4)}/><rect x="690" y="320" width="144" height="38" rx="6" fill="#fff8e6" ${trait(4)}/>${txt(762, 348, '5 t', 27, '#b03c1e')}</g>
    ${im('elephant', 684, 140, 156, 160, 'zo-elephant')}
    <g>${im('hippo', 900, 196, 118, 134, 'zo-hippo')}<path d="M872 296 q48 -12 88 0 t88 0 V384 q0 12 -12 12 H884 q-12 0 -12 -12 Z" fill="#4db8e8" fill-opacity=".86" ${trait(4)}/><path d="M886 318 q20 -8 38 0 M970 344 q20 -8 38 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M1048 384 v-84 M1048 372 h-14 M1048 352 h-14 M1048 332 h-14 M1048 312 h-14" ${trait(3)}/>${txt(950, 382, '900 hL', 24, '#fff')}</g>
    ${im('kangourou', 400, 236, 84, 104, 'zo-saut')}${im('manchot', 640, 350, 56, 58)}${im('flamant', 846, 218, 42, 82)}${im('perroquet', 1060, 52, 62, 74, 'zo-vole')}
  </svg>`;

  /* Icône du chapitre : une règle, un poids, une goutte */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#2f8f5b" ${trait()}/><rect x="14" y="16" width="72" height="22" rx="4" fill="#ffe9b0" ${trait(3)}/><path d="M23 16 v9 M32 16 v6 M41 16 v9 M50 16 v6 M59 16 v9 M68 16 v6 M77 16 v9" ${trait(2.5)}/>${ART.poids(1000, 34, 86, .82)}<path d="M70 46 q18 22 18 28 a14 13 0 0 1 -32 0 q0 -8 14 -28 Z" fill="#4db8e8" ${trait(3)}/>${txt(71, 81, 'L', 18, '#fff')}</svg>`;

  const carte = (x, y, t, c = '#fffdf4', w = 34) => `<g><rect x="${x}" y="${y}" width="${w}" height="20" rx="4" fill="${c}" ${trait(2.5)}/>${txt(x + w / 2, y + 15, t, 13)}</g>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 26 Q30 12 8 20 V82 Q30 74 50 88 Q70 74 92 82 V20 Q70 12 50 26 Z" fill="#2f8f5b" ${trait()}/><path d="M50 30 Q32 18 16 24 V74 Q34 70 50 80 Q66 70 84 74 V24 Q68 18 50 30 Z" fill="#fffdf4" ${trait(3)}/><path d="M50 30 V80" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="52" r="19" fill="#ffcc4d" ${trait(3)}/>${txt(50, 61, num, 24, '#a63a1a')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fbe3b4')}${im('carotte', 14, 12, 30, 36)}${im('pomme', 44, 16, 28, 32)}<path d="M12 50 H76 L66 74 H26 Z" fill="#d8593a" ${trait()}/><path d="M74 54 L92 46 M30 74 L26 88" ${trait(5)}/><circle cx="58" cy="80" r="10" fill="#ffcc4d" ${trait(3)}/>${txt(45, 68, '1 kg', 16, '#fff')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#a9dcf0')}<circle cx="32" cy="32" r="21" fill="#f2fbff" ${trait(3)}/>${txt(32, 38, '1 m', 17)}<circle cx="70" cy="22" r="12" fill="#f2fbff" ${trait(3)}/>${im('phoque', 44, 40, 48, 50)}</svg>`,
    'zo-unite': () => `<svg viewBox="0 0 100 100">${fond('#cfeecb')}${im('elephant', 8, 30, 44, 60)}<path d="M54 14 h36 v26 h-20 l-8 10 v-10 h-8 Z" fill="#fffdf4" ${trait(3)}/>${txt(72, 34, '5 ?', 19, '#a63a1a')}${carte(54, 54, 'kg')}${carte(54, 77, 't', '#ffcc4d')}</svg>`,
    'zo-python': () => `<svg viewBox="0 0 100 100">${fond('#ffe9b0')}<path d="M16 58 H84" stroke="${O}" stroke-width="32" stroke-linecap="round"/><path d="M16 58 H84" stroke="#5fb760" stroke-width="25" stroke-linecap="round"/><path d="M30 46 v24 M50 46 v24 M70 46 v24" ${trait(2.5)}/>${txt(40, 65, '2', 20)}${txt(60, 65, '4', 20)}${txt(80, 65, '0', 20)}<circle cx="17" cy="53" r="4.5" fill="#fff" ${trait(2)}/>${txt(50, 32, 'km → m', 16, '#a63a1a')}</svg>`,
    'zo-toise': () => `<svg viewBox="0 0 100 100">${fond('#c9e6f7')}<rect x="14" y="12" width="17" height="78" fill="#ffe9b0" ${trait(3)}/><path d="M14 28 h9 M14 44 h9 M14 60 h9 M14 76 h9" ${trait(2.5)}/><path d="M14 20 H84" ${trait(6)}/>${im('girafe', 38, 24, 40, 66)}</svg>`,
    'zo-balance': () => `<svg viewBox="0 0 100 100">${fond('#ffd8c8')}<path d="M50 24 V84 M32 86 H68" ${trait(6)}/><path d="M18 32 L82 24" ${trait(5)}/><path d="M6 62 H34 L20 70 Z M66 54 H94 L80 62 Z" fill="#d8593a" ${trait(3)}/><path d="M18 32 L8 62 M18 32 L32 62 M82 24 L68 54 M82 24 L92 54" ${trait(2)}/>${im('koala', 7, 38, 26, 24)}${ART.poids(500, 80, 54, .6)}</svg>`,
    'zo-bain': () => `<svg viewBox="0 0 100 100">${fond('#fbe3b4')}${im('hippo', 26, 12, 48, 56)}<path d="M12 54 q19 -8 38 0 t38 0 V80 q0 8 -8 8 H20 q-8 0 -8 -8 Z" fill="#4db8e8" fill-opacity=".9" ${trait()}/>${txt(50, 80, '2 L', 22, '#fff')}</svg>`,
    'zo-photo': () => `<svg viewBox="0 0 100 100">${fond('#e2f0c9')}${im('manchot', 8, 58, 22, 24)}${im('manchot', 30, 44, 28, 38)}${im('manchot', 56, 30, 36, 52)}<path d="M10 86 H90" ${trait(4)}/><path d="M14 40 L48 16 M36 16 H48 V28" fill="none" ${trait(5)}/></svg>`
  };

  /* Brouette (pour le jeu de tri) */
  ART.chest = label => `<div class="zo-brouette" aria-hidden="true"><svg viewBox="0 0 200 140"><path d="M150 40 L194 26" ${trait(9)}/><path d="M146 88 L156 128" ${trait(8)}/><path d="M12 34 H160 L140 96 H42 Z" fill="#d8593a" ${trait(5)}/><path d="M8 34 H164" ${trait(9)}/><circle cx="52" cy="112" r="22" fill="#ffcc4d" ${trait(5)}/><circle cx="52" cy="112" r="6" fill="${O}"/></svg><span class="zo-brouette-nom">${label}</span></div>`;

  /* Décor des bulles : le bassin du phoque */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#c5eaf6"/><path d="M0 120 q100 -30 200 0 t200 0 t200 0 t200 0 V500 H0 Z" fill="#9fd9ef"/><path d="M0 250 q100 -26 200 0 t200 0 t200 0 t200 0 V500 H0 Z" fill="#7fcbe8"/>
    <path d="M0 440 q120 -26 260 0 t280 0 t260 -6 V500 H0 Z" fill="#f0d196" ${trait()}/>
    ${im('phoque', 60, 300, 150, 150)}${im('manchot', 620, 330, 110, 112)}</svg>`;
  /* Le tuyau d'arrosage du soigneur, vu de dessus (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><rect x="-6" y="-10" width="46" height="20" rx="5" fill="#2f8f5b" ${trait()}/><path d="M38 -13 L52 -8 V8 L38 13 Z" fill="#ffcc4d" ${trait(3)}/><circle cx="-18" cy="0" r="24" fill="#d8593a" ${trait()}/><circle cx="-18" cy="0" r="13" fill="none" ${trait(3)}/><circle cx="-18" cy="0" r="4" fill="${O}"/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  const BETES = 'Scène du chapitre, animaux des mini-jeux', REPAS = 'Les brouettes du soigneur, quelle unité ?';
  ART.credits = [
    cr('kangourou.png', 'Cartoon kangaroo', 'lemmling', '17575', BETES),
    cr('girafe.png', 'Cartoon giraffe', 'lemmling', '17628', BETES),
    cr('zebre.png', 'Cartoon zebra', 'StudioFibonacci', '22287', BETES),
    cr('autruche.png', 'Cartoon ostrich', 'StudioFibonacci', '22289', BETES),
    cr('hippo.png', 'Cartoon hippo', 'StudioFibonacci', '22337', BETES),
    cr('manchot.png', 'Cute round cartoon penguin (flat colors)', 'qubodup', '61207', BETES),
    cr('koala.png', 'Cartoon Koala', 'aPAULcalypse', '177288', BETES),
    cr('loutre.png', 'Otter', 'AreYouPrepared', '353983', BETES),
    cr('phoque.png', 'Leopard Seal', 'AreYouPrepared', '354706', BETES),
    cr('flamant.png', 'Flamingo', 'AreYouPrepared', '354923', BETES),
    cr('tortue.png', 'Tortoise', 'AreYouPrepared', '355182', BETES),
    cr('filou.png', 'Red Panda', 'AreYouPrepared', '355319', 'Mascotte : Filou le panda roux'),
    cr('elephant.png', 'Elephant', 'j4p4n', '355430', BETES),
    cr('lionceau.png', 'Lion Cub', 'AreYouPrepared', '355542', BETES),
    cr('panda.png', 'Panda with bamboo leaves', 'adam_lowe', '48919', BETES),
    cr('crocodile.png', 'Cartoon alligator', 'StudioFibonacci', '22340', BETES),
    cr('perroquet.png', 'Parrot', 'AreYouPrepared', '354694', BETES),
    cr('paon.png', 'Cartoon peacock', 'StudioFibonacci', '22637', BETES),
    cr('ecureuil.png', 'Cartoon squirrel', 'lemmling', '17595', BETES),
    cr('carotte.png', 'Carrot', 'Vincent3302', '312770', REPAS),
    cr('banane.png', 'Banana', 'pinkpuffball', '177563', REPAS),
    cr('foin.png', 'Bale of Hay', 'marcodiego', '332062', REPAS),
    cr('pomme.png', 'Simple Red Apple', 'sanja', '183893', REPAS),
    cr('pasteque.png', 'Simple Fruit Watermelon', 'Gerald_G', '8533', REPAS),
    cr('robinet.png', 'Tap and Bucket', 'oksmith', '326372', 'Carte du carnet de cours, quelle unité ?')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.zoo = ART;
})(window.MJ);
