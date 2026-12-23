/* Contenu du chapitre 3 de 6e « Notion de multiple et de diviseur » (univers « Le Royaume des dragons partageurs »).
   Ce fichier contient :
   - MJ.Mult : outils du chapitre (divisions euclidiennes, critères par 2, 5 et 10 expliqués, tirages des mini-jeux, compteur + / −) ;
   - le jeu de tri et les questions du jeu de bulles.
   Les diviseurs, la lecture des listes et des entiers viennent de MJ.Arith (js/content/3e-ch01-arith.js, chargé avant).
   Source : la leçon de David « [cours]Notion de multiple et de diviseur », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 6e, chapitre 3). Les calculs restent dans les tables, faisables de tête. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const { diviseurs, ppcm, pgcd, fmt } = MJ.Arith;

  /* ================= Outils ================= */
  /* « 47 = 6 × 7 + 5 » ; sans « + 0 » quand le partage tombe juste */
  const egalite = (n, d) => `${fmt(n)} = ${d} × ${Math.floor(n / d)}${n % d ? ` + ${n % d}` : ''}`;
  /* Pourquoi n est (ou n'est pas) divisible par d : le critère de la leçon pour 2, 5 et 10, sinon la division */
  function critere(n, d) {
    const u = n % 10, oui = n % d === 0;
    if (d === 2) return `Le chiffre des unités de ${fmt(n)} est ${u} : ${oui ? 'le nombre est pair' : 'le nombre est impair'}.`;
    if (d === 5) return `Le chiffre des unités de ${fmt(n)} est ${u}${oui ? '' : ' : ce n’est ni 0 ni 5'}.`;
    if (d === 10) return `Le chiffre des unités de ${fmt(n)} est ${u}${oui ? '' : ' : ce n’est pas 0'}.`;
    return oui ? `${egalite(n, d)}.` : `${egalite(n, d)} : le reste n’est pas nul.`;
  }
  const paires = n => diviseurs(n).filter(k => k * k <= n).map(k => [k, n / k]);
  const communs = (a, b) => diviseurs(pgcd(a, b));
  const multiples = (k, nb, de = 1) => Array.from({ length: nb }, (_, i) => k * (de + i));
  const division = (dMin = 4, dMax = 9, qMin = 4, qMax = 10) => { const d = rand(dMin, dMax), q = rand(qMin, qMax), r = rand(1, d - 1); return { d, q, r, n: d * q + r }; };

  /* ---------- Le sentier : une grille de pierres, un seul chemin de multiples de k, de la rive gauche à la rive droite ---------- */
  const LIG = 4, COL = 5;
  function sentier(k) {
    for (;;) {
      const chemin = []; let l = rand(0, LIG - 1);
      for (let c = 0; c < COL; c++) {
        chemin.push([l, c]);
        if (c > 0 && c < COL - 1 && Math.random() < .55) { const m = l + pick([-1, 1]); if (m >= 0 && m < LIG) { l = m; chemin.push([l, c]); } }
      }
      if (chemin.length < 6 || chemin.length > 8) continue;
      const bons = shuffle(multiples(k, k < 5 ? 14 : 9, 2)), pris = new Set(bons);
      const g = Array.from({ length: LIG }, () => Array(COL).fill(0));
      chemin.forEach(([a, b], i) => { g[a][b] = bons[i]; });
      for (let a = 0; a < LIG; a++) for (let b = 0; b < COL; b++) if (!g[a][b]) {
        let x; do { x = k * rand(2, k < 5 ? 24 : 12) + pick([-2, -1, 1, 2, 3]); } while (x % k === 0 || pris.has(x) || x < 2);
        pris.add(x); g[a][b] = x;
      }
      return { k, grille: g, chemin };
    }
  }

  /* ---------- La forge : trois chiffres à ranger pour respecter la commande ---------- */
  const COMMANDES = {
    1: [2, 5, 10].map(d => ({ t: `un nombre <strong>divisible par ${d}</strong>`, ok: n => n % d === 0, d: [d] })),
    2: [{ t: 'un nombre <strong>divisible par 5</strong> mais <strong>pas par 2</strong>', ok: n => n % 10 === 5, d: [5, 2] }, { t: 'un nombre <strong>divisible par 2</strong> mais <strong>pas par 5</strong>', ok: n => n % 2 === 0 && n % 5 !== 0, d: [2, 5] }, { t: 'un nombre <strong>divisible par 2 et par 5</strong>', ok: n => n % 10 === 0, d: [2, 5] }],
    3: [2, 5].flatMap(d => [{ t: `<strong>le plus grand</strong> nombre divisible par ${d}`, ok: n => n % d === 0, d: [d], ext: 1 }, { t: `<strong>le plus petit</strong> nombre divisible par ${d}`, ok: n => n % d === 0, d: [d], ext: -1 }])
  };
  function commande(niveau) {
    for (;;) {
      const c = pick(COMMANDES[niveau]), ch = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), [x, y, z] = ch;
      const tous = [[x, y, z], [x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]].filter(p => p[0]).map(p => p[0] * 100 + p[1] * 10 + p[2]);
      const bons = tous.filter(c.ok).sort((a, b) => b - a);
      if (!bons.length || bons.length === tous.length) continue;
      if (!c.ext) return { ...c, ch, bons, valides: bons };
      /* « le plus grand » n'a d'intérêt que si ranger simplement les chiffres ne suffit pas */
      const cible = c.ext > 0 ? bons[0] : bons[bons.length - 1];
      if (bons.length < 2 || cible === (c.ext > 0 ? Math.max(...tous) : Math.min(...tous))) continue;
      return { ...c, ch, bons: [cible], valides: bons };
    }
  }

  /* Compteur + / − : { el, val(), mettre(x), figer() } */
  function compteur({ min = 0, max = 20, val = min, nom = '', change = () => {} }) {
    let v = val;
    const out = h('output', { class: 'dg-cpt-val', 'aria-live': 'polite' }, String(v));
    const b = (t, d, l) => h('button', { type: 'button', class: 'dg-cpt-btn', 'aria-label': l, onclick: () => mettre(v + d) }, t);
    const moins = b('−', -1, `Un de moins (${nom})`), plus = b('+', 1, `Un de plus (${nom})`);
    function mettre(x) { v = Math.max(min, Math.min(max, x)); out.textContent = v; moins.disabled = v <= min; plus.disabled = v >= max; change(v); }
    moins.disabled = v <= min;
    return { el: h('div', { class: 'dg-cpt', role: 'group', 'aria-label': nom }, moins, out, plus), val: () => v, mettre, figer() { moins.disabled = plus.disabled = true; } };
  }

  MJ.Mult = { egalite, critere, paires, communs, multiples, division, sentier, commande, compteur, LIG, COL };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : les œufs dans les nids, d'après le chiffre des unités ---------- */
  C.triCategories = [
    { id: 'deux', label: 'Par 2 seulement', hint: 'pair, mais pas par 5' },
    { id: 'cinq', label: 'Par 5 seulement', hint: 'pas par 2' },
    { id: 'dix', label: 'Par 2, 5 et 10', hint: 'les trois à la fois' },
    { id: 'non', label: 'Ni 2, ni 5', hint: 'ni par 10' }
  ];
  const catDe = n => (n % 10 === 0 ? 'dix' : n % 2 === 0 ? 'deux' : n % 5 === 0 ? 'cinq' : 'non');
  C.triItems = function (count = 12) {
    const par = { deux: new Set(), cinq: new Set(), dix: new Set(), non: new Set() }, q = count / 4;
    while (Object.values(par).some(s => s.size < q)) {
      const n = pick([() => rand(12, 99), () => rand(100, 999), () => rand(1000, 9999)])(), s = par[catDe(n)];
      if (s.size < q) s.add(n);
    }
    return shuffle(Object.entries(par).flatMap(([cat, s]) => [...s].map(n => ({ cat, html: `<span class="dg-oeuf-num">${fmt(n)}</span>`, n }))));
  };
  C.triExplain = it => `Le chiffre des unités de ${fmt(it.n)} est ${it.n % 10} : ${{ dix: 'divisible par 10, donc aussi par 2 et par 5', deux: 'nombre pair, divisible par 2 mais pas par 5', cinq: 'divisible par 5, mais impair, donc pas par 2', non: 'ni divisible par 2, ni par 5' }[it.cat]}.`;
  C.triTextes = {
    titre: 'Tous les œufs sont au chaud !', parfait: 'Aucune erreur : les bébés dragons te disent merci !', reste: 'Œufs', unite: 'œuf',
    consigne: 'Regarde le chiffre des unités de chaque œuf, puis glisse-le dans le bon nid.',
    choisir: 'Choisis maintenant un nid.', rate: 'Pas ce nid !', nomCible: 'Nid'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="dg-bul">${s}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f)) && !(f < 0)) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const { d, q, r, n } = division(3, 9, 3, 9); return { q: `Le reste de ${n} ÷ ${d} ?`, why: `${n} = ${d} × ${q} + ${r}.`, choices: choix(r, [r + 1, r + d, r - 1, r + 2]) }; },
    () => { const { d, q, r, n } = division(3, 9, 3, 9); return { q: `Le quotient de ${n} ÷ ${d} ?<br><small>(division euclidienne)</small>`, why: `${n} = ${d} × ${q} + ${r}.`, choices: choix(q, [q + 1, q - 1, q + 2, q + 3]) }; },
    () => { const { d, q, r, n } = division(3, 9, 3, 9); return { q: `${n} = ${d} × ${q} + … ?`, why: `${d} × ${q} = ${d * q} et ${n} − ${d * q} = ${r}.`, choices: choix(r, [r + 1, r + 2, r - 1, r + 3]) }; },
    () => { const d = rand(4, 9); return { q: `On divise par ${d}.<br><small>Quel reste est impossible ?</small>`, why: `Le reste est toujours strictement inférieur à ${d}.`, choices: choix(d + rand(0, 2), [0, 1, d - 1, d - 2]) }; },
    () => { const k = rand(3, 9), m = k * rand(3, 9); return { q: `Un multiple de ${k} ?`, why: `${m} = ${k} × ${m / k}.`, choices: choix(m, [m + 1, m - 1, m + 2, m - 2].filter(x => x % k)) }; },
    () => { const n = pick([18, 24, 30, 20, 28, 42, 45]); return { q: `Un diviseur de ${n} ?`, why: `Les diviseurs de ${n} : ${diviseurs(n).join(' ; ')}.`, choices: choix(pick(diviseurs(n).filter(x => x > 1 && x < n)), [4, 7, 8, 11, 13, 16, 25, 2 * n, 3 * n].filter(x => n % x)) }; },
    () => { const x = rand(3, 9), y = rand(3, 9), n = x * y; return { q: `${n} = ${x} × ${y}<br><small>donc ${n} est un … de ${x}</small>`, why: 'Le résultat de la multiplication est le multiple.', choices: choix('multiple', ['diviseur', 'reste', 'quotient']) }; },
    () => { const x = rand(3, 9), y = rand(3, 9), n = x * y; return { q: `${n} = ${x} × ${y}<br><small>donc ${x} est un … de ${n}</small>`, why: `${x} divise ${n} : le reste est nul.`, choices: choix('diviseur', ['multiple', 'reste', 'dividende']) }; },
    () => { const u = pick([2, 4, 6, 8]), n = 10 * rand(10, 90) + u; return { q: 'Divisible par 2 ?', why: critere(n, 2), choices: choix(n, [1, 3, 5, 7, 9].map(x => 10 * rand(10, 90) + x)) }; },
    () => { const n = 10 * rand(10, 90) + pick([0, 5]); return { q: 'Divisible par 5 ?', why: critere(n, 5), choices: choix(n, [1, 2, 4, 6, 7, 8].map(x => 10 * rand(10, 90) + x).concat(500 + pick([1, 2, 3, 4]))) }; },
    () => { const n = 10 * rand(10, 90); return { q: 'Divisible par 10 ?', why: critere(n, 10), choices: choix(n, [5, 1, 2, 8].map(x => 10 * rand(10, 90) + x).concat(100 + rand(1, 9))) }; },
    () => { const [x, y] = pick([[2, 3], [2, 5], [3, 5], [3, 4], [4, 6], [6, 8], [4, 10], [6, 9]]), m = ppcm(x, y); return { q: `Un multiple commun<br>à ${x} et ${y} ?`, why: `${m} = ${x} × ${m / x} et ${m} = ${y} × ${m / y}.`, choices: choix(m, [m + x, m + y, m - x, m - y, m + 1].filter(z => z > 0 && (z % x || z % y))) }; },
    () => { const [x, y] = pick([[12, 18], [10, 15], [12, 20], [14, 21], [16, 24], [20, 30]]), g = pgcd(x, y); return { q: `Un diviseur commun<br>à ${x} et ${y} ?`, why: `${x} = ${g} × ${x / g} et ${y} = ${g} × ${y / g}.`, choices: choix(g, [x, y, 8, 9, 11, 13, 25].filter(z => x % z || y % z)) }; },
    () => ({ q: 'Il divise tous<br>les nombres…', why: 'Tout nombre s’écrit 1 × lui-même.', choices: choix(1, [0, 2, 10]) })
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Les bulles du marais', intro: 'Des bulles montent du marais enchanté. Lis la question en haut, puis touche la bonne bulle : le dragon crache une boule de feu !',
    feu: '🔥 Cracher le feu !', perdu: 'Le dragon n’a plus de flammes !', fini: 'Le marais s’endort !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch03'] = C;
})(window.MJ);
