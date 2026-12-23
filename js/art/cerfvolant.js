/* Univers « Le Festival des cerfs-volants » (6e · chapitre 19 Quadrilatères).
   Une plage un jour de grand vent : des cerfs-volants en forme de rectangle, de losange et de carré, des cabanes de plage, un phare.
   Palette : bleu marine, ciel, corail, soleil et turquoise. */
(function (MJ) {
  const O = '#17355c', R = '#e8475b', J = '#ffc53d', T = '#12a5a0', V = '#7a4fd0', G = '#ff8a3c';
  const ART = {};
  const IMG = 'img/cerfvolant/';
  ART.img = Object.fromEntries(['zephyr', 'chateau', 'panier', 'vent', 'ciseaux', 'mouette', 'herisson', 'phare', 'moulin', 'cabane-rouge', 'cabane-verte'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.panier;    // image du carnet de cours
  ART.img.guide = ART.img.herisson;   // image à droite de la carte du carnet
  ART.mascot = ART.img.zephyr;
  ART.mascotAlt = 'Zéphyr le cerf-volant, mascotte du chapitre';

  const n1 = x => Math.round(x * 10) / 10;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* ---------- Un cerf-volant : la toile tendue sur ses deux baguettes ----------
     P : les 4 sommets dans l'ordre ; c : 4 couleurs ; queue : nombre de nœuds (0 = pas de queue) ; ficelle : point où arrive le fil */
  const croisement = P => { const [a, b, c, d] = P, u = [c[0] - a[0], c[1] - a[1]], v = [d[0] - b[0], d[1] - b[1]], k = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [a[0] + k * u[0], a[1] + k * u[1]]; };
  function queue([x, y], n, t = 1, ink = O, sens = 1) {
    let d = `M${n1(x)} ${n1(y)}`, s = '';
    for (let i = 1; i <= n; i++) {
      const X = x + sens * t * (i * 7 + (i % 2 ? 9 : -5)), Y = y + t * i * 17, a = i % 2 ? 24 : -20;
      d += ` Q${n1(X + sens * t * (i % 2 ? 9 : -9))} ${n1(Y - t * 10)} ${n1(X)} ${n1(Y)}`;
      s += `<path d="M0 0 L-9 -6 V6 Z M0 0 L9 -6 V6 Z" transform="translate(${n1(X)} ${n1(Y)}) rotate(${a}) scale(${t})" fill="${[R, J, T, V][i % 4]}" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>`;
    }
    return `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${n1(2.4 * t)}" stroke-linecap="round"/>${s}`;
  }
  ART.toile = function (P, { c = [R, J, T, V], queue: q = 0, taille = 1, w = 4, ficelle = null, sens = 1, baguettes = true } = {}) {
    const X = croisement(P), p = L => L.map(a => `${n1(a[0])},${n1(a[1])}`).join(' '), bas = P.reduce((m, a) => (a[1] > m[1] ? a : m));
    return `${ficelle ? `<path d="M${n1(X[0])} ${n1(X[1])} Q${n1((X[0] + ficelle[0]) / 2 + 22)} ${n1((X[1] + ficelle[1]) / 2 + 26)} ${ficelle[0]} ${ficelle[1]}" fill="none" stroke="#fff" stroke-width="2"/>` : ''}${q ? queue(bas, q, taille, O, sens) : ''}${P.map((a, i) => `<polygon points="${p([X, a, P[(i + 1) % 4]])}" fill="${c[i % c.length]}"/>`).join('')}
      ${baguettes ? `<path d="M${p([P[0], P[2]])} M${p([P[1], P[3]])}" stroke="${O}" stroke-width="${n1(w * .6)}" opacity=".65"/>` : ''}<polygon points="${p(P)}" fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  };
  const tourne = (P, a, x, y) => P.map(([u, v]) => { const t = a * Math.PI / 180; return [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)]; });
  const rect = (a, b) => [[-a, b], [a, b], [a, -b], [-a, -b]], los = (a, b) => [[-a, 0], [0, b], [a, 0], [0, -b]];
  const nuage = (x, y, k = 1, o = .95) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 30 a20 20 0 0 1 8 -38 a28 28 0 0 1 52 -8 a22 22 0 0 1 36 14 a17 17 0 0 1 4 32 Z" fill="#fff" opacity="${o}"/>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une plage un jour de vent : des cerfs-volants en forme de rectangle, de losange et de carré volent au-dessus de la mer">
    <defs><linearGradient id="ktCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9be0"/><stop offset="1" stop-color="#cdeeff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ktCiel)"/>
    ${nuage(60, 60, 1.1, .8)}${nuage(400, 44, .8)}${nuage(690, 150, .7, .8)}${nuage(1010, 52, 1.1)}
    <rect y="266" width="1200" height="70" fill="#2b8fbf"/><path d="M0 284 q30 -9 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#8fd3ee" stroke-width="4"/>
    <path d="M900 296 Q1010 236 1200 250 V336 H900 Z" fill="#7cb86a"/>${im('phare', 1136, 110, 58, 159)}${im('moulin', 930, 196, 84, 80)}
    <path d="M0 330 Q300 300 620 322 T1200 312 V420 H0 Z" fill="#ffe2a1"/><path d="M0 330 Q300 300 620 322 T1200 312" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>
    <g class="kt-vole">${ART.toile(tourne(los(48, 74), 14, 560, 118), { queue: 6, ficelle: [706, 344] })}</g>
    <g class="kt-vole kt-b">${ART.toile(tourne(rect(66, 40), -14, 742, 84), { c: [T, '#fff', T, '#fff'], queue: 5, ficelle: [730, 344] })}</g>
    <g class="kt-vole kt-c">${ART.toile(tourne(rect(44, 44), 32, 900, 118), { c: [J, G, J, G], queue: 5, ficelle: [752, 344] })}</g>
    ${im('zephyr', 1008, 18, 124, 190, 'kt-vole kt-b')}
    ${im('herisson', 672, 326, 96, 77)}${im('cabane-rouge', 1010, 282, 78, 84)}${im('cabane-verte', 1098, 288, 78, 84)}${im('chateau', 846, 326, 78, 76)}${im('mouette', 560, 340, 52, 56)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#8fd0f5" stroke="${O}" stroke-width="5"/>${nuage(12, 62, .42)}${ART.toile(tourne(los(23, 32), 18, 54, 42), { queue: 2, taille: .8, w: 3.5, sens: -1 })}</svg>`;

  const pts = (P, c = O, r = 5) => P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('');
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${ART.toile([[8, 42], [50, 92], [92, 42], [50, 6]], { w: 4 })}<circle cx="50" cy="44" r="23" fill="#fffdf6" stroke="${O}" stroke-width="4"/>${txt(50, 53, num, 25, R)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe9b8')}${im('cabane-rouge', 8, 34, 42, 45)}${im('cabane-verte', 51, 34, 42, 45)}${ART.toile(tourne(los(11, 16), 12, 50, 26), { w: 3 })}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe6ff')}${[[30, 34, 17, '#ffd0d6'], [68, 30, 14, '#fff0c2'], [64, 66, 19, '#c9f3ee']].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="3.5"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} ${-r * .4} ${r * .55} ${-r * .4}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}${im('vent', 8, 58, 44, 28)}</svg>`,
    'kt-nom': () => `<svg viewBox="0 0 100 100">${fond('#d9f1ff')}${ART.toile([[22, 66], [66, 74], [78, 32], [34, 24]], { w: 3.5 })}${txt(13, 80, 'A', 18)}${txt(78, 88, 'B', 18)}${txt(88, 30, 'C', 18)}${txt(24, 23, 'D', 18)}</svg>`,
    'kt-ficelles': () => `<svg viewBox="0 0 100 100">${fond('#fff3cf')}<polygon points="20,70 74,80 80,28 30,22" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M30 22 L80 28" stroke="${R}" stroke-width="7" stroke-linecap="round"/><path d="M20 70 L74 80" stroke="${T}" stroke-width="7" stroke-linecap="round"/>${pts([[20, 70], [74, 80], [80, 28], [30, 22]])}</svg>`,
    'kt-etiquettes': () => `<svg viewBox="0 0 100 100">${fond('#e8e0fb')}<rect x="16" y="24" width="54" height="36" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M16 24 L70 60 M16 60 L70 24" stroke="${V}" stroke-width="2.5" stroke-dasharray="5 4"/><g transform="rotate(-10 64 74)"><path d="M38 64 H90 V84 H38 L30 74 Z" fill="${J}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="40" cy="74" r="3" fill="${O}"/>${txt(66, 80, '8 cm', 17)}</g></svg>`,
    'kt-piquet': () => `<svg viewBox="0 0 100 100">${fond('#ffe9b8')}${[24, 41, 58, 75].map(x => `<path d="M${x} 10 V90 M10 ${x} H90" stroke="#e0bd74" stroke-width="2"/>`).join('')}<path d="M24 58 L41 75 L75 41" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M24 58 L58 24 L75 41" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="5 5"/>${pts([[24, 58], [41, 75], [75, 41]])}<circle cx="58" cy="24" r="9" fill="#fff" stroke="${R}" stroke-width="3.5"/>${txt(58, 30, '?', 15, R)}</svg>`,
    'kt-armature': () => `<svg viewBox="0 0 100 100">${fond('#d5f3ef')}<polygon points="50,12 82,42 50,88 18,42" fill="#fff" fill-opacity=".7" stroke="${O}" stroke-width="3" stroke-dasharray="6 5"/><path d="M50 12 V88" stroke="#a5682a" stroke-width="7" stroke-linecap="round"/><path d="M18 42 H82" stroke="${G}" stroke-width="7" stroke-linecap="round"/><path d="M50 53 H61 V42" fill="none" stroke="${R}" stroke-width="3"/></svg>`,
    'kt-notice': () => `<svg viewBox="0 0 100 100">${fond('#ffdfe2')}<path d="M20 12 H80 V88 H20 Z" fill="#fff" stroke="${O}" stroke-width="3.5"/>${[26, 42, 58, 74].map((y, i) => `<circle cx="31" cy="${y}" r="6.5" fill="${[R, J, T, V][i]}"/><path d="M43 ${y} H${[72, 64, 70, 58][i]}" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`).join('')}${im('ciseaux', 52, 70, 42, 17)}</svg>`
  };

  /* Cabane de plage (pour le jeu de tri) */
  const TEINTE = { Rectangle: '#12a5a0', Losange: '#7a4fd0', 'Carré': '#e8475b' };
  ART.chest = label => { const c = TEINTE[label] || '#8a94a6'; return `<div class="kt-cabane" aria-hidden="true"><svg viewBox="0 0 200 170"><rect x="22" y="58" width="156" height="106" fill="#ffe9b8" stroke="${O}" stroke-width="5"/>${[80, 102, 124, 146].map(y => `<path d="M24 ${y} H176" stroke="#dcb468" stroke-width="3"/>`).join('')}<path d="M8 62 L100 8 L192 62 Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M68 164 V108 H132 V164" fill="${O}" stroke="${O}" stroke-width="5"/></svg><span class="kt-cabane-nom" style="--c:${c}">${label}</span></div>`; };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="ktJour" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa6e6"/><stop offset="1" stop-color="#d6f1ff"/></linearGradient></defs><rect width="800" height="500" fill="url(#ktJour)"/>
    ${nuage(60, 200, 1, .6)}${nuage(560, 160, 1.2, .6)}<rect y="392" width="800" height="50" fill="#2b8fbf"/><path d="M0 436 Q200 418 420 432 T800 426 V500 H0 Z" fill="#ffe2a1"/>
    ${im('cabane-rouge', 110, 376, 78, 84)}${im('chateau', 560, 400, 76, 74)}${im('mouette', 660, 410, 52, 56)}</svg>`;

  /* La machine à vent (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-20 -12 L20 -12 L42 -22 V22 L20 12 H-20 Z" fill="${T}"/><path d="M2 -12 H14 V12 H2 Z" fill="${J}"/></g>
    <path d="M-30 56 L-12 4 H12 L30 56 Z" fill="${G}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle r="9" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('zephyr.png', 'kite', 'Machovka', '2317/kite', 'Mascotte, scène du chapitre'),
    cr('herisson.png', 'hedgehog - coloured', 'frankes', '214343/hedgehog-coloured', 'Scène du chapitre, carte du carnet de cours'),
    cr('panier.png', 'picnic basket', 'johnny_automatic', '414/picnic-basket', 'Carnet de cours'),
    cr('chateau.png', 'Sandcastle', 'j4p4n', '337407/sandcastle', 'Scène du chapitre, jeu de tir'),
    cr('vent.png', 'Wind blowing cloud', 'laobc', '67723/wind-blowing-cloud', 'Jeu de tir, armature du cerf-volant'),
    cr('ciseaux.png', 'Orange Scissors', 'blphoto', '5004/orange-scissors', 'La notice de montage'),
    cr('mouette.png', 'Seagull', 'meneya', '281502/seagull', 'Scène du chapitre, jeu de tir'),
    cr('phare.png', 'Lighthouse', 'Anonymous', '23871/lighthouse', 'Scène du chapitre'),
    cr('moulin.png', 'Windmill', 'ksly4ever', '194002/windmill', 'Scène du chapitre'),
    cr('cabane-rouge.png', 'Beach hut 1', 'Firkin', '287755/beach-hut-1', 'Scène du chapitre, jeu de tir'),
    cr('cabane-verte.png', 'Beach hut 4', 'Firkin', '287758/beach-hut-4', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.cerfvolant = ART;
})(window.MJ);
