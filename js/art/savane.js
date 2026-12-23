/* Univers « Le Safari photo des données » (5e · chapitre 4 Traiter des données statistiques).
   Une savane au soleil couchant : on compte les animaux, on les photographie et on range les données dans des graphiques.
   Mascotte : Suri, le suricate photographe. Palette : ocre, terre cuite, vert acacia, jaune soleil. Contours brun foncé. */
(function (MJ) {
  const O = '#3a2416'; // couleur des contours (brun foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/savane/. */
  const IMG = 'img/savane/';
  ART.img = Object.fromEntries(['girafe', 'girafe-tete', 'zebre', 'hippo', 'rhino', 'autruche', 'phacochere', 'lion', 'elephant', 'gazelle', 'flamant', 'jumelles', 'tente', 'chapeau', 'suri'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.jumelles;   // image du carnet de cours
  ART.img.guide = ART.img.chapeau;     // image à droite de la carte du carnet
  ART.mascot = ART.img.suri;
  ART.mascotAlt = 'Suri, le suricate photographe, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;
  const acacia = (x, y, e, c = '#5c7a2a') => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-5 0 Q-2 -50 -26 -82 M3 0 Q2 -50 30 -86 M0 -34 Q0 -66 2 -92" stroke="${O}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-84 -84 Q-78 -112 -40 -112 Q-22 -134 10 -126 Q50 -134 62 -108 Q92 -106 90 -84 Q40 -74 0 -80 Q-46 -74 -84 -84Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></g>`;
  /* Petit secteur de disque, de l'angle a à l'angle b (en degrés, sens inverse des aiguilles d'une montre) */
  const secteur = (cx, cy, r, a, b, c) => {
    const P = t => `${(cx + r * Math.cos(t * Math.PI / 180)).toFixed(1)} ${(cy - r * Math.sin(t * Math.PI / 180)).toFixed(1)}`;
    return `<path d="M${cx} ${cy}L${P(a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${P(b)}Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
  };
  const camembert = (cx, cy, r) => secteur(cx, cy, r, 0, 90, '#ffc93c') + secteur(cx, cy, r, 90, 230, '#4fb3c8') + secteur(cx, cy, r, 230, 360, '#d9603b');
  const barres = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="6" y="-28" width="14" height="28" fill="#4fb3c8" stroke="${O}" stroke-width="3"/><rect x="26" y="-52" width="14" height="52" fill="#ffc93c" stroke="${O}" stroke-width="3"/><rect x="46" y="-38" width="14" height="38" fill="#d9603b" stroke="${O}" stroke-width="3"/><path d="M0 -62V0H68" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  const courbe = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M8 -14L22 -24L36 -48L50 -40L64 -18" stroke="#c2371f" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${[[8, -14], [22, -24], [36, -48], [50, -40], [64, -18]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.5" fill="${O}"/>`).join('')}<path d="M0 -62V0H70" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;

  /* Une girafe dont le cou sert de barre de diagramme : bas en y, hauteur h, largeur w */
  ART.cou = (x, y, h, w = 34, tete = 46) => {
    let s = '';
    if (h > 0) {
      s += `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="#ffcb05" stroke="${O}" stroke-width="3"/>`;
      for (let k = 0; k * 22 + 16 < h; k++) s += `<ellipse cx="${x + (k % 2 ? 1 : -1) * w * .2}" cy="${y - 11 - k * 22}" rx="${w * .16}" ry="7" fill="#8a4a1c"/>`;
    }
    return s + `<image href="${ART.img['girafe-tete']}" x="${x - tete / 2}" y="${y - h - tete * .7}" width="${tete}" height="${tete * .79}" style="pointer-events:none"/>`;
  };

  /* Une pastèque (jeu du partage) ; moitie = true dessine une demi-pastèque */
  ART.pasteque = (x, y, r, moitie) => (moitie
    ? `<path d="M${x - r} ${y}A${r} ${r * .9} 0 0 0 ${x + r} ${y}Z" fill="#e8455a" stroke="#1f5a2c" stroke-width="3" stroke-linejoin="round"/><path d="M${x - r * .4} ${y + r * .3}v2M${x} ${y + r * .4}v2M${x + r * .4} ${y + r * .3}v2" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/>`
    : `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .82}" fill="#4fa84a" stroke="#1f5a2c" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .66}q-${r * .3} ${r * .66} 0 ${r * 1.32}M${x} ${y - r * .8}v${r * 1.6}M${x + r * .5} ${y - r * .66}q${r * .3} ${r * .66} 0 ${r * 1.32}" stroke="#1f5a2c" stroke-width="2.5" fill="none"/></g>`);

  const jeep = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})" stroke="${O}" stroke-width="5" stroke-linejoin="round">
    <path d="M20 -128H168" stroke-width="12" stroke-linecap="round"/><path d="M30 -128V-60M104 -128V-60M168 -126L192 -62" fill="none"/>
    <path d="M6 -66H196L258 -58Q270 -56 270 -42V-14H6Z" fill="#c7a35a"/><path d="M44 -66H98V-20H44ZM108 -66H164V-20H108Z" fill="#dcbf80"/>
    <path d="M196 -40H250M196 -30H250" stroke-width="4"/><circle cx="262" cy="-40" r="8" fill="#fff3b0"/><rect x="-10" y="-54" width="16" height="34" rx="5" fill="#6a4a2a"/>
    ${[56, 218].map(c => `<circle cx="${c}" cy="-12" r="29" fill="#4a3626"/><circle cx="${c}" cy="-12" r="12" fill="#e9dcc0"/>`).join('')}</g>`;

  /* Grande scène de la page chapitre : la savane au soleil couchant */
  ART.scene = () => {
    const X = 700, Y = 252;
    const cous = [[0, 60], [1, 120], [2, 84], [3, 40]].map(([i, hh]) => ART.cou(X + 38 + i * 50, Y, hh, 26, 42)).join('');
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="La savane au soleil couchant : une voiture de safari, un éléphant, un zèbre, un lion, et un diagramme en barres dont les barres sont des cous de girafes">
    <defs><linearGradient id="sf-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a56"/><stop offset=".6" stop-color="#ffd07a"/><stop offset="1" stop-color="#ffeab8"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#sf-ciel)"/><circle class="sf-soleil" cx="985" cy="150" r="74" fill="#fff0a8"/><circle cx="985" cy="150" r="56" fill="#ffdf5e"/>
    <path d="M0 262L130 196L230 236L360 176L520 246L700 200L860 240L1010 196L1200 250V420H0Z" fill="#d98a55"/>
    <path d="M0 286Q300 246 620 276T1200 266V420H0Z" fill="#e8b24c" stroke="${O}" stroke-width="5"/>
    ${acacia(560, 292, 1)}${acacia(1120, 284, 1.05, '#6c8a2f')}${acacia(80, 300, .8, '#6c8a2f')}
    <path d="M0 344Q400 312 760 340T1200 326V420H0Z" fill="#cf9234"/>
    <g class="sf-oiseaux" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M560 74q12 -14 22 0q12 -14 22 0M640 44q9 -11 17 0q9 -11 17 0M860 58q9 -11 17 0q9 -11 17 0"/></g>
    <!-- le diagramme aux cous de girafes -->
    <rect x="${X - 34}" y="${Y - 176}" width="270" height="202" rx="12" fill="#fffaf0" stroke="${O}" stroke-width="6"/>
    ${[40, 80, 120].map((d, i) => `<path d="M${X} ${Y - d}H${X + 222}" stroke="#d8c7a4" stroke-width="3"/>${txt(X - 15, Y - d + 6, (i + 1) * 2, 17)}`).join('')}
    ${cous}<path d="M${X} ${Y - 166}V${Y}H${X + 224}" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/>${['lun', 'mar', 'mer', 'jeu'].map((t, i) => txt(X + 38 + i * 50, Y + 19, t, 16)).join('')}
    ${jeep(496, 402, .72)}${img('elephant', 756, 298, 116, 111, 'sf-respire')}${img('zebre', 882, 306, 84, 100)}${img('lion', 972, 312, 62, 96)}
  </svg>`;
  };

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#ffd07a" stroke="${O}" stroke-width="4"/><circle cx="74" cy="28" r="13" fill="#fff0a8"/>${img('suri', 10, 22, 48, 62)}${barres(56, 86, .52)}</svg>`;

  const bulle = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e4f8fb" stroke="${O}" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} -${r * .4} ${r * .5} -${r * .4}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(x, y + taille * .38, t, taille)}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une photo instantanée avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><g transform="rotate(-5 50 50)"><rect x="16" y="8" width="68" height="84" rx="5" fill="#fffdf6" stroke="${O}" stroke-width="4"/><rect x="24" y="16" width="52" height="50" fill="#ffb867" stroke="${O}" stroke-width="3"/><path d="M24 54Q50 44 76 54V66H24Z" fill="#cf9234"/>${txt(50, 52, num, String(num).length > 2 ? 27 : 32)}${txt(50, 84, 'cours', 14)}</g></svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="20" width="68" height="33" rx="6" fill="#fffdf6" stroke="${O}" stroke-width="4"/><path d="M38 22 v29" stroke="${O}" stroke-width="3"/>${txt(21, 42, '0,25', 14, '#b4431f')}${secteur(55, 37, 11, 90, 360, '#ffe6b8')}${secteur(55, 37, 11, 0, 90, '#4fb3c8')}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="52" width="68" height="33" rx="6" fill="#fffdf6" stroke="${O}" stroke-width="4"/><path d="M62 54 v29" stroke="${O}" stroke-width="3"/>${txt(45, 74, '25 %', 13, '#b4431f')}${txt(79, 75, '40 %', 13, '#3f6b1f')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe6b8')}${barres(12, 48, .52)}${camembert(70, 32, 17)}${courbe(32, 90, .55)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#9bdbe8')}${bulle(26, 32, 16, '40 %', 12)}${bulle(72, 24, 13, '90°', 11)}${bulle(56, 48, 9, '7', 11)}${img('hippo', 30, 52, 40, 48)}<path d="M6 82Q28 74 50 82T94 82V80Q94 94 80 94H20Q6 94 6 80Z" fill="#2f94ad" stroke="${O}" stroke-width="3"/></svg>`,
    'sf-cadre': () => `<svg viewBox="0 0 100 100">${fond('#ffd07a')}${img('zebre', 10, 38, 26, 32)}${img('girafe', 38, 32, 21, 39)}${img('zebre', 62, 38, 26, 32)}<path d="M34 34V24H46M78 24H92V34M92 66V78H78M46 78H34V66" stroke="#c2371f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${txt(62, 92, '50 %', 15)}</svg>`,
    'sf-girafes': () => `<svg viewBox="0 0 100 100">${fond('#fff3d6')}${ART.cou(34, 84, 28, 15, 25)}${ART.cou(56, 84, 48, 15, 25)}${ART.cou(78, 84, 16, 15, 25)}<path d="M20 14V84H92" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
    'sf-lac': () => `<svg viewBox="0 0 100 100">${fond('#e8c06a')}<circle cx="50" cy="50" r="35" fill="#4fb3c8" stroke="${O}" stroke-width="4"/>${secteur(50, 50, 35, 0, 120, '#8ccf5c')}<circle cx="32.5" cy="19.7" r="7" fill="#ffc93c" stroke="${O}" stroke-width="3"/>${txt(60, 42, '120°', 14)}${img('elephant', 28, 54, 34, 27)}</svg>`,
    'sf-journee': () => `<svg viewBox="0 0 100 100">${fond('#fff3d6')}<circle cx="76" cy="24" r="11" fill="#ffc93c" stroke="${O}" stroke-width="3"/>${courbe(15, 84, 1.05)}</svg>`,
    'sf-partage': () => `<svg viewBox="0 0 100 100">${fond('#d5ecb8')}${[[22, 1], [50, 3], [78, 2]].map(([x, n]) => Array.from({ length: n }, (_, i) => ART.pasteque(x, 78 - i * 19, 11)).join('')).join('')}<path d="M10 50H90" stroke="#c2371f" stroke-width="4" stroke-dasharray="8 6"/></svg>`
  };

  /* Album photo du jeu de tri, avec le dessin de la représentation et son étiquette */
  ART.chest = label => {
    const d = /barres/.test(label) ? barres(64, 104, 1.05) : /circulaire/.test(label) ? camembert(100, 70, 36) : courbe(64, 104, 1.05);
    return `<div class="sf-album" aria-hidden="true"><svg viewBox="0 0 200 165"><rect x="14" y="10" width="172" height="146" rx="12" fill="#a5522a" stroke="${O}" stroke-width="5"/><path d="M32 10V156" stroke="${O}" stroke-width="4"/><rect x="44" y="22" width="130" height="92" rx="4" fill="#fffdf6" stroke="${O}" stroke-width="3"/>${d}</svg><span class="sf-etiq">${label}</span></div>`;
  };

  /* Décor du jeu de bulles : le bain de l'hippopotame */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#ffe2a0"/><circle cx="640" cy="110" r="52" fill="#fff3b8"/>
    <path d="M0 250L150 200L320 244L500 196L680 240L800 206V500H0Z" fill="#e9a865"/>${acacia(110, 300, 1)}${acacia(710, 292, .9, '#6c8a2f')}
    <path d="M0 296Q400 264 800 296V500H0Z" fill="#d9a441"/>
    <ellipse cx="400" cy="430" rx="430" ry="112" fill="#4fb3c8" stroke="${O}" stroke-width="5"/>${img('hippo', 176, 296, 112, 138)}
    <path d="M150 424Q232 404 314 424V470H150Z" fill="#4fb3c8"/><path d="M150 426q20 -10 40 0t40 0t40 0t40 0M430 452q20 -10 40 0t40 0M560 420q20 -10 40 0t40 0" stroke="#d8f5fa" stroke-width="5" fill="none" stroke-linecap="round"/>${img('flamant', 640, 330, 52, 94)}</svg>`;

  /* L'appareil photo qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="4" y="-13" width="30" height="26" fill="#55616b" stroke="${O}" stroke-width="4"/><rect x="32" y="-18" width="16" height="36" rx="4" fill="#2f383f" stroke="${O}" stroke-width="4"/><path d="M50 -12v24" stroke="#9fe3f2" stroke-width="4" stroke-linecap="round"/></g>
    <rect x="-26" y="-20" width="52" height="40" rx="9" fill="#d9603b" stroke="${O}" stroke-width="4"/><circle r="9" fill="#ffc93c" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('suri.png', 'Meerkat (assemblé avec « Salacot » et « Flat camera »)', 'AreYouPrepared', '355165', 'Mascotte : page du chapitre, écrans de fin'),
    credit('chapeau.png', 'Salacot', 'SOlvera', '192129', 'Carte du carnet de cours, chapeau de Suri'),
    credit('suri.png', 'Flat camera', 'dk80', '193409', 'Appareil photo de Suri'),
    credit('jumelles.png', 'Blue Binoculars', 'j4p4n', '306466', 'Carnet de cours'),
    credit('girafe.png, girafe-tete.png', 'Cartoon giraffe', 'lemmling', '17628', 'Scène du chapitre, exercices, le bon cadrage, les cous de girafes, le partage du lac'),
    credit('zebre.png', 'Cartoon zebra', 'StudioFibonacci', '22287', 'Scène du chapitre, exercices, le bon cadrage, le partage du lac'),
    credit('elephant.png', 'Cartoon elephant', 'lemmling', '17810', 'Scène du chapitre, exercices, le partage du lac, le partage des pastèques'),
    credit('lion.png', 'Cartoon Lion', 'ovisbovis', '297980', 'Scène du chapitre, exercices, le bon cadrage, le partage du lac'),
    credit('hippo.png', 'Cartoon hippo', 'StudioFibonacci', '22337', 'Les bulles de l’hippopotame, exercices, le partage du lac'),
    credit('rhino.png', 'Cartoon rhino', 'StudioFibonacci', '22293', 'Exercices, le partage du lac'),
    credit('autruche.png', 'Cartoon ostrich', 'StudioFibonacci', '22289', 'Exercices, le bon cadrage, le partage du lac'),
    credit('phacochere.png', 'Warthog', 'AreYouPrepared', '354321', 'Exercices, le bon cadrage, le partage du lac'),
    credit('gazelle.png', 'Gazelle', 'AreYouPrepared', '355303', 'Exercices, le partage du lac'),
    credit('flamant.png', 'Flamingo', 'AreYouPrepared', '354923', 'Les bulles de l’hippopotame, exercices, le partage du lac'),
    credit('tente.png', 'Green Tent', 'stamps', '174933', 'La journée au campement')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.savane = ART;
})(window.MJ);
