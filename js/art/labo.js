/* Univers « Le Labo de Litron » (5e · chapitre 15 Calculer des volumes).
   Un laboratoire de chimie tout en verrerie : cuves, éprouvettes graduées, cristaux et compte-gouttes, avec Litron la goutte d'eau.
   Palette : bleu lagon, orange, blanc carrelage. Contours bleu nuit.
   (Différent du labo de 3e, vert acide et violet, et de l'académie de magie de 5e : ni chaudron, ni grimoire, ni baguette.) */
(function (MJ) {
  const O = '#123441';
  const ART = {};
  const IMG = 'img/labo/';
  ART.img = {
    goutte: IMG + 'goutte.png', chimiste: IMG + 'chimiste.png', professeur: IMG + 'professeur.png', fiole: IMG + 'fiole.png', pichet: IMG + 'pichet.png',
    lunettes: IMG + 'lunettes.png', erlenmeyer: IMG + 'erlenmeyer.png', bullage: IMG + 'bullage.png', tube: IMG + 'tube.png', portoir: IMG + 'portoir.png', ballon: IMG + 'ballon.png'
  };
  ART.img.carnet = ART.img.pichet;       // image du carnet de cours
  ART.img.guide = ART.img.professeur;    // image à droite de la carte du carnet
  ART.mascot = ART.img.goutte;
  ART.mascotAlt = 'Litron, la goutte d’eau, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  /* Cuve en verre (pavé) posée en (x, y) : largeur w, hauteur h, fuite d, niveau t, couleurs du liquide */
  const cuve = (x, y, w, h, d, t, c = '#3fc1e0', c2 = '#8fe3f3', ep = 4) => {
    const k = d * .6, e = h * t;
    return `<g transform="translate(${x} ${y})" stroke-linejoin="round"><path d="M0 0 H${w} L${w + d} ${-k} V${-k - h} H${d} L0 ${-h} Z" fill="#ffffffaa"/>
      <path d="M0 0 H${w} V${-e} H0 Z" fill="${c}"/><path d="M${w} 0 l${d} ${-k} v${-e} l${-d} ${k} Z" fill="${c}" opacity=".8"/><path d="M0 ${-e} l${d} ${-k} h${w} l${-d} ${k} Z" fill="${c2}"/>
      <path d="M0 0 H${w} V${-h} H0 Z M${w} 0 l${d} ${-k} v${-h} l${-d} ${k} M0 ${-h} l${d} ${-k} h${w}" fill="none" stroke="${O}" stroke-width="${ep}"/></g>`;
  };
  /* Éprouvette graduée (cylindre) : (x, y) = milieu du fond */
  const eprouvette = (x, y, r, h, t, c = '#ff9a3c', c2 = '#ffc78a', ep = 4) => {
    const q = r * .3, e = h * t;
    return `<g transform="translate(${x} ${y})"><path d="M${-r} ${-h} V0 A${r} ${q} 0 0 0 ${r} 0 V${-h} Z" fill="#ffffffaa"/><path d="M${-r} ${-e} V0 A${r} ${q} 0 0 0 ${r} 0 V${-e} Z" fill="${c}"/><ellipse cy="${-e}" rx="${r}" ry="${q}" fill="${c2}"/>
      <path d="M${-r} ${-h} V0 A${r} ${q} 0 0 0 ${r} 0 V${-h}" fill="none" stroke="${O}" stroke-width="${ep}"/><ellipse cy="${-h}" rx="${r}" ry="${q}" fill="none" stroke="${O}" stroke-width="${ep}"/>
      <path d="${Array.from({ length: 7 }, (_, i) => `M${r} ${-h * (i + 1) / 8} h${-r * (i % 2 ? .7 : .42)}`).join(' ')}" stroke="${O}" stroke-width="${ep * .6}"/></g>`;
  };
  /* Prisme de cristal posé : (x, y) = coin avant gauche */
  const cristal = (x, y, a, b, d, c = '#ffb3a1', c2 = '#ff8d73', ep = 4) => `<g transform="translate(${x} ${y})" stroke="${O}" stroke-width="${ep}" stroke-linejoin="round"><path d="M${a} 0 l${d} ${-d * .6} L${a * .4 + d} ${-b - d * .6} L${a * .4} ${-b} Z" fill="${c2}"/><path d="M0 0 H${a} L${a * .4} ${-b} Z" fill="${c}"/></g>`;
  const bulles = (x, y, n, c = '#fff') => Array.from({ length: n }, (_, i) => `<circle class="lv-monte" style="animation-delay:${-i * .8}s" cx="${x + (i % 3) * 10 - 10}" cy="${y}" r="${4 + i % 3 * 2}" fill="${c}" stroke="${O}" stroke-width="2"/>`).join('');
  const carrelage = (w, h, pas) => {
    let s = '';
    for (let i = pas; i < w; i += pas) s += `M${i} 0 V${h} `;
    for (let i = pas; i < h; i += pas) s += `M0 ${i} H${w} `;
    return `<path d="${s}" stroke="#c3e6ef" stroke-width="2"/>`;
  };

  /* Grande scène de la page du chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un laboratoire de chimie bleu et orange : une grande cuve en forme de pavé, une éprouvette graduée, des cristaux en forme de prisme, une chimiste, et un tableau avec les formules des volumes">
    <rect width="1200" height="420" fill="#e2f6fb"/>${carrelage(1200, 330, 55)}
    <!-- tableau des formules -->
    <g transform="translate(548 18) scale(.85)"><rect width="430" height="142" rx="14" fill="${O}" stroke="#ff9a3c" stroke-width="7"/>
      ${txt(215, 42, '1 dm³ = 1 L = 1 000 cm³', 27, '#ffd9a8')}
      ${txt(215, 84, `volume = aire de la base × hauteur`, 23, '#fff')}
      ${txt(215, 122, 'cylindre : π × r × r × h', 24, '#8fe3f3')}</g>
    <!-- étagère de droite -->
    <rect x="930" y="176" width="250" height="14" rx="5" fill="#ff9a3c" stroke="${O}" stroke-width="4"/>
    ${im('fiole', 948, 84, 58, 93)}${im('erlenmeyer', 1022, 92, 66, 86)}${im('ballon', 1100, 92, 74, 85)}
    <!-- robinet et goutte -->
    <path d="M330 0 V46 H378 V74" fill="none" stroke="${O}" stroke-width="26"/><path d="M330 0 V46 H378 V74" fill="none" stroke="#b9ced6" stroke-width="17"/>
    <path class="lv-goutte" d="M378 92 q-10 16 0 23 q10 -7 0 -23 Z" fill="#3fc1e0" stroke="${O}" stroke-width="3"/>
    <!-- paillasse -->
    <rect y="334" width="1200" height="86" fill="#fff" stroke="${O}" stroke-width="5"/><rect y="354" width="1200" height="66" fill="#1c7f9b"/>
    ${[150, 450, 750, 1050].map(x => `<rect x="${x - 70}" y="370" width="140" height="50" rx="8" fill="#2a9dbd" stroke="${O}" stroke-width="4"/><circle cx="${x}" cy="390" r="6" fill="#ff9a3c" stroke="${O}" stroke-width="3"/>`).join('')}
    ${cuve(296, 338, 150, 104, 44, .62)}${bulles(368, 262, 5)}
    ${eprouvette(556, 332, 28, 142, .6)}
    ${cristal(616, 338, 74, 62, 50)}${cristal(712, 338, 46, 40, 34, '#c9f1d0', '#8ed9a0')}
    <g>${bulles(836, 230, 4, '#dff7ff')}${im('bullage', 792, 212, 92, 124)}</g>
    ${im('chimiste', 896, 166, 116, 210)}
    ${im('portoir', 1040, 232, 122, 106)}
  </svg>`;

  /* Icône du chapitre : une cuve graduée */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#e2f6fb" stroke="${O}" stroke-width="4"/>${cuve(16, 82, 48, 42, 20, .6)}${txt(40, 73, 'cm³', 19, '#fff')}</svg>`;

  ART.icon = {
    /* Exercice de cours : une éprouvette avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">${eprouvette(50, 84, 24, 68, .7)}<circle cx="50" cy="56" r="18" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 63, num, String(num).length > 2 ? 16 : 21)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="22" width="68" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 24 v26" stroke="${O}" stroke-width="3"/>${cuve(11, 46, 14, 11, 7, .7, '#3fc1e0', '#8fe3f3', 2)}${txt(55, 42, '1 L', 13, '#b3530a')}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="54" width="68" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 56 v26" stroke="${O}" stroke-width="3"/>${txt(45, 73, '1 dm³', 10, '#b3530a')}${txt(79, 73, '40 cm³', 9, '#0b5cad')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fff1df')}
      <path d="M12 44 H88 M12 84 H88" stroke="${O}" stroke-width="5"/>${eprouvette(26, 40, 8, 20, .4, '#ff9a3c', '#ffc78a', 3)}${eprouvette(50, 40, 8, 20, .7, '#3fc1e0', '#8fe3f3', 3)}${eprouvette(74, 40, 8, 20, .95, '#58c07a', '#a5e3b8', 3)}${txt(50, 74, '&lt; 1 L &gt;', 19)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#cdeff8')}
      <circle cx="34" cy="36" r="17" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="68" cy="28" r="13" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="64" cy="58" r="9" fill="#fff" stroke="${O}" stroke-width="3"/>
      ${txt(34, 41, '8 cm³', 11)}${txt(68, 33, '1 L', 12)}<path d="M8 74 H92 V80 Q92 92 80 92 H20 Q8 92 8 80 Z" fill="#ff9a3c" stroke="${O}" stroke-width="3"/></svg>`,
    'lv-deborde': () => `<svg viewBox="0 0 100 100">${fond('#fff1df')}
      ${cuve(20, 84, 42, 38, 16, 1)}<path d="M14 84 q-6 -22 4 -38 M68 70 q14 -10 12 14" stroke="#3fc1e0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M46 10 q-9 15 0 21 q9 -6 0 -21 Z" fill="#3fc1e0" stroke="${O}" stroke-width="3"/>${txt(82, 40, '!', 34, '#c2321f')}</svg>`,
    'lv-reglette': () => `<svg viewBox="0 0 100 100">${fond('#e2f6fb')}
      <rect x="10" y="22" width="80" height="22" fill="${O}"/>${txt(30, 38, 'dm³', 14, '#fff')}${txt(70, 38, 'cm³', 14, '#fff')}<path d="M10 44 H90 V68 H10 Z M50 44 V68 M23 44 V68 M37 44 V68 M63 44 V68 M77 44 V68" fill="#fff" stroke="${O}" stroke-width="3"/>
      <rect x="37" y="46" width="13" height="20" fill="#ff9a3c"/>${txt(43.5, 62, '3', 15)}${txt(56.5, 62, '5', 15)}<path d="M22 82 H78 M30 76 l-8 6 l8 6 M70 76 l8 6 l-8 6" stroke="${O}" stroke-width="4" fill="none"/></svg>`,
    'lv-cristal': () => {
      const c = (x, y) => `<path d="M${x} ${y} h18 v18 h-18 Z" fill="#a9ecf7"/><path d="M${x + 18} ${y} l9 -6 v18 l-9 6 Z" fill="#58cbe6"/><path d="M${x} ${y} l9 -6 h18 l-9 6 Z" fill="#fff"/>`;
      return `<svg viewBox="0 0 100 100">${fond('#fff')}<g stroke="${O}" stroke-width="2.6" stroke-linejoin="round">${c(16, 64)}${c(34, 64)}${c(52, 64)}${c(16, 46)}${c(34, 46)}${c(16, 28)}</g>${txt(74, 36, '+', 34, '#c2321f')}</svg>`;
    },
    'lv-presse': () => `<svg viewBox="0 0 100 100">${fond('#fff1df')}
      <rect x="10" y="14" width="80" height="16" rx="4" fill="#b9ced6" stroke="${O}" stroke-width="4"/><path d="M50 30 v14 m-7 -7 l7 8 l7 -8" stroke="#c2321f" stroke-width="5" fill="none"/>${cristal(16, 86, 42, 34, 26)}</svg>`,
    'lv-niveau': () => `<svg viewBox="0 0 100 100">${fond('#e2f6fb')}${eprouvette(42, 82, 20, 62, .55, '#3fc1e0', '#8fe3f3')}<path d="M92 48 H70 m8 -7 l-9 7 l9 7" stroke="#c2321f" stroke-width="5" fill="none"/>${txt(80, 34, '?', 24, '#c2321f')}</svg>`
  };

  /* Étagère du jeu de tri, avec son étiquette */
  ART.chest = label => {
    const t = /Moins/.test(label) ? .3 : /Plus/.test(label) ? 1 : .7;
    return `<div class="lv-etagere" aria-hidden="true"><svg viewBox="0 0 200 150">
      <rect x="10" y="14" width="180" height="126" rx="8" fill="#fff" stroke="${O}" stroke-width="5"/><rect x="10" y="96" width="180" height="44" fill="#ff9a3c" stroke="${O}" stroke-width="5"/>
      ${eprouvette(48, 88, 17, 56, t * .85, '#3fc1e0', '#8fe3f3')}${cuve(80, 92, 34, 40, 14, t)}${eprouvette(158, 88, 17, 56, t * .85, '#58c07a', '#a5e3b8')}</svg><span class="lv-etiq">${label}</span></div>`;
  };

  /* Décor du jeu de bulles : l'intérieur du ballon */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#eefaff"/>${carrelage(800, 500, 50)}
    <path d="M0 130 Q200 108 400 130 T800 130 V500 H0 Z" fill="#8fe3f3" opacity=".75"/><path d="M0 260 Q200 240 400 260 T800 260 V500 H0 Z" fill="#3fc1e0" opacity=".45"/>
    <path d="${[180, 240, 300, 360, 420].map((y, i) => `M0 ${y} h${i % 2 ? 60 : 36}`).join(' ')}" stroke="${O}" stroke-width="5" opacity=".6"/></svg>`;

  /* Le compte-gouttes qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M0 -9 H32 L54 -3 V3 L32 9 H0 Z" fill="#dff7ff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="4" y="-5" width="26" height="10" fill="#ff9a3c"/></g>
    <circle r="22" fill="#e8672a" stroke="${O}" stroke-width="4"/><circle r="10" fill="#ffc78a" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('goutte.png', 'Waterdrop Character', 'Benjamin_Adams', '349815', 'Mascotte : page du chapitre, mini-jeux, écrans de fin'),
    credit('chimiste.png', 'Young Female Scientist', 'GDJ', '302259', 'Scène du chapitre, la réglette à unités'),
    credit('professeur.png', 'Science Professor', 'oksmith', '312420', 'Carte du carnet de cours, la presse à prismes'),
    credit('fiole.png', 'Full Kawaii Erlenmeyer Flask', 'mvolz', '272997', 'Scène du chapitre, ça déborde ?'),
    credit('pichet.png', 'measuring cup - coloured', 'frankes', '215398', 'Carnet de cours, ça déborde ?'),
    credit('lunettes.png', 'Safety Goggles', 'Viscious-Speed', '196256', 'Le cristal sur mesure'),
    credit('erlenmeyer.png', 'Flask', 'Scout', '192916', 'Scène du chapitre, ça déborde ?'),
    credit('bullage.png', 'Bubbling erlenmeyer', 'olagosta', '28398', 'Scène du chapitre'),
    credit('tube.png', 'Kawaii test tube', 'mvolz', '273002', 'Jusqu’où monte le liquide ?'),
    credit('portoir.png', 'Test tube rack', 'CLau', '307189', 'Scène du chapitre'),
    credit('ballon.png', 'distilling flask with sidearm and stopper', 'johnpwarren', '17899', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.labo = ART;
})(window.MJ);
