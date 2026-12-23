/* Univers « Le Chantier des solides » (5e · chapitre 14 Représenter l'espace).
   Rabot, le chien charpentier, construit une ville dont chaque bâtiment est un solide de la leçon : pavé, cube, prismes, cylindre.
   À ne pas confondre avec le thème « chantier » (3e, chapitre 11). Palette : orange de brique, bleu d'architecte, bois clair. */
(function (MJ) {
  const O = '#33261d';
  const ART = {}, IMG = 'img/batisseurs/';
  ART.img = Object.fromEntries(['rabot', 'chariot', 'benne', 'grue', 'crayon', 'metre', 'marteau', 'cone'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.metre;
  ART.img.guide = ART.img.crayon;
  ART.mascot = ART.img.rabot;
  ART.mascotAlt = 'Rabot, le chien charpentier au casque jaune, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Bâtiment en perspective : façade de coin bas gauche (x, y), l × h, profondeur p à l'écran */
  const pave = (x, y, l, h, p, c, cote, toit, w = 3.5) => `<g stroke="${O}" stroke-width="${w}" stroke-linejoin="round"><path d="M${x} ${y} h${l} v${-h} h${-l} Z" fill="${c}"/><path d="M${x + l} ${y} l${p} ${-p} v${-h} l${-p} ${p} Z" fill="${cote}"/><path d="M${x} ${y - h} l${p} ${-p} h${l} l${-p} ${p} Z" fill="${toit}"/></g>`;
  const fenetres = (x, y, nx, ny, dx, dy, t = 18) => Array.from({ length: nx * ny }, (_, i) => `<rect x="${x + (i % nx) * dx}" y="${y + Math.floor(i / nx) * dy}" width="${t}" height="${t + 4}" fill="#dff1ff" stroke="${O}" stroke-width="2.5"/>`).join('');
  const nuage = (x, y, k, c = '') => `<g class="bt-nuage ${c}" fill="#fff"><ellipse cx="${x}" cy="${y}" rx="${58 * k}" ry="${18 * k}"/><ellipse cx="${x + 26 * k}" cy="${y - 14 * k}" rx="${34 * k}" ry="${20 * k}"/></g>`;

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un chantier où les bâtiments sont des solides : un immeuble en pavé droit, une maison en prisme, un silo en cylindre, une grue, un camion-benne et un chariot élévateur">
    <defs><linearGradient id="btCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc4ea"/><stop offset="1" stop-color="#fdf0d8"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#btCiel)"/>
    ${nuage(520, 60, 1)}${nuage(1090, 80, .8, 'bt-n2')}
    <path d="M0 300 L180 236 L360 290 L560 226 L780 292 L980 236 L1200 286 V420 H0 Z" fill="#a9cf8d"/>
    <g>${pave(470, 336, 104, 190, 36, '#f0a35e', '#c9713a', '#ffe0b0')}${fenetres(486, 164, 3, 5, 28, 34)}</g>
    <g stroke="${O}" stroke-width="3.5" stroke-linejoin="round"><path d="M640 336 V214 H760 V336 Z" fill="#fff3da"/><path d="M760 336 l44 -44 V170 l-44 44 Z" fill="#dcbf92"/><path d="M640 214 L700 140 L760 214 Z" fill="#fff3da"/><path d="M700 140 l44 -44 L804 170 L760 214 Z" fill="#c4502a"/><rect x="684" y="276" width="34" height="60" fill="#1f5fae"/></g>${fenetres(656, 230, 2, 1, 66, 0, 20)}
    <g stroke="${O}" stroke-width="3.5"><path d="M860 176 V330 A50 15 0 0 0 960 330 V176 Z" fill="#b9d3e6"/><ellipse cx="910" cy="176" rx="50" ry="15" fill="#e8f3fb"/><path d="M860 226 A50 15 0 0 0 960 226 M860 280 A50 15 0 0 0 960 280" fill="none" stroke-width="2.5"/></g>
    <image href="${ART.img.grue}" x="985" y="118" width="230" height="212"/>
    <path d="M0 336 Q300 322 620 336 T1200 330 V420 H0 Z" fill="#dcb37c" stroke="${O}" stroke-width="4"/>
    <path d="M430 396 h40 M640 382 h34 M900 398 h46 M1100 384 h34" stroke="#b58a52" stroke-width="5" stroke-linecap="round"/>
    <g class="bt-roule"><image href="${ART.img.chariot}" x="800" y="298" width="140" height="97"/></g>
    <image href="${ART.img.benne}" x="560" y="314" width="170" height="93"/>
    <g>${pave(1010, 392, 40, 40, 16, '#ffd9a0', '#e2935a', '#fff0d2')}${pave(1052, 392, 40, 40, 16, '#ffd9a0', '#e2935a', '#fff0d2')}${pave(1026, 351, 40, 40, 16, '#ffd9a0', '#e2935a', '#fff0d2')}</g>
    <image href="${ART.img.cone}" x="470" y="350" width="40" height="42"/>
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#1f5fae" stroke="${O}" stroke-width="4"/>
    <path d="M20 14 V88 M40 10 V90 M60 10 V90 M80 14 V88 M14 24 H88 M10 44 H90 M10 64 H90 M14 82 H88" stroke="#ffffff44" stroke-width="1.5"/>
    ${pave(22, 78, 38, 38, 18, '#ffd9a0', '#e2935a', '#fff0d2', 4)}<path d="M22 78 l18 -18 h38 M40 60 v-38" stroke="${O}" stroke-width="2.6" stroke-dasharray="5 4" fill="none"/></svg>`;

  const croix = (x, y, t, c = '#ffd9a0') => [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]].map(([a, b]) => `<rect x="${x + a * t}" y="${y + b * t}" width="${t}" height="${t}" fill="${c}" stroke="${O}" stroke-width="3"/>`).join('');
  ART.icon = {
    'bt-pinceau': () => `<svg viewBox="0 0 100 100">${fond('#dcecf8')}<path d="M16 78 V42 H56 V78 Z M16 42 L34 26 H74 L56 42 M56 78 L74 62 V26" fill="#ffd9a0" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="16" cy="42" r="6" fill="#1f6fd0" stroke="${O}" stroke-width="2.5"/><circle cx="56" cy="42" r="6" fill="#1f6fd0" stroke="${O}" stroke-width="2.5"/><circle cx="74" cy="26" r="6" fill="#1f6fd0" stroke="${O}" stroke-width="2.5"/><path d="M92 92 L74 74" stroke="#a8703a" stroke-width="7" stroke-linecap="round"/><path d="M76 78 L62 80 L70 66 Z" fill="#1f6fd0" stroke="${O}" stroke-width="2.5"/></svg>`,
    exo: num => `<svg viewBox="0 0 100 100">${pave(12, 88, 56, 56, 20, '#ff9a4d', '#d9662b', '#ffd2a6', 5)}${txt(40, String(num).length > 2 ? 70 : 73, num, String(num).length > 2 ? 32 : 40)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100"><g transform="rotate(-8 50 34)"><rect x="8" y="16" width="84" height="36" rx="6" fill="#fff8ea" stroke="${O}" stroke-width="4"/><path d="M50 18 v32" stroke="${O}" stroke-width="3"/>${pave(18, 46, 16, 16, 7, '#ffd9a0', '#e2935a', '#fff0d2', 2.5)}${txt(71, 39, 'cube', 14, '#c4320a')}</g>
      <g transform="rotate(6 50 74)"><rect x="8" y="58" width="84" height="36" rx="6" fill="#fff8ea" stroke="${O}" stroke-width="4"/><path d="M50 60 v32" stroke="${O}" stroke-width="3"/><path d="M20 70 v14 a9 3 0 0 0 18 0 v-14" fill="#b9d3e6" stroke="${O}" stroke-width="2.5"/><ellipse cx="29" cy="70" rx="9" ry="3" fill="#e8f3fb" stroke="${O}" stroke-width="2.5"/><path d="M60 84 h20 l-10 -16 Z" fill="#ffd9a0" stroke="${O}" stroke-width="2.5"/></g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fbe7c6')}${pave(16, 62, 22, 22, 9, '#ffd9a0', '#e2935a', '#fff0d2', 3)}<path d="M56 34 v28 a12 4 0 0 0 24 0 v-28" fill="#b9d3e6" stroke="${O}" stroke-width="3"/><ellipse cx="68" cy="34" rx="12" ry="4" fill="#e8f3fb" stroke="${O}" stroke-width="3"/><path d="M10 72 H90 M10 86 H90" stroke="${O}" stroke-width="8"/><path d="M10 72 H90 M10 86 H90" stroke="#c98d4e" stroke-width="4"/><path d="M18 76 v8 M50 76 v8 M82 76 v8" stroke="${O}" stroke-width="7"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#e2f0fa')}<path d="M28 56 v28 a22 6 0 0 0 44 0 v-28" fill="#c9d2da" stroke="${O}" stroke-width="4"/><ellipse cx="50" cy="56" rx="22" ry="7" fill="#ff8a3d" stroke="${O}" stroke-width="4"/><circle cx="32" cy="32" r="13" fill="#ffd2a6" stroke="${O}" stroke-width="3"/><circle cx="64" cy="26" r="16" fill="#cfe6f8" stroke="${O}" stroke-width="3"/>${txt(64, 32, '12', 16)}${txt(32, 37, '8', 14)}</svg>`,
    'bt-plieuse': () => `<svg viewBox="0 0 100 100">${fond('#fbe7c6')}${croix(10, 26, 14)}<path d="M66 72 q14 12 22 -4 M88 68 l-7 0 M88 68 l1 8" fill="none" stroke="#c4320a" stroke-width="4" stroke-linecap="round"/>${pave(66, 56, 16, 16, 7, '#ffd9a0', '#e2935a', '#fff0d2', 3)}${txt(24, 90, '?', 20, '#c4320a')}</svg>`,
    'bt-de': () => `<svg viewBox="0 0 100 100">${fond('#cfe6f8')}${pave(18, 82, 46, 46, 20, '#fff', '#dbe3ea', '#f7fafc', 4)}<g fill="${O}">${[[29, 47], [53, 47], [41, 59], [29, 71], [53, 71]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6"/>`).join('')}<ellipse cx="51" cy="26" rx="6" ry="3.4"/><ellipse cx="74" cy="44" rx="3" ry="5"/><ellipse cx="74" cy="60" rx="3" ry="5"/></g></svg>`,
    'bt-dessin': () => `<svg viewBox="0 0 100 100">${fond('#1f5fae')}<g fill="#ffffffaa">${Array.from({ length: 25 }, (_, i) => `<circle cx="${18 + (i % 5) * 16}" cy="${18 + Math.floor(i / 5) * 16}" r="1.8"/>`).join('')}</g><g fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M18 82 h32 v-32 h-32 Z M18 50 l16 -16 h32 l-16 16 M50 82 l16 -16 v-32"/><path d="M18 82 l16 -16 h32 M34 66 v-32" stroke-dasharray="5 6" stroke-width="3"/></g><image href="${ART.img.crayon}" x="64" y="50" width="22" height="46" transform="rotate(24 75 73)"/></svg>`,
    'bt-parpaings': () => `<svg viewBox="0 0 100 100">${fond('#fbe7c6')}${[[14, 84], [36, 84], [58, 84], [14, 62], [36, 62], [14, 40]].map(([x, y]) => pave(x, y, 22, 22, 9, '#ffc98a', '#e2935a', '#fff0d2', 3)).join('')}${txt(76, 42, '?', 30, '#c4320a')}</svg>`,
    'bt-toles': () => `<svg viewBox="0 0 100 100">${fond('#e2f0fa')}<rect x="12" y="38" width="76" height="28" fill="#b9d3e6" stroke="${O}" stroke-width="4"/><circle cx="32" cy="25" r="11" fill="#dcebf6" stroke="${O}" stroke-width="4"/><circle cx="68" cy="79" r="11" fill="#dcebf6" stroke="${O}" stroke-width="4"/><path d="M18 58 H82 M18 58 l6 -4 M18 58 l6 4 M82 58 l-6 -4 M82 58 l-6 4" stroke="#c4320a" stroke-width="2.6"/>${txt(50, 54, '?', 17, '#c4320a')}</svg>`
  };

  /* Palette du jeu de tri */
  ART.chest = label => `<div class="bt-palette" aria-hidden="true"><svg viewBox="0 0 200 84"><g stroke="${O}" stroke-width="4" fill="#d79a58"><rect x="16" y="26" width="26" height="42"/><rect x="87" y="26" width="26" height="42"/><rect x="158" y="26" width="26" height="42"/><rect x="4" y="8" width="192" height="24" rx="3" fill="#e9b678"/><rect x="4" y="62" width="192" height="16" rx="3" fill="#e9b678"/></g></svg><span class="bt-palette-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : une façade à peindre et des pots de peinture */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#e2f0fa"/><path d="M0 500 V120 H90 V500 M710 500 V120 H800 V500" fill="#f3d3a8" stroke="${O}" stroke-width="4"/>
    <g stroke="#d9a566" stroke-width="3">${[180, 240, 300, 360, 420].map(y => `<path d="M0 ${y} H90 M710 ${y} H800"/>`).join('')}</g>
    <rect x="-10" y="446" width="820" height="60" fill="#dcb37c" stroke="${O}" stroke-width="4"/>
    ${[[150, '#ff8a3d'], [290, '#4f9ede'], [510, '#7cc36b'], [650, '#ffcf4a']].map(([x, c]) => `<path d="M${x - 30} 412 v52 a30 9 0 0 0 60 0 v-52" fill="#c9d2da" stroke="${O}" stroke-width="4"/><ellipse cx="${x}" cy="412" rx="30" ry="9" fill="${c}" stroke="${O}" stroke-width="4"/>`).join('')}</svg>`;
  /* Pistolet à peinture (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><rect x="-6" y="-11" width="44" height="22" rx="6" fill="#1f5fae" stroke="${O}" stroke-width="4"/><path d="M38 -7 h12 l6 -5 v24 l-6 -5 h-12 Z" fill="#ff8a3d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></g><circle r="20" fill="#ff8a3d" stroke="${O}" stroke-width="4"/><circle r="7" fill="${O}"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('rabot.png', 'carpenter dog', 'hund', 330339, 'Rabot, la mascotte : page du chapitre et mini-jeux'),
    cr('chariot.png', 'Forklift', 'GDJ', 312240, 'Scène du chapitre'),
    cr('benne.png', 'Dump Truck - Colour Remix', 'dear_theophilus', 351070, 'Scène du chapitre, les blocs empilés'),
    cr('grue.png', 'Construction Crane', 'Markacio', 168285, 'Scène du chapitre'),
    cr('crayon.png', 'Cartoon pencil', 'Kib', 286583, 'Carte du carnet de cours, la table à dessin'),
    cr('metre.png', 'Tape Measure', 'Deluge', 325712, 'Carnet de cours, la découpe des tôles'),
    cr('marteau.png', 'hammer', 'algotruneman', 312585, 'La plieuse de carton'),
    cr('cone.png', 'Traffic cone', 'gramzon', 281246, 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.batisseurs = ART;
})(window.MJ);
