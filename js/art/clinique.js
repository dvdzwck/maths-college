/* Univers « La Clinique des virgules » (5e · chapitre 1 Utiliser les nombres décimaux).
   Une clinique vétérinaire : la balance affiche des masses à virgule, le thermomètre est une droite graduée,
   l'écran de radio est un repère du plan. Mascotte : Biscuit, le chiot aux grandes oreilles.
   Palette : menthe, bleu canard, corail, jaune pâle. Contours bleu nuit épais. */
(function (MJ) {
  const O = '#17364a'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/clinique/. */
  const IMG = 'img/clinique/';
  ART.img = Object.fromEntries(['chiot', 'chat', 'lapin', 'cobaye', 'hamster', 'perroquet', 'tortue', 'herisson', 'trousse', 'flacon', 'seringue', 'veto', 'radio', 'os'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.trousse;   // image du carnet de cours
  ART.img.guide = ART.img.radio;      // image à droite de la carte du carnet
  ART.mascot = ART.img.chiot;
  ART.mascotAlt = 'Biscuit, le chiot aux grandes oreilles, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;
  const patte = (x, y, e, c) => `<g transform="translate(${x} ${y}) scale(${e})" fill="${c}"><ellipse cy="7" rx="10" ry="8"/><ellipse cx="-12" cy="-4" rx="4" ry="6"/><ellipse cx="-4.5" cy="-10" rx="4" ry="6"/><ellipse cx="4.5" cy="-10" rx="4" ry="6"/><ellipse cx="12" cy="-4" rx="4" ry="6"/></g>`;

  /* La puce de la chasse aux puces */
  ART.puce = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 27 L3 34 M15 30 L12 37 M25 30 L29 37 M31 26 L37 33 M12 12 L7 5 M18 10 L16 3" stroke="#4a2412" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="21" cy="21" rx="14" ry="11" fill="#a8552a" stroke="#4a2412" stroke-width="2.5"/><path d="M20 11 q5 10 0 20 M27 13 q4 8 0 16" stroke="#4a2412" stroke-width="1.8" fill="none"/><circle cx="12" cy="18" r="4" fill="#fff" stroke="#4a2412" stroke-width="1.5"/><circle cx="11.5" cy="18.5" r="1.7"/></svg>`;

  /* Grande scène de la page chapitre : la salle de soins */
  ART.scene = () => {
    const grad = Array.from({ length: 11 }, (_, i) => `<path d="M${1072 + (i % 5 ? 0 : -6)} ${196 - i * 14}h${i % 5 ? 12 : 18}" stroke="${O}" stroke-width="${i % 5 ? 2.5 : 4}"/>`).join('');
    const g = Array.from({ length: 6 }, (_, i) => `M${790 + i * 30} 46V166`).join('') + Array.from({ length: 5 }, (_, i) => `M790 ${46 + i * 30}H940`).join('');
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une clinique vétérinaire : un chat sur une balance qui affiche 4,35 kilogrammes, un écran de radio avec un repère, un grand thermomètre, un vétérinaire, un lapin, une tortue et un hérisson">
    <rect width="1200" height="420" fill="#bfeee2"/>
    <g opacity=".5">${[[560, 40], [700, 210], [1010, 60], [1150, 210], [470, 170], [90, 60], [300, 110]].map(([x, y]) => patte(x, y, 1, '#8fdcca')).join('')}</g>
    <rect y="302" width="1200" height="118" fill="#f6d9a8" stroke="${O}" stroke-width="5"/><path d="M0 348H1200M150 304L110 420M400 304L380 420M650 304L660 420M900 304L940 420M1130 304L1200 420" stroke="#dcb676" stroke-width="4"/>
    <!-- étagère -->
    <path d="M560 112H738" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M560 112H738" stroke="#ff8f6b" stroke-width="7" stroke-linecap="round"/>
    ${img('flacon', 570, 46, 42, 60)}${img('trousse', 622, 54, 92, 51)}
    <!-- écran de radio -->
    <rect x="766" y="26" width="196" height="160" rx="14" fill="#123047" stroke="${O}" stroke-width="6"/><path d="${g}" stroke="#3f7f9c" stroke-width="2"/><path d="M790 40V166H948" stroke="#c8f4ff" stroke-width="5" fill="none"/>
    ${img('os', 828, 62, 84, 44)}<g stroke="#ffd84a" stroke-width="4" fill="none"><circle cx="880" cy="106" r="13"/><path d="M860 106h40M880 86v40"/></g>${txt(914, 158, '(3 ; 2)', 20, '#ffd84a')}
    <!-- thermomètre -->
    <rect x="1038" y="26" width="34" height="196" rx="17" fill="#fff" stroke="${O}" stroke-width="5"/><circle cx="1055" cy="232" r="28" fill="#fff" stroke="${O}" stroke-width="5"/><circle cx="1055" cy="232" r="19" fill="#e5484d"/><rect class="vet-monte" x="1047" y="84" width="16" height="146" fill="#e5484d"/>${grad}${txt(1112, 202, '38', 22)}${txt(1112, 132, '38,5', 22)}${txt(1112, 62, '39', 22)}
    <!-- table et balance -->
    <path d="M470 270H760V286H740V390H722V286H508V390H490V286H470Z" fill="#7fb8c9" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M520 226H700L712 240H508Z" fill="#fff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M548 240H672L682 270H538Z" fill="#ff8f6b" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><rect x="566" y="245" width="88" height="22" rx="5" fill="#123047"/>${txt(610, 262, '4,35 kg', 18, '#8dffcf')}
    ${img('chat', 538, 128, 144, 99, 'vet-respire')}
    ${img('veto', 772, 194, 158, 189)}
    ${img('lapin', 586, 296, 48, 108)}${img('tortue', 262, 346, 98, 66)}${img('herisson', 168, 344, 53, 68)}${img('perroquet', 56, 344, 71, 67)}
  </svg>`;
  };

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#bfeee2" stroke="${O}" stroke-width="4"/>${img('chiot', 28, 10, 46, 50)}<rect x="16" y="60" width="68" height="27" rx="7" fill="#123047" stroke="${O}" stroke-width="3"/>${txt(50, 81, '2,35', 22, '#8dffcf')}</svg>`;

  const bulle = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6fbff" stroke="${O}" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} -${r * .4} ${r * .5} -${r * .4}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(x, y + taille * .38, t, taille)}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une médaille de collier avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M12 14 Q50 44 88 14" stroke="${O}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M12 14 Q50 44 88 14" stroke="#ff8f6b" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="50" cy="38" r="7" fill="none" stroke="${O}" stroke-width="4"/><circle cx="50" cy="66" r="25" fill="#ffd84a" stroke="${O}" stroke-width="4"/>${txt(50, 75, num, String(num).length > 2 ? 23 : 27)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 34 40)"><rect x="4" y="20" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M38 22 v29" stroke="${O}" stroke-width="3"/>${txt(21, 43, '2,5', 18, '#0f7c80')}${txt(55, 36, '25', 13, '#c2442b')}<path d="M46 39h18" stroke="#c2442b" stroke-width="2"/>${txt(55, 50, '10', 13, '#c2442b')}</g>
      <g transform="rotate(8 66 66)"><rect x="28" y="52" width="68" height="33" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M62 54 v29" stroke="${O}" stroke-width="3"/>${txt(45, 74, '2,50', 14, '#0f7c80')}${txt(79, 75, '0,3', 17, '#c2442b')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d8f7ee')}${[[20, '&lt;'], [50, '='], [80, '&gt;']].map(([x, t]) => `<path d="M${x - 14} 60h28l-4 26h-20z" fill="#e2a868" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${txt(x, 81, t, 20)}`).join('')}<circle cx="50" cy="30" r="19" fill="#ffd84a" stroke="${O}" stroke-width="3"/>${txt(50, 36, '2,05', 16)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe9ff')}${bulle(30, 32, 18, '3,4', 16)}${bulle(70, 26, 14, '34', 14)}${bulle(56, 56, 11, '0,3', 10)}<path d="M14 68H86Q84 90 70 90H30Q16 90 14 68Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${patte(50, 78, .6, '#ff8f6b')}</svg>`,
    'vet-dose': () => `<svg viewBox="0 0 100 100">${fond('#ffe9d8')}${img('seringue', 12, 8, 58, 58)}${txt(70, 64, '235', 17, '#c2442b')}<path d="M54 69h32" stroke="#c2442b" stroke-width="3"/>${txt(70, 86, '100', 17, '#c2442b')}</svg>`,
    'vet-file': () => `<svg viewBox="0 0 100 100">${fond('#d8f7ee')}${img('hamster', 9, 46, 21, 27)}${img('lapin', 40, 34, 18, 40)}${img('chat', 66, 48, 28, 24)}${txt(34, 40, '&lt;', 17, '#c2442b')}${txt(64, 40, '&lt;', 17, '#c2442b')}<path d="M10 76H90" stroke="${O}" stroke-width="4" stroke-linecap="round"/>${txt(50, 27, '+', 26, '#0f7c80')}</svg>`,
    'vet-thermo': () => `<svg viewBox="0 0 100 100">${fond('#ffe9d8')}<rect x="28" y="12" width="18" height="60" rx="9" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="37" cy="76" r="13" fill="#e5484d" stroke="${O}" stroke-width="3"/><rect x="33" y="34" width="8" height="40" fill="#e5484d"/>${[20, 28, 36, 44, 52, 60].map((y, i) => `<path d="M48 ${y}h${i % 5 ? 7 : 13}" stroke="${O}" stroke-width="3"/>`).join('')}${txt(77, 26, '39', 16)}${txt(77, 66, '38', 16)}</svg>`,
    'vet-radio': () => `<svg viewBox="0 0 100 100">${fond('#123047')}<path d="M24 14V78M40 14V78M56 14V78M72 14V78M24 62H90M24 46H90M24 30H90" stroke="#3f7f9c" stroke-width="2"/><path d="M24 12V78H90" stroke="#c8f4ff" stroke-width="4" fill="none"/>${img('os', 34, 48, 44, 23)}<g stroke="#ffd84a" stroke-width="3.5" fill="none"><circle cx="56" cy="46" r="10"/><path d="M41 46h30M56 31v30"/></g>${txt(52, 92, '(2 ; 2)', 13, '#ffd84a')}</svg>`,
    'vet-puces': () => `<svg viewBox="0 0 100 100">${fond('#fff0c9')}<path d="M22 14V80H90" stroke="${O}" stroke-width="4" fill="none"/><path d="M42 16V78M62 16V78M82 16V78M24 60H88M24 40H88M24 20H88" stroke="#e0c179" stroke-width="2"/><svg x="28" y="26" width="28" height="28" viewBox="0 0 40 40">${ART.puce}</svg><svg x="71" y="49" width="22" height="22" viewBox="0 0 40 40">${ART.puce}</svg></svg>`
  };

  /* Panier du jeu de tri, avec son étiquette */
  ART.chest = label => `<div class="vet-panier" aria-hidden="true"><svg viewBox="0 0 200 130"><path d="M14 46H186L168 122H32Z" fill="#e2a868" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M22 72H178M28 98H172M60 48L66 120M100 48V120M140 48L134 120" stroke="#b97b3c" stroke-width="4"/><ellipse cx="100" cy="46" rx="88" ry="17" fill="#ff8f6b" stroke="${O}" stroke-width="5"/><ellipse cx="100" cy="46" rx="68" ry="9" fill="#ffc3ad"/></svg><span class="vet-etiq">${label}</span></div>`;

  /* Décor du jeu de bulles : la salle de bain */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><pattern id="vet-carreau" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#d5f3fb"/><path d="M0 0H50M0 0V50" stroke="#b2e2ef" stroke-width="3"/></pattern></defs>
    <rect width="800" height="500" fill="url(#vet-carreau)"/><rect y="440" width="800" height="60" fill="#f6d9a8"/>
    <path d="M150 390H650Q640 486 560 486H240Q160 486 150 390Z" fill="#fff" stroke="${O}" stroke-width="6"/><path d="M132 390H668" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M132 390H668" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
    ${img('chiot', 244, 270, 104, 114)}
    <g fill="#fff" stroke="#b2e2ef" stroke-width="3">${[[180, 384, 20], [212, 376, 24], [250, 380, 22], [288, 376, 25], [326, 384, 19], [500, 384, 20], [534, 376, 24], [572, 382, 21], [606, 386, 17]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></svg>`;

  /* La pomme de douche qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-8" width="36" height="16" fill="#c9dbe4" stroke="${O}" stroke-width="4"/><path d="M34 -10 L52 -22 V22 L34 10 Z" fill="#0f9aa0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>
    <circle r="18" fill="#ff8f6b" stroke="${O}" stroke-width="4"/>${patte(0, 1, .7, '#fff')}</svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('chiot.png', 'Cute sitting puppy', 'Mahua_Sarkar', '304286', 'Mascotte : page du chapitre, écrans de fin, la radio de Biscuit, la chasse aux puces, le bain moussant'),
    credit('chat.png', 'Cute cat', 'anarres', '292277', 'Scène du chapitre, la dose exacte, la file d’attente, le thermomètre'),
    credit('lapin.png', 'Cartoon Rabbit', 'GDJ', '221385', 'Scène du chapitre, la dose exacte, la file d’attente, le thermomètre'),
    credit('tortue.png', 'Turtle', 'badaman', '229886', 'Scène du chapitre, la dose exacte, la file d’attente'),
    credit('cobaye.png', 'Guinea Pig Illustration', 'GDJ', '286639', 'La dose exacte, le thermomètre'),
    credit('hamster.png', 'Hamster!', 'limlecarl', '183600', 'Le thermomètre'),
    credit('herisson.png', 'Disappointed Hedgehog', 'TweaQr', '323814', 'Scène du chapitre, la dose exacte'),
    credit('perroquet.png', 'Cartoon Parrot', 'abear', '313288', 'Scène du chapitre'),
    credit('veto.png', 'Happy Veterinarian', 'j4p4n', '303368', 'Scène du chapitre'),
    credit('trousse.png', 'First aid kit', 'gramzon', '279340', 'Carnet de cours, scène du chapitre'),
    credit('flacon.png', 'Medicine icon', 'pitr', '22708', 'Scène du chapitre'),
    credit('seringue.png', 'Syringe icon', 'pitr', '23811', 'La dose exacte'),
    credit('radio.png', 'Xray and Dog', 'j4p4n', '309089', 'Carte du carnet de cours'),
    credit('os.png', 'Dog Bone', 'Animystik', '210732', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.clinique = ART;
})(window.MJ);
