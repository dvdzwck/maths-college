/* Univers « Le Magasin des mille jouets » (6e · chapitre 10 Opérations avec les nombres décimaux).
   Une boutique de jouets anciens : étagères colorées, train électrique, caisse enregistreuse, étiquettes de prix, tirelires et cubes en bois.
   Bouton, l'ours en peluche, tient le magasin : c'est la mascotte.
   Palette : crème, rouge cerise, bleu canard, jaune soleil, bleu nuit pour les contours. */
(function (MJ) {
  const O = '#2b2d52';
  const ART = {};
  const IMG = 'img/jouets/';
  const JOUETS = ['canard', 'robot', 'train', 'cheval', 'camion', 'voiture', 'poupee', 'ballon', 'cerfvolant', 'fusee', 'yoyo', 'xylophone', 'lapin', 'surprise'];
  ART.img = Object.fromEntries([...JOUETS, 'ours', 'tirelire', 'caisse', 'cubes'].map(n => [n, `${IMG}${n}.png`]));
  ART.jouets = JOUETS;
  ART.nomJouet = { canard: 'canard', robot: 'robot', train: 'train', cheval: 'cheval à bascule', camion: 'camion', voiture: 'voiture', poupee: 'poupée russe', ballon: 'ballon', cerfvolant: 'cerf-volant', fusee: 'fusée', yoyo: 'yoyo', xylophone: 'xylophone', lapin: 'lapin', surprise: 'boîte à surprise' };
  ART.img.carnet = ART.img.cubes;
  ART.img.guide = ART.img.caisse;
  ART.mascot = ART.img.ours;
  ART.mascotAlt = 'Bouton, l’ours en peluche, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"${cl ? ` class="${cl}"` : ''}/>`;
  const trait = (e = 4) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;
  const etiq = (x, y, t, w = 58, c = '#ffc845') => `<g transform="translate(${x} ${y})"><path d="M${-w / 2} -11 h${w} l0 22 h${-w} l-10 -11 Z" fill="${c}" ${trait(2.5)}/><circle cx="${-w / 2}" cy="0" r="2.5" fill="${O}"/>${txt(2, 6, t, 16)}</g>`;

  /* Pièces et billets. v en millièmes d'euro */
  ART.piece = v => {
    if (v >= 5000) {
      const c = { 5000: '#b9c6bd', 10000: '#f0a99a', 20000: '#9db9e6' }[v];
      return `<svg class="jo-billet" viewBox="0 0 92 50" aria-hidden="true"><rect x="2" y="2" width="88" height="46" rx="5" fill="${c}" ${trait(3)}/><rect x="9" y="9" width="74" height="32" rx="3" fill="none" stroke="#fff" stroke-width="2"/><path d="M62 38 v-14 a9 9 0 0 1 18 0 v14" fill="none" stroke="#fff" stroke-width="3"/>${txt(35, 32, `${v / 1000} €`, v > 5000 ? 19 : 22)}</svg>`;
    }
    const euro = v >= 1000, c = euro ? '#e8c25a' : v >= 100 ? '#eac04f' : '#cf8350';
    return `<svg class="jo-coin" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="22" fill="${v === 2000 ? '#d5d8de' : c}" ${trait(3)}/>${euro ? `<circle cx="25" cy="25" r="15.5" fill="${v === 2000 ? '#eac04f' : '#e3e6ea'}" stroke="${O}" stroke-width="1.5"/>` : '<circle cx="25" cy="25" r="18" fill="none" stroke="#fff8" stroke-width="2"/>'}${euro ? txt(25, 32, `${v / 1000}€`, 19) : txt(25, 31, `${v / 10}c`, 16)}</svg>`;
  };

  ART.scene = () => {
    const planche = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="13" rx="4" fill="#c9834a" ${trait(3)}/><path d="M${x + 24} ${y + 13} v16 l16 -16 M${x + w - 24} ${y + 13} v16 l-16 -16" fill="#a5642f" ${trait(3)}/>`;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="L’intérieur d’un magasin de jouets : des étagères avec un robot, une fusée, un lapin, une poupée russe et un canard, un comptoir avec sa caisse enregistreuse, un train électrique et un cheval à bascule">
    <defs><pattern id="joRayures" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#bfe6e2"/><rect width="28" height="56" fill="#d3f0ec"/></pattern></defs>
    <rect width="1200" height="420" fill="url(#joRayures)"/>
    <path d="M0 0 H1200 V22 H0 Z" fill="#d83a4a"/><g fill="#fff4e6" ${trait(3)}>${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 60} 18 h60 v14 a30 20 0 0 1 -60 0 Z" fill="${i % 2 ? '#fff4e6' : '#d83a4a'}"/>`).join('')}</g>
    <rect y="350" width="1200" height="70" fill="#e9b27a"/><path d="M0 350 H1200 M0 384 H1200 M120 350 v34 M360 350 v34 M600 350 v34 M840 350 v34 M1080 350 v34 M240 384 v36 M480 384 v36 M720 384 v36 M960 384 v36" stroke="#a5642f" stroke-width="3"/>
    ${planche(520, 156, 460)}${planche(520, 262, 460)}
    ${im('robot', 540, 66, 80, 90)}${im('fusee', 636, 68, 86, 88)}${im('lapin', 738, 70, 66, 86)}${im('surprise', 822, 62, 90, 94)}${im('ballon', 918, 92, 60, 64, 'jo-roule')}
    ${im('cubes', 540, 184, 84, 78)}${im('poupee', 640, 178, 56, 84)}${im('camion', 712, 192, 92, 70)}${im('canard', 818, 188, 74, 74)}${im('voiture', 896, 202, 82, 60)}
    ${etiq(588, 170, '12,90')}${etiq(690, 170, '7,50')}${etiq(782, 170, '9,80')}${etiq(878, 170, '14,25')}${etiq(590, 276, '5,40')}${etiq(674, 276, '3,75')}${etiq(766, 276, '8,60')}${etiq(862, 276, '2,95')}${etiq(944, 276, '6,20')}
    ${im('cerfvolant', 1040, 44, 92, 118, 'jo-vole')}
    <g class="jo-train">${im('train', 560, 296, 170, 86)}</g>
    ${im('cheval', 800, 292, 132, 100, 'jo-berce')}
  </svg>`;
  };

  /* Icône du chapitre : une étiquette de prix et les quatre opérations */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#1f8a8c" ${trait()}/><path d="M18 50 L40 22 H84 V78 H40 Z" fill="#ffc845" ${trait()}/><circle cx="33" cy="50" r="5" fill="${O}"/>${txt(61, 47, '2,5', 24, '#b3202f')}${txt(61, 71, '+ × ÷', 19)}</svg>`;

  const cube = (x, y, t, c, w = 24) => `<g><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="5" fill="${c}" ${trait(3)}/>${txt(x + w / 2, y + w * .76, t, w * .8)}</g>`;
  const mini = (v, x, y, t) => `<svg x="${x}" y="${y}" width="${t}" height="${t}" viewBox="${v >= 5000 ? '0 0 92 50' : '0 0 50 50'}">${ART.piece(v).replace(/<\/?svg[^>]*>/g, '')}</svg>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 26 Q30 12 8 20 V82 Q30 74 50 88 Q70 74 92 82 V20 Q70 12 50 26 Z" fill="#d83a4a" ${trait()}/><path d="M50 30 Q32 18 16 24 V74 Q34 70 50 80 Q66 70 84 74 V24 Q68 18 50 30 Z" fill="#fffaf2" ${trait(3)}/><path d="M50 30 V80" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="52" r="19" fill="#ffc845" ${trait(3)}/>${txt(50, 61, num, 24, '#b3202f')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe0b8')}<path d="M14 54 h72 v30 q0 4 -4 4 h-64 q-4 0 -4 -4 Z" fill="#1f8a8c" ${trait()}/><path d="M14 54 q2 -12 14 -12 h44 q12 0 14 12 Z" fill="#2fa9a6" ${trait()}/>${txt(50, 79, '&lt; 1 &lt;', 22, '#fff')}<rect x="26" y="12" width="48" height="24" rx="5" fill="#fff" ${trait(3)} transform="rotate(-6 50 24)"/>${txt(50, 30, '12 × 0,8', 11)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#a9dcf0')}<circle cx="34" cy="34" r="20" fill="#f2fbff" ${trait(3)}/>${txt(34, 41, '0,5', 19)}<circle cx="72" cy="24" r="12" fill="#f2fbff" ${trait(3)}/>${txt(72, 29, '6', 15)}${im('canard', 40, 48, 48, 42)}</svg>`,
    'jo-monnaie': () => `<svg viewBox="0 0 100 100">${fond('#ffd3cd')}${im('caisse', 16, 10, 68, 58)}${mini(2000, 14, 62, 28)}${mini(1000, 38, 64, 26)}${mini(500, 62, 63, 25)}</svg>`,
    'jo-bon': () => `<svg viewBox="0 0 100 100">${fond('#cfeecb')}${im('yoyo', 10, 14, 38, 34)}${im('voiture', 52, 14, 38, 34)}<path d="M14 56 h72 v10 a6 6 0 0 0 0 12 v10 h-72 v-10 a6 6 0 0 0 0 -12 Z" fill="#fffaf2" ${trait(3)}/>${txt(50, 80, '10 €', 24, '#b3202f')}</svg>`,
    'jo-assez': () => `<svg viewBox="0 0 100 100">${fond('#ffe9a8')}<path d="M10 20 h12 l10 42 h44 l10 -30 H27" fill="#fffaf2" ${trait()}/><circle cx="38" cy="76" r="8" fill="#d83a4a" ${trait(3)}/><circle cx="70" cy="76" r="8" fill="#d83a4a" ${trait(3)}/>${im('ballon', 36, 14, 26, 26)}${txt(54, 54, '≈15 €', 14, '#b3202f')}</svg>`,
    'jo-cubes': () => `<svg viewBox="0 0 100 100">${fond('#c9dcf7')}${cube(14, 44, '4', '#ff9aa2', 22)}${cube(39, 44, '7', '#ffd166', 22)}${cube(64, 44, '3', '#8fd6b4', 22)}<rect x="10" y="68" width="80" height="9" rx="3" fill="#c9834a" ${trait(3)}/><path d="M74 28 H28 M38 18 L26 28 L38 38" fill="none" ${trait(6)}/></svg>`,
    'jo-virgule': () => `<svg viewBox="0 0 100 100">${fond('#e3d5f5')}${cube(10, 34, '3', '#fffaf2', 28)}${cube(60, 34, '6', '#fffaf2', 28)}<circle cx="49" cy="58" r="8" fill="#d83a4a" ${trait(3)}/><path d="M51 65 q2 9 -7 13" fill="none" ${trait(4)}/>${txt(50, 26, '1,2 × 3', 17)}</svg>`,
    'jo-partage': () => `<svg viewBox="0 0 100 100">${fond('#ffd9ec')}${im('tirelire', 10, 44, 38, 38)}${im('tirelire', 52, 44, 38, 38)}${mini(1000, 18, 14, 24)}${mini(100, 58, 15, 22)}</svg>`
  };

  /* Coffre à jouets (pour le jeu de tri) */
  ART.chest = label => `<div class="jo-coffre" aria-hidden="true"><svg viewBox="0 0 200 140"><path d="M18 58 q4 -40 34 -40 h96 q30 0 34 40 Z" fill="#2fa9a6" ${trait(5)}/><rect x="12" y="56" width="176" height="76" rx="8" fill="#1f8a8c" ${trait(5)}/><path d="M12 76 H188" stroke="${O}" stroke-width="4"/><rect x="88" y="48" width="24" height="24" rx="5" fill="#ffc845" ${trait(4)}/><g fill="#ffc845" ${trait(2.5)}><path d="M50 28 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z"/><path d="M150 28 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z"/></g></svg><span class="jo-coffre-nom">${label}</span></div>`;

  /* Décor des bulles : le rayon des jeux d'eau */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#c6eaf5"/><g fill="#d8f2f9">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 100}" width="50" height="500"/>`).join('')}</g>
    <rect y="418" width="800" height="82" fill="#e9b27a"/><path d="M0 418 H800" ${trait()}/>
    ${im('canard', 50, 318, 120, 112)}${im('ballon', 640, 326, 100, 100)}${im('xylophone', 190, 352, 100, 78)}${im('cubes', 530, 346, 92, 84)}</svg>`;
  /* Le canon à bouchon, vu de dessus (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><rect x="-6" y="-11" width="50" height="22" rx="5" fill="#1f8a8c" ${trait()}/><rect x="36" y="-14" width="12" height="28" rx="4" fill="#ffc845" ${trait(3)}/><path d="M6 -11 v22 M18 -11 v22" stroke="#ffc845" stroke-width="5"/><rect x="-40" y="-20" width="40" height="40" rx="14" fill="#d83a4a" ${trait()}/><circle cx="-20" cy="0" r="9" fill="#ffc845" ${trait(3)}/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  const RAYON = 'Scène du chapitre, jouets des mini-jeux';
  ART.credits = [
    cr('ours.png', 'teddy bear', 'Machovka', '2694', 'Mascotte : Bouton l’ours'),
    cr('canard.png', 'Bath Duck', 'mi_brami', '172549', RAYON),
    cr('robot.png', 'cartoon robot', 'Sirrob01', '170101', RAYON),
    cr('train.png', 'Toy Train', 'GDJ', '285112', RAYON),
    cr('cheval.png', 'rocking horse', 'Chrisdesign', '175778', RAYON),
    cr('camion.png', 'Car Toy', 'jonata', '4805', RAYON),
    cr('voiture.png', 'Simple Toy car truck', 'monsterbraingames', '205745', RAYON),
    cr('poupee.png', 'Isometric Matryoshka Doll', 'argumento', '342680', RAYON),
    cr('ballon.png', 'Beach ball', 'liftarn', '325276', RAYON),
    cr('cerfvolant.png', 'Kite', 'schoolfreeware', '19648', RAYON),
    cr('fusee.png', 'Toy rocket', 'nicubunu', '21988', RAYON),
    cr('yoyo.png', 'Yo-Yo', 'myhtech', '121561', RAYON),
    cr('xylophone.png', 'Xylophone (colourful)', 'Gerald_G', '8238', RAYON),
    cr('lapin.png', 'cute cartoon bunny', 'hund', '330307', RAYON),
    cr('surprise.png', 'Jack in the Box - Colour', 'j4p4n', '303131', RAYON),
    cr('cubes.png', 'abc blocks petri lummema 01', 'Anonymous', '48673', 'Scène du chapitre, carnet de cours'),
    cr('tirelire.png', 'Piggy bank', 'vokimon', '170058', 'Le partage des tirelires'),
    cr('caisse.png', 'Cash Register With Receipt (montants effacés)', 'kevinolson', '339120', 'Carte du carnet de cours, rendre la monnaie')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.jouets = ART;
})(window.MJ);
