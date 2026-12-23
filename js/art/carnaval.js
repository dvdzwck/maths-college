/* Univers « Le Carnaval des miroirs » (6e · chapitre 14 Symétrie axiale).
   Une rue en fête au crépuscule, pareille des deux côtés de l'axe (d) : maisons, masques, ballons et confettis se répondent.
   Palette : prune, magenta, or et turquoise. */
(function (MJ) {
  const O = '#3b1d4f', R = '#c2185b', J = '#ffc933', T = '#14a89a', V = '#7b3fb5';
  const ART = {};
  const IMG = 'img/carnaval/';
  ART.img = Object.fromEntries(['paon', 'loup', 'maracas', 'bouffon', 'petard', 'trompette', 'tambour', 'ballons', 'fille', 'perroquet'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.bouffon;   // image du carnet de cours
  ART.img.guide = ART.img.fille;      // image à droite de la carte du carnet
  ART.mascot = ART.img.paon;
  ART.mascotAlt = 'Plumette le paon, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''} ${plus}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const axe = (x, y1, y2, c = V, w = 4) => `<path d="M${x} ${y1} V${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="9 6" stroke-linecap="round"/>`;
  /* Des confettis, toujours les mêmes, posés dans un cadre W × H */
  const confettis = (W, H, n, g = 17) => { let s = ''; const C = [R, J, T, '#ff8a3d', '#fff', '#8fd3ff']; for (let i = 0; i < n; i++) { g = (g * 73 + 41) % 1009; const x = g / 1009 * W; g = (g * 73 + 41) % 1009; const y = g / 1009 * H; s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${6 + g % 5}" height="${4 + g % 4}" rx="1.5" fill="${C[g % 6]}" transform="rotate(${g % 180} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; } return s; };
  /* Une maison de la rue : toit pointu, fenêtres, porte */
  const maison = (x, y, w, H, c, toit) => `<path d="M${x - 8} ${y - H} L${x + w / 2} ${y - H - w * .45} L${x + w + 8} ${y - H} Z" fill="${toit}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="${x}" y="${y - H}" width="${w}" height="${H}" fill="${c}" stroke="${O}" stroke-width="4"/>${[0, 1].map(r => [0, 1].map(k => `<rect x="${x + w * (.17 + k * .4)}" y="${y - H + 18 + r * 52}" width="${w * .26}" height="32" rx="${w * .13}" fill="#ffe79a" stroke="${O}" stroke-width="3"/>`).join('')).join('')}${H > 150 ? `<path d="M${x + w * .35} ${y} v-36 a${w * .15} ${w * .15} 0 0 1 ${w * .3} 0 v36 Z" fill="${O}"/>` : ''}`;
  const guirlande = (x0, x1, y, n) => { const C = [R, J, T, V, '#ff8a3d']; let s = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + 70} ${x1} ${y}" fill="none" stroke="${O}" stroke-width="3"/>`; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, Y = y + 140 * t * (1 - t); s += `<path d="M${x - 11} ${Y - 2} h22 l-11 24 Z" fill="${C[Math.min(i, n - 1 - i) % 5]}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`; } return s; };

  /* Grande scène : tout ce qui est à gauche de (d) se retrouve à droite */
  const COTE = () => `${maison(104, 330, 88, 172, '#7fd1c7', '#1b7f78')}${maison(204, 330, 96, 140, '#ffd27a', '#c9621b')}
    ${im('ballons', 34, 176, 84, 87, 'ca-flotte')}${im('loup', 196, 152, 130, 78)}`;
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une rue de carnaval au crépuscule, symétrique par rapport à une droite (d) : maisons, masques et ballons se répondent de chaque côté">
    <defs><linearGradient id="caCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f63"/><stop offset=".6" stop-color="#b0357f"/><stop offset="1" stop-color="#ff9e6b"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#caCiel)"/>
    <g opacity=".16">${maison(20, 330, 100, 150, '#7a3b86', '#4d2466')}${maison(140, 330, 90, 190, '#8d4790', '#4d2466')}${maison(250, 330, 96, 130, '#7a3b86', '#4d2466')}</g>
    ${confettis(1200, 330, 90)}
    <rect y="328" width="1200" height="92" fill="#6c4a86"/><path d="M0 330 H1200" stroke="${O}" stroke-width="5"/>
    <g transform="translate(380 0)">${COTE()}</g><g transform="translate(1100 0) scale(-1 1)">${COTE()}</g>
    ${guirlande(380, 1100, 40, 23)}
    <path d="M740 12 V412" stroke="#fff" stroke-width="5" stroke-dasharray="15 11" stroke-linecap="round"/>${txt(772, 404, '(d)', 30, '#fff')}
    ${im('perroquet', 655, 246, 62, 126, 'ca-danse')}<g transform="translate(1480 0) scale(-1 1)">${im('perroquet', 655, 246, 62, 126, 'ca-danse')}</g>
    <g transform="translate(0 336)">${confettis(1200, 80, 26, 401)}</g>
  </svg>`;

  /* Un masque dessiné, exactement symétrique (axe vertical x = 50) */
  const LOUP = (c = R, c2 = J) => `<path d="M50 40 C42 28 22 26 6 30 C8 54 20 70 34 68 C42 67 46 60 50 60 C54 60 58 67 66 68 C80 70 92 54 94 30 C78 26 58 28 50 40 Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M20 46 Q30 36 40 48 Q30 56 20 46 Z M80 46 Q70 36 60 48 Q70 56 80 46 Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M50 38 L42 14 L50 20 L58 14 Z" fill="${c2}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
  ART.loup = LOUP;
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#5b2a80" stroke="${O}" stroke-width="5"/><g transform="translate(9 11) scale(.82)">${LOUP()}</g>${axe(50, 8, 92, '#fff')}</svg>`;

  const carreaux = (P, k, x0, y0) => P.map(([i, j, c]) => `<rect x="${x0 + i * k}" y="${y0 + j * k}" width="${k}" height="${k}" fill="${c}" stroke="${O}" stroke-width="2"/>`).join('');
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${im('bouffon', 14, 2, 72, 48)}<circle cx="50" cy="66" r="25" fill="#fffdf4" stroke="${O}" stroke-width="4"/>${txt(50, 75, num, 25, R)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe3ef')}<path d="M34 78 C10 58 8 42 16 34 C24 26 32 32 34 40 C36 32 44 26 52 34 C60 42 58 58 34 78 Z" fill="${R}" stroke="${O}" stroke-width="3.5"/>${axe(34, 22, 86, V, 3.5)}<rect x="62" y="34" width="26" height="38" fill="${T}" stroke="${O}" stroke-width="3.5"/>${axe(75, 24, 82, V, 3)}<path d="M56 53 H94" stroke="${V}" stroke-width="3" stroke-dasharray="6 4"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#5b2a80')}<g transform="translate(8 8)">${confettis(84, 84, 16)}</g>${im('ballons', 16, 12, 70, 74)}</svg>`,
    'ca-reflet': () => `<svg viewBox="0 0 100 100">${fond('#fff3cf')}${im('trompette', 8, 36, 37, 24)}<g transform="translate(100 0) scale(-1 1)">${im('trompette', 8, 36, 37, 24)}</g>${axe(50, 14, 86)}${txt(50, 34, '?', 26, R)}</svg>`,
    'ca-masque': () => `<svg viewBox="0 0 100 100">${fond('#e4f7f4')}${carreaux([[0, 0, V], [0, 1, R], [1, 1, R], [2, 1, J], [0, 2, R], [2, 2, R], [1, 3, R], [2, 3, V]], 12, 14, 26)}${carreaux([[2, 0, '#fff'], [0, 1, J], [1, 1, '#fff'], [2, 1, R], [0, 2, R], [2, 2, '#fff'], [0, 3, V], [1, 3, '#fff']], 12, 50, 26)}${axe(50, 14, 86)}</svg>`,
    'ca-pas': () => `<svg viewBox="0 0 100 100">${fond('#fff')}${[24, 41, 58, 75].map(x => `<path d="M${x} 10 V90 M10 ${x} H90" stroke="#d9c5e6" stroke-width="2"/>`).join('')}<path d="M14 86 L86 14" stroke="${V}" stroke-width="4" stroke-linecap="round"/><path d="M28 32 L68 72" stroke="${T}" stroke-width="3" stroke-dasharray="4 5"/>${im('loup', 10, 20, 36, 22)}${im('loup', 52, 61, 36, 22)}</svg>`,
    'ca-corde': () => `<svg viewBox="0 0 100 100">${fond('#ffe9d6')}<path d="M12 74 L36 66 L20 34 Z" fill="${T}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M88 74 L64 66 L80 34 Z" fill="${R}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${axe(50, 12, 88)}${axe(60, 12, 88, '#e8590c', 3)}${txt(41, 26, '1', 16, V)}${txt(69, 26, '2', 16, '#e8590c')}</svg>`,
    'ca-costumes': () => `<svg viewBox="0 0 100 100">${fond('#ede2f7')}${[1, -1].map(s => `<g transform="translate(50 0) scale(${s} 1)"><path d="M10 26 L20 26 Q26 34 32 26 L40 34 L34 44 L32 78 L10 78 Z" fill="${s > 0 ? R : T}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/></g>`).join('')}${axe(50, 12, 88)}</svg>`,
    'ca-papier': () => `<svg viewBox="0 0 100 100">${fond('#fff3cf')}<path d="M18 16 H82 V84 H18 Z" fill="${R}" stroke="${O}" stroke-width="3.5"/><path d="M50 24 L64 44 L50 50 L36 44 Z M28 60 L44 64 L34 76 Z M72 60 L56 64 L66 76 Z" fill="#fff3cf" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>${axe(50, 10, 90, '#fff', 3)}</svg>`
  };

  /* Loge d'artiste avec ses rideaux (pour le jeu de tri) */
  ART.chest = label => `<div class="ca-loge" aria-hidden="true"><svg viewBox="0 0 220 160"><rect x="14" y="26" width="192" height="130" fill="#4a2263" stroke="${O}" stroke-width="5"/><g stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M16 26 H92 C88 76 52 104 34 156 H16 Z" fill="${R}"/><path d="M204 26 H128 C132 76 168 104 186 156 H204 Z" fill="${R}"/><path d="M6 8 H214 V34 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 Z" fill="${J}"/></g></svg><span class="ca-loge-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : la rue en fête, la nuit */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="caNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f1a55"/><stop offset="1" stop-color="#a03a86"/></linearGradient></defs><rect width="800" height="500" fill="url(#caNuit)"/>
    <g opacity=".55">${[[0, 100, 150, '#7a3b86'], [116, 90, 200, '#8d4790'], [222, 98, 160, '#7a3b86']].map(([x, w, H, c]) => maison(x, 452, w, H, c, '#4d2466') + maison(800 - x - w, 452, w, H, c, '#4d2466')).join('')}</g><g opacity=".5">${confettis(800, 440, 60)}</g>
    <rect y="448" width="800" height="52" fill="#6c4a86"/><path d="M0 450 H800" stroke="${O}" stroke-width="5"/>${im('tambour', 120, 404, 96, 54)}${im('fille', 590, 372, 74, 100)}</svg>`;

  /* Le canon à confettis (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-20 -13 L40 -19 V19 L-20 13 Z" fill="${R}"/><path d="M-4 -14.5 L10 -16 V16 L-4 14.5 Z M24 -17.4 L40 -19 V19 L24 17.4 Z" fill="${J}"/></g>
    <path d="M-30 56 L-12 4 H12 L30 56 Z" fill="${T}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle r="9" fill="${J}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('paon.png', 'Cartoon peacock', 'Walnutty', '22637/cartoon-peacock', 'Mascotte'),
    cr('loup.png', 'Party Mask', 'Viscious-Speed', '126517/party-mask', 'Scène du chapitre, danse en miroir'),
    cr('maracas.png', 'Maracas', 'Gerald_G', '8452/maracas', 'Vrai reflet ou imposteur ?'),
    cr('bouffon.png', 'Jester’s Hat Icon', 'ginkgo', '216514/jesters-hat-icon', 'Carnet de cours, exercices'),
    cr('petard.png', 'Party 3', 'cyberscooty', '171361/party-3', 'Vrai reflet ou imposteur ?'),
    cr('trompette.png', 'trumpet coloured', 'frankes', '213686/trumpet-coloured', 'Vrai reflet ou imposteur ?'),
    cr('tambour.png', 'drum - coloured', 'frankes', '213683/drum-coloured', 'Jeu de tir'),
    cr('ballons.png', 'balloons', 'jean_victor_balin', '16970/balloons', 'Scène du chapitre'),
    cr('fille.png', 'Confetti Girl', 'j4p4n', '232158/confetti-girl', 'Carte du carnet de cours, jeu de tir'),
    cr('perroquet.png', 'Parrot Remix', 'kmo', '193812/parrot-remix', 'Scène du chapitre, Vrai reflet ou imposteur ?'),
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.carnaval = ART;
})(window.MJ);
