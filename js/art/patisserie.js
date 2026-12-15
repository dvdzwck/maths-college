/* Univers « La Pâtisserie des proportions » (6e · chapitre 6 Notion de proportionnalité).
   Une pâtisserie : recettes à adapter au nombre de gourmands, prix au kilo, balance, caisse et vitrine de gâteaux.
   Palette : rose fraise, crème, menthe, caramel. Contours chocolat épais. */
(function (MJ) {
  const O = '#5a2e1b'; // couleur des contours (chocolat)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/patisserie/. */
  const IMG = 'img/patisserie/';
  ART.img = {
    chef: IMG + 'chef.png',
    patissiere: IMG + 'patissiere.png',
    rouleau: IMG + 'rouleau.png',
    cupcakeViolet: IMG + 'cupcake-violet.png',
    cupcakeArc: IMG + 'cupcake-arcenciel.png',
    cupcakeBleu: IMG + 'cupcake-bleu.png',
    cupcakeChoco: IMG + 'cupcake-choco.png',
    cookie: IMG + 'cookie.png',
    croissant: IMG + 'croissant.png',
    gateau: IMG + 'gateau.png',
    fraise: IMG + 'fraise.png',
    banane: IMG + 'banane.png',
    citron: IMG + 'citron.png',
    limonade: IMG + 'limonade.png',
    balance: IMG + 'balance.png',
    caisse: IMG + 'caisse.png',
    presentoir: IMG + 'presentoir.png'
  };
  ART.img.cupcakes = [ART.img.cupcakeViolet, ART.img.cupcakeArc, ART.img.cupcakeBleu, ART.img.cupcakeChoco];
  ART.img.carnet = ART.img.rouleau;     // image du carnet de cours
  ART.img.guide = ART.img.patissiere;   // image à droite de la carte du carnet
  ART.mascot = ART.img.chef;
  ART.mascotAlt = 'Le chef pâtissier, mascotte du chapitre';

  /* Pâtisseries que l'on vend dans les jeux : nom au singulier, au pluriel, image */
  ART.produits = [
    { un: 'croissant', des: 'croissants', img: ART.img.croissant },
    { un: 'cookie', des: 'cookies', img: ART.img.cookie },
    { un: 'cupcake', des: 'cupcakes', img: ART.img.cupcakeViolet },
    { un: 'cupcake', des: 'cupcakes', img: ART.img.cupcakeBleu },
    { un: 'part de gâteau', des: 'parts de gâteau', img: ART.img.gateau }
  ];

  /* Bande de store rayé rose et crème, festonnée en bas */
  const store = (x, y, w, n = 12) => {
    const l = w / n;
    let s = '';
    for (let i = 0; i < n; i++) s += `<path d="M${x + i * l} ${y} h${l} v46 a${l / 2} ${l / 2.4} 0 0 1 -${l} 0 z" fill="${i % 2 ? '#fff3e3' : '#ff8fab'}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    return s;
  };
  const vermicelles = (n, w, h) => {
    const col = ['#ff8fab', '#7fd8be', '#ffd166', '#8ecae6', '#c77dff'];
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 97) % w, y = (i * 53) % h, a = (i * 37) % 180;
      s += `<rect x="${x}" y="${y}" width="16" height="5" rx="2.5" fill="${col[i % col.length]}" transform="rotate(${a} ${x + 8} ${y + 2})"/>`;
    }
    return s;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="L'intérieur d'une pâtisserie : un store rayé rose, une vitrine de cupcakes et de gâteaux, une balance et une caisse sur le comptoir, et un tableau des prix au kilo">
    <defs>
      <pattern id="ptPois" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#ffe3ec"/><circle cx="10" cy="10" r="4" fill="#ffc2d4"/><circle cx="30" cy="30" r="4" fill="#ffd6e2"/></pattern>
      <linearGradient id="ptVitre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8fbff" stop-opacity=".85"/><stop offset="1" stop-color="#c9f1f7" stop-opacity=".55"/></linearGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#ptPois)"/>
    <g class="pt-vermicelles" opacity=".55">${vermicelles(28, 1200, 260)}</g>
    <!-- store rayé -->
    <rect x="0" y="0" width="1200" height="20" fill="${O}"/>
    <g class="pt-store">${store(-10, 14, 1220, 16)}</g>
    <!-- ardoise des prix au kilo -->
    <g transform="translate(470 92) rotate(-2)">
      <rect width="210" height="150" rx="12" fill="#3d3a4b" stroke="#a0673a" stroke-width="10"/>
      <text x="105" y="34" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#fff">Prix au kilo</text>
      <g font-family="Baloo 2" font-weight="700" font-size="19" fill="#ffe3ec">
        <text x="20" y="70">Fraises</text><text x="190" y="70" text-anchor="end">6 €</text>
        <text x="20" y="100">Cerises</text><text x="190" y="100" text-anchor="end">8 €</text>
        <text x="20" y="130">Bananes</text><text x="190" y="130" text-anchor="end">2,50 €</text>
      </g>
    </g>
    <!-- étagère avec présentoir et cupcakes -->
    <rect x="720" y="196" width="330" height="14" rx="6" fill="#c98a5a" stroke="${O}" stroke-width="4"/>
    <image href="${ART.img.presentoir}" x="740" y="78" width="90" height="120"/>
    <image href="${ART.img.gateau}" x="860" y="100" width="100" height="98" class="pt-gateau"/>
    <image href="${ART.img.limonade}" x="975" y="120" width="76" height="72"/>
    <!-- comptoir vitrine -->
    <rect x="0" y="292" width="1200" height="128" fill="#fff3e3" stroke="${O}" stroke-width="5"/>
    <rect x="0" y="282" width="1200" height="18" fill="#ff8fab" stroke="${O}" stroke-width="5"/>
    <rect x="40" y="312" width="1120" height="86" rx="14" fill="url(#ptVitre)" stroke="${O}" stroke-width="4"/>
    <g class="pt-vitrine">
      ${ART.img.cupcakes.map((src, i) => `<image href="${src}" x="${80 + i * 70}" y="326" width="58" height="64"/>`).join('')}
      <image href="${ART.img.croissant}" x="380" y="340" width="80" height="56"/>
      <image href="${ART.img.cookie}" x="475" y="336" width="56" height="58"/><image href="${ART.img.cookie}" x="520" y="342" width="50" height="52"/>
      <image href="${ART.img.fraise}" x="600" y="338" width="54" height="54"/><image href="${ART.img.banane}" x="660" y="344" width="74" height="50"/>
      <image href="${ART.img.citron}" x="745" y="346" width="58" height="44"/>
    </g>
    <path d="M60 322 l30 -6 M300 320 l60 -6" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <!-- balance et caisse sur le comptoir -->
    <image href="${ART.img.balance}" x="1060" y="176" width="88" height="112"/>
    <image href="${ART.img.caisse}" x="830" y="214" width="76" height="74"/>
    <!-- étiquette prix -->
    <g transform="translate(940 252) rotate(8)"><g class="pt-etiquette">
      <path d="M0 0 h86 l18 18 l-18 18 h-86 z" fill="#ffd166" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="90" cy="18" r="4" fill="${O}"/>
      <text x="40" y="25" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="18" fill="${O}">× 2 ?</text>
    </g></g>
  </svg>`;

  /* Icône du chapitre : un cupcake avec une étiquette « × 2 » */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#ffe3ec" stroke="${O}" stroke-width="4"/>
    <path d="M28 54 h44 l-6 30 h-32 z" fill="#7fd8be" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M38 56 l2 26 M50 56 v26 M62 56 l-2 26" stroke="${O}" stroke-width="2"/>
    <path d="M24 56 q-4 -16 12 -18 q2 -16 16 -14 q14 -2 16 14 q14 4 8 18 z" fill="#ff8fab" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="52" cy="20" r="7" fill="#e84a5f" stroke="${O}" stroke-width="3"/>
  </svg>`;

  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une fiche recette portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M18 10 h52 l14 14 v66 h-66 z" fill="#fff3e3" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M70 10 v14 h14" fill="#ffd6e2" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M28 70 h44 M28 80 h30" stroke="#ff8fab" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="42" r="20" fill="#ff8fab" stroke="${O}" stroke-width="3"/>
      ${txt(50, 51, num, String(num).length > 2 ? 18 : 26, '#fff')}
    </svg>`,
    /* Deux dominos : un prix au kilo et une pesée */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(21, 54, '3 €', 12, '#e84a5f')}${txt(50, 54, '/kg', 12, '#2a9d8f')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, '2 kg', 11, '#2a9d8f')}${txt(84, 58, '6 €', 12, '#e84a5f')}</g>
    </svg>`,
    /* Tri : une boîte à gâteaux */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3ec')}
      <path d="M16 46 h68 v40 h-68 z" fill="#fff3e3" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M12 46 l10 -14 h56 l10 14 z" fill="#ff8fab" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 32 v54" stroke="#e84a5f" stroke-width="6"/><path d="M50 32 q-14 -16 -18 -2 q4 8 18 2 q14 -16 18 -2 q-4 8 -18 2" fill="#e84a5f" stroke="${O}" stroke-width="2.5"/>
      <rect x="28" y="60" width="44" height="16" rx="4" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(50, 73, 'oui / non', 10)}</svg>`,
    bientot: () => `<img src="${ART.img.cupcakeArc}" alt="">`,
    /* Bulles de limonade */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#e8fbff')}
      <path d="M28 30 h44 l-6 58 h-32 z" fill="#fff6b0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60 30 l14 -22" stroke="#e84a5f" stroke-width="5" stroke-linecap="round"/>
      <circle cx="44" cy="66" r="6" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="56" cy="50" r="8" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="40" cy="44" r="4" fill="#fff" stroke="${O}" stroke-width="2"/>
      ${txt(56, 54, '×', 12)}</svg>`,
    /* La recette pour tous : une fiche et un fouet */
    recette: () => `<svg viewBox="0 0 100 100">${fond('#fff3e3')}
      <rect x="14" y="16" width="46" height="62" rx="6" fill="#fff" stroke="${O}" stroke-width="3.5"/>
      <path d="M22 32 h30 M22 44 h24 M22 56 h28" stroke="#ff8fab" stroke-width="4" stroke-linecap="round"/>
      ${txt(37, 72, '×3', 14, '#2a9d8f')}
      <path d="M60 86 q-6 -26 10 -40 q16 14 10 40 z" fill="none" stroke="${O}" stroke-width="3"/><path d="M70 46 v44" stroke="${O}" stroke-width="3"/>
      <path d="M70 86 v8" stroke="#c98a5a" stroke-width="7" stroke-linecap="round"/></svg>`,
    /* La limonade parfaite : un verre, sirop et eau */
    limonade: () => `<svg viewBox="0 0 100 100">${fond('#e8fbff')}
      <path d="M24 20 h40 l-5 68 h-30 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 50 h36 l-3 38 h-30 z" fill="#ffb3c6"/><path d="M28 72 h32 l-1 16 h-30 z" fill="#e84a5f"/>
      <path d="M24 20 h40 l-5 68 h-30 z" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 22 v50" stroke="#8ecae6" stroke-width="8" stroke-linecap="round"/><circle cx="76" cy="80" r="5" fill="#8ecae6"/></svg>`,
    /* La caisse du marché */
    caisse: () => `<svg viewBox="0 0 100 100">${fond('#ffe3ec')}<image href="${ART.img.caisse}" x="14" y="16" width="62" height="62"/>
      <path d="M60 60 h26 l8 10 l-8 10 h-26 z" fill="#ffd166" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${txt(73, 75, '1 ?', 12)}</svg>`,
    /* Le gâteau raté : un tableau dont une case est fausse */
    vitrine: () => `<svg viewBox="0 0 100 100">${fond('#fff3e3')}
      <rect x="10" y="30" width="80" height="40" fill="#fff" stroke="${O}" stroke-width="3"/>
      <path d="M10 50 h80 M30 30 v40 M50 30 v40 M70 30 v40" stroke="${O}" stroke-width="2.5"/>
      ${txt(20, 46, '1', 13)}${txt(40, 46, '2', 13)}${txt(60, 46, '3', 13)}${txt(80, 46, '4', 13)}
      ${txt(20, 66, '3', 13)}${txt(40, 66, '6', 13)}${txt(80, 66, '12', 13)}
      <rect x="51" y="51" width="18" height="18" fill="#ffc9cb"/>${txt(60, 66, '8', 13, '#e84a5f')}
      <circle cx="60" cy="60" r="16" fill="none" stroke="#e84a5f" stroke-width="3.5"/></svg>`,
    /* Le tapis roulant des commandes */
    tapis: () => `<svg viewBox="0 0 100 100">${fond('#e8fbff')}
      <rect x="8" y="64" width="84" height="14" rx="7" fill="#9aa5b1" stroke="${O}" stroke-width="3.5"/>
      <circle cx="18" cy="71" r="4" fill="#fff"/><circle cx="50" cy="71" r="4" fill="#fff"/><circle cx="82" cy="71" r="4" fill="#fff"/>
      <rect x="14" y="38" width="30" height="26" rx="4" fill="#ff8fab" stroke="${O}" stroke-width="3"/><rect x="54" y="38" width="30" height="26" rx="4" fill="#7fd8be" stroke="${O}" stroke-width="3"/>
      <path d="M62 50 l6 6 l10 -12" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
      <path d="M20 26 h60" stroke="${O}" stroke-width="3" stroke-dasharray="6 5"/><path d="M28 20 l-8 6 l8 6" fill="none" stroke="${O}" stroke-width="3"/></svg>`
  };

  /* Boîte à gâteaux (pour le jeu de tri), avec sa plaque */
  ART.chest = label => `<div class="pt-boite" aria-hidden="true">
    <svg viewBox="0 0 200 150">
      <path d="M26 62 h148 v80 h-148 z" fill="#fff3e3" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M16 62 l20 -30 h128 l20 30 z" fill="#ff8fab" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M100 32 v110" stroke="#e84a5f" stroke-width="10"/>
      <path d="M100 32 q-30 -34 -38 -4 q8 16 38 4 q30 -34 38 -4 q-8 16 -38 4" fill="#e84a5f" stroke="${O}" stroke-width="4"/></svg>
    <span class="pt-plaque">${label}</span></div>`;

  /* Décor du jeu de bulles : une cuisine carrelée */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><pattern id="ptCarreau" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#e8fbff"/><rect width="25" height="25" fill="#d3f4ee"/><rect x="25" y="25" width="25" height="25" fill="#d3f4ee"/></pattern></defs>
    <rect width="800" height="500" fill="url(#ptCarreau)"/>
    <g opacity=".5">${vermicelles(16, 800, 380)}</g>
    <rect x="0" y="440" width="800" height="60" fill="#fff3e3" stroke="${O}" stroke-width="4"/>
    <rect x="0" y="432" width="800" height="14" fill="#ff8fab" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Poche à douille (pivot au centre) : elle lance des petites boules de crème */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <path d="M-6 -18 L44 -6 L44 6 L-6 18 z" fill="#fff3e3" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 -7 l12 3 v8 l-12 3 z" fill="#c0c7cf" stroke="${O}" stroke-width="3"/>
      <path d="M6 -14 l10 28 M22 -10 l6 20" stroke="#ff8fab" stroke-width="4"/>
    </g>
    <circle r="20" fill="#ff8fab" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#fff"/>
  </svg>`;

  ART.credits = [
    { fichier: 'chef.png', titre: 'Chef', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/236798/chef', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'patissiere.png', titre: 'Confectioner, pastry-cook', auteur: 'Juhele', site: 'Openclipart', url: 'https://openclipart.org/detail/255191/confectioner-pastrycook', licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours' },
    { fichier: 'rouleau.png', titre: 'Dough', auteur: 'nbcorp', site: 'Openclipart', url: 'https://openclipart.org/detail/164929/dough', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de cours' },
    { fichier: 'cupcake-violet.png', titre: 'Chocolate Purple Cupcake', auteur: 'Anonymous', site: 'Openclipart', url: 'https://openclipart.org/detail/248882/chocolate-purple-cupcake', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, jeux de la vitrine' },
    { fichier: 'cupcake-arcenciel.png', titre: 'Chocolate Rainbow Cupcake', auteur: 'Anonymous', site: 'Openclipart', url: 'https://openclipart.org/detail/248883/chocolate-rainbow-cupcake', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, jeux de la vitrine' },
    { fichier: 'cupcake-bleu.png', titre: 'Chocolate Teal Cupcake', auteur: 'Anonymous', site: 'Openclipart', url: 'https://openclipart.org/detail/248884/chocolate-teal-cupcake', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, jeux de la vitrine' },
    { fichier: 'cupcake-choco.png', titre: 'Chocolate Frosting Cupcake', auteur: 'Anonymous', site: 'Openclipart', url: 'https://openclipart.org/detail/248885/chocolate-frosting-cupcake', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, jeux de la vitrine' },
    { fichier: 'cookie.png', titre: 'Cookie', auteur: 'sonoftroll', site: 'Openclipart', url: 'https://openclipart.org/detail/179189/cookie', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, recette, caisse, tapis roulant' },
    { fichier: 'croissant.png', titre: 'Croissant Icon (#2)', auteur: 'oksmith', site: 'Openclipart', url: 'https://openclipart.org/detail/296502/croissant-icon-2', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, caisse, étiquette ratée, tapis roulant' },
    { fichier: 'gateau.png', titre: 'Chocolate birthday cake', auteur: 'nicubunu', site: 'Openclipart', url: 'https://openclipart.org/detail/14860/chocolate-birthday-cake', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, recette, étiquette ratée, tapis roulant' },
    { fichier: 'fraise.png', titre: 'strawberry', auteur: 'matou', site: 'Openclipart', url: 'https://openclipart.org/detail/20006/strawberry', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, recette, étiquette ratée, caisse' },
    { fichier: 'banane.png', titre: 'Banana', auteur: 'nicubunu', site: 'Openclipart', url: 'https://openclipart.org/detail/12985/banana', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, caisse' },
    { fichier: 'citron.png', titre: 'Lemon', auteur: 'nicubunu', site: 'Openclipart', url: 'https://openclipart.org/detail/12979/lemon', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, caisse' },
    { fichier: 'limonade.png', titre: 'Lemonade glass', auteur: 'nicubunu', site: 'Openclipart', url: 'https://openclipart.org/detail/14858/lemonade-glass', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la limonade parfaite, caisse' },
    { fichier: 'balance.png', titre: 'Red analog scale', auteur: 'rdevries', site: 'Openclipart', url: 'https://openclipart.org/detail/181397/red-analog-scale', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'caisse.png', titre: 'Cash Register', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/314206/cash-register', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la caisse du marché' },
    { fichier: 'presentoir.png', titre: 'Jubilee cake stand blue', auteur: 'mr_johnnyp', site: 'Openclipart', url: 'https://openclipart.org/detail/170026/jubilee-cake-stand-blue', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.patisserie = ART;
})(window.MJ);
