/* Univers « La Station Parallélia » (5e · chapitre 17 Connaître le parallélogramme).
   Une station spatiale en orbite autour de la Terre, avec de grands panneaux solaires en forme de parallélogrammes.
   Palette : bleu nuit, lavande, orange et jaune soleil. (Le thème « espace » est celui du chapitre 9 de 3e.) */
(function (MJ) {
  const O = '#1d2350', OR = '#f76707', J = '#ffd43b', B = '#4dabf7', L = '#d0d9ff';
  const ART = {};
  const IMG = 'img/station/';
  ART.img = Object.fromEntries(['orbi', 'mika', 'sonde', 'satellite', 'anneaux', 'geante', 'terre', 'fusee', 'zorg'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.satellite;   // image du carnet de cours
  ART.img.guide = ART.img.mika;         // image à droite de la carte du carnet
  ART.mascot = ART.img.orbi;
  ART.mascotAlt = 'Orbi l’astronaute, mascotte du chapitre';

  const f = x => Math.round(x * 10) / 10;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Panneau solaire en parallélogramme : coin (x, y) en bas à gauche, base b, hauteur h, décalage d, nx × ny cellules */
  const panneau = (x, y, b, h, d, nx = 4, ny = 2, { c = B, w = 4 } = {}) => {
    const p = (i, j) => `${f(x + i * b + j * d)} ${f(y - j * h)}`;
    let g = '';
    for (let i = 1; i < nx; i++) g += `M${p(i / nx, 0)} L${p(i / nx, 1)} `;
    for (let j = 1; j < ny; j++) g += `M${p(0, j / ny)} L${p(1, j / ny)} `;
    return `<path d="M${p(0, 0)} L${p(1, 0)} L${p(1, 1)} L${p(0, 1)} Z" fill="${c}"/><path d="${g}" stroke="#d0ebff" stroke-width="${w * .55}"/><path d="M${p(0, 0)} L${p(1, 0)} L${p(1, 1)} L${p(0, 1)} Z" fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  };
  ART.panneau = panneau;
  const etoiles = (W, H, n, g = 11) => { let d = ''; for (let i = 0; i < n; i++) { g = (g * 73 + 41) % 1009; const x = g / 1009 * W; g = (g * 73 + 41) % 1009; d += `M${f(x)} ${f(g / 1009 * H)} h.01 `; } return `<path d="${d}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`; };

  /* La station : une poutre, des modules ronds et quatre panneaux */
  const station = () => `<g stroke="${O}" stroke-width="5" stroke-linejoin="round">
    <path d="M250 196 H950" stroke="${O}" stroke-width="18"/><path d="M250 196 H950" stroke="#aab6e2" stroke-width="9"/></g>
    ${panneau(250, 178, 190, 112, 58, 5, 3, { w: 5 })}${panneau(192, 326, 190, 112, 58, 5, 3, { w: 5 })}${panneau(720, 178, 190, 112, 58, 5, 3, { w: 5 })}${panneau(662, 326, 190, 112, 58, 5, 3, { w: 5 })}
    <g stroke="${O}" stroke-width="5" stroke-linejoin="round"><rect x="484" y="146" width="232" height="100" rx="44" fill="#f1f3ff"/><path d="M556 146 V246 M644 146 V246" fill="none" stroke-width="3" opacity=".5"/><rect x="570" y="84" width="60" height="64" rx="16" fill="${L}"/><rect x="566" y="244" width="68" height="56" rx="16" fill="${L}"/><path d="M600 84 V46" fill="none"/><circle cx="600" cy="40" r="9" fill="${OR}"/>
    ${[520, 600, 680].map(x => `<circle cx="${x}" cy="196" r="19" fill="#ffe066"/>`).join('')}</g>${im('orbi', 585, 181, 30, 30)}`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une station spatiale et ses panneaux solaires en forme de parallélogrammes, au-dessus de la Terre">
    <defs><linearGradient id="spNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101538"/><stop offset="1" stop-color="#3b3f8f"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#spNuit)"/>${etoiles(1200, 400, 90)}
    <circle cx="600" cy="1290" r="940" fill="#3b8fd9"/><circle cx="600" cy="1290" r="940" fill="none" stroke="#a5d8ff" stroke-width="10" opacity=".8"/>
    <path d="M250 420 Q300 384 392 382 Q470 366 520 392 Q560 420 540 430 H250 Z M700 430 Q730 380 820 384 Q900 392 960 430 Z" fill="#69c779" opacity=".9"/>
    ${im('anneaux', 1026, 26, 150, 123)}${im('geante', 480, 300, 96, 57)}
    <g class="sp-flotte"><g transform="translate(366 74) scale(.62)">${station()}</g></g>
    ${im('sonde', 846, 34, 130, 39, 'sp-flotte sp-lent')}${im('fusee', 446, 34, 84, 86, 'sp-flotte sp-lent')}
    <path d="M738 258 Q742 310 800 330" fill="none" stroke="#fff" stroke-width="4"/>${im('mika', 784, 288, 84, 84, 'sp-flotte')}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#2b2f78" stroke="${O}" stroke-width="5"/>${etoiles(80, 80, 9)}<path d="M50 16 V84" stroke="${L}" stroke-width="7"/>${panneau(16, 46, 52, 22, 16, 4, 2, { w: 3.5 })}${panneau(16, 78, 52, 22, 16, 4, 2, { w: 3.5 })}<circle cx="50" cy="51" r="8" fill="${OR}" stroke="${O}" stroke-width="3.5"/></svg>`;

  const para = (c = '#fff', w = 4) => `<path d="M14 74 H66 L86 28 H34 Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${panneau(8, 80, 60, 60, 24, 4, 3, { w: 4 })}<circle cx="50" cy="50" r="23" fill="#fffdf6" stroke="${O}" stroke-width="4"/>${txt(50, 59, num, 25, '#c2410c')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dbe4ff')}<circle cx="34" cy="62" r="25" fill="#aab6e2" stroke="${O}" stroke-width="4"/><circle cx="34" cy="62" r="15" fill="${O}"/><circle cx="74" cy="66" r="19" fill="#ffc078" stroke="${O}" stroke-width="4"/><circle cx="74" cy="66" r="11" fill="${O}"/><path d="M42 32 H70 L80 12 H52 Z" fill="${B}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#2b2f78')}${[[32, 34, 19], [72, 28, 13], [66, 66, 21], [26, 74, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a5d8ff" fill-opacity=".85" stroke="#fff" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} ${-r * .4} ${r * .55} ${-r * .4}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</svg>`,
    'sp-scan': () => `<svg viewBox="0 0 100 100">${fond('#141b45')}${[24, 41, 58, 75].map(x => `<path d="M${x} 10 V90 M10 ${x} H90" stroke="#41508a" stroke-width="2"/>`).join('')}<path d="M24 41 L58 41 L75 14 L41 14 Z" fill="#74c0fc" fill-opacity=".5" stroke="#74c0fc" stroke-width="4" stroke-linejoin="round"/><path d="M24 80 H75 L58 58 H41 Z" fill="${J}" fill-opacity=".35" stroke="${J}" stroke-width="4" stroke-linejoin="round"/></svg>`,
    'sp-demitour': () => `<svg viewBox="0 0 100 100">${fond('#eef2ff')}<path d="M24 66 H64 L76 38 H36 Z" fill="${L}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M36 38 H76" stroke="${OR}" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="${O}"/><path d="M84 46 A36 36 0 0 1 54 86 M16 58 A36 36 0 0 1 46 18" fill="none" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><path d="M62 79 L53 86 L62 92 M38 11 L47 18 L38 25" fill="none" stroke="${OR}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'sp-panneau': () => `<svg viewBox="0 0 100 100">${fond('#fff3bf')}<circle cx="78" cy="22" r="11" fill="${J}" stroke="#f59f00" stroke-width="3"/>${panneau(14, 80, 48, 40, 24, 4, 3, { w: 4 })}<path d="M34 80 A20 20 0 0 0 24 63" fill="none" stroke="#c2255c" stroke-width="5"/>${[[14, 80], [62, 80], [86, 40], [38, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${J}" stroke="${O}" stroke-width="3"/>`).join('')}</svg>`,
    'sp-plan': () => `<svg viewBox="0 0 100 100">${fond('#d0ebff')}<path d="M14 56 H60 L78 18 H32 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(38, 74, '7 m', 15, '#2b8a3e')}<g transform="rotate(-8 64 78)"><path d="M46 66 H90 V88 H46 L37 77 Z" fill="${J}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="47" cy="77" r="3" fill="${O}"/>${txt(70, 84, '? m', 18)}</g></svg>`,
    'sp-module': () => `<svg viewBox="0 0 100 100">${fond('#f3f6ff')}${[24, 41, 58, 75].map(x => `<path d="M${x} 10 V90 M10 ${x} H90" stroke="#c5cfe6" stroke-width="2"/>`).join('')}<path d="M24 75 L58 75 L75 41" fill="none" stroke="#1c5fc4" stroke-width="5" stroke-linejoin="round"/><path d="M24 75 L41 41 L75 41" fill="none" stroke="${OR}" stroke-width="3.5" stroke-dasharray="5 5"/>${[[24, 75], [58, 75], [75, 41]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#1c5fc4"/>`).join('')}<circle cx="41" cy="41" r="10" fill="#fff" stroke="${OR}" stroke-width="3.5"/>${txt(41, 47, '?', 17, '#c2410c')}</svg>`,
    'sp-voile': () => `<svg viewBox="0 0 100 100">${fond('#e9edff')}${para('#a5d8ff')}<path d="M14 74 H34 V28 Z" fill="#ffc078" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M34 74 V28" stroke="#d6336c" stroke-width="4.5" stroke-dasharray="6 6"/><path d="M34 64 H44 V74" fill="none" stroke="${O}" stroke-width="3"/></svg>`
  };

  /* Sas d'amarrage (pour le jeu de tri) */
  const TEINTE = { 'Parallélogramme': '#4dabf7', Rectangle: '#63e6be', Losange: '#b197fc', 'Carré': '#ffa94d' };
  ART.chest = label => { const c = TEINTE[label] || '#aab6e2'; return `<div class="sp-sas" aria-hidden="true"><svg viewBox="0 0 200 170"><rect x="14" y="8" width="172" height="156" rx="34" fill="#aab6e2" stroke="${O}" stroke-width="5"/><circle cx="100" cy="86" r="66" fill="${c}" stroke="${O}" stroke-width="5"/><circle cx="100" cy="86" r="48" fill="${O}"/>${[0, 60, 120, 180, 240, 300].map(a => { const t = a * Math.PI / 180; return `<circle cx="${f(100 + 57 * Math.cos(t))}" cy="${f(86 + 57 * Math.sin(t))}" r="4" fill="${O}"/>`; }).join('')}<path d="M76 60 h.01 M118 72 h.01 M96 116 h.01 M128 104 h.01" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg><span class="sp-sas-nom">${label}</span></div>`; };

  /* Décor du jeu de bulles : la salle d'apesanteur, avec un hublot sur la Terre */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#6c78bd"/><path d="M0 0 H800 V500 H0 Z M0 130 H800 M0 400 H800 M200 0 V500 M600 0 V500" fill="none" stroke="#5561a8" stroke-width="6"/>
    <circle cx="400" cy="266" r="118" fill="#141b45" stroke="${O}" stroke-width="10"/><circle cx="400" cy="266" r="112" fill="none" stroke="#aab6e2" stroke-width="10"/>${im('terre', 312, 210, 176, 116)}
    ${im('zorg', 70, 352, 62, 119)}${im('mika', 664, 366, 108, 108)}</svg>`;

  /* Le jet d'eau d'Orbi (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-18 -13 H26 L46 -7 V7 L26 13 H-18 Z" fill="${B}"/><path d="M2 -13 H13 V13 H2 Z" fill="${J}"/></g>
    <path d="M-32 56 L-14 4 H14 L32 56 Z" fill="${OR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle r="10" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('orbi.png', 'astronaut', 'Technaturally', '219585/astronaut', 'Mascotte, scène du chapitre, panneaux à déplier'),
    cr('mika.png', 'Astronaut - red space suit', 'Vengadora', '279322/astronaut-red-space-suit', 'Scène du chapitre, carte du carnet de cours, jeu de tir'),
    cr('satellite.png', 'Satellite - full', 'ivak', '194640/satellite-full', 'Carnet de cours'),
    cr('sonde.png', 'Satellite', 'kebe', '141985/satellite', 'Scène du chapitre'),
    cr('anneaux.png', 'Planet with rings', 'Hyperslower', '192957/planet-with-rings', 'Scène du chapitre'),
    cr('geante.png', 'Planet with Rings', 'marauder', '139939/planet-with-rings', 'Scène du chapitre'),
    cr('terre.png', 'Planet with moon', 'cprostire', '141895/planet-with-moon', 'Jeu de tir'),
    cr('fusee.png', 'Three Window Rocket', 'rygle', '261337/three-window-rocket', 'Scène du chapitre'),
    cr('zorg.png', 'little green alien', 'laurent', '4979/little-green-alien', 'Jeu de tir')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.station = ART;
})(window.MJ);
