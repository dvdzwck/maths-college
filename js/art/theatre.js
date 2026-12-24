/* Univers « Le Théâtre des ombres » (4e · chapitre 13 Théorème de Thalès).
   Un petit théâtre la nuit : rideau rouge, lampe, marionnettes en silhouette et ombres agrandies sur l'écran.
   Palette : prune nuit, velours rouge, or et crème. */
(function (MJ) {
  const O = '#2b1433', OR = '#f2b632', RI = '#c2255c', RI2 = '#8f1a45', CR = '#fff3d0', BOIS = '#b0753f', BOIS2 = '#7d4a26', BL = '#1864ab';
  const ART = {};
  const IMG = 'img/theatre/';
  ART.img = Object.fromEntries(['raton', 'masques', 'projecteur', 'chauve', 'polichinelle', 'chat', 'corbeau', 'lapin', 'dragon'].map(n => [n, `${IMG}${n}.png`]));
  /* silhouettes : [image, largeur ÷ hauteur, nom] */
  ART.ombres = [['chat', 277 / 300, 'le chat'], ['corbeau', 300 / 281, 'le corbeau'], ['lapin', 292 / 300, 'le lapin'], ['dragon', 1.2, 'le dragon']].map(([n, r, t]) => [ART.img[n], r, t]);
  ART.img.carnet = ART.img.masques;   // image du carnet de cours
  ART.img.guide = ART.img.raton;      // image à droite de la carte du carnet
  ART.mascot = ART.img.raton;
  ART.mascotAlt = 'Pénombre le raton laveur, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}${plus}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;

  /* Pan de rideau : x0 → x1, hauteur h */
  const rideau = (x0, x1, h, n = 4) => { const p = (x1 - x0) / n; let s = `<path d="M${x0} 0 H${x1} V${h}`; for (let i = n; i > 0; i--) s += ` q${-p / 2} 16 ${-p} 0`; s += ` Z" fill="${RI}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`; for (let i = 0; i < n; i++) s += `<path d="M${x0 + p * (i + .5)} 0 V${h + 4}" stroke="${RI2}" stroke-width="${p * .28}" opacity=".7"/>`; return s; };
  const lambrequin = (w, h, n) => { const p = w / n; let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${i * p} 0 H${(i + 1) * p} V${h * .6} Q${(i + .5) * p} ${h * 1.35} ${i * p} ${h * .6} Z" fill="${RI}" stroke="${O}" stroke-width="5"/><path d="M${i * p + 5} ${h * .56} Q${(i + .5) * p} ${h * 1.2} ${(i + 1) * p - 5} ${h * .56}" fill="none" stroke="${OR}" stroke-width="6"/>`; return s; };
  /* Lampe à huile posée au sol, flamme en (x, y) */
  const lampe = (x, y) => `<circle class="om-halo" cx="${x}" cy="${y}" r="44" fill="#ffe066" opacity=".35"/><path d="M${x - 24} ${y + 36} h48 l-7 -20 h-34 Z" fill="${BOIS}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path class="om-flamme" d="M${x} ${y - 22} Q${x + 17} ${y} ${x + 9} ${y + 13} Q${x} ${y + 20} ${x - 9} ${y + 13} Q${x - 17} ${y} ${x} ${y - 22} Z" fill="#ffd43b" stroke="#e67700" stroke-width="4"/>`;
  ART.lampe = lampe;

  /* Grande scène : la lampe en L, la marionnette deux fois plus près que l'écran ; l'ombre est exactement 2,2 fois plus haute */
  ART.scene = () => { const L = [560, 336], xp = 700, xe = 868, k = (xe - L[0]) / (xp - L[0]), hp = 104, hG = hp * k; return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un théâtre d’ombres : une lampe éclaire une marionnette de chat et son ombre agrandie apparaît sur l’écran, à côté de Pénombre le raton laveur">
    <defs><linearGradient id="omNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1433"/><stop offset="1" stop-color="#5b2a63"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#omNuit)"/>
    <g fill="#ffe066" opacity=".5"><circle cx="500" cy="96" r="3"/><circle cx="596" cy="150" r="2.5"/><circle cx="668" cy="98" r="3"/><circle cx="520" cy="212" r="2"/><circle cx="742" cy="136" r="2.5"/></g>
    <path d="M0 360 H1200 V420 H0 Z" fill="${BOIS2}"/><path d="M0 360 H1200" stroke="${O}" stroke-width="5"/><path d="M0 390 H1200 M180 360 V390 M430 390 V420 M690 360 V390 M960 390 V420 M1110 360 V390" stroke="#5f3517" stroke-width="4"/>
    <path d="M${xe - 6} 84 H1092 V362 H${xe - 6} Z" fill="${CR}" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>
    <path class="om-faisceau" d="M${L[0]} ${L[1]} L${xe} ${L[1] - hG} H1088 V358 H${L[0]} Z" fill="#ffe066" opacity=".3"/>
    ${im('chat', 880, 362 - 26 - hG, hG * 277 / 300, hG, 'om-ombre')}
    <path d="M${xp} 362 V${L[1] - 8}" stroke="${BOIS}" stroke-width="7"/>${im('chat', xp - hp * .46, L[1] - hp, hp * 277 / 300, hp, 'om-pantin')}
    <path d="M${L[0]} ${L[1]} L${xe} ${L[1] - hG}" stroke="#ffd43b" stroke-width="3.5" stroke-dasharray="10 7"/>
    ${lampe(L[0], L[1] - 10)}
    ${im('raton', 1012, 236, 156, 146, 'om-danse')}${im('chauve', 760, 92, 82, 40, 'om-vole')}
    ${lambrequin(1200, 60, 10)}
    <g transform="translate(1200 0) scale(-1 1)">${rideau(0, 62, 366, 2)}</g>
  </svg>`; };

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="18" fill="${O}"/><path d="M16 82 L84 18 V82 Z" fill="#ffe066" opacity=".9"/><path d="M42 82 V57" stroke="${RI}" stroke-width="6" stroke-linecap="round"/><path d="M82 82 V20" stroke="${RI}" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="82" r="7" fill="${OR}" stroke="#fff" stroke-width="3"/></svg>`;

  const oreilles = (x, y, r, c = O) => `<path d="M${x - r} ${y} V${y - r * 1.7} L${x - r * .4} ${y - r * .95} H${x + r * .4} L${x + r} ${y - r * 1.7} V${y} A${r} ${r} 0 0 1 ${x - r} ${y} Z" fill="${c}"/>`;
  const thal = (fill, s1, s2) => `<path d="M14 82 L84 82 L84 22 Z" fill="${fill}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M49 82 V52" stroke="${s1}" stroke-width="7" stroke-linecap="round"/><path d="M84 82 V22" stroke="${s2}" stroke-width="7" stroke-linecap="round"/>`;
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><rect x="8" y="10" width="84" height="82" rx="8" fill="${CR}" stroke="${O}" stroke-width="5"/><path d="M8 34 V18 Q8 10 16 10 H84 Q92 10 92 18 V34 Q78 46 70 32 Q60 46 50 32 Q40 46 30 32 Q22 46 8 34 Z" fill="${RI}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 80, num, 36, RI2)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe8c2')}<path d="M16 50 Q16 34 32 34 H68 Q84 34 84 50 Z" fill="${BOIS}" stroke="${O}" stroke-width="4"/><rect x="16" y="50" width="68" height="34" rx="4" fill="${BOIS}" stroke="${O}" stroke-width="4"/><rect x="43" y="44" width="14" height="16" rx="3" fill="${OR}" stroke="${O}" stroke-width="3.5"/><path d="M30 28 L50 10 L70 28" fill="none" stroke="${RI}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#5b2a63')}<path d="M12 90 L40 12 H88 Z" fill="#ffe066" opacity=".35"/>${[[36, 36, 17, '#ff8787'], [70, 30, 12, '#74c0fc'], [64, 66, 19, OR], [28, 72, 10, '#8ce99a']].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".85" stroke="#fff" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .2} q${r * .15} ${-r * .4} ${r * .5} ${-r * .45}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</svg>`,
    'om-taille': () => `<svg viewBox="0 0 100 100">${fond('#5b2a63')}<path d="M14 80 L88 22 V80 Z" fill="#ffe066" opacity=".55"/><rect x="62" y="16" width="30" height="66" rx="3" fill="${CR}" stroke="#fff" stroke-width="2"/>${oreilles(77, 66, 12)}<path d="M77 66 V80" stroke="${O}" stroke-width="16"/>${oreilles(42, 70, 6, '#fff')}<path d="M42 70 V80" stroke="#fff" stroke-width="8"/><circle cx="14" cy="80" r="7" fill="${OR}"/><path d="M34 90 h16 m-5 -4 l5 4 l-5 4 M36 86 l-4 4 l4 4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    'om-quotients': () => `<svg viewBox="0 0 100 100">${fond('#ffe3ec')}<path d="M12 78 L58 78 L58 34 Z" fill="${CR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M36 78 V55" stroke="${RI}" stroke-width="6" stroke-linecap="round"/><path d="M66 50 H88" stroke="${O}" stroke-width="5" stroke-linecap="round"/><rect x="68" y="24" width="18" height="18" rx="4" fill="${RI}" stroke="${O}" stroke-width="3"/><rect x="68" y="58" width="18" height="18" rx="4" fill="#fff" stroke="${O}" stroke-width="3" stroke-dasharray="4 3"/></svg>`,
    'om-droite': () => `<svg viewBox="0 0 100 100">${fond('#d0ebff')}<path d="M14 84 L90 84 L90 18 Z" fill="${CR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M44 84 L58 46" stroke="${RI}" stroke-width="7" stroke-linecap="round"/><path d="M90 84 V18" stroke="${BL}" stroke-width="7" stroke-linecap="round"/>${txt(28, 46, '?', 34, RI)}</svg>`,
    'om-rideau': () => `<svg viewBox="0 0 100 100">${fond('#fff3bf')}<path d="M14 82 H88" stroke="${RI}" stroke-width="7" stroke-linecap="round"/><path d="M14 82 L70 18" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M62 27 L88 82 M46 45 L63 82 M30 64 L39 82" stroke="${BL}" stroke-width="4" stroke-linecap="round"/>${[[30, 64], [46, 45], [62, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${OR}" stroke="${O}" stroke-width="3"/>`).join('')}</svg>`,
    'om-atelier': () => `<svg viewBox="0 0 100 100">${fond('#d3f9d8')}<path d="M26 58 L38 84 H14 Z M68 34 L92 84 H44 Z" fill="${RI}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="26" cy="53" r="7" fill="${CR}" stroke="${O}" stroke-width="3.5"/><circle cx="68" cy="25" r="12" fill="${CR}" stroke="${O}" stroke-width="4"/>${txt(28, 32, '×2', 22)}</svg>`,
    'om-spectacle': () => `<svg viewBox="0 0 100 100">${fond('#ffe8c2')}${thal('#fff3b0', BOIS2, '#2b8a3e')}<circle cx="84" cy="30" r="13" fill="#69b34c" stroke="${O}" stroke-width="3.5"/>${txt(30, 40, '?', 30, RI)}</svg>`
  };

  /* Malles des coulisses (jeu de tri) */
  const DESSIN = {
    'Théorème': `<path d="M66 100 L134 100 L134 58 Z" fill="${CR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M100 100 V79 M134 100 V58" stroke="${BL}" stroke-width="6" stroke-linecap="round"/>${txt(82, 78, '?', 24, RI)}`,
    'Réciproque': `<path d="M84 100 V58 M116 100 V58" stroke="${BL}" stroke-width="9" stroke-linecap="round"/>`,
    'Conséquence': `<path d="M80 100 L92 58 M120 100 L108 58" stroke="#e03131" stroke-width="9" stroke-linecap="round"/>`
  };
  ART.chest = label => `<div class="om-malle" aria-hidden="true"><svg viewBox="0 0 200 128"><path d="M12 52 Q12 10 54 10 H146 Q188 10 188 52 Z" fill="${RI}" stroke="${O}" stroke-width="6"/><rect x="12" y="48" width="176" height="74" rx="6" fill="${BOIS}" stroke="${O}" stroke-width="6"/><path d="M34 14 V122 M166 14 V122" stroke="${OR}" stroke-width="9"/><rect x="56" y="50" width="88" height="60" rx="8" fill="#fff" stroke="${O}" stroke-width="4"/>${DESSIN[label] || ''}</svg><span class="om-malle-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : la scène vide */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="omBul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b2a63"/><stop offset="1" stop-color="#a4649f"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#omBul)"/><path d="M400 470 L190 60 H610 Z" fill="#ffe066" opacity=".16"/><path d="M0 440 H800 V500 H0 Z" fill="${BOIS2}"/><path d="M0 440 H800" stroke="${O}" stroke-width="5"/>
    ${im('raton', 596, 322, 130, 122)}${im('polichinelle', 92, 306, 80, 142)}${im('masques', 330, 176, 140, 103, '', ' opacity=".28"')}</svg>`;

  /* Le projecteur (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M44 -24 L58 -30 V30 L44 24 Z" fill="#ffe066"/><rect x="-24" y="-19" width="68" height="38" rx="9" fill="#5c5470"/><path d="M-8 -19 V19 M8 -19 V19" fill="none"/></g>
    <path d="M-30 56 L-12 6 H12 L30 56 Z" fill="${RI}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle r="9" fill="${OR}" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('raton.png', 'Cartoon Raccoon', 'GDJ', '267840/cartoon-raccoon', 'Mascotte, scène du chapitre, carte du carnet de cours, mini-jeux'),
    cr('masques.png', 'Theatre Masks', 'wasat', '27930/theatre-masks', 'Carnet de cours, Les bulles du spectacle'),
    cr('projecteur.png', 'Theater or studio spotlight on tripod', 'Juhele', '284957/theater-or-studio-spotlight-on-tripod', 'Les grands décors'),
    cr('chauve.png', 'Cute Bat', 'SunKing2', '334259/cute-bat', 'Scène du chapitre, La tringle penchée'),
    cr('polichinelle.png', 'punch', 'bedpanner', '167667/punch', 'Les bulles du spectacle, Le rideau partagé'),
    cr('chat.png', 'Cat silhouette (recolorée)', 'AdamStanislav', '1198/cat-silhouette', 'Scène du chapitre, L’ombre à la bonne taille'),
    cr('corbeau.png', 'Crow Silhouette (recolorée)', 'GDJ', '254449/crow-silhouette', 'L’ombre à la bonne taille'),
    cr('lapin.png', 'Rabbit Silhouette (recolorée)', 'kuba', '116629/rabbit-silhouette', 'L’ombre à la bonne taille'),
    cr('dragon.png', 'Horned Dragon Silhouette (recolorée)', 'GDJ', '260580/horned-dragon-silhouette', 'L’ombre à la bonne taille')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.theatre = ART;
})(window.MJ);
