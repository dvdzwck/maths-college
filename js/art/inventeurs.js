/* Univers « L’Atelier des Inventeurs » (3e · chapitre 3 Fonctions : image et antécédent).
   Un atelier d’inventeur : au centre, la grande machine à transformer les nombres (un nombre x entre, f(x) ressort),
   des engrenages qui tournent, un tapis roulant de caisses numérotées, un tableau noir avec une courbe,
   l’écran du robot (l’oscilloscope), la caisse à outils et l’ampoule des bonnes idées.
   Mascotte : Effix, le petit robot bleu. Palette : laiton, bleu plan d’architecte, rouge brique ; contours encre ardoise. */
(function (MJ) {
  const O = '#23313f';   // couleur des contours (ardoise)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/inventeurs/. */
  const IMG = 'img/inventeurs/';
  ART.img = {
    robot: IMG + 'robot.png',
    robotEcran: IMG + 'robot-ecran.png',
    inventeur: IMG + 'inventeur.png',
    ampoule: IMG + 'ampoule.png',
    cle: IMG + 'cle.png',
    caisse: IMG + 'caisse-outils.png',
    loupe: IMG + 'loupe.png',
    burette: IMG + 'burette.png'
  };
  ART.img.carnet = ART.img.ampoule;    // image du carnet de cours
  ART.img.guide = ART.img.inventeur;   // image à droite de la carte du carnet
  ART.mascot = ART.img.robot;
  ART.mascotAlt = 'Effix, le petit robot de l’atelier, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}"${extra}>${t}</text>`;
  const lettre = (x, y, t, taille = 22, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="STIX Two Text, serif" font-style="italic" font-weight="700" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Roue dentée (pour les décors) */
  const roue = (cx, cy, R, n, col, classe = '', sens = 1) => {
    let d = '';
    const r = R * .78;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, e = Math.PI / n;
      const p = (rr, aa) => `${(cx + rr * Math.cos(aa)).toFixed(1)} ${(cy + rr * Math.sin(aa)).toFixed(1)}`;
      d += `${i ? 'L' : 'M'}${p(r, a - e * .9)} L${p(R, a - e * .45)} L${p(R, a + e * .45)} L${p(r, a + e * .9)} `;
    }
    return `<g class="${classe}" style="transform-origin:${cx}px ${cy}px;${sens < 0 ? 'animation-direction:reverse' : ''}"><path d="${d}Z" fill="${col}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${R * .32}" fill="#fff6dc" stroke="${O}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${R * .1}" fill="${O}"/></g>`;
  };
  /* Caisse numérotée du tapis roulant */
  const caisse = (x, y, t, col = '#c98a4b') => `<g transform="translate(${x} ${y})"><rect x="-26" y="-26" width="52" height="46" rx="5" fill="${col}" stroke="${O}" stroke-width="4"/><path d="M-26 -10 H26 M-26 6 H26" stroke="${O}" stroke-width="2" opacity=".5"/>${txt(0, 6, t, 20, '#fff', ` stroke="${O}" stroke-width="3" paint-order="stroke"`)}</g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="L’atelier d’un inventeur : une grande machine transforme le nombre x en f(x), des engrenages tournent, un tapis roulant transporte des caisses numérotées, un tableau montre une courbe, un petit robot et l’inventeur travaillent">
    <defs>
      <linearGradient id="inMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5d73"/><stop offset="1" stop-color="#1f4256"/></linearGradient>
      <pattern id="inBriques" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="none"/><path d="M0 20 H80 M40 0 V20 M0 20 V40 M80 20 V40" stroke="#ffffff" stroke-opacity=".07" stroke-width="3"/></pattern>
    </defs>
    <rect width="1200" height="420" fill="url(#inMur)"/>
    <rect width="1200" height="420" fill="url(#inBriques)"/>
    <!-- tableau noir avec une courbe et la lecture d'une image -->
    <g transform="translate(40 34)">
      <rect width="300" height="190" rx="10" fill="#1d3b2e" stroke="#8a5a2b" stroke-width="10"/>
      <path d="M30 160 H280 M60 175 V20" stroke="#e8f3ec" stroke-width="2.5"/>
      <path d="M40 140 C80 30 120 40 150 90 S220 170 270 50" fill="none" stroke="#ffd166" stroke-width="4"/>
      <path d="M130 160 V70 H60" fill="none" stroke="#ff8fa3" stroke-width="2.5" stroke-dasharray="6 5"/>
      ${lettre(130, 184, 'a', 18, '#ff8fa3')}${lettre(40, 76, 'f(a)', 16, '#ff8fa3')}
      ${lettre(250, 40, 'C<tspan font-size="12" baseline-shift="sub">f</tspan>', 20, '#ffd166')}
    </g>
    <!-- grande machine -->
    <g transform="translate(470 34)">
      <path d="M40 30 L100 30 L84 80 L56 80 Z" fill="#f2b705" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <g class="in-tombe">${lettre(70, 22, 'x', 40, '#fff6dc').replace('<text', `<text stroke="${O}" stroke-width="4" paint-order="stroke"`)}</g>
      <rect x="20" y="78" width="320" height="190" rx="18" fill="#d64933" stroke="${O}" stroke-width="6"/>
      <rect x="40" y="96" width="140" height="80" rx="10" fill="#0f2a2a" stroke="${O}" stroke-width="5"/>
      <path d="M50 150 C70 110 90 110 105 140 S140 170 170 112" fill="none" stroke="#6dff9e" stroke-width="3.5" class="in-onde"/>
      <circle cx="230" cy="128" r="30" fill="#fff6dc" stroke="${O}" stroke-width="5"/><path d="M230 128 L248 112" stroke="${O}" stroke-width="5" stroke-linecap="round" class="in-aiguille" style="transform-origin:230px 128px"/>
      <circle cx="300" cy="118" r="12" fill="#6dff9e" stroke="${O}" stroke-width="4" class="in-voyant"/><circle cx="300" cy="152" r="12" fill="#ffd166" stroke="${O}" stroke-width="4" class="in-voyant in-voyant2"/>
      <rect x="40" y="196" width="280" height="54" rx="10" fill="#fff6dc" stroke="${O}" stroke-width="5"/>
      ${txt(180, 233, 'MACHINE À FONCTIONS', 24, O)}
      <path d="M340 220 h40 v40 h-30" fill="#f2b705" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      ${roue(28, 88, 38, 10, '#f2b705', 'in-roue1')}${roue(330, 70, 30, 8, '#9fb7c9', 'in-roue2', -1)}
    </g>
    <!-- sortie : f(x) -->
    <g class="in-sortie-anim">${lettre(870, 300, 'f(x)', 34, '#fff6dc').replace('<text', `<text stroke="${O}" stroke-width="5" paint-order="stroke"`)}</g>
    ${roue(1090, 70, 52, 12, '#f2b705', 'in-roue1')}${roue(1010, 128, 34, 9, '#d64933', 'in-roue2', -1)}
    <!-- étagère -->
    <path d="M880 200 H1180" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/>
    <image href="${ART.img.burette}" x="890" y="140" width="92" height="60"/>
    <image href="${ART.img.ampoule}" x="1100" y="112" width="72" height="84" class="in-idee"/>
    <!-- sol et tapis roulant -->
    <rect y="340" width="1200" height="80" fill="#8a5a2b"/><path d="M0 340 H1200" stroke="${O}" stroke-width="5"/>
    <path d="M0 372 H1200 M0 400 H1200" stroke="#6b4420" stroke-width="3"/>
    <rect x="300" y="300" width="640" height="26" rx="13" fill="#4a5a68" stroke="${O}" stroke-width="5"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${320 + i * 86}" cy="313" r="8" fill="#9fb7c9" stroke="${O}" stroke-width="3"/>`).join('')}
    <g class="in-tapis">${caisse(340, 276, '2')}${caisse(410, 276, '−3', '#3f7f9a')}</g>
    <image href="${ART.img.caisse}" x="60" y="268" width="130" height="98"/>
    <image href="${ART.img.cle}" x="210" y="250" width="40" height="70" transform="rotate(-25 230 285)"/>
    <image href="${ART.img.inventeur}" x="940" y="214" width="118" height="154"/>
    <image href="${ART.img.robotEcran}" x="1080" y="236" width="104" height="122"/>
  </svg>`;

  /* Icône du chapitre : la machine x ⟼ f(x) */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="18" y="30" width="64" height="46" rx="8" fill="#d64933" stroke="${O}" stroke-width="4"/>
    <path d="M36 12 h28 l-6 18 h-16 z" fill="#f2b705" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="28" y="40" width="44" height="20" rx="4" fill="#0f2a2a" stroke="${O}" stroke-width="3"/>
    <path d="M32 54 C40 40 48 42 52 50 S62 58 68 44" stroke="#6dff9e" stroke-width="3" fill="none"/>
    ${lettre(50, 94, 'f', 22, O)}<circle cx="74" cy="72" r="0"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un plan d'architecte numéroté */
    exo: num => `<svg viewBox="0 0 100 100">
      <rect x="10" y="12" width="80" height="76" rx="6" fill="#2f6f9a" stroke="${O}" stroke-width="4"/>
      <path d="M18 24 H82 M18 76 H82" stroke="#bfe0f5" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="82" cy="20" r="9" fill="#f2b705" stroke="${O}" stroke-width="3"/>
      ${txt(50, 64, num, String(num).length > 2 ? 26 : 36, '#fff6dc')}
    </svg>`,
    /* Deux dominos : f(3) = 7 et 3 ⟼ 7 */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff6dc" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${lettre(20, 54, 'f(3)', 11, '#d64933')}${txt(50, 54, '3↦7', 10, '#2f6f9a')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff6dc" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, '= 7', 11, '#2f6f9a')}${txt(84, 58, '(3;7)', 9, '#d64933')}</g>
    </svg>`,
    /* Tri : trois casiers */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fff6dc')}
      ${[0, 1, 2].map(i => `<rect x="${12 + i * 26}" y="30" width="24" height="52" rx="3" fill="${['#d64933', '#2f6f9a', '#f2b705'][i]}" stroke="${O}" stroke-width="3"/><rect x="${16 + i * 26}" y="38" width="16" height="12" rx="2" fill="#fff6dc" stroke="${O}" stroke-width="2"/>`).join('')}
      ${txt(24, 74, '2', 13, '#fff')}${txt(50, 74, '5', 13, '#fff')}${txt(76, 74, '9', 13, O)}
    </svg>`,
    /* Bulles de vapeur */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#dbeef7')}
      <circle cx="34" cy="36" r="16" fill="#fff" fill-opacity=".85" stroke="${O}" stroke-width="3"/><circle cx="66" cy="28" r="13" fill="#fff" fill-opacity=".85" stroke="${O}" stroke-width="3"/>
      ${txt(34, 41, '13', 12, '#d64933')}${txt(66, 33, '−4', 11, '#2f6f9a')}
      <rect x="30" y="68" width="40" height="22" rx="4" fill="#d64933" stroke="${O}" stroke-width="3"/><path d="M42 68 v-8 h16 v8" fill="#4a5a68" stroke="${O}" stroke-width="3"/></svg>`,
    /* La machine à transformer : deux engrenages */
    transfo: () => `<svg viewBox="0 0 100 100">${fond('#fff6dc')}
      ${roue(36, 44, 22, 9, '#f2b705')}${roue(66, 64, 17, 8, '#d64933')}
      ${txt(36, 49, '×2', 11, O)}${txt(66, 69, '+5', 10, O)}</svg>`,
    /* La loupe à antécédents */
    loupe: () => `<svg viewBox="0 0 100 100">${fond('#e3f1f9')}
      <circle cx="42" cy="42" r="24" fill="#fff" stroke="${O}" stroke-width="5"/><path d="M60 60 L84 84" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M60 60 L84 84" stroke="${O}" stroke-width="3" stroke-linecap="round" opacity=".4"/>
      ${txt(42, 48, '±3', 16, '#d64933')}</svg>`,
    /* Le tableau de bord : un tableau de valeurs sur un écran */
    cadrans: () => `<svg viewBox="0 0 100 100">${fond('#4a5a68')}
      <rect x="12" y="24" width="76" height="44" rx="4" fill="#fff6dc" stroke="${O}" stroke-width="3"/>
      <path d="M12 46 H88 M31 24 V68 M50 24 V68 M69 24 V68" stroke="${O}" stroke-width="2"/>
      ${lettre(21, 41, 'x', 13)}${txt(40, 41, '1', 12)}${txt(59, 41, '2', 12)}${txt(78, 41, '3', 12)}
      ${txt(40, 63, '5', 12, '#d64933')}${txt(59, 63, '0', 12)}${txt(78, 63, '5', 12, '#d64933')}
      <circle cx="26" cy="82" r="6" fill="#6dff9e" stroke="${O}" stroke-width="2"/><circle cx="44" cy="82" r="6" fill="#ffd166" stroke="${O}" stroke-width="2"/><circle cx="62" cy="82" r="6" fill="#d64933" stroke="${O}" stroke-width="2"/></svg>`,
    /* L'oscilloscope : une courbe verte sur un écran */
    oscillo: () => `<svg viewBox="0 0 100 100">${fond('#0f2a2a')}
      <path d="M14 70 H88 M22 84 V16" stroke="#c8ffe8" stroke-width="2"/>
      <path d="M16 60 C30 20 42 20 52 44 S72 76 86 26" fill="none" stroke="#6dff9e" stroke-width="4"/>
      <path d="M16 44 H88" stroke="#ffd166" stroke-width="2" stroke-dasharray="4 3"/></svg>`,
    /* Les commandes : un bon de commande */
    devis: () => `<svg viewBox="0 0 100 100">${fond('#fff6dc')}
      <rect x="22" y="14" width="56" height="72" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/>
      <path d="M30 30 H70 M30 42 H62 M30 54 H66" stroke="#9fb7c9" stroke-width="3"/>
      ${txt(50, 76, '19 €', 15, '#d64933')}<circle cx="74" cy="18" r="9" fill="#f2b705" stroke="${O}" stroke-width="3"/></svg>`,
    bientot: () => `<img src="${ART.img.robot}" alt="">`
  };

  /* Casier de l'atelier (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="in-casier" aria-hidden="true">
    <svg viewBox="0 0 200 160">
      <rect x="20" y="20" width="160" height="134" rx="10" fill="#2f6f9a" stroke="${O}" stroke-width="6"/>
      <rect x="36" y="64" width="128" height="76" rx="6" fill="#1f4256" stroke="${O}" stroke-width="5"/>
      <rect x="70" y="92" width="60" height="12" rx="6" fill="#f2b705" stroke="${O}" stroke-width="4"/>
      <circle cx="40" cy="36" r="6" fill="#9fb7c9" stroke="${O}" stroke-width="3"/><circle cx="160" cy="36" r="6" fill="#9fb7c9" stroke="${O}" stroke-width="3"/>
    </svg>
    <span class="in-etiquette">${label}</span></div>`;

  /* Décor du jeu de bulles : la chaudière de l'atelier */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="inBul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc9dd"/><stop offset="1" stop-color="#2f5d73"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#inBul)"/>
    <path d="M60 0 V120 M740 0 V160" stroke="#4a5a68" stroke-width="26"/><path d="M60 0 V120 M740 0 V160" stroke="${O}" stroke-width="3" opacity=".5"/>
    <g opacity=".55">${roue(110, 240, 60, 12, '#f2b705', 'in-roue1')}${roue(700, 300, 46, 10, '#d64933', 'in-roue2', -1)}</g>
    <rect x="0" y="420" width="800" height="80" fill="#8a5a2b" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Pistolet à rivets (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-10" width="54" height="20" rx="6" fill="#4a5a68" stroke="${O}" stroke-width="4"/>
      <rect x="40" y="-13" width="12" height="26" rx="3" fill="#f2b705" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#d64933" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#f2b705"/>
  </svg>`;

  ART.credits = [
    { fichier: 'robot.png', titre: 'Blue Robot', auteur: 'anarres', site: 'Openclipart', url: 'https://openclipart.org/detail/191072/blue-robot', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte (Effix) : page du chapitre, écrans de fin, le tableau de bord, les commandes' },
    { fichier: 'robot-ecran.png', titre: 'cartoon robot', auteur: 'Merlin2525', site: 'Openclipart', url: 'https://openclipart.org/detail/170101', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, l’oscilloscope' },
    { fichier: 'inventeur.png', titre: 'Cartoon scientist guy', auteur: 'Dog99x', site: 'Openclipart', url: 'https://openclipart.org/detail/231773/cartoon-scientist-guy', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carte du carnet, la machine à transformer' },
    { fichier: 'ampoule.png', titre: 'Anthropomorphic Cartoon Light Bulb', auteur: 'Vookimedlo', site: 'Openclipart', url: 'https://openclipart.org/detail/269989/anthropomorphic-cartoon-light-bulb', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' },
    { fichier: 'cle.png', titre: 'Adjustable wrench', auteur: 'method', site: 'Openclipart', url: 'https://openclipart.org/detail/7280', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' },
    { fichier: 'caisse-outils.png', titre: 'Red Toolbox', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/177320', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, les commandes de l’atelier' },
    { fichier: 'loupe.png', titre: 'magnifying glass', auteur: 'TheStructorr', site: 'Openclipart', url: 'https://openclipart.org/detail/1750', licence: 'CC0 1.0 (domaine public)', usage: 'La loupe à antécédents' },
    { fichier: 'burette.png', titre: 'oil can', auteur: 'sancelot', site: 'Openclipart', url: 'https://openclipart.org/detail/172804', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.inventeurs = ART;
})(window.MJ);
