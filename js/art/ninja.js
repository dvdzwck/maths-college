/* Univers « Le Dojo des lettres masquées » (4e · chapitre 7 Calcul littéral).
   Un dojo au clair de lune : portiques rouges, bambous, lanternes, gong, et Kata le hibou ninja.
   Palette : bleu nuit, rouge laqué, papier crème et vert tatami. */
(function (MJ) {
  const N = '#20264a', R = '#b3202c', J = '#f2c75c', C = '#fdf4e0', V = '#8fbf5a';
  const ART = {};
  const IMG = 'img/ninja/';
  ART.img = Object.fromEntries(['hibou', 'ninja', 'eleve', 'planche', 'gong', 'lampion', 'bambou', 'bonsai', 'parchemin', 'shuriken'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.parchemin;    // image du carnet de cours
  ART.img.guide = ART.img.ninja;         // image à droite de la carte du carnet
  ART.mascot = ART.img.hibou;
  ART.mascotAlt = 'Kata le hibou ninja, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const it = t => String(t).replace(/x/g, '<tspan font-family="STIX Two Text, Cambria Math, serif" font-style="italic">x</tspan>');
  const txt = (x, y, t, taille = 16, col = N) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${it(t)}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${N}" stroke-width="4"/>`;
  /* Portique (torii) dans un cadre de 160 × 130 */
  const torii = `<g stroke="${N}" stroke-width="4" stroke-linejoin="round"><path d="M34 36 L28 126 H44 L48 36 Z M126 36 L132 126 H116 L112 36 Z" fill="${R}"/><rect x="18" y="46" width="124" height="13" fill="${R}"/><path d="M4 8 Q80 28 156 8 L150 30 Q80 42 10 30 Z" fill="#d23a3f"/></g>`;
  /* Toit de dojo de largeur w, centré en (x, y) */
  const toit = (x, y, w, h, c = '#39406e') => `<path d="M${x - w / 2} ${y + h} Q${x - w * .32} ${y + h * .8} ${x - w * .24} ${y} H${x + w * .24} Q${x + w * .32} ${y + h * .8} ${x + w / 2} ${y + h} L${x + w / 2 - 14} ${y + h + 14} H${x - w / 2 + 14} Z" fill="${c}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un dojo au clair de lune : un portique rouge, des bambous, des lanternes, un gong et deux ninjas">
    <defs><linearGradient id="njCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262d5c"/><stop offset=".7" stop-color="#7a5a94"/><stop offset="1" stop-color="#e58f7b"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#njCiel)"/><circle cx="560" cy="92" r="52" fill="#fff3cf"/>
    ${[[470, 50], [640, 40], [690, 110], [1130, 34], [1010, 26], [505, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff3cf"/>`).join('')}
    <path d="M330 340 L520 190 L640 280 L760 170 L980 340 Z" fill="#4b3f78"/><path d="M728 200 L760 170 L800 201 L776 210 L758 198 L742 212 Z" fill="#f2dfe6"/>
    <rect y="334" width="1200" height="86" fill="#6f8f4a"/><path d="M0 334 H1200" stroke="${N}" stroke-width="5"/>
    <g><rect x="806" y="196" width="300" height="146" fill="${C}" stroke="${N}" stroke-width="5"/>${[866, 926, 986, 1046].map(x => `<path d="M${x} 196V342" stroke="${N}" stroke-width="4"/>`).join('')}<path d="M806 244H1106 M806 292H1106" stroke="${N}" stroke-width="2.5"/><rect x="928" y="198" width="116" height="144" fill="#5a2a2e"/>${toit(956, 128, 400, 62)}${toit(956, 66, 250, 54)}</g>
    ${im('lampion', 826, 200, 34, 78, 'nj-lampion')}${im('lampion', 1056, 200, 34, 78, 'nj-lampion')}
    <g transform="translate(470 176) scale(1.36)">${torii}</g>
    ${im('bambou', 1112, 96, 100, 254)}${im('bambou', 404, 150, 78, 198)}
    ${im('gong', 698, 246, 108, 106)}
    ${im('ninja', 548, 262, 96, 122)}${im('bonsai', 896, 292, 84, 97)}${im('eleve', 812, 306, 68, 99)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#7a5a94" stroke="${N}" stroke-width="5"/>${im('hibou', 14, 12, 72, 75)}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${im('shuriken', 1, 1, 98, 98)}<circle cx="50" cy="50" r="23" fill="${C}" stroke="${N}" stroke-width="4"/>${txt(50, 59, num, 25, R)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">${fond(J)}<g transform="rotate(-8 50 50)"><rect x="8" y="30" width="84" height="40" rx="8" fill="${C}" stroke="${N}" stroke-width="4"/><path d="M50 30V70" stroke="${N}" stroke-width="3"/>${txt(29, 55, '3(x+2)', 12, R)}${txt(71, 55, '3x+6', 14)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#c9b6dc')}<g transform="translate(8 26) scale(.26)">${torii}</g><g transform="translate(51 26) scale(.26)">${torii}</g>${txt(29, 80, '+', 32)}${txt(72, 80, '×', 32, R)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#4b4a86')}${im('lampion', 14, 10, 30, 68)}${im('lampion', 54, 20, 34, 78)}${txt(29, 50, '6x', 14, '#fff')}${txt(71, 65, 'x²', 16, '#fff')}</svg>`,
    'nj-intrus': () => `<svg viewBox="0 0 100 100">${fond(V)}${im('eleve', 10, 14, 36, 52)}${im('eleve', 54, 14, 36, 52)}${im('ninja', 30, 38, 42, 54)}<circle cx="78" cy="78" r="13" fill="${R}" stroke="${N}" stroke-width="3.5"/>${txt(78, 85, '?', 20, '#fff')}</svg>`,
    'nj-shuriken': () => `<svg viewBox="0 0 100 100">${fond('#f0b9a8')}${[[70, 30], [70, 72]].map(([x, y]) => `<g stroke="${N}" stroke-width="3"><circle cx="${x}" cy="${y}" r="17" fill="#fff"/><circle cx="${x}" cy="${y}" r="10" fill="${R}"/></g>`).join('')}${im('shuriken', 10, 34, 34, 34)}<path d="M44 44 L54 36 M44 58 L54 66" stroke="${N}" stroke-width="4" stroke-linecap="round"/></svg>`,
    'nj-tatamis': () => `<svg viewBox="0 0 100 100">${fond(C)}${[0, 1, 2].map(i => `<g stroke="${N}" stroke-width="3"><rect x="14" y="${20 + i * 21}" width="48" height="19" rx="2" fill="${V}"/><rect x="65" y="${20 + i * 21}" width="21" height="19" rx="2" fill="${J}"/></g>`).join('')}${txt(38, 55, 'x', 18)}${txt(75.5, 55, '1', 15)}</svg>`,
    'nj-planche': () => `<svg viewBox="0 0 100 100">${fond('#e8c79a')}${im('planche', 24, 6, 55, 86)}</svg>`,
    'nj-sensei': () => `<svg viewBox="0 0 100 100">${fond('#c9b6dc')}${im('parchemin', 8, 12, 50, 66)}${txt(33, 42, 'x', 22)}${txt(33, 64, '↓', 20, R)}${im('hibou', 46, 40, 48, 50)}</svg>`
  };

  /* Les deux portiques (jeu de tri) */
  ART.chest = label => `<div class="nj-portique" aria-hidden="true"><svg viewBox="0 0 160 134">${torii}${txt(80, 108, label === 'Somme' ? '+' : '×', 58, label === 'Somme' ? '#2f6b34' : R)}</svg><span>${label}</span></div>`;

  /* Décor du jeu de bulles : la cour du dojo, la nuit */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#4b4a86"/><circle cx="640" cy="110" r="46" fill="#fff3cf"/><path d="M0 420 L170 250 L300 350 L470 220 L800 430 Z" fill="#3b3a70"/>
    ${im('bambou', 20, 190, 96, 244)}${im('bambou', 690, 210, 90, 228)}<g transform="translate(300 268) scale(1.24)" opacity=".85">${torii}</g>
    <rect y="424" width="800" height="76" fill="#5d7a3e"/><path d="M0 424H800" stroke="${N}" stroke-width="4"/>${im('hibou', 150, 330, 100, 104)}${im('gong', 560, 332, 104, 102)}</svg>`;

  /* Le lance-shurikens (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${N}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-11" width="56" height="22" rx="8" fill="${V}"/><path d="M6 -11V11 M24 -11V11"/><ellipse cx="42" cy="0" rx="6" ry="13" fill="#5f8a35"/></g>
    <path d="M-34 56 Q-30 8 0 8 Q30 8 34 56 Z" fill="${R}" stroke="${N}" stroke-width="4"/><circle r="10" fill="${J}" stroke="${N}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('hibou.png', 'Little owl NINJA', 'SHUI', 291673, 'Mascotte, jeu de tir, le tour du maître'),
    cr('ninja.png', 'Plump ninja', 'laobc', 65167, 'Scène du chapitre, carte du carnet, l’intrus masqué, les deux cibles'),
    cr('eleve.png', 'A Simple Cartoon Ninja', 'j4p4n', 196321, 'Scène du chapitre, l’intrus masqué'),
    cr('planche.png', 'Karate girl breaks board', 'PackardJennings', 8798, 'La planche à casser'),
    cr('gong.png', 'Gong - Colour', 'j4p4n', 303150, 'Scène du chapitre, jeu de tir'),
    cr('lampion.png', 'Paper lantern', 'anarres', 300450, 'Scène du chapitre, icône du jeu de tir'),
    cr('bambou.png', 'Bamboo', 'cyberscooty', 171672, 'Scène du chapitre, jeu de tir'),
    cr('bonsai.png', 'Bonsai - Colour', 'j4p4n', 314084, 'Scène du chapitre'),
    cr('parchemin.png', 'Old Scroll', 'Arvin61r58', 237395, 'Carnet de cours, le tour du maître'),
    cr('shuriken.png', 'Shuriken', 'daPhyre', 124303, 'Icônes des exercices, les deux cibles')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.ninja = ART;
})(window.MJ);
