/* Univers « Le Musée des grands nombres » (6e · chapitre 1 Les nombres entiers).
   Un musée d'archéologie : en haut la grande salle et ses vitrines, en bas le chantier de fouilles et ses couches de terre.
   Mascotte : Talpa, la taupe archéologue au chapeau.
   Palette : sable, terre cuite, bleu canard, or. Contours brun foncé épais. */
(function (MJ) {
  const O = '#3a2216'; // couleur des contours (brun foncé)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/musee/. */
  const IMG = 'img/musee/';
  ART.img = Object.fromEntries(['taupe', 'amphore', 'vase', 'cruche', 'poterie', 'masque', 'piece', 'casque', 'couronne', 'colonne', 'truelle', 'parchemin', 'buste', 'collier'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.parchemin;   // image du carnet de cours
  ART.img.guide = ART.img.amphore;      // image à droite de la carte du carnet
  ART.mascot = ART.img.taupe;
  ART.mascotAlt = 'Talpa, la taupe archéologue, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;
  const socle = (x, y, w, hh, t = '') => `<path d="M${x - 8} ${y}h${w + 16}v12h-${w + 16}z" fill="#fff6e2" stroke="${O}" stroke-width="4"/><rect x="${x}" y="${y + 12}" width="${w}" height="${hh}" fill="#ead2a4" stroke="${O}" stroke-width="4"/>${t ? `<rect x="${x + 8}" y="${y + 22}" width="${w - 16}" height="22" rx="4" fill="#f2b632" stroke="${O}" stroke-width="2.5"/>${txt(x + w / 2, y + 39, t, 16)}` : ''}`;

  /* Grande scène de la page chapitre : la salle du musée, au-dessus des fouilles */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un musée d’archéologie : des colonnes, un buste, une couronne sous verre, un masque et un vase sur leurs socles ; sous le sol, des couches de terre cachent une amphore, des pièces et un casque, et une taupe creuse">
    <rect width="1200" height="420" fill="#fbe7bf"/>
    <path d="M0 0H1200V26H0Z" fill="#b5482a" stroke="${O}" stroke-width="4"/><path d="M0 40H1200" stroke="#e3b765" stroke-width="7" stroke-dasharray="22 12"/>
    ${[478, 748, 1010].map(x => img('colonne', x, 48, 66, 214)).join('')}
    <path d="M582 60H718V118L650 146L582 118Z" fill="#1f6b78" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(650, 101, '2 503 040', 25, '#ffd76a')}
    ${socle(566, 214, 76, 40, '3 507')}${img('buste', 578, 146, 50, 70)}
    ${socle(660, 214, 76, 40, '4 372')}${img('casque', 666, 152, 64, 64)}
    ${socle(842, 206, 120, 48, '60 040')}<rect x="846" y="122" width="112" height="84" fill="#d9f4f6" opacity=".75" stroke="${O}" stroke-width="4"/>${img('couronne', 862, 148, 80, 58)}<path d="M856 134l22 0M856 146l12 0" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${socle(1098, 214, 72, 40)}${img('masque', 1112, 128, 44, 88)}
    <!-- les couches de terre -->
    <path d="M0 266H1200V420H0Z" fill="#c98b52" stroke="${O}" stroke-width="5"/>
    <path d="M0 316Q150 300 300 318T600 314T900 320T1200 312V420H0Z" fill="#a8683a"/><path d="M0 368Q150 354 300 370T600 364T900 372T1200 362V420H0Z" fill="#7d4726"/>
    <path d="M0 316Q150 300 300 318T600 314T900 320T1200 312M0 368Q150 354 300 370T600 364T900 372T1200 362" fill="none" stroke="${O}" stroke-width="3" opacity=".55"/>
    <g fill="#5d3218" opacity=".5"><circle cx="520" cy="292" r="5"/><circle cx="700" cy="300" r="4"/><circle cx="60" cy="340" r="5"/><circle cx="450" cy="345" r="6"/><circle cx="830" cy="345" r="5"/><circle cx="330" cy="398" r="6"/><circle cx="640" cy="396" r="5"/></g>
    ${txt(790, 300, '1 000 ans', 17, '#fff6e2')}${txt(790, 351, '2 000 ans', 17, '#fff6e2')}${txt(790, 402, '3 000 ans', 17, '#fff6e2')}
    <g transform="rotate(-24 560 340)">${img('cruche', 536, 306, 54, 60)}</g>${img('piece', 640, 324, 34, 34)}${img('piece', 668, 334, 30, 30)}
    <g transform="rotate(68 470 388)">${img('amphore', 448, 352, 46, 74)}</g><g transform="rotate(-14 120 388)">${img('poterie', 96, 356, 54, 57)}</g>${img('piece', 232, 378, 32, 32)}<g transform="rotate(12 914 390)">${img('vase', 880, 352, 64, 64)}</g>
    <g transform="rotate(-35 330 344)">${img('truelle', 300, 330, 72, 22)}</g>
  </svg>`;

  /* Icône du chapitre */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#fbe7bf" stroke="${O}" stroke-width="4"/>${img('taupe', 15, 10, 70, 56)}<rect x="13" y="65" width="74" height="22" rx="6" fill="#f2b632" stroke="${O}" stroke-width="3"/>${txt(50, 82, '1 000 000', 16)}</svg>`;

  const bulle = (x, y, r, t, taille) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6fbff" stroke="${O}" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .3} q${r * .2} -${r * .4} ${r * .5} -${r * .4}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${txt(x, y + taille * .38, t, taille)}`;
  /* Icônes des jeux */
  ART.icon = {
    /* Exercice de cours : une colonne antique avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M14 12H86V24H14ZM22 24H78V32H22ZM22 74H78V80H22ZM12 80H88V92H12Z" fill="#fff6e2" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M26 32H74V74H26Z" fill="#ead2a4" stroke="${O}" stroke-width="4"/><path d="M34 34V72M66 34V72" stroke="#c9a566" stroke-width="3"/><circle cx="50" cy="53" r="19" fill="#b5482a" stroke="${O}" stroke-width="3.5"/>${txt(50, 61, num, String(num).length > 2 ? 20 : 23, '#fff')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#fbe7bf')}${[[20, 'mille', 8], [50, 'M', 14], [80, 'Md', 13]].map(([x, t, f]) => `<rect x="${x - 13}" y="50" width="26" height="24" fill="#d9f4f6" stroke="${O}" stroke-width="3"/><rect x="${x - 13}" y="74" width="26" height="13" fill="#b5482a" stroke="${O}" stroke-width="3"/>${txt(x, 67, t, f)}`).join('')}<rect x="17" y="18" width="66" height="22" rx="5" fill="#f2b632" stroke="${O}" stroke-width="3"/>${txt(50, 34, '8 000 000', 11)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#bfe6ea')}${bulle(30, 34, 20, '430', 15)}${bulle(70, 26, 14, '43', 14)}${bulle(62, 56, 12, '4', 13)}<path d="M8 74Q22 66 36 74T64 74T92 74V88Q92 92 88 92H12Q8 92 8 88Z" fill="#3aa3b5" stroke="${O}" stroke-width="3"/></svg>`,
    'mu-tablette': () => `<svg viewBox="0 0 100 100">${fond('#e8d5ae')}<path d="M10 34L52 30L48 44L54 52L47 62L51 74L12 72Z" fill="#f2b632" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M62 28L90 32L88 72L60 76L56 64L63 53L57 44Z" fill="#b9ab90" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${txt(30, 62, '43', 28)}${txt(75, 61, '72', 21)}</svg>`,
    'mu-audio': () => `<svg viewBox="0 0 100 100">${fond('#cfe9ea')}<path d="M24 46V38Q24 14 50 14T76 38V46" fill="none" stroke="${O}" stroke-width="7"/><rect x="16" y="38" width="17" height="24" rx="7" fill="#b5482a" stroke="${O}" stroke-width="3.5"/><rect x="67" y="38" width="17" height="24" rx="7" fill="#b5482a" stroke="${O}" stroke-width="3.5"/>${['2', '300', '015'].map((t, i) => `<rect x="${10 + i * 27}" y="69" width="25" height="19" rx="4" fill="#fff" stroke="${O}" stroke-width="2.5"/>${txt(22.5 + i * 27, 83, t, 12)}`).join('')}</svg>`,
    'mu-abaque': () => `<svg viewBox="0 0 100 100">${fond('#8a5530')}<path d="M36 12V88M64 12V88" stroke="#5d3218" stroke-width="3"/>${[[22, 1], [50, 6], [78, 3]].map(([x, k]) => Array.from({ length: k }, (_, i) => `<circle cx="${x + (k > 3 ? (i % 2 ? 6 : -6) : 0)}" cy="${76 - (k > 3 ? Math.floor(i / 2) : i) * 13}" r="6" fill="#f2b632" stroke="${O}" stroke-width="2.5"/>`).join('')).join('')}<path d="M46 24H26M33 17l-8 7l8 7" stroke="#fff6e2" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'mu-vase': () => `<svg viewBox="0 0 100 100">${fond('#fbe7bf')}<path d="M38 12H62L58 28Q80 38 78 56L60 50L48 58L34 48L22 54Q22 36 42 28Z" fill="#c65a2b" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M23 64L35 58L48 68L61 60L78 66Q74 80 60 86L62 91H38L40 86Q27 80 23 64Z" fill="#e08a50" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${txt(50, 45, '3 000', 13, '#fff')}${txt(50, 82, '+ 40', 13)}</svg>`,
    'mu-tunnel': () => `<svg viewBox="0 0 100 100">${fond('#a8683a')}<path d="M10 90V58Q10 42 28 42T46 58V90ZM54 90V58Q54 42 72 42T90 58V90Z" fill="#3a2216"/>${img('taupe', 28, 6, 44, 36)}${txt(28, 72, '3 099', 12.5, '#ffd76a')}${txt(72, 72, '3 909', 12.5, '#ffd76a')}</svg>`,
    'mu-fouilles': () => `<svg viewBox="0 0 100 100"><defs><clipPath id="mu-ic"><rect x="4" y="4" width="92" height="92" rx="16"/></clipPath></defs><g clip-path="url(#mu-ic)"><rect width="100" height="34" fill="#dba56b"/><rect y="34" width="100" height="32" fill="#b0703f"/><rect y="66" width="100" height="34" fill="#7d4726"/></g><rect x="4" y="4" width="92" height="92" rx="16" fill="none" stroke="${O}" stroke-width="4"/>${img('piece', 14, 11, 20, 20)}${img('casque', 13, 38, 22, 25)}${img('amphore', 15, 68, 18, 25)}${txt(65, 27, '305 ans', 10)}${txt(65, 55, '3 050 ans', 10, '#fff')}${txt(65, 86, '3 500 ans', 10, '#fff')}</svg>`
  };

  /* Vitrine du jeu de tri, avec son étiquette */
  ART.chest = label => `<div class="mu-vitrine" aria-hidden="true"><svg viewBox="0 0 200 150"><path d="M22 12H178V84H22Z" fill="#d9f4f6" stroke="${O}" stroke-width="5"/><path d="M36 26h34M36 40h16" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${img(/milliards/.test(label) ? 'couronne' : /Des/.test(label) ? 'casque' : 'piece', 72, 28, 56, 54)}<path d="M10 84H190V98H10Z" fill="#fff6e2" stroke="${O}" stroke-width="5"/><path d="M20 98H180V146H20Z" fill="#b5482a" stroke="${O}" stroke-width="5"/></svg><span class="mu-etiq">${label}</span></div>`;

  /* Décor du jeu de bulles : les thermes romains */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#dff0ec"/><path d="M0 60H800" stroke="#1f6b78" stroke-width="16"/><path d="M0 60H800" stroke="#f2b632" stroke-width="7" stroke-dasharray="18 14"/>
    <g fill="#c4e2de">${[90, 290, 510, 710].map(x => `<path d="M${x - 50} 400V200Q${x - 50} 140 ${x} 140T${x + 50} 200V400Z"/>`).join('')}</g>
    ${[170, 370, 570].map(x => img('colonne', x, 90, 60, 320)).join('')}
    <path d="M0 400H800V500H0Z" fill="#3aa3b5" stroke="${O}" stroke-width="5"/><path d="M0 430Q50 418 100 430T200 430T300 430T400 430T500 430T600 430T700 430T800 430M40 466Q80 456 120 466T200 466M560 470Q600 460 640 470T720 470" stroke="#9fdde4" stroke-width="6" fill="none"/>
    ${img('amphore', 24, 318, 58, 92)}${img('taupe', 640, 316, 124, 100)}</svg>`;

  /* La fontaine qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M0 -11H38L52 -17V17L38 11H0Z" fill="#f2b632" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M24 -11V11" stroke="${O}" stroke-width="3"/></g>
    <circle r="20" fill="#b5482a" stroke="${O}" stroke-width="4"/><circle r="9" fill="#f2b632" stroke="${O}" stroke-width="3"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('taupe.png', 'Cartoon Mole', 'Magnesus', '168496', 'Mascotte (avec le chapeau ajouté) : page du chapitre, écrans de fin, mini-jeux'),
    credit('taupe.png', 'Adventurer hat', 'nicubunu', '14831', 'Le chapeau de la mascotte'),
    credit('amphore.png', 'Greek Amphora 2 Remix', 'Merlin2525', '170781', 'Carnet de cours, scène du chapitre, mini-jeux'),
    credit('vase.png', 'Amphora', 'liftarn', '329856', 'Scène du chapitre, mini-jeux'),
    credit('cruche.png', 'Simple ceramic pot', 'Juhele', '272503', 'Scène du chapitre, mini-jeux'),
    credit('poterie.png', 'Old American pottery 4', 'Firkin', '234932', 'Scène du chapitre, les couches de fouilles'),
    credit('masque.png', 'Orange Tiki', 'kinetoons', '212545', 'Scène du chapitre, mini-jeux'),
    credit('piece.png', 'Gaius Marius Coin', 'bofh_stein', '132733', 'Scène du chapitre, mini-jeux'),
    credit('casque.png', 'Helmet 3', 'Designer_io', '289649', 'Scène du chapitre, mini-jeux'),
    credit('couronne.png', 'Crown', 'phlayer', '23859', 'Scène du chapitre, mini-jeux'),
    credit('colonne.png', 'Heraldic Charge - Greek Column', 'OpenHeraldry', '261566', 'Scène du chapitre, les bulles des thermes'),
    credit('buste.png', 'Low Poly 3D Nefertiti Bust', 'GDJ', '252567', 'Scène du chapitre, mini-jeux'),
    credit('collier.png', 'Artifact Necklace Imperial', 'glitch', '208870', 'Mini-jeux'),
    credit('truelle.png', 'Misc Juju Trowel', 'glitch', '210310', 'Scène du chapitre'),
    credit('parchemin.png', 'Old scroll', 'Tomas_Sobek', '242959', 'Carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.musee = ART;
})(window.MJ);
