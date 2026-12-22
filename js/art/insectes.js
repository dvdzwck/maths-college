/* Univers « La Fourmilière des puissances » (3e · chapitre 18 Puissances et écriture scientifique).
   Le monde des insectes : la colonie se multiplie de chambre en chambre, la chenille compte les facteurs,
   la sauterelle bondit sur les puissances de 10 et la coccinelle joue la virgule.
   Palette : vert prairie, rouge fourmi, jaune soleil, terre claire. Contours brun foncé épais. */
(function (MJ) {
  const O = '#3a2412'; // couleur des contours (brun foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/insectes/. */
  const IMG = 'img/insectes/';
  ART.img = Object.fromEntries(['fourmi', 'coccinelle', 'chenille', 'papillon', 'abeille', 'escargot', 'champignon', 'feuille', 'sauterelle', 'libellule', 'loupe', 'araignee'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.feuille;      // image du carnet de cours
  ART.img.guide = ART.img.loupe;         // image à droite de la carte du carnet
  ART.mascot = ART.img.fourmi;
  ART.mascotAlt = 'La fourmi rouge aux chaussures jaunes, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  /* Puissance dans un dessin : base puis exposant plus petit et surélevé */
  const pw = (b, e, taille) => `${b}<tspan font-size="${taille * .65}" dy="${-taille * .38}">${e}</tspan>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Petite fourmi dessinée (largeur 40, centrée en 0) */
  const mini = `<path d="M-4 0 L-9 10 M0 0 V11 M4 0 L9 10 M12 -6 L18 -13 M14 -5 L21 -9" stroke="${O}" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="-11" cy="-2" rx="9" ry="6.5"/><ellipse cx="1" cy="-1" rx="5" ry="4"/><circle cx="11" cy="-3" r="6"/><circle cx="13" cy="-4" r="1.6" fill="#fff"/>`;
  ART.symbole = `<g id="fm-mini">${mini}</g>`;
  const fourmi = (x, y, e = 1, sens = 1) => `<g transform="translate(${x} ${y}) scale(${e * sens} ${e})" fill="#a92f18">${mini}</g>`;

  /* Chambre du nid, avec n fourmis et une puissance de 3 */
  function chambre(x, y, rx, ry, n, exp, cols, e) {
    let s = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#f0cf9c" stroke="${O}" stroke-width="5"/>`;
    const rows = Math.ceil(n / cols), dx = 42 * e, dy = 27 * e;
    for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), dans = r === rows - 1 ? n - r * cols : cols; s += fourmi(x + (i % cols - (dans - 1) / 2) * dx, y + 12 + (r - (rows - 1) / 2) * dy, e, r % 2 ? -1 : 1); }
    return `${s}<g transform="translate(${x} ${y - ry})"><rect x="-32" y="-17" width="64" height="34" rx="10" fill="#fff" stroke="${O}" stroke-width="4"/>${txt(0, 10, pw(3, exp, 25), 25, '#a92f18')}</g>`;
  }
  const herbe = (x1, x2, y, c) => { let d = ''; for (let x = x1; x < x2; x += 14) d += `M${x} ${y} q3 -16 ${x % 28 ? 8 : -4} -24 q0 14 2 24 `; return `<path d="${d}" fill="${c}" stroke="${O}" stroke-width="2"/>`; };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une fourmilière vue en coupe : quatre chambres reliées contiennent 1, 3, 9 et 27 fourmis, notées 3 exposant 0, 1, 2 et 3 ; au-dessus, une prairie avec un champignon, une abeille et un papillon">
    <rect width="1200" height="420" fill="#bfe9ff"/>
    <circle cx="1110" cy="52" r="34" fill="#ffd84a" stroke="${O}" stroke-width="4"/>
    <path d="M0 150 Q160 118 330 146 T640 140 T960 142 T1200 132 V420 H0 Z" fill="#6cc04a" stroke="${O}" stroke-width="5"/>
    <path d="M520 150 Q600 128 634 66 Q655 40 676 66 Q712 128 800 150 Z" fill="#b67a43" stroke="${O}" stroke-width="5"/>
    <path d="M0 172 Q300 156 600 168 T1200 160 V420 H0 Z" fill="#9c6436" stroke="${O}" stroke-width="5"/>
    <g fill="#7f4e28">${[[60, 330, 16], [190, 390, 22], [420, 395, 14], [560, 380, 18], [860, 400, 15], [1160, 210, 12], [470, 210, 13], [880, 196, 11]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .6}"/>`).join('')}</g>
    ${herbe(6, 500, 152, '#4a9d2c')}${herbe(820, 1196, 146, '#4a9d2c')}
    <!-- galeries -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M655 58 V210 L615 320 M655 210 L770 310 L950 310" stroke="${O}" stroke-width="36"/><path d="M655 58 V210 L615 320 M655 210 L770 310 L950 310" stroke="#f0cf9c" stroke-width="26"/></g>
    ${chambre(655, 214, 58, 36, 1, 0, 1, 1)}
    ${chambre(612, 334, 68, 42, 3, 1, 3, .8)}
    ${chambre(766, 334, 74, 50, 9, 2, 3, .72)}
    ${chambre(952, 308, 104, 78, 27, 3, 6, .7)}
    <!-- la file des ouvrières -->
    <g class="fm-file">${[520, 570, 612].map((x, i) => fourmi(x, [139, 124, 92][i], .85)).join('')}</g>
    <image href="${ART.img.champignon}" x="850" y="54" width="98" height="91"/>
    <image href="${ART.img.escargot}" x="960" y="86" width="84" height="52"/>
    <image href="${ART.img.chenille}" x="1068" y="104" width="92" height="43"/>
    <image href="${ART.img.papillon}" x="740" y="16" width="84" height="76" class="fm-vole"/>
    <image href="${ART.img.abeille}" x="536" y="14" width="64" height="64" class="fm-vole fm-vole2"/>
    <image href="${ART.img.libellule}" x="966" y="14" width="92" height="52" class="fm-vole"/>
  </svg>`;

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#dff5c8" stroke="${O}" stroke-width="4"/>
    <path d="M12 90 Q36 82 44 48 Q50 38 56 48 Q64 82 88 90 Z" fill="#b67a43" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 36, pw(10, 'n', 26), 26, '#a92f18')}${fourmi(50, 78, .9)}</svg>`;

  const goutte = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d8f3ff" stroke="${O}" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} -${r * .4} ${r * .5} -${r * .4}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(x, y + taille * .38, t, taille)}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une feuille avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M10 88 Q4 30 52 16 Q80 8 92 10 Q96 62 66 82 Q42 96 18 82" fill="#7ccb4e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M10 90 Q40 50 84 18" stroke="${O}" stroke-width="3" fill="none"/>
      <circle cx="52" cy="52" r="20" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(52, 60, num, String(num).length > 2 ? 18 : 23)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="20" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 22 v29" stroke="${O}" stroke-width="3"/>${txt(21, 43, pw(2, 3, 20), 20, '#a92f18')}${txt(55, 43, '8', 20, '#2f7d18')}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="52" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 54 v29" stroke="${O}" stroke-width="3"/>${txt(45, 74, 'kilo', 13, '#2f7d18')}${txt(79, 75, pw(10, 3, 18), 18, '#a92f18')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#b67a43')}${[[24, '−'], [50, '0,1'], [76, '1+']].map(([x, t]) => `<path d="M${x - 11} 88 V62 a11 12 0 0 1 22 0 V88 Z" fill="#3a2412"/>${txt(x, 79, t, 14, '#ffd84a')}`).join('')}
      <ellipse cx="50" cy="26" rx="17" ry="12" fill="#ffd84a" stroke="${O}" stroke-width="3"/>${txt(50, 32, pw(2, '−1', 16), 16)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#c8f0a8')}${goutte(34, 34, 18, pw(5, 2, 17), 17)}${goutte(70, 30, 14, '25', 15)}${goutte(64, 62, 11, '10', 12)}<path d="M14 90 Q30 66 50 90 Z M44 90 Q66 74 88 90 Z" fill="#4a9d2c" stroke="${O}" stroke-width="3"/></svg>`,
    'fm-nid': () => `<svg viewBox="0 0 100 100">${fond('#f0cf9c')}${fourmi(24, 24, .8)}<path d="M38 24 h12 m-5 -5 l6 5 l-6 5" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>${[[64, 20], [82, 20], [73, 34]].map(([x, y]) => fourmi(x, y, .45)).join('')}
      ${Array.from({ length: 9 }, (_, i) => fourmi(20 + i % 5 * 15 + (i > 4 ? 7 : 0), 58 + (i > 4 ? 13 : 0), .36)).join('')}${txt(50, 93, pw(3, '?', 20), 20, '#a92f18')}</svg>`,
    'fm-chenille': () => `<svg viewBox="0 0 100 100">${fond('#dff5c8')}${[84, 67, 50].map((x, i) => `<circle cx="${x}" cy="${[56, 52, 56][i]}" r="13" fill="#8fce3f" stroke="${O}" stroke-width="3"/>${txt(x, [62, 58, 62][i], '2', 16)}`).join('')}
      <circle cx="28" cy="52" r="17" fill="#a7e04f" stroke="${O}" stroke-width="3"/><circle cx="22" cy="49" r="4.5" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="33" cy="49" r="4.5" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="22" cy="50" r="2"/><circle cx="33" cy="50" r="2"/><path d="M22 60 q6 5 11 0 M20 37 l-5 -10 M34 36 l4 -10" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(66, 90, pw(2, 3, 20), 20, '#a92f18')}</svg>`,
    'fm-bonds': () => `<svg viewBox="0 0 100 100">${fond('#bfe9ff')}<ellipse cx="25" cy="78" rx="19" ry="10" fill="#7ccb4e" stroke="${O}" stroke-width="3"/><ellipse cx="74" cy="66" rx="20" ry="11" fill="#7ccb4e" stroke="${O}" stroke-width="3"/>
      ${txt(25, 84, pw(10, 0, 15), 15)}${txt(73, 72, pw(10, 3, 15), 15)}<path d="M26 64 Q48 40 68 52" stroke="${O}" stroke-width="3" stroke-dasharray="5 5" fill="none"/><image href="${ART.img.sauterelle}" x="34" y="8" width="42" height="35"/></svg>`,
    'fm-virgule': () => `<svg viewBox="0 0 100 100">${fond('#fff3c2')}${txt(27, 56, '5', 40)}${txt(76, 56, '2', 40)}<image href="${ART.img.coccinelle}" x="37" y="38" width="28" height="22"/>${txt(50, 88, `× ${pw(10, 4, 20)}`, 20, '#a92f18')}</svg>`,
    'fm-defile': () => `<svg viewBox="0 0 100 100">${fond('#e8f7d8')}${fourmi(17, 70, .45)}<image href="${ART.img.coccinelle}" x="27" y="57" width="22" height="18"/><image href="${ART.img.papillon}" x="51" y="42" width="38" height="34"/>
      ${txt(27, 40, '&lt;', 22, '#a92f18')}${txt(51, 32, '&lt;', 22, '#a92f18')}<path d="M10 78 H90" stroke="${O}" stroke-width="4" stroke-linecap="round"/>${txt(50, 93, 'petit → grand', 11)}</svg>`
  };

  /* Tête de la chenille, pour la chenille aux facteurs */
  ART.tete = `<svg class="fm-tete" viewBox="0 0 70 74" aria-hidden="true"><path d="M24 20 L16 5 M44 19 L51 5" stroke="${O}" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="5" r="4"/><circle cx="51" cy="5" r="4"/>
    <circle cx="35" cy="44" r="26" fill="#a7e04f" stroke="${O}" stroke-width="4"/><g fill="#fff" stroke="${O}" stroke-width="2.5"><circle cx="26" cy="39" r="7"/><circle cx="44" cy="39" r="7"/></g><circle cx="27" cy="40" r="3"/><circle cx="45" cy="40" r="3"/><path d="M26 54 q9 8 18 0" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;

  /* Galerie du jeu de tri, avec son étiquette */
  ART.chest = label => `<div class="fm-galerie" aria-hidden="true"><svg viewBox="0 0 200 150"><path d="M6 146 Q14 60 64 26 Q100 4 136 26 Q186 60 194 146 Z" fill="#b67a43" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M52 146 V106 a48 46 0 0 1 96 0 V146 Z" fill="#3a2412"/><g transform="translate(100 128)">${fourmi(0, 0, 1.3)}</g><circle cx="40" cy="96" r="5" fill="#8a5528"/><circle cx="164" cy="104" r="6" fill="#8a5528"/></svg><span class="fm-etiq">${label}</span></div>`;

  /* Décor du jeu de bulles : la prairie au petit matin */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="fm-aube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9ff"/><stop offset="1" stop-color="#fff6cf"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#fm-aube)"/>
    <path d="M0 400 Q200 360 420 398 T800 384 V500 H0 Z" fill="#a4dc7c"/><path d="M0 446 Q240 410 480 442 T800 432 V500 H0 Z" fill="#6cc04a"/>
    ${[40, 130, 250, 590, 690, 770].map((x, i) => `<path d="M${x} 500 Q${x + (i % 2 ? 26 : -22)} 380 ${x + (i % 2 ? 60 : -40)} ${300 + i * 14} Q${x + (i % 2 ? 44 : 0)} 400 ${x + 16} 500 Z" fill="#4a9d2c" opacity=".75"/>`).join('')}
    <image href="${ART.img.champignon}" x="70" y="386" width="96" height="89"/><image href="${ART.img.araignee}" x="636" y="414" width="80" height="48"/></svg>`;

  /* La fleur qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M0 -8 H36 L54 -15 V15 L36 8 H0 Z" fill="#ffb02e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>
    ${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-19" rx="10" ry="13" transform="rotate(${a})" fill="#ff8fc0" stroke="${O}" stroke-width="3"/>`).join('')}<circle r="14" fill="#ffd84a" stroke="${O}" stroke-width="4"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('fourmi.png', 'Cartoon Ant Art', 'vectorsme', '181965', 'Mascotte : page du chapitre, écrans de fin, le défilé des tailles'),
    credit('coccinelle.png', 'Cartoon Ladybug', 'Martouf', '97201', 'La coccinelle virgule, le défilé des tailles'),
    credit('chenille.png', 'Smiling Caterpillar', 'oldifluff', '265891', 'Scène du chapitre'),
    credit('sauterelle.png', 'Cartoon Grasshopper', 'StudioFibonacci', '28477', 'Les bonds de la sauterelle, le défilé des tailles'),
    credit('papillon.png', 'Cartoon Butterfly', 'vectorsme', '181967', 'Scène du chapitre, le défilé des tailles'),
    credit('abeille.png', 'Bumble Bee', 'KAMC', '191898', 'Scène du chapitre, le défilé des tailles'),
    credit('libellule.png', 'Dragonfly Cartoon', 'GDJ', '221151', 'Scène du chapitre'),
    credit('escargot.png', 'Snail Orange', 'Scout', '196134', 'Scène du chapitre'),
    credit('champignon.png', 'Mushroom', 'nicubunu', '22243', 'Scène du chapitre, les gouttes de rosée'),
    credit('feuille.png', 'Leaf - Green Simple Leaf', 'simpletutorials_net', '184738', 'Carnet de cours'),
    credit('loupe.png', 'Kawaii magnifying glass', 'mvolz', '272880', 'Carte du carnet de cours'),
    credit('araignee.png', 'Cute Spider Illustration', 'SunKing2', '334227', 'Les gouttes de rosée')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.insectes = ART;
})(window.MJ);
