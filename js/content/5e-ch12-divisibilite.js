/* Contenu du chapitre 12 de 5e « Utiliser la divisibilité et les nombres premiers » (univers « L’Enquête des nombres suspects »).
   Ce fichier contient :
   - MJ.Enq : outils du chapitre (division euclidienne, critères de divisibilité et leurs explications, figures de carreaux et de perles,
     décomposition tapée sans puissances obligatoires, indices du portrait-robot, plaques effacées) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   L'arithmétique (nombres premiers, diviseurs, lecture des listes et des produits) vient de MJ.Arith (js/content/3e-ch01-arith.js, chargé avant).
   Source : la leçon de David « [cours]Utiliser la divisibilite et les nombres premiers », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 5e, chapitre 12). Les calculs restent faisables de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { estPremier, diviseurs, facteurs, fmt, PREMIERS } = MJ.Arith;

  /* ================= Outils ================= */
  const chiffres = n => String(n).split('').map(Number);
  const somme = n => chiffres(n).reduce((a, b) => a + b, 0);
  /* 60 → « 2 × 2 × 3 × 5 » : en 5e, la leçon écrit tous les facteurs */
  const dev = n => facteurs(n).join(' × ');
  /* Pourquoi n est (ou n'est pas) divisible par d, avec les critères de la leçon */
  function critere(n, d) {
    const u = n % 10, oui = n % d === 0;
    if (d === 2) return `Le chiffre des unités de ${fmt(n)} est ${u} : ${oui ? 'le nombre est pair' : 'le nombre est impair'}.`;
    if (d === 5) return `Le chiffre des unités de ${fmt(n)} est ${u}${oui ? '' : ' : ce n’est ni 0 ni 5'}.`;
    if (d === 10) return `Le chiffre des unités de ${fmt(n)} est ${u}${oui ? '' : ' : ce n’est pas 0'}.`;
    if (d === 3 || d === 9) return `${chiffres(n).join(' + ')} = ${somme(n)}, ${oui ? `divisible par ${d}` : `pas divisible par ${d}`}.`;
    return oui ? `${fmt(n)} = ${d} × ${n / d}.` : `${fmt(n)} = ${d} × ${Math.floor(n / d)} + ${n % d} : le reste n’est pas nul.`;
  }
  const pourquoiPremier = n => {
    if (n === 1) return '1 n’a qu’un seul diviseur : il n’est pas premier.';
    if (estPremier(n)) return `${n} n’a que deux diviseurs, 1 et ${n} : il est premier.`;
    const p = facteurs(n)[0];
    return `${n} = ${p} × ${n / p} : il n’est pas premier.`;
  };
  /* Trou « décomposition en produit de facteurs premiers » : ordre libre, avec ou sans puissances */
  const produit = n => {
    const t = MJ.Arith.produit(n);
    return { rep: dev(n), check: s => { const r = t.check(s); return !r.ok && /2³/.test(r.msg || '') ? { ok: false, msg: 'Écris un produit, par exemple 2 × 2 × 3.' } : r; } };
  };

  /* Un rectangle de l × c carreaux (situation de la leçon) */
  const rectangle = (l, c, o = {}) => {
    const t = o.t || 18;
    let s = '';
    for (let i = 0; i < l; i++) for (let j = 0; j < c; j++) s += `<rect x="${3 + j * t}" y="${3 + i * t}" width="${t}" height="${t}" fill="${o.fill || '#e9b44c'}" stroke="#2a1f1a" stroke-width="2"/>`;
    return `<svg class="dt-carreaux" viewBox="0 0 ${c * t + 6} ${l * t + 6}" style="width:${(c * t + 6) * (o.k || 1)}px" role="img" aria-label="Rectangle de ${l} rangée${l > 1 ? 's' : ''} de ${c} carreaux">${s}</svg>`;
  };

  /* ---------- Portrait-robot : 8 suspects, 3 indices, un seul coupable ---------- */
  const IND = [
    { t: 'est divisible par 2', ok: n => n % 2 === 0, d: 2 }, { t: 'n’est pas divisible par 2', ok: n => n % 2 !== 0, d: 2 },
    { t: 'est divisible par 3', ok: n => n % 3 === 0, d: 3 }, { t: 'n’est pas divisible par 3', ok: n => n % 3 !== 0, d: 3 },
    { t: 'est divisible par 5', ok: n => n % 5 === 0, d: 5 }, { t: 'n’est pas divisible par 5', ok: n => n % 5 !== 0, d: 5 },
    { t: 'est divisible par 9', ok: n => n % 9 === 0, d: 9 }, { t: 'n’est pas divisible par 9', ok: n => n % 9 !== 0, d: 9 },
    { t: 'est divisible par 10', ok: n => n % 10 === 0, d: 10 },
    { t: 'est un multiple de 7', ok: n => n % 7 === 0, d: 7 }, { t: 'est un multiple de 4', ok: n => n % 4 === 0, d: 4 },
    { t: 'est un diviseur de 60', ok: n => 60 % n === 0, dv: 60 }, { t: 'est un diviseur de 36', ok: n => 36 % n === 0, dv: 36 }, { t: 'est un diviseur de 100', ok: n => 100 % n === 0, dv: 100 },
    { t: 'est un nombre premier', ok: estPremier, p: true }, { t: 'n’est pas un nombre premier', ok: n => !estPremier(n), p: true }
  ];
  const cle = i => (i.p ? 'p' : i.dv ? 'dv' : 'd' + i.d);
  const expliqueIndice = (i, n) => (i.p ? pourquoiPremier(n)
    : i.dv ? (i.dv % n === 0 ? `${i.dv} = ${n} × ${i.dv / n} : ${n} est un diviseur de ${i.dv}.` : `${n} n’est pas un diviseur de ${i.dv} : ${i.dv} = ${n} × ${Math.floor(i.dv / n)} + ${i.dv % n}.`)
      : critere(n, i.d));
  /* Nombres de 2 à 60, ou jusqu'à 99 et 3 chiffres quand aucun indice ne demande « premier » ou « diviseur de » */
  function affaire(grand) {
    for (;;) {
      const indices = shuffle(IND).slice(0, 3);
      if (new Set(indices.map(cle)).size < 3) continue;
      const petit = indices.some(i => i.p || i.dv);
      if (grand && petit) continue;
      const vus = new Set();
      while (vus.size < 8) vus.add(petit ? rand(2, 60) : grand ? rand(101, 999) : rand(10, 99));
      if (petit && vus.has(49)) continue;   // aucun critère de la leçon ne montre que 49 n'est pas premier
      const nums = [...vus];
      const etapes = [nums];
      indices.forEach(i => etapes.push(etapes[etapes.length - 1].filter(i.ok)));
      const [, a, b, c] = etapes.map(e => e.length);
      if (c === 1 && a <= 6 && a >= 4 && b < a && b >= 2) return { nums, indices, etapes, coupable: etapes[3][0] };
    }
  }

  /* ---------- Plaques effacées : un chiffre manquant et un ou deux critères ---------- */
  function plaque(niveau) {
    for (;;) {
      const ds = niveau === 1 ? [pick([2, 5, 10, 3])] : niveau === 2 ? [pick([3, 9])] : pick([[2, 5], [2, 3], [5, 3], [2, 9], [5, 9], [3, 9]]);
      const long = 3, bout = ds.some(d => [2, 5, 10].includes(d));
      const pos = bout ? long - 1 : rand(1, long - 1);
      const c = Array.from({ length: long }, () => rand(1, 9));
      const val = x => Number(c.map((y, i) => (i === pos ? x : y)).join(''));
      const sols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => ds.every(d => val(x) % d === 0));
      if (sols.length) return { c, pos, ds, sols, val };
    }
  }

  /* ---------- Filature : quatre sortes de consignes pour les portes ---------- */
  const consignePorte = () => pick([
    () => { const k = pick([4, 6, 7, 8, 9]); return { t: `un multiple de ${k}`, ok: n => n % k === 0, bon: () => k * rand(2, 9), faux: () => { const m = k * rand(2, 9); return m + pick([-1, 1, 2, -2]); }, why: n => critere(n, k) }; },
    () => { const k = pick([24, 30, 36, 40, 60]), ds = diviseurs(k).filter(x => x > 1 && x < k); return { t: `un diviseur de ${k}`, ok: n => k % n === 0, bon: () => pick(ds), faux: () => pick([7, 9, 11, 14, 16, 18, 21, 22, 25, 26, 28, 32].filter(x => k % x)), why: n => expliqueIndice({ dv: k }, n) }; },
    () => ({ t: 'un nombre premier', ok: estPremier, bon: () => pick(PREMIERS.filter(p => p < 60)), faux: () => pick([1, 9, 15, 21, 25, 27, 33, 35, 39, 45, 51, 55, 57, 4, 8, 14, 26, 38]), why: pourquoiPremier }),
    () => { const d = pick([3, 9]); return { t: `un nombre divisible par ${d}`, ok: n => n % d === 0, bon: () => d * rand(d === 9 ? 12 : 35, d === 9 ? 60 : 150), faux: () => { let n; do { n = rand(101, 560); } while (n % d === 0); return n; }, why: n => critere(n, d) }; }
  ])();

  MJ.Enq = { chiffres, somme, dev, critere, pourquoiPremier, produit, rectangle, affaire, expliqueIndice, plaque, consignePorte };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : 3 et 9 grâce à la somme des chiffres ---------- */
  C.triCategories = [
    { id: 'neuf', label: 'Par 9', hint: 'divisible par 9 (et donc par 3)' },
    { id: 'trois', label: 'Par 3 seulement', hint: 'divisible par 3, pas par 9' },
    { id: 'non', label: 'Ni 3, ni 9', hint: 'pas divisible par 3' }
  ];
  const catDe = n => (n % 9 === 0 ? 'neuf' : n % 3 === 0 ? 'trois' : 'non');
  C.triItems = function (count = 12) {
    const par = { neuf: new Set(), trois: new Set(), non: new Set() }, q = count / 3;
    while (Object.values(par).some(s => s.size < q)) {
      const n = pick([() => rand(100, 999), () => rand(1000, 9999), () => rand(40, 99)])(), s = par[catDe(n)];
      if (s.size < q && somme(n) <= 21) s.add(n);
    }
    return shuffle(Object.entries(par).flatMap(([cat, s]) => [...s].map(n => ({ cat, html: `<span class="dt-indice-num">${fmt(n)}</span>`, n }))));
  };
  C.triExplain = it => `${chiffres(it.n).join(' + ')} = ${somme(it.n)} : ${it.cat === 'neuf' ? 'divisible par 9, donc aussi par 3' : it.cat === 'trois' ? 'divisible par 3, mais pas par 9' : 'pas divisible par 3, donc pas par 9'}.`;
  C.triTextes = {
    titre: 'Preuves classées !', parfait: 'Aucune erreur : l’inspecteur Minuit ronronne de plaisir !', reste: 'Preuves', unite: 'preuve',
    consigne: 'Additionne les chiffres de chaque preuve, puis glisse-la dans la bonne boîte.',
    choisir: 'Choisis maintenant une boîte.', rate: 'Pas cette boîte !', nomCible: 'Boîte'
  };

  /* ---------- Dominos : un même nombre, plusieurs écritures ---------- */
  const NOMBRES = [12, 15, 17, 18, 19, 20, 23, 24, 28, 29, 30, 31, 35, 36, 37, 40, 41, 42, 43, 45, 47, 50, 53, 60];
  const avant = n => { let p = n - 1; while (!estPremier(p)) p--; return p; };
  function ecritures(n) {
    const d = pick([4, 5, 6, 7, 8, 9].filter(k => n % k && n > 2 * k));
    const euclide = { html: `<span class="dt-dom-calc">${d} × ${Math.floor(n / d)} + ${n % d}</span>` };
    const speciale = estPremier(n)
      ? { html: `<span class="dt-dom-txt">le nombre premier juste après ${avant(n)}</span>` }
      : { html: `<span class="dt-dom-fact">${dev(n)}</span>` };
    const nombre = { html: `<span class="dt-dom-nb">${n}</span>` };
    return Math.random() < .5 ? [nombre, speciale] : Math.random() < .5 ? [euclide, nombre] : [speciale, euclide];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle(NOMBRES).slice(0, nb + 2 + intrus), chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaine.map(ecritures), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecritures(k)[1], d: ecritures(cible)[0], vg: k, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche vaut le même nombre : un calcul, un produit de facteurs premiers ou une devinette.',
    faux: 'Ces deux moitiés ne valent pas le même nombre. Dans 6 × 7 + 5, on commence par la multiplication.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="dt-bul">${s}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f)) && !(f < 0)) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const division = () => { const d = rand(4, 9), q = rand(4, 10), r = rand(1, d - 1); return { d, q, r, n: d * q + r }; };
  const QB = [
    () => { const { d, q, r, n } = division(); return { q: `Le reste de ${n} ÷ ${d} ?`, why: `${n} = ${d} × ${q} + ${r}.`, choices: choix(r, [q, r + 1, r + d, r - 1, r + 2]) }; },
    () => { const { d, q, r, n } = division(); return { q: `Le quotient de ${n} ÷ ${d} ?<br><small>(division euclidienne)</small>`, why: `${n} = ${d} × ${q} + ${r}.`, choices: choix(q, [q + 1, q - 1, r, q + 2]) }; },
    () => { const { d, q, r, n } = division(); return { q: `${n} = ${d} × ${q} + … ?`, why: `${d} × ${q} = ${d * q} et ${n} − ${d * q} = ${r}.`, choices: choix(r, [r + 1, r + 2, r - 1, d]) }; },
    () => { const k = pick([6, 7, 8, 9, 11]), m = k * rand(3, 9); return { q: `Un multiple de ${k} ?`, why: `${m} = ${k} × ${m / k}.`, choices: choix(m, [m + 1, m - 1, m + 2, m - 2]) }; },
    () => { const n = pick([18, 24, 30, 36, 40, 42, 45]); return { q: `Un diviseur de ${n} ?`, why: `Les diviseurs de ${n} : ${diviseurs(n).join(' ; ')}.`, choices: choix(pick(diviseurs(n).filter(x => x > 1 && x < n)), shuffle([4, 7, 8, 11, 13, 14, 16, 20, 25, 90, 48].filter(x => n % x))) }; },
    () => { const [d, n] = pick([[7, 63], [9, 72], [8, 56], [6, 54], [5, 45]]); return { q: `${n} = ${d} × ${n / d}<br><small>donc ${d} est un … de ${n}</small>`, why: `Le petit nombre est le diviseur, le grand est le multiple.`, choices: choix('diviseur', ['multiple', 'reste', 'quotient']) }; },
    () => { const d = pick([2, 5, 10]); let bon; do { bon = rand(12, 99) * d; } while (d === 5 && bon % 10 === 0); const f = [11, 21, 33, 47, 59, 73, 87, 91].map(x => x + 100 * rand(1, 8)); return { q: `Divisible par ${d} ?`, why: critere(bon, d), choices: choix(bon, f) }; },
    () => { const d = pick([3, 9]); let bon; do { bon = rand(101, 700); } while (bon % d || somme(bon) > 18); const f = []; while (f.length < 5) { const x = rand(101, 700); if (x % 3) f.push(x); } return { q: `Divisible par ${d} ?<br><small>pense à la somme des chiffres</small>`, why: critere(bon, d), choices: choix(bon, f) }; },
    () => { const p = pick(PREMIERS.filter(x => x > 10 && x < 60)); return { q: 'Lequel est premier ?', why: pourquoiPremier(p), choices: choix(p, [1, 9, 15, 21, 27, 33, 35, 39, 45, 51, 57]) }; },
    () => ({ q: 'Le seul nombre premier pair ?', why: '2 n’a que deux diviseurs, 1 et 2. Les autres nombres pairs sont divisibles par 2.', choices: choix(2, [0, 1, 4]) }),
    () => ({ q: 'Un nombre premier a exactement…', why: 'Un nombre premier a exactement deux diviseurs : 1 et lui-même.', choices: choix('2 diviseurs', ['1 diviseur', '3 diviseurs', '0 diviseur']) }),
    () => { const n = pick([12, 18, 20, 28, 30, 42, 45, 50]); const f = facteurs(n); return { q: `${n} en facteurs premiers ?`, why: `${n} = ${dev(n)}.`, choices: choix(dev(n), [`${f[0] * f[1]} × ${n / (f[0] * f[1])}`, `${f[0]} × ${n / f[0]}`, dev(n * 2), dev(n + (n % 2 ? 3 : 4))].filter(x => x !== dev(n))) }; },
    () => { const n = pick([12, 18, 20, 30, 42, 50, 60, 70, 90]); return { q: `${dev(n)} = ?`, why: `${dev(n)} = ${n}.`, choices: choix(n, [n + 6, n + 10, n * 2, facteurs(n).reduce((x, y) => x + y, 0)]) }; },
    () => { const n = pick([15, 21, 33, 35, 39, 51, 55, 57]); const p = facteurs(n)[0]; return { q: `${n} n’est pas premier :<br>il est divisible par… ?`, why: pourquoiPremier(n), choices: choix(p, [2, 4, 9, 6, 8].filter(x => n % x)) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du brouillard', intro: 'Dans le brouillard flottent de drôles de bulles. Lis la question en haut et éclaire avec ta lampe la bulle qui porte la bonne réponse.',
    feu: '🔦 Allumer la lampe !', perdu: 'La piste est perdue !', fini: 'Le brouillard se lève !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch12'] = C;
})(window.MJ);
