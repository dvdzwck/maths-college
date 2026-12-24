/* Univers « La Caravane des sables » (4e · chapitre 10 Équations du premier degré).
   Une caravane de chameaux traverse les dunes au coucher du soleil : tentes, oasis, jarres, tapis et serpent curieux.
   Mascotte : Babouche le chameau. Palette : sable, terre cuite, bleu turquoise, brun nuit.
   Distinct de l'Expédition de Thalès (3e, Égypte) et du Far West (3e, thème « farwest »). */
(function (MJ) {
  const O = '#4a2412', SABLE = '#f3c777', DUNE = '#e0a04f', TERRE = '#c8452f', EAU = '#1f7f8c', CREME = '#fff8ea', OR = '#ffd166';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/caravane/. */
  const IMG = 'img/caravane/';
  ART.img = Object.fromEntries(['chameau', 'babouche', 'palmier', 'serpent', 'fennec', 'vautour', 'cruche', 'sac', 'bourse', 'lune'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.sac;          // image du carnet de cours
  ART.img.guide = ART.img.chameau;       // image à droite de la carte du carnet
  ART.mascot = ART.img.babouche;
  ART.mascotAlt = 'Babouche le chameau, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const X = '<tspan class="sah-var-svg">x</tspan>';
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;

  /* Tente nomade rayée, dans un cadre 120 × 96 ; t : texte de la pancarte au-dessus de l'entrée */
  const tenteG = (c, t = '') => `<path d="M60 4V16" stroke="${O}" stroke-width="4"/><path d="M60 4L78 9L60 14Z" fill="${OR}" stroke="${O}" stroke-width="2"/>
    <path d="M10 92L22 46H98L110 92Z" fill="${CREME}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M24 46L15 92H29L34 46ZM52 46L50 92H70L68 46ZM86 46L91 92H105L96 46Z" fill="${c}"/>
    <path d="M44 92Q46 62 60 54Q74 62 76 92Z" fill="${O}"/><path d="M8 48Q40 40 60 14Q80 40 112 48Q104 58 96 48Q88 58 80 48Q70 58 60 48Q50 58 40 48Q32 58 24 48Q16 58 8 48Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${t ? txt(60, 86, t === 'x' ? X : t, 30, OR) : ''}`;
  ART.tente = (c = TERRE, t = '') => `<svg viewBox="0 0 120 96" aria-hidden="true">${tenteG(c, t)}</svg>`;

  /* L'oasis du jeu « Oasis ou mirage ? » : le point d'eau, les palmiers et la valeur sur la pancarte */
  ART.oasis = v => `<svg viewBox="0 0 520 240" role="img" aria-label="Un point d’eau au loin, avec la pancarte x = ${v}">
    <rect width="520" height="240" fill="#fbe0b0"/><circle cx="438" cy="52" r="28" fill="#ff9d5c"/><path d="M0 130Q130 96 270 128T520 116V240H0Z" fill="${SABLE}"/><path d="M0 176Q160 140 320 178T520 166V240H0Z" fill="${DUNE}"/>
    <g class="sah-eau">${img('palmier', 150, 36, 80, 112)}${img('palmier', 322, 46, 70, 98)}<ellipse cx="270" cy="156" rx="118" ry="19" fill="#3cb4c4" stroke="${O}" stroke-width="4"/><path d="M196 154q14 -7 28 0t28 0M280 162q14 -7 28 0t28 0" fill="none" stroke="#d6f6fa" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M270 100V146" stroke="${O}" stroke-width="8"/><rect x="204" y="52" width="132" height="54" rx="10" fill="${CREME}" stroke="${O}" stroke-width="5"/>${txt(270, 91, `${X} = ${v}`, 34)}${img('chameau', 14, 128, 112, 98)}</svg>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    const charge = (x, y) => `<path d="M${x} ${y}q28 -16 58 0l6 26h-70z" fill="${TERRE}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M${x + 2} ${y + 12}h56" stroke="${OR}" stroke-width="5"/>`;
    const jarre = (x, y) => `<image href="${ART.img.cruche}" x="${x}" y="${y}" width="46" height="52"/>${txt(x + 19, y + 37, X, 25, '#fff')}`;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une caravane de chameaux traverse les dunes au coucher du soleil, vers une oasis et des tentes. Sur une balance, trois jarres x et 2 kilos équilibrent une jarre x et 10 kilos">
    <defs><linearGradient id="sah-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f4a8a"/><stop offset=".45" stop-color="#d9727a"/><stop offset=".8" stop-color="#ffc27a"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#sah-ciel)"/><circle cx="650" cy="196" r="62" fill="#ffe3a0"/><circle cx="650" cy="196" r="86" fill="#ffe3a0" opacity=".25"/>
    ${[[520, 40], [700, 28], [840, 60], [960, 34], [1010, 92], [590, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}${img('lune', 1090, 26, 54, 66)}
    <path d="M0 262Q180 190 420 250T820 236T1200 214V420H0Z" fill="#d98b45"/><path d="M0 310Q240 250 520 300T980 288T1200 276V420H0Z" fill="${DUNE}"/>
    ${img('palmier', 1066, 128, 104, 146)}${img('palmier', 1000, 158, 82, 116)}<ellipse cx="1076" cy="284" rx="112" ry="16" fill="#3cb4c4" stroke="${O}" stroke-width="4"/>
    <g transform="translate(846 176) scale(1.05)">${tenteG(TERRE)}</g><g transform="translate(770 206) scale(.8)">${tenteG(EAU)}</g>
    <path d="M0 372Q300 322 640 362T1200 344V420H0Z" fill="${SABLE}"/>
    <g class="sah-marche">${img('chameau', 716, 232, 156, 137)}${charge(772, 250)}</g><g class="sah-marche sah-m2">${img('chameau', 524, 238, 156, 137)}${charge(580, 256)}</g>
    <path d="M684 300Q700 322 722 306" fill="none" stroke="${O}" stroke-width="3"/>
    <g transform="translate(868 308)"><path d="M130 50V80M20 40V50H240V40M100 82H160" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-50 40H92L78 50H-36ZM168 40H310L296 50H182Z" fill="#8a4b1f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      ${jarre(-46, -12)}${jarre(-12, -12)}${jarre(22, -12)}<rect x="66" y="12" width="28" height="28" rx="5" fill="${EAU}" stroke="${O}" stroke-width="3"/>${txt(80, 33, '2', 19, '#fff')}${jarre(180, -12)}<rect x="234" y="0" width="40" height="40" rx="5" fill="${EAU}" stroke="${O}" stroke-width="3"/>${txt(254, 28, '10', 22, '#fff')}</g>
    ${img('serpent', 640, 372, 74, 43)}
  </svg>`;
  };

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#ffc27a" stroke="${O}" stroke-width="4"/><circle cx="28" cy="30" r="13" fill="#ffe9b8"/><path d="M8 74Q34 58 60 70T92 66V80Q92 92 80 92H20Q8 92 8 80Z" fill="${DUNE}"/>${img('chameau', 18, 28, 68, 60)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un médaillon berbère avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">${[0, 45].map(a => `<rect x="17" y="17" width="66" height="66" rx="6" fill="${EAU}" stroke="${O}" stroke-width="4" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="29" fill="${CREME}" stroke="${OR}" stroke-width="5"/>${txt(50, 60, num, String(num).length > 2 ? 26 : 30, TERRE)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffd9a0')}${[[TERRE, 6], [EAU, 36], ['#e0a12b', 66]].map(([c, x]) => `<g transform="translate(${x - 1} 56) scale(.27 .34)">${tenteG(c)}</g>`).join('')}<rect x="18" y="16" width="64" height="26" rx="8" fill="${CREME}" stroke="${O}" stroke-width="3"/>${txt(50, 35, `2${X} = 10`, 18)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(EAU)}${[[30, 30, 16, '−4'], [70, 26, 15, '9'], [62, 62, 17, '3']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6fbff" stroke="#9fe3ec" stroke-width="3"/>${txt(x, y + 6, t, 18)}`).join('')}${img('cruche', 8, 56, 32, 36)}</svg>`,
    'sah-mirage': () => `<svg viewBox="0 0 100 100">${fond('#fbe0b0')}<path d="M6 62Q30 50 56 62T94 58V80Q94 94 80 94H20Q6 94 6 80Z" fill="${DUNE}"/>${img('palmier', 14, 18, 40, 56)}<ellipse cx="50" cy="76" rx="32" ry="9" fill="#3cb4c4" stroke="${O}" stroke-width="3"/>${txt(72, 48, '?', 40, TERRE)}</svg>`,
    'sah-chargement': () => `<svg viewBox="0 0 100 100">${fond('#ffd9a0')}${img('chameau', 24, 10, 54, 47)}<path d="M14 58H86M24 58V68M76 58V68" stroke="${O}" stroke-width="4"/><path d="M10 68H40L36 90H14ZM60 68H90L86 90H64Z" fill="#b8763a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${txt(25, 86, X, 20, '#fff')}${txt(75, 86, '4', 18, '#fff')}</svg>`,
    'sah-retour': () => `<svg viewBox="0 0 100 100">${fond(SABLE)}<g transform="translate(8 34) scale(.42)">${tenteG(TERRE)}</g>${txt(32, 90, X, 22)}<path d="M92 62H64m12 -11l-12 11l12 11" fill="none" stroke="${EAU}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${txt(76, 40, '÷ 3', 20)}</svg>`,
    'sah-tapis': () => `<svg viewBox="0 0 100 100">${fond('#ffe7bd')}<path d="M22 14V74M34 14V74M46 14V74M58 14V74M70 14V74M80 14V74" stroke="${O}" stroke-width="2"/>${[[TERRE, 22], [OR, 38], [EAU, 54]].map(([c, y]) => `<rect x="14" y="${y}" width="72" height="16" fill="${c}" stroke="${O}" stroke-width="3"/><path d="M20 ${y + 8}l6 -4l6 4l-6 4zM68 ${y + 8}l6 -4l6 4l-6 4z" fill="${CREME}"/>`).join('')}${txt(50, 88, `${X} = 2`, 18)}</svg>`,
    'sah-loueur': () => `<svg viewBox="0 0 100 100">${fond(EAU)}${img('bourse', 10, 32, 40, 34)}${img('bourse', 50, 32, 40, 34)}${txt(30, 28, 'A', 22, OR)}${txt(70, 28, 'B', 22, OR)}<rect x="36" y="70" width="28" height="20" rx="5" fill="${CREME}" stroke="${O}" stroke-width="3"/>${txt(50, 87, '=', 24)}</svg>`,
    'sah-message': () => `<svg viewBox="0 0 100 100">${fond(DUNE)}${[['3' + X, 20, 26], ['+', 50, 26], ['2', 80, 26], ['=', 34, 66], ['14', 66, 66]].map(([t, x, y]) => `<rect x="${x - 13}" y="${y - 13}" width="26" height="28" rx="8" fill="#efe2cb" stroke="${O}" stroke-width="3"/>${txt(x, y + 8, t, 17)}`).join('')}</svg>`
  };

  /* Tentes du jeu de tri : une couleur et un habitant par place */
  const HOTES = [[TERRE, 'vautour'], [EAU, 'serpent'], ['#e0a12b', 'fennec']];
  ART.chest = label => {
    const i = Math.max(0, MJ.CONTENT['4e/ch10'].triCategories.findIndex(c => c.label === label)), [c, n] = HOTES[i];
    return `<div class="sah-abri" aria-hidden="true"><svg viewBox="-2 0 124 100">${tenteG(c)}${img(n, i === 1 ? 42 : 46, i === 1 ? 70 : 60, i === 1 ? 36 : 28, i === 1 ? 22 : 32)}</svg><span class="sah-panneau">${label}</span></div>`;
  };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="sah-soir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f8fce"/><stop offset=".5" stop-color="#f3a98a"/><stop offset=".8" stop-color="#ffd08f"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#sah-soir)"/><circle cx="620" cy="230" r="44" fill="#ffe9b8"/><path d="M0 350Q200 290 430 340T800 316V500H0Z" fill="#dc9550"/><path d="M0 410Q220 370 460 404T800 390V500H0Z" fill="${SABLE}"/>
    ${img('palmier', 44, 236, 120, 168)}${img('palmier', 660, 262, 100, 140)}<ellipse cx="400" cy="456" rx="270" ry="34" fill="#3cb4c4" stroke="${O}" stroke-width="5"/><path d="M220 452q18 -9 36 0t36 0M500 462q18 -9 36 0t36 0" fill="none" stroke="#d6f6fa" stroke-width="5" stroke-linecap="round"/>${img('fennec', 706, 402, 62, 72)}</svg>`;

  /* Gourde qui arrose (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M-6 -20Q22 -24 34 -8H46V8H34Q22 24 -6 20Z" fill="#a85a2a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="44" y="-11" width="12" height="22" rx="4" fill="${OR}" stroke="${O}" stroke-width="4"/></g>
    <circle r="25" fill="#c26f35" stroke="${O}" stroke-width="4"/><path d="M-12 0L0 -12L12 0L0 12Z" fill="${EAU}" stroke="${OR}" stroke-width="4"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('babouche.png', 'Camel head', 'nicubunu', '14500', 'Mascotte (Babouche) : page du chapitre, les deux loueurs, écrans de fin'),
    credit('chameau.png', 'camel - coloured', 'j4p4n', '215616', 'Scène et icône du chapitre, carte du carnet, oasis ou mirage, le chameau bien chargé, le chemin du retour, les deux loueurs'),
    credit('palmier.png', 'Brighter palm tree', 'j4p4n', '206130', 'Scène du chapitre, oasis ou mirage, les bulles de l’oasis'),
    credit('serpent.png', 'Cartoon Snake', 'cirenovy', '204488', 'Scène du chapitre, les trois tentes'),
    credit('fennec.png', 'Fennec Fox', 'AreYouPrepared', '355301', 'Les trois tentes, les bulles de l’oasis'),
    credit('vautour.png', 'Vulture', 'cirenovy', '260247', 'Les trois tentes'),
    credit('cruche.png', 'Simple ceramic pot', 'toastables', '272503', 'Scène du chapitre, le chameau bien chargé'),
    credit('sac.png', 'sack', 'cprostire', '154981', 'Carnet de cours, le chameau bien chargé'),
    credit('bourse.png', 'Bag of gold coins', 'oksmith', '298986', 'Icône des deux loueurs de chameaux'),
    credit('lune.png', 'Crescent moon', 'viziba', '247072', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.caravane = ART;
})(window.MJ);
