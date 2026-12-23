/* Contenu mathématique du chapitre 10 de 5e « Calculer avec des fractions » (univers : l'orchestre).
   Source : la leçon de David « [cours]Calculer avec des fractions.tex » et sa fiche d'exercices (Drive, Mes cours de collège / 5e).
   MJ.Mus : outils du chapitre
     - calculs : ppcm, somme, explique (toutes les étapes d'un calcul), tirage de calculs faisables de tête, erreurs classiques ;
     - lecture des réponses tapées : 5/6 = 10/12, 1/2 = 0,5, 1 + 1/6 = 7/6, « 5/4 km » ; option « simplifier au maximum » ;
     - figures en SVG : le clavier (une unité = une octave partagée en touches), les notes de musique (ronde, blanche, noire…). */
(function (MJ) {
  const { frac: F, gcd, reduce, rand, pick, shuffle, lireNombre } = MJ.U;

  /* ---------- Calculs ---------- */
  const ppcm = (a, b) => a * b / gcd(a, b);
  const v = l => `<span class="or-var">${l}</span>`;               // lettre en italique arrondi
  /* Écriture d'un nombre : 6/1 -> 6 */
  const ecr = (n, d) => (d === 1 ? String(n) : F(n, d));
  const simple = (n, d) => ecr(...reduce(n, d));
  const txt = (n, d) => { const [a, b] = reduce(n, d); return b === 1 ? String(a) : `${a}/${b}`; };
  /* Un calcul : { n, d, m, e, s } représente n/d + m/e (s = 1) ou n/d − m/e (s = −1) */
  const signeTxt = s => (s > 0 ? '+' : '−');
  const calcul = c => `<span class="or-calc">${ecr(c.n, c.d)} ${signeTxt(c.s)} ${ecr(c.m, c.e)}</span>`;
  const resultat = c => { const D = ppcm(c.d, c.e); return [c.n * D / c.d + c.s * c.m * D / c.e, D]; };
  /* « = 4/9 » suivi de la forme simplifiée si elle est différente */
  const suite = (n, d) => { const [a, b] = reduce(n, d); return b === d ? F(n, d) : `${F(n, d)} = ${ecr(a, b)}`; };
  /* Toutes les étapes : 1/2 + 1/3 = 3/6 + 2/6 = 5/6 */
  function explique(c) {
    const [N, D] = resultat(c);
    const etape = c.d === D && c.e === D ? '' : `${F(c.n * D / c.d, D)} ${signeTxt(c.s)} ${F(c.m * D / c.e, D)} = `;
    return `<span class="or-etapes">${calcul(c)} = ${etape}${suite(N, D)}</span>`;
  }

  /* ---------- Tirage de calculs simples ----------
     genre : 'meme' (même dénominateur), 'multiple' (un dénominateur multiple de l'autre), 'quelconque' ; s = 1 ou −1. */
  const PAIRES = [[2, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [4, 6], [2, 7]];
  const numerateur = d => { let n; do { n = rand(1, d === 2 ? 3 : d + (Math.random() < .2 ? 2 : -1)); } while (gcd(n, d) !== 1); return n; };
  function tirer(genre, s = pick([1, 1, -1])) {
    for (;;) {
      let c;
      if (genre === 'meme') {
        const d = rand(3, 12), n = rand(1, d + 3), m = rand(1, d - 1);
        c = { n, d, m, e: d, s };
        if (n === d || (s < 0 && n <= m)) continue;
      } else {
        let d, e;
        if (genre === 'multiple') { d = rand(2, 6); e = d * rand(2, 5); if (e > 20) continue; } else [d, e] = pick(PAIRES);
        if (Math.random() < .5) [d, e] = [e, d];
        c = { n: numerateur(d), d, m: numerateur(e), e, s };
        if (s < 0 && resultat(c)[0] <= 0) c = { n: c.m, d: c.e, m: c.n, e: c.d, s };
      }
      if (resultat(c)[0] > 0) return c;
    }
  }
  /* Erreurs classiques (en [n, d]), de valeur différente de la bonne réponse et toutes différentes entre elles */
  function erreurs(c, combien = 3) {
    const [N, D] = resultat(c), out = [], egal = ([a, b], [x, y]) => a * y === b * x;
    const essai = (n, d) => { if (n > 0 && d > 0 && d !== 1 && !egal([n, d], [N, D]) && !out.some(o => egal(o, [n, d]))) out.push([n, d]); };
    if (c.s > 0) essai(c.n + c.m, c.d + c.e); else if (c.d !== c.e) essai(Math.abs(c.n - c.m), Math.abs(c.d - c.e));
    if (c.d !== c.e) essai(Math.abs(c.n + c.s * c.m), D);          // dénominateur changé, numérateurs oubliés
    essai(N, 2 * D);
    const suivantes = shuffle([[N + 1, D], [N - 1, D], [N + 2, D], [N - 2, D]]);
    suivantes.forEach(([n, d]) => essai(n, d));
    for (let k = 3; out.length < combien; k++) essai(N + k, D);
    return out.slice(0, combien);
  }
  /* Tous les calculs p ± q simples qui donnent n/d (pour les dominos) */
  const DENS = [2, 3, 4, 5, 6, 8, 10, 12];
  function calculsPour(n, d) {
    const out = [];
    for (const b of DENS) for (let a = 1; a < (b < 8 ? 2 * b : b); a++) {
      if (gcd(a, b) !== 1) continue;
      for (const s of [1, -1]) {
        const M = s * (n * b - a * d), E = d * b;                  // m/e = ±(n/d − a/b)
        if (M <= 0) continue;
        const [m, e] = reduce(M, E);
        if (e === 1 || !DENS.includes(e) || m >= e || ppcm(b, e) > 20) continue;
        out.push({ n: a, d: b, m, e, s });
      }
    }
    return out;
  }

  /* ---------- Réponses tapées ---------- */
  const lire = s => lireNombre(String(s).replace(/\s*(km|kg|cl|cm|[lmhg]|€|euros?|heures?|élèves?|eleves?|voix|places?|min(utes?)?|temps|ronde)\.?\s*$/i, ''));
  /* Un résultat n/d, sous toutes ses écritures. Options :
     irr : la fraction doit être simplifiée au maximum ; c : le calcul posé (pour expliquer l'erreur « on additionne tout ») ;
     msgs : { '3/8': 'message' } pour des erreurs prévues. */
  function rep(n, d = 1, { irr = false, c = null, msgs = {} } = {}) {
    return {
      rep: txt(n, d),
      check(s) {
        const x = lire(s);
        if (!x) return { ok: false, msg: 'Écris un nombre : une fraction (5/6) ou un entier.' };
        if (x.n * d === n * x.d) {
          if (irr && x.brut && x.forme === 'fraction' && gcd(x.brut[0], x.brut[1]) !== 1) return { ok: false, msg: 'C’est égal, mais on peut encore simplifier !' };
          return { ok: true };
        }
        for (const [k, m] of Object.entries(msgs)) { const y = lireNombre(k); if (y && x.n * y.d === y.n * x.d) return { ok: false, msg: m }; }
        if (c && c.s > 0 && x.n * (c.d + c.e) === (c.n + c.m) * x.d) return { ok: false, msg: 'On n’additionne jamais les dénominateurs !' };
        if (Math.abs(x.n / x.d - n / d) < 0.01) return { ok: false, msg: 'C’est une valeur approchée : écris plutôt une fraction.' };
        return { ok: false, msg: '' };
      }
    };
  }

  /* ---------- Figures ---------- */
  const O = '#2a1633', COUL = ['#e5484d', '#f2b632', '#2f8fd8', '#3aa76d'];
  /* Le clavier : chaque unité est partagée en D touches ; segs = [[nombre de touches, couleur?], …] coloriées à la suite */
  function clavier(D, segs, { classe = '', unites = 0, etiquettes = null, taille = 10, H = 58 } = {}) {
    const total = segs.reduce((s, x) => s + x[0], 0), U = Math.max(unites, Math.ceil(total / D), 1), W = 200, ecart = 14;
    const coul = []; segs.forEach(([n, c], i) => { for (let k = 0; k < n; k++) coul.push(c || COUL[i % 4]); });
    let s = '';
    for (let u = 0; u < U; u++) {
      const x0 = u * (W + ecart), w = W / D;
      for (let i = 0; i < D; i++) s += `<rect x="${x0 + i * w}" y="0" width="${w}" height="${H}" fill="${coul[u * D + i] || '#fff'}" stroke="${O}" stroke-width="2"/>`;
      s += `<rect x="${x0}" y="0" width="${W}" height="${H}" rx="5" fill="none" stroke="${O}" stroke-width="5"/>`;
    }
    let bas = 0;
    if (etiquettes) {                                              // un texte sous chaque segment (une seule unité)
      let x = 0; bas = taille + 5;
      segs.forEach(([n], i) => { const w = n * W / D; s += `<text x="${x + w / 2}" y="${H + taille + 4}" text-anchor="middle" class="or-svg-txt" font-size="${taille}">${etiquettes[i] || ''}</text>`; x += w; });
    }
    return `<svg class="or-clavier ${classe}" viewBox="-4 -4 ${U * W + (U - 1) * ecart + 8} ${H + 8 + bas}" role="img" aria-label="${U > 1 ? `${U} claviers partagés chacun` : 'Un clavier partagé'} en ${D} touches égales, ${total} touches coloriées">${s}</svg>`;
  }
  /* Les notes : durée en seizièmes de ronde */
  const NOTES = {
    blanche: { nom: 'blanche', n: 1, d: 2, t: 8 },
    noire: { nom: 'noire', n: 1, d: 4, t: 4 },
    croche: { nom: 'croche', n: 1, d: 8, t: 2 },
    double: { nom: 'double-croche', n: 1, d: 16, t: 1 }
  };
  function note(id, taille = 44) {
    const creuse = id === 'blanche' || id === 'ronde', crochets = { croche: 1, double: 2 }[id] || 0;
    let s = `<ellipse cx="16" cy="58" rx="12" ry="8.5" transform="rotate(-20 16 58)" fill="${creuse ? '#fff' : O}" stroke="${O}" stroke-width="4"/>`;
    if (id !== 'ronde') s += `<path d="M27 54 V8" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`;
    for (let i = 0; i < crochets; i++) s += `<path d="M27 ${9 + i * 13} q3 9 11 13 q6 5 2 14 q-1 -9 -13 -13 z" fill="${O}"/>`;
    return `<svg class="or-note" viewBox="0 0 46 72" width="${taille * 46 / 72}" height="${taille}" aria-hidden="true">${s}</svg>`;
  }

  MJ.Mus = { ppcm, v, ecr, simple, txt, calcul, resultat, explique, suite, tirer, erreurs, calculsPour, rep, lire, clavier, note, NOTES, COUL, O };

  /* =============== Contenu du chapitre =============== */
  const C = {};
  const f = F;

  /* ---------- Dominos : un calcul et son résultat ---------- */
  /* Calculs de tête : un dénominateur est multiple de l'autre, 10 au plus, et chaque fraction est plus petite que 1 */
  const facile = c => Math.max(c.d, c.e) <= 10 && ppcm(c.d, c.e) === Math.max(c.d, c.e) && c.n < c.d && c.m < c.e;
  const VALEURS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [5, 6], [1, 6], [3, 8], [5, 8], [3, 10], [7, 10], [9, 10], [7, 8], [5, 4], [7, 6], [4, 5], [3, 5], [2, 5]];
  const calculDom = ([n, d]) => { const L = calculsPour(n, d).filter(facile), diff = L.filter(c => c.d !== c.e); return { html: `<span class="or-dom">${calcul(pick(diff.length ? diff : L))}</span>` }; };
  const resultatDom = ([n, d]) => (Math.random() < .35 && d <= 10
    ? { html: clavier(d, [[n, '#e5484d']], { classe: 'or-clavier-dom' }), pic: true }
    : { html: Math.random() < .3 && d <= 6 ? f(2 * n, 2 * d) : f(n, d) });
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle(VALEURS).slice(0, nb + 2 + intrus), chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const cle = x => x.join('/'), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: resultatDom(chaine[i]), d: calculDom(chaine[i + 1]), vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    const pieges = autres.map(x => { const y = pick(chaine.slice(2)); return { g: resultatDom(x), d: calculDom(y), vg: cle(x), vd: cle(y), intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Fais le calcul au bout de la chaîne, puis accroche le domino dont la moitié gauche donne son résultat (fraction, fraction égale ou clavier colorié).',
    faux: 'Ce n’est pas le résultat du calcul : mets d’abord les deux fractions au même dénominateur.'
  };

  /* ---------- Tri : la mesure est-elle complète ? (somme < 1, = 1, > 1) ---------- */
  C.triItems = function (count = 12) {
    const items = [], vus = new Set(), but = { lt: 4, eq: 4, gt: count - 8 };
    while (items.length < count) {
      let c = tirer(pick(['meme', 'multiple', 'quelconque']), 1);
      if (Math.random() < .4) {                                    // une somme égale à 1, sur mesure
        const e = pick([4, 6, 8, 9, 10, 12]), k = pick([2, 3, 4, 5].filter(x => e % x === 0 && x < e)), d = e / k, n = rand(1, d - 1);
        if (d > 1 && gcd(n, d) === 1) c = { n, d, m: e - n * k, e, s: 1 };
      }
      const [N, D] = resultat(c), cat = N < D ? 'lt' : N > D ? 'gt' : 'eq', cle = `${c.n}/${c.d}+${c.m}/${c.e}`;
      if (!but[cat] || vus.has(cle)) continue;
      vus.add(cle); but[cat]--; items.push({ html: calcul(c), cat, c });
    }
    return shuffle(items);
  };
  C.triCategories = [
    { id: 'lt', label: '< 1', hint: 'mesure incomplète' },
    { id: 'eq', label: '= 1', hint: 'mesure complète' },
    { id: 'gt', label: '> 1', hint: 'mesure trop longue' }
  ];
  C.triExplain = it => `${explique(it.c)}, ${it.cat === 'eq' ? 'exactement 1 : la mesure est complète.' : it.cat === 'lt' ? 'plus petit que 1 : la mesure est incomplète.' : 'plus grand que 1 : la mesure est trop longue.'}`;
  C.triTextes = {
    titre: 'Partitions rangées !', parfait: 'Sans aucune erreur : quelle oreille !', reste: 'Partitions', unite: 'partition',
    consigne: 'Calcule chaque somme et glisse la partition sur le bon pupitre : plus petite que 1, égale à 1 ou plus grande que 1 ?',
    choisir: 'Touche maintenant un pupitre.', rate: 'Pas ce pupitre !', nomCible: 'Pupitre'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => `<span class="or-bul">${t}</span>`;
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...[...new Set(faux)].filter(x => x !== bon).slice(0, 3).map(x => ({ html: b(x), good: false }))]);
  const question = c => { const r = resultat(c); return { q: `${calcul(c)} = ?`, why: explique(c), choices: choix(simple(...r), erreurs(c).map(e => simple(...e))) }; };
  const QB = [
    () => question(tirer('meme', 1)), () => question(tirer('meme', -1)),
    () => question(tirer('multiple', 1)), () => question(tirer('multiple', -1)),
    () => question(tirer('quelconque', 1)), () => question(tirer('quelconque', -1)),
    () => { const d = rand(3, 10), n = rand(1, d - 1); return { q: `1 − ${f(n, d)} = ?`, why: `1 = ${f(d, d)}, donc 1 − ${f(n, d)} = ${suite(d - n, d)}.`, choices: choix(simple(d - n, d), erreurs({ n: d, d, m: n, e: d, s: -1 }).map(e => simple(...e))) }; },
    () => { const [d, e] = pick([[2, 3], [3, 4], [4, 6], [2, 5], [6, 9], [3, 5], [4, 10], [6, 8]]), D = ppcm(d, e); return { q: `Plus petit dénominateur commun<br><small>pour ${f(1, d)} et ${f(1, e)} ?</small>`, why: `${D} est le plus petit multiple commun à ${d} et ${e}.`, choices: choix(String(D), [d + e, D + d, D - 1, D + e, 2 * D + 1].filter(x => x % d || x % e).map(String)) }; },
    () => { const [n, d] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [1, 6], [3, 5]]), k = rand(2, 4); return { q: `${f(n, d)} = ${f('?', d * k)}`, why: `${d} × ${k} = ${d * k}, donc ${n} × ${k} = ${n * k}.`, choices: choix(String(n * k), [n + d * k - d, n * k + 1, n, d * k - n, n * k + 2].filter(x => x !== n * k).map(String)) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de la trompette', intro: 'Un calcul s’affiche en haut. Vise avec la trompette la bulle qui porte le bon résultat (simplifié).',
    feu: '🎺 En musique !', perdu: 'La trompette est à bout de souffle !', fini: 'Fin du morceau !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch10'] = C;
})(window.MJ);
