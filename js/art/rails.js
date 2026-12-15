/* Univers « Chemin de fer » (6e · chapitre 4 Droites parallèles et perpendiculaires).
   Les rails sont parallèles, les traverses leur sont perpendiculaires, les aiguillages font des droites sécantes.
   Palette : ciel bleu, prairie verte, ballast gris, locomotive orange. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#24324a'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0), rangées dans img/rails/. */
  const IMG = 'img/rails/';
  ART.img = {
    train: IMG + 'train-jouet.png',
    gare: IMG + 'gare.png',
    equerre: IMG + 'equerre.png'
  };
  ART.img.carnet = ART.img.equerre;   // image du carnet de cours
  ART.img.guide = ART.img.gare;       // image à droite de la carte du carnet
  ART.mascot = ART.img.train;
  ART.mascotAlt = 'Le petit train, mascotte du chapitre';

  /* Morceau de voie droite : deux rails parallèles et des traverses perpendiculaires */
  const voie = (x1, x2, y, pas = 26) => {
    let t = '';
    for (let x = x1 + 6; x < x2; x += pas) t += `<rect x="${x}" y="${y - 16}" width="12" height="32" rx="2" fill="#8a5a2b" stroke="${O}" stroke-width="2"/>`;
    return `<g>${t}<path d="M${x1} ${y - 9} H${x2} M${x1} ${y + 9} H${x2}" stroke="${O}" stroke-width="6"/><path d="M${x1} ${y - 9} H${x2} M${x1} ${y + 9} H${x2}" stroke="#c9d3df" stroke-width="2.5"/></g>`;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un petit train roule sur des rails parallèles à travers la campagne">
    <defs>
      <linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc3f2"/><stop offset="1" stop-color="#c9efff"/></linearGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#rSky)"/>
    <g class="r-sun"><circle cx="1110" cy="72" r="42" fill="#ffd84a"/><circle cx="1110" cy="72" r="58" fill="#ffd84a" opacity=".25"/></g>
    <g class="r-cloud" fill="#fff" opacity=".95">
      <g><ellipse cx="300" cy="70" rx="60" ry="20"/><ellipse cx="275" cy="58" rx="30" ry="22"/><ellipse cx="325" cy="54" rx="32" ry="24"/></g>
      <g transform="translate(420 20)"><ellipse cx="300" cy="70" rx="46" ry="15"/><ellipse cx="282" cy="60" rx="24" ry="17"/></g>
    </g>
    <path d="M0 250 Q 180 150 380 230 T 760 210 T 1200 220 V 420 H 0 Z" fill="#8fd16a" stroke="${O}" stroke-width="4"/>
    <path d="M0 290 Q 260 230 560 285 T 1200 270 V 420 H 0 Z" fill="#6bbf4e"/>
    <!-- poteaux télégraphiques : parallèles entre eux, perpendiculaires au sol -->
    <g stroke="${O}" stroke-width="5" stroke-linecap="round">
      <path d="M120 300 V 200 M100 214 H140"/><path d="M420 300 V 196 M400 210 H440"/><path d="M720 300 V 200 M700 214 H740"/>
    </g>
    <path d="M120 206 Q 270 236 420 202 Q 570 236 720 206" fill="none" stroke="${O}" stroke-width="2"/>
    <image href="${ART.img.gare}" x="860" y="168" width="290" height="126"/>
    <!-- ballast et voie -->
    <rect x="0" y="300" width="1200" height="60" fill="#b9b2a5" stroke="${O}" stroke-width="4"/>
    ${voie(0, 1200, 330)}
    <!-- le train qui roule -->
    <g class="r-train"><image href="${ART.img.train}" x="0" y="196" width="150" height="149"/></g>
    <rect x="0" y="360" width="1200" height="60" fill="#5aa845"/>
    <!-- signal : un mât perpendiculaire au sol -->
    <g transform="translate(60 360)">
      <path d="M0 0 V -96" stroke="${O}" stroke-width="7"/>
      <rect x="-16" y="-150" width="32" height="60" rx="10" fill="#2b2f3a" stroke="${O}" stroke-width="4"/>
      <circle cx="0" cy="-134" r="9" fill="#ff5b4a"/><circle cx="0" cy="-106" r="9" fill="#45d06b" class="r-feu"/>
    </g>
  </svg>`;

  /* Icône du chapitre : deux rails et des traverses */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#8fd16a" stroke="${O}" stroke-width="4"/>
    ${[22, 40, 58, 76].map(y => `<rect x="22" y="${y - 5}" width="56" height="10" rx="2" fill="#8a5a2b" stroke="${O}" stroke-width="2"/>`).join('')}
    <path d="M36 10 V90 M64 10 V90" stroke="${O}" stroke-width="7"/><path d="M36 10 V90 M64 10 V90" stroke="#c9d3df" stroke-width="3"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un billet de train portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M10 26 h80 v14 a8 8 0 0 0 0 20 v14 h-80 v-14 a8 8 0 0 0 0 -20 z" fill="#fff4d6" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 28 v44" stroke="${O}" stroke-width="2.5" stroke-dasharray="4 4"/>
      <text x="60" y="61" font-family="Baloo 2" font-weight="800" font-size="${String(num).length > 2 ? 24 : 30}" text-anchor="middle" fill="#e8590c">${num}</text>
      <path d="M16 40 h8 M16 50 h8 M16 60 h8" stroke="#e8590c" stroke-width="3"/>
    </svg>`,
    /* Deux dominos : une notation et une figure */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="8" y="34" width="54" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        <text x="21" y="56" font-family="Baloo 2" font-weight="800" font-size="17" text-anchor="middle" fill="#1d6fa3">⊥</text>
        <path d="M40 58 L58 40 M42 42 L58 58" stroke="#e8590c" stroke-width="3"/></g>
      <g transform="rotate(10 68 50)"><rect x="42" y="38" width="54" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        <text x="55" y="59" font-family="Baloo 2" font-weight="800" font-size="15" text-anchor="middle" fill="#1d6fa3">//</text>
        <path d="M74 60 L92 46 M74 52 L88 41" stroke="#e8590c" stroke-width="3"/></g>
    </svg>`,
    /* Tri dans les wagons */
    tri: () => `<svg viewBox="0 0 100 100">
      <rect x="10" y="40" width="80" height="34" rx="6" fill="#e8590c" stroke="${O}" stroke-width="4"/>
      <path d="M22 30 L40 50 M34 30 L52 50" stroke="#1d6fa3" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 24 V52 M52 38 H78" stroke="#2c7a4b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="28" cy="80" r="9" fill="#2b2f3a" stroke="${O}" stroke-width="3"/><circle cx="72" cy="80" r="9" fill="#2b2f3a" stroke="${O}" stroke-width="3"/>
    </svg>`,
    bientot: () => `<img src="${ART.img.train}" alt="">`,
    /* Aiguillage : une voie qui se sépare en trois */
    aiguilleur: () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="16" fill="#8fd16a" stroke="${O}" stroke-width="4"/>
      <path d="M8 60 H40 M40 60 L92 20 M40 60 H92 M40 60 L80 92" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M8 60 H40 M40 60 L92 20 M40 60 H92 M40 60 L80 92" stroke="#c9d3df" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="60" r="7" fill="#ffd43b" stroke="${O}" stroke-width="3"/><rect x="10" y="48" width="22" height="16" rx="4" fill="#e8590c" stroke="${O}" stroke-width="3"/></svg>`,
    /* Équerre posée sur une voie */
    poserails: () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="16" fill="#e9f5d9" stroke="${O}" stroke-width="4"/>
      <path d="M8 74 H92" stroke="${O}" stroke-width="6"/><path d="M30 74 V10" stroke="#e8590c" stroke-width="4" stroke-dasharray="6 4"/>
      <path d="M30 74 L84 74 L30 24 Z" fill="rgba(170,150,240,.75)" stroke="#7048e8" stroke-width="3"/><path d="M30 64 h10 v10" fill="none" stroke="${O}" stroke-width="2.5"/></svg>`,
    /* Un train de déductions */
    deductions: () => `<svg viewBox="0 0 100 100"><rect x="4" y="30" width="28" height="30" rx="5" fill="#e8590c" stroke="${O}" stroke-width="3"/>
      <rect x="36" y="34" width="28" height="26" rx="4" fill="#fff4d6" stroke="${O}" stroke-width="3"/><text x="50" y="54" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="18" fill="#1d6fa3">⊥</text>
      <rect x="68" y="34" width="28" height="26" rx="4" fill="#fff4d6" stroke="${O}" stroke-width="3"/><text x="82" y="53" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#d6336c">//</text>
      ${[16, 44, 56, 76, 88].map(x => `<circle cx="${x}" cy="66" r="6" fill="#2b2f3a" stroke="${O}" stroke-width="2"/>`).join('')}<path d="M2 74 H98" stroke="${O}" stroke-width="4"/></svg>`,
    /* Un billet tamponné */
    controleur: () => `<svg viewBox="0 0 100 100"><g transform="rotate(-8 50 50)"><rect x="10" y="22" width="80" height="56" rx="6" fill="#fff4d6" stroke="${O}" stroke-width="4"/>
      <path d="M22 66 L58 32 M24 36 L60 70" stroke="#1d6fa3" stroke-width="3"/></g>
      <circle cx="70" cy="62" r="20" fill="none" stroke="#2c7a4b" stroke-width="5" opacity=".85"/><text x="70" y="70" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#2c7a4b">✔</text></svg>`,
    /* Fenêtre de train avec un angle droit */
    angles: () => `<svg viewBox="0 0 100 100"><rect x="4" y="14" width="92" height="66" rx="12" fill="#e8590c" stroke="${O}" stroke-width="4"/>
      <rect x="16" y="24" width="68" height="46" rx="8" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M26 62 L74 32 M38 30 L62 66" stroke="#d6336c" stroke-width="3"/>
      <circle cx="28" cy="88" r="7" fill="#2b2f3a"/><circle cx="72" cy="88" r="7" fill="#2b2f3a"/></svg>`,
    /* Plan sur quadrillage */
    plangare: () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="12" fill="#fff" stroke="${O}" stroke-width="4"/>
      <path d="M24 4 V96 M44 4 V96 M64 4 V96 M84 4 V96 M4 24 H96 M4 44 H96 M4 64 H96 M4 84 H96" stroke="#a9c7e8" stroke-width="2"/>
      <path d="M4 84 L96 38 M4 44 L84 4" stroke="#24324a" stroke-width="4"/><path d="M44 4 L84 84" stroke="#d6336c" stroke-width="4"/>
      <rect x="56" y="48" width="16" height="16" rx="3" fill="#ffd43b" stroke="${O}" stroke-width="2.5"/></svg>`,
    /* Panneau de chantier portant une notation */
    panneaux: () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="16" fill="#e9f5d9" stroke="${O}" stroke-width="4"/>
      <path d="M50 56 V92" stroke="#8a5a2b" stroke-width="7"/>
      <rect x="10" y="16" width="80" height="42" rx="8" fill="#ffd43b" stroke="${O}" stroke-width="4"/>
      <text x="50" y="47" font-family="Baloo 2" font-weight="800" font-size="27" text-anchor="middle" fill="${O}">[AB)</text>
      <path d="M8 84 H92" stroke="${O}" stroke-width="5"/><path d="M8 84 H92" stroke="#c9d3df" stroke-width="2"/></svg>`,
    /* Plaque tournante avec sa locomotive */
    plaque: () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="16" fill="#e9f5d9" stroke="${O}" stroke-width="4"/>
      <path d="M4 22 L96 22" stroke="#e03131" stroke-width="6"/>
      <circle cx="50" cy="60" r="32" fill="#cdbb94" stroke="${O}" stroke-width="4"/>
      <path d="M50 30 V90" stroke="${O}" stroke-width="8"/><path d="M50 30 V90" stroke="#ffd43b" stroke-width="3"/>
      <g transform="translate(50 60) rotate(-90) scale(.75)">${window.MJ.Rails.LOCO}</g>
      <path d="M72 18 a12 12 0 1 1 -2 14" fill="none" stroke="#1c7ed6" stroke-width="4" stroke-linecap="round"/><path d="M66 30 l6 4 l2 -7" fill="none" stroke="#1c7ed6" stroke-width="4" stroke-linecap="round"/></svg>`
  };

  /* Wagon (pour le jeu de tri), avec sa plaque */
  ART.chest = label => `<div class="r-wagon" aria-hidden="true">
    <svg viewBox="0 0 200 120"><rect x="10" y="14" width="180" height="76" rx="10" fill="#e8590c" stroke="${O}" stroke-width="5"/>
      <rect x="22" y="26" width="156" height="52" rx="6" fill="#ffb37a" stroke="${O}" stroke-width="3"/>
      <circle cx="50" cy="100" r="14" fill="#2b2f3a" stroke="${O}" stroke-width="4"/><circle cx="150" cy="100" r="14" fill="#2b2f3a" stroke="${O}" stroke-width="4"/>
      <path d="M0 52 h10 M190 52 h10" stroke="${O}" stroke-width="5"/></svg>
    <span class="r-plaque">${label}</span></div>`;

  ART.credits = [
    { fichier: 'train-jouet.png', titre: 'Toy Train', auteur: 'JayNick', site: 'Openclipart', url: 'https://openclipart.org/detail/285573/toy-train', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre, train de la scène et écrans de fin (moitié gauche de l’image)' },
    { fichier: 'gare.png', titre: 'train station', auteur: 'cprostire', site: 'Openclipart', url: 'https://openclipart.org/detail/154549/train-station', licence: 'CC0 1.0 (domaine public)', usage: 'Gare de la page du chapitre et de la carte du carnet' },
    { fichier: 'equerre.png', titre: '45 set square', auteur: 'kevie', site: 'Openclipart', url: 'https://openclipart.org/detail/127387/45-set-square', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de cours' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.rails = ART;
})(window.MJ);
