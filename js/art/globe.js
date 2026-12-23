/* Univers « Les Globe-Trotteurs » (3e · chapitre 8 Se repérer dans l'espace).
   Une agence de voyage et de livraison : le drone livre les colis dans l'entrepôt (le pavé droit, trois coordonnées),
   l'avion, la montgolfière et le voilier font le tour du globe (latitude et longitude).
   Palette : ciel clair, parchemin, laiton orangé, encre bleu pétrole. Contours bleu pétrole épais. */
(function (MJ) {
  const O = '#1e3a4c'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/globe/. */
  const IMG = 'img/globe/';
  ART.img = {
    explorateur: IMG + 'explorateur.png',
    crocodile: IMG + 'crocodile.png',
    biplan: IMG + 'biplan.png',
    montgolfiere: IMG + 'montgolfiere.png',
    drone: IMG + 'drone.png',
    colis: IMG + 'colis.png',
    valise: IMG + 'valise.png',
    terre: IMG + 'terre-avion.png',
    boussole: IMG + 'boussole.png',
    helico: IMG + 'helicoptere.png',
    voilier: IMG + 'voilier.png'
  };
  ART.img.carnet = ART.img.valise;     // image du carnet de cours
  ART.img.guide = ART.img.crocodile;   // image à droite de la carte du carnet
  ART.mascot = ART.img.explorateur;
  ART.mascotAlt = 'Le petit explorateur aux jumelles, mascotte du chapitre';

  const nuage = (x, y, s = 1, op = .95) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M0 30 q0 -22 26 -20 q8 -22 34 -14 q20 -14 36 6 q26 -2 24 22 z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    const G = MJ.Esp.Globe({ r: 150, lon0: -20, lat0: 25, cx: 840, cy: 205, W: 1200, H: 420 });
    const R = MJ.Esp.Pave({ L: 3, P: 3, H: 3, u: 30, marge: 0 });
    const [dx, dy] = R.X(1.8, 1.5, 4.6);
    const route = `M${G.P(49, 2).x} ${G.P(49, 2).y} Q ${G.P(70, -40).x} ${G.P(70, -40).y - 40} ${G.P(41, -74).x} ${G.P(41, -74).y}`;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un drone livre un colis au-dessus d'un entrepôt en forme de pavé droit, un avion et une montgolfière font le tour d'un globe terrestre quadrillé de parallèles et de méridiens">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8f0"/><stop offset=".7" stop-color="#cfeefa"/><stop offset="1" stop-color="#fff4d8"/></linearGradient>
      <radialGradient id="gReflet" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b2a44" stop-opacity=".35"/></radialGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#gSky)"/>
    <g class="g-nuages">${nuage(40, 330, 1)}${nuage(470, 30, .8)}${nuage(1080, 250, .8)}${nuage(640, 110, .6, .8)}</g>
    <!-- collines -->
    <path d="M0 360 Q 160 320 330 352 T 700 350 T 1200 340 V420 H0 Z" fill="#9fd36f" stroke="${O}" stroke-width="4"/>
    <!-- le globe et son pied -->
    <path d="M840 378 v26 M790 410 h100" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
    <path d="M840 205 m-170 0 a170 170 0 0 0 170 170" fill="none" stroke="#c98a2b" stroke-width="10" stroke-linecap="round"/>
    <g class="g-globe">${G.mer()}${G.terres()}${G.grille(15, { op: .5 })}${G.bord()}
      <path d="${route}" fill="none" stroke="#e8892b" stroke-width="4" stroke-dasharray="10 8" class="g-route"/>
      ${G.point(49, 2, { r: 7 })}${G.point(41, -74, { r: 7, col: '#7048e8' })}</g>
    <image href="${ART.img.biplan}" x="600" y="34" width="150" height="78" class="g-biplan"/>
    <image href="${ART.img.montgolfiere}" x="1035" y="20" width="96" height="137" class="g-montgolfiere"/>
    <!-- l'entrepôt : un pavé droit -->
    <g transform="translate(535 262)">
      <g transform="translate(0 ${-R.Ht})">${R.aretes(O, 4).replace(/#ffffff/g, '#ffe2a8')}</g>
      <path d="M${R.X(1, 0, 0)[0]} ${R.X(0, 0, 0)[1] - R.Ht} v-44 h30 v44" fill="#c98a2b" stroke="${O}" stroke-width="3"/>
      <g class="g-drone"><image href="${ART.img.drone}" x="${dx - 55}" y="${dy - R.Ht - 34}" width="110" height="34"/>
        <image href="${ART.img.colis}" x="${dx - 18}" y="${dy - R.Ht - 2}" width="36" height="24"/></g>
    </g>
  </svg>`;
  };

  /* Icône du chapitre : un globe quadrillé */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#cfeefa" stroke="${O}" stroke-width="4"/>
    <circle cx="50" cy="50" r="32" fill="#4fa6d6" stroke="${O}" stroke-width="4"/>
    <path d="M18 50 H82" stroke="#e5484d" stroke-width="4"/><path d="M50 18 V82" stroke="#2f9a5a" stroke-width="4"/>
    <path d="M24 34 H76 M24 66 H76" stroke="#fff" stroke-width="2"/><ellipse cx="50" cy="50" rx="16" ry="32" fill="none" stroke="#fff" stroke-width="2"/>
    <circle cx="63" cy="34" r="6" fill="#e8892b" stroke="#fff" stroke-width="2"/>
  </svg>`;

  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Icônes des jeux */
  ART.icon = {
    'gl-avion': () => `<svg viewBox="0 0 100 100">${fond('#4fa6d6')}<circle cx="50" cy="50" r="37" fill="#1f6f4a" stroke="${O}" stroke-width="4"/><circle cx="50" cy="50" r="22" fill="none" stroke="#8ce99a" stroke-width="2"/><path d="M13 50 H87 M50 13 V87" stroke="#8ce99a" stroke-width="2"/><path d="M50 50 L76 24 A37 37 0 0 1 86 42 Z" fill="#8ce99a" opacity=".6"/><circle cx="34" cy="36" r="5" fill="#ffcf4a"/><circle cx="62" cy="68" r="5" fill="#ffcf4a"/><image href="${ART.img.biplan}" x="42" y="24" width="40" height="30"/></svg>`,
    /* Exercice de cours : une boussole portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="44" fill="#c98a2b" stroke="${O}" stroke-width="4"/><circle cx="50" cy="50" r="34" fill="#fff4d8" stroke="${O}" stroke-width="3"/>
      <path d="M50 18 l5 12 h-10 z M50 82 l5 -12 h-10 z" fill="#e5484d"/><path d="M18 50 l12 5 v-10 z M82 50 l-12 5 v-10 z" fill="${O}"/>
      <text x="50" y="61" font-family="Baloo 2" font-weight="800" font-size="${String(num).length > 2 ? 22 : 30}" text-anchor="middle" fill="${O}">${num}</text>
    </svg>`,
    /* Deux dominos : des coordonnées et une ville */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        <text x="21" y="54" font-family="Baloo 2" font-weight="800" font-size="10" text-anchor="middle" fill="#e8892b">(4;3;2)</text>
        <text x="50" y="55" font-family="Baloo 2" font-weight="800" font-size="13" text-anchor="middle" fill="#1d6fa3">G</text></g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        <circle cx="55" cy="53" r="10" fill="#4fa6d6" stroke="${O}" stroke-width="2"/><path d="M45 53 h20" stroke="#e5484d" stroke-width="2"/>
        <text x="84" y="57" font-family="Baloo 2" font-weight="800" font-size="11" text-anchor="middle" fill="#1d6fa3">49°N</text></g>
    </svg>`,
    /* Tri : une boîte aux lettres et une carte postale */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fff4d8')}
      <path d="M22 50 a18 18 0 0 1 36 0 v30 h-36 z" fill="#e5484d" stroke="${O}" stroke-width="4"/><rect x="30" y="52" width="20" height="5" rx="2" fill="${O}"/>
      <path d="M40 80 v12" stroke="${O}" stroke-width="5"/>
      <g transform="rotate(12 72 36)"><rect x="56" y="22" width="34" height="26" rx="3" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="66" cy="35" r="6" fill="#4fa6d6"/><path d="M76 30 h9 M76 36 h9 M76 42 h6" stroke="${O}" stroke-width="2"/></g></svg>`,
    bientot: () => `<img src="${ART.img.terre}" alt="">`,
    /* Ballons-sondes */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#cfeefa')}
      <path d="M34 62 q-2 14 4 26 M66 54 q4 14 -2 30" stroke="${O}" stroke-width="2" fill="none"/>
      <ellipse cx="34" cy="42" rx="17" ry="20" fill="#e8892b" stroke="${O}" stroke-width="3"/><ellipse cx="66" cy="34" rx="14" ry="17" fill="#7048e8" stroke="${O}" stroke-width="3"/>
      <text x="34" y="48" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#fff">0°</text></svg>`,
    /* Drone au-dessus d'un pavé */
    drone: () => `<svg viewBox="0 0 100 100">${fond('#cfeefa')}
      <path d="M18 86 V56 H62 V86 Z M18 56 L34 44 H78 L62 56 M78 44 V74 L62 86" fill="#ffe2a8" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M56 40 V22" stroke="${O}" stroke-width="2" stroke-dasharray="3 3"/>
      <image href="${ART.img.drone}" x="26" y="8" width="62" height="19"/><image href="${ART.img.colis}" x="47" y="24" width="18" height="12"/></svg>`,
    /* Entrepôt : colis aux sommets et au centre d'un pavé */
    entrepot: () => `<svg viewBox="0 0 100 100">${fond('#fff4d8')}
      <path d="M14 88 V40 H66 V88 Z M14 40 L36 22 H88 L66 40 M88 22 V70 L66 88" fill="none" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M14 88 L36 70 H88 M36 70 V22" fill="none" stroke="${O}" stroke-width="2.5" stroke-dasharray="5 4"/>
      <image href="${ART.img.colis}" x="38" y="44" width="28" height="19"/><image href="${ART.img.colis}" x="74" y="12" width="22" height="15"/></svg>`,
    /* Mission sauvetage : planisphère et SOS */
    sauvetage: () => `<svg viewBox="0 0 100 100">${fond('#4fa6d6')}
      <path d="M14 30 q10 -8 22 0 q4 10 -6 16 q-10 4 -14 -4 z M52 24 q16 -6 30 4 q2 12 -10 14 q-10 -2 -20 -6 z M58 52 q10 2 12 12 q-4 12 -12 6 z" fill="#8cc56b" stroke="${O}" stroke-width="2"/>
      <path d="M8 50 H92" stroke="#e5484d" stroke-width="2.5"/><path d="M42 8 V92" stroke="#2f9a5a" stroke-width="2.5"/>
      <circle cx="30" cy="70" r="11" fill="#fff" stroke="#e5484d" stroke-width="4"/><text x="30" y="74" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="10" fill="#e5484d">SOS</text></svg>`,
    /* La vigie : un globe et une longue-vue */
    vigie: () => `<svg viewBox="0 0 100 100">${fond('#cfeefa')}
      <circle cx="46" cy="52" r="34" fill="#4fa6d6" stroke="${O}" stroke-width="4"/>
      <path d="M13 52 q33 14 66 0" fill="none" stroke="#e5484d" stroke-width="3"/><path d="M46 18 q-16 34 0 68" fill="none" stroke="#2f9a5a" stroke-width="3"/>
      <path d="M17 36 q29 10 58 0 M17 68 q29 12 58 0" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
      <circle cx="60" cy="38" r="6" fill="#e8892b" stroke="#fff" stroke-width="2"/>
      <path d="M70 84 l22 -14" stroke="#c98a2b" stroke-width="9" stroke-linecap="round"/></svg>`,
    /* Le carnet de bord : un trajet avec deux étapes */
    navigateur: () => `<svg viewBox="0 0 100 100">${fond('#fff4d8')}
      <path d="M16 20 h56 a8 8 0 0 1 8 8 v58 h-56 a8 8 0 0 1 -8 -8 z" fill="#fff" stroke="${O}" stroke-width="3.5"/>
      <path d="M28 34 V66 H62" fill="none" stroke="#e8892b" stroke-width="4" stroke-dasharray="7 5"/>
      <circle cx="28" cy="34" r="6" fill="#1d6fa3" stroke="${O}" stroke-width="2"/><path d="M62 58 l10 8 l-10 8 z" fill="#e5484d" stroke="${O}" stroke-width="2"/>
      <path d="M40 30 h28 M44 40 h24" stroke="${O}" stroke-width="2.5"/></svg>`
  };

  /* Boîte aux lettres (pour le jeu de tri), avec sa plaque */
  ART.chest = label => `<div class="g-boite" aria-hidden="true">
    <svg viewBox="0 0 200 150"><path d="M40 70 a60 50 0 0 1 120 0 v60 h-120 z" fill="#e5484d" stroke="${O}" stroke-width="6"/>
      <rect x="66" y="56" width="68" height="12" rx="5" fill="${O}"/><path d="M100 130 v18" stroke="${O}" stroke-width="10"/>
      <path d="M160 74 h18 v-30 h-12" fill="none" stroke="${O}" stroke-width="5"/><rect x="166" y="36" width="20" height="14" fill="#ffd84a" stroke="${O}" stroke-width="3"/></svg>
    <span class="g-plaque">${label}</span></div>`;

  /* Décor du jeu de ballons : ciel et nuages */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="gSkyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8f0"/><stop offset="1" stop-color="#fff4d8"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#gSkyB)"/>
    ${nuage(40, 90, 1)}${nuage(560, 60, .8)}${nuage(300, 250, .7, .7)}${nuage(660, 300, .9, .8)}
    <path d="M0 450 Q 200 420 400 446 T 800 436 V500 H0 Z" fill="#9fd36f" stroke="${O}" stroke-width="3"/>
  </svg>`;

  /* Lanceur de fléchettes (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-8" y="-9" width="58" height="18" rx="8" fill="#c98a2b" stroke="${O}" stroke-width="4"/>
      <path d="M50 -12 l12 12 l-12 12 z" fill="#e5484d" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#1d6fa3" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#fff"/>
  </svg>`;

  ART.credits = [
    { fichier: 'explorateur.png', titre: 'Explorer', auteur: 'oksmith', site: 'Openclipart', url: 'https://openclipart.org/detail/299016/explorer', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'crocodile.png', titre: 'Crocodile explorer', auteur: 'Schade', site: 'Openclipart', url: 'https://openclipart.org/detail/247286/crocodile-explorer', licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours' },
    { fichier: 'valise.png', titre: 'Suitcase with Travel Stickers', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/320342/suitcase-with-travel-stickers', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de cours' },
    { fichier: 'drone.png', titre: 'drone', auteur: 'Antoine', site: 'Openclipart', url: 'https://openclipart.org/detail/352788/drone', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, drone livreur' },
    { fichier: 'colis.png', titre: 'Cardboard box', auteur: 'Rushtini', site: 'Openclipart', url: 'https://openclipart.org/detail/282214/cardboard-box', licence: 'CC0 1.0 (domaine public)', usage: 'Colis du drone et de l’entrepôt' },
    { fichier: 'biplan.png', titre: 'Biplane 2 with a pilot [woman]', auteur: 'Vookimedlo', site: 'Openclipart', url: 'https://openclipart.org/detail/301555/biplane-2-with-a-pilot-woman', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de bord' },
    { fichier: 'montgolfiere.png', titre: 'Hot Air Balloon - Colour Remix', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/354854/hot-air-balloon-colour-remix', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de bord' },
    { fichier: 'terre-avion.png', titre: 'Aussie Earth plus Japan and a Plane', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/328111/aussie-earth-plus-japan-and-a-plane', licence: 'CC0 1.0 (domaine public)', usage: 'Le globe de la vigie' },
    { fichier: 'boussole.png', titre: 'Compass/wind rose in blue with brass border', auteur: 'Basurero', site: 'Openclipart', url: 'https://openclipart.org/detail/302463/compasswind-rose-in-blue-with-brass-border', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de bord du navigateur' },
    { fichier: 'helicoptere.png', titre: 'Helicopter', auteur: 'klsgfx', site: 'Openclipart', url: 'https://openclipart.org/detail/306955/helicopter', licence: 'CC0 1.0 (domaine public)', usage: 'Mission sauvetage' },
    { fichier: 'voilier.png', titre: 'Sailboat refixed', auteur: 'Lazur', site: 'Openclipart', url: 'https://openclipart.org/detail/259072/sailboat-refixed', licence: 'CC0 1.0 (domaine public)', usage: 'Mission sauvetage, carnet de bord' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.globe = ART;
})(window.MJ);
