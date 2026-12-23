/* Univers « La Ruche des triangles » (5e · chapitre 2 Utiliser les triangles).
   Une ruche dans un pré fleuri : abeilles, reine, apicultrice, ours gourmand, pots de miel, alvéoles.
   Palette : ciel clair, pré vert, miel, brun de la ruche. Contours brun foncé. */
(function (MJ) {
  const O = '#3b2412';
  const ART = {};
  const IMG = 'img/ruche/';
  ART.img = Object.fromEntries(['mascotte', 'abeille', 'bourdon', 'reine', 'ruche', 'ours', 'apicultrice', 'alveoles', 'tournesol', 'fleur', 'tulipe', 'pot', 'marguerite'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.alveoles;    // image du carnet de cours
  ART.img.guide = ART.img.apicultrice;  // image à droite de la carte du carnet
  ART.mascot = ART.img.mascotte;
  ART.mascotAlt = 'Mélie l’abeille, appuyée sur son pot de miel, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  /* Une alvéole (hexagone) de centre (x, y) et de rayon r */
  const hexa = (x, y, r, c = '#ffc93c', w = 4) => `<polygon points="${[0, 1, 2, 3, 4, 5].map(i => `${(x + r * Math.cos((i * 60 + 30) * Math.PI / 180)).toFixed(1)},${(y + r * Math.sin((i * 60 + 30) * Math.PI / 180)).toFixed(1)}`).join(' ')}" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un pré fleuri avec une ruche. Une abeille vole entre trois fleurs A, B et C : son trajet dessine un triangle. Un ours mange du miel.">
    <defs><linearGradient id="ruCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aee1f9"/><stop offset="1" stop-color="#fff6d6"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#ruCiel)"/>
    <circle cx="1090" cy="70" r="40" fill="#ffd54f"/><circle cx="1090" cy="70" r="54" fill="#ffd54f" opacity=".3"/>
    <g class="ru-nuages" fill="#fff" opacity=".9"><ellipse cx="560" cy="50" rx="62" ry="17"/><ellipse cx="600" cy="38" rx="38" ry="19"/><ellipse cx="900" cy="84" rx="52" ry="14"/></g>
    <path d="M0 290 Q200 230 430 276 T830 262 T1200 270 V420 H0 Z" fill="#a5d66f" stroke="${O}" stroke-width="4"/>
    <path d="M0 356 Q300 326 640 350 T1200 344 V420 H0 Z" fill="#7dbb4b" stroke="${O}" stroke-width="4"/>
    ${im('ruche', 540, 200, 240, 154)}
    ${im('tulipe', 330, 296, 40, 100)}${im('fleur', 800, 246, 60, 124)}${im('ours', 60, 304, 106, 104)}${im('tulipe', 190, 316, 36, 90)}
    <!-- le vol en triangle -->
    <polygon points="480,332 900,332 800,110" fill="#ffc93c" fill-opacity=".22" stroke="#c2410c" stroke-width="5" stroke-dasharray="13 10" stroke-linejoin="round" class="ru-vol"/>
    <path d="M536 332 A56 56 0 0 0 526 299" fill="none" stroke="#1864ab" stroke-width="5"/><path d="M850 332 A50 50 0 0 1 880 286" fill="none" stroke="#2b8a3e" stroke-width="5"/><path d="M768 141 A46 46 0 0 0 819 153" fill="none" stroke="#c92a2a" stroke-width="5"/>
    ${im('tournesol', 446, 298, 68, 68)}${im('tournesol', 866, 298, 68, 68)}${im('tournesol', 766, 76, 68, 68)}
    ${txt(480, 392, 'A', 28)}${txt(900, 392, 'B', 28)}${txt(800, 68, 'C', 28)}
    ${im('bourdon', 600, 150, 78, 47, 'ru-bourdon')}${im('abeille', 910, 170, 66, 56, 'ru-plane')}
  </svg>`;

  /* Icône du chapitre : une alvéole et un triangle */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">${hexa(50, 50, 45, '#ffc93c', 5)}<path d="M26 66 H76 L58 28 Z" fill="#fff8e1" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M58 28 V66" stroke="#c92a2a" stroke-width="4"/></svg>`;

  /* Icônes des jeux */
  ART.icon = {
    'ru-carte': () => `<svg viewBox="0 0 100 100">${fond('#fff3c4')}<rect x="12" y="20" width="76" height="60" rx="8" fill="#fff" stroke="${O}" stroke-width="4"/><image href="${ART.img.abeille}" x="14" y="30" width="34" height="38"/><path d="M52 70 H82 L67 32 Z" fill="#ffc93c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M55 49 l8 4 M79 49 l-8 4" stroke="#c92a2a" stroke-width="3"/></svg>`,
    exo: num => `<svg viewBox="0 0 100 100">${hexa(50, 50, 44, '#ffc93c')}${hexa(50, 50, 31, '#fff3c4', 3)}${txt(50, 62, num, 34, '#a1470b')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="6" y="22" width="62" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M37 24 v28" stroke="${O}" stroke-width="3"/>${txt(22, 43, '70°', 14, '#a1470b')}<path d="M42 48 H64 L52 28 Z" fill="#ffc93c" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/></g>
      <g transform="rotate(8 64 72)"><rect x="32" y="56" width="62" height="32" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M63 58 v28" stroke="${O}" stroke-width="3"/><path d="M37 82 H59 L37 62 Z" fill="#ffc93c" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>${txt(78, 77, '40°', 14, '#1864ab')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#e3f4d3')}<rect x="14" y="22" width="68" height="13" rx="6" fill="#f6b73c" stroke="${O}" stroke-width="3"/><rect x="14" y="44" width="40" height="13" rx="6" fill="#f08c5a" stroke="${O}" stroke-width="3"/><rect x="14" y="66" width="24" height="13" rx="6" fill="#8cc152" stroke="${O}" stroke-width="3"/>${txt(72, 78, '?', 30, '#a1470b')}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#d5effb')}${im('pot', 10, 40, 38, 50)}<circle cx="68" cy="32" r="18" fill="#ffc93c" stroke="${O}" stroke-width="3"/>${txt(68, 38, '60°', 14)}<circle cx="72" cy="72" r="12" fill="#ffe08a" stroke="${O}" stroke-width="3"/></svg>`,
    'ru-danse': () => `<svg viewBox="0 0 100 100">${fond('#fff3c4')}<path d="M14 80 H86 L62 24 Z" fill="#ffd54f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M62 16 V88" stroke="#c92a2a" stroke-width="4"/><path d="M62 70 h10 v10" fill="none" stroke="#c92a2a" stroke-width="3"/>${im('abeille', 10, 14, 38, 32)}</svg>`,
    'ru-fils': () => `<svg viewBox="0 0 100 100">${fond('#e3f4d3')}<path d="M20 78 H80" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M34 26 A54 54 0 0 1 70 52" fill="none" stroke="#1864ab" stroke-width="4"/><path d="M66 24 A54 54 0 0 0 32 54" fill="none" stroke="#2b8a3e" stroke-width="4"/><path d="M20 78 L51 34 L80 78" fill="none" stroke="${O}" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="51" cy="34" r="5" fill="#c92a2a"/>${im('abeille', 8, 64, 26, 22)}${im('abeille', 67, 64, 26, 22)}</svg>`,
    'ru-coins': () => `<svg viewBox="0 0 100 100">${fond('#ffe9d2')}<path d="M50 74 L14 74 A36 36 0 0 1 32 43 Z" fill="#f08c5a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M50 74 L86 74 A36 36 0 0 0 62 40 Z" fill="#8cc152" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M50 74 L32 43 A36 36 0 0 1 62 40 Z" fill="#fff" stroke="#c92a2a" stroke-width="3" stroke-dasharray="6 4"/>${txt(48, 58, '?', 20, '#c92a2a')}</svg>`,
    'ru-fontaine': () => `<svg viewBox="0 0 100 100">${fond('#cdeac0')}<circle cx="50" cy="52" r="33" fill="none" stroke="#1c7ed6" stroke-width="4"/><path d="M50 52 L23 71 M50 52 L77 71 M50 52 L62 21" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="5 4"/>${im('tournesol', 11, 60, 24, 24)}${im('tournesol', 65, 60, 24, 24)}${im('tournesol', 50, 9, 24, 24)}<path d="M50 40 q11 13 0 20 q-11 -7 0 -20" fill="#74c0fc" stroke="${O}" stroke-width="3"/></svg>`,
    'ru-miel': () => `<svg viewBox="0 0 100 100">${fond('#fff3c4')}<path d="M12 80 L48 80 L38 24 Z" fill="#ffc93c"/><path d="M48 80 L86 80 L38 24 Z" fill="#9ccc65"/><path d="M12 80 H86 L38 24 Z" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M38 24 L48 80" stroke="#1864ab" stroke-width="4"/>${im('pot', 66, 14, 24, 32)}</svg>`
  };

  /* Pot de miel (pour le jeu de tri) */
  ART.chest = label => `<div class="ru-pot" aria-hidden="true">
    <svg viewBox="0 0 220 130"><path d="M26 34 h168 q14 40 0 84 q-3 8 -12 8 h-144 q-9 0 -12 -8 q-14 -44 0 -84 z" fill="#ffb703" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M27 46 q20 22 40 4 t40 6 t40 -4 t46 -4 v-14 h-166 z" fill="#ffe08a"/><rect x="18" y="12" width="184" height="24" rx="9" fill="#a1470b" stroke="${O}" stroke-width="5"/></svg>
    <span class="ru-pot-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : le pré et la ruche */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#cdeefb"/><path d="M0 360 Q200 310 400 340 T800 330 V500 H0 Z" fill="#a5d66f"/><path d="M0 440 Q260 410 480 436 T800 430 V500 H0 Z" fill="#7dbb4b"/>
    ${im('ruche', 24, 330, 190, 122)}${im('fleur', 700, 340, 60, 124)}${im('tulipe', 640, 372, 38, 96)}</svg>`;

  /* L'abeille lanceuse (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><g transform="rotate(90)">${im('abeille', -46, -44, 92, 78)}</g></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('mascotte.png', 'Grinning Honey Bee', 'GDJ', '305508/grinning-honey-bee', 'Mascotte : page du chapitre et écrans de fin'),
    cr('abeille.png', 'Honey bee', 'laobc', '62203/honey-bee', 'Scène du chapitre, bulles et mini-jeux'),
    cr('bourdon.png', 'Cute bumble bee', 'mvolz', '260319/cute-bumble-bee', 'Scène du chapitre'),
    cr('reine.png', 'Queen Bee', 'jesseakc', '176772/queen-bee', 'La danse des abeilles'),
    cr('ruche.png', 'Beehive', 'j4p4n', '341209/beehive', 'Scène du chapitre, bulles de miel'),
    cr('ours.png', 'Bear Eating Honey', 'GDJ', '241510/bear-eating-honey', 'Scène du chapitre, le partage du miel'),
    cr('apicultrice.png', 'Beekeeper / apiarist', 'Viscious-Speed', '283154/beekeeper-apiarist', 'Carte du carnet de cours'),
    cr('alveoles.png', 'Beehive', 'cyberscooty', '245783/beehive', 'Carnet de cours'),
    cr('tournesol.png', 'Simple sunflower', 'spacefem', '293651/simple-sunflower', 'Scène du chapitre, la fontaine des fleurs'),
    cr('fleur.png', 'Purple Flower with smile', 'rpm', '236026/purple-flower-with-smile', 'Scène du chapitre, bulles de miel'),
    cr('tulipe.png', 'Smiling spring tulip', 'Hyperslower', '221565/smiling-spring-tulip', 'Scène du chapitre, bulles de miel'),
    cr('pot.png', 'Jar of Honey', 'GDJ', '329759/jar-of-honey', 'Les coins de cire, le partage du miel'),
    cr('marguerite.png', 'daisy', 'mcol', '15887/daisy', 'La fontaine des fleurs')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.ruche = ART;
})(window.MJ);
