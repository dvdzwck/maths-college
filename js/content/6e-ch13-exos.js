/* Exercices (type A) du chapitre 13 de 6e « Unités de longueur, de masse et de contenance » : un par grande partie de la leçon de David,
   avec ses situations et sa fiche d'exercices. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 2 400 = 2400 = 2400 m ; 3,5 = 3.5 = 3,50 ; cm = centimètre ; oui/non. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ecr, mot, signe } = MJ.Dec;
  const { ent, ouiNon } = MJ.Arith;
  const { K, conv, mes, egalite, pourquoi, trou, unite, tirer, tableau, NOM, GRANDEURS } = MJ.Uni;
  const C = MJ.CONTENT['6e/ch13'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const ON = ['oui', 'non'];

  /* Conversion simple, tirée au hasard */
  const convertir = (g, niv) => () => {
    const { m, de, vers, r } = tirer(g, niv);
    return { consigne: 'Convertis.', html: `${mes(m, de)} = {0} ${vers}`, trous: [trou(r, vers)], pourquoi: pourquoi(m, de, vers), taille: 7 };
  };
  /* Conversion avec le tableau à l'écran, déjà rempli */
  const avecTableau = (g, L) => () => {
    const [m, de, vers] = pick(L), r = conv(m, de, vers);
    return { consigne: 'Lis le résultat dans le tableau de conversion.', html: `${tableau(g, [[m, de, de]], false)}<p>${mes(m, de)} = {0} ${vers}</p>`, trous: [trou(r, vers)], pourquoi: `On place la virgule juste après la colonne ${vers}, en ajoutant des zéros si besoin. ${pourquoi(m, de, vers)}`, taille: 7 };
  };
  const egal = L => () => {
    const [a, b] = pick(L), n = 10 ** MJ.Uni.rangs(a, b);
    return { consigne: 'Complète.', html: `1 ${a} = {0} ${b}`, trous: [trou(n * K, b)], pourquoi: `${egalite(a, b)}.`, taille: 6 };
  };
  const sens = (a, b, n) => ({
    consigne: 'Multiplier ou diviser ?', html: `Pour passer des ${a} aux ${b}, on {0} par {1}.`,
    trous: [mot([n > 0 ? 'multiplie' : 'divise', n > 0 ? 'multiplier' : 'diviser'], { [n > 0 ? 'divise' : 'multiplie']: n > 0 ? 'On passe à une unité plus petite : il en faut plus !' : 'On passe à une unité plus grande : il en faut moins !' }), ent(10 ** Math.abs(n))],
    etiquettes: ['multiplie', 'divise', '10', '100', '1 000'], pourquoi: n > 0 ? 'L’unité d’arrivée est plus petite : on multiplie.' : 'L’unité d’arrivée est plus grande : on divise.', taille: 10
  });
  const compare = L => () => {
    const [a, u, b, v] = pick(L), c = conv(b, v, u) != null ? [u, a, conv(b, v, u)] : [v, conv(a, u, v), b];
    return { consigne: 'Compare : complète avec <, > ou =.', html: `${mes(a, u)} {0} ${mes(b, v)}`, trous: [compareSigne(c[1], c[2])], etiquettes: ['<', '>', '='], pourquoi: `Dans la même unité : ${mes(c[1], c[0])} et ${mes(c[2], c[0])}.`, taille: 3 };
  };
  const compareSigne = (a, b) => { const s = signe(a, b); return { rep: s.rep, check: x => { const r = s.check(x); return r.ok ? r : { ok: false, msg: 'Écris d’abord les deux mesures dans la même unité.' }; } }; };

  /* ================= Partie I : les longueurs ================= */
  const P1 = [
    convertir('L', 1), convertir('L', 1), convertir('L', 2),
    avecTableau('L', [[1350, 'km', 'm'], [82000, 'cm', 'm'], [400, 'm', 'mm'], [2400, 'km', 'm'], [600, 'dam', 'dm']]),
    egal([['km', 'm'], ['m', 'cm'], ['cm', 'mm'], ['m', 'mm'], ['m', 'dm'], ['dam', 'm']]),
    () => pick([() => sens('mètres', 'centimètres', 2), () => sens('mètres', 'kilomètres', -3), () => sens('centimètres', 'millimètres', 1), () => sens('millimètres', 'centimètres', -1)])(),
    compare([[3200, 'm', 315000, 'cm'], [750, 'm', 80000, 'cm'], [2000, 'km', 2000000, 'm'], [45000, 'mm', 5000, 'cm'], [1500, 'km', 1050000, 'm']]),
    () => { // additionner deux longueurs
      const [a, u, b, v, w] = pick([[1500, 'km', 650000, 'm', 'm'], [2000, 'm', 45000, 'cm', 'cm'], [3000, 'km', 400000, 'm', 'km'], [1200, 'm', 30000, 'cm', 'cm'], [5000, 'cm', 8000, 'mm', 'mm']]), x = conv(a, u, w), y = conv(b, v, w);
      return { consigne: 'Attention, les unités sont différentes !', html: `${mes(a, u)} + ${mes(b, v)} = {0} ${w}`, trous: [trou(x + y, w, { [a + b]: 'On ne peut pas ajouter directement : mets d’abord tout dans la même unité.' })], pourquoi: `${mes(x, w)} + ${mes(y, w)} = ${mes(x + y, w)}.`, taille: 7 };
    },
    () => { // la visite du zoo
      const [a, b] = pick([[1500, 800], [1200, 500], [2000, 700], [1800, 200]]);
      return { consigne: 'La visite du zoo.', html: `Zoé marche ${mes(a, 'km')} jusqu’aux girafes, puis ${mes(b * K, 'm')} jusqu’aux manchots.<br>En tout : {0} km`, trous: [trou(a + b, 'km')], pourquoi: `${mes(b * K, 'm')} = ${mes(b, 'km')} et ${ecr(a)} + ${ecr(b)} = ${ecr(a + b)}.` };
    },
    () => { // saut en hauteur : qui gagne ?
      const [n, l, w] = pick([[['Nora', 'Lucas', 'Enzo'], ['1,12 m', '108 cm', '11,5 dm'], 2], [['Jade', 'Malik', 'Inès'], ['1,2 m', '95 cm', '1 100 mm'], 0], [['Tom', 'Lila', 'Hugo'], ['9 dm', '105 cm', '1 m'], 1]]);
      const cm = { 2: '112 cm, 108 cm et 115 cm', 0: '120 cm, 95 cm et 110 cm', 1: '90 cm, 105 cm et 100 cm' }[w];
      return { consigne: 'Le saut en hauteur.', html: `${n.map((x, i) => `${x} : ${l[i]}`).join('<br>')}<br>Qui a sauté le plus haut ? {0}`, trous: [mot([n[w]])], etiquettes: n, pourquoi: `En centimètres : ${cm}.`, taille: 8 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'L’unité principale de longueur est le {0}. Dans le tableau, chaque unité vaut {1} fois l’unité située juste à sa droite.', trous: [mot(['mètre', 'mètres', 'm']), ent(10)], etiquettes: shuffle(['mètre', 'litre', 'gramme', '10', '100']), pourquoi: 'Par exemple 1 m = 10 dm et 1 dm = 10 cm.', taille: 9 })
  ];

  /* ================= Partie II : les masses ================= */
  const P2 = [
    convertir('M', 1), convertir('M', 1), convertir('M', 2),
    avecTableau('M', [[180000, 'g', 'kg'], [500000, 'mg', 'g'], [2500, 'kg', 'g'], [1200000, 'mg', 'g'], [350000, 'g', 'kg']]),
    egal([['kg', 'g'], ['g', 'mg'], ['t', 'kg'], ['hg', 'g'], ['kg', 'hg']]),
    compare([[1000, 'kg', 1000000, 'g'], [2500, 'kg', 900000, 'g'], [600, 'kg', 650000, 'g'], [3000, 't', 3000000, 'kg'], [1500, 't', 1200000, 'kg'], [500, 'g', 400000, 'mg']]),
    () => ({ consigne: 'Plumes ou plomb ?', html: '1 kg de plumes pèse moins lourd que 1 000 g de plomb.<br>Vrai ou faux ? {0}', trous: [MJ.Dec.vraiFaux(false, 'Regarde les masses, pas la matière.')], etiquettes: ['vrai', 'faux'], pourquoi: '1 kg = 1 000 g : ils ont la même masse.', taille: 6 }),
    () => { // la caisse de fruits
      const [f, n, g] = pick([['pommes', 10, 180], ['bananes', 10, 150], ['carottes', 20, 100], ['sachets de graines', 4, 500], ['boîtes de poisson', 5, 400]]), t = n * g;
      return { consigne: 'Le repas des animaux.', html: `Un soigneur prépare ${n} ${f} de ${g} g.<br>Masse totale : {0} kg`, trous: [trou(t, 'kg', { [t * K]: 'C’est la masse en grammes : convertis en kilogrammes.' })], pourquoi: `${n} × ${g} g = ${mes(t * K, 'g')} = ${mes(t, 'kg')}.` };
    },
    () => { // la camionnette et le pont
      const [lim, vide, ch] = pick([[3500, 2100, 900], [3500, 2500, 1200], [3000, 2000, 800], [2500, 1900, 700]]), t = vide + ch, ok = t <= lim;
      return { consigne: 'Le pont limité.', html: `Un pont supporte ${mes(lim, 't')}. La camionnette du zoo pèse ${mes(vide * K, 'kg')} et transporte ${mes(ch * K, 'kg')} de foin.<br>Peut-elle passer ? {0}`, trous: [ouiNon(ok)], etiquettes: ON, pourquoi: `${mes(vide * K, 'kg')} + ${mes(ch * K, 'kg')} = ${mes(t * K, 'kg')} = ${mes(t, 't')}, ${ok ? 'moins' : 'plus'} que ${mes(lim, 't')}.`, taille: 5 };
    },
    () => { // il manque combien ?
      const g = pick([200, 350, 600, 750, 900, 400]);
      return { consigne: 'Complète jusqu’au kilogramme.', html: `${mes(g * K, 'g')} + {0} g = 1 kg`, trous: [trou((1000 - g) * K, 'g')], pourquoi: `1 kg = 1 000 g et 1 000 − ${g} = ${1000 - g}.` };
    },
    () => ({ consigne: 'Complète la définition.', html: 'L’unité principale de masse est le {0}. Pour les grandes masses, on utilise la {1} : elle vaut 1 000 kg.', trous: [mot(['gramme', 'grammes', 'g']), mot(['tonne', 'tonnes', 't'])], etiquettes: shuffle(['gramme', 'tonne', 'litre', 'mètre']), pourquoi: '1 kg = 1 000 g et 1 t = 1 000 kg.', taille: 9 })
  ];

  /* ================= Partie III : les contenances ================= */
  const P3 = [
    convertir('C', 1), convertir('C', 1), convertir('C', 2),
    avecTableau('C', [[1500, 'L', 'cL'], [33000, 'cL', 'L'], [1500, 'L', 'mL'], [330000, 'mL', 'cL'], [3000, 'hL', 'L']]),
    egal([['L', 'cL'], ['L', 'mL'], ['L', 'dL'], ['hL', 'L'], ['cL', 'mL']]),
    compare([[750, 'L', 70000, 'cL'], [500, 'L', 50000, 'cL'], [1200, 'L', 130000, 'cL'], [250000, 'mL', 30000, 'cL'], [2000, 'L', 1500000, 'mL']]),
    () => { // la carafe
      const [a, b, c] = pick([[75, 500, 1200], [50, 600, 1000], [80, 500, 1500], [70, 200, 1000], [25, 500, 1000]]), t = a + b / 10, ok = t > c / 10;
      return { consigne: 'La carafe déborde-t-elle ?', html: `On verse une bouteille de ${a} cL et une brique de ${mes(b, 'L')} dans une carafe de ${mes(c, 'L')}.<br>Est-ce que ça déborde ? {0}`, trous: [ouiNon(ok)], etiquettes: ON, pourquoi: `${a} cL + ${b / 10} cL = ${t} cL, et la carafe contient ${c / 10} cL.`, taille: 5 };
    },
    () => { // les biberons
      const [n, c] = pick([[4, 25], [3, 20], [5, 30], [6, 25], [10, 15], [5, 20]]), t = n * c * 10;
      return { consigne: 'Les biberons du lionceau.', html: `Le lionceau boit ${n} biberons de ${c} cL par jour.<br>En tout : {0} L de lait`, trous: [trou(t, 'L', { [n * c * K]: 'C’est la contenance en centilitres : convertis en litres.' })], pourquoi: `${n} × ${c} cL = ${n * c} cL = ${mes(t, 'L')}.` };
    },
    () => { // combien de verres ?
      const [c, l] = pick([[20, 1000], [25, 1000], [50, 2000], [10, 1000], [25, 1500], [50, 1500]]), n = l / 10 / c;
      return { consigne: 'Combien de gamelles ?', html: `Avec ${mes(l, 'L')} d’eau, combien de gamelles de ${c} cL peut-on remplir ? {0}`, trous: [ent(n)], pourquoi: `${mes(l, 'L')} = ${l / 10} cL et ${l / 10} ÷ ${c} = ${n}.`, taille: 4 };
    },
    () => { // le sirop
      const [n, j, f] = pick([[2, 10, 125], [3, 8, 125], [2, 5, 40], [3, 10, 140]]), t = n * 5 * j, ok = t <= f;
      return { consigne: 'Le sirop du koala.', html: `Le vétérinaire donne au koala ${n} cuillères de 5 mL par jour pendant ${j} jours. Le flacon contient ${mes(f * 100, 'cL')}.<br>Est-ce assez ? {0}`, trous: [ouiNon(ok)], etiquettes: ON, pourquoi: `${n} × 5 × ${j} = ${t} mL, et ${mes(f * 100, 'cL')} = ${f} mL.`, taille: 5 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'La quantité de liquide qu’un récipient peut contenir s’appelle sa {0}. L’unité principale est le {1}.', trous: [mot(['contenance']), mot(['litre', 'litres', 'l'])], etiquettes: shuffle(['contenance', 'masse', 'longueur', 'litre', 'gramme']), pourquoi: '1 L = 10 dL = 100 cL = 1 000 mL.', taille: 11 })
  ];

  /* ================= Partie IV : choisir une unité, estimer ================= */
  const VO = [
    ['Un éléphant pèse 5 kg.', false, 'Il pèse environ 5 t.'], ['La porte de la classe mesure 2 km.', false, 'Elle mesure 2 m.'], ['Un verre contient 20 L.', false, 'Il contient 20 cL.'],
    ['Un seau contient 10 L.', true, 'C’est un repère à connaître.'], ['Une plaquette de beurre pèse 250 g.', true, 'C’est un repère à connaître.'], ['Une voiture pèse 1 t.', true, '1 t = 1 000 kg.'],
    ['Une baignoire contient 200 mL.', false, 'Elle contient environ 200 L.'], ['Une girafe mesure 5 m de haut.', true, 'C’est presque la hauteur de deux étages.'], ['Un doigt a une largeur de 1 cm.', true, 'C’est un repère à connaître.'], ['Un litre d’eau pèse 1 g.', false, 'Il pèse 1 kg.']
  ];
  const adapter = L => () => {
    const [t, u, ...f] = pick(L);
    return { consigne: 'Choisis l’unité qui convient.', html: t.replace('…', '{0}'), trous: [unite(u, Object.fromEntries(f.map(x => [x, 'Imagine cette mesure : est-ce possible ?'])))], etiquettes: shuffle([u, ...f]), pourquoi: `L’unité adaptée est ${u === 't' ? 'la tonne' : u[0] === 'h' ? `l’${NOM[u]}` : `le ${NOM[u]}`} (${u}).`, taille: 5 };
  };
  const P4 = [
    adapter([['Une fourmi mesure 4 … de long.', 'mm', 'm', 'km'], ['Une baguette mesure 60 ….', 'cm', 'mm', 'km'], ['Paris–Marseille : 775 ….', 'km', 'm', 'cm']]),
    adapter([['Un cartable pèse 5 ….', 'kg', 'g', 't'], ['Un stylo pèse 8 ….', 'g', 'kg', 'mg'], ['Un éléphant pèse 5 ….', 't', 'kg', 'g']]),
    adapter([['Un arrosoir contient 10 ….', 'L', 'mL', 'hL'], ['Une piscine contient 500 … d’eau.', 'hL', 'mL', 'cL'], ['Une goutte d’eau : 0,05 ….', 'mL', 'L', 'hL']]),
    adapter([['Une autruche mesure 2,4 … de haut.', 'm', 'cm', 'km'], ['Un écureuil pèse 300 ….', 'g', 'kg', 't'], ['Un biberon contient 250 ….', 'mL', 'L', 'hL'], ['Un hippopotame pèse 2 ….', 't', 'g', 'mg']]),
    ...[0, 1].map(k => () => { const [t, v, w] = pick(VO.filter((_, i) => i % 2 === k)); return { consigne: 'Possible ou absurde ?', html: `« ${t} »<br>C’est {0}.`, trous: [mot(v ? ['possible', 'vrai'] : ['absurde', 'faux', 'impossible'])], etiquettes: ['possible', 'absurde'], pourquoi: w, taille: 10 }; }),
    () => { const [t, r, f] = pick([['l’épaisseur d’une pièce', '2 mm', ['2 cm', '2 m']], ['la hauteur d’une porte', '2 m', ['2 cm', '2 km']], ['la largeur d’un doigt', '1 cm', ['1 mm', '1 m']]]); return repere(t, r, f); },
    () => { const [t, r, f] = pick([['la masse d’un trombone', '1 g', ['1 kg', '1 mg']], ['la masse d’un litre d’eau', '1 kg', ['1 g', '1 t']], ['la masse d’une voiture', '1 t', ['1 kg', '1 g']]]); return repere(t, r, f); },
    () => { const [t, r, f] = pick([['la contenance d’une cuillère à café', '5 mL', ['5 L', '5 hL']], ['la contenance d’un verre', '20 cL', ['20 L', '20 hL']], ['la contenance d’une baignoire', '200 L', ['200 mL', '200 cL']]]); return repere(t, r, f); },
    () => { const g = pick(Object.values(GRANDEURS)), u = pick(g.u); return { consigne: 'Longueur, masse ou contenance ?', html: `Avec l’unité « ${u} » (${NOM[u]}), on mesure une {0}.`, trous: [mot([g.nom])], etiquettes: ['longueur', 'masse', 'contenance'], pourquoi: `« ${u} » se termine comme le ${g.base} (${g.u[3]}).`, taille: 11 }; },
    () => { const n = rand(2, 5); return { consigne: 'Une balade dans le zoo.', html: `On marche 1 km en 12 min environ.<br>Pour ${n} km, il faut environ {0} min.`, trous: [ent(n * 12)], pourquoi: `${n} × 12 = ${n * 12}.`, taille: 4 }; },
    () => { const n = rand(2, 9); return { consigne: 'Un litre d’eau pèse 1 kg.', html: `Un bidon contient ${n} L d’eau. Cette eau pèse {0} kg, soit {1} g.`, trous: [trou(n * K, 'kg'), trou(n * K * K, 'g')], pourquoi: `${n} kg = ${mes(n * K * K, 'g')}.`, taille: 6 }; }
  ];
  const repere = (t, r, f) => { const [n, u] = r.split(' '); return { consigne: 'Un repère à connaître.', html: `${t[0].toUpperCase() + t.slice(1)} est d’environ {0}.`, trous: [{ rep: r, check: s => { const x = trou(Number(n) * K, u).check(s); return x.ok && !/[a-z]/i.test(s) ? { ok: false, msg: 'Précise l’unité.' } : x.ok ? x : { ok: false, msg: 'Imagine cette mesure : est-ce possible ?' }; } }], etiquettes: shuffle([r, ...f]), pourquoi: `${t[0].toUpperCase() + t.slice(1)} : ${r}.`, taille: 8 }; };

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3, p4: P4 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre, avec une virgule ou un point (3,5 ou 3.5).';
})(window.MJ);
