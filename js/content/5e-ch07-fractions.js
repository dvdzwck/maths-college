/* Contenu mathématique du chapitre 7 de 5e « Utiliser les fractions ».
   Tiré du cours : fraction-quotient, écritures décimales usuelles, fractions égales,
   simplification, comparaison à 1, fraction d'une quantité.
   Chaque jeu demande ses données à ce fichier : pour un autre chapitre,
   il suffit d'écrire un fichier du même modèle. */
(function (MJ) {
  const { frac, dec, disque, rand, pick, shuffle, reduce } = MJ.U;
  const F = (n, d) => frac(n, d);
  const key = (n, d) => { const [a, b] = reduce(n, d); return a + '/' + b; };

  /* Fractions usuelles du cours (encadré « À retenir ») et quelques autres */
  const USUELLES = [[1, 2], [1, 4], [3, 4], [3, 2], [5, 2], [1, 5], [1, 10], [7, 2], [9, 4], [3, 5], [2, 5], [6, 5], [7, 4], [4, 5]];

  const C = {};

  /* ---------- Tri : fractions à ranger (<1, =1, >1) ---------- */
  C.triItems = function (count = 12) {
    const items = [];
    const nEq = rand(2, 3), nGt = rand(3, 5), nLt = count - nEq - nGt;
    const seen = new Set();
    const add = (n, d, cat) => { const s = n + '/' + d; if (seen.has(s)) return false; seen.add(s); items.push({ html: F(n, d), cat, n, d }); return true; };
    while (items.filter(i => i.cat === 'eq').length < nEq) { const d = rand(2, 25); add(d, d, 'eq'); }
    while (items.filter(i => i.cat === 'lt').length < nLt) { const d = rand(3, 20); add(rand(1, d - 1), d, 'lt'); }
    while (items.filter(i => i.cat === 'gt').length < nGt) { const d = rand(2, 15); add(rand(d + 1, 2 * d + 6), d, 'gt'); }
    return shuffle(items);
  };
  C.triCategories = [
    { id: 'lt', label: '< 1', hint: 'numérateur plus petit' },
    { id: 'eq', label: '= 1', hint: 'numérateur = dénominateur' },
    { id: 'gt', label: '> 1', hint: 'numérateur plus grand' }
  ];
  C.triExplain = it => it.cat === 'eq'
    ? `${it.n} = ${it.d} : la fraction est égale à 1.`
    : it.cat === 'lt' ? `${it.n} &lt; ${it.d} : la fraction est plus petite que 1.` : `${it.n} &gt; ${it.d} : la fraction est plus grande que 1.`;

  /* ---------- Canon à bulles : questions à choix ---------- */
  // Une réponse = { html, v } où v sert à détecter les doublons.
  const num = x => ({ html: dec(x), v: 'n' + Math.round(x * 1e6) });
  const fr = (n, d) => ({ html: F(n, d), v: 'f' + n + '/' + d, n, d });

  const GEN = [
    // Fraction d'une quantité : les a/b de Q
    function quantite() {
      const b = pick([2, 3, 4, 5, 6, 8, 10]), a = rand(1, b - 1), m = rand(2, 12), Q = b * m;
      return {
        q: `Les ${F(a, b)} de ${Q}`,
        good: num(a * m),
        bad: [num(m), num(Q * a), num(a * m + b), num(Q - a), num(a * m + m)],
        why: `(${Q} ÷ ${b}) × ${a} = ${m} × ${a} = ${a * m}`
      };
    },
    // Fraction égale : a/b = ?/(b×k)
    function egale() {
      let [a, b] = [rand(1, 9), rand(2, 9)]; [a, b] = reduce(a, b); if (b === 1) b = 7;
      const k = rand(2, 6);
      return {
        q: `${F(a, b)} = ${F('?', b * k)}`,
        good: num(a * k),
        bad: [num(a + b * k - b), num(a * k + 1), num(a * k - 1), num(b * k - a), num(a + k)],
        why: `${b} × ${k} = ${b * k}, donc ${a} × ${k} = ${a * k}`
      };
    },
    // Écriture décimale d'une fraction usuelle
    function decimale() {
      const [n, d] = pick(USUELLES);
      const wrong = [num(Number(`${n}.${d}`)), num(d / n), num(n / d + 0.5), num(n / d * 10), num(Math.max(0.05, n / d - 0.25))];
      return { q: `${F(n, d)} = ?`, good: num(n / d), bad: wrong, why: `${n} ÷ ${d} = ${dec(n / d)}` };
    },
    // Simplifier jusqu'à la fraction irréductible
    function simplifier() {
      let a, b; do { a = rand(1, 7); b = rand(2, 9); } while (a === b || reduce(a, b)[1] !== b || reduce(a, b)[0] !== a);
      const k = pick([2, 3, 4, 5, 6, 7, 9, 10]);
      return {
        q: `Simplifie ${F(a * k, b * k)}`,
        good: fr(a, b),
        bad: [fr(b, a), fr(a + 1, b), fr(a, b + 1), fr(a * k, b), fr(Math.max(1, a - 1), b)],
        why: `${a * k} = ${a} × ${k} et ${b * k} = ${b} × ${k}`
      };
    },
    // Quotient : b × … = a
    function quotient() {
      let a, b; do { a = rand(2, 11); b = rand(2, 9); } while (a % b === 0 || reduce(a, b)[1] !== b);
      return {
        q: `${b} × … = ${a}`,
        good: fr(a, b),
        bad: [fr(b, a), num(a - b), fr(a, b + 1), fr(a + 1, b), num(a * b)],
        why: `Le nombre qui, multiplié par ${b}, donne ${a}, c'est ${F(a, b)}.`
      };
    }
  ];

  /* Renvoie { q, choices:[{html, good}], why } avec 1 bonne réponse et 3 fausses */
  C.bubbleQuestion = function () {
    const g = pick(GEN)();
    const seen = new Set([g.good.v]);
    const bad = [];
    for (const x of shuffle(g.bad)) {
      if (seen.has(x.v) || x.html.includes('-') || x.html === '0') continue;
      if (x.d === 1 || (x.n != null && x.n === x.d)) continue;          // pas de 7/1 ni de 7/7
      if (/,\d{3}/.test(x.html)) continue;                              // pas de 1,666667
      seen.add(x.v); bad.push(x);
      if (bad.length === 3) break;
    }
    // Si les pièges prévus ne suffisent pas, on complète avec des valeurs voisines
    for (let k = 1; bad.length < 3 && k < 10; k++) {
      const x = g.good.n != null ? fr(g.good.n + k, g.good.d + (k % 2)) : num(Number(g.good.v.slice(1)) / 1e6 + k);
      if (seen.has(x.v) || (x.n != null && x.n === x.d)) continue;
      seen.add(x.v); bad.push(x);
    }
    return { q: g.q, why: g.why, choices: shuffle([{ ...g.good, good: true }, ...bad.map(b => ({ ...b, good: false }))]) };
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch07'] = C;
})(window.MJ);
