/* Univers « Mission Mars : le rover Sillon » (4e · chapitre 18 Algorithmique et programmation).
   Une base sur la planète rouge : dunes, cratères, cristaux, antenne radio et un petit rover à programmer avec Scratch.
   Mascotte : Sillon le rover (dessin original). Palette : ocre et rouille, bleu nuit, turquoise, jaune cristal.
   (Les thèmes « espace » et « station » sont ceux de la 3e et de la 5e.) */
(function (MJ) {
  const O = '#3b1a24', ROUILLE = '#c4512d', OCRE = '#e9965a', SABLE = '#f7c795', NUIT = '#2b2350', EAU = '#2fc4d6', OR = '#ffc83d', CREME = '#fff8f0';
  const ART = {};

  /* Images rangées dans img/mars/ : libres de droits (CC0, Openclipart), sauf sillon.svg, dessiné pour le site. */
  const IMG = 'img/mars/';
  ART.img = Object.fromEntries(['planete', 'alien', 'antenne', 'meteore', 'cristal', 'rubis', 'rocher', 'cristaux', 'astronaute', 'fusee'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.sillon = IMG + 'sillon.svg';
  ART.img.carnet = ART.img.antenne;      // image du carnet de cours
  ART.img.guide = ART.img.alien;         // image à droite de la carte du carnet
  ART.mascot = ART.img.sillon;
  ART.mascotAlt = 'Sillon, le petit rover martien, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const bloc = (x, y, w, t, c, taille = 14, hh = 24) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="5" fill="${c}" stroke="#fff" stroke-width="2"/>${t ? txt(x + w / 2, y + hh * .72, t, taille, '#fff') : ''}`;
  const etoiles = (W, H, n) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 137 + 23) % W}" cy="${(i * 71 + 17) % H}" r="${1.4 + i % 3 * .7}" fill="#fff" opacity="${.5 + i % 3 * .2}"/>`).join('');
  /* Un cratère vu de biais */
  const cratere = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .32}" fill="#a83f24" stroke="#8b3220" stroke-width="3"/><path d="M${x - r * .8} ${y + r * .08} a${r * .82} ${r * .24} 0 0 0 ${r * 1.6} 0" fill="none" stroke="#f0a876" stroke-width="3"/>`;
  /* La base : deux dômes de verre reliés par un sas */
  const dome = (x, y, r, c) => `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y} Z" fill="${c}" stroke="${O}" stroke-width="5"/><path d="M${x - r * .6} ${y - r * .3} A${r * .7} ${r * .7} 0 0 1 ${x - r * .1} ${y - r * .72}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/><rect x="${x - r - 6}" y="${y - 4}" width="${2 * r + 12}" height="16" rx="5" fill="#e9e3ee" stroke="${O}" stroke-width="4"/>`;

  /* Sillon vu de dessus, tourné vers le haut : le lutin des scènes quadrillées */
  ART.ROVER = (k = 1) => `<g transform="scale(${k})" stroke="${O}" stroke-width="3" stroke-linejoin="round">
      <g fill="#5a4a5e">${[-17, 0, 17].map(y => `<rect x="-24" y="${y - 6}" width="9" height="13" rx="3"/><rect x="15" y="${y - 6}" width="9" height="13" rx="3"/>`).join('')}</g>
      <path d="M0 -36 l9 11 h-18 z" fill="${OR}"/>
      <rect x="-15" y="-22" width="30" height="46" rx="7" fill="#ffb03a"/><rect x="-11" y="0" width="22" height="19" rx="3" fill="#3564c9"/><path d="M0 0 v19 M-11 9.5 h22" stroke="#a8c6ff" stroke-width="2"/>
      <rect x="-12" y="-18" width="24" height="13" rx="6" fill="#f4f7fb"/><circle cx="-5" cy="-12" r="3" fill="${O}" stroke="none"/><circle cx="5" cy="-12" r="3" fill="${O}" stroke="none"/>
    </g>`;
  /* Un cratère vu de dessus et un cristal, pour les cartes quadrillées (centre en 0 ; 0) */
  ART.trou = `<circle r="19" fill="#8b3220"/><circle r="19" fill="none" stroke="#f3b184" stroke-width="4"/><circle cx="3" cy="3" r="11" fill="#6d2418"/>`;
  ART.gemme = `<circle r="21" fill="#fff6c9" opacity=".75"/><path d="M0 -18 L12 -3 L0 18 L-12 -3 Z" fill="${OR}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M-12 -3 H12 M0 -18 V18" stroke="${O}" stroke-width="1.5"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="La base martienne au crépuscule : deux dômes, une fusée, une antenne radio, des cristaux, et un petit rover qui trace un carré dans le sable">
    <defs><linearGradient id="rovCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NUIT}"/><stop offset=".55" stop-color="#8d3f56"/><stop offset=".85" stop-color="#f0a070"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#rovCiel)"/>${etoiles(1200, 170, 46)}
    <circle cx="690" cy="66" r="15" fill="#f6e6d2"/><circle cx="752" cy="44" r="8" fill="#e2c4b4"/>
    ${im('meteore', 1010, 26, 150, 54, 'rov-meteore')}
    <path d="M0 262 L150 214 L260 248 L420 186 L560 246 L700 206 L840 252 L980 198 L1100 240 L1200 214 V420 H0 Z" fill="#a8452f"/>
    <path d="M0 290 Q260 236 560 282 T1200 262 V420 H0 Z" fill="#cf6a3e"/>
    ${dome(860, 278, 58, '#bff1f3')}${dome(960, 280, 40, '#ffe3a1')}<rect x="846" y="244" width="28" height="34" rx="6" fill="#f4f7fb" stroke="${O}" stroke-width="4"/>
    ${im('fusee', 1064, 110, 90, 174)}${im('antenne', 664, 178, 106, 116)}
    <path d="M0 338 Q320 286 700 326 T1200 306 V420 H0 Z" fill="${OCRE}"/>
    ${cratere(1120, 352, 46)}${cratere(640, 392, 34)}${cratere(980, 330, 22)}
    <!-- le carré tracé par le rover -->
    <path d="M742 402 L792 344 H950 L926 402 Z" fill="none" stroke="#a83f24" stroke-width="9" stroke-linejoin="round" stroke-dasharray="14 7"/>
    ${im('cristaux', 1010, 340, 110, 62)}${im('astronaute', 566, 236, 62, 112, 'rov-saute')}
    <g class="rov-roule">${im('sillon', 756, 292, 116, 111)}</g>
    <g transform="translate(900 74)"><path d="M0 0 h150 q12 0 12 12 v54 q0 12 -12 12 h-96 l-42 34 l10 -34 h-22 q-12 0 -12 -12 v-54 q0 -12 12 -12 z" transform="translate(-60 0)" fill="${CREME}" stroke="${O}" stroke-width="4"/>${bloc(-58, 12, 130, 'répéter 4 fois', '#ffab19', 15)}${bloc(-44, 40, 116, 'avancer', '#4c97ff', 15)}</g>
  </svg>`;

  /* Icône du chapitre : la planète rouge et un petit script */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="${NUIT}" stroke="${O}" stroke-width="4"/><path d="M8 70 Q50 48 92 66 V80 Q92 92 80 92 H20 Q8 92 8 80 Z" fill="${ROUILLE}"/>${etoiles(80, 40, 8)}${im('sillon', 40, 34, 52, 50)}${bloc(12, 16, 50, '', '#ffbf00', 10, 13)}${bloc(12, 30, 40, '', '#4c97ff', 10, 13)}${bloc(12, 44, 30, '', '#ff8c1a', 10, 13)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un écusson de mission avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="${NUIT}" stroke="${O}" stroke-width="4"/><circle cx="50" cy="50" r="37" fill="${ROUILLE}" stroke="${OR}" stroke-width="4"/><path d="M6 60 Q44 20 95 40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="55" r="22" fill="${CREME}" stroke="${O}" stroke-width="3"/>${txt(50, 64, num, String(num).length > 2 ? 21 : 26, ROUILLE)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond(SABLE)}${bloc(14, 12, 46, '', '#ffbf00', 10, 14)}${bloc(40, 30, 46, '', '#ffab19', 10, 14)}${[['#ffbf00', 10], ['#ffab19', 31], ['#ff8c1a', 52], ['#3f9142', 73]].map(([c, x]) => `<path d="M${x} 62 h17 v24 q0 5 -5 5 h-7 q-5 0 -5 -5 z" fill="${c}" stroke="${O}" stroke-width="3"/><path d="M${x - 1} 62 q9 -12 19 0 z" fill="#e9e3ee" stroke="${O}" stroke-width="3"/>`).join('')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${etoiles(90, 60, 9)}${[[32, 34, 15, '40'], [70, 30, 14, '72°'], [60, 64, 14, 'x']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb27a" stroke="#ffe3c4" stroke-width="3"/>${txt(x, y + 5, t, 13)}`).join('')}<path d="M22 86 L46 72" stroke="${EAU}" stroke-width="5" stroke-dasharray="7 5"/><circle cx="18" cy="86" r="8" fill="${EAU}"/></svg>`,
    'rov-ordre': () => `<svg viewBox="0 0 100 100">${fond(OCRE)}${bloc(12, 14, 52, 'avancer', '#4c97ff', 12, 19)}${bloc(24, 38, 52, 'tourner', '#4c97ff', 12, 19)}<path d="M74 22 q14 12 4 26 m-7 -6 l7 7 l8 -6" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(26 78) rotate(90) scale(.5)">${ART.ROVER()}</g><path d="M46 78 H66" stroke="${O}" stroke-width="4" stroke-dasharray="6 5"/><g transform="translate(80 77) scale(.7)">${ART.gemme}</g></svg>`,
    'rov-radio': () => `<svg viewBox="0 0 100 100">${fond('#cdeff2')}${im('antenne', 8, 10, 44, 48)}<path d="M54 22 q8 8 0 18 M62 16 q14 14 0 30 M70 10 q20 20 0 42" fill="none" stroke="${ROUILLE}" stroke-width="4" stroke-linecap="round"/>${[['↑', 41, 58], ['←', 22, 76], ['→', 60, 76]].map(([t, x, y]) => `<rect x="${x}" y="${y}" width="18" height="16" rx="4" fill="${OR}" stroke="${O}" stroke-width="3"/>${txt(x + 9, y + 13, t, 14)}`).join('')}</svg>`,
    'rov-message': () => `<svg viewBox="0 0 100 100">${fond(CREME)}${[0, 1, 2, 3, 4, 5].map(i => bloc(12, 12 + i * 13, 26, '', i % 2 ? '#0fbd8c' : '#4c97ff', 10, 11)).join('')}<path d="M44 50 h12 m-5 -6 l6 6 l-6 6" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${bloc(62, 30, 28, '×3', '#ffab19', 12, 15)}<rect x="62" y="43" width="6" height="28" fill="#ffab19"/>${bloc(69, 46, 21, '', '#4c97ff', 10, 11)}${bloc(69, 58, 21, '', '#0fbd8c', 10, 11)}<rect x="62" y="70" width="24" height="6" rx="2" fill="#ffab19"/></svg>`,
    'rov-traces': () => `<svg viewBox="0 0 100 100">${fond(OCRE)}<path d="M34 78 L18 50 L34 22 H66 L82 50 L66 78" fill="none" stroke="#8b3220" stroke-width="7" stroke-dasharray="9 5" stroke-linejoin="round"/><g transform="translate(52 78) rotate(-90) scale(.55)">${ART.ROVER()}</g>${txt(50, 58, '60°', 22, CREME)}</svg>`,
    'rov-batterie': () => `<svg viewBox="0 0 100 100">${fond('#cdeff2')}<rect x="12" y="34" width="68" height="40" rx="7" fill="#fff" stroke="${O}" stroke-width="5"/><rect x="80" y="46" width="9" height="16" rx="3" fill="${O}"/>${[0, 1, 2].map(i => `<rect x="${19 + i * 15}" y="41" width="11" height="26" rx="3" fill="#4ccf7a"/>`).join('')}${txt(70, 61, '?', 20, ROUILLE)}${bloc(16, 12, 66, 'ajouter 5', '#ff8c1a', 13, 18)}</svg>`,
    'rov-detecteur': () => `<svg viewBox="0 0 100 100">${fond(SABLE)}${im('rocher', 10, 54, 38, 31)}${im('cristal', 60, 40, 24, 50)}${txt(29, 75, '20', 15, CREME)}<path d="M22 14 H78 L90 27 L78 40 H22 L10 27 Z" fill="#3f9142" stroke="${O}" stroke-width="3"/>${txt(50, 33, 'm &lt; 14', 18, '#fff')}</svg>`,
    bientot: () => im('planete', 0, 0, 100, 100)
  };

  /* Capsules du jeu de tri : une couleur de bloc par capsule */
  const CAPS = { 'Événement': ['#ffbf00', '⚑'], 'Boucle': ['#ffab19', '↻'], 'Variable': ['#ff8c1a', 'n'], 'Condition': ['#3f9142', '?'] };
  ART.chest = label => {
    const [c, s] = CAPS[label] || CAPS.Boucle;
    return `<div class="rov-capsule" aria-hidden="true"><svg viewBox="0 0 120 112"><path d="M22 40 Q60 -14 98 40 Z" fill="#f4f7fb" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M14 40 H106 L96 92 Q94 100 86 100 H34 Q26 100 24 92 Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M26 96 l-12 13 M94 96 l12 13" stroke="${O}" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="68" r="21" fill="${CREME}" stroke="${O}" stroke-width="4"/>${txt(60, 78, s, 28, O)}</svg><span>${label}</span></div>`;
  };

  /* Décor du jeu de bulles : la nuit au-dessus de la base */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="rovNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1740"/><stop offset=".7" stop-color="#6b3355"/><stop offset="1" stop-color="#d9764e"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#rovNuit)"/>${etoiles(800, 330, 60)}
    <path d="M0 430 L120 384 L250 424 L400 372 L560 420 L690 380 L800 412 V500 H0 Z" fill="#a8452f"/><path d="M0 452 Q300 416 800 446 V500 H0 Z" fill="${OCRE}"/>
    ${dome(130, 452, 46, '#bff1f3')}${im('fusee', 672, 316, 74, 142)}${cratere(560, 472, 34)}
  </svg>`;

  /* Lance-rayon de la base (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-11" width="46" height="22" rx="6" fill="#f4f7fb" stroke="${O}" stroke-width="4"/><path d="M14 -11 v22 M26 -11 v22" stroke="${ROUILLE}" stroke-width="5"/><circle cx="48" cy="0" r="9" fill="${EAU}" stroke="${O}" stroke-width="4"/></g>
    <circle r="21" fill="#ffb03a" stroke="${O}" stroke-width="4"/><circle r="8" fill="${EAU}" stroke="${O}" stroke-width="3"/>
  </svg>`;

  const oc = (fichier, titre, auteur, num, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${num}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    oc('planete.png', 'Mars 3D Globe', 'GDJ', 233960, 'mars-3d-globe', 'Mini-jeux'),
    oc('alien.png', 'Impressed alien', 'The_Martin', 270230, 'impressed-alien-fixed', 'Carte du carnet, mini-jeux'),
    oc('antenne.png', 'Satellite Dish', 'Anonymous', 23982, 'satellite-dish', 'Scène du chapitre, carnet de cours, la télécommande martienne'),
    oc('meteore.png', 'Fireball', 'VexStrips', 196149, 'fireball', 'Scène du chapitre'),
    oc('cristal.png', 'Yellow Crystal', 'DerMedienwolf', 299164, 'yellow-crystal', 'Le détecteur de cristaux'),
    oc('rubis.png', 'Misc Gem Ruby', 'glitch', 210264, 'misc-gem-ruby', 'Mini-jeux'),
    oc('rocher.png', 'Asteroid', 'marcodiego', 323535, 'asteroid', 'Le détecteur de cristaux'),
    oc('cristaux.png', 'Ilmenskie Cave Crystal 4', 'glitch', 209832, 'ilmenskie-cave-crystal-4', 'Scène du chapitre'),
    oc('astronaute.png', 'Astronaut on Mars (astronaute seul)', 'j4p4n', 323529, 'astronaut-on-mars', 'Scène du chapitre, mini-jeux'),
    oc('fusee.png', 'Astronaut on Mars (fusée seule)', 'j4p4n', 323529, 'astronaut-on-mars', 'Scène du chapitre, les météorites')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.mars = ART;
})(window.MJ);
