/* Contenu du chapitre 5 de 3e « Calcul littéral : distributivité simple et double » (univers « Le Récif de la pieuvre »).
   Source : « [cours]Calcul litteral distributivite simple et double » (Drive, 3e, chapitre 5), 5 parties :
   I. Réduire, II. Opposé et suppression de parenthèses, III. Simple distributivité, IV. Double distributivité,
   V. Prouver avec le calcul littéral.
   Ce fichier contient :
   - MJ.Dist : écriture des expressions (termes, sommes, produits), générateurs de calculs simples à faire de tête
     (réduire, opposé, développer), rectangle des aires (k(a + b) et (a + b)(c + d)) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   La lecture des réponses tapées vient de MJ.Lit (js/content/5e-ch06-litteral.js) : toutes les écritures égales sont acceptées
   (x² + 5x + 6 = 6 + 5x + x² = x^2+5x+6), et quand on demande de développer ou de réduire, l’expression doit être réduite. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb } = MJ.Aff;

  /* Lettres des formules en italique (x ≠ ×) : même mise en forme que le calcul littéral de 5e */
  if (MJ.Lit.themesItalique && !MJ.Lit.themesItalique.includes('ocean')) MJ.Lit.themesItalique.push('ocean');

  /* ================= Écriture des expressions ================= */
  /* Un terme : coefficient et partie littérale ('x²', 'x', '') : 1x -> x, −1x² -> −x² */
  const corps = (c, p) => { const a = Math.abs(c); return p ? (a === 1 ? '' : nb(a)) + p : nb(a); };
  /* Somme de termes dans l'ordre donné : [[5,'x'],[3,''],[-2,'x'],[7,'']] -> 5x + 3 − 2x + 7 (les coefficients nuls sont sautés) */
  function somme(T) {
    let s = '';
    T.forEach(([c, p]) => {
      if (!c) return;
      if (!s) s = (c < 0 ? '−' : '') + corps(c, p);
      else s += (c < 0 ? ' − ' : ' + ') + corps(c, p);
    });
    return s || '0';
  }
  /* Polynôme ax² + bx + c réduit et ordonné */
  const poly = (a, b, c) => somme([[a, 'x²'], [b, 'x'], [c, '']]);
  /* Binôme ax + b entre parenthèses ou non */
  const bin = (a, b) => somme([[a, 'x'], [b, '']]);
  const par = s => `(${s})`;
  /* Facteur écrit devant une parenthèse : 3, −2, x, 2x, −x */
  const fac = (c, p = '') => (c < 0 ? '−' : '') + corps(c, p);
  /* Nombre entre parenthèses s'il est négatif : 3 × (−2) */
  const pn = x => (x < 0 ? `(${nb(x)})` : nb(x));
  /* Forme réduite d'une expression quelconque (calcul exact de MJ.Lit) */
  const reduit = s => MJ.Lit.reduire(s);
  const egal = (s, t) => { const A = MJ.Lit.lire(s), B = MJ.Lit.lire(t); return !!(A && B && MJ.Lit.egales(A, B)); };

  /* ================= Rectangle des aires =================
     aire({ haut: ['a', 'b'], gauche: ['c', 'd'], cases: [['ac', 'ad'], ['bc', 'bd']], vides?: true })
     haut : longueurs des colonnes ; gauche : longueurs des lignes ; cases[ligne][colonne] : le texte de chaque petit rectangle.
     Avec « cible: true », chaque case porte data-i="ligne-colonne" et la classe oc-case (pour la remplir dans un jeu). */
  /* Texte d'une case ou d'une cote du rectangle : lettres en italique (tspan, car <em> n'existe pas en SVG) */
  const svgTxt = t => (/<em>/.test(t) ? t.replace(/<em>(.*?)<\/em>/g, '<tspan class="oc-var-svg">$1</tspan>') : String(t).replace(/[a-dkx]/g, l => `<tspan class="oc-var-svg">${l}</tspan>`));
  function aire({ haut, gauche, cases, cible = false, classe = 'oc-aire', larg = null }) {
    const W0 = 46, H0 = 36;
    const lw = larg || haut.map((_, i) => (i === 0 ? 150 : 100));
    const lh = gauche.map((_, i) => (i === 0 ? 90 : 64));
    const W = W0 + lw.reduce((s, x) => s + x, 0) + 8, H = H0 + lh.reduce((s, x) => s + x, 0) + 8;
    const COUL = ['#cfe9ff', '#ffe7a8', '#d7f5d0', '#ffd6e0'];
    let s = '', y = H0;
    gauche.forEach((g, li) => {
      let x = W0;
      haut.forEach((t, ci) => {
        const w = lw[ci], hh = lh[li], txt = cases && cases[li] ? cases[li][ci] : '';
        s += `<g${cible ? ` class="oc-case" data-i="${li}-${ci}" tabindex="0" role="button" aria-label="Case ${li + 1}, ${ci + 1}"` : ''}>
          <rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${COUL[(li * 2 + ci) % 4]}" stroke="#1e2a44" stroke-width="3"/>
          <text x="${x + w / 2}" y="${y + hh / 2 + 7}" text-anchor="middle" class="oc-aire-txt">${svgTxt(txt || '')}</text></g>`;
        if (li === 0) s += `<text x="${x + w / 2}" y="${H0 - 12}" text-anchor="middle" class="oc-aire-lab">${svgTxt(t)}</text>`;
        x += w;
      });
      s += `<text x="${W0 - 10}" y="${y + lh[li] / 2 + 7}" text-anchor="end" class="oc-aire-lab">${svgTxt(g)}</text>`;
      y += lh[li];
    });
    return `<svg class="${classe}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Rectangle découpé en petits rectangles">${s}</svg>`;
  }

  /* ================= Générateurs de calculs (calculs simples, à faire de tête) ================= */
  const G = {
    /* (x + a)(x + b) -> x² + (a + b)x + ab ; a, b non nuls */
    double(opt = {}) {
      const signe = opt.signes ? () => (Math.random() < .5 ? -1 : 1) : () => 1;
      const a = signe() * rand(1, opt.max || 6), b = signe() * rand(1, opt.max || 6);
      const p = opt.coef ? pick([1, 2, 3]) : 1, q = opt.coef ? pick([1, 1, 2]) : 1;
      // (px + a)(qx + b) = pq x² + (pb + qa) x + ab
      return { texte: `${par(bin(p, a))}${par(bin(q, b))}`, p, a, q, b, rep: poly(p * q, p * b + q * a, a * b),
        etapes: [[p * q, 'x²'], [p * b, 'x'], [q * a, 'x'], [a * b, '']] };
    },
    /* k(ax + b) -> kax + kb */
    simple(opt = {}) {
      const k = (opt.negatif && Math.random() < .5 ? -1 : 1) * rand(2, 9), a = opt.a ? rand(1, 4) : 1, b = (Math.random() < .5 ? -1 : 1) * rand(1, 9);
      return { texte: `${fac(k)}${par(bin(a, b))}`, k, a, b, rep: bin(k * a, k * b) };
    },
    /* kx(ax + b) -> kax² + kbx */
    simpleX(opt = {}) {
      const k = (opt.negatif && Math.random() < .5 ? -1 : 1) * pick([1, 2, 3, 4]), a = rand(1, 4), b = (Math.random() < .5 ? -1 : 1) * rand(1, 7);
      return { texte: `${fac(k, 'x')}${par(bin(a, b))}`, k, a, b, rep: poly(k * a, k * b, 0) };
    }
  };

  MJ.Dist = { corps, somme, poly, bin, par, fac, pn, reduit, egal, aire, G };

  const C = {};

  /* ================= Glisser-déposer : chaque perle dans le coquillage de sa forme réduite ================= */
  C.triCategories = [
    { id: 'a', label: 'x² + 5x + 6', hint: 'la forme développée réduite' },
    { id: 'b', label: '5x + 6', hint: 'la forme développée réduite' },
    { id: 'c', label: '6x²', hint: 'la forme réduite' }
  ];
  const ITEMS_TRI = {
    a: ['(x + 2)(x + 3)', '(x + 3)(x + 2)', 'x² + 2x + 3x + 6', 'x(x + 5) + 6', '6 + 5x + x²', '2x² + 5x + 6 − x²', 'x(x + 2) + 3(x + 2)', '(x + 1)(x + 6) − 2x'],
    b: ['2x + 3x + 6', '3(x + 2) + 2x', '7x − (2x − 6)', '5(x + 1) + 1', '6 + 5x', '8x + 6 − 3x', '(x + 2)(x + 3) − x²', '2(x + 3) + 3x'],
    c: ['2x × 3x', '3x(2x)', 'x² + 5x²', '6x(x + 1) − 6x', '−2x × (−3x)', '8x² − 2x²', '3x × 2x', '−(−6x²)']
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 4).forEach(t => items.push({ cat, t, html: `<span class="oc-piece">${t}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => ({
    a: `${it.t} = x² + 5x + 6 : on développe, puis on regroupe les x² ensemble, les x ensemble et les nombres ensemble.`,
    b: `${it.t} = 5x + 6 : une fois développée et réduite, il ne reste que des x et un nombre.`,
    c: `${it.t} = 6x² : on multiplie les nombres entre eux et x × x = x².`
  })[it.cat];
  C.triTextes = {
    titre: 'Perles rangées !', parfait: 'Aucune erreur : Octavie la pieuvre applaudit avec ses huit bras !', reste: 'Perles', unite: 'perle',
    consigne: 'Glisse chaque perle dans le coquillage qui porte la même expression, une fois développée et réduite.', choisir: 'Choisis maintenant un coquillage.', rate: 'Pas ce coquillage !', nomCible: 'Coquillage'
  };

  /* ================= Dominos : une même expression, plusieurs écritures ================= */
  const FAMILLES = [
    ['3(x + 2)', '3x + 6', '3 × x + 3 × 2', '6 + 3x'],
    ['−(x − 4)', '−x + 4', '4 − x', 'l’opposé de x − 4'],
    ['x(x + 1)', 'x² + x', 'x × x + x × 1'],
    ['(x + 1)(x + 2)', 'x² + 3x + 2', 'x² + 2x + x + 2'],
    ['2x × 4x', '8x²', '8 × x × x'],
    ['5x + 3 − 2x + 7', '3x + 10', '10 + 3x'],
    ['2(x − 5)', '2x − 10', '−10 + 2x'],
    ['(x − 1)(x + 1)', 'x² − 1', 'x² + x − x − 1'],
    ['(x + 3)(x + 3)', 'x² + 6x + 9', 'x² + 3x + 3x + 9'],
    ['−2(x + 3)', '−2x − 6', '−6 − 2x'],
    ['4x − (3x − 7)', 'x + 7', '7 + x'],
    ['x(2x − 3)', '2x² − 3x', '2x × x − 3x'],
    ['(2x + 1)(x + 4)', '2x² + 9x + 4', '2x² + 8x + x + 4'],
    ['7 + (2x − 5)', '2x + 2', '2(x + 1)'],
    ['−(x² − 4x + 1)', '−x² + 4x − 1', '4x − x² − 1'],
    ['(x + 5)(x − 2)', 'x² + 3x − 10', 'x² − 2x + 5x − 10']
  ];
  const dom = t => ({ html: `<span class="oc-dom${/[a-zé]{4}/i.test(t) ? ' oc-dom-txt' : ''}">${t}</span>` });
  C.dominos = function (nb_ = 8, intrus = 2) {
    const idx = shuffle(FAMILLES.map((_, i) => i));
    const chaine = idx.slice(0, nb_ + 2), autres = idx.slice(nb_ + 2, nb_ + 2 + intrus);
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
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend (développe ou réduis de tête).',
    faux: 'Ces deux moitiés ne sont pas la même expression : développe et réduis, ou essaie avec x = 1 ou x = 2.'
  };

  /* ================= Jeu de bulles : réduire, opposé, développer ================= */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f) && f) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const a = rand(2, 9), b = rand(2, 9), c = rand(1, a - 1 || 1), d = rand(1, 9);
      return { q: `Réduis<br>${a}x + ${b} − ${c}x + ${d}`, why: `${a}x − ${c}x = ${a - c}x et ${b} + ${d} = ${b + d}.`,
        choices: choix(bin(a - c, b + d), [bin(a + c, b + d), bin(a - c, b - d), `${a - c + b + d}x`, bin(a - c, b * d)]) }; },
    () => { const a = rand(2, 5), b = rand(2, 9), c = rand(1, 6);
      return { q: `Réduis<br>${a}x² + ${b}x − x² + ${c}x`, why: `${a}x² − x² = ${a - 1}x² et ${b}x + ${c}x = ${b + c}x.`,
        choices: choix(poly(a - 1, b + c, 0), [poly(a, b + c, 0), `${a - 1 + b + c}x²`, poly(a - 1, b - c, 0), `${a - 1 + b + c}x³`]) }; },
    () => { const a = rand(2, 9), b = rand(1, 9);
      return { q: `L’opposé de<br>${a}x − ${b}`, why: `On change tous les signes : −(${a}x − ${b}) = −${a}x + ${b}.`,
        choices: choix(bin(-a, b), [bin(-a, -b), bin(a, b), bin(a, -b)]) }; },
    () => { const c = rand(5, 12), b = rand(1, 9);
      return { q: `Supprime les parenthèses<br>${c}x − (x − ${b})`, why: `${c}x − x + ${b} = ${bin(c - 1, b)} : le signe − change les signes dans la parenthèse.`,
        choices: choix(bin(c - 1, b), [bin(c - 1, -b), bin(c + 1, b), bin(c + 1, -b)]) }; },
    () => { const D = G.simple();
      return { q: `Développe<br>${D.texte}`, why: `${D.k} × ${D.a === 1 ? 'x' : D.a + 'x'} + ${D.k} × ${pn(D.b)} = ${D.rep}.`,
        choices: choix(D.rep, [bin(D.k * D.a, D.b), bin(D.k * D.a, D.k + D.b), bin(D.k * D.a, -D.k * D.b), bin(D.k + D.a, D.k * D.b)]) }; },
    () => { const k = rand(2, 6), b = rand(1, 9);
      return { q: `Développe<br>−${k}(x − ${b})`, why: `−${k} × x = −${k}x et −${k} × (−${b}) = +${k * b}.`,
        choices: choix(bin(-k, k * b), [bin(-k, -k * b), bin(-k, -b), bin(k, -k * b)]) }; },
    () => { const b = rand(1, 9), s = pick([1, -1]);
      return { q: `Développe<br>x(x ${s > 0 ? '+' : '−'} ${b})`, why: `x × x = x² et x × ${pn(s * b)} = ${s * b < 0 ? '−' : ''}${b}x.`,
        choices: choix(poly(1, s * b, 0), [poly(0, 1, s * b), poly(2, s * b, 0), poly(1, 0, s * b), poly(0, 1 + s * b, 0)]) }; },
    () => { const D = G.double();
      return { q: `Développe et réduis<br>${D.texte}`, why: `${somme(D.etapes)} = ${D.rep}.`,
        choices: choix(D.rep, [poly(1, 0, D.a * D.b), poly(1, D.a + D.b, D.a + D.b), poly(1, D.a * D.b, D.a + D.b), poly(0, 1 + 1, D.a + D.b)]) }; },
    () => { const a = rand(1, 5), b = rand(1, 5);
      return { q: `Développe et réduis<br>(x − ${a})(x + ${b})`, why: `x² + ${b}x − ${a}x − ${a * b} = ${poly(1, b - a, -a * b)}. Attention : (−${a}) × ${b} = −${a * b}.`,
        choices: choix(poly(1, b - a, -a * b), [poly(1, b - a, a * b), poly(1, a + b, -a * b), poly(1, 0, -a * b), poly(1, a - b, -a * b)]) }; },
    () => { const a = rand(3, 5), b = rand(2, 4);
      return { q: `Réduis<br>${a}x × ${b}x`, why: `${a} × ${b} = ${a * b} et x × x = x².`,
        choices: choix(`${a * b}x²`, [`${a * b}x`, `${a + b}x²`, `${a + b}x`]) }; },
    () => { const x = pick([1, 2, 3]), a = rand(1, 4), b = rand(1, 4);
      return { q: `Pour x = ${x}<br>(x + ${a})(x + ${b}) = ?`, why: `(${x} + ${a}) × (${x} + ${b}) = ${x + a} × ${x + b} = ${(x + a) * (x + b)}.`,
        choices: choix(String((x + a) * (x + b)), [String(x + a + x + b), String(x * x + a * b), String((x + a) * (x + b) + x), String(x * x + a + b)]) }; }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du plongeur', intro: 'Une expression s’affiche en haut. Vise la bulle qui porte le bon résultat avant qu’elle remonte à la surface.',
    feu: '🫧 Plonger !', perdu: 'Plus d’air dans la bouteille !', fini: 'Retour à la surface !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch05'] = C;
})(window.MJ);
