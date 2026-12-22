/* Contenu du chapitre 14 de 3e « Identités remarquables » (univers « Le Labo des identités »).
   Source : « [cours]Identites remarquables », les questions flash et le contrôle (Drive, 3e, chapitre 14), 4 parties :
   I. Les trois identités remarquables, II. Développer, III. Factoriser, IV. Résoudre une équation.
   Ce fichier contient :
   - MJ.Idr : écriture de (ax + b)², (ax − b)² et (ax + b)(ax − b), carré découpé (figure de (a + b)²),
     lecture d'une forme factorisée tapée ((x + 3)(x − 3) = (x − 3)(x + 3) ; un produit est exigé)
     et des solutions tapées (« 7 et −7 », « x = −7 ou x = 7 », « ±7 », « aucune ») ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Utilise MJ.Aff (nombres), MJ.Lit (expressions) et MJ.Dist (écriture des sommes, rectangle des aires). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, dec } = MJ.U;   // dec : 9801 -> 9 801
  const { nb, valeur, proche } = MJ.Aff;
  const { bin, poly, aire } = MJ.Dist;
  const { lire, poly: polyDe, egales } = MJ.Lit;

  /* Lettres des formules en italique (x ≠ ×) : même mise en forme que le calcul littéral de 5e */
  if (!MJ.Lit.themesItalique.includes('chimie')) MJ.Lit.themesItalique.push('chimie');
  /* Lettre en italique dans une phrase (a, b…), là où la mise en forme automatique ne la reconnaît pas */
  const v = l => `<i class="m-var">${l}</i>`;

  /* ================= Écriture des identités =================
     k = 1 : (ax + b)² ; k = −1 : (ax − b)² ; k = 0 : (ax + b)(ax − b) */
  const terme = a => bin(a, 0);   // 1 -> x, 3 -> 3x
  const facteurs = (k, a, b) => (k ? `(${bin(a, k * b)})²` : `(${bin(a, b)})(${bin(a, -b)})`);
  const developpe = (k, a, b) => (k ? poly(a * a, 2 * k * a * b, b * b) : poly(a * a, 0, -b * b));
  /* La ligne de calcul : (3x)² − 2 × 3x × 2 + 2² */
  const carreDe = a => (a === 1 ? 'x²' : `(${terme(a)})²`);
  const detail = (k, a, b) => (k ? `${carreDe(a)} ${k > 0 ? '+' : '−'} 2 × ${terme(a)} × ${nb(b)} + ${nb(b)}²` : `${carreDe(a)} − ${nb(b)}²`);
  const identite = k => (k > 0 ? '(a + b)² = a² + 2ab + b²' : k < 0 ? '(a − b)² = a² − 2ab + b²' : '(a + b)(a − b) = a² − b²');

  /* Le carré de côté a + b découpé en quatre morceaux ; cases : textes des quatre aires */
  const carre = (a, b, cases, classe = '') => aire({ haut: [a, b], gauche: [a, b], cases, larg: [100, 60], classe: 'oc-aire lab-carre ' + classe });

  /* ================= Forme factorisée tapée ================= */
  /* Facteurs d'un produit, parenthèses inutiles retirées ; un carré compte pour deux facteurs */
  function listeFacteurs(n, out = []) {
    if (n.t === 'par') { const c = n.a; if (['*', '^', 'par', 'neg'].includes(c.t)) return listeFacteurs(c, out); out.push(c); }
    else if (n.t === '*') { listeFacteurs(n.a, out); listeFacteurs(n.b, out); }
    else if (n.t === 'neg') listeFacteurs(n.a, out);
    else if (n.t === '^') for (let i = 0; i < n.b.v; i++) listeFacteurs(n.a, out);
    else out.push(n);
    return out;
  }
  const contientX = n => { const P = polyDe(n); return !!P && Object.keys(P).some(c => c !== ''); };
  const estProduit = L => listeFacteurs(L.arbre).filter(contientX).length >= 2;
  /* Trou « factorise » : tout produit égal, dans n'importe quel ordre */
  function facto(attendu, msgs = {}) {
    const ref = lire(attendu);
    return {
      rep: attendu,
      check: s => {
        const L = lire(s);
        if (!L) return { ok: false, msg: 'Écris un produit comme (x + 3)(x − 3).' };
        if (!egales(L, ref)) {
          const k = Object.keys(msgs).find(m => egales(L, lire(m)));
          return { ok: false, msg: k ? msgs[k] : 'Développe ta réponse pour la vérifier.' };
        }
        return estProduit(L) ? { ok: true } : { ok: false, msg: 'C’est égal, mais ce n’est pas factorisé : écris un produit de deux parenthèses.' };
      }
    };
  }

  /* ================= Solutions tapées ================= */
  const AUCUNE = /^(aucune?( solutions?)?|pas de solutions?|il n y (en )?a (pas|aucune)( de)?( solutions?)?|0 solutions?|zero solutions?|impossible|rien|vide)$/;
  /* Liste des solutions tapées ; [] pour « aucune » ; null si la saisie est illisible */
  function lireSolutions(brut) {
    const s = String(brut == null ? '' : brut).trim();
    if (s === '∅' || AUCUNE.test(normTexte(s))) return [];
    const mots = s.toLowerCase().replace(/^s\s*=\s*/, '').replace(/[−–—]/g, '-').replace(/(les|la)?\s*solutions?\s*(sont|est)?\s*:?/g, ' ')
      .replace(/x\s*[₁₂12]?\s*=/g, ' ; ').replace(/[{}[\]]/g, ' ').replace(/([-±√])\s+/g, '$1').replace(/\s*([/÷])\s*/g, '$1').replace(/,\s+/g, ' ; ')
      .split(/\s*;\s*|\s+/).filter(m => m && m !== 'et' && m !== 'ou');
    if (!mots.length) return null;
    const out = [];
    for (const m of mots) {
      const [, signe, racine, reste] = m.match(/^(±|\+\/-|\+-|-|\+)?(√)?(.*)$/);
      let x = valeur(reste);
      if (x == null) return null;
      if (racine) x = Math.sqrt(x);
      if (signe && signe !== '-' && signe !== '+') out.push(x, -x); else out.push(signe === '-' ? -x : x);
    }
    return out;
  }
  function sols(attendues, msgs = {}) {
    const dans = (x, T) => T.some(a => proche(a, x));
    return {
      rep: attendues.length ? attendues.map(nb).join(' et ') : 'aucune',
      check: s => {
        const L = lireSolutions(s);
        if (!L) return { ok: false, msg: 'Écris les solutions séparées par « et » (par exemple 7 et −7), ou « aucune ».' };
        if (L.every(x => dans(x, attendues)) && attendues.every(a => dans(a, L))) return { ok: true };
        if (!attendues.length) return { ok: false, msg: 'Un carré n’est jamais négatif : écris « aucune ».' };
        const k = Object.keys(msgs).find(m => L.some(x => !dans(x, attendues) && proche(Number(m), x)));
        if (k != null) return { ok: false, msg: msgs[k] };
        if (L.length && L.every(x => dans(x, attendues))) return { ok: false, msg: 'Il manque une solution : pense au nombre négatif.' };
        return { ok: false, msg: '' };
      }
    };
  }

  /* ================= Calcul mental : le produit, sa décomposition, le résultat ================= */
  const NB = {
    /* n² avec n = d ± e */
    carre() {
      const d = pick([20, 30, 40, 50, 60, 100, 100]), e = d === 100 ? rand(1, 3) : pick([1, 1, 2]), k = pick([1, -1]), n = d + k * e, s = k > 0 ? '+' : '−', o = k > 0 ? '−' : '+';
      return { texte: `${n}²`, dec: `(${d} ${s} ${e})²`, res: n * n, calcul: `${dec(d * d)} ${s} ${dec(2 * d * e)} + ${e * e}`,
        faux: [`(${d} ${o} ${e})²`, `(${d} + ${e})(${d} − ${e})`, `${d}² ${s} ${e}²`], sansDouble: d * d + e * e };
    },
    /* (d + e)(d − e) */
    produit() {
      const d = pick([20, 30, 40, 50, 60, 100]), e = rand(1, d === 100 ? 5 : 3), ordre = Math.random() < .5;
      return { texte: ordre ? `${d - e} × ${d + e}` : `${d + e} × ${d - e}`, dec: `(${d} + ${e})(${d} − ${e})`, res: d * d - e * e, calcul: `${dec(d * d)} − ${e * e}`,
        faux: [`(${d} + ${e})²`, `(${d} − ${e})²`, `(${d} + ${e})(${d} + ${e + 1})`], sansDouble: d * d + e * e };
    },
    /* a² − b² avec a − b petit */
    difference() {
      const e = pick([1, 1, 2]), b = rand(12, 49), a = b + e;
      return { texte: `${a}² − ${b}²`, dec: `(${a} + ${b})(${a} − ${b})`, res: (a + b) * e, calcul: `${a + b} × ${e}`,
        faux: [`(${a} − ${b})²`, `(${a} + ${b})²`, `2 × (${a} − ${b})`], sansDouble: e * e };
    }
  };

  MJ.Idr = { v, terme, facteurs, developpe, detail, identite, carre, facto, estProduit, lireSolutions, sols, NB };

  const C = {};

  /* ================= Glisser-déposer : chaque échantillon dans le flacon de son identité ================= */
  C.triCategories = [
    { id: 'plus', label: '(a + b)²', hint: 'a² + 2ab + b²' },
    { id: 'moins', label: '(a − b)²', hint: 'a² − 2ab + b²' },
    { id: 'diff', label: '(a + b)(a − b)', hint: 'a² − b²' }
  ];
  /* [ce qui est écrit, son autre écriture] */
  const ITEMS_TRI = {
    plus: [['x² + 10x + 25', '(x + 5)²'], ['(x + 7)²', 'x² + 14x + 49'], ['4x² + 4x + 1', '(2x + 1)²'], ['101²', '(100 + 1)²'], ['x² + 6x + 9', '(x + 3)²'], ['(3x + 2)²', '9x² + 12x + 4'], ['(x + 4)(x + 4)', '(x + 4)²'], ['16 + 8x + x²', '(4 + x)²']],
    moins: [['x² − 6x + 9', '(x − 3)²'], ['(x − 8)²', 'x² − 16x + 64'], ['99²', '(100 − 1)²'], ['4x² − 12x + 9', '(2x − 3)²'], ['(5 − x)²', '25 − 10x + x²'], ['x² − 2x + 1', '(x − 1)²'], ['(x − 6)(x − 6)', '(x − 6)²'], ['(3x − 1)²', '9x² − 6x + 1']],
    diff: [['x² − 36', '(x + 6)(x − 6)'], ['4x² − 49', '(2x + 7)(2x − 7)'], ['103 × 97', '(100 + 3)(100 − 3)'], ['(x + 9)(x − 9)', 'x² − 81'], ['100 − x²', '(10 + x)(10 − x)'], ['(3x − 4)(3x + 4)', '9x² − 16'], ['52 × 48', '(50 + 2)(50 − 2)'], ['35² − 34²', '(35 + 34)(35 − 34)']]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 4).forEach(([t, autre]) => items.push({ cat, t, autre, html: `<span class="lab-piece">${t}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => `${it.t} = ${it.autre} : ${{ plus: 'c’est le carré d’une somme, (a + b)²', moins: 'c’est le carré d’une différence, (a − b)²', diff: 'c’est (a + b)(a − b), la différence de deux carrés' }[it.cat]}.`;
  C.triTextes = {
    titre: 'Échantillons classés !', parfait: 'Aucune erreur : le laboratoire est parfaitement rangé !', reste: 'Échantillons', unite: 'échantillon',
    consigne: 'Glisse chaque échantillon dans le flacon de l’identité remarquable qu’il utilise.', choisir: 'Choisis maintenant un flacon.', rate: 'Pas ce flacon !', nomCible: 'Flacon'
  };

  /* ================= Dominos : une même expression, plusieurs écritures ================= */
  const FAMILLES = [
    ['(x + 3)²', 'x² + 6x + 9', '(x + 3)(x + 3)'],
    ['(x − 3)²', 'x² − 6x + 9', '(x − 3)(x − 3)'],
    ['(x + 3)(x − 3)', 'x² − 9', 'x² − 3²'],
    ['(x + 5)²', 'x² + 10x + 25', '25 + 10x + x²'],
    ['(x − 5)²', 'x² − 10x + 25', '25 − 10x + x²'],
    ['(x + 5)(x − 5)', 'x² − 25', 'x² − 5²'],
    ['(x + 4)²', 'x² + 8x + 16', '(x + 4)(x + 4)'],
    ['(2x + 1)²', '4x² + 4x + 1', '(2x)² + 4x + 1²'],
    ['(2x + 1)(2x − 1)', '4x² − 1', '(2x)² − 1²'],
    ['(3x − 2)²', '9x² − 12x + 4', '(3x − 2)(3x − 2)'],
    ['(3x + 2)(3x − 2)', '9x² − 4', '(3x)² − 2²'],
    ['(10 + x)(10 − x)', '100 − x²', '10² − x²'],
    ['99²', '(100 − 1)²', '10 000 − 200 + 1'],
    ['21 × 19', '(20 + 1)(20 − 1)', '400 − 1'],
    ['31²', '(30 + 1)²', '900 + 60 + 1'],
    ['x² + 16', '16 + x²', 'x² + 4²']
  ];
  /* Une parenthèse ne se coupe pas en fin de ligne : on passe à la ligne entre deux facteurs */
  const dom = t => ({ html: `<span class="lab-dom">${t.replace(/\([^)]*\)²?/g, m => `<span class="lab-bloc">${m}</span><wbr>`)}</span>` });
  C.dominosFamilles = FAMILLES;
  C.dominos = function (nb_ = 8, intrus = 2) {
    const E = shuffle(FAMILLES.map((f, i) => ({ i, t: shuffle(f) })));
    const chaine = E.slice(0, nb_ + 2), autres = E.slice(nb_ + 2, nb_ + 2 + intrus);
    const dominos = [];
    for (let k = 0; k <= nb_; k++) dominos.push({ g: dom(chaine[k].t[1]), d: dom(chaine[k + 1].t[0]), vg: chaine[k].i, vd: chaine[k + 1].i });
    const pieges = autres.map(f => { const c = pick(chaine.slice(2)); return { g: dom(f.t[0]), d: dom(c.t[2]), vg: f.i, vd: c.i, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_ };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend.',
    faux: 'Ces deux moitiés ne sont pas égales : repère a et b, puis applique la bonne identité remarquable.'
  };

  /* ================= Jeu de bulles ================= */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const [q, r, f] = pick([['(a + b)²', 'a² + 2ab + b²', ['a² + b²', 'a² − 2ab + b²', 'a² − b²']], ['(a − b)²', 'a² − 2ab + b²', ['a² − b²', 'a² + 2ab + b²', 'a² − 2ab − b²']], ['(a + b)(a − b)', 'a² − b²', ['a² + b²', 'a² − 2ab + b²', 'a² + 2ab − b²']]]);
      return { q: `Développe<br>${q}`, why: `${q} = ${r}.`, choices: choix(r, f) }; },
    () => { const b = rand(2, 9);
      return { q: `Développe<br>(x + ${b})²`, why: `Le double produit vaut 2 × x × ${b} = ${2 * b}x.`, choices: choix(poly(1, 2 * b, b * b), [poly(1, 0, b * b), poly(1, b, b * b), poly(1, -2 * b, b * b), poly(1, 2 * b, 2 * b)]) }; },
    () => { const b = rand(2, 9);
      return { q: `Développe<br>(x − ${b})²`, why: `Le double produit vaut −2 × x × ${b} = −${2 * b}x, et ${b}² = ${b * b} est positif.`, choices: choix(poly(1, -2 * b, b * b), [poly(1, 0, -b * b), poly(1, -2 * b, -b * b), poly(1, -b, b * b), poly(1, 2 * b, b * b)]) }; },
    () => { const b = rand(2, 9);
      return { q: `Développe<br>(x + ${b})(x − ${b})`, why: `(a + b)(a − b) = a² − b² : on obtient x² − ${b}².`, choices: choix(poly(1, 0, -b * b), [poly(1, 0, b * b), poly(1, 0, -2 * b), poly(1, -2 * b, b * b), poly(1, 2 * b, -b * b)]) }; },
    () => { const a = rand(2, 6);
      return { q: `(${a}x)² = ?`, why: `(${a}x)² = ${a}² × x² = ${a * a}x².`, choices: choix(`${a * a}x²`, [`${a}x²`, a === 2 ? '8x²' : `${2 * a}x²`, `${a * a}x`, `${2 * a}x`]) }; },
    () => { const b = rand(2, 10);
      return { q: `Factorise<br>x² − ${b * b}`, why: `x² − ${b * b} = x² − ${b}² = (x + ${b})(x − ${b}).`, choices: choix(facteurs(0, 1, b), [facteurs(-1, 1, b), facteurs(1, 1, b), `(x + ${b * b})(x − ${b * b})`, `(x + ${b * b})(x − 1)`]) }; },
    () => { const a = rand(2, 5), b = pick([1, 3, 7]);
      return { q: `Factorise<br>${a * a}x² − ${b * b}`, why: `${a * a}x² = (${a}x)² et ${b * b} = ${b}².`, choices: choix(facteurs(0, a, b), [facteurs(-1, a, b), facteurs(0, a * a, b), facteurs(1, a, b)]) }; },
    () => { const N = pick([NB.produit, NB.difference])();
      return { q: `De tête<br>${N.texte}`, why: `${N.texte} = ${N.dec} = ${N.calcul} = ${dec(N.res)}.`, choices: choix(dec(N.res), [dec(N.res + 10), dec(N.res - 10), dec(N.sansDouble), dec(N.res + 2)]) }; },
    () => { const N = NB.carre();
      return { q: `De tête<br>${N.texte}`, why: `${N.texte} = ${N.dec} = ${N.calcul} = ${dec(N.res)}.`, choices: choix(dec(N.res), [dec(N.sansDouble), dec(N.res + 10), dec(N.res - 100), dec(N.res + 100)]) }; },
    () => { const k = rand(2, 10);
      return { q: `Résous<br>x² = ${k * k}`, why: `${k}² = ${k * k} et (−${k})² = ${k * k} : deux solutions.`, choices: choix(`${k} et −${k}`, [`${k}`, `${nb(k * k / 2)}`, `−${k}`, 'aucune solution']) }; },
    () => { const k = rand(1, 9);
      return { q: `Résous<br>x² = −${k * k}`, why: 'Un carré n’est jamais négatif : il n’y a aucune solution.', choices: choix('aucune solution', [`${k}`, `−${k}`, `${k} et −${k}`]) }; }
  ];
  let sacQB = [];
  C.bubbleQuestions = QB;
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du bécher', intro: 'Une question s’affiche en haut. Vise avec la pipette la bulle qui porte la bonne réponse avant qu’elle s’échappe du bécher.',
    feu: '🧪 Allumer le bec Bunsen', perdu: 'La mousse a débordé !', fini: 'L’expérience est terminée !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch14'] = C;
})(window.MJ);
