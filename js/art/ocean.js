/* Univers « Le Récif de la pieuvre » (3e · chapitre 5 Calcul littéral : distributivité simple et double).
   Un récif sous la mer : la pieuvre Octavie distribue le facteur avec ses bras sur chaque terme,
   les poissons font demi-tour quand un signe − est devant la parenthèse, le jardin de corail est découpé
   en rectangles (le rectangle des aires) et la vieille tortue juge les affirmations.
   Palette : bleu lagon, turquoise, corail, sable. Contours bleu marine épais. */
(function (MJ) {
  const O = '#123a5a'; // couleur des contours (bleu marine)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/ocean/. */
  const IMG = 'img/ocean/';
  ART.img = {
    pieuvre: IMG + 'pieuvre.png',
    pieuvreVerte: IMG + 'pieuvre-verte.png',
    crabe: IMG + 'crabe.png',
    poisson: IMG + 'poisson.png',
    clown: IMG + 'poisson-clown.png',
    clown2: IMG + 'poisson-clown-2.png',
    tortue: IMG + 'tortue.png',
    plongeur: IMG + 'plongeur.png',
    coquillage: IMG + 'coquillage.png'
  };
  ART.img.carnet = ART.img.coquillage;     // image du carnet de cours
  ART.img.guide = ART.img.pieuvreVerte;    // image à droite de la carte du carnet
  ART.mascot = ART.img.pieuvre;
  ART.mascotAlt = 'Octavie, la pieuvre qui distribue, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const v = l => `<tspan class="oc-var-svg">${l}</tspan>`;
  /* Algue ondulée de hauteur hh, au pied (x, y) */
  const algue = (x, y, hh, c = '#2bb673') => `<path class="oc-algue" d="M${x} ${y} q-14 ${-hh / 4} 0 ${-hh / 2} t0 ${-hh / 2}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  /* Bulles qui montent */
  const bulles = (x, y, n) => Array.from({ length: n }, (_, i) => `<circle class="oc-bulle" style="animation-delay:${-i * 1.7}s" cx="${x + (i % 2) * 10}" cy="${y}" r="${5 + (i % 3) * 2}" fill="#e9fbff" stroke="${O}" stroke-width="2" opacity=".9"/>`).join('');

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un récif sous la mer : une pieuvre, des poissons, une tortue, un crabe, des coraux et des bulles ; une ardoise montre k(a + b) = ka + kb">
    <defs><linearGradient id="ocEau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6ee"/><stop offset=".6" stop-color="#2f9ccf"/><stop offset="1" stop-color="#1b6f9e"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ocEau)"/>
    <g fill="#fff" opacity=".18">${[80, 300, 520, 760, 980].map(x => `<path d="M${x} 0 l60 0 l-140 420 l-40 0 z"/>`).join('')}</g>
    <!-- ardoise de la distributivité, tenue par la pieuvre -->
    <g transform="translate(450 40)">
      <rect width="320" height="124" rx="14" fill="#fff8e6" stroke="${O}" stroke-width="5"/>
      ${txt(160, 54, `${v('k')}(${v('a')} + ${v('b')})`, 32, '#f2542d')}
      ${txt(160, 102, `= ${v('ka')} + ${v('kb')}`, 32, O)}
      <path d="M128 24 q22 -14 40 4 M128 24 q60 -26 96 4" stroke="#1d8fb8" stroke-width="3" fill="none" class="oc-fleches"/>
    </g>
    <!-- fond de sable, rochers et coraux -->
    <path d="M0 340 Q200 312 420 336 T860 330 T1200 326 V420 H0 Z" fill="#ffe1a8" stroke="${O}" stroke-width="5"/>
    <ellipse cx="190" cy="350" rx="90" ry="34" fill="#8fa3b8" stroke="${O}" stroke-width="4"/>
    ${algue(70, 350, 150)}${algue(110, 350, 110, '#5fd38d')}${algue(1060, 340, 160)}${algue(1100, 342, 120, '#5fd38d')}${algue(700, 336, 100)}
    <g fill="#ff7b6b" stroke="${O}" stroke-width="4" stroke-linejoin="round">
      <path d="M880 336 v-40 m0 18 l-18 -26 m18 26 l20 -30 m-20 4 v-26"/>
      <path d="M320 338 c-6 -40 10 -60 22 -70 c6 18 -2 34 10 52 c10 -20 26 -24 34 -20 c-6 16 -18 26 -22 40 z"/>
    </g>
    ${bulles(560, 300, 4)}${bulles(1000, 260, 3)}
    <image href="${ART.img.pieuvre}" x="270" y="120" width="170" height="181" class="oc-balance"/>
    <image href="${ART.img.clown}" x="780" y="70" width="120" height="68" class="oc-nage"/>
    <image href="${ART.img.poisson}" x="60" y="70" width="120" height="86" class="oc-nage2"/>
    <image href="${ART.img.tortue}" x="900" y="150" width="170" height="150" class="oc-nage2"/>
    <image href="${ART.img.crabe}" x="560" y="326" width="110" height="72" class="oc-balance oc-b2"/>
    <image href="${ART.img.coquillage}" x="1120" y="356" width="52" height="44"/>
  </svg>`;

  /* Icône du chapitre : k(a + b) sur une bulle */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#dff6fb" stroke="${O}" stroke-width="4"/>
    ${txt(50, 70, `${v('k')}(${v('a')}+${v('b')})`, 24)}
    <path d="M30 46 q14 -22 30 0 M30 46 q30 -34 52 0" stroke="#f2542d" stroke-width="3.5" fill="none"/>
    <path d="M56 42 l5 5 l3 -7 M78 42 l5 5 l3 -7" stroke="#f2542d" stroke-width="3" fill="none"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une bouée avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill="#f2542d" stroke="${O}" stroke-width="4"/>
      ${[0, 1, 2, 3].map(i => `<path d="M50 50 L${50 + 40 * Math.cos(i * Math.PI / 2 + .4)} ${50 + 40 * Math.sin(i * Math.PI / 2 + .4)} A40 40 0 0 1 ${50 + 40 * Math.cos(i * Math.PI / 2 + 1.17)} ${50 + 40 * Math.sin(i * Math.PI / 2 + 1.17)} Z" fill="#fff"/>`).join('')}
      <circle cx="50" cy="50" r="40" fill="none" stroke="${O}" stroke-width="4"/>
      <circle cx="50" cy="50" r="22" fill="#dff6fb" stroke="${O}" stroke-width="4"/>
      ${txt(50, 60, num, String(num).length > 2 ? 18 : 24)}
    </svg>`,
    /* Deux dominos : une forme développée, une forme factorisée */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="4" y="34" width="62" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(19, 54, '3(x+1)', 9, '#f2542d')}${txt(51, 54, '3x+3', 10, '#1d6fa3')}</g>
      <g transform="rotate(10 68 50)"><rect x="36" y="40" width="62" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M67 42 v26" stroke="${O}" stroke-width="3"/>
        ${txt(51, 60, '3+3x', 10, '#1d6fa3')}${txt(83, 60, 'x²+x', 10, '#f2542d')}</g>
    </svg>`,
    /* Tri : trois coquillages ouverts avec des perles */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dff6fb')}
      ${[0, 1, 2].map(i => `<path d="M${10 + i * 28} 70 q12 -26 24 0 z" fill="${['#ffb3a7', '#ffe1a8', '#bdeff7'][i]}" stroke="${O}" stroke-width="3"/><circle cx="${22 + i * 28}" cy="64" r="5" fill="#fff" stroke="${O}" stroke-width="2"/>`).join('')}
      <path d="M8 78 h84" stroke="${O}" stroke-width="3"/></svg>`,
    /* Les bulles du plongeur */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bdeff7')}
      <circle cx="34" cy="34" r="16" fill="#e9fbff" stroke="${O}" stroke-width="3"/><circle cx="68" cy="28" r="13" fill="#e9fbff" stroke="${O}" stroke-width="3"/>
      ${txt(34, 39, '6x', 13)}${txt(68, 33, 'x²', 12)}
      <path d="M20 84 q30 -16 60 0" stroke="#ffe1a8" stroke-width="10" fill="none"/></svg>`,
    /* Le banc de poissons : des poissons qui font demi-tour */
    banc: () => `<svg viewBox="0 0 100 100">${fond('#dff6fb')}
      <g fill="#ffb347" stroke="${O}" stroke-width="3"><path d="M20 34 q14 -12 28 0 q-14 12 -28 0 z M48 34 l10 -8 v16 z"/></g>
      <g fill="#5ccbe0" stroke="${O}" stroke-width="3"><path d="M80 66 q-14 -12 -28 0 q14 12 28 0 z M52 66 l-10 -8 v16 z"/></g>
      ${txt(30, 60, '+', 22, '#2bb673')}${txt(72, 44, '−', 22, '#f2542d')}</svg>`,
    /* Les bras de la pieuvre */
    pieuvre: () => `<svg viewBox="0 0 100 100">${fond('#dff6fb')}
      <ellipse cx="50" cy="38" rx="22" ry="20" fill="#a05ad6" stroke="${O}" stroke-width="4"/>
      <circle cx="43" cy="36" r="4" fill="#fff"/><circle cx="57" cy="36" r="4" fill="#fff"/>
      <path d="M34 52 q-10 18 -22 20 M44 56 q-4 16 -12 26 M56 56 q4 16 12 26 M66 52 q10 18 22 20" stroke="#a05ad6" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${txt(50, 94, 'k ×', 13, '#f2542d')}</svg>`,
    /* Le jardin de corail : le rectangle des aires 2 × 2 */
    corail: () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}
      <rect x="22" y="22" width="40" height="34" fill="#ff8a7a" stroke="${O}" stroke-width="3"/><rect x="62" y="22" width="24" height="34" fill="#5ccbe0" stroke="${O}" stroke-width="3"/>
      <rect x="22" y="56" width="40" height="24" fill="#5ccbe0" stroke="${O}" stroke-width="3"/><rect x="62" y="56" width="24" height="24" fill="#ff8a7a" stroke="${O}" stroke-width="3"/>
      ${txt(42, 44, 'x²', 14, '#fff')}${txt(74, 73, '6', 13, '#fff')}${txt(42, 17, 'x', 12)}${txt(74, 17, '3', 12)}${txt(14, 44, 'x', 12)}${txt(14, 73, '2', 12)}</svg>`,
    /* Le courant marin */
    courant: () => `<svg viewBox="0 0 100 100">${fond('#dff6fb')}
      <path d="M8 70 q14 -10 28 0 t28 0 t28 0" stroke="#3fa7d6" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${[0, 1, 2].map(i => `<rect x="${12 + i * 28}" y="${40 + (i % 2) * 4}" width="22" height="20" rx="8" fill="${['#ffe1a8', '#bdeff7', '#ffb3a7'][i]}" stroke="${O}" stroke-width="3"/>`).join('')}
      ${txt(50, 28, '= ?', 18, '#f2542d')}</svg>`,
    /* La tortue sage : une perle qui s'allume */
    tortue: () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}
      <ellipse cx="46" cy="58" rx="30" ry="20" fill="#5fae5a" stroke="${O}" stroke-width="4"/><circle cx="82" cy="52" r="10" fill="#9fd68a" stroke="${O}" stroke-width="4"/>
      <path d="M32 50 l14 -8 l14 8 l-14 10 z" fill="#3f8a3e" stroke="${O}" stroke-width="2"/>
      <circle cx="50" cy="22" r="10" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 94, 'pour tout x', 12)}</svg>`
  };

  /* Coquillage ouvert (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="oc-coq" aria-hidden="true">
    <svg viewBox="0 0 200 140">
      <ellipse cx="100" cy="128" rx="90" ry="10" fill="#ffe1a8"/>
      <path d="M20 118 q80 -150 160 0 z" fill="#ffb3a7" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      ${[40, 70, 100, 130, 160].map(x => `<path d="M100 118 L${x} ${x === 100 ? 34 : 60}" stroke="${O}" stroke-width="2" opacity=".35"/>`).join('')}
      <path d="M14 118 h172 q-8 18 -86 18 q-78 0 -86 -18 z" fill="#ff8a7a" stroke="${O}" stroke-width="4"/>
      <circle cx="100" cy="112" r="9" fill="#fff" stroke="${O}" stroke-width="3"/>
    </svg>
    <span class="oc-etiq-coq">${label}</span></div>`;

  /* Décor du jeu de bulles : le fond de la mer */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="ocEauB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bdeff7"/><stop offset="1" stop-color="#5ccbe0"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#ocEauB)"/>
    ${algue(60, 450, 160)}${algue(740, 450, 140, '#5fd38d')}${algue(700, 450, 90)}
    <path d="M0 440 Q200 420 400 440 T800 436 V500 H0 Z" fill="#ffe1a8" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Le plongeur tire des bulles (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-2" y="-8" width="46" height="16" rx="8" fill="#ffd84a" stroke="${O}" stroke-width="4"/>
      <circle cx="48" cy="0" r="6" fill="#e9fbff" stroke="${O}" stroke-width="2"/>
    </g>
    <circle r="22" fill="#3fa7d6" stroke="${O}" stroke-width="4"/>
    <circle r="12" fill="#e9fbff" stroke="${O}" stroke-width="3"/>
  </svg>`;

  ART.credits = [
    { fichier: 'pieuvre.png', titre: 'octopus', auteur: 'cirenovy', site: 'Openclipart', url: 'https://openclipart.org/detail/174448/octopus', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre, écrans de fin, les bras de la pieuvre' },
    { fichier: 'pieuvre-verte.png', titre: 'Octopus', auteur: 'ksly4ever', site: 'Openclipart', url: 'https://openclipart.org/detail/194001/octopus', licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours' },
    { fichier: 'crabe.png', titre: 'cartoon crab', auteur: 'Walnutty', site: 'Openclipart', url: 'https://openclipart.org/detail/172494/cartoon-crab', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le jardin de corail' },
    { fichier: 'poisson.png', titre: 'Cartoon Fish', auteur: 'rejon', site: 'Openclipart', url: 'https://openclipart.org/detail/256579/cartoon-fish', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le banc de poissons' },
    { fichier: 'poisson-clown.png', titre: 'Cartoon fish 1', auteur: 'poonsab', site: 'Openclipart', url: 'https://openclipart.org/detail/263070/cartoon-fish-1', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, le courant marin' },
    { fichier: 'poisson-clown-2.png', titre: 'Cartoon fish 3', auteur: 'marauder', site: 'Openclipart', url: 'https://openclipart.org/detail/263077/cartoon-fish-3', licence: 'CC0 1.0 (domaine public)', usage: 'Le banc de poissons' },
    { fichier: 'tortue.png', titre: 'Cartoon Turtle 1', auteur: 'cirenovy', site: 'Openclipart', url: 'https://openclipart.org/detail/263073/cartoon-turtle-1', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la tortue sage' },
    { fichier: 'plongeur.png', titre: 'Cartoon SCUBA diver', auteur: 'singlecell', site: 'Openclipart', url: 'https://openclipart.org/detail/29695/cartoon-scuba-diver', licence: 'CC0 1.0 (domaine public)', usage: 'Le courant marin' },
    { fichier: 'coquillage.png', titre: 'seashell', auteur: 'manio1', site: 'Openclipart', url: 'https://openclipart.org/detail/225491/seashell', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.ocean = ART;
})(window.MJ);
