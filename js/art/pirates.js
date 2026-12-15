/* Univers « Pirates » : illustrations et icônes en SVG, style dessin animé.
   Palette : bleu lagon, sable, bois chaud, or. Contours bruns épais. */
(function (MJ) {
  const O = '#3b2a1a'; // couleur des contours
  const ART = {};

  /* Drapeau tête de mort réutilisable */
  const jolly = (x, y, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0 C 30 -8 60 8 90 0 L 90 56 C 60 64 30 48 0 56 Z" fill="#1f1b2e" stroke="${O}" stroke-width="3"/>
      <circle cx="45" cy="24" r="13" fill="#fff"/>
      <rect x="37" y="30" width="16" height="10" rx="3" fill="#fff"/>
      <circle cx="40" cy="23" r="3.5" fill="#1f1b2e"/><circle cx="50" cy="23" r="3.5" fill="#1f1b2e"/>
      <path d="M24 40 L66 52 M66 40 L24 52" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    </g>`;

  const coin = (x, y, r = 10) => `
    <g transform="translate(${x} ${y})">
      <circle r="${r}" fill="#ffcf3f" stroke="${O}" stroke-width="2.5"/>
      <circle r="${r * .6}" fill="none" stroke="#e0a21a" stroke-width="2"/>
    </g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un bateau pirate près d'une île au trésor">
    <defs>
      <linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36b6e8"/><stop offset="1" stop-color="#a9e7ff"/></linearGradient>
      <linearGradient id="pSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1aa6c8"/><stop offset="1" stop-color="#0b6f9e"/></linearGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#pSky)"/>
    <g class="p-sun"><circle cx="1120" cy="70" r="44" fill="#ffd84a"/><circle cx="1120" cy="70" r="60" fill="#ffd84a" opacity=".25"/></g>
    <g class="p-cloud" fill="#fff" opacity=".95">
      <g><ellipse cx="640" cy="70" rx="60" ry="22"/><ellipse cx="610" cy="58" rx="30" ry="22"/><ellipse cx="665" cy="52" rx="34" ry="26"/></g>
      <g transform="translate(260 30)"><ellipse cx="640" cy="70" rx="45" ry="16"/><ellipse cx="620" cy="60" rx="24" ry="18"/></g>
    </g>
    <!-- île -->
    <g transform="translate(150 0)">
      <ellipse cx="840" cy="300" rx="190" ry="44" fill="#f5d48a" stroke="${O}" stroke-width="4"/>
      <path d="M760 292 q8-8 16 0 M900 286 q8-8 16 0" stroke="#d9a94f" stroke-width="3" fill="none"/>
      <g class="p-palm">
        <path d="M850 290 C 846 230 858 180 880 140" stroke="${O}" stroke-width="20" fill="none" stroke-linecap="round"/>
        <path d="M850 290 C 846 230 858 180 880 140" stroke="#a8692e" stroke-width="13" fill="none" stroke-linecap="round"/>
        <g fill="#3fb34f" stroke="${O}" stroke-width="3.5" stroke-linejoin="round">
          <path d="M880 140 C 840 110 800 120 780 150 C 810 135 840 135 880 140 Z"/>
          <path d="M880 140 C 900 100 950 95 980 120 C 950 118 915 125 880 140 Z"/>
          <path d="M880 140 C 870 95 890 70 920 60 C 905 85 895 110 880 140 Z"/>
          <path d="M880 140 C 920 140 950 160 960 195 C 935 170 910 155 880 140 Z"/>
          <path d="M880 140 C 845 145 815 170 810 200 C 835 175 855 158 880 140 Z"/>
        </g>
        <circle cx="872" cy="148" r="8" fill="#8a5a2b" stroke="${O}" stroke-width="2.5"/><circle cx="888" cy="150" r="8" fill="#8a5a2b" stroke="${O}" stroke-width="2.5"/>
      </g>
      <!-- coffre -->
      <g transform="translate(730 252)">
        <rect x="0" y="16" width="70" height="38" rx="5" fill="#b06a2c" stroke="${O}" stroke-width="4"/>
        <path d="M0 22 Q 35 -14 70 22 Z" fill="#c97b35" stroke="${O}" stroke-width="4"/>
        <rect x="30" y="22" width="10" height="14" rx="2" fill="#ffcf3f" stroke="${O}" stroke-width="2.5"/>
        <path d="M14 4 v50 M56 4 v50" stroke="#ffcf3f" stroke-width="5" opacity=".9"/>
        ${coin(-8, 50, 8)}${coin(80, 48, 7)}
      </g>
      <text x="960" y="292" font-family="Baloo 2" font-weight="800" font-size="34" fill="#c23a2b">✕</text>
    </g>
    <!-- bateau -->
    <g class="p-ship">
      <g transform="translate(520 92) scale(.9)">
        <path d="M150 20 v190" stroke="${O}" stroke-width="10"/><path d="M150 20 v190" stroke="#8a5a2b" stroke-width="5"/>
        <path d="M70 40 h80 v120 h-60 Q 60 100 70 40 Z" fill="#fff6e0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M156 50 h70 Q 245 110 226 150 h-70 Z" fill="#fff6e0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
        <!-- fractions peintes sur les voiles -->
        <text x="112" y="98" font-family="Baloo 2" font-weight="800" font-size="30" text-anchor="middle" fill="#c23a2b">3</text>
        <path d="M98 106 h28" stroke="#c23a2b" stroke-width="4"/>
        <text x="112" y="134" font-family="Baloo 2" font-weight="800" font-size="30" text-anchor="middle" fill="#c23a2b">4</text>
        <text x="194" y="112" font-family="Baloo 2" font-weight="800" font-size="26" text-anchor="middle" fill="#1d6fa3">½</text>
        ${jolly(152, -36, .55)}
        <path d="M0 210 L 300 210 L 260 270 L 40 270 Z" fill="#a8692e" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M18 230 h264" stroke="${O}" stroke-width="3" opacity=".6"/>
        <circle cx="90" cy="248" r="9" fill="#1f1b2e"/><circle cx="150" cy="248" r="9" fill="#1f1b2e"/><circle cx="210" cy="248" r="9" fill="#1f1b2e"/>
      </g>
    </g>
    <!-- vagues -->
    <g class="p-waves">
      <path d="M0 330 Q 50 310 100 330 T 200 330 T 300 330 T 400 330 T 500 330 T 600 330 T 700 330 T 800 330 T 900 330 T 1000 330 T 1100 330 T 1200 330 T 1300 330 T 1400 330 V 420 H 0 Z" fill="url(#pSea)" stroke="${O}" stroke-width="3"/>
      <path d="M0 365 Q 50 348 100 365 T 200 365 T 300 365 T 400 365 T 500 365 T 600 365 T 700 365 T 800 365 T 900 365 T 1000 365 T 1100 365 T 1200 365 T 1300 365 T 1400 365" fill="none" stroke="#7fdcf3" stroke-width="4" opacity=".7"/>
    </g>
  </svg>`;

  /* Icône du chapitre (dans la grille des chapitres) */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">${jolly(5, 22)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : parchemin portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M18 18 h58 a8 8 0 0 1 8 8 v56 h-58 a8 8 0 0 1 -8 -8 z" fill="#f3d9a4" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M18 18 a8 8 0 0 0 0 16 h8" fill="#e6c27e" stroke="${O}" stroke-width="4"/>
      <path d="M84 82 a8 8 0 0 0 0 -16" fill="none" stroke="${O}" stroke-width="4"/>
      <text x="51" y="62" font-family="Baloo 2" font-weight="800" font-size="${String(num).length > 2 ? 24 : 32}" text-anchor="middle" fill="#c23a2b">${num}</text>
      <path d="M36 72 h32" stroke="${O}" stroke-width="3" stroke-dasharray="4 4"/>
      <g transform="rotate(35 78 22)"><rect x="72" y="4" width="10" height="34" rx="3" fill="#ffcf3f" stroke="${O}" stroke-width="3"/><path d="M72 38 l5 9 l5 -9 z" fill="#3b2a1a"/></g>
    </svg>`,
    /* Deux dominos qui se touchent */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="8" y="34" width="54" height="30" rx="6" fill="#fffaf0" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        <text x="21" y="56" font-family="Baloo 2" font-weight="800" font-size="16" text-anchor="middle" fill="#1d6fa3">½</text><text x="48" y="55" font-family="Baloo 2" font-weight="800" font-size="12" text-anchor="middle" fill="#c23a2b">0,5</text></g>
      <g transform="rotate(10 68 50)"><rect x="42" y="38" width="54" height="30" rx="6" fill="#fffaf0" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        <text x="55" y="58" font-family="Baloo 2" font-weight="800" font-size="11" text-anchor="middle" fill="#c23a2b">50 %</text><text x="82" y="59" font-family="Baloo 2" font-weight="800" font-size="15" text-anchor="middle" fill="#1d6fa3">¾</text></g>
    </svg>`,
    /* Icônes des mini-jeux faites avec les images libres du thème */
    butin: () => `<img src="${ART.img.coffre}" alt="">`,
    planche: () => `<svg viewBox="0 0 100 100"><rect x="0" y="78" width="100" height="22" fill="#1aa6c8"/><path d="M40 84 l8 -14 l9 14 z" fill="#5c6b7a" stroke="${O}" stroke-width="2.5"/><rect x="4" y="60" width="92" height="9" rx="3" fill="#c97b35" stroke="${O}" stroke-width="3"/><path d="M14 60 v12 M32 60 v8 M50 60 v12 M68 60 v8 M86 60 v12" stroke="${O}" stroke-width="2.5"/><image href="${ART.img.pirate}" x="52" y="2" width="48" height="58"/></svg>`,
    course: () => `<svg viewBox="0 0 100 100"><rect x="2" y="10" width="96" height="80" rx="12" fill="#1aa6c8" stroke="${O}" stroke-width="4"/><path d="M84 14 v72" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><image href="${ART.img.navireRouge}" x="30" y="2" width="26" height="44" transform="rotate(-90 43 24) translate(-2 14)"/><image href="${ART.img.navireNoir}" x="16" y="48" width="26" height="44" transform="rotate(-90 29 70) translate(2 0)"/></svg>`,
    chemin: () => `<img src="${ART.img.carte}" alt="">`,
    cuistot: () => MJ.U.disque(3, 2),
    bataille: () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="10" fill="#1aa6c8" stroke="${O}" stroke-width="4"/><path d="M27 4 v92 M50 4 v92 M73 4 v92 M4 27 h92 M4 50 h92 M4 73 h92" stroke="#fff" stroke-width="2" opacity=".6"/><image href="${ART.img.navireCoule}" x="56" y="40" width="26" height="44" transform="rotate(-90 69 62)"/><image href="${ART.img.explosion[0]}" x="14" y="14" width="34" height="34"/></svg>`,
    /* Coffre à combinaison : trois serrures et des fractions rangées */
    combinaison: () => `<svg viewBox="0 0 100 100"><image href="${ART.img.coffre}" x="6" y="30" width="88" height="66"/>
      <rect x="8" y="6" width="84" height="30" rx="8" fill="#fff6e0" stroke="${O}" stroke-width="3.5"/>
      <g font-family="Baloo 2" font-weight="800" font-size="13" text-anchor="middle" fill="#c23a2b">
        <text x="20" y="18">1</text><text x="20" y="32">4</text><text x="50" y="18">1</text><text x="50" y="32">2</text><text x="80" y="18">3</text><text x="80" y="32">4</text></g>
      <path d="M14 21 h12 M44 21 h12 M74 21 h12" stroke="#c23a2b" stroke-width="2"/>
      <g font-family="Baloo 2" font-weight="800" font-size="16" text-anchor="middle" fill="${O}"><text x="35" y="27">&lt;</text><text x="65" y="27">&lt;</text></g></svg>`,
    bientot: () => `<svg viewBox="0 0 100 100">${jolly(5, 22)}<text x="80" y="88" font-family="Baloo 2" font-weight="800" font-size="34" text-anchor="middle" fill="#c23a2b">?</text></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">
      <path d="M14 46 Q 50 6 86 46 Z" fill="#c97b35" stroke="${O}" stroke-width="4" transform="rotate(-18 14 46)"/>
      <rect x="14" y="46" width="72" height="40" rx="6" fill="#b06a2c" stroke="${O}" stroke-width="4"/>
      <path d="M28 46 v40 M72 46 v40" stroke="#ffcf3f" stroke-width="5"/>
      ${coin(40, 40, 10)}${coin(60, 34, 10)}${coin(52, 22, 9)}
      <rect x="44" y="54" width="12" height="14" rx="2" fill="#ffcf3f" stroke="${O}" stroke-width="2.5"/>
    </svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">
      <circle cx="70" cy="22" r="14" fill="#bdeeff" stroke="#1d6fa3" stroke-width="3" opacity=".9"/><circle cx="65" cy="17" r="4" fill="#fff"/>
      <circle cx="88" cy="46" r="9" fill="#bdeeff" stroke="#1d6fa3" stroke-width="3" opacity=".9"/>
      <g transform="rotate(-35 40 70)">
        <rect x="24" y="56" width="58" height="24" rx="11" fill="#3d3a4f" stroke="${O}" stroke-width="4"/>
        <rect x="74" y="54" width="10" height="28" rx="4" fill="#3d3a4f" stroke="${O}" stroke-width="4"/>
      </g>
      <circle cx="34" cy="80" r="14" fill="#a8692e" stroke="${O}" stroke-width="4"/><circle cx="34" cy="80" r="4" fill="${O}"/>
      <path d="M8 94 h84" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  };

  /* Coffre (pour le jeu de tri), avec étiquette */
  ART.chest = label => `<div class="p-chest" aria-hidden="true"><img src="${ART.img.coffre}" alt="" draggable="false"><span class="p-plaque">${label}</span></div>`;

  /* Décor de fond du jeu de bulles : mer et ciel */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs>
      <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset=".55" stop-color="#ffd9a0"/><stop offset="1" stop-color="#9fe2f5"/></linearGradient>
      <linearGradient id="bSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1aa6c8"/><stop offset="1" stop-color="#075a86"/></linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#bSky)"/>
    <circle cx="640" cy="330" r="70" fill="#ffe37a" opacity=".9"/>
    <g fill="#fff" opacity=".7"><ellipse cx="160" cy="80" rx="60" ry="16"/><ellipse cx="560" cy="120" rx="50" ry="12"/></g>
    <path d="M40 360 q60-50 120 0 z" fill="#3fb34f" opacity=".5"/>
    <path class="p-waves" d="M0 380 Q 40 365 80 380 T 160 380 T 240 380 T 320 380 T 400 380 T 480 380 T 560 380 T 640 380 T 720 380 T 800 380 T 880 380 T 960 380 V 500 H 0 Z" fill="url(#bSea)"/>
  </svg>`;

  /* Canon vu de profil (pivot au centre de la roue) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-14" y="-12" width="66" height="24" rx="11" fill="#3d3a4f" stroke="${O}" stroke-width="4"/>
      <rect x="44" y="-15" width="12" height="30" rx="4" fill="#3d3a4f" stroke="${O}" stroke-width="4"/>
      <path d="M0 -12 v24 M20 -12 v24" stroke="#5c5875" stroke-width="3"/>
    </g>
    <circle r="20" fill="#a8692e" stroke="${O}" stroke-width="4"/>
    <circle r="6" fill="${O}"/>
    <path d="M-20 0 h40 M0 -20 v40" stroke="${O}" stroke-width="3"/>
  </svg>`;

  /* Images libres de droits (CC0), rangées dans img/pirates/.
     Chaque image utilisée doit figurer dans ART.credits (affichés sur la page Crédits). */
  const IMG = 'img/pirates/';
  ART.img = {
    perroquet: IMG + 'perroquet.png',
    pirate: IMG + 'pirate.svg',
    coffre: IMG + 'coffre.png',
    carte: IMG + 'carte.png',
    boulet: IMG + 'boulet.png',
    navireRouge: IMG + 'navire-rouge.png',
    navireNoir: IMG + 'navire-noir.png',
    navireVert: IMG + 'navire-vert.png',
    navireCoule: IMG + 'navire-coule.png',
    explosion: [IMG + 'explosion1.png', IMG + 'explosion2.png', IMG + 'explosion3.png']
  };
  ART.mascot = ART.img.perroquet;

  ART.credits = [
    { fichier: 'perroquet.png', titre: 'Pirate Parrot', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/227474/pirate-parrot', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'pirate.svg', titre: 'Comic characters: Pirate', auteur: 'nicubunu', site: 'Openclipart', url: 'https://openclipart.org/detail/21919/comic-characters-pirate', licence: 'CC0 1.0 (domaine public)', usage: 'Moussaillon de la page du chapitre' },
    { fichier: 'coffre.png', titre: 'Treasure Chest', auteur: 'oksmith', site: 'Openclipart', url: 'https://openclipart.org/detail/298439/treasure-chest', licence: 'CC0 1.0 (domaine public)', usage: 'Coffres du jeu « Ranger le butin »' },
    { fichier: 'carte.png', titre: 'Treasure map', auteur: 'Eypros', site: 'Openclipart', url: 'https://openclipart.org/detail/176937/treasure-map', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de cours' },
    { fichier: 'boulet.png, explosion1-3.png, navire-*.png', vignette: 'navire-rouge.png', titre: 'Pirate Pack', auteur: 'Kenney (kenney.nl)', site: 'OpenGameArt', url: 'https://opengameart.org/content/pirate-pack-190', licence: 'CC0 1.0 (domaine public)', usage: 'Boulet, explosions et navires vus du ciel (canon à bulles, course, bataille navale)' }
  ];

  ART.coin = coin;
  MJ.ART = MJ.ART || {};
  MJ.ART.pirates = ART;
})(window.MJ);
