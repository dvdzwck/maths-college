/* Univers « L’Usine des robots » (3e · chapitre 5 Calcul littéral : distributivité simple et double).
   Une usine joyeuse : engrenages qui tournent, tapis roulant chargé de caisses-expressions, bras robotisé
   qui « distribue » le facteur sur chaque terme, écrans de contrôle et robots ouvriers.
   Palette : bleu acier, orange, turquoise, jaune signalisation. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#1e2a44'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/robots/. */
  const IMG = 'img/robots/';
  ART.img = {
    robotBleu: IMG + 'robot-bleu.png',
    robotEcran: IMG + 'robot-ecran.png',
    robotOrange: IMG + 'robot-orange.png',
    petitRobot: IMG + 'petit-robot.png',
    robotProfil: IMG + 'robot-profil.png',
    robotPince: IMG + 'robot-pince.png',
    robotR01: IMG + 'robot-r01.png',
    chaine: IMG + 'chaine.png',
    ampoule: IMG + 'ampoule.png',
    caisse: IMG + 'caisse-outils.png'
  };
  ART.img.carnet = ART.img.caisse;        // image du carnet de cours
  ART.img.guide = ART.img.robotEcran;     // image à droite de la carte du carnet
  ART.mascot = ART.img.robotBleu;
  ART.mascotAlt = 'Disto, le robot distributeur, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Engrenage de rayon r (dents carrées), centré en (cx, cy) */
  const engrenage = (cx, cy, r, dents, coul, classe = '') => {
    let d = '';
    for (let i = 0; i < dents * 2; i++) {
      const a = i * Math.PI / dents, R = i % 2 ? r : r + r * .22;
      const a2 = a + Math.PI / dents;
      d += `${i ? 'L' : 'M'}${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)} L${(cx + R * Math.cos(a2)).toFixed(1)} ${(cy + R * Math.sin(a2)).toFixed(1)} `;
    }
    return `<g class="${classe}" style="transform-origin:${cx}px ${cy}px"><path d="${d}Z" fill="${coul}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="${cx}" cy="${cy}" r="${r * .35}" fill="#e9eef6" stroke="${O}" stroke-width="4"/></g>`;
  };
  /* Caisse portant une expression */
  const caisse = (x, y, w, t, coul = '#f6b24a') => `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="54" rx="6" fill="${coul}" stroke="${O}" stroke-width="4"/>
    <path d="M6 10 h${w - 12} M6 44 h${w - 12}" stroke="${O}" stroke-width="2" opacity=".35"/>
    ${txt(w / 2, 36, t, 20)}</g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une usine de robots : des engrenages qui tournent, un tapis roulant chargé de caisses qui portent des expressions, un bras robotisé et des robots ouvriers">
    <defs><linearGradient id="roMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8f2"/><stop offset="1" stop-color="#dff3fb"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#roMur)"/>
    <!-- panneaux du mur et verrière -->
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${20 + i * 200}" y="20" width="170" height="90" rx="8" fill="#c6ebfa" stroke="${O}" stroke-width="3" opacity=".75"/><path d="M${105 + i * 200} 20 v90 M${20 + i * 200} 65 h170" stroke="${O}" stroke-width="2" opacity=".35"/>`).join('')}
    <!-- engrenages -->
    ${engrenage(110, 190, 52, 10, '#f6b24a', 'ro-tourne')}
    ${engrenage(196, 128, 32, 8, '#3fb8af', 'ro-tourne-inv')}
    ${engrenage(1110, 200, 46, 9, '#3fb8af', 'ro-tourne-inv')}
    <!-- écran de contrôle : la distributivité -->
    <g transform="translate(430 46)">
      <rect width="340" height="132" rx="14" fill="#1e2a44" stroke="${O}" stroke-width="5"/>
      <rect x="12" y="12" width="316" height="108" rx="8" fill="#123d4f"/>
      ${txt(170, 58, '<tspan class="ro-var-svg">k</tspan>(<tspan class="ro-var-svg">a</tspan> + <tspan class="ro-var-svg">b</tspan>)', 30, '#7ff0d8')}
      ${txt(170, 102, '= <tspan class="ro-var-svg">ka</tspan> + <tspan class="ro-var-svg">kb</tspan>', 30, '#ffd84a')}
      <path d="M128 28 q30 -18 52 6 M128 28 q70 -30 110 6" stroke="#ff7b54" stroke-width="3" fill="none" class="ro-fleches"/>
      <circle cx="318" cy="22" r="5" fill="#ff5d5d" class="ro-led"/>
    </g>
    <!-- sol et tapis roulant -->
    <rect x="0" y="330" width="1200" height="90" fill="#8aa3b8" stroke="${O}" stroke-width="4"/>
    <path d="M0 360 H1200" stroke="${O}" stroke-width="2" opacity=".3"/>
    <rect x="250" y="290" width="760" height="30" rx="15" fill="#3c4a63" stroke="${O}" stroke-width="4"/>
    <g class="ro-rouleaux">${Array.from({ length: 14 }, (_, i) => `<circle cx="${270 + i * 55}" cy="305" r="9" fill="#9aa8bd" stroke="${O}" stroke-width="2.5"/>`).join('')}</g>
    <path d="M300 320 v40 M960 320 v40" stroke="${O}" stroke-width="10"/>
    <g class="ro-defile">
      ${caisse(300, 236, 130, '3(<tspan class="ro-var-svg">x</tspan> + 2)')}
      ${caisse(480, 236, 120, '3<tspan class="ro-var-svg">x</tspan> + 6', '#7ed3f4')}
      ${caisse(650, 236, 170, '(<tspan class="ro-var-svg">x</tspan> + 1)(<tspan class="ro-var-svg">x</tspan> + 2)', '#b5e48c')}
    </g>
    <!-- robots -->
    <image href="${ART.img.robotPince}" x="850" y="140" width="190" height="138"/>
    <image href="${ART.img.robotOrange}" x="250" y="96" width="140" height="181" class="ro-balance"/>
    <image href="${ART.img.petitRobot}" x="1030" y="270" width="104" height="130" class="ro-roule"/>
    <image href="${ART.img.robotEcran}" x="40" y="250" width="120" height="142" class="ro-balance ro-b2"/>
  </svg>`;

  /* Icône du chapitre : un bras qui distribue */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#dff3fb" stroke="${O}" stroke-width="4"/>
    ${txt(50, 70, '<tspan class="ro-var-svg">k</tspan>(<tspan class="ro-var-svg">a</tspan>+<tspan class="ro-var-svg">b</tspan>)', 24)}
    <path d="M30 46 q14 -22 30 0 M30 46 q30 -34 52 0" stroke="#ff7b54" stroke-width="3.5" fill="none"/>
    <path d="M56 42 l5 5 l3 -7 M78 42 l5 5 l3 -7" stroke="#ff7b54" stroke-width="3" fill="none"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un écran avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <rect x="10" y="14" width="80" height="58" rx="10" fill="#1e2a44" stroke="${O}" stroke-width="4"/>
      <rect x="18" y="22" width="64" height="42" rx="6" fill="#123d4f"/>
      <path d="M40 72 v12 M60 72 v12 M30 88 h40" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
      ${txt(50, 55, num, String(num).length > 2 ? 22 : 28, '#7ff0d8')}
    </svg>`,
    /* Deux dominos : une forme développée, une forme factorisée */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="4" y="34" width="62" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(19, 54, '3(x+1)', 9, '#e8590c')}${txt(51, 54, '3x+3', 10, '#1d6fa3')}</g>
      <g transform="rotate(10 68 50)"><rect x="36" y="40" width="62" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M67 42 v26" stroke="${O}" stroke-width="3"/>
        ${txt(51, 60, '3+3x', 10, '#1d6fa3')}${txt(83, 60, 'x²+x', 10, '#e8590c')}</g>
    </svg>`,
    /* Tri : trois bacs de pièces */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dff3fb')}
      ${[0, 1, 2].map(i => `<path d="M${10 + i * 28} 54 h24 l-3 28 h-18 z" fill="${['#f6b24a', '#7ed3f4', '#b5e48c'][i]}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`).join('')}
      ${engrenage(50, 32, 11, 7, '#9aa8bd')}</svg>`,
    /* Les bulles d'huile */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#dff3fb')}
      <circle cx="34" cy="34" r="16" fill="#ffe9a8" stroke="${O}" stroke-width="3"/><circle cx="68" cy="28" r="13" fill="#ffe9a8" stroke="${O}" stroke-width="3"/>
      ${txt(34, 39, '6x', 13)}${txt(68, 33, 'x²', 12)}
      <path d="M30 86 l14 -18 h18 l6 -8 l4 3 l-6 9 v14 z" fill="#9aa8bd" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`,
    /* Le robot inverseur : des signes qui se retournent */
    inverseur: () => `<svg viewBox="0 0 100 100">${fond('#ffe2d6')}
      ${txt(50, 44, '−( + −)', 20)}
      <path d="M30 62 a20 14 0 1 0 40 0" fill="none" stroke="#e8590c" stroke-width="4"/><path d="M66 56 l5 7 l-8 2" fill="none" stroke="#e8590c" stroke-width="4"/>
      ${txt(50, 88, '− +', 20, '#1d6fa3')}</svg>`,
    /* Le bras distributeur */
    distributeur: () => `<svg viewBox="0 0 100 100">${fond('#dff3fb')}
      <path d="M14 88 h28 M28 88 v-30 l24 -22 l20 10" stroke="${O}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M28 58 v-30 l24 -22 l20 10" stroke="#f6b24a" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 30)"/>
      <circle cx="28" cy="58" r="6" fill="#3fb8af" stroke="${O}" stroke-width="3"/><circle cx="52" cy="36" r="6" fill="#3fb8af" stroke="${O}" stroke-width="3"/>
      <path d="M72 46 l8 6 M72 46 l2 10" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
      ${txt(78, 82, 'k×', 16, '#e8590c')}</svg>`,
    /* Les panneaux solaires : le rectangle des aires 2 × 2 */
    grille: () => `<svg viewBox="0 0 100 100">${fond('#fff4c2')}
      <rect x="22" y="22" width="40" height="34" fill="#1d6fa3" stroke="${O}" stroke-width="3"/><rect x="62" y="22" width="24" height="34" fill="#3fb8af" stroke="${O}" stroke-width="3"/>
      <rect x="22" y="56" width="40" height="24" fill="#3fb8af" stroke="${O}" stroke-width="3"/><rect x="62" y="56" width="24" height="24" fill="#1d6fa3" stroke="${O}" stroke-width="3"/>
      ${txt(42, 44, 'x²', 14, '#fff')}${txt(74, 73, '6', 13, '#fff')}${txt(42, 17, 'x', 12)}${txt(74, 17, '3', 12)}${txt(14, 44, 'x', 12)}${txt(14, 73, '2', 12)}</svg>`,
    /* La chaîne de montage */
    chaine: () => `<svg viewBox="0 0 100 100">${fond('#dff3fb')}
      <rect x="8" y="64" width="84" height="12" rx="6" fill="#3c4a63" stroke="${O}" stroke-width="3"/>
      ${[0, 1, 2].map(i => `<rect x="${12 + i * 28}" y="${38 + (i % 2) * 4}" width="22" height="22" rx="3" fill="${['#f6b24a', '#7ed3f4', '#b5e48c'][i]}" stroke="${O}" stroke-width="3"/>`).join('')}
      ${txt(50, 26, '= ?', 18, '#e8590c')}</svg>`,
    /* Le robot démonstrateur : une ampoule et un « CQFD » */
    demonstrateur: () => `<svg viewBox="0 0 100 100">${fond('#fff4c2')}
      <circle cx="50" cy="40" r="20" fill="#ffd84a" stroke="${O}" stroke-width="4"/><path d="M42 60 h16 v12 h-16 z" fill="#9aa8bd" stroke="${O}" stroke-width="3"/>
      <path d="M50 12 v-4 M24 24 l-4 -4 M76 24 l4 -4" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
      ${txt(50, 92, 'pour tout n', 12)}</svg>`
  };

  /* Robot-bac (pour le jeu de tri), avec son écran */
  ART.chest = label => `<div class="ro-bac" aria-hidden="true">
    <svg viewBox="0 0 200 140">
      <path d="M100 6 v14" stroke="${O}" stroke-width="4"/><circle cx="100" cy="6" r="5" fill="#ff5d5d" stroke="${O}" stroke-width="2"/>
      <rect x="20" y="20" width="160" height="70" rx="14" fill="#9aa8bd" stroke="${O}" stroke-width="4"/>
      <rect x="32" y="30" width="136" height="50" rx="8" fill="#123d4f"/>
      <path d="M40 90 l10 44 h100 l10 -44 z" fill="#f6b24a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M58 104 h84" stroke="${O}" stroke-width="3" opacity=".4"/>
    </svg>
    <span class="ro-ecran">${label}</span></div>`;

  /* Décor du jeu de bulles : l'atelier et ses tuyaux */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#dff3fb"/>
    <path d="M0 80 H260 V0 M800 140 H620 V0" stroke="#9aa8bd" stroke-width="22" fill="none"/>
    <path d="M0 80 H260 V0 M800 140 H620 V0" stroke="${O}" stroke-width="3" fill="none" opacity=".4"/>
    <g opacity=".35">${engrenage(90, 300, 60, 10, '#f6b24a', 'ro-tourne')}${engrenage(700, 330, 50, 9, '#3fb8af', 'ro-tourne-inv')}</g>
    <rect x="0" y="440" width="800" height="60" fill="#8aa3b8" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Burette d'huile (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <path d="M0 -6 L50 -3 L50 3 L0 6 Z" fill="#9aa8bd" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="52" cy="0" r="4" fill="#ffd84a" stroke="${O}" stroke-width="2"/>
    </g>
    <circle r="22" fill="#f6b24a" stroke="${O}" stroke-width="4"/>
    <circle r="8" fill="#ffe9a8"/>
  </svg>`;

  ART.credits = [
    { fichier: 'robot-bleu.png', titre: 'Blue Robot', auteur: 'anarres', site: 'Openclipart', url: 'https://openclipart.org/detail/191072/blue-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'robot-ecran.png', titre: 'cartoon robot', auteur: 'Merlin2525', site: 'Openclipart', url: 'https://openclipart.org/detail/170101/cartoon-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carte du carnet de cours' },
    { fichier: 'robot-orange.png', titre: 'Orange Cartoon Robot', auteur: 'wildchief', site: 'Openclipart', url: 'https://openclipart.org/detail/327479/orange-cartoon-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le robot démonstrateur' },
    { fichier: 'petit-robot.png', titre: 'Little robot', auteur: 'anarres', site: 'Openclipart', url: 'https://openclipart.org/detail/183121/little-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la chaîne de montage' },
    { fichier: 'robot-profil.png', titre: 'Little robot', auteur: 'anarres', site: 'Openclipart', url: 'https://openclipart.org/detail/190531/little-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Le robot inverseur' },
    { fichier: 'robot-pince.png', titre: 'Robot with a claw', auteur: 'Silveira_Neto', site: 'Openclipart', url: 'https://openclipart.org/detail/21684/robot-with-a-claw', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le bras distributeur' },
    { fichier: 'robot-r01.png', titre: 'Standing Robot', auteur: 'oksmith', site: 'Openclipart', url: 'https://openclipart.org/detail/297959/standing-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Les panneaux solaires' },
    { fichier: 'chaine.png', titre: 'conveyor with robot arm', auteur: 'jiricek72', site: 'Openclipart', url: 'https://openclipart.org/detail/250760/conveyor-with-robot-arm', licence: 'CC0 1.0 (domaine public)', usage: 'La chaîne de montage' },
    { fichier: 'ampoule.png', titre: 'Anthropomorphic Cartoon Light Bulb', auteur: 'Vookimedlo', site: 'Openclipart', url: 'https://openclipart.org/detail/269989/anthropomorphic-cartoon-light-bulb', licence: 'CC0 1.0 (domaine public)', usage: 'Le robot démonstrateur' },
    { fichier: 'caisse-outils.png', titre: 'Red Toolbox', auteur: 'mi_brami', site: 'Openclipart', url: 'https://openclipart.org/detail/148555/red-toolbox', licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.robots = ART;
})(window.MJ);
