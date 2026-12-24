/* Univers « Le Sous-marin des abysses » (4e · chapitre 1 Nombres relatifs).
   Un petit sous-marin descend de la surface jusqu'au fond de l'océan : épave, coffre, coraux et créatures lumineuses.
   Mascotte : Lumo la baudroie, dont la lanterne s'allume et s'éteint à chaque facteur négatif.
   Palette : bleu nuit, turquoise, orange baudroie, jaune lumière. Distinct du Récif de la pieuvre (3e, thème « ocean ») et de la Banquise (5e). */
(function (MJ) {
  const O = '#06283d', NUIT = '#0a3a56', EAU = '#1583a8', CLAIR = '#8fe3ee', JAUNE = '#ffd23f', ORANGE = '#e8702a', CREME = '#fffaf0';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/abysses/. */
  const IMG = 'img/abysses/';
  ART.img = Object.fromEntries(['baudroie', 'poisson-lampe', 'sousmarin', 'scaphandre', 'meduse', 'calmar', 'coffre-ferme', 'coffre-ouvert', 'corail-rouge', 'corail-bleu', 'poulpe', 'avion', 'etoile'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.scaphandre;   // image du carnet de cours
  ART.img.guide = ART.img.sousmarin;     // image à droite de la carte du carnet
  ART.mascot = ART.img.baudroie;
  ART.mascotAlt = 'Lumo, la baudroie à la lanterne, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '', st = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}${st ? ` style="${st}"` : ''}/>`;
  const bulles = (L, c = '') => L.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff22" stroke="${CLAIR}" stroke-width="2" class="${c}" style="animation-delay:-${i * .7}s"/>`).join('');
  const vagues = (x0, x1, y, c = '#fff') => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 40) d += `q10 -10 20 0t20 0`; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`; };
  /* Bathyscaphe rond : un hublot où l'on peut dessiner */
  const bathy = (c, dedans = '') => `<path d="M36 26V10H84V26" fill="none" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M60 10V0" stroke="${O}" stroke-width="5"/>
      <path d="M18 124L4 150M102 124L116 150M-4 150H34M86 150H124" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="80" r="56" fill="${c}" stroke="${O}" stroke-width="5"/><path d="M14 104Q60 128 106 104Q92 134 60 134Q28 134 14 104Z" fill="#0002"/>
      <circle cx="60" cy="72" r="33" fill="#bff0f6" stroke="${JAUNE}" stroke-width="8"/><circle cx="60" cy="72" r="38" fill="none" stroke="${O}" stroke-width="3"/>${dedans}<path d="M40 62Q46 48 60 46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="8" cy="86" r="8" fill="${JAUNE}" stroke="${O}" stroke-width="4"/><circle cx="112" cy="86" r="8" fill="${JAUNE}" stroke="${O}" stroke-width="4"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    const Y = m => 84 + m * .062, prof = [0, 1000, 2000, 3000, 4000, 5000];
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un petit sous-marin éclaire les abysses : une épave, un coffre, des méduses, un calmar, et une échelle des altitudes de 0 à −5 000 mètres">
    <defs><linearGradient id="aby-mer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#37b3cf"/><stop offset=".35" stop-color="#1579a0"/><stop offset=".75" stop-color="#0a3a56"/><stop offset="1" stop-color="#041a2a"/></linearGradient>
      <linearGradient id="aby-phare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="84" fill="#cdeffa"/><rect y="80" width="1200" height="340" fill="url(#aby-mer)"/>${vagues(440, 1200, 82)}
    <circle cx="1010" cy="34" r="20" fill="${JAUNE}"/><path d="M520 34h60a13 13 0 0 0 -8 -24a19 19 0 0 0 -34 4a11 11 0 0 0 -18 20z" fill="#fff"/>
    ${[560, 700, 840, 960].map((x, i) => `<path d="M${x} 86L${x - 70 - i * 6} 330H${x - 10}L${x + 40} 86Z" fill="#fff" opacity=".07"/>`).join('')}
    <path d="M0 420V384Q120 350 250 380T520 372T760 384T980 366T1200 384V420Z" fill="#0d2230"/><path d="M0 420V402Q200 380 420 402T860 398T1200 404V420Z" fill="#071722"/>
    <g transform="translate(470 296) rotate(-7)"><path d="M0 40H190L168 92H34Z" fill="#5a4334" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M12 58H184M22 75H176" stroke="${O}" stroke-width="3"/><path d="M70 40V-26M120 40V-8M46 -10H96" stroke="#3d2c22" stroke-width="8" stroke-linecap="round"/><path d="M130 58l22 0 -4 20 -16 -4z" fill="#0b1a24" stroke="${O}" stroke-width="3"/></g>
    <path d="M838 214L1068 146V292Z" fill="url(#aby-phare)"/>
    ${img('sousmarin', 660, 138, 194, 127, 'aby-flotte')}
    ${bulles([[640, 176, 7], [622, 150, 5], [648, 128, 9], [630, 108, 5]], 'aby-monte')}
    ${img('meduse', 950, 176, 62, 86, 'aby-flotte aby-f2')}${img('calmar', 556, 188, 48, 80, 'aby-flotte aby-f3')}${img('poulpe', 786, 272, 60, 55, 'aby-flotte aby-f3')}
    <circle cx="1024" cy="312" r="26" fill="${JAUNE}" opacity=".25"/>
    ${img('corail-rouge', 676, 310, 66, 84)}${img('corail-bleu', 486, 384, 62, 70)}${img('coffre-ferme', 760, 340, 106, 47)}${img('etoile', 728, 372, 34, 32)}
    <path d="M1148 ${Y(0)}V${Y(5000)}" stroke="#fff" stroke-width="4"/>${prof.map(m => `<path d="M1138 ${Y(m)}h20" stroke="${m ? '#fff' : JAUNE}" stroke-width="4"/>${txt(1132, Y(m) + 6, m ? `−${m / 1000} 000 m` : '0 m', 17, m ? '#fff' : O, 'style="text-anchor:end"')}`).join('')}
  </svg>`;
  };

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="${NUIT}" stroke="${CLAIR}" stroke-width="4"/><circle cx="24" cy="30" r="15" fill="${JAUNE}" opacity=".35"/>${img('baudroie', 13, 24, 74, 51)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un hublot avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="${JAUNE}" stroke="${O}" stroke-width="4"/><circle cx="50" cy="50" r="31" fill="${NUIT}" stroke="${O}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${50 + 37.5 * Math.cos(i * Math.PI / 4 + .39)}" cy="${50 + 37.5 * Math.sin(i * Math.PI / 4 + .39)}" r="3" fill="${O}"/>`).join('')}${txt(50, 60, num, String(num).length > 2 ? 26 : 32, CLAIR)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond(EAU)}${[['#e8702a', 5], ['#7fc8a9', 36], ['#c9a5e8', 67]].map(([c, x]) => `<g transform="translate(${x + 1} 46) scale(.23)">${bathy(c)}</g>`).join('')}<circle cx="50" cy="26" r="17" fill="${CREME}" stroke="${O}" stroke-width="3"/>${txt(50, 31, '−3×4', 13)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${[[30, 30, 16, '−6'], [70, 26, 15, '6'], [68, 64, 16, '−5']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8fbff" stroke="${CLAIR}" stroke-width="3"/>${txt(x, y + 6, t, 17)}`).join('')}${img('scaphandre', 10, 50, 32, 44)}</svg>`,
    'aby-plongee': () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="16" fill="#cdeffa"/><path d="M4 50H96V80Q96 96 80 96H20Q4 96 4 80Z" fill="${EAU}"/>${vagues(6, 90, 50)}<rect x="4" y="4" width="92" height="92" rx="16" fill="none" stroke="${O}" stroke-width="4"/>${img('avion', 34, 10, 54, 30)}${img('sousmarin', 36, 58, 50, 33)}<path d="M20 20V80m-8 -10l8 12l8 -12" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'aby-lanterne': () => `<svg viewBox="0 0 100 100">${fond(NUIT)}<circle cx="22" cy="32" r="18" fill="${JAUNE}" opacity=".45"/>${img('baudroie', 12, 20, 80, 55)}${txt(38, 90, '−', 26, JAUNE)}${txt(64, 90, '+', 26, CLAIR)}</svg>`,
    'aby-pyramide': () => `<svg viewBox="0 0 100 100">${fond(EAU)}${[['?', 50, 16], ['−6', 35, 39], ['−3', 65, 39], ['−2', 20, 62], ['3', 50, 62], ['−1', 80, 62]].map(([t, x, y]) => `<rect x="${x - 14}" y="${y}" width="28" height="21" rx="4" fill="${t === '?' ? JAUNE : '#e9dcc0'}" stroke="${O}" stroke-width="3"/>${txt(x, y + 16, t, 15)}`).join('')}</svg>`,
    'aby-coffre': () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${img('coffre-ferme', 8, 46, 84, 38)}<rect x="22" y="14" width="56" height="26" rx="6" fill="${CREME}" stroke="${JAUNE}" stroke-width="3"/>${txt(50, 33, '−8 × ?', 17)}</svg>`,
    'aby-machines': () => `<svg viewBox="0 0 100 100">${fond('#c9dfe8')}${[[34, 42, 21, ORANGE, '×'], [68, 64, 18, JAUNE, '−']].map(([x, y, r, c, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${O}" stroke-width="9" stroke-dasharray="${r * .39} ${r * .395}"/><circle cx="${x}" cy="${y}" r="${r - 2}" fill="${c}" stroke="${O}" stroke-width="3"/>${txt(x, y + 9, t, 28)}`).join('')}</svg>`,
    'aby-journal': () => `<svg viewBox="0 0 100 100">${fond(EAU)}<path d="M20 14H74L82 22V88H20Z" fill="${CREME}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M29 32H70M29 48H62M29 78H56" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M29 63H70" stroke="#c22f2f" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="62" r="14" fill="none" stroke="${ORANGE}" stroke-width="6"/><path d="M76 72L90 88" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round"/></svg>`
  };

  /* Bathyscaphes du jeu de tri : une couleur et un passager par place */
  const PASSAGERS = [['#e8702a', 'calmar'], ['#7fc8a9', 'etoile'], ['#c9a5e8', 'poulpe']];
  ART.chest = label => {
    const i = Math.max(0, MJ.CONTENT['4e/ch01'].triCategories.findIndex(c => c.label === label)), [c, n] = PASSAGERS[i];
    return `<div class="aby-bathy" aria-hidden="true"><svg viewBox="-12 -6 144 164">${bathy(c, img(n, 38, 48, 44, 48))}</svg><span class="aby-panneau">${label}</span></div>`;
  };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="aby-fond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1583a8"/><stop offset=".6" stop-color="#0a3a56"/><stop offset="1" stop-color="#041a2a"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#aby-fond)"/>${bulles([[90, 120, 9], [210, 220, 6], [330, 90, 8], [470, 180, 5], [610, 110, 9], [720, 240, 7], [540, 300, 6], [150, 330, 8]])}
    <path d="M0 500V452Q160 420 330 450T640 444T800 456V500Z" fill="#0d2230"/>${img('corail-bleu', 40, 372, 92, 102)}${img('corail-rouge', 690, 372, 78, 100)}${img('scaphandre', 560, 350, 82, 114)}${img('poisson-lampe', 180, 384, 96, 70)}</svg>`;

  /* Projecteur du sous-marin qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M10 -9H34L50 -20V20L34 9H10Z" fill="${ORANGE}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="50" cy="0" rx="6" ry="20" fill="${JAUNE}" stroke="${O}" stroke-width="4"/></g>
    <circle r="22" fill="#1f5fa8" stroke="${O}" stroke-width="4"/><circle r="9" fill="${JAUNE}" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('baudroie.png', 'Cartoon anglerfish', 'culturalibre', '354658', 'Mascotte (Lumo) : page du chapitre, lanterne, écrans de fin'),
    credit('sousmarin.png', 'Toy sub 1 (retourné)', 'ejmillan', '240387', 'Scène du chapitre, carte du carnet, le sous-marin volant'),
    credit('avion.png', 'Biplane 2 with a pilot [man] (retourné)', 'Firkin', '301556', 'Le sous-marin volant'),
    credit('scaphandre.png', 'Deep Diver', 'Muga', '20442', 'Carnet de cours, les bulles du scaphandrier'),
    credit('poisson-lampe.png', 'Anglerfish', 'AreYouPrepared', '355326', 'Les bulles du scaphandrier'),
    credit('meduse.png', 'Cartoon jellyfish 2', 'uroesch', '263095', 'Scène du chapitre, la pyramide engloutie'),
    credit('calmar.png', 'Squid', 'AreYouPrepared', '355305', 'Scène du chapitre, les trois bathyscaphes'),
    credit('poulpe.png', 'Cartoon octopus', 'laobc', '64159', 'Scène du chapitre, les trois bathyscaphes, le journal de bord'),
    credit('etoile.png', 'Starfish', 'Hyperslower', '355114', 'Scène du chapitre, les trois bathyscaphes'),
    credit('coffre-ferme.png', 'Treasure chest from Glitch', 'anarres', '282139', 'Scène du chapitre, le coffre de l’épave'),
    credit('coffre-ouvert.png', 'Treasure Chest', 'oksmith', '298439', 'Le coffre de l’épave'),
    credit('corail-rouge.png', 'Painted Red Coral Traced', 'oldifluff', '278459', 'Scène du chapitre, les bulles du scaphandrier'),
    credit('corail-bleu.png', 'Coral 3', 'Firkin', '276081', 'Scène du chapitre, les bulles du scaphandrier')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.abysses = ART;
})(window.MJ);
