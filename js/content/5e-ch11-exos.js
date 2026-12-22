/* Exercices (type A) du chapitre 11 de 5e « Étudier des situations de proportionnalité ».
   Un exercice par grande partie de la leçon de David, avec ses exemples, sa fiche d'exercices et ses questions flash.
   Les calculs restent faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 7,6 = 7,60 = 7.60 € ; 25 = 25 % après un « % » ; 500 = 1/500 pour une échelle. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { nb, prix, num, euros, mot, ouiNon } = MJ.Prop;
  const { signe } = MJ.Dec;
  const { tableau, tableauOuNon, graphe, grapheOuNon, ech, reel, regle, pc, denom, SITUATIONS } = MJ.GP;
  const C = MJ.CONTENT['5e/ch11'];

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const OUINON = ['oui', 'non'];

  /* ================= Partie I : reconnaître ================= */
  const P1 = [
    () => ({
      consigne: 'Complète la définition.', html: 'Deux grandeurs sont {0} si l’on passe de l’une à l’autre en multipliant toujours par un {1}, appelé {2} de proportionnalité.',
      trous: [mot(['proportionnelles', 'proportionnelle']), mot(['même nombre'], { 'nombre différent': 'Le nombre ne doit pas changer d’une colonne à l’autre.' }), mot(['coefficient'])],
      etiquettes: ['proportionnelles', 'même nombre', 'coefficient', 'nombre différent', 'égales'], pourquoi: 'Le coefficient de proportionnalité est le même pour toutes les valeurs.', taille: 15
    }),
    () => ({
      consigne: 'Complète la méthode.', html: 'Pour reconnaître un tableau de proportionnalité, on calcule les {0} (bas ÷ haut) de chaque colonne. S’ils sont tous {1}, le tableau est un tableau de proportionnalité.',
      trous: [mot(['quotients', 'quotient']), mot(['égaux', 'égal', 'les mêmes', 'identiques'])], etiquettes: ['quotients', 'produits', 'égaux', 'différents'], pourquoi: 'Le quotient commun est le coefficient de proportionnalité.', taille: 11
    }),
    () => {
      const T = tableauOuNon();
      return { consigne: 'Est-ce un tableau de proportionnalité ?', html: `${tableau(['A', ...T.xs], ['B', ...T.ys])}Réponse : {0}`, trous: [ouiNon(T.oui, 'Calcule les quotients bas ÷ haut de chaque colonne.')], etiquettes: OUINON, pourquoi: T.why, taille: 5 };
    },
    () => {
      const S = pick(SITUATIONS);
      return { consigne: 'Ces deux grandeurs sont-elles proportionnelles ?', html: `${S.court} : {0}`, trous: [ouiNon(S.oui, 'Multiplie-t-on toujours par le même nombre ? Que se passe-t-il pour 0, ou quand on double ?')], etiquettes: OUINON, pourquoi: S.why, taille: 5 };
    },
    () => {
      const T = tableauOuNon(true);
      return { consigne: 'Donne le coefficient de proportionnalité.', html: `${tableau(['Tours', ...T.xs], ['Litres', ...T.ys])}On passe de la 1<sup>re</sup> ligne à la 2<sup>e</sup> en multipliant par {0}.`,
        trous: [num(T.k, { [T.ys[0] - T.xs[0]]: 'On cherche par combien on multiplie, pas ce qu’on ajoute.', [1 / T.k]: 'Tu as divisé le haut par le bas : c’est le bas ÷ le haut.' })], pourquoi: `${nb(T.ys[0])} ÷ ${T.xs[0]} = ${nb(T.k)}.` };
    },
    () => {
      const k = pick([8.5, 1.5, 2.5, 3.5, 4.5, 6]), [a, b2] = pick([[2, 4], [2, 6], [2, 10], [4, 10]]);
      return { consigne: 'Calcule les quotients.', html: `${tableau(['Places', a, b2], ['Prix (€)', a * k, b2 * k])}${nb(a * k)} ÷ ${a} = {0} et ${nb(b2 * k)} ÷ ${b2} = {1}. Proportionnel ? {2}`,
        trous: [num(k), num(k), ouiNon(true, 'Les deux quotients sont égaux.')], pourquoi: `Les quotients sont égaux à ${nb(k)} : le tableau est proportionnel.`, taille: 4 };
    },
    () => { // les croissants
      const p = pick([1.2, 1.1, 1.5, 0.9]), n = pick([2, 3, 5, 10]);
      return { consigne: 'À la boulangerie du circuit.', html: `Un croissant coûte ${prix(p)}. ${n} croissants coûtent {0} €, et le coefficient de proportionnalité est {1}.`, trous: [euros(p * n), euros(p)], pourquoi: `${n} × ${nb(p)} = ${prix(p * n)}. On multiplie toujours le nombre de croissants par ${nb(p)}.` };
    },
    () => { // une valeur s'est glissée
      const k = pick([2, 3, 4, 5]), xs = [2, 5, 8], faux = 8 * k + pick([1, 2, -1]);
      return { consigne: 'Le mécano s’est trompé dans la dernière colonne.', html: `${tableau(['Voitures', ...xs], ['Pièces', 2 * k, 5 * k, `<s>${faux}</s>`])}Pour que le tableau soit proportionnel, il faut écrire {0}.`, trous: [num(8 * k)], pourquoi: `Le coefficient est ${2 * k} ÷ 2 = ${k}, donc 8 × ${k} = ${8 * k}.` };
    }
  ];

  /* ================= Partie II : quatrième proportionnelle ================= */
  const METH = ['multiplier une colonne', 'additionner deux colonnes', 'passer par l’unité'];
  const P2 = [
    () => { // le jus d'orange
      const v = pick([40, 30, 50, 24, 36]);
      return { consigne: 'Le jus d’orange.', html: `${tableau(['Oranges', 6, 12, 3, 9], ['Jus (cL)', v, '{0}', '{1}', '{2}'])}`, trous: [num(v * 2), num(v / 2), num(v * 1.5)],
        pourquoi: `12 = 6 × 2 donc ${v * 2} ; 3 = 6 ÷ 2 donc ${v / 2} ; 9 = 6 + 3 donc ${v} + ${v / 2} = ${v * 1.5}.` };
    },
    () => { // les cahiers
      const u = pick([1.9, 1.5, 2.1, 1.2, 2.5]);
      return { consigne: 'Les cahiers.', html: `4 cahiers coûtent ${prix(4 * u)}.<br>8 cahiers coûtent {0} € et 2 cahiers coûtent {1} €.`, trous: [euros(8 * u), euros(2 * u)], pourquoi: `On double : ${prix(8 * u)}. On prend la moitié : ${prix(2 * u)}.` };
    },
    () => { // multiplier
      const n = rand(2, 5), k = rand(2, 4), v = rand(3, 9);
      return { consigne: 'Multiplier une colonne.', html: `${tableau(['Tours', n, n * k], ['Litres', v, '{0}'])}${n * k} = ${n} × {1}`, trous: [num(v * k, { [v + n * k - n]: 'On n’ajoute pas : on multiplie les deux lignes par le même nombre.' }), num(k)], pourquoi: `${n * k} = ${n} × ${k}, donc ${v} × ${k} = ${v * k}.` };
    },
    () => { // additionner
      const u = rand(3, 9), a = pick([2, 3, 4]), b2 = pick([5, 6]);
      return { consigne: 'Additionner deux colonnes.', html: `${tableau(['Tours', a, b2, a + b2], ['Kilomètres', a * u, b2 * u, '{0}'])}`, trous: [num((a + b2) * u)], pourquoi: `${a + b2} = ${a} + ${b2}, donc ${a * u} + ${b2 * u} = ${(a + b2) * u} km.` };
    },
    () => { // passer par l'unité
      const u = pick([2, 3, 4, 1.5, 2.5, 6]), n = pick([2, 4, 5]), m = pick([3, 7, 9]);
      return { consigne: 'Passer par l’unité.', html: `${n} places coûtent ${prix(n * u)}.<br>1 place coûte {0} €, donc ${m} places coûtent {1} €.`, trous: [euros(u), euros(m * u)], pourquoi: `${nb(n * u)} ÷ ${n} = ${nb(u)}, puis ${m} × ${nb(u)} = ${prix(m * u)}.` };
    },
    () => { // au marché, dans l'autre sens
      const u = pick([1.5, 2, 2.5, 3]), n = pick([4, 5, 6, 8]);
      return { consigne: 'Dans l’autre sens.', html: `2 kg de pommes coûtent ${prix(2 * u)}. Avec ${prix(n * u)}, on peut acheter {0} kg de pommes.`, trous: [num(n)], pourquoi: `1 kg coûte ${prix(u)} et ${nb(n * u)} ÷ ${nb(u)} = ${n}.` };
    },
    () => { // le robot aspirateur
      const [s, t, t2] = pick([[12, 8, 20], [10, 4, 6], [20, 10, 15], [6, 4, 10]]);
      return { consigne: 'Le robot aspirateur.', html: `Un robot nettoie ${s} m² en ${t} minutes.<br>En ${t / 2} minutes, il nettoie {0} m². En ${t2} minutes, il nettoie {1} m².`, trous: [num(s / 2), num(s * t2 / t)], pourquoi: `La moitié du temps : ${s / 2} m². Puis ${t2} minutes = ${t2 / (t / 2)} fois ${t / 2} minutes : ${t2 / (t / 2)} × ${s / 2} = ${s * t2 / t} m².` };
    },
    () => { // vitesse constante
      const d = pick([4, 5, 6, 20, 30]);
      return { consigne: 'À vitesse constante.', html: `Un pilote parcourt ${3 * d} km en 45 minutes.<br>En 15 min, il parcourt {0} km. En 1 h, il parcourt {1} km.`, trous: [num(d), num(4 * d, { [d * 3 + 15]: '1 h = 4 × 15 min.' })], pourquoi: `15 min = 45 min ÷ 3 : ${d} km. 1 h = 4 × 15 min : 4 × ${d} = ${4 * d} km.` };
    },
    () => { // nommer la méthode
      const [txt, m] = pick([
        ['6 tours → 45 L. Comme 12 = 6 × 2, on calcule 45 × 2 = 90 L.', 0], ['4 pneus → 30 kg. Comme 12 = 4 × 3, on calcule 30 × 3 = 90 kg.', 0],
        ['6 tours → 18 L et 3 tours → 9 L. Comme 9 = 6 + 3, on calcule 18 + 9 = 27 L.', 1], ['2 kg → 5 € et 4 kg → 10 €. Comme 6 = 2 + 4, on calcule 5 + 10 = 15 €.', 1],
        ['5 stylos → 10 €. Un stylo coûte 2 €, donc 7 stylos coûtent 14 €.', 2], ['4 places → 32 €. Une place coûte 8 €, donc 3 places coûtent 24 €.', 2]
      ]);
      return { consigne: 'Quelle méthode a été utilisée ?', html: `<span class="gp-calcul">${txt}</span><br>Méthode : {0}`, trous: [mot([METH[m], ['multiplier', 'additionner', 'unité'][m]])], etiquettes: METH, pourquoi: `C’est la méthode « ${METH[m]} ».`, taille: 25 };
    }
  ];

  /* ================= Partie III : pourcentages ================= */
  const P3 = [
    () => ({
      consigne: 'Complète la définition.', html: 'Un pourcentage traduit une situation de {0} où la quantité de référence est {1}.',
      trous: [mot(['proportionnalité']), num(100)], etiquettes: ['proportionnalité', 'symétrie', '100', '10'], pourquoi: '25 %, c’est 25 pour 100.', taille: 15
    }),
    () => {
      const p = pick([15, 25, 8, 30, 5, 60]);
      return { consigne: 'Écris ce pourcentage autrement.', html: `Prendre ${p} % d’une quantité, c’est la multiplier par ${frac('{0}', 100)}, c’est-à-dire par {1}.`, trous: [num(p), num(p / 100, { [p / 10]: `${p} ÷ 100, pas ÷ 10.` })], pourquoi: `${p} % = ${p}/100 = ${nb(p / 100)}.`, taille: 4 };
    },
    () => {
      const [p, a, b2] = pick([[50, 1, 2], [25, 1, 4], [10, 1, 10], [75, 3, 4]]);
      return { consigne: 'Le pourcentage à retenir.', html: `${p} % = {0}`, trous: [num(a / b2)], etiquettes: ['1/2', '1/4', '1/10', '3/4'], pourquoi: `${p} % = ${p}/100 = ${a}/${b2}.` };
    },
    ...[0, 1].map(() => () => {
      const [p, Q] = pick([[50, 86], [10, 230], [25, 48], [75, 20], [20, 45], [1, 700], [10, 85], [50, 36], [20, 150], [3, 600], [25, 80], [75, 40], [5, 200], [30, 50]]), r = p * Q / 100;
      return { consigne: 'Calcul mental.', html: `${p} % de ${Q} = {0}`, trous: [num(r, { [Q - r]: 'Tu as calculé ce qui reste.', [Q - p]: 'On ne soustrait pas : on prend une partie de la quantité.' })], pourquoi: `${p} % de ${Q} = ${nb(p / 100)} × ${Q} = ${nb(r)}.` };
    }),
    () => {
      const [quoi, P, p] = pick([['Un sweat', 40, 25], ['Un jeu vidéo', 60, 30], ['Une paire de baskets', 80, 20], ['Un casque audio', 50, 40], ['Un jean', 36, 25], ['Une maquette', 20, 10], ['Une trottinette', 200, 15]]), r = P * p / 100;
      return { consigne: 'Les soldes.', html: `${quoi} coûte ${P} €, soldé à −${p} %.<br>Réduction : {0} €. Prix soldé : {1} €.`, trous: [euros(r, { [p]: `${p} %, ce n’est pas ${p} € : c’est ${p} € pour 100 €.` }), euros(P - r, { [P + r]: 'C’est une réduction : on soustrait.' })], pourquoi: `${p} % de ${P} = ${nb(r)} € et ${P} − ${nb(r)} = ${nb(P - r)} €.` };
    },
    () => { // le collège
      const [a, b2] = pick([[35, 5], [60, 10], [45, 5], [70, 20], [25, 15]]), N = pick([200, 400, 500]), reste = 100 - a - b2;
      return { consigne: 'Dans les tribunes.', html: `Il y a ${N} spectateurs : ${a} % d’enfants, ${b2} % de journalistes, et des adultes.<br>Pourcentage d’adultes : {0} %. Nombre de journalistes : {1}.`, trous: [pc(reste), num(N * b2 / 100)], pourquoi: `100 − ${a} − ${b2} = ${reste} %. Et ${b2} % de ${N} = ${N * b2 / 100}.` };
    },
    () => { // retrouver un pourcentage
      const [x, Q] = pick([[10, 40], [15, 20], [30, 60], [5, 50], [12, 48], [3, 4], [8, 80], [20, 100], [45, 60]]), p = x / Q * 100;
      return { consigne: 'Retrouver un pourcentage.', html: `${x} voitures sur ${Q} ont fini la course, soit {0} % des voitures.`, trous: [pc(p, { [x]: 'Ce serait vrai s’il y avait 100 voitures.', [100 - p]: 'C’est le pourcentage de celles qui n’ont pas fini.' })], pourquoi: `${x} ÷ ${Q} = ${nb(x / Q)} = ${nb(p)} %.` };
    },
    () => pick([
      { consigne: 'Complète avec <, > ou =.', html: '20 % de 50 {0} 50 % de 20', trous: [signe(10, 10)], etiquettes: ['<', '>', '='], pourquoi: 'Les deux valent 10.', taille: 3 },
      { consigne: 'Complète avec <, > ou =.', html: '25 % de 80 {0} 50 % de 30', trous: [signe(20, 15)], etiquettes: ['<', '>', '='], pourquoi: '25 % de 80 = 20 et 50 % de 30 = 15.', taille: 3 },
      { consigne: 'Complète avec <, > ou =.', html: '10 % de 90 {0} 75 % de 20', trous: [signe(9, 15)], etiquettes: ['<', '>', '='], pourquoi: '10 % de 90 = 9 et 75 % de 20 = 15.', taille: 3 },
      { consigne: 'Une augmentation.', html: 'Un prix de 100 € augmente de 10 % : il devient {0} €. Il a été multiplié par {1}.', trous: [euros(110), num(1.1, { 10: '110 ÷ 100 = ?', 110: 'De 100 à 110, on multiplie par 1,1.' })], pourquoi: '100 + 10 = 110 et 110 ÷ 100 = 1,1.' }
    ])
  ];

  /* ================= Partie IV : échelles ================= */
  const P4 = [
    () => ({
      consigne: 'Complète la définition.', html: `L’{0} d’un plan est le coefficient de proportionnalité : ${frac('longueur sur le plan', 'longueur réelle')}. Les deux longueurs sont dans la même {1}.`,
      trous: [mot(['échelle']), mot(['unité'])], etiquettes: ['échelle', 'aire', 'unité', 'ligne'], pourquoi: 'On convertit toujours les deux longueurs dans la même unité.', taille: 8
    }),
    () => { // du plan à la réalité (m)
      const N = pick([100, 200, 500, 1000]), L = pick([2, 3, 4, 5, 6, 2.5]);
      return { consigne: 'Du plan à la réalité.', html: `${regle(L)}Le plan est à l’échelle ${ech(N)}. La ligne droite [AB] mesure en réalité {0} cm, soit {1} m.`,
        trous: [num(L * N), num(L * N / 100, { [L * N / 10]: '1 m = 100 cm.', [L * N / 1000]: '1 m = 100 cm.' })], pourquoi: `${nb(L)} × ${nb(N)} = ${nb(L * N)} cm = ${nb(L * N / 100)} m.`, taille: 6 };
    },
    () => { // carte (km)
      const N = pick([100000, 50000, 200000]), L = pick([2, 3, 4, 5, 7, 7.5].filter(x => N === 100000 || x !== 7.5));
      return { consigne: 'Sur la carte.', html: `Sur une carte au ${ech(N)}, 1 cm représente {0} km. Deux villages séparés de ${nb(L)} cm sur la carte sont à {1} km.`, trous: [num(N / 100000, { [N / 1000]: '1 km = 100 000 cm.' }), num(L * N / 100000)], pourquoi: `${nb(N)} cm = ${nb(N / 100000)} km, et ${nb(L)} × ${nb(N / 100000)} = ${nb(L * N / 100000)} km.` };
    },
    () => { // carte de randonnée
      const L = pick([2, 4, 6, 8]);
      return { consigne: 'La carte de randonnée.', html: `Au ${ech(25000)}, 1 cm représente {0} m. Un sentier de ${L} cm mesure donc {1} m.`, trous: [num(250, { 2500: '1 m = 100 cm : 25 000 ÷ 100.', 25: '1 m = 100 cm : 25 000 ÷ 100.' }), num(250 * L)], pourquoi: `25 000 cm = 250 m et ${L} × 250 = ${nb(250 * L)} m.` };
    },
    () => { // tableau
      const N = pick([50000, 200, 500, 1000]);
      return { consigne: `Complète le tableau (échelle 1/${nb(N)}).`, html: tableau(['Sur le plan (cm)', 1, 4, '{1}'], ['En réalité (cm)', N, '{0}', 10 * N]), trous: [num(4 * N), num(10)], pourquoi: `4 × ${nb(N)} = ${nb(4 * N)} et ${nb(10 * N)} ÷ ${nb(N)} = 10.`, taille: 7 };
    },
    () => { // la maquette
      const [N, L] = pick([[43, 10], [20, 20], [10, 45], [50, 8], [24, 10]]);
      return { consigne: 'La maquette du bolide.', html: `Une maquette au ${ech(N)} mesure ${L} cm. La vraie voiture mesure {0} cm, soit {1} m.`, trous: [num(N * L), num(N * L / 100)], pourquoi: `${L} × ${N} = ${N * L} cm = ${nb(N * L / 100)} m.` };
    },
    () => { // de la réalité au plan
      const N = pick([100, 200, 500, 1000]), L = pick([2, 3, 4, 5, 8]);
      return { consigne: 'De la réalité au plan.', html: `Le garage mesure ${nb(L * N / 100)} m = {0} cm. Sur un plan au ${ech(N)}, il mesure {1} cm.`, trous: [num(L * N), num(L)], pourquoi: `${nb(L * N)} ÷ ${nb(N)} = ${L} cm.`, taille: 6 };
    },
    () => { // trouver l'échelle
      const [L, m] = pick([[2, 10], [4, 6], [5, 10], [3, 6], [1, 20], [4, 40], [2, 5], [5, 100]]), N = m * 100 / L;
      return { consigne: 'Trouver l’échelle.', html: `Sur un plan, ${L} cm représentent ${m} m en réalité. L’échelle est ${frac(1, '{0}')}.`, trous: [denom(N, { [m / L]: 'Convertis d’abord les mètres en centimètres.', [m * 100]: `C’est pour ${L} cm : il faut ramener à 1 cm.` })], pourquoi: `${m} m = ${nb(m * 100)} cm et ${nb(m * 100)} ÷ ${L} = ${nb(N)} : l’échelle est 1/${nb(N)}.`, taille: 6 };
    }
  ];

  /* ================= Partie V : graphiques ================= */
  /* Graphiques de lecture : droite passant par l'origine, y = r × x (en carreaux) */
  const LECTURES = [
    { lx: 'litres', ly: 'prix (€)', px: 5, py: 9, r: 1, q: X => `Le prix de ${X} L de carburant est {0} €.`, q2: Y => `Avec ${Y} €, on achète {1} L.` },
    { lx: 'tours', ly: 'litres', px: 1, py: 2, r: 1, q: X => `Pour ${X} tours, il faut {0} L de carburant.`, q2: Y => `Avec ${Y} L, on fait {1} tours.` },
    { lx: 'minutes', ly: 'kilomètres', px: 1, py: 3, r: 1, q: X => `En ${X} minutes, la voiture parcourt {0} km.`, q2: Y => `Pour parcourir ${Y} km, il lui faut {1} minutes.` },
    { lx: 'tours', ly: 'kilomètres', px: 2, py: 10, r: .5, q: X => `En ${X} tours, on parcourt {0} km.`, q2: Y => `Pour parcourir ${Y} km, il faut {1} tours.` }
  ];
  const P5 = [
    () => ({
      consigne: 'Complète la propriété.', html: 'Une situation de proportionnalité est représentée par des points {0} avec l’{1} du repère.',
      trous: [mot(['alignés']), mot(['origine'])], etiquettes: ['alignés', 'placés', 'origine', 'extrémité'], pourquoi: 'Et réciproquement : si les points sont alignés avec l’origine, les grandeurs sont proportionnelles.', taille: 10
    }),
    ...[0, 1].map(() => () => {
      const G = grapheOuNon();
      return { consigne: 'Ce graphique représente-t-il une situation de proportionnalité ?', html: `${graphe({ nx: 6, ny: 6, lx: 'A', ly: 'B', classe: 'gp-graphe-petit', ...G })}Réponse : {0}`, trous: [ouiNon(G.oui, 'Les points sont-ils alignés ? Avec l’origine ?')], etiquettes: OUINON, pourquoi: G.why, taille: 5 };
    }),
    ...[0, 1].map(() => () => {
      const L = pick(LECTURES), pas = L.r === .5 ? 2 : 1, a = pas * rand(1, 8 / pas), b2 = pick([1, 2, 3, 4, 5, 6, 7, 8].filter(i => i % pas === 0 && i !== a));
      const k = L.py * L.r / L.px;
      return { consigne: 'Lis sur le graphique.', html: `${graphe({ nx: 8, ny: 8, px: L.px, py: L.py, lx: L.lx, ly: L.ly, ligne: [[0, 0], [8, 8 * L.r]], couleur: '#1d5fbf' })}${L.q(a * L.px)}<br>${L.q2(nb(b2 * L.r * L.py))}`,
        trous: [num(a * L.r * L.py), num(b2 * L.px)], pourquoi: `On vérifie : ${a * L.px} × ${nb(k)} = ${nb(a * L.r * L.py)} et ${b2 * L.px} × ${nb(k)} = ${nb(b2 * L.r * L.py)}.` };
    }),
    () => {
      const [x, y] = pick([[4, 10], [6, 9], [2, 7], [4, 14], [6, 15]]);
      return { consigne: 'Une droite passant par l’origine.', html: `Le point (${x} ; ${y}) est sur une droite qui passe par l’origine. Pour l’abscisse ${x / 2}, l’ordonnée est {0}. Pour l’abscisse ${2 * x}, elle est {1}.`, trous: [num(y / 2), num(2 * y)], pourquoi: `Les coordonnées sont proportionnelles : ${y} ÷ 2 = ${nb(y / 2)} et ${y} × 2 = ${2 * y}.` };
    },
    () => ({
      consigne: 'Une droite, mais…', html: 'Une droite qui ne passe pas par l’origine représente-t-elle une situation de proportionnalité ? {0}', trous: [ouiNon(false, 'Il faut deux conditions : une droite ET l’origine.')], etiquettes: OUINON, pourquoi: 'La droite doit passer par l’origine du repère.', taille: 5
    }),
    () => { // vélo ou taxi
      const t = pick([10, 20]);
      return { consigne: 'Le taxi ou le vélo ?', html: `Vélo : 0,25 € par minute. Taxi : 4 € de prise en charge, plus 0,50 € par minute.<br>Pour ${t} min : vélo {0} €, taxi {1} €.<br>Quel tarif est proportionnel à la durée ? {2}`,
        trous: [euros(t * .25), euros(4 + t * .5, { [t * .5]: 'N’oublie pas les 4 € de prise en charge.' }), mot(['vélo'], { taxi: '0 minute de taxi coûte déjà 4 €.' })], pourquoi: `Vélo : ${t} × 0,25 = ${prix(t * .25)}. Taxi : 4 + ${t} × 0,50 = ${prix(4 + t * .5)}. Seule la droite du vélo passe par l’origine.` };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8), p5: () => serie(P5, 8) };
  C.aideSaisie = 'Tape un nombre (2,5 ou 2.5) ou un mot. L’unité est facultative.';
})(window.MJ);
