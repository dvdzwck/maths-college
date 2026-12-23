/* Univers « Le Village viking des énigmes » (3e · chapitre 19 Problèmes ouverts).
   Un village au bord d'un fjord : Sven le Viking (mascotte), Loki le renard farceur, un drakkar, des sapins et une tour de guet.
   Palette : bleu fjord, rouge voile, or, bois. Contours brun foncé. */
(function (MJ) {
  const O = '#2b2018'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/vikings/. */
  const IMG = 'img/vikings/';
  ART.img = {};
  ['viking', 'guerrier', 'garde', 'bouc', 'belier', 'sapin', 'hache', 'feu', 'coffre', 'drakkar', 'bouclier', 'corbeau', 'mouton', 'renard'].forEach(n => { ART.img[n] = `${IMG}${n}.png`; });
  ART.img.carnet = ART.img.bouclier;     // image du carnet de cours
  ART.img.guide = ART.img.garde;         // image à droite de la carte du carnet
  ART.mascot = ART.img.viking;
  ART.mascotAlt = 'Sven, le petit Viking à la longue barbe blonde, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (nom, x, y, w, hh, classe = '') => `<image href="${ART.img[nom]}" x="${x}" y="${y}" width="${w}" height="${hh}"${classe ? ` class="${classe}"` : ''}/>`;
  /* Bouclier rond à quartiers : couleurs c1 et c2, bosse au centre */
  const rond = (x, y, r, c1, c2, w = 4) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c1}" stroke="${O}" stroke-width="${w}"/><path d="M0 0 V${-r + w / 2} A${r - w / 2} ${r - w / 2} 0 0 1 ${r - w / 2} 0 Z M0 0 V${r - w / 2} A${r - w / 2} ${r - w / 2} 0 0 1 ${-r + w / 2} 0 Z" fill="${c2}"/><circle r="${r * .86}" fill="none" stroke="${O}" stroke-width="${w * .5}" opacity=".5"/></g>`;
  /* Maison longue au toit de gazon */
  const longue = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M8 0 V-44 H172 V0 Z" fill="#a8703a" stroke="${O}" stroke-width="4"/><path d="M8 -15 H172 M8 -30 H172" stroke="#7a4a24" stroke-width="3"/><path d="M-10 -40 Q90 -122 190 -40 Z" fill="#6fa84f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M20 -56 q4 -10 8 0 M60 -76 q4 -10 8 0 M104 -80 q4 -10 8 0 M146 -62 q4 -10 8 0" stroke="#3f7a2e" stroke-width="3" fill="none"/><path d="M72 0 V-28 Q90 -46 108 -28 V0 Z" fill="#5a3416" stroke="${O}" stroke-width="4"/>${rond(38, -21, 13, '#c8362e', '#f3e6c4', 3)}${rond(142, -21, 13, '#17587a', '#f2b63c', 3)}<path d="M-12 -42 l-10 -22 M192 -42 l10 -22" stroke="${O}" stroke-width="7" stroke-linecap="round"/></g>`;
  const nuage = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 30 Q-4 10 18 10 Q26 -10 48 0 Q66 -12 78 8 Q102 8 98 30 Z" fill="#fff" opacity=".9"/>`;
  const monts = L => L.map(([x, y, w, h, c]) => `<path d="M${x} ${y} L${x + w * .5} ${y - h} L${x + w} ${y} Z" fill="${c}"/><path d="M${x + w * .5} ${y - h} L${x + w * .37} ${y - h * .74} l${w * .07} ${h * .06} l${w * .06} ${-h * .05} l${w * .06} ${h * .07} L${x + w * .63} ${y - h * .74} Z" fill="#fff"/>`).join('');
  const vagues = (x0, x1, y) => { let p = `M${x0} ${y}`; for (let x = x0; x < x1; x += 40) p += ' q10 -9 20 0 t20 0'; return `<path d="${p}" fill="none" stroke="#fff" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>`; };
  /* Tour de guet en bois et en pierre ; pied en (x, y) */
  const tour = (x, y, h) => `<rect x="${x}" y="${y - h}" width="58" height="${h}" fill="#b9c3cb" stroke="${O}" stroke-width="4"/>${Array.from({ length: Math.floor(h / 22) }, (_, i) => `<path d="M${x + 3} ${y - 20 - i * 22} h52 M${x + (i % 2 ? 18 : 34)} ${y - 20 - i * 22} v20" stroke="#8b97a0" stroke-width="2.4"/>`).join('')}<path d="M${x - 8} ${y - h} h74 v-14 h-13 v12 h-11 v-12 h-13 v12 h-11 v-12 h-13 v12 h-13 Z" fill="#cfd7dd" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un village viking au bord d’un fjord : un drakkar arrive, Sven cherche la hauteur de la tour avec une échelle, Loki le renard ricane près du coffre">
    <defs><linearGradient id="vkCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcbe6"/><stop offset="1" stop-color="#fdf1d3"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#vkCiel)"/><circle cx="640" cy="66" r="36" fill="#ffe08a"/>${nuage(420, 34, .9)}${nuage(960, 40, .8)}
    ${monts([[250, 262, 340, 190, '#7f9db3'], [450, 262, 300, 150, '#96b1c3'], [-60, 262, 380, 170, '#96b1c3'], [700, 262, 330, 176, '#7f9db3'], [930, 262, 360, 150, '#96b1c3']])}
    <path d="M0 256 H1200 V420 H0 Z" fill="#2f7f9f"/>${vagues(20, 680, 290)}${vagues(60, 640, 322)}
    <g class="vk-flotte">${im('drakkar', 392, 92, 206, 226)}</g>${vagues(380, 620, 312)}
    <path d="M0 420 V372 Q190 336 420 372 T760 330 Q880 270 1200 276 V420 Z" fill="#8fc26b"/><path d="M0 420 V390 Q230 362 470 394 T800 352 Q930 304 1200 312 V420 Z" fill="#79b056"/>
    ${longue(1010, 304, .9)}${longue(824, 318, .74)}
    ${im('sapin', 1146, 176, 72, 128)}${im('sapin', 960, 208, 54, 96)}
    ${tour(668, 354, 178)}<path d="M728 176 L812 356 M740 172 L824 352" stroke="#7a4a24" stroke-width="6" stroke-linecap="round"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${734 + i * 9} ${190 + i * 19} l12 -4" stroke="#7a4a24" stroke-width="4"/>`).join('')}
    <path d="M790 352 A34 34 0 0 1 806 322" fill="none" stroke="#c8362e" stroke-width="4"/>${txt(770, 344, '65°', 19, '#b3202c')}${txt(806, 258, '10 m', 21, '#17587a')}${txt(698, 262, '?', 40, '#b3202c')}
    ${im('viking', 850, 298, 58, 114, 'vk-penche')}${im('coffre', 1012, 330, 82, 78)}${im('renard', 1096, 312, 88, 98, 'vk-penche vk-b2')}${im('bouc', 936, 344, 58, 68)}
    ${im('corbeau', 680, 116, 42, 42, 'vk-saute')}
  </svg>`;

  /* Icône du chapitre : un casque à cornes sur un bouclier */
  const casque = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 6 Q-46 4 -44 -30 Q-34 -12 -18 -12 Z M22 6 Q46 4 44 -30 Q34 -12 18 -12 Z" fill="#fff4d6" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-26 14 Q-26 -28 0 -28 Q26 -28 26 14 Z" fill="#b9c3cb" stroke="${O}" stroke-width="4"/><path d="M-5 -28 h10 v52 h-10 Z" fill="#f2b63c" stroke="${O}" stroke-width="3"/><path d="M-29 8 h58 v10 h-58 Z" fill="#f2b63c" stroke="${O}" stroke-width="3.5"/></g>`;
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">${rond(50, 50, 45, '#c8362e', '#f3e6c4')}${casque(50, 54, .92)}</svg>`;

  const triIco = (x, y, b, h, c = '#fff') => `<path d="M${x} ${y} v${-h} L${x + b} ${y} Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M${x} ${y - 9} h9 v9" fill="none" stroke="${O}" stroke-width="2.4"/>`;
  /* Icônes des jeux */
  ART.icon = {
    'vk-croquis': () => `<svg viewBox="0 0 100 100">${fond('#f7ecd4')}<rect x="14" y="14" width="72" height="72" rx="4" fill="#fffdf4" stroke="${O}" stroke-width="3.5"/><path d="M28 72 V28 L74 72 Z" fill="#fbe3b0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M28 62 h10 v10" fill="none" stroke="${O}" stroke-width="2.5"/><text x="58" y="46" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#b3202c">?</text></svg>`,
    exo: num => `<svg viewBox="0 0 100 100">${rond(50, 50, 45, '#17587a', '#8fcbe6')}<circle cx="50" cy="50" r="26" fill="#f2b63c" stroke="${O}" stroke-width="3.5"/>${txt(50, 60, num, String(num).length > 2 ? 24 : 29)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100"><g transform="rotate(-9 50 32)"><rect x="6" y="12" width="88" height="37" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M50 14 v33" stroke="${O}" stroke-width="3"/>${triIco(17, 42, 24, 20, '#fbe3b0')}${txt(72, 38, '10', 20, '#b3202c')}</g>
      <g transform="rotate(8 50 72)"><rect x="6" y="54" width="88" height="37" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M50 56 v33" stroke="${O}" stroke-width="3"/>${txt(28, 78, '2x = 20', 11.5, '#17587a')}${txt(72, 80, '10', 20, '#b3202c')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fbe3b0')}${rond(29, 71, 19, '#c8362e', '#f3e6c4', 3)}${rond(71, 71, 19, '#17587a', '#8fcbe6', 3)}<rect x="26" y="12" width="48" height="34" rx="5" fill="#fff" stroke="${O}" stroke-width="3.4" transform="rotate(-6 50 29)"/>${triIco(36, 40, 27, 20, '#cfe8b8')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#9fd3e6')}<circle cx="66" cy="32" r="23" fill="#effaff" stroke="${O}" stroke-width="4"/>${txt(66, 38, 'x = 6', 15)}<path d="M16 88 h42 l-8 -16 h-26 Z" fill="#a8703a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M37 74 L20 46" stroke="#7a4a24" stroke-width="8" stroke-linecap="round"/><circle cx="19" cy="42" r="9" fill="#8b97a0" stroke="${O}" stroke-width="3.5"/></svg>`,
    'vk-sac': () => `<svg viewBox="0 0 100 100">${fond('#9fd3e6')}${im('drakkar', 22, 8, 58, 64)}<path d="M4 70 q12 -9 23 0 t23 0 t23 0 t23 0 V80 A16 16 0 0 1 80 96 H20 A16 16 0 0 1 4 80 Z" fill="#2f7f9f" stroke="${O}" stroke-width="4"/>${txt(24, 90, '✓', 20, '#bff0cf')}${txt(74, 91, '✗', 20, '#ffc9cb')}</svg>`,
    'vk-saga': () => `<svg viewBox="0 0 100 100">${fond('#cfe8b8')}${[['1', 12, 60, -4], ['2', 38, 50, 3], ['3', 64, 40, -3]].map(([t, x, y, r]) => `<g transform="rotate(${r} ${x + 12} ${y})"><path d="M${x} 88 V${y} q12 -22 24 0 V88 Z" fill="#c5ccd1" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(x + 12, y + 24, t, 21, '#b3202c')}</g>`).join('')}</svg>`,
    'vk-loki': () => `<svg viewBox="0 0 100 100">${fond('#e7d3f0')}${im('renard', 8, 32, 56, 62)}<path d="M50 10 h38 q6 0 6 6 v24 q0 6 -6 6 h-20 l-12 11 2 -11 h-8 q-6 0 -6 -6 v-24 q0 -6 6 -6 Z" fill="#fff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${txt(69, 35, '21 m', 17, '#b3202c')}</svg>`,
    'vk-sapin': () => `<svg viewBox="0 0 100 100">${fond('#bfe3ef')}<path d="M4 76 H40 V84 H70 V76 H96 V80 A16 16 0 0 1 80 96 H20 A16 16 0 0 1 4 80 Z" fill="#79b056" stroke="${O}" stroke-width="4"/><path d="M42 84 h26 v9 h-26 Z" fill="#2f7f9f"/><g transform="rotate(62 22 76)">${im('sapin', 2, 8, 40, 68)}</g>${im('hache', 8, 14, 32, 36)}</svg>`,
    'vk-tresor': () => `<svg viewBox="0 0 100 100">${fond('#ffe28a')}${im('coffre', 20, 36, 60, 57)}<rect x="14" y="11" width="72" height="24" rx="6" fill="#fff" stroke="${O}" stroke-width="3.5"/>${txt(50, 29, '4x = 32', 13.5, '#17587a')}</svg>`
  };

  /* Bouclier (pour le jeu de tri), avec le symbole de l'outil */
  const SYMB = {
    Pythagore: ['#c8362e', '#e8867e', triIco(33, 66, 38, 30)],
    'Trigonométrie': ['#d98a12', '#f6cf6d', `<path d="M30 66 H72 L38 36" fill="none" stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M54 66 A20 20 0 0 1 58 53" fill="none" stroke="#b3202c" stroke-width="5"/>`],
    'Thalès': ['#3f7a2e', '#9ccf7c', `<path d="M50 28 L28 72 M50 28 L74 72 M40 48 H61 M30 68 H72" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`],
    'Équation': ['#17587a', '#8fcbe6', `<text x="50" y="62" text-anchor="middle" font-family="STIX Two Text, Cambria Math, serif" font-style="italic" font-weight="700" font-size="24" fill="${O}">x = ?</text>`]
  };
  ART.chest = label => { const [c1, c2, s] = SYMB[label] || SYMB.Pythagore; return `<div class="vk-bouclier" aria-hidden="true"><svg viewBox="0 0 100 100">${rond(50, 50, 46, c1, c2)}<circle cx="50" cy="50" r="32" fill="#fff" stroke="${O}" stroke-width="3"/>${s}</svg><span>${label}</span></div>`; };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="vkCielB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcbe6"/><stop offset="1" stop-color="#fdf1d3"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#vkCielB)"/>${monts([[-40, 330, 300, 170, '#96b1c3'], [170, 330, 320, 210, '#7f9db3'], [420, 330, 260, 150, '#96b1c3'], [590, 330, 280, 190, '#7f9db3']])}
    <path d="M0 326 H800 V500 H0 Z" fill="#2f7f9f"/>${vagues(10, 780, 360)}${vagues(30, 760, 392)}${im('drakkar', 80, 226, 132, 146)}
    <path d="M0 500 V452 Q200 418 420 446 T800 436 V500 Z" fill="#79b056"/>${im('garde', 236, 384, 74, 96)}${longue(560, 462, .8)}</svg>`;

  /* La catapulte (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="-22" y="-6" width="66" height="12" rx="5" fill="#a8703a" stroke="${O}" stroke-width="4"/><path d="M40 -13 q16 13 0 26 Z" fill="#7a4a24" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="0" r="9" fill="#8b97a0" stroke="${O}" stroke-width="3.5"/></g>
    <path d="M-30 34 L-8 -4 H8 L30 34 Z" fill="#c98b4a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle r="9" fill="#f2b63c" stroke="${O}" stroke-width="3.5"/><circle cx="-22" cy="38" r="10" fill="#7a4a24" stroke="${O}" stroke-width="4"/><circle cx="22" cy="38" r="10" fill="#7a4a24" stroke="${O}" stroke-width="4"/></svg>`;

  const cc = (fichier, titre, auteur, id, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cc('viking.png', 'Viking warrior', 'utrescu', 203753, 'viking-warrior', 'Mascotte : page du chapitre, écrans de fin, figures du miroir'),
    cc('guerrier.png', 'Viking cosplayer', 'rones', 173218, 'viking-cosplayer', 'Le pont de sapin'),
    cc('garde.png', 'Attack the Tower Viking', 'isacvale', 193971, 'attack-the-tower-viking', 'Carte du carnet, décor des bulles'),
    cc('bouc.png', 'Cartoon goat', 'lemmling', 17824, 'cartoon-goat', 'Scène du chapitre'),
    cc('belier.png', 'Ram', 'oksmith', 312668, 'ram', 'Loki bluffe-t-il ?'),
    cc('sapin.png', 'fir', 'yeKcim', 3906, 'fir', 'Scène du chapitre, figures, le pont de sapin'),
    cc('hache.png', 'Axe', 'pnx', 202705, 'axe', 'Le pont de sapin'),
    cc('feu.png', 'Campfire #2', 'oksmith', 319262, 'campfire-2', 'La saga dans l’ordre'),
    cc('coffre.png', 'Treasure chest', 'Moini', 188617, 'treasure-chest', 'Scène du chapitre, le coffre du jarl'),
    cc('drakkar.png', 'Viking Boat - Colour Remix', 'j4p4n', 329068, 'viking-boat-colour-remix', 'Scène du chapitre, le chargement du drakkar'),
    cc('bouclier.png', 'Classic Viking Shield', 'Gribba', 169242, 'classic-viking-shield', 'Carnet de cours'),
    cc('corbeau.png', 'Raven', 'Glumbosch', 326860, 'raven', 'Scène du chapitre'),
    cc('mouton.png', 'Sheep (#2)', 'oksmith', 325633, 'sheep-2', 'Le coffre du jarl'),
    cc('renard.png', 'cartoon fox', 'frankes', 352970, 'cartoon-fox', 'Loki le renard : scène du chapitre et jeu « Loki bluffe-t-il ? »')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.vikings = ART;
})(window.MJ);
