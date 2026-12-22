/* Univers « Le Grand Prix des proportions » (5e · chapitre 11 Étudier des situations de proportionnalité).
   Un circuit automobile : piste, vibreurs rouge et blanc, tribune, feux de départ, stand et bolides.
   Palette : rouge course, jaune, gris asphalte, bleu ciel. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#1f2430'; // couleur des contours
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/grandprix/. */
  const IMG = 'img/grandprix/';
  ART.img = {
    pilote: IMG + 'pilote.png', mecano: IMG + 'mecano.png', bolide: IMG + 'bolide.png', casque: IMG + 'casque.png', drapeau: IMG + 'drapeau.png',
    trophee: IMG + 'trophee.png', chrono: IMG + 'chrono.png', pneu: IMG + 'pneu.png', kart: IMG + 'kart.png',
    voitureJaune: IMG + 'voiture-jaune.png', voitureBleue: IMG + 'voiture-bleue.png', voitureVerte: IMG + 'voiture-verte.png', voitureRose: IMG + 'voiture-rose.png'
  };
  ART.img.carnet = ART.img.casque;    // image du carnet de cours
  ART.img.guide = ART.img.mecano;     // image à droite de la carte du carnet
  ART.mascot = ART.img.pilote;
  ART.mascotAlt = 'Turbo, la petite pilote en voiture rouge, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const vibreur = (y, h = 14) => Array.from({ length: 30 }, (_, i) => `<rect x="${i * 40}" y="${y}" width="40" height="${h}" fill="${i % 2 ? '#fff' : '#d7263d'}"/>`).join('') + `<path d="M0 ${y} H1200 M0 ${y + h} H1200" stroke="${O}" stroke-width="3"/>`;
  /* Damier de l'arche d'arrivée */
  const damier = (x, y, n, m, c) => Array.from({ length: n * m }, (_, i) => `<rect x="${x + (i % n) * c}" y="${y + Math.floor(i / n) * c}" width="${c}" height="${c}" fill="${((i % n) + Math.floor(i / n)) % 2 ? '#fff' : O}"/>`).join('');
  const COULEURS = ['#d7263d', '#ffd23f', '#1d8fd1', '#fff', '#3fa34d', '#ff8c42'];

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un circuit automobile : une piste, une tribune pleine de spectateurs, une arche à damier, des feux de départ et des voitures de course">
    <defs><linearGradient id="gpCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6ff"/><stop offset="1" stop-color="#f3fbff"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#gpCiel)"/>
    <g class="gp-nuages" fill="#fff"><ellipse cx="170" cy="52" rx="70" ry="20"/><ellipse cx="215" cy="38" rx="40" ry="20"/><ellipse cx="960" cy="46" rx="70" ry="18"/><ellipse cx="1010" cy="34" rx="38" ry="18"/></g>
    <path d="M0 262 Q180 214 380 250 T800 244 T1200 236 V330 H0 Z" fill="#7ccf6a" stroke="${O}" stroke-width="4"/>
    <!-- tribune -->
    <path d="M600 112 L880 92 V112 L600 132 Z" fill="#d7263d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M616 130 V270 M866 112 V270" stroke="${O}" stroke-width="7"/>
    ${[0, 1, 2, 3].map(r => `<rect x="${622 - r * 4}" y="${152 + r * 28}" width="${240 + r * 8}" height="28" fill="${r % 2 ? '#c4ccd8' : '#dfe5ee'}" stroke="${O}" stroke-width="3"/>
      ${Array.from({ length: 11 }, (_, i) => `<circle cx="${636 + i * 21.5}" cy="${160 + r * 28}" r="8" fill="${['#f6c9a0', '#8d5a3a', '#e0a878'][(i + r) % 3]}" stroke="${O}" stroke-width="2"/><path d="M${626 + i * 21.5} ${180 + r * 28} q10 -16 20 0 z" fill="${COULEURS[(i * 2 + r) % 6]}" stroke="${O}" stroke-width="2"/>`).join('')}`).join('')}
    <!-- arche d'arrivée -->
    <path d="M916 330 V120 M1160 330 V120" stroke="${O}" stroke-width="14"/><path d="M916 330 V120 M1160 330 V120" stroke="#ffd23f" stroke-width="8"/>
    ${damier(910, 90, 16, 2, 16)}<rect x="910" y="90" width="256" height="32" fill="none" stroke="${O}" stroke-width="4"/>
    <!-- feux de départ -->
    <path d="M552 300 V150" stroke="${O}" stroke-width="7"/><rect x="534" y="122" width="36" height="96" rx="10" fill="#3a4150" stroke="${O}" stroke-width="4"/>
    <circle class="gp-feu gp-f1" cx="552" cy="141" r="11" fill="#ff3b4e"/><circle class="gp-feu gp-f2" cx="552" cy="170" r="11" fill="#ffd23f"/><circle class="gp-feu gp-f3" cx="552" cy="199" r="11" fill="#3fdc6a"/>
    <!-- piste -->
    <rect x="0" y="300" width="1200" height="120" fill="#5b6270"/>
    ${vibreur(290)}
    <path d="M0 362 H1200" stroke="#fff" stroke-width="5" stroke-dasharray="44 30" class="gp-bande"/>
    <image href="${ART.img.voitureVerte}" x="60" y="310" width="92" height="46" class="gp-roule gp-r1"/>
    <image href="${ART.img.voitureRose}" x="330" y="310" width="92" height="46" class="gp-roule gp-r2"/>
    <image href="${ART.img.bolide}" x="190" y="352" width="260" height="64" class="gp-roule gp-r3"/>
    <image href="${ART.img.kart}" x="640" y="340" width="96" height="72" class="gp-roule gp-r2"/>
  </svg>`;

  /* Icône du chapitre : un compteur de vitesse */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#ffd23f" stroke="${O}" stroke-width="4"/>
    <path d="M18 66 A33 33 0 1 1 82 66 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M24 58 h7 M31 38 l5 5 M50 30 v7 M69 38 l-5 5 M76 58 h-7" stroke="${O}" stroke-width="3"/>
    <path d="M50 62 L68 42" stroke="#d7263d" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="62" r="6" fill="${O}"/>
    ${txt(50, 86, '× 1,2', 15)}
  </svg>`;

  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : le panneau de stand avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">
      <path d="M50 66 V94" stroke="${O}" stroke-width="9"/><path d="M50 66 V93" stroke="#d7263d" stroke-width="4"/>
      <rect x="12" y="10" width="76" height="58" rx="8" fill="${O}"/><rect x="18" y="16" width="64" height="46" rx="4" fill="#ffd23f"/>
      ${txt(50, 51, num, String(num).length > 2 ? 27 : 34)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-12 34 52)"><rect x="6" y="34" width="58" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M35 36 v26" stroke="${O}" stroke-width="3"/>${txt(20, 54, '30', 13, '#1d5fbf')}${txt(50, 54, '12', 14, '#d7263d')}</g>
      <g transform="rotate(10 68 50)"><rect x="36" y="38" width="62" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M71 40 v26" stroke="${O}" stroke-width="3"/>${txt(53, 51, '50 %', 11, '#d7263d')}${txt(53, 63, 'de 24', 10)}${txt(85, 58, '9', 14, '#1d5fbf')}</g></svg>`,
    /* Tri : deux garages */
    tri: () => `<svg viewBox="0 0 100 100">${fond('#dff1fb')}
      ${[['#3fa34d', 12, '='], ['#d7263d', 53, '≠']].map(([c, x, s]) => `<path d="M${x} 82 V44 L${x + 17} 30 L${x + 35} 44 V82 Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="${x + 6}" y="52" width="23" height="30" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(x + 17.5, 74, s, 20)}`).join('')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe9fb')}
      <circle cx="32" cy="34" r="17" fill="#fff" fill-opacity=".8" stroke="${O}" stroke-width="3"/><circle cx="68" cy="28" r="13" fill="#fff" fill-opacity=".8" stroke="${O}" stroke-width="3"/>${txt(32, 39, '6 €', 13)}${txt(68, 33, '32', 12)}
      <image href="${ART.img.voitureJaune}" x="16" y="56" width="68" height="34"/></svg>`,
    'gp-stand': () => `<svg viewBox="0 0 100 100">${fond('#ffe9a8')}
      <rect x="18" y="22" width="34" height="62" rx="5" fill="#d7263d" stroke="${O}" stroke-width="4"/><rect x="24" y="29" width="22" height="16" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(35, 42, '? L', 11)}
      <path d="M52 40 h12 v28 a6 6 0 0 0 12 0 V40 l-8 -10" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 84 H88" stroke="${O}" stroke-width="4"/></svg>`,
    'gp-turbo': () => `<svg viewBox="0 0 100 100">${fond('#5b6270')}
      <path d="M8 50 H92" stroke="#fff" stroke-width="3" stroke-dasharray="10 7"/><image href="${ART.img.voitureJaune}" x="34" y="14" width="56" height="28"/><image href="${ART.img.voitureBleue}" x="12" y="58" width="56" height="28"/>
      ${txt(20, 35, '%', 24, '#ffd23f')}</svg>`,
    'gp-boutique': () => `<svg viewBox="0 0 100 100">${fond('#dff1fb')}
      <path d="M14 50 L48 16 H84 V52 L50 86 Z" fill="#ffd23f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="73" cy="27" r="5" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 58, '−25 %', 17, '#d7263d')}</svg>`,
    'gp-plan': () => `<svg viewBox="0 0 100 100">${fond('#eef7e8')}
      <path d="M22 44 C16 22 40 18 50 28 S84 18 82 40 S60 48 48 52 S26 60 22 44 Z" fill="none" stroke="${O}" stroke-width="10"/><path d="M22 44 C16 22 40 18 50 28 S84 18 82 40 S60 48 48 52 S26 60 22 44 Z" fill="none" stroke="#8a92a1" stroke-width="5"/>
      <rect x="12" y="66" width="76" height="20" fill="#ffd23f" stroke="${O}" stroke-width="3"/><path d="M22 66 v9 M34 66 v6 M46 66 v9 M58 66 v6 M70 66 v9 M80 66 v6" stroke="${O}" stroke-width="2"/></svg>`,
    'gp-telemetrie': () => `<svg viewBox="0 0 100 100">${fond('#fff')}
      <path d="M36 16 V80 M52 16 V80 M68 16 V80 M84 16 V80 M20 64 H88 M20 48 H88 M20 32 H88" stroke="#c9d1dc" stroke-width="2"/><path d="M20 14 V80 H90" fill="none" stroke="${O}" stroke-width="4"/>
      <path d="M20 80 L84 24" stroke="#d7263d" stroke-width="4"/>${[[36, 66], [52, 52], [68, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#1d5fbf" stroke="${O}" stroke-width="2"/>`).join('')}</svg>`
  };

  /* Garage (pour le jeu de tri), avec son enseigne */
  ART.chest = label => `<div class="gp-garage" aria-hidden="true">
    <svg viewBox="0 0 220 140">
      <path d="M8 136 V50 L110 8 L212 50 V136 Z" fill="${/^Pas/.test(label) ? '#d7263d' : '#3fa34d'}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="34" y="78" width="152" height="58" fill="#3a4150" stroke="${O}" stroke-width="4"/>
      <path d="M34 90 H186 M34 102 H186" stroke="#5b6270" stroke-width="4"/>
      <image href="${/^Pas/.test(label) ? ART.img.voitureRose : ART.img.voitureVerte}" x="64" y="96" width="92" height="42"/>
    </svg><span class="gp-enseigne">${label}</span></div>`;

  /* Décor du jeu de bulles : la station de lavage */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#cfeefb"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 80} 0 V440" stroke="#b6e0f2" stroke-width="3"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${i * 80} H800" stroke="#b6e0f2" stroke-width="3"/>`).join('')}
    <g stroke="${O}" stroke-width="4"><rect x="16" y="120" width="54" height="320" rx="20" fill="#d7263d"/><rect x="730" y="120" width="54" height="320" rx="20" fill="#1d8fd1"/></g>
    <g stroke="#fff" stroke-width="5" opacity=".7"><path d="M24 160 L62 190 M24 210 L62 240 M24 260 L62 290 M24 310 L62 340 M24 360 L62 390"/><path d="M738 160 L776 190 M738 210 L776 240 M738 260 L776 290 M738 310 L776 340 M738 360 L776 390"/></g>
    <rect x="0" y="436" width="800" height="64" fill="#5b6270" stroke="${O}" stroke-width="4"/>
    <image href="${ART.img.voitureJaune}" x="120" y="428" width="140" height="70"/><image href="${ART.img.voitureBleue}" x="540" y="428" width="140" height="70"/>
  </svg>`;

  /* Lance de lavage (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="-4" y="-9" width="46" height="18" rx="5" fill="#ffd23f" stroke="${O}" stroke-width="4"/><path d="M40 -8 L54 -14 V14 L40 8 Z" fill="#d7263d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>
    <circle r="20" fill="#3a4150" stroke="${O}" stroke-width="4"/><circle r="8" fill="#8fd6ff"/>
  </svg>`;

  const cr = (fichier, titre, auteur, page, usage, vignette) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${page}`, licence: 'CC0 1.0 (domaine public)', usage, vignette });
  ART.credits = [
    cr('pilote.png', 'Car racer-The Girl', 'culturalibre', '354646/car-racer-the-girl', 'Mascotte : page du chapitre et écrans de fin'),
    cr('mecano.png', 'Cartoon Monkey with Wrench', 'bnielsen', '101335/cartoon-monkey-with-wrench', 'Carte du carnet de cours'),
    cr('casque.png', 'Racing Helmet', 'gnokii', '172011/racing-helmet', 'Carnet de cours, la boutique du circuit'),
    cr('bolide.png', 'Race Car', 'karthikeyan', '173850/race-car', 'Scène du chapitre'),
    cr('kart.png', 'goKart', 'TomBrough', '17272/gokart', 'Scène du chapitre, la boutique du circuit'),
    cr('drapeau.png', 'Checkered Flag', 'Sev', '211403/checkered-flag', 'L’arrêt au stand, la boutique du circuit'),
    cr('trophee.png', 'trophy', 'hatalar205', '170859/trophy', 'La boutique du circuit'),
    cr('chrono.png', 'Stopwatch', 'Rob_Fenwitch', '153577/stopwatch', 'La boutique du circuit'),
    cr('pneu.png', 'Tire', 'barretr', '188729/tire', 'La boutique du circuit'),
    cr('voiture-jaune.png', 'Yellow Racing Car (Top View)', 'qubodup', '190171/yellow-racing-car-top-view', 'Le turbo des pourcentages, l’arrêt au stand, la station de lavage'),
    cr('voiture-bleue.png', 'Blue Racing Car (Top View)', 'qubodup', '190179/blue-racing-car-top-view', 'Le turbo des pourcentages, la station de lavage'),
    cr('voiture-verte.png', 'Green Racing Car (Top View)', 'qubodup', '190176/green-racing-car-top-view', 'Scène du chapitre, les garages'),
    cr('voiture-rose.png', 'Pink Racing Car (Top View)', 'qubodup', '190174/pink-racing-car-top-view', 'Scène du chapitre, les garages')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.grandprix = ART;
})(window.MJ);
