/* Univers « Le Skatepark des angles » (6e · chapitre 9 Les angles).
   Un skatepark en ville au soleil couchant : rampes de béton, planches, mur de graffitis, plots orange.
   L'idée vient de la leçon de David : « Pour fabriquer une rampe, Noé doit découper une planche avec un angle de 35° ».
   Palette : turquoise, jaune vif, corail, béton clair. Contours bleu nuit. */
(function (MJ) {
  const O = '#1f2540', JAUNE = '#ffd23f', CORAIL = '#ff5d4a', TURQ = '#19a39b', BETON = '#cfd3de';
  const ART = {};
  const IMG = 'img/skate/';
  ART.img = Object.fromEntries(['grenouille', 'casque', 'rideuse', 'chat', 'bombe', 'radio', 'cone', 'planche'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.planche;   // image du carnet de cours
  ART.img.guide = ART.img.casque;     // image à droite de la carte du carnet
  ART.mascot = ART.img.grenouille;
  ART.mascotAlt = 'Ollie, la grenouille en skate, mascotte du chapitre';

  const RAD = Math.PI / 180;
  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''} ${plus}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Un angle de sommet (x, y) : côtés de direction a1 et a2 (degrés, sens inverse des aiguilles d'une montre), longueur l */
  const angle = (x, y, a1, a2, l, { c = O, arc = CORAIL, r = l * .4, w = 5 } = {}) => {
    const p = (a, k) => `${(x + k * Math.cos(a * RAD)).toFixed(1)} ${(y - k * Math.sin(a * RAD)).toFixed(1)}`;
    return `<path d="M${x} ${y} L${p(a1, r)} A${r} ${r} 0 0 0 ${p(a2, r)} Z" fill="${arc}" opacity=".4"/><path d="M${p(a1, r)} A${r} ${r} 0 0 0 ${p(a2, r)}" fill="none" stroke="${arc}" stroke-width="${w * .8}"/><path d="M${p(a1, l)} L${x} ${y} L${p(a2, l)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  /* Petit rapporteur (décor et icônes) : centre (x, y), rayon r */
  const mini = (x, y, r, c = '#fff8d6') => `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y} Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${Array.from({ length: 11 }, (_, i) => { const a = (i + 1) * 15 * RAD, k = i % 2 ? .8 : .88; return `<path d="M${(x + r * k * Math.cos(a)).toFixed(1)} ${(y - r * k * Math.sin(a)).toFixed(1)} L${(x + r * .97 * Math.cos(a)).toFixed(1)} ${(y - r * .97 * Math.sin(a)).toFixed(1)}" stroke="${O}" stroke-width="2"/>`; }).join('')}`;
  const immeuble = (x, y, w, hh, c, f = '#ffe9a8') => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/>`;
    for (let i = x + 12; i < x + w - 14; i += 24) for (let j = y + 14; j < y + hh - 16; j += 28) if ((i * 7 + j * 3) % 5) s += `<rect x="${i}" y="${j}" width="11" height="14" rx="2" fill="${f}" opacity=".75"/>`;
    return s;
  };

  /* Grande scène : une rampe droite de 35° cotée, un quarter-pipe, le mur de graffitis et les skateurs */
  ART.scene = () => {
    const X = 560, Y = 352, L = 262, a = 35, tx = X + L * Math.cos(a * RAD), ty = Y - L * Math.sin(a * RAD);
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un skatepark au soleil couchant : une rampe qui forme un angle de 35 degrés avec le sol, une grenouille en skate, une skateuse, un enfant casqué et un mur de graffitis">
    <defs><linearGradient id="skCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc4c4"/><stop offset=".6" stop-color="#bfeadd"/><stop offset="1" stop-color="#ffe3ad"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#skCiel)"/>
    <circle cx="930" cy="104" r="50" fill="${JAUNE}"/><g class="sk-nuages" fill="#fff" opacity=".9"><ellipse cx="560" cy="66" rx="62" ry="16"/><ellipse cx="596" cy="54" rx="36" ry="18"/><ellipse cx="1090" cy="58" rx="54" ry="14"/></g>
    ${immeuble(430, 128, 92, 200, '#5f9fb4')}${immeuble(540, 170, 120, 160, '#77b3bf')}${immeuble(690, 96, 84, 230, '#5f9fb4')}${immeuble(1010, 130, 110, 200, '#77b3bf')}${immeuble(1120, 84, 90, 250, '#5f9fb4')}
    <rect x="-10" y="262" width="1220" height="92" fill="#e2b9a2" stroke="${O}" stroke-width="4"/><g stroke="#c99780" stroke-width="3">${[284, 307, 330].map((y, r) => `<path d="M0 ${y} H1200"/>${Array.from({ length: 21 }, (_, i) => `<path d="M${i * 60 + (r % 2) * 30} ${y - 23} v23"/>`).join('')}`).join('')}</g>
    <g transform="translate(-28 0) rotate(-4 910 306)" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M868 326 L896 276 M868 326 L922 326" stroke="${O}" stroke-width="17"/><path d="M868 326 L896 276 M868 326 L922 326" stroke="${JAUNE}" stroke-width="9"/></g>${`<text x="908" y="322" font-family="Baloo 2" font-weight="800" font-size="40" fill="${CORAIL}" stroke="${O}" stroke-width="7" paint-order="stroke">60°</text>`}
    <path d="M0 ${Y} H1200 V420 H0 Z" fill="${BETON}" stroke="${O}" stroke-width="4"/><path d="M0 396 H1200" stroke="#b5bac9" stroke-width="4" stroke-dasharray="60 26"/>
    <path d="M1210 ${Y} H1040 Q1140 346 1158 226 H1210 Z" fill="#aab1c4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M1150 226 H1210" stroke="${CORAIL}" stroke-width="9"/>
    <path d="M${X} ${Y} L${tx.toFixed(1)} ${ty.toFixed(1)} V${Y} Z" fill="#aab1c4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M${tx.toFixed(1)} ${ty.toFixed(1)} h52 V${Y} h-52 Z" fill="#969eb4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M${X + 84} ${Y - 3} A84 84 0 0 0 ${(X + 84 * Math.cos(a * RAD)).toFixed(1)} ${(Y - 84 * Math.sin(a * RAD)).toFixed(1)}" fill="none" stroke="${CORAIL}" stroke-width="7"/><text x="${X + 116}" y="${Y - 24}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="30" fill="#c22f1d" stroke="#fff" stroke-width="6" paint-order="stroke">35°</text>
    <g transform="rotate(-${a} ${X} ${Y})"><g class="sk-descente">${im('rideuse', X + 146, Y - 118, 92, 115)}</g></g>
    ${im('radio', 798, 146, 62, 62)}${im('cone', 494, 330, 44, 52)}
    ${im('casque', 400, 292, 84, 112)}
  </svg>`;
  };

  /* Icône du chapitre : une planche inclinée et son angle */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#8fe0d6" stroke="${O}" stroke-width="5"/>${angle(20, 72, 0, 40, 62, { r: 26, w: 7 })}<circle cx="66" cy="24" r="6" fill="${JAUNE}" stroke="${O}" stroke-width="3"/><circle cx="46" cy="40" r="6" fill="${JAUNE}" stroke="${O}" stroke-width="3"/></svg>`;

  /* Icônes des jeux */
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><g transform="rotate(-12 50 50)"><rect x="5" y="25" width="90" height="50" rx="25" fill="${CORAIL}" stroke="${O}" stroke-width="5"/><circle cx="21" cy="50" r="4" fill="${O}"/><circle cx="79" cy="50" r="4" fill="${O}"/><circle cx="50" cy="50" r="20" fill="#fffef7" stroke="${O}" stroke-width="4"/></g>${txt(50, 58, num, 22, '#c22f1d')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d5f3ee')}${angle(12, 44, 0, 40, 32, { r: 14, w: 4 })}${angle(64, 44, 0, 125, 26, { r: 12, w: 4, arc: '#1864ab' })}<path d="M16 58 V88 H46" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M16 79 h9 v9" fill="none" stroke="${CORAIL}" stroke-width="3.5"/><path d="M58 84 H90" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M65 84 a9 9 0 0 1 18 0" fill="none" stroke="#2b8a3e" stroke-width="4"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffe9a8')}${im('bombe', 10, 24, 36, 68)}<circle cx="68" cy="32" r="18" fill="#8fe0d6" stroke="${O}" stroke-width="3"/>${txt(69, 38, '90°', 15)}<circle cx="70" cy="72" r="12" fill="#ffb1a6" stroke="${O}" stroke-width="3"/></svg>`,
    'sk-nom': () => `<svg viewBox="0 0 100 100">${fond('#d5f3ee')}<path d="M20 74 L82 66 L46 28 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M36 54 L46 28 L60 43 Z" fill="${CORAIL}"/><path d="M20 74 L46 28 L82 66" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${[['A', 13, 88], ['B', 46, 23], ['C', 88, 82]].map(([n, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="STIX Two Text, Cambria, serif" font-style="italic" font-weight="700" font-size="18" fill="${O}">${n}</text>`).join('')}</svg>`,
    'sk-compare': () => `<svg viewBox="0 0 100 100">${fond('#ffe9a8')}${angle(12, 48, 0, 28, 76, { r: 26, w: 5 })}${angle(46, 86, 0, 75, 26, { r: 13, w: 5, arc: TURQ })}</svg>`,
    'sk-rapporteur': () => `<svg viewBox="0 0 100 100">${fond('#d5f3ee')}${mini(50, 74, 38)}<path d="M92 74 H50 L78 26" fill="none" stroke="#1864ab" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${txt(28, 26, '60° ?', 14, '#c22f1d')}</svg>`,
    'sk-rampe': () => `<svg viewBox="0 0 100 100">${fond('#ffd9d2')}<path d="M10 82 H90" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M18 80 L80 40" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M18 80 L80 40" stroke="#d9984f" stroke-width="7" stroke-linecap="round"/>${im('grenouille', 30, 10, 44, 48, '', 'transform="rotate(-33 52 34)"')}</svg>`,
    'sk-partage': () => `<svg viewBox="0 0 100 100">${fond('#e4f1da')}${angle(20, 82, 0, 70, 66, { r: 28, w: 5, arc: '#2b8a3e' })}<path d="M20 82 L82 39" stroke="${CORAIL}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/></svg>`,
    'sk-horloge': () => `<svg viewBox="0 0 100 100">${fond('#8fe0d6')}<circle cx="50" cy="50" r="36" fill="#fffef7" stroke="${O}" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${50 + 29 * Math.sin(i * 30 * RAD)}" cy="${50 - 29 * Math.cos(i * 30 * RAD)}" r="2" fill="${O}"/>`).join('')}${angle(50, 50, 30, 90, 25, { r: 13, w: 5 })}</svg>`
  };

  /* Un module du skatepark par nature d'angle (pour le jeu de tri) */
  const MODULE = { aigu: 32, droit: 90, obtus: 135, plat: 180 };
  ART.chest = label => {
    const a = MODULE[label] || 40, x = a > 90 ? 110 : 62;
    return `<div class="sk-module" aria-hidden="true"><svg viewBox="0 0 220 112"><path d="M6 100 H214" stroke="#8b93aa" stroke-width="10" stroke-linecap="round"/>${a === 90 ? `<path d="M${x} 94 H190" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M${x} 94 V18" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M190 94 H${x} V18" fill="none" stroke="#d9984f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + 6} 66 h22 v22" fill="none" stroke="${CORAIL}" stroke-width="5"/>` : `${angle(x, 94, 0, a, 84, { r: 34, w: 13 })}${angle(x, 94, 0, a, 84, { r: 34, w: 7, c: '#d9984f' })}`}</svg><span class="sk-module-nom">${label}</span></div>`;
  };

  /* Décor du jeu de bulles : le mur à graffitis */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#bfeadd"/>${immeuble(40, 90, 110, 260, '#9fd3cd')}${immeuble(190, 160, 130, 190, '#aadcd3')}${immeuble(500, 110, 100, 240, '#9fd3cd')}${immeuble(640, 170, 130, 190, '#aadcd3')}
    <rect x="-10" y="330" width="820" height="110" fill="#e2b9a2" stroke="${O}" stroke-width="4"/><g stroke="#c99780" stroke-width="3">${[358, 385, 412].map((y, r) => `<path d="M0 ${y} H800"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 60 + (r % 2) * 30} ${y - 27} v27"/>`).join('')}`).join('')}</g>
    <path d="M0 440 H800 V500 H0 Z" fill="${BETON}" stroke="${O}" stroke-width="4"/>${im('chat', 24, 376, 118, 90)}${im('radio', 676, 380, 84, 84)}</svg>`;

  /* La bombe de peinture qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <path d="M-34 52 H34 L22 30 H-22 Z" fill="${BETON}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-34" y="-17" width="58" height="34" rx="6" fill="${CORAIL}"/><path d="M-20 -17 V17 M12 -17 V17" stroke-width="3"/><path d="M24 -12 L36 -7 V7 L24 12 Z" fill="${BETON}"/><rect x="36" y="-6" width="14" height="12" rx="2" fill="${JAUNE}"/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('grenouille.png', 'Skateboarding Frog', 'j4p4n', '350704/skateboarding-frog', 'Mascotte, la rampe de Noé, le partage du spot'),
    cr('casque.png', 'Skateboard African Kid', 'j4p4n', '264461/skateboard-african-kid', 'Scène du chapitre, carte du carnet de cours, la rampe de Noé'),
    cr('rideuse.png', 'Skater Jumps', 'j4p4n', '294793/skater-jumps', 'Scène du chapitre, le rapporteur géant'),
    cr('chat.png', 'Roller Skating Cat', 'j4p4n', '327400/roller-skating-cat', 'Les bombes de peinture, l’horloge du skatepark'),
    cr('bombe.png', 'SprayCan Graffiti', 'DigScrappy', '258794/spraycan-graffiti', 'Les bombes de peinture, le tag des angles'),
    cr('radio.png', 'Boombox', 'Juhele', '283707/boombox', 'Scène du chapitre, les bombes de peinture'),
    cr('cone.png', 'Traffic Cone', 'DinaMostafa', '189479/traffic-cone', 'Scène du chapitre'),
    cr('planche.png', 'Skateboard', 'gramzon', '281783/skateboard', 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.skate = ART;
})(window.MJ);
