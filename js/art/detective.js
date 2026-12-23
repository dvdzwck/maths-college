/* Univers « L’Enquête des nombres suspects » (5e · chapitre 12 Utiliser la divisibilité et les nombres premiers).
   Une vieille ville dans le brouillard, le soir : réverbères, pavés, bijouterie cambriolée. L'inspecteur Minuit, un chat noir à casquette,
   poursuit Rafle, le raton laveur chapardeur. Palette : lie-de-vin, laiton, vert bouteille, papier jauni. Contours brun très foncé.
   (Univers volontairement différent de l'agence d'espions de 3e : pas d'écrans, pas de codes secrets.) */
(function (MJ) {
  const O = '#2a1f1a';
  const ART = {};
  const IMG = 'img/detective/';
  ART.img = {
    minuit: IMG + 'minuit.png', raton: IMG + 'raton-course.png', ratonCoffre: IMG + 'raton-coffre.png', detective: IMG + 'detective.png',
    lampadaire: IMG + 'lampadaire.png', voiture: IMG + 'voiture.png', badge: IMG + 'badge.png', loupe: IMG + 'loupe.png', empreinte: IMG + 'empreinte.png',
    collier: IMG + 'collier.png', diamant: IMG + 'diamant.png', rubis: IMG + 'rubis.png', couronne: IMG + 'couronne.png', coffre: IMG + 'coffre.png'
  };
  ART.img.carnet = ART.img.loupe;
  ART.img.guide = ART.img.detective;
  ART.mascot = ART.img.minuit;
  ART.mascotAlt = 'L’inspecteur Minuit, un chat noir avec une casquette de détective, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  /* Façade : x, largeur, hauteur du toit, couleur, fenêtres allumées [ligne, colonne] */
  const maison = (x, w, y, c, allumees = []) => {
    const cols = Math.floor((w - 16) / 44), m = (w - cols * 44) / 2;
    let s = `<path d="M${x} 350 V${y} L${x + w / 2} ${y - 42} L${x + w} ${y} V350 Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    for (let l = 0; l < 3; l++) for (let k = 0; k < cols; k++) {
      const fy = y + 16 + l * 56; if (fy > 290) continue;
      s += `<rect x="${x + m + k * 44 + 9}" y="${fy}" width="26" height="34" rx="3" fill="${allumees.some(([a, b]) => a === l && b === k) ? '#ffd873' : '#3a4a4d'}" stroke="${O}" stroke-width="3"/>`;
    }
    return s;
  };

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une rue pavée dans le brouillard, le soir. L’inspecteur Minuit, un chat noir à casquette, suit la piste de Rafle le raton laveur, qui s’enfuit devant la bijouterie.">
    <defs><linearGradient id="dtCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f4d45"/><stop offset=".6" stop-color="#7a8f73"/><stop offset="1" stop-color="#e9b873"/></linearGradient>
    <radialGradient id="dtHalo"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs>
    <rect width="1200" height="420" fill="url(#dtCiel)"/>
    <circle cx="640" cy="62" r="34" fill="#fff1c9"/>
    ${maison(-20, 150, 210, '#6d4a3f', [[1, 1]])}${maison(122, 170, 236, '#835747', [[0, 0]])}${maison(286, 150, 200, '#5d5148', [[1, 1]])}${maison(430, 190, 176, '#7a4b45', [[0, 1], [2, 2]])}${maison(1040, 180, 150, '#5d5148', [[0, 1], [1, 0]])}
    <!-- la bijouterie -->
    <rect x="620" y="150" width="420" height="200" fill="#8c2f39" stroke="${O}" stroke-width="5"/>
    <rect x="640" y="164" width="380" height="44" rx="8" fill="#2a1f1a"/>${txt(830, 195, 'BIJOUTERIE', 30, '#f2c14e')}
    <rect x="650" y="220" width="210" height="112" fill="#ffe9a3" stroke="${O}" stroke-width="5"/>
    ${im('couronne', 662, 254, 84, 46)}${im('diamant', 766, 258, 46, 40)}<path d="M650 306 H860" stroke="${O}" stroke-width="5"/>
    <path d="M828 220 l14 26 l-16 8 l20 22 l-10 10 l24 12" fill="none" stroke="#fff" stroke-width="4"/>
    <rect x="890" y="226" width="96" height="124" fill="#1f4d45" stroke="${O}" stroke-width="5"/><circle cx="970" cy="292" r="6" fill="#f2c14e"/>
    <path d="M610 220 q18 26 36 0 q18 26 36 0 q18 26 36 0 q18 26 36 0 q18 26 36 0 q18 26 36 0 q18 26 36 0" fill="none" stroke="#f6ead2" stroke-width="0"/>
    <!-- la rue pavée -->
    <rect y="348" width="1200" height="72" fill="#5b5550" stroke="${O}" stroke-width="4"/>
    <g fill="none" stroke="#443e3a" stroke-width="3">${Array.from({ length: 25 }, (_, i) => `<path d="M${i * 50} 372 q25 -14 50 0"/><path d="M${i * 50 - 25} 396 q25 -14 50 0"/>`).join('')}</g>
    <circle cx="556" cy="150" r="120" fill="url(#dtHalo)"/><circle cx="1090" cy="150" r="120" fill="url(#dtHalo)"/>
    ${im('lampadaire', 530, 120, 52, 260)}${im('lampadaire', 1064, 120, 52, 260)}
    ${im('voiture', 60, 306, 170, 86)}
    ${im('minuit', 372, 216, 134, 182, 'dt-guette')}
    <g fill="#f2c14e" class="dt-traces">${[[640, 392], [690, 378], [740, 394], [790, 380], [840, 395]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(80)"><ellipse rx="7" ry="9"/><circle cx="-8" cy="-12" r="3.4"/><circle cx="0" cy="-15" r="3.4"/><circle cx="8" cy="-12" r="3.4"/></g>`).join('')}</g>
    ${im('raton', 816, 226, 178, 170, 'dt-fuite')}
    <g fill="#f6ead2" class="dt-brume"><ellipse cx="180" cy="352" rx="230" ry="20" opacity=".3"/><ellipse cx="720" cy="344" rx="260" ry="16" opacity=".22"/><ellipse cx="1120" cy="356" rx="190" ry="20" opacity=".3"/></g>
  </svg>`;

  /* Icône du chapitre : une loupe sur un nombre premier */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#1f4d45" stroke="${O}" stroke-width="4"/>
    <path d="M62 62 L84 84" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><circle cx="44" cy="44" r="29" fill="#fff8e6" stroke="#e0a526" stroke-width="7"/>${txt(44, 56, '13', 34, '#8c2f39')}</svg>`;

  const punaise = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#c9303f" stroke="${O}" stroke-width="2"/>`;
  const fiche = (x, y, w, hh, t, taille, col) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="3" fill="#fff8e6" stroke="${O}" stroke-width="3"/>${txt(x + w / 2, y + hh / 2 + taille * .38, t, taille, col)}`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M10 26 h30 l7 9 h43 v52 h-80 z" fill="#d9a45b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="20" y="42" width="60" height="36" rx="3" fill="#fff8e6" stroke="${O}" stroke-width="3"/>${txt(50, 70, num, 28, '#8c2f39')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 36 36)"><rect x="6" y="20" width="64" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 22 v28" stroke="${O}" stroke-width="3"/>${txt(22, 41, '5', 15)}${txt(54, 41, '2×2×3', 9.5, '#1f4d45')}</g>
      <g transform="rotate(8 62 72)"><rect x="30" y="56" width="64" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 58 v28" stroke="${O}" stroke-width="3"/>${txt(46, 78, '12', 16, '#8c2f39')}${txt(78, 77, '47', 15)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e8dcc0')}${[['9', '#8c2f39'], ['3', '#c98a1b'], ['✗', '#1f4d45']].map(([t, c], i) => `<path d="M${10 + i * 28} 54 h24 v34 h-24 z" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(22 + i * 28, 78, t, 18, '#fff')}`).join('')}${fiche(30, 14, 40, 26, '4+5', 15, '#8c2f39')}<path d="M50 42 v8" stroke="${O}" stroke-width="3" stroke-dasharray="3 3"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#5f7a6c')}<path d="M50 88 L14 20 H78 Z" fill="#ffe9a3" opacity=".6"/><circle cx="34" cy="32" r="16" fill="#eef7f2" stroke="${O}" stroke-width="3"/>${txt(34, 38, '17', 15)}<circle cx="70" cy="42" r="13" fill="#eef7f2" stroke="${O}" stroke-width="3"/>${txt(70, 47, '9', 14)}<rect x="42" y="70" width="16" height="22" rx="4" fill="#8c2f39" stroke="${O}" stroke-width="3"/></svg>`,
    'dt-filature': () => `<svg viewBox="0 0 100 100">${fond('#e9b873')}${[['21', '#1f4d45'], ['25', '#8c2f39']].map(([t, c], i) => `<path d="M${14 + i * 40} 66 V30 q16 -18 32 0 V66 Z" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(30 + i * 40, 46, t, 15, '#fff')}`).join('')}${im('raton', 42, 48, 48, 45)}</svg>`,
    'dt-coffrets': () => `<svg viewBox="0 0 100 100">${fond('#efe0bd')}${[[12, 16], [52, 16], [12, 50]].map(([x, y]) => `<rect x="${x}" y="${y}" width="36" height="28" rx="5" fill="#8c2f39" stroke="${O}" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x + 9 + (i % 3) * 9}" cy="${y + 9 + Math.floor(i / 3) * 10}" r="3.6" fill="#fff" stroke="${O}" stroke-width="1.5"/>`).join('')}`).join('')}<circle cx="62" cy="62" r="6" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="78" cy="68" r="6" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(50, 92, 'reste 2', 13)}</svg>`,
    'dt-portrait': () => `<svg viewBox="0 0 100 100">${fond('#1f4d45')}${[[12, 14, 0, 0], [54, 14, 3, 1], [12, 52, 5, 1], [54, 52, 1, 0]].map(([x, y, k, x2]) => `<g transform="translate(${x} ${y}) scale(.34)">${ART.visage(k)}</g>${x2 ? `<path d="M${x + 2} ${y + 2} l30 30 m0 -30 l-30 30" stroke="#ff5a5f" stroke-width="5" stroke-linecap="round"/>` : ''}`).join('')}</svg>`,
    'dt-plaques': () => `<svg viewBox="0 0 100 100">${fond('#c9d2cc')}<rect x="10" y="34" width="80" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><rect x="12" y="36" width="10" height="30" fill="#24559b"/>${txt(38, 61, '5', 28)}${txt(57, 61, '?', 28, '#c9303f')}${txt(76, 61, '2', 28)}</svg>`,
    'dt-tableau': () => `<svg viewBox="0 0 100 100">${fond('#c99a5b')}<path d="M50 24 L28 54 M50 24 L72 54 M72 54 L56 82 M72 54 L86 82" stroke="#c9303f" stroke-width="3"/>${fiche(36, 14, 28, 20, '30', 14, '#8c2f39')}${fiche(16, 46, 24, 20, '3', 14)}${fiche(60, 46, 24, 20, '10', 14, '#8c2f39')}${fiche(46, 74, 20, 18, '2', 13)}${fiche(74, 74, 20, 18, '5', 13)}${punaise(50, 14)}${punaise(28, 46)}${punaise(72, 46)}</svg>`
  };

  /* Les huit suspects du portrait-robot, dessinés dans un carré de 100 */
  const PEAU = ['#f3c9a0', '#8a5a3c', '#f7d9bb', '#c68a5b', '#e8b48a', '#6f452c', '#f3c9a0', '#b97a4e'];
  const CHEVEUX = ['#5a3420', '#221a18', '#d9a02e', '#221a18', '#b5482a', '#3a2a22', '#8d8d8d', '#6b2d4a'];
  ART.visage = k => {
    const p = PEAU[k], c = CHEVEUX[k], s = `stroke="${O}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
    const long = [2, 5, 7].includes(k);
    const derriere = long ? `<path d="M20 46 Q18 10 50 12 Q82 10 80 46 L84 82 H16 Z" fill="${c}" ${s}/>` : '';
    const devant = [
      `<path d="M24 40 Q26 14 50 16 Q74 14 76 40 Q62 26 50 30 Q38 26 24 40Z" fill="${c}" ${s}/>`,
      `<path d="M16 34 H84 L74 28 Q72 8 50 8 Q28 8 26 28 Z" fill="#8c2f39" ${s}/>`,
      `<path d="M23 42 Q30 16 50 18 Q70 16 77 42 Q60 24 23 42Z" fill="${c}" ${s}/>`,
      `<path d="M28 30 V4 H72 V30 M14 32 H86" fill="${O}" ${s}/><path d="M28 24 H72" stroke="#e0a526" stroke-width="5"/>`,
      `<path d="M22 40 L26 16 L36 24 L46 10 L56 24 L68 12 L78 40 Q50 24 22 40Z" fill="${c}" ${s}/>`,
      `<path d="M24 38 Q30 18 50 18 Q70 18 76 38 Q50 28 24 38Z" fill="${c}" ${s}/><circle cx="74" cy="22" r="8" fill="#f27aa5" ${s}/>`,
      `<path d="M24 44 Q16 34 24 28 M76 44 Q84 34 76 28" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,
      `<path d="M20 34 Q24 6 58 8 Q86 12 80 34 Q50 18 20 34Z" fill="#1f4d45" ${s}/>`
    ][k];
    const plus = [
      `<path d="M36 64 Q43 57 50 63 Q57 57 64 64 Q57 70 50 66 Q43 70 36 64Z" fill="${c}"/>`,
      `<g fill="#fff" fill-opacity=".6" ${s}><circle cx="39" cy="49" r="9"/><circle cx="61" cy="49" r="9"/></g><path d="M48 49 h4" ${s}/>`,
      '<circle cx="34" cy="60" r="4" fill="#ef9a8a"/><circle cx="66" cy="60" r="4" fill="#ef9a8a"/>',
      `<circle cx="61" cy="49" r="10" fill="#fff" fill-opacity=".5" ${s}/><path d="M71 52 L74 82" stroke="#e0a526" stroke-width="2.5"/>`,
      '<g fill="#b5673f"><circle cx="34" cy="58" r="1.8"/><circle cx="40" cy="61" r="1.8"/><circle cx="60" cy="61" r="1.8"/><circle cx="66" cy="58" r="1.8"/></g>',
      '', `<path d="M28 58 Q30 90 50 90 Q70 90 72 58 Q62 66 50 62 Q38 66 28 58Z" fill="${c}" ${s}/>`,
      `<path d="M26 46 H74 V52 Q66 58 58 52 H42 Q34 58 26 52 Z" fill="${O}"/>`
    ][k];
    return `${derriere}<path d="M14 100 Q16 84 50 84 Q84 84 86 100 Z" fill="${['#24559b', '#c98a1b', '#8c2f39', '#5b5550', '#1f4d45', '#7a4b9a', '#8c2f39', '#c98a1b'][k]}" ${s}/>
      <ellipse cx="50" cy="52" rx="27" ry="33" fill="${p}" ${s}/>${k === 7 ? '' : '<circle cx="39" cy="49" r="3.4" fill="#2a1f1a"/><circle cx="61" cy="49" r="3.4" fill="#2a1f1a"/>'}
      ${plus}<path d="M42 ${k === 6 ? 74 : 73} Q50 ${k === 1 ? 70 : 79} 58 ${k === 6 ? 74 : 73}" fill="none" ${s}/>${devant}`;
  };

  /* Boîte à preuves (pour le jeu de tri) */
  ART.chest = label => `<div class="dt-boite" aria-hidden="true"><svg viewBox="0 0 220 130"><path d="M16 40 H204 L194 124 H26 Z" fill="#c08a4a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M8 40 L30 12 H190 L212 40 Z" fill="#5b3a1e" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></svg><span class="dt-boite-nom">${label}</span></div>`;

  /* Décor des bulles : les toits dans le brouillard */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#6f8a7b"/><circle cx="690" cy="80" r="38" fill="#fff1c9"/>
    <g fill="#4d665b"><path d="M0 500 V300 L70 250 L140 300 V340 L210 290 L280 340 V280 L350 230 L420 280 V500 Z"/><path d="M420 500 V330 L500 280 L580 330 V290 L660 240 L740 290 V320 L800 290 V500 Z"/></g>
    <rect y="452" width="800" height="48" fill="#3e3a37"/>${im('lampadaire', 60, 216, 48, 246)}${im('lampadaire', 700, 216, 48, 246)}
    <g fill="#f6ead2" opacity=".25"><ellipse cx="220" cy="400" rx="260" ry="26"/><ellipse cx="620" cy="350" rx="240" ry="22"/></g></svg>`;

  /* La lampe torche (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><path d="M34 -15 L60 -30 V30 L34 15 Z" fill="#ffe9a3" opacity=".75"/><rect x="-30" y="-9" width="48" height="18" rx="5" fill="#8c2f39" stroke="${O}" stroke-width="4"/><path d="M16 -9 L36 -16 V16 L16 9 Z" fill="#e0a526" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('minuit.png', 'Black Cat (casquette et nœud papillon ajoutés)', 'libberry', '214639', 'Mascotte : l’inspecteur Minuit'),
    cr('raton-course.png', 'Cartoon Raccoon', 'GDJ', '267840', 'Rafle : scène du chapitre, la filature'),
    cr('raton-coffre.png', 'Raccoon opening box', 'Gerald_G', '8933', 'Les plaques effacées'),
    cr('detective.png', 'Detective', 'oksmith', '298985', 'Carte du carnet de cours, le portrait-robot'),
    cr('lampadaire.png', 'Vintage Street Lamp', 'GDJ', '221645', 'Scène du chapitre, bulles du brouillard, la filature'),
    cr('voiture.png', 'Police Car', 'Lazur', '257687', 'Scène du chapitre, les plaques effacées'),
    cr('badge.png', 'Detective or Police badge Remix', 'eady', '204523', 'Le portrait-robot'),
    cr('loupe.png', 'Magnifying glass', 'Anonymous', '24004', 'Carnet de cours, le tableau d’enquête'),
    cr('empreinte.png', 'Fingerprint', 'user_509713', '74581', 'Preuves du jeu de tri'),
    cr('collier.png', 'Pearl heart', 'J_Alves', '59899', 'Les perles retrouvées'),
    cr('diamant.png', 'blue diamond', 'chatard', '179430', 'Scène du chapitre, la filature'),
    cr('rubis.png', 'Ruby', 'mangueLinux', '150685', 'La filature'),
    cr('couronne.png', 'Crown', 'Anonymous', '23859', 'Scène du chapitre, la filature'),
    cr('coffre.png', 'Treasure Chest (#2)', 'oksmith', '299034', 'Les perles retrouvées')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.detective = ART;
})(window.MJ);
