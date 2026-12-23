/* Univers « L’Aéroport des calculs » (5e · chapitre 3 Calculer avec les nombres décimaux).
   Une piste d'atterrissage, une tour de contrôle, un terminal, des avions et des bagages ;
   mascotte : le commandant de bord. Palette : bleu ciel, bleu nuit, jaune balise, orange. Classes préfixées « av- ». */
(function (MJ) {
  const O = '#14324f'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/aeroport/. */
  const IMG = 'img/aeroport/';
  ART.img = {
    pilote: IMG + 'pilote.png',
    avionOrange: IMG + 'avion-orange.png',
    avionRouge: IMG + 'avion-rouge.png',
    avionVert: IMG + 'avion-vert.png',
    hotesse: IMG + 'hotesse.png',
    hotesseSalut: IMG + 'hotesse-salut.png',
    voyageuse: IMG + 'voyageuse.png',
    tour: IMG + 'tour.png',
    valises: IMG + 'valises.png',
    valiseVerte: IMG + 'valise-verte.png',
    citerne: IMG + 'citerne.png',
    montgolfiere: IMG + 'montgolfiere.png',
    jerrican: IMG + 'jerrican.png',
    passeport: IMG + 'passeport.png'
  };
  ART.img.carnet = ART.img.passeport;      // image du carnet de cours
  ART.img.guide = ART.img.hotesseSalut;    // image à droite de la carte du carnet
  ART.mascot = ART.img.pilote;
  ART.mascotAlt = 'Le commandant de bord, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const nuage = (x, y, e = 1, o = 1) => `<g transform="translate(${x} ${y}) scale(${e})" opacity="${o}"><path d="M-46 14 q-18 0 -18 -15 q0 -15 17 -15 q4 -20 25 -20 q16 0 22 13 q8 -6 18 -2 q10 4 10 13 q18 0 18 13 q0 13 -16 13 z" fill="#fff"/></g>`;
  /* Panneau de piste */
  const panneau = (x, y, l, t, fondP = '#ffd23f', col = O) => `<path d="M${x + l / 2} ${y + 30} v22" stroke="${O}" stroke-width="6"/><rect x="${x}" y="${y}" width="${l}" height="34" rx="6" fill="${fondP}" stroke="${O}" stroke-width="4"/>${txt(x + l / 2, y + 25, t, 22, col)}`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un aéroport : une tour de contrôle, un terminal, des avions dans le ciel et des panneaux qui portent des calculs">
    <defs><linearGradient id="avCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc3f5"/><stop offset="1" stop-color="#dff4ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#avCiel)"/>
    <circle cx="1130" cy="62" r="34" fill="#ffd23f" stroke="${O}" stroke-width="4"/>
    <g class="av-nuages">${nuage(620, 70, 1)}${nuage(880, 48, .8, .9)}${nuage(1040, 150, .9)}${nuage(160, 372, .6, .7)}</g>
    <image href="${ART.img.montgolfiere}" x="980" y="30" width="80" height="114" class="av-flotte"/>
    <!-- avion et banderole -->
    <g class="av-passe"><image href="${ART.img.avionOrange}" x="556" y="66" width="164" height="100"/>
      <path d="M716 112 q14 -8 26 0" fill="none" stroke="${O}" stroke-width="3"/><path d="M742 92 h206 l-14 21 l14 21 h-206 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(838, 121, '2 + 3 × 4 = 14', 24, '#c2410c')}</g>
    <!-- collines, terminal -->
    <path d="M0 292 Q200 250 420 288 T860 280 T1200 286 V420 H0 Z" fill="#8fd07a" stroke="${O}" stroke-width="4"/>
    <g><path d="M720 214 Q830 176 960 214 V300 H720 Z" fill="#e8eef5" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="736" y="226" width="208" height="38" rx="6" fill="#58b7ea" stroke="${O}" stroke-width="4"/>${[788, 840, 892].map(x => `<path d="M${x} 226 v38" stroke="${O}" stroke-width="4"/>`).join('')}
      <rect x="812" y="270" width="56" height="30" fill="#14324f"/></g>
    <image href="${ART.img.tour}" x="606" y="150" width="82" height="172"/>
    <!-- piste -->
    <path d="M0 312 H1200 V420 H0 Z" fill="#5d6b7a" stroke="${O}" stroke-width="5"/>
    <path d="M20 364 H1200" stroke="#fff" stroke-width="9" stroke-dasharray="66 40"/>
    ${[540, 660, 780, 900, 1020, 1140].map((x, i) => `<circle class="av-balise${i % 2 ? ' av-b2' : ''}" cx="${x}" cy="326" r="7" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`).join('')}
    ${panneau(540, 262, 62, '7²')}
    <image href="${ART.img.hotesse}" x="712" y="246" width="76" height="120"/>
    <image href="${ART.img.valises}" x="792" y="318" width="54" height="62"/>
    <image href="${ART.img.voyageuse}" x="850" y="262" width="104" height="112"/>
  </svg>`;

  /* Icône du chapitre : un avion et un calcul */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#8fd3f8" stroke="${O}" stroke-width="4"/>
    <image href="${ART.img.avionOrange}" x="12" y="14" width="74" height="46"/>${txt(50, 84, '2 + 3 × 4', 19)}</svg>`;

  const tuyau = (x, op, c) => `<rect x="${x}" y="60" width="17" height="26" rx="3" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(x + 8.5, 79, op, 17, '#fff')}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une carte d'embarquement avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><g transform="rotate(-7 50 50)"><path d="M6 24 h88 v18 a8 8 0 0 0 0 16 v18 h-88 v-18 a8 8 0 0 0 0 -16 z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M6 24 h88 v12 h-88 z" fill="#2b8fd0" stroke="${O}" stroke-width="3"/>
      <path d="M66 38 v38" stroke="${O}" stroke-width="3" stroke-dasharray="4 4"/>${txt(36, 68, num, String(num).length > 2 ? 24 : 30, '#c2410c')}${txt(81, 64, '✈', 20)}</g></svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 36 34)"><rect x="6" y="16" width="64" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 18 v30" stroke="${O}" stroke-width="3"/>${txt(22, 40, '7²', 18, '#c2410c')}${txt(54, 40, '49', 18)}</g>
      <g transform="rotate(8 62 72)"><rect x="30" y="54" width="64" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 56 v30" stroke="${O}" stroke-width="3"/>${txt(46, 76, '3÷0,2', 11, '#c2410c')}${txt(78, 78, '15', 18)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dff4ff')}<image href="${ART.img.valises}" x="30" y="8" width="40" height="46"/>${tuyau(10, '+', '#2b8fd0')}${tuyau(31, '−', '#c2410c')}${tuyau(52, '×', '#2f8f4e')}${tuyau(73, '÷', '#7a4bb5')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe6fb')}<image href="${ART.img.montgolfiere}" x="10" y="10" width="42" height="60"/><image href="${ART.img.montgolfiere}" x="58" y="30" width="32" height="46"/>
      <circle cx="31" cy="32" r="13" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(31, 38, '36', 16)}<circle cx="74" cy="47" r="11" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(74, 52, '12', 13)}${txt(30, 90, '6² ?', 17, '#c2410c')}</svg>`,
    'av-tour': () => `<svg viewBox="0 0 100 100">${fond('#dff4ff')}<image href="${ART.img.tour}" x="10" y="12" width="36" height="78"/><image href="${ART.img.avionRouge}" x="46" y="14" width="46" height="28"/><circle cx="68" cy="66" r="18" fill="#ffd23f" stroke="${O}" stroke-width="4"/>${txt(68, 76, '×', 30)}</svg>`,
    'av-plan': () => `<svg viewBox="0 0 100 100">${fond('#fff6d8')}<path d="M16 78 Q30 30 52 52 T86 20" fill="none" stroke="#c2410c" stroke-width="4" stroke-dasharray="7 6"/><circle cx="16" cy="78" r="6" fill="#2f8f4e" stroke="${O}" stroke-width="3"/>${txt(34, 34, '( )', 24)}${txt(66, 82, '× 3 − 2', 17)}<image href="${ART.img.avionVert}" x="62" y="12" width="32" height="18"/></svg>`,
    'av-soute': () => `<svg viewBox="0 0 100 100">${fond('#e8eef5')}<rect x="22" y="30" width="44" height="40" fill="#a9dcff" stroke="${O}" stroke-width="4"/><rect x="66" y="30" width="18" height="40" fill="#ffd23f" stroke="${O}" stroke-width="4"/>${txt(13, 57, '7', 18, '#c2410c')}${txt(44, 24, '100', 16)}${txt(75, 24, '2', 16)}${txt(50, 88, '7 × 102', 17, '#c2410c')}</svg>`,
    'av-plein': () => `<svg viewBox="0 0 100 100">${fond('#ffe3cf')}<image href="${ART.img.citerne}" x="10" y="14" width="80" height="32"/><image href="${ART.img.jerrican}" x="12" y="50" width="38" height="40"/>${txt(68, 70, '÷ 0,5', 17)}${txt(68, 88, '× 10', 15, '#c2410c')}</svg>`,
    'av-radar': () => `<svg viewBox="0 0 100 100">${fond('#0d2b22')}<circle cx="50" cy="50" r="38" fill="#0f4a35" stroke="#7dffb0" stroke-width="2.5"/><circle cx="50" cy="50" r="22" fill="none" stroke="#7dffb0" stroke-width="1.5"/><path d="M50 50 L50 12 A38 38 0 0 1 80 27 Z" fill="#7dffb0" opacity=".45"/>${txt(36, 42, '7²', 17, '#fff')}${txt(62, 74, '2³', 17, '#ffd23f')}</svg>`
  };

  /* Tapis à bagages (pour le jeu de tri), avec son étiquette */
  const COUL = { Somme: '#2b8fd0', Différence: '#c2410c', Produit: '#2f8f4e', Quotient: '#7a4bb5' };
  ART.chest = label => `<div class="av-tapis" aria-hidden="true"><svg viewBox="0 0 200 130">
      <path d="M26 6 H174 V74 H26 Z" fill="${COUL[label] || '#2b8fd0'}" stroke="${O}" stroke-width="5"/><path d="M44 40 H156 V74 H44 Z" fill="${O}"/>${[60, 80, 100, 120, 140].map(x => `<path d="M${x} 40 V66" stroke="#8d9db0" stroke-width="9"/>`).join('')}
      <path d="M36 74 H164 L186 118 H14 Z" fill="#5d6b7a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M31 86 H169 M25 100 H175" stroke="#93a2b3" stroke-width="4"/></svg>
    <span class="av-pancarte">${label}</span></div>`;

  /* Décor du jeu de bulles : le ciel au-dessus de l'aérodrome */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#bfe6fb"/>${nuage(140, 170, 1.2, .8)}${nuage(560, 130, 1, .8)}${nuage(380, 280, 1.4, .7)}${nuage(700, 310, 1, .7)}
    <path d="M0 430 Q200 396 420 428 T800 420 V500 H0 Z" fill="#8fd07a" stroke="${O}" stroke-width="4"/><path d="M0 462 H800 V500 H0 Z" fill="#5d6b7a" stroke="${O}" stroke-width="4"/><path d="M10 482 H800" stroke="#fff" stroke-width="5" stroke-dasharray="40 26"/></svg>`;

  /* Manche à air qui souffle vers la montgolfière visée (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><path d="M0 0 V58" stroke="${O}" stroke-width="9"/><path d="M0 0 V58" stroke="#fff" stroke-width="3"/>
    <g class="barrel"><path d="M0 -17 L56 -9 V9 L0 17 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M2 -16 L14 -14.5 V14.5 L2 16 Z M26 -13 L38 -11 V11 L26 13 Z M48 -10 L55 -9 V9 L48 10 Z" fill="#e8590c"/></g>
    <circle r="7" fill="#ffd23f" stroke="${O}" stroke-width="4"/></svg>`;

  const c = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    c('pilote.png', 'African Pilot', 'andinuryadin', 269595, 'Mascotte : page du chapitre et écrans de fin'),
    c('avion-orange.png', 'funny airplane one', 'martin74', 174204, 'Scène du chapitre, la tour de contrôle'),
    c('avion-vert.png', 'funny airplane two', 'martin74', 174205, 'La tour de contrôle, le plan de vol'),
    c('avion-rouge.png', 'funny airplane', 'j4p4n', 174207, 'La tour de contrôle, le plein de kérosène'),
    c('hotesse.png', 'Pulling luggage (#3)', 'oksmith', 298563, 'Scène du chapitre, le plan de vol'),
    c('hotesse-salut.png', 'Flight Attendant (#1)', 'oksmith', 303342, 'Carte du carnet de cours'),
    c('voyageuse.png', 'Pulling luggage (#1)', 'oksmith', 297374, 'Scène du chapitre'),
    c('tour.png', 'Airport Control Tower', 'derkommander0916', 216736, 'Scène du chapitre, la tour de contrôle'),
    c('valises.png', 'Suitcases', 'gnokii', 170989, 'Scène du chapitre, la soute à bagages'),
    c('valise-verte.png', 'Travel Suitcase', 'GDJ', 221896, 'La soute à bagages'),
    c('citerne.png', 'Tanker Truck', 'algotruneman', 270027, 'Le plein de kérosène'),
    c('montgolfiere.png', 'Hot Air Balloon - Colour Remix', 'GDJ', 354854, 'Scène du chapitre, le meeting des montgolfières'),
    c('jerrican.png', 'Jerrican', 'bersace', 204479, 'Le plein de kérosène'),
    c('passeport.png', 'Simple Passport', 'mrjeremiahross', 296026, 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.aeroport = ART;
})(window.MJ);
