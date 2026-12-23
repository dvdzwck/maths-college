/* Exercices (type A) du chapitre 3 de 5e « Calculer avec les nombres décimaux ».
   Un exercice par grande partie du cours (I. Priorités, II. Expressions, III. Distributivité, IV. Division décimale, V. Carrés et cubes).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées (voir MJ.Aero). Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { fr, euro, v, val, nature, detail, num, expr, parentheses, mot, rectangle } = MJ.Aero;
  const C = MJ.CONTENT['5e/ch03'];
  const tirer = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const r = x => Math.round(x * 1e9) / 1e9;

  const AIDE_N = 'Tape un nombre (virgule ou point).';
  const AIDE_E = 'Tape un calcul : * ou x pour ×, / pour ÷, et des parenthèses si besoin.';
  const NAT = ['somme', 'différence', 'produit', 'quotient'];

  /* ================= Partie I : vocabulaire et priorités ================= */
  const P1 = [
    () => { const a = rand(3, 15), b = rand(2, 6), c = rand(2, 6), e = `${a} + ${b} × ${c}`, g = `(${a} + ${b}) × ${c}`;
      return { consigne: 'Calcule. Attention aux priorités !', html: `${e} = {0}<br>${g} = {1}`, trous: [num(val(e), { [val(g)]: 'La multiplication est prioritaire sur l’addition.' }), num(val(g), { [val(e)]: 'Les parenthèses d’abord !' })], pourquoi: `${detail(e)} ${detail(g)}`, aide: AIDE_N }; },
    () => { const c = pick([2, 3, 4, 5]), q = rand(2, 6), d = rand(1, 5), a = rand(q + d + 5, 30), e = `${a} − ${c * q} ÷ ${c} + ${d}`;
      return { consigne: 'Calcule étape par étape.', html: `${e} = ${a} − {0} + ${d} = {1}`, trous: [num(q), num(a - q + d, { [a - q - d]: 'De gauche à droite : on soustrait d’abord, puis on ajoute.' })], pourquoi: detail(e), aide: AIDE_N }; },
    () => { const [a, b, c, d] = pick([[30, 18, 3, 2], [50, 20, 4, 3], [40, 12, 6, 5], [25, 16, 8, 4], [60, 24, 6, 5]]), e = `${a} − ${b} ÷ ${c} × ${d}`;
      return { consigne: 'Calcule étape par étape.', html: `${e}<br>= ${a} − {0} × ${d}<br>= ${a} − {1}<br>= {2}`, trous: [num(b / c, { [b / (c * d)]: 'Multiplications et divisions se font de gauche à droite.' }), num(b / c * d), num(a - b / c * d)], pourquoi: detail(e), aide: AIDE_N }; },
    () => { const c = rand(2, 5), b = c + rand(2, 6), a = b + c + rand(1, 8);
      return { consigne: 'Avec ou sans parenthèses ?', html: `${a} − ${b} − ${c} = {0}<br>${a} − (${b} − ${c}) = {1}`, trous: [num(a - b - c, { [a - b + c]: 'Sans parenthèses, on calcule de gauche à droite.' }), num(a - b + c, { [a - b - c]: 'Les parenthèses d’abord !' })], pourquoi: `${detail(`${a} − ${b} − ${c}`)} ${detail(`${a} − (${b} − ${c})`)}`, aide: AIDE_N }; },
    () => { const k = rand(2, 7), [a, b, c] = pick([[10, 2, 5], [12, 3, 4], [9, 1, 2], [5, 1.2, 0.8], [8, 2.5, 1.5], [10, 3.5, 0.5]]), e = `${k} × [${a} − (${fr(b)} + ${fr(c)})]`;
      return { consigne: 'Commence par les parenthèses les plus intérieures.', html: `${e} = {0}`, trous: [num(val(e))], pourquoi: detail(e), aide: AIDE_N }; },
    () => { const [a, b, c, d] = pick([[15, 3, 2, 4], [24, 4, 1, 4], [30, 6, 5, 3], [20, 2, 4, 5], [40, 5, 3, 4]]), n = a - b, m = c + d;
      return { consigne: 'Le trait de fraction joue le rôle de parenthèses.', html: `${frac(`${a} − ${b}`, `${c} + ${d}`)} = {0}`, trous: [num(n / m)], pourquoi: `(${a} − ${b}) ÷ (${c} + ${d}) = ${n} ÷ ${m} = ${fr(n / m)}.`, aide: AIDE_N }; },
    () => { const L = NAT.map(n => pick(C.triTous.filter(t => nature(t) === n))), T = shuffle(L).slice(0, 3);
      return { consigne: 'Somme, différence, produit ou quotient ? Cherche la dernière opération.', html: T.map((t, i) => `${t} : {${i}}`).join('<br>'), trous: T.map(t => mot(nature(t))), etiquettes: NAT, pourquoi: T.map(t => `${t} : ${nature(t)}`).join(' ; ') + '.' }; },
    () => { const [a, b] = pick([[12, 3.5], [8, 2.5], [10, 4.5]]), plus = Math.random() < .5, s = plus ? a + b : a - b;
      return { consigne: 'Complète avec le vocabulaire du cours.', html: `${a} ${plus ? '+' : '−'} ${fr(b)} = ${fr(s)}<br>${fr(s)} est la {0} de ${a} et ${fr(b)}.<br>${a} et ${fr(b)} sont les {1}.`, trous: [mot(plus ? 'somme' : 'différence'), mot('termes', 'terme')], etiquettes: shuffle(['somme', 'différence', 'termes', 'facteurs', 'produit']), pourquoi: `Une ${plus ? 'addition donne une somme' : 'soustraction donne une différence'} ; ses nombres sont des termes.` }; },
    () => { const [a, b] = pick([[12, 3.5], [4, 2.5], [6, 1.5]]);
      return { consigne: 'Complète avec le vocabulaire du cours.', html: `${a} × ${fr(b)} = ${fr(a * b)}<br>${fr(a * b)} est le {0} de ${a} et ${fr(b)}.<br>${a} et ${fr(b)} sont les {1}.`, trous: [mot('produit'), mot('facteurs', 'facteur')], etiquettes: shuffle(['produit', 'quotient', 'facteurs', 'termes', 'somme']), pourquoi: 'Une multiplication donne un produit ; ses nombres sont des facteurs.' }; },
    () => { const [a, b] = pick([[36, 4], [12, 3], [45, 9], [56, 8]]);
      return { consigne: 'Complète avec le vocabulaire du cours.', html: `${a} ÷ ${b} = ${a / b}<br>${a / b} est le {0}, ${a} est le {1} et ${b} est le {2}.`, trous: [mot('quotient'), mot('dividende'), mot('diviseur')], etiquettes: shuffle(['quotient', 'dividende', 'diviseur', 'facteur']), pourquoi: 'On divise le dividende par le diviseur : le résultat est le quotient.' }; },
    () => { const [base, rep] = pick([['3 + 5 × 2', '(3 + 5) × 2'], ['20 − 8 − 2', '20 − (8 − 2)'], ['6 × 4 − 1', '6 × (4 − 1)'], ['36 ÷ 6 ÷ 2', '36 ÷ (6 ÷ 2)'], ['2 + 4 × 5', '(2 + 4) × 5'], ['12 − 2 × 3', '(12 − 2) × 3']]);
      return { consigne: 'Les parenthèses magiques : recopie le calcul en ajoutant des parenthèses pour que l’égalité soit vraie.', html: `${base} = ${val(rep)}<br>{0} = ${val(rep)}`, trous: [parentheses(base, rep)], pourquoi: detail(rep), aide: AIDE_E, taille: 14 }; },
    () => { const p = pick([8.5, 9.5, 7.5]), q = pick([5, 6]), e = `2 × ${fr(p)} + 3 × ${q}`;
      return { consigne: 'Au guichet de la navette.', html: `2 billets adulte à ${euro(p)} et 3 billets enfant à ${q} € :<br>${e} = {0}`, trous: [num(val(e))], pourquoi: detail(e), aide: AIDE_N }; }
  ];

  /* ================= Partie II : traduire par une expression ================= */
  const phrase = (texte, e) => ({ consigne: 'Traduis la phrase par une seule expression, puis calcule.', html: `« ${texte} »<br>Expression : {0}<br>Résultat : {1}`, trous: [expr(e), num(val(e))], pourquoi: detail(e), aide: AIDE_E, taille: 16 });
  const probleme = (consigne, texte, e, unite) => ({ consigne, html: `<span class="av-enonce">${texte}</span><br>Calcul en une ligne : {0}<br>Résultat : {1}${unite ? ' ' + unite : ''}`, trous: [expr(e), num(val(e))], pourquoi: detail(e), aide: AIDE_E, taille: 18 });
  const programme = (n, lignes, e) => ({ consigne: 'Écris ce programme de calcul en une seule expression, puis calcule.', html: `« Choisir ${fr(n)} ; ${lignes.join(' ; ')}. »<br>Expression : {0}<br>Résultat : {1}`, trous: [expr(e), num(val(e))], pourquoi: detail(e), aide: AIDE_E, taille: 18 });
  const P2 = [
    () => { const a = rand(4, 10), b = pick([5, 10]), c = pick([1.2, 0.6, 1.4]); return phrase(`la somme de ${a} et du produit de ${b} par ${fr(c)}`, `${a} + ${b} × ${fr(c)}`); },
    () => { const k = rand(3, 8), [b, c] = pick([[2.5, 1.5], [3.5, 0.5], [1.2, 0.8], [4.5, 1.5]]); return phrase(`le produit de ${k} par la somme de ${fr(b)} et ${fr(c)}`, `${k} × (${fr(b)} + ${fr(c)})`); },
    () => { const c = rand(4, 9), q = rand(3, 8); return phrase(`la différence entre 100 et le quotient de ${c * q} par ${c}`, `100 − ${c * q} ÷ ${c}`); },
    () => { const [a, b, c] = pick([[13, 7, 4], [16, 9, 5], [21, 6, 3], [17, 13, 6]]); return phrase(`le quotient de la somme de ${a} et ${b} par ${c}`, `(${a} + ${b}) ÷ ${c}`); },
    () => { const [n, a, k, m] = pick([[4.5, 1.5, 3, 2], [2.5, 0.5, 4, 5], [6.5, 3.5, 2, 7], [1.2, 0.8, 6, 4]]); return programme(n, [`ajouter ${fr(a)}`, `multiplier par ${k}`, `soustraire ${m}`], `(${fr(n)} + ${fr(a)}) × ${k} − ${m}`); },
    () => { const [n, a, k, m] = pick([[7, 2.5, 4, 10], [8, 3.5, 2, 6], [6, 1.5, 4, 3], [10, 2.5, 2, 5]]); return programme(n, [`soustraire ${fr(a)}`, `multiplier par ${k}`, `ajouter ${m}`], `(${n} − ${fr(a)}) × ${k} + ${m}`); },
    () => { const [n, k, a, d] = pick([[5, 3, 5, 4], [4, 6, 6, 5], [7, 2, 4, 6], [8, 3, 6, 10]]); return programme(n, [`multiplier par ${k}`, `ajouter ${a}`, `diviser le résultat par ${d}`], `(${n} × ${k} + ${a}) ÷ ${d}`); },
    () => { const [n, p, c, b] = pick([[3, 2.4, 4.8, 20], [2, 3.5, 5, 20], [4, 1.5, 2.5, 10], [3, 2.2, 1.4, 10]]);
      return probleme('La monnaie à la boutique de l’aéroport.', `Léa achète ${n} magazines à ${euro(p)} et une bouteille d’eau à ${euro(c)}. Elle paie avec un billet de ${b} €. Combien lui rend-on ?`, `${b} − (${n} × ${fr(p)} + ${fr(c)})`, '€'); },
    () => { const [n, c, p] = pick([[20, 100, 7.5], [10, 80, 4.5], [20, 60, 9], [10, 120, 6.5]]);
      return probleme('La visite de l’aéroport.', `Une classe de ${n} élèves visite l’aéroport. Le car coûte ${c} € et l’entrée ${euro(p)} par élève. On partage la dépense totale entre les ${n} élèves. Combien paie chacun ?`, `(${c} + ${n} × ${fr(p)}) ÷ ${n}`, '€'); },
    () => { const [a, b, n] = pick([[12.5, 7.5, 4], [8.5, 1.5, 6], [15.5, 4.5, 3], [10.5, 9.5, 5]]);
      return probleme('Les bagages en soute.', `Chacun des ${n} passagers enregistre une valise de ${fr(a)} kg et un sac de ${fr(b)} kg. Quelle est la masse totale des bagages ?`, `${n} × (${fr(a)} + ${fr(b)})`, 'kg'); },
    () => { const [x, y, z] = pick([[6, 4, 3], [9, 5, 2], [8, 2, 5]]), L = shuffle([[`${x} + ${y} × ${z}`, `la somme de ${x} et du produit de ${y} par ${z}`], [`(${x} + ${y}) × ${z}`, `le produit de la somme de ${x} et ${y} par ${z}`], [`${x} × ${y} − ${z}`, `la différence entre le produit de ${x} par ${y} et ${z}`]]);
      const E = L.map(l => l[0]);
      return { consigne: 'Associe chaque phrase à son expression.', html: L.map(([, t], i) => `${t[0].toUpperCase() + t.slice(1)} :<br>{${i}}`).join('<br>'), trous: E.map(expr), etiquettes: shuffle(E), pourquoi: 'Le premier mot (somme, produit, différence) annonce la dernière opération à effectuer.', taille: 13 }; }
  ];

  /* ================= Partie III : distributivité ================= */
  const dev = (k, a, b, s) => {   // k × (a ± b), en développant
    const n = s === '+' ? r(a + b) : r(a - b), t = r(k * n);
    return { consigne: 'Développe pour calculer de tête.', html: `${fr(k)} × ${fr(n)} = ${fr(k)} × (${fr(a)} ${s} {0})<br>= {1} ${s} {2}<br>= {3}`, trous: [num(b), num(r(k * a)), num(r(k * b), { [b]: `N’oublie pas de multiplier aussi ${fr(b)} par ${fr(k)}.` }), num(t)],
      pourquoi: `${fr(k)} × ${fr(a)} ${s} ${fr(k)} × ${fr(b)} = ${fr(k * a)} ${s} ${fr(k * b)} = ${fr(t)}.`, aide: AIDE_N, taille: 6 };
  };
  const fact = (k, a, b, s) => {
    const n = s === '+' ? a + b : a - b, t = r(k * n);
    return { consigne: 'Factorise pour calculer de tête.', html: `${fr(k)} × ${a} ${s} ${fr(k)} × ${b}<br>= {0} × (${a} ${s} ${b})<br>= ${fr(k)} × {1}<br>= {2}`, trous: [num(k), num(n), num(t)], pourquoi: `Le facteur commun est ${fr(k)} : ${fr(k)} × ${n} = ${fr(t)}.`, aide: AIDE_N, taille: 6 };
  };
  const P3 = [
    () => dev(rand(3, 12), 100, pick([1, 2, 3]), '+'),
    () => dev(rand(3, 9), 100, pick([1, 2]), '−'),
    () => dev(rand(3, 9), 10, pick([0.1, 0.2]), '−'),
    () => dev(pick([4, 6, 8]), pick([2, 10]), pick([0.05, 0.5]), '+'),
    () => { const k = pick([4.7, 3.6, 5.2, 8.1]), a = pick([13, 27, 36, 45, 62]); return fact(k, a, 100 - a, '+'); },
    () => { const k = pick([3.6, 7.3, 2.8, 9.4]), a = pick([6, 7, 8]); return fact(k, a, 10 - a, '+'); },
    () => { const k = pick([1.2, 3.4, 2.7, 5.6]), b = rand(2, 7); return fact(k, 10 + b, b, '−'); },
    () => { const k = pick([3.2, 4.5, 6.8]); return { consigne: 'Un facteur 1 est caché !', html: `${fr(k)} × 11 − ${fr(k)}<br>= ${fr(k)} × (11 − {0})<br>= {1}`, trous: [num(1, { 0: `${fr(k)}, c’est ${fr(k)} × 1.`, [k]: `${fr(k)}, c’est ${fr(k)} × 1.` }), num(r(k * 10))], pourquoi: `${fr(k)} × 11 − ${fr(k)} × 1 = ${fr(k)} × 10 = ${fr(k * 10)}.`, aide: AIDE_N, taille: 6 }; },
    () => { const k = v('k'), a = v('a'), b = v('b'), dv = Math.random() < .5, G = `${k} × (${a} + ${b})`, D = `${k} × ${a} + ${k} × ${b}`;
      return { consigne: 'Développer ou factoriser ?', html: `De ${G} vers ${D}, on {0}.<br>De ${D} vers ${G}, on {1}.<br>Pour écrire ${dv ? '7 × 102 = 700 + 14' : '4 × 6 + 4 × 14 = 4 × 20'}, on {2}.`, trous: [mot('développe', 'développer'), mot('factorise', 'factoriser'), dv ? mot('développe', 'développer') : mot('factorise', 'factoriser')], etiquettes: ['développe', 'factorise'], pourquoi: 'Développer, c’est transformer un produit en somme ou en différence ; factoriser, c’est l’inverse.' }; },
    () => { const [k, a, b] = pick([[12.5, 18, 22], [2.5, 14, 6], [4.5, 7, 3], [1.5, 13, 7], [6.5, 4, 6]]), s = a + b;
      return { consigne: 'Le hangar est partagé en deux zones. Calcule son aire totale de la façon la plus rapide.', html: `<div class="av-fig">${rectangle({ k: `${fr(k)} m`, a: `${a} m`, b: `${b} m`, dansA: 'avions', dansB: 'atelier' })}</div>${fr(k)} × (${a} + {0}) = ${fr(k)} × {1} = {2} m²`, trous: [num(b), num(s), num(r(k * s))], pourquoi: `${fr(k)} × ${a} + ${fr(k)} × ${b} = ${fr(k)} × ${s} = ${fr(k * s)} m².`, aide: AIDE_N, taille: 6 }; },
    () => { const n = rand(3, 8), p = pick([5, 10, 20]);
      return { consigne: 'Le calcul mental du caissier.', html: `${n} articles à ${fr(p - 0.01)} € :<br>${n} × ${p} − ${n} × {0} = {1} − {2} = {3} €`, trous: [num(0.01, { 1: 'Un centime, c’est 0,01 €.', 0.1: 'Un centime, c’est 0,01 €.' }), num(n * p), num(r(n * 0.01)), num(r(n * (p - 0.01)))], pourquoi: `${n} × (${p} − 0,01) = ${n * p} − ${fr(n * 0.01)} = ${fr(n * (p - 0.01))} €.`, aide: AIDE_N, taille: 6 }; }
  ];

  /* ================= Partie IV : diviser par un nombre décimal ================= */
  const division = (d, q, p) => {   // (d × q) ÷ d, avec d entier divisé par p (10 ou 100)
    const D = r(d * q / p), e = d / p;
    return { consigne: 'Transforme pour que le diviseur soit un entier, puis calcule.', html: `${fr(D)} ÷ ${fr(e)} = {0} ÷ ${d} = {1}`, trous: [num(r(d * q), { [D]: `Le diviseur a été multiplié par ${p} : fais pareil avec le dividende.`, ...(p === 100 ? { [r(D * 10)]: 'Le diviseur a été multiplié par 100, pas par 10.' } : {}) }), num(q)],
      pourquoi: `On multiplie les deux nombres par ${p} : ${fr(d * q)} ÷ ${d} = ${fr(q)}.`, aide: AIDE_N, taille: 6 };
  };
  const contexte = (consigne, texte, A, B, unite) => ({ consigne, html: `<span class="av-enonce">${texte}</span><br>${fr(A)} ÷ ${fr(B)} = {0} ${unite}`, trous: [num(r(A / B), { [r(A * B)]: 'Tu as multiplié : ici, on cherche combien de fois le petit nombre est contenu dans le grand.' })], pourquoi: `On multiplie les deux nombres par un même nombre : ${fr(A)} ÷ ${fr(B)} = ${B * 10 % 1 ? `${fr(A * 100)} ÷ ${fr(B * 100)}` : `${fr(A * 10)} ÷ ${fr(B * 10)}`} = ${fr(A / B)}.`, aide: AIDE_N, taille: 6 });
  const P4 = [
    () => division(rand(2, 9), rand(2, 9), 10),
    () => division(12, rand(2, 9), 10),
    () => division(rand(2, 9), rand(2, 9), 100),
    () => division(25, rand(2, 8), pick([10, 100])),
    () => { const a = rand(3, 12); return { consigne: 'Calcule.', html: `${a} ÷ 0,1 = {0}<br>${a} ÷ 0,5 = {1}`, trous: [num(a * 10, { [a / 10]: 'Diviser par 0,1 agrandit le nombre.' }), num(a * 2, { [a / 2]: 'Diviser par 0,5, ce n’est pas prendre la moitié.' })], pourquoi: `${a * 10} ÷ 1 = ${a * 10} et ${a * 10} ÷ 5 = ${a * 2}.`, aide: AIDE_N }; },
    () => ({ consigne: 'Complète la propriété du cours.', html: 'Un quotient ne change pas si l’on {0} le dividende et le diviseur par un {1} nombre.<br>On cherche à rendre le {2} entier.', trous: [mot('multiplie'), mot('même'), mot('diviseur')], etiquettes: shuffle(['multiplie', 'additionne', 'même', 'autre', 'diviseur', 'dividende']), pourquoi: 'Par exemple, 6 ÷ 0,75 = 600 ÷ 75 : les deux nombres ont été multipliés par 100.' }),
    () => { const L = shuffle([['6 ÷ 0,5', 1], ['8 ÷ 1,6', 0], ['12 ÷ 0,3', 1], ['9 ÷ 1,5', 0], ['4 ÷ 0,8', 1], ['10 ÷ 2,5', 0]]).slice(0, 3); return { consigne: 'Sans calculer : le résultat est-il plus grand ou plus petit que le premier nombre ?', html: L.map(([e], i) => `${e} est {${i}} que ${e.split(' ')[0]}`).join('<br>'), trous: L.map(([, g]) => mot(g ? 'plus grand' : 'plus petit')), etiquettes: ['plus grand', 'plus petit'], pourquoi: 'Diviser par un nombre plus petit que 1 agrandit ; diviser par un nombre plus grand que 1 réduit.' }; },
    () => { const [A, B] = pick([[6, 0.75], [3, 0.5], [3, 0.25], [4.5, 0.5], [6, 1.5]]); return contexte('Le chariot des boissons.', `L’hôtesse a ${fr(A)} L de jus. Combien de bouteilles de ${fr(B)} L peut-elle remplir ?`, A, B, 'bouteilles'); },
    () => { const p = pick([0.2, 0.5]), s = rand(2, 6); return contexte('Le distributeur de bonbons.', `Combien de pièces de ${euro(p)} faut-il pour payer ${s} € ?`, s, p, 'pièces'); },
    () => { const [A, B] = pick([[3.6, 0.9], [4.5, 0.9], [2.4, 0.4], [5.6, 0.8], [6.3, 0.7]]); return contexte('Le ruban de balisage.', `Un ruban de ${fr(A)} m est coupé en morceaux de ${fr(B)} m. Combien de morceaux obtient-on ?`, A, B, 'morceaux'); },
    () => { const d = rand(3, 9), q = rand(3, 9), T = [`${d * q} ÷ ${d}`, `${fr(d * q * 10)} ÷ ${d * 10}`], F = [`${fr(r(d * q / 10))} ÷ ${d}`, `${d * q} ÷ ${d * 10}`];
      return { consigne: `Quels sont les deux quotients égaux à ${fr(r(d * q / 10))} ÷ ${fr(d / 10)} ?`, html: `${fr(r(d * q / 10))} ÷ ${fr(d / 10)} = {0} = {1}`, trous: T.map(expr), etiquettes: shuffle([...T, ...F]), pourquoi: 'On a multiplié les deux nombres par 10, puis par 100.', taille: 11,
        verifier: vals => { const n = s => MJ.Aero.ecr(MJ.Aero.lire(s) || { t: 'num', v: 0 }); return vals.map((s, i) => { const bon = T.some(t => n(t) === n(s)), double = i === 1 && n(vals[0]) === n(vals[1]); return { ok: bon && !double, msg: double ? 'Il faut deux quotients différents.' : 'Les deux nombres doivent être multipliés par le même nombre.' }; }); } }; }
  ];

  /* ================= Partie V : carrés et cubes ================= */
  const P5 = [
    () => { const [a, b] = shuffle([4, 5, 6, 7, 8, 9, 11, 12]); return { consigne: 'Calcule.', html: `${a}² = {0}<br>${b}² = {1}`, trous: [a, b].map(n => num(n * n, { [2 * n]: `${n}² n’est pas ${n} × 2, c’est ${n} × ${n}.` })), pourquoi: `${a} × ${a} = ${a * a} et ${b} × ${b} = ${b * b}.`, aide: AIDE_N }; },
    () => { const [a, b] = shuffle([2, 3, 4, 5, 10]); return { consigne: 'Calcule.', html: `${a}³ = {0}<br>${b}³ = {1}`, trous: [a, b].map(n => num(n ** 3, { [3 * n]: `${n}³ n’est pas ${n} × 3, c’est ${n} × ${n} × ${n}.` })), pourquoi: [a, b].map(n => `${n} × ${n} × ${n} = ${fr(n ** 3)}`).join(' et ') + '.', aide: AIDE_N }; },
    () => { const n = pick([2, 3, 4, 5, 6, 7, 8, 9]), x = n / 10, y = r(x * x); return { consigne: 'Attention à la virgule.', html: `${fr(x)}² = {0}`, trous: [num(y, { [r(y * 10)]: `Un dixième de dixième est un centième : ${fr(x)} × ${fr(x)} a deux chiffres après la virgule.`, [r(2 * x)]: 'Au carré ne veut pas dire « fois 2 ».' })], pourquoi: `${fr(x)} × ${fr(x)} = ${fr(y)}.`, aide: AIDE_N }; },
    () => { const [a, n] = pick([[3, 4], [2, 5], [5, 2], [2, 3], [4, 3], [3, 2], [2, 6]]), e = `${a} × ${n}²`, g = `(${a} × ${n})²`; return { consigne: 'Les puissances sont prioritaires sur les multiplications.', html: `${e} = {0}<br>${g} = {1}`, trous: [num(val(e), { [val(g)]: `Seul ${n} est au carré.` }), num(val(g), { [val(e)]: 'Les parenthèses d’abord !' })], pourquoi: `${detail(e)} ${detail(g)}`, aide: AIDE_N }; },
    () => { const e = pick(['2³ + 1', '10 − 3²', '7² − 4²', '5² + 5', '6² − 6', '3² + 4²', '20 − 4²', '2³ × 5', '10² − 1']); return { consigne: 'Calcule. Le carré ou le cube d’abord !', html: `${e} = {0}`, trous: [num(val(e))], pourquoi: detail(e), aide: AIDE_N }; },
    () => { const [a, b] = shuffle([6, 7, 8, 9, 10, 11, 12]); return { consigne: 'Retrouve le nombre caché.', html: `{0}² = ${a * a}<br>{1}² = ${b * b}`, trous: [num(a, { [a * a / 2]: 'Cherche le nombre qui, multiplié par lui-même, donne ce résultat.' }), num(b, { [b * b / 2]: 'Cherche le nombre qui, multiplié par lui-même, donne ce résultat.' })], pourquoi: `${a} × ${a} = ${a * a} et ${b} × ${b} = ${b * b}.`, aide: AIDE_N }; },
    () => { const n = pick([2, 3, 4, 5, 10]); return { consigne: 'Retrouve le nombre caché.', html: `{0}³ = ${fr(n ** 3)}`, trous: [num(n)], pourquoi: `${n} × ${n} × ${n} = ${fr(n ** 3)}.`, aide: AIDE_N }; },
    () => { const L = shuffle([['5 × 5', '5²'], ['5 × 5 × 5', '5³'], ['5 + 5', '10'], ['5 × 3', '15']]).slice(0, 3); return { consigne: 'Associe chaque calcul à son écriture.', html: L.map(([e], i) => `${e} = {${i}}`).join('<br>'), trous: L.map(([, t]) => mot2(t)), etiquettes: shuffle(['5²', '5³', '10', '15']), pourquoi: '5² est un produit de deux facteurs égaux à 5, 5³ un produit de trois facteurs égaux à 5.' }; },
    () => ({ consigne: 'Complète les définitions.', html: '6² se lit « 6 au {0} » : c’est l’{1} d’un carré de côté 6.<br>6³ se lit « 6 au {2} » : c’est le {3} d’un cube d’arête 6.', trous: [mot('carré'), mot('aire'), mot('cube'), mot('volume')], etiquettes: shuffle(['carré', 'cube', 'aire', 'volume', 'périmètre']), pourquoi: '6² = 6 × 6 et 6³ = 6 × 6 × 6.' }),
    () => { const n = rand(4, 9); return { consigne: 'Le parking carré.', html: `Un parking carré a ${n} rangées de ${n} places.<br>Il contient ${n}² = {0} places.`, trous: [num(n * n, { [4 * n]: 'C’est le périmètre ! On cherche le nombre de places.', [2 * n]: `${n}² = ${n} × ${n}.` })], pourquoi: `${n} × ${n} = ${n * n}.`, aide: AIDE_N }; },
    () => { const n = pick([3, 4, 5, 10]); return { consigne: 'Le conteneur cubique.', html: `Un conteneur contient ${n} couches de ${n} × ${n} colis.<br>Il contient ${n}³ = {0} colis.`, trous: [num(n ** 3, { [3 * n]: `${n}³ = ${n} × ${n} × ${n}.`, [n * n]: 'C’est une seule couche !' })], pourquoi: `${n} × ${n} × ${n} = ${fr(n ** 3)}.`, aide: AIDE_N }; }
  ];
  /* Écriture choisie parmi des étiquettes : 5² (ou 5^2) ; on compare l'écriture, puis on accepte le résultat */
  function mot2(t) { const t2 = MJ.Aero.lire(t); return { rep: t, check: s => { const n = MJ.Aero.lire(s); return { ok: !!n && (n.t === t2.t || n.t === 'num') && MJ.Aero.eg(MJ.Aero.valeur(n), MJ.Aero.valeur(t2)) }; } }; }

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 7), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8), p5: () => tirer(P5, 8) };
  C.exosTous = { p1: P1, p2: P2, p3: P3, p4: P4, p5: P5 };   // toutes les questions, pour les vérifications
  C.aideSaisie = AIDE_N;
})(window.MJ);
