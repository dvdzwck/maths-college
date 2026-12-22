/* Univers « La Jungle du hasard » (3e · chapitre 15 Probabilités).
   Une expédition dans la jungle : totems (vocabulaire), sacs de fruits du gorille (calculer une probabilité), dalles du temple
   (tableau à double entrée), sac mystère (fréquence et probabilité). Le CE1 a déjà le thème « jungle » : ici, tout s'appelle « explorateurs ».
   Palette : verts profonds, or, rouge brique, crème. Contours vert très foncé épais. */
(function (MJ) {
  const O = '#2c3a1e'; // couleur des contours (vert très foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/explorateurs/. */
  const IMG = 'img/explorateurs/';
  ART.img = {
    explorateur: IMG + 'explorateur.png', gorille: IMG + 'gorille.png', toucan: IMG + 'toucan.png', perroquet: IMG + 'perroquet.png', tigre: IMG + 'tigre.png',
    serpent: IMG + 'serpent.png', jaguar: IMG + 'jaguar.png', totemRouge: IMG + 'totem-rouge.png', totemBleu: IMG + 'totem-bleu.png', totemOrange: IMG + 'totem-orange.png',
    totemBrun: IMG + 'totem-brun.png', mangue: IMG + 'mangue.png', banane: IMG + 'banane.png', ananas: IMG + 'ananas.png', coco: IMG + 'coco.png', palmier: IMG + 'palmier.png',
    jeep: IMG + 'jeep.png', sac: IMG + 'sac.png'
  };
  ART.img.carnet = ART.img.sac;          // image du carnet de cours
  ART.img.guide = ART.img.toucan;        // image à droite de la carte du carnet
  ART.img.boulet = ART.img.coco;         // projectile du jeu de bulles
  ART.mascot = ART.img.explorateur;
  ART.mascotAlt = 'Gaspard l’explorateur et ses jumelles, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (nom, x, y, w, hh, classe = '') => `<image href="${ART.img[nom]}" x="${x}" y="${y}" width="${w}" height="${hh}"${classe ? ` class="${classe}"` : ''}/>`;
  /* Fraction en SVG, centrée en (x, y) */
  const fr = (x, y, a, b, t = 16, col = O) => `${txt(x, y - t * .22, a, t, col)}<path d="M${x - t * .6} ${y} h${t * 1.2}" stroke="${col}" stroke-width="${t * .14}"/>${txt(x, y + t * .92, b, t, col)}`;
  /* Dé : face de côté c avec n points */
  const PTS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const de = (x, y, c, n, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-c / 2}" y="${-c / 2}" width="${c}" height="${c}" rx="${c * .2}" fill="#fff" stroke="${O}" stroke-width="${Math.max(2.5, c * .08)}"/>${PTS[n].map(([i, j]) => `<circle cx="${i * c * .26}" cy="${j * c * .26}" r="${c * .09}" fill="${O}"/>`).join('')}</g>`;
  /* Temple à degrés */
  const temple = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
    ${[0, 1, 2, 3].map(i => `<rect x="${i * 28}" y="${-46 * (i + 1)}" width="${300 - i * 56}" height="46" fill="${['#a9a587', '#b7b395', '#c4c0a4', '#d1cdb4'][i]}" stroke="${O}" stroke-width="5"/>`).join('')}
    <rect x="104" y="-236" width="92" height="52" fill="#c4c0a4" stroke="${O}" stroke-width="5"/><rect x="134" y="-222" width="32" height="38" fill="${O}"/><path d="M92 -236 h116 l-14 -18 h-88 z" fill="#d1cdb4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M126 0 V-184 h48 V0 z" fill="#e2dfcb" stroke="${O}" stroke-width="4"/>${Array.from({ length: 11 }, (_, i) => `<path d="M126 ${-15.5 * (i + 1)} h48" stroke="${O}" stroke-width="2.5"/>`).join('')}
    <path d="M8 -46 q14 26 6 42 M292 -46 q-12 20 -4 36 M58 -138 q-10 20 0 34" stroke="#4b8a3a" stroke-width="7" stroke-linecap="round" fill="none"/></g>`;
  /* Sac de fruits (dessin de MJ.Proba) aux dimensions 200 × 190, à placer dans un autre SVG */
  const sacI = (S, o) => MJ.Proba.sac(S, o).replace('<svg', '<svg width="200" height="190"');
  const feuillage = (y, c, d) => `<path d="M0 0 H1200 V${y} ${Array.from({ length: 12 }, (_, i) => `Q${1200 - i * 100 - 50} ${y + (i % 2 ? d : d * 1.7)} ${1100 - i * 100} ${y}`).join(' ')} Z" fill="${c}"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une clairière dans la jungle : un temple à degrés, des totems, un gorille devant un sac de fruits, un jaguar, un toucan, une jeep et un panneau P(mangue) = 3/5">
    <defs><linearGradient id="hzCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8c8"/><stop offset="1" stop-color="#f3f7c9"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#hzCiel)"/><circle cx="700" cy="120" r="54" fill="#ffe58a"/>
    <path d="M0 250 Q160 170 320 240 T640 230 T960 226 T1200 236 V420 H0 Z" fill="#8cc78a"/>
    ${temple(470, 330, .86)}
    <path d="M0 326 Q300 300 620 324 T1200 316 V420 H0 Z" fill="#5da650" stroke="${O}" stroke-width="5"/>
    <path d="M0 392 Q300 372 640 394 T1200 388 V420 H0 Z" fill="#4b8a3a"/>
    ${im('palmier', 10, 150, 150, 200)}${im('palmier', 1060, 132, 150, 210)}${im('palmier', 372, 186, 104, 146)}
    ${im('totemRouge', 886, 232, 66, 114)}${im('totemBleu', 938, 246, 56, 104)}
    ${im('jeep', 168, 268, 168, 107)}
    <g transform="translate(746 190)"><rect x="60" y="78" width="13" height="70" fill="#8a5a2b" stroke="${O}" stroke-width="3"/><path d="M0 8 L126 0 L134 74 L4 82 Z" fill="#c98a4b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(52, 48, 'P(mangue) =', 15, '#fff6dc')}${fr(114, 42, 3, 5, 21, '#fff6dc')}</g>
    ${im('gorille', 560, 292, 132, 108, 'hz-penche')}
    <g transform="translate(690 304) scale(.5)">${sacI({ m: 3, b: 2 })}</g>
    ${im('jaguar', 368, 336, 150, 69)}${im('serpent', 856, 346, 88, 58)}
    ${feuillage(26, '#2f6b32', 26)}${feuillage(8, '#24552a', 22)}
    <g class="hz-vole">${im('toucan', 640, 96, 88, 72)}</g>${im('perroquet', 1034, 34, 44, 110, 'hz-penche hz-b2')}
    <path d="M1056 0 V44" stroke="#4b8a3a" stroke-width="7"/>
    ${de(808, 372, 28, 5, -12)}${de(836, 398, 28, 2, 14)}
  </svg>`;

  /* Icône du chapitre : un dé et une feuille */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#cdeac0" stroke="${O}" stroke-width="4"/>
    <path d="M14 86 Q10 40 52 14 Q48 60 14 86 Z" fill="#5da650" stroke="${O}" stroke-width="3"/>${de(60, 60, 46, 5, 12)}</svg>`;

  /* Icônes des jeux */
  const totem = (x, y, w, c, t = '') => `<g transform="translate(${x} ${y})"><path d="M${-w / 2} 0 L${-w * .42} ${-w * 1.5} Q0 ${-w * 1.85} ${w * .42} ${-w * 1.5} L${w / 2} 0 Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${-w * .18}" cy="${-w * 1.15}" r="${w * .13}" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="${w * .18}" cy="${-w * 1.15}" r="${w * .13}" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M${-w * .26} ${-w * .5} h${w * .52} v${w * .26} h${-w * .52} z" fill="#fff" stroke="${O}" stroke-width="2"/>${t ? txt(0, -w * .27, t, w * .34) : ''}</g>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 4 Q96 22 92 60 Q84 92 50 97 Q16 92 8 60 Q4 22 50 4 Z" fill="#5da650" stroke="${O}" stroke-width="4"/><path d="M50 8 V94" stroke="${O}" stroke-width="2" opacity=".4"/><circle cx="50" cy="53" r="24" fill="#fff6dc" stroke="${O}" stroke-width="3"/>${txt(50, 62, num, String(num).length > 2 ? 21 : 26)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 48)"><rect x="4" y="30" width="62" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 32 v30" stroke="${O}" stroke-width="3"/>${fr(19, 47, 3, 4, 14, '#b5342b')}${txt(51, 52, '0,75', 13, '#1f6b3a')}</g>
      <g transform="rotate(10 68 56)"><rect x="36" y="46" width="62" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M67 48 v30" stroke="${O}" stroke-width="3"/>${txt(51, 68, '75 %', 12, '#b5342b')}${fr(83, 63, 1, 2, 14, '#1f6b3a')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cdeac0')}${totem(22, 88, 24, '#e8574a', '0')}${totem(50, 88, 24, '#f2a33a', '?')}${totem(78, 88, 24, '#4a90d9', '1')}<rect x="28" y="14" width="44" height="22" rx="5" fill="#fff6dc" stroke="${O}" stroke-width="3" transform="rotate(-6 50 25)"/>${txt(50, 30, 'certain ?', 9.5)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#9ed8e0')}<circle cx="64" cy="34" r="22" fill="#ffc04a" stroke="${O}" stroke-width="4"/>${fr(64, 33, 1, 6, 17)}<image href="${ART.img.coco}" x="12" y="54" width="36" height="36"/><path d="M46 60 Q54 58 57 52" stroke="${O}" stroke-width="3" stroke-dasharray="4 4" fill="none"/></svg>`,
    'hz-totem': () => `<svg viewBox="0 0 100 100">${fond('#cdeac0')}<image href="${ART.img.totemRouge}" x="8" y="12" width="44" height="76"/>${[[62, 28, 2, 1], [84, 28, 3, 0], [62, 52, 4, 1], [84, 52, 5, 0], [62, 76, 6, 1], [84, 76, 7, 0]].map(([x, y, n, l]) => `<circle cx="${x - 2}" cy="${y}" r="10" fill="${l ? '#ffd24a' : '#c4c0a4'}" stroke="${O}" stroke-width="3"/>${txt(x - 2, y + 5, n, 14)}`).join('')}</svg>`,
    'hz-sacs': () => `<svg viewBox="0 0 100 100">${fond('#ffe7a8')}<g transform="translate(6 40) scale(.22)">${sacI({ m: 3, b: 2 })}</g><g transform="translate(51 40) scale(.22)">${sacI({ m: 5, b: 5 })}</g>${txt(50, 34, 'A ou B ?', 19, '#b5342b')}</svg>`,
    'hz-recette': () => `<svg viewBox="0 0 100 100">${fond('#ffe7a8')}<g transform="translate(6 24) scale(.34)">${sacI({ m: 1, b: 3 })}</g>
      <circle cx="82" cy="42" r="10" fill="#5da650" stroke="${O}" stroke-width="3"/>${txt(82, 48, '+', 17, '#fff')}<circle cx="82" cy="70" r="10" fill="#e8574a" stroke="${O}" stroke-width="3"/>${txt(82, 76, '−', 17, '#fff')}${txt(46, 23, 'P = 25 %', 15, '#b5342b')}</svg>`,
    'hz-temple': () => `<svg viewBox="0 0 100 100">${fond('#e2dfcb')}${[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].map(j => `<rect x="${14 + j * 18}" y="${14 + i * 18}" width="16" height="16" rx="3" fill="${i + j === 3 ? '#ffd24a' : '#a9a587'}" stroke="${O}" stroke-width="2.5"/>${txt(22 + j * 18, 26 + i * 18, i + j + 2, 11)}`)).join('')}</svg>`,
    'hz-mystere': () => `<svg viewBox="0 0 100 100">${fond('#fff6dc')}<path d="M16 14 V84 H90" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M18 46 H88" stroke="#1b8a4c" stroke-width="3" stroke-dasharray="6 4"/>
      <path d="M18 80 L26 24 L34 62 L42 36 L50 54 L58 42 L66 49 L76 45 L88 46" stroke="#d1432f" stroke-width="4" fill="none" stroke-linejoin="round"/><g transform="translate(56 56) scale(.17)">${sacI({}, { ferme: true })}</g></svg>`
  };

  /* Totem (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="hz-porte" aria-hidden="true"><img src="${ART.img[label === 'Impossible' ? 'totemRouge' : label === 'Certain' ? 'totemBleu' : 'totemOrange']}" alt=""><span>${label}</span></div>`;

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="hzCielB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dfe0"/><stop offset="1" stop-color="#eef7c9"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#hzCielB)"/><path d="M0 330 Q140 260 280 320 T560 310 T800 320 V500 H0 Z" fill="#8cc78a"/>${temple(500, 420, .7)}
    <path d="M0 424 Q200 402 400 424 T800 418 V500 H0 Z" fill="#5da650" stroke="${O}" stroke-width="4"/>
    ${im('palmier', 10, 230, 150, 206)}${im('totemRouge', 214, 336, 56, 96)}${im('tigre', 420, 344, 56, 88)}</svg>`;

  /* Le lance-noix de coco (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="-6" y="-13" width="60" height="26" rx="6" fill="#8dbb5a" stroke="${O}" stroke-width="4"/><path d="M12 -13 v26 M32 -13 v26" stroke="${O}" stroke-width="3"/><rect x="48" y="-16" width="9" height="32" rx="4" fill="#a97838" stroke="${O}" stroke-width="3.5"/></g>
    <circle r="23" fill="#a97838" stroke="${O}" stroke-width="4"/><circle r="9" fill="#ffd24a" stroke="${O}" stroke-width="3"/></svg>`;

  const cc = (fichier, titre, auteur, id, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cc('explorateur.png', 'Explorer', 'oksmith', 299016, 'explorer', 'Mascotte : page du chapitre, écrans de fin, sac sur mesure'),
    cc('gorille.png', 'Cartoon monkey', 'Walnutty', 22291, 'cartoon-monkey', 'Scène du chapitre, choix du gorille, sac mystère'),
    cc('toucan.png', 'Toucan', 'beaver', 285865, 'toucan', 'Scène du chapitre, carte du carnet'),
    cc('perroquet.png', 'Parrot Remix', 'kmo', 193812, 'parrot-remix', 'Scène du chapitre'),
    cc('tigre.png', 'Tiger Cartoon', 'StudioFibonacci', 336941, 'tiger-cartoon', 'Décor du lancer de noix de coco'),
    cc('serpent.png', 'Snake', 'osfor_org', 201945, 'snake-afy-hyt-thban', 'Scène du chapitre'),
    cc('jaguar.png', 'Jaguar', 'frankes', 167328, 'jaguar', 'Scène du chapitre'),
    cc('totem-rouge.png', 'Red Tiki', 'kinetoons', 203154, 'red-tiki', 'Scène du chapitre, tri, totem aux huit pierres'),
    cc('totem-bleu.png', 'Blue Tiki', 'kinetoons', 208616, 'blue-tiki', 'Scène du chapitre, tri, totem aux huit pierres'),
    cc('totem-orange.png', 'Orange Tiki', 'kinetoons', 212545, 'orange-tiki', 'Tri, totem aux huit pierres'),
    cc('totem-brun.png', 'Green Tiki', 'kinetoons', 203484, 'green-tiki', 'Totem aux huit pierres, dalles du temple'),
    cc('mangue.png', 'mango fruit', 'netalloy', 131485, 'mango-fruit', 'Sacs de fruits'),
    cc('banane.png', 'Banana', 'nicubunu', 12985, 'banana', 'Sacs de fruits'),
    cc('ananas.png', 'Pineapple', 'j4p4n', 12995, 'pineapple', 'Sacs de fruits'),
    cc('coco.png', 'Coconut from Glitch', 'anarres', 278058, 'coconut-from-glitch', 'Sacs de fruits, lancer de noix de coco'),
    cc('palmier.png', 'Brighter palm tree', 'j4p4n', 206130, 'brighter-palm-tree', 'Scène du chapitre, décors'),
    cc('jeep.png', 'Toyota Land Cruiser', 'Gerald_G', 8251, 'toyota-land-cruiser', 'Scène du chapitre'),
    cc('sac.png', 'Backpack', 'opensourcebear', 127303, 'backpack', 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.explorateurs = ART;
})(window.MJ);
