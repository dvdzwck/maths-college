/* Univers « Le Marché aux mille épices » (6e · chapitre 18 Proportionnalité et pourcentages).
   Un marché aux épices en plein soleil : étals sous des toiles rayées, montagnes de curry et de paprika, lanternes, tapis.
   Mascotte : Cumin, le chameau. Palette : terre cuite, safran, turquoise. Contours aubergine épais. */
(function (MJ) {
  const O = '#3a1730'; // couleur des contours (aubergine)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/epices/. */
  const IMG = 'img/epices/';
  ART.img = Object.fromEntries(['chameau', 'paprika', 'curry', 'cumin', 'cannelle', 'poivre', 'cardamome', 'safran', 'mortier', 'sac', 'lanterne', 'piment', 'palmier', 'theiere'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.mortier;       // image du carnet de cours
  ART.img.guide = ART.img.sac;            // image à droite de la carte du carnet
  ART.mascot = ART.img.chameau;
  ART.mascotAlt = 'Cumin le chameau, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh) => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"/>`;

  /* Toile rayée d'un étal : (x, y) est le milieu du haut, e l'échelle (1 → 200 de large) */
  const toile = (x, y, e = 1, c = '#b8432f') => `<g transform="translate(${x} ${y}) scale(${e})">${Array.from({ length: 6 }, (_, i) => `<path d="M${-84 + i * 28} 0H${-56 + i * 28}L${-66.7 + i * 33.3} 44a16.6 15 0 0 1 -33.3 0Z" fill="${i % 2 ? '#fff4d6' : c}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`).join('')}</g>`;
  ART.toile = toile;
  /* Un étal complet : (x, y) milieu de la base ; trois bacs d'épices */
  const etal = (x, y, e, c, epices, enseigne) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-88 0V-176M88 0V-176" stroke="${O}" stroke-width="12"/><path d="M-88 0V-176M88 0V-176" stroke="#c98d4e" stroke-width="6"/>
    ${epices.map((n, i) => img(n, -86 + i * 58, -98, 56, 34)).join('')}<path d="M-100 -68H100V-52H-100Z" fill="#e0a45c" stroke="${O}" stroke-width="4"/><path d="M-92 -52H92V0H-92Z" fill="#a8662f" stroke="${O}" stroke-width="4"/><path d="M-46 -52V0M0 -52V0M46 -52V0" stroke="${O}" stroke-width="2.5"/>
    ${toile(0, -182, 1.05, c)}${enseigne ? `<rect x="-40" y="-42" width="80" height="34" rx="7" fill="#fff4d6" stroke="${O}" stroke-width="3.5"/>${txt(0, -16, enseigne, 25)}` : ''}</g>`;
  const maison = (x, y, l, hh, c) => `<path d="M${x} ${y}V${y - hh}H${x + l}V${y}Z" fill="${c}" stroke="${O}" stroke-width="4"/><path d="M${x + l / 2 - 13} ${y - hh + 62}V${y - hh + 36}a13 14 0 0 1 26 0V${y - hh + 62}Z" fill="${O}"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un marché aux épices : trois étals sous des toiles rayées, des montagnes de curry, de paprika et de cumin, des lanternes, des palmiers et une étiquette moins 25 pour cent">
    <rect width="1200" height="420" fill="#ffe2a0"/><circle cx="700" cy="84" r="42" fill="#fff4d6" stroke="${O}" stroke-width="4"/>
    ${maison(420, 300, 120, 170, '#efb974')}${maison(540, 300, 96, 126, '#f6cf92')}${maison(780, 300, 110, 150, '#efb974')}${maison(886, 300, 130, 196, '#f6cf92')}${maison(1012, 300, 100, 140, '#efb974')}${maison(1110, 300, 100, 180, '#f6cf92')}
    <path d="M886 104a65 58 0 0 1 130 0Z" fill="#1f7a78" stroke="${O}" stroke-width="4"/><path d="M951 46V26" stroke="${O}" stroke-width="5"/>
    <path d="M0 298H1200V420H0Z" fill="#e9b46a" stroke="${O}" stroke-width="4"/><path d="M0 352Q300 336 600 354T1200 346V420H0Z" fill="#f3c987"/>
    ${img('palmier', 646, 132, 190, 172)}
    <path d="M430 60Q620 150 800 74T1190 62" fill="none" stroke="${O}" stroke-width="3"/>${img('lanterne', 558, 104, 42, 50)}${img('lanterne', 752, 90, 42, 50)}${img('lanterne', 1066, 88, 42, 50)}
    ${etal(562, 376, 1, '#b8432f', ['curry', 'paprika', 'cumin'], '50 %')}${etal(800, 376, 1, '#1f7a78', ['cannelle', 'cardamome', 'poivre'], '× 3')}
    ${img('sac', 910, 322, 62, 82)}${img('mortier', 676, 352, 62, 57)}${img('theiere', 980, 352, 70, 56)}
    <g transform="rotate(-6 988 290)"><rect x="930" y="262" width="116" height="52" rx="10" fill="#b8432f" stroke="${O}" stroke-width="4"/>${txt(988, 301, '−25 %', 34, '#ffe9ad')}</g>
  </svg>`;

  /* Un petit tapis de 4 × 4 carreaux, k colorés */
  const mini = (x, y, t, k) => `<rect x="${x - 4}" y="${y - 4}" width="${4 * t + 8}" height="${4 * t + 8}" rx="3" fill="#1f7a78" stroke="${O}" stroke-width="2.5"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${x + i % 4 * t}" y="${y + Math.floor(i / 4) * t}" width="${t}" height="${t}" fill="${i < k ? '#e2572b' : '#fff4d6'}" stroke="${O}" stroke-width="1.5"/>`).join('')}`;

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#ffe2a0" stroke="${O}" stroke-width="4"/>${toile(50, 10, .47, '#b8432f')}${img('chameau', 10, 34, 34, 54)}${img('curry', 44, 40, 46, 24)}${txt(66, 86, '25 %', 21)}</svg>`;

  const bulle = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f1fbe9" stroke="${O}" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} -${r * .4} ${r * .5} -${r * .4}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(x, y + taille * .36, t, taille)}`;
  /* Jarre en terre cuite : (x, y) milieu de la base, e l'échelle (1 → 100 de large) */
  const jarre = (x, y, e, t, c) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-22 -92H22V-80Q50 -66 50 -40Q50 -10 24 0H-24Q-50 -10 -50 -40Q-50 -66 -22 -80Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M-30 -102H30V-90H-30Z" fill="#f2b45c" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><rect x="-41" y="-58" width="82" height="36" rx="8" fill="#fff7e4" stroke="${O}" stroke-width="4"/>${txt(0, -30, t, t.length > 4 ? 25 : 29)}</g>`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un étal, avec le numéro de la partie sur la toile */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M16 94V30M84 94V30" stroke="${O}" stroke-width="7"/>${toile(50, 6, .5, '#b8432f')}<rect x="10" y="66" width="80" height="28" rx="4" fill="#a8662f" stroke="${O}" stroke-width="4"/>${img('curry', 12, 48, 38, 19)}${img('paprika', 50, 49, 38, 18)}<circle cx="50" cy="66" r="21" fill="#fff4d6" stroke="${O}" stroke-width="4"/>${txt(50, 77, num, 30)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a0')}<rect x="10" y="30" width="80" height="42" rx="8" fill="#fffaf0" stroke="${O}" stroke-width="4"/><path d="M50 30V72" stroke="${O}" stroke-width="3"/>${txt(30, 58, '25 %', 17)}${txt(70, 49, '1', 18)}<path d="M61 53H79" stroke="${O}" stroke-width="3"/>${txt(70, 69, '4', 18)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a0')}${jarre(28, 88, .42, '× 2', '#c8643c')}${jarre(73, 88, .42, '× 5', '#1f7a78')}<rect x="28" y="12" width="44" height="26" rx="5" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 30, '3 → 6', 14)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe3cf')}${bulle(30, 32, 18, '50', 18)}${bulle(68, 26, 13, '25', 13)}${img('theiere', 30, 46, 58, 44)}</svg>`,
    'ep-moulin': () => `<svg viewBox="0 0 100 100">${fond('#ffe2a0')}<path d="M24 14H70L60 34H34Z" fill="#f2b45c" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><rect x="28" y="34" width="38" height="34" rx="5" fill="#b8432f" stroke="${O}" stroke-width="3.5"/><path d="M34 68H60L68 88H26Z" fill="#1f7a78" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M66 50H84V34" fill="none" stroke="${O}" stroke-width="5"/><circle cx="84" cy="32" r="6" fill="#ffcf5c" stroke="${O}" stroke-width="3"/>${txt(47, 58, '× 4', 18, '#fff')}</svg>`,
    'ep-plan': () => `<svg viewBox="0 0 100 100">${fond('#cfe6d2')}<path d="M14 26L38 16L62 26L86 16V66L62 76L38 66L14 76Z" fill="#fff4d6" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M38 16V66M62 26V76" stroke="${O}" stroke-width="2"/><path d="M24 58Q40 34 52 48T76 32" fill="none" stroke="#b8432f" stroke-width="4" stroke-dasharray="6 5"/><circle cx="76" cy="31" r="6" fill="#ffcf5c" stroke="${O}" stroke-width="3"/><rect x="12" y="76" width="76" height="14" rx="3" fill="#ffe9ad" stroke="${O}" stroke-width="3"/><path d="M24 76v7M36 76v7M48 76v7M60 76v7M72 76v7" stroke="${O}" stroke-width="2.5"/></svg>`,
    'ep-tapis': () => `<svg viewBox="0 0 100 100">${fond('#ffe2a0')}${mini(20, 14, 15, 8)}<path d="M18 79v8M28 79v8M38 79v8M48 79v8M58 79v8M68 79v8M78 79v8" stroke="#1f7a78" stroke-width="4"/></svg>`,
    'ep-melange': () => `<svg viewBox="0 0 100 100">${fond('#cfe6d2')}<path d="M32 24H68V30Q78 34 78 44V80Q78 88 70 88H30Q22 88 22 80V44Q22 34 32 30Z" fill="#fffaf0"/><path d="M22 66H78V80Q78 88 70 88H30Q22 88 22 80Z" fill="#cf3a1c"/><path d="M22 52H78V66H22Z" fill="#f5a81c"/><path d="M22 44H78V52H22Z" fill="#4a3b33"/><path d="M32 24H68V30Q78 34 78 44V80Q78 88 70 88H30Q22 88 22 80V44Q22 34 32 30Z" fill="none" stroke="${O}" stroke-width="4"/><rect x="28" y="13" width="44" height="11" rx="3" fill="#f2b45c" stroke="${O}" stroke-width="3.5"/>${txt(50, 83, '50 %', 17, '#fff')}</svg>`,
    'ep-rabais': () => `<svg viewBox="0 0 100 100">${fond('#ffe2a0')}<path d="M12 42H60V66H12Z" fill="#f2b45c" stroke="${O}" stroke-width="3.5"/><path d="M28 42V66M44 42V66" stroke="${O}" stroke-width="2.5"/><path d="M70 50H88V74H70Z" fill="#ffd9c9" stroke="${O}" stroke-width="3.5"/><path d="M65 28V84" stroke="#b8432f" stroke-width="3.5" stroke-dasharray="5 4"/>${txt(48, 31, '−25 %', 21, '#b8432f')}</svg>`
  };

  /* Jarre du jeu de tri, avec le coefficient du marchand */
  const TERRES = ['#c8643c', '#1f7a78', '#8a4f9e'];
  let n = 0;
  ART.chest = label => `<div class="ep-jarre" aria-hidden="true"><svg viewBox="-60 -110 120 114">${jarre(0, 0, 1, label, TERRES[n++ % 3])}</svg></div>`;

  /* Décor du jeu de bulles : le salon de thé */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#fdebc4"/><path d="M90 408V190a90 96 0 0 1 180 0V408ZM530 408V190a90 96 0 0 1 180 0V408Z" fill="#cfe6d2" stroke="#d9a866" stroke-width="8"/>
    ${toile(130, 0, 1.4, '#d98a6c')}${toile(400, 0, 1.4, '#7fb5ae')}${toile(670, 0, 1.4, '#d98a6c')}
    <path d="M0 408H800V500H0Z" fill="#b8432f" stroke="${O}" stroke-width="5"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${40 + i * 80} 424l28 28l-28 28l-28 -28Z" fill="#ffcf5c" stroke="${O}" stroke-width="3"/>`).join('')}
    ${img('curry', 40, 352, 130, 60)}${img('paprika', 178, 360, 130, 50)}${img('chameau', 640, 268, 96, 158)}</svg>`;

  /* La théière qui vise (pivot au centre, bec vers la droite) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M-18 -13C-50 -20 -50 20 -18 13" fill="none" stroke="${O}" stroke-width="13"/><path d="M-18 -13C-50 -20 -50 20 -18 13" fill="none" stroke="#9fc9c5" stroke-width="6"/><path d="M10 -10L46 -7V7L10 10Z" fill="#9fc9c5" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="42" y="-9" width="9" height="18" rx="3" fill="#ffcf5c" stroke="${O}" stroke-width="3"/></g>
    <circle r="24" fill="#1f7a78" stroke="${O}" stroke-width="4"/><circle r="13" fill="#ffcf5c" stroke="${O}" stroke-width="3"/><circle r="4" fill="${O}"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('chameau.png', 'Comic Camel', 'frankes', '183392', 'Mascotte : page du chapitre, écrans de fin, mini-jeux'),
    credit('paprika.png', 'Spice Hot Pepper', 'glitch', '210616', 'Scène du chapitre, mini-jeux'),
    credit('curry.png', 'Spice Curry', 'glitch', '210613', 'Scène du chapitre, mini-jeux'),
    credit('cumin.png', 'Spice Cumin', 'glitch', '210612', 'Scène du chapitre, mini-jeux'),
    credit('cannelle.png', 'Spice Cinnamon', 'glitch', '210611', 'Scène du chapitre, mini-jeux'),
    credit('poivre.png', 'Spice Black Pepper', 'glitch', '210608', 'Scène du chapitre, mini-jeux'),
    credit('cardamome.png', 'Spice Cardamom', 'glitch', '210610', 'Scène du chapitre, mini-jeux'),
    credit('safran.png', 'Spice Saffron', 'glitch', '210622', 'Le ruban des prix'),
    credit('mortier.png', 'Tools Mortar And Pestle', 'glitch', '210665', 'Carnet de cours, scène du chapitre, mini-jeux'),
    credit('sac.png', 'sack', 'cprostire', '154981', 'Carnet de cours, scène du chapitre, mini-jeux'),
    credit('lanterne.png', 'Lantern', 'davosmith', '19966', 'Scène du chapitre, mini-jeux'),
    credit('piment.png', 'Isolated Chili Pepper', 'j4p4n', '302946', 'Le ruban des prix'),
    credit('palmier.png', 'palm-tree', 'gbig95', '21573', 'Scène du chapitre'),
    credit('theiere.png', 'teapot', 'tatica', '150307', 'Scène du chapitre, mini-jeux')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.epices = ART;
})(window.MJ);
