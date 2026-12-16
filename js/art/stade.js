/* Univers « Les Olympiades des décimaux » (6e · chapitre 8 Fractions décimales et nombres décimaux).
   Un stade d'athlétisme : piste graduée, chronos au centième, saut en longueur, podium, tableau d'affichage.
   Palette : rouge piste, vert pelouse, bleu ciel, or. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#1c2a4a'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/stade/. */
  const IMG = 'img/stade/';
  ART.img = {
    manchot: IMG + 'manchot-coureur.png',
    coureuse: IMG + 'coureuse.png',
    coureur: IMG + 'coureur.png',
    nageuse: IMG + 'nageuse.png',
    kart: IMG + 'kart.png',
    escargot: IMG + 'escargot.png',
    chrono: IMG + 'chrono.png',
    coupe: IMG + 'coupe.png',
    medaille: IMG + 'medaille.png',
    podium: IMG + 'podium.png'
  };
  ART.img.carnet = ART.img.chrono;     // image du carnet de cours
  ART.img.guide = ART.img.coureuse;    // image à droite de la carte du carnet
  ART.mascot = ART.img.manchot;
  ART.mascotAlt = 'Le manchot marathonien, mascotte du chapitre';
  /* Athlètes des jeux (podium, photo-finish) */
  ART.athletes = [ART.img.coureuse, ART.img.coureur, ART.img.manchot, ART.img.nageuse];

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Fanions de couleur */
  const fanions = (x0, y0, w, n) => {
    const col = ['#ff5a4e', '#ffd23f', '#3fa7ff', '#4cc46a', '#b06cff'];
    let s = `<path d="M${x0} ${y0} Q${x0 + w / 2} ${y0 + 26} ${x0 + w} ${y0}" stroke="${O}" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, x = x0 + t * w, y = y0 + 4 * 26 * t * (1 - t) * .5 + 2;
      s += `<path d="M${x - 9} ${y} h18 l-9 20 z" fill="${col[i % col.length]}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
    }
    return s;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un stade d'athlétisme : des tribunes, un tableau d'affichage qui donne 9,58 s, une piste rouge graduée de 0 à 2 avec des escargots, une coureuse et un manchot, un podium et une coupe">
    <defs><linearGradient id="stCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#stCiel)"/>
    <g class="st-nuages" fill="#fff" opacity=".9"><ellipse cx="160" cy="60" rx="60" ry="20"/><ellipse cx="200" cy="48" rx="40" ry="22"/><ellipse cx="900" cy="44" rx="70" ry="20"/><ellipse cx="950" cy="34" rx="40" ry="20"/></g>
    <!-- tribunes -->
    <path d="M0 150 L1200 130 V250 H0 Z" fill="#5d6b8a" stroke="${O}" stroke-width="5"/>
    ${[0, 1, 2, 3].map(r => `<path d="M0 ${168 + r * 22} L1200 ${150 + r * 24}" stroke="#46536f" stroke-width="4"/>`).join('')}
    <g class="st-public">${Array.from({ length: 46 }, (_, i) => `<circle cx="${14 + i * 26}" cy="${176 + (i % 4) * 20 - i * .4}" r="8" fill="${['#ff5a4e', '#ffd23f', '#3fa7ff', '#4cc46a', '#ffb8a0'][i % 5]}"/>`).join('')}</g>
    <g>${fanions(30, 120, 400, 12)}${fanions(780, 112, 400, 12)}</g>
    <!-- tableau d'affichage -->
    <g transform="translate(470 22)">
      <rect width="260" height="120" rx="12" fill="#232f4d" stroke="${O}" stroke-width="6"/>
      <rect x="18" y="16" width="224" height="62" rx="6" fill="#0c1222"/>
      <text x="130" y="64" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="46" fill="#ffd23f" class="st-score">9,58 s</text>
      <text x="130" y="104" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="18" fill="#fff">Record au centième !</text>
      <path d="M90 120 v30 M170 120 v30" stroke="${O}" stroke-width="8"/>
    </g>
    <!-- pelouse et piste -->
    <rect x="0" y="246" width="1200" height="174" fill="#4cc46a" stroke="${O}" stroke-width="5"/>
    <rect x="0" y="290" width="1200" height="110" fill="#e2583e" stroke="${O}" stroke-width="5"/>
    <path d="M0 326 H1200 M0 362 H1200" stroke="#fff" stroke-width="3"/>
    <!-- graduations de la piste : 0, 1, 2 et les dixièmes -->
    <g stroke="#fff" stroke-width="3">${Array.from({ length: 21 }, (_, i) => `<path d="M${100 + i * 50} 392 v${i % 10 ? -10 : -22}"/>`).join('')}</g>
    <g font-family="Baloo 2" font-weight="800" font-size="22" fill="#fff" text-anchor="middle"><text x="100" y="414">0</text><text x="600" y="414">1</text><text x="1100" y="414">2</text></g>
    <image href="${ART.img.escargot}" x="150" y="334" width="80" height="45" class="st-escargot"/>
    <image href="${ART.img.escargot}" x="610" y="334" width="80" height="45" class="st-escargot st-escargot2"/>
    <image href="${ART.img.coureuse}" x="440" y="200" width="104" height="130" class="st-coureuse"/>
    <image href="${ART.img.kart}" x="1010" y="296" width="110" height="82"/>
    <!-- podium et coupe sur la pelouse -->
    <image href="${ART.img.podium}" x="780" y="186" width="190" height="115"/>
    <image href="${ART.img.coupe}" x="842" y="132" width="48" height="85" class="st-coupe"/>
    <image href="${ART.img.chrono}" x="680" y="196" width="68" height="90" class="st-chrono"/>
  </svg>`;

  /* Icône du chapitre : un chrono qui affiche 2,35 */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#d8f0ff" stroke="${O}" stroke-width="4"/>
    <rect x="42" y="12" width="16" height="10" rx="3" fill="#e2583e" stroke="${O}" stroke-width="3"/>
    <circle cx="50" cy="56" r="32" fill="#fff" stroke="${O}" stroke-width="5"/>
    <rect x="26" y="46" width="48" height="22" rx="5" fill="#0c1222"/>
    ${txt(50, 64, '2,35', 18, '#ffd23f')}
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un dossard portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M16 18 h68 v66 h-68 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="26" cy="28" r="4" fill="${O}"/><circle cx="74" cy="28" r="4" fill="${O}"/>
      <rect x="16" y="66" width="68" height="18" fill="#e2583e" stroke="${O}" stroke-width="4"/>
      ${txt(50, 60, num, String(num).length > 2 ? 22 : 34, '#1d5fbf')}
    </svg>`,
    /* Deux dominos : 2,35 et 235/100 */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(21, 54, '2,35', 11, '#e2583e')}${txt(50, 49, '235', 9, '#1d5fbf')}<path d="M42 51 h16" stroke="#1d5fbf" stroke-width="1.5"/>${txt(50, 60, '100', 9, '#1d5fbf')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, '0,7', 12, '#1d5fbf')}${txt(84, 53, '7', 10, '#e2583e')}<path d="M77 55 h14" stroke="#e2583e" stroke-width="1.5"/>${txt(84, 65, '10', 9, '#e2583e')}</g>
    </svg>`,
    /* Tri : trois casiers de vestiaire */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}
      ${[0, 1, 2].map(i => `<rect x="${14 + i * 25}" y="20" width="22" height="62" rx="3" fill="${['#3fa7ff', '#4cc46a', '#ffd23f'][i]}" stroke="${O}" stroke-width="3"/><path d="M${19 + i * 25} 30 h12 M${19 + i * 25} 35 h12" stroke="${O}" stroke-width="2"/>${txt(25 + i * 25, 70, i, 14)}`).join('')}
    </svg>`,
    bientot: () => `<img src="${ART.img.medaille}" alt="">`,
    /* Tir aux ballons */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}
      <circle cx="34" cy="38" r="16" fill="#ffd23f" stroke="${O}" stroke-width="3"/><circle cx="66" cy="30" r="14" fill="#3fa7ff" stroke="${O}" stroke-width="3"/>
      ${txt(34, 43, '0,5', 11)}${txt(66, 35, '5', 12)}
      <path d="M30 88 l16 -28 l10 4 l-16 28 z" fill="#e2583e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`,
    /* Saut en longueur : un bac à sable gradué */
    saut: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}
      <rect x="10" y="60" width="80" height="20" rx="4" fill="#f3d58a" stroke="${O}" stroke-width="3"/>
      <path d="M10 60 h80" stroke="${O}" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${14 + i * 9} 60 v${i % 4 ? 5 : 9}" stroke="${O}" stroke-width="2"/>`).join('')}
      <path d="M20 46 q24 -36 50 10" fill="none" stroke="#e2583e" stroke-width="3.5" stroke-dasharray="5 4"/><circle cx="70" cy="58" r="5" fill="#e2583e" stroke="${O}" stroke-width="2"/>
      ${txt(70, 94, '4,7', 13)}</svg>`,
    /* Tableau d'affichage : un chiffre en surbrillance */
    chiffres: () => `<svg viewBox="0 0 100 100">${fond('#232f4d')}
      <rect x="12" y="34" width="76" height="34" rx="5" fill="#0c1222"/>
      ${txt(26, 59, '3', 20, '#ffd23f')}${txt(41, 59, '2', 20, '#ffd23f')}${txt(51, 59, ',', 20, '#ffd23f')}
      <rect x="55" y="37" width="16" height="28" rx="3" fill="#e2583e"/>${txt(63, 59, '7', 20, '#fff')}${txt(80, 59, '1', 20, '#ffd23f')}
      ${txt(50, 86, 'dixièmes ?', 12, '#fff')}</svg>`,
    /* Photo-finish : deux couloirs et une ligne d'arrivée */
    photo: () => `<svg viewBox="0 0 100 100">${fond('#e2583e')}
      <path d="M8 40 h84 M8 64 h84" stroke="#fff" stroke-width="3"/>
      <path d="M70 8 v84" stroke="#fff" stroke-width="5" stroke-dasharray="6 6"/>
      <circle cx="62" cy="28" r="8" fill="#ffd23f" stroke="${O}" stroke-width="3"/><circle cx="50" cy="52" r="8" fill="#3fa7ff" stroke="${O}" stroke-width="3"/>
      ${txt(36, 32, '3,9', 13, '#fff')}${txt(26, 56, '3,15', 13, '#fff')}</svg>`,
    /* Podium 1-2-3 */
    podium: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}
      <rect x="36" y="38" width="28" height="48" fill="#ffd23f" stroke="${O}" stroke-width="3"/><rect x="10" y="52" width="26" height="34" fill="#c9d3e3" stroke="${O}" stroke-width="3"/><rect x="64" y="62" width="26" height="24" fill="#e09a5a" stroke="${O}" stroke-width="3"/>
      ${txt(50, 66, '1', 18)}${txt(23, 76, '2', 16)}${txt(77, 80, '3', 14)}
      <path d="M44 16 h12 l-2 12 h-8 z" fill="#ffd23f" stroke="${O}" stroke-width="2.5"/></svg>`,
    /* Saut à la perche : une barre entre deux poteaux gradués */
    perche: () => `<svg viewBox="0 0 100 100">${fond('#d8f0ff')}
      <path d="M20 88 V20 M80 88 V20" stroke="${O}" stroke-width="5"/>
      <path d="M20 44 H80" stroke="#e2583e" stroke-width="5"/>
      ${txt(50, 30, '4,3 < ? < 4,4', 11)}
      <path d="M26 90 L60 50" stroke="#c97b2a" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="40" r="6" fill="#3fa7ff" stroke="${O}" stroke-width="2.5"/></svg>`
  };

  /* Casier de vestiaire (pour le jeu de tri), avec sa plaque */
  ART.chest = label => `<div class="st-casier" aria-hidden="true">
    <svg viewBox="0 0 200 150">
      <rect x="40" y="6" width="120" height="140" rx="8" fill="#3fa7ff" stroke="${O}" stroke-width="6"/>
      <path d="M58 24 h84 M58 34 h84 M58 44 h84" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
      <rect x="132" y="76" width="12" height="26" rx="4" fill="#ffd23f" stroke="${O}" stroke-width="3"/></svg>
    <span class="st-plaque">${label}</span></div>`;

  /* Décor du jeu de bulles : le terrain de basket du gymnase */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#d8f0ff"/>
    <rect x="0" y="380" width="800" height="120" fill="#e9b979" stroke="${O}" stroke-width="4"/>
    <path d="M0 410 H800" stroke="#fff" stroke-width="3"/>
    <g opacity=".5">${fanions(0, 20, 800, 22)}</g>
  </svg>`;

  /* Lance-balles (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-13" width="52" height="26" rx="8" fill="#e2583e" stroke="${O}" stroke-width="4"/>
      <path d="M14 -13 v26 M30 -13 v26" stroke="#fff" stroke-width="3"/>
    </g>
    <circle r="20" fill="#ffd23f" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#fff"/>
  </svg>`;

  ART.credits = [
    { fichier: 'manchot-coureur.png', titre: 'Marathon runner penguin', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/271550/marathon-runner-penguin', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin, photo-finish, podium' },
    { fichier: 'coureuse.png', titre: 'Female Runner', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/320654/female-runner', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carte du carnet, saut en longueur, photo-finish, podium' },
    { fichier: 'coureur.png', titre: 'Jogging Man', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/331876/jogging-man', licence: 'CC0 1.0 (domaine public)', usage: 'Photo-finish, podium' },
    { fichier: 'nageuse.png', titre: 'Standing Swimmer', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/315248/standing-swimmer', licence: 'CC0 1.0 (domaine public)', usage: 'Photo-finish, podium' },
    { fichier: 'kart.png', titre: 'goKart', auteur: 'TomBrough', site: 'Openclipart', url: 'https://openclipart.org/detail/17272/gokart', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, photo-finish' },
    { fichier: 'escargot.png', titre: 'Snail', auteur: 'Benjamin_Adams', site: 'Openclipart', url: 'https://openclipart.org/detail/349739/snail', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre (la course de lenteur)' },
    { fichier: 'chrono.png', titre: 'Simple Stopwatch', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/327775/simple-stopwatch', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' },
    { fichier: 'coupe.png', titre: 'Golden trophy', auteur: 'jhnri4', site: 'Openclipart', url: 'https://openclipart.org/detail/193898/golden-trophy', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, podium' },
    { fichier: 'medaille.png', titre: 'Gold medal', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/303629/gold-medal', licence: 'CC0 1.0 (domaine public)', usage: 'Podium' },
    { fichier: 'podium.png', titre: 'Podium', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/257236/podium', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, podium' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.stade = ART;
})(window.MJ);
