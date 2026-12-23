/* Univers « La Forteresse des angles » (5e · chapitre 9 Utiliser les angles).
   Un château fort : remparts, pont-levis, chevaliers, trébuchet, dragon, bannières.
   Palette : ciel clair, pierre grise, rouge royal, or, violet nuit. Contours violet très foncé. */
(function (MJ) {
  const O = '#2b2230';
  const ART = {};
  const IMG = 'img/chateau/';
  ART.img = {
    chevalier: IMG + 'chevalier.png', chevaliere: IMG + 'chevaliere.png', garde: IMG + 'garde.png', heraut: IMG + 'heraut.png',
    dragon: IMG + 'dragon.png', chateau: IMG + 'chateau.png', trebuchet: IMG + 'trebuchet.png', bouclier: IMG + 'bouclier.png',
    blason: IMG + 'blason.png', couronne: IMG + 'couronne.png', parchemin: IMG + 'parchemin.png', cheval: IMG + 'cheval.png'
  };
  ART.img.carnet = ART.img.parchemin;   // image du carnet de cours
  ART.img.guide = ART.img.heraut;       // image à droite de la carte du carnet
  ART.mascot = ART.img.chevalier;
  ART.mascotAlt = 'Le petit chevalier au casque à plume rouge, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  /* Un rempart à créneaux : coin haut gauche (x, y), largeur w, hauteur hh */
  ART.rempart = (x, y, w, hh, n = 6, c = '#a9a5b8') => {
    const p = w / (2 * n - 1), cr = p * .8;
    let d = `M${x} ${y + hh} V${y}`;
    for (let i = 0; i < n; i++) d += ` h${p} ${i < n - 1 ? `v${cr} h${p} v${-cr}` : ''}`;
    let s = `<path d="${d} V${y + hh} Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    for (let r = 0, yy = y + cr + 14; yy < y + hh - 8; r++, yy += 22) for (let xx = x + 10 + (r % 2) * 22; xx < x + w - 26; xx += 44) s += `<path d="M${xx} ${yy} h18" stroke="#7f7a92" stroke-width="3" stroke-linecap="round"/>`;
    return s;
  };
  const banniere = (x, y, c, cl = '') => `<g class="cf-ban ${cl}" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y} h34 v58 l-17 -13 l-17 13 z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 8} ${y + 34} L${x + 17} ${y + 12} L${x + 26} ${y + 34}" fill="none" stroke="#f2b632" stroke-width="4"/></g>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un château fort sur sa colline, un rempart avec un pont-levis à moitié levé qui forme un angle, des chevaliers, un trébuchet et un dragon vert">
    <defs><linearGradient id="cfCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c9f0"/><stop offset="1" stop-color="#fdf1dc"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#cfCiel)"/>
    <g class="cf-nuages" fill="#fff" opacity=".9"><ellipse cx="640" cy="56" rx="62" ry="18"/><ellipse cx="682" cy="44" rx="38" ry="20"/><ellipse cx="930" cy="92" rx="54" ry="15"/><ellipse cx="180" cy="190" rx="60" ry="14"/></g>
    <path d="M0 290 Q180 220 420 268 T820 250 T1200 240 V420 H0 Z" fill="#8fbf6a" stroke="${O}" stroke-width="5"/>
    <image href="${ART.img.chateau}" x="985" y="20" width="210" height="280"/>
    <!-- rempart et pont-levis -->
    ${ART.rempart(640, 170, 300, 170, 8)}
    <path d="M700 340 v-66 a34 34 0 0 1 68 0 v66 z" fill="#3a2f45" stroke="${O}" stroke-width="4"/>
    ${banniere(800, 214, '#a61e2e')}${banniere(872, 214, '#5f3dc4', 'cf-b2')}
    <path d="M0 340 H1200 V420 H0 Z" fill="#7aa95a" stroke="${O}" stroke-width="4"/>
    <path d="M470 344 H700 V384 H440 Z" fill="#5aa9d6" stroke="${O}" stroke-width="4"/>
    <path d="M700 338 H520" stroke="${O}" stroke-width="3" stroke-dasharray="8 7"/>
    <g class="cf-pont"><path d="M712 262 L560 252" stroke="#6b6478" stroke-width="4" stroke-dasharray="9 5"/><path d="M700 338 L556 250" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M700 338 L556 250" stroke="#b9783f" stroke-width="13" stroke-linecap="round"/></g>
    <path d="M640 338 A60 60 0 0 1 649 307" fill="none" stroke="#c92a2a" stroke-width="5"/>${txt(612, 330, '32°', 24, '#c92a2a')}
    <!-- personnages -->
    <image href="${ART.img.cheval}" x="40" y="306" width="104" height="92" class="cf-trot"/>
    <image href="${ART.img.garde}" x="215" y="292" width="90" height="116"/>
    <image href="${ART.img.chevaliere}" x="350" y="296" width="70" height="114"/>
    <image href="${ART.img.trebuchet}" x="800" y="262" width="150" height="142"/>
    <image href="${ART.img.dragon}" x="505" y="62" width="104" height="172" class="cf-dragon"/>
  </svg>`;

  /* Icône du chapitre : une tour et un angle */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#dbe7f7" stroke="${O}" stroke-width="4"/>
    ${ART.rempart(52, 22, 32, 58, 3)}<path d="M52 78 L18 50" stroke="#b9783f" stroke-width="7" stroke-linecap="round"/><path d="M14 80 H88" stroke="${O}" stroke-width="4"/><path d="M30 79 A24 24 0 0 1 34 64" fill="none" stroke="#c92a2a" stroke-width="5"/></svg>`;

  const epee = (x, y, a, l = 74) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-l / 2} 0 H${l / 2 - 6} l6 3 l-6 3 H${-l / 2} z" transform="translate(0 -3)" fill="#e9edf3" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${-l / 2} -11 v22" stroke="#f2b632" stroke-width="6" stroke-linecap="round"/><path d="M${-l / 2 - 14} 0 h12" stroke="#7a4a1e" stroke-width="7" stroke-linecap="round"/></g>`;

  /* Icônes des jeux */
  ART.icon = {
    'cf-lanterne': () => `<svg viewBox="0 0 100 100">${fond('#33406b')}<path d="M36 70 L92 22 L92 58 Z" fill="#ffd84d" opacity=".85"/><path d="M14 90 V52 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 V90 Z" fill="#b9c0cc" stroke="${O}" stroke-width="3.5" stroke-linejoin="round" transform="translate(-6 0)"/><circle cx="36" cy="66" r="7" fill="#ff922b" stroke="${O}" stroke-width="3"/></svg>`,
    /* Exercice de cours : un étendard avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M14 12 h72" stroke="#7a4a1e" stroke-width="7" stroke-linecap="round"/><path d="M22 14 h56 v74 l-28 -18 l-28 18 z" fill="#a61e2e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(50, 56, num, 34, '#ffe08a')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="6" y="22" width="62" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M37 24 v28" stroke="${O}" stroke-width="3"/>${txt(22, 43, '60°', 14, '#a61e2e')}<path d="M43 47 H63 M43 47 L55 30" stroke="${O}" stroke-width="3" stroke-linecap="round"/></g>
      <g transform="rotate(8 64 72)"><rect x="32" y="56" width="62" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M63 58 v28" stroke="${O}" stroke-width="3"/><path d="M37 82 H59 M48 82 L41 64" stroke="${O}" stroke-width="3" stroke-linecap="round"/>${txt(78, 77, '110°', 13, '#1864ab')}</g></svg>`,
    /* Tri : deux droites et une sécante, deux angles colorés */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dbe7f7')}<path d="M40 66 l9.500 -16.500 A19 19 0 0 1 59 66 z" fill="#c92a2a"/><path d="M57 36 l-9.500 16.500 A19 19 0 0 1 38 36 z" fill="#1864ab"/><path d="M14 66 H86 M14 36 H86 M28 87 L70 14" stroke="${O}" stroke-width="4" stroke-linecap="round"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#ffe3c2')}<image href="${ART.img.dragon}" x="10" y="28" width="42" height="62"/><circle cx="70" cy="34" r="17" fill="#ffb347" stroke="${O}" stroke-width="3"/>${txt(70, 40, '35°', 14)}<circle cx="72" cy="72" r="12" fill="#ffd9a0" stroke="${O}" stroke-width="3"/></svg>`,
    pontlevis: () => `<svg viewBox="0 0 100 100">${fond('#dbe7f7')}${ART.rempart(62, 20, 28, 60, 3)}<path d="M8 80 H92" stroke="${O}" stroke-width="4"/><path d="M62 78 L20 40" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M62 78 L20 40" stroke="#b9783f" stroke-width="6" stroke-linecap="round"/><path d="M32 79 A30 30 0 0 1 40 58" fill="none" stroke="#c92a2a" stroke-width="4"/>${txt(24, 72, '?', 18, '#c92a2a')}</svg>`,
    epees: () => `<svg viewBox="0 0 100 100">${fond('#f4e6ea')}${epee(50, 52, 35)}${epee(50, 52, 145)}${txt(50, 28, '110°', 15, '#c92a2a')}${txt(50, 88, '?', 18, '#1864ab')}</svg>`,
    trebuchet: () => `<svg viewBox="0 0 100 100">${fond('#e4f1da')}<image href="${ART.img.trebuchet}" x="10" y="14" width="80" height="76"/></svg>`,
    messager: () => `<svg viewBox="0 0 100 100">${fond('#fdf1dc')}<image href="${ART.img.parchemin}" x="16" y="10" width="58" height="80"/>${txt(46, 48, 'donc', 14)}${txt(46, 66, '= 58°', 15, '#a61e2e')}</svg>`,
    macon: () => `<svg viewBox="0 0 100 100">${fond('#dbe7f7')}<path d="M12 72 H88" stroke="#7f7a92" stroke-width="12"/><path d="M12 40 L88 24" stroke="#7f7a92" stroke-width="12"/><path d="M12 72 H88 M12 40 L88 24" stroke="#c9c5d6" stroke-width="6" stroke-dasharray="12 4"/><path d="M30 90 L64 12" stroke="#5f3dc4" stroke-width="4"/>${txt(76, 58, '// ?', 17, '#a61e2e')}</svg>`
  };

  /* Bannière (pour le jeu de tri) */
  ART.chest = label => `<div class="cf-banniere" aria-hidden="true">
    <svg viewBox="0 0 220 120"><path d="M8 12 h204" stroke="#7a4a1e" stroke-width="9" stroke-linecap="round"/><path d="M20 14 h180 v96 l-45 -20 l-45 20 l-45 -20 l-45 20 z" fill="#a61e2e" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M34 26 h152" stroke="#f2b632" stroke-width="4"/></svg>
    <span class="cf-ban-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : le dragon devant les remparts */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#cfe0f6"/><path d="M0 330 Q200 270 400 310 T800 290 V500 H0 Z" fill="#a9cf85"/>
    <image href="${ART.img.chateau}" x="610" y="160" width="170" height="226" opacity=".65"/>
    ${ART.rempart(0, 420, 800, 90, 14)}
    <image href="${ART.img.dragon}" x="20" y="250" width="120" height="190"/></svg>`;

  /* Arbalète (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M22 -34 Q44 0 22 34" fill="none" stroke="${O}" stroke-width="9"/><path d="M22 -34 Q44 0 22 34" fill="none" stroke="#b9783f" stroke-width="5"/><path d="M22 -34 L0 0 L22 34" fill="none" stroke="#fff" stroke-width="2"/>
      <rect x="-24" y="-7" width="62" height="14" rx="5" fill="#8a5426" stroke="${O}" stroke-width="3.5"/><path d="M0 0 H50" stroke="#e9edf3" stroke-width="4"/><path d="M46 -7 L58 0 L46 7 Z" fill="#e9edf3" stroke="${O}" stroke-width="2.5"/></g>
    <circle r="13" fill="#f2b632" stroke="${O}" stroke-width="4"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('chevalier.png', 'Golden Haired Knight Kid', 'GDJ', '294202/blonde-knight-kid', 'Mascotte : page du chapitre et écrans de fin'),
    cr('chevaliere.png', 'Woman knight warrior in armor, holding a sword', 'Juhele', '293914/woman-knight-warrior-in-armor-holding-a-sword', 'Scène du chapitre, le duel des épées'),
    cr('garde.png', 'Knight warrior in armor, holding battle-axe', 'Juhele', '293903/knight-warrior-in-armor-holding-battleaxe', 'Scène du chapitre, le maître maçon'),
    cr('heraut.png', 'Female Knight Holding Up Sign', 'GDJ', '305635/female-knight-holding-up-sign', 'Carte du carnet de cours'),
    cr('dragon.png', 'Happy Cute Green Dragon Spewing Fire Flame', 'qubodup', '352668/happy-cute-green-dragon-spewing-fire-flame', 'Scène du chapitre, les bulles du dragon'),
    cr('chateau.png', 'Castle (color)', 'mystica', '15794/castle-color', 'Scène du chapitre, les bulles du dragon'),
    cr('trebuchet.png', 'Trebuchet', 'hextrust', '48559/trebuchet', 'Scène du chapitre, le tir au trébuchet'),
    cr('bouclier.png', 'Classic Medieval Shield', 'Gribba', '169239/classic-medieval-shield', 'Le duel des épées'),
    cr('blason.png', 'swords and shield', 'ryanlerch', '4258/swords-and-shield', 'Le duel des épées'),
    cr('couronne.png', 'Crown', 'Anonyme (dessin de Franck Doucet)', '23859/crown', 'Le parchemin du roi'),
    cr('parchemin.png', 'Scroll 2', 'Arvin61r58', '271009/scroll-2', 'Carnet de cours, le parchemin du roi'),
    cr('cheval.png', 'Horse', 'Jurgentje', '28717/horse', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.chateau = ART;
})(window.MJ);
