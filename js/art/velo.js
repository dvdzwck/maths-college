/* Univers « La Ronde des cinq étapes » (4e · chapitre 16 Vitesses, débits et grandeurs composées).
   Une course cycliste imaginaire à travers la campagne : peloton, col, ravitaillement, ligne d'arrivée.
   Mascotte : Braquet la girafe. Palette : ciel, vert des prés, orange vif, bleu nuit. Aucune vraie course ni marque. */
(function (MJ) {
  const O = '#22304a', CIEL = '#bfe5f8', PRE = '#8ecb6b', ROUTE = '#5d6677', ORANGE = '#f0762b', ROUGE = '#d9482b', BLEU = '#1f78b8', CREME = '#fffdf5', OR = '#ffd447';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/velo/. */
  const IMG = 'img/velo/';
  ART.img = Object.fromEntries(['girafe', 'cycliste', 'cycliste2', 'cycliste3', 'cycliste4', 'guepard', 'autruche', 'lievre', 'tortue', 'gourde', 'coupe', 'maison', 'eglise', 'tournesol', 'vache', 'galet', 'bouchon', 'glacon', 'canard', 'fer', 'cloche', 'bougie'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.gourde;       // image du carnet de cours
  ART.img.guide = ART.img.cycliste;      // image à droite de la carte du carnet
  ART.mascot = ART.img.girafe;
  ART.mascotAlt = 'Braquet la girafe, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, h, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${c ? ` class="${c}"` : ''}/>`;
  /* Damier noir et blanc de n × 2 cases de côté c */
  const damier = (x, y, n, c) => `<rect x="${x}" y="${y}" width="${n * c}" height="${2 * c}" fill="#fff" stroke="${O}" stroke-width="2"/>${Array.from({ length: n }, (_, i) => `<rect x="${x + i * c}" y="${y + (i % 2) * c}" width="${c}" height="${c}" fill="${O}"/>`).join('')}`;
  /* Roue dentée de rayon r avec n dents */
  const pignon = (x, y, r, n, c, cl = '') => `<g class="${cl}" style="transform-origin:${x}px ${y}px">${Array.from({ length: n }, (_, i) => `<rect x="${x - 4}" y="${y - r - 6}" width="8" height="12" rx="2" fill="${O}" transform="rotate(${360 / n * i} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="4"/></g>`;
  ART.pignon = pignon;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un peloton de quatre cyclistes traverse la campagne entre un village, des tournesols et une vache, vers une arche d’arrivée. Un panneau indique 36 kilomètres par heure égale 10 mètres par seconde">
    <defs><linearGradient id="vl-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc0ec"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#vl-ciel)"/><circle cx="560" cy="70" r="38" fill="${OR}"/>
    <g fill="#fff" opacity=".95" class="vl-nuages"><path d="M680 84q4 -30 34 -26q16 -28 46 -12q32 -6 32 24q18 14 -4 20H690q-22 -2 -10 -6Z"/><path d="M1000 52q4 -22 26 -18q14 -20 36 -8q24 -4 24 18q12 10 -4 14H1006q-16 -2 -6 -6Z"/></g>
    <path d="M0 236L160 130L280 210L420 118L560 214L700 150L820 216L960 122L1120 210L1200 170V420H0Z" fill="#9cc3c9"/><path d="M420 118l-34 24l22 6l14 -10l16 12l20 -6ZM960 122l-34 22l22 6l14 -10l16 12l20 -6Z" fill="#fff"/>
    <path d="M0 250Q220 190 460 244T860 222T1200 236V420H0Z" fill="#a9d97f"/><path d="M0 300Q300 246 620 290T1200 270V420H0Z" fill="${PRE}"/>
    ${img('eglise', 742, 146, 78, 116)}${img('maison', 814, 192, 74, 74)}${img('maison', 690, 204, 62, 62)}${img('vache', 992, 198, 66, 57)}
    ${[[476, 262], [512, 254], [548, 264], [584, 254], [620, 264]].map(([x, y]) => `<path d="M${x + 16} ${y + 24}V${y + 60}" stroke="#3b7a35" stroke-width="5"/>${img('tournesol', x, y, 34, 34)}`).join('')}
    <path d="M0 318H1200V404H0Z" fill="${ROUTE}"/><path d="M0 318H1200M0 404H1200" stroke="${O}" stroke-width="4"/><path d="M0 362H1200" stroke="#fff" stroke-width="5" stroke-dasharray="34 24"/><path d="M0 406H1200V420H0Z" fill="#6fae50"/>
    <path d="M1062 330V96M1172 398V96" stroke="${O}" stroke-width="13"/><path d="M1062 330V96M1172 398V96" stroke="${ORANGE}" stroke-width="7"/><rect x="1034" y="62" width="164" height="58" rx="10" fill="${ROUGE}" stroke="${O}" stroke-width="4"/>${txt(1116, 101, 'ARRIVÉE', 32, '#fff')}${damier(1040, 122, 12, 13)}
    <g class="vl-pedale vl-p3">${img('cycliste4', 482, 262, 116, 109)}</g><g class="vl-pedale vl-p2">${img('cycliste3', 604, 276, 118, 111)}</g><g class="vl-pedale">${img('cycliste2', 742, 262, 120, 113)}</g><g class="vl-pedale vl-p2">${img('cycliste', 886, 274, 128, 121)}</g>
    <g transform="translate(628 108)"><path d="M56 60V170" stroke="${O}" stroke-width="7"/><rect x="-26" y="0" width="164" height="62" rx="10" fill="${CREME}" stroke="${BLEU}" stroke-width="6"/>${txt(56, 28, '36 km/h', 24)}${txt(56, 52, '= 10 m/s', 22, ROUGE)}</g>
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="${CIEL}" stroke="${O}" stroke-width="4"/><path d="M8 60Q30 40 54 54T92 48V80Q92 92 80 92H20Q8 92 8 80Z" fill="${PRE}"/><path d="M8 72H92V82H8Z" fill="${ROUTE}"/>${img('cycliste', 14, 14, 72, 68)}</svg>`;

  /* Icônes des jeux */
  const roue = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${O}" stroke-width="5"/>${[0, 45, 90, 135].map(a => `<path d="M${x - r} ${y}H${x + r}" stroke="${O}" stroke-width="1.5" transform="rotate(${a} ${x} ${y})"/>`).join('')}`;
  ART.icon = {
    /* Exercice de cours : une roue de vélo avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="${CIEL}"/>${roue(50, 50, 42)}<circle cx="50" cy="50" r="27" fill="${CREME}" stroke="${ORANGE}" stroke-width="5"/>${txt(50, 60, num, String(num).length > 2 ? 26 : 30, ROUGE)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe2b8')}${[8, 38, 68].map(x => img('gourde', x, 34, 24, 58)).join('')}<rect x="16" y="12" width="68" height="22" rx="6" fill="${CREME}" stroke="${O}" stroke-width="3"/>${txt(50, 29, '45 km en 3 h', 11.5)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(CIEL)}${[[30, 32, 17, '18'], [70, 28, 15, '5'], [62, 62, 16, '60']].map(([x, y, r, t], i) => `<path d="M${x} ${y + r}v14" stroke="${O}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${[ROUGE, OR, '#5cc06a'][i]}" stroke="${O}" stroke-width="3"/>${txt(x, y + 6, t, 17, i === 1 ? O : '#fff')}`).join('')}<path d="M14 90V62M6 62H22M14 90H30" stroke="${O}" stroke-width="6" stroke-linecap="round"/></svg>`,
    'vl-derailleur': () => `<svg viewBox="0 0 100 100">${fond('#d9e3ee')}<path d="M34 22L72 30M34 78L72 58" stroke="${O}" stroke-width="4" stroke-dasharray="5 3"/>${pignon(34, 50, 24, 12, OR)}${pignon(72, 44, 12, 8, ORANGE)}${txt(34, 57, '1,4', 19)}</svg>`,
    'vl-animaux': () => `<svg viewBox="0 0 100 100">${fond(PRE)}${img('guepard', 39, 8, 24, 46)}${img('lievre', 12, 28, 26, 34)}${img('tortue', 64, 44, 30, 18)}<path d="M36 56H64V92H36ZM10 66H36V92H10ZM64 74H90V92H64Z" fill="${CREME}" stroke="${O}" stroke-width="3"/>${txt(50, 80, '1', 20)}${txt(23, 86, '2', 16)}${txt(77, 89, '3', 13)}</svg>`,
    'vl-allure': () => `<svg viewBox="0 0 100 100">${fond(CIEL)}<path d="M6 66H94V84H6Z" fill="${ROUTE}"/>${img('cycliste', 8, 32, 48, 45)}<circle cx="72" cy="32" r="19" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M72 20V32L81 38" fill="none" stroke="${ROUGE}" stroke-width="4" stroke-linecap="round"/><path d="M80 58V80" stroke="${O}" stroke-width="3"/>${damier(80, 56, 2, 6)}</svg>`,
    'vl-col': () => `<svg viewBox="0 0 100 100">${fond(CIEL)}<path d="M8 86L50 24L92 86Z" fill="${PRE}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M39 40L50 24L61 40L50 36Z" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M18 58L34 34M66 34L82 58m-10 -3l10 3l1 -10" fill="none" stroke="${ROUGE}" stroke-width="5" stroke-linecap="round"/>${txt(50, 78, '?', 34)}</svg>`,
    'vl-citerne': () => `<svg viewBox="0 0 100 100">${fond('#ffe2b8')}<path d="M16 24H46V42" fill="none" stroke="${O}" stroke-width="12"/><path d="M16 24H46V42" fill="none" stroke="#c9d2de" stroke-width="7"/><path d="M46 44V70" stroke="#35b6ea" stroke-width="6"/><rect x="20" y="66" width="60" height="22" fill="#7fd4f5"/><path d="M18 52V90H82V52" fill="none" stroke="${O}" stroke-width="5"/>${txt(72, 40, 'L/min', 14, BLEU)}</svg>`,
    'vl-flotte': () => `<svg viewBox="0 0 100 100">${fond(CIEL)}<path d="M6 48q11 -7 22 0t22 0t22 0t22 0V80Q94 94 80 94H20Q6 94 6 80Z" fill="#4fb4e0"/>${img('canard', 12, 20, 38, 36)}${img('galet', 54, 70, 32, 20)}<path d="M70 22V60m-8 -9l8 9l8 -9" fill="none" stroke="${ROUGE}" stroke-width="5" stroke-linecap="round"/></svg>`
  };

  /* Bidons du jeu de tri : une couleur par calcul */
  const TEINTES = [ROUGE, BLEU, '#2d8a4a'];
  ART.chest = label => {
    const i = Math.max(0, MJ.CONTENT['4e/ch16'].triCategories.findIndex(c => c.label === label));
    return `<div class="vl-bidon" aria-hidden="true"><svg viewBox="0 0 150 170"><path d="M60 6H90V22H60Z" fill="${O}"/><path d="M42 22H108V38H42Z" fill="${CREME}" stroke="${O}" stroke-width="5"/><path d="M30 40H120Q132 40 132 54V74Q122 82 132 92V150Q132 164 118 164H32Q18 164 18 150V92Q28 82 18 74V54Q18 40 30 40Z" fill="${TEINTES[i]}" stroke="${O}" stroke-width="5"/><path d="M34 52V70M34 98V146" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/><rect x="14" y="98" width="122" height="44" rx="8" fill="${CREME}" stroke="${O}" stroke-width="4"/>${txt(75, 130, label, 30)}</svg></div>`;
  };

  /* Décor du jeu de bulles : la ligne d'arrivée */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="vl-jour" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ef"/><stop offset="1" stop-color="#eaf8ff"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#vl-jour)"/><path d="M0 330L140 230L270 320L430 220L590 324L720 250L800 300V500H0Z" fill="#a9cdd2"/><path d="M0 360Q200 310 430 350T800 336V500H0Z" fill="${PRE}"/>
    ${img('eglise', 60, 256, 74, 110)}${img('maison', 128, 296, 72, 72)}${img('vache', 660, 322, 84, 73)}
    <path d="M0 410H800V476H0Z" fill="${ROUTE}"/><path d="M0 443H800" stroke="#fff" stroke-width="5" stroke-dasharray="30 22"/>${img('cycliste2', 190, 340, 108, 102)}${img('cycliste3', 520, 346, 108, 102)}</svg>`;

  /* Pompe à vélo (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="-14" y="-12" width="52" height="24" rx="6" fill="${ORANGE}" stroke="${O}" stroke-width="4"/><rect x="38" y="-6" width="14" height="12" rx="3" fill="#c9d2de" stroke="${O}" stroke-width="4"/><path d="M-30 0H-14M-32 -16V16" stroke="${O}" stroke-width="7" stroke-linecap="round"/></g>
    <circle r="16" fill="${BLEU}" stroke="${O}" stroke-width="4"/><circle r="6" fill="${OR}" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('girafe.png', 'Giraffe Cyclist', 'Bingenberg', '182032', 'Mascotte (Braquet) : page du chapitre, la course des animaux, écrans de fin'),
    credit('cycliste.png, cycliste2.png, cycliste3.png, cycliste4.png', 'Cyclist By chocoyogur (couleurs du maillot modifiées)', 'GDJ', '317645', 'Scène et icône du chapitre, carnet, exercices, pile à l’heure, la moyenne piège, la course des animaux'),
    credit('guepard.png', 'Cheetah', 'cirenovy', '260283', 'Carnet, exercices, la course des animaux'),
    credit('autruche.png', 'Running Ostrich', 'GDJ', '241351', 'Exercices, la course des animaux'),
    credit('lievre.png', 'Hare - coloured', 'frankes', '213793', 'Exercices, la course des animaux'),
    credit('tortue.png', 'Tortoise Cartoon', 'Prawny', '194439', 'La course des animaux'),
    credit('gourde.png', 'Sports Bottle', 'alastairjtp', '185918', 'Carnet de cours, icône des trois bidons'),
    credit('coupe.png', 'Golden trophy with glaze (remix)', 'monsterbraingames', '202115', 'La course des animaux'),
    credit('maison.png', 'Village house', 'rdevries', '181398', 'Scène du chapitre, les ballons de l’arrivée'),
    credit('eglise.png', 'village church', 'Helm42', '166272', 'Scène du chapitre, les ballons de l’arrivée'),
    credit('tournesol.png', 'Sunflower', 'mokush', '24355', 'Scène du chapitre'),
    credit('vache.png', 'Maybell the Cow', 'Stuartky', '340232', 'Scène du chapitre, les ballons de l’arrivée'),
    credit('galet.png', 'Misc Pebble', 'glitch', '210392', 'Flotte ou coule ?, exercices'),
    credit('bouchon.png', 'Cork', 'Raygoe', '85261', 'Flotte ou coule ?, exercices'),
    credit('glacon.png', 'Ice cube 2', 'SaraSara', '4034', 'Flotte ou coule ?, exercices'),
    credit('canard.png', 'Rubber Duck', 'PrinterKiller', '159499', 'Flotte ou coule ?, exercices'),
    credit('fer.png', 'Raseone Horseshoe', 'raseone', '225168', 'Flotte ou coule ?, exercices'),
    credit('cloche.png', 'Christmas Bell', 'klaasvangend', '166691', 'Flotte ou coule ?, exercices'),
    credit('bougie.png', 'vela - candle', 'smurf', '1046', 'Flotte ou coule ?, exercices')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.velo = ART;
})(window.MJ);
