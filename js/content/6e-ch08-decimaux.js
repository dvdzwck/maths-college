/* Contenu du chapitre 8 de 6e « Fractions décimales et nombres décimaux » (univers « Les Olympiades des décimaux »).
   Ce fichier contient :
   - MJ.Dec : écriture des nombres décimaux (3 052,718), fractions décimales, décompositions, droite graduée en SVG,
     lecture des réponses tapées (2,5 = 2,50 = 2.5 = 25/10), trous de cours (nombre, écriture décimale, mot, signe) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres sont manipulés en MILLIÈMES ENTIERS (2,35 → 2350) pour éviter les erreurs d'arrondi.
   Source : la leçon de David « [cours]Fractions decimales et nombres decimaux.tex » et sa fiche d'exercices
   (Drive, dossier « Chapitre 8 - Fractions decimales et nombres decimaux »). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, normTexte, frac } = MJ.U;

  /* ================= Écriture ================= */
  /* m : nombre en millièmes → « 3 052,718 » (zéros inutiles retirés, ou `dec` chiffres après la virgule) */
  const ecr = (m, dec) => {
    const neg = m < 0; m = Math.abs(Math.round(m));
    let e = String(Math.floor(m / 1000)), d = String(m % 1000).padStart(3, '0');
    d = dec == null ? d.replace(/0+$/, '') : d.slice(0, dec).padEnd(dec, '0');
    e = e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? '−' : '') + e + (d ? ',' + d : '');
  };
  const ent = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // entier avec espaces : 1 000
  const P10 = { 10: 100, 100: 10, 1000: 1 };                         // millièmes par unité du dénominateur
  /* Fraction décimale de m sur le dénominateur d (10, 100, 1000) ; null si impossible */
  const numSur = (m, d) => (m % P10[d] === 0 ? m / P10[d] : null);
  const fd = (m, d) => frac(ent(numSur(m, d)), ent(d));
  /* Le plus petit dénominateur décimal qui convient */
  const denMin = m => (m % 100 === 0 ? 10 : m % 10 === 0 ? 100 : 1000);
  /* Chiffres d'un nombre : unités, dixièmes, centièmes, millièmes */
  const chiffres = m => ({ e: Math.floor(m / 1000), d: Math.floor(m / 100) % 10, c: Math.floor(m / 10) % 10, mi: m % 10 });
  /* Décomposition « 2 + 3/10 + 5/100 » (les rangs nuls sont omis) */
  const decomp = m => {
    const { e, d, c, mi } = chiffres(m), t = [];
    if (e) t.push(ent(e));
    if (d) t.push(frac(d, 10)); if (c) t.push(frac(c, 100)); if (mi) t.push(frac(mi, '1 000'));
    return t.join(' + ') || '0';
  };
  /* Écriture « 2 unités et 35 centièmes » */
  const NOMS_RANG = { 10: 'dixième', 100: 'centième', 1000: 'millième' };
  const enUnites = m => {
    const e = Math.floor(m / 1000), r = m % 1000, d = denMin(m), k = r / P10[d];
    const u = `${ent(e)} unité${e > 1 ? 's' : ''}`;
    if (!r) return u;
    return `${u} et ${k} ${NOMS_RANG[d]}${k > 1 ? 's' : ''}`;
  };

  /* ================= Lecture des réponses tapées ================= */
  /* Valeur en millièmes d'une saisie (2,5 ; 2.50 ; 25/10 ; 2 + 5/10 ; 1 000 ; 2,5 m) ; null si ce n'est pas un nombre */
  const valeur = s => {
    const t = String(s || '').replace(/[a-zA-ZÀ-ÿ€']+\.?$/g, '').trim();
    const x = lireNombre(t);
    if (!x) return null;
    const v = x.n * 1000 / x.d;
    return Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v;
  };
  const aFraction = s => /[/÷:+]/.test(String(s));
  /* Trou numérique : toute écriture du bon nombre. { decimal: true } exige l'écriture à virgule (pas de fraction). */
  const num = (m, msgs = {}, o = {}) => ({
    rep: ecr(m),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      if (x === m) {
        if (o.decimal && aFraction(s)) return { ok: false, msg: 'C’est la bonne valeur, mais écris-la avec une virgule.' };
        return { ok: true };
      }
      const k = Object.keys(msgs).find(k => Number(k) === x);
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Trou d'entier (numérateur, nombre de dixièmes…) : n entier ordinaire, pas en millièmes */
  const entier = (n, msgs = {}) => num(n * 1000, Object.fromEntries(Object.entries(msgs).map(([k, v]) => [Number(k) * 1000, v])));
  /* Trou « un nombre strictement entre a et b » (millièmes) */
  const entre = (a, b) => ({
    rep: ecr(a + (b - a) / 2 === Math.round(a + (b - a) / 2) ? a + (b - a) / 2 : a + 1),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      if (x > a && x < b) return { ok: true };
      if (x === a || x === b) return { ok: false, msg: 'Il faut un nombre strictement entre les deux, pas l’un des deux.' };
      return { ok: false, msg: `${ecr(x)} n’est pas entre ${ecr(a)} et ${ecr(b)}.` };
    }
  });
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|en|a|au|aux) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const v = sansArticle(s);
      if (ok.some(m => sansArticle(m) === v)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === v);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });
  const VRAI = ['vrai', 'oui'], FAUX = ['faux', 'non'];
  const vraiFaux = (v, msg = '') => mot(v ? VRAI : FAUX, Object.fromEntries((v ? FAUX : VRAI).map(m => [m, msg])));
  /* Signe <, > ou = (accepte aussi « inférieur », « plus petit », « supérieur », « égal ») */
  const signe = (a, b) => {
    const bon = a < b ? '<' : a > b ? '>' : '=';
    const lire = s => {
      const t = normTexte(s);
      if (t === '<' || /inferieur|plus petit/.test(t)) return '<';
      if (t === '>' || /superieur|plus grand/.test(t)) return '>';
      if (t === '=' || /egal/.test(t)) return '=';
      return null;
    };
    return {
      rep: bon,
      check: s => {
        const x = lire(s);
        if (!x) return { ok: false, msg: 'Réponds avec <, > ou =.' };
        if (x === bon) return { ok: true };
        if (bon === '=') return { ok: false, msg: 'Les zéros à la fin de la partie décimale ne changent pas le nombre.' };
        return { ok: false, msg: 'Compare d’abord les parties entières, puis les dixièmes, puis les centièmes…' };
      }
    };
  };

  /* ================= Droite graduée (SVG) =================
     droite({ debut, pas, n, labels: [i…] ou [[i, texte]…], points: [{ i, nom }], cliquable, largeur })
     debut et pas en millièmes ; n petits intervalles. */
  function droite(o) {
    const n = o.n, W = o.largeur || 640, g = 30, L = W - 2 * g, dx = L / n, y = 46;
    const lab = (o.labels || [0, n]).map(l => (Array.isArray(l) ? l : [l, ecr(o.debut + l * o.pas)]));
    let s = `<svg class="dc-droite" viewBox="0 0 ${W} 86" role="img" aria-label="Droite graduée">`;
    s += `<line x1="${g - 18}" y1="${y}" x2="${W - 6}" y2="${y}" stroke="currentColor" stroke-width="3"/><path d="M${W - 6} ${y} l-11 -6 v12 z" fill="currentColor"/>`;
    for (let i = 0; i <= n; i++) {
      const x = g + i * dx, grand = lab.some(l => l[0] === i);
      s += `<line x1="${x}" y1="${y - (grand ? 11 : 7)}" x2="${x}" y2="${y + (grand ? 11 : 7)}" stroke="currentColor" stroke-width="${grand ? 3 : 2}"/>`;
      if (o.cliquable) s += `<rect class="dc-cible" data-i="${i}" x="${x - dx / 2}" y="${y - 30}" width="${dx}" height="60" fill="transparent"/>`;
    }
    lab.forEach(([i, t]) => { s += `<text x="${g + i * dx}" y="${y + 33}" text-anchor="middle" class="dc-lab">${t}</text>`; });
    (o.points || []).forEach(p => {
      const x = g + p.i * dx;
      s += `<path d="M${x - 7} ${y - 7} l14 14 M${x - 7} ${y + 7} l14 -14" stroke="${p.couleur || '#1d5fbf'}" stroke-width="3.5" stroke-linecap="round"/>`;
      if (p.nom) s += `<text x="${x}" y="${y - 15}" text-anchor="middle" class="dc-pt" fill="${p.couleur || '#1d5fbf'}">${p.nom}</text>`;
    });
    return s + '</svg>';
  }

  /* Carré-unité partagé en 100 (k petits carrés coloriés, dont les bandes de 10 en premier) */
  function carre(k, taille = 120) {
    const c = taille / 10;
    let s = `<svg class="dc-carre" viewBox="-2 -2 ${taille + 4} ${taille + 4}" width="${taille}" height="${taille}" role="img" aria-label="${k} centièmes coloriés">`;
    for (let i = 0; i < Math.min(k, 100); i++) {
      const col = Math.floor(i / 10), lig = 9 - (i % 10);
      s += `<rect x="${col * c}" y="${lig * c}" width="${c}" height="${c}" fill="#5bb3ff"/>`;
    }
    for (let i = 1; i < 10; i++) s += `<path d="M${i * c} 0 V${taille} M0 ${i * c} H${taille}" stroke="#8a94a6" stroke-width="1"/>`;
    return s + `<rect width="${taille}" height="${taille}" fill="none" stroke="#1c2a4a" stroke-width="3"/></svg>`;
  }

  /* Tableau de numération : milliers … millièmes */
  const RANGS = ['milliers', 'centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes'];
  const RANG_POIDS = [1e6, 1e5, 1e4, 1000, 100, 10, 1];   // en millièmes
  const chiffreRang = (m, r) => Math.floor(m / RANG_POIDS[r]) % 10;
  function tabNum(m) {
    const cases = RANGS.map((_, r) => (m >= RANG_POIDS[r] || r >= 3 ? chiffreRang(m, r) : ''));
    return `<table class="dc-tabnum"><tr>${RANGS.map((r, i) => `<th class="${i > 3 ? 'dc-dec' : ''}">${r}</th>`).join('')}</tr>
      <tr>${cases.map((c, i) => `<td class="${i > 3 ? 'dc-dec' : ''}">${c}</td>`).join('')}</tr></table>`;
  }

  /* Un nombre décimal « gentil » pour la 6e : partie entière de 0 à emax, nd chiffres après la virgule (le dernier non nul) */
  const tirer = (emax = 20, nd = rand(1, 3)) => {
    let m = rand(0, emax) * 1000;
    const p = P10[{ 1: 10, 2: 100, 3: 1000 }[nd]];
    m += rand(1, 1000 / p - 1) * p;
    if ((m / p) % 10 === 0) m += p;
    return m;
  };

  MJ.Dec = { ecr, ent, P10, numSur, fd, denMin, chiffres, decomp, enUnites, valeur, num, entier, entre, mot, vraiFaux, signe, droite, carre, tabNum, RANGS, RANG_POIDS, chiffreRang, tirer };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="dc-bul">${t}</span>`;

  /* ---------- Glisser-déposer : encadrer à l'unité, avec toutes les écritures ---------- */
  C.triCategories = [
    { id: '0', label: 'Entre 0 et 1', hint: 'partie entière 0' },
    { id: '1', label: 'Entre 1 et 2', hint: 'partie entière 1' },
    { id: '2', label: 'Entre 2 et 3', hint: 'partie entière 2' }
  ];
  const ecrituresTri = m => {
    const d = denMin(m);
    return [
      { html: `<span class="dc-carte">${ecr(m)}</span>`, why: `${ecr(m)} : la partie entière est ${Math.floor(m / 1000)}.` },
      { html: `<span class="dc-carte">${fd(m, d)}</span>`, why: `${ent(numSur(m, d))}/${ent(d)} = ${ecr(m)}.` },
      { html: `<span class="dc-carte">${fd(m, 1000)}</span>`, why: `${ent(numSur(m, 1000))}/1 000 = ${ecr(m)}.` },
      { html: `<span class="dc-carte dc-carte-txt">${decomp(m)}</span>`, why: `${ecr(m)} : la partie entière est ${Math.floor(m / 1000)}.` },
      { html: `<span class="dc-carte dc-carte-txt">${enUnites(m)}</span>`, why: `${enUnites(m)} = ${ecr(m)}.` }
    ];
  };
  C.triItems = function (count = 12) {
    const items = [];
    [0, 1, 2].forEach(e => {
      const vus = new Set();
      while (vus.size < 4) {
        // pièges : 0,98 ; 1,02 ; 2,005… des nombres proches des entiers
        const m = e * 1000 + pick([rand(1, 99) * 10, rand(1, 9) * 100, rand(1, 999), pick([980, 990, 20, 5, 50])]);
        if (m % 1000 === 0 || vus.has(m)) continue;
        vus.add(m);
        const E = pick(ecrituresTri(m));
        items.push({ cat: String(e), html: E.html, why: E.why });
      }
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Dossards rangés !', parfait: 'Aucune erreur : médaille d’or !', reste: 'Dossards', unite: 'dossard',
    consigne: 'Glisse chaque dossard dans le bon vestiaire : entre quels entiers se trouve le nombre ?', choisir: 'Choisis maintenant un vestiaire.', rate: 'Pas ce vestiaire !', nomCible: 'Vestiaire'
  };

  /* ---------- Dominos : un même nombre, plusieurs écritures ---------- */
  function ecrituresDom(m) {
    const d = denMin(m), w = [
      { html: `<span class="dc-dom">${ecr(m)}</span>` },
      { html: `<span class="dc-dom">${fd(m, d)}</span>` },
      { html: `<span class="dc-dom-txt">${decomp(m)}</span>` },
      { html: `<span class="dc-dom-txt">${enUnites(m)}</span>` }
    ];
    if (d === 10) w.push({ html: `<span class="dc-dom">${fd(m, 100)}</span>` });
    return shuffle(w).slice(0, 3);
  }
  C.dominos = function (nb = 8, intrus = 2) {
    // des nombres qui se ressemblent (2,35 ; 2,035 ; 23,5…) pour obliger à bien lire
    const vus = new Set(), vals = [];
    while (vals.length < nb + 2 + intrus) {
      let m = tirer(9, rand(1, 2));   // moins de 10, au plus deux décimales : on lit les écritures sans se perdre
      if (vals.length && Math.random() < .4) {
        const base = pick(vals);
        m = pick([base * 10, Math.round(base / 10), base + 1000, base + pick([10, 100])]);
        if (m <= 0 || m >= 10000 || m % 10 || m % 1000 === 0) continue;
      }
      if (!vus.has(m)) { vus.add(m); vals.push(m); }
    }
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaine.map(ecrituresDom);
    const dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(k)[0], d: ecrituresDom(cible)[0], vg: k, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est le même nombre que la moitié qui l’attend : écriture décimale, fraction décimale, décomposition ou en unités.',
    faux: 'Ces deux moitiés ne sont pas le même nombre : regarde bien le rang de chaque chiffre.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { // fraction décimale → écriture décimale
      const m = tirer(30), d = denMin(m), n = numSur(m, d), z = String(d).length - 1;
      const autres = [m * 10, m * 100, m % 10 === 0 ? m / 10 : null].filter(x => x && x !== m);
      return { q: `${fd(m, d)} = ?`, why: `${ent(d)} a ${z} zéro${z > 1 ? 's' : ''} : ${z} chiffre${z > 1 ? 's' : ''} après la virgule. ${ent(n)}/${ent(d)} = ${ecr(m)}.`, choices: choix(b(ecr(m)), autres.map(x => b(ecr(x)))) };
    },
    () => { // écriture décimale → fraction
      const m = tirer(20), d = denMin(m);
      const faux = [10, 100, 1000].filter(x => x !== d).map(x => `${ent(numSur(m, d))}/${ent(x)}`);
      return { q: `${ecr(m)} = ?`, why: `${ecr(m)} a ${String(d).length - 1} chiffre${d > 10 ? 's' : ''} après la virgule : ${ent(numSur(m, d))}/${ent(d)}.`, choices: choix(b(fd(m, d)), [...faux.map(f => { const [a, c] = f.split('/'); return frac(a, c); }), frac(Math.floor(m / 1000), ent(d))].map(b)) };
    },
    () => { // chiffre d'un rang
      const m = 1000 * rand(100, 9999) + rand(100, 999), r = rand(2, 6), c = chiffreRang(m, r);
      const autres = [0, 1, 2, 3, 4, 5, 6].map(i => chiffreRang(m, i)).filter(x => x !== c);
      return { q: `${ecr(m)}<br><small>chiffre des ${RANGS[r]} ?</small>`, why: `Dans ${ecr(m)}, le chiffre des ${RANGS[r]} est ${c}.`, choices: choix(b(c), [...autres, (c + 1) % 10, (c + 5) % 10].map(b)) };
    },
    () => { // comparer : qui est le plus grand ?
      const e = rand(1, 9), a = e * 1000 + rand(1, 9) * 100, bb = e * 1000 + rand(11, 99) * 10;
      const plusGrand = Math.max(a, bb);
      if (a === bb) return QB[3]();
      return { q: `Le plus grand ?<br><small>${ecr(a)} ou ${ecr(bb)}</small>`, why: `${ecr(a)} = ${ecr(a, 2)} : on compare ${ecr(a, 2)} et ${ecr(bb, 2)}.`, choices: choix(b(ecr(plusGrand)), [b(ecr(Math.min(a, bb)))]) };
    },
    () => { // encadrer au dixième
      const m = tirer(15, 2), inf = Math.floor(m / 100) * 100;
      return { q: `Encadrer ${ecr(m)} au dixième`, why: `${ecr(inf)} < ${ecr(m)} < ${ecr(inf + 100)}.`, choices: choix(b(`${ecr(inf)} et ${ecr(inf + 100)}`), [inf >= 100 ? `${ecr(inf - 100)} et ${ecr(inf)}` : `${ecr(inf + 100)} et ${ecr(inf + 200)}`, `${Math.floor(m / 1000)} et ${Math.floor(m / 1000) + 1}`, `${ecr(m - m % 10)} et ${ecr(m - m % 10 + 10)}`].map(b)) };
    },
    () => { // conversions d'unités de numération
      const [q, r, f] = pick([
        () => { const k = rand(2, 9); return [`${k} unités = ? dixièmes`, k * 10, [k, k * 100, k + 10]]; },
        () => { const k = rand(2, 9); return [`${k} dixièmes = ? centièmes`, k * 10, [k, k * 100, k / 1]]; },
        () => { const k = rand(2, 9); return [`${k} unités = ? centièmes`, k * 100, [k * 10, k * 1000, k]]; },
        () => { const k = rand(2, 9) * 10; return [`${k} millièmes = ? centièmes`, k / 10, [k * 10, k, k / 100]]; },
        () => { const k = rand(2, 9) * 1000; return [`${ent(k)} millièmes = ? unités`, k / 1000, [k / 100, k / 10, k]]; }
      ])();
      return { q, why: `1 unité = 10 dixièmes = 100 centièmes = 1 000 millièmes. Réponse : ${ent(r)}.`, choices: choix(b(ent(r)), f.filter(x => x !== r && Number.isInteger(x)).map(x => b(ent(x)))) };
    },
    () => { // droite graduée
      const e = rand(0, 8), i = rand(1, 9);
      return { q: `${droite({ debut: e * 1000, pas: 100, n: 10, largeur: 420, points: [{ i, nom: 'A' }] })}<small>abscisse de A ?</small>`, why: `Un petit intervalle vaut 0,1 : A est à ${i} dixièmes de ${e}, donc ${ecr(e * 1000 + i * 100)}.`, choices: choix(b(ecr(e * 1000 + i * 100)), [ecr(e * 1000 + i * 10), ecr(e * 1000 + (10 - i) * 100), ecr(e * 1000 + (i < 9 ? i + 1 : i - 1) * 100), ecr(i * 1000 + e * 100)].map(b)) };
    },
    () => pick([
      { q: 'Sept centimes = ? €', why: '7 centimes, c’est 7/100 d’euro : 0,07 €.', choices: choix(b('0,07 €'), ['0,7 €', '7 €', '0,007 €'].map(b)) },
      { q: '3,9 ou 3,15 :<br><small>le plus long saut ?</small>', why: '3,9 = 3,90 et 90 centièmes > 15 centièmes : 3,9 m.', choices: choix(b('3,9 m'), [b('3,15 m')]) },
      { q: '2,50 = 2,5 ?', why: 'Les zéros à la fin de la partie décimale sont inutiles : 2,50 = 2,5.', choices: choix(b('vrai'), [b('faux')]) },
      { q: '2,05 = 2,5 ?', why: '2,05 a 0 dixième et 5 centièmes, 2,5 a 5 dixièmes : 2,05 ≠ 2,5.', choices: choix(b('faux'), [b('vrai')]) },
      { q: 'Un nombre entre 1,99 et 2 ?', why: '1,99 = 1,990 et 2 = 2,000 : 1,995 est entre les deux.', choices: choix(b('1,995'), ['1,9', '2,1', '1,989'].map(b)) },
      { q: '1 mm = ? m', why: '1 mm, c’est un millième de mètre : 0,001 m.', choices: choix(b('0,001 m'), ['0,1 m', '0,01 m', '1 000 m'].map(b)) },
      { q: '1 g = ? kg', why: '1 g, c’est un millième de kilogramme : 0,001 kg.', choices: choix(b('0,001 kg'), ['0,01 kg', '0,1 kg', '1 000 kg'].map(b)) },
      { q: `${frac(7, 10)} est…`, why: 'Son dénominateur est 10 : c’est une fraction décimale.', choices: choix(b('décimale'), [b('pas décimale')]) },
      { q: `${frac(3, 4)} est-elle écrite comme une fraction décimale ?`, why: 'Son dénominateur est 4, pas 10, 100 ou 1 000.', choices: choix(b('non'), [b('oui')]) },
      { q: 'Nombre de dixièmes<br><small>dans 3 052,7 ?</small>', why: '3 052,7 = 30 527 dixièmes (le chiffre des dixièmes, lui, est 7).', choices: choix(b('30 527'), ['7', '3 052', '527'].map(b)) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Le tir aux ballons', intro: 'Une question s’affiche en haut. Vise avec le lance-balles le ballon qui porte la bonne réponse.',
    feu: '🏐 C’est parti !', perdu: 'Plus de balles dans le panier !', fini: 'Fin de l’épreuve !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch08'] = C;
})(window.MJ);
