/* Univers « Le FC Médiane » (4e · chapitre 9 Statistiques) : un club de football inventé, son stade, ses vestiaires.
   Mascotte : Rebond le kangourou. Palette : vert pelouse, bleu marine, jaune du club, rouge des adversaires. Contours bleu marine. */
(function (MJ) {
  const O = '#13294b';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/football/. Les maillots ont été recolorés aux couleurs du club. */
  const IMG = 'img/football/';
  ART.img = Object.fromEntries(['rebond', 'ballon', 'gants', 'trophee', 'sifflet', 'carton-jaune', 'carton-rouge', 'chaussures', 'nora', 'farid', 'lena', 'ibou', 'mai', 'tom', 'rouge'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.trophee;     // image du carnet de cours
  ART.img.guide = ART.img.chaussures;   // image à droite de la carte du carnet
  ART.img.boulet = ART.img.ballon;      // projectile du jeu de bulles
  ART.mascot = ART.img.rebond;
  ART.mascotAlt = 'Rebond le kangourou, mascotte du FC Médiane';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;
  const secteur = (cx, cy, r, a, b, c, w = 3) => {
    const P = t => `${(cx + r * Math.cos(t * Math.PI / 180)).toFixed(1)} ${(cy - r * Math.sin(t * Math.PI / 180)).toFixed(1)}`;
    return `<path d="M${cx} ${cy}L${P(a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${P(b)}Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  };
  const camembert = (cx, cy, r, w) => secteur(cx, cy, r, 0, 90, '#ffcf33', w) + secteur(cx, cy, r, 90, 234, '#5aa9f0', w) + secteur(cx, cy, r, 234, 360, '#f0686c', w);
  /* But vu de face, avec son filet : largeur w, hauteur h, coin supérieur gauche en x, y */
  ART.but = (x, y, w, hh) => {
    let f = '';
    for (let k = 1; k < w / 16; k++) f += `M${x + k * 16} ${y}V${y + hh}`;
    for (let k = 1; k < hh / 16; k++) f += `M${x} ${y + k * 16}H${x + w}`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#ffffff44"/><path d="${f}" stroke="#ffffffbb" stroke-width="1.6"/><path d="M${x} ${y + hh}V${y}H${x + w}V${y + hh}" fill="none" stroke="${O}" stroke-width="11" stroke-linejoin="round"/><path d="M${x} ${y + hh}V${y}H${x + w}V${y + hh}" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`;
  };
  /* Pelouse à bandes */
  ART.pelouse = (x, y, w, hh, n = 8) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * w / n}" y="${y}" width="${w / n + 1}" height="${hh}" fill="${i % 2 ? '#4bb35a' : '#58c268'}"/>`).join('');
  /* Tribune remplie de supporters : rangées de têtes aux couleurs du club */
  const tribune = (x, y, w, rangs) => {
    const c = ['#ffcf33', '#ffffff', '#5aa9f0', '#ffcf33', '#f0686c', '#ffe08a', '#9cc8f5']; let s = `<rect x="${x}" y="${y}" width="${w}" height="${rangs * 24 + 10}" fill="#2a4a86" stroke="${O}" stroke-width="5"/>`;
    for (let r = 0; r < rangs; r++) for (let k = 0; k * 24 + 16 < w - 6; k++) s += `<circle cx="${x + 14 + k * 24 + (r % 2 ? 8 : 0)}" cy="${y + 17 + r * 24}" r="8" fill="${c[(k * 3 + r * 5 + (k * r) % 4) % 7]}"/>`;
    return s;
  };
  const projecteur = (x, y) => `<path d="M${x} ${y}V${y + 150}" stroke="${O}" stroke-width="8"/><rect x="${x - 36}" y="${y - 26}" width="72" height="34" rx="6" fill="#dfe8f5" stroke="${O}" stroke-width="4"/>${[-22, 0, 22].map(d => `<circle class="fb-phare" cx="${x + d}" cy="${y - 9}" r="8" fill="#fff3a8" stroke="${O}" stroke-width="2.5"/>`).join('')}`;

  /* Grande scène de la page chapitre : le stade un jour de match */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Le stade du FC Médiane : trois joueurs en jaune et bleu, un ballon, un tableau d’affichage avec un diagramme circulaire et les tribunes pleines">
    <defs><linearGradient id="fb-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3f7"/><stop offset="1" stop-color="#d9f1ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#fb-ciel)"/>
    <g class="fb-nuage" fill="#fff"><ellipse cx="560" cy="48" rx="44" ry="16"/><ellipse cx="588" cy="36" rx="28" ry="16"/><ellipse cx="1090" cy="60" rx="40" ry="14"/></g>
    ${projecteur(478, 62)}${projecteur(1136, 62)}
    ${tribune(-10, 140, 1220, 5)}
    <rect x="-10" y="262" width="1220" height="26" fill="#ffcf33" stroke="${O}" stroke-width="4"/>${[90, 300, 520, 930, 1140].map(x => txt(x, 282, 'FC MÉDIANE', 20)).join('')}
    ${ART.pelouse(0, 288, 1200, 132, 12)}<path d="M0 306H1200M600 306V420" stroke="#fff" stroke-width="5"/><ellipse cx="600" cy="400" rx="170" ry="44" fill="none" stroke="#fff" stroke-width="5"/>
    <!-- tableau d'affichage -->
    <path d="M668 196V290M856 196V290" stroke="${O}" stroke-width="12"/>
    <rect x="636" y="40" width="252" height="172" rx="14" fill="${O}" stroke="#ffcf33" stroke-width="6"/>${txt(762, 70, 'LES TIRS DU MATCH', 20, '#ffcf33')}
    ${camembert(706, 142, 54)}${txt(728, 130, '90°', 15)}${txt(686, 134, '144°', 15)}${txt(712, 180, '126°', 15)}
    ${txt(824, 118, 'moyenne', 18, '#fff')}${txt(824, 142, '3', 26, '#ffcf33')}${txt(824, 172, 'médiane', 18, '#fff')}${txt(824, 197, '2', 26, '#ffcf33')}
    ${img('nora', 528, 222, 80, 175)}${img('ibou', 892, 216, 80, 175)}${img('lena', 776, 236, 78, 171)}
    <g class="fb-rebond">${img('ballon', 672, 352, 46, 46)}</g>
  </svg>`;

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#58c268" stroke="${O}" stroke-width="4"/>${camembert(66, 34, 21)}${img('ballon', 14, 46, 42, 42)}${txt(74, 82, 'Me', 24, '#fff')}</svg>`;

  const maillot = (x, y, e, c, t) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-14 -24L-34 -12L-26 6L-18 2V28H18V2L26 6L34 -12L14 -24Q0 -14 -14 -24Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(0, 15, t, 24)}</g>`;
  ART.maillot = maillot;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : le maillot qui porte le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">${fond('#c8f0cd')}<path d="M36 14L10 30L20 52L30 47V88H70V47L80 52L90 30L64 14Q50 27 36 14Z" fill="#ffcf33" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 66, num, String(num).length > 2 ? 32 : 37)}${txt(50, 82, 'cours', 13)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dfeaf9')}${[[8, '%'], [37, 'm'], [66, 'Me']].map(([x, t], i) => `<rect x="${x}" y="20" width="26" height="66" rx="3" fill="${['#5aa9f0', '#ffcf33', '#f0686c'][i]}" stroke="${O}" stroke-width="3.5"/><path d="M${x + 6} 28h14M${x + 6} 34h14" stroke="${O}" stroke-width="2.5"/>${txt(x + 13, 62, t, 17)}`).join('')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#8fd3f8')}${[[27, 32, 18, '25 %'], [70, 26, 15, '90°'], [60, 58, 12, '7']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(x, y + 5, t, 13)}`).join('')}<path d="M6 78H94V80Q94 94 80 94H20Q6 94 6 80Z" fill="#58c268" stroke="${O}" stroke-width="3"/>${img('ballon', 22, 62, 28, 28)}</svg>`,
    'fb-penalty': () => `<svg viewBox="0 0 100 100">${fond('#58c268')}<g transform="translate(0 4)">${ART.but(16, 14, 68, 38)}</g>${img('gants', 34, 28, 32, 18)}${img('ballon', 40, 64, 24, 24)}</svg>`,
    'fb-var': () => `<svg viewBox="0 0 100 100">${fond('#dfeaf9')}<rect x="12" y="16" width="76" height="52" rx="6" fill="${O}"/>${camembert(38, 42, 19, 2.5)}${txt(69, 48, 'VAR', 17, '#ffcf33')}<path d="M50 68V84M32 86H68" stroke="${O}" stroke-width="6" stroke-linecap="round"/></svg>`,
    'fb-rond': () => `<svg viewBox="0 0 100 100">${fond('#58c268')}<path d="M50 6V94" stroke="#fff" stroke-width="4"/>${camembert(50, 50, 31, 3.5)}<circle cx="50" cy="19" r="7" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="32" cy="75" r="7" fill="#fff" stroke="${O}" stroke-width="3"/></svg>`,
    'fb-passe': () => `<svg viewBox="0 0 100 100">${fond('#58c268')}<path d="M22 74L42 34L62 66L80 30" stroke="#fff" stroke-width="4" stroke-dasharray="7 6" fill="none"/>${[[22, 74, '×'], [42, 34, '+'], [62, 66, '÷']].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="12" fill="#ffcf33" stroke="${O}" stroke-width="3.5"/>${txt(x, y + 7, t, 20)}`).join('')}${img('ballon', 69, 18, 23, 23)}</svg>`,
    'fb-milieu': () => `<svg viewBox="0 0 100 100">${fond('#dff5e2')}${[[22, 2], [42, 4], [62, 2], [80, 1]].map(([x, n]) => Array.from({ length: n }, (_, k) => img('ballon', x - 8, 64 - k * 17, 16, 16)).join('')).join('')}<circle cx="42" cy="38" r="11" fill="none" stroke="#e5484d" stroke-width="4"/><path d="M10 83H92" stroke="${O}" stroke-width="4" stroke-linecap="round"/></svg>`,
    'fb-mercato': () => `<svg viewBox="0 0 100 100">${fond('#fff0bd')}${maillot(27, 42, .55, '#5aa9f0', '4')}${maillot(73, 42, .55, '#f0686c', '20')}${maillot(50, 62, .72, '#ffcf33', '6')}<path d="M38 20q12 -10 24 0M56 14l7 6l-8 4" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  /* Casier du vestiaire pour le jeu de tri */
  ART.chest = label => {
    const c = { Fréquence: '#5aa9f0', Moyenne: '#ffcf33', Médiane: '#f0686c' }[label];
    const d = label === 'Fréquence' ? camembert(100, 82, 32) : label === 'Moyenne' ? `${[[62, 24], [86, 24], [110, 24], [134, 24]].map(([x, hh]) => `<rect x="${x - 9}" y="${108 - hh}" width="18" height="${hh}" fill="#fff" stroke="${O}" stroke-width="3"/>`).join('')}<path d="M44 84H154" stroke="#c4262c" stroke-width="4" stroke-dasharray="8 5"/><path d="M53 60h18M129 70h18" stroke="${O}" stroke-width="3" stroke-dasharray="4 4"/>`
      : `${[[48, 22], [74, 29], [100, 36], [126, 43], [152, 50]].map(([x, hh], i) => `<circle cx="${x}" cy="${104 - hh}" r="8" fill="${i === 2 ? '#ffcf33' : '#fff'}" stroke="${O}" stroke-width="3"/><path d="M${x} ${112 - hh}V110" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`).join('')}<path d="M100 38V52M94 46l6 7l6 -7" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return `<div class="fb-casier" aria-hidden="true"><svg viewBox="0 0 200 165"><rect x="12" y="6" width="176" height="152" rx="8" fill="${c}" stroke="${O}" stroke-width="5"/><path d="M60 18H140M60 26H140" stroke="${O}" stroke-width="4" stroke-linecap="round"/><rect x="28" y="34" width="144" height="82" rx="6" fill="#ffffff66"/>${d}</svg><span class="fb-etiq">${label}</span></div>`;
  };

  /* Décor du jeu de bulles : le terrain d'entraînement */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#a9defa"/><g fill="#fff"><ellipse cx="150" cy="120" rx="60" ry="20"/><ellipse cx="185" cy="104" rx="36" ry="20"/><ellipse cx="640" cy="150" rx="54" ry="18"/></g>
    <path d="M0 330Q200 290 400 318T800 300V500H0Z" fill="#7ccf7a"/>${ART.pelouse(0, 360, 800, 140, 10)}<path d="M0 360H800" stroke="#fff" stroke-width="5"/>
    ${ART.but(90, 268, 190, 94)}${img('tom', 640, 296, 62, 136)}${img('mai', 706, 306, 60, 131)}
    ${[330, 500, 570].map(x => `<path d="M${x} 372l13 -30l13 30Z" fill="#ff8a3c" stroke="${O}" stroke-width="3"/><path d="M${x + 6} 360h14" stroke="#fff" stroke-width="4"/>`).join('')}</svg>`;

  /* Le lance-ballons qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="-6" y="-17" width="54" height="34" rx="6" fill="#ffcf33" stroke="${O}" stroke-width="4"/><rect x="40" y="-21" width="12" height="42" rx="4" fill="#f0686c" stroke="${O}" stroke-width="4"/></g>
    <circle r="22" fill="#2f5fb3" stroke="${O}" stroke-width="4"/><circle r="8" fill="#ffcf33" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('rebond.png', 'Cartoon kangaroo V2, d’après lemmling (écharpe et ballon ajoutés)', 'Cosmogonic', '339508', 'Mascotte : page du chapitre, écrans de fin'),
    credit('nora.png, farid.png, lena.png, ibou.png, mai.png, tom.png, rouge.png', 'Football player (série recolorée : maillots, cheveux et teints)', 'Bingenberg', '302024', 'Joueurs et joueuses : scène du chapitre, mini-jeux'),
    credit('ballon.png', 'Soccer ball', 'nicubunu', '21992', 'Ballon : scène du chapitre, mini-jeux'),
    credit('gants.png', 'Gloves 8', 'Firkin', '281995', 'Le tireur de penalty'),
    credit('trophee.png', 'Trophy', 'sheikh_tuhin', '48937', 'Carnet de cours, le mercato'),
    credit('chaussures.png', 'futbol', 'jamm_vj', '145249', 'Carte du carnet de cours'),
    credit('sifflet.png', 'whistle', 'kelan', '5370', 'L’arbitrage vidéo'),
    credit('carton-jaune.png', 'Referee showing yellow card', 'casino', '194159', 'L’arbitrage vidéo'),
    credit('carton-rouge.png', 'Referee showing red card', 'casino', '194158', 'L’arbitrage vidéo')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.football = ART;
})(window.MJ);
