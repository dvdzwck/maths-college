/* Univers « La Patinoire d'Axel » (4e · chapitre 11 Translations et parallélogrammes).
   Une patinoire de village, au crépuscule : glace bleue, guirlandes, sapins, chalets et balustrade décorée d'une frise.
   Palette : bleu glace, bleu nuit, framboise et jaune des lampions. */
(function (MJ) {
  const O = '#1b2a4e', F = '#c2255c', J = '#ffd43b', G = '#e7f5ff', B = '#74c0fc', V = '#2f9e44', M = '#fffdf8';
  const ART = {};
  const IMG = 'img/patinoire/';
  ART.img = Object.fromEntries(['axel', 'panda', 'patins', 'palet', 'ours', 'bonhomme'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.patins;    // image du carnet de cours
  ART.img.guide = ART.img.axel;       // image à droite de la carte du carnet
  ART.mascot = ART.img.axel;
  ART.mascotAlt = 'Axel le gorfou patineur, mascotte du chapitre';

  const f = x => Math.round(x * 10) / 10;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const poly = (P, c, w = 4, plus = '') => `<path d="M${P.map(p => p.map(f).join(' ')).join(' L')} Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"${plus}/>`;
  const fleche = (x1, y1, x2, y2, c = F, w = 5, t = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), r = b => `${f(x2 - t * Math.cos(a + b))} ${f(y2 - t * Math.sin(a + b))}`; return `<path d="M${x1} ${y1} L${x2} ${y2} M${r(.55)} L${x2} ${y2} L${r(-.55)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  /* une figure sans symétrie, en forme de L */
  const elle = (x, y, k, c, w = 4) => poly([[x, y], [x + 2 * k, y], [x + 2 * k, y - k], [x + k, y - k], [x + k, y - 3 * k], [x, y - 3 * k]], c, w);

  const sapin = (x, y, h, c = '#2b8a5a') => `<path d="M${x - h * .05} ${y} h${h * .1} v${-h * .16} h${-h * .1} Z" fill="#7a4a2b" stroke="${O}" stroke-width="3"/>${[0, 1, 2].map(i => `<path d="M${f(x - h * (.32 - i * .07))} ${f(y - h * (.14 + i * .25))} L${x} ${f(y - h * (.58 + i * .21))} L${f(x + h * (.32 - i * .07))} ${f(y - h * (.14 + i * .25))} Z" fill="${c}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`).join('')}<path d="M${f(x - h * .1)} ${f(y - h * .84)} L${x} ${f(y - h)} L${f(x + h * .1)} ${f(y - h * .84)} q${f(-h * .1)} ${f(h * .06)} ${f(-h * .2)} 0 Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const chalet = (x, y, l, c) => `<rect x="${x}" y="${y - l * .5}" width="${l}" height="${l * .5}" fill="${c}" stroke="${O}" stroke-width="4"/><path d="M${x} ${y - l * .33} h${l} M${x} ${y - l * .17} h${l}" stroke="${O}" stroke-opacity=".25" stroke-width="3"/><rect x="${x + l * .16}" y="${y - l * .36}" width="${l * .22}" height="${l * .2}" fill="${J}" stroke="${O}" stroke-width="3.5"/><rect x="${x + l * .58}" y="${y - l * .38}" width="${l * .24}" height="${l * .38}" fill="#7a4a2b" stroke="${O}" stroke-width="3.5"/><path d="M${x - l * .12} ${y - l * .46} L${x + l / 2} ${y - l * .92} L${x + l * 1.12} ${y - l * .46} Z" fill="#fff" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>`;
  /* balustrade décorée d'une frise : le même motif, tous les 60 pixels */
  const barriere = (y, h = 46, L = 1200) => { let s = `<rect x="-5" y="${y}" width="${L + 10}" height="${h}" fill="${M}" stroke="${O}" stroke-width="5"/>`; for (let x = 0; x < L; x += 60) s += `<path d="M${x + 4} ${y + h - 6} h26 v-10 h-14 v${-(h - 24)} h-12 Z" fill="${F}"/><path d="M${x + 36} ${y + h - 6} h18 l-18 ${-(h - 14)} Z" fill="#1c7ed6"/>`; return `${s}<rect x="-5" y="${y - 8}" width="${L + 10}" height="12" fill="${J}" stroke="${O}" stroke-width="4"/>`; };
  const guirlande = (x1, x2, y, n, creux = 34) => { let s = `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 2 * creux} ${x2} ${y}" fill="none" stroke="${O}" stroke-width="3"/>`; for (let i = 1; i < n; i++) { const t = i / n, X = x1 + (x2 - x1) * t, Y = y + 4 * creux * t * (1 - t); s += `<circle class="pat-lampe" style="animation-delay:${-(i % 4) * .4}s" cx="${f(X)}" cy="${f(Y + 9)}" r="8" fill="${[J, '#ff8787', '#8ce99a', '#fff'][i % 4]}" stroke="${O}" stroke-width="2.5"/>`; } return s; };

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une patinoire de village au crépuscule : des guirlandes, des sapins et des chalets, un panda et Axel le gorfou qui glissent sur la glace">
    <defs><linearGradient id="patCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25346b"/><stop offset="1" stop-color="#b197d6"/></linearGradient><linearGradient id="patGlace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3fb"/><stop offset="1" stop-color="#eaf7ff"/></linearGradient></defs>
    <rect width="1200" height="260" fill="url(#patCiel)"/><circle cx="1010" cy="64" r="34" fill="#fff6d6"/>
    <path d="M0 210 L150 96 L270 190 L420 80 L590 200 L760 110 L900 196 L1050 120 L1200 200 V260 H0 Z" fill="#7d8fcb"/><path d="M118 120 L150 96 L184 122 L164 128 L148 118 Z M384 106 L420 80 L456 106 L436 116 L418 104 Z M730 128 L760 110 L790 129 L764 136 Z" fill="#fff"/>
    <path d="M0 232 Q300 196 600 226 T1200 214 V270 H0 Z" fill="#eef4ff"/>
    ${sapin(60, 246, 130)}${sapin(330, 240, 104, '#237a50')}${sapin(850, 244, 112)}${sapin(1150, 248, 138, '#237a50')}${chalet(150, 246, 120, '#c98a55')}${chalet(930, 246, 128, '#b5654a')}
    ${im('ours', 540, 158, 92, 87)}${im('bonhomme', 690, 146, 84, 101)}
    <rect y="286" width="1200" height="134" fill="url(#patGlace)"/>${barriere(240)}
    <path d="M590 288 V420" stroke="#e03131" stroke-width="7" opacity=".45"/><ellipse cx="590" cy="364" rx="150" ry="36" fill="none" stroke="#1c7ed6" stroke-width="6" opacity=".45"/>
    <path d="M60 330 q160 26 320 -4 M760 398 q180 -20 380 4 M250 402 q120 -14 210 2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <g opacity=".28">${im('axel', 700, 262, 133, 140)}</g><g opacity=".5">${im('axel', 800, 262, 133, 140)}</g>${fleche(716, 408, 904, 408, F, 7, 16)}
    <g class="pat-glisse-s">${im('axel', 900, 262, 133, 140)}</g>
    <g class="pat-glisse-p">${im('panda', 530, 262, 109, 140)}</g>${im('palet', 430, 364, 46, 32)}
    ${guirlande(-10, 400, 14, 11)}${guirlande(400, 800, 14, 11)}${guirlande(800, 1210, 14, 11)}
    <g fill="#fff" class="pat-neige">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * i * 71 + i * 331) % 1200}" cy="${(i * i * 37 + i * 59) % 240}" r="${2 + i % 3}"/>`).join('')}</g>
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#a5d8ff"/><path d="M0 66 H100 V82 Q100 100 82 100 H18 Q0 100 0 82 Z" fill="${G}"/><g opacity=".4">${im('axel', 2, 18, 57, 60)}</g>${im('axel', 36, 18, 57, 60)}${fleche(18, 88, 78, 88, F, 6, 12)}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><rect x="6" y="14" width="88" height="76" rx="26" fill="${G}" stroke="${O}" stroke-width="5"/><path d="M50 14 V90" stroke="#e03131" stroke-width="4" opacity=".5"/><circle cx="50" cy="52" r="25" fill="#fff" stroke="#1c7ed6" stroke-width="5"/>${txt(50, 64, num, 34, F)}<path d="M14 6 h72" stroke="${J}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 12"/></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d0ebff')}${elle(16, 50, 11, '#4dabf7')}<g transform="rotate(90 70 34)">${elle(58, 50, 11, '#ff8fab')}</g><path d="M12 62 H88 V88 H12 Z M50 62 V88" fill="#c98a55" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#25346b')}${[[32, 36, 20], [72, 28, 13], [66, 66, 21], [26, 76, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0ebff" fill-opacity=".85" stroke="#fff" stroke-width="3"/><path d="M${x} ${f(y - r * .55)} V${f(y + r * .55)} M${f(x - r * .48)} ${f(y - r * .28)} L${f(x + r * .48)} ${f(y + r * .28)} M${f(x + r * .48)} ${f(y - r * .28)} L${f(x - r * .48)} ${f(y + r * .28)}" stroke="#4dabf7" stroke-width="3" stroke-linecap="round"/>`).join('')}</svg>`,
    'pat-palet': () => `<svg viewBox="0 0 100 100">${fond(G)}<path d="M20 20 V80 M40 20 V80 M60 20 V80 M80 20 V80 M20 20 H80 M20 40 H80 M20 60 H80 M20 80 H80" stroke="#a5cbe8" stroke-width="2.5"/>${fleche(22, 78, 58, 62)}${im('palet', 26, 22, 28, 20)}<circle cx="80" cy="20" r="9" fill="none" stroke="${V}" stroke-width="4" stroke-dasharray="5 4"/></svg>`,
    'pat-figure': () => `<svg viewBox="0 0 100 100">${fond(G)}${elle(14, 84, 14, '#4dabf7')}<g opacity=".95">${elle(58, 58, 14, '#ffd8a8')}</g>${fleche(34, 48, 54, 36)}</svg>`,
    'pat-choregraphie': () => `<svg viewBox="0 0 100 100">${fond('#e5dbff')}${fleche(16, 80, 40, 80, '#1c7ed6', 5, 9)}${fleche(42, 78, 42, 42, '#1c7ed6', 5, 9)}${fleche(44, 40, 82, 22, '#1c7ed6', 5, 9)}<path d="M16 78 L76 24" stroke="${F}" stroke-width="5" stroke-dasharray="7 6" stroke-linecap="round"/>${im('patins', 54, 52, 38, 38)}</svg>`,
    'pat-ballet': () => `<svg viewBox="0 0 100 100">${fond('#ffe3ec')}${poly([[12, 70], [58, 70], [86, 28], [40, 28]], '#fff')}${fleche(14, 70, 55, 70)}${fleche(42, 28, 83, 28, V)}${[[12, 70], [40, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${O}"/>`).join('')}</svg>`,
    'pat-frise': () => `<svg viewBox="0 0 100 100">${fond('#fff3bf')}<rect x="4" y="34" width="92" height="34" fill="#fff" stroke="${O}" stroke-width="4"/>${[0, 1, 2].map(i => poly([[10 + i * 28, 64], [30 + i * 28, 64], [10 + i * 28, 40]], F, 2.5)).join('')}<path d="M8 30 H36 V72 H8 Z" fill="none" stroke="#1c7ed6" stroke-width="4"/>${fleche(22, 82, 50, 82, '#1c7ed6')}</svg>`,
    'pat-plaques': () => { const p = (x, y, c) => poly([[x, y], [x + 30, y], [x + 30, y + 10], [x + 40, y + 16], [x + 30, y + 22], [x + 30, y + 32], [x, y + 32], [x, y + 22], [x + 10, y + 16], [x, y + 10]], c, 3.5); return `<svg viewBox="0 0 100 100">${fond('#c5f6fa')}${p(16, 16, '#74c0fc')}${p(46, 16, '#fff')}${p(16, 48, '#fff')}<g transform="translate(5 6)">${p(46, 48, '#74c0fc')}</g></svg>`; }
  };

  /* Casiers du vestiaire (jeu de tri) : le dessin rappelle le mouvement */
  const L1 = elle(44, 88, 17, '#4dabf7', 4.5);
  const DESSIN = {
    'Glissée': `${L1}${elle(118, 88, 17, '#ff8fab', 4.5)}${fleche(84, 34, 114, 34)}`,
    'Tournée': `${L1}<g transform="rotate(90 137 62)">${elle(120, 88, 17, '#ff8fab', 4.5)}</g><path d="M80 40 q18 -18 34 -2 m0 0 l-1 -12 m1 12 l-12 1" fill="none" stroke="${F}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    'Retournée': `${L1}<g transform="translate(200 0) scale(-1 1)">${elle(44, 88, 17, '#ff8fab', 4.5)}</g><path d="M100 28 V100" stroke="${F}" stroke-width="5" stroke-dasharray="8 6"/>`,
    'Déformée': `${L1}${elle(128, 88, 9, '#ff8fab', 4.5)}`
  };
  ART.chest = label => `<div class="pat-casier" aria-hidden="true"><svg viewBox="0 0 200 124"><rect x="8" y="8" width="184" height="108" rx="8" fill="#c98a55" stroke="${O}" stroke-width="6"/><rect x="22" y="20" width="156" height="84" rx="4" fill="${G}" stroke="${O}" stroke-width="4"/>${DESSIN[label] || ''}</svg><span class="pat-casier-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : la patinoire la nuit */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="patNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa3dc"/><stop offset="1" stop-color="#d9d3f2"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#patNuit)"/><path d="M0 330 L120 220 L240 320 L400 210 L560 320 L690 230 L800 310 V420 H0 Z" fill="#a9b8e6"/>
    ${sapin(80, 418, 150)}${sapin(730, 418, 160, '#237a50')}<path d="M0 440 H800 V500 H0 Z" fill="${G}"/>${barriere(404, 40, 800)}
    ${im('panda', 170, 392, 78, 100)}${im('axel', 560, 390, 98, 103)}</svg>`;

  /* Le lance-boules de neige (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-20" y="-13" width="64" height="26" rx="8" fill="${B}"/><rect x="38" y="-16" width="12" height="32" rx="4" fill="${J}"/><circle cx="54" r="9" fill="#fff"/></g>
    <path d="M-32 56 L-18 6 H18 L32 56 Z" fill="${F}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M0 24 V48 M-10 30 L10 42 M10 30 L-10 42" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle r="10" fill="${M}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('axel.png', 'Skating Penguin', 'oksmith', '334877/skating-penguin', 'Mascotte, scène du chapitre, carte du carnet de cours, mini-jeux'),
    cr('panda.png', 'skating panda', 'shu', '109783/skating-panda', 'Scène du chapitre, bulles de givre, le ballet synchronisé'),
    cr('patins.png', 'Skates', 'oksmith', '315789/skates', 'Carnet de cours, la chorégraphie'),
    cr('palet.png', 'Hockey Puck', 'oksmith', '315599/hockey-puck', 'Le tir au palet'),
    cr('ours.png', 'polar bear', 'spevi', '213960/polar-bear', 'Scène du chapitre, la frise de la balustrade'),
    cr('bonhomme.png', 'Snowman', 'algotruneman', '101005/snowman', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.patinoire = ART;
})(window.MJ);
