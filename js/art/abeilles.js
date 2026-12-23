/* Univers « La ruche et les abeilles » (CE1, période 4 : chapitres 18 à 22).
   Zoé et Malo y rencontrent Lili, l'abeille des cours. Thème css/theme-abeilles.css, images img/abeilles/.
   Une image absente de img/abeilles/ est cherchée dans img/jungle/ (Zoé, Malo, diamant…). */
(function (MJ) {
  const O = '#2b2a33';
  const RUCHE = 'abeille lili miel tournesol marguerite rose hibiscus tulipe ours trefle chenille pain equerre arbre compas ruche zoe-apicultrice malo-apiculteur'.split(' ');
  const img = nom => `img/${RUCHE.includes(nom) ? 'abeilles' : 'jungle'}/${nom}.svg`;
  const ART = { primaire: true, image: img, tete: 'abeille', prix: 'miel', fin: ['Quel beau pot de miel !', 'Partie terminée !'] };
  ART.img = { carnet: img('ruche'), guide: img('lili') };
  ART.mascot = img('malo-apiculteur');
  ART.mascotAlt = 'Malo près de la ruche';

  const im = (nom, x, y, t, extra = '') => `<image href="${img(nom)}" x="${x}" y="${y}" width="${t}" height="${t}" ${extra}/>`;
  const txt = (x, y, t, taille = 18, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="${taille}" fill="${col}">${t}</text>`;
  const hexa = (x, y, r, c, trait = '#c98516', e = 3) => `<path d="M${[0, 1, 2, 3, 4, 5].map(i => `${(x + r * Math.cos(i * Math.PI / 3)).toFixed(1)} ${(y + r * Math.sin(i * Math.PI / 3)).toFixed(1)}`).join('L')}Z" fill="${c}" stroke="${trait}" stroke-width="${e}" stroke-linejoin="round"/>`;

  const GENERAL = [['miel', 604, 340, 54], ['tulipe', 676, 334, 56], ['trefle', 740, 356, 36]];
  /* Devant les ruches : [image, x, y, taille, classe] */
  const ACTEURS = {
    ch18: [['miel', 592, 336, 56], ['miel', 646, 344, 48], ['miel', 694, 350, 42], ['trefle', 746, 358, 34]],
    ch19: [['pain', 592, 336, 58], ['miel', 662, 332, 62], ['marguerite', 734, 350, 42]],
    ch20: [['compas', 590, 322, 72], ['equerre', 668, 326, 66], ['tulipe', 742, 342, 48]]
  };
  const vol = (x, y, t, c) => `<g class="${c}">${im('abeille', x, y, t)}</g>`;

  ART.scene = chapitre => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un jardin de fleurs : Zoé et Malo en tenue d’apiculture, des ruches et Lili l’abeille">
    <defs><linearGradient id="ruCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f2"/><stop offset=".8" stop-color="#fdf6d2"/></linearGradient>
      <linearGradient id="ruOmbre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b3b06"/><stop offset=".7" stop-color="#6b3b06" stop-opacity=".9"/><stop offset="1" stop-color="#6b3b06" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ruCiel)"/><circle cx="1110" cy="62" r="38" fill="#ffe27a"/>
    <g fill="#fff" opacity=".9"><g class="cv-nuage"><ellipse cx="640" cy="60" rx="46" ry="15"/><ellipse cx="664" cy="48" rx="28" ry="17"/></g><g class="cv-nuage lent"><ellipse cx="960" cy="84" rx="50" ry="14"/><ellipse cx="936" cy="73" rx="27" ry="16"/></g></g>
    <path d="M300 280Q520 190 740 250T1200 222V420H300Z" fill="#a9d77c"/><path d="M300 322Q640 262 1200 304V420H300Z" fill="#86c25c"/>
    ${im('arbre', 470, 116, 190)}${im('arbre', 1064, 130, 150)}
    ${[[486, 306], [540, 296], [1030, 300], [1150, 306]].map(([x, y], i) => im(['tournesol', 'marguerite', 'hibiscus', 'tournesol'][i], x, y, 44)).join('')}
    <image href="${img('ruche')}" x="592" y="186" width="136" height="148"/><image href="${img('ruche')}" x="716" y="206" width="116" height="126"/>
    <path d="M280 352Q640 326 1200 346V420H280Z" fill="#6cb352"/>
    ${(ACTEURS[chapitre && chapitre.id] || GENERAL).map(([n, x, y, t, c]) => im(n, x, y, t, c ? `class="${c}"` : '')).join('')}
    ${[[820, 372], [886, 384], [1130, 366], [1010, 386]].map(([x, y], i) => im(['marguerite', 'tulipe', 'rose', 'marguerite'][i], x, y - 22, 40)).join('')}
    <image href="${img('zoe-apicultrice')}" x="836" y="156" width="140" height="234"/><image href="${img('malo-apiculteur')}" x="962" y="164" width="134" height="224"/>
    ${vol(1070, 166, 78, 'jg-saute')}${vol(700, 150, 34, 'jg-vole')}${vol(596, 176, 28, 'ab-vole')}${vol(806, 120, 26, 'ab-vole lent')}
    <rect width="560" height="420" fill="url(#ruOmbre)"/>
  </svg>`;

  const ICONES = { ch18: 'miel', ch19: 'pain', ch20: 'compas' };
  ART.chapIcon = c => `<svg viewBox="0 0 100 100">${hexa(50, 50, 48, '#ffe9a6', '#e0a02a', 4)}${im((c && ICONES[c.id]) || 'ruche', 21, 20, 58)}</svg>`;

  /* ----- Icônes des jeux ----- */
  const fond = (c, dedans) => `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="20" fill="${c}"/>${dedans}</svg>`;
  const boite = (x, y, w, h, c, t, col = O, ts = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${O}" stroke-width="2.5"/>${t !== '' ? txt(x + w / 2, y + h / 2 + ts * .36, t, ts, col) : ''}`;
  const U = '#1969be', C = '#14823c', R = '#c62f2f', BLEU = '#d5e6f7', ROSE = '#ffe0dc', JAUNE = '#fff0c2', VERT = '#d6efdc';
  const parts = (n, k, r, cx, cy) => Array.from({ length: n }, (_, i) => { const p = t => `${cx + r * Math.sin(t * 2 * Math.PI)} ${cy - r * Math.cos(t * 2 * Math.PI)}`; return `<path d="M${cx} ${cy}L${p(i / n)}A${r} ${r} 0 0 1 ${p((i + 1) / n)}Z" fill="${i < k ? '#f2a516' : '#fff'}" stroke="${O}" stroke-width="3"/>`; }).join('');
  const bande = (y, n, k) => Array.from({ length: n }, (_, i) => `<rect x="${14 + i * 72 / n}" y="${y}" width="${72 / n}" height="22" fill="${i < k ? '#f2a516' : '#fff'}" stroke="${O}" stroke-width="2.5"/>`).join('');
  ART.icon = {
    'jg-appli': g => fond(JAUNE, `<path d="M24 14h42l14 14v58h-56z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 60, ((g && g.genre) || '').replace('Partie ', '') || '?', 30, R)}<path d="M34 74h32" stroke="${U}" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 7"/>`),
    'ab-fleurs': () => fond(BLEU, im('tournesol', 8, 36, 56) + im('abeille', 52, 8, 40)),
    'ab-rayon': () => fond(JAUNE, [['×', 7, 8], [7, 49, '?'], [8, 56, 64]].map((l, j) => l.map((t, i) => boite(14 + i * 24, 14 + j * 24, 24, 24, i && j ? (t === '?' ? '#ffd84a' : '#fff') : '#f7cf6a', t, t === '?' ? R : O, 15)).join('')).join('')),
    'ab-etageres': () => fond(VERT, [0, 1].map(j => [0, 1, 2].map(i => im('miel', 14 + i * 24, 14 + j * 38, 24)).join('') + `<path d="M10 ${41 + j * 38}h80" stroke="#7a4a2a" stroke-width="6" stroke-linecap="round"/>`).join('')),
    'ab-mystere': () => fond(ROSE, hexa(34, 34, 22, '#ffd84a') + hexa(67, 53, 22, '#fff') + hexa(34, 72, 22, '#ffd84a') + txt(67, 63, '?', 28, R)),
    'ab-tartines': () => fond(JAUNE, bande(22, 3, 1) + bande(56, 6, 1)),
    'ab-pots': () => fond(BLEU, im('miel', 6, 52, 26) + im('miel', 30, 38, 36) + im('miel', 60, 22, 36) + `<path d="M8 84h84" stroke="#7a4a2a" stroke-width="7" stroke-linecap="round"/>`),
    'ab-miel': () => fond(VERT, Array.from({ length: 5 }, (_, i) => `<rect x="28" y="${74 - i * 12}" width="44" height="12" fill="${i < 3 ? '#f2a516' : '#fff'}" stroke="${O}" stroke-width="2.5"/>`).join('') + `<rect x="24" y="14" width="52" height="12" rx="4" fill="#c98b4a" stroke="${O}" stroke-width="3"/>`),
    'ab-gateaux': () => fond(ROSE, parts(5, 3, 20, 28, 40) + parts(5, 2, 20, 72, 40) + txt(50, 86, '= 1', 24, R)),
    'ab-jardin': () => fond(VERT, `<rect x="12" y="14" width="30" height="30" fill="#ffd84a" stroke="${O}" stroke-width="4"/><path d="M58 44h30L73 14z" fill="#ffb3a7" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M12 86V56l34 30z" fill="#b9dcff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="73" cy="71" r="15" fill="#fff" stroke="${O}" stroke-width="4"/>`),
    'ab-parterres': () => fond(JAUNE, `<path d="M22 24V76H78" stroke="${R}" stroke-width="5" fill="none"/><path d="M22 24H78V76" stroke="${R}" stroke-width="4" fill="none" stroke-dasharray="7 6"/>${[[22, 24], [22, 76], [78, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#7a4a2a" stroke="${O}" stroke-width="2.5"/>`).join('')}<circle cx="78" cy="24" r="9" fill="#ffd84a" stroke="${O}" stroke-width="3"/>`),
    'ab-danse': () => fond(BLEU, `<circle cx="50" cy="54" r="32" fill="none" stroke="${U}" stroke-width="5" stroke-dasharray="9 6"/>${im('tournesol', 38, 42, 24)}${im('abeille', 60, 12, 28)}`),
    'ab-portrait': () => fond(ROSE, hexa(50, 50, 38, '#fff', O, 4) + txt(50, 66, '?', 46, R))
  };

  const TW = { auteur: 'Twitter, Inc. et contributeurs de Twemoji', site: 'Twemoji', url: 'https://github.com/jdecked/twemoji', licence: 'CC BY 4.0' };
  ART.credits = [
    { ...TW, fichier: 'zoe-apicultrice.svg, malo-apiculteur.svg, lili.svg', titre: 'Zoé, Malo et Lili l’abeille', auteur: 'Têtes, abeille et pot de miel : Twemoji ; tenues : dessin original', licence: 'CC BY 4.0 pour Twemoji', usage: 'Personnages de l’univers' },
    { ...TW, fichier: 'miel.svg', titre: 'Fleurs, animaux et objets de la ruche', usage: 'Scènes, icônes et mini-jeux de la ruche' },
    { fichier: 'sons/ambiance-abeilles.js', vignette: 'marguerite.svg', titre: 'Oiseaux (enregistrement 156826)', auteur: 'kvgarlic, adapté par Porrumentzio', site: 'Freesound', url: 'https://freesound.org/people/kvgarlic/sounds/156826/', licence: 'CC0 1.0 (domaine public)', usage: 'Ambiance de la ruche' },
    { fichier: 'sons/ambiance-abeilles.js', vignette: 'ruche.svg', titre: 'Guitare et kalimba', auteur: 'Frank Wen (FluidR3 GM), fichiers préparés par Benjamin Gleitzman', site: 'midi-js-soundfonts', url: 'https://github.com/gleitz/midi-js-soundfonts', licence: 'CC BY 3.0', usage: 'Ambiance de la ruche, mélodie écrite pour le site' }
  ];
  MJ.ART = MJ.ART || {};
  MJ.ART.abeilles = ART;
})(window.MJ);
