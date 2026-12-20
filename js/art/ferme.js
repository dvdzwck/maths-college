/* Univers « La Ferme des arpenteurs » (5e · chapitre 8 Calculer des longueurs et des aires).
   Une ferme vue d'en haut et de côté : des champs en forme de rectangle, de triangle et de parallélogramme,
   une mare ronde, des clôtures, un tracteur, une grange, des animaux.
   Palette : vert prairie, jaune blé, rouge grange, bleu ciel. Contours brun foncé épais. */
(function (MJ) {
  const O = '#3d2b1f'; // couleur des contours (brun foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/ferme/. */
  const IMG = 'img/ferme/';
  ART.img = {
    fermier: IMG + 'fermier.png',
    fermierChamp: IMG + 'fermier-champ.png',
    vache: IMG + 'vache.png',
    mouton: IMG + 'mouton.png',
    poule: IMG + 'poule.png',
    cochon: IMG + 'cochon.png',
    grange: IMG + 'grange.png',
    tournesol: IMG + 'tournesol.png',
    tracteur: IMG + 'tracteur.png'
  };
  ART.img.carnet = ART.img.tournesol;      // image du carnet de cours
  ART.img.guide = ART.img.fermierChamp;    // image à droite de la carte du carnet
  ART.mascot = ART.img.fermier;
  ART.mascotAlt = 'Le petit fermier au râteau, mascotte du chapitre';
  ART.animaux = [ART.img.vache, ART.img.mouton, ART.img.poule, ART.img.cochon];

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Une clôture (piquets + deux lisses) le long d'une ligne horizontale */
  const cloture = (x0, y0, w, n = 10) => {
    let s = `<path d="M${x0} ${y0 + 8} h${w} M${x0} ${y0 + 20} h${w}" stroke="#a0703c" stroke-width="5"/>`;
    for (let i = 0; i <= n; i++) s += `<path d="M${x0 + i * w / n - 4} ${y0 + 30} v-26 l4 -6 l4 6 v26 z" fill="#d9a46a" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
    return s;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une ferme : des champs en forme de rectangle, de triangle et de parallélogramme, une mare ronde, une grange, un tracteur, des animaux et une clôture">
    <defs><linearGradient id="feCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#feCiel)"/>
    <circle cx="1080" cy="70" r="42" fill="#ffd84a" stroke="${O}" stroke-width="4" class="fe-soleil"/>
    <g class="fe-nuages" fill="#fff" opacity=".95"><ellipse cx="190" cy="62" rx="64" ry="20"/><ellipse cx="232" cy="48" rx="40" ry="22"/><ellipse cx="760" cy="50" rx="70" ry="20"/><ellipse cx="812" cy="38" rx="40" ry="20"/></g>
    <!-- collines -->
    <path d="M0 200 Q200 120 420 180 T860 170 T1200 160 V420 H0 Z" fill="#7cc95a" stroke="${O}" stroke-width="5"/>
    <!-- champs géométriques (vus en perspective) -->
    <path d="M40 250 L300 236 L320 300 L58 318 Z" fill="#f4d35e" stroke="${O}" stroke-width="4"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${52 + i * 44} ${249 - i * 2.3} L${68 + i * 44} ${316 - i * 2.8}" stroke="#d9a93a" stroke-width="3"/>`).join('')}
    <path d="M340 300 L520 226 L560 300 Z" fill="#a8e07c" stroke="${O}" stroke-width="4"/>
    <path d="M600 236 L820 228 L860 296 L640 304 Z" fill="#c98b4a" stroke="${O}" stroke-width="4"/>
    ${Array.from({ length: 5 }, (_, i) => `<path d="M${612 + i * 8} ${252 + i * 11} L${830 + i * 8} ${244 + i * 11}" stroke="#a56a30" stroke-width="3"/>`).join('')}
    <!-- la mare ronde -->
    <ellipse cx="850" cy="348" rx="100" ry="38" fill="#5bc0eb" stroke="${O}" stroke-width="5"/>
    <ellipse cx="820" cy="336" rx="30" ry="7" fill="#bfe9fb"/>
    <path d="M850 348 H950" stroke="#d6336c" stroke-width="4" stroke-dasharray="8 6"/>
    <text x="900" y="340" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#d6336c">r</text>
    <!-- grange et tournesols -->
    <image href="${ART.img.grange}" x="660" y="70" width="150" height="154"/>
    <image href="${ART.img.tournesol}" x="1066" y="196" width="70" height="70" class="fe-tournesol"/>
    <image href="${ART.img.tournesol}" x="1116" y="214" width="56" height="56" class="fe-tournesol fe-t2"/>
    <!-- premier plan : clôture, tracteur, animaux -->
    <rect x="0" y="352" width="1200" height="68" fill="#6bb84a"/>
    <g>${cloture(0, 340, 560, 14)}</g>
    <image href="${ART.img.tracteur}" x="560" y="296" width="170" height="118" class="fe-tracteur"/>
    <image href="${ART.img.vache}" x="200" y="286" width="118" height="114" class="fe-broute"/>
    <image href="${ART.img.mouton}" x="390" y="318" width="70" height="84" class="fe-broute fe-b2"/>
    <image href="${ART.img.poule}" x="500" y="344" width="44" height="72" class="fe-poule"/>
    <image href="${ART.img.cochon}" x="1110" y="346" width="76" height="70"/>
  </svg>`;

  /* Icône du chapitre : un champ rectangulaire avec ses cotes */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#e6f7ff" stroke="${O}" stroke-width="4"/>
    <rect x="18" y="24" width="56" height="40" fill="#f4d35e" stroke="${O}" stroke-width="4"/>
    <path d="M26 26 v36 M36 26 v36 M46 26 v36 M56 26 v36 M66 26 v36" stroke="#d9a93a" stroke-width="2.5"/>
    ${txt(46, 84, '6 m', 15)}${txt(86, 50, '4', 15)}
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un panneau de bois avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M46 56 v36 M54 56 v36" stroke="${O}" stroke-width="5"/>
      <path d="M10 16 h80 v40 h-80 z" fill="#d9a46a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M14 28 h72 M14 44 h72" stroke="#a0703c" stroke-width="2"/>
      ${txt(50, 48, num, String(num).length > 2 ? 24 : 32)}
    </svg>`,
    /* Deux dominos : une parcelle et son aire */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        <rect x="11" y="42" width="19" height="14" fill="#a8e07c" stroke="${O}" stroke-width="2"/>${txt(50, 54, '12', 11, '#d94a38')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 57, '4×3', 10, '#1d5fbf')}<path d="M74 62 l10 -16 l10 16 z" fill="#f4d35e" stroke="${O}" stroke-width="2"/></g>
    </svg>`,
    /* Tri : trois enclos */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e6f7ff')}
      ${[0, 1, 2].map(i => `<rect x="${12 + i * 26}" y="40" width="22" height="40" fill="${['#a8e07c', '#f4d35e', '#c98b4a'][i]}" stroke="${O}" stroke-width="3"/><path d="M${12 + i * 26} 50 h22 M${12 + i * 26} 62 h22" stroke="#a0703c" stroke-width="2"/>`).join('')}
      ${txt(50, 30, 'cm²', 16)}</svg>`,
    /* Les bulles de la mare */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe9fb')}
      <circle cx="34" cy="36" r="16" fill="#e6f7ff" stroke="${O}" stroke-width="3"/><circle cx="68" cy="30" r="13" fill="#e6f7ff" stroke="${O}" stroke-width="3"/>
      ${txt(34, 41, '9π', 13)}${txt(68, 35, '6π', 12)}
      <ellipse cx="50" cy="82" rx="38" ry="10" fill="#5bc0eb" stroke="${O}" stroke-width="3"/></svg>`,
    /* La clôture : un enclos vu de haut */
    cloture: () => `<svg viewBox="0 0 100 100">${fond('#a8e07c')}
      <path d="M18 78 L82 78 L82 34 L50 18 L18 34 Z" fill="none" stroke="#a0703c" stroke-width="5" stroke-dasharray="9 4" stroke-linejoin="round"/>
      ${[[18, 78], [82, 78], [82, 34], [50, 18], [18, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#d9a46a" stroke="${O}" stroke-width="2.5"/>`).join('')}
      ${txt(50, 60, 'P = ?', 15)}</svg>`,
    /* La roue du tracteur */
    roue: () => `<svg viewBox="0 0 100 100">${fond('#e6f7ff')}
      <path d="M8 80 H92" stroke="${O}" stroke-width="3"/>
      <circle cx="40" cy="52" r="26" fill="#2b2b2b" stroke="${O}" stroke-width="3"/><circle cx="40" cy="52" r="14" fill="#ffd84a" stroke="${O}" stroke-width="3"/>
      <path d="M14 52 H66" stroke="#d6336c" stroke-width="3"/>${txt(40, 47, 'd', 12, '#d6336c')}
      <path d="M40 86 H88" stroke="#d6336c" stroke-width="3" stroke-dasharray="5 3"/>${txt(76, 96, 'πd', 12, '#d6336c')}</svg>`,
    /* Les parcelles : un triangle et sa hauteur */
    parcelles: () => `<svg viewBox="0 0 100 100">${fond('#e6f7ff')}
      <path d="M14 80 L76 80 L90 22 Z" fill="#f4d35e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M90 22 V80 M76 80 H90" stroke="#d6336c" stroke-width="3" stroke-dasharray="5 3"/>
      ${txt(45, 94, 'b', 14)}${txt(84, 56, 'h', 14, '#d6336c')}</svg>`,
    /* Les galettes : deux disques, rayon r et 2r */
    galettes: () => `<svg viewBox="0 0 100 100">${fond('#ffe6b3')}
      <circle cx="30" cy="58" r="14" fill="#e8a04f" stroke="${O}" stroke-width="3"/><circle cx="66" cy="50" r="26" fill="#e8a04f" stroke="${O}" stroke-width="3"/>
      <circle cx="60" cy="42" r="3" fill="#7a3d12"/><circle cx="74" cy="56" r="3" fill="#7a3d12"/><circle cx="26" cy="54" r="2" fill="#7a3d12"/>
      ${txt(50, 92, '× 4 ?', 14)}</svg>`,
    /* La foire aux terrains : un panneau « à vendre » en hectares */
    terrains: () => `<svg viewBox="0 0 100 100">${fond('#a8e07c')}
      <path d="M50 58 v32" stroke="${O}" stroke-width="5"/>
      <rect x="14" y="16" width="72" height="44" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/>
      ${txt(50, 36, 'À VENDRE', 12, '#d94a38')}${txt(50, 54, '2,4 ha', 16)}</svg>`
  };

  /* Enclos (pour le jeu de tri), avec sa pancarte */
  ART.chest = label => `<div class="fe-enclos" aria-hidden="true">
    <svg viewBox="0 0 200 130">
      <ellipse cx="100" cy="112" rx="96" ry="14" fill="#7cc95a"/>
      <path d="M8 66 h184 M8 90 h184" stroke="#a0703c" stroke-width="7"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${14 + i * 28} 116 v-58 l6 -9 l6 9 v58 z" fill="#d9a46a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`).join('')}
    </svg>
    <span class="fe-pancarte">${label}</span></div>`;

  /* Décor du jeu de bulles : la mare */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#bfe9fb"/>
    <path d="M0 120 Q200 80 400 110 T800 100 V0 H0 Z" fill="#e6f7ff"/>
    <path d="M0 120 Q200 80 400 110 T800 100" fill="none" stroke="#7cc95a" stroke-width="14"/>
    <g fill="#7cc95a" stroke="${O}" stroke-width="3" opacity=".8"><ellipse cx="120" cy="300" rx="34" ry="12"/><ellipse cx="660" cy="240" rx="30" ry="10"/><ellipse cx="420" cy="380" rx="26" ry="9"/></g>
    <rect x="0" y="440" width="800" height="60" fill="#6bb84a" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Jet d'eau (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-10" width="50" height="20" rx="6" fill="#2f9e44" stroke="${O}" stroke-width="4"/>
      <rect x="40" y="-13" width="12" height="26" rx="4" fill="#ffd84a" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#5bc0eb" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#fff"/>
  </svg>`;

  ART.credits = [
    { fichier: 'fermier.png', titre: 'Farmer Boy', auteur: 'Child_of_Light', site: 'Openclipart', url: 'https://openclipart.org/detail/178574/farmer-boy', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'fermier-champ.png', titre: 'Farmer in Field', auteur: 'SunKing2', site: 'Openclipart', url: 'https://openclipart.org/detail/334630/farmer-in-field', licence: 'CC0 1.0 (domaine public)', usage: 'Carte du carnet de cours' },
    { fichier: 'vache.png', titre: 'Happy Cow', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/194695/happy-cow', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la clôture du fermier' },
    { fichier: 'mouton.png', titre: 'Silly Sheep', auteur: 'trian', site: 'Openclipart', url: 'https://openclipart.org/detail/245469/silly-sheep', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la clôture du fermier' },
    { fichier: 'poule.png', titre: 'Cartoon Chicken', auteur: 'paweo111', site: 'Openclipart', url: 'https://openclipart.org/detail/170849/cartoon-chicken', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la clôture du fermier' },
    { fichier: 'cochon.png', titre: 'Cartoon Pig', auteur: 'qubodup', site: 'Openclipart', url: 'https://openclipart.org/detail/223797/cartoon-pig', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la clôture du fermier' },
    { fichier: 'grange.png', titre: 'Red Barn', auteur: 'bnsonger47', site: 'Openclipart', url: 'https://openclipart.org/detail/164713/red-barn', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la foire aux terrains' },
    { fichier: 'tournesol.png', titre: 'Sunflower', auteur: 'mokush', site: 'Openclipart', url: 'https://openclipart.org/detail/24355/sunflower', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carnet de cours' },
    { fichier: 'tracteur.png', titre: 'Little Green Tractor', auteur: 'yman', site: 'Openclipart', url: 'https://openclipart.org/detail/19589/little-green-tractor', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, la roue du tracteur' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.ferme = ART;
})(window.MJ);
