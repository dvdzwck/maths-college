/* Univers « La jungle des explorateurs » (CE1, période 1 : chapitres 1 à 5).
   Un univers par période : les cinq chapitres partagent ce fichier, le thème css/theme-jungle.css et img/jungle/.
   Zoé et Malo, les personnages des cours, y guident les élèves.
   ART.scene(chapitre) change les animaux selon le chapitre ; sans argument, elle montre la scène générale. */
(function (MJ) {
  const O = '#3b2a1a';
  const IMG = 'img/jungle/';
  const ART = { primaire: true };
  const img = nom => IMG + nom + '.svg';

  ART.img = { carnet: img('boussole'), guide: img('zoe-exploratrice') };
  ART.mascot = img('malo-explorateur');
  ART.mascotAlt = 'Malo, l’explorateur de la jungle';
  ART.image = img;

  const im = (nom, x, y, t, extra = '') => `<image href="${img(nom)}" x="${x}" y="${y}" width="${t}" height="${t}" ${extra}/>`;
  const txt = (x, y, t, taille = 18, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="${taille}" fill="${col}">${t}</text>`;

  /* Une grande feuille qui part du point (x, y) */
  const feuille = (x, y, angle, l, col, nervure) => `<g transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M0 0 C${l * .25} ${-l * .3} ${l * .75} ${-l * .28} ${l} 0 C${l * .75} ${l * .22} ${l * .25} ${l * .24} 0 0 Z" fill="${col}"/>
    <path d="M0 0 Q${l * .5} ${-l * .05} ${l * .94} 0 M${l * .25} ${-l * .02} l${l * .12} ${-l * .13} M${l * .45} ${-l * .03} l${l * .13} ${-l * .14} M${l * .3} 0 l${l * .13} ${l * .11} M${l * .52} 0 l${l * .13} ${l * .09}" stroke="${nervure}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const touffe = (x, y, l, col, nerv, angles) => angles.map(a => feuille(x, y, a, l, col, nerv)).join('');

  /* Les animaux et objets de chaque chapitre : [image, x, y, taille, classe] */
  const ACTEURS = {
    ch01: [['singe', 640, 60, 96, 'jg-balance'], ['banane', 720, 306, 50], ['banane', 758, 318, 50], ['banane', 738, 286, 50], ['coco', 560, 330, 46], ['coco', 602, 340, 42]],
    ch02: [['perroquet', 650, 84, 92, 'jg-balance'], ['grenouille', 700, 296, 80, 'jg-saute'], ['coccinelle', 590, 330, 48]],
    ch03: [['elephant', 590, 206, 176, 'jg-respire'], ['perroquet', 660, 70, 70, 'jg-balance']],
    ch04: [['tigre', 580, 236, 140, 'jg-respire'], ['perroquet', 650, 76, 74, 'jg-balance'], ['sac', 760, 318, 62]],
    ch05: [['tente', 580, 220, 130], ['carte', 730, 312, 72], ['singe', 650, 60, 84, 'jg-balance']]
  };
  const GENERAL = [['singe', 640, 60, 90, 'jg-balance'], ['elephant', 580, 220, 150, 'jg-respire'], ['grenouille', 748, 314, 60, 'jg-saute']];

  ART.scene = chapitre => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="La jungle : Zoé et Malo, deux explorateurs, avancent entre les grandes feuilles et rencontrent des animaux">
    <defs>
      <radialGradient id="jgCiel" cx=".68" cy=".3" r=".75"><stop offset="0" stop-color="#fff3b8"/><stop offset=".35" stop-color="#b9e08a"/><stop offset="1" stop-color="#1c7a50"/></radialGradient>
      <linearGradient id="jgSol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fae3c"/><stop offset="1" stop-color="#3c7d2e"/></linearGradient>
      <linearGradient id="jgEau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe3e0"/><stop offset="1" stop-color="#2a9fb0"/></linearGradient>
    </defs>
    <rect width="1200" height="420" fill="url(#jgCiel)"/>
    <!-- arbres lointains, pâles -->
    <g fill="#8fc877"><path d="M470 0 h26 l10 300 h-46 z M905 0 h22 l12 300 h-46 z M1040 0 h30 l8 300 h-50 z"/><circle cx="480" cy="30" r="76"/><circle cx="910" cy="20" r="80"/><circle cx="1060" cy="34" r="90"/></g>
    ${im('volcan', 800, 130, 130, 'opacity=".55"')}
    <path d="M380 270 Q520 214 700 246 T1200 220 V420 H380 Z" fill="#7dbb55"/>
    <!-- troncs du milieu -->
    <g><path d="M0 0 h360 q-30 160 40 420 H0 Z" fill="#0f5a3e"/><path d="M288 0 h66 q-26 150 22 420 h-120 q46-220 32-420 z" fill="#5f4327"/><path d="M288 0 h22 q14 210 -26 420 h-28 q46-220 32-420 z" fill="#7a5733"/></g>
    <g><path d="M1060 0 h70 q-14 200 40 420 h-140 q40-200 30-420 z" fill="#6b4a2a"/><path d="M1060 0 h24 q8 210 -24 420 h-30 q40-200 30-420 z" fill="#8a6238"/></g>
    <!-- branche et lianes -->
    <path d="M1070 96 Q880 40 610 66 Q760 74 1070 132 Z" fill="#6b4a2a"/>
    <path d="M560 0 q-16 60 6 130 M590 0 q20 90 -6 180 M960 0 q-14 70 8 150" stroke="#2f7d3a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M300 340 Q640 270 1200 316 V420 H300 Z" fill="url(#jgSol)"/>
    <path d="M820 420 Q900 360 1010 340 Q1100 326 1200 330 V420 Z" fill="url(#jgEau)"/><path d="M930 384 q30-8 60 0 M1040 362 q34-8 66 0 M1000 404 q30-8 60 0" stroke="#e8fbfa" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${(ACTEURS[chapitre && chapitre.id] || GENERAL).map(([n, x, y, t, c]) => im(n, x, y, t, c ? `class="${c}"` : '')).join('')}
    <image href="${img('zoe-exploratrice')}" x="850" y="150" width="138" height="230"/>
    <image href="${img('malo-explorateur')}" x="968" y="160" width="134" height="223"/>
    <!-- premier plan : grandes feuilles sombres -->
    ${touffe(1200, 420, 190, '#14603f', '#2c8a5b', [-168, -146, -122])}
    ${touffe(430, 430, 130, '#1d7a4b', '#4aa872', [-150, -118, -84, -48])}
    ${touffe(1200, 0, 170, '#14603f', '#2c8a5b', [128, 156])}
    ${im('fleur', 462, 352, 46)}${im('papillon', 520, 176, 40, 'class="jg-vole"')}
  </svg>`;

  /* Icône du chapitre : un animal ou un objet différent à chaque fois */
  const ICONES = { ch01: 'banane', ch02: 'perroquet', ch03: 'elephant', ch04: 'tigre', ch05: 'carte' };
  ART.chapIcon = c => `<svg viewBox="0 0 100 100">${touffe(50, 94, 56, '#2c8a5b', '#8fd6a4', [-160, -118, -62, -20])}${im((c && ICONES[c.id]) || 'singe-tete', 18, 12, 64)}</svg>`;

  /* ----- Icônes des jeux ----- */
  const fond = (c, dedans) => `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="20" fill="${c}"/>${dedans}</svg>`;
  const case_ = (x, y, w, h, c, t, col = '#fff', ts = 20) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${O}" stroke-width="3"/>${t !== '' ? txt(x + w / 2, y + h / 2 + ts * .36, t, ts, col) : ''}`;
  const U = '#1969be', D = '#d75014', C = '#14823c';
  ART.icon = {
    'jg-appli': g => fond('#ffe9a8', `<path d="M24 14 h42 l14 14 v58 h-56 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 60, ((g && g.genre) || '').replace('Partie ', '') || '?', 30, D)}<path d="M34 74 h32" stroke="${U}" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 7"/>`),
    'jg-bananes': () => fond('#cdeec0', [0, 1, 2, 3, 4].map(i => im('banane', 10 + (i % 3) * 25, 14 + (i > 2 ? 26 : 0), 28)).join('') + `<rect x="10" y="68" width="80" height="22" rx="8" fill="#c98b4a" stroke="${O}" stroke-width="4"/>${txt(50, 86, '10', 20, '#fff')}`),
    'jg-echange': () => fond('#fff0c9', Array.from({ length: 10 }, (_, i) => `<rect x="${14 + (i % 2) * 14}" y="${18 + Math.floor(i / 2) * 13}" width="11" height="11" fill="${U}"/>`).join('') + `<path d="M46 50 h14 m-7 -7 l8 7 -8 7" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="72" y="16" width="13" height="68" rx="2" fill="${D}"/>`),
    'jg-coco': () => fond('#cfeef2', im('coco', 34, 12, 38) + `<path d="M8 58 h84 q-8 26 -28 26 h-28 q-20 0 -28 -26 z" fill="#a56a30" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`),
    'jg-lianes': () => fond('#cdeec0', `<path d="M50 3 q-10 20 0 34" stroke="#2f7d3a" stroke-width="6" fill="none"/>${im('singe', 26, 26, 46)}${case_(10, 72, 36, 20, C, '340', '#fff', 14)}${case_(54, 72, 36, 20, U, '304', '#fff', 14)}`),
    'jg-amis': () => fond('#fff0c9', `<ellipse cx="32" cy="50" rx="20" ry="26" fill="#fff" stroke="${O}" stroke-width="4"/><ellipse cx="70" cy="50" rx="20" ry="26" fill="#fff" stroke="${O}" stroke-width="4"/>${txt(32, 59, '7', 26, D)}${txt(70, 59, '3', 26, U)}`),
    'jg-mouches': () => fond('#cfeef2', im('grenouille', 12, 40, 50) + `<path d="M50 66 L76 28" stroke="#e5484d" stroke-width="6" stroke-linecap="round"/>${im('mouche', 62, 8, 32)}`),
    'jg-bonds': () => fond('#cfeef2', `<path d="M20 66 Q50 8 80 66" stroke="${D}" stroke-width="5" fill="none" stroke-dasharray="7 6"/><ellipse cx="20" cy="78" rx="15" ry="9" fill="#9aa39a" stroke="${O}" stroke-width="3"/><ellipse cx="80" cy="78" rx="15" ry="9" fill="#9aa39a" stroke="${O}" stroke-width="3"/>${im('grenouille', 34, 20, 32)}`),
    'jg-pyramide': () => fond('#ffe2c4', case_(36, 14, 28, 24, '#f2c078', '?', O, 16) + case_(21, 38, 28, 24, '#f2c078', '8', O, 16) + case_(51, 38, 28, 24, '#f2c078', '9', O, 16) + case_(7, 62, 28, 24, '#f2c078', '3', O, 16) + case_(36, 62, 28, 24, '#f2c078', '5', O, 16) + case_(65, 62, 28, 24, '#f2c078', '4', O, 16)),
    'jg-aligne': () => fond('#fff0c9', case_(12, 22, 25, 25, C, '1') + case_(37, 22, 25, 25, D, '3') + case_(62, 22, 25, 25, U, '4') + case_(37, 54, 25, 25, D, '5') + case_(62, 54, 25, 25, U, '2') + `<path d="M10 86 h80" stroke="${O}" stroke-width="5"/>`),
    'jg-temple': () => fond('#cfeef2', case_(12, 70, 76, 18, '#d9b36c', '') + case_(22, 52, 56, 18, '#e6c583', '') + case_(34, 34, 32, 18, '#d9b36c', '') + `<circle cx="50" cy="20" r="12" fill="#fff" stroke="#e5484d" stroke-width="4"/>${txt(50, 27, '1', 18, '#c3272c')}`),
    'jg-farceur': () => fond('#ffe2c4', im('singe-tete', 10, 10, 50) + `<circle cx="64" cy="60" r="20" fill="#dff3ff" fill-opacity=".8" stroke="${O}" stroke-width="5"/><path d="M78 75 l12 13" stroke="${O}" stroke-width="8" stroke-linecap="round"/>${txt(64, 69, '✗', 24, '#e5484d')}`),
    'jg-pluie': () => fond('#cfeef2', im('pluie', 24, 4, 50) + case_(12, 62, 24, 24, '#fff', '4', O) + `<circle cx="50" cy="74" r="13" fill="#7cc4ea" stroke="${O}" stroke-width="3"/>` + case_(64, 62, 24, 24, '#fff', '7', O)),
    'jg-dessin': () => fond('#fff0c9', case_(12, 24, 76, 24, '#ffdcdc', '40', '#b3261e', 18) + case_(12, 52, 32, 24, '#d5e6f7', '15', U, 18) + case_(44, 52, 44, 24, '#fbdccd', '?', D, 18)),
    'jg-schema': () => fond('#cdeec0', case_(12, 18, 76, 22, '#ffdcdc', '') + case_(12, 44, 36, 22, '#d5e6f7', '') + case_(48, 44, 40, 22, '#fbdccd', '') + `<g transform="rotate(-10 60 74)">${case_(42, 62, 36, 24, '#ffd84a', '27', O, 17)}</g>`),
    'jg-coffre': () => fond('#ffe2c4', im('mangue', 34, 8, 32) + `<rect x="14" y="48" width="72" height="40" rx="6" fill="#a56a30" stroke="${O}" stroke-width="4"/><path d="M14 62 h72" stroke="${O}" stroke-width="4"/><rect x="42" y="55" width="16" height="16" rx="3" fill="#ffd84a" stroke="${O}" stroke-width="3"/>`),
    'jg-pont': () => fond('#cfeef2', `<path d="M4 46 Q50 66 96 46" stroke="${O}" stroke-width="4" fill="none"/>${[14, 34, 54, 74].map((x, i) => `<rect x="${x}" y="${[52, 57, 57, 52][i]}" width="14" height="26" rx="2" fill="#c98b4a" stroke="${O}" stroke-width="3"/>`).join('')}${txt(32, 34, '+', 34, C)}${txt(68, 34, '−', 34, D)}`),
    'jg-camp': () => fond('#cdeec0', im('hutte', 8, 22, 52) + `<path d="M56 60 h34 M62 60 v24 M84 60 v24" stroke="#7a4f28" stroke-width="6"/>${im('grenouille', 60, 32, 26)}`),
    'jg-plan': () => fond('#e3f2c8', `<path d="M60 4 v92" stroke="#6cc6e0" stroke-width="16"/><path d="M8 58 h84" stroke="#d8b877" stroke-width="9"/><rect x="50" y="50" width="20" height="16" fill="#8a5a2b"/><rect x="14" y="20" width="26" height="18" fill="#f59f4a" stroke="${O}" stroke-width="3"/><path d="M27 20 v18" stroke="${O}" stroke-width="3"/><circle cx="82" cy="28" r="9" fill="#2f8a45" stroke="${O}" stroke-width="3"/><path d="M20 76 l12 12 M32 76 l-12 12" stroke="#e5484d" stroke-width="6" stroke-linecap="round"/>`),
    'jg-piste': () => fond('#cdeec0', `<path d="M8 36 h84 M8 64 h84 M36 8 v84 M64 8 v84" stroke="#7dbb55" stroke-width="3"/><path d="M22 80 V22 H70" stroke="${U}" stroke-width="6" fill="none" stroke-dasharray="9 7"/><path d="M68 10 l18 12 -18 12 z" fill="#e5484d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`),
    'jg-code': () => fond('#fff0c9', [['↑', U], ['↱', D], ['↑', U]].map(([s, c], i) => `<rect x="12" y="${12 + i * 26}" width="38" height="22" rx="6" fill="${c}"/>`).join('') + `<path d="M31 30 v-14 m-6 6 l6 -6 6 6 M25 57 v-9 h11 m-4 -4 l5 4 -5 4 M31 82 v-14 m-6 6 l6 -6 6 6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${im('hutte', 54, 34, 38)}`)
  };

  /* Images Twemoji (CC BY 4.0) : la mention de l'auteur est obligatoire. */
  ART.credits = [
    { fichier: 'zoe-exploratrice.svg, malo-explorateur.svg', titre: 'Zoé et Malo', auteur: 'Têtes : Twemoji ; corps, chapeau et sac : dessin original', site: 'Twemoji', url: 'https://github.com/jdecked/twemoji', licence: 'CC BY 4.0 pour les têtes', usage: 'Personnages de l’univers' },
    { fichier: 'singe.svg', titre: 'Animaux, fruits, plantes et objets de la jungle', auteur: 'Twitter, Inc. et contributeurs de Twemoji', site: 'Twemoji', url: 'https://github.com/jdecked/twemoji', licence: 'CC BY 4.0', usage: 'Scènes, icônes et mini-jeux de la jungle' },
    { fichier: 'sons/voix-*.mp3', vignette: 'zoe.svg', titre: 'Voix qui lit les consignes', auteur: 'Voix de synthèse Supertonic, de Supertone Inc.', site: 'Supertonic', url: 'https://github.com/supertone-inc/supertonic', licence: 'OpenRAIL-M (modèle)', usage: 'Lecture à voix haute' },
    { fichier: 'sons/effets-jungle.js', vignette: 'singe-tete.svg', titre: 'Marimba, kalimba et bloc de bois', auteur: 'Frank Wen (FluidR3 GM), fichiers préparés par Benjamin Gleitzman', site: 'midi-js-soundfonts', url: 'https://github.com/gleitz/midi-js-soundfonts', licence: 'CC BY 3.0', usage: 'Sons des jeux, arrangés pour le site' },
    { fichier: 'sons/ambiance-jungle.js', vignette: 'toucan.svg', titre: 'Oiseaux (enregistrement 156826)', auteur: 'kvgarlic, adapté par Porrumentzio', site: 'Freesound', url: 'https://freesound.org/people/kvgarlic/sounds/156826/', licence: 'CC0 1.0 (domaine public)', usage: 'Bruits de la jungle' },
    { fichier: 'sons/ambiance-jungle.js', vignette: 'pirogue.svg', titre: 'Ruisseau (enregistrement 333987)', auteur: 'gluckose', site: 'Freesound', url: 'https://freesound.org/people/gluckose/sounds/333987/', licence: 'CC0 1.0 (domaine public)', usage: 'Bruits de la jungle' }
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.jungle = ART;
})(window.MJ);
