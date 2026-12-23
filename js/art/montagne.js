/* Univers « La station des Trois Pentes » (3e · chapitre 6 Trigonométrie).
   Une station de ski : trois sommets enneigés, des pistes en pente (des triangles rectangles !), un téléphérique,
   un télésiège, un chalet, des sapins, des skieurs. Palette : bleu glacier, blanc neige, rouge piste, vert sapin.
   Contours bleu nuit épais. */
(function (MJ) {
  const O = '#1d3557'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/montagne/. */
  const IMG = 'img/montagne/';
  ART.img = {
    snowboardeuse: IMG + 'snowboardeuse.png',
    skieuse: IMG + 'skieuse.png',
    skieur: IMG + 'skieur.png',
    bonhomme: IMG + 'bonhomme-neige.png',
    saintBernard: IMG + 'saint-bernard.png',
    marmotte: IMG + 'marmotte.png',
    luge: IMG + 'luge.png',
    sapin: IMG + 'sapin.png',
    cerfVolant: IMG + 'cerf-volant.png',
    echelle: IMG + 'echelle.png',
    chalet: IMG + 'chalet.png'
  };
  ART.img.carnet = ART.img.bonhomme;      // image du carnet de cours
  ART.img.guide = ART.img.skieuse;        // image à droite de la carte du carnet
  ART.mascot = ART.img.snowboardeuse;
  ART.mascotAlt = 'Lila la snowboardeuse, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Un sommet enneigé */
  const sommet = (x, y, w, h, c = '#7fa7c9') => {
    const n = h * .32;
    return `<path d="M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y} Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M${x - w / 2 * n / h} ${y - h + n} L${x} ${y - h} L${x + w / 2 * n / h} ${y - h + n} L${x + w * .06} ${y - h + n * .75} L${x - w * .02} ${y - h + n * 1.05} L${x - w * .09} ${y - h + n * .8} Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une station de ski : trois sommets enneigés, une piste en forme de triangle rectangle avec son angle, un téléphérique, un chalet, des sapins et des skieurs">
    <defs><linearGradient id="trCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6fe"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#trCiel)"/>
    <circle cx="1090" cy="70" r="40" fill="#ffd84a" stroke="${O}" stroke-width="4" class="tr-soleil"/>
    <g class="tr-nuages" fill="#fff" opacity=".95"><ellipse cx="170" cy="60" rx="64" ry="18"/><ellipse cx="210" cy="46" rx="38" ry="20"/><ellipse cx="820" cy="54" rx="66" ry="18"/><ellipse cx="866" cy="42" rx="36" ry="18"/></g>
    <!-- les trois sommets -->
    ${sommet(330, 330, 520, 290, '#8fb3d4')}
    ${sommet(640, 330, 560, 330, '#7fa7c9')}
    ${sommet(960, 330, 520, 260, '#9bbddb')}
    <!-- la piste : un triangle rectangle, son angle et ses côtés -->
    <path d="M300 300 L560 300 L560 120 Z" fill="#ffffffdd" stroke="#e63946" stroke-width="5" stroke-linejoin="round" stroke-dasharray="14 8"/>
    <path d="M545 300 V285 H560" fill="none" stroke="${O}" stroke-width="3"/>
    <path d="M370 300 A70 70 0 0 0 357.6 260.2" fill="none" stroke="#e63946" stroke-width="5"/>
    <text x="384" y="292" font-family="STIX Two Text, serif" font-style="italic" font-weight="700" font-size="28" fill="#e63946">α</text>
    <!-- téléphérique -->
    <path d="M700 330 L1110 110" stroke="${O}" stroke-width="3"/>
    <g class="tr-cabine"><path d="M905 220 v22" stroke="${O}" stroke-width="3"/><rect x="885" y="240" width="42" height="34" rx="7" fill="#e63946" stroke="${O}" stroke-width="4"/><rect x="892" y="246" width="12" height="11" fill="#bfe6ff"/><rect x="908" y="246" width="12" height="11" fill="#bfe6ff"/></g>
    <rect x="1096" y="98" width="30" height="22" fill="#fff" stroke="${O}" stroke-width="4"/>
    <!-- neige au premier plan -->
    <path d="M0 330 Q300 300 600 335 T1200 320 V420 H0 Z" fill="#f4fbff" stroke="${O}" stroke-width="5"/>
    <g class="tr-flocons" fill="#fff" stroke="#9bbddb" stroke-width="1.5">${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 97) % 1200}" cy="${(i * 53) % 300}" r="${3 + (i % 3)}"/>`).join('')}</g>
    <image href="${ART.img.chalet}" x="730" y="266" width="160" height="86"/>
    <image href="${ART.img.sapin}" x="250" y="270" width="52" height="104" class="tr-sapin"/>
    <image href="${ART.img.sapin}" x="900" y="262" width="58" height="114" class="tr-sapin tr-s2"/>
    <image href="${ART.img.sapin}" x="1140" y="290" width="44" height="88" class="tr-sapin"/>
    <image href="${ART.img.skieur}" x="600" y="300" width="110" height="102" class="tr-skieur"/>
    <image href="${ART.img.bonhomme}" x="470" y="318" width="84" height="88"/>
    <image href="${ART.img.marmotte}" x="330" y="352" width="46" height="60" class="tr-marmotte"/>
  </svg>`;

  /* Icône du chapitre : une piste en triangle rectangle et son angle */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#e3f4ff" stroke="${O}" stroke-width="4"/>
    <path d="M16 76 L84 76 L84 22 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M76 76 V68 H84" fill="none" stroke="${O}" stroke-width="2.5"/>
    <path d="M36 76 A20 20 0 0 0 33.5 63" fill="none" stroke="#e63946" stroke-width="4"/>
    ${txt(48, 92, 'cos', 13, '#e63946')}
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'tr-remonte': () => `<svg viewBox="0 0 100 100">${fond('#d9f0ff')}<path d="M12 84 H88 V28 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M88 84 h-10 v-10 h10" fill="none" stroke="${O}" stroke-width="2.5"/><path d="M12 84 L88 28" stroke="#d6336c" stroke-width="6" stroke-linecap="round"/><image href="${ART.img.skieur}" x="26" y="22" width="34" height="38"/></svg>`,
    /* Exercice de cours : un panneau de piste avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M50 56 v38" stroke="${O}" stroke-width="5"/>
      <path d="M50 8 L90 56 L10 56 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 18 L80 52 L20 52 Z" fill="none" stroke="#e63946" stroke-width="4" stroke-linejoin="round"/>
      ${txt(50, 49, num, String(num).length > 2 ? 15 : 20)}
    </svg>`,
    /* Deux dominos : une fraction et un cosinus */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(20, 54, '3/5', 11, '#1d6fa3')}${txt(50, 54, '0,6', 11, '#e63946')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 57, 'cos', 10, '#1d6fa3')}<path d="M74 62 h18 v-16 z" fill="#e3f4ff" stroke="${O}" stroke-width="2"/></g>
    </svg>`,
    /* Tri : trois remontées mécaniques */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e3f4ff')}
      ${[0, 1, 2].map(i => `<path d="M${18 + i * 26} 30 v10" stroke="${O}" stroke-width="2.5"/><rect x="${10 + i * 26}" y="40" width="18" height="16" rx="4" fill="${['#e63946', '#2a9d8f', '#f4a261'][i]}" stroke="${O}" stroke-width="3"/>${txt(19 + i * 26, 76, ['C', 'S', 'T'][i], 16)}`).join('')}
      <path d="M8 30 L92 26" stroke="${O}" stroke-width="3"/></svg>`,
    /* Les boules de neige */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#cfe9ff')}
      <circle cx="34" cy="36" r="16" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="68" cy="30" r="13" fill="#fff" stroke="${O}" stroke-width="3"/>
      ${txt(34, 41, '0,5', 11)}${txt(68, 35, '1', 13)}
      <path d="M8 84 Q50 70 92 84 V92 H8 Z" fill="#fff" stroke="${O}" stroke-width="3"/></svg>`,
    /* Le pisteur : un triangle dont un côté est balisé par un fanion */
    pisteur: () => `<svg viewBox="0 0 100 100">${fond('#e3f4ff')}
      <path d="M16 80 L84 80 L84 26 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M16 80 L84 26" stroke="#e63946" stroke-width="7"/>
      <path d="M46 56 v-30" stroke="${O}" stroke-width="3"/><path d="M46 26 l18 6 l-18 6 z" fill="#e63946" stroke="${O}" stroke-width="2"/></svg>`,
    /* La gare du téléphérique : une cabine et un rapport */
    telepherique: () => `<svg viewBox="0 0 100 100">${fond('#e3f4ff')}
      <path d="M6 30 L94 14" stroke="${O}" stroke-width="3"/><path d="M50 22 v12" stroke="${O}" stroke-width="3"/>
      <rect x="30" y="34" width="40" height="30" rx="6" fill="#e63946" stroke="${O}" stroke-width="4"/>
      <rect x="36" y="40" width="12" height="10" fill="#bfe6ff"/><rect x="52" y="40" width="12" height="10" fill="#bfe6ff"/>
      ${txt(50, 88, 'SOH', 16)}</svg>`,
    /* Le télésiège : un câble qui monte, une hauteur à trouver */
    telesiege: () => `<svg viewBox="0 0 100 100">${fond('#e3f4ff')}
      <path d="M12 82 L86 24 V82 Z" fill="#fff" stroke="${O}" stroke-width="3"/>
      <path d="M86 24 V82" stroke="#e63946" stroke-width="5" stroke-dasharray="6 4"/>
      <path d="M50 54 v10 h-10 v-6" fill="none" stroke="${O}" stroke-width="3"/><rect x="38" y="62" width="16" height="6" fill="#f4a261" stroke="${O}" stroke-width="2"/>
      ${txt(76, 58, 'h', 16, '#e63946')}</svg>`,
    /* Les pentes : un angle à trouver */
    pentes: () => `<svg viewBox="0 0 100 100">${fond('#e3f4ff')}
      <path d="M10 80 L90 80 L90 36 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 80 A26 26 0 0 0 33 69" fill="none" stroke="#e63946" stroke-width="4"/>
      ${txt(48, 74, '?°', 14, '#e63946')}
      <rect x="10" y="12" width="44" height="18" rx="4" fill="#111" stroke="${O}" stroke-width="2"/>${txt(32, 26, 'tan⁻¹', 12, '#fff')}</svg>`,
    /* Le slalom : deux portes */
    slalom: () => `<svg viewBox="0 0 100 100">${fond('#f4fbff')}
      <path d="M26 24 v50 M70 30 v50" stroke="${O}" stroke-width="3"/>
      <path d="M26 24 h18 v16 h-18 z" fill="#2a9d8f" stroke="${O}" stroke-width="2.5"/><path d="M70 30 h18 v16 h-18 z" fill="#e63946" stroke="${O}" stroke-width="2.5"/>
      ${txt(35, 37, 'V', 12, '#fff')}${txt(79, 43, 'F', 12, '#fff')}
      <path d="M20 90 Q50 60 80 88" fill="none" stroke="#9bbddb" stroke-width="4" stroke-dasharray="6 4"/></svg>`
  };

  /* Remontée mécanique (pour le jeu de tri), avec sa pancarte */
  ART.chest = label => `<div class="tr-remontee" aria-hidden="true">
    <svg viewBox="0 0 200 130">
      <path d="M0 22 L200 14" stroke="${O}" stroke-width="4"/>
      <path d="M100 18 v26" stroke="${O}" stroke-width="4"/>
      <rect x="54" y="44" width="92" height="64" rx="12" fill="#e63946" stroke="${O}" stroke-width="5"/>
      <rect x="64" y="54" width="32" height="22" rx="3" fill="#bfe6ff" stroke="${O}" stroke-width="2"/><rect x="104" y="54" width="32" height="22" rx="3" fill="#bfe6ff" stroke="${O}" stroke-width="2"/>
      <ellipse cx="100" cy="122" rx="92" ry="8" fill="#e3f4ff"/>
    </svg>
    <span class="tr-pancarte">${label}</span></div>`;

  /* Décor du jeu de bulles : une pente enneigée */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#cfe9ff"/>
    <path d="M0 260 L180 90 L330 230 L470 60 L640 240 L800 120 V500 H0 Z" fill="#9bbddb" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M150 118 L180 90 L208 116 L190 110 L180 124 Z M440 90 L470 60 L500 88 L480 84 L470 98 Z" fill="#fff" stroke="${O}" stroke-width="3"/>
    <path d="M0 440 Q400 400 800 440 V500 H0 Z" fill="#fff" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Lance-neige (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-11" width="50" height="22" rx="8" fill="#e63946" stroke="${O}" stroke-width="4"/>
      <rect x="40" y="-14" width="12" height="28" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#fff" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#9bbddb"/>
  </svg>`;

  const OC = id => `https://openclipart.org/detail/${id}`;
  ART.credits = [
    { fichier: 'snowboardeuse.png', titre: 'Speaking snowboard girl', auteur: 'ruthirsty', site: 'Openclipart', url: OC(189408), licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'skieuse.png', titre: 'Talking Girl in Warm Sports Clothes', auteur: 'qubodup', site: 'Openclipart', url: OC(189923), licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours, la gare du téléphérique' },
    { fichier: 'skieur.png', titre: 'A man skiing', auteur: 'hotta', site: 'Openclipart', url: OC(321691), licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le slalom' },
    { fichier: 'bonhomme-neige.png', titre: 'Snowman', auteur: 'nicubunu', site: 'Openclipart', url: OC(14866), licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' },
    { fichier: 'saint-bernard.png', titre: 'Dog - Saint Bernard', auteur: 'Juhele', site: 'Openclipart', url: OC(284669), licence: 'CC0 1.0 (domaine public)', usage: 'Le pisteur' },
    { fichier: 'marmotte.png', titre: 'Marmot', auteur: 'AreYouPrepared', site: 'Openclipart', url: OC(355299), licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, les pentes de la station' },
    { fichier: 'luge.png', titre: 'Sledge - coloured', auteur: 'frankes', site: 'Openclipart', url: OC(214321), licence: 'CC0 1.0 (domaine public)', usage: 'Les pentes de la station' },
    { fichier: 'sapin.png', titre: 'Snowy pine tree', auteur: 'mairor', site: 'Openclipart', url: OC(227269), licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le slalom' },
    { fichier: 'cerf-volant.png', titre: 'Kite', auteur: 'j4p4n', site: 'Openclipart', url: OC(19648), licence: 'CC0 1.0 (domaine public)', usage: 'Le télésiège (problème du cerf-volant)' },
    { fichier: 'echelle.png', titre: 'Ladder (flat)', auteur: 'portablejim', site: 'Openclipart', url: OC(18440), licence: 'CC0 1.0 (domaine public)', usage: 'Le télésiège (problème de l’échelle)' },
    { fichier: 'chalet.png', titre: 'Wooden House', auteur: 'NunoPequito', site: 'Openclipart', url: OC(230310), licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.montagne = ART;
})(window.MJ);
