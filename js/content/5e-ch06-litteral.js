/* Contenu du chapitre 6 de 5e « Utiliser le calcul littéral » (univers « L'Académie des formules magiques »).
   Ce fichier contient :
   - MJ.Lit : lecture des expressions tapées par l'élève (3x + 2, 3*x+2, 2 + 3x, x², x^2, 3(x + 2)…),
     comparaison de deux expressions (égales pour toutes les valeurs des lettres), écriture réduite,
     contrôle des conventions (signe × supprimé, nombre devant la lettre, expression réduite) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Le carnet (5e-ch06-carnet.js) et les exercices (5e-ch06-exos.js) complètent MJ.CONTENT['5e/ch06'].
   Utilise MJ.Aff (js/content/3e-ch09-fonctions.js) pour écrire et lire les nombres. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb, valeur, proche } = MJ.Aff;

  /* ================= Lecture d'une expression ================= */
  /* Découpe en jetons. Renvoie { jetons, nombreApresLettre } ou null si un caractère est inconnu. */
  function jetons(brut) {
    let t = String(brut == null ? '' : brut)
      .replace(/[−–—]/g, '-').replace(/[×·∙⋅*]/g, '*').replace(/[÷:]/g, '/')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/,/g, '.')
      .replace(/\s+/g, '');
    // « A = 3x + 5 » ou « P(x) = … » : on enlève le nom de l'expression
    t = t.replace(/^[A-Za-z]('|\([a-z]\))?=(?=.)/, '');
    t = t.toLowerCase();
    const out = [];
    let i = 0, nombreApresLettre = false;
    while (i < t.length) {
      const c = t[i];
      let m;
      if ((m = t.slice(i).match(/^\d+(\.\d+)?|^\.\d+/))) {
        const prec = out[out.length - 1];
        if (prec && (prec.t === 'var' || prec.t === ')')) nombreApresLettre = true;
        out.push({ t: 'num', v: Number(m[0]) }); i += m[0].length; continue;
      }
      if (/[a-zπ]/.test(c)) { out.push({ t: 'var', v: c }); i++; continue; }
      if ('+-*/^()'.includes(c)) { out.push({ t: c }); i++; continue; }
      if (c === '[') { out.push({ t: '(' }); i++; continue; }
      if (c === ']') { out.push({ t: ')' }); i++; continue; }
      return null;
    }
    return { jetons: out, nombreApresLettre };
  }

  /* Arbre : { t:'num', v } { t:'var', v } { t:'+'|'-'|'*'|'/'|'^', a, b, imp? } { t:'neg', a } { t:'par', a } */
  function lire(brut) {
    const J = jetons(brut);
    if (!J || !J.jetons.length) return null;
    const T = J.jetons;
    let k = 0;
    const voir = () => T[k], prendre = () => T[k++];
    const debutFacteur = j => j && (j.t === 'num' || j.t === 'var' || j.t === '(');
    function somme() {
      let a = produit();
      while (voir() && (voir().t === '+' || voir().t === '-')) { const op = prendre().t; a = { t: op, a, b: produit() }; }
      return a;
    }
    function produit() {
      let a = signe();
      for (;;) {
        const j = voir();
        if (j && (j.t === '*' || j.t === '/')) { prendre(); a = { t: j.t, a, b: signe() }; }
        else if (debutFacteur(j)) a = { t: '*', a, b: puissance(), imp: true };
        else return a;
      }
    }
    function signe() {
      const j = voir();
      if (j && j.t === '-') { prendre(); return { t: 'neg', a: signe() }; }
      if (j && j.t === '+') { prendre(); return signe(); }
      return puissance();
    }
    function puissance() {
      const a = atome();
      if (voir() && voir().t === '^') {
        prendre();
        const e = voir();
        if (!e || e.t !== 'num') throw new Error('exposant');
        prendre();
        return { t: '^', a, b: { t: 'num', v: e.v } };
      }
      return a;
    }
    function atome() {
      const j = prendre();
      if (!j) throw new Error('fin');
      if (j.t === 'num' || j.t === 'var') return j;
      if (j.t === '(') { const a = somme(); if (!voir() || voir().t !== ')') throw new Error('parenthèse'); prendre(); return { t: 'par', a }; }
      throw new Error('jeton');
    }
    try {
      const arbre = somme();
      if (k !== T.length) return null;
      return { arbre, jetons: T, nombreApresLettre: J.nombreApresLettre };
    } catch (e) { return null; }
  }

  /* ================= Calcul : valeur numérique et forme développée réduite ================= */
  function evaluer(n, env) {
    switch (n.t) {
      case 'num': return n.v;
      case 'var': return env[n.v] != null ? env[n.v] : NaN;
      case 'par': return evaluer(n.a, env);
      case 'neg': return -evaluer(n.a, env);
      case '+': return evaluer(n.a, env) + evaluer(n.b, env);
      case '-': return evaluer(n.a, env) - evaluer(n.b, env);
      case '*': return evaluer(n.a, env) * evaluer(n.b, env);
      case '/': return evaluer(n.a, env) / evaluer(n.b, env);
      case '^': return Math.pow(evaluer(n.a, env), evaluer(n.b, env));
    }
    return NaN;
  }
  /* Polynôme : { "x^2": 3, "x": 2, "": 5 } ; clé = lettres triées avec leurs exposants */
  const cleMono = m => Object.keys(m).sort().map(l => (m[l] === 1 ? l : l + '^' + m[l])).join('·');
  const monoDeCle = c => { const m = {}; if (c) c.split('·').forEach(p => { const [l, e] = p.split('^'); m[l] = e ? +e : 1; }); return m; };
  const arrondi = v => Math.round(v * 1e9) / 1e9;
  function nettoie(P) { const Q = {}; for (const c in P) { const v = arrondi(P[c]); if (v !== 0) Q[c] = v; } return Q; }
  function plus(P, Q, s = 1) { const R = Object.assign({}, P); for (const c in Q) R[c] = (R[c] || 0) + s * Q[c]; return nettoie(R); }
  function fois(P, Q) {
    const R = {};
    for (const c1 in P) for (const c2 in Q) {
      const m = monoDeCle(c1), m2 = monoDeCle(c2);
      for (const l in m2) m[l] = (m[l] || 0) + m2[l];
      const c = cleMono(m); R[c] = (R[c] || 0) + P[c1] * Q[c2];
    }
    return nettoie(R);
  }
  function poly(n) {
    switch (n.t) {
      case 'num': return nettoie({ '': n.v });
      case 'var': return { [n.v]: 1 };
      case 'par': return poly(n.a);
      case 'neg': { const P = poly(n.a); return P && fois(P, { '': -1 }); }
      case '+': case '-': { const P = poly(n.a), Q = poly(n.b); return P && Q && plus(P, Q, n.t === '+' ? 1 : -1); }
      case '*': { const P = poly(n.a), Q = poly(n.b); return P && Q && fois(P, Q); }
      case '/': {
        const P = poly(n.a), Q = poly(n.b);
        if (!P || !Q) return null;
        const cles = Object.keys(Q);
        if (cles.length !== 1 || cles[0] !== '') return null;   // division par un nombre seulement
        return fois(P, { '': 1 / Q[''] });
      }
      case '^': {
        const e = n.b.v;
        if (!Number.isInteger(e) || e < 0 || e > 6) return null;
        let P = { '': 1 }; const B = poly(n.a); if (!B) return null;
        for (let i = 0; i < e; i++) P = fois(P, B);
        return P;
      }
    }
    return null;
  }
  const memePoly = (P, Q) => { const D = plus(P, Q, -1); return Object.keys(D).length === 0; };

  /* Écriture réduite et ordonnée d'un polynôme : 3x² + 2x − 5, 2,5x + 1,2y */
  function ecrire(P) {
    const cles = Object.keys(P).sort((a, b) => {
      const da = a ? a.split('·').reduce((s, p) => s + (+(p.split('^')[1] || 1)), 0) : 0;
      const db = b ? b.split('·').reduce((s, p) => s + (+(p.split('^')[1] || 1)), 0) : 0;
      return db - da || (a < b ? -1 : 1);
    });
    if (!cles.length) return '0';
    let s = '';
    cles.forEach((c, i) => {
      const v = P[c], abs = Math.abs(v);
      const lettres = c ? c.split('·').map(p => { const [l, e] = p.split('^'); return l + (e === '2' ? '²' : e === '3' ? '³' : e ? '^' + e : ''); }).join('') : '';
      const coef = lettres && abs === 1 ? '' : nb(abs);
      const terme = coef + lettres;
      if (i === 0) s = (v < 0 ? '−' : '') + terme;
      else s += (v < 0 ? ' − ' : ' + ') + terme;
    });
    return s;
  }

  /* ================= Contrôle des conventions d'écriture ================= */
  /* Termes d'une somme (au premier niveau) */
  function termes(n, signe = 1, out = []) {
    if (n.t === '+') { termes(n.a, signe, out); termes(n.b, signe, out); }
    else if (n.t === '-') { termes(n.a, signe, out); termes(n.b, -signe, out); }
    else if (n.t === 'neg' && signe === 1 && !out.length) termes(n.a, -signe, out);
    else out.push(n);
    return out;
  }
  /* Facteurs d'un produit */
  const facteurs = (n, out = []) => { if (n.t === '*') { facteurs(n.a, out); facteurs(n.b, out); } else out.push(n); return out; };
  /* Un terme est un monôme bien écrit : [nombre] lettre lettre² … sans signe ×, nombre devant, chaque lettre une seule fois */
  function monomeBienEcrit(n) {
    // un signe − devant le premier nombre fait partie du coefficient : −15x² est bien écrit
    const F = facteurs(n).map((f, i) => (i === 0 && f.t === 'neg' && f.a.t === 'num' ? f.a : f));
    let nbNombres = 0;
    const vues = new Set();
    for (let i = 0; i < F.length; i++) {
      const f = F[i];
      if (f.t === 'num') { nbNombres++; if (i > 0) return false; }
      else if (f.t === 'var') { if (vues.has(f.v)) return false; vues.add(f.v); }
      else if (f.t === '^' && f.a.t === 'var') { if (vues.has(f.a.v)) return false; vues.add(f.a.v); }
      else return false;
    }
    if (nbNombres > 1) return false;
    if (F.length > 1 && F[0].t === 'num' && (F[0].v === 1 || F[0].v === 0)) return false;
    return true;
  }
  const aDesFoisExplicites = L => L.jetons.some((j, i) => j.t === '*' && !(L.jetons[i - 1] && L.jetons[i - 1].t === 'num' && L.jetons[i + 1] && L.jetons[i + 1].t === 'num'));
  /* Expression réduite : somme de monômes bien écrits, tous de familles différentes */
  function estReduite(L) {
    if (!L || aDesFoisExplicites(L) || L.nombreApresLettre) return false;
    const T = termes(L.arbre);
    const familles = new Set();
    for (const t of T) {
      if (!monomeBienEcrit(t)) return false;
      const P = poly(t); if (!P) return false;
      const cles = Object.keys(P);
      if (cles.length !== 1) return false;   // 0 ou un terme nul
      if (familles.has(cles[0])) return false;
      familles.add(cles[0]);
    }
    return true;
  }
  /* Lettre répétée dans un produit (a × a au lieu de a²) */
  function lettreRepetee(n) {
    if (!n) return false;
    if (n.t === '*') {
      const F = facteurs(n), vues = new Set();
      for (const f of F) { const l = f.t === 'var' ? f.v : f.t === '^' && f.a.t === 'var' ? f.a.v : null; if (l) { if (vues.has(l)) return true; vues.add(l); } }
      return F.some(lettreRepetee);
    }
    return ['par', 'neg', '+', '-', '/', '^'].includes(n.t) && (lettreRepetee(n.a) || lettreRepetee(n.b));
  }

  /* Coefficient 1 ou 0 écrit devant une lettre (1y au lieu de y) */
  function coefInutile(n) {
    if (!n) return false;
    if (n.t === '*') { const F = facteurs(n); if (F[0].t === 'num' && (F[0].v === 1 || F[0].v === 0)) return true; return F.some(coefInutile); }
    return ['par', 'neg', '+', '-', '/', '^'].includes(n.t) && (coefInutile(n.a) || coefInutile(n.b));
  }

  /* Deux expressions égales pour toutes les valeurs des lettres ? */
  function egales(L1, L2) {
    const P = poly(L1.arbre), Q = poly(L2.arbre);
    if (P && Q) return memePoly(P, Q);
    // repli : on teste plusieurs valeurs au hasard
    const lettres = [...new Set([...L1.jetons, ...L2.jetons].filter(j => j.t === 'var').map(j => j.v))];
    for (let essai = 0; essai < 6; essai++) {
      const env = {}; lettres.forEach(l => { env[l] = Math.random() * 10 - 3; });
      const a = evaluer(L1.arbre, env), b = evaluer(L2.arbre, env);
      if (!isFinite(a) || !isFinite(b) || Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(a))) return false;
    }
    return true;
  }

  /* Écriture à l'écran d'une expression tapée « à la main » dans le code : 3*x -> 3 × x, - -> − */
  const joli = s => String(s).replace(/\s+/g, '').replace(/\*/g, ' × ').replace(/\//g, ' ÷ ').replace(/(\d)\.(\d)/g, '$1,$2')
    .replace(/(.)([+-])/g, '$1 $2 ').replace(/-/g, '−').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\s+/g, ' ').trim();

  /* ================= Vérificateurs pour les exercices à trous ================= *
     expr(attendu, { forme, msgs, rep })
       forme : 'libre' (toute écriture égale), 'simple' (sans signe × inutile), 'reduite' (expression réduite)
       msgs  : { 'expression fausse fréquente': 'message' } */
  const AIDE_EXPR = 'Tape une expression comme 3x + 2 (ou 3*x+2). Pour un carré, tape ² ou ^2.';
  function expr(attendu, { forme = 'libre', msgs = {}, rep } = {}) {
    const ref = lire(attendu);
    if (!ref) throw new Error('Expression de référence illisible : ' + attendu);
    return {
      rep: rep || joli(attendu),
      check: s => {
        const L = lire(s);
        if (!L) return { ok: false, msg: 'Écris une expression comme 3x + 2.' };
        if (!egales(L, ref)) {
          const k = Object.keys(msgs).find(m => { const M = lire(m); return M && egales(L, M); });
          return { ok: false, msg: k ? msgs[k] : '' };
        }
        if (forme === 'libre') return { ok: true };
        if (L.nombreApresLettre) return { ok: false, msg: 'Le nombre s’écrit devant la lettre (4b et pas b4).' };
        if (aDesFoisExplicites(L)) return { ok: false, msg: 'C’est juste, mais supprime les signes × qu’on peut enlever.' };
        if (lettreRepetee(L.arbre)) return { ok: false, msg: 'C’est juste, mais écris a × a = a² et a × a × a = a³.' };
        if (coefInutile(L.arbre)) return { ok: false, msg: 'C’est juste, mais 1 × y s’écrit y et 0 × y s’écrit 0.' };
        if (forme === 'reduite' && !estReduite(L)) return { ok: false, msg: 'C’est juste, mais réduis : regroupe les termes de la même famille.' };
        return { ok: true };
      }
    };
  }
  /* Valeur numérique d'une expression pour des valeurs des lettres */
  const valeurDe = (texte, env) => { const L = lire(texte); return L ? arrondi(evaluer(L.arbre, env)) : NaN; };
  const reduire = texte => { const L = lire(texte); const P = L && poly(L.arbre); return P ? ecrire(P) : null; };

  /* ================= Motifs qui grandissent (étape 1, 2, 3…) =================
     cases(n) : cases [colonne, ligne] de l'étape n ; f(n) : nombre d'éléments ; expr : formule de l'étape n. */
  const MOTIFS = {
    L: { nom: 'le L magique', elt: 'carreaux', expr: '2n − 1', f: n => 2 * n - 1,
      cases: n => { const c = []; for (let i = 0; i < n; i++) c.push([0, i]); for (let i = 1; i < n; i++) c.push([i, 0]); return c; } },
    croix: { nom: 'la croix de l’enchanteur', elt: 'carreaux', expr: '4n + 1', f: n => 4 * n + 1,
      cases: n => { const c = [[0, 0]]; for (let i = 1; i <= n; i++) c.push([i, 0], [-i, 0], [0, i], [0, -i]); return c; } },
    rect: { nom: 'le tapis volant', elt: 'carreaux', expr: '2n', f: n => 2 * n,
      cases: n => { const c = []; for (let i = 0; i < n; i++) c.push([i, 0], [i, 1]); return c; } },
    T: { nom: 'le T du grimoire', elt: 'carreaux', expr: '3n − 2', f: n => 3 * n - 2,
      cases: n => { const c = []; for (let i = -(n - 1); i <= n - 1; i++) c.push([i, 0]); for (let j = 1; j < n; j++) c.push([0, -j]); return c; } },
    creux: { nom: 'le cadre du miroir', elt: 'carreaux', expr: '4n', f: n => 4 * n,
      cases: n => { const c = [], m = n; for (let i = 0; i <= m; i++) for (let j = 0; j <= m; j++) if (i === 0 || j === 0 || i === m || j === m) c.push([i, j]); return c; } },
    allumettes: { nom: 'la rangée de baguettes', elt: 'baguettes', expr: '3n + 1', f: n => 3 * n + 1, baguettes: true }
  };
  function motif(type, n, { cote = 22, classe = 'm-motif' } = {}) {
    const M = MOTIFS[type];
    if (M.baguettes) {
      const u = cote * 1.6, W = n * u + 16, H = u + 16;
      let s = '';
      const bag = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="#ffc93c" stroke="#2d1846" stroke-width="1.5"/>`;
      for (let i = 0; i < n; i++) { s += bag(8 + i * u + 5, 8, 8 + (i + 1) * u - 5, 8) + bag(8 + i * u + 5, 8 + u, 8 + (i + 1) * u - 5, 8 + u); }
      for (let i = 0; i <= n; i++) s += bag(8 + i * u, 8 + u - 5, 8 + i * u, 8 + 5);
      return `<svg class="${classe}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${M.f(n)} baguettes">${s}</svg>`;
    }
    const c = M.cases(n);
    const xs = c.map(p => p[0]), ys = c.map(p => p[1]);
    const x0 = Math.min(...xs), y1 = Math.max(...ys);
    const W = (Math.max(...xs) - x0 + 1) * cote + 6, H = (y1 - Math.min(...ys) + 1) * cote + 6;
    const s = c.map(([x, y]) => `<rect x="${3 + (x - x0) * cote}" y="${3 + (y1 - y) * cote}" width="${cote}" height="${cote}" rx="4" fill="#b98cff" stroke="#2d1846" stroke-width="2"/><circle cx="${3 + (x - x0 + .5) * cote}" cy="${3 + (y1 - y + .5) * cote}" r="${cote / 7}" fill="#ffc93c"/>`).join('');
    return `<svg class="${classe}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${M.f(n)} carreaux">${s}</svg>`;
  }
  /* Les trois premières étapes côte à côte */
  const etapes = (type, opts = {}) => `<div class="m-etapes">${[1, 2, 3].map(n => `<figure>${motif(type, n, opts)}<figcaption>Étape ${n}</figcaption></figure>`).join('')}</div>`;

  MJ.Lit = { themesItalique: ['magie'], MOTIFS, motif, etapes, lire, evaluer, poly, ecrire, egales, estReduite, lettreRepetee, aDesFoisExplicites, joli, expr, valeurDe, reduire, AIDE_EXPR };

  const C = {};

  /* ================= Glisser-déposer : verser chaque ingrédient dans le bon chaudron ================= */
  C.triCategories = [
    { id: 'a', label: '6x', hint: 'six fois x' },
    { id: 'b', label: 'x + 6', hint: 'x plus six' },
    { id: 'c', label: '6x²', hint: 'six fois x au carré' }
  ];
  const ITEMS_TRI = {
    a: ['2x + 4x', '3 × 2x', 'x + x + x + x + x + x', '6 × x', '7x − x', 'x × 6', '2 × 3 × x', '10x − 4x', '5x + x', '3x + 3x', '1,5x + 4,5x'],
    b: ['x + 2 + 4', '4 + x + 2', '6 + x', 'x + 1 + 5', '3 + x + 3', 'x + 8 − 2', '10 + x − 4', 'x + 3,5 + 2,5'],
    c: ['6 × x × x', '2x × 3x', 'x² + 5x²', '3x² + 3x²', '6x × x', 'x × 6x', '3x × 2x', '7x² − x²']
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 4).forEach(t => items.push({ cat, t, html: `<span class="m-expr">${t}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => ({
    a: `${it.t} = 6x : on regroupe les x (ou les nombres d’un produit).`,
    b: `${it.t} = x + 6 : on ajoute les nombres entre eux, x reste seul. On ne peut pas écrire 6x !`,
    c: `${it.t} = 6x² : on multiplie les nombres entre eux et x × x = x².`
  })[it.cat];
  C.triTextes = {
    titre: 'Ingrédients rangés !', parfait: 'Aucune erreur : le maître des potions est fier de toi !', reste: 'Ingrédients', unite: 'ingrédient',
    consigne: 'Verse chaque ingrédient dans le chaudron de la même expression.', choisir: 'Choisis maintenant un chaudron.', rate: 'Pas ce chaudron !', nomCible: 'Chaudron'
  };

  /* ================= Dominos : une même expression, plusieurs écritures ================= */
  const FAMILLES = [
    ['2 × x', 'x + x', '2x', 'le double de x', 'x × 2'],
    ['3 × x + 2', 'x + x + x + 2', '3x + 2', '2 + 3x', 'le triple de x, plus 2'],
    ['x × x', 'x²', 'le carré de x'],
    ['2 × x × x', 'x² + x²', '2x²'],
    ['x ÷ 2', 'la moitié de x', '0,5x', '<span class="frac"><span>x</span><span>2</span></span>'],
    ['2x + 3x', '5 × x', '7x − 2x', 'x + 4x', '5x'],
    ['4x + 7 + 3x − 2', '7x + 5', '5 + 7x', '7 × x + 5'],
    ['le successeur de x', 'x + 1', '1 + x'],
    ['x × x × x', 'x³', 'le cube de x'],
    ['2 × 3x', '3x + 3x', '6 × x', '6x'],
    ['3 × (x + 2)', '3(x + 2)', '(x + 2) × 3', 'x + 2 + x + 2 + x + 2'],
    ['2 × x + 1', 'x + x + 1', '1 + 2x', '2x + 1'],
    ['4 × x', 'x + x + x + x', 'le quadruple de x', '6x − 2x', '4x'],
    ['4x × 2x', '8 × x × x', '8x²'],
    ['x − 1', 'le prédécesseur de x', 'x + 2 − 3'],
    ['x + 5', '2 + x + 3', '5 + x', 'x augmenté de 5']
  ];
  const dom = t => ({ html: `<span class="m-dom${/[a-z]{4}/i.test(t.replace(/<[^>]+>/g, '')) ? ' m-dom-txt' : ''}">${t}</span>` });
  C.dominos = function (nb_ = 8, intrus = 2) {
    const idx = shuffle(FAMILLES.map((_, i) => i));
    const chaine = idx.slice(0, nb_ + 2), autres = idx.slice(nb_ + 2, nb_ + 2 + intrus);
    // deux écritures différentes pour chaque famille de la chaîne : une à droite d'un domino, une à gauche du suivant
    const E = {};
    idx.forEach(i => { E[i] = shuffle(FAMILLES[i]); });
    const dominos = [];
    for (let k = 0; k <= nb_; k++) {
      const gauche = k === 0 ? E[chaine[0]][0] : E[chaine[k]][1];
      dominos.push({ g: dom(gauche), d: dom(E[chaine[k + 1]][0]), vg: chaine[k], vd: chaine[k + 1] });
    }
    const pieges = autres.map(v => { const cible = pick(chaine.slice(2)); return { g: dom(E[v][0]), d: dom(pick(FAMILLES[cible])), vg: v, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_ };
  };
  C.dominosTextes = { consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend.', faux: 'Ces deux moitiés ne sont pas la même expression : essaie avec x = 2 ou x = 3 pour vérifier.' };

  /* ================= Jeu de bulles : réduire, simplifier, substituer ================= */
  const choixTextes = (bon, faux) => {
    const vus = new Set([bon]);
    const out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const choixNombres = (bon, faux) => {
    const L = faux.map(nb).filter(t => t !== nb(bon));
    let k = 1; while (new Set(L).size < 3) { L.push(nb(bon + k * (k % 2 ? 1 : -1) * 2)); k++; }
    return choixTextes(nb(bon), L);
  };
  const QB = [
    () => { const a = rand(2, 9), b = rand(2, 9); return { q: `Réduis<br>${a}x + ${b}x`, why: `${a}x + ${b}x = (${a} + ${b})x = ${a + b}x.`, choices: choixTextes(`${a + b}x`, [`${a + b}x²`, `${a * b}x`, `${a + b}`, `${a}${b}x`]) }; },
    () => { const a = rand(5, 12), b = rand(1, a - 2); return { q: `Réduis<br>${a}y − ${b}y`, why: `${a}y − ${b}y = (${a} − ${b})y = ${a - b}y.`, choices: choixTextes(`${a - b}y`, [`${a - b}`, `${a + b}y`, `${a - b}y²`, `${a * b}y`]) }; },
    () => { const a = rand(2, 6), b = rand(2, 5); return { q: `Simplifie<br>${a}x × ${b}x`, why: `On multiplie les nombres (${a} × ${b} = ${a * b}) et x × x = x².`, choices: choixTextes(`${a * b}x²`, [`${a * b}x`, `${a + b}x²`, `${a + b}x`, `${a}${b}x²`]) }; },
    () => { const [e, r, f] = pick([['a × a × a', 'a³', ['3a', 'a + 3', '3a³']], ['x × x', 'x²', ['2x', 'x + 2', '2x²']], ['5 × a', '5a', ['a5', '5 + a', 'a⁵']], ['1 × y', 'y', ['1', 'y + 1', '1 + y']], ['0 × b', '0', ['b', '1', 'b + 0']], ['a × b', 'ab', ['a + b', 'a²b', '2ab']], ['b × 4', '4b', ['b4', 'b + 4', '4 + b']]]); return { q: `Simplifie<br>${e}`, why: `${e} = ${r}.`, choices: choixTextes(r, f) }; },
    () => { const x = rand(2, 9), a = rand(2, 5), b = rand(1, 9); return { q: `x = ${x}<br>${a}x + ${b} = ?`, why: `${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}.`, choices: choixNombres(a * x + b, [Number(`${a}${x}`) + b, a * (x + b), a + x + b]) }; },
    () => { const x = rand(2, 9); return { q: `x = ${x}<br>x² = ?`, why: `x² = ${x} × ${x} = ${x * x} (et pas ${x} × 2).`, choices: choixNombres(x * x, [2 * x, x + 2, Number(`${x}2`)]) }; },
    () => { const x = rand(2, 5), a = rand(2, 4), b = rand(1, 6); return { q: `x = ${x}<br>${a}x² + ${b} = ?`, why: `${a} × ${x}² + ${b} = ${a} × ${x * x} + ${b} = ${a * x * x + b}. On calcule la puissance d’abord.`, choices: choixNombres(a * x * x + b, [(a * x) ** 2 + b, a * x * 2 + b, a * x + b]) }; },
    () => { const x = rand(3, 8), a = rand(2, 5), b = rand(1, 9); return { q: `x = ${x}<br>${a}(x + ${b}) = ?`, why: `${a} × (${x} + ${b}) = ${a} × ${x + b} = ${a * (x + b)}.`, choices: choixNombres(a * (x + b), [a * x + b, a + x + b, a * x * b]) }; },
    () => { const [p, r, f] = pick([['le double de x', '2x', ['x²', 'x + 2', 'x ÷ 2']], ['le triple de x', '3x', ['x³', 'x + 3', '3 + x']], ['le carré de x', 'x²', ['2x', 'x + 2', 'x × 2']], ['le successeur de x', 'x + 1', ['x − 1', '2x', '1x']], ['la moitié de x', 'x ÷ 2', ['2x', 'x − 2', 'x²']], ['un nombre pair', '2x', ['2x + 1', 'x + 2', 'x²']], ['un nombre impair', '2x + 1', ['2x', 'x + 1', 'x²']]]); return { q: `Traduis<br>${p}`, why: `${p[0].toUpperCase() + p.slice(1)} s’écrit ${r}.`, choices: choixTextes(r, f) }; },
    () => { const a = rand(2, 6), b = rand(2, 7), c = rand(2, 6), d = rand(1, 7); return { q: `Réduis<br>${a}x + ${b} + ${c}x + ${d}`, why: `${a}x + ${c}x = ${a + c}x et ${b} + ${d} = ${b + d} : ${a + c}x + ${b + d}.`, choices: choixTextes(`${a + c}x + ${b + d}`, [`${a + b + c + d}x`, `${a + c + b + d}`, `${a + c}x + ${b * d}`, `${a + c}x² + ${b + d}`]) }; },
    () => { const x = rand(2, 5), y = rand(2, 6), a = rand(2, 5), b = rand(2, 5); return { q: `x = ${x} et y = ${y}<br>${a}x + ${b}y = ?`, why: `${a} × ${x} + ${b} × ${y} = ${a * x} + ${b * y} = ${a * x + b * y}.`, choices: choixNombres(a * x + b * y, [(a + b) * (x + y), a + x + b + y, a * y + b * x]) }; }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du chaudron', intro: 'Une formule apparaît en haut. Lance un sort avec ta baguette sur la bulle qui porte la bonne réponse.',
    feu: '🪄 Abracadabra !', perdu: 'Ta baguette s’est éteinte !', fini: 'Fin de la potion !'
  };

  /* Lettres des formules en italique « mathématique » (x ≠ ×) — chapitres listés dans MJ.Lit.themesItalique */
  (function () {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const SAUT = /^(INPUT|TEXTAREA|SCRIPT|STYLE|SVG|svg|OPTION|SELECT|TITLE)$/;
    const LET = 'abcnxyzr';
    const OPS = '+−-×÷=()/<>≠²³';
    const PUR = /^[\d\s+\-−×÷=().,²³\/<>≠abcnxyzπr]+$/;
    const estLettre = ch => /[A-Za-zÀ-ÿ’'_]/.test(ch || '');
    function aEnvelopper(t, i) {
      const ch = t[i];
      /* Le produit ab (ou ba) : deux lettres collées, et rien d'autre autour */
      const d0 = estLettre(t[i - 1]) ? i - 1 : i;
      if (/^(ab|ba)$/.test(t.slice(d0, d0 + 2)) && !estLettre(t[d0 - 1]) && !estLettre(t[d0 + 2])) return true;
      if (estLettre(t[i - 1]) || estLettre(t[i + 1])) return false;
      if (PUR.test(t.trim()) && /[\d+\-−×÷=]/.test(t)) return true;
      if (ch === 'x' || t.trim().length === 1) return true;
      const d = t[i + 1];
      if (d && /[\d²³]/.test(d)) return true;
      let g = i - 1; while (g >= 0 && t[g] === ' ') g--;
      let r = i + 1; while (r < t.length && t[r] === ' ') r++;
      const G = t[g], R = t[r];
      if (G && (/\d/.test(G) || OPS.includes(G))) return true;
      if (R && OPS.includes(R) && R !== '(' ) return true;
      return false;
    }
    function traiter(noeud) {
      const t = noeud.nodeValue;
      if (!t || !/[abcnxyzr]/.test(t)) return;
      const parts = []; let dern = 0;
      for (let i = 0; i < t.length; i++) {
        if (LET.includes(t[i]) && aEnvelopper(t, i)) { parts.push([dern, i]); dern = i + 1; }
      }
      if (!parts.length) return;
      // Un seul conteneur : dans une boîte flex (bulles…), le nombre et la lettre restent collés.
      const frag = document.createElement('span'); frag.className = 'm-expr'; let k = 0;
      parts.forEach(([a, i]) => {
        if (i > a) frag.appendChild(document.createTextNode(t.slice(a, i)));
        const e = document.createElement('i'); e.className = 'm-var'; e.textContent = t[i];
        frag.appendChild(e); k = i + 1;
      });
      if (k < t.length) frag.appendChild(document.createTextNode(t.slice(k)));
      noeud.parentNode.replaceChild(frag, noeud);
    }
    function parcourir(racine) {
      if (!MJ.Lit.themesItalique.includes(document.body.dataset.theme)) return;
      if (racine.nodeType === 3) { const p = racine.parentNode; if (p && !SAUT.test(p.nodeName) && !p.closest('.m-var,.ro-var,.m-expr,svg,input,textarea')) traiter(racine); return; }
      if (racine.nodeType !== 1 || SAUT.test(racine.nodeName) || racine.closest('.m-var,.ro-var,.m-expr,svg')) return;
      const w = document.createTreeWalker(racine, 4, null); const liste = [];
      while (w.nextNode()) liste.push(w.currentNode);
      liste.forEach(n => { const p = n.parentNode; if (p && !SAUT.test(p.nodeName) && !p.closest('.m-var,.ro-var,.m-expr,svg,input,textarea')) traiter(n); });
    }
    let enCours = false;
    function demarrer() {
      new MutationObserver(muts => {
        if (enCours) return; enCours = true;
        try { muts.forEach(m => { if (m.type === 'characterData') parcourir(m.target); else m.addedNodes.forEach(parcourir); }); }
        finally { enCours = false; }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
      parcourir(document.body);
    }
    if (document.body) demarrer(); else document.addEventListener('DOMContentLoaded', demarrer);
  })();

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch06'] = C;
})(window.MJ);
