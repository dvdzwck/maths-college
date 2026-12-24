/* Univers « La Pizzeria de Calzone » (4e · chapitre 5 Fractions).
   Une petite pizzeria au soleil couchant : four à bois, nappe à carreaux, scooter de livraison, et Calzone le chat pizzaïolo.
   Palette : rouge tomate, vert basilic, crème et brun four. */
(function (MJ) {
  const O = '#4a1d12', R = '#c8321f', V = '#2f7d3b', J = '#ffcf5c', C = '#fff6e3';
  const ART = {};
  const IMG = 'img/pizzeria/';
  ART.img = Object.fromEntries(['chat', 'pizzaiolo', 'part', 'pizza', 'four', 'roulette', 'tomate', 'scooter', 'fromage', 'champignon', 'limonade', 'souris', 'boite'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.boite;        // image du carnet de cours
  ART.img.guide = ART.img.pizzaiolo;     // image à droite de la carte du carnet
  ART.mascot = ART.img.chat;
  ART.mascotAlt = 'Calzone le chat pizzaïolo, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Une fraction dessinée, centrée en (x, y) */
  const fra = (x, y, n, d, t = 18, col = O) => `${txt(x, y - t * .18, n, t, col)}${txt(x, y + t * .92, d, t, col)}<path d="M${x - t * .5} ${y + t * .02} h${t}" stroke="${col}" stroke-width="${t * .13}"/>`;
  const nappe = (y, h, id) => `<defs><pattern id="${id}" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#fff"/><path d="M0 0h30v60H0z" fill="${R}" opacity=".55"/><path d="M0 0h60v30H0z" fill="${R}" opacity=".55"/></pattern></defs><rect y="${y}" width="1200" height="${h}" fill="url(#${id})"/><path d="M0 ${y}H1200" stroke="${O}" stroke-width="6"/>`;
  const store = (x, y, w, n) => { const k = w / n; let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${x + i * k} ${y} h${k} v52 a${k / 2} 20 0 0 1 -${k} 0 z" fill="${[V, '#fff', R][i % 3]}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`; return s; };
  const lampion = (x, y, c) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="${O}" stroke-width="3" class="pz-lampion"/>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une pizzeria au coucher du soleil : un four à bois, un scooter de livraison et des pizzas sur une nappe à carreaux">
    <defs><linearGradient id="pzCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2784b"/><stop offset="1" stop-color="#ffe0a3"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#pzCiel)"/><circle cx="545" cy="180" r="58" fill="#fff1bf"/>
    <path d="M400 330 V200 h60 V160 l40 -34 40 34 V220 h70 V330 Z" fill="#d9603c" opacity=".55"/>
    <rect x="640" y="70" width="560" height="280" fill="#f7d9a8" stroke="${O}" stroke-width="6"/>${store(626, 70, 600, 12)}
    <rect x="690" y="24" width="400" height="58" rx="14" fill="${V}" stroke="${O}" stroke-width="5"/>${txt(890, 65, 'PIZZERIA CALZONE', 36, '#fff6e3')}
    <rect x="1020" y="172" width="130" height="180" rx="8" fill="#8a4b2a" stroke="${O}" stroke-width="5"/><rect x="1037" y="190" width="96" height="78" rx="6" fill="#ffe9a8" stroke="${O}" stroke-width="4"/>
    ${im('four', 662, 150, 190, 196)}${im('pizzaiolo', 850, 196, 128, 146)}
    <path d="M0 20 Q330 90 640 40" fill="none" stroke="${O}" stroke-width="3"/>${[[470, 64, J], [530, 60, R], [590, 51, V]].map(a => lampion(...a)).join('')}
    ${im('scooter', 500, 176, 104, 168, 'pz-roule')}
    ${nappe(340, 80, 'pzNappe')}
    ${im('champignon', 540, 348, 74, 58)}${im('pizza', 632, 318, 98, 96)}${im('tomate', 746, 346, 52, 60)}${im('fromage', 812, 332, 70, 77)}${im('limonade', 892, 322, 90, 84)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ffe9b8" stroke="${O}" stroke-width="5"/>${im('part', 20, 12, 60, 76)}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${im('pizza', 3, 3, 94, 94)}<circle cx="50" cy="50" r="24" fill="#fffdf6" stroke="${O}" stroke-width="4"/>${txt(50, 59, num, 25, R)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">${fond('#ffe9b8')}<g transform="rotate(-8 50 50)"><rect x="10" y="28" width="80" height="44" rx="8" fill="#fffaf0" stroke="${O}" stroke-width="4"/><path d="M50 28V72" stroke="${O}" stroke-width="3"/>${fra(30, 49, '−3', '4', 17, R)}${fra(70, 49, '3', '−4', 17, V)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d9efdc')}<rect x="14" y="16" width="30" height="68" rx="5" fill="#a9d8ee" stroke="${O}" stroke-width="4"/><path d="M14 42H44" stroke="${O}" stroke-width="4"/>${txt(29, 36, '−1', 17)}${im('four', 48, 24, 46, 50)}${txt(71, 92, '&gt; 1', 17, R)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffd2c4')}<path d="M16 62 H84 L78 90 H22 Z" fill="#8d8f96" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${[[32, 44, 17, '1', '2'], [66, 34, 19, '2', '3']].map(([x, y, r, n, d]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f0654c" stroke="${O}" stroke-width="3.5"/>${fra(x, y, n, d, 14, '#fff')}`).join('')}</svg>`,
    'pz-scooter': () => `<svg viewBox="0 0 100 100">${fond('#ffe0a3')}${im('scooter', 28, 8, 40, 65)}<path d="M10 80 H90" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M18 73V87 M34 75V85 M50 73V87 M66 75V85 M82 73V87" stroke="${O}" stroke-width="3.5"/></svg>`,
    'pz-taglio': () => `<svg viewBox="0 0 100 100">${fond('#d9efdc')}<g transform="translate(10 24) scale(.19)">${MJ.Piz.taglio(4, 3, 3, [0, 1]).replace(/<\/?svg[^>]*>/g, '')}</g>${im('roulette', 54, 48, 40, 40)}</svg>`,
    'pz-lancer': () => `<svg viewBox="0 0 100 100">${fond('#ffe9b8')}<circle cx="50" cy="52" r="29" fill="#e3a052" stroke="${O}" stroke-width="4"/><circle cx="50" cy="52" r="22" fill="#fbeccb"/>${fra(50, 51, '2', '3', 20, R)}<path d="M14 40 A40 40 0 0 1 60 12 M86 64 A40 40 0 0 1 40 92" fill="none" stroke="${V}" stroke-width="5" stroke-linecap="round"/><path d="M58 4 l10 9 -12 7 z M42 84 l-10 9 12 6 z" fill="${V}"/></svg>`,
    'pz-tickets': () => `<svg viewBox="0 0 100 100">${fond('#ffd2c4')}<g stroke="${O}" stroke-width="4"><rect x="14" y="20" width="32" height="48" rx="4" fill="#fffdf6" transform="rotate(-6 30 44)"/><rect x="54" y="20" width="32" height="48" rx="4" fill="#fffdf6" transform="rotate(6 70 44)"/></g>${fra(30, 43, '3', '5', 18, R)}${fra(70, 43, '5', '3', 18, V)}${txt(50, 88, '× = 1 ?', 17)}</svg>`,
    'pz-commande': () => `<svg viewBox="0 0 100 100">${fond('#ffe9b8')}<path d="M20 14 H80 V84 l-10 -7 -10 7 -10 -7 -10 7 -10 -7 -10 7 Z" fill="#fffdf6" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${fra(34, 38, '1', '2', 15)}${txt(47, 43, '+', 17)}<rect x="53" y="22" width="22" height="34" rx="6" fill="${J}"/>${txt(64, 46, '×', 24, R)}<path d="M30 66 H70" stroke="${O}" stroke-width="4" stroke-linecap="round"/></svg>`
  };

  /* Les quatre endroits de la cuisine (jeu de tri) */
  const froid = (c, givre) => `<rect x="34" y="6" width="92" height="128" rx="10" fill="${c}" stroke="${O}" stroke-width="5"/><path d="M34 ${givre ? 92 : 46}H126" stroke="${O}" stroke-width="5"/><path d="M112 ${givre ? '30v30 M112 102v18' : '18v16 M112 60v34'}" stroke="${O}" stroke-width="6" stroke-linecap="round"/>${givre ? `<path d="M68 32v36 M52 41l32 18 M84 41l-32 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` : ''}`;
  const CUISINE = {
    '< −1': () => froid('#5fa8d8', true),
    'de −1 à 0': () => froid('#bfe3f0', false),
    'de 0 à 1': () => `<rect x="4" y="66" width="152" height="18" rx="5" fill="#c98a4b" stroke="${O}" stroke-width="5"/><path d="M20 84V134 M140 84V134" stroke="${O}" stroke-width="10"/>${im('roulette', 14, 10, 52, 54)}${im('tomate', 88, 14, 46, 52)}`,
    '> 1': () => im('four', 14, 0, 132, 138)
  };
  ART.chest = label => `<div class="pz-lieu" aria-hidden="true"><svg viewBox="0 0 160 138">${CUISINE[label] ? CUISINE[label]() : ''}</svg><span>${label}</span></div>`;

  /* Décor du jeu de bulles : la grande casserole de sauce */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#ffe9c9"/><g fill="#f6d3a2">${Array.from({ length: 5 }, (_, l) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 100 - (l % 2) * 50}" y="${l * 80}" width="94" height="74" rx="6"/>`).join('')).join('')}</g>
    ${im('pizzaiolo', 40, 268, 128, 146, 'pz-loin')}${im('four', 610, 214, 176, 192, 'pz-loin')}
    <rect y="404" width="800" height="96" fill="#b3261e"/><path d="M0 404 q25 -16 50 0 t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 V424 H0Z" fill="#d8442c"/><path d="M0 470H800V500H0Z" fill="#7d8088"/></svg>`;

  /* Le lance-olives (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-12" width="58" height="24" rx="8" fill="#e3a052"/><path d="M4 -12V12 M22 -12V12"/><ellipse cx="44" cy="0" rx="6" ry="15" fill="${V}"/></g>
    <path d="M-34 56 Q-30 8 0 8 Q30 8 34 56 Z" fill="${C}" stroke="${O}" stroke-width="4"/><circle r="10" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('chat.png', 'Cat Chef', 'oksmith', 312568, 'Mascotte, la livraison à scooter, le lancer de pizza'),
    cr('pizzaiolo.png', 'Pizza Chef', 'oksmith', 304856, 'Scène du chapitre, carte du carnet de cours, jeu de tir'),
    cr('part.png', 'Pizza slice', 'JessicaSawyerlol', 278690, 'Icône du chapitre'),
    cr('pizza.png', 'Pepperoni Pizza', 'toons4biz', 189439, 'Scène du chapitre, icônes des exercices'),
    cr('scooter.png', 'scooter', 'drunken_duck', 194198, 'Scène du chapitre, la livraison à scooter'),
    cr('four.png', 'oven', 'tzunghaor', 151315, 'Scène du chapitre, jeu de tri, jeu de tir'),
    cr('roulette.png', 'pizza cutter icon', 'Andy', 142735, 'La pizza al taglio, jeu de tri'),
    cr('tomate.png', 'Tomato', 'qubodup', 211330, 'Scène du chapitre, jeu de tri'),
    cr('fromage.png', 'Cheese clipart', 'ChihuahuaDesign', 293568, 'Scène du chapitre'),
    cr('champignon.png', 'Mushroom - Isolated', 'j4p4n', 346170, 'Scène du chapitre'),
    cr('limonade.png', 'Lemonade (#1)', 'oksmith', 297838, 'Scène du chapitre'),
    cr('souris.png', 'Mouse With Cheese', 'SunKing2', 294804, 'Les tickets jumeaux'),
    cr('boite.png', 'Frozen pizza box', 'MissKaLem', 354206, 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.pizzeria = ART;
})(window.MJ);
