/* Univers « Base spatiale » (3e · chapitre 9 Fonctions affines et linéaires).
   Les fusées suivent des trajectoires droites : la rampe de lancement est l'ordonnée à l'origine b,
   l'inclinaison de la trajectoire est le coefficient directeur a.
   Palette : nuit violette, étoiles jaunes, fusée orange, traits blancs. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#1f2557'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/espace/. */
  const IMG = 'img/espace/';
  ART.img = {
    fusee: IMG + 'fusee.png',
    fuseeLune: IMG + 'fusee-lune.png',
    astronaute: IMG + 'astronaute-fille.png',
    astronaute2: IMG + 'astronaute-garcon.png',
    planete: IMG + 'planete.png',
    soucoupe: IMG + 'soucoupe.png'
  };
  ART.img.carnet = ART.img.fuseeLune;   // image du carnet de cours
  ART.img.guide = ART.img.astronaute2;  // image à droite de la carte du carnet
  ART.mascot = ART.img.astronaute;
  ART.mascotAlt = 'La petite astronaute, mascotte du chapitre';

  const etoiles = (n, w, h, graine = 7) => {
    let s = '', x = graine;
    const r = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    for (let i = 0; i < n; i++) s += `<circle class="e-etoile" style="animation-delay:${(r() * 3).toFixed(2)}s" cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(r() * 1.8 + .6).toFixed(1)}" fill="${r() < .3 ? '#ffd84a' : '#fff'}"/>`;
    return s;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une fusée décolle d'une rampe et suit une trajectoire droite dans un repère tracé dans le ciel étoilé">
    <defs>
      <linearGradient id="eSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f3d"/><stop offset=".65" stop-color="#3d2a86"/><stop offset="1" stop-color="#b05fc0"/></linearGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#eSky)"/>
    ${etoiles(90, 1200, 330)}
    <!-- un repère dessiné dans le ciel, à droite du titre -->
    <g stroke="#fff" opacity=".13" stroke-width="1">${Array.from({ length: 13 }, (_, i) => `<path d="M${560 + i * 50} 20 V340"/>`).join('')}${Array.from({ length: 7 }, (_, i) => `<path d="M560 ${40 + i * 50} H1200"/>`).join('')}</g>
    <path d="M560 340 V24 M560 340 H1190" stroke="#fff" stroke-width="3" opacity=".7"/>
    <path d="M560 16 l-7 12 h14 z M1198 340 l-12 -7 v14 z" fill="#fff" opacity=".7"/>
    <image href="${ART.img.planete}" x="640" y="26" width="120" height="105" class="e-planete"/>
    <!-- trajectoire : une droite qui ne passe pas par l'origine -->
    <path d="M560 290 L1190 36" stroke="#ffd84a" stroke-width="4" stroke-dasharray="12 10" class="e-traj"/>
    <circle cx="560" cy="290" r="9" fill="#ffd84a" stroke="${O}" stroke-width="3"/>
    <text x="536" y="296" font-family="Baloo 2" font-weight="800" font-size="24" fill="#ffd84a" text-anchor="end">b</text>
    <g class="e-fusee"><image href="${ART.img.fusee}" x="515" y="245" width="90" height="90" transform="rotate(23 560 290)"/></g>
    <!-- sol lunaire -->
    <path d="M0 350 Q 200 326 420 352 T 820 346 T 1200 340 V420 H0 Z" fill="#8d86b8" stroke="${O}" stroke-width="4"/>
    <g fill="#756ea3"><ellipse cx="300" cy="385" rx="46" ry="10"/><ellipse cx="660" cy="398" rx="30" ry="7"/><ellipse cx="1000" cy="380" rx="56" ry="11"/></g>
    <!-- rampe de lancement -->
    <g transform="translate(500 350)"><path d="M0 0 V-62 H70 V0" fill="none" stroke="${O}" stroke-width="6"/><path d="M0 -62 L70 0 M70 -62 L0 0" stroke="${O}" stroke-width="3"/><rect x="-6" y="-72" width="82" height="12" rx="4" fill="#ff7a1a" stroke="${O}" stroke-width="3"/></g>
    <image href="${ART.img.astronaute2}" x="80" y="300" width="50" height="80" class="e-astro"/>
  </svg>`;

  /* Icône du chapitre : un repère et une droite */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#2b2470" stroke="${O}" stroke-width="4"/>
    <path d="M22 84 V16 M14 76 H88" stroke="#fff" stroke-width="4"/>
    <path d="M14 66 L86 22" stroke="#ffd84a" stroke-width="6" stroke-linecap="round"/>
    <circle cx="22" cy="61" r="6" fill="#ff7a1a" stroke="#fff" stroke-width="2"/>
  </svg>`;

  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un badge de mission portant le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M50 6 L88 22 V54 C88 74 70 88 50 96 C30 88 12 74 12 54 V22 Z" fill="#2b2470" stroke="${O}" stroke-width="4"/>
      <path d="M50 16 L78 28 V54 C78 68 66 78 50 85 C34 78 22 68 22 54 V28 Z" fill="#ffd84a"/>
      <text x="50" y="66" font-family="Baloo 2" font-weight="800" font-size="${String(num).length > 2 ? 26 : 32}" text-anchor="middle" fill="${O}">${num}</text>
    </svg>`,
    /* Deux dominos : une expression et une droite */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="8" y="34" width="54" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        <text x="21" y="55" font-family="Baloo 2" font-weight="800" font-size="12" text-anchor="middle" fill="#5b3df5">2x+1</text>
        <path d="M39 60 L58 40" stroke="#ff7a1a" stroke-width="3"/></g>
      <g transform="rotate(10 68 50)"><rect x="42" y="38" width="54" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        <text x="55" y="58" font-family="Baloo 2" font-weight="800" font-size="12" text-anchor="middle" fill="#5b3df5">a=2</text>
        <text x="82" y="58" font-family="Baloo 2" font-weight="800" font-size="12" text-anchor="middle" fill="#5b3df5">b=1</text></g>
    </svg>`,
    /* Tri dans les modules */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e7e4ff')}
      <rect x="12" y="44" width="76" height="40" rx="10" fill="#8d86b8" stroke="${O}" stroke-width="4"/>
      <circle cx="30" cy="64" r="8" fill="#9fe6ff" stroke="${O}" stroke-width="3"/><circle cx="50" cy="64" r="8" fill="#9fe6ff" stroke="${O}" stroke-width="3"/><circle cx="70" cy="64" r="8" fill="#9fe6ff" stroke="${O}" stroke-width="3"/>
      <rect x="34" y="14" width="32" height="24" rx="5" fill="#ff7a1a" stroke="${O}" stroke-width="3"/><path d="M50 38 v6" stroke="${O}" stroke-width="3"/></svg>`,
    bientot: () => `<img src="${ART.img.fusee}" alt="">`,
    /* Bulles d'oxygène */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#2b2470')}
      <circle cx="34" cy="38" r="16" fill="#9fe6ff" fill-opacity=".6" stroke="#fff" stroke-width="3"/><circle cx="66" cy="30" r="11" fill="#9fe6ff" fill-opacity=".6" stroke="#fff" stroke-width="3"/>
      <circle cx="62" cy="62" r="14" fill="#9fe6ff" fill-opacity=".6" stroke="#fff" stroke-width="3"/><text x="34" y="44" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#fff">7</text>
      <path d="M50 92 l-8 -14 h16 z" fill="#ff7a1a" stroke="${O}" stroke-width="3"/></svg>`,
    /* Radar : une droite sur un écran rond */
    radar: () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#0f3b2e" stroke="${O}" stroke-width="5"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="#45d06b" stroke-width="2" opacity=".6"/><path d="M50 8 V92 M8 50 H92" stroke="#45d06b" stroke-width="2" opacity=".6"/>
      <path d="M18 76 L84 28" stroke="#ffd84a" stroke-width="5" stroke-linecap="round"/><path d="M50 50 L80 22" stroke="#45d06b" stroke-width="4" opacity=".8"/></svg>`,
    /* Trajectoire : deux points et une fusée */
    trajectoire: () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      <path d="M24 4 V96 M44 4 V96 M64 4 V96 M84 4 V96 M4 24 H96 M4 44 H96 M4 64 H96 M4 84 H96" stroke="#d5dcf5" stroke-width="2"/>
      <path d="M8 88 L92 16" stroke="#ff7a1a" stroke-width="4" stroke-dasharray="7 5"/>
      <circle cx="24" cy="74" r="7" fill="#5b3df5" stroke="#fff" stroke-width="2"/><circle cx="64" cy="40" r="7" fill="#5b3df5" stroke="#fff" stroke-width="2"/>
      <path d="M78 28 l14 -14 l-4 18 z" fill="#ff7a1a" stroke="${O}" stroke-width="3"/></svg>`,
    /* Téléporteur : une machine x → f(x) */
    teleporteur: () => `<svg viewBox="0 0 100 100">${fond('#e7e4ff')}
      <rect x="30" y="24" width="40" height="54" rx="8" fill="#5b3df5" stroke="${O}" stroke-width="4"/>
      <text x="50" y="58" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#ffd84a">f</text>
      <circle cx="16" cy="51" r="9" fill="#9fe6ff" stroke="${O}" stroke-width="3"/><circle cx="84" cy="51" r="9" fill="#ffd84a" stroke="${O}" stroke-width="3"/>
      <path d="M25 51 h5 M70 51 h5" stroke="${O}" stroke-width="3"/></svg>`,
    /* Amarrage : la navette rejoint deux balises */
    amarrage: () => `<svg viewBox="0 0 100 100">${fond('#2b2470')}
      <path d="M10 82 L90 22" stroke="#ffd84a" stroke-width="4" stroke-dasharray="7 5"/>
      <rect x="20" y="62" width="16" height="16" rx="3" fill="#45d06b" stroke="#fff" stroke-width="2.5"/><rect x="62" y="31" width="16" height="16" rx="3" fill="#45d06b" stroke="#fff" stroke-width="2.5"/>
      <path d="M42 86 h16 M50 78 v16" stroke="#fff" stroke-width="4"/><path d="M78 14 h16 M86 6 v16" stroke="#fff" stroke-width="4"/></svg>`,
    /* Marché galactique : deux offres */
    marche: () => `<svg viewBox="0 0 100 100">${fond('#fff7e6')}
      <path d="M16 84 V14 M10 78 H92" stroke="${O}" stroke-width="3"/>
      <path d="M16 78 L88 20" stroke="#e5484d" stroke-width="4"/><path d="M16 54 L88 38" stroke="#1d6fa3" stroke-width="4"/>
      <circle cx="54" cy="47" r="6" fill="#ffd84a" stroke="${O}" stroke-width="2.5"/>
      <text x="80" y="16" font-family="Baloo 2" font-weight="800" font-size="16" fill="#e5484d">A</text><text x="84" y="56" font-family="Baloo 2" font-weight="800" font-size="16" fill="#1d6fa3">B</text></svg>`,
    /* Écran du décodeur : un tableau de valeurs capté par une antenne */
    decodeur: () => `<svg viewBox="0 0 100 100">${fond('#2b2470')}
      <path d="M50 30 L50 14 M40 10 q10 -8 20 0 M34 6 q16 -12 32 0" stroke="#9fe6ff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="12" y="34" width="76" height="46" rx="8" fill="#0f3b2e" stroke="#9fe6ff" stroke-width="3"/>
      <path d="M12 57 H88 M31 34 V80 M50 34 V80 M69 34 V80" stroke="#9fe6ff" stroke-width="2"/>
      <g font-family="Baloo 2" font-weight="800" font-size="13" text-anchor="middle" fill="#ffd84a"><text x="40" y="51">1</text><text x="59" y="51">2</text><text x="78" y="51">3</text>
      <text x="40" y="74">5</text><text x="59" y="74">7</text><text x="78" y="74">9</text></g>
      <text x="21" y="51" font-family="Baloo 2" font-weight="800" font-size="13" text-anchor="middle" fill="#fff">x</text><text x="21" y="73" font-family="Baloo 2" font-weight="800" font-size="10" text-anchor="middle" fill="#fff">f(x)</text></svg>`,
    /* Fusée à côté d'une jauge de carburant */
    carburant: () => `<svg viewBox="0 0 100 100">${fond('#e7e4ff')}
      <rect x="62" y="16" width="22" height="70" rx="8" fill="#fff" stroke="${O}" stroke-width="4"/><rect x="66" y="44" width="14" height="38" rx="4" fill="#2fb36b"/>
      <text x="73" y="38" font-family="Baloo 2" font-weight="800" font-size="13" text-anchor="middle" fill="${O}">%</text>
      <image href="${ART.img.fusee}" x="6" y="12" width="54" height="78"/></svg>`
  };

  /* Module de la station (pour le jeu de tri), avec sa plaque */
  ART.chest = label => `<div class="e-module" aria-hidden="true">
    <svg viewBox="0 0 200 120"><rect x="16" y="20" width="168" height="74" rx="22" fill="#8d86b8" stroke="${O}" stroke-width="5"/>
      <rect x="2" y="44" width="16" height="26" rx="4" fill="#5b3df5" stroke="${O}" stroke-width="4"/><rect x="182" y="44" width="16" height="26" rx="4" fill="#5b3df5" stroke="${O}" stroke-width="4"/>
      <path d="M100 20 V6 M86 6 h28" stroke="${O}" stroke-width="4"/>
      <path d="M40 104 l-10 12 M160 104 l10 12 M40 94 v10 M160 94 v10" stroke="${O}" stroke-width="4"/></svg>
    <span class="e-plaque">${label}</span></div>`;

  /* Décor du jeu de bulles : ciel étoilé et sol lunaire */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="url(#eSkyB)"/>
    <defs><linearGradient id="eSkyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f3d"/><stop offset="1" stop-color="#4b2c8a"/></linearGradient></defs>
    ${etoiles(70, 800, 420, 3)}
    <image href="${ART.img.planete}" x="40" y="40" width="110" height="96" opacity=".9"/>
    <path d="M0 440 Q 200 420 400 444 T 800 436 V500 H0 Z" fill="#8d86b8"/>
  </svg>`;

  /* Canon à oxygène (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-10" y="-11" width="62" height="22" rx="10" fill="#5b3df5" stroke="#fff" stroke-width="4"/>
      <rect x="44" y="-15" width="12" height="30" rx="4" fill="#ffd84a" stroke="#fff" stroke-width="3"/>
    </g>
    <circle r="20" fill="#ff7a1a" stroke="#fff" stroke-width="4"/>
    <circle r="7" fill="#fff"/>
  </svg>`;

  ART.credits = [
    { fichier: 'astronaute-fille.png', titre: 'Little Girl Astronaut', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/262194/little-girl-astronaut', licence: 'CC0 1.0 (domaine public)', usage: 'Mascotte : page du chapitre et écrans de fin' },
    { fichier: 'astronaute-garcon.png', titre: 'Little Boy Astronaut', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/262195/little-boy-astronaut', licence: 'CC0 1.0 (domaine public)', usage: 'Scène du chapitre, carte du carnet, téléporteur' },
    { fichier: 'fusee.png', titre: 'Toy rocket', auteur: 'nicubunu', site: 'Openclipart', url: 'https://openclipart.org/detail/21988/toy-rocket', licence: 'CC0 1.0 (domaine public)', usage: 'Fusée de la scène et des mini-jeux' },
    { fichier: 'fusee-lune.png', titre: 'A cartoon moon rocket', auteur: 'purzen', site: 'Openclipart', url: 'https://openclipart.org/detail/28806/a-cartoon-moon-rocket', licence: 'CC0 1.0 (domaine public)', usage: 'Carnet de cours' },
    { fichier: 'planete.png', titre: 'Yellow planet 1', auteur: 'ejmillan', site: 'Openclipart', url: 'https://openclipart.org/detail/240400/yellow-planet-2', licence: 'CC0 1.0 (domaine public)', usage: 'Décors de la scène, des bulles et de l’amarrage' },
    { fichier: 'soucoupe.png', titre: 'UFO in cartoon style', auteur: 'rg1024', site: 'Openclipart', url: 'https://openclipart.org/detail/20150/ufo-in-cartoon-style', licence: 'CC0 1.0 (domaine public)', usage: 'Marchand du marché galactique et astéroïdes du radar' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.espace = ART;
})(window.MJ);
