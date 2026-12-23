/* Univers « Le Parc des œufs mystères » (5e · chapitre 18 S'initier aux probabilités).
   Un parc de dinosaures au petit matin : des nids pleins d'œufs de couleur, une couveuse, et des bébés qui vont éclore.
   Palette : violet nuit, lavande, menthe, jaune soleil et framboise. */
(function (MJ) {
  const O = '#2b1d4a', F = '#b5338a', J = '#ffd166', M = '#3fbf97', V = '#7a5bd0';
  const ART = {};
  const IMG = 'img/oeufs/';
  ART.img = Object.fromEntries(['trice', 'trice-marche', 'trice-dort', 'ptero', 'ptero-vole', 'stego', 'diplo', 'diplo-court', 'ankylo', 'ankylo-marche', 'hadro', 'volcan', 'panneau'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.panneau;   // image du carnet de cours
  ART.img.guide = ART.img.diplo;      // image à droite de la carte du carnet
  ART.mascot = ART.img.trice;
  ART.mascotAlt = 'Coquille le bébé tricératops, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const oeuf = (...a) => MJ.Oeufs.oeuf(...a);
  const nuage = (x, y, k = 1, o = .8) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 30 a20 20 0 0 1 8 -38 a28 28 0 0 1 52 -8 a22 22 0 0 1 36 14 a17 17 0 0 1 4 32 Z" fill="#fff" opacity="${o}"/>`;
  const fougere = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#1d7a5f" stroke-width="6" stroke-linecap="round"><path d="M0 0 Q-8 -40 -44 -54 M0 0 Q-2 -50 -14 -78 M0 0 Q8 -44 22 -76 M0 0 Q14 -34 50 -46"/><path stroke="#3fbf97" stroke-width="4" d="M-20 -40 l-4 -14 M-30 -48 l-14 2 M-9 -50 l-12 -8 M-9 -52 l10 -10 M14 -54 l-8 -12 M15 -56 l14 -6 M28 -36 l2 -14 M34 -40 l12 6"/></g>`;
  /* un nid vu de côté : L = [[couleur, x, hauteur]] */
  const nidCote = (x, y, L, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${L.map(([c, dx, t]) => oeuf(c, dx, -t * .36, t)).join('')}<path d="M-86 -14 Q0 14 86 -14 Q78 40 0 42 Q-78 40 -86 -14 Z" fill="#a8743c" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-70 4 L-30 16 M-50 22 L6 12 M-6 28 L48 14 M20 18 L72 2 M-34 32 L20 34" stroke="#e3b566" stroke-width="5" stroke-linecap="round"/></g>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un parc de dinosaures au lever du jour : un volcan, des nids pleins d’œufs de couleur et des bébés dinosaures">
    <defs><linearGradient id="ovCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f6bd6"/><stop offset=".6" stop-color="#ffb7a8"/><stop offset="1" stop-color="#ffe7b0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ovCiel)"/><circle cx="1010" cy="196" r="54" fill="#fff0b8"/>
    ${nuage(600, 66, .9, .6)}${nuage(1060, 74, 1.1, .6)}
    ${im('volcan', 640, 56, 236, 232)}
    <path d="M0 300 Q200 230 430 286 T860 276 T1200 262 V420 H0 Z" fill="#7fd6b0"/><path d="M0 352 Q300 316 640 346 T1200 330 V420 H0 Z" fill="${M}"/><path d="M0 352 Q300 316 640 346 T1200 330" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/>
    ${im('ptero-vole', 880, 56, 150, 86, 'ov-plane')}${im('diplo', 1078, 126, 116, 174)}${im('stego', 900, 208, 120, 112)}
    ${fougere(578, 372, .9)}${fougere(1176, 396, 1)}${fougere(880, 388, .7)}
    ${nidCote(746, 356, [['r', -42, 66], ['b', 42, 66], ['j', 0, 78]], .95)}${nidCote(1000, 372, [['v', -40, 62], ['j', 42, 64], [null, 0, 76]], .85)}
    ${im('trice-marche', 556, 284, 128, 106)}${im('hadro', 1062, 330, 110, 64)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#e4dbff" stroke="${O}" stroke-width="5"/>${oeuf('v', 50, 46, 66)}<text x="50" y="62" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="44" fill="#fff" stroke="${O}" stroke-width="7" paint-order="stroke">?</text></svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${oeuf('j', 50, 50, 92)}<circle cx="50" cy="56" r="23" fill="#fffdf6" stroke="${O}" stroke-width="4"/>${txt(50, 65, num, 25, F)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe7dc')}${nidCote(29, 72, [[null, 0, 60]], .27)}${nidCote(71, 72, [['r', -30, 60], ['b', 30, 60]], .27)}<rect x="24" y="14" width="52" height="28" rx="6" fill="#fff" stroke="${O}" stroke-width="3.5" transform="rotate(-6 50 28)"/>${txt(50, 36, 'P = 1', 16, F)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#d9d0ff')}${im('volcan', 22, 48, 46, 46)}${[[28, 30, 16, '1/4'], [68, 26, 14, '0,5'], [76, 60, 13, '1']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".9" stroke="${O}" stroke-width="3.5"/>${txt(x, y + 5, t, 14, F)}`).join('')}</svg>`,
    'ov-incubateur': () => `<svg viewBox="0 0 100 100">${fond('#fff0c2')}<path d="M50 8 V20 M30 34 A20 16 0 0 1 70 34 Z" fill="${F}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M32 36 L12 88 H88 L68 36 Z" fill="${J}" opacity=".6"/>${oeuf(null, 28, 68, 34, { num: 5 })}${oeuf('v', 52, 66, 38, { num: 6 })}${oeuf(null, 76, 68, 34, { num: 7 })}</svg>`,
    'ov-balade': () => `<svg viewBox="0 0 100 100">${fond('#d3f3e6')}<path d="M12 74 H88" stroke="#e3b566" stroke-width="12" stroke-linecap="round"/><path d="M14 66 V82 M32 68 V80 M50 68 V80 M68 68 V80 M86 66 V82" stroke="${O}" stroke-width="4"/>${txt(16, 94, '0', 14)}${txt(85, 94, '1', 14)}${im('trice-marche', 38, 22, 54, 45)}</svg>`,
    'ov-coquilles': () => `<svg viewBox="0 0 100 100">${fond('#e4dbff')}<path d="M24 40 C28 20 40 12 50 12 C60 12 72 20 76 40 l-8 7 -9 -8 -9 9 -9 -9 -9 8 z" fill="#7fa8f0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M20 58 l9 7 10 -8 11 9 11 -9 10 8 9 -7 C82 82 66 92 50 92 C34 92 18 82 20 58 Z" fill="#7fa8f0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 35, '0,5', 17, '#fff')}${txt(50, 84, '50 %', 18, '#fff')}</svg>`,
    'ov-roue': () => `<svg viewBox="0 0 100 100">${fond('#ffe7dc')}<g transform="translate(12 10) scale(.345)">${MJ.Oeufs.roue(['r', 'j', 'b', 'j', 'r', 'j', 'b', 'j']).replace(/<svg[^>]*>|<\/svg>/g, '')}</g></svg>`,
    'ov-os': () => `<svg viewBox="0 0 100 100">${fond('#d9d0ff')}<g stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M50 40 H26 a9 9 0 1 0 -10 8 a9 9 0 1 0 10 12 H50 l-6 -7 6 -6 z" fill="#fff7e6"/><path d="M56 40 H74 a9 9 0 1 1 10 8 a9 9 0 1 1 -10 12 H56 l-6 -7 6 -6 z" fill="${J}"/></g>${txt(32, 30, '0,3', 16, F)}${txt(70, 30, '?', 20, F)}${txt(50, 84, '1', 18)}<path d="M12 72 H88 M12 67 V77 M88 67 V77" stroke="${O}" stroke-width="3"/></svg>`,
    'ov-pondeuse': () => `<svg viewBox="0 0 100 100">${fond('#d3f3e6')}<path d="M16 14 V80 H90" fill="none" stroke="${O}" stroke-width="4"/><path d="M18 46 H88" stroke="${M}" stroke-width="4" stroke-dasharray="7 5"/><path d="M18 24 L28 66 L38 34 L48 56 L58 42 L70 49 L86 46" fill="none" stroke="${F}" stroke-width="4.5" stroke-linejoin="round"/>${oeuf('r', 74, 76, 30)}</svg>`
  };

  /* Nid vu de côté (jeu de tri), avec sa pancarte ; un œuf de plus en plus prêt à éclore, de l'impossible au certain */
  const NID_TRI = { 'Impossible': [[-38, 0], [0, 0], [38, 0]], 'Peu probable': [[-38, 0], [0, 1], [38, 0]], '1 chance sur 2': [[-24, 0], [24, 1]], 'Très probable': [[-38, 1], [0, 0], [38, 1]], 'Certain': [[-38, 1], [0, 1], [38, 1]] };
  ART.chest = label => `<div class="ov-nid-tri" aria-hidden="true"><svg viewBox="0 0 200 132">${(NID_TRI[label] || []).map(([dx, v]) => oeuf(v ? 'v' : null, 100 + dx * 1.1, 48, 74)).join('')}<path d="M8 62 Q100 92 192 62 Q184 126 100 128 Q16 126 8 62 Z" fill="#a8743c" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M24 78 L66 94 M150 98 L180 78 M40 104 L84 118 M112 120 L164 106" stroke="#e3b566" stroke-width="6" stroke-linecap="round"/></svg><span>${label}</span></div>`;

  /* Décor du jeu de bulles : le volcan au petit matin */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="ovAube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a88e6"/><stop offset="1" stop-color="#ffe0c0"/></linearGradient></defs><rect width="800" height="500" fill="url(#ovAube)"/>
    ${nuage(70, 190, 1, .5)}${nuage(580, 150, 1.2, .5)}${im('volcan', 270, 206, 250, 246, 'ov-loin')}<path d="M0 424 Q200 396 420 418 T800 410 V500 H0 Z" fill="${M}"/>
    ${nidCote(160, 448, [['r', -40, 64], ['b', 40, 64], ['j', 0, 74]], .8)}${im('ankylo', 590, 368, 104, 94)}${fougere(740, 474, .8)}${fougere(40, 480, .8)}</svg>`;

  /* Le lance-baies (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-13" width="58" height="26" rx="8" fill="#1d7a5f"/><path d="M8 -13 V13 M26 -13 V13" /><ellipse cx="44" cy="0" rx="6" ry="15" fill="${M}"/></g>
    <path d="M-34 56 Q-30 8 0 8 Q30 8 34 56 Z" fill="#a8743c" stroke="${O}" stroke-width="4"/><circle r="10" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  const VN = 'user_811257';
  ART.credits = [
    cr('trice.png', 'Khủng Long Ba Sừng Bé 3 - Triceratops Baby 3', VN, 284559, 'Mascotte, œufs éclos'),
    cr('trice-marche.png', 'Khủng Long Ba Sừng Bé 2 - Triceratops Baby 2', VN, 284558, 'Scène du chapitre, la balade de 0 à 1'),
    cr('trice-dort.png', 'Khủng Long Ba Sừng Bé 1 - Triceratops Baby 1', VN, 284557, 'La balade de 0 à 1'),
    cr('ptero.png', 'Dực Long Bé 3 - Pterosaur Baby 3', VN, 285956, 'Œufs éclos'),
    cr('ptero-vole.png', 'Dực Long Bé 1 - Pterosaur Baby 1', VN, 285954, 'Scène du chapitre'),
    cr('stego.png', 'Khủng Long Máy Nhà Bé 2 - Stegosaurus Baby 2', VN, 285958, 'Scène du chapitre, œufs éclos'),
    cr('diplo.png', 'Khủng Long Nhầm Lẫn 2 - Apatosaurus Baby 2', VN, 286144, 'Scène du chapitre, carte du carnet de cours, œufs éclos'),
    cr('diplo-court.png', 'Khủng Long Nhầm Lẫn 3 - Apatosaurus Baby 3', VN, 286143, 'L’os cassé'),
    cr('ankylo.png', 'Khủng Long Giáp 3 - Ankylosaurus Baby 3', VN, 286151, 'Jeu de tir, la roue de la gardienne, œufs éclos'),
    cr('ankylo-marche.png', 'Khủng Long Giáp 1 - Ankylosaurus Baby 1', VN, 286149, 'Le nid mystère'),
    cr('hadro.png', 'Khủng Long Mỏ Vịt Bé 3 - Hadrosaur Baby 3', VN, 284572, 'Scène du chapitre, œufs éclos'),
    cr('volcan.png', 'Volcano Diagram', 'j4p4n', 308662, 'Scène du chapitre, jeu de tir'),
    cr('panneau.png', 'Dinosaur Crossing Caution Sign', 'j4p4n', 348847, 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.oeufs = ART;
})(window.MJ);
