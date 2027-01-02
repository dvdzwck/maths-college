/* Univers « Le Grand Envol des montgolfières » (4e · chapitre 6 Proportionnalité et fonctions).
   Un festival de ballons au lever du soleil, au-dessus des collines. Mascotte : Montauciel le mouton, avec le canard et le coq,
   comme les trois passagers du vol des frères Montgolfier en 1783.
   Palette : bleu du matin, rouge et jaune des toiles, vert des prés. */
(function (MJ) {
  const O = '#1f3354', R = '#d0342c', V = '#2f8f4e', J = '#ffc93c', B = '#1d6fb8';
  /* ballon(x, y, échelle, [bord, milieu, centre], { img, classe, tx }) : (x, y) est le bas de la nacelle ; hauteur totale : 160 × échelle ; img : passager */
  const COULEURS = [['#d0342c', '#ffc93c', '#fff4d6'], ['#1d6fb8', '#8fd3ff', '#ffffff'], ['#2f8f4e', '#ffe066', '#f4ffe8'], ['#7a3b9c', '#ff9ec4', '#fff0f7'], ['#e8772e', '#ffe3a3', '#ffffff']];
  function ballon(x, y, e = 1, col = COULEURS[0], o = {}) {
    const [a, b, c] = col;
    return `<g class="mtg-ballon ${o.classe || ''}" transform="translate(${x} ${y}) scale(${e})" stroke="${O}" stroke-width="3.5" stroke-linejoin="round">
      <path d="M-13 -46 L-12 -24 M13 -46 L12 -24 M-4 -46 L-5 -24 M4 -46 L5 -24" fill="none" stroke-width="2.2"/>
      ${o.img ? `<image href="${o.img}" x="-16" y="-45" width="32" height="32" preserveAspectRatio="xMidYMax meet"/>` : ''}
      <path d="M-16 -23 H16 L13 0 H-13 Z" fill="#b9772f"/><path d="M-15 -15 H15 M-14 -8 H14" stroke-width="2" fill="none"/>
      <path d="M0 -160 C34 -160 55 -136 55 -108 C55 -78 24 -62 15 -46 H-15 C-24 -62 -55 -78 -55 -108 C-55 -136 -34 -160 0 -160Z" fill="${a}"/>
      <path d="M0 -160 C22 -160 34 -136 34 -108 C34 -78 14 -62 9 -46 H-9 C-14 -62 -34 -78 -34 -108 C-34 -136 -22 -160 0 -160Z" fill="${b}"/>
      <path d="M0 -160 C8 -160 13 -136 13 -108 C13 -78 5 -62 3 -46 H-3 C-5 -62 -13 -78 -13 -108 C-13 -136 -8 -160 0 -160Z" fill="${c}"/>
      <path d="M-15 -46 H15" stroke-width="6"/></g>`;
  }
  /* Une flamme de brûleur, sous l'enveloppe d'un ballon posé en (x, y) */
  const flamme = (x, y, e = 1) => `<g class="mtg-flamme" transform="translate(${x} ${y - 28 * e}) scale(${e})"><path d="M0 -26 C10 -14 9 -4 0 0 C-9 -4 -10 -14 0 -26Z" fill="#ff8a1f" stroke="${O}" stroke-width="2"/><path d="M0 -16 C5 -9 4 -3 0 -1 C-4 -3 -5 -9 0 -16Z" fill="#ffe066"/></g>`;
  MJ.MontgDessin = { ballon, flamme, COULEURS };
  const ART = {}, IMG = 'img/montgolfieres/';
  ART.img = Object.fromEntries(['mouton', 'canard', 'coq', 'ballon', 'ballons', 'nuage', 'jumelles', 'panier', 'gaz', 'carnet', 'manche'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.guide = ART.img.ballon;       // image à droite de la carte du carnet
  ART.mascot = ART.img.mouton;
  ART.mascotAlt = 'Montauciel le mouton, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const ix = (x, y, t, taille, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="STIX Two Text, Cambria, serif" font-style="italic" font-weight="700" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const fanions = (x1, x2, y, n) => { const k = (x2 - x1) / n, ligne = i => y + 26 * Math.sin(Math.PI * i / n); let s = `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 52} ${x2} ${y}" fill="none" stroke="${O}" stroke-width="3"/>`; for (let i = 1; i < n; i++) s += `<path d="M${x1 + i * k - 11} ${ligne(i)}h22l-11 24z" fill="${[R, J, B, V][i % 4]}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`; return s; };

  /* Grande scène */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un festival de montgolfières au lever du soleil : des ballons s’envolent au-dessus des collines">
    <defs><linearGradient id="mtgCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb9ee"/><stop offset=".65" stop-color="#d8f0ff"/><stop offset="1" stop-color="#ffe9b8"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#mtgCiel)"/><circle cx="600" cy="290" r="62" fill="#fff3b0"/>
    ${im('nuage', 800, 20, 104, 76, 'mtg-derive')}${im('nuage', 500, 20, 92, 68, 'mtg-derive')}
    <g opacity=".8">${im('ballons', 960, 40, 214, 146, 'mtg-flotte')}</g>
    <path d="M0 330 Q180 250 380 312 T760 300 T1200 270 V420 H0Z" fill="#a9dc93" stroke="${O}" stroke-width="4"/><path d="M0 372 Q260 316 560 360 T1200 338 V420 H0Z" fill="#74bd60" stroke="${O}" stroke-width="4"/>
    <g class="mtg-flotte">${ballon(585, 270, 1.1, COULEURS[1], { img: ART.img.canard })}</g>
    <g class="mtg-flotte mtg-lent">${ballon(740, 326, 1.7, COULEURS[0], { img: ART.img.mouton })}</g>
    <g class="mtg-flotte">${ballon(905, 286, 1.25, COULEURS[2], { img: ART.img.coq })}</g>
    ${fanions(560, 820, 336, 9)}<path d="M560 330V400M820 330V400" stroke="${O}" stroke-width="6" stroke-linecap="round"/>
    ${im('panier', 610, 366, 74, 48)}${im('gaz', 706, 366, 44, 45)}${im('manche', 860, 344, 72, 64)}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#bfe6ff" stroke="${O}" stroke-width="5"/>${ballon(50, 90, .5, COULEURS[0])}</svg>`;

  const mini = (d, col = R) => `<rect x="18" y="16" width="64" height="62" fill="#fff"/><path d="M18 12V78H86" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${ballon(50, 98, .6, COULEURS[1])}<circle cx="50" cy="37" r="20" fill="#fff" stroke="${O}" stroke-width="4"/>${txt(50, 45, num, 22, R)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}${ballon(27, 66, .33, COULEURS[0])}${ballon(73, 66, .33, COULEURS[1])}<rect x="14" y="70" width="72" height="20" rx="5" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(36, 86, '2', 16)}${ix(47, 86, 'x', 17)}${txt(65, 86, '+ 4', 16)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffe3a3')}${[[32, 38, 19, R, '20 %'], [68, 48, 20, B, '3x']].map(([x, y, r, c, t], i) => `<path d="M${x} ${y + r + 4}q6 10 0 22" fill="none" stroke="${O}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r + 4}" fill="${c}" stroke="${O}" stroke-width="3.5"/>${i ? txt(x - 5, y + 6, '3', 17, '#fff') + ix(x + 6, y + 6, 'x', 18, '#fff') : txt(x, y + 5, t, 13, '#fff')}`).join('')}</svg>`,
    'mtg-bruleur': () => `<svg viewBox="0 0 100 100">${fond('#bfe6ff')}<path d="M50 10C70 34 68 56 50 62C32 56 30 34 50 10Z" fill="#ff8a1f" stroke="${O}" stroke-width="4"/><path d="M50 32C60 44 58 54 50 58C42 54 40 44 50 32Z" fill="#ffe066"/><rect x="36" y="64" width="28" height="12" rx="3" fill="#9aa7b8" stroke="${O}" stroke-width="4"/><path d="M50 76V92M30 88H70" stroke="${O}" stroke-width="5" stroke-linecap="round"/></svg>`,
    'mtg-cible': () => `<svg viewBox="0 0 100 100">${fond('#cdeec3')}<ellipse cx="50" cy="72" rx="38" ry="17" fill="#fff" stroke="${O}" stroke-width="4"/><ellipse cx="50" cy="72" rx="24" ry="10" fill="${R}" stroke="${O}" stroke-width="3"/><ellipse cx="50" cy="72" rx="9" ry="4" fill="#fff"/>${ballon(50, 72, .38, COULEURS[4])}${txt(81, 32, '%', 24)}</svg>`,
    'mtg-decollage': () => `<svg viewBox="0 0 100 100">${fond('#ffe3a3')}${mini('M18 78L76 26', V)}<circle cx="18" cy="78" r="6" fill="${J}" stroke="${O}" stroke-width="3"/>${ballon(72, 34, .18, COULEURS[0])}</svg>`,
    'mtg-formule': () => `<svg viewBox="0 0 100 100">${fond('#f6d9ef')}<g stroke="${O}" stroke-width="3.5"><rect x="9" y="26" width="24" height="32" rx="5" fill="#fff"/><rect x="38" y="26" width="24" height="32" rx="5" fill="${J}"/><rect x="67" y="26" width="24" height="32" rx="5" fill="#fff"/></g>${txt(21, 50, '5', 22)}${txt(50, 50, '×', 22, R)}${ix(79, 49, 'x', 25)}<path d="M10 74q10 -10 20 0t20 0 20 0 18 -4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="7 5"/><path d="M84 66l8 12" stroke="${O}" stroke-width="4" stroke-linecap="round"/></svg>`,
    'mtg-profil': () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}${mini('M18 70L34 44H52L64 26L82 66')}${ballon(43, 43, .17, COULEURS[1])}</svg>`,
    'mtg-trace': () => `<svg viewBox="0 0 100 100">${fond('#cdeec3')}${mini('M18 66L74 30', B)}${[[18, 66], [36, 54], [56, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${B}" stroke="${O}" stroke-width="3"/>`).join('')}<path d="M72 34l4 -14 14 -12 7 8 -12 14z" fill="${J}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/></svg>`
  };

  /* Les trois pilotes (jeu de tri) : chacun a sa formule du moment */
  ART.chest = label => {
    const i = Math.max(0, MJ.CONTENT['4e/ch06'].triCategories.findIndex(c => c.label === label));
    return `<div class="mtg-pilote" aria-hidden="true"><svg viewBox="0 0 130 166">${ballon(65, 162, 1, COULEURS[i], { img: [ART.img.mouton, ART.img.canard, ART.img.coq][i] })}</svg><span>${MJ.Montg.f(label)}</span></div>`;
  };

  /* Décor du jeu de bulles : la fête au pied des ballons */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#d8f0ff"/><g opacity=".5">${im('nuage', 60, 110, 130, 96, 'mtg-derive')}${im('nuage', 590, 60, 150, 110, 'mtg-derive')}${ballon(170, 380, 1.1, COULEURS[2])}${ballon(640, 390, 1.35, COULEURS[3])}</g>
    <path d="M0 420 Q200 372 420 412 T800 396 V500 H0Z" fill="#a9dc93" stroke="${O}" stroke-width="4"/><path d="M0 456 Q240 424 480 450 T800 444 V500 H0Z" fill="#74bd60"/>
    ${im('panier', 226, 424, 84, 55)}${im('manche', 520, 412, 66, 59)}</svg>`;

  /* Le lance-bouchons (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><rect x="-14" y="-12" width="54" height="24" rx="8" fill="${R}"/><path d="M4 -12V12 M20 -12V12"/><rect x="38" y="-9" width="13" height="18" rx="3" fill="#d9a066"/></g>
    <path d="M-34 56 L-22 12 H22 L34 56 Z" fill="#b9772f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M-28 34H28" stroke="${O}" stroke-width="3"/><circle r="10" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('mouton.png', 'Cartoon sheep', 'lemmling', 17637, 'Mascotte, passager des ballons'),
    cr('canard.png', 'Cartoon Duck', 'paweo111', 170850, 'Passager des ballons, la cible d’atterrissage, le plan de vol'),
    cr('coq.png', 'Cartoon rooster', 'Cosmogonic', 339513, 'Passager des ballons, la cible d’atterrissage'),
    cr('ballon.png', 'Hot Air Balloon', 'bdtiger2000', 172363, 'Carte du carnet de cours'),
    cr('ballons.png', 'Hot Air Balloon Scene Minus Background', 'GDJ', 253542, 'Scène du chapitre'),
    cr('nuage.png', 'Cute Cloud', 'uroesch', 178743, 'Scène du chapitre, le brûleur, jeu de tir'),
    cr('jumelles.png', 'Cartoon binoculars', 'Juhele', 313225, 'Le carnet de vol'),
    cr('panier.png', 'picnic basket', 'johnny_automatic', 414, 'Scène du chapitre, jeu de tir'),
    cr('gaz.png', 'gas bottle 6 kg', 'revue-gugu', 172660, 'Scène du chapitre'),
    cr('carnet.png', 'Clipboard', 'hellocatfood', 179428, 'Carnet de cours'),
    cr('manche.png', 'Windsock pointing right sign', 'ryanlerch', 1162, 'Scène du chapitre, jeu de tir')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.montgolfieres = ART;
})(window.MJ);
