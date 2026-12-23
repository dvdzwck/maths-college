/* Univers « L’Atelier des lutins de Noël » (3e · chapitre 20 Algorithmique : sujets DNB Scratch).
   La nuit du 24 décembre, dans l’atelier : murs en rondins, fenêtre enneigée, guirlandes, tapis roulant à jouets.
   Mascotte : Pistache, le lutin programmeur. Palette : rouge profond, vert sapin, or, neige. */
(function (MJ) {
  const O = '#3a1420'; // contours (brun-prune)
  const ROUGE = '#b3202c', VERT = '#1f7a45', SAPIN = '#14532d', OR = '#ffc94a', NEIGE = '#f4f9ff', BOIS = '#b9763f', BOIS2 = '#8f5427', NUIT = '#1c2b57', ROSE = '#ff6680', ORANGE = '#ffab19';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/lutins/. */
  const IMG = 'img/lutins/';
  ART.img = {
    pistache: IMG + 'pistache.png', lutine: IMG + 'lutine.png', coeur: IMG + 'lutin-coeur.png', traineau: IMG + 'traineau.png', renne: IMG + 'renne.png',
    train: IMG + 'train.png', cheval: IMG + 'cheval.png', tambour: IMG + 'tambour.png', ourson: IMG + 'ourson.png', casse: IMG + 'casse-noisette.png',
    cadeau: IMG + 'cadeau.png', chaussette: IMG + 'chaussette.png', boule: IMG + 'boule-neige.png', orge: IMG + 'sucre-orge.png', sapin: IMG + 'sapin.png', de: IMG + 'de.png'
  };
  /* Les jouets fabriqués dans l'atelier, avec leur nom */
  ART.jouets = [
    { img: ART.img.ourson, un: 'un ourson', des: 'oursons', nom: 'ourson' }, { img: ART.img.train, un: 'un train', des: 'trains', nom: 'train' },
    { img: ART.img.tambour, un: 'un tambour', des: 'tambours', nom: 'tambour' }, { img: ART.img.cheval, un: 'un cheval', des: 'chevaux', nom: 'cheval' }
  ];
  ART.img.carnet = ART.img.boule;
  ART.img.guide = ART.img.pistache;
  ART.mascot = ART.img.pistache;
  ART.mascotAlt = 'Pistache, le lutin programmeur, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const image = (k, x, y, w, hh, extra = '') => `<image href="${ART.img[k]}" x="${x}" y="${y}" width="${w}" height="${hh}" ${extra}/>`;
  const rondins = id => `<pattern id="${id}" width="400" height="46" patternUnits="userSpaceOnUse"><rect width="400" height="46" fill="${BOIS}"/><path d="M0 44 H400" stroke="${BOIS2}" stroke-width="5"/><path d="M30 18 h90 M210 28 h70 M330 14 h40" stroke="#a5642f" stroke-width="3" stroke-linecap="round"/></pattern>`;
  /* Guirlande lumineuse entre deux points */
  const guirlande = (x, y, L, n, c = 34) => {
    const pt = t => [x + L * t, y + 4 * c * t * (1 - t)];
    return `<path d="M${x} ${y} Q${x + L / 2} ${y + 2 * c} ${x + L} ${y}" fill="none" stroke="${SAPIN}" stroke-width="5"/>${Array.from({ length: n }, (_, i) => { const [a, b] = pt((i + .5) / n); return `<circle class="lu-lampe" style="animation-delay:${-(i % 3) * .6}s" cx="${a}" cy="${b + 9}" r="8" fill="${[OR, '#ff5d5d', '#69d2ff', '#8be07a'][i % 4]}" stroke="${O}" stroke-width="2"/>`; }).join('')}`;
  };
  /* Fenêtre sur la nuit enneigée */
  const fenetre = (x, y, w, hh) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${hh}" rx="8" fill="${NUIT}" stroke="${O}" stroke-width="5"/>
      <circle cx="${w * .78}" cy="${hh * .25}" r="${hh * .12}" fill="#fff3c4"/><path d="M4 ${hh - 4} V${hh * .78} Q${w * .25} ${hh * .62} ${w * .5} ${hh * .76} T${w - 4} ${hh * .72} V${hh - 4} Z" fill="${NEIGE}"/>
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="${12 + (i * 47) % (w - 22)}" cy="${12 + (i * 31) % (hh * .6)}" r="3" fill="#fff"/>`).join('')}
      <path d="M${w / 2} 0 V${hh} M0 ${hh / 2} H${w}" stroke="${BOIS2}" stroke-width="7"/><rect width="${w}" height="${hh}" rx="8" fill="none" stroke="${BOIS2}" stroke-width="7"/><path d="M-10 ${hh} h${w + 20} v12 h-${w + 20} z" fill="${NEIGE}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>`;
  const bloc = (x, y, w, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="5" fill="${c}" stroke="#fff" stroke-width="2"/>${txt(x + w / 2, y + 17, t, 14, '#fff')}`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="L’atelier des lutins de Noël la nuit : une fenêtre enneigée, un tableau de blocs Scratch, un sapin et un tapis roulant chargé de jouets">
    <defs>${rondins('luMur')}</defs>
    <rect width="1200" height="420" fill="url(#luMur)"/>
    ${guirlande(540, 14, 330, 9)}${guirlande(870, 14, 330, 9)}
    ${fenetre(572, 96, 128, 138)}
    <!-- le tableau des programmes -->
    <g transform="translate(726 84)"><rect width="204" height="162" rx="10" fill="${SAPIN}" stroke="${BOIS2}" stroke-width="8"/>
      ${bloc(20, 18, 148, 'définir jouet', ROSE)}${bloc(20, 44, 126, 'répéter 24 fois', ORANGE)}<rect x="20" y="66" width="14" height="50" fill="${ORANGE}"/>${bloc(34, 70, 116, 'avancer', '#4c97ff')}${bloc(34, 94, 116, 'tourner', '#4c97ff')}<rect x="20" y="114" width="80" height="13" rx="4" fill="${ORANGE}"/>
      <path d="M160 138 h22" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
    ${image('sapin', 946, 78, 170, 210)}
    <!-- le tapis roulant -->
    <rect x="0" y="352" width="1200" height="68" fill="${BOIS2}"/><path d="M0 352 H1200" stroke="${O}" stroke-width="5"/>
    <g><rect x="520" y="318" width="600" height="34" rx="17" fill="#5b6275" stroke="${O}" stroke-width="5"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${548 + i * 60}" cy="335" r="8" fill="#c9d1e3" stroke="${O}" stroke-width="3"/>`).join('')}<path d="M560 352 v40 M1080 352 v40" stroke="${O}" stroke-width="12"/></g>
    <g class="lu-defile">${image('ourson', 672, 238, 70, 82)}${image('train', 762, 230, 84, 90)}${image('tambour', 862, 244, 100, 80)}${image('cheval', 976, 236, 88, 84)}</g>
    ${image('coeur', 556, 292, 100, 124, 'class="lu-saute"')}
  </svg>`;

  /* Icône du chapitre : un bloc personnalisé coiffé d'un bonnet */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="${ROUGE}" stroke="${O}" stroke-width="4"/>
    <path d="M18 44 Q30 14 58 16 Q80 18 84 40 L74 34 Q76 42 74 46 Z" fill="${VERT}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><circle cx="85" cy="42" r="6" fill="${OR}" stroke="#fff" stroke-width="2"/>
    <rect x="14" y="42" width="64" height="12" rx="6" fill="#fff"/><rect x="18" y="56" width="58" height="15" rx="4" fill="${ROSE}" stroke="#fff" stroke-width="2"/><rect x="18" y="73" width="46" height="13" rx="4" fill="${ORANGE}" stroke="#fff" stroke-width="2"/></svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'lu-dire': () => `<svg viewBox="0 0 100 100">${fond('#fdeedb')}<rect x="8" y="56" width="48" height="14" rx="4" fill="#ff8c1a" stroke="${O}" stroke-width="2.5"/><rect x="8" y="73" width="48" height="14" rx="4" fill="#9966ff" stroke="${O}" stroke-width="2.5"/><path d="M14 12 H62 q8 0 8 8 V38 q0 8 -8 8 H60 L64 56 L48 46 H14 q-8 0 -8 -8 V20 q0 -8 8 -8 Z" fill="#fff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><text x="38" y="38" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#b3202c">11</text><image href="${ART.img.pistache}" x="58" y="46" width="38" height="48"/></svg>`,
    exo: num => `<svg viewBox="0 0 100 100">${fond('#fdeedb')}<rect x="14" y="36" width="72" height="50" rx="5" fill="${VERT}" stroke="${O}" stroke-width="4"/><path d="M42 36 h16 v50 h-16 z" fill="${OR}"/><path d="M50 36 q-24 -26 -28 -8 q0 10 28 8 q24 -26 28 -8 q0 10 -28 8" fill="${OR}" stroke="${O}" stroke-width="3"/><circle cx="50" cy="62" r="19" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 71, num, String(num).length > 2 ? 20 : 25, ROUGE)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="24" width="60" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M34 26 v26" stroke="${O}" stroke-width="3"/>${txt(19, 44, '+2 ×3', 10, ROUGE)}${txt(49, 44, '3x+6', 11, VERT)}</g>
      <g transform="rotate(8 66 66)"><rect x="36" y="54" width="60" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M66 56 v26" stroke="${O}" stroke-width="3"/>${txt(51, 74, 'x²+1', 11, ROUGE)}${txt(81, 74, '2x', 13, VERT)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fdeedb')}${image('train', 12, 10, 48, 50)}<path d="M8 66 H92 V74 H8 Z" fill="${BOIS}" stroke="${O}" stroke-width="3"/><path d="M20 74 v16 M80 74 v16" stroke="${O}" stroke-width="6"/>
      <g transform="rotate(38 74 38)"><rect x="70" y="30" width="9" height="34" rx="4" fill="${BOIS2}" stroke="${O}" stroke-width="3"/><rect x="60" y="18" width="29" height="14" rx="3" fill="#c9d1e3" stroke="${O}" stroke-width="3"/></g></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${[[30, 34, '#ff5d5d'], [66, 28, OR], [58, 62, '#5fce7c']].map(([x, y, c]) => `<rect x="${x - 4}" y="${y - 19}" width="8" height="7" fill="#fff3c4"/><circle cx="${x}" cy="${y}" r="13" fill="${c}" stroke="#fff" stroke-width="2.5"/>`).join('')}<path d="M24 82 L46 68" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><circle cx="20" cy="84" r="8" fill="#fff"/></svg>`,
    'lu-suivi': () => `<svg viewBox="0 0 100 100">${fond('#fdeedb')}<rect x="12" y="14" width="76" height="42" rx="5" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M12 35 H88 M34 14 V56 M52 14 V56 M70 14 V56" stroke="${O}" stroke-width="2.5"/>${txt(23, 30, 'n', 14, ROUGE)}${txt(23, 51, 's', 14, ROUGE)}${txt(43, 30, '2', 14)}${txt(61, 30, '4', 14)}${txt(79, 30, '8', 14)}${txt(43, 51, '2', 14)}${txt(61, 51, '6', 14)}${txt(79, 51, '?', 15, VERT)}
      <rect x="8" y="80" width="84" height="12" rx="6" fill="#5b6275" stroke="${O}" stroke-width="3"/>${image('ourson', 16, 58, 20, 24)}${image('tambour', 40, 60, 26, 22)}${image('train', 70, 58, 20, 24)}</svg>`,
    'lu-guirlande': () => `<svg viewBox="0 0 100 100">${fond('#fff')}<path d="M28 6 V94 M50 6 V94 M72 6 V94 M6 28 H94 M6 50 H94 M6 72 H94" stroke="#d5deee" stroke-width="2"/><path d="M50 14 L71 80 L15 39 H85 L29 80 Z" fill="none" stroke="${VERT}" stroke-width="5" stroke-linejoin="round"/>${[[50, 14], [71, 80], [15, 39], [85, 39], [29, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${[OR, '#ff5d5d', '#69d2ff', '#ff5d5d', OR][i]}" stroke="${O}" stroke-width="2.5"/>`).join('')}</svg>`,
    'lu-vitrine': () => `<svg viewBox="0 0 100 100">${fond('#dcebff')}<path d="M8 82 H92" stroke="${O}" stroke-width="5"/>${ART.cadeau(12, 82, 24)}${ART.sapin(36, 82, 34)}${ART.cadeau(70, 82, 18)}<rect x="18" y="16" width="64" height="20" rx="5" fill="${ROSE}" stroke="${O}" stroke-width="3"/>${txt(50, 31, 'cadeau 40', 13, '#fff')}</svg>`,
    'lu-hotte': () => `<svg viewBox="0 0 100 100">${fond('#fdeedb')}${image('de', 10, 12, 42, 42)}<path d="M54 90 Q44 56 62 46 H82 Q98 56 90 90 Z" fill="${ROUGE}" stroke="${O}" stroke-width="4"/><path d="M58 46 q13 9 26 0" stroke="${OR}" stroke-width="6" fill="none"/>${image('ourson', 58, 20, 26, 30)}${txt(30, 82, '1/6', 20, VERT)}</svg>`,
    'lu-colis': () => `<svg viewBox="0 0 100 100">${fond('#dcebff')}<path d="M50 8 V44 M50 44 L22 66 M50 44 L78 66" stroke="#5b6275" stroke-width="10" stroke-linecap="round"/><rect x="33" y="12" width="34" height="30" rx="4" fill="${BOIS}" stroke="${O}" stroke-width="4"/>${txt(50, 34, '14', 18, '#fff')}
      <rect x="8" y="68" width="32" height="22" rx="4" fill="${VERT}" stroke="${O}" stroke-width="3"/><rect x="60" y="68" width="32" height="22" rx="4" fill="${ROUGE}" stroke="${O}" stroke-width="3"/>${txt(24, 84, 'pair', 13, '#fff')}${txt(76, 84, 'sinon', 12, '#fff')}</svg>`,
    bientot: () => `<img src="${ART.img.cadeau}" alt="">`
  };
  /* Un cadeau (carré) et un sapin (triangle équilatéral) de côté c, posés en (x ; y) : dessins des blocs personnalisés de la vitrine */
  ART.cadeau = (x, y, c) => `<g><rect x="${x}" y="${y - c}" width="${c}" height="${c}" fill="#e2434d" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x + c / 2} ${y - c} V${y} M${x} ${y - c / 2} H${x + c}" stroke="${OR}" stroke-width="${c / 7}"/></g>`;
  ART.sapin = (x, y, c) => { const H = c * .866; return `<g><path d="M${x} ${y} H${x + c} L${x + c / 2} ${y - H} Z" fill="#2c9c5a" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>${[[.5, .3], [.32, .16], [.68, .16], [.5, .62]].map(([a, b], i) => `<circle cx="${x + c * a}" cy="${y - H * b}" r="${c / 18}" fill="${i % 2 ? OR : '#ff8585'}"/>`).join('')}</g>`; };

  /* Établis du jeu de tri : la pièce à réparer est dessinée sur le panneau */
  const PIECES = {
    'Le compteur': `<rect x="26" y="12" width="68" height="34" rx="8" fill="${ORANGE}" stroke="${O}" stroke-width="3"/>${txt(60, 36, '× 4', 22, '#fff')}`,
    'L’angle': `<path d="M30 48 H92 M30 48 L74 12" stroke="${ROUGE}" stroke-width="6" stroke-linecap="round"/><path d="M58 48 A28 28 0 0 0 52 30" fill="none" stroke="${O}" stroke-width="4"/>`,
    'La condition': `<path d="M34 14 H86 L100 30 L86 46 H34 L20 30 Z" fill="${VERT}" stroke="${O}" stroke-width="3"/>${txt(60, 37, 'n = ?', 18, '#fff')}`,
    'Le départ': `<path d="M36 52 V10 h44 l-10 11 l10 11 H36" fill="#4cbf56" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`
  };
  ART.chest = label => `<div class="lu-etabli" aria-hidden="true"><svg viewBox="0 0 120 120"><rect x="8" y="4" width="104" height="54" rx="8" fill="#fffaf0" stroke="${O}" stroke-width="4"/>${PIECES[label] || ''}
      <path d="M2 66 H118 V80 H2 Z" fill="${BOIS}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M18 80 V116 M102 80 V116" stroke="${O}" stroke-width="13"/><path d="M18 82 V114 M102 82 V114" stroke="${BOIS2}" stroke-width="6"/></svg><span>${label}</span></div>`;

  /* Décor du jeu de bulles : la nuit, devant l'atelier */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="luNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204a"/><stop offset="1" stop-color="#4766a8"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#luNuit)"/><circle cx="700" cy="70" r="34" fill="#fff3c4"/>
    ${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 137) % 800}" cy="${(i * 89) % 390}" r="${2 + i % 3}" fill="#fff" opacity=".75"/>`).join('')}
    <path d="M0 500 V400 Q200 350 420 402 T800 384 V500 Z" fill="${NEIGE}"/>
    <g opacity=".9"><image href="${ART.img.sapin}" x="30" y="232" width="170" height="210"/><image href="${ART.img.sapin}" x="640" y="262" width="140" height="172"/></g>
    <path d="M0 500 V452 Q260 412 500 450 T800 444 V500 Z" fill="#dce9fb"/>
  </svg>`;

  /* Lance-boules de neige (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-12" width="48" height="24" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M10 -12 l8 24 M24 -12 l8 24 M38 -12 l8 24" stroke="${ROUGE}" stroke-width="6"/><rect x="42" y="-15" width="10" height="30" rx="4" fill="${OR}" stroke="${O}" stroke-width="3"/></g>
    <circle r="21" fill="${VERT}" stroke="${O}" stroke-width="4"/><path d="M0 -10 L3 -3 L10 -3 L5 2 L7 9 L0 5 L-7 9 L-5 2 L-10 -3 L-3 -3 Z" fill="${OR}"/>
  </svg>`;

  const oc = (fichier, titre, auteur, num, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${num}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    oc('pistache.png', 'Christmas Elf', 'GDJ', 233908, 'christmas-elf', 'Mascotte (Pistache) : page du chapitre, mini-jeux, écrans de fin'),
    oc('lutine.png', 'Elf', 'snoopingasusual', 286609, 'elf', 'La vitrine de Noël'),
    oc('lutin-coeur.png', 'Valentine Elf', 'SeriousTux', 235719, 'valentine-elf', 'Scène du chapitre, la hotte du hasard'),
    oc('traineau.png', 'Sleigh of Santa Claus', 'isacvale', 189384, 'sleigh-of-santa-claus', 'Le tri des colis'),
    oc('renne.png', 'Flying Reindeer', 'isacvale', 189378, 'flying-reindeer', 'Le tri des colis'),
    oc('train.png', 'tren-train', 'antroares', 140185, 'trentrain', 'Scène du chapitre, mini-jeux'),
    oc('cheval.png', 'Rocking horse 2', 'Firkin', 306300, 'rocking-horse-2', 'Scène du chapitre, mini-jeux'),
    oc('chaussette.png', 'stocking stuffers', 'cactus_cowboy', 290992, 'stocking-stuffers', 'La guirlande programmée'),
    oc('tambour.png', 'Beat the drum', 'gnokii', 287835, 'beat-the-drum', 'Scène du chapitre, mini-jeux'),
    oc('ourson.png', 'teddy bear', 'Machovka', 2694, 'teddy-bear', 'Scène du chapitre, mini-jeux'),
    oc('casse-noisette.png', 'Nussnacker Nutcracker', 'lordoftheloch', 185206, 'nussnacker-nutcracker', 'La chaîne des jouets'),
    oc('cadeau.png', 'Misc Bag Gift Box Wrapped', 'glitch', 210200, 'misc-bag-gift-box-wrapped', 'Scène du chapitre, mini-jeux'),
    oc('boule-neige.png', 'snow globe', 'uwesch', 173361, 'snow-globe', 'Carnet de cours'),
    oc('sucre-orge.png', 'Candy Cane', 'darkness3560', 189393, 'candy-cane', 'La vitrine de Noël'),
    oc('sapin.png', 'Christmas tree', 'Anonymous', 12713, 'christmas-tree', 'Scène du chapitre, les boules du sapin'),
    oc('de.png', 'Dice noShadow', 'rduris', 167731, 'dice-noshadow', 'La hotte du hasard')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.lutins = ART;
})(window.MJ);
