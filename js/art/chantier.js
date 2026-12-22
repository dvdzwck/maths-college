/* Univers « Le Grand Chantier des parallèles » (3e · chapitre 11 Réciproque de Thalès).
   Un immeuble en construction : grue, échafaudage, pelleteuse, bétonnière. Sur un chantier, on ne juge pas à l'œil :
   on mesure, on compare les rapports, et on prouve que la poutre est parallèle au sol.
   Palette : jaune de chantier, orange de sécurité, bleu de travail, gris béton. Contours gris très foncé. */
(function (MJ) {
  const O = '#2b2b33';   // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/chantier/. */
  const IMG = 'img/chantier/';
  ART.img = {
    macon: IMG + 'macon.png',
    architecte: IMG + 'architecte.png',
    pelleteuse: IMG + 'pelleteuse.png',
    bulldozer: IMG + 'bulldozer.png',
    betonniere: IMG + 'betonniere.png',
    casque: IMG + 'casque.png',
    cone: IMG + 'cone.png',
    brouette: IMG + 'brouette.png',
    caisse: IMG + 'caisse.png',
    parpaing: IMG + 'parpaing.png'
  };
  ART.img.carnet = ART.img.casque;        // image du carnet de cours
  ART.img.guide = ART.img.pelleteuse;     // image à droite de la carte du carnet
  ART.mascot = ART.img.macon;
  ART.mascotAlt = 'Le chef de chantier au casque jaune, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Poutre en treillis horizontale, de x1 à x2 */
  const treillis = (x1, x2, y, h, pas, c = '#ffc93c') => {
    let s = `<path d="M${x1} ${y} H${x2} M${x1} ${y + h} H${x2}" stroke="${O}" stroke-width="9"/><path d="M${x1} ${y} H${x2} M${x1} ${y + h} H${x2}" stroke="${c}" stroke-width="5"/>`, z = '';
    for (let x = x1; x < x2; x += pas) z += `M${x} ${y + h} L${Math.min(x2, x + pas / 2)} ${y} L${Math.min(x2, x + pas)} ${y + h} `;
    return `<path d="${z}" fill="none" stroke="${O}" stroke-width="5"/><path d="${z}" fill="none" stroke="${c}" stroke-width="2.5"/>` + s;
  };
  const etage = (y, n = 4) => `<rect x="640" y="${y}" width="330" height="12" fill="#b9c0c9" stroke="${O}" stroke-width="3"/>` +
    [...Array(n)].map((_, i) => `<rect x="${650 + i * 100}" y="${y + 12}" width="12" height="58" fill="#cfd5dc" stroke="${O}" stroke-width="3"/>`).join('');

  /* Grande scène de la page chapitre : la ferme du toit porte un triangle de Thalès */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un chantier de construction : une grue soulève une poutre au-dessus d’un immeuble dont la charpente forme deux triangles emboîtés, avec une pelleteuse, une bétonnière et des cônes">
    <defs><linearGradient id="ctCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ctCiel)"/>
    <g class="ct-nuage" fill="#fff"><ellipse cx="210" cy="80" rx="60" ry="20"/><ellipse cx="250" cy="66" rx="42" ry="22"/></g>
    <g class="ct-nuage ct-n2" fill="#fff"><ellipse cx="1040" cy="112" rx="56" ry="17"/><ellipse cx="1008" cy="100" rx="34" ry="18"/></g>
    <path d="M0 262 H60 V214 H130 V246 H190 V190 H262 V262 H340 V228 H410 V262 H1200 V420 H0 Z" fill="#b7d9ea"/>
    <!-- grue -->
    <g transform="translate(80 0)">
      <path d="M470 356 V62 M500 356 V62" stroke="${O}" stroke-width="9"/><path d="M470 356 V62 M500 356 V62" stroke="#ffc93c" stroke-width="5"/>
      <path d="${[...Array(10)].map((_, i) => `M470 ${350 - i * 29} L500 ${336 - i * 29} L470 ${321 - i * 29}`).join(' ')}" fill="none" stroke="${O}" stroke-width="3"/>
      ${treillis(370, 880, 52, 20, 34)}
      <path d="M485 14 L372 52 M485 14 L800 52" stroke="${O}" stroke-width="3"/><path d="M470 52 L485 12 L500 52 Z" fill="#ffc93c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="372" y="72" width="54" height="34" fill="#8a929c" stroke="${O}" stroke-width="3"/>
      <rect x="502" y="74" width="34" height="34" rx="4" fill="#dff4ff" stroke="${O}" stroke-width="3"/>
      <g class="ct-charge"><path d="M805 72 V104 M805 104 L760 128 M805 104 L850 128" stroke="${O}" stroke-width="3"/><rect x="745" y="128" width="120" height="13" fill="#f0762b" stroke="${O}" stroke-width="3"/></g>
    </g>
    <!-- immeuble et charpente (deux triangles emboîtés) -->
    ${etage(218)}${etage(288)}
    <path d="M805 150 L640 218 H970 Z" fill="#fff7e0" fill-opacity=".55" stroke="#a0522d" stroke-width="8" stroke-linejoin="round"/>
    <path d="M722 184 H888" stroke="#1c6dd0" stroke-width="7" stroke-linecap="round"/><path d="M640 218 H970" stroke="#1c6dd0" stroke-width="7" stroke-linecap="round"/>
    <!-- sol -->
    <path d="M0 356 Q300 344 620 356 T1200 352 V420 H0 Z" fill="#d9a566" stroke="${O}" stroke-width="4"/>
    <path d="M60 396 h40 M320 390 h30 M700 398 h44 M1000 392 h36" stroke="#b07f42" stroke-width="5" stroke-linecap="round"/>
    <image href="${ART.img.pelleteuse}" x="425" y="258" width="120" height="114" class="ct-pelle"/>
    <image href="${ART.img.betonniere}" x="1010" y="238" width="170" height="131"/>
    <image href="${ART.img.brouette}" x="700" y="338" width="96" height="44"/>
    <image href="${ART.img.cone}" x="320" y="342" width="38" height="40"/><image href="${ART.img.cone}" x="965" y="340" width="38" height="40"/>
  </svg>`;

  /* Icône du chapitre : un triangle de charpente et son étagère à prouver parallèle */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#bfe6fb" stroke="${O}" stroke-width="4"/>
    <path d="M46 20 L18 78 H84 Z" fill="#fff7e0" stroke="#a0522d" stroke-width="5" stroke-linejoin="round"/>
    <path d="M32 49 H65" stroke="#d9480f" stroke-width="6" stroke-linecap="round"/><path d="M18 78 H84" stroke="#d9480f" stroke-width="6" stroke-linecap="round"/>
    ${txt(76, 44, '//', 26, '#1c6dd0')}
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un panneau de chantier avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M50 8 L94 86 H6 Z" fill="#ffc93c" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
      ${txt(50, 76, num, String(num).length > 2 ? 28 : 36)}
    </svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 42)"><rect x="6" y="26" width="58" height="30" rx="5" fill="#f3e3cf" stroke="${O}" stroke-width="4"/><path d="M35 28 v26" stroke="${O}" stroke-width="3"/>${txt(20, 46, '2/5', 12, '#1c6dd0')}${txt(50, 46, '0,4', 12, '#d9480f')}</g>
      <g transform="rotate(8 66 68)"><rect x="36" y="54" width="58" height="30" rx="5" fill="#f3e3cf" stroke="${O}" stroke-width="4"/><path d="M65 56 v26" stroke="${O}" stroke-width="3"/>${txt(50, 74, '3/7,5', 9.5, '#1c6dd0')}${txt(80, 74, '4/10', 11, '#d9480f')}</g>
    </svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e4eef5')}
      <path d="M12 48 H88 L78 84 H22 Z" fill="#f0762b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M32 54 l4 24 M50 54 v24 M68 54 l-4 24" stroke="${O}" stroke-width="3"/>
      <rect x="36" y="14" width="28" height="26" fill="#fff" stroke="${O}" stroke-width="3" transform="rotate(-8 50 28)"/><path d="M50 18 L41 36 H60 Z M45 28 H55" fill="none" stroke="#1c6dd0" stroke-width="2.5"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#dff4ff')}
      <rect x="10" y="60" width="80" height="24" rx="6" fill="#ffc93c" stroke="${O}" stroke-width="4"/><rect x="32" y="65" width="36" height="14" rx="7" fill="#b8f28a" stroke="${O}" stroke-width="3"/><circle cx="50" cy="72" r="5" fill="#fff" stroke="${O}" stroke-width="2"/>
      <circle cx="32" cy="34" r="15" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="68" cy="30" r="12" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(32, 39, '3/4', 13)}${txt(68, 36, '//', 14, '#1c6dd0')}</svg>`,
    rcinspecteur: () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}
      <path d="M38 16 L14 70 H70 Z M27 42 L52 46" fill="none" stroke="#d9480f" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="66" cy="58" r="19" fill="#dff4ff" fill-opacity=".85" stroke="${O}" stroke-width="5"/><path d="M80 72 L90 84" stroke="${O}" stroke-width="8" stroke-linecap="round"/>${txt(66, 66, '//?', 20, '#1c6dd0')}</svg>`,
    rcetagere: () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}
      <path d="M46 14 L14 86 M46 14 L86 86" stroke="#a0522d" stroke-width="7" stroke-linecap="round"/><path d="M10 87 H90" stroke="${O}" stroke-width="4"/>
      <path d="M27 56 H70" stroke="#f0762b" stroke-width="7" stroke-linecap="round"/><circle cx="48" cy="45" r="7" fill="#1c6dd0" stroke="${O}" stroke-width="3"/>
      ${[30, 43, 70].map(y => `<circle cx="${46 + (y - 14) * .555}" cy="${y}" r="2.6" fill="#fff" stroke="${O}" stroke-width="1.5"/>`).join('')}</svg>`,
    rcmur: () => `<svg viewBox="0 0 100 100">${fond('#e4eef5')}
      ${[[12, 66, 36], [50, 66, 38], [12, 46, 22], [36, 46, 32], [70, 46, 18], [12, 26, 36]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="18" fill="#e07a4b" stroke="${O}" stroke-width="3"/>`).join('')}
      <rect x="54" y="18" width="34" height="18" fill="#ffc93c" stroke="${O}" stroke-width="3" transform="rotate(-12 70 26)"/>${txt(70, 32, 'Donc', 11)}</svg>`,
    rcgrue: () => `<svg viewBox="0 0 100 100">${fond('#dff4ff')}
      <path d="M50 88 V26" stroke="${O}" stroke-width="9"/><path d="M50 88 V26" stroke="#ffc93c" stroke-width="5"/><path d="M12 28 H88" stroke="${O}" stroke-width="9"/><path d="M12 28 H88" stroke="#ffc93c" stroke-width="5"/>
      <path d="M22 30 V48 M78 30 V48" stroke="${O}" stroke-width="2.5"/><rect x="9" y="48" width="27" height="20" fill="#f0762b" stroke="${O}" stroke-width="3"/><rect x="64" y="48" width="27" height="20" fill="#1c6dd0" stroke="${O}" stroke-width="3"/>
      ${txt(22.5, 63, '20', 13, '#fff')}${txt(77.5, 63, '20', 13, '#fff')}<path d="M36 88 H64" stroke="${O}" stroke-width="5"/></svg>`,
    rcmissions: () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}
      <rect x="20" y="16" width="60" height="70" rx="5" fill="#fff" stroke="${O}" stroke-width="4"/><rect x="38" y="10" width="24" height="12" rx="3" fill="#8a929c" stroke="${O}" stroke-width="3"/>
      <path d="M48 30 L30 62 H70 Z M39 46 H58" fill="none" stroke="#d9480f" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 74 l5 5 l9 -10" fill="none" stroke="#1b8a4c" stroke-width="4"/><path d="M50 75 H70" stroke="${O}" stroke-width="3"/></svg>`
  };

  /* Benne (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="ct-benne" aria-hidden="true">
    <svg viewBox="0 0 200 110">
      <path d="M8 18 H192 L170 94 H30 Z" fill="#f0762b" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M40 24 l12 64 M100 24 v64 M160 24 l-12 64" stroke="${O}" stroke-width="4" opacity=".55"/>
      <rect x="2" y="10" width="196" height="12" rx="5" fill="#ffc93c" stroke="${O}" stroke-width="4"/>
      <circle cx="56" cy="99" r="8" fill="${O}"/><circle cx="144" cy="99" r="8" fill="${O}"/>
    </svg>
    <span class="ct-plaque">${label}</span></div>`;

  /* Décor du jeu de bulles : le chantier et un grand niveau à bulle en bas */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#d8f0fd"/>
    <path d="M0 330 H90 V250 H190 V310 H270 V220 H380 V330 H520 V260 H620 V300 H700 V230 H800 V500 H0 Z" fill="#b7d9ea"/>
    ${treillis(-20, 820, 96, 20, 40)}
    <rect x="-10" y="430" width="820" height="80" fill="#ffc93c" stroke="${O}" stroke-width="5"/>
    <rect x="230" y="446" width="340" height="40" rx="20" fill="#b8f28a" stroke="${O}" stroke-width="4"/><path d="M350 446 V486 M450 446 V486" stroke="${O}" stroke-width="3"/>
  </svg>`;

  /* Pistolet à clous (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-6" y="-12" width="48" height="24" rx="6" fill="#f0762b" stroke="${O}" stroke-width="4"/>
      <rect x="40" y="-7" width="14" height="14" rx="2" fill="#8a929c" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#ffc93c" stroke="${O}" stroke-width="4"/><circle r="7" fill="${O}"/>
  </svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('macon.png', 'African Worker', 'j4p4n', 262610, 'Mascotte : page du chapitre et mini-jeux'),
    cr('architecte.png', 'Builder', 'abardue', 244043, 'L’inspecteur du chantier'),
    cr('pelleteuse.png', 'Excavator - pelleteuse', 'cyberscooty', 194591, 'Scène du chapitre, carte du carnet de cours'),
    cr('bulldozer.png', 'Bulldozer 3', 'Firkin', 285777, 'Les missions du chef de chantier'),
    cr('betonniere.png', 'Concreate Mixer Truck', 'j4p4n', 340960, 'Scène du chapitre'),
    cr('casque.png', 'Hard Hat', 'secretlondon', 27550, 'Carnet de cours'),
    cr('cone.png', 'Traffic cone', 'gramzon', 281246, 'Scène du chapitre'),
    cr('brouette.png', 'Red Wheelbarrow', 'NiftyGaloot', 270262, 'Scène du chapitre, le mur de la démonstration'),
    cr('caisse.png', 'Toolbox', 'Viscious-Speed', 196249, 'L’étagère du menuisier'),
    cr('parpaing.png', 'hollow bricks', 'belier', 183892, 'La grue des produits en croix')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.chantier = ART;
})(window.MJ);
