/* Univers « Le Jardin des reflets » (5e · chapitre 5 Utiliser une symétrie).
   Un jardin japonais : bassin aux carpes koï, torii rouge et son reflet, lanternes, bonsaï, cerisier, nénuphars.
   Palette : ciel rosé, eau turquoise, mousse verte, rouge vermillon. Contours vert très foncé. */
(function (MJ) {
  const O = '#1f3a3d', ROUGE = '#c0392b';
  const ART = {};
  const IMG = 'img/jardin/';
  ART.img = Object.fromEntries(['koi', 'poisson', 'lanterne', 'torii', 'bonsai', 'cerisier', 'lotus', 'grenouille', 'nenuphar', 'libellule', 'lampion', 'kimono'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.lotus;    // image du carnet de cours
  ART.img.guide = ART.img.kimono;    // image à droite de la carte du carnet
  ART.mascot = ART.img.koi;
  ART.mascotAlt = 'Kohaku la carpe koï rouge et blanche, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''} ${plus}/>`;
  const feuille = (x, y, r, a = 0, c = '#6fb36a') => `<path d="M0 0 L${r} ${-r * .28} A${r} ${r} 0 1 0 ${r} ${r * .28} Z" transform="translate(${x} ${y}) scale(1 .62) rotate(${a})" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
  const croix = (x, y, r = 8) => `<path d="M${x - r} ${y - r} l${2 * r} ${2 * r} M${x + r} ${y - r} l${-2 * r} ${2 * r}" stroke="${ROUGE}" stroke-width="5" stroke-linecap="round"/>`;

  /* Grande scène de la page chapitre : le torii se reflète dans l'eau (axe), les deux carpes tournent autour de O (centre) */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un jardin japonais : un portique rouge et son reflet dans l’eau, deux carpes koï symétriques par rapport à un point O, un cerisier, une lanterne et des nénuphars">
    <defs><linearGradient id="jkCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9df"/><stop offset="1" stop-color="#fff4e6"/></linearGradient><linearGradient id="jkEau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5dfe0"/><stop offset="1" stop-color="#4fb0b8"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#jkCiel)"/>
    <circle cx="500" cy="70" r="38" fill="#ff8a7a" opacity=".85"/>
    <path d="M250 212 L420 96 Q450 80 480 96 L650 212 Z" fill="#b9c7dc"/><path d="M398 111 L420 96 Q450 80 480 96 L502 111 L474 122 L450 110 L424 124 Z" fill="#fff"/>
    <path d="M0 206 Q160 168 330 200 T700 196 T1200 190 V240 H0 Z" fill="#9ccc7a" stroke="${O}" stroke-width="4"/>
    <rect y="214" width="1200" height="206" fill="url(#jkEau)"/><path d="M0 214 H1200" stroke="${O}" stroke-width="4"/>
    ${im('torii', 726, 56, 168, 160)}
    <g opacity=".38" class="jk-onde"><image href="${ART.img.torii}" x="726" y="-372" width="168" height="160" transform="scale(1 -1)"/></g>
    <path d="M690 214 H930" stroke="#6741d9" stroke-width="5" stroke-dasharray="14 9"/>${txt(706, 208, '(d)', 24, '#6741d9')}
    ${im('cerisier', 1010, 10, 190, 200)}${im('lanterne', 938, 116, 76, 96)}${im('bonsai', 562, 112, 118, 108)}
    <!-- deux carpes symétriques par rapport à O -->
    ${feuille(90, 380, 40, 20)}${feuille(690, 392, 44, 200)}${feuille(1130, 300, 50, 150, '#5aa35c')}${im('lotus', 1092, 246, 76, 66)}
    <g class="jk-nage"><image href="${ART.img.koi}" x="292" y="258" width="126" height="124"/><g transform="rotate(180 460 338)"><image href="${ART.img.koi}" x="292" y="258" width="126" height="124"/></g></g>
    <path d="M360 318 L560 358" stroke="#fff" stroke-width="3" stroke-dasharray="8 7"/>${croix(460, 338, 9)}${txt(460, 318, 'O', 28, ROUGE)}
    ${im('nenuphar', 770, 312, 130, 94)}${im('libellule', 640, 40, 76, 56, 'jk-vole')}
    <g class="jk-petales" fill="#ffb3c7" stroke="#e58aa5" stroke-width="1.5"><ellipse cx="960" cy="90" rx="7" ry="4"/><ellipse cx="880" cy="40" rx="7" ry="4" transform="rotate(30 880 40)"/><ellipse cx="700" cy="60" rx="7" ry="4" transform="rotate(-20 700 60)"/><ellipse cx="1000" cy="250" rx="7" ry="4"/></g>
  </svg>`;

  /* Icône du chapitre : deux carpes en demi-tour autour de O */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#a5dfe0" stroke="${O}" stroke-width="5"/><image href="${ART.img.koi}" x="16" y="12" width="38" height="38"/><image href="${ART.img.koi}" x="16" y="12" width="38" height="38" transform="rotate(180 50 50)"/>${croix(50, 50, 6)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'jk-pliage': () => `<svg viewBox="0 0 100 100">${fond('#e3f4ea')}<path d="M50 48 C32 14 10 18 12 40 C14 54 34 58 50 54 Z M50 54 C30 56 20 68 28 80 C36 88 48 74 50 60 Z" fill="#ff8fab" stroke="${O}" stroke-width="3.5"/><path d="M50 48 C62 18 78 20 76 40 C74 54 60 58 50 54 Z M50 54 C64 56 70 68 66 78 C60 86 51 74 50 60 Z" fill="#ffc9de" stroke="${O}" stroke-width="3.5"/><path d="M50 10 V92" stroke="#7048e8" stroke-width="4" stroke-dasharray="8 5"/></svg>`,
    exo: num => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="43" fill="#c0392b" stroke="${O}" stroke-width="4"/><circle cx="50" cy="50" r="31" fill="#fff8ef" stroke="${O}" stroke-width="3"/>${txt(50, 61, num, 31, '#c0392b')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-8 36 34)"><rect x="6" y="16" width="64" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 18 v30" stroke="${O}" stroke-width="3"/>${txt(22, 38, '6', 20, '#1864ab')}<path d="M43 34 H65" stroke="${O}" stroke-width="3"/><path d="M51 31 l6 6 m0 -6 l-6 6" stroke="${ROUGE}" stroke-width="2.5"/></g>
      <g transform="rotate(8 62 72)"><rect x="30" y="55" width="64" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 57 v30" stroke="${O}" stroke-width="3"/>${txt(46, 78, '2 × 3', 12, '#c0392b')}${txt(78, 78, '8', 20, '#1864ab')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ea')}<ellipse cx="50" cy="72" rx="37" ry="16" fill="#7f8c8d" stroke="${O}" stroke-width="4"/><ellipse cx="50" cy="67" rx="28" ry="9" fill="#7ed0d6" stroke="${O}" stroke-width="3"/><path d="M30 14 H48 L30 40 H48" fill="none" stroke="#1864ab" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 14 H80 M70 14 V40" fill="none" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#a5dfe0')}${im('poisson', 10, 48, 48, 42)}<circle cx="68" cy="32" r="19" fill="#e7fbff" stroke="${O}" stroke-width="3"/>${txt(68, 38, '7 cm', 13)}<circle cx="74" cy="68" r="9" fill="#e7fbff" stroke="${O}" stroke-width="3"/><circle cx="36" cy="28" r="7" fill="#e7fbff" stroke="${O}" stroke-width="3"/></svg>`,
    'jk-reflet': () => `<svg viewBox="0 0 100 100">${fond('#a5dfe0')}<path d="M50 8 V92" stroke="#6741d9" stroke-width="4" stroke-dasharray="8 5"/>${im('koi', 10, 30, 36, 36)}<image href="${ART.img.koi}" x="-90" y="30" width="36" height="36" transform="scale(-1 1)"/>${croix(50, 50, 6)}</svg>`,
    'jk-saut': () => `<svg viewBox="0 0 100 100">${fond('#a5dfe0')}<path d="M24 66 Q50 4 78 34" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/>${feuille(74, 38, 17, 30)}${feuille(26, 78, 20, 200)}${im('grenouille', 9, 48, 36, 30)}${croix(51, 57, 6)}</svg>`,
    'jk-lanterne': () => `<svg viewBox="0 0 100 100">${fond('#fff0d6')}<path d="M12 84 L38 84 L20 60 Z" fill="#74a9dd" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M88 16 L62 16 L80 40 Z" fill="#ee8d85" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M12 84 L88 16" stroke="${O}" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="50" cy="50" r="22" fill="#ffd43b" opacity=".55"/>${im('lampion', 34, 28, 32, 44)}</svg>`,
    'jk-galets': () => `<svg viewBox="0 0 100 100">${fond('#f0e6cf')}${[[0, 0, 1], [1, 0, 1], [1, 1, 1], [3, 3, 0], [2, 3, 0], [2, 2, 0]].map(([i, j, p]) => `<ellipse cx="${22 + i * 19}" cy="${22 + j * 19}" rx="8.5" ry="7.5" fill="${p ? '#5c6b73' : '#fff'}" stroke="${O}" stroke-width="3"${p ? '' : ' stroke-dasharray="4 3"'}/>`).join('')}${croix(50.5, 50.5, 5)}</svg>`,
    'jk-mesures': () => `<svg viewBox="0 0 100 100">${fond('#ffe3e3')}<path d="M12 48 L46 48 L12 20 Z" fill="#a9cbee" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M88 52 L54 52 L88 80 Z" fill="#f5b0aa" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${txt(29, 63, '4 cm', 13, '#1864ab')}${txt(71, 46, '?', 19, '#c0392b')}</svg>`
  };

  /* Bassin de pierre (pour le jeu de tri) */
  ART.chest = label => `<div class="jk-bassin" aria-hidden="true">
    <svg viewBox="0 0 220 120"><path d="M8 40 Q14 112 70 114 H150 Q206 112 212 40 Z" fill="#9aa7a8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="110" cy="38" rx="102" ry="30" fill="#c3cccc" stroke="${O}" stroke-width="5"/><ellipse cx="110" cy="38" rx="82" ry="20" fill="#7ed0d6" stroke="${O}" stroke-width="3"/><path d="M62 38 q12 -8 24 0 M126 44 q14 -8 28 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>
    <span class="jk-bassin-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : sous l'eau du bassin */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="jkFond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5eef0"/><stop offset="1" stop-color="#4fb0b8"/></linearGradient></defs><rect width="800" height="500" fill="url(#jkFond)"/>
    <path d="M0 470 Q200 440 420 462 T800 452 V500 H0 Z" fill="#d9c79a"/><ellipse cx="120" cy="462" rx="50" ry="24" fill="#8b9a9b" stroke="${O}" stroke-width="3"/><ellipse cx="700" cy="462" rx="62" ry="28" fill="#a7b3b3" stroke="${O}" stroke-width="3"/>
    <path d="M196 466 q-18 -40 0 -78 q16 -34 2 -66 M650 460 q18 -44 0 -80 q-14 -30 2 -58" fill="none" stroke="#3f8f5f" stroke-width="9" stroke-linecap="round"/>
    ${im('koi', 60, 296, 110, 108, 'jk-vole')}<image href="${ART.img.koi}" x="-760" y="330" width="96" height="95" transform="scale(-1 1)"/></svg>`;

  /* La carpe qui souffle (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><image href="${ART.img.poisson}" x="-46" y="-40" width="92" height="80" transform="scale(-1 1)"/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('koi.png', 'koi', 'stilg4r', '170511/koi', 'Mascotte, scène du chapitre et mini-jeux'),
    cr('poisson.png', 'Japanese Goldfish', 'j4p4n', '192075/japanese-goldfish', 'Les bulles de la carpe'),
    cr('lanterne.png', 'Stone Lantern', 'oksmith', '301489/stone-lantern', 'Scène du chapitre'),
    cr('torii.png', 'Vintage Torii', 'j4p4n', '303205/vintage-torii', 'Scène du chapitre'),
    cr('bonsai.png', 'bonsai-07', 'jpenrici', '247238/bonsai07', 'Scène du chapitre'),
    cr('cerisier.png', 'bonsai-13', 'jpenrici', '262270/bonsai13', 'Scène du chapitre'),
    cr('lotus.png', 'lotus blossom', 'presquesage', '171674/lotus-blossom', 'Carnet de cours, scène du chapitre'),
    cr('grenouille.png', 'Frog', 'j4p4n', '342905/frog', 'Le saut de la grenouille'),
    cr('nenuphar.png', 'Frog on a lily pad', 'Lazur', '2111/frog-on-a-lily-pad', 'Scène du chapitre'),
    cr('libellule.png', 'Dragonfly Cartoon', 'GDJ', '221151/dragonfly-cartoon', 'Scène du chapitre'),
    cr('lampion.png', 'Paper lantern', 'j4p4n', '300450/paper-lantern', 'La lanterne du milieu'),
    cr('kimono.png', 'Summer Kimono Girl', 'j4p4n', '331501/summer-kimono-girl', 'Carte du carnet de cours, le pont des mesures')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.jardin = ART;
})(window.MJ);
