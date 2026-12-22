/* Univers « Le marché de Noël et les lutins » (CE1, période 2 : chapitres 6 à 11).
   Zoé et Malo y retrouvent Nino, le lutin des cours. Thème css/theme-noel.css, images img/noel/.
   Une image absente de img/noel/ est cherchée dans img/jungle/ (Zoé, Malo…). */
(function (MJ) {
  const O = '#2b2a33';
  const NOEL = 'sapin cadeau renne traineau biscuit bougie chaussettes botte bonbon sucette nounours etoile cloche flocon bonhomme maison tarte ruban chocolat tasse pomme locomotive ciseaux lettre boite cadenas ouvert cle gants zoe-hiver malo-hiver nino-lutin nino porte-monnaie'.split(' ');
  const img = nom => `img/${NOEL.includes(nom) ? 'noel' : 'jungle'}/${nom}.svg`;
  const ART = { primaire: true, image: img, tete: 'nino', prix: 'cadeau', fin: ['Cadeau gagné !', 'Partie terminée !'] };
  ART.img = { carnet: img('sapin'), guide: img('nino-lutin') };
  ART.mascot = img('malo-hiver');
  ART.mascotAlt = 'Malo au marché de Noël';

  const im = (nom, x, y, t, extra = '') => `<image href="${img(nom)}" x="${x}" y="${y}" width="${t}" height="${t}" ${extra}/>`;
  const txt = (x, y, t, taille = 18, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="${taille}" fill="${col}">${t}</text>`;

  /* Un chalet du marché : toit enneigé, auvent rayé et comptoir */
  const chalet = (x, y, l, mur, auvent) => {
    const n = 6, p = l / n;
    return `<g transform="translate(${x} ${y})"><rect x="6" y="0" width="${l - 12}" height="150" fill="${mur}"/><rect x="18" y="26" width="${l - 36}" height="66" fill="#ffdf8a"/>
      <path d="M-14 4 L${l / 2} -70 L${l + 14} 4 Z" fill="#7a4a2a"/><path d="M-20 6 L${l / 2} -78 L${l + 20} 6 Q${l + 4} 12 ${l - 8} -4 L${l / 2} -56 L8 -4 Q-4 14 -20 6 Z" fill="#fff"/>
      ${Array.from({ length: n }, (_, i) => `<path d="M${i * p} 12 h${p} v18 a${p / 2} ${p / 2} 0 0 1 ${-p} 0 z" fill="${i % 2 ? '#fff' : auvent}"/>`).join('')}
      <rect x="0" y="92" width="${l}" height="12" rx="4" fill="#5d3820"/><path d="M${l / 5} 104 v46 M${l / 2} 104 v46 M${l * .8} 104 v46" stroke="#00000022" stroke-width="4"/></g>`;
  };
  const guirlande = (x1, y1, x2, y2, creux, n) => {
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + creux, c = ['#ffd84a', '#ff6b5e', '#6fd38a', '#7cc4ff'];
    return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#1c2f4d" stroke-width="3" fill="none"/>` + Array.from({ length: n }, (_, i) => { const t = (i + .5) / n, u = 1 - t; return `<circle class="nl-lampe" style="animation-delay:-${i * .7}s" cx="${u * u * x1 + 2 * u * t * cx + t * t * x2}" cy="${u * u * y1 + 2 * u * t * cy + t * t * y2 + 6}" r="6" fill="${c[i % 4]}"/>`; }).join('');
  };

  /* Sur les comptoirs et dans la neige : [image, x, y, taille, classe] */
  const ACTEURS = {
    ch06: [['lettre', 500, 196, 44], ['boite', 560, 190, 50], ['locomotive', 712, 188, 52], ['cadeau', 770, 192, 48], ['etoile', 660, 330, 54, 'jg-saute']],
    ch07: [['cadeau', 500, 192, 48], ['cadeau', 566, 192, 48], ['bougie', 722, 190, 48], ['renne', 610, 270, 120, 'jg-respire'], ['traineau', 726, 306, 90]],
    ch08: [['biscuit', 498, 196, 42], ['biscuit', 544, 196, 42], ['biscuit', 590, 196, 42], ['chaussettes', 712, 192, 46], ['chaussettes', 770, 192, 46], ['bonhomme', 640, 278, 108, 'jg-respire']],
    ch09: [['bonbon', 500, 196, 42], ['bonbon', 550, 196, 42], ['sucette', 716, 190, 48], ['sucette', 766, 190, 48], ['botte', 640, 330, 58], ['botte', 704, 330, 58]],
    ch10: [['tarte', 506, 190, 54], ['tarte', 574, 190, 54], ['ruban', 720, 190, 48], ['ciseaux', 772, 194, 44], ['bonhomme', 650, 278, 108, 'jg-respire']],
    ch11: [['nounours', 500, 188, 50], ['bougie', 566, 190, 48], ['cloche', 716, 192, 46], ['sucette', 770, 190, 48], ['porte-monnaie', 640, 318, 74]]
  };
  const GENERAL = [['biscuit', 500, 196, 42], ['bougie', 556, 190, 48], ['nounours', 712, 190, 48], ['cadeau', 768, 192, 48], ['bonhomme', 650, 278, 108, 'jg-respire']];

  ART.scene = chapitre => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Le marché de Noël sous la neige : Zoé, Malo et le lutin Nino devant les chalets illuminés">
    <defs><linearGradient id="nlCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14284f"/><stop offset=".6" stop-color="#3f5f9c"/><stop offset="1" stop-color="#f0b98f"/></linearGradient>
      <linearGradient id="nlOmbre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#10264b"/><stop offset=".7" stop-color="#10264b" stop-opacity=".92"/><stop offset="1" stop-color="#10264b" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#nlCiel)"/>
    <circle cx="1090" cy="66" r="30" fill="#fff3c9"/><circle cx="1078" cy="58" r="27" fill="#1f3563"/>
    <path d="M340 260 L470 120 L600 250 L740 100 L900 250 L1040 130 L1200 250 V420 H340 Z" fill="#5d7db5"/><path d="M470 120 l-38 41 22 10 16 -14 20 12 20 -10 z M740 100 l-44 47 24 8 20 -14 22 14 24 -8 z M1040 130 l-34 28 18 10 16 -10 18 10 20 -12 z" fill="#eaf2fc"/>
    <path d="M300 300 Q700 236 1200 290 V420 H300 Z" fill="#dce9f7"/>
    ${im('sapin', 396, 130, 150)}${im('sapin', 1096, 150, 150)}
    ${chalet(480, 146, 170, '#a8623a', '#c62f2f')}${chalet(690, 146, 160, '#8d5433', '#1f7d42')}
    ${guirlande(440, 60, 690, 74, 60, 10)}${guirlande(690, 74, 960, 40, 66, 11)}${guirlande(960, 40, 1200, 90, 50, 9)}
    <path d="M280 352 Q640 296 1200 338 V420 H280 Z" fill="#fff"/><path d="M420 390 q60 -12 130 -4 M820 400 q80 -14 170 -4" stroke="#c8dbef" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${(ACTEURS[chapitre && chapitre.id] || GENERAL).map(([n, x, y, t, c]) => im(n, x, y, t, c ? `class="${c}"` : '')).join('')}
    <image href="${img('zoe-hiver')}" x="840" y="160" width="138" height="230"/><image href="${img('malo-hiver')}" x="944" y="166" width="134" height="224"/><image href="${img('nino-lutin')}" x="1064" y="216" width="108" height="180"/>
    <rect width="560" height="420" fill="url(#nlOmbre)"/>
    ${Array.from({ length: 34 }, (_, i) => `<circle class="nl-neige" style="animation-delay:-${(i * 1.7) % 9}s;animation-duration:${7 + i % 5}s" cx="${470 + (i * 211) % 730}" cy="${(i * 97) % 400}" r="${2 + i % 4}" fill="#fff" opacity=".85"/>`).join('')}
  </svg>`;

  const ICONES = { ch06: 'lettre', ch07: 'renne', ch08: 'biscuit', ch09: 'botte', ch10: 'tarte', ch11: 'porte-monnaie' };
  ART.chapIcon = c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#dfeaf6"/><path d="M8 68 q42 -18 84 0 a46 46 0 0 1 -84 0 z" fill="#fff"/>${im((c && ICONES[c.id]) || 'sapin', 19, 16, 62)}</svg>`;

  /* ----- Icônes des jeux ----- */
  const fond = (c, dedans) => `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="20" fill="${c}"/>${dedans}</svg>`;
  const boite = (x, y, w, h, c, t, col = '#fff', ts = 20) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${O}" stroke-width="3"/>${t !== '' ? txt(x + w / 2, y + h / 2 + ts * .36, t, ts, col) : ''}`;
  const U = '#1969be', D = '#cf4a10', C = '#14823c', R = '#c62f2f', BLEU = '#d5e6f7', ROSE = '#ffe0dc', JAUNE = '#fff0c2', VERT = '#d6efdc';
  const part = (a, b, c) => { const p = t => `${50 + 34 * Math.sin(t * 2 * Math.PI)} ${50 - 34 * Math.cos(t * 2 * Math.PI)}`; return `<path d="M50 50 L${p(a)} A34 34 0 0 1 ${p(b)} Z" fill="${c}" stroke="${O}" stroke-width="3"/>`; };
  const piece = (x, y, r, t, c = '#ffd84a') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="3"/>${t ? txt(x, y + r * .3, t, r * .85) : ''}`;
  ART.icon = {
    'jg-appli': g => fond(JAUNE, `<path d="M24 14 h42 l14 14 v58 h-56 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 60, ((g && g.genre) || '').replace('Partie ', '') || '?', 30, R)}<path d="M34 74 h32" stroke="${U}" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 7"/>`),
    'nl-lettre': () => fond(BLEU, im('boite', 40, 32, 54) + im('lettre', 6, 10, 46)),
    'nl-cartons': () => fond(JAUNE, boite(10, 22, 80, 26, C, '600') + boite(37, 48, 53, 26, D, '30') + boite(63, 68, 27, 24, U, '5')),
    'nl-train': () => fond(VERT, im('locomotive', 4, 30, 42) + boite(48, 42, 22, 24, R, '9', '#fff', 16) + boite(73, 42, 22, 24, '#fff', '?', O, 16) + `<path d="M4 76 h92" stroke="${O}" stroke-width="4"/>`),
    'nl-cadenas': () => fond(ROSE, im('cadenas', 27, 6, 46) + boite(14, 58, 24, 28, '#fff', '4', C) + boite(38, 58, 24, 28, '#fff', '0', D) + boite(62, 58, 24, 28, '#fff', '7', U)),
    'nl-balance': () => fond(BLEU, im('renne', 28, 8, 44) + boite(6, 60, 34, 26, '#fff', '89', O, 17) + boite(60, 60, 34, 26, '#fff', '98', O, 17) + txt(50, 82, '&lt;', 26, R)),
    'nl-ranger': () => fond(JAUNE, [0, 1, 2].map(i => im('cadeau', 8 + i * 27, 44 - i * 14, 30)).join('') + `<path d="M10 88 h70 m-10 -8 l12 8 -12 8" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    'nl-maisons': () => fond(BLEU, im('maison', 26, 14, 48) + boite(4, 66, 34, 22, D, '240', '#fff', 14) + boite(62, 66, 34, 22, D, '250', '#fff', 14)),
    'nl-traineau': () => fond(VERT, im('traineau', 30, 16, 42) + `<path d="M6 68 h88 M14 60 v16 M32 60 v16 M50 60 v16 M68 60 v16 M86 60 v16" stroke="${O}" stroke-width="4"/>`),
    'nl-biscuits': () => fond(ROSE, `<rect x="10" y="20" width="80" height="60" rx="8" fill="#8f9bab" stroke="${O}" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5].map(i => im('biscuit', 15 + (i % 3) * 24, 26 + (i > 2 ? 25 : 0), 22)).join('')),
    'nl-guirlandes': () => fond(BLEU, `<path d="M4 20 Q50 50 96 20" stroke="${C}" stroke-width="5" fill="none"/>` + boite(6, 44, 42, 26, '#fff', '2+2', O, 15) + boite(52, 44, 42, 26, JAUNE, '2×2', R, 15)),
    'nl-chaussettes': () => fond(VERT, `<path d="M6 16 h88" stroke="${O}" stroke-width="4"/>${im('chaussettes', 22, 14, 56)}${txt(50, 92, '×2 ×5 ×10', 16, R)}`),
    'nl-plaque': () => fond(ROSE, `<rect x="10" y="24" width="80" height="62" rx="8" fill="#8f9bab" stroke="${O}" stroke-width="4"/>` + [0, 1, 2, 3].map(i => im('biscuit', 15 + (i % 3) * 24, 30 + (i > 2 ? 26 : 0), 22)).join('') + im('renne', 48, 42, 46)),
    'nl-machine': () => fond(JAUNE, `<rect x="28" y="28" width="44" height="42" rx="8" fill="${R}" stroke="${O}" stroke-width="4"/>${txt(50, 58, '×2', 22, '#fff')}${txt(14, 57, '7', 22)}${txt(85, 57, '14', 20)}<path d="M36 28 v-12 h10 v12 M34 76 h32" stroke="${O}" stroke-width="4" fill="none"/>`),
    'nl-moufles': () => fond(BLEU, im('gants', 20, 8, 60) + txt(32, 90, '8', 24, R) + txt(68, 90, '16', 24, U)),
    'nl-partage': () => fond(VERT, im('zoe', 8, 10, 36) + im('malo', 56, 10, 36) + [0, 1, 2, 3].map(i => `<circle cx="${[16, 34, 66, 84][i]}" cy="66" r="7" fill="${U}" stroke="${O}" stroke-width="3"/>`).join('') + `<path d="M50 14 v72" stroke="${O}" stroke-width="4" stroke-dasharray="8 7"/>`),
    'nl-sentier': () => fond(BLEU, [['2', 8, 62], ['8', 36, 50], ['7', 36, 78], ['4', 64, 38], ['5', 64, 66]].map(([t, x, y]) => `<circle cx="${x + 13}" cy="${y}" r="13" fill="${+t % 2 ? '#fff' : '#ffd84a'}" stroke="${O}" stroke-width="3"/>${txt(x + 13, y + 6, t, 16)}`).join('') + im('sapin', 66, 4, 26)),
    'nl-gateau': () => fond(ROSE, part(0, .25, '#ef8a4a') + part(.25, .5, '#fff') + part(.5, .75, '#fff') + part(.75, 1, '#fff')),
    'nl-ruban': () => fond(JAUNE, `<rect x="8" y="52" width="84" height="24" fill="${R}" stroke="${O}" stroke-width="3"/><path d="M36 46 v36 M64 46 v36" stroke="${O}" stroke-width="4" stroke-dasharray="6 5"/>${im('ciseaux', 46, 8, 36)}`),
    'nl-vitrail': () => fond(BLEU, [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${14 + (i % 4) * 18}" y="${30 + (i > 3 ? 20 : 0)}" width="18" height="20" fill="${[1, 6].includes(i) ? '#ffb03a' : '#fff'}" stroke="${O}" stroke-width="3"/>`).join('')),
    'nl-etiquette': () => fond(VERT, `<path d="M20 12 h46 l18 18 v58 h-64 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 45, '1', 26, R)}<path d="M36 53 h28" stroke="${O}" stroke-width="5"/>${txt(50, 80, '6', 26, U)}`),
    'nl-tirelire': () => fond(ROSE, im('porte-monnaie', 22, 4, 56) + piece(24, 74, 15, '2 €') + piece(52, 78, 13, '1 €') + piece(78, 76, 11, '20', '#f0b429')),
    'nl-comptoir': () => fond(BLEU, im('nounours', 6, 10, 44) + `<rect x="44" y="34" width="50" height="26" rx="4" fill="#ffd9a0" stroke="${O}" stroke-width="3"/>${txt(69, 53, '10 €', 16)}<rect x="6" y="66" width="88" height="22" rx="4" fill="#a56a30" stroke="${O}" stroke-width="3"/>` + piece(30, 66, 11, '') + piece(56, 66, 11, '')),
    'nl-euro': () => fond(JAUNE, piece(50, 40, 28, '1 €') + txt(50, 90, '= 100 c', 20, R)),
    'nl-bourses': () => fond(VERT, im('zoe', 6, 8, 38) + im('malo', 56, 8, 38) + piece(25, 70, 17, '2 €') + [60, 74, 88].map(x => piece(x, 72, 9, '', '#d98a5a')).join('') + txt(47, 80, '&gt;', 24, R))
  };

  const TW = { auteur: 'Twitter, Inc. et contributeurs de Twemoji', site: 'Twemoji', url: 'https://github.com/jdecked/twemoji', licence: 'CC BY 4.0' };
  ART.credits = [
    { ...TW, fichier: 'zoe-hiver.svg, malo-hiver.svg, nino-lutin.svg', titre: 'Zoé, Malo et le lutin Nino', auteur: 'Têtes de Zoé et de Malo : Twemoji ; vêtements et Nino : dessin original', licence: 'CC BY 4.0 pour les têtes', usage: 'Personnages de l’univers' },
    { ...TW, fichier: 'sapin.svg', titre: 'Objets et animaux du marché de Noël', usage: 'Scènes, icônes et mini-jeux de Noël' },
    { fichier: 'sons/ambiance-noel.js', vignette: 'bougie.svg', titre: 'Feu de bois', auteur: 'ezwa', site: 'SoundBible', url: 'https://soundbible.com/', licence: 'Domaine public', usage: 'Ambiance de Noël' },
    { fichier: 'sons/ambiance-noel.js', vignette: 'flocon.svg', titre: 'Vent (enregistrement 217506)', auteur: 'felix.blume', site: 'Freesound', url: 'https://freesound.org/people/felix.blume/sounds/217506/', licence: 'CC0 1.0 (domaine public)', usage: 'Ambiance de Noël' },
    { fichier: 'sons/ambiance-noel.js', vignette: 'cloche.svg', titre: 'Boîte à musique', auteur: 'Frank Wen (FluidR3 GM), fichiers préparés par Benjamin Gleitzman', site: 'midi-js-soundfonts', url: 'https://github.com/gleitz/midi-js-soundfonts', licence: 'CC BY 3.0', usage: 'Ambiance de Noël, mélodie écrite pour le site' }
  ];
  MJ.ART = MJ.ART || {};
  MJ.ART.noel = ART;
})(window.MJ);
