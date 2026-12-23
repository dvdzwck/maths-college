/* Contenu du chapitre 3 de 5e « Calculer avec les nombres décimaux » (univers « L’Aéroport des calculs »).
   Ce fichier contient :
   - MJ.Aero : lecture d'une expression numérique tapée ou écrite dans le code (20 − (8 − 2,5) × 2 ; 3 x 4² ; 6/0,75),
     valeur, nature (somme, différence, produit, quotient), étapes du calcul, trous « nombre », « expression » et « parenthèses » ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Calculer avec les nombres decimaux.tex », les questions flash et la fiche d'exercices
   (Drive, 5e, dossier « Chapitre 3 - Calculer avec les nombres décimaux »). Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;

  /* ================= Nombres ================= */
  const rond = x => Math.round(x * 1e9) / 1e9;
  /* 1386.5 → « 1 386,5 » (espace insécable) */
  const fr = x => {
    const [e, d] = String(rond(Math.abs(x))).split('.');
    return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (d ? ',' + d : '');
  };
  const eg = (a, b) => Math.abs(a - b) < 1e-7;
  const euro = x => { const t = fr(x); return (/,\d$/.test(t) ? t + '0' : t) + '\u00a0€'; };   // 7,5 → 7,50 €
  const v = l => `<i class="m-var">${l}</i>`;                                                 // lettre en italique (x ≠ ×)

  /* ================= Expressions =================
     Arbre : { t: 'num', v } ; { t: 'op', op: '+' | '−' | '×' | '÷', a, b } ; { t: 'par', a } ; { t: 'pow', a, k } */
  const net = s => String(s == null ? '' : s).toLowerCase().replace(/\s/g, '').replace(/^[a-z]=/, '')
    .replace(/([\d)\]²³])(?!x)(?:€|[a-zà-öø-ÿ]+[²³23]?)$/, '$1')                               // unité à la fin : 15 €, 500 m²
    .replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/[x*·]/g, '×').replace(/[:/]/g, '÷').replace(/[-–]/g, '−')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/\./g, ',');
  function lire(brut) {
    const s = net(brut);
    let i = 0, faux = !s;
    const rate = () => { faux = true; return { t: 'num', v: 0 }; };
    function atome() {
      if (s[i] === '(') { i++; const a = somme(); if (s[i] !== ')') return rate(); i++; return { t: 'par', a }; }
      const m = s.slice(i).match(/^\d+(?:,\d+)?/);
      if (!m) return rate();
      i += m[0].length;
      return { t: 'num', v: Number(m[0].replace(',', '.')) };
    }
    function puissance() {
      const a = atome(), m = s.slice(i).match(/^\^(\d)/);
      if (!m) return a;
      i += 2;
      return { t: 'pow', a, k: Number(m[1]) };
    }
    function produit() {
      let a = puissance();
      while (!faux && ('×÷('.includes(s[i] || '?'))) { const op = s[i] === '(' ? '×' : s[i++]; a = { t: 'op', op, a, b: puissance() }; }   // 3(2 + 1) = 3 × (2 + 1)
      return a;
    }
    function somme() {
      let a = produit();
      while (!faux && ('+−'.includes(s[i] || '?'))) { const op = s[i++]; a = { t: 'op', op, a, b: produit() }; }
      return a;
    }
    const arbre = somme();
    return faux || i < s.length ? null : arbre;
  }
  const CALC = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
  /* Valeur d'un arbre ; f (facultatif) remplace chaque nombre par un autre, pour comparer deux expressions */
  const valeur = (n, f = x => x) => (n.t === 'num' ? f(n.v) : n.t === 'par' ? valeur(n.a, f) : n.t === 'pow' ? valeur(n.a, f) ** n.k : CALC[n.op](valeur(n.a, f), valeur(n.b, f)));
  const nombres = n => (n.t === 'num' ? [n.v] : [...nombres(n.a), ...(n.b ? nombres(n.b) : [])]);
  const nu = n => (n.t === 'par' ? nu(n.a) : n);
  const NATURES = { '+': 'somme', '−': 'différence', '×': 'produit', '÷': 'quotient' };
  const nature = s => NATURES[nu(lire(s)).op];
  const val = s => rond(valeur(lire(s)));

  /* Écriture d'un arbre ; les parenthèses extérieures deviennent des crochets : 3 × [10 − (2 + 5)] */
  const aPar = n => !!n && (n.t === 'par' || aPar(n.a) || aPar(n.b));
  const ecr = n => (n.t === 'num' ? fr(n.v) : n.t === 'par' ? (aPar(n.a) ? `[${ecr(n.a)}]` : `(${ecr(n.a)})`) : n.t === 'pow' ? ecr(n.a) + '⁰¹²³⁴⁵⁶⁷⁸⁹'[n.k] : `${ecr(n.a)} ${n.op} ${ecr(n.b)}`);
  /* Opérations que l'on a le droit de faire maintenant : leurs deux nombres sont connus. { n, prof (nombre de parenthèses autour) } */
  function pretes(n, prof = 0, out = []) {
    if (n.t === 'par') pretes(n.a, prof + 1, out);
    else if (n.t === 'pow') { if (n.a.t === 'num') out.push({ n, prof }); else pretes(n.a, prof, out); }
    else if (n.t === 'op') { if (n.a.t === 'num' && n.b.t === 'num') out.push({ n, prof }); else { pretes(n.a, prof, out); pretes(n.b, prof, out); } }
    return out;
  }
  /* Remplace l'opération `cible` par son résultat ; des parenthèses autour d'un seul nombre disparaissent */
  function reduire(n, cible) {
    if (n === cible) return { t: 'num', v: rond(valeur(n)) };
    if (n.t === 'num') return n;
    if (n.t === 'par') { const a = reduire(n.a, cible); return a.t === 'num' ? a : { t: 'par', a }; }
    if (n.t === 'pow') return { t: 'pow', a: reduire(n.a, cible), k: n.k };
    return { t: 'op', op: n.op, a: reduire(n.a, cible), b: reduire(n.b, cible) };
  }
  const rang = n => (n.t === 'pow' ? 3 : '×÷'.includes(n.op) ? 2 : 1);
  /* « 30 − 18 ÷ 3 × 2 = 30 − 6 × 2 = 30 − 12 = 18 » : une opération par étape, dans l'ordre du cours */
  function etapes(s) {
    let n = lire(s);
    const out = [ecr(n)];
    while (n.t !== 'num') {
      const L = pretes(n), max = Math.max(...L.map(p => p.prof * 10 + rang(p.n)));
      n = reduire(n, L.find(p => p.prof * 10 + rang(p.n) === max).n);
      out.push(ecr(n));
    }
    return out;
  }
  const detail = s => etapes(s).join(' = ') + '.';

  /* ================= Trous ================= */
  /* Nombre attendu : 2,5 = 2.50 = 5/2 = 2,5 € ; msgs : { 'réponse fausse': 'explication' } */
  const num = (rep, msgs = {}) => ({
    rep: fr(rep),
    check: s => {
      const n = lire(s);
      if (!n) return { ok: false, msg: 'Écris un nombre.' };
      const x = valeur(n);
      if (eg(x, rep)) {
        const fraction = n.t === 'op' && n.op === '÷' && n.a.t === 'num' && n.b.t === 'num' && Number.isInteger(n.a.v) && Number.isInteger(n.b.v) && !Number.isInteger(rond(x));
        return n.t === 'num' || fraction ? { ok: true } : { ok: false, msg: 'C’est égal, mais calcule jusqu’au bout.' };
      }
      const k = Object.keys(msgs).find(m => eg(Number(m), x));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Deux expressions disent-elles le même calcul ? On remplace les nombres de l'énoncé par d'autres, au hasard. */
  function memeCalcul(a, b) {
    for (let k = 0; k < 4; k++) {
      const m = new Map(), f = x => { if (!m.has(x)) m.set(x, 1 + Math.random() * 9); return m.get(x); };
      const x = valeur(a, f), y = valeur(b, f);
      if (!(Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(x)))) return false;
    }
    return true;
  }
  /* Diagnostic d'une expression tapée ou composée : { ok, msg } */
  function verifier(s, rep) {
    const n = lire(s), ref = lire(rep);
    if (!n) return { ok: false, msg: 'Je n’arrive pas à lire ce calcul : vérifie les signes et les parenthèses.' };
    if (memeCalcul(n, ref)) return { ok: true };
    if (n.t === 'num') return { ok: false, msg: 'Écris le calcul en une seule ligne, pas seulement un nombre.' };
    const x = valeur(n), aUtiliser = nombres(ref).filter(r => !nombres(n).some(y => eg(y, r)));
    if (aUtiliser.length) return { ok: false, msg: `Il manque un nombre de l’énoncé : ${fr(aUtiliser[0])}.` };
    if (eg(x, valeur(ref))) return { ok: false, msg: 'Le résultat tombe juste, mais ce calcul ne raconte pas l’énoncé.' };
    return { ok: false, msg: Number.isFinite(x) && x >= 0 ? `Ton calcul donne ${fr(Math.round(x * 100) / 100)}. Quelle opération doit être faite en premier ?` : 'Vérifie l’ordre des nombres.' };
  }
  const expr = rep => ({ rep, check: s => verifier(s, rep) });
  /* Placer des parenthèses dans `base` pour obtenir la valeur de `rep` */
  const parentheses = (base, rep) => {
    const sans = s => net(s).replace(/[()]/g, '');
    return {
      rep,
      check: s => {
        const n = lire(s);
        if (!n) return { ok: false, msg: 'Vérifie les parenthèses : chacune doit s’ouvrir et se fermer.' };
        if (sans(s) !== sans(base)) return { ok: false, msg: 'Recopie le calcul sans changer les nombres ni les signes, puis ajoute des parenthèses.' };
        const x = valeur(n);
        return eg(x, val(rep)) ? { ok: true } : { ok: false, msg: `Avec ces parenthèses, on trouve ${fr(x)}.` };
      }
    };
  };
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|au) /, '');
  const mot = (...ok) => ({ rep: ok[0], check: s => ({ ok: ok.some(m => sansArticle(m) === sansArticle(s)) }) });

  /* ================= Figures ================= */
  /* Rectangle partagé en deux (distributivité) : hauteur k, largeurs a et b ; moins: true → la bande b est retirée */
  function rectangle({ k, a, b, dansA = '', dansB = '', moins = false, total = '' }) {
    const W = 460, xa = 58, L = 380, lb = 120, y = 34, H = 110, la = L - lb, T = (x, yy, t, c = '#14324f', s = 19) => `<text x="${x}" y="${yy}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
    return `<svg class="av-rect" viewBox="0 0 ${W} 190" role="img" aria-label="Rectangle de hauteur ${k}, partagé en deux parties de largeurs ${a} et ${b}">
      ${moins ? '<defs><pattern id="avHach" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><path d="M0 0 V10" stroke="#d64545" stroke-width="4"/></pattern></defs>' : ''}
      <rect x="${xa}" y="${y}" width="${la}" height="${H}" fill="#a9dcff" stroke="#14324f" stroke-width="3"/><rect x="${xa + la}" y="${y}" width="${lb}" height="${H}" fill="${moins ? 'url(#avHach)' : '#ffd23f'}" stroke="#14324f" stroke-width="3"${moins ? ' stroke-dasharray="8 6"' : ''}/>
      ${T(28, y + H / 2 + 7, k)}${T(xa + la / 2, y + H + 26, a)}${T(xa + la + lb / 2, y + H + 26, b)}
      ${T(xa + la / 2, y + H / 2 + 7, dansA)}${moins && dansB ? `<rect x="${xa + la + 8}" y="${y + H / 2 - 16}" width="${lb - 16}" height="32" rx="8" fill="#fff"/>` : ''}${T(xa + la + lb / 2, y + H / 2 + 7, dansB, '#14324f', 17)}
      ${total ? `<path d="M${xa} 24 V16 H${xa + L} V24" fill="none" stroke="#14324f" stroke-width="2"/><rect x="${xa + L / 2 - 54}" y="2" width="108" height="26" fill="#fff" rx="6"/>${T(xa + L / 2, 22, total)}` : ''}</svg>`;
  }

  MJ.Aero = { fr, euro, eg, v, lire, valeur, val, nature, ecr, pretes, reduire, etapes, detail, num, expr, verifier, parentheses, mot, rectangle, nu };
  const C = {};

  /* ================= Tri : quelle est la nature du calcul ? ================= */
  C.triCategories = [
    { id: 'somme', label: 'Somme', hint: 'dernière opération : +' },
    { id: 'différence', label: 'Différence', hint: 'dernière opération : −' },
    { id: 'produit', label: 'Produit', hint: 'dernière opération : ×' },
    { id: 'quotient', label: 'Quotient', hint: 'dernière opération : ÷' }
  ];
  const ITEMS_TRI = ['5 + 2 × 3', '5 × 3 + 2', '4² + 1', '2 × 9,5 + 6', '12 ÷ 4 + 7',
    '18 − 6 ÷ 2', '20 − 3 × 5', '50 − (4 + 6)', '10 − 3²', '6 × 4 − 1',
    '(5 + 2) × 3', '5 × (3 + 2)', '4 × (8 − 3)', '(9 − 1) × 2', '7 × [5 − (1 + 2)]',
    '(18 − 6) ÷ 2', '(13 + 7) ÷ 4', '36 ÷ (6 − 2)', '20 ÷ (1 + 4)', '(4 + 5) ÷ 3'];
  C.triTous = ITEMS_TRI;
  C.triItems = function (count = 12) {
    const items = [];
    C.triCategories.forEach(c => shuffle(ITEMS_TRI.filter(t => nature(t) === c.id)).slice(0, count / 4).forEach(t => items.push({ cat: c.id, t, html: `<span class="av-bagage">${t}</span>` })));
    return shuffle(items);
  };
  C.triExplain = it => { const E = etapes(it.t), der = E[E.length - 2]; return `${it.t} : la dernière opération est ${der}, c’est ${it.cat === 'somme' || it.cat === 'différence' ? 'une' : 'un'} ${it.cat}.`; };
  C.triTextes = {
    titre: 'Bagages enregistrés !', parfait: 'Aucune erreur : tous les bagages partent vers le bon avion !', reste: 'Bagages', unite: 'bagage',
    consigne: 'Glisse chaque bagage sur le tapis qui donne la nature du calcul.', choisir: 'Choisis maintenant un tapis.', rate: 'Pas ce tapis !', nomCible: 'Tapis'
  };

  /* ================= Dominos : un même nombre, plusieurs calculs ================= */
  const FAMILLES = [
    ['2 + 3 × 4', '2 + 12', '14'], ['(2 + 3) × 4', '5 × 4', '20'], ['20 − 8 ÷ 2', '20 − 4', '16'], ['(20 − 8) ÷ 2', '12 ÷ 2', '6'],
    ['7 × 102', '700 + 14', '714'], ['8 × 9,9', '80 − 0,8', '79,2'], ['3,7 × 8 + 3,7 × 2', '3,7 × 10', '37'], ['6 × 101', '600 + 6', '606'], ['4 × 99', '400 − 4', '396'],
    ['3 ÷ 0,2', '30 ÷ 2', '15'], ['1,2 ÷ 0,4', '12 ÷ 4', '3'], ['0,56 ÷ 0,07', '56 ÷ 7', '8'], ['9 ÷ 0,3', '90 ÷ 3', '30'],
    ['7²', '7 × 7', '49'], ['5³', '5 × 5 × 5', '125'], ['3 × 4²', '3 × 16', '48'], ['(3 × 4)²', '12²', '144'], ['0,3²', '0,3 × 0,3', '0,09'], ['10³', '10 × 10 × 10', '1 000']
  ];
  const dom = t => ({ html: `<span class="av-dom">${t}</span>` });
  C.dominosFamilles = FAMILLES;
  C.dominos = function (nb = 8, intrus = 2) {
    const E = shuffle(FAMILLES.map((f, i) => ({ i, t: shuffle(f) })));
    const chaine = E.slice(0, nb + 2), autres = E.slice(nb + 2, nb + 2 + intrus), dominos = [];
    for (let k = 0; k <= nb; k++) dominos.push({ g: dom(chaine[k].t[1]), d: dom(chaine[k + 1].t[0]), vg: chaine[k].i, vd: chaine[k + 1].i });
    const pieges = autres.map(f => { const c = pick(chaine.slice(2)); return { g: dom(f.t[0]), d: dom(c.t[2]), vg: f.i, vd: c.i, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend.',
    faux: 'Ces deux moitiés ne sont pas égales : calcule chacune en respectant les priorités.'
  };

  /* ================= Jeu de bulles : les montgolfières ================= */
  const B = (q, bon, faux, why) => {
    const T = x => (typeof x === 'number' ? fr(x) : x), vus = new Set([T(bon)]), L = [{ html: T(bon), good: true }];
    const reserve = typeof bon === 'number' ? [bon + 1, bon + 2, bon * 10, bon + 10] : [];
    [...shuffle(faux), ...reserve].forEach(f => { const t = T(f); if (L.length < 4 && !vus.has(t) && !(typeof f === 'number' && f < 0)) { vus.add(t); L.push({ html: t, good: false }); } });
    return { q, why, choices: shuffle(L) };
  };
  const QB = [
    () => { const a = rand(2, 9), b = rand(2, 5), c = rand(2, 6), e = `${a} + ${b} × ${c}`; return B(`${e} = ?`, a + b * c, [(a + b) * c, a + b + c, a * b + c], detail(e)); },
    () => { const a = rand(1, 5), b = rand(1, 5), c = rand(2, 6), e = `(${a} + ${b}) × ${c}`; return B(`${e} = ?`, (a + b) * c, [a + b * c, a + b + c, a * c + b], detail(e)); },
    () => { const c = pick([2, 3, 4, 5]), q = rand(2, 5), a = pick([20, 30, 40]), e = `${a} − ${c * q} ÷ ${c}`; return B(`${e} = ?`, a - q, [rond((a - c * q) / c), a - c * q, a + q], detail(e)); },
    () => { const [b, c] = pick([[5, 2], [8, 3], [6, 4], [7, 1]]), a = pick([15, 20, 30]), e = `${a} − ${b} + ${c}`; return B(`${e} = ?`, a - b + c, [a - b - c, a + b - c], `On calcule de gauche à droite : ${detail(e)}`); },
    () => { const s = pick(ITEMS_TRI), n = nature(s); return B(`${s}<br>est…`, `${/^[sd]/.test(n) ? 'une' : 'un'}<br>${n}`, Object.values(NATURES).filter(x => x !== n).map(x => `${/^[sd]/.test(x) ? 'une' : 'un'}<br>${x}`), `La dernière opération à faire donne la nature : c’est ${/^[sd]/.test(n) ? 'une' : 'un'} ${n}.`); },
    () => { const k = rand(3, 9), [n, d, s] = pick([[101, 1, '+'], [102, 2, '+'], [99, 1, '−'], [98, 2, '−']]), r = k * n; return B(`${k} × ${n} = ?`, r, [s === '+' ? k * 100 + d : k * 100 - d, s === '+' ? k * 100 - k * d : k * 100 + k * d, k * 100 + k * d * 10], `${k} × (100 ${s} ${d}) = ${k * 100} ${s} ${k * d} = ${fr(r)}.`); },
    () => { const k = rand(3, 9), r = rond(k * 9.9); return B(`${k} × 9,9 = ?`, r, [k * 10 - 0.1, k * 10 - k, rond(k * 9 + 0.9)].map(rond), `${k} × (10 − 0,1) = ${k * 10} − ${fr(k / 10)} = ${fr(r)}.`); },
    () => { const k = pick([3.7, 4.2, 2.5, 6.3, 1.8]), [a, b] = pick([[7, 3], [8, 2], [6, 4]]); return B(`${fr(k)} × ${a} + ${fr(k)} × ${b}`, rond(k * 10), [rond(k * 100), k, rond(k * a * b)], `On factorise : ${fr(k)} × (${a} + ${b}) = ${fr(k)} × 10 = ${fr(k * 10)}.`); },
    () => { const d = rand(2, 9), q = rand(2, 9), a = rond(d * q / 10), b = d / 10; return B(`${fr(a)} ÷ ${fr(b)} = ?`, q, [q / 10, q * 10, q + 2], `On multiplie les deux nombres par 10 : ${d * q} ÷ ${d} = ${q}.`); },
    () => { const a = rand(3, 12), [d, m] = pick([[0.5, 2], [0.1, 10], [0.2, 5]]); return B(`${a} ÷ ${fr(d)} = ?`, a * m, [rond(a * d), rond(a / 10), a * m * 10], `${a * 10} ÷ ${fr(d * 10)} = ${a * m}. Diviser par un nombre plus petit que 1 agrandit.`); },
    () => { const n = rand(3, 12); return B(`${n}² = ?`, n * n, [n * 2, n * n + n, n + 2, (n - 1) * (n - 1)], `${n}² = ${n} × ${n} = ${n * n}.`); },
    () => { const n = pick([2, 3, 4, 5, 10]); return B(`${n}³ = ?`, n ** 3, [n * 3, n * n, n + 3], `${n}³ = ${n} × ${n} × ${n} = ${fr(n ** 3)}.`); },
    () => { const a = pick([2, 3, 5]), n = pick([2, 3, 4, 5, 10]); return B(`${a} × ${n}² = ?`, a * n * n, [(a * n) ** 2, a * n * 2, a + n * n], `Le carré est prioritaire : ${a} × ${n * n} = ${a * n * n}.`); }
  ];
  let sac = [];
  C.bubbleQuestions = QB;
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Le meeting des montgolfières', intro: 'Un calcul s’affiche en haut. Oriente la manche à air et souffle sur la montgolfière qui porte la bonne réponse, avant qu’elle s’envole.',
    feu: '🎈 Que le vent se lève !', perdu: 'Le vent est tombé !', fini: 'Le meeting est terminé !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch03'] = C;
})(window.MJ);
