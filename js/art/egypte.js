/* Univers « L’Expédition de Thalès » (3e · chapitre 2 Théorème de Thalès).
   L'Égypte ancienne au temps où Thalès de Milet mesura la grande pyramide avec un simple bâton :
   désert, pyramides et leurs ombres, rayons du soleil parallèles, le Nil, palmiers, chameau, sphinx.
   Palette : sable doré, bleu lapis, turquoise du Nil, rouge terre cuite. Contours brun foncé épais. */
(function (MJ) {
  const O = '#3b2a14';   // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/egypte/. */
  const IMG = 'img/egypte/';
  ART.img = {
    aventuriere: IMG + 'aventuriere.png',
    chameau: IMG + 'chameau.png',
    chameauRigolo: IMG + 'chameau-rigolo.png',
    palmier: IMG + 'palmier.png',
    sphinx: IMG + 'sphinx.png',
    pharaon: IMG + 'pharaon.png',
    scribe: IMG + 'scribe.png',
    pyramides: IMG + 'pyramides.png',
    masque: IMG + 'masque.png'
  };
  ART.img.carnet = ART.img.masque;          // image du carnet de cours
  ART.img.guide = ART.img.chameauRigolo;    // image à droite de la carte du carnet
  ART.mascot = ART.img.aventuriere;
  ART.mascotAlt = 'Une jeune exploratrice au chapeau, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const pyr = (x, base, h, w, c1 = '#f4c96b', c2 = '#d9a441') =>
    `<path d="M${x - w / 2} ${base} L${x} ${base - h} L${x + w / 2} ${base} Z" fill="${c1}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
     <path d="M${x} ${base - h} L${x + w / 2} ${base} L${x + w * .12} ${base} Z" fill="${c2}"/>
     <path d="M${x - w / 2} ${base} L${x} ${base - h} L${x + w / 2} ${base} Z" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;

  /* Grande scène de la page chapitre : Thalès mesure la pyramide avec son bâton */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Le désert d’Égypte : des pyramides, un bâton planté dans le sable et leurs ombres sous des rayons de soleil parallèles, le Nil, des palmiers, un chameau et le sphinx">
    <defs><linearGradient id="egCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset=".55" stop-color="#ffe2a8"/><stop offset="1" stop-color="#fff4d6"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#egCiel)"/>
    <g class="eg-soleil"><circle cx="1090" cy="70" r="44" fill="#ffd43b" stroke="${O}" stroke-width="4"/></g>
    <!-- dunes -->
    <path d="M0 250 Q180 200 380 236 T780 226 T1200 220 V420 H0 Z" fill="#f2d79b" stroke="${O}" stroke-width="4"/>
    <!-- pyramides (le soleil est à droite : les ombres partent vers la gauche) -->
    ${pyr(520, 300, 92, 140, '#f7d58a', '#e0b259')}
    <path d="M403 302 H492" stroke="#b5832f" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    ${pyr(660, 300, 190, 300)}
    <!-- le bâton de Thalès et son ombre -->
    <path d="M868 302 H900" stroke="#b5832f" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <path d="M900 302 V262" stroke="#7a4a1d" stroke-width="7" stroke-linecap="round"/>
    <!-- rayons du soleil parallèles -->
    <g class="eg-rayons" stroke="#f08c00" stroke-width="3" stroke-dasharray="10 8" opacity=".8">
      <path d="M780 14 L423 300"/><path d="M1000 182 L868 288"/><path d="M1050 50 L960 122"/>
    </g>
    <!-- le Nil -->
    <path d="M0 372 Q300 344 600 366 T1200 356 V420 H0 Z" fill="#4cc9c0" stroke="${O}" stroke-width="4"/>
    <path d="M80 392 q30 -8 60 0 M420 396 q30 -8 60 0 M820 388 q30 -8 60 0" stroke="#e6fffb" stroke-width="4" fill="none"/>
    <!-- felouque -->
    <g class="eg-felouque"><path d="M560 380 Q605 400 660 380 Z" fill="#a0522d" stroke="${O}" stroke-width="3"/><path d="M608 380 V308 L652 370 Z" fill="#fff8e7" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></g>
    <!-- images -->
    <image href="${ART.img.sphinx}" x="700" y="262" width="170" height="86"/>
    <image href="${ART.img.palmier}" x="10" y="250" width="96" height="97" class="eg-palme"/>
    <image href="${ART.img.palmier}" x="330" y="226" width="80" height="81" class="eg-palme eg-p2"/>
    <image href="${ART.img.chameau}" x="420" y="250" width="84" height="96" class="eg-chameau"/>
  </svg>`;

  /* Icône du chapitre : une pyramide, un bâton et le rayon de soleil */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#ffe2a8" stroke="${O}" stroke-width="4"/>
    <path d="M14 76 L40 30 L66 76 Z" fill="#f4c96b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M40 30 L88 76" stroke="#f08c00" stroke-width="3" stroke-dasharray="5 3"/>
    <path d="M72 76 V61" stroke="#7a4a1d" stroke-width="5" stroke-linecap="round"/>
    <path d="M10 76 H90" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'th-poutre': () => `<svg viewBox="0 0 100 100">${fond('#cfeaf5')}<path d="M50 14 L92 84 H8 Z" fill="#f4c96b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M29 50 H71" stroke="#8a4b0f" stroke-width="8" stroke-linecap="round"/><path d="M50 58 v14 m-6 -6 l6 7 l6 -7" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
    /* Exercice de cours : une tablette de pierre avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M18 12 h64 q8 0 8 8 v66 h-80 v-66 q0 -8 8 -8 z" fill="#e8d5a8" stroke="${O}" stroke-width="4"/>
      <path d="M20 26 h60 M20 74 h60" stroke="#b08a4a" stroke-width="3"/>
      ${txt(50, 62, num, String(num).length > 2 ? 26 : 34, '#1d5fbf')}
    </svg>`,
    /* Deux dominos : un rapport et sa fraction */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff8e7" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(20, 54, '2/5', 11, '#1d5fbf')}${txt(50, 54, '0,4', 11, '#c2410c')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff8e7" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 57, '4/10', 10, '#1d5fbf')}<path d="M74 62 l10 -16 l10 16 z" fill="#f4c96b" stroke="${O}" stroke-width="2"/></g>
    </svg>`,
    /* Tri : un temple */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a8')}
      <path d="M14 34 h72 l-6 -12 h-60 z" fill="#4cc9c0" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${20 + i * 17}" y="36" width="9" height="40" fill="#f7d58a" stroke="${O}" stroke-width="3"/>`).join('')}
      <rect x="12" y="76" width="76" height="8" fill="#e0b259" stroke="${O}" stroke-width="3"/></svg>`,
    /* Les bulles de l'oasis */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bdeee9')}
      <circle cx="34" cy="36" r="16" fill="#e6fffb" stroke="${O}" stroke-width="3"/><circle cx="68" cy="30" r="13" fill="#e6fffb" stroke="${O}" stroke-width="3"/>
      ${txt(34, 41, '1/3', 12)}${txt(68, 35, '7,5', 11)}
      <ellipse cx="50" cy="82" rx="38" ry="10" fill="#4cc9c0" stroke="${O}" stroke-width="3"/></svg>`,
    /* L'énigme du sphinx : vrai ou faux */
    thsphinx: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a8')}
      <path d="M18 78 V52 q0 -26 22 -30 q22 4 22 30 v26 z" fill="#f4c96b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 46 h28 M30 56 h20" stroke="#1d5fbf" stroke-width="4"/>
      <circle cx="74" cy="34" r="12" fill="#2f9e44" stroke="${O}" stroke-width="3"/>${txt(74, 40, '✓', 15, '#fff')}
      <circle cx="74" cy="66" r="12" fill="#d6336c" stroke="${O}" stroke-width="3"/>${txt(74, 72, '✗', 15, '#fff')}</svg>`,
    /* Le scribe des rapports : un papyrus */
    thscribe: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a8')}
      <rect x="16" y="22" width="68" height="56" fill="#fff4d6" stroke="${O}" stroke-width="3"/>
      <rect x="10" y="18" width="10" height="64" rx="5" fill="#e0b259" stroke="${O}" stroke-width="3"/><rect x="80" y="18" width="10" height="64" rx="5" fill="#e0b259" stroke="${O}" stroke-width="3"/>
      ${txt(36, 46, 'AM', 12, '#1d5fbf')}<path d="M26 50 h20" stroke="${O}" stroke-width="2.5"/>${txt(36, 64, 'AB', 12, '#1d5fbf')}
      ${txt(54, 55, '=', 14)}${txt(70, 46, 'MN', 12, '#1d5fbf')}<path d="M60 50 h20" stroke="${O}" stroke-width="2.5"/>${txt(70, 64, 'BC', 12, '#1d5fbf')}</svg>`,
    /* Les cordes de l'arpenteur : une configuration avec une longueur inconnue */
    thcordes: () => `<svg viewBox="0 0 100 100">${fond('#fff4d6')}
      <path d="M50 14 L16 84 L88 84 Z" fill="none" stroke="#a0522d" stroke-width="4" stroke-linejoin="round" stroke-dasharray="7 3"/>
      <path d="M33 50 L69 50" stroke="#1d5fbf" stroke-width="4"/><path d="M16 84 L88 84" stroke="#1d5fbf" stroke-width="4"/>
      ${txt(51, 45, '?', 16, '#d6336c')}${txt(52, 98, '9', 13)}</svg>`,
    /* L'ombre de la pyramide */
    thombre: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a8')}
      <path d="M10 74 L34 34 L58 74 Z" fill="#f4c96b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M34 34 L92 74" stroke="#f08c00" stroke-width="3"/>
      <path d="M78 74 V64" stroke="#7a4a1d" stroke-width="4" stroke-linecap="round"/>
      <path d="M34 74 H92" stroke="#8a4b0f" stroke-width="3" stroke-dasharray="4 3"/>
      ${txt(34, 92, 'h = ?', 13, '#d6336c')}</svg>`,
    /* Le chantier du temple : une rampe et ses poteaux */
    thchantier: () => `<svg viewBox="0 0 100 100">${fond('#fff4d6')}
      <path d="M10 80 H90" stroke="${O}" stroke-width="4"/>
      <path d="M12 80 L86 24" stroke="#a0522d" stroke-width="6" stroke-linecap="round"/>
      <path d="M44 80 V56 M86 80 V24" stroke="#1d5fbf" stroke-width="4"/>
      <rect x="70" y="10" width="20" height="12" fill="#e0b259" stroke="${O}" stroke-width="3"/>
      ${txt(54, 72, '1', 12, '#1d5fbf')}${txt(78, 58, '?', 15, '#d6336c')}</svg>`
  };

  /* Temple (pour le jeu de tri), avec son cartouche */
  ART.chest = label => `<div class="eg-temple" aria-hidden="true">
    <svg viewBox="0 0 200 130">
      <path d="M14 44 h172 l-14 -26 h-144 z" fill="#4cc9c0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${26 + i * 34}" y="46" width="16" height="62" fill="#f7d58a" stroke="${O}" stroke-width="3"/>`).join('')}
      <rect x="8" y="108" width="184" height="14" fill="#e0b259" stroke="${O}" stroke-width="4"/>
    </svg>
    <span class="eg-cartouche">${label}</span></div>`;

  /* Décor du jeu de bulles : l'oasis */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#ffe9bf"/>
    <path d="M0 150 Q200 110 400 140 T800 130 V0 H0 Z" fill="#ffd59a"/>
    <path d="M60 150 L130 70 L200 150 Z M560 140 L620 84 L680 140 Z" fill="#f4c96b" stroke="${O}" stroke-width="3" opacity=".7"/>
    <ellipse cx="400" cy="470" rx="420" ry="60" fill="#4cc9c0" stroke="${O}" stroke-width="4"/>
    <rect x="0" y="470" width="800" height="30" fill="#4cc9c0"/>
  </svg>`;

  /* Fontaine dorée (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-10" width="50" height="20" rx="6" fill="#1d5fbf" stroke="${O}" stroke-width="4"/>
      <rect x="40" y="-13" width="12" height="26" rx="4" fill="#ffd43b" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#f4c96b" stroke="${O}" stroke-width="4"/>
    <path d="M-8 0 h16 M0 -8 v16" stroke="${O}" stroke-width="3"/>
  </svg>`;

  ART.credits = [
    { fichier: 'aventuriere.png', titre: 'Adventurer Girl', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/238412', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et mini-jeux' },
    { fichier: 'chameau-rigolo.png', titre: 'Comic Camel', auteur: 'frankes', site: 'Openclipart', url: 'https://openclipart.org/detail/183392', licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours, le chantier du temple' },
    { fichier: 'chameau.png', titre: 'Camel', auteur: 'spevi', site: 'Openclipart', url: 'https://openclipart.org/detail/194450', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, l’ombre de la pyramide' },
    { fichier: 'palmier.png', titre: 'Palm Tree', auteur: 'Scout', site: 'Openclipart', url: 'https://openclipart.org/detail/193040', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'sphinx.png', titre: 'Sphinx', auteur: 'Lazur', site: 'Openclipart', url: 'https://openclipart.org/detail/257746', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, l’énigme du sphinx' },
    { fichier: 'pharaon.png', titre: 'Pharaoh Smiley', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/279433', licence: 'CC0 1.0 (domaine public)', usage: 'L’énigme du sphinx' },
    { fichier: 'scribe.png', titre: 'Egyptian', auteur: 'Crash', site: 'Openclipart', url: 'https://openclipart.org/detail/222268', licence: 'CC0 1.0 (domaine public)', usage: 'Le scribe des rapports' },
    { fichier: 'pyramides.png', titre: 'Egyptian Pyramids', auteur: 'mc613', site: 'Openclipart', url: 'https://openclipart.org/detail/278748', licence: 'CC0 1.0 (domaine public)', usage: 'Les cordes de l’arpenteur' },
    { fichier: 'masque.png', titre: 'Sphinx (masque de pharaon)', auteur: 'Viscious-Speed', site: 'Openclipart', url: 'https://openclipart.org/detail/127093', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de cours' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.egypte = ART;
})(window.MJ);
