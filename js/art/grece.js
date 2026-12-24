/* Univers « Les Bâtisseurs de Samos » (4e · chapitre 4 Théorème de Pythagore).
   Un chantier de temple au bord de la mer Égée, sur l'île de Samos, où est né Pythagore.
   Palette : bleu égéen, blanc de marbre, terre cuite et or. */
(function (MJ) {
  const O = '#1f2f56', TC = '#c8553d', J = '#f6c445', B = '#2f7fc4', M = '#fbf6e9', V = '#7f9b4b';
  const ART = {};
  const IMG = 'img/grece/';
  ART.img = Object.fromEntries(['hypo', 'chouette', 'escargot', 'amphore', 'vase', 'olivier', 'laurier', 'frondeur'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.vase;       // image du carnet de cours
  ART.img.guide = ART.img.chouette;    // image à droite de la carte du carnet
  ART.mascot = ART.img.hypo;
  ART.mascotAlt = 'Hypo la chèvre, mascotte du chapitre';

  const f = x => Math.round(x * 10) / 10;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Colonne : axe x, pied y, largeur l, hauteur h */
  const colonne = (x, y, l, h, w = 3) => `<path d="M${f(x - l * .42)} ${y} L${f(x - l * .34)} ${f(y - h + l * .4)} H${f(x + l * .34)} L${f(x + l * .42)} ${y} Z" fill="${M}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${f(x - l * .14)} ${y} V${f(y - h + l * .4)} M${f(x + l * .14)} ${y} V${f(y - h + l * .4)}" stroke="#d9cfb4" stroke-width="${w}"/><rect x="${f(x - l * .56)}" y="${f(y - h)}" width="${f(l * 1.12)}" height="${f(l * .4)}" rx="${w}" fill="${M}" stroke="${O}" stroke-width="${w}"/>`;
  ART.colonne = colonne;
  /* Frise de méandres, de x0 à x1 */
  const frise = (x0, x1, y, k = 16, col = TC) => { let d = ''; for (let x = x0; x + k <= x1; x += k) d += `M${f(x)} ${y} v${-k * .75} h${k * .75} v${k * .5} h${-k * .4} v${-k * .25} M${f(x)} ${y} h${k} `; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${f(k * .14)}"/>`; };
  ART.frise = frise;

  /* Temple : coin en bas à gauche (x, y), largeur L, n colonnes de hauteur h */
  const temple = (x, y, L, h, n) => {
    const p = L / n; let c = '';
    for (let i = 0; i < n; i++) c += colonne(x + p * (i + .5), y, p * .52, h);
    return `<rect x="${x + 8}" y="${y - h}" width="${L - 16}" height="${h}" fill="#5a78a8" opacity=".45"/>${c}
      <rect x="${x - 4}" y="${y - h - 30}" width="${L + 8}" height="30" fill="${M}" stroke="${O}" stroke-width="4"/>${frise(x + 6, x + L - 4, y - h - 9, 18)}
      <path d="M${x - 16} ${y - h - 30} L${x + L / 2} ${y - h - 96} L${x + L + 16} ${y - h - 30} Z" fill="${TC}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M${x + 40} ${y - h - 38} L${x + L / 2} ${y - h - 80} L${x + L - 40} ${y - h - 38} Z" fill="${M}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x - 14} ${y} h${L + 28} v14 h-${L + 28} Z M${x - 28} ${y + 14} h${L + 56} v14 h-${L + 56} Z" fill="${M}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  };
  const arbre = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7 0 Q-2 -30 -12 -50 L4 -40 L16 -54 Q6 -26 9 0 Z" fill="#8a6a45" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><g fill="${V}" stroke="${O}" stroke-width="3"><circle cx="-24" cy="-62" r="22"/><circle cx="24" cy="-64" r="23"/><circle cx="0" cy="-84" r="27"/></g><g fill="#4b3b63"><circle cx="-26" cy="-58" r="4"/><circle cx="6" cy="-78" r="4"/><circle cx="28" cy="-60" r="4"/><circle cx="-6" cy="-98" r="4"/></g></g>`;
  /* Voilier grec, coque centrée en (0, 0) */
  const bateau = `<path d="M-60 0 Q-74 -26 -88 -30 Q-70 34 -36 34 H40 Q74 34 86 -14 Q70 0 60 0 Z" fill="${TC}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M0 0 V-92" stroke="${O}" stroke-width="6"/><path d="M-42 -84 H42 Q54 -46 42 -16 H-42 Q-30 -46 -42 -84 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-36 -60 H48 M-34 -38 H48" stroke="${B}" stroke-width="7"/><circle cx="-56" cy="14" r="5" fill="#fff" stroke="${O}" stroke-width="3"/>`;
  /* Corde à nœuds en triangle 3-4-5 : angle droit en (x, y), un intervalle = k */
  const corde = (x, y, k) => { const P = [[x, y], [x + 4 * k, y], [x, y - 3 * k]], n = [4, 5, 3]; let s = ''; P.forEach((p, i) => { const q = P[(i + 1) % 3]; for (let j = 0; j < n[i]; j++) s += `<circle cx="${f(p[0] + (q[0] - p[0]) * j / n[i])}" cy="${f(p[1] + (q[1] - p[1]) * j / n[i])}" r="${f(k * .17)}"/>`; }); return `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="${J}" fill-opacity=".25" stroke="#8a5a2b" stroke-width="${f(k * .15)}" stroke-linejoin="round"/><g fill="${TC}" stroke="${O}" stroke-width="${f(k * .06)}">${s}</g>`; };
  ART.corde = corde;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un temple grec en construction au bord de la mer, avec une corde à nœuds tendue en triangle rectangle">
    <defs><linearGradient id="grCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5db7ec"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#grCiel)"/><circle cx="600" cy="70" r="36" fill="${J}"/><circle class="gr-soleil" cx="600" cy="70" r="50" fill="none" stroke="${J}" stroke-width="8" stroke-dasharray="12 14"/>
    <g fill="#fff" opacity=".9"><ellipse cx="240" cy="62" rx="60" ry="15"/><ellipse cx="282" cy="50" rx="38" ry="17"/><ellipse cx="1090" cy="56" rx="54" ry="13"/></g>
    <path d="M0 236 Q90 176 190 236 Z M420 236 Q500 196 580 236 Z" fill="#9db4cf"/>
    <rect y="234" width="1200" height="190" fill="${B}"/><path d="M660 262 h30 M500 300 h50 M340 340 h60 M200 326 h50 M1110 262 h50" stroke="#a9d6f5" stroke-width="5" stroke-linecap="round"/>
    <g class="gr-vogue"><g transform="translate(580 250) scale(.7)">${bateau}</g></g>
    <path d="M430 430 Q500 318 640 310 L1200 296 V430 Z" fill="#cdbb7f"/><path d="M0 430 V372 Q220 340 470 392 L560 430 Z" fill="#b7c178"/>
    ${temple(700, 306, 330, 118, 6)}
    ${corde(560, 396, 25)}<path d="M560 384 h12 v12" fill="none" stroke="${O}" stroke-width="3"/>
    ${arbre(1130, 336, 1)}${arbre(1076, 344, .7)}
    ${colonne(810, 410, 40, 58)}${im('chouette', 789, 296, 42, 57, 'gr-hoche')}${im('hypo', 690, 318, 80, 94, 'gr-hoche')}
    ${im('amphore', 900, 344, 44, 70)}${im('vase', 950, 352, 34, 64)}<g transform="rotate(90 1040 392)">${colonne(1040, 430, 34, 96)}</g>
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#8ed0f5" stroke="${O}" stroke-width="5"/><path d="M8 66 H92 A45 45 0 0 1 8 66 Z" fill="${B}"/><g stroke-width="3">${[28, 43, 57, 72].map(x => colonne(x, 72, 11, 30, 2.5)).join('')}</g><path d="M14 42 L50 17 L86 42 Z" fill="${TC}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="16" y="72" width="68" height="8" fill="${M}" stroke="${O}" stroke-width="3.5"/></svg>`;

  const tri = (P, c = M, w = 4) => `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><rect x="12" y="84" width="76" height="11" rx="3" fill="${M}" stroke="${O}" stroke-width="4"/><rect x="18" y="26" width="64" height="58" fill="${M}" stroke="${O}" stroke-width="4"/><path d="M8 28 L50 5 L92 28 Z" fill="${TC}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M27 30 V82 M73 30 V82" stroke="#d9cfb4" stroke-width="5"/>${txt(50, 68, num, 34, '#a93f29')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3c2')}${im('amphore', 10, 30, 36, 58)}${im('vase', 56, 30, 32, 58)}${tri([[36, 26], [62, 26], [36, 9]], J, 3)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(B)}${[[32, 34, 19], [72, 28, 13], [66, 66, 21], [26, 74, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d5f0ff" fill-opacity=".9" stroke="#fff" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} ${-r * .4} ${r * .55} ${-r * .4}" stroke="${B}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</svg>`,
    'gr-fronde': () => `<svg viewBox="0 0 100 100">${fond('#e3f3ff')}${tri([[24, 80], [82, 80], [24, 30]])}<path d="M24 30 L82 80" stroke="${TC}" stroke-width="8" stroke-linecap="round"/><path d="M24 70 h10 v10" fill="none" stroke="${O}" stroke-width="3"/><path d="M88 18 L62 46" stroke="${O}" stroke-width="3" stroke-dasharray="5 5"/><circle cx="59" cy="49" r="8" fill="#8b93a5" stroke="${O}" stroke-width="3.5"/></svg>`,
    'gr-mosaique': () => `<svg viewBox="0 0 100 100">${fond('#fff6da')}<path d="M40 60 h24 v24 h-24 Z" fill="${B}" stroke="${O}" stroke-width="3.5"/><path d="M40 60 h-18 v-18 h18 Z" fill="${V}" stroke="${O}" stroke-width="3.5"/><path d="M40 42 L64 60 L82 36 L58 18 Z" fill="${TC}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${tri([[40, 60], [64, 60], [40, 42]], '#fff', 3.5)}<path d="M48 60 v24 M56 60 v24 M40 68 h24 M40 76 h24 M31 42 v18 M22 51 h18" stroke="#fff" stroke-width="1.6"/>${txt(61, 46, '?', 19, '#fff')}</svg>`,
    'gr-corde': () => `<svg viewBox="0 0 100 100">${fond('#e9f2d2')}${corde(20, 78, 15.5)}</svg>`,
    'gr-echelle': () => `<svg viewBox="0 0 100 100">${fond('#cfeaff')}${colonne(76, 86, 24, 70)}<path d="M20 86 L62 26 M30 90 L70 32" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M29 74 l9 6 M38 61 l9 6 M47 48 l9 6 M56 35 l9 6" stroke="#8a5a2b" stroke-width="4"/><path d="M8 88 H92" stroke="${O}" stroke-width="4"/>${txt(27, 40, '?', 28, '#a93f29')}</svg>`,
    'gr-parchemin': () => `<svg viewBox="0 0 100 100">${fond('#ffe3c2')}<path d="M24 20 H78 V80 H24 Z" fill="${M}" stroke="${O}" stroke-width="4"/><rect x="17" y="12" width="68" height="12" rx="6" fill="#e2c68e" stroke="${O}" stroke-width="4"/><rect x="17" y="76" width="68" height="12" rx="6" fill="#e2c68e" stroke="${O}" stroke-width="4"/><path d="M33 36 H69 M33 47 H50 M33 69 H58" stroke="${O}" stroke-width="4" stroke-linecap="round"/><rect x="50" y="50" width="26" height="12" rx="3" fill="${J}" stroke="${O}" stroke-width="3"/></svg>`,
    'gr-escargot': () => { let s = '', a = 2.6; const P = [[Math.cos(a), Math.sin(a)]]; for (let n = 1; n < 12; n++) { a += Math.atan(1 / Math.sqrt(n)); const r = Math.sqrt(n + 1); P.push([r * Math.cos(a), r * Math.sin(a)]); } const X = [0, ...P.map(p => p[0])], Y = [0, ...P.map(p => p[1])], mil = L => (Math.min(...L) + Math.max(...L)) / 2, k = 76 / Math.max(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)), Q = P.map(p => [50 + (p[0] - mil(X)) * k, 50 + (p[1] - mil(Y)) * k].map(f)), c0 = [50 - mil(X) * k, 50 - mil(Y) * k].map(f); for (let i = 0; i < 11; i++) s += tri([c0, Q[i], Q[i + 1]], ['#ffd9a0', '#f6a65a', '#e2743f'][i % 3], 2.4); return `<svg viewBox="0 0 100 100">${fond('#e9f2d2')}${s}</svg>`; }
  };

  /* Grandes jarres (pour le jeu de tri) */
  const TEINTE = { 'Théorème': '#2f7fc4', 'Réciproque': '#5c8a3a', 'Contraposée': '#c8553d' };
  ART.chest = label => { const c = TEINTE[label] || B; return `<div class="gr-jarre" aria-hidden="true"><svg viewBox="0 0 200 180"><path d="M56 40 Q18 40 30 84 M144 40 Q182 40 170 84" fill="none" stroke="${O}" stroke-width="16"/><path d="M56 40 Q18 40 30 84 M144 40 Q182 40 170 84" fill="none" stroke="${c}" stroke-width="7"/><path d="M70 12 H130 L124 44 Q182 62 172 110 Q162 154 122 160 L128 174 H72 L78 160 Q38 154 28 110 Q18 62 76 44 Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><rect x="62" y="6" width="76" height="14" rx="6" fill="${c}" stroke="${O}" stroke-width="5"/>${frise(66, 136, 150, 17, M)}<path d="M50 62 H150" stroke="${M}" stroke-width="4"/></svg><span class="gr-jarre-nom">${label}</span></div>`; };

  /* Décor du jeu de bulles : le fond de la mer, avec des ruines */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="grMer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8bd3ee"/><stop offset="1" stop-color="#2b76b5"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#grMer)"/><path d="M120 0 L40 500 H180 L230 0 Z M480 0 L520 500 H640 L570 0 Z" fill="#fff" opacity=".12"/>
    <path d="M0 440 Q200 402 420 436 T800 424 V500 H0 Z" fill="#e8d6a0"/><g opacity=".92">${colonne(110, 446, 46, 190)}${colonne(690, 440, 46, 150)}<g transform="rotate(78 230 440)">${colonne(230, 470, 34, 110)}</g></g>
    ${im('amphore', 560, 372, 50, 80)}${im('vase', 40, 392, 38, 72)}</svg>`;

  /* La corne à bulles (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-20 -9 Q14 -8 46 -20 V20 Q14 8 -20 9 Z" fill="${J}"/><path d="M12 -11 V11" stroke-width="5"/></g>
    <path d="M-30 56 L-15 4 H15 L30 56 Z" fill="${TC}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${frise(-19, 20, 44, 13, M)}<circle r="10" fill="${M}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('hypo.png', 'Cartoon goat', 'lemmling', '17824/cartoon-goat', 'Mascotte, scène du chapitre, mini-jeux'),
    cr('chouette.png', 'owl', 'felipex', '28075/owl', 'Scène du chapitre, carte du carnet de cours, mini-jeux'),
    cr('escargot.png', 'snail - coloured', 'frankes', '214781/snail-coloured', 'L’escargot de Pythagore'),
    cr('amphore.png', 'Greek Amphora 2 Remix', 'Merlin2525', '170781/greek-amphora-2-remix', 'Scène du chapitre, jeu de tir'),
    cr('vase.png', 'Amphora', 'oksmith', '298212/amphora', 'Carnet de cours, scène du chapitre, jeu de tir'),
    cr('olivier.png', 'olive branch', 'chatard', '238689/olive-branch', 'Le parchemin de la preuve'),
    cr('laurier.png', 'Green Laurel Wreath', 'GDJ', '227362/green-laurel-wreath', 'La corde des bâtisseurs'),
    cr('frondeur.png', 'Greek Slinger - Colour Version', 'Technopeasant', '342575/greek-slinger-colour-version', 'La fronde de l’hypoténuse')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.grece = ART;
})(window.MJ);
