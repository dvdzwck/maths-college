/* Univers « La Forêt des racines magiques » (4e · chapitre 3 Racine carrée).
   Une forêt enchantée à la tombée de la nuit : arbres aux longues racines, maisons-champignons, lucioles et gnome.
   Palette : vert sapin, menthe, violet magique et or des lucioles. */
(function (MJ) {
  const O = '#1d2f2a', V = '#6a3fb5', J = '#ffd25e', G = '#5fb56c';
  const ART = {};
  const IMG = 'img/foret/';
  ART.img = Object.fromEntries(['arbre', 'radix', 'maison', 'souche', 'souche-maison', 'faon', 'renard', 'herisson', 'luciole', 'hibou', 'amanite', 'champi-rose', 'champi-violet', 'champi-vert', 'champi-jaune'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img['souche-maison'];   // image du carnet de cours
  ART.img.guide = ART.img.faon;                // image à droite de la carte du carnet
  ART.mascot = ART.img.radix;
  ART.mascotAlt = 'Radix le gnome, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const RS = (...a) => MJ.Rac.RS(...a);
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const sapin = (x, y, k, c) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -150 L34 -92 H18 L48 -44 H26 L60 6 H-60 L-26 -44 H-48 L-18 -92 H-34 Z M-9 6 H9 V26 H-9 Z" fill="${c}"/>`;
  const lueur = (x, y, r = 4, d = 0) => `<g class="rm-lueur" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="${r * 3}" fill="${J}" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3b8"/></g>`;
  const lune = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#fff6cf" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6cf"/>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une forêt enchantée le soir : un grand arbre aux longues racines, une maison-champignon, un renard, un hérisson et des lucioles">
    <defs><linearGradient id="rmCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2f78"/><stop offset=".65" stop-color="#7a62c4"/><stop offset="1" stop-color="#f1b6c9"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#rmCiel)"/>${lune(1080, 82, 40)}
    ${[[590, 1.1], [676, 1.45], [900, 1.5], [986, 1.2], [1090, 1.5], [1176, 1.25], [60, 1.3], [180, 1.5], [330, 1.3], [450, 1.4]].map(([x, k]) => sapin(x, 286, k, '#2f5a5c')).join('')}
    <path d="M0 286 Q300 262 620 290 T1200 278 V420 H0 Z" fill="#4c9a66"/><path d="M0 344 Q320 318 660 344 T1200 336 V420 H0 Z" fill="${G}"/><path d="M0 344 Q320 318 660 344 T1200 336" fill="none" stroke="#d8f5cf" stroke-width="5" opacity=".6"/>
    ${im('maison', 588, 196, 128, 119)}
    ${im('arbre', 744, 42, 262, 306)}
    <path d="M806 338 C790 356 770 362 742 366 M868 344 C868 366 860 382 846 398 M930 336 C948 356 972 364 1002 366" fill="none" stroke="${J}" stroke-width="7" stroke-linecap="round" class="rm-seve"/>
    ${im('renard', 676, 300, 112, 97)}${im('herisson', 556, 350, 78, 55)}
    ${im('champi-violet', 1108, 330, 46, 58)}${im('champi-jaune', 1146, 350, 36, 45)}${im('champi-rose', 960, 352, 36, 45)}
    ${im('hibou', 556, 64, 150, 53, 'rm-vole')}
    ${[[640, 150, 4, 0], [730, 96, 3, .8], [1030, 176, 4, .4], [1140, 178, 3, 1.2], [820, 380, 3, 1.6], [540, 250, 4, .6], [905, 372, 4, 1]].map(a => lueur(...a)).join('')}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#d9f2dc" stroke="${O}" stroke-width="5"/>${im('arbre', 20, 8, 60, 70)}<path d="M16 70 l8 -4 10 22 12 -36 H86" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 70 l8 -4 10 22 12 -36 H86" fill="none" stroke="${V}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${im('amanite', 8, 4, 84, 93)}<circle cx="50" cy="66" r="21" fill="#fffdf5" stroke="${O}" stroke-width="4"/>${txt(50, 74, num, 23, V)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe9c2')}${im('souche', 24, 40, 54, 52)}<rect x="22" y="12" width="56" height="30" rx="8" fill="#fff" stroke="${O}" stroke-width="3.5" transform="rotate(-6 50 27)"/><g transform="rotate(-6 50 27)">${RS(50, 35, 49, 22, V)}</g></svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">${fond('#e7dbff')}<g transform="rotate(-8 50 50)"><rect x="12" y="30" width="76" height="40" rx="8" fill="#fffdf5" stroke="${O}" stroke-width="4"/><path d="M50 30 V70" stroke="${O}" stroke-width="3"/>${RS(31, 57, 25, 17, V)}${txt(69, 59, 5, 26, V)}</g></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#5c4a9e')}${im('luciole', 32, 54, 38, 36)}${[[28, 32, 16, '7'], [66, 26, 15, '12'], [78, 60, 12, '9']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".92" stroke="${O}" stroke-width="3.5"/>${txt(x, y + 6, t, 17, V)}`).join('')}</svg>`,
    'rm-pousse': () => `<svg viewBox="0 0 100 100"><defs><clipPath id="rmIc"><rect x="6" y="6" width="88" height="88" rx="14"/></clipPath></defs><g clip-path="url(#rmIc)"><rect width="100" height="100" fill="#bfe6f2"/><rect y="50" width="100" height="50" fill="#8a5a36"/><rect y="48" width="100" height="6" fill="${G}"/></g>${im('arbre', 28, 6, 46, 54)}<path d="M50 56 C52 68 62 66 60 78" stroke="${J}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 80 H88 M22 74 V86 M50 74 V86 M78 74 V86" stroke="#fff" stroke-width="4"/><rect x="4" y="4" width="92" height="92" rx="16" fill="none" stroke="${O}" stroke-width="4"/></svg>`,
    'rm-tapis': () => `<svg viewBox="0 0 100 100">${fond('#cfeec6')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => im('amanite', 14 + (i % 3) * 20, 22 + Math.floor(i / 3) * 21, 17, 19)).join('')}<rect x="11" y="19" width="64" height="65" rx="4" fill="none" stroke="${V}" stroke-width="3.5"/>${im('amanite', 77, 40, 15, 17)}${im('amanite', 77, 62, 15, 17)}</svg>`,
    'rm-lanternes': () => `<svg viewBox="0 0 100 100">${fond('#3b2f78')}<path d="M10 30 Q50 46 90 30" stroke="#fff" stroke-width="3" fill="none"/>${[[22, 36, J], [50, 42, '#fff6cf'], [78, 36, '#8f86c4']].map(([x, y, c]) => `<path d="M${x} ${y - 3} v6 M${x - 9} ${y + 4} h18 l3 24 h-24 z" fill="${c}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}${RS(50, 88, 2, 22, '#fff')}</svg>`,
    'rm-clairiere': () => `<svg viewBox="0 0 100 100">${fond('#fff0c2')}<rect x="22" y="20" width="56" height="56" fill="#a9dd9a" stroke="#b5762f" stroke-width="7" stroke-dasharray="6 3"/>${txt(50, 56, '25 m²', 16, V)}${txt(50, 93, '?', 18, V)}</svg>`,
    'rm-hibou': () => `<svg viewBox="0 0 100 100">${fond('#d9d0ff')}${im('hibou', 6, 14, 88, 31)}<rect x="12" y="54" width="34" height="30" rx="9" fill="#7fd6a0" stroke="${O}" stroke-width="3.5"/><rect x="54" y="54" width="34" height="30" rx="9" fill="#ff9c93" stroke="${O}" stroke-width="3.5"/><path d="M21 69 l6 7 11 -13 M63 61 l16 16 M79 61 l-16 16" fill="none" stroke="${O}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  /* Souche du jeu de tri, avec sa pancarte */
  const DECOR = { 'Nombre entier': 'champi-vert', 'Pas un entier': 'champi-jaune', 'N’existe pas': 'champi-violet' };
  ART.chest = label => `<div class="rm-souche" aria-hidden="true"><svg viewBox="0 0 200 180">${im('souche', 24, 6, 156, 149)}${im(DECOR[label] || 'champi-rose', 4, 108, 48, 60)}</svg><span>${label}</span></div>`;

  /* Décor du jeu de bulles : la clairière la nuit */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="rmNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3d8f"/><stop offset="1" stop-color="#b79be0"/></linearGradient></defs><rect width="800" height="500" fill="url(#rmNuit)"/>${lune(690, 110, 34)}
    ${[[40, 1.6], [140, 1.9], [250, 1.5], [560, 1.7], [660, 2], [770, 1.7]].map(([x, k]) => sapin(x, 420, k, '#3f5f7a')).join('')}<path d="M0 424 Q200 396 420 418 T800 410 V500 H0 Z" fill="#4c9a66"/>
    ${im('maison', 70, 330, 124, 115)}${im('faon', 640, 330, 72, 118)}${im('champi-rose', 560, 416, 38, 48)}${im('champi-violet', 226, 424, 40, 50)}
    ${[[120, 210, 4, 0], [300, 300, 3, .7], [520, 180, 4, 1.1], [610, 290, 3, .3], [730, 230, 4, 1.5]].map(a => lueur(...a)).join('')}</svg>`;

  /* Le lance-glands (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-13" width="58" height="26" rx="8" fill="#a56a3a"/><path d="M8 -13 V13 M26 -13 V13"/><ellipse cx="44" cy="0" rx="6" ry="15" fill="#7a4a24"/></g>
    <path d="M-34 56 Q-30 8 0 8 Q30 8 34 56 Z" fill="${G}" stroke="${O}" stroke-width="4"/><circle r="10" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('radix.png', 'Gnome', 'SeriousTux', 279623, 'Mascotte, le tapis de champignons, la clairière des gnomes'),
    cr('arbre.png', 'Tree With Long Roots', 'Woofer', 193697, 'Scène du chapitre, la racine qui pousse'),
    cr('maison.png', 'Mushroom house', 'lemmling', 17760, 'Scène du chapitre, jeu de tir'),
    cr('souche.png', 'Tree stump', 'Magnesus', 169883, 'Les trois souches'),
    cr('souche-maison.png', 'Mushroom Apts - from Glitch', 'anarres', 311530, 'Carnet de cours'),
    cr('faon.png', 'Baby Deer', 'GDJ', 236823, 'Carte du carnet de cours, jeu de tir'),
    cr('renard.png', 'Cute Fox Without Background', 'KBJ-77', 279046, 'Scène du chapitre, la racine qui pousse'),
    cr('herisson.png', 'Baby Hedgehog', 'oksmith', 296208, 'Scène du chapitre'),
    cr('luciole.png', 'Firefly', 'AreYouPrepared', 355438, 'Les lanternes des lucioles'),
    cr('hibou.png', 'Cartoon Owl', 'PrinterKiller', 146869, 'Scène du chapitre, les énigmes du hibou'),
    cr('amanite.png', 'mushroom', 'etilletas98', 193678, 'Tapis de champignons, figures, exercices'),
    { ...cr('champi-rose.png, champi-violet.png, champi-vert.png, champi-jaune.png', 'mushroom flat', 'salihkallai', 285248, 'Scène du chapitre, les trois souches, jeu de tir'), vignette: 'champi-violet.png' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.foret = ART;
})(window.MJ);
