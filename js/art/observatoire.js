/* Univers « L'Observatoire des étoiles » (6e · chapitre 2 Points et droites).
   Une nuit claire sur la colline : coupole ouverte, lunettes, constellation nommée A, B, C, D, planète et comète.
   Palette : bleu nuit, indigo, or des étoiles, cyan des rayons laser. Contours bleu très foncé. */
(function (MJ) {
  const O = '#1b2145', OR = '#ffd84a';
  const ART = {};
  const IMG = 'img/observatoire/';
  ART.img = Object.fromEntries(['hibou', 'lunette', 'telescope', 'antenne', 'croissant', 'saturne', 'comete', 'satellite', 'filante', 'reveuse'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.telescope;   // image du carnet de cours
  ART.img.guide = ART.img.reveuse;      // image à droite de la carte du carnet
  ART.mascot = ART.img.hibou;
  ART.mascotAlt = 'Galilou le hibou astronome, mascotte du chapitre';

  const et = (x, y, r, c = OR, plus = '') => `<path d="${chemin(x, y, r)}" fill="${c}" ${plus}/>`;
  function chemin(x, y, r) { return 'M' + Array.from({ length: 10 }, (_, i) => { const R = i % 2 ? r * .46 : r, a = (-90 + i * 36) * Math.PI / 180; return `${(x + R * Math.cos(a)).toFixed(1)} ${(y + R * Math.sin(a)).toFixed(1)}`; }).join(' L') + ' Z'; }
  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''} ${plus}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const nom = (x, y, t, taille = 28, col = '#fff') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="STIX Two Text, Cambria, serif" font-style="italic" font-weight="600" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const semis = [[60, 40], [300, 30], [430, 62], [520, 24], [600, 190], [700, 30], [820, 60], [905, 24], [1010, 40], [1170, 120], [1120, 30], [380, 180], [250, 250], [60, 290], [480, 280], [150, 190], [760, 200], [560, 110]];

  /* Coupole d'observatoire, pied en (0, 0) ; k : échelle */
  const coupole = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${O}" stroke-width="5" stroke-linejoin="round">
    <rect x="-86" y="-86" width="172" height="86" fill="#e8ebff"/><path d="M-86 -60 H86" stroke-width="3"/><rect x="-18" y="-50" width="36" height="50" rx="18" fill="#7a4b2b"/><circle cx="-54" cy="-32" r="11" fill="${OR}"/><circle cx="54" cy="-32" r="11" fill="${OR}"/>
    <path d="M-98 -86 A98 98 0 0 1 98 -86 Z" fill="#aab6ff"/><path d="M-60 -163 L-24 -181 L6 -86 L-44 -86 Z" fill="${O}"/><path d="M-20 -108 L-66 -206 L-42 -216 L2 -118 Z" fill="#d94f4f"/><path d="M-70 -204 L-38 -218 L-43 -230 L-76 -216 Z" fill="#8fe6ff"/><rect x="-104" y="-94" width="208" height="16" rx="6" fill="#c9d1ff"/></g>`;

  /* Grande scène : la constellation ABCD, un rayon laser (demi-droite d'origine O) qui part de la coupole */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un observatoire sur une colline la nuit, une constellation aux étoiles nommées A, B, C et D, Saturne, une comète et un rayon laser qui part de la coupole">
    <defs><linearGradient id="obCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a4d"/><stop offset=".65" stop-color="#3b3a94"/><stop offset="1" stop-color="#8a62b8"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#obCiel)"/>
    <path d="M330 -20 Q560 120 820 160 T1240 330 L1240 400 Q980 250 760 220 T220 -20 Z" fill="#fff" opacity=".07"/>
    <g class="ob-scintille">${semis.map(([x, y], i) => et(x, y, 4 + i % 3 * 2, '#fff')).join('')}</g>
    ${im('saturne', 976, 40, 150, 92, 'ob-flotte')}
    <g class="ob-file">${im('comete', 520, 226, 118, 48, '', 'transform="rotate(-14 580 250)"')}</g>
    <path d="M788 121 L731 -9" stroke="#7fe3ff" stroke-width="5" stroke-linecap="round" class="ob-laser"/>
    <path d="M596 122 L672 66 L856 96 L934 170" fill="none" stroke="${OR}" stroke-width="3.5" stroke-dasharray="2 9" stroke-linecap="round"/>
    ${et(596, 122, 14)}${et(672, 66, 14)}${et(856, 96, 14)}${et(934, 170, 14)}
    ${nom(604, 162, 'A')}${nom(676, 44, 'B')}${nom(878, 86, 'C')}${nom(960, 184, 'D')}
    <path d="M0 372 Q240 300 520 350 T900 330 T1200 350 V420 H0 Z" fill="#33407f" stroke="${O}" stroke-width="4"/>
    ${coupole(846, 346, 1)}
    ${im('lunette', 566, 254, 124, 95)}
    <path d="M0 396 Q300 360 640 392 T1200 384 V420 H0 Z" fill="#25306a" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Icône du chapitre : deux étoiles et la droite qui les relie */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#2c3488" stroke="${O}" stroke-width="5"/><path d="M12 72 L88 28" stroke="#7fe3ff" stroke-width="5" stroke-linecap="round"/>${et(32, 60, 13)}${et(68, 40, 13)}${nom(28, 40, 'A', 20)}${nom(74, 72, 'B', 20)}</svg>`;

  const ligne = (x1, y1, x2, y2, c = '#7fe3ff', w = 4.5, d = '') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${et(50, 53, 47, OR, `stroke="${O}" stroke-width="4" stroke-linejoin="round"`)}<circle cx="50" cy="54" r="22" fill="#fffdf4" stroke="${O}" stroke-width="3"/>${txt(50, 63, num, 24, '#4338a8')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cfd6ff')}${ligne(10, 22, 90, 22, '#1c5fc4')}${ligne(24, 48, 90, 48, '#d6336c')}${ligne(24, 74, 76, 74, '#2b8a3e')}${[[34, 22], [66, 22], [24, 48], [66, 48], [24, 74], [76, 74]].map(([x, y]) => `<path d="M${x - 5} ${y - 5} l10 10 m0 -10 l-10 10" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`).join('')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${im('filante', 38, 10, 54, 34)}${im('lunette', 8, 44, 62, 48)}</svg>`,
    'ob-message': () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${im('antenne', 8, 40, 42, 52)}<rect x="30" y="12" width="60" height="34" rx="9" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(60, 37, '[AB)', 22, '#4338a8')}</svg>`,
    'ob-trace': () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${ligne(26, 72, 96, 26)}${et(26, 72, 13)}${et(66, 46, 13)}${nom(20, 52, 'O', 20)}${nom(78, 70, 'M', 20)}</svg>`,
    'ob-comete': () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${ligne(10, 82, 90, 18, '#aab6ff', 3, '3 8')}<image href="${ART.img.comete}" x="18" y="38" width="58" height="23" transform="rotate(141 47 50)"/>${et(80, 26, 12, '#ff9ec4')}</svg>`,
    'ob-alignes': () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${ligne(10, 78, 90, 22, '#9cf0a8', 4, '2 8')}${et(22, 70, 11)}${et(50, 50, 11)}${et(78, 30, 11)}${et(26, 26, 8, '#fff')}${et(76, 74, 8, '#fff')}</svg>`,
    'ob-satellite': () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${ligne(12, 74, 88, 74)}${[12, 31, 50, 69, 88].map(x => ligne(x, 67, x, 81, '#fff', 3)).join('')}${im('satellite', 22, 12, 56, 42)}${et(12, 74, 8)}${et(88, 74, 8)}</svg>`,
    'ob-rayons': () => `<svg viewBox="0 0 100 100">${fond('#2c3488')}${ligne(12, 24, 88, 72)}${ligne(16, 84, 80, 12, '#ff9ec4')}${et(49, 47, 15)}</svg>`
  };

  /* Coupole (pour le jeu de tri) */
  ART.chest = label => `<div class="ob-coupole" aria-hidden="true"><svg viewBox="0 0 220 150"><g stroke="${O}" stroke-width="5" stroke-linejoin="round"><path d="M20 84 A90 82 0 0 1 200 84 Z" fill="#aab6ff"/><path d="M92 4 H128 L134 84 H86 Z" fill="${O}"/><path d="M104 14 h12 l4 64 h-20 Z" fill="#8fe6ff" stroke-width="3"/><rect x="28" y="90" width="164" height="56" fill="#e8ebff"/><rect x="12" y="78" width="196" height="16" rx="7" fill="#c9d1ff"/></g></svg><span class="ob-coupole-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : le ciel au-dessus de la colline */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="obNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a4d"/><stop offset="1" stop-color="#6f56b0"/></linearGradient></defs><rect width="800" height="500" fill="url(#obNuit)"/>
    ${[[80, 160], [190, 250], [310, 180], [420, 300], [540, 190], [650, 270], [735, 170], [130, 360], [610, 380], [360, 400]].map(([x, y], i) => et(x, y, 4 + i % 3 * 2, '#fff', 'opacity=".7"')).join('')}
    <path d="M0 440 Q220 400 420 436 T800 424 V500 H0 Z" fill="#25306a" stroke="${O}" stroke-width="4"/>${coupole(110, 446, .62)}${im('croissant', 664, 338, 86, 88)}</svg>`;

  /* La lunette qui pointe (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <path d="M0 6 L-26 54 M0 6 L26 54 M0 6 V54" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-34" y="-9" width="24" height="18" rx="3" fill="${OR}"/><rect x="-12" y="-13" width="34" height="26" rx="3" fill="#d94f4f"/><path d="M20 -16 H50 V16 H20 Z" fill="#b93a3a"/><rect x="48" y="-19" width="9" height="38" rx="3" fill="#8fe6ff"/></g>
    <circle r="8" fill="${OR}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('hibou.png', 'Cartoon owl sitting on a book', 'lemmling', '17631/cartoon-owl-sitting-on-a-book', 'Mascotte, le crayon laser'),
    cr('lunette.png', 'Simple cartoony telescope with tripod', 'anarres', '194764/simple-cartoony-telescope-with-tripod', 'Scène du chapitre, la pluie d’étoiles filantes'),
    cr('telescope.png', 'Telescope - blue', 'Technaturally', '279324/telescope-blue', 'Carnet de cours'),
    cr('antenne.png', 'satellite antenna (dish)', 'hatalar205', '171117/satellite-antenna-dish', 'Le message codé'),
    cr('croissant.png', 'moon', 'Mahua_Sarkar', '281516/moon', 'La pluie d’étoiles filantes'),
    cr('saturne.png', 'saturn dan gerhards 01', 'Anonymous', '118801/saturn-dan-gerhards-01', 'Scène du chapitre'),
    cr('comete.png', 'Fireball', 'dear_theophilus', '196149/fireball', 'La route de la comète'),
    cr('satellite.png', 'Satellite - full', 'j4p4n', '194640/satellite-full', 'Le satellite du milieu'),
    cr('filante.png', 'Shooting Star', 'rygle', '260096/shooting-star', 'La pluie d’étoiles filantes'),
    cr('reveuse.png', 'Girl On Crescent Moon', 'GDJ', '286643/girl-on-crescent-moon', 'Carte du carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.observatoire = ART;
})(window.MJ);
