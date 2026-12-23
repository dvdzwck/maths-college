/* Contenu du chapitre 10 de 6e « Opérations avec les nombres décimaux » (univers « Le Magasin des mille jouets »).
   Ce fichier contient :
   - MJ.Ope : outils du chapitre (prix, ordres de grandeur, opérations posées, décalage des chiffres, tirages des mini-jeux) ;
   - le jeu de tri et les questions du jeu de bulles.
   Les nombres sont en MILLIÈMES ENTIERS, comme dans MJ.Dec (js/content/6e-ch08-decimaux.js, chargé avant) : 2,35 → 2350.
   Source : la leçon de David « [cours]Operations avec les nombres decimaux », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 6e, chapitre 10). Les calculs sont simples, faisables de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ecr, ent } = MJ.Dec;

  /* ================= Outils ================= */
  const K = 1000;
  /* Un prix : « 3,80 € », « 4 € » */
  const eur = m => `${m % K ? ecr(m, 2) : ecr(m)}\u00a0€`;
  /* Produit de deux nombres en millièmes ; les tirages garantissent un résultat exact au millième */
  const fois = (a, b) => Math.round(a * b / K);
  /* Nombre proche et facile : un seul chiffre non nul (4 600 → 5 000 ; 460 → 500) */
  const proche = m => { const p = 10 ** (String(m).length - 1); return Math.round(m / p) * p; };
  /* « 3 rangs vers la gauche » */
  const RANGS = { 10: 1, 100: 2, 1000: 3 };
  const decalage = n => `${Math.abs(n)} rang${Math.abs(n) > 1 ? 's' : ''} vers la ${n > 0 ? 'gauche' : 'droite'}`;

  /* Opération posée : une case par caractère, les virgules alignées. lignes : ['12,45', '+ 3,80', '16,25'] (résultat en dernier) */
  function poser(lignes, nom) {
    const n = Math.max(...lignes.map(l => l.length));
    return `<table class="jo-pose" aria-label="${nom}"><tbody>${lignes.map((l, i) => `<tr${i === lignes.length - 1 ? ' class="jo-res"' : ''}>${[...l.padStart(n)].map(c => `<td${c === ',' ? ' class="jo-virg"' : ''}>${c === ' ' ? '' : c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }

  /* ---------- Rendre la monnaie : un prix, un billet. Chemin de la correction : jusqu'à l'euro entier, puis jusqu'au billet ---------- */
  function monnaie(niveau) {
    const billet = niveau === 1 ? pick([5, 10]) : niveau === 2 ? 10 : 20, bas = niveau === 3 ? 11 : Math.ceil(billet / 5);
    const e = rand(bas, billet - 1), cts = niveau === 1 ? pick([500, 200, 800, 0]) : pick([250, 750, 150, 850, 400, 950, 450]);
    const p = e * K + cts;
    if (p === billet * K) return monnaie(niveau);
    return { prix: p, billet: billet * K, rendu: billet * K - p };
  }
  function cheminMonnaie(p, billet) {
    const haut = Math.ceil(p / K) * K, a = haut - p, b = billet - haut;
    if (!a) return `${eur(billet)} − ${eur(p)} = ${eur(b)}`;
    return b ? `De ${eur(p)} à ${eur(haut)}, il y a ${eur(a)} ; puis ${eur(b)} jusqu’à ${eur(billet)}. En tout : ${eur(a + b)}.` : `De ${eur(p)} à ${eur(haut)}, il y a ${eur(a)}.`;
  }

  /* ---------- Le bon d'achat : nb jouets dont les prix font exactement le total ---------- */
  function bonAchat(niveau) {
    const pas = niveau === 3 ? 250 : 100, nb = niveau === 1 ? 2 : 3;
    for (;;) {
      const total = (niveau === 1 ? rand(4, 9) : 10) * K;
      const a = pas * rand(Math.ceil(1200 / pas), Math.floor((niveau === 1 ? total - 1200 : 4900) / pas));
      if (a % K === 0) continue;
      const b = niveau === 1 ? total - a : rand(Math.floor(a / K) + 2, Math.floor(a / K) + 5) * K - a;
      const c = total - a - b, sol = nb === 2 ? [a, b] : [a, b, c];
      if (sol.some(x => x < 1000) || new Set(sol).size < nb) continue;
      const prix = [...sol];
      while (prix.length < (niveau === 1 ? 5 : 6)) {
        const x = pick(sol.filter(s => s % K)) + pick([-2, -1, 1, 2, 3, 10, -10]) * (pas === 250 ? 250 : 100);
        if (x >= 1000 && x < 9900 && !prix.includes(x)) prix.push(x);
      }
      return { total, nb, prix: shuffle(prix), sol };
    }
  }

  /* ---------- Assez d'argent ? Les prix sont tout près d'un entier : l'ordre de grandeur suffit pour décider ---------- */
  function panier(niveau) {
    const pres = () => { const e = rand(2, niveau === 1 ? 6 : 9); return [e, e * K + pick([-50, -20, -100, 50, 100, 10, -10])]; };
    const art = niveau === 2 && Math.random() < .55
      ? (() => { const [e, p] = pres(), n = rand(2, 5); return { articles: [{ p, n }], gros: n * e, total: n * p, detail: `${n} × ${e}` }; })()
      : (() => { const l = Array.from({ length: niveau === 1 ? 2 : 3 }, pres); return { articles: l.map(([, p]) => ({ p, n: 1 })), gros: l.reduce((s, x) => s + x[0], 0), total: l.reduce((s, x) => s + x[1], 0), detail: l.map(x => x[0]).join(' + ') }; })();
    const assez = Math.random() < .5, bourse = art.gros + (assez ? rand(1, 3) : -rand(1, 2));
    return { ...art, assez, bourse: bourse * K };
  }

  /* ---------- Les cubes glisseurs : un nombre et une opération qui décale les chiffres de n rangs (n > 0 : vers la gauche) ---------- */
  const OPS = {
    '× 10': 1, '× 100': 2, '× 1 000': 3, '÷ 10': -1, '÷ 100': -2, '÷ 1 000': -3, '× 0,1': -1, '× 0,01': -2, '× 0,001': -3
  };
  const EQUIV = { '× 0,1': '÷ 10', '× 0,01': '÷ 100', '× 0,001': '÷ 1 000' };
  function glisse(ops) {
    for (;;) {
      const op = pick(ops), n = OPS[op], m = rand(1, 999) * pick([1, 10, 100, 1000]);
      const r = n > 0 ? m * 10 ** n : m / 10 ** -n;
      if (!Number.isInteger(r) || m > 999000 || r > 9999000 || String(m).replace(/0+$/, '').length > 3 || /0/.test(String(m).replace(/0+$/, ''))) continue;
      if (Math.floor(m / 1000) > 0 && String(m).replace(/0+$/, '').length === 1 && Math.random() < .6) continue;
      return { op, n, m, r };
    }
  }
  const pourquoiGlisse = (m, op) => {
    const n = OPS[op], k = 10 ** Math.abs(n);
    return `${EQUIV[op] ? `${op.replace('× ', 'Multiplier par ')}, c’est diviser par ${ent(k)}. ` : ''}Chaque chiffre devient ${ent(k)} fois plus ${n > 0 ? 'grand' : 'petit'}, il se décale de ${decalage(n)}.`;
  };

  /* ---------- La virgule baladeuse : a × b entier connu, on place la virgule du produit de deux décimaux ---------- */
  const PRODUITS = { 1: [[12, 3], [7, 6], [8, 4], [21, 4], [9, 5], [6, 3]], 2: [[23, 14], [46, 23], [57, 32], [12, 11], [31, 12], [25, 13]], 3: [[2, 3], [4, 2], [15, 4], [12, 5], [7, 1], [25, 4]] };
  function produit(niveau) {
    const [a, b] = pick(PRODUITS[niveau]), [i, j] = pick(niveau === 1 ? [[1, 0], [0, 1], [1, 1]] : niveau === 2 ? [[1, 1], [1, 0], [2, 1], [1, 2], [2, 0]] : [[1, 1], [1, 2], [2, 1]]);
    const A = a * 10 ** (3 - i), B = b * 10 ** (3 - j), n = a * b, r = n * 10 ** (3 - i - j);
    const chiffres = String(n).padStart(Math.max(4, String(n).length + 1), '0').split('');
    return { a, b, i, j, A, B, n, r, dec: i + j, chiffres };
  }
  const chiffresApres = k => `${k} chiffre${k > 1 ? 's' : ''} après la virgule`;
  const pourquoiProduit = p => `${chiffresApres(p.i)} dans ${ecr(p.A)} et ${p.j} dans ${ecr(p.B)} : ${p.dec} en tout. ${ecr(p.A)} × ${ecr(p.B)} = ${ecr(p.r)}.`;

  /* ---------- Le partage des tirelires : total ÷ n, rang par rang (pièces de 1 €, de 10 c, puis de 1 c) ---------- */
  const PARTAGES = {
    1: [[8400, 2], [6900, 3], [9300, 3], [8800, 4], [5500, 5], [6400, 2]],
    2: [[7500, 3], [9000, 2], [9200, 4], [7600, 2], [8500, 5], [13500, 3], [17000, 2]],
    3: [[7000, 4], [5000, 4], [9000, 4], [6300, 2], [11000, 4], [8200, 4], [7600, 5]].filter(([t, n]) => (t / n) % 10 === 0)
  };
  const partage = niveau => { const [total, n] = pick(PARTAGES[niveau]); return { total, n, q: total / n }; };

  MJ.Ope = { K, eur, fois, proche, RANGS, decalage, poser, monnaie, cheminMonnaie, bonAchat, panier, OPS, EQUIV, glisse, pourquoiGlisse, PRODUITS, produit, pourquoiProduit, chiffresApres, PARTAGES, partage };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : sans calculer, le produit est-il plus petit, égal ou plus grand que le premier nombre ? ---------- */
  C.triCategories = [
    { id: 'petit', label: 'Plus petit', hint: 'que le nombre en bleu' },
    { id: 'egal', label: 'Pareil', hint: 'que le nombre en bleu' },
    { id: 'grand', label: 'Plus grand', hint: 'que le nombre en bleu' }
  ];
  C.triItems = function (count = 12) {
    const items = [], vus = new Set(), fait = { petit: 0, egal: 0, grand: 0 }, but = { petit: count / 2 - 1, egal: 2, grand: count / 2 - 1 };
    const F = { petit: [100, 500, 900, 990, 800, 10, 250, 700], egal: [1000], grand: [2000, 1500, 1010, 1100, 10000, 1200, 3000] };
    for (const cat of Object.keys(F)) {
      let sac = [];
      while (fait[cat] < but[cat]) {
        if (!sac.length) sac = shuffle(F[cat]);
        const f = sac.pop(), a = pick([12, 25, 80, 40, 7, 60, 150, 6.5, 4.8]) * K, cle = `${a}×${f}`;
        if (vus.has(cle)) continue;
        vus.add(cle); fait[cat]++;
        const ff = cat === 'egal' ? (fait[cat] === 1 ? '1' : '1,0') : ecr(f);
        items.push({ cat, html: `<span class="jo-calc"><b>${ecr(a)}</b> × ${ff}</span>`, a, f, ff });
      }
    }
    return shuffle(items);
  };
  C.triExplain = it => (it.cat === 'egal' ? `${ecr(it.a)} × ${it.ff} = ${ecr(it.a)} : multiplier par 1 ne change rien.`
    : `${it.ff} est plus ${it.cat === 'petit' ? 'petit' : 'grand'} que 1, donc ${ecr(it.a)} × ${it.ff} est plus ${it.cat === 'petit' ? 'petit' : 'grand'} que ${ecr(it.a)}.`);
  C.triTextes = {
    titre: 'Tous les cartons sont rangés !', parfait: 'Aucune erreur : le magasin peut ouvrir !', reste: 'Cartons', unite: 'carton',
    consigne: 'Sans calculer : le résultat est-il plus petit, pareil ou plus grand que le nombre en bleu ?',
    choisir: 'Choisis maintenant un coffre.', rate: 'Pas ce coffre !', nomCible: 'Coffre'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="jo-bul">${s}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const nbs = (r, l) => choix(ecr(r), l.filter(x => x > 0 && Number.isInteger(x) && x !== r).map(x => ecr(x)));
  const QB = [
    () => { const d = rand(1, 9) * 100, x = rand(1, 6) * K + d, y = rand(1, 3) * K + K - d, r = x + y; return { q: `${ecr(x)} + ${ecr(y)}`, why: `On complète à l’unité : ${ecr(d)} + ${ecr(K - d)} = 1. Résultat : ${ecr(r)}.`, choices: nbs(r, [r - K, r + K, r + 100, r - 100]) }; },
    () => { const t = pick([5, 10]) * K, x = rand(1, 4) * K + rand(1, 9) * 100, r = t - x; return { q: `${ecr(t)} − ${ecr(x)}`, why: `${ecr(x)} + ${ecr(r)} = ${ecr(t)}.`, choices: nbs(r, [r + K, r - K, r + 200, r - 100]) }; },
    () => { const [x, y] = pick([[2450, 550], [3250, 750], [1750, 250], [4850, 150]]), r = x + y; return { q: `${ecr(x)} + ${ecr(y)}`, why: `Les centièmes se complètent : ${ecr(r)}.`, choices: nbs(r, [r - K, r - 100, r + 100, r + K]) }; },
    () => { const x = pick([[19.9, 31.2, 20, 30], [38.7, 21.4, 40, 20], [198, 301.5, 200, 300], [9.8, 5.1, 10, 5]]), r = x[2] + x[3]; return { q: `Ordre de grandeur de<br>${ecr(x[0] * K)} + ${ecr(x[1] * K)}`, why: `${x[2]} + ${x[3]} = ${r}.`, choices: choix(ent(r), [r * 2, r * 10, Math.round(r / 2), r / 5].map(ent)) }; },
    () => { const [x, y, a, c] = pick([['9,9', '5,1', 10, 5], ['3,95', '6,1', 4, 6], ['2,02', '7,9', 2, 8], ['4,1', '9,8', 4, 10]]), r = a * c; return { q: `Ordre de grandeur de<br>${x} × ${y}`, why: `${a} × ${c} = ${r}.`, choices: choix(r, [r * 10, r / 10, a + c, r * 2].map(z => ecr(z * K)).filter(z => z !== String(r))) }; },
    ...[['× 10', '× 100', '× 1 000'], ['÷ 10', '÷ 100', '÷ 1 000'], ['× 0,1', '× 0,01']].map(ops => () => { const { op, m, r } = glisse(ops); return { q: `${ecr(m)} ${op}`, why: `${pourquoiGlisse(m, op)} Résultat : ${ecr(r)}.`, choices: nbs(r, [r * 10, r * 100, r / 10, r / 100, m]) }; }),
    () => { const n = pick([1, 2, 3]), k = 10 ** n; return { q: `× ${ecr(K / k)}, c’est comme…`, why: `Multiplier par ${ecr(K / k)}, c’est diviser par ${ent(k)}.`, choices: choix(`÷ ${ent(k)}`, [`× ${ent(k)}`, `÷ ${ent(k === 10 ? 100 : k / 10)}`, `× ${ent(k === 10 ? 100 : 10)}`]) }; },
    () => { const x = rand(2, 9), y = rand(2, 9), r = x * y * 100; return { q: `0,${x} × ${y}`, why: `${x} × ${y} = ${x * y}, avec 1 chiffre après la virgule.`, choices: nbs(r, [r * 10, r / 10, r + 100, r + K]) }; },
    () => { const x = rand(2, 9), y = rand(2, 9), r = x * y * 10; return { q: `0,${x} × 0,${y}`, why: `${x} × ${y} = ${x * y}, avec 2 chiffres après la virgule : ${ecr(r)}.`, choices: nbs(r, [r * 10, r * 100, r / 10, r + 10]) }; },
    () => { const [x, y] = pick([[1500, 4], [2500, 2], [1500, 6], [2500, 4], [3500, 2], [1200, 5]]), r = x * y; return { q: `${ecr(x)} × ${y}`, why: `${ecr(x)} × ${y} = ${ecr(r)}.`, choices: nbs(r, [r + K, r - K, r * 10, r / 10]) }; },
    () => { const a = pick([12, 25, 80, 40]), f = pick(['0,9', '0,5', '1,2', '1,01', '0,99']), p = f.startsWith('0'); return { q: `${a} × ${f}, c’est…`, why: `${f} est plus ${p ? 'petit' : 'grand'} que 1.`, choices: choix(`plus ${p ? 'petit' : 'grand'} que ${a}`, [`plus ${p ? 'grand' : 'petit'} que ${a}`, `égal à ${a}`]) }; },
    () => { const d = rand(3, 9), q = rand(3, 9), r = rand(1, d - 1), n = d * q + r; return { q: `Le reste de ${n} ÷ ${d}<br><small>(division euclidienne)</small>`, why: `${n} = ${d} × ${q} + ${r}.`, choices: choix(r, [r + 1, r + d, r + 2, r - 1].filter(x => x >= 0)) }; },
    () => { const [t, n] = pick([[9, 2], [7, 2], [5, 2], [15, 2], [1, 4], [1, 2], [3, 4], [6, 4], [3, 2]]), r = t * K / n; return { q: `${t} ÷ ${n}`, why: `${n} × ${ecr(r)} = ${t}.`, choices: nbs(r, [r * 10, r + K, r + 500, r + 250, r / 10]) }; },
    () => { const [t, n] = pick([[6400, 2], [9300, 3], [8400, 4], [5500, 5], [6600, 3], [8200, 2]]), r = t / n; return { q: `${ecr(t)} ÷ ${n}`, why: `${n} × ${ecr(r)} = ${ecr(t)}.`, choices: nbs(r, [r * 10, r + 100, r + K, r - 100, r / 10]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Les bulles de savon', intro: 'Quelqu’un a ouvert tous les flacons du rayon ! Lis le calcul en haut, puis vise la bulle qui porte la bonne réponse avec le canon à bouchon.',
    feu: '🫧 Que ça bulle !', perdu: 'Plus de bouchons !', fini: 'Le rayon est tout propre !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch10'] = C;
})(window.MJ);
