/* Univers « Le château fort et les chevaliers » (CE1, période 3 : chapitres 12 à 17).
   Zoé et Malo y rencontrent Filou, le petit dragon des cours. Thème css/theme-chevaliers.css, images img/chevaliers/.
   Une image absente de img/chevaliers/ est cherchée dans img/jungle/ (Zoé, Malo, pièce, diamant…). */
(function (MJ) {
  const O = '#2b2a33';
  const CHATEAU = 'chateau couronne bouclier epees filou filou-dragon dragon arc pain cle porte equerre tarte cheval parchemin cible pomme flamme galette regle drapeau zoe-chevaliere malo-archer crayon brosse lit voiture fourmi cuillere bus livre fromage raisin miel jus arbre'.split(' ');
  const img = nom => `img/${CHATEAU.includes(nom) ? 'chevaliers' : 'jungle'}/${nom}.svg`;
  const ART = { primaire: true, image: img, tete: 'filou', prix: 'couronne', fin: ['Couronne gagnée !', 'Partie terminée !'] };
  ART.img = { carnet: img('chateau'), guide: img('filou-dragon') };
  ART.mascot = img('malo-archer');
  ART.mascotAlt = 'Malo au château';

  const im = (nom, x, y, t, extra = '') => `<image href="${img(nom)}" x="${x}" y="${y}" width="${t}" height="${t}" ${extra}/>`;
  const txt = (x, y, t, taille = 18, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="${taille}" fill="${col}">${t}</text>`;

  const creneaux = (x, y, l, n, c, h = 16) => { const p = l / (2 * n - 1); return Array.from({ length: n }, (_, i) => `<rect x="${x + 2 * i * p}" y="${y - h}" width="${p}" height="${h + 1}" fill="${c}"/>`).join(''); };
  const fanion = (x, y, c, classe = '') => `<path d="M${x} ${y} v-54" stroke="${O}" stroke-width="4"/><path class="cv-vent ${classe}" d="M${x + 2} ${y - 53} q16 -8 30 0 t30 0 l-10 12 10 12 q-16 8 -30 0 t-30 0 z" fill="${c}"/>`;
  const pierres = (x, y, l, h, c) => { let s = ''; for (let j = 0, k = 0; j < h; j += 26, k++) for (let i = (k % 2) * 34; i < l - 26; i += 78) s += `<path d="M${x + i + 8} ${y + j + 18} h22" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`; return s; };
  const tour = (x, y, l, h, toit) => `<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="#b4bccb"/><rect x="${x + l * .72}" y="${y}" width="${l * .28}" height="${h}" fill="#9aa3b5"/>${pierres(x, y + 22, l * .72, h - 40, '#a0a9ba')}<rect x="${x - 8}" y="${y - 6}" width="${l + 16}" height="20" fill="#c9d0dc"/>${creneaux(x - 8, y - 6, l + 16, 4, '#c9d0dc')}${toit ? `<path d="M${x - 14} ${y - 20} L${x + l / 2} ${y - 104} L${x + l + 14} ${y - 20} Z" fill="${toit}"/><path d="M${x + l / 2} ${y - 104} L${x + l + 14} ${y - 20} H${x + l * .62} Z" fill="#00000022"/>` : ''}<path d="M${x + l / 2 - 10} ${y + 74} v-20 a10 10 0 0 1 20 0 v20 z" fill="#3a4256"/>`;

  /* Devant le château : [image, x, y, taille, classe] */
  const ACTEURS = {
    ch12: [['parchemin', 508, 322, 62], ['flamme', 652, 176, 34, 'jg-respire'], ['flamme', 830, 176, 34, 'jg-respire'], ['pain', 594, 340, 50]],
    ch13: [['cible', 500, 300, 84], ['arc', 600, 322, 62], ['pomme', 672, 350, 36], ['pomme', 706, 356, 36]],
    ch14: [['equerre', 504, 312, 76], ['regle', 594, 318, 70], ['bouclier', 660, 180, 38], ['bouclier', 822, 180, 38]],
    ch15: [['tarte', 506, 316, 72], ['galette', 596, 326, 60], ['couronne', 676, 344, 44]],
    ch16: [['regle', 500, 306, 82], ['crayon', 594, 324, 60], ['cle', 664, 344, 44]],
    ch17: [['fromage', 500, 320, 64], ['pain', 572, 330, 58], ['raisin', 636, 334, 54], ['miel', 696, 340, 50]]
  };
  const GENERAL = [['cheval', 504, 290, 104, 'jg-respire'], ['bouclier', 640, 336, 52], ['couronne', 704, 344, 44]];

  ART.scene = chapitre => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un château fort : Zoé en chevalière, Malo en archer et le petit dragon Filou devant le pont-levis">
    <defs><linearGradient id="cfCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6db7e8"/><stop offset=".75" stop-color="#d8f0fb"/></linearGradient>
      <linearGradient id="cfOmbre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3350"/><stop offset=".7" stop-color="#2a3350" stop-opacity=".9"/><stop offset="1" stop-color="#2a3350" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#cfCiel)"/><circle cx="1120" cy="60" r="34" fill="#ffe27a"/>
    <g fill="#fff" opacity=".9"><g class="cv-nuage"><ellipse cx="560" cy="62" rx="46" ry="15"/><ellipse cx="586" cy="50" rx="28" ry="17"/></g><g class="cv-nuage lent"><ellipse cx="1000" cy="96" rx="52" ry="15"/><ellipse cx="976" cy="84" rx="28" ry="17"/></g></g>
    <path d="M300 300 Q480 200 660 270 T1000 240 T1200 260 V420 H300 Z" fill="#9ccf7a"/>
    ${fanion(558, 84, '#c62f2f')}${fanion(958, 84, '#c62f2f')}${fanion(752, 62, '#ffd84a', 'lent')}
    ${tour(700, 82, 104, 230)}
    <rect x="580" y="176" width="350" height="150" fill="#c3cad7"/>${creneaux(580, 176, 350, 9, '#c3cad7')}${pierres(600, 190, 330, 120, '#aeb6c6')}
    ${tour(516, 172, 84, 166, '#c8553d')}${tour(916, 172, 84, 166, '#c8553d')}
    <path d="M700 330 v-74 a54 54 0 0 1 108 0 v74 z" fill="#4a3728"/><path d="M720 330 v-92 M740 330 v-108 M768 330 v-108 M788 330 v-92 M702 270 h104 M702 298 h104" stroke="#8d97a8" stroke-width="5"/>
    <path d="M280 338 Q640 308 1200 334 V420 H280 Z" fill="#6cb352"/><path d="M470 338 Q760 322 1080 338 L1110 362 Q760 342 440 362 Z" fill="#5aa9cf"/>
    <path d="M698 326 h112 l22 46 h-156 z" fill="#a56a30"/><path d="M694 338 h120 M688 350 h132 M682 362 h144" stroke="#7a4a1e" stroke-width="3"/>
    ${(ACTEURS[chapitre && chapitre.id] || GENERAL).map(([n, x, y, t, c]) => im(n, x, y, t, c ? `class="${c}"` : '')).join('')}
    <image href="${img('zoe-chevaliere')}" x="838" y="158" width="140" height="234"/><image href="${img('malo-archer')}" x="950" y="166" width="134" height="224"/><image href="${img('filou-dragon')}" x="1062" y="222" width="132" height="170"/>
    <rect width="560" height="420" fill="url(#cfOmbre)"/>
  </svg>`;

  const ICONES = { ch12: 'parchemin', ch13: 'arc', ch14: 'equerre', ch15: 'tarte', ch16: 'regle', ch17: 'fromage' };
  ART.chapIcon = c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#dbe9f4"/><path d="M8 68 q42 -18 84 0 a46 46 0 0 1 -84 0 z" fill="#6cb352"/>${im((c && ICONES[c.id]) || 'chateau', 20, 17, 60)}</svg>`;

  /* ----- Icônes des jeux ----- */
  const fond = (c, dedans) => `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="20" fill="${c}"/>${dedans}</svg>`;
  const boite = (x, y, w, h, c, t, col = '#fff', ts = 20) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${O}" stroke-width="3"/>${t !== '' ? txt(x + w / 2, y + h / 2 + ts * .36, t, ts, col) : ''}`;
  const U = '#1969be', C = '#14823c', R = '#c62f2f', BLEU = '#d5e6f7', ROSE = '#ffe0dc', JAUNE = '#fff0c2', VERT = '#d6efdc';
  const croix = (x, y, c = O) => `<path d="M${x - 6} ${y - 6} l12 12 M${x - 6} ${y + 6} l12 -12" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
  const parts = (n, k, r = 34, cx = 50, cy = 50, c = '#ef8a4a') => Array.from({ length: n }, (_, i) => { const p = t => `${cx + r * Math.sin(t * 2 * Math.PI)} ${cy - r * Math.cos(t * 2 * Math.PI)}`; return `<path d="M${cx} ${cy} L${p(i / n)} A${r} ${r} 0 0 1 ${p((i + 1) / n)} Z" fill="${i < k ? c : '#fff'}" stroke="${O}" stroke-width="3"/>`; }).join('');
  ART.icon = {
    'jg-appli': g => fond(JAUNE, `<path d="M24 14 h42 l14 14 v58 h-56 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 60, ((g && g.genre) || '').replace('Partie ', '') || '?', 30, R)}<path d="M34 74 h32" stroke="${U}" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 7"/>`),
    'cv-pont': () => fond(BLEU, `<path d="M52 86 V26 h8 v8 h9 v-8 h8 v8 h9 v-8 h8 v60 z" fill="#b9c0cc" stroke="${O}" stroke-width="3"/><path d="M62 78 v-20 a10 10 0 0 1 20 0 v20 z" fill="#4a3728"/><path d="M58 78 L16 46" stroke="#a56a30" stroke-width="9" stroke-linecap="round"/><path d="M58 40 L20 48" stroke="${O}" stroke-width="3"/><path d="M4 86 h92" stroke="${C}" stroke-width="8"/>`),
    'cv-torches': () => fond(ROSE, im('flamme', 10, 8, 34) + im('flamme', 56, 8, 34) + `<path d="M27 44 v18 M73 44 v18" stroke="#7a4a2a" stroke-width="9" stroke-linecap="round"/>${txt(27, 90, '2', 26, U)}${txt(50, 90, '−', 26)}${txt(73, 90, '7', 26, U)}`),
    'cv-verifie': () => fond(VERT, im('filou', 4, 22, 52) + boite(56, 18, 38, 28, '#fff', '?', R, 24) + `<path d="M60 70 l10 11 20 -24" stroke="${C}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    'cv-brule': () => fond(JAUNE, im('parchemin', 8, 10, 70) + im('flamme', 52, 48, 42)),
    'cv-escalier': () => fond(BLEU, `<path d="M8 88 h16 v-14 h16 v-14 h16 v-14 h16 v-14 h20 v56 z" fill="#b9c0cc" stroke="${O}" stroke-width="3"/><path d="M16 62 Q36 14 76 24" stroke="${R}" stroke-width="5" fill="none"/>${txt(36, 26, '+9', 24, R)}`),
    'cv-arc': () => fond(VERT, im('cible', 34, 10, 56) + im('arc', 6, 44, 46)),
    'cv-chemin': () => fond(JAUNE, [[8, 68], [30, 50], [52, 62]].map(([x, y], i) => boite(x, y, 20, 18, ['#ffd84a', '#fff', '#fff'][i], '')).join('') + im('diamant', 66, 14, 30) + `<path d="M72 60 Q86 58 82 48" stroke="${R}" stroke-width="4" fill="none" stroke-dasharray="6 5"/>`),
    'cv-pommes': () => fond(ROSE, im('filou', 36, 6, 58) + im('pomme', 6, 54, 32) + im('pomme', 34, 62, 28)),
    'cv-alignes': () => fond(BLEU, `<path d="M6 78 L94 22" stroke="${R}" stroke-width="4" stroke-dasharray="8 6"/>${croix(18, 70)}${croix(40, 56)}` + im('bouclier', 58, 18, 32)),
    'cv-milieu': () => fond(JAUNE, `<path d="M12 64 H88" stroke="#7a4a2a" stroke-width="5"/>${croix(12, 64)}${croix(88, 64)}<path d="M28 72 l5 -16 M34 72 l5 -16 M62 72 l5 -16 M68 72 l5 -16" stroke="${R}" stroke-width="3"/>` + im('drapeau', 45, 20, 44)),
    'cv-equerre': () => fond(VERT, im('equerre', 22, 14, 62) + `<path d="M18 20 V84 H90" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/>`),
    'cv-tracer': () => fond(ROSE, `<path d="M22 70 L76 30" stroke="${U}" stroke-width="5"/>${croix(22, 70)}${croix(76, 30)}${txt(16, 56, 'A', 20)}${txt(84, 56, 'B', 20)}`),
    'cv-tarte': () => fond(JAUNE, parts(8, 3)),
    'cv-banniere': () => fond(BLEU, `<path d="M8 22 H92" stroke="#7a4a2a" stroke-width="6" stroke-linecap="round"/>` + [0, 1, 2, 3].map(i => `<path d="M${10 + i * 20} 24 h20 v40 l-10 12 -10 -12 z" fill="${i < 3 ? '#ffb03a' : '#fff'}" stroke="${O}" stroke-width="3"/>`).join('')),
    'cv-blasons': () => fond(VERT, `<path d="M8 22 h36 v28 q0 20 -18 28 q-18 -8 -18 -28 z M56 22 h36 v28 q0 20 -18 28 q-18 -8 -18 -28 z" fill="#fff" stroke="${O}" stroke-width="4"/>${txt(26, 44, '3', 20, '#cf4a10')}<path d="M18 49 h16" stroke="${O}" stroke-width="3"/>${txt(26, 66, '4', 20, U)}` + parts(4, 3, 14, 74, 46)),
    'cv-entier': () => fond(ROSE, parts(5, 5, 30, 40, 46) + txt(84, 56, '=1', 24, R)),
    'cv-regle': () => fond(JAUNE, `<path d="M20 34h46l14 9-14 9h-46z" fill="#ef8a4a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="58" width="80" height="24" fill="#ffe89a" stroke="#a87a00" stroke-width="3"/><path d="M20 58v12M35 58v8M50 58v12M65 58v8M80 58v12" stroke="${O}" stroke-width="3"/>`),
    'cv-corde': () => fond(BLEU, `<path d="M8 40h84" stroke="#d9a86a" stroke-width="14"/><path d="M14 35l8 10M30 35l8 10M46 35l8 10M62 35l8 10M78 35l8 10" stroke="#7a4a1e" stroke-width="3"/><path d="M56 16v44" stroke="${R}" stroke-width="4" stroke-dasharray="7 5"/><image href="img/noel/ciseaux.svg" x="38" y="54" width="36" height="36"/>`),
    'cv-unites': () => fond(ROSE, im('filou', 4, 34, 50) + boite(52, 12, 42, 24, '#fff', 'cm', U, 17) + boite(56, 40, 36, 24, '#fff', 'm', C, 17) + boite(52, 68, 42, 24, '#fff', 'km', R, 17)),
    'cv-parchemins': () => fond(VERT, im('parchemin', 2, 14, 50) + im('parchemin', 48, 34, 50) + txt(29, 45, '1 m', 14, R) + txt(75, 62, '100', 13, U) + txt(75, 76, 'cm', 13, U)),
    'cv-virgule': () => fond(JAUNE, boite(10, 28, 80, 44, '#fff', '2,05 €', R, 23)),
    'cv-etal': () => fond(VERT, im('raisin', 6, 48, 26) + im('pain', 34, 36, 30) + im('fromage', 64, 22, 32) + `<path d="M6 82h88" stroke="#7a4a2a" stroke-width="8" stroke-linecap="round"/>`),
    'cv-monnaie': () => fond(BLEU, `<circle cx="36" cy="40" r="23" fill="#f7cf55" stroke="${O}" stroke-width="4"/>${txt(36, 48, '2 €', 20)}<circle cx="68" cy="66" r="19" fill="#f5c542" stroke="${O}" stroke-width="4"/>${txt(68, 72, '50 c', 14)}`),
    'cv-coffre': () => fond(ROSE, `<path d="M14 48q0-26 26-26h20q26 0 26 26z" fill="#c9853f" stroke="${O}" stroke-width="4"/><rect x="14" y="48" width="72" height="34" fill="#a5662f" stroke="${O}" stroke-width="4"/><rect x="41" y="40" width="18" height="22" rx="4" fill="#ffd84a" stroke="${O}" stroke-width="3"/>${txt(50, 57, '?', 16, R)}`)
  };

  const TW = { auteur: 'Twitter, Inc. et contributeurs de Twemoji', site: 'Twemoji', url: 'https://github.com/jdecked/twemoji', licence: 'CC BY 4.0' };
  ART.credits = [
    { ...TW, fichier: 'zoe-chevaliere.svg, malo-archer.svg, filou-dragon.svg', titre: 'Zoé, Malo et le dragon Filou', auteur: 'Têtes : Twemoji ; vêtements et corps du dragon : dessin original', licence: 'CC BY 4.0 pour les têtes', usage: 'Personnages de l’univers' },
    { ...TW, fichier: 'bouclier.svg', titre: 'Objets et animaux du château', usage: 'Scènes, icônes et mini-jeux du château' },
    { fichier: 'sons/ambiance-chevaliers.js', vignette: 'drapeau.svg', titre: 'Vent (enregistrement 217506)', auteur: 'felix.blume', site: 'Freesound', url: 'https://freesound.org/people/felix.blume/sounds/217506/', licence: 'CC0 1.0 (domaine public)', usage: 'Ambiance du château' },
    { fichier: 'sons/ambiance-chevaliers.js', vignette: 'chateau.svg', titre: 'Oiseaux (enregistrement 156826)', auteur: 'kvgarlic, adapté par Porrumentzio', site: 'Freesound', url: 'https://freesound.org/people/kvgarlic/sounds/156826/', licence: 'CC0 1.0 (domaine public)', usage: 'Ambiance du château' },
    { fichier: 'sons/ambiance-chevaliers.js', vignette: 'couronne.svg', titre: 'Flûte à bec et harpe', auteur: 'Frank Wen (FluidR3 GM), fichiers préparés par Benjamin Gleitzman', site: 'midi-js-soundfonts', url: 'https://github.com/gleitz/midi-js-soundfonts', licence: 'CC BY 3.0', usage: 'Ambiance du château, mélodie écrite pour le site' }
  ];
  MJ.ART = MJ.ART || {};
  MJ.ART.chevaliers = ART;
})(window.MJ);
