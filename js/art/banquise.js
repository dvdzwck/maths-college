/* Univers « La Banquise des relatifs » (5e · chapitre 13 Découvrir les nombres décimaux relatifs).
   Le niveau de la mer est le zéro : au-dessus, les altitudes positives ; sous la glace, les négatives.
   Mascotte : Flocon, le petit manchot au bonnet. Palette : bleu glacier, bleu nuit, orange du bec, prune de l'écharpe. */
(function (MJ) {
  const O = '#12304f'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/banquise/. */
  const IMG = 'img/banquise/';
  ART.img = Object.fromEntries(['flocon', 'plume', 'glacon', 'perle', 'pingo', 'phoque', 'baleine', 'orque', 'poisson', 'igloo', 'sousmarin', 'neige'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.igloo;    // image du carnet de cours
  ART.img.guide = ART.img.glacon;    // image à droite de la carte du carnet
  ART.mascot = ART.img.flocon;
  ART.mascotAlt = 'Flocon, le petit manchot au bonnet, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;

  /* Grande scène de la page chapitre : au-dessus et au-dessous du niveau de la mer */
  ART.scene = () => {
    const y = n => 236 - n * 34, ech = Array.from({ length: 11 }, (_, i) => i - 5).map(n => `<path d="M1000 ${y(n)}h${n % 5 ? 12 : 20}" stroke="${O}" stroke-width="${n % 5 ? 3 : 5}"/>${txt(1040, y(n) + 7, n < 0 ? `−${-n}` : n, 20)}`).join('');
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="La banquise en coupe : des manchots, un igloo et un iceberg au-dessus de la mer, une baleine, un phoque et un sous-marin au-dessous, et une échelle graduée de −5 à 5">
    <rect width="1200" height="240" fill="#cdeefe"/><path d="M420 0Q560 90 760 40T1200 70V0Z" fill="#a8f0d6" opacity=".55"/><path d="M560 0Q700 60 900 20T1200 34V0Z" fill="#d6c6ff" opacity=".6"/>
    <path d="M0 240L90 150L170 206L280 120L400 240ZM880 240L960 168L1050 214L1130 140L1200 190V240Z" fill="#eaf8ff" stroke="#a9d6ec" stroke-width="4" stroke-linejoin="round"/>
    <rect y="236" width="1200" height="184" fill="#3a93cf"/><path d="M0 320Q200 296 420 322T820 318T1200 326V420H0Z" fill="#256fae"/>
    <!-- iceberg -->
    <path d="M730 236L748 130L792 84L836 142L866 118L900 236Z" fill="#fff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M792 84L804 160L782 236M836 142L846 236" stroke="#bfe0f2" stroke-width="5" fill="none"/>
    <path d="M712 236H918L884 330L820 402L752 340Z" fill="#a9dcf5" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M790 240L806 330L820 396" stroke="#d9f2ff" stroke-width="5" fill="none"/>
    <!-- banquise et manchots -->
    <path d="M440 220H706L690 262H470Z" fill="#f4fbff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M466 250H694" stroke="#bfe0f2" stroke-width="7"/>
    ${img('igloo', 470, 116, 144, 108)}${img('glacon', 624, 138, 72, 86, 'bq-dandine')}${img('pingo', 834, 72, 40, 58)}
    <path d="M0 236H440M918 236H1200" stroke="#fff" stroke-width="4" stroke-dasharray="16 8"/>
    <!-- sous la mer -->
    <g class="bq-nage">${img('baleine', 530, 280, 164, 94)}</g><g class="bq-nage bq-nage2">${img('phoque', 896, 322, 80, 76)}</g>${img('sousmarin', 448, 356, 116, 53)}
    ${[[430, 300], [446, 278], [690, 300], [700, 366], [676, 270]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${5 + i % 3 * 2}" fill="#d9f2ff" opacity=".8"/>`).join('')}
    <!-- échelle des altitudes -->
    <rect x="990" y="46" width="76" height="372" rx="10" fill="#fff" stroke="${O}" stroke-width="5"/>${ech}
    ${[[540, 60], [660, 96], [920, 60], [1120, 90], [1150, 40], [470, 90], [720, 40]].map(([a, b], i) => img('neige', a, b, 18 + i % 3 * 5, 18 + i % 3 * 5, 'bq-tombe')).join('')}
  </svg>`;
  };

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#cdeefe" stroke="${O}" stroke-width="4"/><path d="M8 62H92V80Q92 92 80 92H20Q8 92 8 80Z" fill="#3a93cf"/>${img('flocon', 14, 12, 36, 52)}${txt(70, 48, '+3', 24)}${txt(66, 85, '−3', 24, '#fff')}<path d="M8 62H92" stroke="${O}" stroke-width="4"/></svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un bloc de glace avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M18 34L50 16L82 34V72L50 90L18 72Z" fill="#cdeefe" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M18 34L50 50L82 34M50 50V90" stroke="#8cc9e8" stroke-width="3" fill="none"/><circle cx="50" cy="54" r="22" fill="#fff" stroke="${O}" stroke-width="4"/>${txt(50, 63, num, String(num).length > 2 ? 21 : 25, '#8a3a86')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="20" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 22v29" stroke="${O}" stroke-width="3"/>${txt(21, 44, '−3', 20, '#17609c')}${txt(55, 35, 'opp.', 12, '#8a3a86')}${txt(55, 48, 'de 3', 12, '#8a3a86')}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="52" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 54v29" stroke="${O}" stroke-width="3"/>${txt(45, 75, '+2', 19, '#17609c')}${txt(79, 75, '2 °C', 14, '#8a3a86')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cdeefe')}<path d="M6 52H94V80Q94 94 80 94H20Q6 94 6 80Z" fill="#3a93cf"/>${[[22, 66], [50, 54], [78, 34]].map(([x, y]) => `<path d="M${x - 13} ${y + 22}L${x - 7} ${y}H${x + 7}L${x + 13} ${y + 22}Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`).join('')}${txt(30, 34, '−4', 22, '#8a3a86')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#3a93cf')}${img('phoque', 10, 50, 42, 40)}${[[62, 60, 13, '−2'], [36, 30, 15, '5'], [72, 28, 17, '−5']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6f7ff" stroke="${O}" stroke-width="3"/>${txt(x, y + 6, t, 16)}`).join('')}</svg>`,
    'bq-plongee': () => `<svg viewBox="0 0 100 100">${fond('#cdeefe')}<path d="M6 46H94V80Q94 94 80 94H20Q6 94 6 80Z" fill="#3a93cf"/><path d="M28 14V86M20 22h8M20 34h8M16 46h12M20 58h8M20 70h8M20 82h8" stroke="${O}" stroke-width="3.5"/>${img('flocon', 48, 50, 30, 42)}<path d="M62 20V42m-7 -8l7 8l7 -8" stroke="#d9600c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'bq-peche': () => `<svg viewBox="0 0 100 100">${fond('#cdeefe')}<path d="M6 58H94V80Q94 94 80 94H20Q6 94 6 80Z" fill="#3a93cf"/><rect x="5" y="46" width="90" height="15" fill="#fff" stroke="${O}" stroke-width="3"/>${[18, 34, 50, 66, 82].map(x => `<path d="M${x} 46v8" stroke="${O}" stroke-width="3"/>`).join('')}${img('plume', 18, 9, 32, 38)}<path d="M34 26V74" stroke="${O}" stroke-width="2"/>${img('poisson', 21, 66, 26, 24)}${txt(74, 38, '−1', 20, '#8a3a86')}</svg>`,
    'bq-froid': () => `<svg viewBox="0 0 100 100">${fond('#e3dbff')}${img('neige', 34, 6, 32, 30)}<rect x="10" y="42" width="37" height="42" rx="8" fill="#fff" stroke="${O}" stroke-width="3"/><rect x="53" y="42" width="37" height="42" rx="8" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(28, 69, '−8', 18)}${txt(71, 69, '−15', 18, '#17609c')}</svg>`,
    'bq-escalier': () => `<svg viewBox="0 0 100 100">${fond('#cdeefe')}<path d="M6 60H94V80Q94 94 80 94H20Q6 94 6 80Z" fill="#3a93cf"/>${[[12, 76], [31, 66], [50, 50], [69, 38]].map(([x, y]) => `<rect x="${x}" y="${y}" width="19" height="${90 - y}" fill="#f4fbff" stroke="${O}" stroke-width="3"/>`).join('')}${img('flocon', 67, 9, 22, 30)}</svg>`,
    'bq-sonar': () => `<svg viewBox="0 0 100 100">${fond('#0b2a45')}<g fill="none" stroke="#2f7f86" stroke-width="2"><circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="38"/></g><path d="M50 10V90M10 50H90" stroke="#7ff0dc" stroke-width="3"/><circle cx="30" cy="34" r="6" fill="#ffd84a"/>${img('sousmarin', 52, 58, 36, 17)}${txt(32, 24, '(−2;1)', 14, '#ffd84a')}</svg>`
  };

  /* Iceberg du jeu de tri, avec son étiquette */
  ART.chest = label => `<div class="bq-iceberg" aria-hidden="true"><svg viewBox="0 0 200 130"><path d="M20 62L52 18L84 40L116 10L152 44L182 62Z" fill="#fff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M10 62H190L164 104L110 124L44 106Z" fill="#a9dcf5" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></svg><span class="bq-etiq">${label}</span></div>`;

  /* Décor du jeu de bulles : sous la glace */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="bq-eau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6f5"/><stop offset="1" stop-color="#1f5f9a"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#bq-eau)"/><path d="M0 0H800V34L730 62L650 38L560 70L470 40L390 66L300 36L210 68L120 40L50 60L0 40Z" fill="#f4fbff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M0 470Q140 430 300 466T600 462T800 450V500H0Z" fill="#17466f"/>${img('phoque', 90, 350, 130, 124)}${img('orque', 590, 380, 130, 88)}</svg>`;

  /* Le lance-boules de neige qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-11" width="44" height="22" rx="4" fill="#ffd84a" stroke="${O}" stroke-width="4"/><rect x="38" y="-15" width="12" height="30" rx="4" fill="#ff8a2b" stroke="${O}" stroke-width="4"/></g>
    <circle r="21" fill="#f4fbff" stroke="${O}" stroke-width="4"/><image href="${ART.img.neige}" x="-13" y="-12" width="26" height="24"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('flocon.png', 'Penguin With Scarf', 'SunKing2', '334399', 'Mascotte : page du chapitre, écrans de fin, la plongée de Flocon, l’escalier de glace'),
    credit('plume.png', 'Pierre, the Penguin', 'cliparteles', '208551', 'La pêche au trou, alerte au blizzard'),
    credit('glacon.png', 'Freezin’ Penguin', 'Moini', '190555', 'Scène du chapitre, carte du carnet de cours, alerte au blizzard'),
    credit('perle.png', 'Penguin chick', 'Moini', '221477', 'Alerte au blizzard'),
    credit('pingo.png', 'Cartoon Penguin', 'GDJ', '289407', 'Scène du chapitre, alerte au blizzard'),
    credit('phoque.png', 'Seal', 'Maw', '174437', 'Scène du chapitre, la plongée de Flocon, les bulles du phoque'),
    credit('baleine.png', 'Cartoon whale', 'culturalibre', '354655', 'Scène du chapitre'),
    credit('orque.png', 'Fish silhouette monochrome clip art', 'liftarn', '323907', 'La plongée de Flocon, les bulles du phoque'),
    credit('poisson.png', 'Cartoon Fish', 'seanau', '277787', 'La pêche au trou'),
    credit('igloo.png', 'Igloo', 'qubodup', '176338', 'Carnet de cours, scène du chapitre'),
    credit('sousmarin.png', 'Yellow Submarine', 'j4p4n', '350965', 'Scène du chapitre, le sonar du sous-marin'),
    credit('neige.png', 'Snowflake', 'gabe', '30829', 'Scène du chapitre, les bulles du phoque')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.banquise = ART;
})(window.MJ);
