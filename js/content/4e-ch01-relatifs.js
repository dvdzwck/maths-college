/* Contenu du chapitre 1 de 4e « Nombres relatifs » (univers « Le Sous-marin des abysses »).
   Ce fichier contient :
   - MJ.Abys : produits et quotients de nombres relatifs (écriture, explications), signe d'un produit de plusieurs facteurs,
     enchaînements d'opérations sous forme d'arbre (affichage, opérations possibles, calcul étape par étape) ;
   - le jeu de tri et les questions du jeu de bulles.
   Les nombres sont manipulés en MILLIÈMES ENTIERS, comme dans MJ.Dec et MJ.Som (−2,5 → −2500). À charger après MJ.Som (5e, chapitre 16).
   Source : la leçon de David « [cours]Nombres relatifs.pdf » (Drive, 4e, chapitre 1). */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { ecr, nw, somme, pourquoiAdd, pourquoiSou } = MJ.Som;
  const K = 1000;

  /* ================= Écriture ================= */
  const p = m => nw(m < 0 ? `(${ecr(m)})` : ecr(m));                       // « (−3) » ou « 5 », comme dans la leçon de 4e
  const mul = (a, b) => Math.round(a * b / K), quo = (a, b) => Math.round(a * K / b);
  const fois = L => L.map(p).join(' × ');                                  // (−7) × 3
  const div = (a, b) => `${p(a)} ÷ ${p(b)}`;
  const fr = (a, b) => frac(ecr(a), ecr(b));
  const prod = L => L.reduce(mul, K);
  const nbNeg = L => L.filter(m => m < 0).length;
  const facteurs = n => `${n} facteur${n > 1 ? 's' : ''} négatif${n > 1 ? 's' : ''}`;
  const abs = Math.abs;

  /* ================= Explications ================= */
  const regle = (a, b) => (a * b > 0 ? 'Même signe : positif.' : 'Signes contraires : négatif.');
  function pourquoiMul(a, b) {
    if (!a || !b) return 'Un produit est nul dès qu’un facteur est égal à 0.';
    if (a > 0 && b > 0) return `Deux nombres positifs : ${ecr(a)} × ${ecr(b)} = ${ecr(mul(a, b))}.`;
    return `${regle(a, b)} ${ecr(abs(a))} × ${ecr(abs(b))} = ${ecr(abs(mul(a, b)))}, donc ${fois([a, b])} = ${ecr(mul(a, b))}.`;
  }
  function pourquoiDiv(a, b) {
    if (!a) return '0 divisé par un nombre non nul donne 0.';
    if (a > 0 && b > 0) return `Deux nombres positifs : ${ecr(a)} ÷ ${ecr(b)} = ${ecr(quo(a, b))}.`;
    return `${regle(a, b)} ${ecr(abs(a))} ÷ ${ecr(abs(b))} = ${ecr(abs(quo(a, b)))}, donc ${div(a, b)} = ${ecr(quo(a, b))}.`;
  }
  function pourquoiSigne(L) {
    if (L.includes(0)) return 'Un des facteurs est 0 : le produit est nul.';
    const n = nbNeg(L);
    return n ? `${facteurs(n)} : ${n} est ${n % 2 ? 'impair, le produit est négatif' : 'pair, le produit est positif'}.` : 'Aucun facteur négatif : le produit est positif.';
  }

  /* ================= Enchaînements d'opérations =================
     Un calcul est un arbre : un nombre (en millièmes) ou { op: '+' | '−' | '×' | '÷', a, b, par (entre parenthèses), barre (trait de fraction) }. */
  const N = (a, op, b, o = {}) => ({ op, a, b, ...o });
  const feuille = t => typeof t === 'number';
  const val = t => { if (feuille(t)) return t; const a = val(t.a), b = val(t.b); return t.op === '+' ? a + b : t.op === '−' ? a - b : t.op === '×' ? mul(a, b) : quo(a, b); };
  const noeuds = t => (feuille(t) ? [] : [...noeuds(t.a), t, ...noeuds(t.b)]);
  const pretes = t => noeuds(t).filter(n => feuille(n.a) && feuille(n.b));   // opérations que les priorités permettent de faire tout de suite
  /* Remplace l'opération n par son résultat (nouvel arbre) */
  const reduire = (t, n) => (t === n ? val(n) : feuille(t) ? t : { ...t, a: reduire(t.a, n), b: reduire(t.b, n) });
  /* Affichage : signe(n, i) dessine l'opération n, numérotée de gauche à droite (par défaut, son symbole) */
  function rendu(t, signe = n => ` ${n.op} `) {
    let i = 0;
    const aller = (x, debut) => {
      if (feuille(x)) return debut ? nw(ecr(x)) : p(x);
      if (x.barre) { const a = aller(x.a, true), s = signe(x, i++), b = aller(x.b, true); return `<span class="aby-frac"><span>${a}</span>${s === ` ${x.op} ` ? '<i class="aby-trait"></i>' : s}<span>${b}</span></span>`; }
      const a = aller(x.a, x.par || debut), s = signe(x, i++), b = aller(x.b, false);
      return x.par ? `(${a}${s}${b})` : `${a}${s}${b}`;
    };
    return aller(t, true);
  }
  const pourquoiOp = n => (n.op === '+' ? pourquoiAdd(n.a, n.b) : n.op === '−' ? (n.b < 0 ? `Soustraire ${ecr(n.b)}, c’est ajouter ${ecr(-n.b)} : ${ecr(n.a)} + ${ecr(-n.b)} = ${ecr(n.a - n.b)}.` : n.a >= n.b ? `${ecr(n.a)} − ${ecr(n.b)} = ${ecr(n.a - n.b)}.` : `Soustraire ${ecr(n.b)}, c’est ajouter ${ecr(-n.b)} : ${ecr(n.a)} + (${ecr(-n.b)}) = ${ecr(n.a - n.b)}.`) : n.op === '×' ? pourquoiMul(n.a, n.b) : pourquoiDiv(n.a, n.b));
  /* Les étapes rédigées : « 7 − 3 × (−4) = 7 − (−12) = 19 » */
  const etapes = t => { const L = [rendu(t)]; while (!feuille(t)) { const q = pretes(t); t = reduire(t, q.find(n => n.op === '×' || n.op === '÷') || q[0]); L.push(rendu(t)); } return L; };

  const nz = (a, z) => { let x; do { x = rand(a, z); } while (!x); return x; };   // entier non nul
  MJ.Abys = { K, p, mul, quo, fois, div, fr, prod, nbNeg, facteurs, pourquoiMul, pourquoiDiv, pourquoiSigne, N, val, noeuds, pretes, reduire, rendu, pourquoiOp, etapes, nz };

  /* ================= Données du chapitre ================= */
  const C = {};
  C.touches = [{ texte: '−', ajoute: '−' }];   // sous les exercices à taper

  /* ---------- Glisser-déposer : quel est le résultat ? (−N, N ou −N/10, tirés à chaque partie) ---------- */
  const carte = t => `<span class="aby-carte">${t}</span>`;
  C.triCategories = [];
  C.triItems = function (count = 12) {
    const n = pick([12, 18, 24]), V = [-n * K, n * K, -n * K / 10], parCat = count / 3, items = [];
    C.triCategories = V.map(m => ({ id: String(m), label: ecr(m), hint: `le résultat est ${ecr(m)}` }));
    const div2 = [2, 3, 4, 6].filter(d => n % d === 0);
    V.forEach((m, i) => {
      const L = [], s = m < 0 ? -1 : 1, g = () => pick([-1, 1]);
      div2.forEach(d => {                                                         // produits : un facteur entier d
        const a = g() * d * K, b = quo(m, a); L.push({ html: fois(shuffle([a, b])), why: pourquoiMul(a, b) });
      });
      (i < 2 ? [2, 3, 5] : [2, 10]).forEach(d => { const b = g() * d * K, a = mul(m, b); L.push({ html: div(a, b), why: pourquoiDiv(a, b) }); });
      const u = g() * K; L.push({ html: fois(shuffle([u, quo(m, u)])), why: `Multiplier par ${ecr(u)} ${u < 0 ? 'donne l’opposé' : 'ne change rien'} : ${ecr(m)}.` });
      if (i < 2) { const T = shuffle([2 * K, 2 * K, (n / 4) * K]), sg = shuffle(s < 0 ? pick([[-1, 1, 1], [-1, -1, -1]]) : [-1, -1, 1]), P = T.map((x, k) => x * sg[k]); if (Number.isInteger(n / 4)) L.push({ html: fois(P), why: `${pourquoiSigne(P)} Résultat : ${ecr(m)}.` }); }
      shuffle(L).slice(0, parCat).forEach(x => items.push({ cat: String(m), val: m, html: carte(x.html), why: x.why }));
    });
    return shuffle(items);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Toutes les perles sont livrées !', parfait: 'Aucune erreur : Lumo t’ouvre la route des abysses !', reste: 'Perles', unite: 'perle',
    consigne: 'Calcule, puis glisse chaque perle dans le bathyscaphe qui porte le bon résultat.', choisir: 'Choisis maintenant un bathyscaphe.', rate: 'Pas ce bathyscaphe !', nomCible: 'Bathyscaphe'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="aby-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const autour = (r, ...x) => [-r, ...x, r + K, r - K].filter(m => m !== r).map(m => ecr(m));
  const SIG = ['positif', 'négatif', 'nul'];
  const QB = [
    () => { const x = -rand(2, 9) * K, y = rand(2, 9) * K, [a, c] = shuffle([x, y]); return { q: fois([a, c]), why: pourquoiMul(a, c), choices: choix(ecr(mul(a, c)), autour(mul(a, c), a + c)) }; },
    () => { const a = -rand(2, 9) * K, c = -rand(2, 9) * K; return { q: fois([a, c]), why: pourquoiMul(a, c), choices: choix(ecr(mul(a, c)), autour(mul(a, c), a + c)) }; },
    () => { const d = nz(-9, 9) * K, r = nz(-9, 9) * K, a = mul(d, r); return { q: div(a, d), why: pourquoiDiv(a, d), choices: choix(ecr(r), autour(r, a - d)) }; },
    () => { const d = -rand(2, 9) * K, r = nz(-9, 9) * K, a = mul(d, r); return { q: `${fr(a, d)}`, why: pourquoiDiv(a, d), choices: choix(ecr(r), autour(r, a - d)) }; },
    () => { const a = nz(-9, 9) * K, r = nz(-9, 9) * K, c = mul(a, r); return { q: `${p(a)} × ? = ${ecr(c)}`, why: `${div(c, a)} = ${ecr(r)}.`, choices: choix(ecr(r), autour(r, c - a)) }; },
    () => { const L = Array.from({ length: rand(3, 5) }, () => nz(-9, 9) * K), n = nbNeg(L), r = n % 2 ? 'négatif' : 'positif'; return { q: `${fois(L)}<br><small>Quel est le signe ?</small>`, why: pourquoiSigne(L), choices: choix(r, SIG) }; },
    () => { const n = rand(5, 30), r = n % 2 ? -K : K; return { q: `<small>Un produit de ${n} facteurs<br>tous égaux à −1</small>`, why: `${n} est ${n % 2 ? 'impair : −1' : 'pair : 1'}.`, choices: choix(ecr(r), [ecr(-r), ecr(-n * K), ecr(n * K)]) }; },
    () => { const L = shuffle([-2 * K, -5 * K, nz(-9, 9) * K]), r = prod(L); return { q: fois(L), why: `${pourquoiSigne(L)} 2 × 5 = 10. Résultat : ${ecr(r)}.`, choices: choix(ecr(r), [ecr(-r), ecr(r / 10), ecr(somme(L))]) }; },
    () => { const x = rand(3, 9), pa = Math.random() < .5, r = (pa ? 1 : -1) * x * x * K; return { q: pa ? `(−${x})²` : `−${x}²`, why: pa ? `(−${x}) × (−${x}) = ${x * x}.` : `Seul ${x} est au carré : −(${x} × ${x}) = −${x * x}.`, choices: choix(ecr(r), [ecr(-r), ecr(2 * x * K), ecr(-2 * x * K)]) }; },
    () => { const t = N(rand(1, 9) * K, pick(['+', '−']), N(rand(2, 5) * K, '×', -rand(2, 5) * K)), r = val(t), f = val(N(val(N(t.a, t.op, t.b.a)), '×', t.b.b)); return { q: rendu(t), why: `La multiplication d’abord : ${etapes(t).slice(1).join(' = ')}.`, choices: choix(ecr(r), [ecr(f), ...autour(r)]) }; },
    () => { const t = N(N(rand(1, 6) * K, '−', rand(7, 10) * K, { par: true }), '×', nz(-5, 5) * K), r = val(t); return { q: rendu(t), why: `Les parenthèses d’abord : ${etapes(t).slice(1).join(' = ')}.`, choices: choix(ecr(r), autour(r, t.a.a - mul(t.a.b, t.b))) }; },
    () => { const a = nz(-9, 9) * K, c = -rand(1, 9) * K; return { q: `${ecr(a)} − ${p(c)}`, why: pourquoiOp(N(a, '−', c)), choices: choix(ecr(a - c), autour(a - c, a + c)) }; },
    () => { const d = pick([2, 3, 4, 5]), n = rand(1, 9), a = -d * n * 100; return { q: `${p(a)} ÷ ${d}`, why: pourquoiDiv(a, d * K), choices: choix(ecr(-n * 100), [ecr(n * 100), ecr(-n * K), ecr(-n * 10)]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les bulles du scaphandrier', intro: 'Le vieux scaphandre lâche des bulles ! Un calcul s’affiche en haut : vise avec le projecteur la bulle qui porte la bonne réponse.',
    feu: '🤿 Plonger', perdu: 'Plus d’air !', fini: 'On remonte !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch01'] = C;
})(window.MJ);
