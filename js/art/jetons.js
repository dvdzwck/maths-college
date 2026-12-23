/* Univers « L’Arcade Plus ou Moins » (5e · chapitre 16 Additionner et soustraire les nombres relatifs).
   Une salle d’arcade au coucher du soleil, où les jetons + et les jetons − s’annulent deux par deux.
   Les joueurs sont des animaux dessinés avec des carrés, comme des pixels. Mascotte : Cubo l’ours.
   Palette : vert pétrole, orange soleil, menthe ; jetons + bleus et jetons − rouges (le signe est toujours écrit).
   Tout est inventé pour le site ; l’univers est différent de la Salle d’arcade Pixel Club de 3e (thème « arcade »). */
(function (MJ) {
  const O = '#0d2f36', PETROLE = '#0f4650', MENTHE = '#8ff0d2', ORANGE = '#ff9a3c', CREME = '#fff8ea', BLEU = '#1666b8', ROUGE = '#c8322b', JAUNE = '#ffd34d';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/jetons/. */
  const IMG = 'img/jetons/';
  ART.img = Object.fromEntries(['ours', 'renard', 'lapin', 'canard', 'raton', 'cochon', 'lion', 'tortue', 'joystick', 'borne-rouge', 'borne-blanche'].map(n => [n, `${IMG}${n}.png`]));
  ART.joueurs = ['lapin', 'canard', 'raton', 'cochon', 'lion', 'renard'].map(n => ART.img[n]);
  ART.img.carnet = ART.img['borne-rouge'];   // image du carnet de cours
  ART.img.guide = ART.img.renard;            // image à droite de la carte du carnet
  ART.mascot = ART.img.ours;
  ART.mascotAlt = 'Cubo, l’ours en carrés, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '', st = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}${st ? ` style="${st}"` : ''}/>`;
  const jeton = (s, x, y, r, cl) => MJ.Som.jeton(s, x, y, r, cl);
  /* Une borne dessinée : fronton, écran, pupitre et fente à jetons */
  const borne = (x, y, k, c, ecran, titre = '') => `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M10 0H110V56L102 66V112L120 134V152H112V250H8V152H0V134L18 112V66L10 56Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="17" y="8" width="86" height="26" rx="4" fill="${CREME}" stroke="${O}" stroke-width="4"/>${titre ? txt(60, 28, titre, 20) : ''}
      <rect x="24" y="44" width="72" height="62" rx="4" fill="${O}" stroke="${O}" stroke-width="4"/>${ecran}
      <path d="M18 116H102L117 134H3Z" fill="${CREME}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 128V117" stroke="${O}" stroke-width="4"/><circle cx="32" cy="114" r="6" fill="${ORANGE}" stroke="${O}" stroke-width="3"/><circle cx="68" cy="126" r="5" fill="${BLEU}" stroke="${O}" stroke-width="2.5"/><circle cx="86" cy="126" r="5" fill="${ROUGE}" stroke="${O}" stroke-width="2.5"/>
      <rect x="40" y="176" width="40" height="42" rx="4" fill="${O}"/><path d="M60 186v22" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round"/></g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    /* soleil en pixels : des bandes de carrés orange */
    const R = [3, 5, 6, 7, 7, 7, 7], soleil = R.map((d, i) => `<rect x="${830 - d * 22}" y="${96 + i * 24}" width="${d * 44}" height="${i > 3 ? 24 - (i - 3) * 4 : 24.5}" fill="${['#ffd34d', '#ffc748', '#ffb743', '#ffa73f', '#ff983c', '#ff8a45', '#ff7d50'][i]}"/>`).join('');
    const X = n => 830 + n * 62, sol = Array.from({ length: 11 }, (_, i) => i - 5).map(n => `<path d="M${X(n)} 382v14" stroke="${n ? MENTHE : JAUNE}" stroke-width="${n % 5 ? 3 : 5}"/>${txt(X(n), 414, n < 0 ? `−${-n}` : n, 17, n ? '#fff' : JAUNE)}`).join('');
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une salle d’arcade au soleil couchant : des bornes de jeu, des jetons plus et moins, des animaux en carrés et une ligne graduée de −5 à 5 au sol">
    <rect width="1200" height="420" fill="${PETROLE}"/><rect x="470" y="24" width="710" height="250" rx="10" fill="#ffe0b0" stroke="${O}" stroke-width="6"/><rect x="473" y="27" width="704" height="110" fill="#ffc6a0" opacity=".7"/>${soleil}
    <path d="M473 238H530V196H574V222H612V180H650V238H700V210H742V271H473ZM1177 238H1130V188H1092V222H1052V200H1010V238H960V214H916V271H1177Z" fill="#17606b"/><rect x="473" y="236" width="704" height="36" fill="#17606b"/>
    ${[590, 710, 950, 1070].map(x => `<path d="M${x} 26V272" stroke="${O}" stroke-width="6"/>`).join('')}
    <g transform="translate(690 8)"><rect width="280" height="66" rx="12" fill="${O}" stroke="${ORANGE}" stroke-width="5"/>${jeton(1, 28, 33, 17, 'jt-bat')}${jeton(-1, 252, 33, 17, 'jt-bat')}${txt(140, 45, 'PLUS ou MOINS', 22, '#fff')}</g>
    <path d="M0 300H1200V420H0Z" fill="#0b363e" stroke="${O}" stroke-width="5"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 60}" y="${i % 2 ? 303 : 337}" width="60" height="34" fill="#12505b"/>`).join('')}
    ${borne(496, 118, .92, '#e8743b', `${txt(60, 72, '−4 + 10', 17, MENTHE)}${txt(60, 97, '= ?', 20, JAUNE)}`, '+ 6')}
    ${borne(628, 118, .92, '#3aa391', `${jeton(1, 44, 64, 9)}${jeton(-1, 44, 88, 9)}${jeton(-1, 68, 88, 9)}<path d="M36 98L52 54" stroke="${JAUNE}" stroke-width="3"/>`, 'CHOC')}
    ${img('borne-blanche', 914, 140, 130, 205)}${borne(1058, 118, .92, '#c9559a', `<path d="M36 100V50M52 100V50M36 60h16M36 75h16M36 90h16" stroke="${MENTHE}" stroke-width="3"/>${txt(76, 82, '+3', 22, JAUNE)}`, 'ÉTAGE')}
    ${img('lapin', 748, 258, 74, 108, 'jt-saute')}${img('canard', 846, 262, 50, 106, 'jt-saute', 'animation-delay:.4s')}${img('raton', 566, 268, 78, 100, 'jt-saute', 'animation-delay:.8s')}${img('lion', 994, 272, 86, 98, 'jt-saute', 'animation-delay:.2s')}
    ${jeton(1, 800, 118, 20, 'jt-flotte')}${jeton(-1, 874, 176, 24, 'jt-flotte jt-f2')}${jeton(1, 744, 190, 16, 'jt-flotte jt-f2')}${jeton(-1, 902, 104, 15, 'jt-flotte')}
    <path d="M492 389H1176" stroke="${MENTHE}" stroke-width="4"/>${sol}
  </svg>`;
  };

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="${PETROLE}" stroke="${ORANGE}" stroke-width="4"/>${img('ours', 27, 40, 46, 50)}${jeton(1, 27, 28, 15)}${jeton(-1, 73, 28, 15)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : un écran de borne avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M14 12H86V66L94 88H6L14 66Z" fill="#e8743b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="23" y="20" width="54" height="44" rx="5" fill="${O}"/>${txt(50, 52, num, String(num).length > 2 ? 24 : 30, MENTHE)}<circle cx="32" cy="77" r="5" fill="${JAUNE}" stroke="${O}" stroke-width="3"/><circle cx="58" cy="77" r="5" fill="${BLEU}" stroke="${O}" stroke-width="3"/><circle cx="74" cy="77" r="5" fill="${ROUGE}" stroke="${O}" stroke-width="3"/></svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="20" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 22v29" stroke="${O}" stroke-width="3"/>${txt(21, 44, '+6', 20, '#a8431a')}${txt(55, 42, '−4+10', 12)}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="52" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 54v29" stroke="${O}" stroke-width="3"/>${txt(45, 75, '−1', 20, '#a8431a')}${jeton(1, 72, 62, 6)}${jeton(-1, 72, 76, 6)}${jeton(-1, 87, 76, 6)}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe0b0')}${borne(6, 34, .23, '#d9574f', '')}${borne(36, 34, .23, '#8fa3a6', '')}${borne(66, 34, .23, '#3d86c9', '')}<rect x="24" y="10" width="52" height="19" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 25, '−9 + 5', 14)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(PETROLE)}${[[30, 30, 15, '−5'], [70, 24, 14, '5'], [62, 56, 16, '−1']].map(([x, y, r, t]) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="8" fill="#e9fff7" stroke="${MENTHE}" stroke-width="3"/>${txt(x, y + 6, t, 17)}`).join('')}${img('joystick', 12, 60, 34, 34)}</svg>`,
    'jt-choc': () => `<svg viewBox="0 0 100 100">${fond(CREME)}${jeton(1, 24, 34, 13)}${jeton(1, 54, 34, 13)}${jeton(-1, 24, 66, 13)}${jeton(-1, 54, 66, 13)}${jeton(-1, 82, 66, 13)}<path d="M14 82L34 18M44 82L64 18" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round"/></svg>`,
    'jt-inverseur': () => `<svg viewBox="0 0 100 100">${fond(PETROLE)}${jeton(-1, 28, 50, 17)}${jeton(1, 72, 50, 17)}<path d="M34 24Q50 10 66 24m-1 -11l2 12l-12 0M66 76Q50 90 34 76m1 11l-2 -12l12 0" fill="none" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'jt-ascenseur': () => `<svg viewBox="0 0 100 100">${fond('#ffe0b0')}<rect x="30" y="10" width="42" height="80" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M30 30h42M30 50h42M30 70h42" stroke="${O}" stroke-width="3"/><rect x="36" y="32" width="30" height="17" fill="${ORANGE}" stroke="${O}" stroke-width="3"/>${txt(18, 28, '2', 15)}${txt(18, 47, '1', 15)}${txt(18, 66, '0', 15)}${txt(18, 86, '−1', 15)}<path d="M84 62V28m-7 9l7 -10l7 10" stroke="${BLEU}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'jt-carre': () => `<svg viewBox="0 0 100 100">${fond(PETROLE)}${[['−1', 0, 0], ['−6', 1, 0], ['+1', 2, 0], ['0', 0, 1], ['?', 1, 1], ['−4', 2, 1], ['−5', 0, 2], ['?', 1, 2], ['−3', 2, 2]].map(([t, x, y]) => `<rect x="${14 + x * 25}" y="${14 + y * 25}" width="22" height="22" rx="4" fill="${t === '?' ? JAUNE : CREME}" stroke="${O}" stroke-width="2"/>${txt(25 + x * 25, 30 + y * 25, t, 14)}`).join('')}</svg>`,
    'jt-pont': () => `<svg viewBox="0 0 100 100">${fond('#ffe0b0')}<path d="M6 62H26V94H20Q6 94 6 80ZM74 62H94V80Q94 94 80 94H74Z" fill="#3aa391" stroke="${O}" stroke-width="3"/>${[0, 1, 2].map(i => `<rect x="${28 + i * 11}" y="62" width="11" height="9" fill="${ORANGE}" stroke="${O}" stroke-width="2"/>`).join('')}${img('canard', 8, 24, 18, 38)}${txt(16, 85, '−4', 14, '#fff')}${txt(84, 85, '3', 15, '#fff')}<path d="M28 44H72m-37 -6l-7 6l7 6m30 -12l7 6l-7 6" fill="none" stroke="${O}" stroke-width="3"/>${txt(50, 36, '?', 22)}</svg>`
  };

  /* Bornes du jeu de tri */
  const TRI = { négatif: ['#d9574f', () => `${jeton(-1, 60, 75, 22)}`, '−'], nul: ['#8fa3a6', () => txt(60, 91, '0', 48, JAUNE), '0'], positif: ['#3d86c9', () => `${jeton(1, 60, 75, 22)}`, '+'] };
  ART.chest = label => { const [c, e] = TRI[label]; return `<div class="jt-borne" aria-hidden="true"><svg viewBox="-6 -4 132 176">${borne(0, 0, 1, c, e())}</svg><span class="jt-panneau">${label}</span></div>`; };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="jt-nuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2f36"/><stop offset=".7" stop-color="#1c6a72"/><stop offset="1" stop-color="#e8743b"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#jt-nuit)"/>${Array.from({ length: 26 }, (_, i) => `<rect x="${(i * 137) % 790}" y="${(i * 71) % 330}" width="${4 + i % 3 * 2}" height="${4 + i % 3 * 2}" fill="${i % 4 ? MENTHE : JAUNE}" opacity=".6"/>`).join('')}
    <rect y="440" width="800" height="60" fill="${O}"/>${img('borne-rouge', 60, 290, 140, 176)}${img('borne-blanche', 630, 290, 116, 176)}${img('tortue', 480, 384, 104, 62)}</svg>`;

  /* Joystick qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-7" width="40" height="14" rx="4" fill="#dfe8e6" stroke="${O}" stroke-width="4"/><circle cx="46" cy="0" r="12" fill="${ORANGE}" stroke="${O}" stroke-width="4"/></g>
    <rect x="-24" y="-20" width="48" height="40" rx="9" fill="${CREME}" stroke="${O}" stroke-width="4"/><circle r="8" fill="${JAUNE}" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('ours.png', 'Square animal cartoon bear (sol retiré)', 'Dog99x', '195791', 'Mascotte (Cubo) : page du chapitre, écrans de fin'),
    credit('renard.png', 'Square animal cartoon fox (sol retiré)', 'Dog99x', '195788', 'Carte du carnet de cours, ascenseur, pont de pixels'),
    credit('lapin.png', 'Square animal cartoon rabbit (sol retiré)', 'Dog99x', '195792', 'Scène du chapitre, ascenseur, pont de pixels'),
    credit('canard.png', 'Square animal cartoon duck (sol retiré)', 'Dog99x', '195790', 'Scène du chapitre, ascenseur, pont de pixels'),
    credit('raton.png', 'Square animal cartoon raccoon (sol retiré)', 'Dog99x', '195794', 'Scène du chapitre, ascenseur, pont de pixels'),
    credit('cochon.png', 'Square animal cartoon pig (sol retiré)', 'Dog99x', '195785', 'Ascenseur, pont de pixels'),
    credit('lion.png', 'Square animal cartoon lion', 'Dog99x', '195787', 'Scène du chapitre, ascenseur, pont de pixels'),
    credit('tortue.png', 'Square animal cartoon turtle (sol retiré)', 'Dog99x', '195789', 'Les bulles pixels'),
    credit('joystick.png', 'Tango input gaming', 'warszawianka', '34555', 'Icône des bulles pixels, l’inverseur'),
    credit('borne-rouge.png', 'Video Game in Action', 'j4p4n', '332390', 'Carnet de cours, les bulles pixels'),
    credit('borne-blanche.png', 'Arcade video game machine', 'Juhele', '284903', 'Scène du chapitre, les bulles pixels')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.jetons = ART;
})(window.MJ);
