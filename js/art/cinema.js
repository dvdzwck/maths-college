/* Univers « Le Studio Grand Écran » (3e · chapitre 12 Homothéties).
   Un studio de cinéma : le projecteur est le centre de l'homothétie, la petite image de la pellicule devient grande à l'écran,
   maquettes et monstres géants des effets spéciaux, doublures (triangles semblables), ombres sur l'écran.
   Palette : rideau rouge, or des projecteurs, bleu nuit, crème. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#1f1b3a';   // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/cinema/. */
  const IMG = 'img/cinema/';
  ART.img = {
    dino: IMG + 'dino.png',
    realisateur: IMG + 'realisateur.png',
    camera: IMG + 'camera.png',
    projecteur: IMG + 'projecteur.png',
    popcorn: IMG + 'popcorn.png',
    lunettes: IMG + 'lunettes.png',
    spot: IMG + 'spot.png',
    monstreViolet: IMG + 'monstre-violet.png',
    monstreJaune: IMG + 'monstre-jaune.png',
    bobine: IMG + 'bobine.png',
    clap: IMG + 'clap.png',
    megaphone: IMG + 'megaphone.png'
  };
  ART.img.carnet = ART.img.clap;           // image du carnet de cours
  ART.img.guide = ART.img.realisateur;     // image à droite de la carte du carnet
  ART.mascot = ART.img.dino;
  ART.mascotAlt = 'Le petit dinosaure vert, vedette du film et mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Grande scène de la page chapitre : la diapositive (petite) et l'écran (grand) sont homothétiques, de centre l'objectif */
  ART.scene = () => {
    const c = [606, 262], k = 3.6, s = { x: 648, y: 251, h: 44 }, r = 1.066;   // objectif, rapport, petite image (centre, hauteur)
    const g = { x: c[0] + k * (s.x - c[0]), y: c[1] + k * (s.y - c[1]), h: s.h * k };
    const im = (q, extra = '') => `<image href="${ART.img.dino}" x="${(q.x - q.h * r / 2).toFixed(1)}" y="${(q.y - q.h / 2).toFixed(1)}" width="${(q.h * r).toFixed(1)}" height="${q.h.toFixed(1)}" ${extra}/>`;
    const cadre = (q, m, coul) => `<rect x="${(q.x - q.h * r / 2 - m).toFixed(1)}" y="${(q.y - q.h / 2 - m).toFixed(1)}" width="${(q.h * r + 2 * m).toFixed(1)}" height="${(q.h + 2 * m).toFixed(1)}" rx="${m}" fill="${coul}" stroke="${O}" stroke-width="4"/>`;
    const yh = g.y - g.h / 2 - 3 * k, yb = g.y + g.h / 2 + 3 * k, xd = g.x + g.h * r / 2 + 3 * k;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un studio de cinéma : un projecteur envoie l’image d’un petit dinosaure sur un grand écran, sous les projecteurs, avec un réalisateur et du pop-corn">
    <defs><linearGradient id="ciMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2456"/><stop offset="1" stop-color="#54408c"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ciMur)"/>
    <g class="ci-etoiles" fill="#ffd84d">${[[470, 70], [530, 130], [600, 50], [690, 40], [960, 46], [440, 190]].map(([x, y]) => `<path d="M${x} ${y - 8} l2.5 5.5 6 .8 -4.4 4.2 1.1 6 -5.2 -3 -5.2 3 1.1 -6 -4.4 -4.2 6 -.8z"/>`).join('')}</g>
    <path d="M0 340 H1200 V420 H0 Z" fill="#b9804a" stroke="${O}" stroke-width="4"/>
    <path d="M0 366 H1200 M0 394 H1200 M160 340 L120 420 M420 340 L400 420 M680 340 L690 420 M930 340 L970 420" stroke="#8f5f33" stroke-width="3" fill="none"/>
    <!-- grand écran -->
    <path d="M${g.x - 60} ${yb} L${g.x - 76} 352 M${g.x + 60} ${yb} L${g.x + 76} 352" stroke="${O}" stroke-width="8" stroke-linecap="round"/>
    ${cadre(g, 3 * k, '#fff8ec')}
    <!-- faisceau du projecteur -->
    <path class="ci-faisceau" d="M${c[0]} ${c[1]} L${xd.toFixed(1)} ${yh.toFixed(1)} V${yb.toFixed(1)} Z" fill="#ffd84d" opacity=".32"/>
    <path d="M${c[0]} ${c[1]} L${xd.toFixed(1)} ${yh.toFixed(1)} M${c[0]} ${c[1]} L${xd.toFixed(1)} ${yb.toFixed(1)}" stroke="#ffd84d" stroke-width="2.5" stroke-dasharray="9 7" class="ci-rayons"/>
    ${im(g, 'class="ci-grand"')}
    ${cadre(s, 3, '#ffffffcc')}${im(s)}
    <!-- projecteur sur sa table -->
    <path d="M486 316 H640 M506 318 V392 M620 318 V392" stroke="${O}" stroke-width="9" stroke-linecap="round"/>
    <g transform="translate(600 226) scale(-1 1)"><rect x="6" y="22" width="86" height="66" rx="10" fill="#8d86a8" stroke="${O}" stroke-width="4"/><circle cx="30" cy="4" r="25" fill="#cfcae0" stroke="${O}" stroke-width="4" class="ci-bob"/><circle cx="84" cy="4" r="25" fill="#cfcae0" stroke="${O}" stroke-width="4" class="ci-bob"/><g fill="${O}"><circle cx="30" cy="4" r="5"/><circle cx="84" cy="4" r="5"/></g><rect x="-8" y="24" width="18" height="24" rx="4" fill="#ffc83d" stroke="${O}" stroke-width="4"/></g>
    <circle cx="${c[0]}" cy="${c[1]}" r="5" fill="#fff" stroke="${O}" stroke-width="3"/>
    <!-- rideaux et rampe -->
    <path d="M0 0 H1200 V22 Q1150 46 1100 22 T1000 22 T900 22 T800 22 T700 22 T600 22 T500 22 T400 22 T300 22 T200 22 T100 22 T0 22 Z" fill="#b3202e" stroke="${O}" stroke-width="4"/>
    <path d="M1120 0 H1200 V420 H1168 Q1130 220 1120 0 Z" fill="#b3202e" stroke="${O}" stroke-width="4"/><path d="M1150 10 Q1160 220 1184 410" stroke="#7d1420" stroke-width="5" fill="none"/>
    <!-- images -->
    <image href="${ART.img.realisateur}" x="372" y="262" width="100" height="128" class="ci-crie"/>
    <image href="${ART.img.popcorn}" x="250" y="332" width="66" height="80"/>
  </svg>`;
  };

  /* Icône du chapitre : un petit triangle projeté en grand */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#ffe3d1" stroke="${O}" stroke-width="4"/>
    <path d="M16 74 L84 22 M16 74 L84 74" stroke="#e09b00" stroke-width="3" stroke-dasharray="6 4"/>
    <path d="M36 74 L48 74 L48 50 Z" fill="#1d5fbf" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M56 74 L84 74 L84 22 Z" fill="#d6283c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="16" cy="74" r="6" fill="#ffc83d" stroke="${O}" stroke-width="3"/>
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'ci-zoom': () => `<svg viewBox="0 0 100 100">${fond('#e8dcff')}<rect x="16" y="14" width="68" height="72" fill="#fff" stroke="#e03131" stroke-width="4" stroke-dasharray="9 5"/><image href="${ART.img.dino}" x="22" y="24" width="56" height="60"/></svg>`,
    /* Exercice de cours : un clap avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M10 34 L84 12 L88 26 L14 48 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 30 l10 12 M46 24 l10 12 M66 18 l10 12" stroke="${O}" stroke-width="7"/>
      <rect x="12" y="46" width="76" height="44" rx="5" fill="#b3202e" stroke="${O}" stroke-width="4"/>
      ${txt(50, 80, num, String(num).length > 2 ? 26 : 32, '#fff')}
    </svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="4" y="32" width="60" height="32" rx="6" fill="#fff8ec" stroke="${O}" stroke-width="4"/><path d="M34 34 v28" stroke="${O}" stroke-width="3"/>
        ${txt(19, 53, '3/2', 12, '#1d5fbf')}${txt(49, 53, '1,5', 12, '#d6283c')}</g>
      <g transform="rotate(10 68 52)"><rect x="38" y="42" width="60" height="32" rx="6" fill="#fff8ec" stroke="${O}" stroke-width="4"/><path d="M68 44 v28" stroke="${O}" stroke-width="3"/>
        ${txt(53, 63, '−2', 13, '#1d5fbf')}<path d="M72 58 h22" stroke="${O}" stroke-width="2"/><circle cx="76" cy="58" r="3" fill="#d6283c"/><circle cx="85" cy="58" r="3" fill="${O}"/><circle cx="90" cy="58" r="3" fill="#1d5fbf"/></g>
    </svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3d1')}
      <circle cx="50" cy="46" r="32" fill="#cfcae0" stroke="${O}" stroke-width="4"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="50" cy="28" r="8" fill="#ffe3d1" stroke="${O}" stroke-width="3" transform="rotate(${a} 50 46)"/>`).join('')}<circle cx="50" cy="46" r="5" fill="${O}"/>
      <path d="M50 78 Q74 78 92 88" fill="none" stroke="${O}" stroke-width="7"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffd9de')}
      <path d="M26 46 h48 l-6 44 h-36 z" fill="#d6283c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M41 48 l2 40 M59 48 l-2 40" stroke="#fff" stroke-width="6"/>
      <circle cx="34" cy="26" r="13" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(34, 31, 'k²', 13)}<circle cx="66" cy="24" r="12" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(66, 29, '12', 12)}</svg>`,
    /* Le projecteur : construire l'image */
    ciprojecteur: () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      <path d="M20 8 V92 M36 8 V92 M52 8 V92 M68 8 V92 M84 8 V92 M8 20 H92 M8 36 H92 M8 52 H92 M8 68 H92 M8 84 H92" stroke="#cfcae0" stroke-width="2"/>
      <path d="M20 84 L84 20 M20 84 L84 52" stroke="#e09b00" stroke-width="2.5" stroke-dasharray="5 4"/>
      <path d="M36 68 L52 68 L36 52 Z" fill="#1d5fbf66" stroke="#1d5fbf" stroke-width="3"/><path d="M52 52 L84 52 L52 20 Z" fill="#d6283c44" stroke="#d6283c" stroke-width="3" stroke-dasharray="6 4"/>
      <circle cx="20" cy="84" r="6" fill="#ffc83d" stroke="${O}" stroke-width="3"/></svg>`,
    /* Le projecteur caché : retrouver le centre */
    cicentre: () => `<svg viewBox="0 0 100 100">${fond('#2b2456')}
      <path d="M24 74 L88 22 M24 74 L88 66" stroke="#ffd84d" stroke-width="3" stroke-dasharray="6 4"/>
      <path d="M46 56 L48 71 L58 66 Z" fill="#5b9bf5" stroke="#fff" stroke-width="2.5"/><path d="M66 40 L70 68 L88 60 Z" fill="#ff6b7c" stroke="#fff" stroke-width="2.5"/>
      <circle cx="24" cy="74" r="13" fill="#ffc83d" stroke="#fff" stroke-width="3"/>${txt(24, 81, '?', 19)}</svg>`,
    /* Règle l'écran */
    ciecran: () => `<svg viewBox="0 0 100 100">${fond('#ffe3d1')}
      <path d="M16 50 L80 18 V82 Z" fill="#ffd84d88"/><path d="M42 37 V63" stroke="#1d5fbf" stroke-width="6" stroke-linecap="round"/><path d="M80 18 V82" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="16" cy="50" r="7" fill="#ffc83d" stroke="${O}" stroke-width="3"/><path d="M62 90 h28 M66 86 l-5 4 5 4 M86 86 l5 4 -5 4" stroke="#d6283c" stroke-width="3" fill="none"/></svg>`,
    /* Effets spéciaux : longueur, aire, volume */
    cieffets: () => `<svg viewBox="0 0 100 100">${fond('#fff8ec')}
      ${txt(22, 34, '× |k|', 12, '#1d5fbf')}${txt(50, 34, '× k²', 13, '#d6283c')}${txt(78, 34, '× |k|³', 12, '#1b8a4c')}
      <path d="M12 72 h20" stroke="#1d5fbf" stroke-width="6" stroke-linecap="round"/><rect x="39" y="52" width="22" height="22" fill="#d6283c55" stroke="#d6283c" stroke-width="4"/>
      <path d="M68 58 l7 -7 h15 v15 l-7 7 h-15 z M68 58 h15 v15 M83 58 l7 -7" fill="#1b8a4c44" stroke="#1b8a4c" stroke-width="3.5" stroke-linejoin="round"/></svg>`,
    /* Le casting des doublures : triangles semblables */
    cidoublures: () => `<svg viewBox="0 0 100 100">${fond('#ffe9a8')}
      <path d="M12 60 L36 60 L30 38 Z" fill="#1d5fbf66" stroke="#1d5fbf" stroke-width="4" stroke-linejoin="round"/><path d="M42 80 L88 80 L77 36 Z" fill="#d6283c44" stroke="#d6283c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 10 l4 9 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#ffc83d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`
  };

  /* Boîte à bobines (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="ci-boite" aria-hidden="true">
    <svg viewBox="0 0 200 120">
      <path d="M14 40 L40 12 H160 L186 40 Z" fill="#7d1420" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="14" y="40" width="172" height="72" rx="6" fill="#b3202e" stroke="${O}" stroke-width="4"/>
      ${[26, 52, 78, 104, 130, 156].map(x => `<rect x="${x}" y="100" width="16" height="7" rx="2" fill="#ffc83d"/>`).join('')}
    </svg>
    <span class="ci-etq">${label}</span></div>`;

  /* Décor du jeu de bulles : le gobelet de soda géant */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#ffd9de"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 100}" y="0" width="50" height="500" fill="#ffeef0"/>`).join('')}
    <path d="M0 440 Q100 420 200 440 T400 440 T600 440 T800 440 V500 H0 Z" fill="#d6283c" stroke="${O}" stroke-width="4"/>
    <g fill="#fff" opacity=".6"><circle cx="90" cy="470" r="8"/><circle cx="250" cy="462" r="5"/><circle cx="560" cy="472" r="7"/><circle cx="700" cy="460" r="5"/></g>
  </svg>`;

  /* Paille rayée (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-8" width="58" height="16" rx="5" fill="#fff" stroke="${O}" stroke-width="4"/>
      <path d="M12 -7 l-6 14 M26 -7 l-6 14 M40 -7 l-6 14" stroke="#d6283c" stroke-width="6"/>
    </g>
    <circle r="20" fill="#ffc83d" stroke="${O}" stroke-width="4"/><path d="M0 -11 l3.4 7 7.6 1 -5.6 5.3 1.4 7.6 -6.8 -3.7 -6.8 3.7 1.4 -7.6 -5.6 -5.3 7.6 -1z" fill="#fff" stroke="${O}" stroke-width="2"/>
  </svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('dino.png', 'Rawr Dinosaur', 'Tavin', 234369, 'Mascotte : page du chapitre, lampe et ombres, règle l’écran'),
    cr('realisateur.png', 'sutradara', 'andinuryadin', 171977, 'Scène du chapitre, carte du carnet de cours'),
    cr('clap.png', 'Cine Cinema Film Pelicula', 'fjcanals', 204462, 'Carnet de cours'),
    cr('popcorn.png', 'Movie Popcorn with Logo', 'j4p4n', 326967, 'Scène du chapitre'),
    cr('camera.png', 'Camera guy', 'Juhele', 278846, 'Le casting des doublures'),
    cr('projecteur.png', 'Film projector', 'Woofer', 193109, 'Le projecteur du studio'),
    cr('spot.png', 'Stage spotlight on tripod, from Glitch', 'anarres', 281439, 'Le projecteur caché'),
    cr('monstre-violet.png', 'Monster A', 'mickleness', 346160, 'Les effets spéciaux'),
    cr('monstre-jaune.png', 'Monster C', 'mickleness', 346162, 'Les effets spéciaux'),
    cr('lunettes.png', '3d Glasses', 'Merlin2525', 176790, 'Les effets spéciaux'),
    cr('megaphone.png', 'Megaphone', 'Arvin61r58', 189347, 'Règle l’écran'),
    cr('bobine.png', 'Raseone Film Reel 1', 'raseone', 202440, 'Les boîtes à bobines')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.cinema = ART;
})(window.MJ);
