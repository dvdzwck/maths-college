/* Exercices (type A) du chapitre 6 de 6e « Notion de proportionnalité ».
   Un exercice par grande partie de la leçon de David (I. Deux grandeurs proportionnelles, II. Résoudre, III. Représenter),
   avec ses exemples et ceux de sa fiche d’exercices. Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 10,5 = 10,50 = 10.50 = 10,50 € = 21/2 ; 540 = 540 g ; 2 000 = 2000 ;
   oui = vrai = proportionnel ; majuscules, accents et articles dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb, prix, num, euros, mot, ouiNon, tableau, tableauOuNon, SITUATIONS } = MJ.Prop;
  const C = MJ.CONTENT['6e/ch06'];

  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const ON = ['oui', 'non'];
  const eu = x => prix(x).replace(' €', '');
  const qte = (q, u, ing) => (u ? `${q} ${u} de ${ing}` : `${q} ${ing}`);

  /* ================= Partie I : deux grandeurs proportionnelles (définition, reconnaître) ================= */
  const P1 = [
    () => {
      const S = pick(SITUATIONS);
      return { consigne: 'Proportionnel ou non ?', html: `${S.txt}.<br>Ces deux grandeurs sont-elles proportionnelles ? {0}`, trous: [ouiNon(S.oui)], etiquettes: ON, pourquoi: S.why, taille: 6 };
    },
    () => ({
      consigne: 'Complète la définition.', html: 'Deux grandeurs sont proportionnelles si, en {0} les mesures de l’une par un {1} nombre non nul, on obtient les mesures de l’autre.',
      trous: [mot(['multipliant'], { ajoutant: 'Non : on multiplie, on n’ajoute pas.', soustrayant: 'Non : on multiplie.' }), mot(['même'], { 'différent': 'Le nombre ne change jamais : c’est toujours le même.' })],
      etiquettes: ['multipliant', 'ajoutant', 'même', 'différent'], pourquoi: 'Proportionnel : on multiplie toujours par le même nombre non nul.', taille: 11
    }),
    () => { // « 3 € le kilo » (exercice de la leçon)
      const [fruit, k] = pick([['Des pommes', 3], ['Des cerises', 4.5], ['Des tomates', 2.5], ['Des fraises', 6]]);
      const a = pick([2, 3, 4]), b = pick([5, 10]);
      return { consigne: 'Le prix au kilo.', html: `${fruit} coûtent ${prix(k)} le kilo.<br>1 kg coûte {0} € ; ${a} kg coûtent {1} € ; ${b} kg coûtent {2} € ; 0,5 kg coûte {3} €.`,
        trous: [euros(k), euros(a * k), euros(b * k), euros(k / 2)], pourquoi: `« ${prix(k)} le kilo » : 1 kg coûte ${prix(k)}. ${a} × ${eu(k)} = ${eu(a * k)} ; ${b} × ${eu(k)} = ${eu(b * k)} ; la moitié de ${eu(k)} = ${eu(k / 2)}.` };
    },
    () => { // la photocopieuse / l'imprimante : pages par minute
      const [machine, p, m] = pick([['Une photocopieuse', 90, 2], ['Une imprimante', 120, 5], ['Une photocopieuse', 60, 3], ['Une imprimante', 80, 4]]);
      const t = pick([3, 6, 7, 10].filter(x => x !== m)), u = p / m;
      return { consigne: 'Pages par minute.', html: `${machine} imprime ${p} pages en ${m} minutes, toujours au même rythme.<br>Elle imprime {0} pages par minute, donc {1} pages en ${t} minutes.`,
        trous: [num(u), num(u * t)], pourquoi: `${p} ÷ ${m} = ${u} pages pour 1 minute, puis ${u} × ${t} = ${u * t} pages.` };
    },
    () => { // la recette de crêpes
      const [l, c] = pick([[40, 10], [30, 10], [60, 20], [50, 10]]), u = l / c, a = pick([15, 25, 30, 5]);
      return { consigne: 'La recette de crêpes.', html: `Il faut ${l} cL de lait pour faire ${c} crêpes.<br>Cela fait {0} cL de lait par crêpe. Pour ${a} crêpes, il faut {1} cL de lait.`,
        trous: [num(u), num(u * a, { [l + a - c]: 'On n’ajoute pas : on multiplie le nombre de crêpes par la quantité pour 1 crêpe.' })], pourquoi: `${l} ÷ ${c} = ${nb(u)} cL par crêpe, puis ${a} × ${nb(u)} = ${nb(u * a)} cL.` };
    },
    () => { // vrai ou faux : Léo, Inès
      const [txt] = pick([['Léo mesure 1,40 m à 10 ans. À 20 ans, il mesurera 2,80 m.'], ['Inès pèse 15 kg à 3 ans. À 12 ans, elle pèsera 60 kg.'], ['Un chiot pèse 3 kg à 2 mois. À 2 ans (24 mois), il pèsera 36 kg.']]);
      return { consigne: 'Vrai ou faux ?', html: `« ${txt} » {0}`, trous: [mot(['faux', 'non'])], etiquettes: ['vrai', 'faux'], pourquoi: 'La taille ou la masse n’est pas proportionnelle à l’âge : il faut toujours se demander si la situation relève de la proportionnalité.' };
    },
    () => { // taxi, kayak : partie fixe
      const [nom, f, h, u] = pick([['Une course en taxi', 4, 2, 'km'], ['La location d’un kayak', 8, 6, 'h'], ['La location d’un vélo', 5, 2, 'h']]);
      const unite = u === 'km' ? 'km' : 'heure';
      return { consigne: 'Une partie fixe.', html: `${nom} coûte ${f} € de prise en charge, puis ${h} € par ${unite}.<br>1 ${u} coûte {0} € ; 2 ${u} coûtent {1} €.<br>Le prix est-il proportionnel ? {2}`,
        trous: [num(f + h), num(f + 2 * h, { [2 * (f + h)]: `Non : on paie une seule fois les ${f} € de prise en charge.` }), ouiNon(false, `2 ${u} ne coûtent pas 2 fois le prix d’1 ${u}.`)], etiquettes: ON,
        pourquoi: `1 ${u} : ${f} + ${h} = ${f + h} €. 2 ${u} : ${f} + ${2 * h} = ${f + 2 * h} €, et non ${2 * (f + h)} € : pas proportionnel.`, taille: 6 };
    },
    () => {
      const c = rand(3, 12);
      return { consigne: 'Le périmètre du carré.', html: `Un carré a pour côté ${c} cm. Son périmètre est {0} cm.<br>Si on double le côté, le périmètre est multiplié par {1}.`, trous: [num(4 * c, { [c * c]: 'Ça, c’est l’aire. Le périmètre est 4 × le côté.' }), num(2)], pourquoi: `Périmètre = 4 × ${c} = ${4 * c} cm. Le périmètre est proportionnel au côté (× 4) : côté doublé, périmètre doublé.` };
    },
    () => { // tours de piste
      const t = pick([3, 5, 8, 10]);
      return { consigne: 'La piste d’athlétisme.', html: `Une piste mesure 400 m. En ${t} tours, on parcourt {0} m.<br>La distance est-elle proportionnelle au nombre de tours ? {1}`, trous: [num(400 * t), ouiNon(true)], etiquettes: ON, pourquoi: `${t} × 400 = ${400 * t} m. On multiplie toujours le nombre de tours par 400 : c’est proportionnel.`, taille: 6 };
    }
  ];

  /* ================= Partie II : résoudre (linéarité multiplicative, additive, retour à l'unité) ================= */
  const P2 = [
    () => { // les croissants, les bouteilles : multiplier
      const [obj, n, p] = pick([['croissants', 4, 5], ['bouteilles d’eau', 6, 2.4], ['pains au chocolat', 3, 3.6], ['cookies', 5, 4.5]]);
      const t = pick([2, 3, 4, 5]);
      return { consigne: 'Linéarité : multiplier.', html: `${n} ${obj} coûtent ${prix(p)}. Combien coûtent ${n * t} ${obj} ?<br>${n * t} ${obj}, c’est {0} fois plus, donc on paie {1} €.`,
        trous: [num(t), euros(p * t, { [p + n * t - n]: `On n’ajoute pas : on multiplie par ${t}.` })], pourquoi: `${n * t} = ${t} × ${n}, donc ${t} × ${eu(p)} = ${eu(p * t)} €.` };
    },
    () => { // diviser : bouteilles 6 → 3, gâteau au yaourt
      const [ing, u, q] = pick([['farine', 'g', 120], ['sucre', 'g', 80], ['lait', 'cL', 10], ['œufs', '', 2]]);
      const n = pick([2, 8, 12]), f = n / 4;
      return { consigne: 'Le gâteau au yaourt.', html: `Pour 4 personnes, il faut ${qte(q, u, ing)}.<br>Pour ${n} personnes, il faut ${qte('{0}', u, ing)}.`,
        trous: [num(q * f, { [q + n - 4]: 'On n’ajoute pas le même nombre aux deux.' })], pourquoi: n === 2 ? `2 = 4 ÷ 2, donc ${q} ÷ 2 = ${nb(q / 2)}.` : `${n} = ${f} × 4, donc ${f} × ${q} = ${nb(q * f)}.` };
    },
    () => { // linéarité additive : oranges, cinéma, tickets
      const [a, pa, b, pb, unite, quoi] = pick([[3, 1.2, 5, 2, 'L', ['kg d’oranges', 'de jus']], [2, 17, 5, 42.5, '€', ['places de cinéma', '']], [3, 4.8, 4, 6.4, '€', ['tickets de bus', '']]]);
      const enEuros = unite === '€';
      return { consigne: 'Linéarité : additionner.', html: enEuros ? `${a} ${quoi[0]} coûtent ${prix(pa)} et ${b} ${quoi[0]} coûtent ${prix(pb)}.<br>${a + b} ${quoi[0]} coûtent {0} €.` : `Avec ${a} ${quoi[0]}, on obtient ${nb(pa)} L de jus ; avec ${b} ${quoi[0]}, ${nb(pb)} L.<br>Avec ${a + b} ${quoi[0]}, on obtient {0} L de jus.`,
        trous: [enEuros ? euros(pa + pb) : num(pa + pb)], pourquoi: `${a + b} = ${a} + ${b}, donc ${nb(pa)} + ${nb(pb)} = ${nb(pa + pb)} ${unite}.` };
    },
    () => { // le robinet qui fuit
      const [l, h] = pick([[15, 4], [10, 4], [9, 2], [21, 6]]), t = pick([3, 7, 10].filter(x => x !== h)), u = l / h;
      return { consigne: 'Le retour à l’unité.', html: `Un robinet perd ${l} L d’eau en ${h} heures.<br>En 1 heure, il perd {0} L ; en ${t} heures, il perd {1} L.`,
        trous: [num(u), num(u * t)], pourquoi: `1 h → ${l} ÷ ${h} = ${nb(u)} L, donc ${t} h → ${t} × ${nb(u)} = ${nb(u * t)} L.` };
    },
    () => { // la voiture
      const d = pick([50, 350, 100, 150]);
      return { consigne: 'La consommation d’essence.', html: `Une voiture consomme 12 L d’essence pour 200 km.<br>Pour ${d} km, elle consomme {0} L.`,
        trous: [num(12 * d / 200)], pourquoi: d === 350 ? '350 = 200 + 150 ; ou 1 km → 0,06 L, donc 350 × 0,06 = 21 L.' : `${d} km, c’est ${nb(200 / d)} fois moins que 200 km : 12 ÷ ${nb(200 / d)} = ${nb(12 * d / 200)} L (ou 0,06 L par km).` };
    },
    () => { // le tissu, les stylos : retour à l'unité en euros
      const [obj, n, p, un] = pick([['m de tissu', 5, 37.5, '1 m'], ['stylos', 5, 4, '1 stylo'], ['kg de cerises', 4, 18, '1 kg'], ['cahiers', 3, 4.5, '1 cahier']]);
      const m = pick([3, 7, 9].filter(x => x !== n)), u = p / n;
      return { consigne: 'Le retour à l’unité.', html: `${n} ${obj} coûtent ${prix(p)}.<br>${un} coûte {0} € ; ${m} ${obj} coûtent {1} €.`,
        trous: [euros(u), euros(m * u)], pourquoi: `${un} : ${eu(p)} ÷ ${n} = ${prix(u)}. Puis ${m} × ${eu(u)} = ${prix(m * u)}.` };
    },
    () => { // choisir la procédure : 5 stylos 4 €
      return { consigne: 'Choisis la bonne procédure.', html: '5 stylos coûtent 4 €.<br>10 stylos coûtent {0} € ; 15 stylos coûtent {1} € ; 7 stylos coûtent {2} €.',
        trous: [num(8), num(12), euros(5.6)], pourquoi: '10 = 2 × 5 : 8 €. 15 = 10 + 5 : 8 + 4 = 12 € (ou × 3). 7 stylos : 1 stylo coûte 0,80 €, donc 7 × 0,80 = 5,60 €.' };
    },
    () => { // le cœur
      const [b, s] = pick([[36, 15], [20, 15], [18, 10], [25, 20]]), fois = 60 / s;
      return { consigne: 'Le cœur.', html: `Le cœur de Zoé bat ${b} fois en ${s} secondes.<br>En 1 minute, il bat {0} fois.`, trous: [num(b * fois, { [b + 60 - s]: 'On ne compte pas en ajoutant : 1 minute, c’est combien de fois ' + s + ' s ?' })], pourquoi: `1 min = 60 s = ${fois} × ${s} s, donc ${fois} × ${b} = ${b * fois} battements.` };
    },
    () => { // piège : ajouter le même nombre
      const q = pick([120, 80, 200]), m = pick([6, 8]);
      return { consigne: 'Le piège de Léo.', html: `Pour 4 personnes, il faut ${q} g de farine. Léo dit : « Pour ${m} personnes, il faut ${q + m - 4} g, car ${m} = 4 + ${m - 4}. »<br>A-t-il raison ? {0} Il faut {1} g.`,
        trous: [mot(['non', 'faux']), num(q * m / 4)], etiquettes: ['oui', 'non'], pourquoi: `Pour ${m - 4} personnes de plus, on ajoute la farine de ${m - 4} personnes : ${nb(q * (m - 4) / 4)} g. ${q} + ${nb(q * (m - 4) / 4)} = ${nb(q * m / 4)} g.`, taille: 6 };
    }
  ];

  /* ================= Partie III : représenter (tableau de proportionnalité) ================= */
  const P3 = [
    () => { // le marché : compléter un tableau
      const [nom, k] = pick([['tomates', 2.5], ['pommes', 3], ['cerises', 4.5], ['carottes', 1.5], ['raisin', 3.5]]);
      const xs = shuffle([1, 2, 3, 4, 5, 6, 10]).slice(0, 4).sort((a, b) => a - b);
      const conn = rand(0, 1), trous = xs.map((_, i) => i).filter(i => i !== conn);
      let n = 0;
      const cases = xs.map((x, i) => (i === conn ? eu(x * k) : `{${n++}}`));
      return { consigne: 'Complète le tableau de proportionnalité.', html: `${tableau([`Masse de ${nom} (kg)`, ...xs], ['Prix (€)', ...cases])}`, trous: trous.map(i => euros(xs[i] * k)), pourquoi: `1 kg coûte ${eu(xs[conn] * k)} ÷ ${xs[conn]} = ${prix(k)}. On multiplie chaque masse par ${eu(k)}.`, taille: 4 };
    },
    () => { // les cahiers (exercice de la leçon)
      const [n, p] = pick([[3, 4.5], [3, 3.6], [4, 6], [5, 7.5]]);
      const xs = [n, 2 * n, 3 * n, 1];
      return { consigne: 'Complète le tableau de proportionnalité.', html: tableau(['Nombre de cahiers', ...xs], ['Prix (€)', eu(p), '{0}', '{1}', '{2}']),
        trous: [euros(2 * p), euros(3 * p), euros(p / n)], pourquoi: `${2 * n} = 2 × ${n} : ${eu(2 * p)} €. ${3 * n} = 3 × ${n} : ${eu(3 * p)} €. 1 cahier : ${eu(p)} ÷ ${n} = ${eu(p / n)} €.`, taille: 4 };
    },
    () => { // la peinture
      const xs = [1, 3, 6, 10];
      return { consigne: 'La peinture.', html: `3 L de peinture permettent de peindre 24 m².${tableau(['Peinture (L)', ...xs], ['Surface (m²)', '{0}', 24, '{1}', '{2}'])}`,
        trous: [num(8), num(48), num(80)], pourquoi: '1 L → 24 ÷ 3 = 8 m². 6 L = 2 × 3 L → 48 m². 10 L → 10 × 8 = 80 m².', taille: 4 };
    },
    () => {
      const T = tableauOuNon();
      return { consigne: 'Ce tableau est-il un tableau de proportionnalité ?', html: `${tableau(['Nombre de cupcakes', ...T.xs], ['Prix (€)', ...T.ys.map(eu)])}Réponse : {0}`, trous: [ouiNon(T.oui)], etiquettes: ON, pourquoi: T.why, taille: 6 };
    },
    () => { // la piscine
      const [a, b, c] = pick([[4, 18, 30], [5, 22, 40], [3, 14, 25]]);
      return { consigne: 'La piscine.', html: `${tableau(['Nombre de séances de piscine', 1, 5, 10], ['Prix payé (€)', a, b, c])}Si c’était proportionnel, 5 séances coûteraient {0} €.<br>Est-ce un tableau de proportionnalité ? {1}`,
        trous: [num(5 * a), ouiNon(false)], etiquettes: ON, pourquoi: `5 fois plus de séances, mais ${b} € au lieu de 5 × ${a} = ${5 * a} € : il y a une réduction, ce n’est pas proportionnel.`, taille: 6 };
    },
    () => { // reconnaître par les quotients
      const r = pick([0.05, 0.06, 0.07, 0.08]), ds = pick([[50, 120, 200], [100, 150, 300], [20, 50, 80], [40, 100, 250]]);
      const oui = Math.random() < .5, es = ds.map(d => d * r);
      const i = rand(1, 2); if (!oui) es[i] += pick([0.5, -0.5, 1]);
      return { consigne: 'Le prix pour 1 est-il toujours le même ?', html: `${tableau(['Distance (km)', ...ds], ['Essence (L)', ...es.map(nb)])}Est-ce un tableau de proportionnalité ? {0}`, trous: [ouiNon(oui)], etiquettes: ON, pourquoi: oui ? `${ds.map((d, j) => `${nb(es[j])} ÷ ${d} = ${nb(r)}`).join(' ; ')} : toujours la même quantité pour 1 km, oui (${nb(r)} L par km).` : `${nb(es[0])} ÷ ${ds[0]} = ${nb(r)} mais ${nb(es[i])} ÷ ${ds[i]} ≠ ${nb(r)} : non.`, taille: 6 };
    },
    () => { // le nombre multiplicateur
      const k = pick([2, 3, 4, 5, 6, 7, 1.5, 2.5]), xs = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b);
      return { consigne: 'Trouve le nombre multiplicateur.', html: `${tableau(['Nombre de cookies', ...xs], ['Prix (€)', ...xs.map(x => eu(x * k))])}On passe de la 1<sup>re</sup> ligne à la 2<sup>e</sup> en multipliant par {0}.`, trous: [num(k)], pourquoi: `${eu(xs[0] * k)} ÷ ${xs[0]} = ${nb(k)} : c’est le prix d’un cookie.` };
    },
    () => ({ // les unités dans le tableau
      consigne: 'Complète.', html: 'Dans un tableau de proportionnalité, on écrit dans la première colonne le {0} de chaque grandeur avec son {1}.',
      trous: [mot(['nom']), mot(['unité', 'unite'])], etiquettes: ['nom', 'unité', 'prix', 'total'], pourquoi: 'Par exemple « Masse de tomates (kg) » et « Prix (€) ».', taille: 6
    }),
    () => { // linéarité entre les colonnes
      const k = pick([2.5, 3, 4, 1.5]), a = pick([2, 3]), t = pick([2, 3]);
      return { consigne: 'Entre les colonnes.', html: `${tableau(['Masse (kg)', a, a * t], ['Prix (€)', eu(a * k), '{0}'])}${a * t} kg, c’est {1} fois ${a} kg.`,
        trous: [euros(a * t * k), num(t)], pourquoi: `${a * t} = ${t} × ${a}, donc le prix est ${t} × ${eu(a * k)} = ${eu(a * t * k)} €.`, taille: 4 };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8) };
  C.aideSaisie = 'Tape un nombre (10,50 ou 10.5, avec ou sans €) ou un mot (oui, non…).';
})(window.MJ);
