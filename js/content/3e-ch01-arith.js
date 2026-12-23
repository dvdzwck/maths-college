/* Contenu du chapitre 1 de 3e « Arithmétique et nombres premiers » (univers « L’Agence des codes secrets »).
   Ce fichier contient :
   - MJ.Arith : outils d'arithmétique (nombres premiers, diviseurs, décomposition, PGCD/PPCM pour les problèmes),
     écriture (2 340, 2³ × 3² × 5, fractions) et lecture des réponses tapées par l'élève :
       entier (2340 = 2 340), liste de nombres dans n'importe quel ordre (1; 2; 3 ou 1, 2, 3 ou 1 2 3),
       décomposition en produit de facteurs premiers dans n'importe quel ordre (2³ × 3 = 2^3*3 = 2×2×2×3 = 3 × 2³),
       fraction irréductible (17/7 ; une fraction égale mais encore simplifiable est signalée) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les mots (vrai/faux, définitions) utilisent MJ.Dec.mot (js/content/6e-ch08-decimaux.js, chargé avant).
   Source : la leçon de David « [cours]Arithmetique et nombres premiers » et sa fiche d'exercices corrigée
   (Drive, Mes cours de collège, 3e, chapitre 1). Les calculs restent faisables de tête. */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, gcd } = MJ.U;

  /* ================= Arithmétique ================= */
  const estPremier = n => {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let p = 2; p * p <= n; p++) if (n % p === 0) return false;
    return true;
  };
  const diviseurs = n => { const out = []; for (let k = 1; k <= n; k++) if (n % k === 0) out.push(k); return out; };
  /* Décomposition : 360 → [[2, 3], [3, 2], [5, 1]] */
  const decomp = n => {
    const out = []; let m = n;
    for (let p = 2; p * p <= m; p++) { let k = 0; while (m % p === 0) { m /= p; k++; } if (k) out.push([p, k]); }
    if (m > 1) out.push([m, 1]);
    return out;
  };
  /* Les facteurs un par un : 12 → [2, 2, 3] */
  const facteurs = n => decomp(n).flatMap(([p, k]) => Array(k).fill(p));
  const pgcd = gcd, ppcm = (a, b) => a / gcd(a, b) * b;
  const PREMIERS = Array.from({ length: 100 }, (_, i) => i).filter(estPremier);

  /* ================= Écriture ================= */
  const fmt = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const SUP = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /* 360 → « 2³ × 3² × 5 » ; o.developpe : « 2 × 2 × 2 × 3 × 3 × 5 » */
  const ecrDecomp = (n, o = {}) => (o.developpe ? facteurs(n).join(' × ') : decomp(n).map(([p, k]) => p + (k > 1 ? SUP[k] || '^' + k : '')).join(' × '));
  /* Une lettre de formule, en italique arrondi (pour ne pas la confondre avec ×) */
  const v = l => `<span class="ag-var">${l}</span>`;
  const frac = (n, d) => MJ.U.frac(n, d);

  /* ================= Lecture des réponses tapées ================= */
  const net = s => String(s == null ? '' : s).trim().replace(/[\u00a0\u202f]/g, ' ').replace(/(\d) (?=\d{3}\b)/g, '$1');
  /* Un entier : « 2 340 », « 2340 » ; null si ce n'est pas un entier */
  const lireEntier = s => {
    const t = net(s).replace(/\s+/g, '').replace(/[a-zéèêàùç]+$/i, '');
    return /^-?\d+$/.test(t) ? Number(t) : null;
  };
  const msgDe = (msgs, x) => (msgs && msgs[x]) || '';

  /* Trou entier. msgs : { valeur fausse : conseil } */
  const ent = (x, msgs = {}) => ({
    rep: fmt(x),
    check: s => {
      const n = lireEntier(s);
      if (n == null) { const r = lireNombre(s); return { ok: false, msg: r ? 'On attend un nombre entier.' : 'Écris un nombre entier.' }; }
      return n === x ? { ok: true } : { ok: false, msg: msgDe(msgs, n) };
    }
  });
  /* Trou « un nombre qui convient » : ok(n) → true / false ; rep : une réponse possible */
  const unNombre = (ok, rep, msg = '') => ({
    rep: fmt(rep),
    check: s => { const n = lireEntier(s); if (n == null) return { ok: false, msg: 'Écris un nombre entier.' }; return ok(n) ? { ok: true } : { ok: false, msg: typeof msg === 'function' ? msg(n) : msg }; }
  });
  /* Liste de nombres, dans n'importe quel ordre : « 1; 2; 3 », « 1, 2, 3 », « 1 2 3 », « 1 et 2 » */
  const lireListe = s => {
    const t = net(s).replace(/\bet\b/gi, ' ').replace(/[;,/|]+/g, ' ').trim();
    if (!t) return null;
    const morceaux = t.split(/\s+/);
    if (morceaux.some(m => !/^\d+$/.test(m))) return null;
    return morceaux.map(Number);
  };
  const liste = (vals, o = {}) => ({
    rep: vals.map(fmt).join(' ; '),
    check: s => {
      const l = lireListe(s);
      if (!l) return { ok: false, msg: 'Écris les nombres séparés par des points-virgules, par exemple 1 ; 2 ; 3.' };
      const attendu = new Set(vals), donne = new Set(l);
      const manque = vals.filter(x => !donne.has(x)), trop = [...donne].filter(x => !attendu.has(x));
      if (!manque.length && !trop.length) return { ok: true };
      if (trop.length) return { ok: false, msg: o.trop ? o.trop(trop) : `${trop.map(fmt).join(' ; ')} ne convien${trop.length > 1 ? 'nent' : 't'} pas.` };
      return { ok: false, msg: `Il en manque ${manque.length}.${o.aide ? ' ' + o.aide : ''}` };
    }
  });
  /* Décomposition tapée : « 2^3 × 3² × 5 », « 2*2*2*3*3*5 », « 5 × 3² × 2³ » → { facteurs: [2, 2, 2, 3, 3, 5] } ;
     null si illisible */
  const SUP_INV = { '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁰': '0' };
  const lireProduit = s => {
    let t = net(s).toLowerCase().replace(/\s+/g, '').replace(/\*\*/g, '^')
      .replace(/[¹²³⁴⁵⁶⁷⁸⁹⁰]+/g, m => '^' + [...m].map(c => SUP_INV[c]).join(''))
      .replace(/[×*x·.]/g, '×');
    if (t.includes('=')) t = t.split('=').pop();
    if (!t) return null;
    const out = [];
    for (const morceau of t.split('×')) {
      const m = morceau.match(/^\(?(\d+)\)?(?:\^(\d+))?$/);
      if (!m) return null;
      const p = Number(m[1]), k = m[2] ? Number(m[2]) : 1;
      if (k > 20) return null;
      for (let i = 0; i < k; i++) out.push(p);
    }
    return out;
  };
  /* Trou « décomposition en produit de facteurs premiers » de n (ordre libre, puissances ou non) */
  const produit = (n, o = {}) => ({
    rep: ecrDecomp(n),
    check: s => {
      const f = lireProduit(s);
      if (!f) return { ok: false, msg: 'Écris un produit, par exemple 2³ × 3 ou 2^3 × 3 ou 2 × 2 × 2 × 3.' };
      const pas = f.filter(x => !estPremier(x));
      const prod = f.reduce((a, b) => a * b, 1);
      if (prod !== n) return { ok: false, msg: `Ce produit vaut ${fmt(prod)}, pas ${fmt(n)}.` };
      if (pas.includes(1)) return { ok: false, msg: '1 n’est pas premier : on ne l’écrit pas dans la décomposition.' };
      if (pas.length) return { ok: false, msg: `${pas[0]} n’est pas premier : il faut encore le décomposer (${ecrDecomp(pas[0], { developpe: true })}).` };
      return { ok: true };
    }
  });
  /* Trou « fraction irréductible égale à n/d ». Accepte 17/7 ; un entier si le dénominateur vaut 1. */
  const fracIrr = (n, d) => {
    const g = gcd(n, d), N = n / g, D = d / g;
    return {
      rep: D === 1 ? String(N) : `${N}/${D}`,
      check: s => {
        const r = lireNombre(s);
        if (!r) return { ok: false, msg: 'Écris une fraction, par exemple 17/7.' };
        if (r.n * D !== N * r.d) return { ok: false, msg: 'Cette fraction n’est pas égale à la fraction de départ.' };
        if (r.forme === 'decimal' || r.forme === 'pourcent') return { ok: false, msg: 'On attend une fraction, pas un nombre décimal.' };
        if (r.brut && gcd(r.brut[0], r.brut[1]) > 1) return { ok: false, msg: `Tu peux encore simplifier par ${gcd(r.brut[0], r.brut[1])}.` };
        return { ok: true };
      }
    };
  };
  const ouiNon = (oui, msg = '') => MJ.Dec.mot(oui ? ['oui', 'vrai'] : ['non', 'faux'], Object.fromEntries((oui ? ['non', 'faux'] : ['oui', 'vrai']).map(m => [m, msg])));

  MJ.Arith = { estPremier, diviseurs, decomp, facteurs, pgcd, ppcm, PREMIERS, fmt, ecrDecomp, v, frac, lireEntier, lireListe, lireProduit, ent, unNombre, liste, produit, fracIrr, ouiNon };

  /* ================= Jeux de la page ================= */
  const C = {};
  const b = s => `<span class="ag-bul">${s}</span>`;

  /* ---------- Glisser-déposer : premier, pair ou impair non premier ---------- */
  const NON_PREMIERS_IMPAIRS = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 57, 63, 65, 69, 77, 81, 85, 87, 91, 93, 95, 99, 1];
  const PAIRS = [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 70, 74, 82, 86, 94, 98];
  const pourquoi = n => {
    if (n === 1) return '1 n’a qu’un seul diviseur : il n’est pas premier.';
    if (n === 2) return '2 est premier : c’est le seul nombre premier pair !';
    if (estPremier(n)) return `${n} n’a que deux diviseurs, 1 et ${n} : il est premier.`;
    const p = decomp(n)[0][0];
    return `${n} = ${p} × ${n / p} : il n’est pas premier.`;
  };
  C.triCategories = [
    { id: 'premier', label: 'Premier', hint: 'exactement 2 diviseurs' },
    { id: 'pair', label: 'Pair, pas premier', hint: 'divisible par 2' },
    { id: 'impair', label: 'Impair, pas premier', hint: 'un autre diviseur' }
  ];
  C.triItems = function (count = 12) {
    const prem = shuffle(PREMIERS.filter(p => p > 2)).slice(0, 3);
    const nums = [2, ...prem, ...shuffle(PAIRS).slice(0, 3), ...shuffle(NON_PREMIERS_IMPAIRS).slice(0, 5)];
    return shuffle(nums).slice(0, count).map(n => ({
      cat: estPremier(n) ? 'premier' : n % 2 === 0 ? 'pair' : 'impair',
      html: `<span class="ag-dossier-num">${n}</span>`, why: pourquoi(n)
    }));
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Dossiers classés !', parfait: 'Aucune erreur : digne d’un agent secret !', reste: 'Dossiers', unite: 'dossier',
    consigne: 'Glisse chaque dossier dans le bon tiroir : nombre premier, pair non premier ou impair non premier. Gare aux pièges comme 51 ou 91 !',
    choisir: 'Choisis maintenant un tiroir.', rate: 'Pas ce tiroir !', nomCible: 'Tiroir'
  };

  /* ---------- Dominos : un même nombre, plusieurs écritures ---------- */
  const VALS_DOM = [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 70, 72, 100];
  function ecrituresDom(n) {
    const div = diviseurs(n).filter(k => k > 2 && k * k <= n && k <= 10 && n / k <= 10);   // un produit des tables
    const k = div.length ? pick(div) : 2;
    const w = [
      { html: `<span class="ag-dom-nb">${fmt(n)}</span>` },
      { html: `<span class="ag-dom-dec">${ecrDecomp(n)}</span>` },
      { html: `<span class="ag-dom-txt">${k} × ${n / k}</span>` },
      { html: `<span class="ag-dom-dec">${ecrDecomp(n, { developpe: true })}</span>` }
    ];
    return [w[1], ...shuffle([w[0], w[2], facteurs(n).length <= 4 && ecrDecomp(n, { developpe: true }) !== ecrDecomp(n) ? w[3] : w[2]])];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle(VALS_DOM).slice(0, nb + 2 + intrus);
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaine.map(ecrituresDom);
    const dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: W[i][1 + (i % 2)], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(k)[1], d: ecrituresDom(cible)[0], vg: k, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche vaut le même nombre que la décomposition qui l’attend : le nombre, un produit ou une autre écriture.',
    faux: 'Ces deux moitiés ne valent pas le même nombre : calcule la décomposition (2³ = 8, 3² = 9).'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const [a, d] = pick([[50, 6], [38, 5], [45, 7], [29, 4], [60, 8], [75, 9], [100, 7], [83, 10], [47, 6]]); const q = Math.floor(a / d), r = a % d; return { q: `Division euclidienne<br><small>de ${a} par ${d} : le reste ?</small>`, why: `${a} = ${d} × ${q} + ${r}, avec ${r} < ${d}.`, choices: choix(b(r), [b(q), b(r + d), b(Math.max(0, r - 1)), b(r + 1)]) }; },
    () => { const [a, d] = pick([[50, 6], [38, 5], [45, 7], [29, 4], [60, 8], [75, 9], [65, 10], [47, 6]]); const q = Math.floor(a / d), r = a % d; return { q: `Division euclidienne<br><small>de ${a} par ${d} : le quotient ?</small>`, why: `${a} = ${d} × ${q} + ${r}, avec ${r} < ${d}.`, choices: choix(b(q), [b(r), b(q + 1), b(q - 1)]) }; },
    () => { const n = pick([12, 18, 20, 28, 30, 45, 50]); const ds = diviseurs(n); const pas = shuffle([7, 8, 9, 11, 12, 13, 14, 16].filter(k => n % k)).slice(0, 3); return { q: `Un diviseur de ${n} ?`, why: `Les diviseurs de ${n} : ${ds.join(' ; ')}.`, choices: choix(b(pick(ds.filter(k => k > 1 && k < n))), pas.map(b)) }; },
    () => { const k = pick([6, 7, 8, 9, 12, 15]); const m = k * rand(3, 9); return { q: `Un multiple de ${k} ?`, why: `${m} = ${k} × ${m / k}.`, choices: choix(b(m), [b(m + 1), b(m - 2), b(m + k - 1)].filter(x => x !== b(m))) }; },
    () => ({ q: 'Le seul nombre premier pair ?', why: '2 est premier (diviseurs 1 et 2) et c’est le seul pair.', choices: choix(b(2), [b(4), b(0), b(1)]) }),
    () => ({ q: '1 est-il un nombre premier ?', why: '1 n’a qu’un seul diviseur : il n’est pas premier.', choices: choix(b('non'), [b('oui')]) }),
    () => { const p = pick([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]); return { q: 'Lequel est premier ?', why: pourquoi(p), choices: choix(b(p), shuffle([51, 57, 91, 87, 49, 77, 39, 21, 27, 63, 33, 69, 93, 81]).slice(0, 3).map(b)) }; },
    () => { const n = pick([51, 57, 91, 87, 49, 77, 39, 21, 27, 63, 33, 69, 93]); const p = decomp(n)[0][0]; return { q: `${n} n’est pas premier :<br><small>${n} = ${p} × … ?</small>`, why: `${n} = ${p} × ${n / p}.`, choices: choix(b(n / p), [b(n / p + 2), b(n / p - 2), b(n / p + 4)]) }; },
    () => { const [n, dv] = pick([[2340, 9], [1350, 9], [4725, 9], [3051, 3], [2724, 4], [8505, 5], [1234, 2], [7016, 4], [5310, 10], [612, 9], [416, 4]]); return { q: `${fmt(n)} est divisible par ${dv} ?`, why: dv === 9 || dv === 3 ? `La somme des chiffres vaut ${String(n).split('').reduce((a, c) => a + +c, 0)}.` : dv === 4 ? `Les deux derniers chiffres : ${n % 100}.` : `Le chiffre des unités est ${n % 10}.`, choices: choix(b(n % dv === 0 ? 'oui' : 'non'), [b(n % dv === 0 ? 'non' : 'oui')]) }; },
    () => { const n = pick([253, 1234, 7016, 2724, 316, 950, 1352]); return { q: `${fmt(n)} est divisible par 4 ?`, why: `Les deux derniers chiffres forment ${n % 100}${n % 4 ? ', qui n’est pas un multiple de 4' : ' = 4 × ' + (n % 100) / 4}.`, choices: choix(b(n % 4 === 0 ? 'oui' : 'non'), [b(n % 4 === 0 ? 'non' : 'oui')]) }; },
    () => { const n = pick([12, 18, 20, 24, 28, 36, 40, 45, 50, 60, 72, 84, 90, 100]); const bon = ecrDecomp(n); const f = facteurs(n); const faux = [ecrDecomp(n * 2), ecrDecomp(n / f[0] * (f[0] === 2 ? 3 : 2)), `${f[0] * f[1]} × ${n / (f[0] * f[1])}`, ecrDecomp(n, { developpe: true }).replace(/^\d+ × /, '')]; return { q: `Décomposition de ${n} ?`, why: `${n} = ${ecrDecomp(n, { developpe: true })} = ${bon}.`, choices: choix(b(bon), faux.map(b)) }; },
    () => { const n = pick([12, 18, 20, 24, 36, 40, 45, 48, 60, 72, 75, 90]); return { q: `${ecrDecomp(n)} = ?`, why: `${ecrDecomp(n)} = ${ecrDecomp(n, { developpe: true })} = ${n}.`, choices: choix(b(n), [b(n + 6), b(n * 2), b(n - 4)]) }; },
    () => { const [n, d] = pick([[12, 18], [24, 36], [30, 45], [14, 21], [20, 30], [18, 24], [15, 25], [35, 50], [42, 56], [84, 126]]); const g = gcd(n, d), k = diviseurs(g).find(x => x > 1 && x < g); const faux = [frac(d / g, n / g), frac(n / g + 1, d / g), frac(n / g, d / g + 1)]; if (k) faux.unshift(frac(n / k, d / k)); return { q: `${frac(n, d)} irréductible ?`, why: `On simplifie par ${g} : ${n} ÷ ${g} = ${n / g} et ${d} ÷ ${g} = ${d / g}.`, choices: choix(b(frac(n / g, d / g)), faux.map(b)) }; },
    () => ({ q: 'Partager en paquets identiques :<br><small>on cherche un…</small>', why: 'Partager sans reste → un diviseur commun (souvent le plus grand).', choices: choix(b('diviseur commun'), [b('multiple commun')]) }),
    () => ({ q: 'Deux phares qui clignotent :<br><small>on cherche un…</small>', why: 'Des phénomènes périodiques qui se reproduisent ensemble → un multiple commun.', choices: choix(b('multiple commun'), [b('diviseur commun')]) }),
    () => { const [a, c] = pick([[4, 6], [6, 8], [6, 9], [10, 15], [4, 10], [8, 12], [9, 12], [6, 10]]); return { q: `Toutes les ${a} min et toutes les ${c} min :<br><small>ensemble dans combien de minutes ?</small>`, why: `Plus petit multiple commun de ${a} et ${c} : ${ppcm(a, c)}.`, choices: choix(b(ppcm(a, c)), [b(a * c), b(a + c), b(gcd(a, c))].filter(x => x !== b(ppcm(a, c)))) }; },
    () => { const [a, c] = pick([[12, 18], [20, 30], [24, 36], [16, 24], [15, 25], [18, 27], [14, 21]]); return { q: `${a} badges et ${c} stylos :<br><small>combien de mallettes identiques au maximum ?</small>`, why: `Plus grand diviseur commun de ${a} et ${c} : ${gcd(a, c)}.`, choices: choix(b(gcd(a, c)), [b(a + c), b(c - a), b(gcd(a, c) * 2), b(ppcm(a, c))]) }; },
    () => ({ q: 'Combien de nombres premiers<br><small>inférieurs à 20 ?</small>', why: '2, 3, 5, 7, 11, 13, 17, 19 : il y en a 8.', choices: choix(b(8), [b(9), b(10), b(7)]) })
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du laboratoire', intro: 'Une question s’affiche en haut. Vise avec le rayon de l’agence la bulle qui porte la bonne réponse.',
    feu: '🔦 Mission lancée !', perdu: 'Mission échouée !', fini: 'Fin de la mission !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch01'] = C;
})(window.MJ);
