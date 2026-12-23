/* Univers « L'Étang des grands bonds » (6e · chapitre 17 Repérage sur une demi-droite graduée).
   Un étang vu de la berge : une demi-droite graduée posée sur l'eau, un nénuphar au-dessus de chaque graduation,
   et des grenouilles qui sautent de nénuphar en nénuphar. Mascotte : Rainette, la grenouille.
   Palette : vert d'eau, bleu lagon, rose des nénuphars, jaune soleil. Contours vert très foncé épais. */
(function (MJ) {
  const O = '#17402f'; // couleur des contours (vert très foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/etang/. */
  const IMG = 'img/etang/';
  ART.img = Object.fromEntries(['grenouille', 'chanteuse', 'crapaud', 'libellule', 'mouche', 'escargot', 'canard', 'tortue', 'heron', 'nymphea', 'tetard'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.nymphea;       // image du carnet de cours
  ART.img.guide = ART.img.tortue;         // image à droite de la carte du carnet
  ART.mascot = ART.img.grenouille;
  ART.mascotAlt = 'Rainette la grenouille, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, attr = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}" ${attr}/>`;
  /* Feuille de nénuphar : (x, y) est son centre, r son demi-grand axe */
  const feuille = (x, y, r, c = '#4fae5a', trait = 3) => `<path d="M${x} ${y}L${x + r * .95} ${y - r * .12}A${r} ${r * .36} 0 1 1 ${x + r * .62} ${y - r * .28}Z" fill="${c}" stroke="${O}" stroke-width="${trait}" stroke-linejoin="round"/>`;
  const fleur = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0Q-26 -4 -24 -20Q-8 -18 0 0Q8 -18 24 -20Q26 -4 0 0Z" fill="#f08cb4"/><path d="M0 0Q-16 -14 -10 -28Q0 -22 0 0Q0 -22 10 -28Q16 -14 0 0Z" fill="#f7b5cf"/><path d="M0 0Q-9 -16 0 -32Q9 -16 0 0Z" fill="#ffe3ee"/></g>`;
  const roseau = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 0Q-4 -60 -22 -92M0 0Q6 -54 26 -80" fill="none" stroke="#3b8f4e" stroke-width="7" stroke-linecap="round"/><path d="M0 0V-118" stroke="${O}" stroke-width="4"/><rect x="-7" y="-112" width="14" height="42" rx="7" fill="#8a5a2c" stroke="${O}" stroke-width="3"/></g>`;
  const vagues = (y, W, c = '#a8e0ea') => `<path d="${Array.from({ length: Math.ceil(W / 160) }, (_, i) => `M${20 + i * 160} ${y + (i % 2) * 12}q20 -9 40 0t40 0`).join('')}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  Object.assign(ART, { feuille, fleur, roseau });

  /* ================= L'étang gradué des mini-jeux =================
     mare({ debut, pas, n, labels, perso: { i, de, img }, points: [{ i, img, nom }], bonds: [{ de, a, texte, coul }], vises: [i…], bandes: [[i, couleur]], nom })
     Les positions i sont comptées en intervalles. Largeur 640 ; ART.mareX(o, i) donne l'abscisse d'une position dans le dessin,
     ART.mareI(o, x) la position la plus proche. perso.de : la grenouille arrive en sautant depuis cette position. */
  const W = 640, G = 46, L = W - 2 * G - 10, SOL = 178;
  ART.mareX = (o, i) => G + i * L / o.n;
  ART.mareI = (o, x) => (x - G) * o.n / L;
  ART.mare = o => {
    const { texte, plus, fois } = MJ.Grad, x = i => ART.mareX(o, i), dx = L / o.n, r = Math.min(26, dx * .44), y = SOL - 32;
    const lab = o.labels.map(l => (Array.isArray(l) ? l : [l, texte(plus(o.debut, fois(o.pas, l)))]));
    let s = `<svg class="et-mare" viewBox="0 0 ${W} 236" role="img" aria-label="${o.nom || 'L’étang et sa demi-droite graduée'}"><rect width="${W}" height="236" fill="#d8f3f2"/><path d="M0 74Q120 58 260 70T520 66T640 74V120H0Z" fill="#9bd77f" stroke="${O}" stroke-width="3"/>
      ${roseau(24, 112, .62)}${roseau(52, 108, .5)}${roseau(612, 110, .62)}<path d="M0 104Q160 94 320 104T640 102V236H0Z" fill="#6cc5d9" stroke="${O}" stroke-width="3"/>${vagues(124, W)}
      <path d="M0 ${SOL + 1}H640V236H0Z" fill="#fffbe9"/>`;
    (o.bandes || []).forEach(([i, c]) => { s += `<rect x="${x(i)}" y="106" width="${dx}" height="${SOL - 106}" fill="${c}"/>`; });
    s += `<path d="M${o.debut.n ? 0 : x(0)} ${SOL}H${W - 8}" stroke="${O}" stroke-width="4.5"/><path d="M${W - 3} ${SOL}l-15 -8v16z" fill="${O}"/>`;
    for (let i = 0; i <= o.n; i++) {
      const g = lab.some(l => l[0] === i);
      s += `<path d="M${x(i)} ${SOL - (g ? 13 : 9)}V${SOL + (g ? 14 : 9)}" stroke="${O}" stroke-width="${g ? 5 : 3}"/>`;
      if (!o.sansFeuilles) s += feuille(x(i), y, r, g ? '#2f8f4c' : '#62c06a', 2.5);
    }
    lab.forEach(([i, t]) => { s += txt(x(i), SOL + 43, t, 30); });
    (o.vises || []).forEach(i => { s += `<path d="M${x(i)} ${SOL + 12}l-9 15h18z" fill="#b8336a" stroke="${O}" stroke-width="2"/>`; });
    (o.bonds || []).forEach(b => {
      const a = x(b.de), c = x(b.a), m = (a + c) / 2, k = c > a ? 1 : -1, col = b.coul || '#b8336a';
      s += `<path d="M${a} ${y - 8}Q${m} ${y - 124} ${c} ${y - 10}" fill="none" stroke="#fff" stroke-width="9"/><path d="M${a} ${y - 8}Q${m} ${y - 124} ${c} ${y - 10}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="10 7"/><path d="M${c} ${y - 6}l${-15 * k} -10l${15 * k} -9z" fill="${col}"/>`;
      if (b.texte) { const l = 20 + String(b.texte).length * 14; s += `<rect x="${m - l / 2}" y="${y - 90}" width="${l}" height="35" rx="9" fill="#fff" stroke="${col}" stroke-width="3"/>${txt(m, y - 63, b.texte, 26, col)}`; }
    });
    (o.points || []).forEach(p => {
      if (p.img) s += img(p.img, x(p.i) - 27, y - 52, 54, 54);
      if (p.nom) s += `<circle cx="${x(p.i)}" cy="${p.img ? y - 68 : y - 14}" r="17" fill="#ffd75e" stroke="${O}" stroke-width="3"/>${txt(x(p.i), (p.img ? y - 68 : y - 14) + 9, p.nom, 25)}`;
    });
    if (o.perso) {
      const p = o.perso, d = p.de == null ? 0 : x(p.de) - x(p.i);
      s += `<g ${d ? `class="et-bond" style="--dx:${d}px;--mi:${d / 2}px"` : ''}>${img(p.img || 'grenouille', x(p.i) - 30, y - 56, 60, 60)}</g>`;
    }
    return s + '</svg>';
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    const x = i => 470 + i * 136;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un étang avec une demi-droite graduée de 0 à 5 : une grenouille saute du nénuphar 1 au nénuphar 2,5 ; un héron, une libellule et un canard regardent">
    <rect width="1200" height="420" fill="#cfeff2"/><circle cx="1120" cy="58" r="34" fill="#ffd75e" stroke="${O}" stroke-width="4"/>
    <g fill="#fff" stroke="${O}" stroke-width="3"><path d="M560 66q4 -26 32 -22q14 -24 42 -10q30 -4 30 24q0 14 -18 14H574q-14 0 -14 -6z"/><path d="M880 52q4 -20 26 -18q12 -18 34 -8q22 -2 24 18q0 12 -14 12H892q-12 0 -12 -4z"/></g>
    <path d="M0 176Q200 120 430 158T860 148T1200 160V420H0Z" fill="#8fd077" stroke="${O}" stroke-width="4"/>
    <path d="M0 236Q260 196 560 222T1200 210V420H0Z" fill="#5fbcd2" stroke="${O}" stroke-width="4"/>${vagues(256, 1200)}${vagues(400, 1200)}
    ${roseau(498, 226, .9)}${roseau(536, 222, .72)}${roseau(1010, 218, .9)}${roseau(1172, 224, 1)}
    ${img('heron', 1066, 96, 76, 132)}${img('canard', 912, 150, 62, 90)}${fleur(604, 266, 1.1)}${fleur(1120, 292, 1.1)}
    <path d="M470 352H1172" stroke="#fffbe9" stroke-width="18"/><path d="M470 352H1176" stroke="${O}" stroke-width="6"/><path d="M1190 352l-22 -12v24z" fill="${O}"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M${470 + i * 68} ${i % 2 ? 343 : 336}V${i % 2 ? 361 : 368}" stroke="${O}" stroke-width="${i % 2 ? 4 : 6}"/>${feuille(470 + i * 68, 318, i % 2 ? 24 : 31, i % 2 ? '#7ccf7e' : '#3f9f55')}`).join('')}
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x(i)}" cy="391" r="19" fill="#fffbe9" stroke="${O}" stroke-width="3"/>${txt(x(i), 401, i, 28)}`).join('')}
    <path d="M${x(1)} 306Q${x(1.75)} 160 ${x(2.5)} 300" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="12 9"/>
    ${img('grenouille', x(1.75) - 48, 168, 96, 96)}<rect x="${x(2.5) - 34}" y="372" width="68" height="36" rx="9" fill="#ffd75e" stroke="${O}" stroke-width="3"/>${txt(x(2.5), 400, '2,5', 27)}
    ${img('libellule', 700, 78, 96, 56)}${img('escargot', x(4) - 36, 276, 72, 40)}
  </svg>`;
  };

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#6cc5d9" stroke="${O}" stroke-width="4"/>${img('grenouille', 26, 12, 48, 48)}<path d="M14 72H88" stroke="#fffbe9" stroke-width="12"/><path d="M14 72H88" stroke="${O}" stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${20 + i * 15} ${i % 2 ? 67 : 64}V${i % 2 ? 77 : 80}" stroke="${O}" stroke-width="3.5"/>`).join('')}${txt(20, 92, '0', 14)}${txt(50, 92, '1', 14)}${txt(80, 92, '2', 14)}</svg>`;

  /* Petite demi-droite des icônes : n intervalles, avec des nombres écrits */
  const ligne = (y, n, labs = [], x0 = 14, x1 = 86) => `<path d="M${x0 - 4} ${y}H${x1 + 5}" stroke="${O}" stroke-width="3.5"/>${Array.from({ length: n + 1 }, (_, i) => `<path d="M${x0 + i * (x1 - x0) / n} ${y - 5}V${y + 5}" stroke="${O}" stroke-width="3"/>`).join('')}${labs.map(([i, t]) => txt(x0 + i * (x1 - x0) / n, y + 19, t, 15)).join('')}`;
  const bulle = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#effcff" stroke="${O}" stroke-width="3"/>${txt(x, y + taille * .36, t, taille)}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une feuille de nénuphar avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 52L90 34A44 42 0 1 1 74 16Z" fill="#4fae5a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="46" cy="55" r="23" fill="#fffbe9" stroke="${O}" stroke-width="3.5"/>${txt(46, 65, num, 28)}${fleur(80, 92, .75)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cfeff2')}${ligne(30, 5, [[0, '0'], [5, '10']], 20, 78)}<path d="M50 56V66M43 61l7 8l7 -8" stroke="#b8336a" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="50" cy="82" rx="34" ry="11" fill="#6cc5d9" stroke="${O}" stroke-width="3"/>${txt(50, 87, '2', 17)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#9fe0ea')}${bulle(32, 34, 20, '1,5', 18)}${bulle(70, 28, 14, '0,1', 13)}${bulle(66, 58, 12, '6', 15)}${feuille(30, 82, 21)}${fleur(74, 88, .8)}</svg>`,
    'et-sauts': () => `<svg viewBox="0 0 100 100">${fond('#6cc5d9')}<path d="M20 58Q46 6 72 52" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 5"/>${feuille(20, 64, 13)}${feuille(46, 64, 13)}${feuille(72, 64, 13)}${img('grenouille', 52, 28, 38, 38)}<path d="M6 79H94V84Q94 94 84 94H16Q6 94 6 84Z" fill="#fffbe9"/>${ligne(79, 2, [], 20, 72)}</svg>`,
    'et-mouches': () => `<svg viewBox="0 0 100 100">${fond('#cfeff2')}${img('mouche', 44, 12, 38, 40)}<path d="M63 54V63" stroke="#b8336a" stroke-width="4" stroke-dasharray="4 3"/>${ligne(70, 5, [[0, '3'], [5, '4']])}</svg>`,
    'et-noms': () => `<svg viewBox="0 0 100 100">${fond('#cfeff2')}${[[24, '#ffd75e', '0,5'], [57, '#f7b5cf', '2']].map(([x, c, t]) => `<path d="M${x} 72V20" stroke="${O}" stroke-width="4"/><rect x="${x - 2}" y="16" width="31" height="25" rx="4" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(x + 14, 34, t, 15)}`).join('')}${ligne(72, 6, [[0, '0'], [2, '1'], [6, '3']], 13, 79)}</svg>`,
    'et-loupe': () => `<svg viewBox="0 0 100 100">${fond('#cfeff2')}${ligne(28, 6)}<path d="M66 70L86 90" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M66 70L86 90" stroke="#b8336a" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="52" r="29" fill="#fffbe9" stroke="${O}" stroke-width="5"/>${ligne(46, 4, [], 28, 62)}${txt(46, 70, '4,63', 18)}</svg>`,
    'et-partage': () => `<svg viewBox="0 0 100 100">${fond('#6cc5d9')}<rect x="12" y="20" width="76" height="26" rx="5" fill="#4fae5a" stroke="${O}" stroke-width="3.5"/>${[1, 2, 3, 4, 5].map(i => `<path d="M${12 + i * 76 / 6} 20V46" stroke="${O}" stroke-width="3"/>`).join('')}<path d="M6 58H94V84Q94 94 84 94H16Q6 94 6 84Z" fill="#fffbe9"/>${txt(28, 76, '1', 18)}<path d="M18 79H38M62 79H82" stroke="${O}" stroke-width="3"/>${txt(28, 93, '2', 16)}${txt(72, 76, '1', 18)}${txt(72, 93, '3', 16)}</svg>`,
    'et-bonds': () => `<svg viewBox="0 0 100 100">${fond('#cfeff2')}<path d="M24 62Q50 8 78 60" fill="none" stroke="#b8336a" stroke-width="4.5" stroke-dasharray="8 5"/><rect x="34" y="22" width="32" height="22" rx="6" fill="#fff" stroke="#b8336a" stroke-width="3"/>${txt(50, 39, '5,5', 16, '#b8336a')}${img('grenouille', 10, 36, 30, 30)}${ligne(70, 5, [[1, 'A'], [4, 'B']], 12, 84)}</svg>`
  };

  /* Mare du jeu de tri, avec la valeur d'un intervalle */
  ART.chest = label => {
    const t = label.replace(/^.* /, ''), i = ['0,1', '0,5', '2'].indexOf(t);
    return `<div class="et-bassin" aria-hidden="true"><svg viewBox="0 0 160 112"><ellipse cx="80" cy="74" rx="75" ry="33" fill="#9bd77f" stroke="${O}" stroke-width="4"/><ellipse cx="80" cy="74" rx="63" ry="24" fill="#6cc5d9" stroke="${O}" stroke-width="3"/>${img(['tetard', 'escargot', 'crapaud'][i] || 'tetard', i ? 100 : 108, i ? 14 : 4, i ? 54 : 38, i ? 40 : 56)}${feuille(48, 84, 20)}<rect x="42" y="20" width="60" height="42" rx="10" fill="${['#ffd75e', '#f7b5cf', '#fffbe9'][i] || '#fff'}" stroke="${O}" stroke-width="4"/>${txt(72, 51, t, 30)}</svg></div>`;
  };

  /* Décor du jeu de bulles : le bord de l'étang */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#d6f2f4"/><path d="M0 330Q200 284 420 322T800 306V500H0Z" fill="#a9de90"/><path d="M0 404Q200 390 400 402T800 398V500H0Z" fill="#5fbcd2" stroke="${O}" stroke-width="5"/>${vagues(434, 800)}${vagues(470, 800)}
    ${roseau(60, 416, 1.5)}${roseau(108, 420, 1.1)}${roseau(742, 414, 1.5)}${feuille(190, 440, 46)}${feuille(640, 446, 60)}${img('chanteuse', 594, 346, 96, 96)}${fleur(210, 432, 1.3)}</svg>`;

  /* La sarbacane en roseau (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M-16 -10H54V10H-16Z" fill="#8fce6a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M8 -10V10M32 -10V10" stroke="${O}" stroke-width="4"/></g>
    <circle r="18" fill="#f08cb4" stroke="${O}" stroke-width="4"/><circle r="8" fill="#ffd75e" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('grenouille.png', 'Frog 1', 'Mahua_Sarkar', '281317', 'Mascotte : page du chapitre, écrans de fin, mini-jeux'),
    credit('chanteuse.png', 'Singing frog', 'Mahua_Sarkar', '281350', 'Les bulles de l’étang, mini-jeux'),
    credit('crapaud.png', 'Cartoon Frog - Remix', 'j4p4n', '338735', 'Les trois mares, le partage de l’étang'),
    credit('libellule.png', 'Dragonfly Cartoon', 'GDJ', '221151', 'Scène du chapitre, la loupe de la libellule'),
    credit('mouche.png', 'Cartoon Fly', 'hefedute', '145735', 'Gobe-mouches'),
    credit('escargot.png', 'Cartoon Snail Art', 'vectorsme', '181969', 'Scène du chapitre, mini-jeux'),
    credit('canard.png', 'Cartoon Duck', 'paweo111', '170850', 'Scène du chapitre, mini-jeux'),
    credit('tortue.png', 'cute turtle', 'Child_of_Light', '292574', 'Carnet de cours, mini-jeux'),
    credit('heron.png', 'Bird Abstract Isolated', 'j4p4n', '315218', 'Scène du chapitre'),
    credit('nymphea.png', 'Water Lily', 'leland_mcinnes', '2110', 'Carnet de cours'),
    credit('tetard.png', 'Tadpole', 'AreYouPrepared', '355037', 'Les trois mares, le partage de l’étang')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.etang = ART;
})(window.MJ);
