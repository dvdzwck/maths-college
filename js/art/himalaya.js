/* Univers « L'Expédition du mont Cosinus » (4e · chapitre 15 Cosinus d'un angle aigu).
   Une expédition en haute montagne : camp de base, cordées, drapeaux au vent et sommets enneigés.
   Palette : bleu nuit, bleu glacier, orange des tentes et rose des moufles. */
(function (MJ) {
  const O = '#1b2a4e', OR = '#f2792b', J = '#ffc93c', R = '#d6336c', G = '#cfe6f7', N = '#ffffff', B = '#3b78c2', V = '#2f9e78';
  const ART = {};
  const IMG = 'img/himalaya/';
  ART.img = Object.fromEntries(['cosmo', 'panthere', 'tente', 'mousqueton', 'lanterne', 'trekkeur', 'helico', 'sac'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.sac;         // image du carnet de cours
  ART.img.guide = ART.img.trekkeur;     // image à droite de la carte du carnet
  ART.mascot = ART.img.cosmo;
  ART.mascotAlt = 'Cosmo le yak, mascotte du chapitre';

  const f = x => Math.round(x * 10) / 10;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Sommet enneigé : base de x0 à x1 posée en y, pointe en (px, py) */
  const pic = (x0, x1, y, px, py, col = '#6f8fbd', w = 4) => {
    const g = t => [px + (x0 - px) * t, py + (y - py) * t], d = t => [px + (x1 - px) * t, py + (y - py) * t], a = g(.36), b = d(.36), L = b[0] - a[0], m = a[1];
    return `<path d="M${x0} ${y} L${px} ${py} L${x1} ${y} Z" fill="${col}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${px} ${py} L${x1} ${y} H${f(px + (x1 - px) * .25)} Z" fill="${O}" opacity=".14"/>
      <path d="M${a.map(f).join(' ')} L${px} ${py} L${b.map(f).join(' ')} L${f(a[0] + L * .8)} ${f(m - L * .13)} L${f(a[0] + L * .62)} ${f(m + L * .1)} L${f(a[0] + L * .44)} ${f(m - L * .1)} L${f(a[0] + L * .24)} ${f(m + L * .12)} Z" fill="${N}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  };
  ART.pic = pic;
  /* Guirlande de drapeaux de (x0, y0) à (x1, y1), qui pend de « fl » */
  const drapeaux = (x0, y0, x1, y1, n = 9, t = 16, fl = 26) => {
    const p = u => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + fl * 4 * u * (1 - u)], C = [B, N, R, V, J];
    let s = `<path d="M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + fl * 2} ${x1} ${y1}" fill="none" stroke="${O}" stroke-width="2.5"/>`;
    for (let i = 0; i < n; i++) { const [x, y] = p((i + .5) / n); s += `<rect x="${f(x - t / 2)}" y="${f(y)}" width="${t}" height="${f(t * 1.15)}" fill="${C[i % 5]}" stroke="${O}" stroke-width="2"/>`; }
    return `<g class="hm-flotte">${s}</g>`;
  };
  ART.drapeaux = drapeaux;
  /* Grimpeur : pieds en (0, 0), hauteur 60 environ */
  const grimpeur = (c = OR) => `<g stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-5 -20 L-10 -2 h-6 M5 -20 L9 -2 h7" fill="none" stroke-width="7"/><path d="M-14 -46 h8 v24 h-8 Z" fill="${B}"/><path d="M-9 -47 Q0 -52 9 -47 L10 -20 H-9 Z" fill="${c}"/><path d="M6 -42 L20 -34" fill="none" stroke-width="7"/><path d="M6 -42 L20 -34" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="1" cy="-57" r="9" fill="#f2c39b"/><path d="M-9 -58 Q-8 -70 2 -69 Q11 -68 11 -58 Z" fill="${R}"/><circle cx="2" cy="-70" r="3.4" fill="${N}"/></g>`;
  ART.grimpeur = grimpeur;
  /* Piolet : pointe en (0, 0), manche vers le bas à droite */
  const piolet = `<g stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M10 -14 L46 38 l6 -4 L18 -19 Z" fill="${OR}"/><path d="M0 0 Q4 -20 34 -30 L38 -22 Q18 -16 6 2 Z" fill="#dbe4ee"/></g>`;
  ART.piolet = piolet;
  const tenteVect = (x, y, k, c = OR) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-46 0 Q-40 -52 0 -56 Q40 -52 46 0 Z" fill="${c}"/><path d="M-16 0 Q-12 -34 0 -38 Q12 -34 16 0 Z" fill="${O}"/><path d="M0 -56 Q-26 -40 -30 0 M0 -56 Q26 -40 30 0" fill="none" stroke-width="2.5"/></g>`;

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un camp de base au pied de hauts sommets enneigés, avec une cordée qui grimpe et des drapeaux au vent">
    <defs><linearGradient id="hmCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fc0"/><stop offset="1" stop-color="#d5ecfb"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#hmCiel)"/><circle cx="520" cy="66" r="30" fill="${J}"/>
    ${pic(-60, 300, 330, 120, 120, '#8fabd1')}${pic(420, 760, 330, 590, 128, '#8fabd1')}${pic(930, 1290, 330, 1110, 96, '#8fabd1')}
    ${pic(560, 1130, 380, 850, 24, '#5f80b3', 5)}
    <g fill="#fff" opacity=".88"><ellipse cx="330" cy="86" rx="62" ry="14"/><ellipse cx="368" cy="74" rx="36" ry="16"/><ellipse cx="1050" cy="176" rx="70" ry="13"/><ellipse cx="640" cy="210" rx="56" ry="11"/></g>
    <g class="hm-vole">${im('helico', 640, 34, 100, 69)}</g>
    <path d="M0 430 V346 Q180 300 420 338 T900 330 T1200 312 V430 Z" fill="${N}" stroke="${O}" stroke-width="4"/><path d="M0 430 V392 Q240 356 560 384 T1200 366 V430 Z" fill="${G}"/>
    <path d="M700 356 H1010 L1010 170 Z" fill="${J}" fill-opacity=".28" stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-dasharray="10 7"/><path d="M700 356 L1010 170" stroke="${R}" stroke-width="6" stroke-linecap="round"/><path d="M994 356 v-16 h16" fill="none" stroke="${O}" stroke-width="3"/><path d="M746 356 A46 46 0 0 0 739 332" fill="none" stroke="${R}" stroke-width="5"/>
    <g transform="translate(806 294) rotate(-14)">${grimpeur(OR)}</g><g transform="translate(926 222) rotate(-14)">${grimpeur(V)}</g>
    <path d="M1010 170 v-38" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path class="hm-flotte" d="M1012 132 h34 l-9 11 9 11 h-34 Z" fill="${R}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M450 384 V250 M676 384 V262" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/>${drapeaux(450, 254, 676, 266, 10, 16, 20)}
    ${tenteVect(500, 392, 1.05)}${tenteVect(618, 398, .85, R)}${im('lanterne', 556, 356, 30, 36)}
    ${im('panthere', 1090, 300, 62, 98, 'hm-hoche')}${im('cosmo', 1010, 318, 96, 86, 'hm-hoche')}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#8cc4ee" stroke="${O}" stroke-width="5"/>${pic(40, 92, 74, 68, 34, '#8fabd1', 3)}${pic(10, 74, 78, 42, 18, '#5f80b3', 3.5)}<path d="M9 70 Q50 60 91 70 A45 45 0 0 1 9 70 Z" fill="${N}" stroke="${O}" stroke-width="3.5"/>${tenteVect(58, 86, .32)}<path d="M42 18 V6 h13 l-4 4 4 4 h-13" fill="${R}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;

  const tri = (P, c = N, w = 4) => `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const sacV = (c, w = 4) => `<path d="M34 22 Q34 6 50 6 Q66 6 66 22" fill="none" stroke="${O}" stroke-width="${w * 1.6}"/><path d="M18 50 Q18 18 50 18 Q82 18 82 50 V88 Q82 94 76 94 H24 Q18 94 18 88 Z" fill="${c}" stroke="${O}" stroke-width="${w}"/><path d="M18 46 Q50 60 82 46" fill="none" stroke="${O}" stroke-width="${w * .8}"/>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${pic(6, 94, 92, 50, 8, '#5f80b3', 4)}<circle cx="50" cy="66" r="20" fill="${J}" stroke="${O}" stroke-width="4"/>${txt(50, 76, num, num.length > 2 ? 24 : 28)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d9eefb')}<g transform="translate(6 26) scale(.46)">${sacV(R, 7)}</g><g transform="translate(48 26) scale(.46)">${sacV(V, 7)}</g><g transform="translate(26 46) scale(.46)">${sacV(J, 7)}</g></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(B)}<path d="M8 82 Q30 72 50 82 T92 82 V88 Q92 92 86 92 H14 Q8 92 8 86 Z" fill="${N}"/>${[[32, 36, 18], [70, 28, 13], [64, 62, 19], [28, 68, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9f3ff" fill-opacity=".92" stroke="#fff" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} ${-r * .4} ${r * .55} ${-r * .4}" stroke="${B}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</svg>`,
    'hm-piolet': () => `<svg viewBox="0 0 100 100">${fond('#e6f3fc')}${tri([[14, 82], [80, 82], [80, 34]], N)}<path d="M14 82 H80" stroke="${R}" stroke-width="8" stroke-linecap="round"/><path d="M70 82 v-10 h10" fill="none" stroke="${O}" stroke-width="3"/><path d="M36 80 A22 22 0 0 0 32 69" fill="none" stroke="${R}" stroke-width="4"/><g transform="translate(44 78) scale(.78) rotate(-96)">${piolet}</g></svg>`,
    'hm-mousquetons': () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}${im('mousqueton', 12, 10, 76, 35)}${im('mousqueton', 12, 56, 76, 35)}<path d="M14 50 H86" stroke="${O}" stroke-width="5" stroke-linecap="round"/></svg>`,
    'hm-tyrolienne': () => `<svg viewBox="0 0 100 100">${fond('#cfe6f7')}<path d="M8 86 V26 H28 V86 Z" fill="#6f8fbd" stroke="${O}" stroke-width="4"/><path d="M28 28 L86 78" stroke="${R}" stroke-width="4"/><path d="M6 86 H94" stroke="${O}" stroke-width="4"/><path d="M40 86 v-7 M54 86 v-7 M68 86 v-7 M82 86 v-7" stroke="${O}" stroke-width="3"/>${im('cosmo', 40, 42, 34, 30)}</svg>`,
    'hm-corde': () => `<svg viewBox="0 0 100 100">${fond('#e6f3fc')}<g fill="none" stroke="${O}" stroke-width="9"><circle cx="46" cy="52" r="26"/><circle cx="54" cy="50" r="26"/></g><g fill="none" stroke="${J}" stroke-width="5"><circle cx="46" cy="52" r="26"/><circle cx="54" cy="50" r="26"/></g><path d="M50 14 V88" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M50 14 V88" stroke="${R}" stroke-width="7" stroke-linecap="round"/></svg>`,
    'hm-echelle': () => `<svg viewBox="0 0 100 100">${fond('#d9eefb')}<path d="M68 12 H92 V88 H68 Z" fill="#a9d3ef" stroke="${O}" stroke-width="4"/><path d="M22 86 L62 20 M32 90 L72 25" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><path d="M31 73 l9 6 M39 60 l9 6 M47 47 l9 6 M55 34 l9 6" stroke="${OR}" stroke-width="4"/><path d="M8 88 H92" stroke="${O}" stroke-width="4"/>${txt(24, 42, '?°', 26, R)}</svg>`,
    'hm-corniche': () => `<svg viewBox="0 0 100 100">${fond('#fff1d6')}${tri([[8, 82], [46, 82], [46, 68]], G)}${tri([[56, 82], [84, 82], [84, 18]], B)}${txt(28, 60, '20°', 16, R)}${txt(66, 34, '70°', 16, R)}</svg>`
  };

  /* Sacs à dos du jeu de tri */
  const TEINTE = { 'Hypoténuse': '#e8598b', 'Côté adjacent': '#3fae88', 'Autre côté': '#ffc93c' };
  ART.chest = label => `<div class="hm-sac" aria-hidden="true"><svg viewBox="0 0 100 100">${sacV(TEINTE[label] || B, 3)}<path d="M30 74 H70 V90 H30 Z" fill="#fff" fill-opacity=".35" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 18 v72 M74 18 v72" stroke="${O}" stroke-width="2" opacity=".35"/></svg><span class="hm-sac-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : une source chaude au milieu de la neige */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="hmSource" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7d5f3"/><stop offset="1" stop-color="#e9f6fd"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#hmSource)"/>${pic(-60, 330, 420, 130, 150, '#8fabd1')}${pic(430, 880, 420, 660, 110, '#8fabd1')}${pic(210, 600, 420, 400, 210, '#a5bddc')}
    <path d="M0 500 V402 Q200 376 400 398 T800 392 V500 Z" fill="#fff" stroke="${O}" stroke-width="3"/><ellipse cx="400" cy="474" rx="300" ry="48" fill="#4fb3cf" stroke="${O}" stroke-width="4"/><ellipse cx="400" cy="470" rx="262" ry="34" fill="#86d5e6"/>
    ${im('cosmo', 60, 372, 104, 93)}${im('panthere', 700, 366, 60, 95)}</svg>`;

  /* Le canon à vapeur (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-16 -13 H34 L46 -18 V18 L34 13 H-16 Z" fill="${OR}"/><path d="M8 -13 V13 M24 -13 V13" stroke-width="4"/></g>
    <path d="M-34 56 L-18 6 H18 L34 56 Z" fill="${B}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-26 34 H26" stroke="${N}" stroke-width="5"/><circle r="11" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('cosmo.png', 'Cartoon Yak', 'StudioFibonacci', '169962/cartoon-yak', 'Mascotte, scène du chapitre, mini-jeux'),
    cr('panthere.png', 'Snow Leopard', 'AreYouPrepared', '355531/snow-leopard', 'Scène du chapitre, jeu de tir, deux versants'),
    cr('trekkeur.png', 'Comic characters: Trekker', 'nicubunu', '21925/comic-characters-trekker', 'Carte du carnet de cours, mini-jeux'),
    cr('helico.png', 'Cartoon Bell helicopter', 'Juhele', '244730/cartoon-bell-helicopter', 'Scène du chapitre'),
    cr('mousqueton.png', 'carabiner', 'Telemachos', '12275/carabiner', 'Les deux mousquetons'),
    cr('tente.png', 'Tente', 'spadassin', '202050/tente', 'La tyrolienne de Cosmo'),
    cr('lanterne.png', 'Lantern', 'davosmith', '19966/lantern', 'Scène du chapitre'),
    cr('sac.png', 'Backpack', 'pixzain', '101599/backpack', 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.himalaya = ART;
})(window.MJ);
