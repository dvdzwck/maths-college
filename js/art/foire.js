/* Univers « La Fête foraine des statistiques » (3e · chapitre 7 Statistiques).
   Une fête foraine au coucher du soleil : grande roue, chapiteau, carrousel, stands à rayures, guirlandes.
   Chaque stand cache une série de données : pêche aux canards (fréquences), chamboule-tout (moyenne),
   file du grand huit (médiane), duel des archers (étendue) et le chat Moustache (boîte à moustaches).
   Palette : rouge forain, jaune, turquoise, violet ; contours violet nuit épais. */
(function (MJ) {
  const O = '#2b1d3f'; // couleur des contours (violet nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/foire/. */
  const IMG = 'img/foire/';
  ART.img = {
    chat: IMG + 'chat.png',
    carrousel: IMG + 'carrousel.png',
    canard: IMG + 'canard.png',
    popcorn: IMG + 'popcorn.png',
    barbe: IMG + 'barbe-a-papa.png',
    chapiteau: IMG + 'chapiteau.png',
    nounours: IMG + 'nounours.png',
    ballons: IMG + 'ballons.png',
    cible: IMG + 'cible.png',
    archer: IMG + 'archer.png'
  };
  ART.img.carnet = ART.img.popcorn;   // image du carnet de cours
  ART.img.guide = ART.img.nounours;   // image à droite de la carte du carnet
  ART.mascot = ART.img.chat;
  ART.mascotAlt = 'Moustache, le chat de la fête foraine, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const COUL = ['#e63946', '#ffc93c', '#2ec4b6', '#7b2cbf', '#ff7eb6', '#3a86ff'];
  /* Guirlande d'ampoules */
  const guirlande = (x0, y0, w, n, creux = 30) => {
    let s = `<path d="M${x0} ${y0} Q${x0 + w / 2} ${y0 + 2 * creux} ${x0 + w} ${y0}" stroke="${O}" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, x = x0 + t * w, y = y0 + 2 * creux * 2 * t * (1 - t);
      s += `<circle cx="${x}" cy="${y + 5}" r="5" fill="${COUL[i % 4]}" stroke="${O}" stroke-width="1.5" class="fo-ampoule" style="animation-delay:${(i % 3) * .4}s"/>`;
    }
    return s;
  };
  /* Auvent à rayures d'un stand */
  const auvent = (x, y, w, c1, c2) => {
    const n = 6, d = w / n;
    let s = '';
    for (let i = 0; i < n; i++) s += `<path d="M${x + i * d} ${y} h${d} v26 q${-d / 2} 14 ${-d} 0 z" fill="${i % 2 ? c2 : c1}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
    return s;
  };
  /* Grande roue dessinée (les nacelles tournent avec la roue) */
  const roue = (cx, cy, r) => {
    let rayons = '', nacelles = '';
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      rayons += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${O}" stroke-width="3"/>`;
      nacelles += `<g transform="translate(${x} ${y})"><rect x="-13" y="0" width="26" height="20" rx="6" fill="${COUL[i % 6]}" stroke="${O}" stroke-width="3"/></g>`;
    }
    return `<path d="M${cx - 60} ${cy + r + 70} L${cx} ${cy} L${cx + 60} ${cy + r + 70}" fill="none" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>
      <g class="fo-roue" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffc93c" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${O}" stroke-width="2"/>${rayons}${nacelles}</g>
      <circle cx="${cx}" cy="${cy}" r="12" fill="#e63946" stroke="${O}" stroke-width="4"/>`;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une fête foraine au coucher du soleil : une grande roue, un chapiteau rayé, un carrousel, des stands, des ballons et un panneau qui affiche une boîte à moustaches">
    <defs><linearGradient id="foCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a9e"/><stop offset=".55" stop-color="#ff7eb6"/><stop offset="1" stop-color="#ffc97a"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#foCiel)"/>
    <g fill="#fff" opacity=".85" class="fo-etoiles"><circle cx="80" cy="40" r="2"/><circle cx="240" cy="70" r="2.5"/><circle cx="420" cy="30" r="2"/><circle cx="1000" cy="50" r="2.5"/><circle cx="1130" cy="90" r="2"/><circle cx="760" cy="24" r="2"/></g>
    ${roue(980, 170, 120)}
    <image href="${ART.img.chapiteau}" x="40" y="150" width="230" height="214"/>
    <!-- panneau des scores : une boîte à moustaches -->
    <g transform="translate(450 30)">
      <rect width="300" height="128" rx="14" fill="#fff8ec" stroke="${O}" stroke-width="6"/>
      ${txt(150, 32, 'Temps d’attente (min)', 20)}
      <path d="M30 96 H270" stroke="${O}" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${30 + i * 30} 90 v12" stroke="${O}" stroke-width="2"/>`).join('')}
      <path d="M54 66 H96 M186 66 H246" stroke="#2b6cb0" stroke-width="4"/>
      <path d="M54 54 v24 M246 54 v24" stroke="#2b6cb0" stroke-width="4"/>
      <rect x="96" y="48" width="90" height="36" fill="#cfe8ff" stroke="#2b6cb0" stroke-width="4"/>
      <path d="M128 48 v36" stroke="#e63946" stroke-width="5"/>
      ${txt(128, 122, 'Me', 15, '#e63946')}${txt(96, 122, 'Q₁', 14, '#2b6cb0')}${txt(186, 122, 'Q₃', 14, '#2b6cb0')}
      <path d="M110 128 v40 M190 128 v40" stroke="${O}" stroke-width="8"/>
    </g>
    ${guirlande(0, 20, 440, 14)}${guirlande(760, 16, 440, 14)}
    <!-- sol -->
    <path d="M0 330 Q600 300 1200 330 V420 H0 Z" fill="#6c4ab6" stroke="${O}" stroke-width="5"/>
    <path d="M0 360 Q600 335 1200 360" stroke="#8f6fd6" stroke-width="10" fill="none"/>
    <!-- stands -->
    <g transform="translate(300 218)">
      <rect x="0" y="22" width="150" height="102" fill="#fff8ec" stroke="${O}" stroke-width="5"/>
      ${auvent(-8, 0, 166, '#e63946', '#fff')}
      <rect x="0" y="90" width="150" height="34" fill="#2ec4b6" stroke="${O}" stroke-width="5"/>
      <image href="${ART.img.canard}" x="14" y="60" width="44" height="35" class="fo-canard"/>
      <image href="${ART.img.canard}" x="62" y="62" width="40" height="32" class="fo-canard fo-canard2" style="filter:hue-rotate(160deg)"/>
      <image href="${ART.img.canard}" x="104" y="60" width="42" height="34" class="fo-canard" style="filter:hue-rotate(-50deg) saturate(1.5)"/>
      ${txt(75, 118, 'PÊCHE AUX CANARDS', 13, O)}
    </g>
    <g transform="translate(470 230)">
      <rect x="0" y="22" width="130" height="90" fill="#fff8ec" stroke="${O}" stroke-width="5"/>
      ${auvent(-8, 0, 146, '#3a86ff', '#ffc93c')}
      <image href="${ART.img.popcorn}" x="20" y="38" width="40" height="62"/>
      <image href="${ART.img.barbe}" x="70" y="34" width="44" height="66" class="fo-barbe"/>
    </g>
    <image href="${ART.img.carrousel}" x="620" y="214" width="210" height="150"/>
    <image href="${ART.img.ballons}" x="1090" y="150" width="90" height="106" class="fo-ballons"/>
    <image href="${ART.img.nounours}" x="840" y="300" width="80" height="57"/>
  </svg>`;

  /* Icône du chapitre : un ticket avec une boîte à moustaches */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <path d="M8 22 h84 v18 a10 10 0 0 0 0 20 v18 h-84 v-18 a10 10 0 0 0 0 -20 z" fill="#ffc93c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M20 50 H34 M66 50 H80 M20 42 v16 M80 42 v16" stroke="${O}" stroke-width="4"/>
    <rect x="34" y="38" width="32" height="24" fill="#fff" stroke="${O}" stroke-width="4"/>
    <path d="M47 38 v24" stroke="#e63946" stroke-width="5"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un ticket de manège numéroté */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M10 20 h80 v20 a10 10 0 0 0 0 20 v20 h-80 v-20 a10 10 0 0 0 0 -20 z" fill="#fff8ec" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M28 22 v56" stroke="${O}" stroke-width="2.5" stroke-dasharray="4 4"/>
      <circle cx="19" cy="50" r="5" fill="#e63946"/>
      ${txt(60, 64, num, String(num).length > 2 ? 24 : 36, '#7b2cbf')}
    </svg>`,
    /* Deux dominos : 40 % et 2/5 */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(21, 54, '40 %', 10, '#e63946')}${txt(50, 49, '2', 10, '#7b2cbf')}<path d="M44 51 h12" stroke="#7b2cbf" stroke-width="1.5"/>${txt(50, 61, '5', 10, '#7b2cbf')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, '0,4', 12, '#7b2cbf')}${txt(84, 58, '0,25', 10, '#e63946')}</g>
    </svg>`,
    /* Tri : trois guichets */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fff8ec')}
      ${[0, 1, 2].map(i => `<rect x="${12 + i * 26}" y="34" width="24" height="48" fill="${['#e63946', '#2ec4b6', '#7b2cbf'][i]}" stroke="${O}" stroke-width="3"/><path d="M${10 + i * 26} 34 l14 -14 l14 14 z" fill="#ffc93c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="${17 + i * 26}" y="44" width="14" height="12" fill="#fff" stroke="${O}" stroke-width="2"/>`).join('')}
      ${txt(24, 76, '8', 13, '#fff')}${txt(50, 76, '10', 13, '#fff')}${txt(76, 76, '12', 13, '#fff')}
    </svg>`,
    /* Tir aux ballons */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffe3f0')}
      <circle cx="34" cy="36" r="16" fill="#e63946" stroke="${O}" stroke-width="3"/><circle cx="66" cy="30" r="14" fill="#2ec4b6" stroke="${O}" stroke-width="3"/>
      <path d="M34 52 q-3 10 2 20 M66 44 q4 10 -1 22" stroke="${O}" stroke-width="2" fill="none"/>
      ${txt(34, 41, 'Me', 11, '#fff')}${txt(66, 35, '12', 11, '#fff')}
      <path d="M22 90 l30 -12 M44 76 l10 2 l-4 6" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
    /* Pêche aux canards */
    canards: () => `<svg viewBox="0 0 100 100">${fond('#cdf3ee')}
      <rect x="10" y="58" width="80" height="30" rx="8" fill="#2ec4b6" stroke="${O}" stroke-width="3"/>
      <image href="${ART.img.canard}" x="16" y="38" width="34" height="27"/><image href="${ART.img.canard}" x="52" y="40" width="32" height="25" style="filter:hue-rotate(160deg)"/>
      <path d="M70 10 L50 44" stroke="${O}" stroke-width="3"/>${txt(50, 84, '2 sur 5', 12, '#fff')}</svg>`,
    /* Chamboule-tout : une pyramide de boîtes */
    chamboule: () => `<svg viewBox="0 0 100 100">${fond('#fff8ec')}
      ${[[22, 66], [42, 66], [62, 66], [32, 44], [52, 44], [42, 22]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="18" height="22" rx="2" fill="${COUL[i % 4]}" stroke="${O}" stroke-width="3"/><path d="M${x} ${y + 7} h18" stroke="${O}" stroke-width="1.5"/>`).join('')}
      <circle cx="84" cy="30" r="8" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M8 88 h84" stroke="${O}" stroke-width="3"/></svg>`,
    /* La file du grand huit : des enfants rangés par taille */
    file: () => `<svg viewBox="0 0 100 100">${fond('#e8dcff')}
      ${[24, 32, 40, 48, 56].map((hh, i) => `<g transform="translate(${16 + i * 17} ${86 - hh})"><circle cx="0" cy="5" r="5.5" fill="#ffd7b5" stroke="${O}" stroke-width="2"/><rect x="-5" y="11" width="10" height="${hh - 11}" rx="4" fill="${COUL[i]}" stroke="${O}" stroke-width="2"/></g>`).join('')}
      <path d="M8 86 h84" stroke="${O}" stroke-width="3"/><path d="M50 18 v68" stroke="#e63946" stroke-width="2.5" stroke-dasharray="4 3"/>${txt(50, 16, 'Me', 12, '#e63946')}</svg>`,
    /* Duel des archers : une cible */
    duel: () => `<svg viewBox="0 0 100 100">${fond('#fff8ec')}
      <circle cx="50" cy="52" r="34" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="50" cy="52" r="25" fill="#3a86ff" stroke="${O}" stroke-width="2"/><circle cx="50" cy="52" r="16" fill="#e63946" stroke="${O}" stroke-width="2"/><circle cx="50" cy="52" r="7" fill="#ffc93c" stroke="${O}" stroke-width="2"/>
      <path d="M50 52 L88 14" stroke="${O}" stroke-width="3"/><path d="M84 12 l8 -4 l-2 8" fill="#7b2cbf" stroke="${O}" stroke-width="2"/></svg>`,
    /* Boîte à moustaches : le museau du chat */
    moustaches: () => `<svg viewBox="0 0 100 100">${fond('#ffe7c2')}
      <path d="M10 56 H30 M70 56 H90 M10 46 v20 M90 46 v20" stroke="${O}" stroke-width="3.5"/>
      <rect x="30" y="42" width="40" height="28" rx="2" fill="#f4a340" stroke="${O}" stroke-width="3.5"/>
      <path d="M46 42 v28" stroke="#e63946" stroke-width="4"/>
      <path d="M30 30 l6 -14 l8 12 M70 30 l-6 -14 l-8 12" fill="#f4a340" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="40" cy="34" r="3" fill="${O}"/><circle cx="60" cy="34" r="3" fill="${O}"/></svg>`,
    bientot: () => `<img src="${ART.img.ballons}" alt="">`
  };

  /* Guichet de tickets (pour le jeu de tri), avec son panneau */
  ART.chest = label => `<div class="fo-guichet" aria-hidden="true">
    <svg viewBox="0 0 200 160">
      <path d="M30 50 L100 10 L170 50 Z" fill="#ffc93c" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="40" y="50" width="120" height="104" fill="#e63946" stroke="${O}" stroke-width="6"/>
      <rect x="62" y="62" width="76" height="40" rx="6" fill="#fff8ec" stroke="${O}" stroke-width="5"/>
      <rect x="40" y="128" width="120" height="26" fill="#7b2cbf" stroke="${O}" stroke-width="6"/>
    </svg>
    <span class="fo-panneau">${label}</span></div>`;

  /* Décor du jeu de bulles : le stand de tir aux ballons */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="foBul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a9e"/><stop offset="1" stop-color="#ff9ec8"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#foBul)"/>
    <g opacity=".6">${guirlande(0, 10, 800, 24, 20)}</g>
    ${auvent(-10, 0, 820, '#e63946', '#fff8ec').replace(/v26/g, 'v18')}
    <rect x="0" y="420" width="800" height="80" fill="#6c4ab6" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Carabine à fléchettes (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-9" width="56" height="18" rx="6" fill="#7b2cbf" stroke="${O}" stroke-width="4"/>
      <path d="M52 0 l8 -5 v10 z" fill="#ffc93c" stroke="${O}" stroke-width="2"/>
    </g>
    <circle r="20" fill="#e63946" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#ffc93c"/>
  </svg>`;

  ART.credits = [
    { fichier: 'chat.png', titre: 'Orange cat', auteur: 'MissKaLem', site: 'Openclipart', url: 'https://openclipart.org/detail/353864/orange-cat', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte (Moustache) : page du chapitre, écrans de fin, la boîte à moustaches' },
    { fichier: 'carrousel.png', titre: 'Simple Carousel', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/333806/simple-carousel', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la file du carrousel' },
    { fichier: 'canard.png', titre: 'Rubber Duck', auteur: 'PrinterKiller', site: 'Openclipart', url: 'https://openclipart.org/detail/159499/rubber-duck', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la pêche aux canards (recoloré)' },
    { fichier: 'popcorn.png', titre: 'Popcorn', auteur: 'JArt', site: 'Openclipart', url: 'https://openclipart.org/detail/179948/popcorn', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' },
    { fichier: 'barbe-a-papa.png', titre: 'Fairy Floss - Isolated', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/332298/fairy-floss-isolated', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'chapiteau.png', titre: 'Circus Tent - Colour Remix', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/329574/circus-tent-colour-remix', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'nounours.png', titre: 'Simple Teddy Bear', auteur: 'Gigglish', site: 'Openclipart', url: 'https://openclipart.org/detail/169941/simple-teddy-bear', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carte du carnet, lot du chamboule-tout' },
    { fichier: 'ballons.png', titre: 'Balloons Symbol', auteur: 'JayNick', site: 'Openclipart', url: 'https://openclipart.org/detail/300653/balloons-symbol', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'cible.png', titre: 'Arrow in the gold', auteur: 'SnarkHunter', site: 'Openclipart', url: 'https://openclipart.org/detail/20596/arrow-in-the-gold', licence: 'CC0 1.0 (domaine public)', usage: 'Le duel des archers' },
    { fichier: 'archer.png', titre: 'On Target', auteur: 'bitterjug', site: 'Openclipart', url: 'https://openclipart.org/detail/169409/on-target', licence: 'CC0 1.0 (domaine public)', usage: 'Le duel des archers' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.foire = ART;
})(window.MJ);
