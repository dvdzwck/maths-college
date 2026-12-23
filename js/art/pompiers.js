/* Univers « La Brigade de la médiatrice » (6e · chapitre 11 La médiatrice d'un segment).
   Une ville au crépuscule, deux casernes A et B, et un incendie juste au milieu : les deux camions arrivent en même temps.
   Palette : rouge camion, bleu nuit, jaune des bandes réfléchissantes, orange des flammes. */
(function (MJ) {
  const O = '#1f2a44', R = '#d62828', J = '#ffd43b', EAU = '#74c0fc';
  const ART = {};
  const IMG = 'img/pompiers/';
  ART.img = Object.fromEntries(['camion', 'pompiere', 'pompier', 'blond', 'feu', 'casque', 'tuyau', 'extincteur', 'bouche', 'cone', 'tison', 'caserne', 'sirene', 'alarme'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.casque;    // image du carnet de cours
  ART.img.guide = ART.img.alarme;     // image à droite de la carte du carnet
  ART.mascot = ART.img.tison;
  ART.mascotAlt = 'Tison le dalmatien, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''} ${plus}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const nom = (x, y, t, taille = 28, col = '#fff') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="STIX Two Text, Cambria, serif" font-style="italic" font-weight="600" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const L = (x1, y1, x2, y2, c = R, w = 4.5, d = '') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const pt = (x, y, c = O) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${c}" stroke-width="3.5"/>`;
  const carre = (x, y, k = 9) => `<path d="M${x + k} ${y} v${-k} h${-k}" fill="none" stroke="${O}" stroke-width="3"/>`;
  /* Un immeuble ; i : numéro (pour allumer des fenêtres différentes) */
  const immeuble = (x, y, w, H, c, i) => `<rect x="${x}" y="${y - H}" width="${w}" height="${H}" fill="${c}"/>${Array.from({ length: Math.floor(H / 34) }, (_, r) => Array.from({ length: Math.floor(w / 30) }, (_, k) => `<rect x="${x + 10 + k * 30}" y="${y - H + 12 + r * 34}" width="13" height="17" rx="2" fill="${(r * 5 + k * 3 + i) % 4 ? '#ffe8a3' : '#5a6288'}" opacity=".85"/>`).join('')).join('')}`;
  const ville = (base, liste) => liste.map(([x, w, H], i) => immeuble(x, base, w, H, ['#3c456e', '#465082', '#353d64'][i % 3], i)).join('');

  /* Grande scène : casernes A et B, incendie sur la médiatrice */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une ville au crépuscule : deux casernes de pompiers A et B, et un incendie à égale distance des deux, sur la médiatrice du segment">
    <defs><linearGradient id="pomCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3264"/><stop offset=".6" stop-color="#b4567a"/><stop offset="1" stop-color="#ffb26b"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#pomCiel)"/>
    ${ville(312, [[0, 90, 150], [96, 70, 210], [172, 100, 120], [280, 76, 190], [364, 96, 140], [470, 70, 226], [690, 74, 240], [772, 96, 150], [876, 80, 200], [964, 100, 130], [1072, 70, 220], [1146, 60, 160]])}
    <rect y="306" width="1200" height="114" fill="#59607c"/><path d="M0 312 H1200" stroke="${O}" stroke-width="5"/>
    ${L(560, 372, 900, 372, '#fff', 5)}${L(730, 420, 730, 30, J, 5, '14 12')}
    <path d="M730 354 h18 v18" fill="none" stroke="#fff" stroke-width="4"/>${[641, 649, 811, 819].map(x => L(x, 361, x, 383, '#fff', 4)).join('')}
    <path d="M560 372 L730 150 L900 372" fill="none" stroke="${EAU}" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/>
    ${im('feu', 681, 52, 98, 120, 'pom-flamme')}
    ${im('caserne', 486, 227, 148, 125)}${im('caserne', 826, 227, 148, 125)}
    <circle cx="560" cy="372" r="8" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="900" cy="372" r="8" fill="#fff" stroke="${O}" stroke-width="4"/>
    ${nom(536, 404, 'A', 34)}${nom(924, 404, 'B', 34)}
    <g class="pom-roule">${im('camion', 640, 301, 100, 56)}</g>
  </svg>`;

  /* Icône du chapitre : le segment, sa médiatrice et la flamme */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="${R}" stroke="${O}" stroke-width="5"/>${L(50, 12, 50, 90, J, 5)}${L(18, 70, 82, 70, '#fff', 5)}${pt(18, 70)}${pt(82, 70)}${im('feu', 34, 16, 32, 39)}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${im('casque', 6, 8, 88, 42)}<circle cx="50" cy="66" r="25" fill="#fffdf4" stroke="${O}" stroke-width="4"/>${txt(50, 75, num, 25, R)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3e3')}<g transform="translate(0 -4)">${L(14, 34, 54, 34, '#1c5fc4')}${L(34, 14, 34, 54)}${carre(34, 34, 8)}</g>${L(48, 72, 90, 72, '#1c5fc4')}${L(58, 88, 80, 54)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#34406e')}${im('feu', 50, 10, 40, 49)}<path d="M20 84 Q40 40 66 44" stroke="${EAU}" stroke-width="8" fill="none" stroke-linecap="round"/>${im('tuyau', 6, 54, 48, 39)}</svg>`,
    'pom-alerte': () => `<svg viewBox="0 0 100 100">${fond('#fff3bf')}${im('sirene', 14, 12, 72, 72)}</svg>`,
    'pom-incendie': () => `<svg viewBox="0 0 100 100">${fond('#e9f7df')}${[28, 50, 72].map(x => L(x, 10, x, 90, '#b9cfa6', 1.6) + L(10, x, 90, x, '#b9cfa6', 1.6)).join('')}${L(50, 10, 50, 90, R, 3.5, '2 7')}${pt(28, 72)}${pt(72, 72)}${im('feu', 36, 16, 28, 34)}</svg>`,
    'pom-echelles': () => `<svg viewBox="0 0 100 100">${fond('#d0ebff')}${L(50, 14, 50, 82, R, 3.5)}${L(12, 82, 88, 82, O)}${[[16, 1], [84, -1]].map(([x, s]) => L(x, 82, 50, 22, '#e8590c', 6) + [.2, .4, .6, .8].map(k => { const X = x + (50 - x) * k, Y = 82 - 60 * k; return L(X - 5, Y - 3 * s, X + 5, Y + 3 * s, '#fff', 2.5); }).join('')).join('')}${pt(50, 22)}</svg>`,
    'pom-lances': () => `<svg viewBox="0 0 100 100">${fond('#fffdf4')}<circle cx="32" cy="52" r="28" fill="${EAU}44" stroke="#1c7ed6" stroke-width="3.5"/><circle cx="68" cy="52" r="28" fill="${EAU}44" stroke="#1c7ed6" stroke-width="3.5"/>${L(50, 12, 50, 92)}${L(32, 52, 68, 52, O)}${pt(32, 52)}${pt(68, 52)}</svg>`,
    'pom-bouches': () => `<svg viewBox="0 0 100 100">${fond('#ffe8cc')}${im('bouche', 30, 14, 41, 72)}</svg>`,
    'pom-villages': () => `<svg viewBox="0 0 100 100">${fond('#e9f7df')}<circle cx="50" cy="52" r="32" fill="none" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="6 5"/><path d="M22 68 L78 68 L42 21 Z" fill="none" stroke="${O}" stroke-width="3"/>${pt(22, 68)}${pt(78, 68)}${pt(42, 21)}${im('caserne', 33, 32, 34, 29)}</svg>`
  };

  /* Garage de caserne (pour le jeu de tri) */
  ART.chest = label => `<div class="pom-garage" aria-hidden="true"><svg viewBox="0 0 220 160"><g stroke="${O}" stroke-width="5" stroke-linejoin="round"><path d="M8 52 L110 8 L212 52 Z" fill="#a61e1e"/><rect x="18" y="52" width="184" height="104" fill="${R}"/><rect x="42" y="94" width="136" height="62" fill="#ffe8a3"/></g><path d="M42 114 h136 M42 134 h136" stroke="${O}" stroke-width="3"/><circle cx="110" cy="34" r="9" fill="${J}" stroke="${O}" stroke-width="4"/></svg><span class="pom-garage-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : la ville la nuit */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="pomNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#252b56"/><stop offset="1" stop-color="#8d4a78"/></linearGradient></defs><rect width="800" height="500" fill="url(#pomNuit)"/>
    <g opacity=".6">${ville(452, [[0, 90, 190], [96, 74, 260], [176, 96, 150], [278, 76, 220], [440, 78, 240], [524, 96, 160], [626, 74, 270], [706, 94, 180]])}</g>
    <rect y="448" width="800" height="52" fill="#59607c"/><path d="M0 450 H800" stroke="${O}" stroke-width="5"/>${im('camion', 70, 384, 160, 90)}${im('bouche', 640, 404, 40, 70)}</svg>`;

  /* La lance à incendie (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <path d="M0 4 Q-30 26 -10 56" fill="none" stroke="${O}" stroke-width="17"/><path d="M0 4 Q-30 26 -10 56" fill="none" stroke="#e9ecef" stroke-width="10"/>
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-16" y="-11" width="34" height="22" rx="4" fill="${R}"/><path d="M18 -9 L48 -6 V6 L18 9 Z" fill="${J}"/><rect x="46" y="-9" width="9" height="18" rx="3" fill="#adb5bd"/></g>
    <circle r="7" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('tison.png', 'Dalmatian dawg', 'ruthirsty', '184799/dalmatian-dawg', 'Mascotte'),
    cr('caserne.png', 'firestation mimooh 01', 'mimooh', '90121/firestation-mimooh-01', 'Scène du chapitre, plans de la ville'),
    cr('alarme.png', 'fireman alarm mimooh 01', 'mimooh', '90109/fireman-alarm-mimooh-01', 'Carte du carnet de cours'),
    cr('sirene.png', 'Red signal light', 'qubodup', '177927/red-signal-light', 'Alerte à la caserne'),
    cr('camion.png, feu.png, casque.png, tuyau.png, extincteur.png, bouche.png, cone.png, pompiere.png, pompier.png, blond.png', 'Firefighter Theme By jozefm84', 'GDJ', '317641/firefighter-theme-by-jozefm84', 'Scène du chapitre et mini-jeux')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.pompiers = ART;
})(window.MJ);
