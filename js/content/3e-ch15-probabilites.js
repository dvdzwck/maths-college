/* Contenu du chapitre 15 de 3e « Probabilités » (univers « La Jungle du hasard »).
   Ce fichier contient :
   - MJ.Proba : probabilités tapées (3/4 = 6/8 = 0,75 = 75 % = « 3 chances sur 4 »), sacs de fruits, roues et tableaux
     à double entrée, expériences à deux épreuves (avec ou sans remise), événements sur un dé ou une roue ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Probabilites.tex » (Drive, 3e, chapitre 15) :
   I. Vocabulaire, II. Calculer une probabilité, III. Expériences à deux épreuves, IV. Fréquence et probabilité. */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, frac, reduce, normTexte } = MJ.U;
  /* 1000 → « 1 000 » ; 0.0625 → « 0,0625 » (espaces seulement dans la partie entière) */
  const nb = x => { const [e, d] = String(Math.round(x * 1e6) / 1e6).split('.'); return e.replace(/\B(?=(\d{3})+$)/g, ' ') + (d ? ',' + d : ''); };
  const proche = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;

  /* ================= Écriture ================= */
  const fracT = (k, n) => { const [a, b] = reduce(k, n); return b === 1 ? String(a) : `${a}/${b}`; };          // texte : 3/4
  const fracH = (k, n) => { const [a, b] = reduce(k, n); return b === 1 ? String(a) : frac(a, b); };           // HTML simplifié
  const decimal = (k, n) => proche(k / n * 100, Math.round(k / n * 100), 1e-7);                                // au plus 2 décimales
  /* 3/10 = 0,3 (la fraction de départ, puis simplifiée, puis le décimal s'il est exact) */
  const egal = (k, n) => {
    const [a, b] = reduce(k, n), out = [frac(k, n)];
    if (b === 1) out.push(String(a)); else { if (b !== n) out.push(frac(a, b)); if (decimal(k, n)) out.push(nb(k / n)); }
    return out.join(' = ');
  };
  const P = e => `P(${e})`;
  const contraire = l => `<span class="hz-barre">${l}</span>`;

  /* ================= Lecture des réponses tapées ================= */
  /* Valeur d'une probabilité tapée : 3/4 ; 0,75 ; 75 % ; « 3 chances sur 4 » ; « P(A) = 3/4 ». null si illisible. */
  const lire = s => {
    const t = String(s || '').replace(/^.*=/, '').replace(/chances?/gi, '').replace(/\s*sur\s*/i, '/').replace(/^\s*(une)\b/i, '1');
    const x = lireNombre(t);
    return x ? { v: x.n / x.d, forme: x.forme, brut: t } : null;
  };
  /* Trou « probabilité k/n ». o.forme : 'decimal', 'pourcent' ou 'fraction' impose l'écriture ;
     o.fav (par défaut k), o.total (par défaut n) : pour les messages d'erreur. */
  const prob = (k, n, o = {}) => ({
    rep: o.forme === 'pourcent' ? `${nb(100 * k / n)} %` : o.forme === 'decimal' ? nb(k / n) : fracT(k, n),
    check: s => {
      const x = lire(s);
      if (!x) return { ok: false, msg: 'Écris une fraction (3/4), un décimal (0,75) ou un pourcentage (75 %).' };
      let v = x.v;
      if (o.forme === 'pourcent' && x.forme !== 'pourcent') v /= 100;
      const p = k / n, arrondi = !decimal(k, n) && /[.,%]/.test(x.brut) && proche(v, p, .00501);
      if (proche(v, p) || arrondi) {
        if (o.forme === 'fraction' && !['fraction', 'entier'].includes(x.forme)) return { ok: false, msg: 'C’est la bonne valeur, mais on demande une fraction.' };
        if (o.forme === 'decimal' && !['decimal', 'entier'].includes(x.forme)) return { ok: false, msg: 'C’est la bonne valeur, mais on demande l’écriture décimale.' };
        return { ok: true };
      }
      if (v > 1 || v < 0) return { ok: false, msg: `Une probabilité est toujours comprise entre 0 et 1${v > 1 ? ' : divise par le nombre total d’issues.' : '.'}` };
      if (proche(v, 1 - p)) return { ok: false, msg: o.non ? 'C’est la probabilité de l’événement lui-même : on demande celle du contraire.' : 'C’est la probabilité de l’événement contraire.' };
      if (n > k && proche(v, k / (n - k))) return { ok: false, msg: 'Divise par le nombre total d’issues, pas seulement par les autres.' };
      return { ok: false, msg: o.msg || '' };
    }
  });
  const num = (v, msgs) => MJ.Aff.num(v, msgs);
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const v = sansArticle(s);
      if (ok.some(m => sansArticle(m) === v)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === v);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });

  /* ================= Sacs de fruits ================= */
  const FRUITS = {
    m: { un: 'mangue', des: 'mangues', art: 'une mangue', img: 'mangue' },
    b: { un: 'banane', des: 'bananes', art: 'une banane', img: 'banane' },
    a: { un: 'ananas', des: 'ananas', art: 'un ananas', img: 'ananas' },
    c: { un: 'noix de coco', des: 'noix de coco', art: 'une noix de coco', img: 'coco' }
  };
  const total = S => Object.values(S).reduce((a, b) => a + b, 0);
  const compte = (n, f) => `${n} ${n > 1 ? FRUITS[f].des : FRUITS[f].un}`;
  const contenu = S => { const L = Object.keys(S).filter(f => S[f]).map(f => compte(S[f], f)); return L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : L[0] || 'rien'; };
  /* Dessin d'un sac ouvert : S = { m: 3, b: 2 } ; ferme: true cache les fruits (sac mystère) */
  const sac = (S, { ferme = false, classe = '' } = {}) => {
    const L = Object.keys(S).flatMap(f => Array(S[f]).fill(f)), n = L.length;
    const col = n <= 4 ? 2 : n <= 9 ? 3 : n <= 12 ? 4 : n <= 20 ? 5 : 6, rangs = Math.max(1, Math.ceil(n / col)), t = Math.min(132 / col, 112 / rangs);
    const x0 = 100 - col * t / 2, y0 = 112 - rangs * t / 2;
    const fruits = L.map((f, i) => { const r = Math.floor(i / col), dans = r === rangs - 1 ? n - r * col : col; return `<image href="img/explorateurs/${FRUITS[f].img}.png" x="${(x0 + (col - dans) * t / 2 + (i % col) * t + t * .06).toFixed(1)}" y="${(y0 + r * t + t * .06).toFixed(1)}" width="${(t * .88).toFixed(1)}" height="${(t * .88).toFixed(1)}"/>`; }).join('');
    return `<svg class="hz-sac ${classe}" viewBox="0 0 200 190" role="img" aria-label="${ferme ? 'Un sac fermé' : `Un sac contenant ${contenu(S)}`}">
      <path d="M52 36 Q8 90 22 152 Q30 184 100 184 Q170 184 178 152 Q192 90 148 36 Z" fill="#c99a5b" stroke="#2c3a1e" stroke-width="5" stroke-linejoin="round"/>
      ${ferme ? `<text x="100" y="140" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="84" fill="#2c3a1e">?</text>` : `<path d="M54 50 Q22 92 32 148 Q40 172 100 172 Q160 172 168 148 Q178 92 146 50 Z" fill="#fff6dc"/>`}
      <path d="M46 36 Q100 54 154 36 L148 14 Q100 30 52 14 Z" fill="#a97838" stroke="#2c3a1e" stroke-width="5" stroke-linejoin="round"/>${ferme ? '' : fruits}</svg>`;
  };

  /* ================= Roue à secteurs égaux ================= */
  const COUL = { R: '#e8574a', V: '#4caf50', B: '#4a90d9', J: '#ffd24a' };
  const roue = (labels, couleurs) => {
    const n = labels.length, pt = (a, r) => `${(100 + r * Math.cos(a)).toFixed(1)} ${(106 + r * Math.sin(a)).toFixed(1)}`, A = i => -Math.PI / 2 + i * 2 * Math.PI / n;
    return `<svg class="hz-roue" viewBox="0 0 200 206" role="img" aria-label="Roue partagée en ${n} secteurs égaux : ${labels.join(', ')}">
      ${labels.map((l, i) => `<path d="M100 106 L${pt(A(i), 88)} A88 88 0 0 1 ${pt(A(i + 1), 88)} Z" fill="${couleurs ? couleurs[i] : i % 2 ? '#bfe3aa' : '#ffe08a'}" stroke="#2c3a1e" stroke-width="3"/>`).join('')}
      ${labels.map((l, i) => { const a = (A(i) + A(i + 1)) / 2; return `<text x="${(100 + 60 * Math.cos(a)).toFixed(1)}" y="${(114 + 60 * Math.sin(a)).toFixed(1)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="24" fill="#2c3a1e">${l}</text>`; }).join('')}
      <circle cx="100" cy="106" r="10" fill="#2c3a1e"/><path d="M88 2 h24 l-12 24 z" fill="#d1432f" stroke="#2c3a1e" stroke-width="3"/></svg>`;
  };

  /* ================= Événements sur une roue ou un dé numéroté de 1 à n ================= */
  const premier = k => k > 1 && ![2, 3, 5].some(d => d < k && k % d === 0);
  const evenements = n => {
    const k = rand(2, n - 2), g = rand(3, n - 1);
    return [
      { t: 'un nombre pair', c: 'un nombre impair', f: x => x % 2 === 0 },
      { t: 'un nombre impair', c: 'un nombre pair', f: x => x % 2 === 1 },
      { t: 'un multiple de 3', c: 'un nombre qui n’est pas multiple de 3', f: x => x % 3 === 0 },
      { t: `un nombre supérieur à ${k}`, c: `un nombre inférieur ou égal à ${k}`, f: x => x > k },
      { t: `un nombre inférieur à ${g}`, c: `un nombre supérieur ou égal à ${g}`, f: x => x < g },
      { t: 'un nombre premier', c: 'un nombre qui n’est pas premier', f: premier },
      { t: `un diviseur de ${n}`, c: `un nombre qui ne divise pas ${n}`, f: x => n % x === 0 }
    ];
  };
  const issues = (n, f) => Array.from({ length: n }, (_, i) => i + 1).filter(f);
  const liste = L => (L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : String(L[0]));

  /* ================= Expériences à deux épreuves =================
     { nom, intro, coin, lignes, cols, cell(i, j) → texte (null : case barrée), couleur?, ev: [{ t, f(i, j) }] } */
  const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const des = (n, op) => ({
    nom: n === 6 ? 'Deux dés à six faces' : `Deux dés à ${n} faces`, intro: `On lance deux dés équilibrés à ${n} faces et on calcule ${op === '+' ? 'la somme' : 'le produit'}.`,
    coin: op, lignes: seq(1, n), cols: seq(1, n), val: (i, j) => (op === '+' ? i + j + 2 : (i + 1) * (j + 1)), grand: n === 6
  });
  const EXP = {
    piece: () => ({ nom: 'Deux lancers d’une pièce', intro: 'On lance deux fois une pièce équilibrée (P : pile, F : face).', coin: '1<sup>er</sup> / 2<sup>e</sup>', lignes: ['P', 'F'], cols: ['P', 'F'], cell: (i, j) => 'PF'[i] + 'PF'[j],
      ev: [{ t: 'deux fois pile', f: (i, j) => !i && !j }, { t: 'un pile et un face', f: (i, j) => i !== j }, { t: 'au moins un pile', f: (i, j) => !i || !j }, { t: 'deux fois le même côté', f: (i, j) => i === j }] }),
    roue: () => ({ nom: 'La roue lancée deux fois', intro: 'On fait tourner deux fois une roue à 3 secteurs égaux : Rouge, Vert, Bleu.', coin: '1<sup>er</sup> / 2<sup>e</sup>', lignes: ['R', 'V', 'B'], cols: ['R', 'V', 'B'], cell: (i, j) => 'RVB'[i] + 'RVB'[j],
      ev: [{ t: 'deux fois la même couleur', f: (i, j) => i === j }, { t: 'au moins une fois Rouge', f: (i, j) => !i || !j }, { t: 'deux couleurs différentes', f: (i, j) => i !== j }, { t: 'aucun Bleu', f: (i, j) => i < 2 && j < 2 }] }),
    menu: () => ({ nom: 'Le repas du campement', intro: 'On choisit au hasard un plat, poisson (P) ou riz (R), puis un fruit : mangue (M), banane (B) ou coco (C).', coin: 'plat / fruit', lignes: ['P', 'R'], cols: ['M', 'B', 'C'], cell: (i, j) => 'PR'[i] + 'MBC'[j],
      ev: [{ t: 'le repas riz et banane', f: (i, j) => i === 1 && j === 1 }, { t: 'du poisson ou une banane', f: (i, j) => !i || j === 1 }, { t: 'un repas sans mangue', f: (i, j) => j > 0 }] }),
    cadenas: () => { const v = (i, j) => (i + 1) * 10 + 7 + j; return { nom: 'Le cadenas du coffre', intro: 'Le code a deux chiffres : le premier est 1, 2 ou 3 ; le second est 7 ou 8. On essaie un code au hasard.', coin: '1<sup>er</sup> / 2<sup>e</sup>', lignes: [1, 2, 3], cols: [7, 8], cell: v,
      ev: [{ t: 'un code pair', f: (i, j) => v(i, j) % 2 === 0 }, { t: 'un code supérieur à 25', f: (i, j) => v(i, j) > 25 }, { t: 'le bon code, 28', f: (i, j) => v(i, j) === 28 }] }; },
    somme4: () => { const E = des(4, '+'), v = E.val; return { ...E, cell: v, ev: [{ t: 'une somme égale à 5', f: (i, j) => v(i, j) === 5 }, { t: 'une somme supérieure à 6', f: (i, j) => v(i, j) > 6 }, { t: 'un double (deux dés égaux)', f: (i, j) => i === j }, { t: 'une somme paire', f: (i, j) => v(i, j) % 2 === 0 }] }; },
    produit4: () => { const E = des(4, '×'), v = E.val; return { ...E, cell: v, ev: [{ t: 'un produit impair', f: (i, j) => v(i, j) % 2 === 1 }, { t: 'un produit égal à 4', f: (i, j) => v(i, j) === 4 }, { t: 'un produit supérieur ou égal à 9', f: (i, j) => v(i, j) >= 9 }] }; },
    somme6: () => { const E = des(6, '+'), v = E.val, s = pick([7, 7, 4, 10, 5, 9]); return { ...E, cell: v, ev: [{ t: `une somme égale à ${s}`, f: (i, j) => v(i, j) === s }, { t: 'une somme égale à 12', f: (i, j) => v(i, j) === 12 }, { t: 'une somme supérieure à 9', f: (i, j) => v(i, j) > 9 }] }; },
    sans22: () => { const N = ['M1', 'M2', 'B1', 'B2']; return { nom: 'Tirage sans remise', intro: 'Un sac contient 2 mangues (M1, M2) et 2 bananes (B1, B2). On prend un fruit au hasard, puis un autre sans remettre le premier.', coin: '1<sup>er</sup> / 2<sup>e</sup>', lignes: N, cols: N, sansRemise: true, cell: (i, j) => (i === j ? null : N[i] + ' ' + N[j]),
      ev: [{ t: 'deux fruits identiques', f: (i, j) => (i < 2) === (j < 2) }, { t: 'une mangue et une banane', f: (i, j) => (i < 2) !== (j < 2) }, { t: 'deux mangues', f: (i, j) => i < 2 && j < 2 }] }; },
    sans31: () => { const N = ['M1', 'M2', 'M3', 'B']; return { nom: 'Tirage sans remise', intro: 'Un sac contient 3 mangues (M1, M2, M3) et 1 banane (B). Le singe mange un fruit au hasard, puis un second.', coin: '1<sup>er</sup> / 2<sup>e</sup>', lignes: N, cols: N, sansRemise: true, cell: (i, j) => (i === j ? null : N[i] + ' ' + N[j]),
      ev: [{ t: 'deux mangues', f: (i, j) => i < 3 && j < 3 }, { t: 'le singe mange la banane', f: (i, j) => i === 3 || j === 3 }] }; },
    chifoumi: () => { const N = ['Pi', 'Fe', 'Ci'], g = (i, j) => (i === j ? 'N' : (i - j + 3) % 3 === 1 ? 'J1' : 'J2'); return { nom: 'Pierre, feuille, ciseaux', intro: 'Deux joueurs jouent au hasard : pierre (Pi), feuille (Fe) ou ciseaux (Ci). J1 : le joueur 1 gagne ; J2 : le joueur 2 gagne ; N : match nul.', coin: 'J1 / J2', lignes: N, cols: N, cell: g,
      ev: [{ t: 'un match nul', f: (i, j) => i === j }, { t: 'le joueur 1 gagne', f: (i, j) => g(i, j) === 'J1' }, { t: 'le joueur 2 ne gagne pas', f: (i, j) => g(i, j) !== 'J2' }] }; }
  };
  /* Tire une expérience et un événement : { E, ev, fav, n } */
  const epreuve = cle => { const E = EXP[cle](), ev = pick(E.ev); return { E, ev, ...compter(E, ev) }; };
  const compter = (E, ev) => { let fav = 0, n = 0; E.lignes.forEach((_, i) => E.cols.forEach((_, j) => { if (E.cell(i, j) == null) return; n++; if (ev.f(i, j)) fav++; })); return { fav, n }; };
  /* Tableau à double entrée en HTML. o.cell(i, j, texte) remplace le contenu d'une case ; o.f met des cases en couleur ; o.vide : tableau à imaginer */
  const tableau = (E, o = {}) => `<div class="hz-tab-wrap"><table class="hz-tab${E.grand ? ' hz-grand' : ''}"><tr><th>${E.coin}</th>${E.cols.map(c => `<th>${c}</th>`).join('')}</tr>
    ${E.lignes.map((l, i) => `<tr><th>${l}</th>${E.cols.map((_, j) => { const t = E.cell(i, j); return t == null ? '<td class="hz-barree" aria-label="case impossible">✕</td>' : `<td${o.f && o.f(i, j) ? ' class="hz-fav"' : ''}>${o.cell ? o.cell(i, j, t) : t}</td>`; }).join('')}</tr>`).join('')}</table></div>`;

  MJ.Proba = { nb, fracT, fracH, decimal, egal, P, contraire, lire, prob, num, mot, FRUITS, total, compte, contenu, sac, roue, COUL, evenements, issues, liste, premier, EXP, epreuve, compter, tableau };

  const C = {};

  /* ================= Glisser-déposer : impossible, possible ou certain ? ================= */
  C.triCategories = [
    { id: 'i', label: 'Impossible', hint: 'P = 0' },
    { id: 'p', label: 'Possible', hint: '0 < P < 1' },
    { id: 'c', label: 'Certain', hint: 'P = 1' }
  ];
  const ITEMS_TRI = {
    i: [['Obtenir 7 avec un dé', 'un dé à six faces n’a pas de face 7'], ['Obtenir une somme de 1 avec deux dés', 'la plus petite somme est 1 + 1 = 2'], ['Tirer une banane dans un sac de mangues', 'il n’y a aucune banane dans le sac'], ['Tirer un Z dans le mot JUNGLE', 'il n’y a pas de Z dans JUNGLE'],
      ['Obtenir une somme de 13 avec deux dés', 'la plus grande somme est 6 + 6 = 12'], ['Obtenir un nombre à la fois pair et impair avec un dé', 'ces deux événements sont incompatibles'], ['Tirer deux fois la même mangue, sans remise', 'la première mangue n’est plus dans le sac']],
    p: [['Obtenir 6 avec un dé', 'la probabilité est 1/6'], ['Obtenir pile avec une pièce', 'la probabilité est 1/2'], ['Tirer une voyelle dans le mot JUNGLE', 'il y a 2 voyelles sur 6 lettres'], ['Obtenir pile cinq fois de suite', 'c’est rare, mais cela peut arriver'],
      ['Tirer un roi dans un jeu de 32 cartes', 'il y a 4 rois sur 32 cartes'], ['Obtenir une somme de 12 avec deux dés', 'il faut un double 6 : 1 chance sur 36'], ['Tirer une mangue parmi 99 mangues et 1 banane', 'c’est très probable, mais pas certain'], ['Obtenir un nombre pair avec un dé', 'la probabilité est 3/6']],
    c: [['Obtenir moins de 10 avec un dé', 'toutes les faces sont inférieures à 10'], ['Obtenir pile ou face avec une pièce', 'il n’y a que ces deux issues'], ['Obtenir une somme d’au moins 2 avec deux dés', 'la plus petite somme est 1 + 1 = 2'], ['Tirer une mangue dans un sac de mangues', 'il n’y a que des mangues'],
      ['Obtenir un nombre pair ou impair avec un dé', 'un nombre entier est toujours pair ou impair'], ['Tirer une lettre du mot JUNGLE qui n’est pas un A', 'il n’y a pas de A dans JUNGLE'], ['Obtenir un nombre entre 1 et 6 avec un dé', 'c’est le cas des six faces']]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 4).forEach(([t, why]) => items.push({ cat, t, why, html: `<span class="hz-piece">${t}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => `${it.t} : ${it.why}.`;
  C.triTextes = {
    titre: 'Totems satisfaits !', parfait: 'Aucune erreur : les esprits de la jungle te saluent !', reste: 'Tablettes', unite: 'tablette',
    consigne: 'Impossible, possible ou certain ? Glisse chaque tablette devant le bon totem.', choisir: 'Choisis maintenant un totem.', rate: 'Pas ce totem !', nomCible: 'Totem'
  };

  /* ================= Dominos : une même probabilité, plusieurs écritures ================= */
  const VAL = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [0, 1], [1, 1]];
  const dom = t => ({ html: `<span class="hz-dom">${t}</span>` });
  const formes = ([k, n]) => {
    if (n === 1) return shuffle([dom(String(k)), dom(`événement<br>${k ? 'certain' : 'impossible'}`), dom(k ? '100 %' : '0 %')]);
    const m = n <= 5 ? pick([2, 3, 4]) : 2, N = n <= 5 ? pick([1, 2].filter(x => x * n <= 10)) : 1;
    const L = [dom(frac(k, n)), dom(nb(k / n)), dom(`${nb(100 * k / n)} %`), dom(`${k * m} chances<br>sur ${n * m}`)];
    if (n * N >= 4 && n * N <= 10) L.push({ pic: true, html: `<span class="hz-dom-sac">${sac({ m: k * N, b: (n - k) * N })}<small>P(mangue)</small></span>` });
    return shuffle(L);
  };
  C.dominos = function (n = 8, intrus = 2) {
    const idx = shuffle(VAL.map((_, i) => i)), chaine = idx.slice(0, n + 2), autres = idx.slice(n + 2, n + 2 + intrus), F = VAL.map(formes), dominos = [];
    for (let k = 0; k <= n; k++) dominos.push({ g: F[chaine[k]][k === 0 ? 0 : 1], d: F[chaine[k + 1]][0], vg: chaine[k], vd: chaine[k + 1] });
    const pieges = autres.map(v => { const cible = pick(chaine.slice(2)); return { g: F[v][0], d: F[cible][2], vg: v, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: n };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est la même probabilité : fraction, décimal, pourcentage, « chances sur » ou sac de fruits.',
    faux: 'Ces deux moitiés ne sont pas la même probabilité. Pense : issues favorables ÷ nombre total d’issues.'
  };

  /* ================= Jeu de bulles : le lancer de noix de coco ================= */
  const b = t => `<span class="hz-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  /* Choix de fractions : compare les valeurs pour ne jamais proposer deux écritures de la bonne réponse */
  const choixF = (k, n, faux) => {
    const vus = [k / n], out = [];
    for (const [a, d] of [...shuffle(faux), [1, 7], [2, 7], [5, 9]]) { if (out.length >= 3) break; if (d > 0 && a >= 0 && !vus.some(v => proche(v, a / d))) { vus.push(a / d); out.push(fracH(a, d)); } }
    return choix(fracH(k, n), out);
  };
  const QB = [
    () => { const m = rand(1, 7), n = pick([8, 9, 10].filter(x => x > m)); return { q: `${contenu({ m, b: n - m })} :<br>P(mangue) = ?`, why: `${m} mangue${m > 1 ? 's' : ''} sur ${n} fruits : ${egal(m, n)}.`, choices: choixF(m, n, [[n - m, n], [m, n - m], [1, n], [m + 1, n]]) }; },
    () => { const p = pick([.35, .2, .15, .4, .9, .05, .7, .85]); return { q: `P(A) = ${nb(p)}<br>P(${contraire('A')}) = ?`, why: `1 − ${nb(p)} = ${nb(1 - p)}.`, choices: choix(nb(1 - p), [nb(p), nb(1 + p), nb(Math.round((1 - p) * 100 - 10) / 100 || .1), `−${nb(p)}`]) }; },
    () => { const [k, n] = pick([[1, 6], [3, 8], [2, 5], [4, 9], [3, 10]]); return { q: `P(A) = ${frac(k, n)}<br>P(${contraire('A')}) = ?`, why: `1 − ${frac(k, n)} = ${frac(n - k, n)}.`, choices: choixF(n - k, n, [[k, n], [n, k + n], [n - k - 1, n], [1, n - k]]) }; },
    () => { const e = pick(evenements(6).slice(0, 3)), f = issues(6, e.f); return { q: `Un dé à 6 faces :<br><small>P(${e.t}) = ?</small>`, why: `Issues favorables : ${liste(f)}. ${egal(f.length, 6)}.`, choices: choixF(f.length, 6, [[1, 6], [2, 6], [4, 6], [3, 6], [5, 6]]) }; },
    () => { const [t, k] = pick([['un cœur', 8], ['un roi', 4], ['le roi de cœur', 1], ['une carte rouge', 16], ['une carte qui n’est pas un roi', 28]]); return { q: `Jeu de 32 cartes :<br><small>P(${t}) = ?</small>`, why: `${k} carte${k > 1 ? 's' : ''} sur 32 : ${egal(k, 32).replace(/ = 0,\d+$/, '')}.`, choices: choixF(k, 32, [[8, 32], [4, 32], [1, 32], [16, 32], [28, 32], [1, 4]]) }; },
    () => { const [t, k] = pick([['deux fois pile', 1], ['un pile et un face', 2], ['au moins un pile', 3]]); return { q: `Une pièce, deux fois :<br><small>P(${t}) = ?</small>`, why: `Parmi PP, PF, FP, FF : ${k} issue${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''} sur 4.`, choices: choixF(k, 4, [[1, 4], [1, 2], [3, 4], [1, 3]]) }; },
    () => { const [a, c] = pick([[6, 6], [2, 3], [3, 3], [4, 4], [3, 2]]); return { q: `Deux dés à ${a === c ? a : `${a} et ${c}`} faces :<br><small>combien d’issues ?</small>`, why: `Le tableau a ${a} × ${c} = ${a * c} cases.`, choices: choix(String(a * c), [a + c, a * c - 1, a * c + a, 2 * a * c].map(String)) }; },
    () => { const [s, k] = pick([[7, 6], [12, 1], [2, 1], [11, 2], [3, 2]]); return { q: `Deux dés à 6 faces :<br>P(somme = ${s}) = ?`, why: `${k} case${k > 1 ? 's' : ''} sur 36 : ${egal(k, 36)}.`, choices: choixF(k, 36, [[1, 6], [1, 36], [1, 12], [1, 11], [1, 18]]) }; },
    () => { const [k, n] = pick([[620, 1000], [250, 1000], [35, 100], [70, 200], [120, 400], [300, 500]]); return { q: `${nb(k)} succès sur ${nb(n)} essais :<br><small>fréquence ?</small>`, why: `${nb(k)} ÷ ${nb(n)} = ${nb(k / n)}.`, choices: choix(nb(k / n), [nb(k / n / 10), nb(1 - k / n), nb(k / 100), nb(n / 1000)].filter(x => x !== nb(k / n))) }; },
    () => { const [p, r] = pick([[.3, .2], [.5, .1], [.25, .25], [.4, .35], [.1, .6]]); return { q: `A et B incompatibles<br><small>P(A) = ${nb(p)} ; P(B) = ${nb(r)}</small><br>P(A ou B) = ?`, why: `On ajoute : ${nb(p)} + ${nb(r)} = ${nb(p + r)}.`, choices: choix(nb(p + r), [nb(p * r), nb(1 - p - r), nb(p + r + .1), nb(p)].filter(x => x !== nb(p + r))) }; },
    () => pick([
      { q: 'Probabilité d’un événement impossible ?', why: 'Il ne se réalise jamais : P = 0.', choices: choix('0', ['1', '−1', '0,5']) },
      { q: 'Probabilité d’un événement certain ?', why: 'Il se réalise toujours : P = 1.', choices: choix('1', ['0', '100', '0,5']) },
      { q: 'Lequel n’est pas une probabilité ?', why: '9/8 est plus grand que 1.', choices: choix(frac(9, 8), [frac(7, 8), '0', '1', '12 %']) },
      { q: 'Lequel n’est pas une probabilité ?', why: 'Une probabilité est entre 0 et 1.', choices: choix('1,2', ['0,12', '85 %', frac(1, 100)]) },
      { q: 'Un résultat possible s’appelle…', why: 'Chaque résultat possible est une issue.', choices: choix('une issue', ['une fréquence', 'une épreuve', 'un essai']) },
      { q: '5 fois pile de suite.<br><small>P(face) au lancer suivant ?</small>', why: 'La pièce n’a pas de mémoire : toujours 1/2.', choices: choix(frac(1, 2), [frac(5, 6), '1', frac(1, 6)]) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Le lancer de noix de coco', intro: 'Une question s’affiche en haut. Lance ta noix de coco sur le fruit géant qui porte la bonne réponse avant qu’il s’envole.',
    feu: '🥥 Lancer !', perdu: 'Plus de noix de coco !', fini: 'La nuit tombe sur la jungle !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch15'] = C;
})(window.MJ);
