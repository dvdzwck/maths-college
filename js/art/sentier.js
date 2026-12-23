/* Univers « Le Sentier des arrondis » (6e · chapitre 12 Arrondi et valeur approchée d'un nombre).
   Un sentier de randonnée en montagne : des refuges de kilomètre en kilomètre, des panneaux en bois, un pont suspendu.
   Arrondir, c'est rejoindre le refuge le plus proche. Mascotte : Siffle, la marmotte.
   Palette : vert alpage, bleu ciel, bois, rouge des balises. Contours vert très foncé épais. */
(function (MJ) {
  const O = '#26352b'; // couleur des contours (vert très foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/sentier/. */
  const IMG = 'img/sentier/';
  ART.img = Object.fromEntries(['marmotte', 'bouquetin', 'sac', 'chaussures', 'jumelles', 'edelweiss', 'tente', 'feu', 'fromage', 'randonneur', 'gourde', 'chapeau'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.sac;           // image du carnet de cours
  ART.img.guide = ART.img.chaussures;     // image à droite de la carte du carnet
  ART.mascot = ART.img.marmotte;
  ART.mascotAlt = 'Siffle la marmotte, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh) => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"/>`;

  /* Refuge en bois : (x, y) est le milieu de la base, e l'échelle (1 → 100 de large), t le nombre écrit sur la façade */
  ART.refuge = (x, y, e = 1, t = '', toit = '#c2412a') => {
    const f = String(t).length > 5 ? 19 : String(t).length > 3 ? 23 : 29;
    return `<g transform="translate(${x} ${y}) scale(${e})"><path d="M22 -84V-58H36V-74Z" fill="#a9b0b3" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-40 0V-46L0 -80L40 -46V0Z" fill="#c98d4e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-38 -14H38M-38 -28H38" stroke="#a56c34" stroke-width="3"/>
      <path d="M-52 -40L0 -88L52 -40L44 -30L0 -70L-44 -30Z" fill="${toit}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      ${t !== '' ? `<rect x="-36" y="-37" width="72" height="31" rx="6" fill="#fffbe9" stroke="${O}" stroke-width="3.5"/>${txt(0, -21.5 + f * .35, t, f)}` : `<rect x="-10" y="-28" width="20" height="28" fill="#6b4320" stroke="${O}" stroke-width="3.5"/>`}</g>`;
  };
  const sapin = (x, y, e = 1, c = '#2f7a4a') => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-5 0V-14H5V0Z" fill="#7a4d25" stroke="${O}" stroke-width="3"/><path d="M0 -84L22 -48H12L28 -12H-28L-12 -48H-22Z" fill="${c}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
  const mont = (x, y, l, hh, c = '#8fa7b8') => `<path d="M${x - l} ${y}L${x} ${y - hh}L${x + l} ${y}Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M${x - l * .3} ${y - hh * .7}L${x} ${y - hh}L${x + l * .3} ${y - hh * .7}L${x + l * .13} ${y - hh * .62}L${x} ${y - hh * .72}L${x - l * .14} ${y - hh * .6}Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
  const balise = (x, y, l = 26) => `<rect x="${x}" y="${y}" width="${l}" height="${l * .32}" fill="#fff" stroke="${O}" stroke-width="2.5"/><rect x="${x}" y="${y + l * .32}" width="${l}" height="${l * .32}" fill="#d8322a" stroke="${O}" stroke-width="2.5"/>`;
  ART.mont = mont; ART.sapin = sapin;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un sentier de randonnée en montagne : un randonneur se trouve au kilomètre 4,3, entre le refuge 4 et le refuge 5 ; des sommets enneigés, des sapins, une tente et un bouquetin">
    <rect width="1200" height="420" fill="#bfe6f7"/><circle cx="1108" cy="66" r="36" fill="#ffd84a" stroke="${O}" stroke-width="4"/>
    <g fill="#fff" stroke="${O}" stroke-width="3"><path d="M520 78q4 -26 32 -22q14 -24 42 -10q30 -4 30 24q0 14 -18 14H534q-14 0 -14 -6z"/><path d="M838 58q4 -20 26 -18q12 -18 34 -8q22 -2 24 18q0 12 -14 12H850q-12 0 -12 -4z"/></g>
    ${mont(610, 262, 190, 150, '#a9bfcc')}${mont(1000, 262, 200, 178, '#a9bfcc')}${mont(800, 266, 210, 214)}
    <path d="M0 262Q200 200 420 250T820 244T1200 236V420H0Z" fill="#8cc968" stroke="${O}" stroke-width="4"/>
    <path d="M0 330Q240 280 520 318T1200 300V420H0Z" fill="#6bb255" stroke="${O}" stroke-width="4"/>
    ${sapin(486, 300, .8)}${sapin(530, 306, 1, '#3b8f58')}${sapin(906, 294, .8)}${sapin(942, 300, 1, '#3b8f58')}${sapin(1180, 296, .9)}
    <!-- le sentier gradué, d'un refuge à l'autre -->
    <path d="M440 372H1200" stroke="${O}" stroke-width="30"/><path d="M440 372H1200" stroke="#ecd29b" stroke-width="22"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M${600 + i * 40} ${i % 5 ? 362 : 356}V${i % 5 ? 382 : 388}" stroke="${O}" stroke-width="${i % 5 ? 4 : 6}"/>`).join('')}
    ${ART.refuge(600, 358, 1.15, '4')}${ART.refuge(1000, 358, 1.15, '5', '#2f7fb8')}
    ${img('randonneur', 686, 268, 68, 94)}<rect x="690" y="386" width="60" height="28" rx="7" fill="#ffd84a" stroke="${O}" stroke-width="3"/>${txt(720, 407, '4,3', 21)}
    ${img('tente', 800, 272, 92, 66)}${img('bouquetin', 846, 164, 46, 54)}
    <path d="M692 326H676" stroke="#d8322a" stroke-width="7"/><path d="M680 313L660 326L680 339Z" fill="#d8322a"/>
  </svg>`;

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#bfe6f7" stroke="${O}" stroke-width="4"/><path d="M8 66Q50 50 92 66V80Q92 92 80 92H20Q8 92 8 80Z" fill="#6bb255"/>${ART.refuge(68, 74, .5, '5')}${img('marmotte', 13, 26, 36, 50)}${txt(50, 90, '4,7 ≈ 5', 15)}</svg>`;

  const bulle = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e9faff" stroke="${O}" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} -${r * .4} ${r * .5} -${r * .4}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(x, y + taille * .36, t, taille)}`;
  const fleche = (x, y, l, t, sens, c) => `<path d="${sens < 0 ? `M${x} ${y}l12 -11H${x + l}v22H${x + 12}Z` : `M${x + l} ${y}l-12 -11H${x}v22H${x + l - 12}Z`}" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${txt(x + l / 2 - sens * 3, y + 6, t, 17)}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un panneau de randonnée avec sa balise et le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M44 8H56V94H44Z" fill="#8a5a2c" stroke="${O}" stroke-width="4"/><path d="M10 20H78L94 39L78 58H10Z" fill="#ffcf4a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(48, 50, num, 31)}${balise(37, 68)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#8cc968')}${ART.refuge(28, 84, .44, '7')}${ART.refuge(73, 84, .44, '8', '#2f7fb8')}<rect x="28" y="14" width="44" height="22" rx="6" fill="#ffcf4a" stroke="${O}" stroke-width="3"/>${txt(50, 31, '7,6', 17)}<path d="M62 39L69 46M69 38V46H61" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#9ad8ee')}${bulle(31, 36, 20, '4,6', 17)}${bulle(71, 28, 14, '4,5', 12)}${bulle(64, 58, 12, '5', 14)}<path d="M6 76Q22 66 36 76T64 76T94 74V84Q94 94 84 94H16Q6 94 6 84Z" fill="#3a93c9" stroke="${O}" stroke-width="3"/></svg>`,
    'rn-refuge': () => `<svg viewBox="0 0 100 100">${fond('#bfe6f7')}<path d="M6 72H94V84Q94 94 84 94H16Q6 94 6 84Z" fill="#6bb255"/><path d="M10 77H90" stroke="#ecd29b" stroke-width="9"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${15 + i * 7} 73V81" stroke="${O}" stroke-width="2"/>`).join('')}${ART.refuge(22, 71, .34, '4')}${ART.refuge(78, 71, .34, '5', '#2f7fb8')}${img('randonneur', 50, 33, 28, 38)}</svg>`,
    'rn-panneau': () => `<svg viewBox="0 0 100 100">${fond('#bfe6f7')}<path d="M45 14H55V94H45Z" fill="#8a5a2c" stroke="${O}" stroke-width="3.5"/>${fleche(9, 34, 66, '4,3', -1, '#ffcf4a')}${fleche(25, 63, 66, '4,4', 1, '#f29a5a')}</svg>`,
    'rn-chiffre': () => `<svg viewBox="0 0 100 100">${fond('#e8dcc0')}${[['2', 20], ['5', 44], ['6', 77]].map(([t, x], i) => `<ellipse cx="${x}" cy="62" rx="${i > 1 ? 16 : 13}" ry="${i > 1 ? 21 : 18}" fill="${i > 1 ? '#ffcf4a' : '#b9c2c4'}" stroke="${O}" stroke-width="3.5"/>${txt(x, 72, t, i > 1 ? 31 : 27)}`).join('')}${txt(59, 77, ',', 30)}<path d="M77 14V32M69 25l8 9l8 -9" stroke="#d8322a" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'rn-pont': () => `<svg viewBox="0 0 100 100">${fond('#bfe6f7')}<path d="M6 48L26 52L20 94H16Q6 94 6 84ZM94 48L74 52L80 94H84Q94 94 94 84Z" fill="#a98a63" stroke="${O}" stroke-width="3"/><path d="M14 32Q50 60 86 32" fill="none" stroke="${O}" stroke-width="3.5"/><path d="M20 54Q50 76 80 54" fill="none" stroke="#8a5a2c" stroke-width="10"/><path d="M20 54Q50 76 80 54" fill="none" stroke="${O}" stroke-width="10" stroke-dasharray="2.5 9"/>${[26, 38, 50, 62, 74].map((x, i) => `<path d="M${x} ${[40, 45, 46, 45, 40][i]}V${[56, 62, 64, 62, 56][i]}" stroke="${O}" stroke-width="2.5"/>`).join('')}${img('marmotte', 34, 14, 32, 44)}</svg>`,
    'rn-sommets': () => `<svg viewBox="0 0 100 100">${fond('#bfe6f7')}${mont(34, 70, 26, 40)}${mont(64, 70, 28, 54, '#b9a58c')}<path d="M6 69H94V84Q94 94 84 94H16Q6 94 6 84Z" fill="#6bb255" stroke="${O}" stroke-width="3"/>${txt(50, 87, '≈ 4 800 m', 17, '#fff')}</svg>`,
    'rn-gouter': () => `<svg viewBox="0 0 100 100">${fond('#ffe7bf')}${img('fromage', 16, 12, 68, 48)}<path d="M42 14L36 56M62 12L62 56" stroke="#d8322a" stroke-width="3.5" stroke-dasharray="5 4"/>${txt(50, 84, '3,333…', 23)}</svg>`
  };

  /* Refuge du jeu de tri, avec le numéro du kilomètre */
  ART.chest = label => { const n = label.replace(/\D/g, ''); return `<div class="rn-abri" aria-hidden="true"><svg viewBox="-60 -96 120 104"><path d="M-60 8V-6Q0 -16 60 -6V8Z" fill="#6bb255"/>${ART.refuge(0, 0, 1, n, ['#c2412a', '#2f7fb8', '#7d5bb0'][n % 3])}</svg></div>`; };

  /* Décor du jeu de bulles : le torrent */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#d3eefa"/>${mont(180, 330, 220, 210, '#c1d2dc')}${mont(620, 330, 240, 250, '#c1d2dc')}
    <path d="M0 330Q200 280 420 322T800 306V500H0Z" fill="#a9da8a"/><path d="M0 408H800V500H0Z" fill="#3a93c9" stroke="${O}" stroke-width="5"/>
    <path d="M0 436Q50 424 100 436T200 436T300 436T400 436T500 436T600 436T700 436T800 436M40 470Q80 460 120 470T200 470M560 474Q600 464 640 474T720 474" stroke="#a8dcf2" stroke-width="6" fill="none"/>
    ${sapin(60, 398, 1.3)}${sapin(130, 404, 1)}${sapin(750, 402, 1.3)}${img('marmotte', 628, 292, 86, 118)}</svg>`;

  /* La gourde qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M-14 -13H34L42 -8H52V8H42L34 13H-14Z" fill="#d8322a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M26 -13V13M10 -13V13" stroke="#fff" stroke-width="5"/></g>
    <circle r="19" fill="#8a5a2c" stroke="${O}" stroke-width="4"/><circle r="8" fill="#ffcf4a" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('marmotte.png', 'Friendly Beaver', 'GDJ', '301397', 'Mascotte : page du chapitre, écrans de fin, mini-jeux'),
    credit('randonneur.png', 'Hiker - Isolated', 'CCX', '354695', 'Scène du chapitre, le refuge le plus proche'),
    credit('bouquetin.png', 'Ibex', 'AreYouPrepared', '355408', 'Scène du chapitre, mini-jeux'),
    credit('sac.png', 'Backpack (Green/Brown)', 'markc09', '12526', 'Carnet de cours, mini-jeux'),
    credit('chaussures.png', 'boots', 'israfil264', '347787', 'Carnet de cours, mini-jeux'),
    credit('jumelles.png', 'Blue Binoculars', 'ozant', '306466', 'La table d’orientation'),
    credit('edelweiss.png', 'edelweiss', 'Martouf', '3585', 'Mini-jeux'),
    credit('tente.png', 'Sleeping in a tent', 'Gerald_G', '8310', 'Scène du chapitre, mini-jeux'),
    credit('feu.png', 'Campfire - Isolated', 'mothsart', '333153', 'Le partage du ravitaillement'),
    credit('fromage.png', 'Moldy Cheese', 'Chrisdesign', '314575', 'Le partage du ravitaillement'),
    credit('gourde.png', 'Water Bottle', 'gsagri04', '169389', 'Le partage du ravitaillement'),
    credit('chapeau.png', 'Hunters hat', 'PomPrint', '292217', 'Mini-jeux')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.sentier = ART;
})(window.MJ);
