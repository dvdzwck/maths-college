/* Univers « L'Île du volcan mystérieux » (4e · chapitre 17 Pyramides, cônes et volumes).
   Une île tropicale au coucher du soleil : un volcan en cône, un temple en pyramide, des palmiers et des statues de pierre.
   Palette : lave orange, sable doré, jungle, mer turquoise. */
(function (MJ) {
  const O = '#3a1f1a', LAVE = '#f0522b', SABLE = '#f7d58b', MER = '#1f9e9a', JUNGLE = '#3f8f4a', PIERRE = '#d9a066', CREME = '#fff6e3', NUIT = '#5b2a4e';
  const ART = {}, IMG = 'img/volcan/';
  ART.img = Object.fromEntries(['toucan', 'envol', 'tiki', 'gardien', 'totem', 'palmier', 'coffre', 'hibiscus', 'tortue'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.hibiscus;  // image du carnet de cours
  ART.img.guide = ART.img.toucan;     // image à droite de la carte du carnet
  ART.mascot = ART.img.toucan;
  ART.mascotAlt = 'Piton le toucan, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Volcan : un cône au sommet coupé. x : milieu de la base, y : sol, l : demi-largeur, h : hauteur */
  const volcan = (x, y, l, h, w = 5) => {
    const c = l * .2, t = y - h, ry = c * .3;
    return `<path d="M${x - l} ${y} Q${x - l * .42} ${y - h * .42} ${x - c} ${t} H${x + c} Q${x + l * .42} ${y - h * .42} ${x + l} ${y} Z" fill="#7a4038" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>
      <path d="M${x + c * .2} ${t} H${x + c} Q${x + l * .42} ${y - h * .42} ${x + l} ${y} H${x + l * .3} Q${x + l * .2} ${y - h * .5} ${x + c * .2} ${t} Z" fill="#5f2f2c"/>
      <path d="M${x - c * .8} ${t} Q${x - c * .7} ${t + h * .3} ${x - c * 1.5} ${t + h * .52} Q${x - c * .4} ${t + h * .46} ${x - c * .2} ${t + h * .24} Q${x + c * .1} ${t + h * .5} ${x + c * .5} ${t + h * .7} Q${x + c * .8} ${t + h * .4} ${x + c * .75} ${t} Z" fill="${LAVE}" stroke="${O}" stroke-width="${w * .6}" stroke-linejoin="round"/>
      <ellipse cx="${x}" cy="${t}" rx="${c}" ry="${ry}" fill="#ffc53d" stroke="${O}" stroke-width="${w * .8}"/>`;
  };
  /* Temple : une pyramide de pierre vue de trois quarts. x : coin gauche, y : sol, l : largeur de la face, h : hauteur */
  const temple = (x, y, l, h, w = 5) => {
    const S = [x + l * .62, y - h], B = [x + l, y], C = [x + l * 1.34, y - h * .17], p = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t].map(z => z.toFixed(1)).join(' ');
    const rangs = [.2, .4, .6, .8].map(t => `M${p([x, y], S, t)} L${p(B, S, t)} L${p(C, S, t)}`).join(' ');
    return `<path d="M${B} L${C} L${S} Z" fill="#b3763f" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${x} ${y} L${B} L${S} Z" fill="${PIERRE}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/><path d="${rangs}" fill="none" stroke="${O}" stroke-opacity=".45" stroke-width="${w * .5}"/>
      <path d="M${x + l * .42} ${y} V${y - h * .2} Q${x + l * .53} ${y - h * .32} ${x + l * .64} ${y - h * .2} V${y} Z" fill="${O}"/><path d="M${x + l * .47} ${y} V${y - h * .17} Q${x + l * .53} ${y - h * .25} ${x + l * .59} ${y - h * .17} V${y} Z" fill="#ffb84d"/>`;
  };
  const fumee = (x, y, r) => `<g class="iv-fumee" fill="#f3d9d0" opacity=".85"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + r * 1.1}" cy="${y - r * .9}" r="${r * 1.25}"/><circle cx="${x - r * .5}" cy="${y - r * 1.5}" r="${r * 1.1}"/><circle cx="${x + r * .8}" cy="${y - r * 2.5}" r="${r * 1.4}"/></g>`;
  const nuage = (x, y, k = 1) => `<path d="M${x} ${y} q${8 * k} ${-26 * k} ${34 * k} ${-20 * k} q${14 * k} ${-24 * k} ${38 * k} ${-6 * k} q${28 * k} ${-4 * k} ${28 * k} ${26 * k} Z" fill="#fff" opacity=".55"/>`;
  const petiteP = (x, y, l, h, c = PIERRE, c2 = '#b3763f', w = 4) => `<path d="M${x + l} ${y} L${x + l * 1.36} ${y - h * .2} L${x + l * .66} ${y - h} Z" fill="${c2}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${x} ${y} L${x + l} ${y} L${x + l * .66} ${y - h} Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const petitC = (x, y, r, h, c = LAVE, w = 4) => `<path d="M${x} ${y - h} L${x - r} ${y} A${r} ${r * .3} 0 0 0 ${x + r} ${y} Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une île au coucher du soleil : un volcan en forme de cône, un temple en pyramide, des palmiers, des statues et Piton le toucan">
    <defs><linearGradient id="ivCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3b69"/><stop offset=".55" stop-color="#f07f5a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ivCiel)"/><circle cx="930" cy="196" r="62" fill="#fff0b3" opacity=".9"/>${nuage(60, 96, 1.2)}${nuage(1010, 88, 1)}${nuage(760, 60, .8)}
    <path d="M0 262 H1200 V420 H0 Z" fill="${MER}"/><path d="M850 278 h150 M880 296 h100 M20 290 h90 M1080 300 h80 M60 316 h60" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>
    ${fumee(560, 58, 20)}${volcan(560, 330, 300, 262)}
    <path d="M190 330 Q250 268 330 300 Q380 262 450 304 Q520 276 590 308 Q680 270 750 306 Q830 276 910 332 Z" fill="${JUNGLE}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60 372 Q190 316 420 326 H820 Q1050 320 1150 372 Q1180 420 1200 420 H0 Q20 390 60 372 Z" fill="${SABLE}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    ${temple(690, 372, 200, 176)}${im('palmier', 1088, 236, 110, 111, 'iv-balance')}${im('palmier', 976, 176, 160, 161, 'iv-balance')}
    ${im('tiki', 394, 278, 62, 107)}${im('totem', 624, 268, 41, 119)}${im('toucan', 480, 284, 122, 106, 'iv-hoche')}${im('tortue', 938, 352, 92, 46)}
    ${petiteP(134, 396, 54, 50)}${petitC(312, 392, 26, 52, '#ff8a5c')}${im('envol', 760, 96, 82, 67, 'iv-plane')}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100">${fumee(50, 24, 5)}${volcan(50, 88, 44, 58, 4)}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 6 L94 90 H6 Z" fill="${PIERRE}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M39 27 H61 M28 48 H72 M17 69 H83" stroke="${O}" stroke-opacity=".4" stroke-width="3"/><circle cx="50" cy="62" r="23" fill="${CREME}" stroke="${O}" stroke-width="4"/>${txt(50, 73, num, 30, '#b8330f')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3b3')}${petiteP(12, 48, 26, 32)}${petitC(72, 46, 16, 32)}<path d="M12 90 V72 Q12 56 28 56 H72 Q88 56 88 72 V90 Z" fill="#7a4038" stroke="${O}" stroke-width="4"/><path d="M34 90 V78 Q34 66 50 66 Q66 66 66 78 V90 Z" fill="${O}"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${volcan(50, 92, 36, 34, 3)}${[[28, 34, 15], [58, 26, 18], [80, 50, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${LAVE}" stroke="#ffc53d" stroke-width="4"/>`).join('')}</svg>`,
    'iv-sable': () => `<svg viewBox="0 0 100 100">${fond('#bfe9e4')}${petiteP(10, 84, 26, 36, '#ffe39a', '#f4c95d')}<path d="M56 88 V50 H88 V88 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M58 86 V66 H86 V86 Z" fill="#f4c95d"/>${txt(50, 34, '× 3', 27, '#b8330f')}</svg>`,
    'iv-gardien': () => `<svg viewBox="0 0 100 100">${fond('#cfe8c4')}${im('gardien', 12, 12, 44, 76)}<circle cx="72" cy="40" r="19" fill="#fff" stroke="${O}" stroke-width="4"/>${txt(72, 51, '?', 31, '#b8330f')}</svg>`,
    'iv-patron': () => `<svg viewBox="0 0 100 100">${fond('#fff0c9')}<path d="M36 36 H64 V64 H36 Z M36 36 L50 10 L64 36 M64 36 L90 50 L64 64 M64 64 L50 90 L36 64 M36 64 L10 50 L36 36" fill="${PIERRE}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></svg>`,
    'iv-fouilles': () => `<svg viewBox="0 0 100 100">${fond('#d5ecf7')}<path d="M18 84 H76 M18 84 V26 M18 84 L46 60" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M46 60 H88 M46 60 V12" stroke="${O}" stroke-opacity=".35" stroke-width="3" stroke-dasharray="5 4"/>${im('envol', 38, 20, 52, 43)}</svg>`,
    'iv-rituel': () => `<svg viewBox="0 0 100 100">${fond('#ffd2bd')}${volcan(50, 90, 40, 46, 4)}<rect x="24" y="10" width="52" height="30" rx="8" fill="${LAVE}" stroke="${O}" stroke-width="4"/>${txt(50, 33, '÷ 3', 23, '#fff')}</svg>`,
    'iv-statue': () => `<svg viewBox="0 0 100 100">${fond('#e8d9f5')}${im('totem', 14, 54, 12, 35)}${im('totem', 58, 14, 26, 76)}<path d="M32 64 H50 m0 0 l-8 -7 m8 7 l-8 7" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  /* Grottes (pour le jeu de tri) */
  const DESSIN = {
    Pyramide: petiteP(70, 76, 48, 50, PIERRE, '#b3763f', 5), 'Cône': petitC(100, 72, 28, 48, LAVE, 5),
    'Autre solide': `<path d="M66 40 H112 V76 H66 Z" fill="#7fc8c4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M66 40 L82 26 H128 L112 40 Z M112 76 L128 62 V26 L112 40 Z" fill="#4fa5a1" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`
  };
  ART.chest = label => `<div class="iv-grotte" aria-hidden="true"><svg viewBox="0 0 200 150"><path d="M8 146 Q0 70 50 34 Q100 -14 152 34 Q202 74 192 146 Z" fill="#7a4038" stroke="${O}" stroke-width="6"/><path d="M36 146 Q32 92 64 70 Q100 50 138 72 Q168 94 164 146 Z" fill="${O}"/><g transform="translate(0 52)">${DESSIN[label] || ''}</g></svg><span class="iv-grotte-nom">${label}</span></div>`;

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="ivSoir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b7c6"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#ivSoir)"/><g opacity=".5">${fumee(400, 150, 18)}${volcan(400, 446, 330, 270)}</g><path d="M0 446 Q200 424 400 440 T800 436 V500 H0 Z" fill="${SABLE}" stroke="${O}" stroke-width="5"/>${im('palmier', 30, 300, 150, 151)}${im('tiki', 690, 340, 66, 113)}</svg>`;

  /* Le lance-noix de coco (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-18" y="-12" width="66" height="24" rx="8" fill="#9ccc65"/><path d="M4 -12 V12 M26 -12 V12"/><rect x="42" y="-15" width="10" height="30" rx="4" fill="#7cb342"/></g>
    <path d="M-34 56 L-16 8 H16 L34 56 Z" fill="${PIERRE}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-25 34 H25" stroke="${O}" stroke-width="3" opacity=".5"/><circle r="10" fill="${CREME}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('toucan.png', 'Cute Toucan', 'GDJ', '306144', 'Mascotte, scène du chapitre, carte du carnet de cours, mini-jeux'),
    cr('envol.png', 'Toucan', 'beaver', '285865', 'Le vol de Piton, scène du chapitre'),
    cr('tiki.png', 'Red Tiki', 'kinetoons', '203154', 'Le rituel du volcan, scène du chapitre'),
    cr('gardien.png', 'Green Tiki', 'kinetoons', '203484', 'Le gardien du temple'),
    cr('totem.png', 'Tiki', 'ha1flosse', '184032', 'Les statues géantes, scène du chapitre'),
    cr('palmier.png', 'Palm Tree', 'Scout', '193040', 'Scène du chapitre, les bombes de lave'),
    cr('coffre.png', 'Treasure Chest - Full Remix', 'j4p4n', '336894', 'Le vol de Piton'),
    cr('hibiscus.png', 'Hibiscus', 'mickey-ikeda', '291669', 'Carnet de cours'),
    cr('tortue.png', 'Tortoise Cartoon', 'Prawny', '194439', 'L’expérience du sable, scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.volcan = ART;
})(window.MJ);
