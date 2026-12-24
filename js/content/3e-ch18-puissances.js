/* Contenu du chapitre 18 de 3e « Puissances et écriture scientifique » (univers « La Fourmilière des puissances »).
   Source : « [cours]Puissances et ecriture scientifique », les questions flash et l'interrogation (Drive, 3e, chapitre 18), 4 parties :
   I. Puissances d'un nombre, II. Règles de calcul, III. Puissances de 10 et préfixes, IV. Écriture scientifique.
   Ce fichier contient :
   - MJ.Puis : écriture des puissances et lecture des réponses tapées. Dans tout le chapitre, une puissance s'écrit « 2^5 » ou « 10^−3 »
     dans le code ; H('2^5') la met en forme en HTML et T('2^5') donne le texte « 2⁵ » (étiquettes, champs de saisie) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Réponses acceptées : 2^5 = 2⁵ = 2^(5) ; 10^-3 = 10⁻³ ; 5,2 × 10^−4 = 5.2*10^-4 = 5,2x10⁻⁴ = 5,2E-4 ; 0,04 = 1/25.
   Les valeurs sont comparées exactement (fractions d'entiers BigInt), même pour 10^24 ou 10^−27. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;

  /* ================= Écriture ================= */
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '−': '⁻' };
  const DESUP = Object.fromEntries(Object.entries(SUP).filter(([k]) => k !== '−').map(([k, s]) => [s, k]));
  const v = l => `<i class="m-var">${l}</i>`;                       // lettre en italique (x ≠ ×)
  const insec = s => String(s).replace(/ × 10\^/g, '\u00a0×\u00a010^');  // 5,2 × 10^4 ne se coupe pas en fin de ligne
  const T = s => insec(s).replace(/\^([-−]?\d+)/g, (_, e) => [...e].map(c => SUP[c]).join(''));
  const H = s => insec(s).replace(/(\([^()]*\)|[\d,]+|\b[a-z]\b)\^([-−]?\d+)/g, (_, b, e) => `<span class="fm-pw">${/^[a-z]$/.test(b) ? v(b) : b[0] === '(' ? `(${H(b.slice(1, -1))})` : b}<sup>${e.replace('-', '−')}</sup></span>`);
  const ent = n => String(n).replace('-', '−');                    // −3
  /* Puissance de base b (nombre, négatif entre parenthèses, ou texte) */
  const P = (b, n) => `${typeof b === 'number' && b < 0 ? `(${ent(b)})` : b}^${ent(n)}`;

  /* Le nombre m × 10^e (m entier) en écriture décimale : (52, −5) -> 0,000 52 */
  function deci(m, e = 0) {
    const neg = m < 0; let s = String(Math.abs(m)), f = '';
    if (e >= 0) s += '0'.repeat(e);
    else { s = s.padStart(-e + 1, '0'); f = s.slice(e).replace(/0+$/, ''); s = s.slice(0, e); }
    return (neg ? '−' : '') + s.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (f ? ',' + f.replace(/(\d{3})(?=\d)/g, '$1\u00a0') : '');
  }
  /* Le même nombre en écriture scientifique : (52, −5) -> 5,2 × 10^−4 */
  function scient(m, e = 0) {
    let s = String(m); while (s.length > 1 && s.endsWith('0')) { s = s.slice(0, -1); e++; }
    return `${s[0]}${s.length > 1 ? ',' + s.slice(1) : ''} × 10^${ent(e + s.length - 1)}`;
  }
  const expo = (m, e = 0) => e + String(m).length - 1;             // exposant de l'écriture scientifique

  /* ================= Lecture des réponses tapées ================= */
  const pgcd = (a, b) => { a = a < 0n ? -a : a; while (b) [a, b] = [b, a % b]; return a; };
  const F = (n, d) => { if (d === 0n) return null; if (d < 0n) { n = -n; d = -d; } const g = pgcd(n, d) || 1n; return { n: n / g, d: d / g }; };
  const fois = (a, b) => F(a.n * b.n, a.d * b.d), div = (a, b) => F(a.n * b.d, a.d * b.n), plus = (a, b, s) => F(a.n * b.d + s * b.n * a.d, a.d * b.d);
  const exposer = (a, k) => (k >= 0 ? F(a.n ** BigInt(k), a.d ** BigInt(k)) : a.n === 0n ? null : F(a.d ** BigInt(-k), a.n ** BigInt(-k)));

  /* « 5,2 × 10^−4 » -> { val: fraction exacte, arbre } ; null si illisible.
     o.lettre : la lettre x est une variable (sinon « x » est lu comme le signe ×) ; o.unite : unité facultative à la fin. */
  function lire(brut, o = {}) {
    let s = String(brut == null ? '' : brut).toLowerCase().trim().replace(/[−–—]/g, '-');
    if (o.unite) s = s.replace(new RegExp(`(^|[\\s\\d⁰¹²³⁴-⁹)])(${o.unite})$`), '$1').trim();
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => DESUP[c]).join(''))
      .replace(/(\d)\s+(10\s*\^)/g, '$1*$2').replace(/\s+/g, '').replace(/,/g, '.').replace(/\*\*/g, '^').replace(/[×·•]/g, '*').replace(/[÷:]/g, '/')
      .replace(/(\d)e([-+]?\d+)/g, '$1*10^$2');
    if (!o.lettre) s = s.replace(/x/g, '*');
    if (!s || s.length > 60) return null;
    let i = 0, faux = false;
    const rate = () => { faux = true; return { t: 'num', val: F(0n, 1n) }; };
    const noeud = (t, val, p) => (val ? { t, val, ...p } : rate());
    function atome() {
      if (s[i] === '(') { i++; const a = somme(); if (s[i] !== ')') return rate(); i++; return { t: 'par', val: a.val, a }; }
      if (o.lettre && s[i] === 'x') { i++; return { t: 'var', val: F(10007n, 13n) }; }
      const m = s.slice(i).match(/^(\d+)(?:\.(\d+))?/);
      if (!m) return rate();
      i += m[0].length;
      return { t: 'num', val: F(BigInt(m[1] + (m[2] || '')), 10n ** BigInt((m[2] || '').length)) };
    }
    function puissance() {
      const a = atome();
      if (s[i] !== '^') return a;
      const m = s.slice(i).match(/^\^(?:\(([-+]?\d+)\)|([-+]?\d+))/);
      if (!m) return rate();
      i += m[0].length;
      const k = Number(m[1] || m[2]);
      if (Math.abs(k) > 100) return rate();
      return noeud('^', exposer(a.val, k), { a, k });
    }
    function signe() { if (s[i] === '-') { i++; const a = signe(); return noeud('neg', F(-a.val.n, a.val.d), { a }); } if (s[i] === '+') i++; return puissance(); }
    function produit() {
      let a = signe();
      while (!faux && (s[i] === '*' || s[i] === '/')) { const op = s[i++], b = signe(); a = noeud(op, op === '*' ? fois(a.val, b.val) : div(a.val, b.val), { a, b }); }
      return a;
    }
    function somme() {
      let a = produit();
      while (!faux && (s[i] === '+' || s[i] === '-')) { const op = s[i++], b = produit(); a = noeud(op, plus(a.val, b.val, op === '+' ? 1n : -1n), { a, b }); }
      return a;
    }
    const arbre = somme();
    return faux || i < s.length ? null : { val: arbre.val, arbre };
  }
  const egal = (a, b) => a.val.n === b.val.n && a.val.d === b.val.d;
  const nu = n => (n.t === 'par' ? nu(n.a) : n);
  const aPuissance = n => !!n && (n.t === '^' || aPuissance(n.a) || aPuissance(n.b));
  /* Formes exigées par la consigne */
  const FORMES = {
    valeur: { ok: n => !aPuissance(n) && !['*', '+'].includes(nu(n).t), msg: 'C’est égal, mais calcule jusqu’au bout : écris un nombre sans puissance.' },
    decimale: { ok: n => { const m = nu(n); return m.t === 'num' || (m.t === 'neg' && nu(m.a).t === 'num'); }, msg: 'C’est égal, mais donne l’écriture décimale, sans puissance ni fraction.' },
    puissance: { ok: n => nu(n).t === '^' && !aPuissance(nu(n).a), msg: 'C’est égal, mais écris une seule puissance, comme 2^5.' },
    scientifique: {
      ok: n => {
        const m = nu(n), dix = p => p.t === '^' && nu(p.a).t === 'num' && nu(p.a).val.n === 10n && nu(p.a).val.d === 1n;
        if (dix(m)) return true;                                    // 10^7 = 1 × 10^7
        if (m.t !== '*') return false;
        const [a, p] = dix(nu(m.b)) ? [nu(m.a), nu(m.b)] : [nu(m.b), nu(m.a)];
        return dix(p) && a.t === 'num' && a.val.n >= a.val.d && a.val.n < 10n * a.val.d;
      },
      msg: 'C’est le bon nombre, mais il faut un seul chiffre non nul avant la virgule, puis × 10^n.'.replace('10^n', '10ⁿ')
    }
  };
  /* Trou : rep = réponse attendue, écrite « 5,2 × 10^−4 » ; msgs : { 'réponse fausse': 'explication' } */
  function trou(forme, rep, msgs = {}, o = {}) {
    const ref = lire(rep, o);
    return {
      rep: T(rep), ref,
      check: s => {
        const L = lire(s, o);
        if (!L) return { ok: false, msg: 'Je n’arrive pas à lire ta réponse. Une puissance se tape avec ^ : 10^−3 devient 10⁻³.' };
        if (egal(L, ref)) return FORMES[forme].ok(L.arbre) ? { ok: true } : { ok: false, msg: H(FORMES[forme].msg) };
        const k = Object.keys(msgs).find(m => { const F_ = lire(m, o); return F_ && egal(L, F_); });
        return { ok: false, msg: k ? H(msgs[k]) : '' };
      }
    };
  }
  const val = (rep, msgs, o) => trou('valeur', String(rep), msgs, o), dcm = (rep, msgs, o) => trou('decimale', String(rep), msgs, o);
  const pui = (rep, msgs, o) => trou('puissance', rep, msgs, o), sci = (rep, msgs, o) => trou('scientifique', rep, msgs, o);

  /* Pendant la frappe, 10^-3 s'affiche 10⁻³ (seulement dans les chapitres sur les puissances : MJ.Puis.themes) */
  const themes = ['insectes'];
  const enExposant = t => { let av; do { av = t; t = t.replace(/\^([-−]?\d)/g, (_, e) => [...e].map(c => SUP[c]).join('')).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻])(\d)/g, (_, a, d) => a + SUP[d]); } while (t !== av); return t; };
  document.addEventListener('input', e => {
    const c = e.target;
    if (e.isComposing || !themes.includes(document.body.dataset.theme) || !c.classList || !c.classList.contains('q-trou')) return;
    const t = enExposant(c.value);
    if (t === c.value) return;
    const fin = c.value.length - c.selectionStart;                  // le curseur garde sa distance à la fin
    c.value = t; const p = Math.max(0, t.length - fin); c.setSelectionRange(p, p);
  });

  /* Préfixes : nom, symbole, exposant */
  const PREFIXES = [['giga', 'G', 9], ['méga', 'M', 6], ['kilo', 'k', 3], ['milli', 'm', -3], ['micro', 'µ', -6], ['nano', 'n', -9]];

  MJ.Puis = { H, T, P, v, ent, deci, scient, expo, lire, egal, FORMES, trou, val, dcm, pui, sci, enExposant, PREFIXES, themes };

  const C = {};
  /* Touches d'aide sous les exercices à taper (utile sur téléphone) */
  C.touches = [{ texte: 'exposant ^', ajoute: '^' }, { texte: '× 10^', ajoute: ' × 10^' }, { texte: '−', ajoute: '−' }];

  /* ================= Glisser-déposer : négatif, entre 0 et 1, ou 1 et plus ================= */
  C.triCategories = [
    { id: 'neg', label: 'négatif', hint: 'plus petit que 0' },
    { id: 'petit', label: 'entre 0 et 1', hint: 'positif, plus petit que 1' },
    { id: 'grand', label: '1 ou plus', hint: 'égal à 1 ou plus grand' }
  ];
  const PAIR = 'exposant pair, résultat positif', IMPAIR = 'exposant impair, résultat négatif', SANS = 'sans parenthèses, le signe − n’est pas élevé à la puissance', INV = 'l’exposant négatif donne un inverse, pas un nombre négatif';
  const ITEMS_TRI = {
    neg: [['(−2)^3', '−8', IMPAIR], ['−3^2', '−9', SANS], ['(−1)^15', '−1', IMPAIR], ['−5^2', '−25', SANS], ['−2^4', '−16', SANS], ['(−10)^3', '−1 000', IMPAIR], ['(−3)^3', '−27', IMPAIR]],
    petit: [['10^−3', '0,001', INV], ['2^−1', '0,5', INV], ['5^−2', '1/25 = 0,04', INV], ['4^−1', '0,25', INV], ['3^−2', '1/9', INV], ['0,1^2', '0,01', '0,1 × 0,1 = 0,01'], ['(1/2)^3', '1/8', 'on multiplie trois fois un nombre plus petit que 1'], ['10^−1', '0,1', INV]],
    grand: [['7^0', '1', 'un nombre non nul exposant 0 vaut 1'], ['(−3)^2', '9', PAIR], ['2^5', '32', '2 × 2 × 2 × 2 × 2'], ['(−1)^100', '1', PAIR], ['(−2)^4', '16', PAIR], ['(−5)^2', '25', PAIR], ['10^4', '10 000', '1 suivi de 4 zéros'], ['(−8)^0', '1', 'un nombre non nul exposant 0 vaut 1']]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 4).forEach(([t, res, mot]) => items.push({ cat, t, res, mot, html: `<span class="fm-piece">${H(t)}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triTous = ITEMS_TRI;
  C.triExplain = it => `${H(it.t)} = ${it.res} : ${H(it.mot)}.`;
  C.triTextes = {
    titre: 'Provisions rangées !', parfait: 'Aucune erreur : la reine est très fière de toi !', reste: 'Graines', unite: 'graine',
    consigne: 'Glisse chaque graine dans la galerie qui correspond à sa valeur.', choisir: 'Choisis maintenant une galerie.', rate: 'Pas cette galerie !', nomCible: 'Galerie'
  };

  /* ================= Dominos : un même nombre, plusieurs écritures ================= */
  const f1 = (n, d) => ({ html: frac(n, d), cle: `${n}/${d}` });
  const FAMILLES = [
    ['2^3', '8', '2 × 2 × 2'],
    ['5^2', '25', '5 × 5'],
    ['2^5', '32', '2^2 × 2^3'],
    ['3^4', '81', '9^2'],
    ['10^3', '1 000', 'kilo'],
    ['10^6', '1 million', 'méga'],
    ['10^9', '1 milliard', 'giga'],
    ['10^−3', '0,001', 'milli'],
    ['10^−6', '0,000 001', 'micro'],
    ['10^−2', '0,01', f1(1, 100)],
    ['5^−2', '0,04', f1(1, 25)],
    ['2^−1', '0,5', f1(1, 2)],
    ['7^0', '1', '7^4 ÷ 7^4'],
    ['(−2)^3', '−8', '−2^3'],
    ['−3^2', '−9', '−(3 × 3)'],
    ['10^4', '10 000', '10^6 ÷ 10^2'],
    ['4,5 × 10^3', '4 500', '45 × 10^2'],
    ['5,2 × 10^−2', '0,052', '52 × 10^−3']
  ];
  const dom = t => ({ html: `<span class="fm-dom">${t.html || H(t)}</span>` });
  C.dominosFamilles = FAMILLES;
  C.dominos = function (nb = 8, intrus = 2) {
    const E = shuffle(FAMILLES.map((f, i) => ({ i, t: shuffle(f) })));
    const chaine = E.slice(0, nb + 2), autres = E.slice(nb + 2, nb + 2 + intrus);
    const dominos = [];
    for (let k = 0; k <= nb; k++) dominos.push({ g: dom(chaine[k].t[1]), d: dom(chaine[k + 1].t[0]), vg: chaine[k].i, vd: chaine[k + 1].i });
    const pieges = autres.map(f => { const c = pick(chaine.slice(2)); return { g: dom(f.t[0]), d: dom(c.t[2]), vg: f.i, vd: c.i, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };

  /* ================= Jeu de bulles ================= */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: H(bon), good: true }];
    for (const f of shuffle(faux.map(String))) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: H(f), good: false }); } }
    return shuffle(out);
  };
  const B = (q, bon, faux, why) => ({ q: H(q), why: H(why), choices: choix(String(bon), faux) });
  const QB = [
    () => { const [b, n] = pick([[2, 3], [2, 4], [2, 5], [3, 3], [4, 2], [5, 2], [5, 3], [10, 3]]), r = b ** n;
      return B(`${b}^${n} = ?`, deci(r), [b * n, deci(b ** (n - 1)), b + n, deci(b ** (n + 1))], `${b}^${n} = ${Array(n).fill(b).join(' × ')} = ${deci(r)}.`); },
    () => { const a = rand(3, 9), par = Math.random() < .5;
      return B(`${par ? `(−${a})` : `−${a}`}^2 = ?`, par ? a * a : `−${a * a}`, [par ? `−${a * a}` : a * a, 2 * a, `−${2 * a}`], par ? `(−${a}) × (−${a}) = ${a * a}.` : `Sans parenthèses, −${a}^2 = −(${a} × ${a}) = −${a * a}.`); },
    () => { const a = pick([3, 5, 8, 12, -4]), z = P(a, 0);
      return B(`${z} = ?`, 1, [0, ent(a), 10], 'Un nombre non nul exposant 0 vaut 1.'); },
    () => { const [b, n, r] = pick([[2, 1, '0,5'], [2, 2, '0,25'], [5, 1, '0,2'], [4, 1, '0,25'], [10, 1, '0,1'], [5, 2, '0,04']]);
      return B(`${b}^−${n} = ?`, r, [`−${b ** n}`, `−${b * n}`, deci(b ** n), `0,${b}${n}`], `${b}^−${n} est l’inverse de ${b}^${n} : 1 ÷ ${b ** n} = ${r}.`); },
    () => { const n = pick([3, 5, 7, 9, 11, 15]), k = n + pick([0, 1]), r = k % 2 ? '−1' : '1';
      return B(`(−1)^${k} = ?`, r, [r === '1' ? '−1' : '1', k, `−${k}`], `L’exposant ${k} est ${k % 2 ? 'impair : le résultat est négatif' : 'pair : le résultat est positif'}.`); },
    () => { const b = pick([2, 3, 5, 7]), m = rand(2, 6), n = rand(2, 5);
      return B(`${b}^${m} × ${b}^${n}`, `${b}^${m + n}`, [`${b}^${m * n}`, `${b * b}^${m + n}`, `${b}^${m + n + 1}`, `${b}^${Math.abs(m - n)}`], `On compte les facteurs : ${m} + ${n} = ${m + n}.`); },
    () => { const b = pick([2, 3, 5, 6, 7]), n = rand(2, 4), m = n + rand(2, 5);
      return B(`${b}^${m} ÷ ${b}^${n}`, `${b}^${m - n}`, [`${b}^${m + n}`, `1^${m - n}`, `${b}^${m - n + 1}`, `${b}^${m * n}`], `On simplifie ${n} facteurs : ${m} − ${n} = ${m - n}.`); },
    () => { const b = pick([2, 3, 5, 7]), m = rand(2, 5), n = pick([2, 3, 4]);
      return B(`(${b}^${m})^${n} = ?`, `${b}^${m * n}`, [`${b}^${m + n}`, b === 2 && n === 2 ? `2^${m * n + 2}` : `${b * n}^${m}`, `${b}^${m * n + 1}`], `${n} paquets de ${m} facteurs : ${m} × ${n} = ${m * n}.`); },
    () => { const n = rand(2, 6);
      return B(`10^−${n} = ?`, deci(1, -n), [deci(1, -n - 1), deci(1, -n + 1), `−${deci(1, n)}`, deci(1, n)], `Le 1 est au ${n}e rang après la virgule : 10^−${n} = ${deci(1, -n)}.`); },
    () => { const [nom, , e] = pick(PREFIXES);
      return B(`${nom} = ?`, P(10, e), [P(10, -e), P(10, e + (e > 0 ? 3 : -3)), P(10, e === 3 ? 2 : e === -3 ? -2 : e > 0 ? e - 3 : e + 3)], `${nom} correspond à ${P(10, e)}.`); },
    () => { const m = pick([12, 25, 34, 45, 62, 78]), e = pick([2, 3, 4, -4, -5]);
      return B(`Écriture scientifique de<br>${deci(m, e)}`, scient(m, e), [`${m} × 10^${ent(e)}`, scient(m, e + 1), scient(m, e - 1), scient(m, -e - 2)], `${deci(m, e)} = ${scient(m, e)}.`); },
    () => { const a = pick([2, 3]), b = pick([2, 3]), m = rand(3, 7), n = pick([2, 3, -2, -5]);
      return B(`${a} × 10^${m} × ${b} × 10^${ent(n)}`, `${a * b} × 10^${ent(m + n)}`, [`${a + b} × 10^${ent(m + n)}`, `${a * b} × 10^${ent(m * n)}`, `${a * b} × 10^${ent(m + n + 1)}`, `${a * b} × 10^${ent(m - n)}`], `${a} × ${b} = ${a * b} et 10^${m} × 10^${ent(n)} = 10^${ent(m + n)}.`); }
  ];
  let sac = [];
  C.bubbleQuestions = QB;
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend.',
    faux: 'Ces deux moitiés ne désignent pas le même nombre : reviens à la définition et compte les facteurs.'
  };
  C.bullesTextes = {
    titre: 'Les gouttes de rosée', intro: 'Une question s’affiche en haut. Vise avec la fleur la goutte qui porte la bonne réponse avant qu’elle s’évapore.',
    feu: '🌼 Réveiller la fleur', perdu: 'La rosée s’est évaporée !', fini: 'Le soleil est levé !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch18'] = C;
})(window.MJ);
