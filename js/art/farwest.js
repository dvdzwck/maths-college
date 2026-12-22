/* Univers « La Ruée vers l’inconnue » (3e · chapitre 10 Équations, équation produit nul et factorisation).
   Le Far West et la ruée vers l'or : l'inconnue x est une pépite à trouver. Avis de recherche du shérif (tester une valeur),
   balance du chercheur d'or (premier degré), mine aux deux galeries (produit nul), fers à cheval (x² = a), télégraphe (problèmes).
   Palette : sable, ocre, rouge brique, turquoise. Contours brun foncé épais. */
(function (MJ) {
  const O = '#3a2213'; // couleur des contours (brun foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/farwest/. */
  const IMG = 'img/farwest/';
  ART.img = {
    cactusSombrero: IMG + 'cactus-sombrero.png', cowboy: IMG + 'cow-boy.png', cheval: IMG + 'cheval.png', fer: IMG + 'fer.png',
    crane: IMG + 'crane.png', vautour: IMG + 'vautour.png', cactus: IMG + 'cactus.png', coffre: IMG + 'coffre.png', insigne: IMG + 'insigne.png',
    lanterne: IMG + 'lanterne.png', mineur: IMG + 'mineur.png', orpailleur: IMG + 'orpailleur.png', diligence: IMG + 'diligence.png',
    telegraphe: IMG + 'telegraphe.png', virevoltant: IMG + 'virevoltant.png'
  };
  ART.img.carnet = ART.img.coffre;       // image du carnet de cours
  ART.img.guide = ART.img.cheval;        // image à droite de la carte du carnet
  ART.mascot = ART.img.cactusSombrero;
  ART.mascotAlt = 'Piquant, le cactus au grand chapeau, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const v = l => `<tspan class="fw-var-svg">${l}</tspan>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Pépite d'or centrée en (x, y) */
  const pepite = (x, y, r = 12) => `<path transform="translate(${x} ${y}) scale(${r / 12})" d="M-12 2 L-7 -9 L3 -11 L11 -4 L12 5 L4 11 L-7 10 Z" fill="#ffc93c" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path transform="translate(${x} ${y}) scale(${r / 12})" d="M-6 -4 L1 -7" stroke="#fff3c4" stroke-width="2.5" stroke-linecap="round"/>`;
  /* Rocher de Monument Valley */
  const mesa = (x, y, w, hh, c) => `<path d="M${x} ${y} l${w * .16} ${-hh * .45} h${w * .08} V${y - hh} h${w * .5} V${y - hh * .45} h${w * .1} L${x + w} ${y} Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  /* Façade de bois avec une enseigne */
  const maison = (x, w, hh, c, nom) => `<g transform="translate(${x} ${336 - hh})">
    <rect y="26" width="${w}" height="${hh - 26}" fill="${c}" stroke="${O}" stroke-width="4"/>
    ${[1, 2, 3, 4].map(i => `<path d="M0 ${26 + i * (hh - 26) / 5} h${w}" stroke="${O}" stroke-width="1.5" opacity=".35"/>`).join('')}
    <path d="M-6 30 V6 H${w * .25} V-8 H${w * .75} V6 H${w + 6} V30 Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    ${txt(w / 2, 22, nom, 19, '#fff3d6')}
    <rect x="${w / 2 - 17}" y="${hh - 62}" width="34" height="62" fill="#5b3418" stroke="${O}" stroke-width="3"/>
    <path d="M${w / 2 - 17} ${hh - 42} h15 v24 h-15 z M${w / 2 + 2} ${hh - 42} h15 v24 h-15 z" fill="#c98a4b" stroke="${O}" stroke-width="2"/>
    ${[.17, .83].map(k => `<rect x="${w * k - 13}" y="${hh - 66}" width="26" height="28" fill="#ffe39a" stroke="${O}" stroke-width="3"/>`).join('')}
  </g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une ville du Far West au coucher du soleil : un saloon, une mine d’or, un cow-boy, un cheval, une diligence, des cactus et un panneau A × B = 0">
    <defs><linearGradient id="fwCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset=".55" stop-color="#ffd98f"/><stop offset="1" stop-color="#fff0c9"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#fwCiel)"/>
    <circle cx="640" cy="180" r="78" fill="#fff3c4" opacity=".9"/><circle cx="640" cy="180" r="56" fill="#ffe07a"/>
    ${mesa(40, 336, 230, 150, '#d9824a')}${mesa(520, 336, 170, 110, '#e39a5f')}${mesa(860, 336, 300, 210, '#cf7440')}
    <path d="M0 330 Q300 312 620 332 T1200 326 V420 H0 Z" fill="#f2c57c" stroke="${O}" stroke-width="5"/>
    ${maison(330, 170, 150, '#b5523b', 'SALOON')}${maison(512, 118, 124, '#2f8f8a', 'BANQUE')}
    <!-- entrée de la mine -->
    <g><path d="M960 338 v-84 q56 -58 112 0 v84 z" fill="#2a1a10" stroke="${O}" stroke-width="4"/>
      <path d="M952 338 v-92 M1080 338 v-92 M942 246 h148" stroke="#8a5a2b" stroke-width="15" stroke-linecap="round"/>
      <rect x="980" y="222" width="72" height="28" rx="4" fill="#fff3d6" stroke="${O}" stroke-width="3"/>${txt(1016, 243, 'MINE', 19)}
      ${pepite(990, 326, 11)}${pepite(1040, 320, 14)}</g>
    <!-- panneau du produit nul -->
    <g transform="translate(690 212)"><rect x="66" y="80" width="13" height="66" fill="#8a5a2b" stroke="${O}" stroke-width="3"/>
      <path d="M0 0 h148 l-8 14 l8 14 l-8 14 l8 14 l-8 14 l8 14 h-148 l8 -14 l-8 -14 l8 -14 l-8 -14 l8 -14 z" fill="#c98a4b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      ${txt(74, 38, `${v('A')} × ${v('B')} = 0`, 25, '#fff3d6')}${txt(74, 70, `${v('A')} = 0 ou ${v('B')} = 0`, 17, O)}</g>
    <image href="${ART.img.cactus}" x="286" y="236" width="52" height="110"/>
    <image href="${ART.img.cactus}" x="1118" y="222" width="60" height="128"/>
    <image href="${ART.img.vautour}" x="1010" y="70" width="42" height="80" class="fw-penche"/>
    <image href="${ART.img.diligence}" x="60" y="262" width="190" height="94" class="fw-roule"/>
    <image href="${ART.img.cowboy}" x="636" y="270" width="64" height="116"/>
    <image href="${ART.img.cheval}" x="520" y="300" width="84" height="100" class="fw-penche fw-b2"/>
    <image href="${ART.img.mineur}" x="852" y="302" width="134" height="94"/>
    <image href="${ART.img.crane}" x="410" y="362" width="58" height="45"/>
    <g class="fw-vire"><image href="${ART.img.virevoltant}" x="180" y="352" width="46" height="43" class="fw-tourne"/></g>
  </svg>`;

  /* Icône du chapitre : une étoile de shérif avec x = ? */
  const etoile = (cx, cy, R, c = '#ffc93c') => {
    const p = Array.from({ length: 12 }, (_, i) => { const r = i % 2 ? R * .62 : R, a = Math.PI * (i / 6 - .5); return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; });
    return `<path d="M${p.join(' L')} Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI * (i / 3 - .5); return `<circle cx="${(cx + R * Math.cos(a)).toFixed(1)}" cy="${(cy + R * Math.sin(a)).toFixed(1)}" r="${R * .1}" fill="${c}" stroke="${O}" stroke-width="3"/>`; }).join('')}`;
  };
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#ffe3ad" stroke="${O}" stroke-width="4"/>
    ${etoile(50, 50, 38)}${txt(50, 58, `${v('x')} = ?`, 24)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${etoile(50, 50, 43)}<circle cx="50" cy="50" r="20" fill="#fff6e0" stroke="${O}" stroke-width="3"/>${txt(50, 58, num, String(num).length > 2 ? 18 : 23)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="4" y="32" width="62" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 34 v28" stroke="${O}" stroke-width="3"/>
        ${txt(19, 53, `2${v('x')}=8`, 11, '#b5342b')}${txt(51, 53, '4', 17, '#1f7a75')}</g>
      <g transform="rotate(10 68 50)"><rect x="36" y="42" width="62" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M67 44 v28" stroke="${O}" stroke-width="3"/>
        ${txt(51, 63, `${v('x')}²=9`, 11, '#b5342b')}${txt(83, 63, '3 et −3', 8.5, '#1f7a75')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3ad')}
      ${[0, 1, 2].map(i => `<path d="M${9 + i * 28} 52 h26 l-4 22 h-18 z" fill="${['#8b97a8', '#d9824a', '#2f8f8a'][i]}" stroke="${O}" stroke-width="3"/><circle cx="${16 + i * 28}" cy="79" r="4" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="${28 + i * 28}" cy="79" r="4" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(22 + i * 28, 69, i, 15, '#fff')}`).join('')}
      ${pepite(50, 40, 8)}${pepite(74, 40, 8)}${pepite(84, 32, 8)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffd98f')}
      <ellipse cx="60" cy="36" rx="26" ry="17" fill="none" stroke="#8a5a2b" stroke-width="5"/><path d="M36 43 Q18 62 30 92" stroke="#8a5a2b" stroke-width="5" fill="none"/>
      ${pepite(60, 36, 14)}${pepite(76, 74, 11)}${txt(60, 41, '7', 13)}</svg>`,
    'fw-avis': () => `<svg viewBox="0 0 100 100"><path d="M18 8 h64 l-3 10 l4 12 l-4 20 l4 20 l-3 22 h-62 l3 -16 l-4 -22 l4 -20 z" fill="#f7e2b2" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      ${txt(50, 28, 'WANTED', 15, '#b5342b')}<rect x="28" y="35" width="44" height="34" fill="#fff6e0" stroke="${O}" stroke-width="3"/>${txt(50, 60, `${v('x')} = ?`, 19)}${txt(50, 85, '100 $', 13)}</svg>`,
    'fw-balance': () => `<svg viewBox="0 0 100 100">${fond('#d8efe9')}
      <path d="M50 26 V80 M32 82 h36 M16 34 L84 34" stroke="${O}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="26" r="6" fill="#ffc93c" stroke="${O}" stroke-width="3"/>
      <path d="M8 62 h28 M64 62 h28" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M18 34 L10 62 M18 34 L34 62 M82 34 L66 62 M82 34 L90 62" stroke="${O}" stroke-width="2"/>
      <path d="M14 60 q0 -14 8 -16 q8 2 8 16 z" fill="#d9a066" stroke="${O}" stroke-width="2.5"/>${txt(22, 58, v('x'), 12)}<rect x="68" y="46" width="20" height="14" rx="2" fill="#8b97a8" stroke="${O}" stroke-width="2.5"/>${txt(78, 57, '4', 11, '#fff')}</svg>`,
    'fw-mine': () => `<svg viewBox="0 0 100 100">${fond('#cf7440')}
      ${[6, 53].map((x, i) => `<path d="M${x + 3} 84 V52 q19 -22 38 0 V84 z" fill="#2a1a10" stroke="#8a5a2b" stroke-width="6" stroke-linejoin="round"/>${txt(x + 22, 72, '= 0', 14, '#ffc93c')}`).join('')}
      <rect x="22" y="12" width="56" height="21" rx="4" fill="#fff3d6" stroke="${O}" stroke-width="3"/>${txt(50, 28, `${v('A')} × ${v('B')} = 0`, 13)}</svg>`,
    'fw-fers': () => `<svg viewBox="0 0 100 100">${fond('#ffe3ad')}
      ${[[30, '3'], [70, '−3']].map(([x, t]) => `<path d="M${x - 15} 28 q-6 44 15 46 q21 -2 15 -46" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M${x - 15} 28 q-6 44 15 46 q21 -2 15 -46" fill="none" stroke="#ffc93c" stroke-width="7" stroke-linecap="round"/>${txt(x, 52, t, 17)}`).join('')}
      ${txt(50, 91, `${v('x')}² = 9`, 13, '#b5342b')}</svg>`,
    'fw-telegraphe': () => `<svg viewBox="0 0 100 100">${fond('#d8efe9')}
      <path d="M30 88 V24 M16 34 h28 M20 46 h20" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M42 34 Q70 48 96 30 M40 46 Q70 60 96 44" stroke="${O}" stroke-width="2" fill="none"/>
      <rect x="46" y="58" width="46" height="28" rx="3" fill="#fff6e0" stroke="${O}" stroke-width="3"/>${txt(69, 76, `2${v('x')}+3=9`, 11, '#b5342b')}</svg>`
  };

  /* Wagonnet de mine (pour le jeu de tri), avec son étiquette */
  ART.chest = label => { const n = /^Deux/.test(label) ? 2 : /^Une/.test(label) ? 1 : 0; return `<div class="fw-wagon" aria-hidden="true">
    <svg viewBox="0 0 200 140">
      <path d="M0 132 h200" stroke="${O}" stroke-width="5"/>${[20, 60, 100, 140, 180].map(x => `<path d="M${x} 132 v8" stroke="#8a5a2b" stroke-width="10"/>`).join('')}
      ${n ? pepite(n === 2 ? 78 : 100, 34, 22) : ''}${n === 2 ? pepite(124, 34, 22) : ''}
      <path d="M12 42 h176 l-22 66 h-132 z" fill="${['#8b97a8', '#d9824a', '#2f8f8a'][n]}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M8 42 h184" stroke="${O}" stroke-width="9" stroke-linecap="round"/>
      ${[56, 144].map(x => `<circle cx="${x}" cy="116" r="14" fill="#5a6170" stroke="${O}" stroke-width="4"/><circle cx="${x}" cy="116" r="4" fill="#fff"/>`).join('')}
    </svg><span class="fw-etiq-wagon">${label}</span></div>`; };

  /* Balance à deux plateaux pour a x + b = c x + d : des sacs marqués x et un poids en kg.
     gauche, droite : { sacs, poids } */
  ART.balance = (gauche, droite) => {
    const plateau = ({ sacs, poids }, cx) => {
      let s = ''; const parRang = 4, base = 176;
      const larg = Math.min(sacs, parRang) * 36 + (poids ? 58 : 0), x0 = cx - larg / 2;
      for (let i = 0; i < sacs; i++) { const x = x0 + (i % parRang) * 36 + 18, y = base - Math.floor(i / parRang) * 44;
        s += `<g class="fw-sac"><path d="M${x - 16} ${y} q-3 -26 9 -32 l-4 -8 h22 l-4 8 q12 6 9 32 z" fill="#dcae74" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 8} ${y - 32} h16" stroke="#b5342b" stroke-width="3.5"/>${txt(x, y - 8, v('x'), 21)}</g>`; }
      if (poids) { const x = x0 + Math.min(sacs, parRang) * 36 + 29; s += `<path d="M${x - 25} ${base} l6 -34 h38 l6 34 z" fill="#6c7788" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="${base - 40}" r="7" fill="none" stroke="${O}" stroke-width="4"/>${txt(x, base - 9, `${poids}`, 19, '#fff')}`; }
      if (!sacs && !poids) s += txt(cx, base - 8, 'vide', 16);
      return `<path d="M${cx} 66 L${cx - 92} 178 M${cx} 66 L${cx + 92} 178" stroke="${O}" stroke-width="3"/>${s}<path d="M${cx - 104} 178 h208 q-16 24 -104 24 q-88 0 -104 -24 z" fill="#ffc93c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    };
    const dit = p => [p.sacs ? `${p.sacs} sac${p.sacs > 1 ? 's' : ''} x` : '', p.poids ? `un poids de ${p.poids} kg` : ''].filter(Boolean).join(' et ') || 'rien';
    return `<svg class="fw-balance-svg" viewBox="0 0 520 270" role="img" aria-label="Balance en équilibre. À gauche : ${dit(gauche)}. À droite : ${dit(droite)}.">
      <path d="M260 44 V244 M196 250 h128" stroke="#8a5a2b" stroke-width="15" stroke-linecap="round"/><path d="M260 44 V244 M196 250 h128" stroke="${O}" stroke-width="3" opacity=".35"/>
      <g class="fw-fleau"><path d="M130 66 H390" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M130 66 H390" stroke="#c98a4b" stroke-width="6" stroke-linecap="round"/>
      ${plateau(gauche, 130)}${plateau(droite, 390)}</g>
      <circle cx="260" cy="62" r="15" fill="#ffc93c" stroke="${O}" stroke-width="4"/></svg>`;
  };

  /* Décor du jeu de bulles : le désert au coucher du soleil */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="fwCielB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc98a"/><stop offset="1" stop-color="#fff0c9"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#fwCielB)"/><circle cx="400" cy="250" r="70" fill="#fff3c4"/>
    ${mesa(40, 440, 210, 170, '#e0935b')}${mesa(560, 440, 220, 220, '#d9824a')}
    <path d="M0 430 Q200 412 400 432 T800 428 V500 H0 Z" fill="#f2c57c" stroke="${O}" stroke-width="4"/>
    <image href="${ART.img.cactus}" x="280" y="340" width="48" height="100"/><image href="${ART.img.crane}" x="620" y="440" width="54" height="42"/></svg>`;

  /* Le lasso (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M0 0 H26" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><ellipse cx="42" cy="0" rx="17" ry="12" fill="none" stroke="#8a5a2b" stroke-width="6"/></g>
    <circle r="22" fill="#b5342b" stroke="${O}" stroke-width="4"/><g>${etoile(0, 0, 14)}</g></svg>`;

  const cc = (fichier, titre, auteur, id, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cc('cactus-sombrero.png', 'Sombrero Cactus', 'snoopingasusual', 275091, 'sombrero-cactus', 'Mascotte : page du chapitre, écrans de fin, lancer de fers'),
    cc('cow-boy.png', 'Cowboy cartoon', 'dear_theophilus', 192662, 'cowboy-cartoon', 'Scène du chapitre, avis de recherche'),
    cc('cheval.png', 'Cartoon Horse', 'Walnutty', 170851, 'cartoon-horse', 'Scène du chapitre, carte du carnet'),
    cc('fer.png', 'Horseshoe', 'casino', 189205, 'horseshoe', 'Lancer de fers à cheval'),
    cc('crane.png', 'Cow Skull', 'cwleonard', 214291, 'cow-skull', 'Scène du chapitre, décor des pépites au lasso'),
    cc('vautour.png', 'Vulture', 'cirenovy', 260247, 'vulture', 'Scène du chapitre'),
    cc('cactus.png', 'cactus with arms', 'niccokunzmann', 274970, 'cactus-with-arms', 'Scène du chapitre, décors'),
    cc('coffre.png', 'Treasure Chest', 'oksmith', 298439, 'treasure-chest', 'Carnet de cours, mine aux deux galeries'),
    cc('insigne.png', 'Sheriff Badge', 'glitch', 326749, 'sheriff-badge', 'Avis de recherche'),
    cc('lanterne.png', 'Lantern', 'inky2010', 87373, 'lantern', 'Mine aux deux galeries'),
    cc('mineur.png', 'Miner', 'Juhele', 254164, 'miner', 'Scène du chapitre, mine aux deux galeries'),
    cc('orpailleur.png', 'Gold-digger', 'Juhele', 272506, 'golddigger', 'Balance du chercheur d’or'),
    cc('diligence.png', 'Stagecoach', 'Lazur', 257765, 'stagecoach', 'Scène du chapitre'),
    cc('telegraphe.png', 'Telegraph key', 'Eb3bje', 355585, 'telegraph-key', 'Télégraphe'),
    cc('virevoltant.png', 'Another Tumbleweed', 'Technopeasant', 342411, 'another-tumbleweed', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.farwest = ART;
})(window.MJ);
