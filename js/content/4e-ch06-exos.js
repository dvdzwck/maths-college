/* Exercices (type A) du chapitre 6 de 4e « Proportionnalité et fonctions ».
   Un exercice par grande partie de la leçon de David, avec ses exemples et ceux de ses exercices. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], touches?, aide?, pourquoi }
   Les nombres sont acceptés avec ou sans unité ; les formules tapées, sous toutes leurs écritures égales. */
(function (MJ) {
  const { pick, shuffle, frac: F } = MJ.U;
  const { nb, num, ouiNon, mot } = MJ.Prop;
  const { f, tab, graphe } = MJ.Montg;
  const { denom, pc } = MJ.GP;
  const C = MJ.CONTENT['4e/ch06'];
  const serie = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const VF = ['vrai', 'faux'], ON = ['oui', 'non'];
  const TOUCHES = [{ texte: 'x', ajoute: 'x' }, { texte: '²', ajoute: '²' }, { texte: '+', ajoute: '+' }, { texte: '−', ajoute: '−' }];
  const AIDE = 'Tape une formule, par exemple 3x + 2 ou 2 + 3 × x. Toutes les écritures égales sont acceptées.';
  const expr = (e, rep, msgs) => MJ.Lit.expr(e, { rep, msgs });
  const formule = q => ({ touches: TOUCHES, aide: AIDE, taille: 10, ...q });

  /* ================= Partie I : calculer ================= */
  const P1 = [
    () => { // proportionnel ou non
      const T = MJ.GP.tableauOuNon();
      return { consigne: 'Est-ce un tableau de proportionnalité ?', html: `${tab(['Durée (min)', ...T.xs], ['Altitude (m)', ...T.ys])}{0}`, trous: [ouiNon(T.oui, 'Compare les quotients, colonne par colonne.')], etiquettes: ON, pourquoi: T.why };
    },
    () => { // coefficient
      const k = pick([2.5, 1.5, 3, 5, 0.5]), xs = pick([[2, 4, 10], [4, 6, 12], [2, 8, 10]]);
      return { consigne: 'Trouve le coefficient de proportionnalité.', html: `${tab(['Masse (kg)', ...xs], ['Prix (€)', ...xs.map(x => x * k)])}On passe de la première ligne à la seconde en multipliant par {0}.`, trous: [num(k)], pourquoi: `${xs.map(x => `${nb(x * k)} ÷ ${x}`).join(' = ')} = ${nb(k)}.` };
    },
    () => { // recette ou briques : passer par l'unité
      const [n, q, m, u, t] = pick([[4, 200, 10, 'g', 'crêpes'], [4, 12, 6, 'kg', 'sacs de lest'], [5, 40, 7, '€', 'tickets de vol'], [8, 16, 6, 'kg', 'briques'], [3, 60, 5, 'L', 'bouteilles de gaz'], [6, 90, 4, 'g', 'biscuits']]);
      return { consigne: 'Passe par l’unité.', html: `${n} ${t} : ${q} ${u}.<br>1 seul : {0} ${u}, donc ${m} ${t} : {1} ${u}.`, trous: [num(q / n), num(q / n * m, { [q + m - n]: 'On n’ajoute pas le même nombre : on multiplie.' })], pourquoi: `${q} ÷ ${n} = ${nb(q / n)}, puis ${m} × ${nb(q / n)} = ${nb(q / n * m)}.` };
    },
    () => { // additionner deux colonnes
      const u = pick([3.5, 4, 6, 7, 2.5]), [a, b] = pick([[4, 2], [5, 1], [6, 2], [10, 5]]);
      return { consigne: 'Complète ce tableau de proportionnalité en additionnant deux colonnes.', html: `${tab(['Tours', a, b, a + b], ['Prix (€)', a * u, b * u, '{0}'])}`, trous: [num((a + b) * u)], pourquoi: `${a} + ${b} = ${a + b}, donc ${nb(a * u)} + ${nb(b * u)} = ${nb((a + b) * u)}.` };
    },
    () => { // produit en croix
      const [a, b, c, d] = pick([[6, 9, 14, 21], [5, 8, 10, 16], [4, 10, 6, 15], [6, 4, 15, 10], [2, 7, 6, 21], [8, 12, 6, 9]]);
      return { consigne: 'Calcule la quatrième proportionnelle.', html: `${tab(['Litres de gaz', a, c], ['Minutes de vol', b, '{1}'])}Produit en croix : ? = ${b} × {0} ÷ ${a}`, trous: [num(c), num(d, { [b + c - a]: 'Ajouter le même nombre ne marche pas : multiplie.' })], pourquoi: `${b} × ${c} ÷ ${a} = ${b * c} ÷ ${a} = ${d}.` };
    },
    () => pick([
      { consigne: 'Complète la propriété.', html: `${tab([f('a'), f('c')], [f('b'), f('d')], { classe: 'mtg-croix' })}C’est un tableau de proportionnalité si et seulement si ${f('a × d')} = {0}.`, trous: [{ rep: 'b × c', check: MJ.Lit.expr('b*c').check }], etiquettes: ['b × c', 'a × c', 'b + c'], pourquoi: 'Les produits en croix sont égaux.', taille: 6 },
      { consigne: 'Complète la définition.', html: 'Deux grandeurs sont {0} si on passe de l’une à l’autre en {1} toujours par un même nombre.', trous: [mot(['proportionnelles']), mot(['multipliant'], { ajoutant: 'Ajouter un même nombre ne donne pas la proportionnalité.' })], etiquettes: shuffle(['proportionnelles', 'multipliant', 'ajoutant', 'égales']), pourquoi: 'Ce nombre s’appelle le coefficient de proportionnalité.', taille: 13 }
    ]),
    () => { // prendre un pourcentage, nouveau prix
      const [P, p, t] = pick([[80, 20, 'Un blouson'], [60, 10, 'Un casque'], [40, 25, 'Un sac'], [200, 30, 'Un vélo'], [50, 40, 'Un pull'], [120, 50, 'Une tente']]), r = P * p / 100;
      return { consigne: 'Les soldes.', html: `${t} coûte ${P} €. Le prix baisse de ${p} %.<br>Remise : {0} €. Nouveau prix : {1} €.`, trous: [num(r), num(P - r, { [P - p]: `La remise est ${p} % du prix, pas ${p} €.`, [r]: 'Ça, c’est la remise.' })], pourquoi: `${P} × ${p} ÷ 100 = ${nb(r)}, puis ${P} − ${nb(r)} = ${nb(P - r)}.` };
    },
    () => { // augmentation
      const [P, p] = pick([[50, 4], [200, 5], [30, 10], [40, 5], [150, 2], [25, 20]]), r = P * p / 100;
      return { consigne: 'Un prix qui augmente.', html: `Un abonnement à ${P} € augmente de ${p} %.<br>Son nouveau prix est {0} €.`, trous: [num(P + r, { [P + p]: `L’augmentation est ${p} % du prix, pas ${p} €.`, [r]: 'Ça, c’est seulement l’augmentation.' })], pourquoi: `${P} × ${p} ÷ 100 = ${nb(r)}, puis ${P} + ${nb(r)} = ${nb(P + r)}.` };
    },
    () => { // calculer un pourcentage
      const [a, n, t] = pick([[7, 28, 'élèves portent des lunettes'], [12, 40, 'ballons sont rouges'], [18, 20, 'vols sont réussis'], [15, 50, 'pilotes sont débutants'], [6, 25, 'nacelles sont neuves'], [30, 120, 'visiteurs ont volé']]);
      return { consigne: 'Ramène à 100.', html: `Sur ${n}, ${a} ${t}.<br>Cela représente {0} %.`, trous: [pc(a / n * 100, { [a]: 'Il faut ramener à 100, pas seulement compter.' })], pourquoi: `${F(a, n)} × 100 = ${a / n * 100}.` };
    },
    () => { // remises successives
      const [p, q] = pick([[30, 20], [20, 50], [50, 10], [10, 10]]), A = 100 - p, B = A - A * q / 100;
      return { consigne: 'Deux remises à la suite.', html: `Un article coûte 100 €. Il baisse de ${p} %, puis encore de ${q} %.<br>Après la première remise : {0} €. Prix final : {1} €.`, trous: [num(A), num(B, { [100 - p - q]: 'La seconde remise se calcule sur le prix déjà réduit.' })], pourquoi: `100 − ${p} = ${A}, puis ${q} % de ${A} = ${nb(A * q / 100)} et ${A} − ${nb(A * q / 100)} = ${nb(B)}. En tout, −${nb(100 - B)} % et pas −${p + q} %.` };
    },
    () => { // du plan à la réalité
      const [N, L] = pick([[25000, 4], [50000, 6], [100000, 3], [25000, 12], [50000, 5]]);
      return { consigne: 'La carte du pilote.', html: `Sur une carte au 1/${nb(N)}, deux villages sont à ${L} cm.<br>En réalité : {0} cm, soit {1} km.`, trous: [num(N * L), num(N * L / 100000, { [N * L / 1000]: '1 km = 100 000 cm.', [N * L / 10000]: '1 km = 100 000 cm.' })], pourquoi: `${L} × ${nb(N)} = ${nb(L * N)} cm, et 100 000 cm = 1 km.` };
    },
    () => { // trouver l'échelle
      const [m, cm, t] = pick([[6, 12, 'Un salon'], [10, 5, 'Un hangar'], [5, 10, 'Une nacelle géante'], [20, 10, 'Un ballon'], [8, 4, 'Une tente'], [30, 6, 'Une piste']]);
      return { consigne: 'Trouve l’échelle du plan.', html: `${t} de ${m} m mesure ${cm} cm sur un plan.<br>${m} m = {0} cm, donc l’échelle est 1/{1}.`, trous: [num(m * 100), denom(m * 100 / cm)], pourquoi: `${m * 100} ÷ ${cm} = ${m * 100 / cm} : 1 cm sur le plan représente ${m * 100 / cm} cm.` };
    }
  ];

  /* ================= Partie II : graphiques ================= */
  const TROIS = [ // une seule des trois courbes convient ; k : son coefficient, x : abscisse à lire
    { k: 1.5, x: 4, bonne: [[0, 0], [6, 9]], courbe: [[0, 0], [1, 3.4], [2, 5], [3, 5.9], [5, 6.8], [6, 7]], affine: [[0, 3], [6, 5]] },
    { k: 2, x: 3, bonne: [[0, 0], [5, 10]], courbe: [[0, 0], [2, .6], [3, 1.4], [4, 2.8], [5, 5], [6, 8]], affine: [[0, 5], [6, 8]] },
    { k: 1, x: 5, bonne: [[0, 0], [6, 6]], courbe: [[0, 0], [1, 4], [2, 6.5], [3, 8], [4, 9], [6, 10]], affine: [[0, 9], [6, 3]] }
  ];
  const trois = () => {
    const T = pick(TROIS), ordre = shuffle(['bonne', 'courbe', 'affine']), cols = ['#d0342c', '#1d6fb8', '#2f8f4e'];
    const svg = graphe({ nx: 6, ny: 10, u: 44, v: 24, lx: 'masse (kg)', ly: 'prix (€)', courbes: ordre.map((n, i) => { const p = T[n], j = n === 'affine' ? 0 : p.length - 1; return { pts: p, lisse: n === 'courbe', col: cols[i], nom: `(${i + 1})`, ou: p[j], dx: j ? 0 : 20, dy: -8 }; }) });
    return { T, svg, num: ordre.indexOf('bonne') + 1, ordre };
  };
  const P2 = [
    () => { const Q = trois(); return { consigne: 'Une seule de ces courbes représente une situation de proportionnalité. Laquelle ?', html: `${Q.svg}La courbe {0}`, trous: [{ rep: `(${Q.num})`, check: s => ({ ok: String(s).replace(/\D/g, '') === String(Q.num), msg: 'Cherche une droite qui passe par l’origine.' }) }], etiquettes: ['(1)', '(2)', '(3)'], pourquoi: `La courbe (${Q.num}) est une droite qui passe par l’origine. La (${Q.ordre.indexOf('courbe') + 1}) n’est pas une droite, la (${Q.ordre.indexOf('affine') + 1}) ne passe pas par l’origine.`, taille: 4 }; },
    () => { // lire et coefficient
      const [k, x] = pick([[1.5, 4], [2, 3], [2.5, 2], [3, 2], [1.5, 2], [0.5, 4]]), fin = Math.min(6, 9 / k);
      return { consigne: 'Lis sur la droite, puis trouve le coefficient.', html: `${graphe({ nx: 6, ny: 9, u: 44, v: 26, lx: 'durée (min)', ly: 'gaz (L)', courbes: [{ pts: [[0, 0], [fin, fin * k]] }], points: [[x, x * k]] })}L’image de ${x} est {0}. Le coefficient est {1}.`, trous: [num(x * k), num(k, { [x * k]: 'Divise cette valeur par l’abscisse.' })], pourquoi: `On lit ${nb(x * k)}, puis ${nb(x * k)} ÷ ${x} = ${nb(k)}.` };
    },
    () => pick([
      { consigne: 'Complète la propriété.', html: 'Si deux grandeurs sont proportionnelles, alors les points qui représentent la situation sont {0} avec l’{1} du repère.', trous: [mot(['alignés', 'alignes']), mot(['origine'])], etiquettes: shuffle(['alignés', 'origine', 'espacés', 'axe']), pourquoi: 'Et si les points sont alignés avec l’origine, alors les grandeurs sont proportionnelles.', taille: 9 },
      { consigne: 'Complète la propriété.', html: 'Si les points sont alignés avec l’origine du repère, alors les deux grandeurs sont {0}.', trous: [mot(['proportionnelles'])], etiquettes: ['proportionnelles', 'égales', 'inverses'], pourquoi: 'C’est comme cela qu’on reconnaît la proportionnalité sur un graphique.', taille: 14 }
    ]),
    () => { // vrai ou faux
      const [t, v, w] = pick([
        ['Si les points sont alignés, alors il y a toujours proportionnalité.', false, 'La droite doit aussi passer par l’origine.'],
        ['Une droite qui passe par (0 ; 2) représente une situation de proportionnalité.', false, 'Elle ne passe pas par l’origine (0 ; 0).'],
        ['Si la courbe n’est pas une droite, il n’y a pas proportionnalité.', true, 'Les points doivent être alignés avec l’origine.'],
        ['Une droite qui passe par (0 ; 0) et (2 ; 6) représente une proportionnalité de coefficient 3.', true, '6 ÷ 2 = 3.'],
        ['Une courbe qui passe par l’origine représente toujours une proportionnalité.', false, 'Il faut aussi que ce soit une droite.']]);
      return { consigne: 'Vrai ou faux ?', html: `« ${t} » {0}`, trous: [MJ.Dec.vraiFaux(v, w)], etiquettes: VF, pourquoi: w, taille: 5 };
    },
    () => { // proportionnel ou non, un seul graphique
      const oui = Math.random() < .5, pts = oui ? pick([[[1, 2], [2, 4], [3, 6], [4, 8]], [[2, 3], [4, 6], [6, 9]], [[1, 1], [3, 3], [5, 5]]]) : pick([[[0, 2], [1, 3], [3, 5], [5, 7]], [[1, 1], [2, 4], [3, 9]], [[0, 9], [2, 6], [4, 3]], [[1, 4], [2, 6], [4, 7]]]);
      const w = oui ? 'Les points sont alignés avec l’origine.' : 'Les points ne sont pas alignés avec l’origine.';
      return { consigne: 'Les deux grandeurs sont-elles proportionnelles ?', html: `${graphe({ nx: 6, ny: 9, u: 44, v: 26, lx: 'temps (s)', ly: 'altitude (m)', points: pts })}{0}`, trous: [ouiNon(oui, 'Imagine la droite qui part de l’origine.')], etiquettes: ON, pourquoi: w };
    },
    () => { // lire dans les deux sens
      const [k, a, b] = pick([[2, 2, 8], [3, 3, 6], [1.5, 2, 6], [2, 4, 6]]), fin = Math.min(6, 9 / k);
      return { consigne: 'Lis sur la droite.', html: `${graphe({ nx: 6, ny: 9, u: 44, v: 26, lx: 'masse (kg)', ly: 'prix (€)', courbes: [{ pts: [[0, 0], [fin, fin * k]], col: '#2f8f4e' }] })}${a} kg coûtent {0} €. Pour ${b} €, on a {1} kg.`, trous: [num(a * k, { [a / k]: 'Pars de l’axe des masses.' }), num(b / k, { [b * k]: 'Pars de l’axe des prix.' })], pourquoi: `Le coefficient est ${nb(k)} : ${a} × ${nb(k)} = ${nb(a * k)} et ${b} ÷ ${nb(k)} = ${nb(b / k)}.` };
    },
    () => { // point aligné ?
      const [x, k, z] = pick([[2, 3, 5], [4, 2, 6], [3, 4, 5], [2, 1.5, 4]]);
      return { consigne: 'Prolonge la droite.', html: `Une droite passe par l’origine et par le point (${x} ; ${nb(x * k)}).<br>Elle passe aussi par le point (${z} ; {0}).`, trous: [num(z * k, { [x * k + z - x]: 'On n’ajoute pas : on multiplie par le coefficient.' })], pourquoi: `Coefficient : ${nb(x * k)} ÷ ${x} = ${nb(k)}, puis ${z} × ${nb(k)} = ${nb(z * k)}.` };
    },
    () => ({ consigne: 'Ali et Béa vendent des cerises.', aide: 'Tape deux nombres, puis un prénom.', html: `Ali : 6 € par kilogramme. Béa : 1,50 € pour le panier, puis 5 € par kilogramme.<br>Pour 0 kg, le graphique d’Ali part de {0} € et celui de Béa de {1} €.<br>Le prix proportionnel à la masse est celui de {2}.`, trous: [num(0), num(1.5), mot(['Ali'], { 'Béa': 'La droite de Béa ne passe pas par l’origine.' })], pourquoi: 'Seule la droite d’Ali passe par l’origine.' })
  ];

  /* ================= Partie III : en fonction de ================= */
  const RANDO = [[0, 0], [1, 5], [2, 9], [3, 9], [4, 12], [5, 16]];   // la randonnée de Zoé (exercice 6 de la leçon)
  const rando = () => graphe({ nx: 5, ny: 8, py: 2, u: 52, v: 28, lx: 'temps (h)', ly: 'distance (km)', courbes: [{ pts: RANDO, col: '#1d6fb8' }] });
  const P3 = [
    () => { // la bougie
      const [H, k, t] = pick([[18, 1.5, 4], [20, 2, 3], [15, 0.5, 4], [30, 2, 5]]);
      return formule({ consigne: 'La bougie. Exprime sa hauteur en fonction du temps.', html: `Une bougie de ${H} cm diminue de ${nb(k)} cm par heure.<br>Après ${t} h : {0} cm. Après ${f('x')} heures : ${f('h')} = {1}`, trous: [num(H - k * t), expr(`${H}-${k}x`, `${H} − ${nb(k)}x`, { [`${H}+${k}x`]: 'La bougie diminue : on enlève.', [`${H - k}x`]: 'Seule la partie qui fond dépend de x.' })], pourquoi: `${H} − ${nb(k)} × ${t} = ${nb(H - k * t)} et ${f(`h = ${H} − ${nb(k)}x`)}.` });
    },
    () => { // le cinéma
      const [a, k, s] = pick([[15, 5, 8], [20, 4, 9], [10, 6, 8], [12, 3, 7]]);
      return formule({ consigne: 'Avec ou sans la carte ? Écris les deux prix.', html: `La carte coûte ${a} €, puis chaque séance ${k} €. Sans carte, la séance coûte ${s} €.<br>Prix de ${f('x')} séances avec la carte : {0}<br>Sans la carte : {1}`, trous: [expr(`${a}+${k}x`, `${a} + ${k}x`, { [`${a + k}x`]: 'La carte n’est payée qu’une fois.' }), expr(`${s}x`, `${s}x`)], pourquoi: `Avec la carte : ${f(`${a} + ${k}x`)}. Sans la carte : ${f(`${s}x`)}, et c’est ce prix qui est proportionnel au nombre de séances.` });
    },
    () => { // remplacer dans une formule
      const [e, x, r, w] = pick([['260 − 4x²', 2, 244, '260 − 4 × 2² = 260 − 16'], ['260 − 4x²', 3, 224, '260 − 4 × 3² = 260 − 36'], ['260 − 4x²', 5, 160, '260 − 4 × 5² = 260 − 100'], ['260 − 4x²', 1, 256, '260 − 4 × 1² = 260 − 4']]);
      return { consigne: 'La boîte sans couvercle : calcule l’aire restante.', html: `${f(`A = ${e}`)}<br>Pour ${f(`x = ${x}`)} : ${f('A')} = {0} cm²`, trous: [num(r, { [260 - (4 * x) ** 2]: 'Le carré ne porte que sur x, pas sur 4.' })], pourquoi: `${w} = ${r}.` };
    },
    () => { // l'enclos
      const x = pick([1, 2, 3, 4, 5, 8, 9]);
      return { consigne: 'L’enclos de la chèvre.', html: `Avec 20 m de grillage, on fait un enclos rectangulaire de largeur ${f('x')} et de longueur ${f('10 − x')} (en mètres).<br>Pour ${f(`x = ${x}`)} : longueur {0} m et aire {1} m².`, trous: [num(10 - x), num(x * (10 - x))], pourquoi: `10 − ${x} = ${10 - x}, puis ${x} × ${10 - x} = ${x * (10 - x)}.` };
    },
    () => { // proportionnel ?
      const [e, t, v, w] = pick([['L = π × d', 'La longueur d’un cercle et son diamètre', true, 'On multiplie toujours par π.'], ['P = 2,60 + 1,20 × d', 'Le prix d’un taxi et la distance', false, 'Pour 0 km, on paie déjà 2,60 €.'], ['A = c²', 'L’aire d’un carré et son côté', false, 'Côté 1 : aire 1. Côté 2 : aire 4. Le quotient change.'], ['U = 120 × I', 'La tension et l’intensité (loi d’Ohm)', true, 'On multiplie toujours par 120.'], ['h = 18 − 1,5 × t', 'La hauteur d’une bougie et la durée', false, 'Pour 0 h, la hauteur est 18 cm et pas 0.']]);
      return { consigne: 'Est-ce une situation de proportionnalité ?', html: `${t} : ${f(e)}<br>{0}`, trous: [ouiNon(v, w)], etiquettes: ON, pourquoi: w };
    },
    () => pick([
      { consigne: 'Complète la définition.', html: 'Quand la valeur d’une grandeur dépend de la valeur d’une autre, on dit que la première est {0} de la seconde.', trous: [mot(['fonction'])], etiquettes: ['fonction', 'la moitié', 'le quotient'], pourquoi: 'On peut décrire cette dépendance par une formule, un tableau ou un graphique.', taille: 10 },
      { consigne: 'Complète la méthode pour tracer un graphique.', html: 'La grandeur dont on part se place en {0} (axe horizontal), celle qui en dépend en {1} (axe vertical).', trous: [mot(['abscisse', 'abscisses']), mot(['ordonnée', 'ordonnées'])], etiquettes: shuffle(['abscisse', 'ordonnée', 'légende']), pourquoi: 'On écrit aussi le nom des grandeurs et les unités.', taille: 10 }
    ]),
    () => { // le four, image
      const [x, y] = pick([[7, 160], [5, 130], [0, 20], [10, 180], [4, 110]]);
      return { consigne: 'Le four qui chauffe : lis la température.', html: `${C.four()}Au bout de ${x} min, la température est {0} °C.`, trous: [num(y)], pourquoi: `On part de ${x} sur l’axe des abscisses, on rejoint la courbe et on lit ${y} sur l’axe des ordonnées.` };
    },
    () => { // le four, antécédent
      const [x, y] = pick([[4, 110], [7, 160], [5, 130]]);
      return { consigne: 'Le four qui chauffe : lis la durée.', html: `${C.four()}Le four atteint ${y} °C au bout de {0} min.`, trous: [num(x)], pourquoi: `On part de ${y} sur l’axe des ordonnées, on rejoint la courbe et on lit ${x} sur l’axe des abscisses.` };
    },
    () => pick([
      { consigne: 'La randonnée de Zoé.', html: `${rando()}Au bout de 2 h, elle a parcouru {0} km. Elle a parcouru 12 km au bout de {1} h.`, trous: [num(9), num(4)], pourquoi: 'On lit 9 au-dessus de 2, et la courbe atteint 12 pour 4 h.' },
      { consigne: 'La randonnée de Zoé.', html: `${rando()}Zoé fait une pause entre {0} h et {1} h : la distance n’augmente plus.`, trous: [num(2), num(3)], pourquoi: 'La courbe est horizontale entre 2 h et 3 h : pause d’une heure.' }
    ])
  ];

  C.gens = { P1, P2, P3 };
  C.exos = { p1: () => serie(P1, 10), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.aideSaisie = 'Tape un nombre entier ou décimal (par exemple 4,5).';
})(window.MJ);
