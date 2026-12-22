/* Univers « Le Labo des identités » (3e · chapitre 14 Identités remarquables).
   Un laboratoire de chimie : on dose les expressions, on sépare a² − b² en deux facteurs,
   on contrôle les étiquettes des flacons et on lit les solutions d'une équation sur un thermomètre.
   Palette : vert acide, violet, jaune, blanc carrelage. Contours violet foncé épais. */
(function (MJ) {
  const O = '#2a2150'; // couleur des contours (violet foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/chimie/. */
  const IMG = 'img/chimie/';
  ART.img = {
    chimiste: IMG + 'chimiste.png',
    chimiste2: IMG + 'chimiste-blonde.png',
    savant: IMG + 'savant.png',
    flacon: IMG + 'flacon-vert.png',
    fiole: IMG + 'fiole-jaune.png',
    becher: IMG + 'becher.png',
    portoir: IMG + 'portoir.png',
    eprouvette: IMG + 'eprouvette.png',
    microscope: IMG + 'microscope.png',
    atome: IMG + 'atome.png',
    molecule: IMG + 'molecule.png',
    bec: IMG + 'bec-bunsen.png'
  };
  ART.img.carnet = ART.img.flacon;       // image du carnet de cours
  ART.img.guide = ART.img.savant;        // image à droite de la carte du carnet
  ART.mascot = ART.img.chimiste;
  ART.mascotAlt = 'La jeune chimiste aux lunettes de protection, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const v = l => `<tspan class="oc-var-svg">${l}</tspan>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Fiole conique : (x, y) = milieu du fond, h = hauteur, niveau de liquide de 0 à 1 */
  const fiole = (x, y, h, c, niveau = .55) => {
    const L = h * .42, col = h * .13, epaule = y - h * .62, haut = y - h, n = y - h * .62 * niveau, l = L - (L - col) * niveau;
    return `<path d="M${x - l} ${n} L${x + l} ${n} L${x + L} ${y} L${x - L} ${y} Z" fill="${c}"/>
      <path d="M${x - col} ${haut} V${epaule} L${x - L} ${y} H${x + L} L${x + col} ${epaule} V${haut}" fill="#ffffff66" stroke="${O}" stroke-width="${Math.max(2.5, h / 28)}" stroke-linejoin="round"/>
      <path d="M${x - col - 4} ${haut} H${x + col + 4}" stroke="${O}" stroke-width="${Math.max(3, h / 22)}" stroke-linecap="round"/>`;
  };
  const bulles = (x, y, n, c = '#fff') => Array.from({ length: n }, (_, i) => `<circle class="lab-bulle" style="animation-delay:${-i * .9}s" cx="${x + (i % 3) * 9 - 9}" cy="${y}" r="${4 + i % 3 * 2}" fill="${c}" stroke="${O}" stroke-width="2"/>`).join('');
  const carrelage = (w, h, pas) => {
    let s = '';
    for (let i = pas; i < w; i += pas) s += `M${i} 0 V${h} `;
    for (let i = pas; i < h; i += pas) s += `M0 ${i} H${w} `;
    return `<path d="${s}" stroke="#cfe8bb" stroke-width="2"/>`;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un laboratoire de chimie : une paillasse avec des fioles, un bec Bunsen, un microscope et un portoir ; un tableau montre (a + b)² = a² + 2ab + b²">
    <rect width="1200" height="420" fill="#eefbe3"/>${carrelage(1200, 320, 60)}
    <!-- étagère -->
    <g><rect x="20" y="196" width="330" height="14" rx="5" fill="#b58be8" stroke="${O}" stroke-width="4"/>
      ${fiole(70, 196, 92, '#ff8fb8')}${fiole(150, 196, 74, '#ffd23f', .7)}${fiole(228, 196, 98, '#7ad0f0', .4)}${fiole(306, 196, 78, '#a4dc3c', .65)}</g>
    <!-- tableau des identités, avec le carré découpé -->
    <g transform="translate(545 22)">
      <rect width="430" height="178" rx="14" fill="${O}" stroke="#b58be8" stroke-width="8"/>
      <g stroke="#fff" stroke-width="3"><rect x="24" y="26" width="84" height="84" fill="#7b4bd6"/><rect x="108" y="26" width="44" height="84" fill="#5a9e12"/><rect x="24" y="110" width="84" height="44" fill="#5a9e12"/><rect x="108" y="110" width="44" height="44" fill="#e0457b"/></g>
      ${txt(66, 76, v('a') + '²', 26, '#fff')}${txt(130, 76, v('ab'), 20, '#fff')}${txt(66, 140, v('ab'), 20, '#fff')}${txt(130, 140, v('b') + '²', 20, '#fff')}
      ${txt(292, 66, `(${v('a')} + ${v('b')})²`, 34, '#ffd23f')}
      ${txt(292, 108, `= ${v('a')}² + 2${v('ab')} + ${v('b')}²`, 27, '#fff')}
      ${txt(292, 150, `${v('a')}² − ${v('b')}² = (${v('a')} + ${v('b')})(${v('a')} − ${v('b')})`, 21, '#c9f27a')}
    </g>
    <image href="${ART.img.atome}" x="1000" y="24" width="96" height="85" class="lab-tourne"/>
    <image href="${ART.img.molecule}" x="1104" y="84" width="76" height="84" class="lab-flotte"/>
    <!-- paillasse -->
    <rect y="330" width="1200" height="90" fill="#fff" stroke="${O}" stroke-width="5"/><rect y="352" width="1200" height="68" fill="#7b4bd6"/>
    ${[200, 500, 800, 1100].map(x => `<rect x="${x - 60}" y="372" width="120" height="48" rx="8" fill="#9a70e6" stroke="${O}" stroke-width="4"/><circle cx="${x}" cy="392" r="6" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`).join('')}
    <image href="${ART.img.microscope}" x="300" y="222" width="100" height="112"/>
    <image href="${ART.img.portoir}" x="538" y="222" width="120" height="115"/>
    <image href="${ART.img.bec}" x="676" y="216" width="84" height="120"/>
    <g>${bulles(824, 244, 5, '#c9f27a')}<image href="${ART.img.becher}" x="778" y="214" width="92" height="122"/></g>
    <g>${bulles(925, 226, 4, '#ffe58a')}<image href="${ART.img.fiole}" x="884" y="212" width="82" height="124"/></g>
    <image href="${ART.img.flacon}" x="430" y="208" width="66" height="127"/>
  </svg>`;

  /* Icône du chapitre : (a + b)² dans une fiole */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#eefbe3" stroke="${O}" stroke-width="4"/>
    ${fiole(50, 86, 74, '#a4dc3c', .85)}${txt(50, 78, `(${v('a')}+${v('b')})²`, 17)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un ballon de chimie avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M40 8 V34 A32 32 0 1 0 60 34 V8" fill="#fff" stroke="${O}" stroke-width="4"/>
      <path d="M19 58 A31 31 0 0 0 81 58 Z" fill="#a4dc3c" stroke="${O}" stroke-width="3"/>
      <path d="M34 8 H66" stroke="${O}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="50" cy="63" r="18" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 70, num, String(num).length > 2 ? 16 : 21)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="22" width="68" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 24 v26" stroke="${O}" stroke-width="3"/>
        ${txt(21, 41, '(x+3)²', 10, '#7b4bd6')}${txt(55, 41, 'x²−9', 10, '#43800d')}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="54" width="68" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 56 v26" stroke="${O}" stroke-width="3"/>
        ${txt(45, 73, 'x²−3²', 10, '#43800d')}${txt(79, 73, '99²', 12, '#7b4bd6')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#eefbe3')}
      ${fiole(23, 82, 46, '#a4dc3c')}${fiole(50, 82, 46, '#ff8fb8')}${fiole(77, 82, 46, '#ffd23f')}
      <path d="M50 10 v16 m-7 -7 l7 8 l7 -8" stroke="#7b4bd6" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#e9ddff')}
      <circle cx="34" cy="34" r="17" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="68" cy="28" r="13" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="62" cy="58" r="9" fill="#fff" stroke="${O}" stroke-width="3"/>
      ${txt(34, 39, 'x²−4', 12)}${txt(68, 33, '2ab', 11)}<path d="M12 74 H88 V84 Q88 90 82 90 H18 Q12 90 12 84 Z" fill="#a4dc3c" stroke="${O}" stroke-width="3"/></svg>`,
    /* Le dosage exact : une goutte qui tombe dans la fiole */
    labdosage: () => `<svg viewBox="0 0 100 100">${fond('#eefbe3')}
      <path d="M44 8 h12 v22 l-6 8 l-6 -8 z" fill="#ffd23f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      ${fiole(50, 90, 46, '#7b4bd6', .6)}${txt(80, 40, '+ ?', 18, '#e0457b')}${txt(20, 40, 'x²', 18)}</svg>`,
    /* Le calcul éclair */
    labeclair: () => `<svg viewBox="0 0 100 100">${fond('#fff3c2')}
      <path d="M60 8 L28 52 H48 L38 92 L76 42 H54 Z" fill="#ffd23f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(24, 32, '99²', 18, '#7b4bd6')}${txt(76, 84, '=?', 20, '#e0457b')}</svg>`,
    /* Le séparateur : une fiole vers deux tubes */
    labseparateur: () => `<svg viewBox="0 0 100 100">${fond('#e9ddff')}
      <circle cx="50" cy="28" r="17" fill="#a4dc3c" stroke="${O}" stroke-width="4"/>${txt(50, 33, 'a²−b²', 11)}
      <path d="M42 44 Q38 54 26 56 M58 44 Q62 54 74 56" stroke="${O}" stroke-width="5" fill="none"/>
      <rect x="9" y="56" width="38" height="30" rx="8" fill="#ff8fb8" stroke="${O}" stroke-width="3"/><rect x="53" y="56" width="38" height="30" rx="8" fill="#ffd23f" stroke="${O}" stroke-width="3"/>
      ${txt(28, 76, 'a+b', 14)}${txt(72, 76, 'a−b', 14)}</svg>`,
    /* Le contrôle des étiquettes */
    labetiquettes: () => `<svg viewBox="0 0 100 100">${fond('#eefbe3')}
      <path d="M38 12 h24 v14 q16 6 16 22 v36 q0 6 -6 6 h-44 q-6 0 -6 -6 v-36 q0 -16 16 -22 z" fill="#ff8fb8" stroke="${O}" stroke-width="4"/>
      <rect x="22" y="48" width="56" height="26" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M29 61 l6 7 l10 -13" stroke="#43800d" stroke-width="5" fill="none"/><path d="M57 55 l12 12 m0 -12 l-12 12" stroke="#c2255c" stroke-width="5"/></svg>`,
    /* Le thermomètre à solutions */
    labthermo: () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      <rect x="12" y="44" width="76" height="16" rx="8" fill="#e9ddff" stroke="${O}" stroke-width="4"/>
      <path d="${[24, 37, 50, 63, 76].map(x => `M${x} 60 v9`).join(' ')}" stroke="${O}" stroke-width="3"/>
      <circle cx="24" cy="52" r="8" fill="#e0457b" stroke="${O}" stroke-width="3"/><circle cx="76" cy="52" r="8" fill="#e0457b" stroke="${O}" stroke-width="3"/>
      ${txt(24, 84, '−5', 14)}${txt(50, 84, '0', 14)}${txt(76, 84, '5', 14)}${txt(50, 30, 'x² = 25', 17, '#7b4bd6')}</svg>`
  };

  /* Fiole seule, pour les mini-jeux (couleur, niveau de 0 à 1) */
  ART.fiole = (c = '#a4dc3c', niveau = .55, bulle = false) => `<svg viewBox="0 0 120 150" class="lab-fiole" aria-hidden="true">${fiole(60, 142, 118, c, niveau)}${bulle ? bulles(60, 22, 5, c) : ''}</svg>`;
  /* Flacon à étiquette, vide au centre : le texte est posé par-dessus en HTML */
  ART.bocal = (c = '#ff8fb8') => `<svg viewBox="0 0 360 230" class="lab-bocal" aria-hidden="true">
    <rect x="130" y="6" width="100" height="26" rx="8" fill="#b58be8" stroke="${O}" stroke-width="5"/>
    <path d="M142 32 V54 Q18 62 18 104 V200 Q18 222 42 222 H318 Q342 222 342 200 V104 Q342 62 218 54 V32 Z" fill="#fff" stroke="${O}" stroke-width="5"/>
    <path d="M21 92 Q100 78 180 92 T339 92 V200 Q339 219 318 219 H42 Q21 219 21 200 Z" fill="${c}"/>
    <rect x="34" y="104" width="292" height="84" rx="8" fill="#fffdf2" stroke="${O}" stroke-width="4"/></svg>`;

  /* Flacon du jeu de tri, avec son étiquette */
  ART.chest = label => `<div class="lab-flacon" aria-hidden="true">
    <svg viewBox="0 0 200 150">
      <rect x="74" y="6" width="52" height="16" rx="5" fill="#b58be8" stroke="${O}" stroke-width="4"/>
      <path d="M82 22 V44 L16 128 Q10 142 26 142 H174 Q190 142 184 128 L118 44 V22" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 86 H148 L180 129 Q184 138 174 138 H26 Q16 138 20 129 Z" fill="#a4dc3c"/>
      <circle cx="80" cy="74" r="5" fill="#a4dc3c"/><circle cx="112" cy="62" r="4" fill="#a4dc3c"/>
    </svg>
    <span class="lab-etiq">${label}</span></div>`;

  /* Décor du jeu de bulles : l'intérieur d'un grand bécher */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#f6fdf0"/>${carrelage(800, 440, 50)}
    <path d="M40 60 V440 Q40 480 80 480 H720 Q760 480 760 440 V60" fill="#d9f5a666" stroke="#7b4bd6" stroke-width="8"/>
    <path d="M40 150 Q220 132 400 150 T760 150 V440 Q760 476 720 476 H80 Q40 476 40 440 Z" fill="#c9f27a88"/>
    <path d="${[200, 260, 320, 380].map(y => `M44 ${y} h40`).join(' ')}" stroke="#7b4bd6" stroke-width="5"/>
  </svg>`;

  /* La pipette qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M0 -10 H34 L54 -3 V3 L34 10 H0 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="4" y="-5" width="28" height="10" fill="#e0457b"/></g>
    <circle r="22" fill="#7b4bd6" stroke="${O}" stroke-width="4"/><circle r="11" fill="#ffd23f" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('chimiste.png', 'Science Girl 2', 'Scout', '278580', 'Mascotte : page du chapitre, écrans de fin'),
    credit('chimiste-blonde.png', 'Science Girl', 'Scout', '192588', 'Le contrôle des étiquettes'),
    credit('savant.png', 'Mad Scientist', 'Eva_M1', '190942', 'Carte du carnet de cours, le calcul éclair'),
    credit('flacon-vert.png', 'Green Science Bottle', 'j4p4n', '282586', 'Scène du chapitre, carnet de cours'),
    credit('fiole-jaune.png', 'Chemistry', 'lacompanyiaelectrica', '240733', 'Scène du chapitre'),
    credit('becher.png', 'Science Beaker - Green', 'j4p4n', '307196', 'Scène du chapitre'),
    credit('portoir.png', 'Test Tubes', 'JaggyGT', '26490', 'Scène du chapitre'),
    credit('eprouvette.png', 'Kawaii test tube with liquid', 'mvolz', '273013', 'Le thermomètre à solutions'),
    credit('microscope.png', 'Microscope', 'josemiguels', '278682', 'Scène du chapitre'),
    credit('atome.png', 'Atom Orange', 'Scout', '192914', 'Scène du chapitre'),
    credit('molecule.png', 'Molecule', 'Scout', '192917', 'Scène du chapitre'),
    credit('bec-bunsen.png', 'Bunsen burner', 'gsagri04', '128497', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.chimie = ART;
})(window.MJ);
