/* Contenu du chapitre 7 de 4e « Calcul littéral » (univers « Le Dojo des lettres masquées »).
   Source : « [cours]Calcul litteral.pdf » (Drive, 4e, chapitre 7), 4 parties :
   I. Sommes et produits, II. Développer, III. Factoriser, IV. Démontrer avec le calcul littéral.
   Ce fichier contient :
   - MJ.Dojo : tirages d'expressions k(ax + b) et kx(ax + b) avec leur forme développée et factorisée, contrôle d'une
     expression factorisée tapée (`factorisee`), tatamis en rangées (`tatamis`), programmes de calcul (`TOURS`, `DUELS`),
     familles d'expressions égales avec leurs pièges (`clones`) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   À charger après MJ.Lit (5e-ch06-litteral.js) et MJ.Dist (3e-ch05-distributivite.js). */
(function (MJ) {
  const { rand, pick, shuffle, gcd } = MJ.U;
  const { poly, bin, fac, pn, corps } = MJ.Dist;
  const Lit = MJ.Lit;

  /* Lettres des formules en italique (x ≠ ×) */
  if (!Lit.themesItalique.includes('ninja')) Lit.themesItalique.push('ninja');
  /* x en italique dans un dessin SVG */
  const svgX = t => String(t).replace(/x/g, '<tspan class="nj-var">x</tspan>');

  /* ================= Produits et sommes ================= */
  /* k·p·(ax + b), p = '' ou 'x' ; a et b premiers entre eux : k (ou kx) est donc le plus grand facteur commun */
  function expression(k, p, a, b) {
    const f = fac(k, p), dedans = bin(a, b);
    return {
      k, p, a, b, f, dedans,
      fact: `${f}(${dedans})`,
      dev: p ? poly(k * a, k * b, 0) : bin(k * a, k * b),
      t1: p ? poly(k * a, 0, 0) : bin(k * a, 0),          // premier terme développé
      t2: p ? bin(k * b, 0) : MJ.Aff.nb(k * b)            // second terme développé, avec son signe
    };
  }
  function tirer({ x = false, neg = false, moins = true, un = false, maxK = 9, maxA = 3, maxB = 7 } = {}) {
    let a, b;
    do { a = rand(1, maxA); b = un ? 1 : rand(1, maxB); } while (gcd(a, b) !== 1);
    const k = x ? rand(1, 4) : rand(2, maxK);
    return expression(neg ? -k : k, x ? 'x' : '', a, moins && Math.random() < .5 ? -b : b);
  }

  /* ================= Réponses tapées : une expression factorisée =================
     Accepte 3(x + 2), 3 × (x + 2), (x + 2) × 3, (2 + x)3… ; refuse une somme, et une factorisation incomplète. */
  function factorisee(attendu, msgs = {}) {
    const ref = Lit.lire(attendu);
    const nu = n => (n.t === 'par' ? nu(n.a) : n);
    const facteurs = (n, out = []) => {
      const m = nu(n);
      if (m.t === '*') { facteurs(m.a, out); facteurs(m.b, out); } else if (m.t === 'neg') { out.push({ t: 'num', v: -1 }); facteurs(m.a, out); } else out.push(m);
      return out;
    };
    return {
      rep: attendu,
      check: s => {
        const L = Lit.lire(s);
        if (!L) return { ok: false, msg: 'Écris un produit comme 3(x + 2).' };
        if (!Lit.egales(L, ref)) {
          const k = Object.keys(msgs).find(m => { const M = Lit.lire(m); return M && Lit.egales(L, M); });
          return { ok: false, msg: k ? msgs[k] : 'Redéveloppe ton expression pour vérifier.' };
        }
        const racine = nu(L.arbre);
        const produit = racine.t === '*' || (racine.t === 'neg' && nu(racine.a).t === '*');
        const F = produit ? facteurs(L.arbre) : [], sommes = F.filter(f => f.t === '+' || f.t === '-');
        if (!sommes.length) return { ok: false, msg: 'C’est égal, mais ce n’est pas un produit avec une parenthèse.' };
        for (const f of sommes) {
          const P = Lit.poly(f), cles = Object.keys(P), g = cles.reduce((d, c) => gcd(d, Math.round(P[c])), 0);
          if (g > 1) return { ok: false, msg: `C’est juste, mais on peut encore factoriser par ${g}.` };
          if (!cles.includes('')) return { ok: false, msg: 'C’est juste, mais x est encore un facteur commun dans la parenthèse.' };
        }
        return { ok: true };
      }
    };
  }

  /* ================= Tatamis : X longs (x sur 1) et U petits (1 sur 1) rangés en r rangées =================
     Les places manquantes sont en pointillés : le rectangle est plein quand r divise X et U. */
  function tatamis(X, U, r, { complet = false } = {}) {
    const cx = Math.ceil(X / r), cu = Math.ceil(U / r), L = 78, P = 30, H = 30, x0 = 34, y0 = 34;
    const larg = cx * L + cu * P;
    let s = '';
    for (let l = 0; l < r; l++) {
      for (let c = 0; c < cx; c++) s += piece(x0 + c * L, y0 + l * H, L, l * cx + c < X, 'x');
      for (let c = 0; c < cu; c++) s += piece(x0 + cx * L + c * P, y0 + l * H, P, l * cu + c < U, '1');
    }
    function piece(x, y, w, plein, t) {
      return plein
        ? `<rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${H - 3}" rx="3" fill="${t === 'x' ? '#8fbf5a' : '#f2c75c'}" stroke="#20264a" stroke-width="2"/><text x="${x + w / 2}" y="${y + H / 2 + 6}" text-anchor="middle" class="nj-tat">${svgX(t)}</text>`
        : `<rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="${H - 5}" rx="3" fill="#fff" fill-opacity=".45" stroke="#b3202c" stroke-width="2" stroke-dasharray="5 4"/>`;
    }
    if (complet) s += `<text x="${x0 + larg / 2}" y="22" text-anchor="middle" class="nj-cote">${svgX(bin(cx, cu))}</text><text x="${x0 - 8}" y="${y0 + r * H / 2 + 7}" text-anchor="end" class="nj-cote">${r}</text>`;
    /* largeur du dessin fixe pour une même série : les tatamis gardent leur taille quand on change le nombre de rangées */
    return { svg: `<svg class="nj-salle" viewBox="0 0 ${x0 + larg + 12} ${y0 + r * H + 10}" style="max-width:${(x0 + larg + 12) * 1.25}px" role="img" aria-label="${X} grands tatamis et ${U} petits tatamis en ${r} rangée${r > 1 ? 's' : ''}">${s}</svg>`, plein: X % r === 0 && U % r === 0 };
  }

  /* ================= Programmes de calcul : le tour de magie, étape par étape =================
     Chaque étape : [consigne, expression juste, [[expression fausse, indice]…]] */
  const TOURS = [
    () => { const b = rand(1, 4), a = b + rand(1, 4), d = a - b;   // « Tu obtiens d »
      return { fin: `Le résultat est toujours ${d}, quel que soit le nombre choisi`, nom: 'Le nombre deviné', etapes: [
        [`Ajoute ${a}`, `x + ${a}`, [[`${a}x`, `${a}x, c’est ${a} fois x. Ici on ajoute.`], [`x − ${a}`, 'On ajoute, on n’enlève pas.']]],
        ['Multiplie le résultat par 2', `2(x + ${a})`, [[`2x + ${a}`, `Tout le résultat est multiplié par 2, aussi ${a}.`], [`x + ${2 * a}`, 'Le nombre x aussi est multiplié par 2.']]],
        [`Enlève ${2 * b}, développe et réduis`, bin(2, 2 * d), [[bin(2, a - 2 * b), `2(x + ${a}) = 2x + ${2 * a} : le 2 multiplie aussi ${a}.`], [bin(2, 2 * (a + b)), `On enlève ${2 * b} : ${2 * a} − ${2 * b}.`]]],
        ['Divise par 2', `x + ${d}`, [[`x + ${2 * d}`, `La moitié de ${2 * d}, c’est ${d}.`], [bin(2, d), 'La moitié de 2x, c’est x.']]],
        ['Enlève le nombre du départ', String(d), [['x', `x + ${d} − x : les x s’annulent.`], [`2x + ${d}`, 'On enlève x : x − x = 0.']]]] }; },
    () => { const a = rand(2, 6), k = rand(3, 5);                  // on retrouve x
      return { fin: 'On retrouve toujours le nombre du départ', nom: 'Le nombre retrouvé', etapes: [
        [`Ajoute ${a}`, `x + ${a}`, [[`${a}x`, `${a}x, c’est ${a} fois x. Ici on ajoute.`], [`x − ${a}`, 'On ajoute, on n’enlève pas.']]],
        [`Multiplie le résultat par ${k}`, `${k}(x + ${a})`, [[`${k}x + ${a}`, `Tout le résultat est multiplié par ${k}, aussi ${a}.`], [`x + ${a * k}`, `Le nombre x aussi est multiplié par ${k}.`]]],
        [`Enlève ${a * k}, développe et réduis`, `${k}x`, [[`${k}x − ${a * k - a}`, `${k}(x + ${a}) = ${k}x + ${a * k} : ${k} multiplie aussi ${a}.`], [`${k}x + ${a * k}`, `Il faut encore enlever ${a * k}.`]]],
        [`Divise par ${k}`, 'x', [['1', `${k}x divisé par ${k}, il reste x.`], [`x − ${k}`, `${k}x, c’est ${k} fois x : on divise, on ne soustrait pas.`]]]] }; },
    () => { const k = rand(2, 5), b = rand(2, 6);                  // k·x + k·b, factoriser puis diviser
      return { fin: `Le résultat est toujours ${b}, quel que soit le nombre choisi`, nom: 'Le secret de la factorisation', etapes: [
        [`Multiplie par ${k}`, `${k}x`, [[`x + ${k}`, `Multiplier par ${k}, c’est prendre ${k} fois x.`], [k === 2 ? 'x²' : `x + ${k}x`, `${k} fois x s’écrit ${k}x.`]]],
        [`Ajoute ${k * b}`, `${k}x + ${k * b}`, [[`${k + k * b}x`, 'On n’ajoute pas des x et un nombre.'], [`${k}(x + ${k * b})`, `Développé, cela ferait ${k}x + ${k * k * b}.`]]],
        ['Factorise', `${k}(x + ${b})`, [[`${k}(x + ${k * b})`, `${k * b} = ${k} × ${b} : on garde ${b} dans la parenthèse.`], [`x(${k} + ${k * b})`, `x n’est pas un facteur de ${k * b}.`]]],
        [`Divise par ${k}`, `x + ${b}`, [[`x + ${k * b}`, `${k} × (x + ${b}) divisé par ${k} : il reste x + ${b}.`], [`${k}x + ${b}`, `On divise tout le produit par ${k}.`]]],
        ['Enlève le nombre du départ', String(b), [['x', `x + ${b} − x : les x s’annulent.`], [`2x + ${b}`, 'On enlève x : x − x = 0.']]]] }; },
    () => { const a = rand(2, 5);                                  // 3(x − a) + 3a − 2x
      return { fin: 'On retrouve toujours le nombre du départ', nom: 'Le double effacé', etapes: [
        [`Enlève ${a}`, `x − ${a}`, [[`${a} − x`, `On part de x et on enlève ${a}.`], [`x + ${a}`, 'On enlève, on n’ajoute pas.']]],
        ['Multiplie le résultat par 3', `3(x − ${a})`, [[`3x − ${a}`, `Tout le résultat est multiplié par 3, aussi ${a}.`], [`x − ${3 * a}`, 'Le nombre x aussi est multiplié par 3.']]],
        [`Ajoute ${3 * a}, développe et réduis`, '3x', [[bin(3, 2 * a), `3(x − ${a}) = 3x − ${3 * a} : 3 multiplie aussi ${a}.`], [bin(3, 6 * a), `Attention au signe : −${3 * a} + ${3 * a} = 0.`]]],
        ['Enlève le double du nombre du départ', 'x', [['5x', 'On enlève 2x : 3x − 2x.'], ['1', '3x − 2x = x : on garde la lettre.']]]] }; }
  ];

  /* Deux programmes : toujours le même résultat ? { A, B : consignes ; fa, fb : calculs ; ea, eb : expressions ; ok ; why } */
  const DUELS = [
    () => { const a = rand(2, 6); return { ok: true, A: ['Triple le nombre', `Ajoute ${3 * a}`], B: [`Ajoute ${a}`, 'Multiplie par 3'], fa: x => 3 * x + 3 * a, fb: x => 3 * (x + a), ea: `3x + ${3 * a}`, eb: `3(x + ${a})`, why: `B donne 3(x + ${a}) = 3x + ${3 * a}, comme A. C’est démontré pour tous les nombres !` }; },
    () => { const a = rand(2, 4); return { ok: true, A: [`Enlève ${a}`, 'Multiplie par 4', 'Ajoute le nombre du départ'], B: ['Multiplie par 5', `Enlève ${4 * a}`], fa: x => 4 * (x - a) + x, fb: x => 5 * x - 4 * a, ea: `4(x − ${a}) + x`, eb: `5x − ${4 * a}`, why: `A donne 4(x − ${a}) + x = 4x − ${4 * a} + x = 5x − ${4 * a}, comme B. C’est démontré !` }; },
    () => ({ ok: false, A: ['Mets le nombre au carré'], B: ['Double le nombre'], fa: x => x * x, fb: x => 2 * x, ea: 'x²', eb: '2x', why: 'Avec 0 et avec 2, on trouve pareil, mais pas avec 1 : 1² = 1 et 2 × 1 = 2. Un seul contre-exemple suffit !' }),
    () => ({ ok: false, A: ['Multiplie par 4', 'Ajoute 5'], B: ['Multiplie par 9'], fa: x => 4 * x + 5, fb: x => 9 * x, ea: '4x + 5', eb: '9x', why: 'L’égalité 4x + 5 = 9x est vraie pour x = 1, mais pas pour x = 0 : on trouve 5 et 0. Un seul contre-exemple suffit !' }),
    () => { const a = rand(2, 4); return { ok: false, A: [`Ajoute ${a}`, 'Mets le résultat au carré'], B: ['Mets le nombre au carré', `Ajoute ${a * a}`], fa: x => (x + a) ** 2, fb: x => x * x + a * a, ea: `(x + ${a})²`, eb: `x² + ${a * a}`, why: `Avec 0, on trouve pareil, mais avec 1 : (1 + ${a})² = ${(1 + a) ** 2} et 1² + ${a * a} = ${1 + a * a}. Un seul contre-exemple suffit !` }; }
  ];

  /* ================= L'intrus masqué : trois expressions égales et un piège ================= */
  const CLONES = [
    () => { const k = rand(2, 6), b = rand(2, 6); return { r: `${k}x + ${k * b}`, bons: [`${k}(x + ${b})`, `${k}x + ${k * b}`, `${k * b} + ${k}x`, `(x + ${b}) × ${k}`], faux: [`${k}x + ${b}`, `${k + k * b}x`], why: `${k} multiplie x et aussi ${b}.` }; },
    () => { const k = rand(2, 6), b = rand(2, 6); return { r: `${k}x − ${k * b}`, bons: [`${k}(x − ${b})`, `${k}x − ${k * b}`, `−${k * b} + ${k}x`, `(x − ${b}) × ${k}`], faux: [`${k}x − ${b}`, `${k * b} − ${k}x`], why: `${k} multiplie x et aussi −${b}.` }; },
    () => { const a = rand(2, 4), b = a + 1; return { r: `${a * b}x²`, bons: [`${a}x × ${b}x`, `${a * b}x²`, `${a * b} × x × x`, `x × ${a * b}x`], faux: [`${a * b}x`, `${a + b}x²`], why: `${a} × ${b} = ${a * b} et x × x = x².` }; },
    () => { const a = rand(2, 6), c = rand(2, 5), b = rand(2, 9); return { r: `${a + c}x + ${b}`, bons: [`${a}x + ${b} + ${c}x`, `${a + c}x + ${b}`, `${b} + ${a + c}x`, `${a}x + ${c}x + ${b}`], faux: [`${a + b + c}x`, `${a + c}x² + ${b}`], why: `${a}x + ${c}x = ${a + c}x, et le nombre ${b} reste à part.` }; },
    () => { const b = rand(2, 7); return { r: `x² + ${b}x`, bons: [`x(x + ${b})`, `x² + ${b}x`, `${b}x + x²`, `x × x + ${b} × x`], faux: [`${b + 1}x²`, `x² + ${b}`], why: `x² et ${b}x ne sont pas de même nature : on ne les regroupe pas.` }; },
    () => { const c = rand(5, 9), b = rand(1, 4); return { r: `${c + b} − x`, bons: [`${c} − (x − ${b})`, `${c + b} − x`, `−x + ${c + b}`, `${c} − x + ${b}`], faux: [`${c - b} − x`, `x − ${c + b}`], why: `Le signe − change tous les signes : ${c} − (x − ${b}) = ${c} − x + ${b}.` }; },
    () => { const a = rand(3, 9); return { r: `${a}x + ${a}`, bons: [`${a}(x + 1)`, `${a}x + ${a}`, `${a} + ${a}x`, `${a} × x + ${a} × 1`], faux: [`${2 * a}x`, `${a}x + 1`], why: `${a}x + ${a} = ${a} × x + ${a} × 1 = ${a}(x + 1).` }; },
    () => { const a = rand(4, 9); return { r: `${a - 1}x`, bons: [`${a}x − x`, `${a - 1}x`, `x × ${a - 1}`, `${a - 2}x + x`], faux: [String(a), `${a - 1}`], why: `${a}x − x = ${a}x − 1x = ${a - 1}x.` }; },
    () => { const k = rand(2, 5), b = rand(1, 5); return { r: bin(-k, k * b), bons: [`−${k}(x − ${b})`, `−${k}x + ${k * b}`, `${k * b} − ${k}x`, `${k}(${b} − x)`], faux: [`−${k}x − ${k * b}`, `${k}x − ${k * b}`], why: `(−${k}) × (−${b}) = +${k * b}.` }; }
  ];
  let sacC = [];
  /* { L: [{ t, intrus }] × 4 mélangés, why, r } */
  function clones() {
    if (!sacC.length) sacC = shuffle(CLONES);
    const c = sacC.pop()(), f = pick(c.faux);
    return { L: shuffle([...shuffle(c.bons).slice(0, 3).map(t => ({ t, intrus: false })), { t: f, intrus: true }]), r: c.r, why: c.why, intrus: f };
  }

  MJ.Dojo = { svgX, expression, tirer, factorisee, tatamis, TOURS, DUELS, CLONES, clones };

  const C = {};

  /* ================= Glisser-déposer : somme ou produit ? ================= */
  C.triCategories = [
    { id: 's', label: 'Somme', hint: 'ou différence de termes' },
    { id: 'p', label: 'Produit', hint: 'de facteurs' }
  ];
  const ITEMS_TRI = {
    s: [['5x + 8', 'une addition'], ['x² − 4', 'une soustraction'], ['7 − 3(x + 1)', 'une soustraction'], ['3x + 12', 'une addition'], ['4 + 2(x − 1)', 'une addition'], ['5x × 2 − x', 'une soustraction'],
      ['7x − 2', 'une soustraction'], ['x² + 5x', 'une addition'], ['2(x + 3) + x', 'une addition'], ['9 − (x − 2)', 'une soustraction']],
    p: ['5(x + 8)', '(x − 2)(x + 7)', '3x × 2x', '3(x + 4)', '5x(2 − x)', '(x + 1)(x − 3)', 'x(x + 6)', '−2x(x − 4)', '(x + 5) × 4', '12(3 + x)'].map(t => [t, 'une multiplication'])
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, count / 2).forEach(([t, op]) => items.push({ cat, t, op, html: `<span class="nj-piece">${t}</span>` })));
    return shuffle(items);
  };
  C.triExplain = it => `${it.t} : la dernière opération à effectuer est ${it.op}, c’est donc ${it.cat === 'p' ? 'un produit' : it.op === 'une addition' ? 'une somme' : 'une différence'}.`;
  C.triTextes = {
    titre: 'Rouleaux rangés !', parfait: 'Aucune erreur : Kata le hibou s’incline devant toi !', reste: 'Rouleaux', unite: 'rouleau',
    consigne: 'Cherche la dernière opération à effectuer, puis glisse le rouleau sous le bon portique.', choisir: 'Choisis maintenant un portique.', rate: 'Pas ce portique !', nomCible: 'Portique'
  };

  /* ================= Dominos : une même expression, développée, factorisée ou à réduire ================= */
  const FAMILLES = [
    ['3(x + 2)', '3x + 6', '6 + 3x'],
    ['2(x − 5)', '2x − 10', '−10 + 2x'],
    ['x(x + 1)', 'x² + x', 'x × x + x'],
    ['2x × 4x', '8x²', '8 × x × x'],
    ['5x + 3 − 2x', '3x + 3', '3(x + 1)'],
    ['4x + 4', '4(x + 1)', '4 + 4x'],
    ['−2(x + 3)', '−2x − 6', '−6 − 2x'],
    ['−(x − 4)', '4 − x', '−x + 4'],
    ['x² − 9x', 'x(x − 9)', '−9x + x²'],
    ['7x − x', '6x', '2 × 3x'],
    ['2(3x + 1)', '6x + 2', '2 + 6x'],
    ['5(2 − x)', '10 − 5x', '−5x + 10'],
    ['x² + x²', '2x²', '2 × x × x'],
    ['2x(x + 3)', '2x² + 6x', '6x + 2x²'],
    ['8 − (x + 3)', '5 − x', '−x + 5'],
    ['4(2x − 1)', '8x − 4', '−4 + 8x']
  ];
  C.FAMILLES = FAMILLES;   // pour les vérifications
  const dom = t => ({ html: `<span class="nj-dom">${t}</span>` });
  C.dominos = function (n = 8, intrus = 2) {
    const idx = shuffle(FAMILLES.map((_, i) => i));
    const chaine = idx.slice(0, n + 2), autres = idx.slice(n + 2, n + 2 + intrus);
    const E = {};
    idx.forEach(i => { E[i] = shuffle(FAMILLES[i]); });
    const dominos = [];
    for (let k = 0; k <= n; k++) dominos.push({ g: dom(E[chaine[k]][1]), d: dom(E[chaine[k + 1]][0]), vg: chaine[k], vd: chaine[k + 1] });
    const pieges = autres.map(v => { const cible = pick(chaine.slice(2)); return { g: dom(E[v][0]), d: dom(pick(FAMILLES[cible])), vg: v, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: n };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend (développe, factorise ou réduis de tête).',
    faux: 'Ces deux moitiés ne sont pas la même expression : développe et réduis, ou essaie avec x = 1 ou x = 2.'
  };

  /* ================= Jeu de bulles : réduire, développer, factoriser ================= */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const a = rand(2, 5), c = rand(2, 5), b = rand(1, 9); return { q: `Réduis<br>${a}x + ${b} + ${c}x`, why: `${a}x + ${c}x = ${a + c}x, et ${b} reste seul.`, choices: choix(`${a + c}x + ${b}`, [`${a + b + c}x`, `${a * c}x + ${b}`, `${a + c}x² + ${b}`]) }; },
    () => { const a = rand(3, 9); return { q: `Réduis<br>${a}x − x`, why: `x = 1x, donc ${a}x − x = ${a - 1}x.`, choices: choix(`${a - 1}x`, [`${a}`, `${a}x²`, `${a + 1}x`]) }; },
    () => { const a = rand(2, 5), b = rand(6, 9); return { q: `Réduis<br>${a}x − ${b}x`, why: `${a} − ${b} = −${b - a} : ${a}x − ${b}x = ${bin(a - b, 0)}.`, choices: choix(bin(a - b, 0), [bin(b - a, 0), `−${a + b}x`, `−${b - a}`]) }; },
    () => { const [a, b] = pick([[2, 3], [3, 4], [2, 5], [4, 5], [3, 5]]); return { q: `Réduis<br>${a}x × ${b}x`, why: `${a} × ${b} = ${a * b} et x × x = x².`, choices: choix(`${a * b}x²`, [`${a * b}x`, `${a + b}x²`, `${a + b}x`]) }; },
    () => { const [a, b] = pick([[4, 3], [2, 6], [5, 2], [2, 4]]); return { q: `Réduis<br>${a}x × (−${b}x)`, why: `${a} × (−${b}) = −${a * b} et x × x = x².`, choices: choix(`−${a * b}x²`, [`${a * b}x²`, `−${a * b}x`, `${a + b}x²`]) }; },
    () => { const E = tirer({ maxK: 6, maxA: 2, maxB: 5 }); return { q: `Développe<br>${E.fact}`, why: `${E.k} × ${corps(E.a, 'x')} = ${E.t1} et ${E.k} × ${pn(E.b)} = ${E.t2} : ${E.dev}.`, choices: choix(E.dev, [bin(E.k * E.a, E.b), bin(E.k * E.a, -E.k * E.b), bin(E.a, E.k * E.b)]) }; },
    () => { const k = rand(2, 5), b = rand(2, 7); return { q: `Développe<br>−${k}(x − ${b})`, why: `(−${k}) × (−${b}) = +${k * b} : −${k}x + ${k * b}.`, choices: choix(`−${k}x + ${k * b}`, [`−${k}x − ${k * b}`, `−${k}x − ${b}`, `${k}x − ${k * b}`]) }; },
    () => { const b = rand(2, 9); return { q: `Développe<br>x(x + ${b})`, why: `x × x = x² et x × ${b} = ${b}x.`, choices: choix(`x² + ${b}x`, [`x² + ${b}`, `2x + ${b}`, `${b + 1}x²`]) }; },
    () => { const c = rand(6, 9), b = rand(1, 4); return { q: `Réduis<br>${c} − (x + ${b})`, why: `On change tous les signes : ${c} − x − ${b} = ${c - b} − x.`, choices: choix(`${c - b} − x`, [`${c + b} − x`, `${c - b} + x`, `${c - b}x`]) }; },
    () => { const k = rand(2, 6), b = rand(2, 6); return { q: `Factorise<br>${k}x + ${k * b}`, why: `${k * b} = ${k} × ${b} : ${k}x + ${k * b} = ${k}(x + ${b}).`, choices: choix(`${k}(x + ${b})`, [`${k}(x + ${k * b})`, `x(${k} + ${b})`, `${b}(x + ${k})`].filter(t => !MJ.Dist.egal(t, `${k}(x + ${b})`))) }; },
    () => { const a = rand(3, 9); return { q: `Factorise<br>${a}x + ${a}`, why: `${a}x + ${a} = ${a} × x + ${a} × 1 : on n’oublie pas le 1.`, choices: choix(`${a}(x + 1)`, [`${a}(x + ${a})`, `${2 * a}x`, `${a}(x + 0)`]) }; },
    () => { const b = rand(2, 9); return { q: `Factorise<br>x² − ${b}x`, why: `x² = x × x et ${b}x = x × ${b} : x(x − ${b}).`, choices: choix(`x(x − ${b})`, [`x(x − ${b}x)`, `${b}(x² − x)`, `x²(1 − ${b})`]) }; }
  ];
  let sacQB = [];
  C.QB = QB;   // pour les vérifications
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les lanternes du dojo', intro: 'Une expression s’affiche en haut. Lance un shuriken sur la lanterne qui porte la bonne réponse avant qu’elle s’envole.',
    feu: '🥷 Hajime !', perdu: 'Les lanternes se sont envolées !', fini: 'Le gong a sonné !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch07'] = C;
})(window.MJ);
