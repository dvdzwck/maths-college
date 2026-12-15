/* Exercices (type A) du chapitre 6 de 6e « Notion de proportionnalité ».
   Un exercice par grande partie du carnet. Chaque question :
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

  /* ================= Partie I : reconnaître ================= */
  const P1 = [
    () => {
      const S = pick(SITUATIONS);
      return { consigne: 'Proportionnel ou non ?', html: `${S.txt}.<br>Ces deux grandeurs sont-elles proportionnelles ? {0}`, trous: [ouiNon(S.oui)], etiquettes: ON, pourquoi: S.why, taille: 6 };
    },
    () => ({
      consigne: 'Complète la définition.', html: 'Deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en {0} toujours par le {1} nombre.',
      trous: [mot(['multipliant'], { ajoutant: 'Non : on multiplie, on n’ajoute pas.', soustrayant: 'Non : on multiplie.' }), mot(['même'], { 'différent': 'Le nombre ne change jamais : c’est toujours le même.' })],
      etiquettes: ['multipliant', 'ajoutant', 'même', 'différent'], pourquoi: 'Proportionnel : on multiplie toujours par le même nombre.', taille: 11
    }),
    () => {
      const T = tableauOuNon();
      return { consigne: 'Ce tableau est-il un tableau de proportionnalité ?', html: `${tableau(['Nombre de cupcakes', ...T.xs], ['Prix (€)', ...T.ys.map(eu)])}Réponse : {0}`, trous: [ouiNon(T.oui)], etiquettes: ON, pourquoi: T.why, taille: 6 };
    },
    () => {
      const u = pick([0.95, 1.1, 1.2, 1.5, 0.8]), n = rand(3, 6);
      return { consigne: 'Le prix des pains au chocolat.', html: `Un pain au chocolat coûte ${prix(u)}.<br>${n} pains au chocolat coûtent {0} €.<br>Le prix est-il proportionnel au nombre de pains ? {1}`, trous: [euros(n * u), ouiNon(true)], etiquettes: ON, pourquoi: `${n} × ${prix(u)} = ${prix(n * u)}. Le prix est toujours égal à ${prix(u)} × le nombre de pains : c’est proportionnel.`, taille: 6 };
    },
    () => {
      const c = rand(3, 12);
      return { consigne: 'Le périmètre du carré.', html: `Un carré a pour côté ${c} cm. Son périmètre est {0} cm.<br>Si on double le côté, le périmètre est multiplié par {1}.`, trous: [num(4 * c, { [c * c]: 'Ça, c’est l’aire. Le périmètre est 4 × le côté.' }), num(2)], pourquoi: `Périmètre = 4 × ${c} = ${4 * c} cm. Le périmètre est proportionnel au côté (× 4) : côté doublé, périmètre doublé.` };
    },
    () => {
      const f = pick([3, 4, 5, 6]), h = pick([2, 3]);
      return { consigne: 'La location de vélo.', html: `Louer un vélo coûte ${f} € fixes, puis ${h} € par heure.<br>1 h coûte {0} € ; 2 h coûtent {1} €.<br>Le prix est-il proportionnel à la durée ? {2}`, trous: [num(f + h), num(f + 2 * h, { [2 * (f + h)]: `Non : on paie une seule fois les ${f} € fixes.` }), ouiNon(false, `2 h ne coûtent pas 2 fois le prix d’1 h.`)], etiquettes: ON, pourquoi: `1 h : ${f} + ${h} = ${f + h} €. 2 h : ${f} + ${2 * h} = ${f + 2 * h} €, et non ${2 * (f + h)} € : pas proportionnel à cause du prix fixe.`, taille: 6 };
    },
    () => {
      const t = pick([2, 3, 4, 5, 10]);
      return { consigne: 'Complète.', html: `Les baguettes sont toutes au même prix. Si on achète ${t} fois plus de baguettes, on paie {0} fois plus.`, trous: [num(t)], pourquoi: `Le prix est proportionnel au nombre de baguettes : ${t} fois plus de baguettes, ${t} fois plus cher.` };
    },
    () => {
      const age = pick([[10, 140], [5, 110], [6, 116]]);
      return { consigne: 'Vrai ou faux ?', html: `Léa mesure ${age[1]} cm à ${age[0]} ans. Elle mesurera ${2 * age[1]} cm à ${2 * age[0]} ans. {0}`, trous: [mot(['faux', 'non'])], etiquettes: ['vrai', 'faux'], pourquoi: 'La taille n’est pas proportionnelle à l’âge : on ne grandit pas régulièrement toute sa vie.' };
    },
    () => {
      const k = pick([0.5, 2, 3, 2.5]), d = pick([1, 2, 3]);
      const xs = [1, 2, 4], ys = xs.map(x => x * k + d);
      return { consigne: 'Le taxi.', html: `Un taxi demande ${d} € de prise en charge, puis ${prix(k)} par km.${tableau(['Distance (km)', ...xs], ['Prix (€)', ...ys.map(eu)])}Le prix est-il proportionnel à la distance ? {0}`, trous: [ouiNon(false, 'Compare 1 km et 2 km : le prix double-t-il ?')], etiquettes: ON, pourquoi: `2 km coûtent ${prix(ys[1])} et non 2 × ${prix(ys[0])} = ${prix(2 * ys[0])} : la prise en charge empêche la proportionnalité.`, taille: 6 };
    }
  ];

  /* ================= Partie II : linéarité ================= */
  const RECETTES = [
    { pour: 'crêpes', n: 4, ing: [['farine', 'g', 100], ['lait', 'cL', 20]] },
    { pour: 'cookies', n: 12, ing: [['farine', 'g', 180], ['œufs', '', 2]] },
    { pour: 'personnes (gâteau au chocolat)', n: 6, ing: [['chocolat', 'g', 200], ['sucre', 'g', 120]] },
    { pour: 'verres de smoothie', n: 4, ing: [['fraises', 'g', 300], ['lait', 'cL', 40]] },
    { pour: 'personnes (pâtes)', n: 4, ing: [['pâtes', 'g', 200], ['crème', 'cL', 20]] }
  ];
    const qte = (q, u, ing) => (u ? `${q} ${u} de ${ing}` : `${q} ${ing}`);
  const P2 = [
    () => { // multiplier
      const R = pick(RECETTES), t = pick([2, 3, 4, 5]), [ing, u, q] = pick(R.ing);
      return { consigne: 'Adapte la recette.', html: `Pour ${R.n} ${R.pour}, il faut ${qte(q, u, ing)}.<br>Pour ${R.n * t} ${R.pour.split(' ')[0]}, il faut ${qte('{0}', u, ing)}.`, trous: [num(q * t, { [q + R.n * t - R.n]: `Non : on n’ajoute pas, on multiplie par ${t}.` })], pourquoi: `${R.n * t} = ${t} × ${R.n}, donc ${t} × ${q} = ${q * t}.` };
    },
    () => { // diviser
      const R = pick(RECETTES.filter(r => r.n % 2 === 0)), [ing, u, q] = pick(R.ing);
      return { consigne: 'Adapte la recette.', html: `Pour ${R.n} ${R.pour}, il faut ${qte(q, u, ing)}.<br>Pour ${R.n / 2} ${R.pour.split(' ')[0]}, il faut ${qte('{0}', u, ing)}.`, trous: [num(q / 2)], pourquoi: `${R.n / 2} = ${R.n} ÷ 2, donc ${q} ÷ 2 = ${nb(q / 2)}.` };
    },
    () => { // additionner
      const u = pick([6, 7, 8, 9, 12]), a = rand(2, 4), c = rand(2, 3);
      return { consigne: 'Ajoute deux prix.', html: `${a} places de cinéma coûtent ${a * u} € et ${c} places coûtent ${c * u} €.<br>${a + c} places coûtent {0} €.`, trous: [num((a + c) * u)], pourquoi: `${a + c} = ${a} + ${c}, donc ${a * u} + ${c * u} = ${(a + c) * u} €.` };
    },
    () => { // le smoothie
      const t = pick([[6, 1.5, '4 + 2'], [10, 2.5, '4 + 6'], [8, 2, '2 × 4'], [2, .5, '4 ÷ 2']]);
      return { consigne: 'Le smoothie.', html: `Pour 4 verres de smoothie : 300 g de fraises, 2 bananes et 40 cL de lait.<br>Pour ${t[0]} verres : {0} g de fraises, {1} bananes et {2} cL de lait.`, trous: [num(300 * t[1], { [300 + t[0] - 4]: 'On n’ajoute pas le même nombre aux deux.' }), num(2 * t[1]), num(40 * t[1])], pourquoi: `${t[0]} = ${t[2]} : ${nb(300 * t[1])} g de fraises, ${nb(2 * t[1])} banane${2 * t[1] > 1 ? 's' : ''}, ${nb(40 * t[1])} cL de lait.` };
    },
    () => { // les cahiers
      const n = 5, p = 6, m = pick([10, 15, 30, 35]);
      return { consigne: 'Les cahiers.', html: `${n} cahiers identiques coûtent ${p} €. ${m} cahiers coûtent {0} €.`, trous: [num(m / n * p)], pourquoi: m === 35 ? '35 = 30 + 5 : 36 + 6 = 42 €.' : `${m} = ${m / n} × 5, donc ${m / n} × 6 = ${m / n * p} €.` };
    },
    () => { // calculs rapides
      const [q, r] = pick([
        () => { const x = rand(2, 9) + .5; return [`Le double de ${nb(x)} est {0}.`, 2 * x]; },
        () => { const x = 3 * rand(5, 30); return [`Le tiers de ${x} est {0}.`, x / 3]; },
        () => { const x = 2 * rand(10, 50) + 1; return [`La moitié de ${x} est {0}.`, x / 2]; },
        () => { const x = 5 * rand(4, 20); return [`5 fois moins que ${x}, c’est {0}.`, x / 5]; },
        () => { const x = 4 * rand(5, 25); return [`Le quart de ${x} est {0}.`, x / 4]; },
        () => { const x = rand(11, 40); return [`Le triple de ${x} est {0}.`, 3 * x]; }
      ])();
      return { consigne: 'Calcul rapide.', html: q, trous: [num(r)], pourquoi: `La réponse est ${nb(r)}.` };
    },
    () => { // piège : ajouter le même nombre
      const q = pick([300, 200, 180]), n = 4, m = pick([6, 8]);
      return { consigne: 'Le piège de Léo.', html: `Pour ${n} verres, il faut ${q} g de fraises. Léo dit : « Pour ${m} verres, il faut ${q + m - n} g, car ${m} = ${n} + ${m - n}. »<br>A-t-il raison ? {0} Il faut {1} g.`, trous: [mot(['non', 'faux']), num(q * m / n)], etiquettes: ['oui', 'non'], pourquoi: `Pour ${m - n} verres de plus, on ajoute la quantité de ${m - n} verres : ${nb(q * (m - n) / n)} g. ${q} + ${nb(q * (m - n) / n)} = ${nb(q * m / n)} g.`, taille: 6 };
    },
    () => { // distance
      const v = pick([15, 20, 45, 60, 90]), h = pick([2, 3, 4, 5]);
      return { consigne: 'À vitesse constante.', html: `Une voiture roule toujours à la même vitesse : ${v} km en 1 h.<br>En ${h} h, elle parcourt {0} km.`, trous: [num(v * h, { [v + h]: `On multiplie par ${h}, on n’ajoute pas.` })], pourquoi: `${h} fois plus de temps : ${h} × ${v} = ${v * h} km.` };
    }
  ];

  /* ================= Partie III : retour à l'unité et tableaux ================= */
  const P3 = [
    () => { // retour à l'unité
      const [o, un, u] = pick([['L de jus de pomme', '1 L', 1.5], ['kg de cerises', '1 kg', 8], ['croissants', '1 croissant', 1.2], ['glaces', '1 glace', 2.5], ['kg de raisin', '1 kg', 3.5], ['cahiers', '1 cahier', 1.5]]);
      const n = pick([2, 4, 5, 7]), m = pick([3, 6, 9, 11].filter(x => x !== n));
      return { consigne: 'Le retour à l’unité.', html: `${n} ${o} coûtent ${prix(n * u)}.<br>${un} coûte {0} € ; ${m} ${o} coûtent {1} €.`, trous: [euros(u), euros(m * u)], pourquoi: `${un} : ${prix(n * u)} ÷ ${n} = ${prix(u)}. Puis ${m} × ${prix(u)} = ${prix(m * u)}.` };
    },
    () => { // compléter un tableau
      const k = pick([1.5, 2, 2.5, 3, 3.5, 4, 5]), xs = shuffle([1, 2, 3, 4, 5, 6, 10]).slice(0, 4).sort((a, b) => a - b);
      const conn = rand(0, 1), trous = xs.map((_, i) => i).filter(i => i !== conn);
      let n = 0;
      const cases = xs.map((x, i) => (i === conn ? eu(x * k) : `{${n++}}`));
      return { consigne: 'Complète le tableau de proportionnalité.', html: `${tableau(['Masse (kg)', ...xs], ['Prix (€)', ...cases])}`, trous: trous.map(i => euros(xs[i] * k)), pourquoi: `1 kg coûte ${eu(xs[conn] * k)} ÷ ${xs[conn]} = ${prix(k)}. On multiplie chaque masse par ${nb(k)}.`, taille: 4 };
    },
    () => { // reconnaître par les quotients
      const r = pick([0.05, 0.06, 0.07, 0.08]), ds = pick([[50, 120, 200], [100, 150, 300], [20, 50, 80], [40, 100, 250]]);
      const oui = Math.random() < .5, es = ds.map(d => d * r);
      const i = rand(1, 2); if (!oui) es[i] += pick([0.5, -0.5, 1]);
      return { consigne: 'Divise la 2ᵉ ligne par la 1ʳᵉ.', html: `${tableau(['Distance (km)', ...ds], ['Essence (L)', ...es.map(nb)])}Est-ce un tableau de proportionnalité ? {0}`, trous: [ouiNon(oui)], etiquettes: ON, pourquoi: oui ? `${ds.map((d, j) => `${nb(es[j])} ÷ ${d} = ${nb(r)}`).join(' ; ')} : toujours le même quotient, oui (${nb(r)} L par km).` : `${nb(es[0])} ÷ ${ds[0]} = ${nb(r)} mais ${nb(es[i])} ÷ ${ds[i]} ≠ ${nb(r)} : non.`, taille: 6 };
    },
    () => {
      const k = pick([2, 3, 4, 6, 8]);
      return { consigne: 'Complète.', html: `« ${k} € le kilo » signifie que 1 kg coûte {0} €. Alors 5 kg coûtent {1} €.`, trous: [num(k), num(5 * k)], pourquoi: `Le prix au kilo est le prix pour 1 kg : ${k} €. 5 × ${k} = ${5 * k} €.` };
    },
    () => {
      const [l, m] = pick([[12, 3], [20, 4], [15, 5], [18, 6]]), t = pick([2, 7, 10]);
      return { consigne: 'Le robinet.', html: `Un robinet remplit ${l} L en ${m} min, toujours au même débit.<br>En 1 min : {0} L. En ${t} min : {1} L.`, trous: [num(l / m), num(l / m * t)], pourquoi: `${l} ÷ ${m} = ${l / m} L par minute, et ${t} × ${l / m} = ${l / m * t} L.` };
    },
    () => {
      const [p, s] = pick([[20, 5], [30, 6], [24, 4], [45, 9]]), t = pick([3, 7, 8]);
      return { consigne: 'Le robot.', html: `Un robot fait ${p} pas en ${s} secondes, toujours au même rythme.<br>En ${t} secondes, il fait {0} pas.`, trous: [num(p / s * t)], pourquoi: `${p} ÷ ${s} = ${p / s} pas par seconde, et ${t} × ${p / s} = ${p / s * t} pas.` };
    },
    () => { // coefficient
      const k = pick([2, 3, 4, 5, 6, 7, 1.5, 2.5]), xs = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b);
      return { consigne: 'Trouve le nombre multiplicateur.', html: `${tableau(['Nombre de cookies', ...xs], ['Prix (€)', ...xs.map(x => eu(x * k))])}On passe de la 1<sup>re</sup> ligne à la 2<sup>e</sup> en multipliant par {0}.`, trous: [num(k)], pourquoi: `${eu(xs[0] * k)} ÷ ${xs[0]} = ${nb(k)} : c’est le prix d’un cookie, le coefficient de proportionnalité.` };
    },
    () => { // le cycliste
      const d = pick([45, 36, 60]), h = 3, km = d / h, x = pick([5, 7]);
      return { consigne: 'Le cycliste.', html: `Un cycliste parcourt ${d} km en ${h} h, toujours à la même vitesse.<br>En 1 h : {0} km. Pour parcourir ${km * x} km, il lui faut {1} h.`, trous: [num(km), num(x)], pourquoi: `${d} ÷ ${h} = ${km} km en 1 h. ${km * x} ÷ ${km} = ${x} h.` };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8) };
  C.aideSaisie = 'Tape un nombre (10,50 ou 10.5, avec ou sans €) ou un mot (oui, non…).';
})(window.MJ);
