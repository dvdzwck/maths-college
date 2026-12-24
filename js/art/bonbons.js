/* Univers « La Fabrique de bonbons » (4e · chapitre 2 Arithmétique et nombres premiers).
   Une usine à sucreries : tuyaux, tapis roulant, distributeur de boules, rivière de chocolat, et Praline le hamster qui goûte tout.
   Palette : rose dragée, menthe, crème, jaune citron et chocolat. */
(function (MJ) {
  const O = '#4a2338', F = '#b81f63', J = '#ffd45c', M = '#8fe0cc', R = '#ff9cc2';
  const ART = {}, IMG = 'img/bonbons/';
  ART.img = Object.fromEntries(['hamster', 'ourson', 'papillote', 'menthe', 'canne', 'barbe', 'sucette', 'tablette', 'boite', 'distributeur', 'machine', 'dragees', 'reglisse'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.boite;       // image du carnet de cours
  ART.img.guide = ART.img.distributeur; // image à droite de la carte du carnet
  ART.mascot = ART.img.hamster;
  ART.mascotAlt = 'Praline le hamster, mascotte du chapitre';

  const im = (n, x, y, w, h, extra = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const boule = (x, y, r, c, t = '', k = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="3"/>${t === '' ? '' : txt(x, y + r * .38, t, r * 1.1 * k)}`;
  const tuyau = (d, c) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="34" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="26" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".45" transform="translate(-5 -5)"/>`;
  const cuve = (x, y, c, n, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-62 0 H62 L50 104 Q0 124 -50 104 Z" fill="#e9eef2" stroke="${O}" stroke-width="5"/><ellipse rx="62" ry="17" fill="${c}" stroke="${O}" stroke-width="5"/><ellipse cx="-14" cy="-3" rx="24" ry="5" fill="#fff" opacity=".5"/><rect x="-26" y="42" width="52" height="38" rx="8" fill="#fff8ee" stroke="${O}" stroke-width="4"/>${txt(0, 71, n, 28, F)}</g>`;

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une fabrique de bonbons : des tuyaux colorés, des cuves numérotées 2, 3 et 5, un tapis roulant et une sucette géante">
    <defs><linearGradient id="bbMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3e5"/><stop offset="1" stop-color="#fff0dc"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#bbMur)"/>
    <g fill="#fff" opacity=".38">${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 96}" width="48" height="330"/>`).join('')}</g>
    ${tuyau('M556 -20 V60 H628 V150', '#ff8fb7')}${tuyau('M756 -20 V150', '#8fe0cc')}${tuyau('M1220 54 H884 V150', '#ffd45c')}
    ${cuve(628, 150, '#ff6b8b', '2', .88)}${cuve(756, 150, '#ffc93c', '3', .88)}${cuve(884, 150, '#5ab8f5', '5', .88)}
    <rect y="330" width="1200" height="90" fill="${M}"/><path d="M0 330 H1200" stroke="${O}" stroke-width="5"/><g fill="#fff" opacity=".4">${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 96}" y="334" width="48" height="43"/><rect x="${i * 96 + 48}" y="377" width="48" height="43"/>`).join('')}</g>
    <g stroke="${O}" stroke-width="5"><path d="M600 338 V394 M790 338 V394 M980 338 V394"/><rect x="556" y="306" width="470" height="36" rx="18" fill="#6b5a66"/></g>${[580, 640, 700, 760, 820, 880, 940, 1000].map(x => `<circle cx="${x}" cy="324" r="9" fill="#fff8ee" stroke="${O}" stroke-width="3"/>`).join('')}
    <g class="bb-defile">${im('papillote', 574, 262, 98, 44)}${im('menthe', 700, 256, 50, 50)}${im('reglisse', 778, 266, 100, 40)}${im('ourson', 898, 248, 47, 58)}</g>
    ${im('sucette', 1110, 176, 78, 178)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ffd9e8" stroke="${O}" stroke-width="5"/><g transform="rotate(-14 50 50)">${im('papillote', 6, 30, 88, 40)}${txt(50, 60, '2×3', 24)}</g></svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${im('menthe', 5, 5, 90, 90)}<circle cx="50" cy="50" r="25" fill="#fffdf6" stroke="${O}" stroke-width="4"/>${txt(50, 59, num, 25, F)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fff0c2')}<rect x="14" y="16" width="72" height="28" rx="6" fill="#fff" stroke="${O}" stroke-width="3.5" transform="rotate(-5 50 30)"/>${txt(50, 36, '12=2²×3', 16, F)}${[['#8fd99a', 12], ['#ffc25c', 39], ['#ff8d8d', 66]].map(([c, x]) => `<path d="M${x} 58 H${x + 22} L${x + 19} 86 H${x + 3} Z" fill="${c}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`).join('')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#dff6ef')}${[[32, 38, 20, '7'], [70, 30, 15, '9'], [66, 68, 21, '13']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${R}" stroke="${O}" stroke-width="3.5"/><path d="M${x - r * .6} ${y - r * .3} a${r * .6} ${r * .6} 0 0 1 ${r * .5} -${r * .4}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${txt(x, y + 7, t, 20)}`).join('')}${im('ourson', 14, 58, 30, 36)}</svg>`,
    'bb-tapis': () => `<svg viewBox="0 0 100 100">${fond('#ffe1ec')}${im('dragees', 10, 20, 46, 28)}<rect x="8" y="50" width="84" height="14" rx="7" fill="#6b5a66" stroke="${O}" stroke-width="3"/>${[18, 34, 50, 66, 82].map(x => `<circle cx="${x}" cy="57" r="3.5" fill="#fff8ee"/>`).join('')}<path d="M58 24 H90 V48 H58 Z" fill="${J}" stroke="${O}" stroke-width="3.5"/>${txt(74, 43, '9', 20)}${txt(50, 87, '1+3+5', 18, F)}</svg>`,
    'bb-moule': () => `<svg viewBox="0 0 100 100">${fond('#fff0dc')}<g transform="translate(14 14)">${MJ.Bonb.tablette(3, 4, 0, { t: 16 }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>${txt(50, 90, '3 × 4', 18, F)}</svg>`,
    'bb-goldbach': () => `<svg viewBox="0 0 100 100">${fond('#fff0c2')}${im('distributeur', 8, 10, 42, 80)}${boule(64, 32, 14, '#ff8fb7', '5')}${boule(80, 62, 14, '#8fd3f5', '7')}${txt(60, 56, '+', 24, F)}</svg>`,
    'bb-brochette': () => `<svg viewBox="0 0 100 100">${fond('#dff6ef')}<path d="M6 50 H94" stroke="#b57b45" stroke-width="6" stroke-linecap="round"/>${boule(22, 50, 13, '#ff6b8b', '2')}${boule(50, 50, 13, '#ffc93c', '3')}${boule(78, 50, 13, '#6fd08c', '7')}${txt(50, 26, '14 ?', 20, F)}</svg>`,
    'bb-presse': () => `<svg viewBox="0 0 100 100">${fond('#ffe1ec')}<rect x="42" y="6" width="16" height="22" fill="#b9c4cc" stroke="${O}" stroke-width="3"/><rect x="20" y="26" width="60" height="13" rx="3" fill="#8b9aa5" stroke="${O}" stroke-width="3"/>${txt(33, 61, '84', 18)}${txt(33, 84, '140', 18)}<path d="M18 66 H48 M66 66 H82" stroke="${O}" stroke-width="3.5"/>${txt(57, 72, '=', 18, F)}${txt(74, 61, '3', 18, F)}${txt(74, 84, '5', 18, F)}</svg>`,
    'bb-nougat': () => `<svg viewBox="0 0 100 100">${fond('#fff0c2')}${Array.from({ length: 6 }, (_, i) => `<rect x="${14 + i % 3 * 24}" y="${26 + Math.floor(i / 3) * 24}" width="24" height="24" fill="${i % 2 ? '#ffe3b0' : '#fffaf0'}" stroke="${O}" stroke-width="3.5"/>`).join('')}${txt(50, 21, '18 cm', 14, F)}${txt(50, 90, '12 cm', 14, F)}</svg>`
  };

  /* Caisse du jeu de tri */
  const CAISSE = { 'Bien emballé': ['#8fd99a', 'papillote', '✓'], 'À recasser': ['#ffc25c', 'tablette', '4'], 'Recette ratée': ['#ff9a9a', 'reglisse', '≠'] };
  ART.chest = label => { const [c, i, s] = CAISSE[label] || ['#ddd', 'menthe', '']; return `<div class="bb-caisse" aria-hidden="true"><svg viewBox="0 0 200 128">${im(i, 56, 6, 88, 48)}<path d="M12 44 H188 L176 122 H24 Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M12 44 H188" stroke="#fff" stroke-width="4" opacity=".6" transform="translate(0 8)"/><circle cx="100" cy="88" r="22" fill="#fff8ee" stroke="${O}" stroke-width="4"/>${txt(100, 98, s, 28, F)}</svg><span>${label}</span></div>`; };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#ffe3ee"/><g fill="#fff" opacity=".45">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 96}" width="48" height="430"/>`).join('')}</g>
    ${tuyau('M-20 150 H90 V452', '#8fe0cc')}${tuyau('M820 210 H716 V452', '#ffd45c')}<rect y="430" width="800" height="70" fill="${M}"/><path d="M0 430 H800" stroke="${O}" stroke-width="5"/>
    ${im('barbe', 150, 316, 66, 136)}${im('ourson', 236, 378, 62, 78)}${im('distributeur', 560, 290, 84, 164)}${im('canne', 660, 352, 52, 100)}</svg>`;

  /* La souffleuse à chewing-gum (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-13" width="58" height="26" rx="8" fill="${R}"/><path d="M6 -13 L16 13 M22 -13 L32 13" stroke="#fff" stroke-width="6"/><rect x="-14" y="-13" width="58" height="26" rx="8" fill="none"/><ellipse cx="44" cy="0" rx="6" ry="16" fill="${F}"/></g>
    <path d="M-34 56 Q-30 8 0 8 Q30 8 34 56 Z" fill="${J}" stroke="${O}" stroke-width="4"/><circle r="10" fill="#fff" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('hamster.png', 'Hamster!', 'limlecarl', 183600, 'Mascotte'),
    cr('ourson.png', 'Gummy bear (sort of)', 'lemmling', 17704, 'Scène du chapitre, jeu de tir'),
    cr('papillote.png', 'Nimm2-type candy', 'maweki', 16405, 'Scène du chapitre, icônes, jeu de tri'),
    cr('menthe.png', 'Peppermint Candy', 'bluefrog23', 19571, 'Scène du chapitre, icônes des exercices'),
    cr('canne.png', 'Candy Cane', 'darkness3560', 189393, 'Jeu de tir'),
    cr('barbe.png', 'Cotton Candy', 'user_45', 17940, 'Jeu de tir'),
    cr('sucette.png', 'Striped lollipop', 'Morgaine1976', 213931, 'Scène du chapitre'),
    cr('tablette.png', 'Chocolate', 'dkdlv', 176948, 'Jeu de tri'),
    cr('boite.png', 'Box of Chocolates', 'Arvin61r58', 213785, 'Carnet de cours'),
    cr('distributeur.png', 'Gumball machine', 'inkscapeforum_it', 281732, 'Jeu de tir, carte du carnet de cours, le distributeur de Goldbach'),
    cr('machine.png', 'Factory machine', 'cliparteles', 168896, 'Le tapis d’emballage'),
    cr('dragees.png', 'Pile of Jelly Beans', 'kdog5454', 269465, 'Le tapis d’emballage'),
    cr('reglisse.png', 'Wrapped candy remix', 'rdevries', 196019, 'Scène du chapitre, jeu de tri')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.bonbons = ART;
})(window.MJ);
