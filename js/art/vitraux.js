/* Univers « L'Atelier des vitraux jumeaux » (4e · chapitre 8 Triangles égaux).
   L'atelier d'un maître verrier : verrière en triangles colorés, établi, four, plombs et lanternes.
   Palette : violet nuit, plomb sombre, or et verres de toutes les couleurs. */
(function (MJ) {
  const O = '#2a2140', OR = '#f2b01e', BOIS = '#b0753f', BOIS2 = '#8a5529', M = '#fff8ea', VI = '#5f3dc4';
  const V = ['#e8590c', '#1c7ed6', '#2f9e44', '#c2255c', '#7048e8', '#f2b01e', '#0c8599', '#ff8787', '#74c0fc', '#8ce99a'];
  const ART = {};
  const IMG = 'img/vitraux/';
  ART.img = Object.fromEntries(['iris', 'oiseau', 'coeur', 'pensee', 'rose', 'lanterne', 'pince', 'marteau', 'palette'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.rose;      // image du carnet de cours
  ART.img.guide = ART.img.iris;       // image à droite de la carte du carnet
  ART.mascot = ART.img.iris;
  ART.mascotAlt = 'Iris le caméléon, mascotte du chapitre';

  const f = x => Math.round(x * 10) / 10;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const tri = (P, c, w = 4, op = 1) => `<path d="M${P.map(p => p.map(f).join(' ')).join(' L')} Z" fill="${c}" fill-opacity="${op}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;

  /* Bandeau de triangles de verre, de x0 à x1, hauteur h */
  const bande = (x0, x1, y, h, n, w = 4) => { const p = (x1 - x0) / n; let s = ''; for (let i = 0; i < n; i++) { const a = x0 + i * p; s += tri([[a, y], [a + p, y], [a, y + h]], V[(i * 3) % V.length], w) + tri([[a + p, y], [a + p, y + h], [a, y + h]], V[(i * 3 + 4) % V.length], w); } return s; };
  ART.bande = bande;
  /* Rosace de triangles égaux : centre, rayon, nombre de branches */
  const rosace = (x, y, r, n = 8, w = 4) => { let s = ''; const q = (R, a) => [x + R * Math.cos(a), y + R * Math.sin(a)], d = Math.PI / n; for (let i = 0; i < n; i++) { const a = 2 * d * i - Math.PI / 2; s += tri([q(r * .52, a), q(r * .52, a + 2 * d), q(r, a + d)], V[(i % 2) * 4 + 1], w) + tri([q(r, a - d), q(r, a + d), q(r * .52, a)], V[(i % 2) * 5], w) + tri([[x, y], q(r * .52, a), q(r * .52, a + 2 * d)], V[(i % 2) * 3 + 2], w); } return `${s}<circle cx="${x}" cy="${y}" r="${f(r * .13)}" fill="${OR}" stroke="${O}" stroke-width="${w}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${O}" stroke-width="${w * 1.8}"/>`; };
  ART.rosace = rosace;
  /* Verrière en ogive */
  const ogive = (x, y, l, h, i0 = 0) => { const c = x + l / 2, hh = h * .3, p = (h - hh) / 3; let s = tri([[x, y + hh], [c, y + hh], [c, y]], V[i0 % 10]) + tri([[x + l, y + hh], [c, y + hh], [c, y]], V[(i0 + 5) % 10]); for (let k = 0; k < 3; k++) { const a = y + hh + k * p; s += tri([[x, a], [x + l, a], [c, a + p / 2]], V[(i0 + k * 2 + 1) % 10]) + tri([[x, a + p], [x + l, a + p], [c, a + p / 2]], V[(i0 + k * 2 + 1) % 10]) + tri([[x, a], [x, a + p], [c, a + p / 2]], V[(i0 + k * 3 + 4) % 10]) + tri([[x + l, a], [x + l, a + p], [c, a + p / 2]], V[(i0 + k * 3 + 4) % 10]); } return `<path d="M${x - 9} ${y + h + 9} V${y + hh - 4} L${c} ${y - 14} L${x + l + 9} ${y + hh - 4} V${y + h + 9} Z" fill="#d8cbe8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>${s}`; };

  const four = (x, y) => `<path d="M${x} ${y} V${y - 92} Q${x} ${y - 150} ${x + 70} ${y - 150} Q${x + 140} ${y - 150} ${x + 140} ${y - 92} V${y} Z" fill="#b8564a" stroke="${O}" stroke-width="5"/><path d="M${x + 8} ${y - 60} h28 M${x + 104} ${y - 60} h28 M${x + 14} ${y - 104} h24 M${x + 100} ${y - 104} h26 M${x + 8} ${y - 24} h20 M${x + 112} ${y - 24} h20 M${x + 52} ${y - 132} h34" stroke="#8c3a32" stroke-width="5" stroke-linecap="round"/><path d="M${x + 34} ${y} V${y - 50} Q${x + 34} ${y - 88} ${x + 70} ${y - 88} Q${x + 106} ${y - 88} ${x + 106} ${y - 50} V${y} Z" fill="#3b1f2b" stroke="${O}" stroke-width="5"/><path class="vx-feu" d="M${x + 46} ${y - 3} Q${x + 42} ${y - 40} ${x + 60} ${y - 52} Q${x + 62} ${y - 36} ${x + 70} ${y - 34} Q${x + 72} ${y - 60} ${x + 84} ${y - 66} Q${x + 100} ${y - 30} ${x + 94} ${y - 3} Z" fill="#ff922b"/><path class="vx-feu" d="M${x + 58} ${y - 3} Q${x + 56} ${y - 24} ${x + 70} ${y - 30} Q${x + 84} ${y - 20} ${x + 82} ${y - 3} Z" fill="#ffe066"/>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un atelier de vitraux : une grande rosace de triangles colorés, un four, un établi et Iris le caméléon">
    <defs><linearGradient id="vxMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a75"/><stop offset="1" stop-color="#8d74b8"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#vxMur)"/>
    <g fill="#ffffff" opacity=".05"><path d="M0 60 h90 v34 h-90 Z M110 60 h120 v34 h-120 Z M60 104 h110 v34 h-110 Z M380 44 h110 v34 h-110 Z M900 60 h110 v34 h-110 Z M840 104 h90 v34 h-90 Z M1080 104 h120 v34 h-120 Z M420 250 h110 v34 h-110 Z"/></g>
    <g class="vx-rayon" opacity=".28"><path d="M690 170 L340 420 H570 Z" fill="${OR}"/><path d="M690 170 L590 420 H790 Z" fill="#ff8787"/><path d="M690 170 L810 420 H1040 Z" fill="#74c0fc"/></g>
    <circle cx="690" cy="168" r="142" fill="#d8cbe8" stroke="${O}" stroke-width="5"/>${rosace(690, 168, 126, 8, 4)}
    ${ogive(872, 60, 92, 200, 3)}
    <path d="M0 352 H1200 V420 H0 Z" fill="${BOIS2}"/><path d="M0 352 H1200" stroke="${O}" stroke-width="5"/><path d="M0 384 H1200 M140 352 V384 M420 384 V420 M700 352 V384 M930 384 V420 M1090 352 V384" stroke="#6d4120" stroke-width="4"/>
    ${four(80, 354)}<path d="M150 204 V0" stroke="${O}" stroke-width="44"/><path d="M150 206 V0" stroke="#7c5a68" stroke-width="34"/>
    <path d="M500 318 H1030 V340 H500 Z" fill="${BOIS}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M530 340 V404 M1000 340 V404" stroke="${O}" stroke-width="26"/><path d="M530 340 V402 M1000 340 V402" stroke="${BOIS}" stroke-width="16"/>
    ${im('iris', 866, 226, 158, 94, 'vx-hoche')}
    ${tri([[530, 316], [610, 316], [550, 268]], '#1c7ed6')}${tri([[710, 316], [630, 316], [690, 268]], '#e8590c')}${im('marteau', 732, 262, 48, 54)}${im('pince', 794, 282, 60, 38)}
    <path d="M1090 0 V92" stroke="${O}" stroke-width="4"/>${im('oiseau', 1036, 86, 108, 108, 'vx-pend')}${im('lanterne', 1056, 264, 74, 88)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100">${rosace(50, 50, 44, 6, 3)}</svg>`;

  const A = [[14, 74], [46, 74], [22, 34]], B = [[86, 74], [54, 74], [78, 34]];
  const trait = (p, q, n = 1, c = '#fff') => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; let s = ''; for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 5; s += `M${f(m[0] + u[0] * d - u[1] * 6)} ${f(m[1] + u[1] * d + u[0] * 6)} L${f(m[0] + u[0] * d + u[1] * 6)} ${f(m[1] + u[1] * d - u[0] * 6)} `; } return `<path d="${s}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`; };
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M14 94 V38 L50 5 L86 38 V94 Z" fill="${M}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>${tri([[20, 40], [50, 12], [50, 40]], V[1], 3)}${tri([[80, 40], [50, 12], [50, 40]], V[5], 3)}${tri([[20, 40], [20, 90], [38, 66]], V[0], 3)}${tri([[80, 40], [80, 90], [62, 66]], V[2], 3)}<rect x="28" y="44" width="44" height="42" rx="6" fill="${M}" stroke="${O}" stroke-width="3.5"/>${txt(50, 77, num, 34, VI)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe8c2')}<path d="M12 46 H88 V88 H12 Z M50 46 V88" fill="${BOIS}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M24 70 h14 M62 70 h14" stroke="${O}" stroke-width="5" stroke-linecap="round"/>${tri([[20, 42], [44, 42], [26, 16]], V[1], 3.5)}${tri([[80, 42], [56, 42], [74, 16]], V[1], 3.5)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#4a3a75')}${[[32, 34, 19, V[5]], [72, 28, 13, V[8]], [66, 66, 21, V[7]], [26, 74, 11, V[9]]].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".85" stroke="#fff" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .2} q${r * .15} ${-r * .4} ${r * .5} ${-r * .45}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</svg>`,
    'vx-jumelle': () => `<svg viewBox="0 0 100 100">${fond('#e5dbff')}${tri([[12, 56], [44, 56], [20, 18]], V[3])}<g transform="rotate(150 68 62)">${tri([[52, 78], [84, 78], [60, 40]], V[3])}</g><path d="M50 20 q22 -6 28 14 m0 0 l-9 -5 m9 5 l5 -9" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'vx-homologue': () => `<svg viewBox="0 0 100 100">${fond('#d3f9d8')}${tri(A, V[5])}${tri(B, V[8])}<path d="M46 74 L22 34 M54 74 L78 34" stroke="${V[3]}" stroke-width="7" stroke-linecap="round"/><path d="M38 38 Q50 22 62 38" fill="none" stroke="${O}" stroke-width="4" stroke-dasharray="5 5"/></svg>`,
    'vx-message': () => `<svg viewBox="0 0 100 100">${fond('#d0ebff')}${tri([[14, 84], [58, 84], [26, 44]], V[5])}${trait([14, 84], [58, 84], 1, O)}<path d="M44 12 H84 Q90 12 90 18 V42 Q90 48 84 48 H66 L56 58 L56 48 H50 Q44 48 44 42 V18 Q44 12 50 12 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(68, 38, '5 cm', 17, VI)}</svg>`,
    'vx-etiquettes': () => `<svg viewBox="0 0 100 100">${fond('#ffe3e3')}${tri([[18, 82], [84, 82], [36, 26]], V[8])}<rect x="58" y="38" width="34" height="20" rx="5" fill="${OR}" stroke="${O}" stroke-width="3.5"/>${txt(75, 54, '7', 17)}<rect x="8" y="42" width="30" height="20" rx="5" fill="#fff" stroke="${O}" stroke-width="3.5" stroke-dasharray="5 4"/>${txt(23, 58, '?', 17, V[3])}</svg>`,
    'vx-verriere': () => `<svg viewBox="0 0 100 100">${fond('#fff3bf')}${tri([[14, 80], [66, 80], [50, 50]], V[4], 3.5)}${tri([[34, 20], [86, 20], [50, 50]], V[4], 3.5)}${tri([[14, 80], [34, 20], [50, 50]], M, 3.5)}${tri([[66, 80], [86, 20], [50, 50]], M, 3.5)}</svg>`,
    'vx-preuve': () => `<svg viewBox="0 0 100 100">${fond('#ffe8c2')}<path d="M20 92 V36 L50 10 L80 36 V92 Z" fill="${M}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${tri([[20, 36], [50, 10], [80, 36]], V[5], 3)}<rect x="20" y="36" width="60" height="19" fill="${V[1]}" stroke="${O}" stroke-width="3"/><rect x="20" y="55" width="60" height="19" fill="${V[2]}" stroke="${O}" stroke-width="3"/><rect x="20" y="74" width="60" height="18" fill="${M}" stroke="${O}" stroke-width="3"/><path d="M42 45 l5 5 l10 -10 M42 64 l5 5 l10 -10" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>${txt(50, 89, '?', 17, V[3])}</svg>`
  };

  /* Grands casiers (pour le jeu de tri) : le dessin codé rappelle le cas */
  const P = [[44, 92], [156, 92], [72, 34]];
  const DESSIN = {
    '3 côtés': [V[1], trait(P[0], P[1]) + trait(P[0], P[2]) + trait(P[1], P[2])],
    'Angle entre 2 côtés': [V[2], `${trait(P[0], P[1])}${trait(P[0], P[2])}<path d="M44 92 L68 92 A24 24 0 0 0 54.4 70.4 Z" fill="#fff"/>`],
    'Côté entre 2 angles': [V[0], `${trait(P[0], P[1])}<path d="M44 92 L66 92 A22 22 0 0 0 53.6 72.2 Z M156 92 L132 92 A24 24 0 0 1 134.6 81.2 Z" fill="#fff"/>`],
    'Pas sûr': ['#868e96', txt(88, 86, '?', 46, '#fff')]
  };
  ART.chest = label => { const [c, d] = DESSIN[label] || DESSIN['3 côtés']; return `<div class="vx-casier" aria-hidden="true"><svg viewBox="0 0 200 150"><rect x="8" y="8" width="184" height="134" rx="8" fill="${BOIS2}" stroke="${O}" stroke-width="6"/><rect x="22" y="20" width="156" height="86" rx="4" fill="${M}" stroke="${O}" stroke-width="4"/>${tri(P, c, 5)}${d}<rect x="10" y="112" width="180" height="28" rx="5" fill="${BOIS}"/></svg><span class="vx-casier-nom">${label}</span></div>`; };

  /* Décor du jeu de bulles : l'atelier la nuit, avec le four */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="vxNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbbcf0"/><stop offset="1" stop-color="#8d74b8"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#vxNuit)"/><g opacity=".32">${ogive(90, 110, 110, 260, 1)}${ogive(600, 110, 110, 260, 5)}</g><path d="M0 440 H800 V500 H0 Z" fill="${BOIS2}"/><path d="M0 440 H800" stroke="${O}" stroke-width="5"/>
    <g opacity=".95">${four(40, 444)}</g>${im('iris', 620, 372, 124, 73)}<path d="M400 0 V170" stroke="${O}" stroke-width="3"/>${im('coeur', 352, 168, 96, 90)}</svg>`;

  /* La canne de verrier (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-22" y="-7" width="62" height="14" rx="6" fill="#adb5bd"/><rect x="-22" y="-9" width="22" height="18" rx="6" fill="${BOIS}"/><circle cx="46" r="13" fill="#ff922b"/></g>
    <path d="M-30 56 L-14 6 H14 L30 56 Z" fill="${VI}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${tri([[-13, 48], [13, 48], [-6, 26]], OR, 3)}<circle r="9" fill="${M}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('iris.png', 'Chameleon (#3)', 'oksmith', '326450/chameleon', 'Mascotte, scène du chapitre, carte du carnet de cours, mini-jeux'),
    cr('oiseau.png', 'Bird Stained Glass', 'gustavorezende', '211369/bird-stained-glass', 'Scène du chapitre'),
    cr('coeur.png', 'Stained Glass Heart', 'Animystik', '190455/stained-glass-heart', 'Les bulles du souffleur'),
    cr('pensee.png', 'Colored Pansy Stained Glass', 'SeriousTux', '210997/colored-pansy-stained-glass', 'La vitre de la preuve'),
    cr('rose.png', 'Stained Glass Rose Window', 'GDJ', '312653/srained-glass-rose-window', 'Carnet de cours'),
    cr('lanterne.png', 'Lantern', 'davosmith', '19966/lantern', 'Scène du chapitre'),
    cr('pince.png', 'Sidecutter', 'rones', '216787/sidecutter', 'Scène du chapitre'),
    cr('marteau.png', 'hammer', 'egore911', '27069/hammer', 'Scène du chapitre'),
    cr('palette.png', 'Paintbrush and Palette', 'francesco_rollandin', '271502/paintbrush-and-palette', 'La verrière à colorier')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.vitraux = ART;
})(window.MJ);
