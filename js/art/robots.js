/* Univers « L’Atelier des robots » (3e · chapitre 4 Algorithmique : Scratch, déplacements et boucles).
   Un atelier lumineux où l’on programme des robots : écran de code avec des blocs, tapis roulant, engrenages,
   sol quadrillé comme la scène de Scratch, et Pixel, le petit robot bleu, mascotte du chapitre.
   Palette : les couleurs des familles de blocs (bleu mouvement, vert stylo, orange contrôle et variables, jaune événements),
   sur fond bleu ciel ; contours bleu nuit épais. */
(function (MJ) {
  const O = '#1d2b53'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/robots/. */
  const IMG = 'img/robots/';
  ART.img = {
    pixel: IMG + 'robot-bleu.png',
    r01: IMG + 'robot-r01.png',
    colore: IMG + 'robot-colore.png',
    gris: IMG + 'robot-gris.png',
    orange: IMG + 'robot-orange.png',
    crayon: IMG + 'crayon.png',
    engrenages: IMG + 'engrenages.png',
    ordinateur: IMG + 'ordinateur.png',
    ampoule: IMG + 'ampoule.png',
    convoyeur: IMG + 'convoyeur.png'
  };
  ART.img.carnet = ART.img.ordinateur;   // image du carnet de cours
  ART.img.guide = ART.img.r01;           // image à droite de la carte du carnet
  ART.mascot = ART.img.pixel;
  ART.mascotAlt = 'Pixel, le petit robot bleu, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const BLEU = '#4c97ff', VERT = '#0fbd8c', ORANGE = '#ffab19', VAR = '#ff8c1a', JAUNE = '#ffbf00', VIOLET = '#9966ff';
  /* Un bloc de code dessiné (avec son encoche) */
  const blocSvg = (x, y, w, c, t, ts = 13) => `<path d="M${x} ${y} h10 l4 4 h10 l4 -4 h${w - 28} v24 h${-(w - 28)} l-4 4 h-10 l-4 -4 h-10 z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>${txt(x + w / 2, y + 17, t, ts, '#fff')}`;
  /* Engrenage dessiné */
  const roue = (cx, cy, r, c, n = 8, cl = '') => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, a1 = a - Math.PI / n / 2, a2 = a + Math.PI / n / 2;
      d += `${i ? 'L' : 'M'}${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} L${cx + (r + r * .28) * Math.cos(a1 + .08)} ${cy + (r + r * .28) * Math.sin(a1 + .08)} L${cx + (r + r * .28) * Math.cos(a2 - .08)} ${cy + (r + r * .28) * Math.sin(a2 - .08)} L${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)} `;
    }
    return `<g class="${cl}" style="transform-origin:${cx}px ${cy}px"><path d="${d}Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${r * .38}" fill="#eef4ff" stroke="${O}" stroke-width="3"/></g>`;
  };
  ART.blocSvg = blocSvg;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="L’atelier des robots : un écran avec des blocs de programme, un tapis roulant, des engrenages, un sol quadrillé où Pixel le robot trace un carré">
    <defs>
      <linearGradient id="roMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3ff"/><stop offset="1" stop-color="#eef4ff"/></linearGradient>
      <pattern id="roSol" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#dbe8ff"/><path d="M40 0 V40 M0 40 H40" stroke="#a9c3f0" stroke-width="2"/></pattern>
    </defs>
    <rect width="1200" height="420" fill="url(#roMur)"/>
    ${roue(90, 70, 40, '#b5c7e6', 10, 'ro-tourne')}${roue(150, 120, 26, '#ffd27a', 8, 'ro-tourne-inv')}
    ${roue(1130, 80, 34, '#b5c7e6', 9, 'ro-tourne-inv')}
    <!-- l'écran de code -->
    <g transform="translate(380 26)">
      <rect width="440" height="200" rx="18" fill="#fff" stroke="${O}" stroke-width="6"/>
      <rect x="0" y="0" width="440" height="34" rx="16" fill="${BLEU}" stroke="${O}" stroke-width="6"/>
      <circle cx="24" cy="17" r="7" fill="#ff6b6b"/><circle cx="46" cy="17" r="7" fill="${JAUNE}"/><circle cx="68" cy="17" r="7" fill="${VERT}"/>
      ${txt(250, 24, 'programme.sb3', 16, '#fff')}
      <path d="M30 52 q0 -10 10 -10 h120 q10 0 10 10 v14 h-140 z" fill="${JAUNE}" stroke="${O}" stroke-width="2"/>${txt(100, 61, 'quand ⚑ est cliqué', 12, '#fff')}
      ${blocSvg(30, 68, 170, VERT, 'stylo en position d’écriture', 11)}
      <path d="M30 96 h170 v24 h-150 v40 h150 v14 h-170 z" fill="${ORANGE}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>${txt(100, 113, 'répéter 4 fois', 13, '#fff')}
      ${blocSvg(50, 120, 150, BLEU, 'avancer de 80')}
      ${blocSvg(50, 144, 150, BLEU, 'tourner ↻ de 90')}
      <!-- la mini-scène -->
      <rect x="230" y="50" width="190" height="130" rx="8" fill="#f3f8ff" stroke="${O}" stroke-width="3"/>
      <path d="M325 50 v130 M230 115 h190" stroke="#a9c3f0" stroke-width="2"/>
      <path d="M290 85 h70 v70 h-70 z" fill="none" stroke="${VERT}" stroke-width="5" stroke-linejoin="round" class="ro-carre-anim"/>
      <circle cx="290" cy="85" r="7" fill="${VAR}" stroke="${O}" stroke-width="2"/>
    </g>
    <path d="M560 226 v24 M640 226 v24" stroke="${O}" stroke-width="10"/><rect x="530" y="244" width="140" height="14" rx="6" fill="#7f93b8" stroke="${O}" stroke-width="4"/>
    <!-- sol quadrillé -->
    <path d="M0 300 H1200 V420 H0 Z" fill="url(#roSol)" stroke="${O}" stroke-width="5"/>
    <path d="M330 392 h120 v-70 h-120 z" fill="none" stroke="${BLEU}" stroke-width="6" stroke-dasharray="14 10" stroke-linejoin="round"/>
    <!-- les robots -->
    <image href="${ART.img.convoyeur}" x="0" y="238" width="290" height="95"/>
    <image href="${ART.img.r01}" x="250" y="150" width="96" height="173" class="ro-salue"/>
    <image href="${ART.img.ordinateur}" x="470" y="300" width="110" height="110"/>
    <image href="${ART.img.colore}" x="850" y="168" width="98" height="152" class="ro-danse"/>
    <image href="${ART.img.gris}" x="975" y="176" width="86" height="142"/>
    <image href="${ART.img.orange}" x="1080" y="186" width="104" height="134" class="ro-salue" style="animation-delay:.8s"/>
    <image href="${ART.img.crayon}" x="700" y="290" width="110" height="110" class="ro-danse" style="animation-delay:.4s"/>
    <image href="${ART.img.ampoule}" x="830" y="40" width="70" height="74" class="ro-ampoule"/>
  </svg>`;

  /* Icône du chapitre : un bloc « répéter » avec un carré */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#dbe8ff" stroke="${O}" stroke-width="4"/>
    <path d="M18 24 h60 v14 h-48 v22 h48 v14 h-60 z" fill="${ORANGE}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="30" y="40" width="40" height="18" rx="3" fill="${BLEU}" stroke="${O}" stroke-width="3"/>
    <path d="M54 46 l8 4 l-8 4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </svg>`;

  /* Petit robot vu de dessus (comme sur la scène des jeux) */
  const robotDessus = (x, y, d, k = 1) => `<g transform="translate(${x} ${y}) rotate(${d}) scale(${k})">
      <path d="M0 -31 l10 12 h-20 z" fill="${VAR}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="-19" y="-9" width="7" height="20" rx="3" fill="${O}"/><rect x="12" y="-9" width="7" height="20" rx="3" fill="${O}"/>
      <rect x="-14" y="-17" width="28" height="30" rx="9" fill="${BLEU}" stroke="${O}" stroke-width="3"/>
      <circle cx="-6" cy="-8" r="4" fill="#fff"/><circle cx="6" cy="-8" r="4" fill="#fff"/></g>`;

  /* Icônes des jeux */
  ART.icon = {
    'ro-panne': () => `<svg viewBox="0 0 100 100">${fond('#eef4ff')}<rect x="12" y="16" width="54" height="17" rx="5" fill="#4c97ff" stroke="${O}" stroke-width="3"/><rect x="12" y="38" width="54" height="17" rx="5" fill="#ff8787" stroke="${O}" stroke-width="3"/><rect x="12" y="60" width="54" height="17" rx="5" fill="#ffab19" stroke="${O}" stroke-width="3"/><path d="M32 41 l12 11 m0 -11 l-12 11" stroke="#fff" stroke-width="4" stroke-linecap="round"/><image href="${ART.img.gris}" x="56" y="46" width="40" height="46"/></svg>`,
    /* Exercice de cours : un bloc numéroté */
    exo: num => `<svg viewBox="0 0 100 100">${fond('#eef4ff')}
      <path d="M14 34 h14 l5 6 h14 l5 -6 h34 v34 h-34 l-5 6 h-14 l-5 -6 h-14 z" fill="${BLEU}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      ${txt(50, 63, num, String(num).length > 2 ? 24 : 30, '#fff')}
    </svg>`,
    /* Dominos : un hexagone et « 60° » */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        <path d="M15 49 l3 -6 h7 l3 6 l-3 6 h-7 z" fill="none" stroke="${BLEU}" stroke-width="2.5"/>${txt(50, 54, '60°', 11, VAR)}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, '÷6', 13, VIOLET)}${txt(84, 58, '90°', 11, VAR)}</g>
    </svg>`,
    /* Tri : trois bacs */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#eef4ff')}
      ${[0, 1, 2].map(i => `<path d="M${10 + i * 28} 52 h24 l-3 32 h-18 z" fill="${[BLEU, VERT, VAR][i]}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`).join('')}
      <path d="M17 44 l5 -10 l5 10 z M47 34 h10 v10 h-10 z" fill="none" stroke="${O}" stroke-width="2.5"/><path d="M76 34 l4 -3 h5 l4 3 l-4 7 h-5 z" fill="none" stroke="${O}" stroke-width="2.5"/>
    </svg>`,
    /* Bulles : des boulons qui montent */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#dbe8ff')}
      <path d="M22 22 l10 -6 l10 6 v12 l-10 6 l-10 -6 z" fill="#c9d6ea" stroke="${O}" stroke-width="3"/><circle cx="32" cy="28" r="4" fill="#fff" stroke="${O}" stroke-width="2"/>
      <path d="M58 34 l10 -6 l10 6 v12 l-10 6 l-10 -6 z" fill="#ffd27a" stroke="${O}" stroke-width="3"/>${txt(68, 46, '90', 10)}
      <path d="M50 90 v-14 M42 84 a8 8 0 0 1 16 0" stroke="${O}" stroke-width="4" fill="none"/><path d="M40 78 h6 M54 78 h6" stroke="#e03131" stroke-width="5"/></svg>`,
    /* Où va le robot ? Un robot sur une grille et un point d'interrogation */
    pilote: () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      <path d="M4 36 H96 M4 66 H96 M36 4 V96 M66 4 V96" stroke="#a9c3f0" stroke-width="2"/>
      ${robotDessus(36, 66, 90, .8)}
      <path d="M50 66 h16 v-30" stroke="${VERT}" stroke-width="4" stroke-dasharray="6 5" fill="none"/>
      <circle cx="66" cy="36" r="12" fill="${JAUNE}" stroke="${O}" stroke-width="3"/>${txt(66, 42, '?', 18)}</svg>`,
    /* La boussole : quatre flèches et les orientations */
    boussole: () => `<svg viewBox="0 0 100 100">${fond('#eef4ff')}
      <circle cx="50" cy="50" r="34" fill="#fff" stroke="${O}" stroke-width="3"/>
      ${txt(50, 26, '0', 12)}${txt(78, 54, '90', 12)}${txt(50, 84, '180', 12)}${txt(21, 54, '−90', 11)}
      <path d="M50 50 L64 36" stroke="${VAR}" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="6" fill="${BLEU}" stroke="${O}" stroke-width="2"/></svg>`,
    /* Programme le robot : des blocs et une batterie */
    programme: () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      ${blocSvg(10, 16, 60, JAUNE, '⚑', 12)}${blocSvg(10, 42, 60, BLEU, 'avancer', 11)}${blocSvg(10, 66, 60, BLEU, '↻ 90', 11)}
      <rect x="76" y="40" width="16" height="30" rx="3" fill="${VERT}" stroke="${O}" stroke-width="3"/><rect x="80" y="35" width="8" height="5" fill="${O}"/>
      <path d="M85 46 l-4 8 h6 l-4 8" stroke="#fff" stroke-width="2.5" fill="none"/></svg>`,
    /* La fabrique de polygones : un pentagone qui se referme */
    polygones: () => `<svg viewBox="0 0 100 100">${fond('#fff7e6')}
      <path d="M50 18 L82 41 L70 79 L30 79 L18 41 Z" fill="#dbe8ff" stroke="${BLEU}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M82 41 l10 7" stroke="${VAR}" stroke-width="3" stroke-dasharray="3 3"/>${txt(50, 58, '72°', 16, VAR)}
      <circle cx="50" cy="18" r="6" fill="${VAR}" stroke="${O}" stroke-width="2"/></svg>`,
    /* La mémoire du robot : une variable */
    memoire: () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      <rect x="12" y="28" width="76" height="44" rx="10" fill="#eef4ff" stroke="${O}" stroke-width="3"/>
      ${txt(36, 56, 'côté', 14)}<rect x="56" y="38" width="26" height="24" rx="12" fill="${VAR}" stroke="${O}" stroke-width="2.5"/>${txt(69, 56, '40', 13, '#fff')}
      <path d="M20 86 h60" stroke="${VAR}" stroke-width="4" stroke-dasharray="8 6"/></svg>`,
    bientot: () => `<img src="${ART.img.engrenages}" alt="">`
  };

  /* Bac de tri (pour le jeu de tri), avec son étiquette et la figure attendue */
  const FIG = {
    'Triangle': '<path d="M70 60 l30 -40 l30 40 z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>',
    'Carré': '<rect x="78" y="20" width="44" height="44" fill="none" stroke="#fff" stroke-width="6"/>',
    'Hexagone': '<path d="M78 42 l11 -20 h22 l11 20 l-11 20 h-22 z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>',
    'Pas fermé': '<path d="M74 58 h26 l13 -22 l-13 -22" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>'
  };
  ART.chest = label => `<div class="ro-bac" aria-hidden="true">
    <svg viewBox="0 0 200 150">
      <path d="M22 70 h156 l-14 74 h-128 z" fill="${{ Triangle: BLEU, 'Carré': VERT, Hexagone: VIOLET }[label] || VAR}" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="12" y="60" width="176" height="18" rx="6" fill="#dbe8ff" stroke="${O}" stroke-width="6"/>
      <g transform="translate(0 4)"><rect x="60" y="8" width="80" height="62" rx="10" fill="${O}" opacity=".9"/>${FIG[label] || ''}</g>
    </svg>
    <span class="ro-panneau">${label}</span></div>`;

  /* Décor du jeu de bulles : l'atelier, avec des engrenages au mur */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="roBul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc2ff"/><stop offset="1" stop-color="#eef4ff"/></linearGradient>
      <pattern id="roSol2" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#dbe8ff"/><path d="M40 0 V40 M0 40 H40" stroke="#a9c3f0" stroke-width="2"/></pattern></defs>
    <rect width="800" height="500" fill="url(#roBul)"/>
    <g opacity=".45">${roue(70, 90, 46, '#ffffff', 10, 'ro-tourne')}${roue(730, 140, 36, '#ffffff', 9, 'ro-tourne-inv')}${roue(660, 60, 22, '#ffffff', 8, 'ro-tourne')}</g>
    <rect x="0" y="420" width="800" height="80" fill="url(#roSol2)" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Lance-aimant (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-9" width="44" height="18" rx="6" fill="#7f93b8" stroke="${O}" stroke-width="4"/>
      <path d="M40 -14 h10 a14 14 0 0 1 0 28 h-10 v-8 h10 a6 6 0 0 0 0 -12 h-10 z" fill="#e03131" stroke="${O}" stroke-width="3"/>
      <path d="M40 -14 h5 v8 h-5 z M40 6 h5 v8 h-5 z" fill="#fff"/>
    </g>
    <circle r="20" fill="${BLEU}" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="${JAUNE}"/>
  </svg>`;

  ART.credits = [
    { fichier: 'robot-bleu.png', titre: 'Blue Robot', auteur: 'Scout', site: 'Openclipart', url: 'https://openclipart.org/detail/191072/blue-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte (Pixel) : page du chapitre, écrans de fin' },
    { fichier: 'robot-r01.png', titre: 'Standing Robot', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/297959/standing-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carte du carnet de cours' },
    { fichier: 'robot-colore.png', titre: 'Animated Rectangle Robot', auteur: 'JayNick', site: 'Openclipart', url: 'https://openclipart.org/detail/303144/animated-rectangle-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'robot-gris.png', titre: 'cartoon robot', auteur: 'rg1024', site: 'Openclipart', url: 'https://openclipart.org/detail/60415/cartoon-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la mémoire du robot' },
    { fichier: 'robot-orange.png', titre: 'Orange Cartoon Robot', auteur: 'wildchief', site: 'Openclipart', url: 'https://openclipart.org/detail/327479/orange-cartoon-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la boussole du robot' },
    { fichier: 'crayon.png', titre: 'Happy pencil', auteur: 'jonata', site: 'Openclipart', url: 'https://openclipart.org/detail/101707/happy-pencil', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la fabrique de polygones' },
    { fichier: 'engrenages.png', titre: 'Gears', auteur: 'felipecaparelli', site: 'Openclipart', url: 'https://openclipart.org/detail/12273/gears', licence: 'CC0 1.0 (domaine public)', usage: 'Icône « bientôt »' },
    { fichier: 'ordinateur.png', titre: 'Laptop', auteur: 'b_gaultier', site: 'Openclipart', url: 'https://openclipart.org/detail/159709/laptop', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' },
    { fichier: 'ampoule.png', titre: 'Light Bulb Lit', auteur: 'maus80', site: 'Openclipart', url: 'https://openclipart.org/detail/213322/light-bulb-lit', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'convoyeur.png', titre: 'conveyor with robot arm', auteur: 'jiricek72', site: 'Openclipart', url: 'https://openclipart.org/detail/250760/conveyor-with-robot-arm', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.robots = ART;
})(window.MJ);
