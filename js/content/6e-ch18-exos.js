/* Exercices (type A) du chapitre 18 de 6e « Proportionnalité et pourcentages ».
   Un exercice par grande partie de la leçon de David (I. Coefficient, II. Échelle, III. Pourcentages),
   avec ses exemples, sa fiche d'exercices corrigée et ses questions flash.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 4,2 = 4,20 = 4,20 € ; 25 = 25 % ; 1/2 = 50/100. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { nb, num, mot, ouiNon } = MJ.Prop;
  const { tableau, GRANDEURS, departs, regle, reel, tapis, part, calcul, sur100, pc, fraction, MOTS, QUANTITES } = MJ.Epi;
  const C = MJ.CONTENT['6e/ch18'];

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const F = x => x.toFixed(2).replace('.', ',');   // prix : 4,20

  /* ================= Partie I : le coefficient de proportionnalité ================= */
  const P1 = [
    () => { // leçon : les cahiers
      const [n, p, t] = pick([[3, 4.2, 'cahiers'], [4, 6.4, 'sachets de cumin'], [2, 2.6, 'bâtons de cannelle'], [5, 5.5, 'croissants']]), m = pick([2, 3]);
      return { consigne: 'Utilise la proportionnalité.', html: `${n} ${t} coûtent ${F(p)} €.<br>${n * m} ${t} coûtent {0} €.<br>1 seul coûte {1} €.`, trous: [num(p * m), num(p / n, { [p * n]: 'Pour un seul, on divise.' })], pourquoi: `${n * m} = ${n} × ${m}, donc ${F(p)} × ${m} = ${F(p * m)} €. Pour un seul : ${F(p)} ÷ ${n} = ${F(p / n)} €.` };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Quand deux grandeurs sont proportionnelles, on passe de l’une à l’autre en {0} toujours par un même nombre, appelé {1} de proportionnalité.',
      trous: [mot(['multipliant']), mot(['coefficient'])], etiquettes: shuffle(['multipliant', 'ajoutant', 'coefficient', 'quotient']), pourquoi: 'Le coefficient de proportionnalité est le nombre par lequel on multiplie toujours.', taille: 12
    }),
    () => { // trouver le coefficient
      const [a, c, ks] = pick(GRANDEURS), k = pick(ks), xs = departs(k, 3);
      return { consigne: 'Trouve le coefficient de proportionnalité.', html: `${tableau([a, ...xs], [c, ...xs.map(x => x * k)])}On passe de la 1<sup>re</sup> ligne à la 2<sup>e</sup> en multipliant par {0}.`, trous: [num(k, { [xs[0] * k - xs[0]]: 'On n’ajoute pas, on multiplie : divise un nombre du bas par celui du dessus.' })], pourquoi: `${xs.map(x => `${nb(x * k)} ÷ ${x} = ${nb(k)}`).join(' ; ')}.` };
    },
    () => { // leçon : les paquets de biscuits
      const [a, c, ks] = pick(GRANDEURS), k = pick(ks.filter(Number.isInteger)), [x, y, z] = shuffle(departs(k, 4));
      return { consigne: 'Trouve d’abord le coefficient, puis complète.', html: `${tableau([a, x, y, '{1}'], [c, x * k, '{0}', z * k])}`, trous: [num(y * k, { [x * k + y - x]: 'On n’ajoute pas : on multiplie par le coefficient.' }), num(z, { [z * k * k]: 'Pour remonter à la 1re ligne, on divise par le coefficient.' })], pourquoi: `Coefficient : ${x * k} ÷ ${x} = ${k}. En descendant : ${y} × ${k} = ${y * k}. En remontant : ${z * k} ÷ ${k} = ${z}.` };
    },
    () => { // tableau de proportionnalité ou non
      const oui = Math.random() < .5, k = pick([2, 3, 5, 2.5, 1.5]), xs = departs(k, 3), ys = xs.map(x => x * k);
      if (!oui) ys[2] += pick([1, 2]);
      return { consigne: 'Est-ce un tableau de proportionnalité ?', html: `${tableau(['Masse (kg)', ...xs], ['Prix (€)', ...ys])}Réponse : {0}`, trous: [ouiNon(oui, 'Calcule tous les quotients « 2e ligne ÷ 1re ligne ».')], etiquettes: ['oui', 'non'], pourquoi: oui ? `${xs.map((x, i) => `${nb(ys[i])} ÷ ${x} = ${nb(k)}`).join(' ; ')} : tous les quotients sont égaux.` : `${nb(ys[0])} ÷ ${xs[0]} = ${nb(k)}, mais ${xs[2]} × ${nb(k)} = ${nb(xs[2] * k)} et non ${nb(ys[2])} : les quotients ne sont pas tous égaux.`, taille: 6 };
    },
    () => { // leçon : la vitesse du vélo
      const v = pick([12, 14, 16, 18, 20]), n = pick([3, 4, 5]);
      return { consigne: 'Un cycliste roule à vitesse constante.', html: `${tableau(['Durée (h)', 1, 2, 0.5, '{2}'], ['Distance (km)', v, '{0}', '{1}', v * n])}`, trous: [num(2 * v), num(v / 2, { [v * 2]: '0,5 h, c’est la moitié d’une heure.' }), num(n)], pourquoi: `Le coefficient est ${v} : 2 × ${v} = ${2 * v} ; 0,5 × ${v} = ${v / 2} ; ${v * n} ÷ ${v} = ${n}.` };
    },
    () => { // questions flash : coefficient décimal
      const [k, x] = pick([[1.2, 10], [0.5, 10], [0.5, 8], [1.5, 4], [2.5, 4], [1.5, 10], [0.1, 30]]);
      return { consigne: 'Utilise le coefficient.', html: `Le coefficient de proportionnalité est ${nb(k)}.<br>${x} → {0}`, trous: [num(part(k * 100, x), { [x + k]: 'On multiplie par le coefficient.' })], pourquoi: `${x} × ${nb(k)} = ${nb(part(k * 100, x))}.` };
    },
    () => pick([ // situations de la fiche
      ['Le prix de curcuma vendu 2 € le sachet et le nombre de sachets', true, 'Le prix est toujours égal à 2 × le nombre de sachets : le coefficient est 2.'],
      ['Le nombre de pattes et le nombre de chats du marché', true, 'On multiplie toujours par 4 : le coefficient est 4.'],
      ['L’âge d’un élève et sa masse', false, 'La masse ne double pas quand l’âge double.'],
      ['Le périmètre d’un carré et la longueur de son côté', true, 'Périmètre = 4 × côté : le coefficient est 4.'],
      ['Un abonnement : 20 € d’inscription, puis 3 € l’entrée, et le nombre d’entrées', false, '1 entrée coûte 23 €, 2 entrées coûtent 26 € et non 46 €.']
    ].map(([t, o, w]) => ({ consigne: 'Proportionnel ou non ?', html: `${t}.<br>Est-ce proportionnel ? {0}`, trous: [ouiNon(o)], etiquettes: ['oui', 'non'], pourquoi: w, taille: 6 })))
  ];

  /* ================= Partie II : plans et cartes ================= */
  const LIEUX = [['la fontaine', 'le puits'], ['l’étal de safran', 'la fontaine'], ['la grande porte', 'le salon de thé'], ['le potier', 'l’étal de cannelle']];
  const cap = t => t.replace(/^./, c => c.toUpperCase());
  const P2 = [
    () => { // leçon : le plan du collège
      const [t, e, x] = pick([['La cour', 5, 8], ['Le préau', 5, 4], ['Le gymnase', 5, 6], ['Le jardin', 10, 3], ['Le couloir', 2, 7]]);
      return { consigne: 'Le plan du collège.', html: `1 cm sur le plan représente ${e} m en réalité.<br>${t} mesure ${x} cm sur le plan.<br>En réalité : {0} m`, trous: [num(e * x, { [e + x]: 'On multiplie : chaque centimètre représente ' + e + ' m.' })], pourquoi: `${x} × ${e} = ${e * x} m.` };
    },
    () => { // leçon : l'appartement (dans les deux sens)
      const x = pick([2.5, 3.5, 4.5, 1.5]), m = pick([6, 8, 9, 5]);
      return { consigne: 'Le plan d’un appartement.', html: `1 cm représente 2 m.<br>Le salon mesure ${nb(x)} cm sur le plan : {0} m en réalité.<br>Le couloir mesure ${m} m en réalité : {1} cm sur le plan.`, trous: [num(2 * x), num(m / 2, { [m * 2]: 'De la réalité au plan, on divise.' })], pourquoi: `${nb(x)} × 2 = ${nb(2 * x)} m. ${m} ÷ 2 = ${nb(m / 2)} cm.` };
    },
    () => { // mesurer sur le plan
      const a = pick([0, 1, 2]), L = pick([3, 4, 5, 6, 7]), e = pick([10, 20, 50, 100]), [n1, n2] = pick(LIEUX);
      return { consigne: `Le plan du marché : 1 cm représente ${e} m.`, html: `${regle({ trait: [a, a + L], reperes: [{ x: a, nom: 'A' }, { x: a + L, nom: 'B' }] })}A : ${n1}. B : ${n2}.<br>Sur le plan : {0} cm. En réalité : {1} m`, trous: [num(L, { [a + L]: 'Attention : la règle ne commence pas à 0 pour A. Compte les centimètres entre A et B.' }), num(L * e)], pourquoi: `De ${a} à ${a + L}, il y a ${L} cm. ${L} × ${e} = ${nb(L * e)} m.` };
    },
    () => { // leçon : la carte de randonnée
      const e = pick([500, 200, 100]), xs = pick([[1, 4, 6], [1, 3, 10], [1, 2, 8]]), z = pick([5, 7]);
      return { consigne: 'Complète le tableau de la carte.', html: tableau(['Sur la carte (cm)', xs[0], xs[1], xs[2], '{2}'], ['En réalité (m)', e, '{0}', '{1}', e * z]), trous: [num(e * xs[1]), num(e * xs[2]), num(z)], pourquoi: `Le coefficient est ${e} : ${xs[1]} × ${e} = ${nb(xs[1] * e)} ; ${xs[2]} × ${e} = ${nb(xs[2] * e)} ; ${nb(e * z)} ÷ ${e} = ${z}.`, taille: 5 };
    },
    () => ({ // propriété
      consigne: 'Complète la propriété.', html: 'Sur un plan à l’échelle, les longueurs sur le plan sont {0} aux longueurs réelles. L’échelle indique à quelle longueur réelle correspond {1} sur le plan.',
      trous: [mot(['proportionnelles', 'proportionnelle']), { rep: '1 cm', check: s => ({ ok: /^\s*(1|un)\s*(cm|centim[eè]tre)\s*$/i.test(s), msg: '' }) }], etiquettes: shuffle(['proportionnelles', 'égales', '1 cm', '1 km']), pourquoi: 'C’est pour cela qu’on multiplie toujours par le même nombre.', taille: 16
    }),
    () => { // en kilomètres
      const [e, x] = pick([[500, 4], [500, 6], [1000, 3], [200, 10], [500, 10], [100, 20]]);
      return { consigne: 'Une carte de randonnée.', html: `Sur la carte, 1 cm représente ${nb(e)} m.<br>Le refuge et le lac sont à ${x} cm sur la carte.<br>En réalité : {0} m, c’est-à-dire {1} km`, trous: [num(e * x), num(e * x / 1000)], pourquoi: `${x} × ${nb(e)} = ${reel(e * x)}.` };
    },
    () => { // trouver l'échelle
      const e = pick([2, 5, 10, 20, 50]), x = pick([2, 3, 4, 5]), [n1, n2] = pick(LIEUX);
      return { consigne: 'Trouve l’échelle du plan.', html: `${cap(n1)} et ${n2} sont à ${e * x} m en réalité et à ${x} cm sur le plan.<br>1 cm sur le plan représente {0} m`, trous: [num(e, { [e * x * x]: 'Pour 1 cm, on divise.' })], pourquoi: `${e * x} ÷ ${x} = ${e} : 1 cm représente ${e} m.` };
    },
    () => { // fiche : la chambre d'Inès
      const xs = pick([[4, 3.5], [3, 2.5], [5, 1.5]]), z = pick([6, 7, 9]);
      return { consigne: 'Le plan de la chambre d’Inès.', html: `Inès représente 1 m par 2 cm.${tableau(['Longueur réelle (m)', 1, xs[0], xs[1], '{2}'], ['Sur le plan (cm)', 2, '{0}', '{1}', z])}`, trous: [num(2 * xs[0]), num(2 * xs[1]), num(z / 2)], pourquoi: `Le coefficient est 2 : ${xs.map(x => `${nb(x)} × 2 = ${nb(2 * x)}`).join(' ; ')} ; ${z} ÷ 2 = ${nb(z / 2)}.` };
    }
  ];

  /* ================= Partie III : les pourcentages ================= */
  const P3 = [
    () => { // la grille de 100
      const k = pick([5, 20, 35, 40, 60, 75, 12, 100, 48]);
      return { consigne: 'Quel pourcentage de ce tapis est coloré ?', html: `<div class="ep-fig">${tapis(k)}</div>Le tapis a 100 carreaux : {0} % sont colorés.`, trous: [pc(k, { [100 - k]: 'Ce sont les carreaux qui ne sont pas colorés.' })], pourquoi: `${k} carreaux sur 100, c’est ${k} %.` };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Un pourcentage exprime une proportion sur {0}. « 25 % » se lit « 25 {1} » et signifie 25 sur 100.',
      trous: [num(100), mot(['pour cent', 'pourcent', 'pour 100'])], etiquettes: shuffle(['10', '100', 'pour cent', 'centimes']), pourquoi: '« Pour cent » veut dire « sur 100 ».', taille: 10
    }),
    () => { // à connaître : fractions
      const L = shuffle([[50, 1, 2], [25, 1, 4], [10, 1, 10], [75, 3, 4]]).slice(0, 2);
      return { consigne: 'Pourcentages à connaître par cœur.', html: `${L[0][0]} % = {0} (une fraction)<br>${frac(L[1][1], L[1][2])} = {1} %`, trous: [fraction(L[0][1], L[0][2]), pc(L[1][0])], pourquoi: `${L.map(([p, a, d]) => `${p} % = ${a}/${d} (${MOTS[p]})`).join(' ; ')}.` };
    },
    () => { // avec les mots
      const L = shuffle([50, 25, 10, 75, 100]).slice(0, 3);
      return { consigne: 'Associe chaque pourcentage à son mot.', html: L.map((p, i) => `${p} % : {${i}}`).join('<br>'), trous: L.map(p => mot([MOTS[p]])), etiquettes: [50, 25, 10, 75, 100].map(p => MOTS[p]), pourquoi: `${L.map(p => `${p} % : ${MOTS[p]}`).join(' ; ')}.`, taille: 15 };
    },
    () => { // exprimer en pourcentage (leçon : la classe de 6e B)
      const [T, t] = pick([[25, 'élèves viennent à vélo'], [50, 'élèves mangent à la cantine'], [20, 'fruits sont abîmés'], [10, 'marchands vendent du thé']]), k = T === 10 ? rand(2, 9) : pick([3, 6, 7, 8, 9, 12, 13]);
      return { consigne: 'Combien cela ferait-il sur 100 ?', html: `${k} ${t}, sur un total de ${T}.${tableau(['Total', T, 100], ['Nombre', k, '{0}'])}Cela fait {1} %.`, trous: [num(k * 100 / T), pc(k * 100 / T)], pourquoi: sur100(k, T) };
    },
    () => { // plus grand que 100 (leçon : 45 réussites sur 300)
      const [k, T, t] = pick([[45, 300, 'réussites sur 300 essais'], [36, 200, 'enfants sur 200 adhérents'], [60, 200, 'visiteurs sur 200'], [90, 300, 'sachets vendus sur 300']]);
      return { consigne: 'Exprime en pourcentage.', html: `${k} ${t} : {0} %`, trous: [pc(k * 100 / T, { [k]: `${k}, c’est sur ${T} et pas sur 100.` })], pourquoi: sur100(k, T) };
    },
    () => { // calcul mental
      const L = shuffle([50, 10, 25]).slice(0, 2).map(p => [p, pick(QUANTITES[p])]);
      return { consigne: 'Calcule de tête.', html: L.map(([p, Q], i) => `${p} % de ${Q} = {${i}}`).join('<br>'), trous: L.map(([p, Q]) => num(part(p, Q), { [Q - p]: 'On ne soustrait pas : on prend une part de la quantité.' })), pourquoi: L.map(([p, Q]) => calcul(p, Q)).join('<br>') };
    },
    () => { // 20 %, 30 %, 75 %…
      const p = pick([20, 30, 40, 75, 5, 1]), Q = pick(QUANTITES[p]);
      return { consigne: 'Calcule de tête.', html: `${p} % de ${Q} = {0}`, trous: [num(part(p, Q))], pourquoi: calcul(p, Q) };
    },
    () => { // l'étiquette
      const p = pick([20, 30, 40, 60]), Q = pick([200, 300, 50]);
      return { consigne: 'L’étiquette du mélange.', html: `« ${p} % de cumin » : dans 100 g de mélange, il y a {0} g de cumin.<br>Dans ${Q} g, il y en a {1} g.`, trous: [num(p), num(part(p, Q))], pourquoi: `${p} % veut dire ${p} g pour 100 g. ${calcul(p, Q, 'g')}` };
    },
    () => { // les soldes (leçon : les baskets ; fiche, exercice 13)
      const [t, P, p] = pick([['Une paire de baskets', 80, 30], ['Un sweat', 40, 25], ['Un ballon', 18, 50], ['Une lanterne', 60, 10], ['Une théière', 30, 20], ['Un tapis', 200, 10], ['Un jeu vidéo', 60, 15]]), r = part(p, P);
      return { consigne: 'Le prix soldé.', html: `${t} à ${P} € est ${/^Une/.test(t) ? 'soldée' : 'soldé'} à −${p} %.<br>Réduction : {0} €<br>Nouveau prix : {1} €`, trous: [num(r, { [p]: `−${p} % ne veut pas dire −${p} €.` }), num(P - r, { [P - p]: `−${p} % ne veut pas dire −${p} €.`, [r]: 'C’est la réduction : il faut l’enlever du prix de départ.' })], pourquoi: `${calcul(p, P, '€')} Il reste ${P} − ${nb(r)} = <strong>${nb(P - r)} €</strong>.` };
    },
    () => { // ce qui manque pour faire 100 %
      const a = pick([45, 50, 40, 25]), c = pick([30, 20, 10]);
      return { consigne: 'Le sondage du foyer.', html: `${a} % des élèves préfèrent le football, ${c} % le basket, et tous les autres le handball.<br>Handball : {0} %`, trous: [pc(100 - a - c)], pourquoi: `Le tout, c’est 100 % : 100 − ${a} − ${c} = ${100 - a - c}.` };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 10) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre, avec une virgule si besoin (4,2 ou 4,20).';
})(window.MJ);
