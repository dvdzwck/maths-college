/* Univers « Les Déménageurs de Costaud » (6e · chapitre 20 Pavé droit et volume).
   Une rue un jour de déménagement : un camion à remplir, des cartons à plier, un piano qui monte par la fenêtre.
   Costaud le rhinocéros est la mascotte ; Gaston pousse le chariot et Bulle le poisson voyage dans son aquarium.
   Palette : ciel bleu clair, façades corail et crème, carton doré, camion orange, contours brun foncé. */
(function (MJ) {
  const O = '#33251c';
  const ART = {};
  const IMG = 'img/demenageurs/';
  ART.img = Object.fromEntries(['costaud', 'colis', 'camion', 'diable', 'canape', 'lampe', 'poisson', 'algue', 'piano', 'scotch'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.diable;
  ART.img.guide = ART.img.colis;
  ART.mascot = ART.img.costaud;
  ART.mascotAlt = 'Costaud le rhinocéros, mascotte du chapitre';

  const trait = (e = 4) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  /* Un carton : coin avant en bas à gauche (x, y), largeur w, hauteur h, profondeur p */
  const carton = (x, y, w, h, p, o = {}) => {
    const [a, b, c] = o.c || ['#e9b779', '#c98f52', '#f6d3a0'];
    return `<g ${trait(o.e || 3)}><path d="M${x} ${y} v${-h} h${w} v${h} Z" fill="${a}"/><path d="M${x + w} ${y} l${p} ${-p} v${-h} l${-p} ${p} Z" fill="${b}"/><path d="M${x} ${y - h} l${p} ${-p} h${w} l${-p} ${p} Z" fill="${c}"/></g>${o.scotch === false ? '' : `<path d="M${x + w * .42} ${y - h} l${p} ${-p} h${w * .16} l${-p} ${p} v${h * .3} h${-w * .16} Z" fill="#fff" opacity=".6"/>`}`;
  };
  const fenetre = (x, y, ouverte) => `<rect x="${x}" y="${y}" width="52" height="66" rx="5" fill="${ouverte ? '#5b4636' : '#cdeefa'}" ${trait(3.5)}/>${ouverte ? '' : `<path d="M${x + 26} ${y} v66 M${x} ${y + 32} h52" ${trait(2.5)}/>`}<rect x="${x - 6}" y="${y + 64}" width="64" height="9" rx="3" fill="#fff6e5" ${trait(3)}/>`;
  const maison = (x, w, hh, c, toit) => `<rect x="${x}" y="${362 - hh}" width="${w}" height="${hh}" fill="${c}" ${trait()}/><path d="M${x - 14} ${362 - hh} L${x + w / 2} ${362 - hh - 62} L${x + w + 14} ${362 - hh} Z" fill="${toit}" ${trait()}/>`;
  const porte = (x, c) => `<path d="M${x} 362 v-84 q0 -26 28 -26 q28 0 28 26 v84 Z" fill="${c}" ${trait()}/><circle cx="${x + 45}" cy="318" r="4" fill="#ffd34d" ${trait(2)}/>`;

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une rue un jour de déménagement : un camion rempli de cartons, un déménageur et son chariot, un canapé sur le trottoir et un piano qui monte par la fenêtre">
    <defs><linearGradient id="dmCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc9ee"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#dmCiel)"/>
    <circle cx="500" cy="60" r="30" fill="#fff0a3" stroke="#ffd34d" stroke-width="5"/>
    <g fill="#fff" class="dm-nuage"><path d="M600 78 q-24 0 -20 -17 q4 -13 22 -9 q9 -18 31 -11 q20 -9 33 7 q22 -2 20 13 q-2 17 -22 17 Z"/></g>
    <g opacity=".5">${maison(-20, 170, 150, '#b9d7e6', '#8fb6cc')}${maison(170, 150, 180, '#c4dfea', '#98bfd2')}${maison(340, 160, 140, '#b9d7e6', '#8fb6cc')}</g>
    ${maison(560, 230, 236, '#f7dcb4', '#2f7ea8')}${maison(812, 250, 262, '#f2937a', '#7a3b2e')}${maison(1084, 170, 214, '#bfe0c2', '#c2361b')}
    ${fenetre(590, 158)}${fenetre(702, 158)}${fenetre(702, 254)}${porte(596, '#c2361b')}
    ${fenetre(842, 134)}${fenetre(980, 134, true)}${porte(852, '#2f7ea8')}${fenetre(980, 250)}
    ${fenetre(1114, 180)}
    <path d="M0 362 H1200 V420 H0 Z" fill="#8b93a0" ${trait()}/><path d="M0 362 H1200 V378 H0 Z" fill="#d8d3c8" ${trait(3)}/><path d="M20 402 H1200" stroke="#fff" stroke-width="5" stroke-dasharray="46 34"/>
    <path d="M1010 26 h-34 M1006 26 v24" ${trait(6)}/><g class="dm-balance"><path d="M1006 50 v64" ${trait(3)}/><path d="M1006 114 L966 158 M1006 114 L1040 158" ${trait(3)}/>${im('piano', 954, 116, 104, 144)}</g>
    ${im('camion', 540, 240, 262, 180)}
    ${carton(806, 380, 46, 38, 16)}${carton(812, 326, 36, 28, 13)}
    ${im('lampe', 868, 276, 66, 96)}${im('canape', 926, 306, 124, 76)}
    ${im('colis', 380, 292, 168, 108, 'dm-pousse')}
  </svg>`;

  /* Icône du chapitre : un carton scotché et cm³ */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#2f7ea8" ${trait()}/>${carton(16, 80, 46, 40, 20)}${txt(39, 70, 'cm³', 19)}</svg>`;

  const cubes = (x, y, c, n, m) => { let s = ''; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) s += carton(x + i * c, y - j * c, c, c, c * .45, { e: 2.4, scotch: false }); return s; };
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 26 Q30 12 8 20 V82 Q30 74 50 88 Q70 74 92 82 V20 Q70 12 50 26 Z" fill="#e4572e" ${trait()}/><path d="M50 30 Q32 18 16 24 V74 Q34 70 50 80 Q66 70 84 74 V24 Q68 18 50 30 Z" fill="#fff8e6" ${trait(3)}/><path d="M50 30 V80" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="52" r="19" fill="#ffd34d" ${trait(3)}/>${txt(50, 60, num, 22, '#8f2c12')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cbeaf8')}${carton(12, 50, 22, 22, 9)}${carton(52, 50, 32, 16, 9)}<circle cx="30" cy="74" r="13" fill="#f2937a" ${trait(3)}/><path d="M62 86 L74 60 L86 86 Z" fill="#9fdb9a" ${trait(3)}/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#a9dcf2')}${[[28, 28], [54, 28], [80, 28], [28, 54], [80, 54], [28, 80], [54, 80], [80, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.5" fill="#f2fbff" ${trait(2.5)}/><path d="M${x - 5} ${y - 3} q2 -4 6 -4" fill="none" stroke="#7cc9ee" stroke-width="2.5"/>`).join('')}<path d="M54 40 l3 8 l8 -3 l-3 8 l7 4 l-8 3 l1 8 l-7 -5 l-7 5 l1 -8 l-8 -3 l7 -4 l-3 -8 l8 3 Z" fill="#ffd34d" ${trait(2.5)}/></svg>`,
    'dm-scotch': () => `<svg viewBox="0 0 100 100">${fond('#ffe2b8')}${carton(16, 84, 44, 34, 20, { scotch: false })}<path d="M16 50 H60 M36 30 H80" stroke="#e4572e" stroke-width="8" stroke-linecap="round"/>${txt(24, 28, 'A', 18)}${txt(80, 88, 'B', 18)}</svg>`,
    'dm-rabat': () => `<svg viewBox="0 0 100 100">${fond('#cfeccb')}${[[32, 12], [12, 32], [32, 32], [52, 32], [72, 32]].map(([x, y]) => `<rect x="${x}" y="${y}" width="20" height="20" fill="#f6d3a0" ${trait(3)}/>`).join('')}<rect x="32" y="52" width="20" height="20" fill="#fff" stroke="#c2361b" stroke-width="3.5" stroke-dasharray="6 4"/>${txt(42, 68, '?', 18, '#c2361b')}</svg>`,
    'dm-pile': () => `<svg viewBox="0 0 100 100">${fond('#e6dcf5')}${cubes(16, 84, 18, 3, 2)}${cubes(16, 48, 18, 1, 1)}<path d="M16 84 V30 H70 V84 M16 30 L24 22 H78 V76 L70 84 M70 30 L78 22" fill="none" stroke="#c2361b" stroke-width="3"/></svg>`,
    'dm-camion': () => `<svg viewBox="0 0 100 100">${fond('#bfe3f5')}${cubes(34, 70, 15, 3, 3)}<path d="M10 74 V50 L18 34 H32 V74 Z" fill="#e4572e" ${trait(3.5)}/><path d="M16 50 L21 40 H27 V50 Z" fill="#fff" ${trait(2)}/><path d="M8 74 H84" ${trait(6)}/><circle cx="24" cy="80" r="9" fill="${O}"/><circle cx="24" cy="80" r="4" fill="#fff"/><circle cx="68" cy="80" r="9" fill="${O}"/><circle cx="68" cy="80" r="4" fill="#fff"/></svg>`,
    'dm-aquarium': () => `<svg viewBox="0 0 100 100">${fond('#ffd9c9')}<path d="M12 82 V44 H70 V82 Z" fill="#6cc9e8" ${trait(3)}/><path d="M70 82 L88 66 V28 L70 44 Z" fill="#3fa9cf" ${trait(3)}/><path d="M12 44 L30 28 H88 L70 44 Z" fill="#c4eefa" ${trait(3)}/>${im('poisson', 18, 52, 44, 27)}${txt(52, 22, '1 L', 17, '#8f2c12')}</svg>`,
    'dm-duel': () => `<svg viewBox="0 0 100 100">${fond('#ffe9a8')}${carton(10, 78, 16, 44, 9)}${carton(50, 78, 30, 20, 12)}${txt(50, 24, '&lt; ? &gt;', 18, '#8f2c12')}</svg>`
  };

  /* Camion vu de derrière, portes ouvertes (jeu de tri) */
  const DEDANS = { Cube: () => carton(88, 116, 38, 38, 13), 'Pavé droit': () => carton(68, 116, 72, 32, 13), 'Autre solide': () => `<circle cx="88" cy="96" r="19" fill="#f2937a" ${trait(4)}/><path d="M112 116 L132 74 L152 116 Z" fill="#9fdb9a" ${trait(4)}/>` };
  ART.chest = label => `<div class="dm-remorque" aria-hidden="true"><svg viewBox="0 0 220 170"><rect x="42" y="10" width="136" height="116" rx="6" fill="#e4572e" ${trait(5)}/><rect x="54" y="22" width="112" height="98" fill="#5b4636" ${trait(4)}/>${(DEDANS[label] || (() => ''))()}<path d="M42 14 L12 24 V130 L42 122 Z M178 14 L208 24 V130 L178 122 Z" fill="#f2937a" ${trait(5)}/><rect x="36" y="122" width="148" height="16" rx="4" fill="#5b6470" ${trait(4)}/><path d="M56 138 h26 v20 h-26 Z M138 138 h26 v20 h-26 Z" fill="${O}"/></svg><span class="dm-remorque-nom">${label}</span></div>`;

  /* Décor des bulles : le salon vide, avec son papier bulle */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#fbe6c8"/><g stroke="#f3d5ab" stroke-width="16">${[40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map(x => `<path d="M${x} 0 V390"/>`).join('')}</g>
    <rect x="300" y="110" width="200" height="180" rx="8" fill="#bfe6f7" stroke="#b98d5b" stroke-width="10"/><path d="M400 112 V288 M302 200 H498" stroke="#b98d5b" stroke-width="7"/>
    <path d="M0 390 H800 V500 H0 Z" fill="#c98f52"/><path d="M0 390 H800" stroke="#8a5a30" stroke-width="7"/><path d="M0 426 H800 M0 462 H800" stroke="#b57d42" stroke-width="4"/>
    ${carton(30, 470, 90, 74, 30)}${carton(46, 366, 60, 46, 22)}${im('lampe', 176, 334, 80, 116)}${im('canape', 560, 366, 190, 113)}${carton(676, 372, 62, 48, 20)}</svg>`;

  /* Dévidoir de scotch (pivot au centre), qui lance des punaises */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><path d="M-14 -9 H42 V9 H-14 Z" fill="#c9a36a" ${trait(4)}/><path d="M42 -11 l10 5 l-10 5 l10 6 l-10 6" fill="none" ${trait(4)}/><circle cx="-14" cy="0" r="27" fill="#e4572e" ${trait(4)}/><circle cx="-14" cy="0" r="16" fill="#f6d3a0" ${trait(4)}/><circle cx="-14" cy="0" r="6" fill="${O}"/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('costaud.png', 'Cartoon rhino', 'StudioFibonacci', '22293', 'Mascotte : Costaud'),
    cr('colis.png', 'Mover', 'oksmith', '335106', 'Scène du chapitre, le camion à remplir'),
    cr('camion.png', 'moving truck', 'loveandread', '190776', 'Scène du chapitre'),
    cr('diable.png', 'Hand Truck (Dolly)', 'GDJ', '222380', 'Carte du carnet de cours, la pile à compléter'),
    cr('canape.png', 'sofa', 'rg1024', '29725', 'Scène du chapitre, le papier bulle'),
    cr('lampe.png', 'table lamp turn off', 'loveandread', '190852', 'Scène du chapitre, le papier bulle'),
    cr('poisson.png', 'Aquarium fish - Amphiprion percula', 'mystica', '15746', 'Le voyage de l’aquarium'),
    cr('algue.png', 'water plant', 'pfluegl', '29461', 'Le voyage de l’aquarium'),
    cr('piano.png', 'Jazz Piano - Isolated', 'j4p4n', '336694', 'Scène du chapitre'),
    cr('scotch.png', 'Tape', 'ambrosisch', '60235', 'Le rouleau de scotch')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.demenageurs = ART;
})(window.MJ);
