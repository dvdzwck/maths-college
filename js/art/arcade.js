/* Univers « La Salle d’arcade Pixel Club » (3e · chapitre 13 Algorithmique : instructions conditionnelles).
   Une salle de jeux rétro la nuit : néons roses et turquoise, bornes, distributeur de capsules, pince à peluches et
   petits monstres joueurs. Tous les jeux sont inventés pour le site. Mascotte : Bip, le monstre rose à un œil.
   Palette : violet nuit, rose néon, turquoise, jaune jeton. */
(function (MJ) {
  const O = '#2a1657'; // contours (violet nuit)
  const ROSE = '#ff4fa3', TURQ = '#1fd1c7', JAUNE = '#ffd23f', VIOLET = '#7b3ff2', NUIT = '#1b0f3d', ORANGE = '#ffab19', VERT = '#3f9142';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/arcade/. */
  const IMG = 'img/arcade/';
  ART.img = {
    bip: IMG + 'monstre-rose.png', violet: IMG + 'monstre-violet.png', corail: IMG + 'monstre-corail.png', jaune: IMG + 'monstre-jaune.png', vert: IMG + 'monstre-vert.png',
    ticket: IMG + 'ticket.png', trophee: IMG + 'trophee.png', jeton: IMG + 'jeton.png', capsules: IMG + 'capsules.png',
    borne: IMG + 'borne.png', joystick: IMG + 'joystick.png', fleche: IMG + 'fleche-neon.png'
  };
  ART.monstres = [ART.img.violet, ART.img.corail, ART.img.jaune, ART.img.vert, ART.img.bip];
  ART.img.carnet = ART.img.borne;
  ART.img.guide = ART.img.bip;
  ART.mascot = ART.img.bip;
  ART.mascotAlt = 'Bip, le petit monstre rose, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const hexa = (x, y, w, h, c, s = O) => `<path d="M${x + h / 2} ${y} H${x + w - h / 2} L${x + w} ${y + h / 2} L${x + w - h / 2} ${y + h} H${x + h / 2} L${x} ${y + h / 2} Z" fill="${c}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/>`;
  /* Une borne d'arcade dessinée : écran, tableau de bord, couleur au choix */
  const borne = (x, y, c, ecran, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M8 0 H112 V52 L104 60 V112 L120 132 V150 H112 V250 H8 V150 H0 V132 L16 112 V60 L8 52 Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="16" y="8" width="88" height="24" rx="6" fill="${JAUNE}" stroke="${O}" stroke-width="4"/>
      <rect x="22" y="42" width="76" height="66" rx="6" fill="${NUIT}" stroke="${O}" stroke-width="4"/>${ecran}
      <path d="M16 116 H104 L118 134 H2 Z" fill="#efe6ff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M34 128 V116" stroke="${O}" stroke-width="4"/><circle cx="34" cy="113" r="6" fill="${ROSE}" stroke="${O}" stroke-width="3"/>
      <circle cx="66" cy="126" r="5" fill="${TURQ}" stroke="${O}" stroke-width="2.5"/><circle cx="82" cy="126" r="5" fill="${JAUNE}" stroke="${O}" stroke-width="2.5"/>
      <rect x="44" y="172" width="32" height="44" rx="5" fill="${NUIT}" stroke="${O}" stroke-width="4"/><path d="M60 182 v14" stroke="${JAUNE}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  const sol = id => `<pattern id="${id}" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#2b1562"/><rect width="30" height="20" fill="#3a1f80"/><rect x="30" y="20" width="30" height="20" fill="#3a1f80"/></pattern>`;
  const neon = (d, c, cl = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="14" opacity=".25" stroke-linecap="round" stroke-linejoin="round"/><path class="${cl}" d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une salle d’arcade la nuit : néons, bornes de jeu, distributeur de capsules et petits monstres joueurs">
    <defs><linearGradient id="arMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0f3d"/><stop offset="1" stop-color="#4b2596"/></linearGradient>${sol('arSol')}</defs>
    <rect width="1200" height="420" fill="url(#arMur)"/>
    ${neon('M560 30 H1170', ROSE)}${neon('M560 48 H1170', TURQ, 'ar-clignote')}
    <g transform="translate(588 74)"><rect width="250" height="74" rx="20" fill="#2a1657" stroke="${ROSE}" stroke-width="5"/>${txt(125, 50, 'PIXEL CLUB', 38, '#fff', `stroke="${ROSE}" stroke-width="1.5" class="ar-clignote"`)}</g>
    <image href="${ART.img.fleche}" x="850" y="66" width="120" height="68"/>
    <path d="M0 330 H1200 V420 H0 Z" fill="url(#arSol)" stroke="${O}" stroke-width="5"/>
    ${borne(560, 168, VIOLET, `${hexa(32, 52, 56, 22, VERT, '#fff')}${txt(60, 68, 'x &gt; 9', 13, '#fff')}${txt(43, 98, 'VRAI', 11, TURQ)}${txt(79, 98, 'FAUX', 11, ROSE)}`, .82)}
    ${borne(685, 168, TURQ, `<path d="M60 48 v14 M60 62 l-20 18 v18 M60 62 l20 18 v18" stroke="${JAUNE}" stroke-width="4" fill="none"/><circle cx="60" cy="52" r="6" fill="#fff"/>${txt(40, 104, '10', 11, '#fff')}${txt(80, 104, '50', 11, '#fff')}`, .82)}
    <image href="${ART.img.capsules}" x="1066" y="150" width="124" height="200"/>
    <!-- la pince à peluches -->
    <g transform="translate(812 160)">
      <rect x="0" y="0" width="150" height="190" rx="12" fill="${ROSE}" stroke="${O}" stroke-width="5"/>
      <rect x="12" y="12" width="126" height="112" rx="6" fill="#d8f7ff" stroke="${O}" stroke-width="4"/>
      <g class="ar-pince-scene"><path d="M75 14 v34 M62 66 l13 -18 l13 18" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <image href="${ART.img.jaune}" x="20" y="74" width="32" height="48"/><image href="${ART.img.vert}" x="56" y="80" width="38" height="42"/><image href="${ART.img.violet}" x="96" y="84" width="40" height="38"/>
      <rect x="20" y="142" width="44" height="34" rx="6" fill="${NUIT}" stroke="${O}" stroke-width="4"/><circle cx="96" cy="150" r="8" fill="${JAUNE}" stroke="${O}" stroke-width="3"/><circle cx="122" cy="150" r="8" fill="${TURQ}" stroke="${O}" stroke-width="3"/>
    </g>
    <image href="${ART.img.corail}" x="968" y="272" width="104" height="98" class="ar-saute"/>
    <image href="${ART.img.violet}" x="462" y="282" width="96" height="90" class="ar-saute" style="animation-delay:.5s"/>
    <image href="${ART.img.jeton}" x="640" y="368" width="34" height="34"/><image href="${ART.img.jeton}" x="905" y="372" width="30" height="30"/><image href="${ART.img.ticket}" x="730" y="374" width="90" height="35"/>
  </svg>`;

  /* Icône du chapitre : un bloc « si … sinon » */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="${NUIT}" stroke="${ROSE}" stroke-width="4"/>
    <path d="M16 18 h68 v20 h-54 v12 h54 v12 h-54 v12 h54 v10 h-68 z" fill="${ORANGE}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>
    ${hexa(32, 21, 42, 14, VERT, '#fff')}<rect x="32" y="39" width="38" height="10" rx="3" fill="#9966ff"/><rect x="32" y="63" width="38" height="10" rx="3" fill="${TURQ}"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'ar-jetons': () => `<svg viewBox="0 0 100 100">${fond('#e8dcff')}<path d="M12 32 L24 16 H76 L88 32 L76 48 H24 Z" fill="#59c059" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${txt(50, 40, 'x &gt; 5', 22, '#fff')}<circle cx="24" cy="72" r="13" fill="#ffd43b" stroke="${O}" stroke-width="3"/>${txt(24, 79, '4', 18)}<circle cx="50" cy="72" r="13" fill="#8ce99a" stroke="${O}" stroke-width="3"/>${txt(50, 79, '6', 18)}<circle cx="76" cy="72" r="13" fill="#8ce99a" stroke="${O}" stroke-width="3"/>${txt(76, 79, '8', 18)}</svg>`,
    exo: num => `<svg viewBox="0 0 100 100">${fond('#efe6ff')}${hexa(12, 28, 76, 44, VERT)}${txt(50, 60, num, String(num).length > 2 ? 24 : 30, '#fff')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="24" width="60" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M34 26 v26" stroke="${O}" stroke-width="3"/>${txt(19, 44, 'x⩾5', 12, VIOLET)}${hexa(37, 31, 25, 15, VERT)}${txt(49, 42, '&gt;4', 10, '#fff')}</g>
      <g transform="rotate(8 66 66)"><rect x="36" y="54" width="60" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M66 56 v26" stroke="${O}" stroke-width="3"/>${txt(51, 74, 'pair', 12, '#d6247f')}${txt(81, 74, 'x=2', 12, VIOLET)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#efe6ff')}${borne(8, 30, ROSE, '', .23)}${borne(36, 30, TURQ, '', .23)}${borne(64, 30, VIOLET, '', .23)}<rect x="30" y="10" width="40" height="16" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M36 18 h28" stroke="${O}" stroke-width="3"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(NUIT)}
      ${[[30, 32, ROSE], [66, 26, TURQ], [58, 58, JAUNE]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#fff" stroke-width="2"/><path d="M${x - 13} ${y} a13 13 0 0 0 26 0 z" fill="${c}"/>`).join('')}
      <path d="M22 84 L48 64" stroke="${ROSE}" stroke-width="4" stroke-dasharray="7 5"/><circle cx="20" cy="86" r="8" fill="${ROSE}" stroke="#fff" stroke-width="3"/></svg>`,
    'ar-buzzer': () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${hexa(20, 16, 60, 26, VERT, '#fff')}${txt(50, 34, 'x &gt; 3', 15, '#fff')}
      <ellipse cx="30" cy="74" rx="19" ry="11" fill="#0b7d3b"/><ellipse cx="30" cy="68" rx="19" ry="11" fill="#2fd66f" stroke="#fff" stroke-width="2"/>${txt(30, 72, 'VRAI', 10, NUIT)}
      <ellipse cx="72" cy="74" rx="19" ry="11" fill="#96153c"/><ellipse cx="72" cy="68" rx="19" ry="11" fill="#ff5c7a" stroke="#fff" stroke-width="2"/>${txt(72, 72, 'FAUX', 10, NUIT)}</svg>`,
    'ar-portique': () => `<svg viewBox="0 0 100 100">${fond('#efe6ff')}<path d="M24 88 V26 H76 V88" fill="none" stroke="${VIOLET}" stroke-width="10" stroke-linejoin="round"/><circle cx="50" cy="26" r="9" fill="#2fd66f" stroke="${O}" stroke-width="3"/>
      <image href="${ART.img.jaune}" x="34" y="40" width="32" height="48"/></svg>`,
    'ar-flipper': () => `<svg viewBox="0 0 100 100">${fond(NUIT)}<path d="M50 18 V34 L28 52 V80 M50 34 L70 52 L58 66 V80 M70 52 L82 66 V80" stroke="${TURQ}" stroke-width="5" fill="none" stroke-linejoin="round"/>
      ${hexa(36, 26, 28, 16, VERT, '#fff')}${hexa(58, 46, 26, 14, VERT, '#fff')}<circle cx="50" cy="15" r="7" fill="${JAUNE}" stroke="#fff" stroke-width="2"/>
      <rect x="17" y="78" width="20" height="12" rx="3" fill="${ROSE}"/><rect x="47" y="78" width="20" height="12" rx="3" fill="${JAUNE}"/><rect x="72" y="78" width="18" height="12" rx="3" fill="${TURQ}"/></svg>`,
    'ar-pince': () => `<svg viewBox="0 0 100 100">${fond('#d8f7ff')}<path d="M12 18 H88" stroke="${O}" stroke-width="6"/><path d="M54 18 V38 M40 58 L54 38 L68 58" stroke="${ROSE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <image href="${ART.img.vert}" x="38" y="58" width="32" height="34"/><image href="${ART.img.jaune}" x="12" y="60" width="22" height="32"/>${txt(80, 80, '?', 26, VIOLET)}</svg>`,
    'ar-laby': () => `<svg viewBox="0 0 100 100">${fond(NUIT)}<path d="M36 6 V94 M66 6 V94 M6 36 H94 M6 66 H94" stroke="#5b3bb0" stroke-width="2"/>
      <rect x="39" y="39" width="24" height="24" rx="4" fill="${ROSE}"/>${txt(51, 58, '↻', 20, '#fff')}<rect x="39" y="69" width="24" height="22" rx="4" fill="#2f9e44"/>
      <image href="${ART.img.bip}" x="10" y="38" width="22" height="26"/><path d="M30 51 h6" stroke="${JAUNE}" stroke-width="4"/></svg>`,
    bientot: () => `<img src="${ART.img.capsules}" alt="">`
  };

  /* Bornes du jeu de tri, avec la forme du bloc à l'écran */
  const BLOCS = {
    'Si… alors': [ROSE, `<path d="M30 52 h60 v14 h-48 v16 h48 v12 h-60 z" fill="${ORANGE}" stroke="#fff" stroke-width="2"/>${hexa(44, 54, 34, 10, VERT, '#fff')}`],
    'Si… sinon': [TURQ, `<path d="M30 47 h60 v12 h-48 v10 h48 v9 h-48 v10 h48 v9 h-60 z" fill="${ORANGE}" stroke="#fff" stroke-width="2"/>${hexa(44, 48, 34, 9, VERT, '#fff')}`],
    'Jusqu’à': [VIOLET, `<path d="M30 52 h60 v14 h-48 v16 h48 v12 h-60 z" fill="${ORANGE}" stroke="#fff" stroke-width="2"/>${hexa(44, 54, 34, 10, VERT, '#fff')}<path d="M54 80 a7 7 0 1 1 9 0 m0 -6 v6 h6" fill="none" stroke="#fff" stroke-width="3"/>`]
  };
  ART.chest = label => { const [c, e] = BLOCS[label] || [VIOLET, '']; return `<div class="ar-borne" aria-hidden="true"><svg viewBox="-6 -4 132 176">${borne(0, 0, c, e)}</svg><span class="ar-panneau">${label}</span></div>`; };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="arBul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0f3d"/><stop offset="1" stop-color="#5b2fb3"/></linearGradient>${sol('arSol2')}</defs>
    <rect width="800" height="500" fill="url(#arBul)"/>
    ${neon('M30 120 L90 60 L150 120', TURQ)}${neon('M650 60 h100 v60 h-100 z', ROSE)}
    <g opacity=".75">${borne(60, 215, VIOLET, '', .85)}${borne(640, 215, TURQ, '', .85)}</g>
    <rect x="0" y="420" width="800" height="80" fill="url(#arSol2)" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Joystick laser (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-6" width="44" height="12" rx="5" fill="#cfc3ee" stroke="${O}" stroke-width="4"/><circle cx="46" cy="0" r="11" fill="${ROSE}" stroke="${O}" stroke-width="4"/></g>
    <circle r="20" fill="${VIOLET}" stroke="${O}" stroke-width="4"/><circle r="8" fill="${JAUNE}" stroke="${O}" stroke-width="2"/>
  </svg>`;

  const oc = (fichier, titre, auteur, num, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${num}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    oc('monstre-rose.png', 'Pink Monster', 'Scout', 191068, 'pink-monster', 'Mascotte (Bip) : page du chapitre, labyrinthe des néons, écrans de fin'),
    oc('monstre-violet.png', 'Monster A', 'mickleness', 346160, 'monster-a', 'Scène du chapitre, portique, pince à peluches'),
    oc('monstre-corail.png', 'Monster B', 'mickleness', 346161, 'monster-b', 'Scène du chapitre, portique, pince à peluches'),
    oc('monstre-jaune.png', 'Monster C', 'mickleness', 346162, 'monster-c', 'Scène du chapitre, portique, pince à peluches'),
    oc('monstre-vert.png', 'Monster D', 'mickleness', 346163, 'monster-d', 'Scène du chapitre, portique, pince à peluches'),
    oc('ticket.png', 'Misc Gameshow Ticket', 'glitch', 210258, 'misc-gameshow-ticket', 'Scène du chapitre, flipper à tickets'),
    oc('trophee.png', 'Golden trophy with glaze (remix)', 'monsterbraingames', 202115, 'golden-trophy-with-glaze-remix', 'Labyrinthe des néons (sortie)'),
    oc('jeton.png', 'Spinning coin 1', 'yamachem', 220758, 'spinning-coin-1', 'Scène du chapitre'),
    oc('capsules.png', 'Gacha Gacha Capsule Toy Machine', 'j4p4n', 343945, 'gacha-gacha-capsule-toy-machine', 'Scène du chapitre'),
    oc('borne.png', 'Turned On Arcade Game', 'j4p4n', 320658, 'turned-on-arcade-game', 'Carnet de cours'),
    oc('joystick.png', 'Retro Arcade Joystick', 'j4p4n', 167904, 'retro-arcade-joystick', 'Buzzer logique'),
    oc('fleche-neon.png', 'Neon Sign Orange Arrow', 'rygle', 341250, 'neon-sign-orange-arrow', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.arcade = ART;
})(window.MJ);
