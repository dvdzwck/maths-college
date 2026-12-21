/* Univers « L’Agence des codes secrets » (3e · chapitre 1 Arithmétique et nombres premiers).
   Le quartier général d'une agence d'espions, la nuit : écrans de contrôle, coffre-fort, cadenas à code,
   parabole et satellite. Les nombres premiers sont les « briques » des codes secrets (méthode RSA de l'accroche).
   Palette : bleu nuit, turquoise des écrans, jaune des lampes, rose des alarmes. Contours bleu très foncé épais. */
(function (MJ) {
  const O = '#1d2440'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/agents/. */
  const IMG = 'img/agents/';
  ART.img = {
    pingouin: IMG + 'pingouin.png',
    detectiveEnfant: IMG + 'detective-enfant.png',
    detective: IMG + 'detective.png',
    hibou: IMG + 'hibou-ordi.png',
    coffre: IMG + 'coffre.png',
    cadenas: IMG + 'cadenas.png',
    cadenasCode: IMG + 'cadenas-code.png',
    jumelles: IMG + 'jumelles.png',
    talkie: IMG + 'talkie.png',
    parabole: IMG + 'parabole.png',
    satellite: IMG + 'satellite.png',
    empreinte: IMG + 'empreinte.png',
    oeil: IMG + 'oeil-serrure.png',
    ordi: IMG + 'ordi.png',
    mallette: IMG + 'mallette.png',
    loupe: IMG + 'loupe.png'
  };
  ART.img.carnet = ART.img.hibou;            // image du carnet de cours
  ART.img.guide = ART.img.detectiveEnfant;   // image à droite de la carte du carnet
  ART.mascot = ART.img.pingouin;
  ART.mascotAlt = 'Le pingouin détective à la loupe, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Un écran de contrôle avec un texte vert */
  const ecran = (x, y, w, hh, t, taille = 22) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8" fill="#0f2b3a" stroke="${O}" stroke-width="4"/>
    <text x="${x + w / 2}" y="${y + hh / 2 + taille / 3}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="#5af2c6">${t}</text>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Le quartier général de l’agence, la nuit : un mur d’écrans affiche des nombres premiers, un coffre-fort, un cadenas à code, une parabole et un satellite">
    <defs>
      <linearGradient id="agNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2550"/><stop offset="1" stop-color="#3b4f8f"/></linearGradient>
      <radialGradient id="agLampe" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffd166" stop-opacity=".55"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#agNuit)"/>
    <g fill="#fff" class="ag-etoiles">${[[60, 40], [180, 90], [320, 30], [470, 70], [640, 24], [760, 80], [930, 40], [1110, 110], [1020, 20], [250, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>
    <image href="${ART.img.satellite}" x="880" y="18" width="150" height="110" class="ag-satellite"/>
    <!-- immeubles de la ville -->
    <g fill="#26326a" stroke="${O}" stroke-width="4">
      <rect x="0" y="150" width="110" height="200"/><rect x="100" y="110" width="80" height="240"/><rect x="1040" y="130" width="90" height="220"/><rect x="1120" y="170" width="80" height="180"/>
    </g>
    <g fill="#ffd166">${[[20, 170], [60, 200], [120, 130], [150, 190], [1060, 150], [1090, 210], [1140, 190], [1160, 240]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="20" rx="2"/>`).join('')}</g>
    <!-- le mur d'écrans -->
    <rect x="250" y="70" width="700" height="250" rx="20" fill="#2b3a67" stroke="${O}" stroke-width="5"/>
    ${ecran(280, 96, 200, 92, '2 · 3 · 5 · 7', 26)}
    ${ecran(500, 96, 200, 92, '221 = 13 × 17', 22)}
    ${ecran(720, 96, 200, 92, '360 = 2³ × 3² × 5', 19)}
    ${ecran(280, 206, 200, 92, '11 · 13 · 17', 26)}
    <rect x="500" y="206" width="200" height="92" rx="8" fill="#0f2b3a" stroke="${O}" stroke-width="4"/>
    <g class="ag-radar"><circle cx="600" cy="252" r="36" fill="none" stroke="#5af2c6" stroke-width="3"/><circle cx="600" cy="252" r="18" fill="none" stroke="#5af2c6" stroke-width="2"/><path d="M600 252 L636 252" stroke="#5af2c6" stroke-width="4" stroke-linecap="round" class="ag-balayage"/></g>
    ${ecran(720, 206, 200, 92, '84/126 = 2/3', 24)}
    <!-- sol et projecteur -->
    <rect x="0" y="330" width="1200" height="90" fill="#151d3f"/>
    <path d="M600 0 L420 420 H780 Z" fill="url(#agLampe)" class="ag-projecteur"/>
    <image href="${ART.img.coffre}" x="40" y="230" width="150" height="168"/>
    <image href="${ART.img.cadenasCode}" x="200" y="300" width="70" height="100" class="ag-cadenas"/>
    <image href="${ART.img.parabole}" x="1050" y="250" width="120" height="152"/>
    <image href="${ART.img.mallette}" x="880" y="320" width="90" height="90"/>
    <image href="${ART.img.talkie}" x="980" y="328" width="52" height="80"/>
  </svg>`;

  /* Icône du chapitre : un cadenas dont le code est 2 · 3 · 5 */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#2b3a67" stroke="${O}" stroke-width="4"/>
    <path d="M34 46 v-12 a16 16 0 0 1 32 0 v12" fill="none" stroke="#c9d1e8" stroke-width="8"/>
    <rect x="22" y="44" width="56" height="40" rx="8" fill="#ffd166" stroke="${O}" stroke-width="4"/>
    ${txt(50, 72, '2·3·5', 17)}
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un dossier « top secret » avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M10 24 h28 l6 8 h46 v56 h-80 z" fill="#f2c57c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="18" y="38" width="64" height="16" rx="3" fill="#ef476f" transform="rotate(-6 50 46)"/>
      ${txt(50, 51, 'SECRET', 12, '#fff').replace('<text', '<text transform="rotate(-6 50 46)"')}
      ${txt(50, 82, num, String(num).length > 2 ? 22 : 28)}
    </svg>`,
    /* Deux dominos : 2³ × 3 et 24 */
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>
        ${txt(20, 54, '24', 13, '#ef476f')}${txt(50, 54, '6×4', 10, '#1b7f79')}</g>
      <g transform="rotate(10 68 50)"><rect x="40" y="38" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M69 40 v26" stroke="${O}" stroke-width="3"/>
        ${txt(55, 58, '2³×3', 10, '#3b4f8f')}${txt(84, 58, '24', 13, '#ef476f')}</g>
    </svg>`,
    /* Tri : trois tiroirs de classeur */
    tri: () => `<svg viewBox="0 0 100 100">
      <rect x="20" y="8" width="60" height="86" rx="6" fill="#8d99c4" stroke="${O}" stroke-width="4"/>
      ${[0, 1, 2].map(i => `<rect x="27" y="${16 + i * 26}" width="46" height="20" rx="3" fill="${['#ffd166', '#5af2c6', '#ef9bb0'][i]}" stroke="${O}" stroke-width="3"/><rect x="42" y="${23 + i * 26}" width="16" height="5" rx="2" fill="${O}"/>`).join('')}
    </svg>`,
    /* Les bulles du laboratoire */
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#2b3a67')}
      <circle cx="34" cy="36" r="17" fill="#c9f7ea" stroke="${O}" stroke-width="3"/><circle cx="68" cy="30" r="14" fill="#c9f7ea" stroke="${O}" stroke-width="3"/>
      ${txt(34, 42, '17', 15)}${txt(68, 36, '91', 13)}
      <path d="M50 92 L50 68" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="66" r="6" fill="#ffd166" stroke="${O}" stroke-width="3"/></svg>`,
    /* Le scanner : une grille de nombres, les premiers en surbrillance */
    crible: () => `<svg viewBox="0 0 100 100">${fond('#0f2b3a')}
      ${[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n, i) => `<rect x="${14 + (i % 3) * 25}" y="${14 + Math.floor(i / 3) * 25}" width="22" height="22" rx="4" fill="${[2, 3, 5, 7].includes(n) ? '#5af2c6' : '#26445a'}"/>${txt(25 + (i % 3) * 25, 31 + Math.floor(i / 3) * 25, n, 14, [2, 3, 5, 7].includes(n) ? O : '#7fa3b5')}`).join('')}</svg>`,
    /* Les serrures du coffre : un coffre et des boutons 2, 3, 5, 9 */
    serrures: () => `<svg viewBox="0 0 100 100">
      <rect x="10" y="12" width="80" height="78" rx="8" fill="#9aa3b5" stroke="${O}" stroke-width="4"/>
      <rect x="18" y="20" width="64" height="62" rx="5" fill="#c7cdd9" stroke="${O}" stroke-width="3"/>
      ${[[2, 32, 36], [3, 68, 36], [5, 32, 66], [9, 68, 66]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${n === 5 ? '#ef476f' : '#5af2c6'}" stroke="${O}" stroke-width="3"/>${txt(x, y + 6, n, 15)}`).join('')}</svg>`,
    /* Le casseur de code : 60 se casse en 2 × 2 × 3 × 5 */
    casseur: () => `<svg viewBox="0 0 100 100">${fond('#fff4d6')}
      <path d="M50 30 L28 56 M50 30 L72 56 M28 56 L18 80 M28 56 L40 80" stroke="${O}" stroke-width="3"/>
      <circle cx="50" cy="24" r="14" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 30, '60', 14)}
      ${[[28, 58, '4', 0], [72, 58, '15', 0], [18, 82, '2', 1], [40, 82, '2', 1]].map(([x, y, t, p]) => `<circle cx="${x}" cy="${y}" r="10" fill="${p ? '#ffd166' : '#fff'}" stroke="${O}" stroke-width="3"/>${txt(x, y + 5, t, 12)}`).join('')}</svg>`,
    /* Les messages chiffrés : une fraction dont on barre les facteurs communs */
    messages: () => `<svg viewBox="0 0 100 100">${fond('#e8f0ff')}
      ${txt(50, 40, '2×3×7', 17)}<path d="M18 50 H82" stroke="${O}" stroke-width="4"/>${txt(50, 74, '2×3×5', 17)}
      <path d="M20 22 L36 44 M20 56 L36 78" stroke="#ef476f" stroke-width="4" stroke-linecap="round"/><path d="M44 22 L58 44 M44 56 L58 78" stroke="#ef476f" stroke-width="4" stroke-linecap="round"/></svg>`,
    /* Le rendez-vous des agents : deux talkies et une horloge */
    rendezvous: () => `<svg viewBox="0 0 100 100">${fond('#2b3a67')}
      <circle cx="50" cy="52" r="32" fill="#fff" stroke="${O}" stroke-width="4"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${50 + 26 * Math.sin(a)}" cy="${52 - 26 * Math.cos(a)}" r="2.5" fill="${O}"/>`; }).join('')}
      <path d="M50 52 L50 30 M50 52 L66 60" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="52" r="4" fill="#ef476f"/>
      ${txt(22, 22, '6', 15, '#ffd166')}${txt(80, 22, '8', 15, '#5af2c6')}</svg>`
  };

  /* Tiroir de classeur (pour le jeu de tri), avec son étiquette */
  ART.chest = label => `<div class="ag-tiroir" aria-hidden="true">
    <svg viewBox="0 0 200 120">
      <rect x="6" y="10" width="188" height="104" rx="10" fill="#8d99c4" stroke="${O}" stroke-width="5"/>
      <rect x="18" y="24" width="164" height="78" rx="6" fill="#c9d1e8" stroke="${O}" stroke-width="4"/>
      <rect x="78" y="78" width="44" height="12" rx="5" fill="${O}"/>
    </svg>
    <span class="ag-etiquette">${label}</span></div>`;

  /* Décor du jeu de bulles : le laboratoire de l'agence */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#1f2d5c"/>
    <g stroke="#2f4380" stroke-width="2">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 50} 0 V440"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${i * 50} H800"/>`).join('')}</g>
    <g fill="#5af2c6" opacity=".18" font-family="Baloo 2" font-weight="800" font-size="40">
      <text x="60" y="120">2</text><text x="200" y="300">3</text><text x="380" y="160">5</text><text x="560" y="320">7</text><text x="700" y="140">11</text><text x="120" y="380">13</text><text x="640" y="420">17</text>
    </g>
    <rect x="0" y="440" width="800" height="60" fill="#151d3f" stroke="${O}" stroke-width="4"/>
  </svg>`;

  /* Le projecteur de l'agence (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel">
      <rect x="-4" y="-11" width="50" height="22" rx="6" fill="#8d99c4" stroke="${O}" stroke-width="4"/>
      <rect x="40" y="-14" width="12" height="28" rx="4" fill="#ffd166" stroke="${O}" stroke-width="3"/>
    </g>
    <circle r="20" fill="#2b3a67" stroke="${O}" stroke-width="4"/>
    <circle r="7" fill="#5af2c6"/>
  </svg>`;

  const OC = 'Openclipart', CC0 = 'CC0 1.0 (domaine public)';
  ART.credits = [
    { fichier: 'pingouin.png', titre: 'Sleuth penguin', auteur: 'ginkgo', site: OC, url: 'https://openclipart.org/detail/221475/sleuth-penguin', licence: CC0, usage: 'Mascotte : page du chapitre et le scanner des nombres premiers' },
    { fichier: 'detective-enfant.png', titre: 'Kid detective (570722)', auteur: 'wuhon', site: OC, url: 'https://openclipart.org/detail/218295/570722', licence: CC0, usage: 'Carte du carnet de cours, le rendez-vous des agents' },
    { fichier: 'hibou-ordi.png', titre: 'Owl with notebook', auteur: 'elconomeno', site: OC, url: 'https://openclipart.org/detail/168877/owl-with-notebook', licence: CC0, usage: 'Carnet de cours, les messages chiffrés' },
    { fichier: 'detective.png', titre: 'Detective', auteur: 'Technopeasant', site: OC, url: 'https://openclipart.org/detail/221355/detective', licence: CC0, usage: 'Le rendez-vous des agents' },
    { fichier: 'coffre.png', titre: 'Simple strongbox', auteur: 'alexg', site: OC, url: 'https://openclipart.org/detail/162625/simple-strongbox', licence: CC0, usage: 'Scène du chapitre, les serrures du coffre' },
    { fichier: 'cadenas.png', titre: 'Combination Padlock', auteur: 'algotruneman', site: OC, url: 'https://openclipart.org/detail/345914/combination-padlock', licence: CC0, usage: 'Le casseur de code' },
    { fichier: 'cadenas-code.png', titre: 'Combination lock', auteur: 'jhnri4', site: OC, url: 'https://openclipart.org/detail/87589/combination-lock', licence: CC0, usage: 'Scène du chapitre' },
    { fichier: 'jumelles.png', titre: 'search icons (jumelles)', auteur: 'vectorsme', site: OC, url: 'https://openclipart.org/detail/181256/search-icons', licence: CC0, usage: 'Le scanner des nombres premiers' },
    { fichier: 'talkie.png', titre: 'walkie-talkie', auteur: 'netalloy', site: OC, url: 'https://openclipart.org/detail/105565/walkietalkie', licence: CC0, usage: 'Scène du chapitre, le rendez-vous des agents' },
    { fichier: 'parabole.png', titre: 'satellite dish zazou sh 02r', auteur: 'Anonymous', site: OC, url: 'https://openclipart.org/detail/120235/satellite-dish-zazou-sh-02r', licence: CC0, usage: 'Scène du chapitre' },
    { fichier: 'satellite.png', titre: 'satellite', auteur: 'j4p4n', site: OC, url: 'https://openclipart.org/detail/16813/satellite', licence: CC0, usage: 'Scène du chapitre, le rendez-vous des agents' },
    { fichier: 'empreinte.png', titre: 'fingerprint', auteur: 'j4p4n', site: OC, url: 'https://openclipart.org/detail/12759/fingerprint', licence: CC0, usage: 'Les serrures du coffre' },
    { fichier: 'oeil-serrure.png', titre: 'I spy with my little eye', auteur: 'rpm', site: OC, url: 'https://openclipart.org/detail/243867/i-spy-with-my-little-eye', licence: CC0, usage: 'Le scanner des nombres premiers' },
    { fichier: 'ordi.png', titre: 'Laptop Eye Contact', auteur: 'eus', site: OC, url: 'https://openclipart.org/detail/190382/laptop-eye-contact', licence: CC0, usage: 'Le casseur de code' },
    { fichier: 'mallette.png', titre: 'Briefcase Vector', auteur: 'irfanow', site: OC, url: 'https://openclipart.org/detail/178599/briefcase-vector', licence: CC0, usage: 'Scène du chapitre, le rendez-vous des agents' },
    { fichier: 'loupe.png', titre: 'Magnifying glass', auteur: 'gsagri04', site: OC, url: 'https://openclipart.org/detail/161965/magnifying-glass', licence: CC0, usage: 'Les messages chiffrés' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.agents = ART;
})(window.MJ);
