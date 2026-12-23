/* Univers « Le Parc des dinosaures » (3e · chapitre 16 Agrandissements, réductions et sections de solides).
   Un parc préhistorique : le volcan est un cône coupé, les œufs ronds sont des boules, et le bébé T-rex deviendra
   un géant de même forme. Palette : vert fougère, ocre, orange de lave, crème. Contours brun foncé épais. */
(function (MJ) {
  const O = '#2c2416';   // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/dinos/. */
  const IMG = 'img/dinos/';
  ART.img = {
    bebe: IMG + 'oeuf-eclos.png', trex: IMG + 'trex.png', trexMarche: IMG + 'trex-marche.png', triceratops: IMG + 'triceratops.png',
    stegosaure: IMG + 'stegosaure.png', diplodocus: IMG + 'diplodocus.png', pterodactyle: IMG + 'pterodactyle.png',
    palmier: IMG + 'palmier.png', empreinte: IMG + 'empreinte.png', squelette: IMG + 'squelette.png'
  };
  ART.img.carnet = ART.img.empreinte;      // image du carnet de cours
  ART.img.guide = ART.img.diplodocus;      // image à droite de la carte du carnet
  ART.mascot = ART.img.bebe;
  ART.mascotAlt = 'Le bébé T-rex qui sort de son œuf, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (src, x, y, w, h, plus = '') => `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" ${plus}/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un parc de dinosaures au pied d’un volcan : un diplodocus, un stégosaure, un tricératops et un grand T-rex près des palmiers">
    <defs><linearGradient id="dnCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb0cf"/><stop offset="1" stop-color="#fdf0c4"/></linearGradient><linearGradient id="dnOmbre"><stop offset="0" stop-color="#1f3a14" stop-opacity=".82"/><stop offset=".62" stop-color="#1f3a14" stop-opacity=".6"/><stop offset="1" stop-color="#1f3a14" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#dnCiel)"/>
    <circle cx="640" cy="64" r="32" fill="#ffd34d" stroke="${O}" stroke-width="4"/>
    <!-- volcan : un cône dont le sommet a disparu -->
    <g class="dn-fumee" fill="#fff" stroke="${O}" stroke-width="3"><circle cx="742" cy="66" r="20"/><circle cx="768" cy="46" r="26"/><circle cx="800" cy="58" r="21"/></g>
    <path d="M560 330 L720 100 H800 L960 330 Z" fill="#a9744a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="760" cy="100" rx="40" ry="11" fill="#ff7a3d" stroke="${O}" stroke-width="4"/>
    <path class="dn-lave" d="M738 106 Q734 160 716 190 Q708 206 722 208 Q738 204 744 170 Q750 210 758 232 Q770 240 770 220 Q766 170 772 110 Z" fill="#ff7a3d" stroke="${O}" stroke-width="3"/>
    <!-- collines -->
    <path d="M0 320 Q180 250 380 312 T760 306 T1200 290 V420 H0 Z" fill="#9cc65a" stroke="${O}" stroke-width="4"/>
    <path d="M0 372 Q300 338 620 366 T1200 356 V420 H0 Z" fill="#6fa63f" stroke="${O}" stroke-width="4"/>
    ${im(ART.img.pterodactyle, 880, 40, 104, 64, 'class="dn-vole"')}
    ${im(ART.img.palmier, 1096, 150, 150, 188)}
    ${im(ART.img.diplodocus, 826, 146, 200, 182)}
    ${im(ART.img.stegosaure, 520, 296, 150, 73)}
    ${im(ART.img.trex, 672, 232, 190, 142)}
    ${im(ART.img.triceratops, 392, 312, 116, 76)}
    <rect width="620" height="420" fill="url(#dnOmbre)"/>
    <!-- barrière du parc -->
    <g stroke="${O}" stroke-width="4" fill="#c98b4e"><rect x="-6" y="376" width="1212" height="12"/>${[...Array(16)].map((_, i) => `<path d="M${20 + i * 78} 412 v-46 l9 -10 9 10 v46 z"/>`).join('')}</g>
  </svg>`;

  /* Icône du chapitre : un volcan (cône coupé) */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#d9efb4" stroke="${O}" stroke-width="4"/>
    <path d="M50 14 L36 42 H64 Z" fill="#fff7df" stroke="${O}" stroke-width="3" stroke-dasharray="5 4"/>
    <path d="M36 42 L16 80 A34 9 0 0 0 84 80 L64 42 Z" fill="#c98b4e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="50" cy="42" rx="14" ry="5" fill="#ff7a3d" stroke="${O}" stroke-width="4"/></svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'dn-potion': () => `<svg viewBox="0 0 100 100">${fond('#dff3c8')}<path d="M24 54 C32 54 38 68 38 76 A14 14 0 0 1 10 76 C10 68 16 54 24 54 Z" fill="#fff0c2" stroke="${O}" stroke-width="3"/><path d="M66 16 C82 16 92 42 92 60 A26 26 0 0 1 40 60 C40 42 50 16 66 16 Z" fill="#fff0c2" stroke="${O}" stroke-width="4"/><circle cx="58" cy="46" r="5" fill="#ff8787"/><circle cx="74" cy="60" r="6" fill="#ff8787"/><circle cx="58" cy="72" r="4" fill="#ff8787"/><text x="26" y="40" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="20" fill="${O}">× 2</text></svg>`,
    /* Exercice de cours : un œuf fêlé avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 6 C74 6 88 40 88 60 A38 34 0 0 1 12 60 C12 40 26 6 50 6 Z" fill="#fff7df" stroke="${O}" stroke-width="4"/>
      <circle cx="30" cy="42" r="7" fill="#7cc08a"/><circle cx="66" cy="28" r="6" fill="#7cc08a"/><circle cx="72" cy="78" r="6" fill="#7cc08a"/>
      ${txt(50, 70, num, String(num).length > 2 ? 28 : 34, '#a8431c')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 48)"><rect x="4" y="28" width="60" height="34" rx="6" fill="#fff7df" stroke="${O}" stroke-width="4"/><path d="M34 30 v30" stroke="${O}" stroke-width="3"/><path d="M19 34 L10 55 H28 Z M15 44 H23" fill="none" stroke="#c8321f" stroke-width="3"/>${txt(49, 51, '1/2', 13, '#1d5fbf')}</g>
      <g transform="rotate(10 68 62)"><rect x="38" y="46" width="60" height="34" rx="6" fill="#fff7df" stroke="${O}" stroke-width="4"/><path d="M68 48 v30" stroke="${O}" stroke-width="3"/>${txt(53, 68, '× ¼', 13, '#1d5fbf')}${txt(83, 68, '× ⅛', 13, '#c8321f')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e9f5cf')}
      <circle cx="26" cy="32" r="14" fill="#f2694c" stroke="${O}" stroke-width="4"/><rect x="58" y="20" width="28" height="22" fill="#f2694c" stroke="${O}" stroke-width="4"/>
      <path d="M12 88 V62 l6 -7 6 7 v26 M36 88 V62 l6 -7 6 7 v26 M60 88 V62 l6 -7 6 7 v26 M78 88 V62 l6 -7 6 7 v26 M8 70 H92 M8 80 H92" fill="#c98b4e" stroke="${O}" stroke-width="3"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffe0c2')}
      <path d="M22 88 L38 58 H62 L78 88 Z" fill="#a9744a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="50" cy="58" rx="12" ry="4" fill="#ff7a3d" stroke="${O}" stroke-width="3"/>
      <circle cx="32" cy="30" r="15" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(32, 35, 'k³', 15)}<circle cx="68" cy="26" r="14" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(68, 31, '27', 14)}</svg>`,
    /* La fuite devant le T-rex */
    dncourse: () => `<svg viewBox="0 0 100 100">${fond('#fdf0c4')}<path d="M6 78 H94" stroke="#6fa63f" stroke-width="8"/>
      ${im(ART.img.trexMarche, 8, 26, 56, 50)}${im(ART.img.stegosaure, 58, 58, 36, 18)}<path d="M62 30 h20 M66 40 h12" stroke="${O}" stroke-width="3" stroke-linecap="round"/></svg>`,
    /* La scie à fossiles */
    dnscie: () => `<svg viewBox="0 0 100 100">${fond('#e9f5cf')}<path d="M50 12 L20 80 A30 8 0 0 0 80 80 Z" fill="#fff7df" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="52" rx="17" ry="5" fill="#f2694c" stroke="#c8321f" stroke-width="3"/><path d="M6 52 H33 M67 52 H94" stroke="#7d8790" stroke-width="7"/><path d="M8 56 l4 6 4 -6 4 6 4 -6 4 6 M70 56 l4 6 4 -6 4 6 4 -6 4 6" stroke="${O}" stroke-width="2.5" fill="none"/></svg>`,
    /* Les nids de la couveuse */
    dnnids: () => `<svg viewBox="0 0 100 100">${fond('#fdf0c4')}<circle cx="36" cy="44" r="19" fill="#fff7df" stroke="${O}" stroke-width="4"/><circle cx="68" cy="50" r="12" fill="#fff7df" stroke="${O}" stroke-width="4"/>
      <path d="M36 44 H55" stroke="#1d5fbf" stroke-width="4"/>${txt(45, 40, 'r', 14, '#1d5fbf')}<path d="M10 58 Q50 78 90 58 L80 86 H20 Z" fill="#c98b4e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 82, '36π', 15, '#fff')}</svg>`,
    /* La machine à grandir */
    dncroissance: () => `<svg viewBox="0 0 100 100">${fond('#d5edf5')}${im(ART.img.trex, 8, 62, 28, 21)}${im(ART.img.trex, 34, 32, 60, 45)}<path d="M8 86 H92" stroke="#6fa63f" stroke-width="6"/>${txt(28, 34, '× k³', 18, '#a8431c')}</svg>`,
    /* Le volcan décapité */
    dnvolcan: () => `<svg viewBox="0 0 100 100">${fond('#ffe0c2')}<path d="M50 8 L39 30 H61 Z" fill="#fff7df" stroke="${O}" stroke-width="3" stroke-linejoin="round" transform="rotate(14 50 20) translate(6 -2)"/>
      <path d="M36 46 L16 82 A34 8 0 0 0 84 82 L64 46 Z" fill="#a9744a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="50" cy="46" rx="14" ry="5" fill="#ff7a3d" stroke="${O}" stroke-width="4"/>
      <path d="M44 50 q-2 14 -6 20 M54 50 q2 12 4 22" stroke="#ff7a3d" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`
  };

  /* Enclos (pour le jeu de tri), avec sa pancarte */
  ART.chest = label => `<div class="dn-enclos" aria-hidden="true">
    <svg viewBox="0 0 200 120"><path d="M8 112 Q100 88 192 112" fill="#6fa63f" stroke="${O}" stroke-width="4"/>
      <g fill="#c98b4e" stroke="${O}" stroke-width="4"><rect x="6" y="66" width="188" height="11"/><rect x="6" y="90" width="188" height="11"/>${[12, 48, 84, 120, 156].map(x => `<path d="M${x} 114 V54 l11 -11 11 11 V114 z"/>`).join('')}</g></svg>
    <span class="dn-etq">${label}</span></div>`;

  /* Décor du jeu de bulles : le geyser */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#dff3f5"/><path d="M470 420 L620 170 H680 L830 420 Z" fill="#cfa983" opacity=".7"/><ellipse cx="650" cy="170" rx="30" ry="8" fill="#ff9d6b"/>
    <path d="M0 380 Q200 330 420 372 T800 360 V500 H0 Z" fill="#b9d98a"/>
    <path d="M0 446 Q100 428 200 446 T400 446 T600 446 T800 446 V500 H0 Z" fill="#5cb8cf" stroke="${O}" stroke-width="4"/>
    <g fill="#fff" opacity=".7"><circle cx="90" cy="474" r="8"/><circle cx="250" cy="466" r="5"/><circle cx="560" cy="476" r="7"/><circle cx="700" cy="464" r="5"/></g></svg>`;

  /* Lance-cailloux (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M0 -9 H26 L46 -20 M26 9 L46 20 M0 9 H26" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0 H26 L46 -20 M26 0 L46 20" fill="none" stroke="#a9744a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 -20 L30 0 L46 20" fill="none" stroke="#c8321f" stroke-width="4"/></g>
    <circle r="19" fill="#6fa63f" stroke="${O}" stroke-width="4"/><circle r="7" fill="#fff7df" stroke="${O}" stroke-width="3"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('oeuf-eclos.png', 'Cracked Dino Egg', 'j4p4n', 323642, 'Mascotte du chapitre, les nids de la couveuse'),
    cr('trex.png', 'Dinosaur 3 T-Rex with Feet', 'amcolley', 314119, 'Scène du chapitre, figures d’agrandissement, la machine à grandir'),
    cr('trex-marche.png', 'Dinosaur 3', 'Firkin', 299976, 'La fuite devant le T-rex, la machine à grandir'),
    cr('triceratops.png', 'Dinosaur 2', 'Firkin', 299975, 'Scène du chapitre, la scie à fossiles'),
    cr('stegosaure.png', 'Dinosaur 4', 'Firkin', 299977, 'Scène du chapitre, la fuite devant le T-rex'),
    cr('diplodocus.png', 'Dinosaur 5', 'Firkin', 299978, 'Scène du chapitre, carte du carnet de cours'),
    cr('pterodactyle.png', 'Cartoon Pterodactyl', 'StudioFibonacci', 28420, 'Scène du chapitre'),
    cr('palmier.png', 'Palm Tree', 'NicholasJudy456', 257669, 'Scène du chapitre, la fuite devant le T-rex'),
    cr('empreinte.png', 'Dinosaur Footprint', 'lordoftheloch', 121351, 'Carnet de cours'),
    cr('squelette.png', 'T-Rex Skeleton', 'j4p4n', 188930, 'La scie à fossiles')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.dinos = ART;
})(window.MJ);
