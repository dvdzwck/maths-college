/* Univers « Le Village des cabanes perchées » (6e · chapitre 16 Aires et périmètres).
   Un village dans les arbres : des planchers à poser (les aires), des barrières et des guirlandes à installer (les périmètres).
   Noisette l'écureuil est la mascotte ; Épine le hérisson garde l'atelier et Gribouille le raton laveur fait courir tout le monde.
   Palette : ciel turquoise de fin d'après-midi, feuillages vert profond, bois miel, lanternes jaunes, contours brun foncé. */
(function (MJ) {
  const O = '#3b2a1a';
  const ART = {};
  const IMG = 'img/cabanes/';
  ART.img = Object.fromEntries(['noisette', 'cabane2', 'cabane3', 'epine', 'raton', 'outils', 'scie', 'marteau', 'gland', 'nichoir', 'rondins'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.outils;
  ART.img.guide = ART.img.epine;
  ART.mascot = ART.img.noisette;
  ART.mascotAlt = 'Noisette l’écureuil, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const trait = (e = 4) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;

  /* Un feuillage rond, un tronc, une terrasse avec sa barrière */
  const feuillage = (x, y, k = 1, c = '#4f9a5b', bord = true) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-70 20 q-34 -6 -26 -36 q6 -24 32 -22 q4 -34 38 -34 q14 -20 40 -8 q32 0 34 30 q30 4 28 32 q-2 30 -34 34 q-20 22 -50 8 q-34 16 -62 -4Z" fill="${c}" ${bord ? trait(3.5) : ''}/>`;
  const tronc = (x, y, w, c = '#8a5a36') => `<path d="M${x - w / 2} ${y} L${x - w} 430 H${x + w} L${x + w / 2} ${y} Z" fill="${c}" ${trait()}/><path d="M${x - w * .15} ${y + 40} q8 40 -4 90 M${x + w * .25} ${y + 90} q-6 30 4 70" fill="none" stroke="#6b4425" stroke-width="3" stroke-linecap="round"/>`;
  const terrasse = (x, y, w) => {
    let s = '';
    for (let i = 0; i <= w; i += 24) s += `<path d="M${x + i} ${y} v-30" ${trait(4)}/>`;
    return `${s}<path d="M${x - 4} ${y - 30} H${x + w + 4} M${x} ${y - 14} H${x + w}" stroke="#f0c98a" stroke-width="7"/><path d="M${x - 4} ${y - 34} H${x + w + 4} M${x - 4} ${y - 26.5} H${x + w + 4}" ${trait(2)}/><rect x="${x - 14}" y="${y}" width="${w + 28}" height="15" rx="4" fill="#d79a55" ${trait()}/><path d="M${x + 10} ${y + 15} L${x + w / 2} ${y + 52} L${x + w - 10} ${y + 15}" fill="none" stroke="${O}" stroke-width="7"/><path d="M${x + 10} ${y + 15} L${x + w / 2} ${y + 52} L${x + w - 10} ${y + 15}" fill="none" stroke="#a86f3c" stroke-width="3.5"/>`;
  };
  const guirlande = (x1, y1, x2, y2, creux, n) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + creux * 2;
    let s = `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${O}" stroke-width="2.5"/>`;
    for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * mx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2; s += `<circle class="cb-lampe" style="animation-delay:${(i % 4) * -.6}s" cx="${x}" cy="${y + 7}" r="6" fill="${['#ffd84a', '#ff8f5a', '#fff3b0', '#8fe0d0'][i % 4]}" stroke="${O}" stroke-width="2"/>`; }
    return s;
  };
  const pont = (x1, y1, x2, y2) => {
    let s = '';
    const P = t => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + 26 * 4 * t * (1 - t)], n = Math.round((x2 - x1) / 15);
    for (let i = 0; i <= n; i++) { const [x, y] = P(i / n); s += `<rect x="${x - 5.5}" y="${y - 4}" width="11" height="8" rx="2" fill="#e3b277" stroke="${O}" stroke-width="2"/>${i % 2 ? '' : `<path d="M${x} ${y - 4} v-24" stroke="${O}" stroke-width="2"/>`}`; }
    const c = d => `M${x1} ${y1 + d} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 52 + d} ${x2} ${y2 + d}`;
    return `<path d="${c(-28)}" fill="none" stroke="#a86f3c" stroke-width="4"/>${s}`;
  };

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un village de cabanes perchées dans les arbres : des terrasses en bois avec leurs barrières, un pont de corde, des guirlandes allumées, un hérisson et un raton laveur">
    <defs><linearGradient id="cbCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fc4c0"/><stop offset=".6" stop-color="#c8ecd2"/><stop offset="1" stop-color="#fff2bf"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#cbCiel)"/>
    <circle cx="1060" cy="72" r="34" fill="#fff0a3" stroke="#ffd84a" stroke-width="5"/>
    <g opacity=".55">${[[60, 250, 1.5], [230, 270, 1.3], [400, 250, 1.5], [560, 275, 1.2], [720, 255, 1.4], [890, 270, 1.3], [1060, 250, 1.6], [1180, 270, 1.3]].map(([x, y, k]) => `<rect x="${x - 9}" y="${y}" width="18" height="180" fill="#6f9f7a"/>${feuillage(x, y, k, '#7dbb8c', false)}`).join('')}</g>
    <path d="M0 372 Q280 338 600 366 T1200 352 V420 H0 Z" fill="#5fa65a" ${trait()}/>
    ${tronc(618, 150, 46)}${tronc(905, 150, 50)}
    ${feuillage(600, 66, 1.35)}${feuillage(690, 100, .8, '#5fae66')}${feuillage(930, 60, 1.5)}${feuillage(840, 98, .85, '#5fae66')}
    ${im('cabane2', 540, 40, 158, 226)}
    ${terrasse(530, 262, 180)}
    ${im('nichoir', 868, 118, 82, 98, 'cb-balance')}
    ${terrasse(820, 236, 170)}
    ${pont(724, 262, 806, 238)}
    ${guirlande(700, 160, 832, 150, 26, 8)}
    ${im('raton', 828, 128, 110, 103, 'cb-saute')}
    ${im('rondins', 672, 346, 118, 58)}${im('epine', 786, 332, 96, 67, 'cb-respire')}
    <g fill="#fff" opacity=".9" class="cb-nuage"><path d="M780 50 q-22 0 -18 -15 q4 -12 20 -8 q8 -16 28 -10 q18 -8 30 6 q20 -2 18 12 q-2 15 -20 15 Z"/></g>
  </svg>`;

  /* Icône du chapitre : un plancher de carreaux entouré d'une barrière */
  const damier = (x, y, c, n, m, f = ['#e9bd84', '#d79a55']) => Array.from({ length: n * m }, (_, i) => `<rect x="${x + (i % n) * c}" y="${y + Math.floor(i / n) * c}" width="${c}" height="${c}" fill="${f[(i % n + Math.floor(i / n)) % 2]}" stroke="${O}" stroke-width="1.6"/>`).join('');
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#2c6b57" ${trait()}/>${damier(20, 29, 15, 4, 3)}<rect x="20" y="29" width="60" height="45" fill="none" stroke="#ffd84a" stroke-width="6"/><rect x="16" y="25" width="68" height="53" rx="2" fill="none" ${trait(3)}/></svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 26 Q30 12 8 20 V82 Q30 74 50 88 Q70 74 92 82 V20 Q70 12 50 26 Z" fill="#a4501f" ${trait()}/><path d="M50 30 Q32 18 16 24 V74 Q34 70 50 80 Q66 70 84 74 V24 Q68 18 50 30 Z" fill="#fff8e6" ${trait(3)}/><path d="M50 30 V80" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="52" r="19" fill="#ffd84a" ${trait(3)}/>${txt(50, 61, num, 22, '#7d3a12')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#bfe6dc')}${damier(14, 20, 12, 3, 3)}<rect x="14" y="20" width="36" height="36" fill="none" ${trait(3)}/><rect x="60" y="22" width="28" height="32" fill="#fff8e6" stroke="#c22f2f" stroke-width="6"/>${txt(32, 82, 'm²', 22)}${txt(74, 82, 'm', 22, '#c22f2f')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#8fd0b4')}<circle cx="32" cy="32" r="18" fill="#f3fcf4" ${trait(3)}/>${txt(32, 38, '12 m', 13)}<circle cx="74" cy="24" r="12" fill="#f3fcf4" ${trait(3)}/>${txt(74, 29, 'π', 15)}${im('gland', 34, 50, 46, 38)}</svg>`,
    'cb-guirlande': () => `<svg viewBox="0 0 100 100">${fond('#25564b')}<path d="M22 28 H58 V48 H80 V76 H22 Z" fill="#e3b277" ${trait(3)}/>${[[22, 28], [40, 28], [58, 28], [58, 48], [80, 48], [80, 62], [80, 76], [61, 76], [41, 76], [22, 76], [22, 60], [22, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffd84a" stroke="${O}" stroke-width="2"/>`).join('')}</svg>`,
    'cb-rondin': () => `<svg viewBox="0 0 100 100">${fond('#ffe6b3')}<path d="M10 76 H90" ${trait(4)}/>${[18, 30, 42, 54, 66, 78].map(x => `<path d="M${x} 76 v9" ${trait(2.5)}/>`).join('')}<path d="M36 76 H84" stroke="#c22f2f" stroke-width="6"/><circle cx="38" cy="50" r="25" fill="#d79a55" ${trait()}/><circle cx="38" cy="50" r="15" fill="none" stroke="#a86f3c" stroke-width="3"/><circle cx="38" cy="50" r="6" fill="none" stroke="#a86f3c" stroke-width="3"/>${txt(78, 54, 'π', 30, '#a4501f')}</svg>`,
    'cb-scie': () => `<svg viewBox="0 0 100 100">${fond('#cfe6f2')}<path d="M16 22 H46 V46 H16 Z" fill="#f7c948" ${trait(3)}/><path d="M16 54 H84 V84 H16 Z" fill="#8ec5e8" ${trait(3)}/><path d="M12 50 H88" stroke="#c22f2f" stroke-width="3" stroke-dasharray="6 4"/>${im('scie', 50, 8, 42, 39)}</svg>`,
    'cb-lift': () => `<svg viewBox="0 0 100 100">${fond('#d9efc4')}<path d="M24 8 V92" stroke="${O}" stroke-width="16"/><path d="M24 8 V92" stroke="#8a5a36" stroke-width="10"/><path d="M24 34 H60 M24 76 H46" ${trait(6)}/>${txt(47, 28, 'm²', 16)}${txt(46, 69, 'dm²', 15)}<path d="M77 10 V50" ${trait(3)}/><rect x="66" y="44" width="22" height="24" rx="4" fill="#ffd84a" ${trait(3)}/>${txt(72, 88, '×100', 13, '#a4501f')}</svg>`,
    'cb-terrasse': () => `<svg viewBox="0 0 100 100">${fond('#a9d98a')}${damier(18, 24, 14, 4, 3)}<rect x="18" y="24" width="56" height="42" fill="none" stroke="${O}" stroke-width="5"/><circle cx="74" cy="66" r="10" fill="#ffd84a" ${trait(3)}/><path d="M69 66 h10 M74 61 v10" ${trait(2.5)}/></svg>`,
    'cb-duel': () => `<svg viewBox="0 0 100 100">${fond('#ffd9b0')}${damier(12, 26, 11, 3, 3)}${damier(56, 15, 11, 1, 5, ['#8ec5e8', '#6fb0da'])}${damier(67, 59, 11, 2, 1, ['#6fb0da', '#8ec5e8'])}${txt(50, 90, '&lt; ? &gt;', 18, '#a4501f')}</svg>`
  };

  /* Cabane-pancarte (jeu de tri) : un plancher pour l'aire, une barrière pour le périmètre */
  ART.chest = label => `<div class="cb-cabane" aria-hidden="true"><svg viewBox="0 0 220 150"><path d="M20 62 L110 12 L200 62 Z" fill="#a4501f" ${trait(5)}/><rect x="36" y="62" width="148" height="52" fill="#f0c98a" ${trait(5)}/>
    ${label === 'Aire' ? damier(14, 114, 24, 8, 1) + `<rect x="14" y="114" width="192" height="24" fill="none" ${trait(4)}/>` : `<path d="M14 142 H206" ${trait(5)}/>${[18, 45, 72, 99, 126, 153, 180, 202].map(x => `<path d="M${x} 142 V112" stroke="#c22f2f" stroke-width="8"/>`).join('')}<path d="M10 120 H210" stroke="#c22f2f" stroke-width="8"/>`}</svg><span class="cb-cabane-nom">${label}</span></div>`;

  /* Décor des bulles : la canopée */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#bfe9dc"/><circle cx="650" cy="110" r="42" fill="#fff0a3"/>
    <g opacity=".6">${[[70, 330, 1.6], [240, 350, 1.3], [430, 340, 1.5], [610, 352, 1.3], [760, 330, 1.6]].map(([x, y, k]) => `<rect x="${x - 10}" y="${y}" width="20" height="180" fill="#6f9f7a"/>${feuillage(x, y, k, '#86c49a', false)}`).join('')}</g>
    ${feuillage(110, 470, 1.6)}${feuillage(300, 492, 1.4, '#5fae66')}${feuillage(520, 490, 1.5)}${feuillage(710, 468, 1.7, '#5fae66')}${im('cabane2', 20, 262, 130, 186)}${im('nichoir', 690, 350, 74, 88)}</svg>`;

  /* Lance-glands (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><path d="M-34 0 H4 L40 -26 M4 0 L40 26" fill="none" stroke="${O}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 0 H4 L40 -26 M4 0 L40 26" fill="none" stroke="#c98a45" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 -26 L14 0 L40 26" fill="none" stroke="#c22f2f" stroke-width="5"/><ellipse cx="17" cy="0" rx="12" ry="9" fill="#a86f3c" ${trait(3)}/><path d="M11 -8 q-8 8 0 16 Z" fill="#6b4425" ${trait(2)}/></g></svg>`;

  /* Un rondin vu de face, de rayon R, avec sa marque rouge en bas */
  ART.rondin = R => `<circle r="${R}" fill="#d79a55" ${trait(4)}/><circle r="${R * .7}" fill="none" stroke="#b1763c" stroke-width="3"/><circle r="${R * .42}" fill="none" stroke="#b1763c" stroke-width="3"/><circle r="${R * .16}" fill="#b1763c"/><path d="M0 ${R} V${R * .55}" stroke="#c22f2f" stroke-width="7"/>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('noisette.png', 'Cartoon squirrel', 'lemmling', '17595', 'Mascotte : Noisette'),
    cr('cabane2.png', 'Treehouse', 'jack7', '337228', 'Scène du chapitre, les bulles de la canopée'),
    cr('cabane3.png', 'tree house', 'tzunghaor', '146071', 'La guirlande de lumières'),
    cr('epine.png', 'Baby Hedgehog', 'oksmith', '296208', 'Scène du chapitre, la scie du charpentier'),
    cr('raton.png', 'Cartoon Raccoon', 'GDJ', '267840', 'Scène du chapitre, plancher contre barrière'),
    cr('outils.png', 'Simple Tool Box', 'j4p4n', '292107', 'Carte du carnet de cours'),
    cr('scie.png', 'saw', 'egore911', '27070', 'La scie du charpentier'),
    cr('marteau.png', 'hammer', 'egore911', '27069', 'La terrasse sur commande'),
    cr('gland.png', 'Cartoon acorn', 'lemmling', '17617', 'Les bulles de la canopée'),
    cr('nichoir.png', 'Bird house', 'GoodFreeArt', '242970', 'Scène du chapitre, les bulles de la canopée'),
    cr('rondins.png', 'A pile of logs', 'oyvind80', '256692', 'Scène du chapitre, le rondin qui roule')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.cabanes = ART;
})(window.MJ);
