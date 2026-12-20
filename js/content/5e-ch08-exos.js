/* Exercices (type A) du chapitre 8 de 5e « Calculer des longueurs et des aires ».
   Un exercice par grande partie de la leçon de David (I. Périmètres, II. Aires, III. Conversions d'unités d'aire),
   avec ses exemples, ses exercices et ses questions flash. Les calculs restent faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 31,4 = 31.4 = 31,4 cm ; 10π = 10 pi = 10 × π ; 350 dm² = 350 ;
   b × h ÷ 2 = b*h/2 ; majuscules et accents ignorés. Une unité du mauvais genre (cm au lieu de cm²) est refusée. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fmt, pi, v, nb, exact, approx, formule, signe, fig } = MJ.Aire;
  const { mot, vraiFaux } = MJ.Dec;
  const C = MJ.CONTENT['5e/ch08'];
  const T = n => `{${n}}`;
  const L = 'L', A_ = 'A';   // genre d'unité attendu : longueur ou aire
  const A = '<span class="fe-var">𝒜</span>', P = v('P');

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };

  /* ================= Partie I : périmètres ================= */
  const P1 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Le {0} d’une figure est la longueur de son contour.',
      trous: [mot(['périmètre'], { 'aire': 'L’aire mesure la surface, pas le contour.' })], etiquettes: ['périmètre', 'aire', 'diamètre'], pourquoi: 'Le périmètre, c’est la longueur du tour de la figure.', taille: 11
    }),
    () => { // carré
      const c = pick([2.5, 3.5, 3.6, 4.5, 6, 7, 8, 1.2, 12]);
      return { consigne: 'Périmètre d’un carré.', html: `${fig({ type: 'carre', c, u: 'cm' })}Un carré de côté ${fmt(c)} cm a pour périmètre {0} cm.`,
        trous: [nb(4 * c, { [c * c]: 'Ça, c’est l’aire (côté × côté). Le périmètre, c’est 4 × côté.', [2 * c]: 'Un carré a 4 côtés.' }, { genre: L })], pourquoi: `${P} = 4 × ${fmt(c)} = ${fmt(4 * c)} cm.` };
    },
    () => { // rectangle
      const [Lo, l] = pick([[7.5, 4], [6, 4], [8, 3], [9, 2.5], [12, 5], [10, 6.5], [5.5, 3]]);
      return { consigne: 'Périmètre d’un rectangle.', html: `${fig({ type: 'rect', L: Lo, l, u: 'm' })}${P} = 2 × ({0} + {1}) = {2} m`,
        trous: [nb(Lo), nb(l), nb(2 * (Lo + l), { [Lo + l]: 'Il manque le « 2 × » : il y a deux longueurs et deux largeurs.', [Lo * l]: 'Ça, c’est l’aire.' }, { genre: L })],
        pourquoi: `${P} = 2 × (${fmt(Lo)} + ${fmt(l)}) = 2 × ${fmt(Lo + l)} = ${fmt(2 * (Lo + l))} m.` };
    },
    () => { // unités différentes (exercice de la leçon)
      const Lm = pick([1, 1.2, 1.5, 2]), l = pick([40, 50, 60, 75, 80, 85]);
      return { consigne: 'Attention aux unités !', html: `Un rectangle mesure ${fmt(Lm)} m sur ${l} cm.<br>${fmt(Lm)} m = {0} cm, donc son périmètre est {1} cm.`,
        trous: [nb(Lm * 100, { [Lm * 10]: '1 m = 100 cm.' }), nb(2 * (Lm * 100 + l), { [2 * (Lm + l)]: 'Convertis d’abord les mètres en centimètres.' }, { genre: L })],
        pourquoi: `${fmt(Lm)} m = ${fmt(Lm * 100)} cm ; ${P} = 2 × (${fmt(Lm * 100)} + ${l}) = ${fmt(2 * (Lm * 100 + l))} cm.` };
    },
    () => { // triangle, unités mélangées (exercice de la leçon)
      const a = rand(3, 6), b = rand(35, 65), c = pick([0.4, 0.5, 0.6, 0.7]);
      return { consigne: 'Périmètre en mm.', html: `Un triangle a pour côtés ${a} cm, ${b} mm et ${fmt(c)} dm.<br>Son périmètre est {0} mm.`,
        trous: [nb(a * 10 + b + c * 100, {}, { genre: L })], pourquoi: `${a} cm = ${a * 10} mm et ${fmt(c)} dm = ${fmt(c * 100)} mm : ${a * 10} + ${b} + ${fmt(c * 100)} = ${fmt(a * 10 + b + c * 100)} mm.` };
    },
    () => { // polygone (la clôture)
      const n = rand(4, 6), cotes = Array.from({ length: n }, () => rand(3, 25));
      const s = cotes.reduce((x, y) => x + y, 0);
      return { consigne: 'La clôture du fermier.', html: `${fig({ type: 'polygone', cotes, u: 'm' })}Il faut {0} m de clôture pour faire le tour du champ.`,
        trous: [nb(s, {}, { genre: L })], pourquoi: `On additionne tous les côtés : ${cotes.join(' + ')} = ${s} m.` };
    },
    () => { // carré : retrouver le côté (questions flash)
      const c = rand(4, 15);
      return { consigne: 'Le côté du carré.', html: `Un carré a pour périmètre ${4 * c} cm. Son côté mesure {0} cm.`, trous: [nb(c, { [2 * c]: 'Un carré a 4 côtés égaux : on divise par 4.' }, { genre: L })], pourquoi: `${4 * c} ÷ 4 = ${c} cm.` };
    },
    () => ({ // propriété du cercle
      consigne: 'Complète la propriété.', html: 'La longueur d’un cercle est {0} à son diamètre. Le coefficient est le nombre {1}, qui vaut environ {2}.',
      trous: [mot(['proportionnelle']), formule(['π', 'pi']), nb(3.14, { 3: 'Plus précis : au centième.', 3.1: 'Au centième : 3,14.' })], etiquettes: ['proportionnelle', 'égale', 'π', '3,14', '2'], pourquoi: `${P} = π × ${v('d')}, avec π ≈ 3,14.`, taille: 12
    }),
    () => ({ // formules du cercle
      consigne: 'Les formules du cercle.', html: `Pour un cercle de diamètre ${v('d')} et de rayon ${v('r')} :<br>${P} = π × {0} &nbsp; ou &nbsp; ${P} = 2 × π × {1}`,
      trous: [formule(['d', 'diamètre', 'diametre'], { r: 'Avec le rayon, il faut aussi le « 2 × ».' }), formule(['r', 'rayon'], { d: 'Avec le diamètre, il n’y a pas de « 2 × ».' })], etiquettes: ['d', 'r'], pourquoi: 'Le diamètre vaut deux rayons : π × d = 2 × π × r.', taille: 3
    }),
    () => { // valeur exacte (questions flash)
      if (Math.random() < .5) {
        const d = pick([4, 6, 10, 12, 20, 70]);
        return { consigne: 'Valeur exacte.', html: `${fig({ type: 'disque', d, u: 'cm' })}La longueur exacte du cercle de diamètre ${d} cm est {0} cm.`,
          trous: [exact(d, { [2 * d]: 'Avec le diamètre, c’est π × d, sans le « 2 × ».', [d / 2]: 'π × d : multiplie par le diamètre entier.', [d * d]: 'Ça ressemble à une aire : pour la longueur, c’est π × d.' }, { genre: L })], pourquoi: `${P} = π × ${d} = ${pi(d)} cm.`, taille: 6 };
      }
      const r = pick([3, 4, 5, 7, 10, 2.5]);
      return { consigne: 'Valeur exacte.', html: `${fig({ type: 'disque', r, u: 'm' })}La longueur exacte du cercle de rayon ${fmt(r)} m est {0} m.`,
        trous: [exact(2 * r, { [r]: 'Avec le rayon, il faut le « 2 × » : 2 × π × r.', [r * r]: 'Ça, c’est l’aire du disque. La longueur, c’est 2 × π × r.' }, { genre: L })], pourquoi: `${P} = 2 × π × ${fmt(r)} = ${pi(2 * r)} m.`, taille: 6 };
    },
    () => { // valeur approchée avec π ≈ 3,14
      const [quoi, x] = pick([['diamètre', 10], ['diamètre', 2], ['diamètre', 100], ['diamètre', 20], ['rayon', 5], ['rayon', 1], ['rayon', 50], ['diamètre', 3]]);
      const k = quoi === 'rayon' ? 2 * x : x;
      return { consigne: 'Valeur approchée (π ≈ 3,14).', html: `Une roue a un ${quoi} de ${x} cm. En un tour, elle avance d’environ {0} cm.`,
        trous: [approx(k, { [x * 3.14]: 'Avec le rayon, n’oublie pas le « 2 × ».' }, { genre: L })], pourquoi: `${quoi === 'rayon' ? `2 × π × ${x}` : `π × ${x}`} = ${pi(k)} ≈ ${fmt(k * 3.14)} cm.` };
    },
    () => { // le tour de la piscine (exercice de la leçon)
      const d = pick([2, 3, 4, 5, 6, 10]);
      return { consigne: 'La piscine ronde (π ≈ 3,14).', html: `Une piscine ronde a un tour de ${fmt(d * 3.14)} m. Son diamètre mesure {0} m.`,
        trous: [nb(d, { [d / 2]: 'Ça, c’est le rayon : on demande le diamètre.' }, { genre: L })], pourquoi: `${P} = π × ${v('d')}, donc ${v('d')} = ${fmt(d * 3.14)} ÷ 3,14 = ${d} m.` };
    }
  ];

  /* ================= Partie II : aires ================= */
  const P2 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'L’{0} d’une figure mesure la surface qu’elle occupe. Elle s’exprime en unités d’aire, comme le {1}.',
      trous: [mot(['aire'], { 'périmètre': 'Le périmètre mesure le contour.' }), formule(['cm²', 'cm2', 'cm^2', 'm²', 'm2', 'm^2', 'mm²', 'dm²', 'km²', 'centimètre carré', 'mètre carré'], { cm: 'cm est une unité de longueur.', m: 'm est une unité de longueur.' })],
      etiquettes: ['aire', 'périmètre', 'cm²', 'cm'], pourquoi: 'Aire → surface → cm², m²… ; périmètre → contour → cm, m…', taille: 10
    }),
    () => { // rectangle
      const [Lo, l] = pick([[7, 8], [6, 9], [5, 12], [2.5, 4], [9, 3], [11, 4], [7.5, 2], [10, 3.2]]);
      return { consigne: 'Aire d’un rectangle.', html: `${fig({ type: 'rect', L: Lo, l, u: 'cm' })}${A} = {0} cm²`,
        trous: [nb(Lo * l, { [2 * (Lo + l)]: 'Ça, c’est le périmètre. L’aire, c’est L × ℓ.', [Lo + l]: 'On multiplie la longueur par la largeur.' }, { genre: A_ })], pourquoi: `${A} = ${fmt(Lo)} × ${fmt(l)} = ${fmt(Lo * l)} cm².` };
    },
    () => { // carré
      const c = rand(3, 12);
      return { consigne: 'Aire d’un carré.', html: `${fig({ type: 'carre', c, u: 'm' })}${A} = {0} m²`,
        trous: [nb(c * c, { [4 * c]: 'Ça, c’est le périmètre. L’aire, c’est c × c.', [2 * c]: 'c² = c × c, pas 2 × c.' }, { genre: A_ })], pourquoi: `${A} = ${c} × ${c} = ${c * c} m².` };
    },
    () => { // triangle rectangle (exercice de la leçon)
      const [a, b] = pick([[9, 12], [6, 8], [10, 5], [4, 7], [12, 3], [8, 9]]);
      return { consigne: 'Aire d’un triangle rectangle.', html: `${fig({ type: 'trirect', a, b, u: 'cm' })}${A} = {0} cm²`,
        trous: [nb(a * b / 2, { [a * b]: 'C’est l’aire du rectangle : le triangle en est la moitié.' }, { genre: A_ })], pourquoi: `${A} = ${a} × ${b} ÷ 2 = ${fmt(a * b / 2)} cm².` };
    },
    () => { // triangle, base et hauteur (+ un côté piège)
      const [bb, h] = pick([[6, 4], [8, 5.5], [10, 3], [7, 4], [12, 5], [3.5, 2], [9, 6]]), cote = h + rand(1, 3);
      return { consigne: 'Aire d’un triangle.', html: `${fig({ type: 'tri', b: bb, h, cote, t: pick([.3, .7, 1.2]), u: 'cm' })}La hauteur relative à la base est en rouge.<br>${A} = {0} cm²`,
        trous: [nb(bb * h / 2, { [bb * h]: 'N’oublie pas de diviser par 2.', [bb * cote / 2]: 'Le côté oblique n’est pas la hauteur : prends le segment rouge.', [bb * cote]: 'Prends la hauteur (en rouge), et divise par 2.' }, { genre: A_ })],
        pourquoi: `${A} = ${frac2(fmt(bb) + ' × ' + fmt(h))} = ${fmt(bb * h / 2)} cm². Le côté de ${fmt(cote)} cm ne sert pas.` };
    },
    () => { // parallélogramme (+ côté oblique piège)
      const [bb, h] = pick([[7, 3.2], [9, 4], [6, 5], [8, 2.5], [10, 4], [5, 3]]), cote = h + rand(1, 2);
      return { consigne: 'Aire d’un parallélogramme.', html: `${fig({ type: 'para', b: bb, h, cote, u: 'cm' })}${A} = {0} cm²`,
        trous: [nb(bb * h, { [bb * cote]: 'Attention : la hauteur n’est pas le côté oblique !', [bb * h / 2]: 'Pas de « ÷ 2 » pour un parallélogramme : A = b × h.' }, { genre: A_ })], pourquoi: `${A} = ${fmt(bb)} × ${fmt(h)} = ${fmt(bb * h)} cm².` };
    },
    () => { // parallélogramme : retrouver la hauteur
      const [bb, h] = pick([[9, 4], [8, 5], [6, 7], [12, 3], [5, 8]]);
      return { consigne: 'Retrouver une hauteur.', html: `Un parallélogramme a une aire de ${bb * h} cm² et une base de ${bb} cm.<br>La hauteur relative à cette base mesure {0} cm.`,
        trous: [nb(h, {}, { genre: L })], pourquoi: `${A} = ${v('b')} × ${v('h')}, donc ${v('h')} = ${bb * h} ÷ ${bb} = ${h} cm.` };
    },
    () => { // disque, valeur exacte
      const r = pick([3, 4, 5, 6, 10, 2]);
      return { consigne: 'Aire d’un disque (valeur exacte).', html: `${fig({ type: 'disque', r, u: 'cm' })}${A} = π × {0} × {1} = {2} cm²`,
        trous: [nb(r), nb(r), exact(r * r, { [2 * r]: 'Ça, c’est la longueur du cercle (2 × π × r). L’aire, c’est π × r × r.', [r]: 'Il faut multiplier par r deux fois.' }, { genre: A_ })], pourquoi: `${A} = π × ${r} × ${r} = ${pi(r * r)} cm².`, taille: 4 };
    },
    () => { // disque, diamètre donné
      const d = pick([4, 6, 10, 8, 20]);
      return { consigne: 'Aire d’un disque (valeur exacte).', html: `${fig({ type: 'disque', d, u: 'm' })}Le rayon mesure {0} m et l’aire vaut {1} m².`,
        trous: [nb(d / 2, {}, { genre: L }), exact(d * d / 4, { [d * d]: 'Il faut le rayon (la moitié du diamètre), pas le diamètre.', [d]: 'π × r × r, avec r = ' + d / 2 + '.' }, { genre: A_ })], pourquoi: `${v('r')} = ${d} ÷ 2 = ${d / 2} m ; ${A} = π × ${d / 2} × ${d / 2} = ${pi(d * d / 4)} m².`, taille: 5 };
    },
    () => pick([ // la pizza, le demi-disque
      { consigne: 'La pizza.', html: 'Si le rayon d’un disque double, son aire est multipliée par {0}.', trous: [nb(4, { 2: 'Non ! π × (2r) × (2r) = 4 × π × r × r.' })], pourquoi: 'π × 2r × 2r = 4 × π × r × r : l’aire est multipliée par 4. Une pizza de rayon 30 cm, c’est 4 pizzas de rayon 15 cm !' },
      { consigne: 'Le demi-disque.', html: `${fig({ type: 'disque', r: 2, demi: true, u: 'cm' })}L’aire exacte de ce demi-disque est {0} cm².`, trous: [exact(2, { 4: 'C’est le disque entier : prends la moitié.' }, { genre: A_ })], pourquoi: 'π × 2 × 2 = 4π pour le disque entier, donc 2π pour la moitié.', taille: 5 }
    ]),
    () => { // la grange (figure composée)
      const Lo = pick([4, 6, 8, 10]), l = rand(3, 6), t = pick([2, 3, 4]);
      return { consigne: 'Figure composée : la grange.', html: `${fig({ type: 'maison', L: Lo, l, t, u: 'm' })}Rectangle : {0} m² ; triangle : {1} m² ; grange : {2} m².`,
        trous: [nb(Lo * l, {}, { genre: A_ }), nb(Lo * t / 2, { [Lo * t]: 'Le toit est un triangle : divise par 2.' }, { genre: A_ }), nb(Lo * l + Lo * t / 2, {}, { genre: A_ })], pourquoi: `${Lo} × ${l} = ${Lo * l} ; ${Lo} × ${t} ÷ 2 = ${Lo * t / 2} ; ${Lo * l} + ${Lo * t / 2} = ${Lo * l + Lo * t / 2} m².`, taille: 4 };
    },
    () => { // figure en L : on soustrait
      const Lo = pick([8, 10, 12]), H = pick([6, 8]), a = pick([3, 4]), b = pick([2, 3]);
      return { consigne: 'Figure composée : on enlève un coin.', html: `${fig({ type: 'elle', L: Lo, H, a, b, u: 'm' })}Grand rectangle ${Lo} × ${H} moins le coin ${a} × ${b} : ${A} = {0} m²`,
        trous: [nb(Lo * H - a * b, { [Lo * H]: 'Il faut retirer le coin enlevé.', [Lo * H + a * b]: 'Le coin est enlevé : on soustrait son aire.' }, { genre: A_ })], pourquoi: `${Lo} × ${H} − ${a} × ${b} = ${Lo * H} − ${a * b} = ${Lo * H - a * b} m².` };
    },
    () => { // les formules
      const [nom, oks, aide] = pick([
        ['d’un triangle de base b et de hauteur h', ['b × h ÷ 2', 'b×h/2', 'bh/2', '(b × h) ÷ 2'], 'b × h ÷ 2'],
        ['d’un parallélogramme de base b et de hauteur h', ['b × h', 'bh', 'h × b'], 'b × h'],
        ['d’un disque de rayon r', ['π × r × r', 'π × r²', 'πr²', 'r × r × π', 'πr^2', 'π × r^2'], 'π × r × r'],
        ['d’un carré de côté c', ['c × c', 'c²', 'c^2', 'cc'], 'c × c']
      ]);
      return { consigne: 'La bonne formule.', html: `L’aire ${nom.replace(/\b([bhrc])\b/g, m => v(m))} est : ${A} = {0}`, trous: [formule(oks, { 'b × h': 'Pour un triangle, on divise par 2.', 'b × h ÷ 2': 'Pas de « ÷ 2 » pour le parallélogramme.', '2 × π × r': 'Ça, c’est la longueur du cercle.', '4 × c': 'Ça, c’est le périmètre du carré.' })],
        etiquettes: shuffle(['b × h ÷ 2', 'b × h', 'π × r × r', '2 × π × r', 'c × c', '4 × c']), pourquoi: `${A} = ${aide}.`, taille: 10 };
    }
  ];
  const frac2 = s => `${s} ÷ 2`;

  /* ================= Partie III : conversions d'unités d'aire ================= */
  const UNITES = ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²'];
  const P3 = [
    () => ({ // la propriété
      consigne: 'Complète la propriété.', html: 'Pour passer d’une unité d’aire à l’unité immédiatement inférieure, on multiplie par {0}. Dans le tableau, chaque colonne a {1} chiffres.',
      trous: [nb(100, { 10: 'Par 10, c’est pour les longueurs. Pour les aires, c’est 100.' }), nb(2)], etiquettes: ['10', '100', '2', '1'], pourquoi: '1 m² = 10 dm × 10 dm = 100 dm².', taille: 4
    }),
    () => ({ // le carrelage
      consigne: 'Le carrelage.', html: 'Un carré de 1 m de côté mesure 10 dm sur 10 dm : il contient {0} carreaux de 1 dm². Donc 1 m² = {1} dm².',
      trous: [nb(100, { 10: '10 rangées de 10 carreaux.' }), nb(100, { 10: '10 rangées de 10 carreaux.' })], pourquoi: '10 × 10 = 100 : 1 m² = 100 dm².'
    }),
    () => { // vers l'unité inférieure
      const i = rand(3, 5), k = pick([1, 3, 7, 2.5, 3.5, 4.2, 12]), sauts = pick([1, 1, 2]);
      const j = Math.min(6, i + sauts), f = 100 ** (j - i);
      return { consigne: 'Convertis.', html: `${fmt(k)} ${UNITES[i]} = {0} ${UNITES[j]}`, trous: [nb(k * f, { [k * 10 ** (j - i)]: 'Pour les aires, c’est × 100 à chaque colonne, pas × 10.' }, { genre: A_ })], pourquoi: `${j - i} colonne${j - i > 1 ? 's' : ''} vers la droite : × ${fmt(f)}. ${fmt(k)} ${UNITES[i]} = ${fmt(k * f)} ${UNITES[j]}.` };
    },
    () => { // vers l'unité supérieure
      const [k, i, j] = pick([[1250, 5, 4], [1250, 5, 3], [450, 6, 5], [35000, 5, 3], [80, 4, 3], [7, 6, 5], [5, 3, 2], [300, 6, 5], [2500, 4, 3]]);
      const f = 100 ** (i - j);
      return { consigne: 'Convertis.', html: `${fmt(k)} ${UNITES[i]} = {0} ${UNITES[j]}`, trous: [nb(k / f, { [k / 10 ** (i - j)]: 'Pour les aires, c’est ÷ 100 à chaque colonne.', [k * f]: 'On va vers une unité plus grande : le nombre devient plus petit.' }, { genre: A_ })], pourquoi: `${i - j} colonne${i - j > 1 ? 's' : ''} vers la gauche : ÷ ${fmt(f)}. ${fmt(k)} ${UNITES[i]} = ${fmt(k / f)} ${UNITES[j]}.` };
    },
    () => { // hectares et ares
      return pick([
        () => { const k = pick([2.4, 3, 1.5, 0.5, 12]); return { consigne: 'Les terrains.', html: `${fmt(k)} ha = {0} m²`, trous: [nb(k * 10000, { [k * 100]: '1 ha = 1 hm² = 10 000 m².' }, { genre: A_ })], pourquoi: `1 ha = 10 000 m² : ${fmt(k)} ha = ${fmt(k * 10000)} m².` }; },
        () => { const k = pick([3, 5, 12, 2.5]); return { consigne: 'Les terrains.', html: `${fmt(k)} a = {0} m²`, trous: [nb(k * 100, { [k * 10]: '1 a = 1 dam² = 100 m².' }, { genre: A_ })], pourquoi: `1 a = 100 m² : ${fmt(k)} a = ${fmt(k * 100)} m².` }; },
        () => { const k = pick([36500, 20000, 15000, 45000, 8000]); return { consigne: 'Les terrains.', html: `${fmt(k)} m² = {0} ha`, trous: [nb(k / 10000, {}, { genre: A_ })], pourquoi: `1 ha = 10 000 m² : ${fmt(k)} ÷ 10 000 = ${fmt(k / 10000)} ha.` }; },
        () => { const k = pick([0.8, 2, 1.5, 3]); return { consigne: 'Les terrains.', html: `${fmt(k)} km² = {0} ha`, trous: [nb(k * 100, {}, { genre: A_ })], pourquoi: `1 km² = 100 hm² = 100 ha : ${fmt(k)} km² = ${fmt(k * 100)} ha.` }; },
        () => ({ consigne: 'Les terrains.', html: '1 ha = {0} a', trous: [nb(100, { 10: 'Chaque colonne du tableau : × 100.' })], pourquoi: '1 ha = 1 hm² = 100 dam² = 100 a.' })
      ])();
    },
    () => { // vrai ou faux
      const [txt, vrai, why] = pick([
        ['1 m² = 10 dm²', false, '1 m² = 100 dm² (10 dm × 10 dm).'],
        ['1 m² = 100 dm²', true, '10 dm × 10 dm = 100 dm².'],
        ['1 cm² = 100 mm²', true, '10 mm × 10 mm = 100 mm².'],
        ['1 m² = 100 cm²', false, '1 m² = 10 000 cm² (100 cm × 100 cm).'],
        ['1 ha = 10 000 m²', true, 'Un hectare, c’est un carré de 100 m de côté.'],
        ['1 a = 1 000 m²', false, '1 a = 100 m² (un carré de 10 m de côté).']
      ]);
      return { consigne: 'Vrai ou faux ?', html: `${txt} : {0}`, trous: [vraiFaux(vrai)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // comparer
      const [a, ua, bb, ub, va, vb] = pick([
        [3, 'm²', 250, 'dm²', 300, 250], [2, 'ha', 15000, 'm²', 20000, 15000], [5, 'cm²', 500, 'mm²', 500, 500],
        [0.5, 'm²', 5000, 'cm²', 5000, 5000], [12, 'a', 1, 'ha', 1200, 10000], [40, 'dm²', 0.5, 'm²', 40, 50]
      ]);
      return { consigne: 'Complète avec <, > ou =.', html: `${fmt(a)} ${ua} {0} ${fmt(bb)} ${ub}`, trous: [signe(va, vb)], etiquettes: ['<', '>', '='], pourquoi: `Dans la même unité : ${fmt(va)} et ${fmt(vb)}.`, taille: 2 };
    },
    () => pick([ // pièges (questions flash)
      { consigne: 'Le piège des unités.', html: 'Un périmètre mesuré en mètres s’écrit en {0}. Une aire mesurée en mètres carrés s’écrit en {1}.', trous: [formule(['m', 'mètre', 'mètres', 'metre', 'metres'], { 'm²': 'Un périmètre est une longueur.' }), formule(['m²', 'm2', 'm^2', 'mètre carré', 'mètres carrés', 'metre carre'], { m: 'Une aire s’exprime en unités d’aire.' })], etiquettes: ['m', 'm²'], pourquoi: 'Périmètre → longueur → m ; aire → surface → m².', taille: 4 },
      { consigne: 'Le piège des unités.', html: '50 cm² = {0} m²', trous: [nb(0.005, { 0.5: '1 m² = 10 000 cm², pas 100.', 0.05: '1 m² = 10 000 cm² : on divise par 10 000.' }, { genre: A_ })], pourquoi: '1 m² = 10 000 cm² : 50 ÷ 10 000 = 0,005 m².', taille: 6 }
    ])
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.aideSaisie = 'Tape un nombre (31,4 ou 31.4), une valeur exacte avec π (10π ou 10 pi), ou un mot. L’unité est facultative.';
})(window.MJ);
