/* Univers « Le Potager des parts égales » (6e · chapitre 15 Nombres en écriture fractionnaire).
   Un potager partagé en planches et en carrés égaux : tomates, carottes, choux, un tonneau d'eau de pluie, deux escargots de course
   et des lapins gourmands. Paillou l'épouvantail est la mascotte, Garance la jardinière présente le carnet.
   Palette : ciel clair, verts tendres, terre, rouge tomate, orange carotte, brun foncé pour les contours.
   (Univers volontairement différent de la ferme de 5e : pas de tracteur ni d'animaux de ferme, seulement un jardin.) */
(function (MJ) {
  const O = '#33261a';
  const ART = {};
  const IMG = 'img/potager/';
  ART.img = Object.fromEntries(['paillou', 'jardiniere', 'escargot', 'lola', 'lapin', 'carotte', 'carottes', 'tomate', 'tomates', 'chou', 'fraise', 'citrouille', 'arrosoir', 'brouette', 'coccinelle'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.arrosoir;
  ART.img.guide = ART.img.jardiniere;
  ART.mascot = ART.img.paillou;
  ART.mascotAlt = 'Paillou l’épouvantail, mascotte du chapitre';

  const trait = (e = 4) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  /* Fraction écrite dans un dessin : centre (x, y) */
  const fr = (x, y, n, d, t = 20, col = O) => `${txt(x, y - t * .18, n, t, col)}<path d="M${x - t * .5} ${y} h${t}" stroke="${col}" stroke-width="${t * .13}" stroke-linecap="round"/>${txt(x, y + t * .84, d, t, col)}`;
  ART.frSvg = fr;

  const barriere = (x0, x1, y) => {
    let s = `<path d="M${x0} ${y - 40} H${x1} M${x0} ${y - 18} H${x1}" stroke="${O}" stroke-width="13"/><path d="M${x0} ${y - 40} H${x1} M${x0} ${y - 18} H${x1}" stroke="#fffaf0" stroke-width="7"/>`;
    for (let x = x0 + 14; x < x1; x += 34) s += `<path d="M${x - 9} ${y} v-54 l9 -11 l9 11 v54 Z" fill="#fffaf0" ${trait(3)}/>`;
    return s;
  };
  /* Une planche vue en perspective, partagée en n parts dont k plantées */
  const lit = (x, y, w, n, k, leg) => {
    let s = `<path d="M${x} ${y} h${w} l22 58 h${-w - 44} Z" fill="#9a6843" ${trait()}/>`;
    for (let i = 0; i < n; i++) {
      const xi = x + i * w / n, bas = x - 22 + i * (w + 44) / n, L = (w + 44) / n, c = xi + w / n / 2;
      if (i < k) s += `<path d="M${xi} ${y} h${w / n} L${bas + L} ${y + 58} H${bas} Z" fill="#6d4427"/>${im(leg, c - 23, y - 12, 46, 52)}`;
      if (i) s += `<path d="M${xi} ${y} L${bas} ${y + 58}" ${trait(3)}/>`;
    }
    return s;
  };

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un potager ensoleillé derrière une barrière blanche : des planches de terre partagées en parts égales, plantées de tomates, de carottes et de choux, une brouette, une citrouille, un lapin et un escargot">
    <defs><linearGradient id="pgCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f0"/><stop offset="1" stop-color="#f2fbe4"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#pgCiel)"/>
    <circle cx="700" cy="74" r="42" fill="#ffd84d" stroke="#f6b02c" stroke-width="6"/>
    <g fill="#fff" class="pg-nuage"><path d="M820 92 q-30 0 -24 -20 q6 -16 26 -10 q10 -22 38 -14 q24 -14 42 6 q26 -4 26 18 q-2 20 -26 20 Z"/><path d="M540 126 q-22 0 -18 -15 q4 -12 20 -8 q8 -16 28 -10 q18 -8 30 6 q20 -2 18 12 q-2 15 -20 15 Z"/></g>
    <path d="M0 250 Q260 160 560 220 T1200 190 V420 H0 Z" fill="#bfe39a" ${trait()}/>
    <path d="M0 276 Q400 238 760 262 T1200 250 V420 H0 Z" fill="#8fcb6b" ${trait()}/>
    ${barriere(0, 1200, 292)}
    <rect y="286" width="1200" height="134" fill="#7dbb5a"/><path d="M0 286 H1200" ${trait(4)}/>
    ${im('tomates', 482, 176, 100, 132)}
    ${lit(610, 304, 176, 4, 3, 'tomate')}
    ${lit(846, 304, 150, 3, 2, 'chou')}
    ${lit(330, 352, 190, 5, 3, 'carotte')}
    ${im('brouette', 60, 318, 150, 70)}${im('carottes', 92, 268, 62, 68)}
    ${im('lapin', 236, 316, 84, 86, 'pg-saute')}
    ${im('citrouille', 556, 368, 62, 46)}
    ${im('escargot', 690, 368, 66, 46, 'pg-glisse')}
    ${im('coccinelle', 800, 384, 34, 27)}
  </svg>`;

  /* Icône du chapitre : un carré de potager partagé en 4, dont 3 plantés */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#7dbb5a" ${trait()}/><rect x="16" y="16" width="68" height="68" rx="6" fill="#b98455" ${trait()}/>${im('tomate', 20, 19, 28, 28)}${im('carotte', 53, 19, 28, 28)}${im('chou', 20, 53, 28, 28)}<path d="M50 16 V84 M16 50 H84" ${trait()}/></svg>`;

  /* Les carottes à partager : `a` carottes coupées chacune en d morceaux ; parts : à qui va chaque morceau (indice de couleur ou -1) */
  ART.COUL = ['#4aa3df', '#e35d6a', '#8a63d2', '#2fa36b', '#f2b632', '#d977b8'];
  ART.carottes = (a, d, parts = []) => {
    const W = 220, H = 40;
    let out = '';
    for (let c = 0; c < a; c++) {
      let s = `<path d="M${W - 2} 12 q22 -16 34 -6 q-10 6 -12 10 q14 -2 16 4 q-2 6 -16 4 q2 4 12 10 q-12 10 -34 -6 Z" fill="#5cae3f" ${trait(3)}/>`;
      for (let i = 0; i < d; i++) {
        const o = parts[c * d + i], x = 4 + i * (W - 6) / d, w = (W - 6) / d;
        s += `<rect x="${x}" y="4" width="${w}" height="32" fill="${o >= 0 ? ART.COUL[o] : o === -1 ? '#fff' : '#f58a32'}" stroke="${O}" stroke-width="2.5"/>`;
        if (o >= 0 && w > 15) s += txt(x + w / 2, 27, o + 1, 18, o === 4 ? O : '#fff');
      }
      s += `<rect x="4" y="4" width="${W - 6}" height="32" rx="5" fill="none" ${trait(4)}/>`;
      out += `<svg viewBox="0 0 262 ${H}" role="img" aria-label="Une carotte${d > 1 ? ` coupée en ${d} morceaux égaux` : ' entière'}">${s}</svg>`;
    }
    return out;
  };

  /* Le tonneau : D graduations, un repère à atteindre `but`, le niveau d'eau est réglé par la variable CSS --eau (de 0 à 1) */
  ART.tonneau = (D, but, etiquette) => {
    const h = 240, y0 = 262, pas = h / D;
    let s = `<path d="M40 14 H200 Q222 140 200 270 H40 Q18 140 40 14Z" fill="#c98f52" ${trait(5)}/><clipPath id="pgEau"><path d="M50 22 H190 Q208 140 190 262 H50 Q32 140 50 22Z"/></clipPath>
      <g clip-path="url(#pgEau)"><rect x="20" y="22" width="200" height="240" fill="#e8d3b1"/><g class="pg-eau"><rect x="20" y="22" width="200" height="244" fill="#58b7e6"/><path d="M20 24 H220" stroke="#d6f1ff" stroke-width="6"/></g></g>`;
    for (let i = 0; i <= D; i++) s += `<path d="M${i % D ? 52 : 44} ${y0 - i * pas} h${i % D ? 24 : 34}" stroke="${O}" stroke-width="${i % D ? 3 : 4}"/>`;
    s += `<path d="M34 60 Q120 72 206 60 M34 224 Q120 236 206 224" fill="none" stroke="#7b7f86" stroke-width="7" opacity=".55"/>${txt(96, y0 - 4, '0', 18)}${txt(96, 38, '1', 18)}`;
    const y = y0 - but * pas;
    s += `<path d="M84 ${y} H226" stroke="#c0392b" stroke-width="4" stroke-dasharray="9 6"/><path d="M226 ${y} l14 -9 v18 z" fill="#c0392b"/>`;
    s += `<g transform="translate(262 ${Math.max(32, Math.min(244, y))})">${etiquette}</g>`;
    return `<svg class="pg-tonneau" viewBox="0 0 290 284" role="img" aria-label="Un tonneau gradué en ${D} parts égales, le repère rouge est à la graduation ${but}">${s}</svg>`;
  };

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 26 Q30 12 8 20 V82 Q30 74 50 88 Q70 74 92 82 V20 Q70 12 50 26 Z" fill="#3f8f3a" ${trait()}/><path d="M50 30 Q32 18 16 24 V74 Q34 70 50 80 Q66 70 84 74 V24 Q68 18 50 30 Z" fill="#fffaf0" ${trait(3)}/><path d="M50 30 V80" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="52" r="19" fill="#ffd84d" ${trait(3)}/>${txt(50, 61, num, num.length > 2 ? 20 : 24, '#a32f1c')}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">${fond('#ffe2b8')}<g transform="rotate(-10 50 50)"><rect x="8" y="30" width="84" height="42" rx="8" fill="#fffaf0" ${trait()}/><path d="M50 30 V72" ${trait(3)}/>${fr(29, 50, '1', '2', 19, '#c0392b')}${txt(71, 59, '0,5', 22, '#2f7a35')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d8efc0')}${im('tomate', 28, 8, 44, 46)}${fr(50, 32, '7', '4', 15, '#fff')}<path d="M12 58 H88 L82 90 H18 Z" fill="#d6a261" ${trait()}/><path d="M15 69 H85 M17 80 H83" ${trait(2.5)}/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#a9def2')}<circle cx="30" cy="32" r="18" fill="#f0fbff" ${trait(3)}/>${fr(30, 31, '3', '4', 15)}<circle cx="70" cy="24" r="11" fill="#f0fbff" ${trait(3)}/>${txt(70, 29, '2', 14)}${im('arrosoir', 34, 46, 56, 44)}</svg>`,
    'pg-lapins': () => `<svg viewBox="0 0 100 100">${fond('#ffe0c2')}${im('lapin', 10, 12, 50, 52)}${im('carotte', 56, 14, 34, 36)}<rect x="14" y="68" width="72" height="18" rx="3" fill="#f58a32" ${trait(3)}/><path d="M32 68 v18 M50 68 v18 M68 68 v18" ${trait(3)}/></svg>`,
    'pg-escargot': () => `<svg viewBox="0 0 100 100">${fond('#e3f3cf')}${im('escargot', 26, 22, 50, 38)}<path d="M12 68 H90" ${trait(4)}/>${[16, 32, 48, 64, 80].map((x, i) => `<path d="M${x} ${i % 2 ? 62 : 58} V${i % 2 ? 74 : 78}" ${trait(3)}/>`).join('')}${txt(16, 91, '0', 14)}${txt(80, 91, '1', 14)}</svg>`,
    'pg-parcelles': () => `<svg viewBox="0 0 100 100">${fond('#8fcb6b')}<rect x="15" y="20" width="70" height="60" rx="4" fill="#b98455" ${trait()}/>${[0, 1, 2, 3].map(i => im('tomate', 18 + (i % 2) * 23, 24 + Math.floor(i / 2) * 30, 19, 20)).join('')}<path d="M38.3 20 V80 M61.6 20 V80 M15 50 H85" ${trait(3)}/></svg>`,
    'pg-course': () => `<svg viewBox="0 0 100 100">${fond('#cfe9f5')}<path d="M8 48 H92 M8 84 H92" ${trait(3)}/>${im('escargot', 12, 18, 40, 30)}${im('lola', 36, 56, 44, 28)}<path d="M84 14 V84" stroke="${O}" stroke-width="3" stroke-dasharray="5 4"/><path d="M84 12 l-16 6 l16 7 Z" fill="#c0392b" ${trait(2.5)}/></svg>`,
    'pg-arrosoir': () => `<svg viewBox="0 0 100 100">${fond('#ffeec2')}<path d="M14 40 H56 Q62 64 56 90 H14 Q8 64 14 40Z" fill="#c98f52" ${trait()}/><path d="M12 60 H58.6 Q59 76 55 87 H15 Q11 76 12 60Z" fill="#58b7e6" ${trait(2.5)}/>${im('arrosoir', 40, 10, 52, 42)}</svg>`
  };

  /* Cagette (pour le jeu de tri) */
  ART.chest = label => `<div class="pg-cagette" aria-hidden="true"><svg viewBox="0 0 200 118"><path d="M14 20 H186 L176 112 H24 Z" fill="#8a5a34" ${trait(5)}/><g fill="#d6a261" ${trait(4)}><path d="M10 26 H190 L187 50 H13 Z"/><path d="M15 58 H185 L182 82 H18 Z"/><path d="M20 90 H180 L177 112 H23 Z"/></g></svg><span class="pg-cagette-nom">${label}</span></div>`;

  /* Décor des bulles : le fond du potager */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#c4ebf7"/><circle cx="690" cy="86" r="38" fill="#ffd84d"/>
    <path d="M0 370 Q240 310 460 350 T800 330 V500 H0 Z" fill="#bfe39a"/>${barriere(0, 800, 412)}
    <rect y="408" width="800" height="92" fill="#7dbb5a"/><path d="M0 408 H800" ${trait(4)}/>
    ${im('tomates', 24, 300, 100, 132)}${im('chou', 146, 398, 60, 55)}${im('citrouille', 640, 386, 104, 73)}${im('coccinelle', 560, 440, 40, 32)}</svg>`;

  /* La pomme d'arrosoir vue de dessus, qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><path d="M-34 -13 Q-58 0 -34 13" fill="none" stroke="${O}" stroke-width="11"/><path d="M-34 -13 Q-58 0 -34 13" fill="none" stroke="#3f8f3a" stroke-width="5"/>
    <path d="M10 -7 H36 V7 H10 Z" fill="#5cae3f" ${trait(4)}/><path d="M34 -9 L48 -17 V17 L34 9 Z" fill="#ffd84d" ${trait(4)}/><circle cx="-10" r="26" fill="#5cae3f" ${trait(4)}/><circle cx="-10" r="16" fill="#58b7e6" ${trait(3)}/><path d="M-18 -4 q6 -7 13 -4" fill="none" stroke="#e2f6ff" stroke-width="3" stroke-linecap="round"/></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('paillou.png', 'Cartoon Scarecrow', 'GDJ', '260605', 'Mascotte : Paillou l’épouvantail'),
    cr('jardiniere.png', 'Girl with vegetables', 'oksmith', '321410', 'Carte du carnet de cours'),
    cr('escargot.png', 'Snail', 'Walnutty', '172493', 'Scène du chapitre, l’escargot sur le cordeau, la course des escargots'),
    cr('lola.png', 'Snail Orange', 'Scout', '196134', 'La course des escargots'),
    cr('lapin.png', 'Rabbit', 'Mahua_Sarkar', '281451', 'Scène du chapitre, les lapins gourmands'),
    cr('carotte.png', 'Cartoon carrot', 'bogdanco', '174019', 'Scène du chapitre, les parcelles, les lapins gourmands'),
    cr('carottes.png', 'Funny carrots', 'cyberscooty', '246055', 'Scène du chapitre'),
    cr('tomate.png', 'Mini-tomato', 'yamachem', '225413', 'Scène du chapitre, les cagettes, les parcelles'),
    cr('tomates.png', 'A garden with vegetables - tomato remix', 'j4p4n', '322817', 'Scène du chapitre, les bulles de l’arrosoir'),
    cr('chou.png', 'Green Cabbage', 'nello', '232225', 'Scène du chapitre, les parcelles'),
    cr('fraise.png', 'Food Strawberry', 'glitch', '209684', 'Les parcelles'),
    cr('citrouille.png', 'Pumpkin', 'Arvin61r58', '184755', 'Scène du chapitre, les bulles de l’arrosoir'),
    cr('arrosoir.png', 'Watering Can Fixed', 'j4p4n', '327571', 'Carnet de cours, le tonneau d’eau de pluie'),
    cr('brouette.png', 'Red Wheelbarrow', 'NiftyGaloot', '270262', 'Scène du chapitre'),
    cr('coccinelle.png', 'Ladybug', 'agomjo', '201615', 'Scène du chapitre')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.potager = ART;
})(window.MJ);
