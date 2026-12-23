/* Contenu du chapitre 12 de 6e « Arrondi et valeur approchée d'un nombre » (univers « Le Sentier des arrondis »).
   Ce fichier contient :
   - MJ.Arr : valeurs approchées par défaut et par excès, arrondis (du centième au millier), chiffre qui décide,
     quotients qui ne tombent pas juste (10 ÷ 3 = 3,333…), explications et trous de cours ;
   - le jeu de tri et les questions du jeu de bulles.
   Comme dans MJ.Dec (6e, chapitre 8, à charger avant), les nombres sont en MILLIÈMES ENTIERS (2,35 → 2350),
   et une précision p est aussi un nombre de millièmes : 1000 = à l'unité, 100 = au dixième, 10 = au centième, 10 000 = à la dizaine…
   Source : la leçon de David « [cours]Arrondi et valeur approchee d'un nombre.tex » et sa fiche d'exercices
   (Drive, dossier « Chapitre 12 - Arrondi et valeur approchee d'un nombre »). */
(function (MJ) {
  const { rand, pick, shuffle, reduce, lireNombre, frac } = MJ.U;
  const { ecr, num, valeur } = MJ.Dec;

  /* ================= Arrondir ================= */
  const A = { 10: 'au centième', 100: 'au dixième', 1000: 'à l’unité', 10000: 'à la dizaine', 100000: 'à la centaine', 1000000: 'au millier' };
  const RANG = { 1: 'millièmes', 10: 'centièmes', 100: 'dixièmes', 1000: 'unités', 10000: 'dizaines', 100000: 'centaines', 1000000: 'milliers' };
  const defaut = (m, p) => Math.floor(m / p) * p;
  const exces = (m, p) => defaut(m, p) + p;
  const arrondi = (m, p) => Math.floor((2 * m + p) / (2 * p)) * p;   // au milieu : par excès
  const suivant = (m, p) => Math.floor(m / (p / 10)) % 10;           // le chiffre qui décide
  const autre = (m, p) => (arrondi(m, p) === defaut(m, p) ? exces(m, p) : defaut(m, p));
  /* « 10,0 » : arrondi écrit avec toutes les décimales du rang, quand il finit par des zéros */
  const long = (m, p) => ecr(m, p === 10 ? 2 : p === 100 ? 1 : 0);
  const avecZeros = (m, p) => (long(m, p) === ecr(m) ? ecr(m) : `${ecr(m)} (ou ${long(m, p)})`);
  const regle = (m, p) => {
    const c = suivant(m, p);
    return `Le chiffre suivant (celui des ${RANG[p / 10]}) est ${c} : ${c < 5 ? `${c} &lt; 5, on garde la valeur par défaut` : `${c} ≥ 5, on prend la valeur par excès`}`;
  };
  const pourquoi = (m, p) => `${regle(m, p)}, <strong>${avecZeros(arrondi(m, p), p)}</strong>.`;

  /* Un nombre à arrondir à la précision p, avec `plus` chiffres après le rang ; jamais déjà arrondi */
  function tirer(p, emax = 20, plus = 1) {
    const pas = p / 10 ** plus, u = rand(1, emax) * 1000;
    let m; do { m = u + rand(1, 1000 / pas - 1) * pas; } while (m % (pas * 10) === 0);
    return m;
  }
  /* Les pièges de la leçon : les retenues (9,97 → 10,0 ; 4,596 → 4,60) et le milieu (7,5 → 8) */
  const retenue = () => pick([[rand(2, 9) * 1000 + 960 + rand(0, 3) * 10, 100], [rand(1, 9) * 1000 + rand(1, 8) * 100 + 90 + rand(5, 9), 10], [rand(1, 9) * 10000 - rand(1, 5) * 100, 1000]]);
  const milieu = p => tirer(p * 10, 9, 1) + p / 2;                   // p ≥ 100 : 4,35 au dixième, p = 100

  /* ================= Quotients ================= */
  /* a ÷ b écrit avec n décimales, puis « … » s'il ne tombe pas juste */
  function quotient(a, b, n = 4) {
    const fini = [2, 5].reduce((d, f) => { while (d % f === 0) d /= f; return d; }, reduce(a, b)[1]) === 1;
    if (fini) return { fini, t: ecr(a * 1000 / b), m: a * 1000 / b };
    let r = a % b, t = String(Math.floor(a / b)) + ',';
    for (let i = 0; i < n; i++) { r *= 10; t += Math.floor(r / b); r %= b; }
    return { fini, t: t + '…' };
  }
  /* Arrondi de a ÷ b à la précision p, en millièmes, calculé sans nombre à virgule */
  const arrQuotient = (a, b, p) => Math.floor((2 * a * 1000 + b * p) / (2 * b * p)) * p;
  const pourquoiQuotient = (a, b, p) => {
    const m = Math.floor(a * 1000 / b), c = suivant(m, p);
    return `${a} ÷ ${b} = ${quotient(a, b).t} Le chiffre des ${RANG[p / 10]} est ${c} : ${c < 5 ? 'on garde la valeur par défaut' : 'on prend la valeur par excès'}, <strong>${ecr(arrQuotient(a, b, p))}</strong>.`;
  };

  /* ================= Trous de cours ================= */
  const champ = (m, p) => num(arrondi(m, p), {
    [m]: 'C’est le nombre de départ : il faut l’arrondir.',
    [autre(m, p)]: `Regarde le chiffre juste après le rang demandé (celui des ${RANG[p / 10]}) : est-il plus petit que 5 ?`
  });
  const champQuotient = (a, b, p) => {
    const r = arrQuotient(a, b, p), d = Math.floor(a * 1000 / (b * p)) * p;
    return num(r, { [r === d ? d + p : d]: `Regarde le chiffre des ${RANG[p / 10]} : est-il plus petit que 5 ?` });
  };
  /* Trou « fraction exacte » : a/b sous toutes ses formes, mais pas une valeur arrondie */
  const champFraction = (a, b) => ({
    rep: `${a}/${b}`,
    check: s => {
      const x = lireNombre(s);
      if (!x) return { ok: false, msg: 'Écris une fraction, par exemple 7/3.' };
      if (x.n * b === x.d * a) return { ok: true };
      return { ok: false, msg: /[/÷:]/.test(s) ? '' : 'Un nombre à virgule n’est qu’une valeur arrondie : écris la valeur exacte avec une fraction.' };
    }
  });

  MJ.Arr = { A, RANG, defaut, exces, arrondi, suivant, autre, long, avecZeros, regle, pourquoi, tirer, retenue, milieu, quotient, arrQuotient, pourquoiQuotient, champ, champQuotient, champFraction, valeur };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : le refuge le plus proche ---------- */
  C.triCategories = [7, 8, 9].map(k => ({ id: String(k), label: `Refuge du kilomètre ${k}`, hint: `km ${k}` }));
  C.triItems = function (count = 12) {
    const items = [];
    [7, 8, 9].forEach(k => {
      const L = shuffle([
        k * 1000 - 500,                                              // exactement au milieu : 7,5 → 8
        k * 1000 + pick([490, 499, 480]),                            // 7,49 : juste avant le milieu
        k * 1000 + rand(1, 4) * 100, k * 1000 - rand(1, 4) * 100,
        k * 1000 + rand(1, 9) * 10, k * 1000 - rand(1, 9) * 10,
        k * 1000 + rand(101, 449), k * 1000 - rand(101, 449)
      ]);
      const vus = new Set([k * 1000]);                               // jamais un nombre déjà entier
      while (vus.size < 5) vus.add(L.pop());
      [...vus].slice(1).forEach(m => items.push({ cat: String(k), m, html: `<span class="rn-carte">${ecr(m)}</span>`, why: `${ecr(m)} : ${m % 1000 === 500 ? `exactement au milieu, on choisit par convention la valeur par excès, ${k}.` : `le chiffre des dixièmes est ${suivant(m, 1000)}, le refuge le plus proche est le ${k}.`}` }));
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout le monde est à l’abri !', parfait: 'Aucune erreur : Siffle te nomme guide de montagne !', reste: 'Randonneurs', unite: 'randonneur',
    consigne: 'Chaque randonneur donne sa position en kilomètres. Glisse-le vers le refuge le plus proche.', choisir: 'Choisis maintenant un refuge.', rate: 'Un autre refuge est plus proche !', nomCible: 'Refuge'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="rn-bul${t.length > 6 ? ' rn-mini' : ''}">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const voisins = (m, p) => [defaut(m, p) - p, defaut(m, p), exces(m, p), exces(m, p) + p].filter(x => x >= 0);
  const qArr = (m, p) => ({ q: `${ecr(m)}${petit(`arrondi ${A[p]} ?`)}`, why: pourquoi(m, p), choices: choix(ecr(arrondi(m, p)), voisins(m, p).map(x => ecr(x))) });
  const QB = [
    () => qArr(tirer(1000, 20, rand(1, 2)), 1000),
    () => qArr(tirer(100, 9, rand(1, 2)), 100),
    () => qArr(tirer(10, 9, 1), 10),
    () => qArr(...retenue()),
    () => qArr(rand(1, 19) * 1000 + 500, 1000),                      // le milieu
    () => { // entiers
      const p = pick([10000, 100000, 1000000]), m = rand(1100, 9899) * 1000;
      return m % p ? qArr(m, p) : QB[5]();
    },
    () => { // par défaut, par excès
      const p = pick([1000, 100]), m = tirer(p, 9, rand(1, 2)), ex = Math.random() < .5;
      return { q: `${ecr(m)}${petit(`valeur approchée ${A[p]},<br>par ${ex ? 'excès' : 'défaut'} ?`)}`, why: `${ecr(defaut(m, p))} &lt; ${ecr(m)} &lt; ${ecr(exces(m, p))} : par défaut le plus petit, par excès le plus grand.`, choices: choix(ecr(ex ? exces(m, p) : defaut(m, p)), voisins(m, p).map(x => ecr(x))) };
    },
    () => { // le chiffre qui décide
      const m = 1000 * rand(12, 98) + pick([274, 638, 482, 716, 359, 825, 941, 563]), p = pick([1000, 100, 10]);
      return { q: `${ecr(m)}${petit(`Quel chiffre regarder pour<br>arrondir ${A[p]} ?`)}`, why: `On regarde le chiffre juste après, celui des ${RANG[p / 10]} : ${suivant(m, p)}.`, choices: choix(String(suivant(m, p)), [1, 10, 100, 1000].map(q => String(Math.floor(m / q) % 10))) };
    },
    () => { // quotients et valeurs à connaître
      const [a, c] = pick([[1, 3], [2, 3], [10, 3], [20, 3], [5, 3], [5, 6], [4, 9], [5, 9]]), r = arrQuotient(a, c, 10);
      return { q: `${a} ÷ ${c} = ${quotient(a, c).t}${petit('arrondi au centième ?')}`, why: pourquoiQuotient(a, c, 10), choices: choix(ecr(r), [r - 10, r + 10, r + 20, arrQuotient(a, c, 100)].map(x => ecr(x))) };
    },
    () => pick([
      { q: `Le signe ≈ se lit…`, why: '≈ se lit « environ égal à ».', choices: choix('environ égal à', ['égal à', 'plus petit que']) },
      { q: `π ≈ ?${petit('au centième')}`, why: 'π = 3,14159… Le chiffre des millièmes est 1 : 3,14.', choices: choix('3,14', ['3,15', '3,1', '3,41']) },
      { q: `${frac(1, 3)} : nombre décimal ?`, why: '1 ÷ 3 = 0,333… La division ne s’arrête jamais.', choices: choix('non', ['oui']) }
    ])
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles du torrent', intro: 'Une question s’affiche en haut. Vise avec ta gourde la bulle qui porte la bonne réponse.', feu: '💦 À l’eau !', perdu: 'La gourde est vide !', fini: 'Fin de la pause au torrent !' };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch12'] = C;
})(window.MJ);
