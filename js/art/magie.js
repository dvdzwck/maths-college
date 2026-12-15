/* Univers « L'Académie des formules magiques » (5e · chapitre 6 Utiliser le calcul littéral).
   Les lettres sont des ingrédients magiques : on les mélange dans le chaudron (réduire),
   on les remplace par des nombres (substituer), et la boule de cristal dit si une égalité est vraie.
   Palette : nuit vert sapin, émeraude, violet des carreaux magiques, or des étoiles. Contours prune épais. */
(function (MJ) {
  const O = '#2d1846'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/magie/. */
  const IMG = 'img/magie/';
  ART.img = {
    sorcier: IMG + 'sorcier.png',
    sorcierTete: IMG + 'sorcier-tete.png',
    hibou: IMG + 'hibou-livre.png',
    crapaud: IMG + 'crapaud.png',
    chaudron: IMG + 'chaudron-vert.png',
    chaudronFeu: IMG + 'chaudron-feu.png',
    boule: IMG + 'boule-cristal.png',
    parchemin: IMG + 'parchemin.png',
    chapeau: IMG + 'chapeau-baguette.png',
    grimoire: IMG + 'grimoire.png',
    potions: ['turquoise', 'violette', 'verte', 'rose', 'jaune', 'noire'].map(c => IMG + 'potion-' + c + '.png')
  };
  ART.img.carnet = ART.img.hibou;          // image du carnet de cours
  ART.img.guide = ART.img.sorcierTete;     // image à droite de la carte du carnet
  ART.mascot = ART.img.sorcier;
  ART.mascotAlt = 'Le petit magicien, mascotte du chapitre';

  const etoiles = (n, w, h, graine = 11) => {
    let s = '', x = graine;
    const r = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    for (let i = 0; i < n; i++) s += `<circle class="m-etoile" style="animation-delay:${(r() * 3).toFixed(2)}s" cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(r() * 1.7 + .6).toFixed(1)}" fill="${r() < .35 ? '#ffc93c' : '#fff'}"/>`;
    return s;
  };
  /* Lettre lumineuse qui flotte au-dessus du chaudron */
  const lettre = (x, y, t, taille, delai) => `<text class="m-lettre" style="animation-delay:${delai}s" x="${x}" y="${y}" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="#ffc93c" stroke="${O}" stroke-width="3" paint-order="stroke" text-anchor="middle">${t}</text>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un chaudron magique bouillonne au pied d'une tour de sorcier, des lettres et des formules s'envolent dans le ciel étoilé">
    <defs>
      <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a2a"/><stop offset=".6" stop-color="#1d4d45"/><stop offset="1" stop-color="#3f8a6b"/></linearGradient>
      <radialGradient id="mHalo"><stop offset="0" stop-color="#b6ff8a" stop-opacity=".55"/><stop offset="1" stop-color="#b6ff8a" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#mSky)"/>
    ${etoiles(90, 1200, 300)}
    <circle cx="1080" cy="80" r="46" fill="#fff4c2"/><circle cx="1100" cy="66" r="40" fill="#1a443e"/>
    <!-- tour du sorcier -->
    <g transform="translate(900 120)">
      <rect x="0" y="80" width="150" height="230" fill="#5b4a7a" stroke="${O}" stroke-width="5"/>
      <path d="M-20 84 L75 -60 L170 84 Z" fill="#7b4cc2" stroke="${O}" stroke-width="5"/>
      <rect x="52" y="130" width="46" height="62" rx="23" fill="#ffc93c" stroke="${O}" stroke-width="4"/>
      <path d="M75 130 V192 M52 160 H98" stroke="${O}" stroke-width="3"/>
      <path d="M20 250 h30 M100 220 h30 M30 110 h24" stroke="${O}" stroke-width="3" opacity=".5"/>
      <text x="75" y="22" font-family="Baloo 2" font-weight="800" font-size="34" fill="#ffc93c" text-anchor="middle">★</text>
    </g>
    <!-- formules qui s'envolent du chaudron -->
    <circle cx="650" cy="300" r="170" fill="url(#mHalo)"/>
    ${lettre(600, 160, 'x', 54, 0)}${lettre(690, 110, 'n²', 44, .8)}${lettre(780, 190, '3a', 40, 1.6)}${lettre(560, 235, '2x + 1', 30, 2.2)}${lettre(820, 100, 'π', 38, 1.1)}
    <!-- sol -->
    <path d="M0 360 Q 240 336 520 362 T 1200 350 V420 H0 Z" fill="#2c5e3f" stroke="${O}" stroke-width="4"/>
    <g fill="#244f35"><ellipse cx="620" cy="392" rx="60" ry="10"/><ellipse cx="1000" cy="398" rx="40" ry="8"/></g>
    <image href="${ART.img.chaudron}" x="555" y="230" width="190" height="176" class="m-chaudron"/>
    <image href="${ART.img.hibou}" x="780" y="318" width="90" height="85"/>
  </svg>`;

  /* Icône du chapitre : un chaudron d'où sort un x */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#1d4d45" stroke="${O}" stroke-width="4"/>
    <path d="M22 50 h56 l-6 30 q-22 10 -44 0 Z" fill="#2b2b33" stroke="${O}" stroke-width="4"/>
    <ellipse cx="50" cy="50" rx="30" ry="7" fill="#7cff6b" stroke="${O}" stroke-width="3"/>
    <text x="50" y="40" font-family="Baloo 2" font-weight="800" font-size="34" text-anchor="middle" fill="#ffc93c" stroke="${O}" stroke-width="2.5" paint-order="stroke">x</text>
  </svg>`;

  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const txt = (x, y, t, taille = 18, col = O) => `<text x="${x}" y="${y}" font-family="Baloo 2" font-weight="800" font-size="${taille}" text-anchor="middle" fill="${col}">${t}</text>`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un parchemin scellé portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <rect x="18" y="12" width="64" height="76" rx="6" fill="#fff4d6" stroke="${O}" stroke-width="4"/>
      <path d="M14 14 h72 M14 86 h72" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="56" r="22" fill="#7b4cc2" stroke="${O}" stroke-width="3"/>
      ${txt(50, 65, num, String(num).length > 2 ? 20 : 26, '#ffc93c')}
    </svg>`,
    /* Deux dominos : 2x et x + x */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="8" y="34" width="54" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(21, 55, '2x', 14, '#7b4cc2')}${txt(48, 55, 'x+x', 11, '#13806b')}</g>
      <g transform="rotate(10 68 50)"><rect x="42" y="38" width="54" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, 'x²', 14, '#7b4cc2')}${txt(82, 58, 'x×x', 11, '#13806b')}</g>
    </svg>`,
    /* Ranger les ingrédients dans les chaudrons */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d9f3ea')}
      <path d="M18 54 h64 l-6 26 q-26 10 -52 0 Z" fill="#2b2b33" stroke="${O}" stroke-width="4"/><ellipse cx="50" cy="54" rx="34" ry="7" fill="#7cff6b" stroke="${O}" stroke-width="3"/>
      <rect x="36" y="12" width="28" height="22" rx="5" fill="#ffc93c" stroke="${O}" stroke-width="3"/>${txt(50, 29, '6x', 15)}<path d="M50 36 v10" stroke="${O}" stroke-width="3" stroke-dasharray="3 3"/></svg>`,
    /* Bulles du chaudron */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#1d4d45')}
      <circle cx="34" cy="36" r="16" fill="#b6ff8a" fill-opacity=".55" stroke="#fff" stroke-width="3"/><circle cx="68" cy="28" r="11" fill="#b6ff8a" fill-opacity=".55" stroke="#fff" stroke-width="3"/>
      <circle cx="62" cy="58" r="13" fill="#b6ff8a" fill-opacity=".55" stroke="#fff" stroke-width="3"/>${txt(34, 42, '7x', 15, '#fff')}
      <path d="M14 90 L44 70" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="69" r="5" fill="#ffc93c"/></svg>`,
    /* Parchemins qui tombent sur des chaudrons */
    parchemins: () => `<svg viewBox="0 0 100 100">${fond('#fff4d6')}
      <rect x="26" y="12" width="48" height="30" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M22 13 h56 M22 41 h56" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
      ${txt(50, 32, 'double', 11)}<path d="M50 46 v10" stroke="${O}" stroke-width="3" stroke-dasharray="3 3"/>
      <path d="M30 62 h40 l-4 20 q-16 8 -32 0 Z" fill="#2b2b33" stroke="${O}" stroke-width="3"/>${txt(50, 76, '2n', 14, '#7cff6b')}</svg>`,
    /* Motif qui grandit */
    motifs: () => `<svg viewBox="0 0 100 100">${fond('#efe6ff')}
      ${[[14, 70], [14, 52], [32, 70]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="#b98cff" stroke="${O}" stroke-width="2.5"/>`).join('')}
      ${[[52, 70], [52, 52], [52, 34], [70, 70], [88 - 2, 70]].slice(0, 4).map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="#b98cff" stroke="${O}" stroke-width="2.5"/>`).join('')}
      <rect x="70" y="34" width="16" height="16" rx="3" fill="none" stroke="${O}" stroke-width="2" stroke-dasharray="3 2"/>${txt(78, 26, 'n', 16, '#7b4cc2')}</svg>`,
    /* Les × qui disparaissent */
    fois: () => `<svg viewBox="0 0 100 100">${fond('#fff4d6')}
      ${txt(30, 60, '3', 30)}${txt(70, 60, 'a', 30)}
      <g class="m-icone-fois">${txt(50, 58, '×', 30, '#e5484d')}</g>
      <path d="M40 30 l4 8 l8 -2 l-6 6 l4 8 l-8 -4 l-6 6 l2 -8 l-8 -4 l8 -2 z" fill="#ffc93c" stroke="${O}" stroke-width="2"/>
      <path d="M22 84 L56 70" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/></svg>`,
    /* Potion exacte : des fioles au-dessus du chaudron */
    potion: () => `<svg viewBox="0 0 100 100">${fond('#d9f3ea')}
      <image href="${ART.img.potions[1]}" x="8" y="8" width="34" height="44"/><image href="${ART.img.potions[2]}" x="58" y="8" width="34" height="44"/>
      <path d="M22 60 h56 l-6 22 q-22 8 -44 0 Z" fill="#2b2b33" stroke="${O}" stroke-width="4"/><ellipse cx="50" cy="60" rx="30" ry="6" fill="#ff8ad8" stroke="${O}" stroke-width="3"/>${txt(50, 78, '7x+5', 13, '#ffc93c')}</svg>`,
    /* Crapaud sur un nénuphar */
    nenuphars: () => `<svg viewBox="0 0 100 100">${fond('#cfeaf7')}
      <ellipse cx="50" cy="76" rx="38" ry="14" fill="#3fa05a" stroke="${O}" stroke-width="3"/><path d="M50 76 L84 70" stroke="#cfeaf7" stroke-width="5"/>
      <image href="${ART.img.crapaud}" x="22" y="10" width="56" height="60"/></svg>`,
    /* Balance de vérité */
    balance: () => `<svg viewBox="0 0 100 100">${fond('#fff4d6')}
      <path d="M50 18 V82 M34 84 h32" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M16 34 L84 26" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
      <path d="M16 34 l-10 22 h20 z M84 26 l-10 22 h20 z" fill="#ffc93c" stroke="${O}" stroke-width="3"/>
      ${txt(16, 70, '3x', 13, '#7b4cc2')}${txt(84, 62, '12', 13, '#7b4cc2')}<circle cx="50" cy="16" r="6" fill="#b98cff" stroke="${O}" stroke-width="3"/></svg>`,
    /* Miroir menteur */
    miroir: () => `<svg viewBox="0 0 100 100">${fond('#efe6ff')}
      <ellipse cx="50" cy="46" rx="28" ry="36" fill="#cfeaf7" stroke="#c9952b" stroke-width="7"/>
      <path d="M36 30 q8 -8 16 -4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${txt(50, 56, 'x+x', 15)}${txt(50, 72, '= x² ?', 12, '#e5484d')}<path d="M40 86 h20" stroke="#c9952b" stroke-width="6" stroke-linecap="round"/></svg>`,
    bientot: () => `<img src="${ART.img.chapeau}" alt="">`
  };

  /* Chaudron (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="m-chaudron-tri" aria-hidden="true">
    <svg viewBox="0 0 200 130"><path d="M24 40 h152 l-14 70 q-62 26 -124 0 Z" fill="#2b2b33" stroke="${O}" stroke-width="5"/>
      <ellipse cx="100" cy="40" rx="80" ry="15" fill="#7cff6b" stroke="${O}" stroke-width="4"/>
      <circle cx="70" cy="30" r="7" fill="#b6ff8a" stroke="${O}" stroke-width="2"/><circle cx="128" cy="26" r="5" fill="#b6ff8a" stroke="${O}" stroke-width="2"/>
      <path d="M44 116 l-8 12 M156 116 l8 12" stroke="${O}" stroke-width="5"/></svg>
    <span class="m-plaque">${label}</span></div>`;

  /* Décor du jeu de bulles : laboratoire nocturne avec étagères */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="mLab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a2a"/><stop offset="1" stop-color="#2c5e3f"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#mLab)"/>
    ${etoiles(50, 800, 300, 5)}
    <rect x="610" y="120" width="170" height="10" fill="#8a5a2b"/><rect x="610" y="230" width="170" height="10" fill="#8a5a2b"/>
    ${ART.img.potions.slice(0, 3).map((p, i) => `<image href="${p}" x="${620 + i * 54}" y="70" width="44" height="52" opacity=".9"/>`).join('')}
    ${ART.img.potions.slice(3).map((p, i) => `<image href="${p}" x="${620 + i * 54}" y="180" width="44" height="52" opacity=".9"/>`).join('')}
    <image href="${ART.img.grimoire}" x="30" y="380" width="140" height="85"/>
    <path d="M0 460 H800 V500 H0 Z" fill="#244f35"/>
  </svg>`;

  /* Baguette magique (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-6" y="-6" width="62" height="12" rx="6" fill="#8a5a2b" stroke="#fff" stroke-width="3"/>
      <path d="M58 0 l6 -10 l4 10 l-4 10 z" fill="#ffc93c" stroke="#fff" stroke-width="2"/>
    </g>
    <circle r="20" fill="#7b4cc2" stroke="#fff" stroke-width="4"/>
    <text y="8" font-family="Baloo 2" font-weight="800" font-size="22" text-anchor="middle" fill="#ffc93c">★</text>
  </svg>`;

  const OC = 'Openclipart', CC0 = 'CC0 1.0 (domaine public)';
  ART.credits = [
    { fichier: 'sorcier.png', titre: 'Magic Wizard', auteur: 'j4p4n', site: OC, url: 'https://openclipart.org/detail/355868/magic-wizard', licence: CC0, usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'sorcier-tete.png', titre: 'Wizard in blue hat', auteur: 'papapishu', site: OC, url: 'https://openclipart.org/detail/4795/wizard-in-blue-hat', licence: CC0, usage: 'Carte du carnet, miroir menteur' },
    { fichier: 'hibou-livre.png', titre: 'Cartoon owl sitting on a book', auteur: 'lemmling', site: OC, url: 'https://openclipart.org/detail/17631/cartoon-owl-sitting-on-a-book', licence: CC0, usage: 'Carnet de cours, scène du chapitre' },
    { fichier: 'crapaud.png', titre: 'Frog Wearing Witch’s Hat', auteur: 'GDJ', site: OC, url: 'https://openclipart.org/detail/229193/frog-wearing-witchs-hat', licence: CC0, usage: 'Le crapaud sauteur' },
    { fichier: 'chaudron-vert.png', titre: 'Bubbling Potion', auteur: 'Astro', site: OC, url: 'https://openclipart.org/detail/245369/bubbling-potion', licence: CC0, usage: 'Scène du chapitre, potion exacte' },
    { fichier: 'chaudron-feu.png', titre: 'Bubbling Cauldron', auteur: 'naoshika', site: OC, url: 'https://openclipart.org/detail/85381/bubbling-cauldron', licence: CC0, usage: 'Parchemins volants' },
    { fichier: 'potion-turquoise.png, potion-violette.png, potion-verte.png, potion-rose.png, potion-jaune.png, potion-noire.png', vignette: 'potion-violette.png', titre: 'Simple Potion Bottles With Tag (découpées en 6 fioles)', auteur: 'ClipartShoppe', site: OC, url: 'https://openclipart.org/detail/340778/simple-potion-bottles-with-tag', licence: CC0, usage: 'Fioles de la potion exacte, décor des bulles' },
    { fichier: 'boule-cristal.png', titre: 'Crystal Ball', auteur: 'j4p4n', site: OC, url: 'https://openclipart.org/detail/280746/crystal-ball', licence: CC0, usage: 'Valeur de x : crapaud sauteur, balance de vérité' },
    { fichier: 'parchemin.png', titre: 'Old Scroll', auteur: 'Arvin61r58', site: OC, url: 'https://openclipart.org/detail/237395/old-scroll', licence: CC0, usage: 'Parchemins volants, motifs magiques' },
    { fichier: 'chapeau-baguette.png', titre: 'wizard hat and wand', auteur: 'libernauta', site: OC, url: 'https://openclipart.org/detail/334032/wizard-hat-and-wand', licence: CC0, usage: 'Les × invisibles' },
    { fichier: 'grimoire.png', titre: 'Magic Book', auteur: 'j4p4n', site: OC, url: 'https://openclipart.org/detail/289752/magic-book', licence: CC0, usage: 'Décor des bulles, miroir menteur' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.magie = ART;
})(window.MJ);
