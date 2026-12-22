/* Univers « Le Grand Orchestre des fractions » (5e · chapitre 10 Calculer avec des fractions).
   Une salle de concert : rideaux rouges, projecteurs, gradins, instruments, un chef d'orchestre et un panda flûtiste ;
   des notes qui portent leur durée en fraction de ronde. Palette : violet nuit, rouge rideau, or, bois clair. */
(function (MJ) {
  const O = '#2a1633'; // couleur des contours (violet très foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/orchestre/. */
  const IMG = 'img/orchestre/';
  ART.img = {
    panda: IMG + 'panda.png',
    chef1: IMG + 'chef1.png',
    chef2: IMG + 'chef2.png',
    chef3: IMG + 'chef3.png',
    violon: IMG + 'violon.png',
    alto: IMG + 'alto.png',
    violoncelle: IMG + 'violoncelle.png',
    violoncelliste: IMG + 'violoncelliste.png',
    trompette: IMG + 'trompette.png',
    tambour: IMG + 'tambour.png',
    piano: IMG + 'piano.png',
    noteJoyeuse: IMG + 'note-joyeuse.png',
    noteTriste: IMG + 'note-triste.png'
  };
  ART.img.carnet = ART.img.noteJoyeuse;    // image du carnet de cours
  ART.img.guide = ART.img.alto;            // image à droite de la carte du carnet
  ART.mascot = ART.img.panda;
  ART.mascotAlt = 'Le panda flûtiste, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Une fraction dessinée (x : centre, y : trait) */
  const fr = (x, y, n, d, t = 16, col = O) => `${txt(x, y - t * .22, n, t, col)}<path d="M${x - t * .5} ${y} h${t}" stroke="${col}" stroke-width="${t / 8}"/>${txt(x, y + t * .92, d, t, col)}`;
  /* Une note : (x, y) = centre de la tête */
  const note = (x, y, e, { creuse = false, crochet = false, col = O } = {}) => `<g transform="translate(${x} ${y}) scale(${e})"><ellipse rx="12" ry="8.5" transform="rotate(-20)" fill="${creuse ? 'none' : col}" stroke="${col}" stroke-width="4"/><path d="M11 -4 V-50${crochet ? ' q3 9 11 13 q6 5 2 14' : ''}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/></g>`;
  const portee = (x, y, l, pas, col, ep = 2) => Array.from({ length: 5 }, (_, i) => `<path d="M${x} ${y + i * pas} h${l}" stroke="${col}" stroke-width="${ep}"/>`).join('');

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    const rideau = (x, sens) => `<g transform="translate(${x} 0) scale(${sens} 1)">
      <path d="M0 0 H150 Q130 150 60 250 Q46 300 50 350 H0 Z" fill="#b3202e" stroke="${O}" stroke-width="5"/>
      <path d="M36 0 Q34 170 18 350 M76 0 Q70 160 34 260 M112 0 Q100 130 56 236" fill="none" stroke="#84121f" stroke-width="6"/>
      <path d="M44 246 L66 262" stroke="#f2b632" stroke-width="10" stroke-linecap="round"/></g>`;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une salle de concert : un chef d’orchestre au centre, une violoncelliste, des instruments sur des gradins et des notes de musique qui portent des fractions">
    <defs><linearGradient id="orMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1d5c"/><stop offset="1" stop-color="#7a3b8f"/></linearGradient>
      <linearGradient id="orFaisceau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#orMur)"/>
    <path class="or-spot" d="M640 0 L520 350 H780 Z" fill="url(#orFaisceau)"/><path class="or-spot or-s2" d="M930 0 L820 330 H1060 Z" fill="url(#orFaisceau)"/>
    <!-- la portée et ses notes en fractions de ronde -->
    <g opacity=".9">${portee(560, 88, 480, 15, '#f7dfa0', 2.5)}</g>
    <g class="or-notes-scene">${[[596, 133, '1', '2', 1], [710, 126, '1', '4', 0], [820, 140, '1', '8', 2], [936, 126, '1', '8', 2]].map(([x, y, n, d, t], i) => `<g class="or-n${i}">${note(x, y, 1, { creuse: t === 1, crochet: t === 2, col: '#ffd968' })}${fr(x + (t === 2 ? 46 : 34), y - 14, n, d, 21, '#fff')}</g>`).join('')}</g>
    <!-- gradins -->
    <path d="M700 250 H1130 V350 H700 Z" fill="#8a4f2a" stroke="${O}" stroke-width="5"/><path d="M790 200 H1130 V250 H790 Z" fill="#a8653a" stroke="${O}" stroke-width="5"/>
    <!-- plancher -->
    <path d="M0 338 H1200 V420 H0 Z" fill="#d99a5b" stroke="${O}" stroke-width="5"/>
    ${[90, 250, 410, 570, 730, 890, 1050].map(x => `<path d="M${x} 340 l${(x - 600) / 6} 80" stroke="#b9783d" stroke-width="3"/>`).join('')}
    <image href="${ART.img.violoncelliste}" x="470" y="258" width="114" height="143" class="or-balance"/>
    <!-- le chef sur son estrade -->
    <path d="M592 366 h130 l10 34 h-150 z" fill="#b3202e" stroke="${O}" stroke-width="5"/>
    <image href="${ART.img.chef3}" x="562" y="190" width="194" height="177" class="or-chef-scene"/>
    <image href="${ART.img.tambour}" x="796" y="262" width="136" height="74"/>
    <image href="${ART.img.trompette}" x="806" y="136" width="116" height="76" class="or-balance"/>
    <image href="${ART.img.violon}" x="946" y="142" width="124" height="60" class="or-balance or-b2"/>
    ${rideau(0, 1)}${rideau(1200, -1)}
    <path d="M0 0 H1200 V26 ${Array.from({ length: 12 }, (_, i) => `Q${1150 - i * 100} 62 ${1100 - i * 100} 26`).join(' ')} Z" fill="#b3202e" stroke="${O}" stroke-width="5"/><path d="M0 14 H1200" stroke="#f2b632" stroke-width="6"/>
  </svg>`;
  };

  /* Icône du chapitre : une note et une somme */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#5b2a80" stroke="${O}" stroke-width="4"/>
    ${note(28, 70, 1, { col: '#ffd968' })}${fr(66, 34, '1', '2', 22, '#fff')}${txt(66, 82, '+ ⅓', 22, '#ffd968')}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un pupitre avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 58 V88 M50 88 l-20 8 M50 88 l20 8" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
      <path d="M8 18 L50 24 L92 18 V58 L50 64 L8 58 Z" fill="#fffaf0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M6 58 L50 65 L94 58 V66 L50 73 L6 66 Z" fill="#8a4f2a" stroke="${O}" stroke-width="3"/>
      ${txt(50, 54, num, String(num).length > 2 ? 26 : 32, '#b3202e')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 36 34)"><rect x="6" y="16" width="64" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 18 v30" stroke="${O}" stroke-width="3"/>${fr(22, 32, '3', '4', 13, '#b3202e')}${txt(54, 38, '½+⅓', 13, '#5b2a80')}</g>
      <g transform="rotate(8 62 72)"><rect x="30" y="54" width="64" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 56 v30" stroke="${O}" stroke-width="3"/>${fr(46, 70, '5', '6', 13, '#b3202e')}${note(76, 78, .45)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#f3e6ff')}${[['<1', '#e5484d'], ['=1', '#3aa76d'], ['>1', '#2f8fd8']].map(([t, c], i) => `<path d="M${23 + i * 27} 60 v24" stroke="${O}" stroke-width="4"/><path d="M${11 + i * 27} 38 h24 v22 h-24 z" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(23 + i * 27, 54, t, 14, '#fff')}`).join('')}${note(48, 28, .42)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#d9c2f0')}<image href="${ART.img.trompette}" x="12" y="54" width="60" height="40"/>
      <circle cx="34" cy="32" r="18" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="74" cy="38" r="16" fill="#fff" stroke="${O}" stroke-width="3"/>${fr(34, 31, '5', '6', 14)}${fr(74, 37, '3', '4', 12)}</svg>`,
    'or-accord': () => `<svg viewBox="0 0 100 100">${fond('#ffe9c7')}<image href="${ART.img.violon}" x="8" y="12" width="84" height="42" transform="rotate(-8 50 34)"/>${fr(28, 72, '3', '6', 15, '#b3202e')}${txt(50, 78, '+', 18)}${fr(72, 72, '2', '6', 15, '#b3202e')}</svg>`,
    'or-faussenote': () => `<svg viewBox="0 0 100 100">${fond('#d9ecff')}<image href="${ART.img.noteTriste}" x="8" y="24" width="50" height="58"/>${txt(76, 50, '≠', 40, '#c0262c')}</svg>`,
    'or-mesure': () => `<svg viewBox="0 0 100 100">${fond('#fffaf0')}${portee(10, 34, 80, 9, '#9a86a8', 2)}<path d="M88 34 v36 M82 34 v36" stroke="${O}" stroke-width="3"/>${note(24, 62, .7, { creuse: true })}${note(46, 53, .7)}${txt(68, 60, '?', 28, '#b3202e')}</svg>`,
    'or-pyramide': () => `<svg viewBox="0 0 100 100">${fond('#ffe3e3')}${[[36, 14, '#f2b632'], [22, 40, '#fff'], [50, 40, '#fff'], [8, 66, '#d9c2f0'], [36, 66, '#d9c2f0'], [64, 66, '#d9c2f0']].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="28" height="24" rx="4" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(x + 14, y + 18, ['?', '½', '?', '⅙', '⅓', '½'][i], 17)}`).join('')}</svg>`,
    'or-billets': () => `<svg viewBox="0 0 100 100">${fond('#dff5e6')}<g transform="rotate(-10 50 40)"><path d="M12 22 h76 v12 a6 6 0 0 0 0 12 v12 h-76 v-12 a6 6 0 0 0 0 -12 z" fill="#f2b632" stroke="${O}" stroke-width="4"/>${txt(50, 47, 'CONCERT', 16)}</g>
      <rect x="14" y="72" width="29" height="14" fill="#e5484d" stroke="${O}" stroke-width="3"/><rect x="43" y="72" width="18" height="14" fill="#2f8fd8" stroke="${O}" stroke-width="3"/><rect x="61" y="72" width="25" height="14" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(73, 84, '?', 13)}</svg>`
  };

  /* Pupitre (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="or-pupitre" aria-hidden="true"><svg viewBox="0 0 200 140">
      <path d="M100 86 V126 M100 124 l-34 12 M100 124 l34 12" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
      <path d="M14 16 L100 26 L186 16 V82 L100 92 L14 82 Z" fill="#fffaf0" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M8 82 L100 93 L192 82 V94 L100 106 L8 94 Z" fill="#8a4f2a" stroke="${O}" stroke-width="4"/></svg>
    <span class="or-pancarte">${label}</span></div>`;

  /* Décor du jeu de bulles : la salle de concert */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#e9dcf7"/>${portee(0, 190, 800, 26, '#cdb6e4', 4)}
    ${note(120, 280, 1.2, { col: '#cdb6e4' })}${note(420, 255, 1.2, { col: '#cdb6e4', crochet: true })}${note(680, 294, 1.2, { col: '#cdb6e4' })}
    <path d="M0 0 H60 Q50 260 24 460 H0 Z M800 0 H740 Q750 260 776 460 H800 Z" fill="#b3202e" stroke="${O}" stroke-width="4"/>
    <rect y="445" width="800" height="55" fill="#d99a5b" stroke="${O}" stroke-width="4"/></svg>`;

  /* Trompette qui lance les notes (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M-30 -5 H30 Q44 -6 52 -20 V20 Q44 6 30 5 H-30 Z" fill="#f2b632" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="-14" y="4" width="34" height="16" rx="8" fill="none" stroke="${O}" stroke-width="9"/><rect x="-14" y="4" width="34" height="16" rx="8" fill="none" stroke="#f2b632" stroke-width="4"/></g>
    <circle r="13" fill="#b3202e" stroke="${O}" stroke-width="4"/></svg>`;

  const c = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    c('panda.png', 'Panda Playing a Flute', 'j4p4n', 326308, 'Mascotte : page du chapitre et écrans de fin'),
    c('chef1.png', 'Band-master 1', 'rones', 128371, 'La fausse note'),
    c('chef2.png', 'Band-master 2', 'rones', 128377, 'La fausse note'),
    c('chef3.png', 'Band-master 3', 'rones', 128383, 'Scène du chapitre, la fausse note, les gradins de l’orchestre, la billetterie'),
    c('violon.png', 'Violin', 'algotruneman', 271170, 'Scène du chapitre, accorder les violons, les gradins, la billetterie'),
    c('alto.png', 'Violin', 'gnokii', 159037, 'Carte du carnet de cours'),
    c('violoncelle.png', 'Cello', 'jhnri4', 181471, 'Les gradins de l’orchestre'),
    c('violoncelliste.png', 'Female Cello Player', 'GDJ', 236758, 'Scène du chapitre, la billetterie du concert'),
    c('trompette.png', 'trumpet coloured', 'frankes', 213686, 'Scène du chapitre, bulles, gradins, billetterie'),
    c('tambour.png', 'drum - coloured', 'frankes', 213683, 'Scène du chapitre, les gradins de l’orchestre'),
    c('piano.png', 'Grand Piano', 'Mirek2', 174964, 'Les gradins de l’orchestre, la billetterie du concert'),
    c('note-joyeuse.png', 'Happy Eighth Note', 'roSievers', 129691, 'Carnet de cours'),
    c('note-triste.png', 'Unhappy Eighth Note', 'roSievers', 129697, 'Icône de la fausse note')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.orchestre = ART;
})(window.MJ);
