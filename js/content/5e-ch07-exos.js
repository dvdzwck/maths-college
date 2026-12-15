/* Exercices (type A) et dominos du chapitre 7 de 5e « Utiliser les fractions ».
   Un exercice par grande partie du cours. Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   check(saisie) -> { ok: true } ou { ok: false, msg? }. La saisie peut être tapée ou venir d'une étiquette. */
(function (MJ) {
  const { frac, dec, disque, rand, pick, shuffle, reduce, gcd, lireNombre, memeValeur, normTexte } = MJ.U;
  const F = (n, d) => frac(n, d);
  const C = MJ.CONTENT['5e/ch07'];

  /* ---------- Vérificateurs ---------- */
  const ecrit = (n, d) => (d === 1 ? String(n) : Number.isInteger(n / d * 1000) ? dec(n / d) : `${n}/${d}`);

  /* Accepte toute écriture de la valeur n/d. Options :
     formes : écritures permises (entier, decimal, fraction, pourcent, mixte, quotient) ;
     irreductible : la fraction doit être simplifiée au maximum ;
     rep : réponse affichée dans la correction. */
  function nombre(n, d = 1, { formes = null, irreductible = false, rep = null } = {}) {
    return {
      rep: rep || ecrit(n, d),
      check(s) {
        const x = lireNombre(s);
        if (!x) return { ok: false, msg: 'Écris un nombre.' };
        if (!memeValeur(x, n, d)) {
          const approx = Math.abs(x.n / x.d - n / d) < 0.01 && n / d !== x.n / x.d;
          return { ok: false, msg: approx ? 'C’est une valeur approchée : on veut la valeur exacte.' : '' };
        }
        if (formes && !formes.includes(x.forme)) {
          const noms = { entier: 'un nombre entier', decimal: 'une écriture décimale', fraction: 'une fraction', pourcent: 'un pourcentage', mixte: 'un entier + une fraction' };
          return { ok: false, msg: `C’est bien la bonne valeur, mais on demande ${formes.map(f => noms[f]).filter(Boolean).join(' ou ')}.` };
        }
        if (irreductible && x.forme === 'fraction' && x.brut && gcd(x.brut[0], x.brut[1]) !== 1)
          return { ok: false, msg: 'C’est égal, mais on peut encore simplifier !' };
        return { ok: true };
      }
    };
  }
  /* Un entier précis (numérateur ou dénominateur à trouver) */
  const entier = v => ({ rep: String(v), check: s => ({ ok: memeValeur(lireNombre(s), v, 1) }) });
  /* Un mot ou une courte expression (sans tenir compte des majuscules, accents ni de l'article) */
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de) /, '');
  const mot = (...ok) => ({ rep: ok[0], check: s => ({ ok: ok.some(m => sansArticle(m) === sansArticle(s)) }) });
  /* Un signe de comparaison */
  const signe = g => ({ rep: g, check: s => ({ ok: normTexte(s).replace(/\s/g, '') === g }) });

  const sym = (a, b) => (a < b ? '<' : a > b ? '>' : '=');
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };

  /* ================= Partie I : une fraction, c'est un quotient ================= */
  const P1 = [
    () => {
      const d = rand(3, 12), n = rand(1, d - 1);
      return {
        consigne: 'Complète avec les étiquettes ou en tapant le mot.',
        html: `Dans la fraction ${F(n, d)}, le nombre ${n} est le {0} et le nombre ${d} est le {1}.`,
        trous: [mot('numérateur'), mot('dénominateur')],
        etiquettes: ['numérateur', 'dénominateur', 'quotient', 'diviseur'],
        pourquoi: 'Le numérateur est en haut : c’est le nombre de parts prises. Le dénominateur est en bas : c’est le nombre de parts égales dans l’unité.'
      };
    },
    () => ({
      consigne: 'Complète la définition du quotient.',
      html: `Le quotient de <em>a</em> par <em>b</em> est le nombre qui, {0} par <em>b</em>, donne <em>a</em>.`,
      trous: [mot('multiplié', 'multiplie')],
      etiquettes: ['multiplié', 'divisé', 'ajouté', 'soustrait'],
      pourquoi: `<em>b</em> × ${F('<em>a</em>', '<em>b</em>')} = <em>a</em>.`
    }),
    () => {
      let a, b; do { a = rand(2, 15); b = pick([2, 3, 4, 5, 6, 7, 8, 9, 11]); } while (a % b === 0);
      return {
        consigne: 'Trouve le nombre manquant. Une fraction ou un décimal exact, tout est accepté.',
        html: `${b} × {0} = ${a}`,
        trous: [nombre(a, b, { rep: `${a}/${b}` })],
        pourquoi: `Le nombre qui, multiplié par ${b}, donne ${a}, c’est ${F(a, b)}${Number.isInteger(a / b * 1000) ? ` = ${dec(a / b)}` : ''}.`
      };
    },
    () => {
      const b = rand(5, 19), a = rand(2, 20);
      return {
        consigne: 'Calcule sans poser d’opération.',
        html: `${b} × ${F(a, b)} = {0}`,
        trous: [nombre(a, 1)],
        pourquoi: `C’est la définition du quotient : ${b} × ${F(a, b)} = ${a}.`
      };
    },
    () => {
      const [n, d] = pick([[1, 2], [1, 4], [3, 4], [3, 2], [5, 2], [1, 5], [1, 10], [7, 2], [9, 4], [3, 5], [2, 5], [7, 4], [4, 5], [9, 10]]);
      return {
        consigne: 'Donne l’écriture décimale.',
        html: `${F(n, d)} = {0}`,
        trous: [nombre(n, d, { formes: ['decimal', 'entier'] })],
        pourquoi: `${n} ÷ ${d} = ${dec(n / d)}.`
      };
    },
    () => {
      const d = pick([3, 4, 5, 6, 8, 10, 12]), n = rand(1, d - 1);
      return {
        consigne: 'Quelle fraction de la pizza est coloriée ? Toutes les fractions égales sont acceptées.',
        html: `<span class="q-fig">${disque(d, n)}</span> {0} de la pizza`,
        trous: [nombre(n, d, { formes: ['fraction'], rep: `${n}/${d}` })],
        pourquoi: `La pizza est partagée en ${d} parts égales et ${n} sont coloriées : ${F(n, d)}.`
      };
    },
    () => {
      let a, b; do { b = rand(2, 9); a = rand(b + 1, 6 * b); } while (a % b === 0);
      const q = Math.floor(a / b), r = a % b;
      return {
        consigne: 'Décompose la fraction : un entier plus une fraction plus petite que 1.',
        html: `${F(a, b)} = {0} + ${F('{1}', b)}`,
        trous: [entier(q), entier(r)],
        pourquoi: `${a} = ${q} × ${b} + ${r}, donc ${F(a, b)} = ${q} + ${F(r, b)}.`
      };
    },
    () => {
      let a, b; do { b = rand(2, 8); a = rand(b + 1, 5 * b); } while (a % b === 0);
      const q = Math.floor(a / b);
      return {
        consigne: 'Entre quels entiers consécutifs se trouve ce point sur la droite graduée ?',
        html: `{0} &lt; ${F(a, b)} &lt; {1}`,
        trous: [entier(q), entier(q + 1)],
        pourquoi: `${F(a, b)} = ${q} + ${F(a % b, b)}.`
      };
    }
  ];

  /* ================= Partie II : des fractions égales ================= */
  const P2 = [
    () => {
      let [a, b] = reduce(rand(1, 9), rand(2, 9)); if (b === 1) b = 7;
      const k = rand(2, 8);
      return {
        consigne: 'Complète l’égalité.',
        html: `${F(a, b)} = ${F('{0}', b * k)}`,
        trous: [entier(a * k)],
        pourquoi: `De ${b} à ${b * k}, on multiplie par ${k}. Donc ${a} × ${k} = ${a * k}.`
      };
    },
    () => {
      let [a, b] = reduce(rand(1, 9), rand(2, 9)); if (b === 1) b = 5;
      const k = rand(2, 9);
      return {
        consigne: 'Complète l’égalité.',
        html: `${F(a * k, b * k)} = ${F(a, '{0}')}`,
        trous: [entier(b)],
        pourquoi: `De ${a * k} à ${a}, on divise par ${k}. Donc ${b * k} ÷ ${k} = ${b}.`
      };
    },
    () => {
      let a, b; do { a = rand(1, 8); b = rand(2, 9); } while (a === b || gcd(a, b) !== 1);
      const k = pick([2, 3, 4, 5, 6, 7, 9, 10]);
      return {
        consigne: 'Simplifie au maximum.',
        html: `${F(a * k, b * k)} = {0}`,
        trous: [nombre(a, b, { formes: ['fraction'], irreductible: true, rep: `${a}/${b}` })],
        pourquoi: `${a * k} = ${a} × ${k} et ${b * k} = ${b} × ${k}, donc ${F(a * k, b * k)} = ${F(a, b)}.`
      };
    },
    () => {
      const [t, n, d] = pick([['0,4', 2, 5], ['2,5', 5, 2], ['0,6', 3, 5], ['1,2', 6, 5], ['0,75', 3, 4], ['0,8', 4, 5], ['1,5', 3, 2], ['0,25', 1, 4], ['3,5', 7, 2], ['0,05', 1, 20]]);
      return {
        consigne: 'Écris ce nombre sous la forme d’une fraction simplifiée.',
        html: `${t} = {0}`,
        trous: [nombre(n, d, { formes: ['fraction'], irreductible: true, rep: `${n}/${d}` })],
        pourquoi: `${t} = ${F(Number(t.replace(',', '')), 10 ** t.split(',')[1].length)} = ${F(n, d)}.`
      };
    },
    () => ({
      consigne: 'Complète la propriété.',
      html: `Un quotient ne change pas si l’on {0} ou si l’on {1} son numérateur et son dénominateur par un même nombre non nul.`,
      trous: [mot('multiplie'), mot('divise')],
      verifier: v => {
        const s = v.map(sansArticle), ok = ['multiplie', 'divise'];
        const bon = s.every(x => ok.includes(x)) && s[0] !== s[1];
        return [{ ok: bon }, { ok: bon }];
      },
      etiquettes: ['multiplie', 'divise', 'ajoute', 'soustrait'],
      pourquoi: 'On peut multiplier ou diviser (dans n’importe quel ordre), mais jamais ajouter ou soustraire.'
    }),
    () => {
      const [a, b, k] = pick([[1, 2, 1], [2, 3, 1], [1, 3, 2], [3, 4, 1], [2, 5, 3]]);
      return {
        consigne: 'Vrai ou faux ?',
        html: `${F(a, b)} = ${F(`${a} + ${k}`, `${b} + ${k}`)} : {0}`,
        trous: [mot('faux')],
        etiquettes: ['vrai', 'faux'],
        pourquoi: `On n’ajoute jamais le même nombre en haut et en bas : ${F(a, b)} ≠ ${F(a + k, b + k)}.`
      };
    },
    () => {
      const [a, b] = pick([[3, 4], [2, 3], [1, 2], [2, 5], [5, 6], [3, 7]]), min = pick([10, 20, 30]);
      return {
        consigne: `Trouve une fraction égale à ${F(a, b)} dont le dénominateur est plus grand que ${min}. Il y a plein de réponses possibles !`,
        html: `${F(a, b)} = {0}`,
        trous: [{
          rep: `${a * Math.ceil((min + 1) / b)}/${b * Math.ceil((min + 1) / b)}`,
          check(s) {
            const x = lireNombre(s);
            if (!x || x.forme !== 'fraction') return { ok: false, msg: 'Écris une fraction, par exemple 6/8.' };
            if (!memeValeur(x, a, b)) return { ok: false, msg: 'Ces deux fractions ne sont pas égales.' };
            if (x.brut[1] <= min) return { ok: false, msg: `Égale, oui, mais le dénominateur doit dépasser ${min}.` };
            return { ok: true };
          }
        }],
        pourquoi: `On multiplie ${a} et ${b} par un même nombre, assez grand pour que le dénominateur dépasse ${min}.`
      };
    },
    () => {
      const [n, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 10], [7, 10], [6, 5], [3, 2]]);
      return {
        consigne: 'Écris ce nombre sous la forme d’un pourcentage.',
        html: `${F(n, d)} = {0}`,
        trous: [nombre(n, d, { formes: ['pourcent'], rep: `${dec(100 * n / d)} %` })],
        pourquoi: `${F(n, d)} = ${F(100 * n / d, 100)} = ${dec(100 * n / d)} %.`
      };
    }
  ];

  /* ================= Partie III : comparer des fractions ================= */
  const cmp = (consigne, a, b, c, d, pourquoi) => ({
    consigne, html: `${F(a, b)} {0} ${F(c, d)}`,
    trous: [signe(sym(a * d, c * b))], etiquettes: ['<', '=', '>'], pourquoi
  });
  const P3 = [
    () => { const d = rand(4, 15), x = rand(1, 2 * d), n = x === d ? d - 1 : x; return { consigne: 'Compare à 1.', html: `${F(n, d)} {0} 1`, trous: [signe(sym(n, d))], etiquettes: ['<', '=', '>'], pourquoi: n < d ? `${n} &lt; ${d} : la fraction est plus petite que 1.` : `${n} &gt; ${d} : la fraction est plus grande que 1.` }; },
    () => { const d = rand(5, 15); let a = rand(1, 2 * d), b; do { b = rand(1, 2 * d); } while (b === a); return cmp('Compare ces fractions de même dénominateur.', a, d, b, d, `Même dénominateur : on compare les numérateurs, ${a} ${sym(a, b) === '<' ? '&lt;' : '&gt;'} ${b}.`); },
    () => { const n = rand(2, 12); let a = rand(2, 20), b; do { b = rand(2, 20); } while (b === a); return cmp('Compare ces fractions de même numérateur.', n, a, n, b, `Même numérateur : la plus grande est celle qui a le plus petit dénominateur.`); },
    () => { const d = pick([3, 4, 5, 6]), k = pick([2, 3, 4]); let a = rand(1, 2 * d), b; do { b = rand(1, 2 * d * k); } while (b === a * k); return cmp('Compare en écrivant les fractions avec le même dénominateur.', a, d, b, d * k, `${F(a, d)} = ${F(a * k, d * k)}, puis on compare ${a * k} et ${b}.`); },
    () => { let a, b, c, d; do { b = rand(3, 12); a = rand(1, b - 1); d = rand(3, 12); c = rand(d + 1, 2 * d); } while (gcd(c, d) !== 1); return Math.random() < .5 ? cmp('Compare. Pense au nombre 1 !', a, b, c, d, `${F(a, b)} &lt; 1 &lt; ${F(c, d)}.`) : cmp('Compare. Pense au nombre 1 !', c, d, a, b, `${F(c, d)} &gt; 1 &gt; ${F(a, b)}.`); },
    () => {
      const [n1, d1, n2, d2] = pick([[3, 5, 7, 10], [2, 3, 5, 6], [3, 4, 5, 8], [4, 5, 7, 10], [1, 2, 5, 12], [5, 6, 11, 12]]);
      const [A, B] = shuffle(['Inès', 'Noé']);
      const g = n1 * d2 > n2 * d1 ? A : n1 * d2 < n2 * d1 ? B : 'les deux';
      const k = d2 / d1;
      return {
        consigne: 'Qui a le plus gros morceau ?',
        html: `${A} a mangé ${F(n1, d1)} d’une tablette de chocolat, ${B} en a mangé ${F(n2, d2)} d’une tablette identique. Le plus gros morceau est pour {0}.`,
        trous: [mot(g)], etiquettes: [A, B, 'les deux'],
        pourquoi: `${F(n1, d1)} = ${F(n1 * k, d2)}, puis on compare les numérateurs ${n1 * k} et ${n2}.`
      };
    },
    () => ({
      consigne: 'Complète la propriété.',
      html: `Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus {0} numérateur.`,
      trous: [mot('grand')], etiquettes: ['grand', 'petit'],
      pourquoi: 'Les parts ont la même taille : plus on en prend, plus c’est grand.'
    }),
    () => ({
      consigne: 'Complète la propriété.',
      html: `Si deux fractions ont le même numérateur, la plus grande est celle qui a le plus {0} dénominateur.`,
      trous: [mot('petit')], etiquettes: ['grand', 'petit'],
      pourquoi: 'Une pizza coupée en moins de parts donne des parts plus grosses.'
    })
  ];

  /* ================= Partie IV : fraction d'une quantité ================= */
  const P4 = [
    () => { const b = pick([2, 3, 4, 5, 6, 8, 10]), a = rand(1, b - 1), m = rand(2, 15), Q = b * m; return { consigne: 'Calcule.', html: `Les ${F(a, b)} de ${Q} = {0}`, trous: [nombre(a * m)], pourquoi: `(${Q} ÷ ${b}) × ${a} = ${m} × ${a} = ${a * m}.` }; },
    () => { const [a, b, u] = pick([[3, 4, 45], [1, 4, 15], [1, 2, 30], [2, 3, 40], [1, 3, 20], [5, 6, 50], [3, 10, 18]]); return { consigne: 'Combien de minutes ?', html: `Les ${F(a, b)} d’une heure = {0} min`, trous: [nombre(u)], pourquoi: `(60 ÷ ${b}) × ${a} = ${60 / b} × ${a} = ${u} min.` }; },
    () => { const a = rand(1, 9), Q = pick([20, 30, 35, 45, 12, 15, 8]); return { consigne: 'Calcule (tu peux utiliser l’écriture décimale de la fraction).', html: `Les ${F(a, 10)} de ${Q} € = {0} €`, trous: [nombre(a * Q, 10)], pourquoi: `${F(a, 10)} = ${dec(a / 10)} et ${dec(a / 10)} × ${Q} = ${dec(a * Q / 10)}.` }; },
    () => { const [a, b, Q] = pick([[2, 3, 5.4], [3, 8, 2.4], [2, 5, 7.5], [3, 4, 2.8], [5, 6, 4.2]]); const r = Math.round(Q / b * a * 1000) / 1000; return { consigne: 'Calcule.', html: `Les ${F(a, b)} de ${dec(Q)} kg = {0} kg`, trous: [nombre(Math.round(r * 1000), 1000)], pourquoi: `(${dec(Q)} ÷ ${b}) × ${a} = ${dec(Q / b)} × ${a} = ${dec(r)}.` }; },
    () => { const [a, b, Q] = pick([[2, 7, 10], [1, 3, 5], [2, 3, 7], [4, 7, 3], [5, 9, 2]]); const [n, d] = reduce(a * Q, b); return { consigne: 'Donne la valeur exacte.', html: `Les ${F(a, b)} de ${Q} L = {0} L`, trous: [nombre(n, d, { rep: `${n}/${d}` })], pourquoi: `${F(`${a} × ${Q}`, b)} = ${F(n, d)} : la division ne tombe pas juste, on garde la fraction.` }; },
    () => { const [a, b, N] = pick([[7, 9, 450], [2, 3, 540], [3, 5, 600], [5, 8, 480], [3, 4, 720]]); return { consigne: 'Résous le problème.', html: `Sur les ${N} élèves d’un collège, les ${F(a, b)} mangent à la cantine. Ils sont {0} à manger à la cantine.`, trous: [nombre(a * N / b)], pourquoi: `(${N} ÷ ${b}) × ${a} = ${N / b} × ${a} = ${a * N / b} élèves.` }; },
    () => ({
      consigne: 'Complète la propriété.',
      html: `Prendre les ${F('<em>a</em>', '<em>b</em>')} d’une quantité, c’est {0} cette quantité par ${F('<em>a</em>', '<em>b</em>')}.`,
      trous: [mot('multiplier')], etiquettes: ['multiplier', 'diviser', 'additionner', 'soustraire'],
      pourquoi: `${F('<em>a</em>', '<em>b</em>')} de <em>Q</em> = ${F('<em>a</em>', '<em>b</em>')} × <em>Q</em>.`
    }),
    () => { const [a, b] = pick([[3, 5], [1, 4], [4, 5], [7, 10], [1, 2]]), C0 = pick([4000, 4500, 5000, 3000]); return { consigne: 'Résous le problème.', html: `Une batterie de ${dec(C0)} mAh est chargée aux ${F(a, b)}. Elle contient {0} mAh, soit {1} %.`, trous: [nombre(C0 * a / b), nombre(100 * a / b)], pourquoi: `(${dec(C0)} ÷ ${b}) × ${a} = ${dec(C0 * a / b)} et ${F(a, b)} = ${dec(100 * a / b)} %.` }; }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8) };

  /* ================= Dominos : un même nombre, plusieurs écritures ================= */
  const VALEURS = [[1, 2], [1, 4], [3, 4], [3, 2], [5, 2], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [6, 5], [7, 4], [5, 4], [2, 3], [1, 3], [5, 6], [3, 8], [7, 2], [9, 4], [5, 3]];
  /* Toutes les écritures possibles d'une valeur, chacune avec son type */
  function ecritures(n, d) {
    const v = n / d, out = [{ t: 'frac', html: F(n, d) }];
    const k = pick([2, 3, 4, 5]); out.push({ t: 'egale', html: F(n * k, d * k) });
    if (Number.isInteger(v * 100)) { out.push({ t: 'dec', html: dec(v) }); out.push({ t: 'pct', html: dec(v * 100) + ' %' }); }
    if (n < d && d <= 10) out.push({ t: 'disque', html: disque(d, n), pic: true });
    if (n > d) out.push({ t: 'mixte', html: `<span class="nowrap">${Math.floor(n / d)} + ${F(n % d, d)}</span>` });
    out.push({ t: 'quot', html: `${n} ÷ ${d}` });
    return out;
  }
  /* Renvoie { depart, main, chaine } : la chaîne a nb dominos à poser ; chaque domino = { g, d, vg, vd } */
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle(VALEURS).slice(0, nb + 2 + intrus);
    const chaineVals = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaineVals.map(([n, d]) => shuffle(ecritures(n, d)));
    // Le domino i relie la valeur i (moitié gauche) à la valeur i+1 (moitié droite).
    // Les deux moitiés qui se touchent montrent la même valeur sous deux écritures différentes.
    const dominos = [];
    for (let i = 0; i <= nb; i++) {
      const gauche = i === 0 ? W[0][0] : W[i][1] || W[i][0];
      const droite = W[i + 1][0];
      dominos.push({ g: gauche, d: droite, vg: chaineVals[i].join('/'), vd: chaineVals[i + 1].join('/') });
    }
    const pieges = autres.map(([n, d], j) => {
      const [p, q] = pick(chaineVals.filter((_, i) => i > 1));
      return { g: shuffle(ecritures(n, d))[0], d: shuffle(ecritures(p, q))[0], vg: `${n}/${d}`, vd: `${p}/${q}`, intrus: true };
    });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
})(window.MJ);
