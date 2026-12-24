/* Univers « L'Élevage des petits monstres » (4e · chapitre 12 Puissances).
   Une ferme où les monstres se multiplient : collines, grange, enclos, œufs tachetés et Doublon le monstre vert.
   Palette : violet nuit, lilas, vert menthe et jaune vif. */
(function (MJ) {
  const N = '#2c2350', V = '#6b3fb5', J = '#ffc629', M = '#7fd18b', L = '#e9defc', R = '#ff4d67';
  const ART = {};
  const IMG = 'img/monstres/';
  const nom = s => s.replace(/-(.)/g, (_, c) => c.toUpperCase());   // bleu-triste.png -> img.bleuTriste
  ART.img = Object.fromEntries(['doublon', 'bebe', 'bleu', 'bleu-triste', 'rouge', 'jaune', 'blanc', 'glouton', 'glouton-ferme', 'grange', 'biberon', 'rayon', 'microscope'].map(n => [nom(n), `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.microscope;   // image du carnet de cours
  ART.img.guide = ART.img.jaune;         // image à droite de la carte du carnet
  ART.mascot = ART.img.doublon;
  ART.mascotAlt = 'Doublon le petit monstre vert, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = N) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const pui = (x, y, b, e, taille = 30, col = N) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${b}<tspan font-size="${taille * .62}" dy="${-taille * .42}">${e}</tspan></text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${N}" stroke-width="4"/>`;
  /* Œuf tacheté centré en (x, y) */
  const oeuf = (x, y, s, c, t) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -30 C18 -30 25 -4 25 8 A25 23 0 0 1 -25 8 C-25 -4 -18 -30 0 -30Z" fill="${c}" stroke="${N}" stroke-width="4"/><g fill="${t}"><circle cx="-8" cy="-8" r="5"/><circle cx="9" cy="2" r="6"/><circle cx="-10" cy="14" r="4"/></g></g>`;
  /* Barrière de l'enclos, de x1 à x2, posée en y */
  const barriere = (x1, x2, y, h = 54) => {
    let s = `<g fill="#fff4d8" stroke="${N}" stroke-width="3.5"><rect x="${x1}" y="${y - h * .72}" width="${x2 - x1}" height="${h * .17}"/><rect x="${x1}" y="${y - h * .34}" width="${x2 - x1}" height="${h * .17}"/>`;
    for (let x = x1; x <= x2 - 14; x += 42) s += `<path d="M${x} ${y} V${y - h * .82} L${x + 8} ${y - h} L${x + 16} ${y - h * .82} V${y} Z"/>`;
    return s + '</g>';
  };

  /* Petit monstre dessiné très simplement, pour les essaims (symbole « mn-mini », cadre de 40 centré en 0) */
  ART.mini = `<symbol id="mn-mini" viewBox="-20 -20 40 40" overflow="visible"><path d="M-9 -12 L-13 -19 L-3 -14 M9 -12 L13 -19 L3 -14" fill="${J}"/><path d="M-9 12 V19 H-2 V13 M9 12 V19 H2 V13" fill="#23924b"/><circle r="15" fill="#2ecc71"/><circle cy="-3" r="7" fill="#fff"/><circle cy="-3" r="3.6" fill="${N}"/><path d="M-6 7 Q0 13 6 7" fill="none" stroke="${N}" stroke-width="2.4" stroke-linecap="round"/></symbol>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une ferme de petits monstres : une grange rouge, un enclos, des œufs tachetés et des monstres de toutes les couleurs">
    <defs><linearGradient id="mnCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f6fe0"/><stop offset="1" stop-color="#ffd9e6"/></linearGradient>${ART.mini}</defs>
    <rect width="1200" height="420" fill="url(#mnCiel)"/>
    <circle cx="1090" cy="80" r="40" fill="#fff3cf"/><circle cx="1032" cy="122" r="16" fill="#fff3cf" opacity=".8"/>
    <path d="M0 330 Q220 190 470 300 T900 270 T1200 300 V420 H0Z" fill="#a9e3b0"/>
    <path d="M0 360 Q300 270 620 340 T1200 330 V420 H0Z" fill="${M}"/>
    ${im('grange', 520, 140, 230, 188)}
    ${barriere(748, 1190, 338)}
    ${im('rouge', 772, 150, 118, 190)}${im('blanc', 892, 180, 118, 160)}
    ${oeuf(566, 366, 1, '#fff4d8', V)}${oeuf(618, 378, .8, '#ffd0dc', R)}${oeuf(520, 384, .72, '#d5f3ff', '#2aa9d6')}
    ${im('jaune', 690, 236, 106, 140, 'mn-saute')}
    ${im('bebe', 826, 316, 60, 84, 'mn-saute mn-s2')}${im('bebe', 896, 326, 54, 76, 'mn-saute mn-s3')}
    ${im('biberon', 962, 346, 30, 58)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="${L}" stroke="${N}" stroke-width="5"/>${im('doublon', 14, 14, 72, 72)}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 4 C78 4 92 42 92 60 A42 37 0 0 1 8 60 C8 42 22 4 50 4Z" fill="#fff4d8" stroke="${N}" stroke-width="5"/><g fill="${V}" opacity=".45"><circle cx="28" cy="36" r="7"/><circle cx="74" cy="42" r="8"/><circle cx="26" cy="74" r="6"/><circle cx="72" cy="78" r="6"/></g><circle cx="50" cy="56" r="22" fill="#fff" stroke="${N}" stroke-width="4"/>${txt(50, 65, num, 25, V)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">${fond(J)}<g transform="rotate(-8 50 50)"><rect x="8" y="30" width="84" height="40" rx="8" fill="#fff" stroke="${N}" stroke-width="4"/><path d="M50 30V70" stroke="${N}" stroke-width="3"/>${pui(28, 59, 2, 3, 24, V)}${txt(71, 59, '8', 24)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond(L)}${im('rouge', 6, 16, 34, 56)}${im('doublon', 32, 32, 38, 40)}${im('bebe', 72, 50, 16, 22)}<path d="M12 78H88" stroke="${N}" stroke-width="6" stroke-linecap="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffd0dc')}<g stroke="${N}" stroke-width="3.5"><circle cx="35" cy="35" r="23" fill="#ff9fc0"/><circle cx="69" cy="65" r="22" fill="#c6a8ff"/></g>${pui(34, 44, 5, 2, 24)}${pui(68, 72, 10, '−1', 18)}</svg>`,
    'mn-clones': () => `<svg viewBox="0 0 100 100">${fond('#bdeccb')}${im('bebe', 37, 8, 26, 36)}${im('bebe', 12, 54, 26, 36)}${im('bebe', 62, 54, 26, 36)}<path d="M40 44 L30 54 M60 44 L70 54" stroke="${N}" stroke-width="4" stroke-linecap="round"/></svg>`,
    'mn-repas': () => `<svg viewBox="0 0 100 100">${fond('#ffe39a')}${im('glouton', 6, 12, 66, 66)}<rect x="62" y="56" width="32" height="28" rx="7" fill="#fff" stroke="${N}" stroke-width="3.5"/>${pui(77, 78, 3, 2, 20, V)}</svg>`,
    'mn-humeur': () => `<svg viewBox="0 0 100 100">${fond('#c4ecff')}${im('bleu', 4, 12, 52, 50)}${im('bleuTriste', 44, 40, 52, 50)}${txt(76, 32, '+', 30, '#1b7a42')}${txt(24, 86, '−', 34, '#c2283f')}</svg>`,
    'mn-rayon': () => `<svg viewBox="0 0 100 100">${fond(L)}<g transform="translate(100 0) scale(-1 1)">${im('rayon', 36, 48, 60, 40)}</g>${im('doublon', 58, 10, 34, 34)}<path d="M66 60 L78 48" stroke="${R}" stroke-width="5" stroke-dasharray="6 5" stroke-linecap="round"/>${pui(28, 36, '×10', 2, 20, V)}</svg>`,
    'mn-echelle': () => `<svg viewBox="0 0 100 100">${fond('#ffd9b0')}<g stroke="${N}" stroke-width="5" stroke-linecap="round"><path d="M20 12V88 M46 12V88 M20 26H46 M20 44H46 M20 62H46 M20 80H46"/></g>${im('microscope', 54, 50, 36, 38)}${im('rouge', 56, 8, 28, 42)}</svg>`
  };

  /* Les trois plateaux du pèse-monstre (jeu de tri) */
  ART.chest = label => {
    const [n, x, y, w, h] = { 'trop gros': ['rouge', 50, 2, 66, 106], 'trop petit': ['bebe', 68, 66, 30, 42] }[label] || ['doublon', 44, 32, 78, 76];
    return `<div class="mn-plateau" aria-hidden="true"><svg viewBox="0 0 166 150">${im(n, x, y, w, h)}<path d="M16 108 H150 L138 122 H28 Z" fill="#fff" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M58 122 H108 L116 146 H50 Z" fill="${V}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/></svg><span>${label}</span></div>`;
  };

  /* Décor du jeu de bulles : le pré de l'élevage */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#d9ccfa"/><circle cx="660" cy="120" r="42" fill="#fff3cf"/>
    <path d="M0 380 Q200 270 420 360 T800 330 V500 H0Z" fill="#a9e3b0"/>${im('grange', 300, 262, 190, 156)}<path d="M0 420 Q300 380 800 414 V500 H0Z" fill="${M}"/>
    ${barriere(0, 260, 446)}${barriere(556, 816, 446)}${im('blanc', 80, 330, 84, 112)}${im('bleu', 620, 344, 112, 104)}</svg>`;

  /* Le lance-gommes (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${N}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-12" width="56" height="24" rx="10" fill="${J}"/><path d="M10 -12V12 M26 -12V12"/><ellipse cx="43" cy="0" rx="6" ry="15" fill="${R}"/></g>
    <path d="M-36 56 Q-34 6 0 6 Q34 6 36 56 Z" fill="#2ecc71" stroke="${N}" stroke-width="4"/><circle r="13" cy="30" fill="#fff" stroke="${N}" stroke-width="4"/><circle r="6" cy="30" fill="${N}"/></svg>`;

  const ken = (fichier, usage) => ({ fichier, titre: 'Monster Builder Pack (monstre assemblé avec les pièces du pack)', auteur: 'Kenney', site: 'Kenney', url: 'https://kenney.nl/assets/monster-builder-pack', licence: 'CC0 1.0 (domaine public)', usage });
  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    ken('doublon.png', 'Mascotte, jeu de tri, le rayon à grandir'),
    ken('bebe.png', 'Scène du chapitre, la nurserie, jeu de tri'),
    ken('bleu.png', 'Câlin ou grognon, jeu de tir'),
    ken('bleu-triste.png', 'Câlin ou grognon'),
    ken('rouge.png', 'Scène du chapitre, jeu de tri'),
    ken('jaune.png', 'Scène du chapitre, carte du carnet, l’échelle des tailles'),
    ken('blanc.png', 'Scène du chapitre, jeu de tir'),
    ken('glouton.png', 'Le goûter de Glouton'),
    ken('glouton-ferme.png', 'Le goûter de Glouton'),
    cr('grange.png', 'Barn', 'kebe', 141973, 'Scène du chapitre, jeu de tir'),
    cr('biberon.png', 'Biberon', 'jean_victor_balin', 22658, 'Scène du chapitre, la nurserie'),
    cr('rayon.png', 'Space Blaster', 'j4p4n', 353188, 'Le rayon à grandir'),
    cr('microscope.png', 'Microscope', 'josemiguels', 278682, 'Carnet de cours, l’échelle des tailles')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.monstres = ART;
})(window.MJ);
