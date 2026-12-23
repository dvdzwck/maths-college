/* Contenu du chapitre 15 de 6e « Nombres en écriture fractionnaire » (univers « Le Potager des parts égales »).
   Ce fichier contient :
   - MJ.Pota : outils du chapitre (figures en SVG : planche de potager partagée, tarte, cordeau gradué ; écritures d'une fraction ;
     lecture des fractions tapées ; tirages des mini-jeux) ;
   - les dominos, le jeu de tri et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Nombres en ecriture fractionnaire », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 6e, chapitre 15). Les calculs restent faisables de tête. */
(function (MJ) {
  const { frac: F, gcd, reduce, rand, pick, shuffle, lireNombre, dec } = MJ.U;
  const O = '#33261a';

  /* ================= Écritures ================= */
  /* Seulement les dénominateurs du cours ont une écriture décimale courte */
  const decimale = (n, d) => { const x = n / d * 1000; return Math.abs(x - Math.round(x)) < 1e-9; };
  /* 7/4 → « 1 + 3/4 » ; 3/4 → « 3/4 » ; 8/4 → « 2 » */
  const mixte = (n, d) => { const e = Math.floor(n / d), r = n % d; return !r ? String(e) : e ? `${e} + ${F(r, d)}` : F(r, d); };
  const ecr = (n, d) => (n % d === 0 ? String(n / d) : F(n, d));
  const texte = (n, d) => (n % d === 0 ? String(n / d) : `${n}/${d}`);
  const NOMS = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 7: 'septième', 8: 'huitième', 9: 'neuvième', 10: 'dixième', 12: 'douzième', 100: 'centième' };
  const nomPart = (n, d) => NOMS[d] + (n > 1 && d !== 3 ? 's' : '');
  const CHIFFRES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
  const enMots = (n, d) => `${CHIFFRES[n]} ${nomPart(n, d)}`;
  const compare = ([a, b], [c, d]) => a * d - c * b;

  /* ================= Réponses tapées ================= */
  /* Trou « nombre n/d » : toutes les écritures égales sont acceptées (3/4 = 6/8 = 0,75 ; 7/4 = 1 + 3/4).
     o.irr : fraction simplifiée au maximum ; o.virgule : écriture décimale exigée ; o.fraction : écriture fractionnaire exigée ;
     o.msgs : { '7/12': 'message' } pour les erreurs prévues. */
  function rep(n, d = 1, o = {}) {
    return {
      rep: o.virgule ? dec(n / d) : texte(...(o.irr ? reduce(n, d) : [n, d])),
      check(s) {
        const x = lireNombre(String(s).replace(/\s*(carottes?|tomates?|œufs?|oeufs?|graines?|plants?|km|min(utes?)?|pizzas?)\.?\s*$/i, ''));
        if (!x) return { ok: false, msg: 'Écris un nombre, par exemple 3/4.' };
        if (x.n * d === n * x.d) {
          if (o.virgule && x.forme !== 'decimal' && x.forme !== 'entier') return { ok: false, msg: 'C’est la bonne valeur, mais écris-la avec une virgule.' };
          if (o.fraction && x.forme !== 'fraction' && n % d) return { ok: false, msg: 'C’est la bonne valeur, mais écris-la avec une seule fraction.' };
          if (o.irr && !(x.forme === 'fraction' && gcd(...x.brut) === 1)) return { ok: false, msg: 'C’est égal, mais on demande la fraction la plus simple.' };
          return { ok: true };
        }
        for (const [k, m] of Object.entries(o.msgs || {})) { const y = lireNombre(k); if (y && x.n * y.d === y.n * x.d) return { ok: false, msg: m }; }
        if (x.n * n === d * x.d && n !== d) return { ok: false, msg: 'Tu as échangé le numérateur et le dénominateur.' };
        if (Math.abs(x.n / x.d - n / d) < 0.01) return { ok: false, msg: 'C’est une valeur approchée : écris plutôt une fraction.' };
        return { ok: false, msg: '' };
      }
    };
  }

  /* ================= Figures ================= */
  /* La planche de potager : chaque unité est partagée en d parts égales, k parts sont plantées.
     o : { unites, coul, classe, W, nu: sans jeunes pousses, nom: texte lu à la place de « planche de potager » } */
  function planche(d, k, o = {}) {
    const U = Math.max(o.unites || 1, Math.ceil(k / d)), W = o.W || 200, H = 46, e = 14, w = W / d;
    let s = '';
    for (let u = 0; u < U; u++) {
      const x0 = u * (W + e);
      for (let i = 0; i < d; i++) {
        const on = u * d + i < k, x = x0 + i * w;
        s += `<rect x="${x}" y="0" width="${w}" height="${H}" fill="${on ? (o.coul || '#8ed15f') : '#b98455'}" stroke="${O}" stroke-width="2"/>`;
        if (on && !o.nu) s += `<path d="M${x + w / 2} ${H - 9} v-17 m0 5 q-9 1 -9 -9 q9 0 9 9 q0 -11 9 -11 q0 11 -9 11" fill="#2f7a35" stroke="#1f5a27" stroke-width="1.6" stroke-linejoin="round" transform="translate(${(x + w / 2) * (1 - Math.min(1, w / 22))} 0) scale(${Math.min(1, w / 22)} 1)"/>`;
      }
      s += `<rect x="${x0}" y="0" width="${W}" height="${H}" rx="4" fill="none" stroke="${O}" stroke-width="5"/>`;
    }
    return `<svg class="pg-planche ${o.classe || ''}" viewBox="-4 -4 ${U * W + (U - 1) * e + 8} ${H + 8}" role="img" aria-label="${o.nom ? `${o.nom} : ${d} parts égales, ${k} coloriées` : `${U > 1 ? `${U} planches de potager partagées chacune` : 'Une planche de potager partagée'} en ${d} parts égales, ${k} part${k > 1 ? 's' : ''} plantée${k > 1 ? 's' : ''}`}">${s}</svg>`;
  }
  /* Des tartes partagées en d parts, k parts coloriées */
  const tartes = (d, k) => `<span class="pg-tartes">${Array.from({ length: Math.max(1, Math.ceil(k / d)) }, (_, i) => MJ.U.disque(d, Math.min(d, k - i * d), { fill: '#f07b3a', bg: '#fff6df', stroke: O })).join('')}</span>`;
  /* Le cordeau gradué : une demi-droite graduée de 0 à U, chaque unité partagée en d.
     o : { points: [[k, nom, couleur?]…], touches: true (graduations à toucher, data-k), W, tout: écrire toutes les fractions } */
  function cordeau(d, U, o = {}) {
    const W = o.W || 640, g = 26, L = W - 2 * g - 14, n = d * U, dx = L / n, y = 58;
    let s = `<path d="M${g} ${y} H${W - 12}" stroke="${O}" stroke-width="4"/><path d="M${W - 4} ${y} l-14 -8 v16 z" fill="${O}"/>`;
    for (let i = 0; i <= n; i++) {
      const x = g + i * dx, grand = i % d === 0;
      s += `<path d="M${x} ${y - (grand ? 14 : 8)} V${y + (grand ? 14 : 8)}" stroke="${O}" stroke-width="${grand ? 4 : 2.5}"/>`;
      if (grand) s += `<text x="${x}" y="${y + 38}" text-anchor="middle" class="pg-svg-txt" font-size="24">${i / d}</text>`;
      if (o.touches) s += `<g class="pg-grad" data-k="${i}" tabindex="0" role="button" aria-label="Graduation numéro ${i} après 0"><rect x="${x - dx / 2}" y="${y - 44}" width="${dx}" height="68" fill="#0000"/><circle cx="${x}" cy="${y}" r="${Math.min(9, dx * .36)}"/></g>`;
    }
    (o.points || []).forEach(([k, nom, c = '#c0392b']) => { const x = g + k * dx; s += `<path d="M${x - 7} ${y - 7} l14 14 m0 -14 l-14 14" stroke="${c}" stroke-width="4"/><text x="${x}" y="${y - 20}" text-anchor="middle" class="pg-svg-txt" font-size="24" style="fill:${c}">${nom}</text>`; });
    return `<svg class="pg-cordeau" viewBox="0 0 ${W} 104" role="img" aria-label="Demi-droite graduée de 0 à ${U}, chaque unité est partagée en ${d} parts égales">${s}</svg>`;
  }

  /* ================= Explications ================= */
  const pourquoiEgal = (n, d, D) => { const k = D / d; return k === 1 ? '' : `${F(n, d)} = ${F(`${n} × ${k}`, `${d} × ${k}`)} = ${F(n * k, D)}`; };
  /* Pourquoi a/b < c/d : même dénominateur, ou réduction au même dénominateur (l'un est multiple de l'autre) */
  function pourquoiCompare(A, B) {
    const s = Math.sign(compare(A, B)), sg = s < 0 ? '&lt;' : s > 0 ? '&gt;' : '=';
    const D = Math.max(A[1], B[1]), p = [A, B].filter(x => x[1] !== D && x[1] !== 1).map(x => pourquoiEgal(x[0], x[1], D));
    if (A[1] === 1 || B[1] === 1) { const [n, d] = A[1] === 1 ? B : A; return `${n} ${n < d ? '&lt;' : n > d ? '&gt;' : '='} ${d}, donc ${F(n, d)} ${n < d ? '&lt;' : n > d ? '&gt;' : '='} 1`; }
    /* De part et d'autre de 1 : inutile de réduire au même dénominateur */
    if (D % A[1] || D % B[1]) { const [x, y] = s < 0 ? [A, B] : [B, A]; return `${F(...x)} &lt; 1 &lt; ${F(...y)}`; }
    return `${p.length ? p[0] + ', donc ' : ''}${F(...A)} ${sg} ${F(...B)}`;
  }

  /* ================= Tirages des mini-jeux ================= */
  /* Deux fractions à comparer. niveau 0 : même dénominateur ; 1 : comparée à une fraction qui encadre 1 ou même dénominateur ; 2 : un dénominateur multiple de l'autre, parfois égales */
  function duel(niveau) {
    for (;;) {
      if (niveau === 0) { const d = pick([5, 6, 7, 8, 9, 10]), a = rand(1, d + 1), b = rand(1, d + 1); if (a !== b && a !== d && b !== d) return [[a, d], [b, d]]; continue; }
      if (niveau === 1) { const d = rand(4, 9), e = rand(4, 9); return shuffle([[d - 1, d], [e + 1, e]]); }
      const d = pick([2, 3, 4, 5]), k = pick(d < 4 ? [2, 3, 4] : [2]), D = d * k, a = rand(1, d - 1), b = Math.random() < .25 ? a * k : a * k + pick([-1, 1, 2]);
      if (b < 1 || b > D + 1) continue;
      return shuffle([[a, d], [b, D]]);
    }
  }
  /* Les arrosoirs : le tonneau (unité partagée en D) contient `de`, on veut arriver à `but` avec des arrosoirs [n, d]. sens : 1 on verse, −1 on puise */
  function arrosage(niveau) {
    const D = pick(niveau === 0 ? [5, 6, 8, 10] : [6, 8, 8, 10]);
    const possibles = niveau === 0 ? Array.from({ length: D - 2 }, (_, i) => [i + 1, D])
      : { 6: [[1, 2], [1, 3], [2, 3], [1, 6], [5, 6]], 8: [[1, 2], [1, 4], [3, 4], [1, 8], [3, 8], [5, 8]], 10: [[1, 2], [1, 5], [2, 5], [3, 5], [1, 10], [3, 10]] }[D];
    const val = ([n, d]) => n * D / d, sens = niveau === 2 ? -1 : 1;
    for (;;) {
      const cans = shuffle(possibles).slice(0, 4);
      const [x, y] = cans.map(val), de = sens < 0 ? D : 0, but = de + sens * (x + y);
      if (but < 1 || but > D) continue;
      if (cans.some(c => val(c) === x + y)) continue;                                   // pas de solution avec un seul arrosoir
      if (niveau > 0 && cans[0][1] === cans[1][1]) continue;
      return { D, de, but, sens, cans, val, sol: [0, 1] };
    }
  }
  /* Partager a carottes entre b lapins */
  const PARTAGES = [[[1, 2], [1, 3], [1, 4]], [[3, 4], [2, 3], [2, 5]], [[3, 2], [5, 2], [4, 3]], [[5, 4], [3, 5], [4, 5], [5, 3], [7, 4]]];

  MJ.Pota = { O, decimale, mixte, ecr, texte, nomPart, enMots, compare, rep, planche, tartes, cordeau, pourquoiEgal, pourquoiCompare, duel, arrosage, PARTAGES };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Dominos : une même fraction, plusieurs écritures ---------- */
  const VAL = [[1, 2], [1, 4], [3, 4], [3, 2], [5, 2], [1, 10], [1, 3], [2, 3], [4, 3], [2, 5], [5, 4], [7, 4]];
  function ecritures([n, d]) {
    const L = [{ html: F(n, d) }], k = pick(d <= 3 ? [2, 3] : [2]);
    if (d < 10) L.push({ html: F(n * k, d * k) });
    if (decimale(n, d)) L.push({ html: `<span class="pg-dom-nb">${dec(n / d)}</span>` });
    if (n > d) L.push({ html: `<span class="pg-dom-nb">${mixte(n, d)}</span>` });
    L.push({ html: n < d ? planche(d, n, { W: 120 }) : tartes(d, n), pic: true });
    return shuffle(L);
  }
  C.dominos = function (nb = 6, intrus = 1) {
    const vals = shuffle(VAL).slice(0, nb + 2 + intrus), chaine = vals.slice(0, nb + 2), cle = v => v.join('/');
    const paires = chaine.map(v => ecritures(v).slice(0, 2)), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: paires[i][1], d: paires[i + 1][0], vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    const pieges = vals.slice(nb + 2).map(v => { const w = pick(chaine); return { g: ecritures(v)[0], d: ecritures(w)[0], vg: cle(v), vd: cle(w), intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche le domino dont la moitié gauche désigne le même nombre : fraction égale, nombre à virgule ou dessin.',
    faux: 'Ce n’est pas le même nombre. Pense à simplifier la fraction, ou compte les parts du dessin.'
  };

  /* ---------- Glisser-déposer : encadrer une fraction entre deux entiers ---------- */
  C.triCategories = [
    { id: 'c0', label: 'Entre 0 et 1', hint: 'numérateur plus petit que le dénominateur' },
    { id: 'c1', label: 'Entre 1 et 2', hint: '1 unité et un reste' },
    { id: 'c2', label: 'Entre 2 et 3', hint: '2 unités et un reste' }
  ];
  C.triItems = function (count = 12) {
    const items = [], vus = new Set(), q = count / 3;
    for (let e = 0; e < 3; e++) while (items.filter(i => i.cat === 'c' + e).length < q) {
      const d = pick([2, 3, 4, 5, 6, 8, 10]), r = rand(1, d - 1), n = e * d + r;
      if (vus.has(`${n}/${d}`)) continue;
      vus.add(`${n}/${d}`); items.push({ cat: 'c' + e, html: `<span class="pg-sac">${F(n, d)}</span>`, n, d, e });
    }
    return shuffle(items);
  };
  C.triExplain = ({ n, d, e }) => (e ? `Dans ${n}, il y a ${e} fois ${d} et il reste ${n - e * d} : ${F(n, d)} = ${mixte(n, d)}.` : `${n} &lt; ${d}, donc ${F(n, d)} est plus petit que 1.`);
  C.triTextes = {
    titre: 'La récolte est rangée !', parfait: 'Aucune erreur : Paillou lève son chapeau !', reste: 'Tomates', unite: 'tomate',
    consigne: 'Combien d’unités entières dans chaque fraction ? Glisse la tomate dans la bonne cagette.',
    choisir: 'Choisis maintenant une cagette.', rate: 'Pas cette cagette !', nomCible: 'Cagette'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  /* Une réponse : [html, clé de valeur] ; deux réponses de même valeur ne sont jamais proposées ensemble */
  const fr = (n, d) => ({ html: `<span class="pg-bul">${ecr(n, d)}</span>`, v: n / d });
  const nb = x => ({ html: `<span class="pg-bul">${dec(x)}</span>`, v: x });
  const choix = (bon, faux) => {
    const out = [{ html: bon.html, good: true }], vus = [bon.v];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (f.v > 0 && !vus.some(v => Math.abs(v - f.v) < 1e-9)) { vus.push(f.v); out.push({ html: f.html, good: false }); } }
    return shuffle(out);
  };
  const DEC = [[1, 2], [1, 4], [3, 4], [3, 2], [5, 2], [1, 10], [1, 100]];
  const QB = [
    () => { const d = rand(3, 8), n = rand(1, d - 1); return { q: `Quelle fraction est plantée ?<br>${planche(d, n, { W: 170 })}`, why: `${n} part${n > 1 ? 's' : ''} sur ${d} parts égales : ${F(n, d)}.`, choices: choix(fr(n, d), [fr(d - n, d), fr(n, d + 1), fr(d, n), fr(n + 1, d), fr(n, 2 * d)]) }; },
    () => { const [n, d] = pick(DEC); return { q: `${F(n, d)} = …`, why: `${n} ÷ ${d} = ${dec(n / d)}.`, choices: choix(nb(n / d), [nb(n + d / 10), nb(d), nb(n / d + 1), nb(n / d * 10), nb(n / d / 10), nb(n / d + .3)]) }; },
    () => { const [n, d] = pick(DEC.slice(0, 5)); return { q: `${dec(n / d)} = …`, why: `${n} ÷ ${d} = ${dec(n / d)}.`, choices: choix(fr(n, d), [fr(d, n), fr(n, d + 1), fr(n + 1, d), fr(1, 3), fr(n + 2, d)]) }; },
    () => { const b = rand(3, 9); let a; do a = rand(2, 9); while (a % b === 0); return { q: `${b} × … = ${a}`, why: `Le nombre qui, multiplié par ${b}, donne ${a}, c’est ${F(a, b)}.`, choices: choix(fr(a, b), [fr(b, a), nb(a * b), fr(a, b + 1), fr(a + 1, b), fr(1, b)]) }; },
    () => { const b = rand(3, 11); let a; do a = rand(2, 13); while (a === b); return { q: `${b} × ${F(a, b)} = …`, why: `${F(a, b)} est le nombre qui, multiplié par ${b}, donne ${a}.`, choices: choix(nb(a), [nb(b), nb(a * b), nb(a + b), nb(a + 1), nb(1)]) }; },
    () => { const d = rand(3, 6), e = rand(1, 3), r = rand(1, d - 1), n = e * d + r; return { q: `${F(n, d)} = ${e} + …`, why: `${n} = ${e} × ${d} + ${r}, donc ${F(n, d)} = ${mixte(n, d)}.`, choices: choix(fr(r, d), [fr(n - e, d), fr(d, r), fr(r + 1, d), fr(r, d + 1), nb(r)].filter(x => x.v !== n / d - e)) }; },
    () => { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [1, 4], [3, 5]]), k = pick([2, 3, 4, 5]); return { q: `${F(a, b)} = ${F('…', b * k)}`, why: `${pourquoiEgal(a, b, b * k)}.`, choices: choix(nb(a * k), [nb(a), nb(k), nb(b * k - 1), nb(a * k + 1), nb(a + b), nb(a + k)]) }; },
    () => { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]), k = pick([2, 3, 5, 10]); return { q: `Simplifie ${F(a * k, b * k)}`, why: `On divise en haut et en bas par ${k}.`, choices: choix(fr(a, b), [fr(b, a), fr(a, b + 1), fr(a + 1, b), fr(a * k, b), fr(a, b * k)]) }; },
    () => { const d = rand(5, 9), n = rand(2, d - 2); return { q: 'La plus grande ?', why: 'Même dénominateur : la plus grande a le plus grand numérateur.', choices: choix(fr(n + 1, d), [fr(n, d), fr(n - 1, d), ...(n > 2 ? [fr(n - 2, d)] : [])]) }; },
    () => { const L = [5, 6, 7, 8, 9]; const d = pick(L); return { q: 'Laquelle dépasse 1 ?', why: `${d + 1} &gt; ${d}, donc ${F(d + 1, d)} &gt; 1.`, choices: choix(fr(d + 1, d), L.filter(x => x !== d).map(x => fr(x - 1, x))) }; },
    () => { const d = rand(5, 11), a = rand(1, d - 3), b = rand(1, d - a - 1); return { q: `${F(a, d)} + ${F(b, d)}`, why: `On additionne les numérateurs et on garde le dénominateur : ${F(a + b, d)}.`, choices: choix(fr(a + b, d), [fr(a + b, 2 * d), fr(a + b + 1, d), fr(a * b, d), fr(Math.abs(a - b) || 1, d), fr(a + b, d + 1)]) }; },
    () => { const d = rand(3, 9), a = rand(1, d - 1); return { q: `1 − ${F(a, d)}`, why: `1 = ${F(d, d)} et ${d} − ${a} = ${d - a}.`, choices: choix(fr(d - a, d), [fr(a, d), fr(d - a + 1, d), fr(1, d), fr(d, d - a), fr(d + a, d)]) }; },
    () => { const [a, b, r] = pick([[[1, 2], [1, 4], [3, 4]], [[1, 4], [1, 4], [1, 2]], [[1, 2], [1, 8], [5, 8]], [[1, 3], [1, 6], [1, 2]], [[1, 5], [1, 10], [3, 10]]]); return { q: `${F(...a)} + ${F(...b)}`, why: a[1] === b[1] ? `${F(2, 4)} = ${F(1, 2)}.` : `${pourquoiEgal(a[0], a[1], b[1])}, puis on ajoute ${F(...b)} : on trouve ${F(...r)}.`, choices: choix(fr(...r), [fr(a[0] + b[0], a[1] + b[1]), fr(r[0] + 1, r[1]), fr(1, a[1] * 5), fr(r[1], r[0]), fr(1, 7)]) }; },
    () => { const d = pick([7, 9, 11, 13]), a = pick([2, 3]), k = pick([2, 3, 4]); return { q: `${k} × ${F(a, d)}`, why: `On multiplie seulement le numérateur : ${k} × ${a} = ${k * a}.`, choices: choix(fr(k * a, d), [fr(k * a, k * d), fr(k + a, d), fr(a, k * d), fr(k * a + 1, d)]) }; },
    () => { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]]), m = rand(2, 6), n = b * m; return { q: `${F(a, b)} de ${n}`, why: `${n} ÷ ${b} = ${m}${a > 1 ? ` et ${a} × ${m} = ${a * m}` : ''}.`, choices: choix(nb(a * m), [nb(m), nb(n - a), nb(a * m + 1), nb(a * n), nb(n - a * m), nb(a * m + b)]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Les bulles de l’arrosoir', intro: 'Le savon des jardiniers fait des bulles ! Lis la question en haut, puis arrose la bulle qui porte la bonne réponse.',
    feu: '💧 Ouvrir l’eau !', perdu: 'L’arrosoir est vide !', fini: 'Le soleil se couche !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch15'] = C;
})(window.MJ);
