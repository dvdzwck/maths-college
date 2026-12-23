/* Exercices (type A) du chapitre 15 de 6e « Nombres en écriture fractionnaire » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices, ses questions flash et son contrôle. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 3/4 = 6/8 = 0,75 ; 7/4 = 1 + 3/4 ; majuscules, accents et pluriels ignorés.
   Une forme précise n'est exigée que si la consigne la demande (« avec une virgule », « simplifie »). */
(function (MJ) {
  const { rand, pick, shuffle, dec, frac: F } = MJ.U;
  const { rep, planche, tartes, cordeau, mixte, ecr, enMots, nomPart, compare, pourquoiEgal, pourquoiCompare } = MJ.Pota;
  const { mot, vraiFaux } = MJ.Dec;
  const C = MJ.CONTENT['6e/ch15'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const s = n => (n > 1 ? 's' : '');
  const VF = ['vrai', 'faux'];
  const AIDE_F = 'Tape la fraction avec une barre : 3/4.';
  const AIDE_E = 'Tape un nombre entier.';
  const AIDE_D = 'Tape un nombre à virgule, comme 0,75.';
  const signe = (A, B) => { const x = compare(A, B); return mot(x < 0 ? ['<', 'inférieur', 'plus petit'] : x > 0 ? ['>', 'supérieur', 'plus grand'] : ['=', 'égal']); };

  /* ================= Partie I : fractions et partage ================= */
  const P1 = [
    () => { const d = rand(3, 10), n = rand(1, d - 1);
      return { consigne: 'Quelle fraction de la planche est plantée ?', html: `${planche(d, n)}<br>{0}`, trous: [rep(n, d, { msgs: { [`${d - n}/${d}`]: 'C’est la partie vide : compte les parts plantées.' } })], aide: AIDE_F, pourquoi: `${n} part${s(n)} plantée${s(n)} sur ${d} parts égales : ${F(n, d)}.` }; },
    () => { const d = pick([3, 4, 5, 6, 8]), n = rand(1, d - 1);
      return { consigne: 'Quelle fraction de la tarte est coloriée ?', html: `${tartes(d, n)}<br>{0}`, trous: [rep(n, d, { msgs: { [`${d - n}/${d}`]: 'Compte les parts coloriées.' } })], aide: AIDE_F, pourquoi: `${n} part${s(n)} coloriée${s(n)} sur ${d} parts égales : ${F(n, d)}.` }; },
    () => { const d = pick([3, 4, 5]), n = d + rand(1, d - 1);
      return { consigne: 'L’unité est une planche entière. Quelle fraction est plantée ?', html: `${planche(d, n, { classe: 'pg-large' })}<br>{0}`, trous: [rep(n, d, { msgs: { [`${n}/${2 * d}`]: `L’unité est une seule planche : elle est partagée en ${d}, pas en ${2 * d}.` } })], aide: AIDE_F, pourquoi: `Chaque planche est partagée en ${d}, et ${n} parts sont plantées : ${F(n, d)} = ${mixte(n, d)}.` }; },
    () => { const d = rand(5, 9), n = rand(2, 9), num = Math.random() < .5;
      return { consigne: 'Le bon mot.', html: `Dans ${F(n, d)}, le nombre ${num ? `du haut, ${n},` : `du bas, ${d},`} s’appelle le {0}.`, trous: [mot([num ? 'numérateur' : 'dénominateur'])], etiquettes: ['numérateur', 'dénominateur'], pourquoi: 'Le dénominateur donne le nombre de parts égales, le numérateur le nombre de parts prises.', taille: 12 }; },
    () => { const d = pick([3, 4, 5, 6, 8, 10]), n = rand(2, Math.min(9, d + 2));
      return { consigne: 'Écris cette fraction en chiffres.', html: `« ${enMots(n, d)} » = {0}`, trous: [rep(n, d, { fraction: true })], aide: AIDE_F, pourquoi: `Le dénominateur de « ${nomPart(n, d)} » est ${d}.` }; },
    () => { const [d, e] = pick([[2, 3], [5, 2], [4, 2], [6, 4], [3, 3], [10, 4]]), r = rand(1, d - 1), n = e * d + r;
      return { consigne: 'Entier + fraction.', html: `${F(n, d)} = {0} + ${F('{1}', d)}`, trous: [rep(e, 1), rep(r, 1)], aide: 'La fraction qui reste doit être plus petite que 1.', pourquoi: `Dans ${n}, il y a ${e} fois ${d} et il reste ${r}.`, taille: 3 }; },
    () => { const [d, e] = pick([[2, 3], [5, 2], [4, 2], [6, 4], [3, 3], [10, 2]]), r = rand(1, d - 1), n = e * d + r;
      return { consigne: 'Encadre par deux entiers consécutifs.', html: `{0} &lt; ${F(n, d)} &lt; {1}`, trous: [rep(e, 1), rep(e + 1, 1)], aide: AIDE_E, pourquoi: `${F(n, d)} = ${mixte(n, d)}.`, taille: 3 }; },
    () => { const [e, r, d] = pick([[1, 2, 3], [3, 1, 4], [2, 7, 10], [2, 1, 2], [1, 3, 5], [4, 1, 3]]), n = e * d + r;
      return { consigne: 'Écris avec une seule fraction.', html: `${e} + ${F(r, d)} = {0}`, trous: [rep(n, d, { fraction: true, msgs: { [`${e + r}/${d}`]: `${e} unité${s(e)}, c’est ${e * d} parts, pas ${e}.` } })], aide: AIDE_F, pourquoi: `${e} = ${F(e * d, d)}, et ${e * d} + ${r} = ${n}.` }; },
    () => { const d = rand(4, 9), n = pick([d - 1, d + 1, d]), t = n < d ? 'plus petit que 1' : n > d ? 'plus grand que 1' : 'égal à 1';
      return { consigne: 'Par rapport à 1.', html: `${F(n, d)} est {0}.`, trous: [mot([t])], etiquettes: ['plus petit que 1', 'égal à 1', 'plus grand que 1'], pourquoi: `On compare le numérateur ${n} au dénominateur ${d}.`, taille: 15 }; }
  ];

  /* ================= Partie II : le quotient ================= */
  const COEUR = [[1, 2], [1, 4], [3, 4], [3, 2], [5, 2], [1, 10], [1, 100]];
  const deux = () => { const b = rand(3, 11); let a; do a = rand(2, 13); while (a % b === 0); return [a, b]; };
  const P2 = [
    () => { const [a, b] = deux(); return { consigne: 'Quel est le nombre manquant ?', html: `${b} × {0} = ${a}`, trous: [rep(a, b)], aide: AIDE_F, pourquoi: `Le nombre qui, multiplié par ${b}, donne ${a}, c’est ${F(a, b)}.` }; },
    () => { const [a, b] = deux(); return { consigne: 'Quel est le résultat ?', html: `${b} × ${F(a, b)} = {0}`, trous: [rep(a, 1)], aide: AIDE_E, pourquoi: `${F(a, b)} est le nombre qui, multiplié par ${b}, donne ${a}.`, taille: 3 }; },
    () => { const [a, b] = deux(); return { consigne: 'Quel est le nombre manquant ?', html: `{0} × ${F(a, b)} = ${a}`, trous: [rep(b, 1)], aide: AIDE_E, pourquoi: `${b} × ${F(a, b)} = ${a}.`, taille: 3 }; },
    () => { const [a, b] = pick(COEUR); return { consigne: 'À connaître par cœur : écris avec une virgule.', html: `${F(a, b)} = {0}`, trous: [rep(a, b, { virgule: true })], aide: AIDE_D, pourquoi: `${a} ÷ ${b} = ${dec(a / b)}.` }; },
    () => { const [a, b] = pick(COEUR.slice(0, 6)); return { consigne: 'Écris ce nombre avec une fraction.', html: `${dec(a / b)} = {0}`, trous: [rep(a, b, { fraction: true })], aide: AIDE_F, pourquoi: `${F(a, b)} = ${a} ÷ ${b} = ${dec(a / b)}.` }; },
    () => { const [a, b, q] = pick([[3, 4, 'pizzas'], [2, 3, 'tartes'], [5, 6, 'pizzas'], [3, 5, 'baguettes'], [5, 4, 'tartes'], [3, 2, 'pizzas']]); return { consigne: 'Un partage équitable.', html: `On partage ${a} ${q} entre ${b} amis.<br>Chacun reçoit {0} de ${q.replace(/s$/, '')}.`, trous: [rep(a, b)], aide: AIDE_F, pourquoi: `Chacun reçoit ${a} ÷ ${b} = ${F(a, b)}.` }; },
    () => { const b = pick([2, 3, 4, 5, 7]), q = rand(2, 6); return { consigne: 'Cette fraction est un entier. Lequel ?', html: `${F(b * q, b)} = {0}`, trous: [rep(q, 1)], aide: AIDE_E, pourquoi: `${b * q} ÷ ${b} = ${q}.`, taille: 3 }; },
    () => { const [a, b, t] = pick([[12, 4, 'un entier'], [15, 3, 'un entier'], [20, 4, 'un entier'], [3, 4, 'un décimal non entier'], [9, 2, 'un décimal non entier'], [7, 4, 'un décimal non entier'], [1, 3, 'ni l’un ni l’autre'], [2, 3, 'ni l’un ni l’autre']]);
      return { consigne: 'Quel genre de nombre est-ce ?', html: `${F(a, b)} est : {0}`, trous: [mot([t])], etiquettes: ['un entier', 'un décimal non entier', 'ni l’un ni l’autre'], pourquoi: b === 3 && a < 3 ? `${a} ÷ 3 = ${a === 1 ? '0,333…' : '0,666…'} : la division ne s’arrête jamais.` : `${a} ÷ ${b} = ${dec(a / b)}.`, taille: 21 }; },
    () => { const [a, b, d] = pick([[5, 4, '1,25'], [3, 2, '1,5'], [5, 2, '2,5'], [1, 4, '0,25']]); return { consigne: 'Le ruban du jardinier.', html: `Un ruban de ${a} m est coupé en ${b} morceaux de même longueur.<br>Un morceau mesure {0} m, c’est-à-dire {1} m avec une virgule.`, trous: [rep(a, b), rep(a, b, { virgule: true })], aide: 'Une fraction d’abord, puis un nombre à virgule.', pourquoi: `${a} ÷ ${b} = ${F(a, b)} = ${d}.` }; }
  ];

  /* ================= Partie III : demi-droite graduée ================= */
  const lire = (d, U, k) => { const nom = pick(['A', 'B', 'M', 'N']); return { nom, svg: cordeau(d, U, { points: [[k, nom]] }) }; };
  const P3 = [
    () => { const d = pick([3, 4, 5]), k = rand(1, d - 1), { nom, svg } = lire(d, 3, k); return { consigne: `Lis l’abscisse du point ${nom} (une fraction).`, html: `${svg}<br>${nom}({0})`, trous: [rep(k, d, { msgs: { [`${k}/${d + 1}`]: 'Compte les intervalles entre 0 et 1, pas les traits.', [k]: `Une petite graduation ne vaut pas 1, mais 1/${d}.` } })], aide: AIDE_F, pourquoi: `L’unité est partagée en ${d}. On compte ${k} part${s(k)} à partir de 0 : ${F(k, d)}.` }; },
    () => { const d = pick([3, 4, 5]), k = d + rand(1, 2 * d - 1), kk = k % d ? k : k + 1, { nom, svg } = lire(d, 3, kk); return { consigne: `Lis l’abscisse du point ${nom} (une fraction).`, html: `${svg}<br>${nom}({0})`, trous: [rep(kk, d, { msgs: { [`${kk}/${3 * d}`]: `L’unité va de 0 à 1 : elle est partagée en ${d}.`, [`${kk % d}/${d}`]: 'Compte les parts à partir de 0.' } })], aide: 'Une fraction (7/4), ou un entier plus une fraction (1 + 3/4).', pourquoi: `On compte ${kk} parts de ${F(1, d)} à partir de 0 : ${F(kk, d)} = ${mixte(kk, d)}.` }; },
    () => { const d = pick([2, 3, 4, 5, 6, 8]); return { consigne: 'La valeur d’une petite graduation.', html: `${cordeau(d, 2)}<br>L’unité est partagée en {0} parts égales.<br>Une petite graduation vaut {1}.`, trous: [rep(d, 1, { msgs: { [d + 1]: 'Compte les intervalles, pas les traits.', [d - 1]: 'Compte les intervalles, pas les traits.' } }), rep(1, d)], aide: 'Un entier, puis une fraction.', pourquoi: `Entre 0 et 1, il y a ${d} intervalles : chacun vaut ${F(1, d)}.` }; },
    () => { const d = pick([3, 4, 5, 6]); let n; do n = rand(2, 2 * d + 2); while (n % d === 0); return { consigne: 'Placer une fraction.', html: `Pour placer ${F(n, d)}, on partage chaque unité en {0} parts égales, puis on compte {1} parts à partir de 0.`, trous: [rep(d, 1), rep(n, 1)], aide: AIDE_E, pourquoi: 'Le dénominateur donne le partage, le numérateur donne le nombre de parts à compter.', taille: 3 }; },
    () => { const [d, k, x] = pick([[4, 2, '0,5'], [4, 6, '1,5'], [4, 3, '0,75'], [4, 1, '0,25'], [2, 5, '2,5'], [5, 1, '0,2'], [4, 10, '2,5']]), { nom, svg } = lire(d, 3, k); return { consigne: `Écris l’abscisse de ${nom} avec une virgule.`, html: `${svg}<br>${nom}({0})`, trous: [rep(k, d, { virgule: true })], aide: AIDE_D, pourquoi: `${F(k, d)} = ${x}.` }; },
    () => { const d = pick([3, 4, 5]), ks = shuffle(Array.from({ length: 3 * d - 1 }, (_, i) => i + 1).filter(i => i % d)).slice(0, 3).sort((a, b) => a - b), noms = ['A', 'B', 'C'], i = rand(0, 2);
      return { consigne: 'Quel est le bon point ?', html: `${cordeau(d, 3, { points: ks.map((k, j) => [k, noms[j]]) })}<br>Le point d’abscisse ${F(ks[i], d)} est le point {0}.`, trous: [mot([noms[i]])], etiquettes: noms, pourquoi: `On compte ${ks[i]} parts de ${F(1, d)} à partir de 0.`, taille: 3 }; },
    () => { const d = pick([4, 5, 6]), r = rand(1, d - 1), e = rand(1, 2), noms = ['A', 'B', 'C'], autres = shuffle([[(e - 1) * d + r], [e * d + (r === 1 ? 2 : r - 1)]].flat()), ks = [...autres, e * d + r].sort((a, b) => a - b), i = ks.indexOf(e * d + r);
      return { consigne: 'Quel est le bon point ?', html: `${cordeau(d, 3, { points: ks.map((k, j) => [k, noms[j]]) })}<br>Le point d’abscisse ${e} + ${F(r, d)} est le point {0}.`, trous: [mot([noms[i]])], etiquettes: noms, pourquoi: `On va jusqu’à ${e}, puis on avance de ${r} part${s(r)}.`, taille: 3 }; },
    () => { const [t, n, d] = pick([['Une allée de 1 km est partagée en 4 parties de même longueur. La fin de la 3<sup>e</sup> partie est à', 3, 4], ['Une allée de 1 km est partagée en 5 parties de même longueur. La fin de la 2<sup>e</sup> partie est à', 2, 5], ['Une haie de 1 km est partagée en 8 parties de même longueur. La fin de la 5<sup>e</sup> partie est à', 5, 8]]); return { consigne: 'La course de relais.', html: `${t} {0} km du départ.`, trous: [rep(n, d)], aide: AIDE_F, pourquoi: `On compte ${n} parts de ${F(1, d)} de km.` }; }
  ];

  /* ================= Partie IV : égalités ================= */
  const BASE = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 2], [5, 4]];
  const P4 = [
    () => { const [a, b] = pick(BASE), k = rand(2, 5); return { consigne: 'Complète.', html: `${F(a, b)} = ${F('{0}', b * k)}`, trous: [rep(a * k, 1, { msgs: { [a + b * k - b]: 'On multiplie, on n’additionne pas.' } })], aide: AIDE_E, pourquoi: `${b} × ${k} = ${b * k}, donc on calcule ${a} × ${k} = ${a * k}.`, taille: 3 }; },
    () => { const [a, b] = pick(BASE), k = rand(2, 5); return { consigne: 'Complète.', html: `${F(a, b)} = ${F(a * k, '{0}')}`, trous: [rep(b * k, 1, { msgs: { [b + a * k - a]: 'On multiplie, on n’additionne pas.' } })], aide: AIDE_E, pourquoi: `${a} × ${k} = ${a * k}, donc on calcule ${b} × ${k} = ${b * k}.`, taille: 3 }; },
    () => { const [a, b] = pick(BASE), k = pick([2, 3, 5, 10]), h = Math.random() < .5; return { consigne: 'Complète en divisant.', html: h ? `${F(a * k, b * k)} = ${F('{0}', b)}` : `${F(a * k, b * k)} = ${F(a, '{0}')}`, trous: [rep(h ? a : b, 1)], aide: AIDE_E, pourquoi: `On divise le numérateur et le dénominateur par ${k}.`, taille: 3 }; },
    () => { const [a, b] = pick(BASE), k = pick([2, 3, 5, 10]); return { consigne: 'Simplifie le plus possible.', html: `${F(a * k, b * k)} = {0}`, trous: [rep(a, b, { irr: true })], aide: AIDE_F, pourquoi: `${a * k} ÷ ${k} = ${a} et ${b * k} ÷ ${k} = ${b}.` }; },
    () => { const [a, b] = pick([[1, 2], [3, 4], [2, 5], [1, 4], [7, 25], [9, 50], [3, 10], [9, 25]]), k = 100 / b; return { consigne: 'Passe par les centièmes.', html: `${F(a, b)} = ${F('{0}', 100)} = {1} &nbsp;(avec une virgule)`, trous: [rep(a * k, 1), rep(a, b, { virgule: true })], aide: 'Un entier, puis un nombre à virgule.', pourquoi: `${b} × ${k} = 100 et ${a} × ${k} = ${a * k} : ${F(a * k, 100)} = ${dec(a / b)}.`, taille: 4 }; },
    () => { const e = rand(2, 6), d = pick([2, 3, 4, 5]); return { consigne: 'Un entier écrit en fraction.', html: `${e} = ${F('{0}', d)}`, trous: [rep(e * d, 1)], aide: AIDE_E, pourquoi: `${e} × ${d} = ${e * d}, donc ${F(e * d, d)} = ${e}.`, taille: 3 }; },
    () => { const [a, b, x, y] = pick([[1, 2, 4, 8], [2, 3, 6, 9], [3, 4, 9, 12], [2, 5, 4, 10], [2, 3, 4, 5], [1, 2, 3, 5], [3, 4, 5, 6], [1, 3, 3, 6]]), ok = a * y === b * x; return { consigne: 'Vrai ou faux ?', html: `${F(a, b)} = ${F(x, y)} : {0}`, trous: [vraiFaux(ok, 'Cherche par combien on a multiplié en haut, puis en bas.')], etiquettes: VF, pourquoi: ok ? `On a multiplié en haut et en bas par ${x / a}.` : 'On n’a pas multiplié en haut et en bas par le même nombre.', taille: 5 }; },
    () => { const [d, k] = pick([[2, 2], [2, 4], [3, 2], [4, 2], [2, 3]]), n = rand(1, d - 1); return { consigne: 'La même surface plantée, partagée autrement.', html: `<span class="pg-pile">${planche(d, n)}${planche(d * k, n * k)}</span>${F(n, d)} = {0}`, trous: [rep(n * k, d * k, { fraction: true })], aide: 'Lis la fraction sur la deuxième planche.', pourquoi: `${pourquoiEgal(n, d, d * k)}.`,
      verifier: ([v]) => { const r = rep(n * k, d * k, { fraction: true }).check(v), x = MJ.U.lireNombre(v); return [r.ok && x.brut[1] === d ? { ok: false, msg: 'C’est la fraction de départ : écris celle de la deuxième planche.' } : r]; } }; },
    () => { const m = Math.random() < .5; return { consigne: 'Complète la propriété.', html: 'Une fraction ne change pas quand on multiplie ou qu’on {0} son numérateur et son dénominateur par un même nombre {1}.', trous: [mot(['divise'], { additionne: 'Ajouter le même nombre change la fraction !' }), mot(['non nul', 'différent de 0'])], etiquettes: m ? ['divise', 'additionne', 'non nul'] : ['additionne', 'non nul', 'divise'], pourquoi: `Par exemple ${F(18, 24)} = ${F('18 ÷ 6', '24 ÷ 6')} = ${F(3, 4)}.`, taille: 11 }; }
  ];

  /* ================= Partie V : comparer ================= */
  const S = ['<', '>', '='];
  const comp = (A, B, consigne) => ({ consigne, html: `${ecr(...A)} {0} ${ecr(...B)}`, trous: [signe(A, B)], etiquettes: S, pourquoi: `${pourquoiCompare(A, B)}.`, taille: 3 });
  const LISTES = [
    [10, [[7, 10], [3, 5], [1, 2]]], [12, [[5, 12], [1, 3], [1, 2]]], [6, [[5, 6], [2, 3], [1, 2]]], [8, [[3, 8], [1, 2], [1, 4]]], [10, [[13, 10], [1, 1], [4, 5]]], [6, [[7, 6], [2, 3], [1, 1]]], [8, [[7, 8], [3, 4], [1, 2]]]
  ];
  const P5 = [
    () => comp(...MJ.Pota.duel(0), 'Même dénominateur : complète avec <, > ou =.'),
    () => comp(...MJ.Pota.duel(1), 'Pense à 1 : complète avec <, > ou =.'),
    () => comp(...MJ.Pota.duel(2), 'Mets au même dénominateur, puis complète avec <, > ou =.'),
    () => { const d = rand(4, 11), A = [d + pick([-2, -1, 0, 1, 2]), d], B = [1, 1]; const x = compare(A, B); return { consigne: 'Compare à 1 : complète avec <, > ou =.', html: `${F(...A)} {0} 1`, trous: [signe(A, B)], etiquettes: S, pourquoi: `Le numérateur ${A[0]} est ${x < 0 ? 'plus petit que le' : x > 0 ? 'plus grand que le' : 'égal au'} dénominateur ${d}.`, taille: 3 }; },
    () => { const [D, L] = pick(LISTES), t = L.slice().sort(compare), m = shuffle(L);
      return { consigne: 'Range dans l’ordre croissant.', html: `${m.map(x => ecr(...x)).join(' &nbsp;;&nbsp; ')}<br>{0} &lt; {1} &lt; {2}`, trous: t.map(x => rep(...x)), aide: AIDE_F, pourquoi: `Avec le dénominateur ${D} : ${t.map(([n, d]) => F(n * D / d, D)).join(' &lt; ')}.`, taille: 4 }; },
    () => { const [A, B, t] = pick([[['Malik', 5, 8], ['Chloé', 3, 4], 'a lu', ['du livre']], [['Hugo', 5, 12], ['Lina', 1, 3], 'a mangé', ['d’une tarte']], [['Zoé', 2, 5], ['Yanis', 3, 10], 'a planté', ['de la parcelle']], [['Inès', 1, 2], ['Noé', 5, 8], 'a arrosé', ['du potager']]].map(([x, y, v, [q]]) => [x, y, [v, q]])), g = compare(A.slice(1), B.slice(1)) > 0 ? A : B;
      return { consigne: 'Qui en a fait le plus ?', html: `${A[0]} ${t[0]} ${F(A[1], A[2])} ${t[1]}, et ${B[0]} ${F(B[1], B[2])}.<br>C’est {0} qui en a fait le plus.`, trous: [mot([g[0]])], etiquettes: [A[0], B[0]], pourquoi: `${pourquoiCompare(A.slice(1), B.slice(1))}.`, taille: 7 }; },
    () => { const [d, D, n] = pick([[3, 12, 2], [4, 8, 3], [5, 10, 2], [2, 8, 1], [3, 6, 2]]), m = n * D / d + pick([-1, 1]); return { consigne: 'Compare en deux étapes.', html: `${F(n, d)} = ${F('{0}', D)} &nbsp; donc &nbsp; ${F(n, d)} {1} ${F(m, D)}`, trous: [rep(n * D / d, 1), signe([n, d], [m, D])], aide: 'Un entier, puis le signe < ou >.', touches: [{ texte: '<', ajoute: '<' }, { texte: '>', ajoute: '>' }], pourquoi: `${pourquoiCompare([n, d], [m, D])}.`, taille: 3 }; },
    () => { const d = rand(7, 11), n = rand(2, d - 3); return { consigne: 'Trouve l’entier qui convient.', html: `${F(n, d)} &lt; ${F('{0}', d)} &lt; ${F(n + 2, d)}`, trous: [rep(n + 1, 1)], aide: AIDE_E, pourquoi: `${n} &lt; ${n + 1} &lt; ${n + 2}.`, taille: 3 }; },
    () => { const [t, r] = pick([['Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand {0}.', 'numérateur'], ['Pour comparer deux fractions, on les écrit d’abord avec le même {0}.', 'dénominateur']]); return { consigne: 'Complète la propriété.', html: t, trous: [mot([r])], etiquettes: ['numérateur', 'dénominateur'], pourquoi: `Par exemple ${F(7, 9)} &lt; ${F(8, 9)}.`, taille: 12 }; }
  ];

  /* ================= Partie VI : calculer ================= */
  const calc = (html, n, d, pourquoi, o = {}) => ({ consigne: o.consigne || 'Calcule.', html: `${html} = {0}`, trous: [rep(n, d, o)], aide: 'Une fraction (3/4) ou un entier.', pourquoi });
  const P6 = [
    () => { const d = rand(5, 11), a = rand(1, d - 2), b = rand(1, d - a); return calc(`${F(a, d)} + ${F(b, d)}`, a + b, d, `On additionne les numérateurs : ${a} + ${b} = ${a + b}, et on garde le dénominateur ${d}.`, { msgs: { [`${a + b}/${2 * d}`]: 'On n’additionne pas les dénominateurs !' } }); },
    () => { const d = rand(5, 11), b = rand(1, 5), a = b + rand(1, d); return calc(`${F(a, d)} − ${F(b, d)}`, a - b, d, `${a} − ${b} = ${a - b}, et on garde le dénominateur ${d}${a - b === d ? ` : ${F(d, d)} = 1` : ''}.`); },
    () => { const d = rand(3, 10), a = rand(1, d - 1); return calc(`1 − ${F(a, d)}`, d - a, d, `1 = ${F(d, d)} et ${d} − ${a} = ${d - a}.`); },
    () => { const [a, b, x, y] = pick([[1, 2, 1, 4], [1, 3, 1, 6], [1, 2, 1, 8], [2, 5, 1, 10], [2, 5, 3, 10], [1, 4, 3, 8], [1, 2, 3, 8], [1, 3, 5, 6]]), k = y / b; return calc(`${F(a, b)} + ${F(x, y)}`, a * k + x, y, `${F(a, b)} = ${F(a * k, y)}, et ${a * k} + ${x} = ${a * k + x}.`, { consigne: 'Mets au même dénominateur, puis calcule.', msgs: { [`${a + x}/${b + y}`]: 'On n’additionne pas les dénominateurs !', [`${a + x}/${y}`]: `Transforme d’abord ${a}/${b} en ${y}<sup>es</sup>.` } }); },
    () => { const [a, b, x, y] = pick([[3, 4, 1, 8], [1, 2, 1, 4], [1, 2, 1, 6], [2, 3, 1, 6], [4, 5, 3, 10], [1, 2, 3, 10]]), k = y / b; return calc(`${F(a, b)} − ${F(x, y)}`, a * k - x, y, `${F(a, b)} = ${F(a * k, y)}, et ${a * k} − ${x} = ${a * k - x}.`, { consigne: 'Mets au même dénominateur, puis calcule.' }); },
    () => { const d = pick([5, 7, 9, 11, 13]), a = rand(2, 4), k = rand(2, 5); return calc(`${k} × ${F(a, d)}`, k * a, d, `On multiplie le numérateur : ${k} × ${a} = ${k * a}.`, { msgs: { [`${a}/${k * d}`]: 'On multiplie le numérateur, pas le dénominateur.' } }); },
    () => { const [a, b, k] = pick([[5, 4, 8], [7, 3, 6], [3, 4, 12], [3, 2, 4], [2, 5, 10]]); return calc(`${F(a, b)} × ${k}`, a * k, b, `${F(a * k, b)} = ${a * k / b}.`); },
    () => { const d = pick([3, 4, 5]), a = rand(1, d - 1); return calc(`2 − ${F(a, d)}`, 2 * d - a, d, `2 = ${F(2 * d, d)} et ${2 * d} − ${a} = ${2 * d - a}.`); },
    () => { const [a, b, d, t] = pick([[1, 2, 4, 'On verse 1/4 L de lait, puis encore 2/4 L.'], [2, 3, 8, 'On verse 2/8 L d’eau, puis encore 3/8 L.'], [3, 4, 10, 'On verse 3/10 L de sirop, puis encore 4/10 L.']]); return { consigne: 'La recette.', html: `${t.replace(/(\d+)\/(\d+)/g, (_, x, y) => F(x, y))}<br>Au total, il y a {0} L.`, trous: [rep(a + b, d, { msgs: { [`${a + b}/${2 * d}`]: 'On n’additionne pas les dénominateurs !' } })], aide: AIDE_F, pourquoi: `${F(a, d)} + ${F(b, d)} = ${F(a + b, d)}.` }; },
    () => { const [a, b, x, y, r, D] = pick([[1, 2, 1, 4, 1, 4], [1, 3, 1, 6, 3, 6], [2, 5, 1, 10, 5, 10], [1, 4, 3, 8, 3, 8]]); return { consigne: 'Que reste-t-il ?', html: `Dans la parcelle, ${F(a, b)} est en carottes et ${F(x, y)} en choux. Le reste est en salades.<br>Les salades occupent {0} de la parcelle.`.replace('est en carottes', a > 1 ? 'sont en carottes' : 'est en carottes'), trous: [rep(r, D, { msgs: { [`${D - r}/${D}`]: 'C’est la partie des carottes et des choux : il faut ce qui reste.' } })], aide: AIDE_F, pourquoi: `Carottes et choux : ${F(a * D / b, D)} + ${F(x * D / y, D)} = ${F(D - r, D)}. Il reste ${F(D, D)} − ${F(D - r, D)} = ${F(r, D)}.` }; }
  ];

  /* ================= Partie VII : fraction d'une quantité ================= */
  const qte = (a, b, n, u = '') => `${n} ÷ ${b} = ${dec(n / b)}${a > 1 ? ` et ${a} × ${dec(n / b)} = ${dec(a * n / b)}` : ''}${u}`;
  const P7 = [
    () => { const b = rand(2, 6), m = rand(2, 9), n = b * m; return { consigne: 'Calcule.', html: `${F(1, b)} de ${n} = {0}`, trous: [rep(m, 1)], aide: AIDE_E, pourquoi: `${n} ÷ ${b} = ${m}.`, taille: 4 }; },
    () => { const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [5, 8]]), m = rand(2, 7), n = b * m; return { consigne: 'Calcule.', html: `${F(a, b)} de ${n} = {0}`, trous: [rep(a * m, 1, { msgs: { [m]: `C’est seulement 1/${b} de ${n}. Il en faut ${a} fois plus.` } })], aide: AIDE_E, pourquoi: `${qte(a, b, n)}.`, taille: 4 }; },
    () => { const [a, b, n, q] = pick([[2, 3, 12, 'œufs'], [2, 3, 18, 'œufs'], [3, 4, 20, 'tomates'], [2, 5, 30, 'graines'], [3, 4, 28, 'plants']]); return { consigne: 'Au potager.', html: `Il y a ${n} ${q}. On en utilise les ${F(a, b)}.<br>On utilise {0} ${q}, et il en reste {1}.`, trous: [rep(a * n / b, 1), rep(n - a * n / b, 1)], aide: AIDE_E, pourquoi: `${qte(a, b, n)}. Reste : ${n} − ${a * n / b} = ${n - a * n / b}.`, taille: 4 }; },
    () => { const [a, b] = pick([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 6], [5, 6], [1, 10]]); return { consigne: 'Une fraction d’heure (1 h = 60 min).', html: `${F(a, b)} d’heure = {0} min`, trous: [rep(60 * a / b, 1)], aide: AIDE_E, pourquoi: `${qte(a, b, 60, ' min')}.`, taille: 4 }; },
    () => { const [a, b, n] = pick([[3, 4, 10], [1, 2, 15], [3, 2, 5], [1, 4, 10], [1, 2, 7]]); return { consigne: 'Le résultat n’est pas toujours un entier.', html: `${F(a, b)} de ${n} m = {0} m`, trous: [rep(a * n, b)], aide: AIDE_D, pourquoi: `${qte(a, b, n, ' m')}.` }; },
    () => { const a = rand(2, 9), c = rand(2, 6); return { consigne: 'Des centièmes.', html: `${F(a, 100)} × ${c * 100} = {0}`, trous: [rep(a * c, 1)], aide: AIDE_E, pourquoi: `${c * 100} ÷ 100 = ${c} et ${a} × ${c} = ${a * c}.`, taille: 4 }; },
    () => { const [a, b] = pick([[2, 3], [3, 4], [2, 5]]), m = rand(3, 8), n = b * m; return { consigne: 'Complète la méthode.', html: `${F(a, b)} de ${n} = (${n} ÷ {0}) × {1} = {2}`, trous: [rep(b, 1), rep(a, 1), rep(a * m, 1)], aide: AIDE_E, pourquoi: `On partage en ${b}, puis on prend ${a} parts.`, taille: 3 }; },
    () => { const [a, b, n, t] = pick([[3, 4, 28, 'Une classe compte 28 élèves. Les trois quarts mangent à la cantine.'], [1, 5, 35, 'Un club compte 35 élèves. Un cinquième jardine.'], [2, 5, 45, 'Zoé a 45 €. Elle en dépense les deux cinquièmes.'], [1, 3, 36, 'Zoé a 36 €. Elle en dépense le tiers.']]), e = /€/.test(t); return { consigne: 'Un petit problème.', html: `${t}<br>Cela fait {0} ${e ? '€' : 'élèves'}.`, trous: [rep(a * n / b, 1)], aide: AIDE_E, pourquoi: `${qte(a, b, n)}.`, taille: 4 }; },
    () => { const [n, f, L] = pick([[8, [3, 4], 'litres'], [12, [2, 3], 'litres'], [20, [3, 5], 'litres'], [10, [1, 2], 'litres']]); return { consigne: 'Le réservoir d’eau de pluie.', html: `Il contient ${n} ${L} quand il est plein. Il est rempli aux ${F(...f)}.`.replace('Il est rempli aux', f[0] > 1 ? 'Il est rempli aux' : 'Il est rempli à') + '<br>Il contient {0} litres.', trous: [rep(f[0] * n / f[1], 1)], aide: AIDE_E, pourquoi: `${qte(f[0], f[1], n, ' L')}.`, taille: 4 }; }
  ];

  C.exos = Object.fromEntries([P1, P2, P3, P4, P5, P6, P7].map((P, i) => [`p${i + 1}`, () => serie(P, 8)]));
  C.exosGens = { p1: P1, p2: P2, p3: P3, p4: P4, p5: P5, p6: P6, p7: P7 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape une fraction avec une barre (3/4), un entier ou un nombre à virgule.';
  C.touches = [{ texte: '/', ajoute: '/' }, { texte: ',', ajoute: ',' }];
})(window.MJ);
