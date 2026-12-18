/* Contenu du chapitre 7 de 3e « Statistiques » (univers « La Fête foraine des statistiques »).
   Ce fichier contient :
   - MJ.Stat : calculs sur une série (effectif, fréquence, moyenne, médiane, quartiles, étendue), écriture française
     des nombres, lecture des réponses tapées (0,4 = 2/5 = 40 % = 12/30 ; 13,33 pour 40/3), trous de cours,
     tableau d'effectifs (avec ECC) et boîte à moustaches en SVG ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Statistiques.tex » (Drive, Mes cours de collège, 3e, chapitre 7) :
   I. Effectifs et fréquences, II. Moyenne, III. Médiane, IV. Étendue, V. Quartiles et boîte à moustaches. */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, frac, reduce } = MJ.U;

  /* ================= Calculs ================= */
  const croissant = s => s.slice().sort((a, b) => a - b);
  const somme = s => s.reduce((a, b) => a + b, 0);
  const moyenne = s => somme(s) / s.length;
  const mediane = s => { const t = croissant(s), n = t.length; return n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2; };
  const rangQ1 = n => Math.ceil(n / 4), rangQ3 = n => Math.ceil(3 * n / 4);
  const q1 = s => croissant(s)[rangQ1(s.length) - 1];
  const q3 = s => croissant(s)[rangQ3(s.length) - 1];
  const etendue = s => Math.max(...s) - Math.min(...s);
  const resume = s => ({ min: Math.min(...s), q1: q1(s), me: mediane(s), q3: q3(s), max: Math.max(...s) });
  /* Moyenne pondérée : valeurs et effectifs (ou coefficients) */
  const moyP = (v, e) => somme(v.map((x, i) => x * e[i])) / somme(e);
  /* Série « dépliée » à partir d'un tableau d'effectifs */
  const deplier = (v, e) => v.flatMap((x, i) => Array(e[i]).fill(x));
  const ecc = e => e.map((_, i) => somme(e.slice(0, i + 1)));

  /* ================= Écriture ================= */
  /* 12.5 → « 12,5 » ; 0.075 → « 0,075 » (valeur exacte jusqu'à 4 décimales) ; 13.3333 → « 13,33 » (arrondi au centième sinon) ; 1500 → « 1 500 » */
  const fr = x => { const r4 = Math.round(x * 1e4) / 1e4; return MJ.U.dec(Math.abs(r4 - x) < 1e-9 ? r4 : Math.round(x * 100) / 100); };
  const pc = p => `${fr(p)} %`;
  const serie = s => s.map(fr).join(' ; ');
  const exact = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;   // au plus 2 décimales
  /* Fraction simplifiée k/n (HTML) */
  const fracS = (k, n) => { const [a, b] = reduce(k, n); return b === 1 ? String(a) : frac(a, b); };

  /* ================= Lecture des réponses tapées ================= */
  /* Valeur d'une saisie : 12,5 ; 12.5 ; 25/2 ; 40 % ; 15/20 (note) ; 3 °C ; 65 points. null si ce n'est pas un nombre. */
  const valeur = s => {
    const t = String(s || '').trim().replace(/\s*sur\s*20\s*$/i, '')
      .replace(/\s*(°\s*c?|degrés?|points?|pts?|buts?|boîtes?|boites?|canards?|élèves?|eleves?|enfants?|ans?|tickets?|personnes?|cm|kg|g|min|s|€|euros?)\.?\s*$/i, '');
    const x = lireNombre(t);
    return x ? x.n / x.d : null;
  };
  const proche = (a, b, tol = 1e-9) => a != null && Math.abs(a - b) <= tol;
  /* Trou numérique : toute écriture du bon nombre.
     o.pct : la réponse est un pourcentage (« 40 » ou « 40 % » pour 40 %) ;
     o.note : une note sur 20 (« 15 » ou « 15/20 ») ;
     o.arrondi : nombre non décimal (40/3) : on accepte aussi l'arrondi au centième (13,33). */
  const num = (x, msgs = {}, o = {}) => ({
    rep: o.pct ? pc(x) : fr(x),
    check: s => {
      const brut = String(s || '');
      let v = valeur(brut);
      if (v == null) return { ok: false, msg: 'Écris un nombre.' };
      if (o.pct && /%/.test(brut)) v *= 100;
      if (o.note && /\/\s*20\s*$/.test(brut)) v *= 20;
      if (proche(v, x) || (o.arrondi && proche(v, Math.round(x * 100) / 100, 1e-6))) return { ok: true };
      const k = Object.keys(msgs).find(k => proche(Number(k), v, 1e-6));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Fréquence : 0,4 = 2/5 = 12/30 = 40 % ; o.forme : 'fraction', 'decimal' ou 'pourcent' impose l'écriture */
  const freq = (k, n, o = {}) => ({
    rep: o.forme === 'pourcent' ? pc(100 * k / n) : o.forme === 'decimal' ? fr(k / n) : (() => { const [a, b] = reduce(k, n); return `${a}/${b}`; })(),
    check: s => {
      const brut = String(s || '').trim();
      let v = valeur(brut);
      if (v == null) return { ok: false, msg: 'Écris un nombre.' };
      if (o.forme === 'pourcent' && !/%/.test(brut)) v /= 100;
      if (!proche(v, k / n)) {
        if (proche(v, k) || proche(v, n)) return { ok: false, msg: 'Une fréquence se calcule : effectif ÷ effectif total.' };
        if (v > 1) return { ok: false, msg: o.forme === 'pourcent' ? '' : 'Une fréquence est toujours comprise entre 0 et 1 (ou entre 0 % et 100 %).' };
        return { ok: false, msg: '' };
      }
      if (o.forme === 'fraction' && !/\//.test(brut)) return { ok: false, msg: 'C’est la bonne valeur, mais on demande une fraction.' };
      if (o.forme === 'decimal' && /[/%]/.test(brut)) return { ok: false, msg: 'C’est la bonne valeur, mais on demande l’écriture décimale.' };
      return { ok: true };
    }
  });
  const mot = (...a) => MJ.Dec.mot(...a);
  const vraiFaux = (...a) => MJ.Dec.vraiFaux(...a);

  /* ================= Figures ================= */
  /* Tableau d'effectifs : { titre, valeurs, effectifs, lignes: ['eff', 'ecc', 'freq'], trous: { 'eff:2': '{0}' … }, total } */
  function tableau(o) {
    const L = o.lignes || ['eff'], v = o.valeurs, e = o.effectifs, E = ecc(e), N = somme(e), trou = o.trous || {};
    const cell = (cle, txt) => `<td>${trou[cle] != null ? trou[cle] : txt}</td>`;
    const tot = o.total ? `<td class="st-tot">${o.total === true ? '' : o.total}</td>` : '';
    let s = `<table class="st-tab"><tr><th>${o.titre || 'Valeur'}</th>${v.map((x, i) => cell('val:' + i, fr(x))).join('')}${o.total ? '<th>Total</th>' : ''}</tr>`;
    if (L.includes('eff')) s += `<tr><th>${o.nomEff || 'Effectif'}</th>${e.map((x, i) => cell('eff:' + i, x)).join('')}${o.total ? `<td class="st-tot">${trou['eff:tot'] != null ? trou['eff:tot'] : N}</td>` : ''}</tr>`;
    if (L.includes('ecc')) s += `<tr><th>ECC (rang)</th>${E.map((x, i) => cell('ecc:' + i, x)).join('')}${tot}</tr>`;
    if (L.includes('freq')) s += `<tr><th>Fréquence</th>${e.map((x, i) => cell('freq:' + i, fr(x / N))).join('')}${o.total ? `<td class="st-tot">${trou['freq:tot'] != null ? trou['freq:tot'] : 1}</td>` : ''}</tr>`;
    return s + '</table>';
  }

  /* Boîte à moustaches sur un axe gradué.
     boite({ min, q1, me, q3, max }, { de, a, pas, grand, noms: true, valeurs: false, cliquable, largeur, sans: ['q3'] }) */
  function boite(r, o = {}) {
    const de = o.de, a = o.a, pas = o.pas || 1, grand = o.grand || 5, W = o.largeur || 640, g = 26, L = W - 2 * g;
    const X = v => g + (v - de) / (a - de) * L, yA = 120, yB = 62, hB = 26;
    let s = `<svg class="st-boite" viewBox="0 0 ${W} 160" role="img" aria-label="Boîte à moustaches">`;
    s += `<line x1="${g - 12}" y1="${yA}" x2="${W - 4}" y2="${yA}" stroke="currentColor" stroke-width="2.5"/><path d="M${W - 4} ${yA} l-10 -5 v10 z" fill="currentColor"/>`;
    for (let v = de; v <= a + 1e-9; v += pas) {
      const k = Math.round((v - de) / pas), fort = Math.abs(v / grand - Math.round(v / grand)) < 1e-9;
      s += `<line x1="${X(v)}" y1="${yA - (fort ? 8 : 5)}" x2="${X(v)}" y2="${yA + (fort ? 8 : 5)}" stroke="currentColor" stroke-width="${fort ? 2.5 : 1.5}"/>`;
      if (fort) s += `<text x="${X(v)}" y="${yA + 28}" text-anchor="middle" class="st-lab">${fr(v)}</text>`;
      if (o.cliquable) s += `<rect class="st-cible" data-v="${v}" x="${X(v) - L / ((a - de) / pas) / 2}" y="20" width="${L / ((a - de) / pas)}" height="${yA - 6}" fill="transparent"/>`;
      void k;
    }
    const sans = o.sans || [], vu = c => r[c] != null && !sans.includes(c);
    const bleu = '#2b6cb0', rouge = '#d62f4b';
    if (vu('min') && vu('q1')) s += `<line x1="${X(r.min)}" y1="${yB}" x2="${X(r.q1)}" y2="${yB}" stroke="${bleu}" stroke-width="3"/>`;
    if (vu('q3') && vu('max')) s += `<line x1="${X(r.q3)}" y1="${yB}" x2="${X(r.max)}" y2="${yB}" stroke="${bleu}" stroke-width="3"/>`;
    if (vu('q1') && vu('q3')) s += `<rect x="${X(r.q1)}" y="${yB - hB}" width="${X(r.q3) - X(r.q1)}" height="${2 * hB}" fill="#cfe8ff" stroke="${bleu}" stroke-width="3" class="st-boite-r"/>`;
    ['min', 'max'].forEach(c => { if (vu(c)) s += `<line x1="${X(r[c])}" y1="${yB - 14}" x2="${X(r[c])}" y2="${yB + 14}" stroke="${bleu}" stroke-width="3"/>`; });
    ['q1', 'q3'].forEach(c => { if (vu(c) && !vu('q1') !== !vu('q3')) s += `<line x1="${X(r[c])}" y1="${yB - hB}" x2="${X(r[c])}" y2="${yB + hB}" stroke="${bleu}" stroke-width="3"/>`; });
    if (vu('me')) s += `<line x1="${X(r.me)}" y1="${yB - hB}" x2="${X(r.me)}" y2="${yB + hB}" stroke="${rouge}" stroke-width="4"/>`;
    const NOM = { min: 'min', q1: 'Q₁', me: 'Me', q3: 'Q₃', max: 'max' };
    if (o.noms) ['min', 'q1', 'me', 'q3', 'max'].forEach(c => { if (vu(c)) s += `<text x="${X(r[c])}" y="${yB - hB - 8}" text-anchor="middle" class="st-nom-ind" fill="${c === 'me' ? rouge : bleu}">${NOM[c]}${o.valeurs ? ' = ' + fr(r[c]) : ''}</text>`; });
    (o.marques || []).forEach(m => { s += `<path d="M${X(m.v) - 6} ${yA - 6} l12 12 M${X(m.v) - 6} ${yA + 6} l12 -12" stroke="${m.couleur || rouge}" stroke-width="3" stroke-linecap="round"/>`; });
    return s + '</svg>';
  }
  /* Axe adapté à une série : de, a, pas, grand */
  const axe = s => {
    const mn = Math.min(...s), mx = Math.max(...s), e = mx - mn;
    const pas = e <= 24 ? 1 : e <= 60 ? 2 : 5, grand = pas === 1 ? 5 : pas === 2 ? 10 : 25;
    const de = Math.floor((mn - pas) / grand) * grand, a = Math.ceil((mx + pas) / grand) * grand;
    return { de: Math.max(0, de), a, pas, grand };
  };

  /* ================= Séries ================= */
  /* n entiers entre a et b (avec répétitions possibles) */
  const tirage = (n, a, b) => Array.from({ length: n }, () => rand(a, b));
  /* Série de n valeurs entre a et b dont la médiane vaut me (entier) */
  function serieMediane(n, me, a, b) {
    const k = Math.floor(n / 2);
    if (n % 2) return shuffle([...tirage(k, a, me), me, ...tirage(k, me, b)]);
    const d = rand(0, Math.min(me - a, b - me, 3)), lo = me - d, hi = me + d;
    return shuffle([...tirage(k - 1, a, lo), lo, hi, ...tirage(k - 1, hi, b)]);
  }
  /* Série d'entiers à moyenne « jolie » (entière ou ,5) */
  function serieMoyenne(n, a, b) {
    for (let t = 0; t < 200; t++) { const s = tirage(n, a, b); if (exact(moyenne(s)) && (moyenne(s) * 2) % 1 === 0) return s; }
    return tirage(n, a, b);
  }

  MJ.Stat = { croissant, somme, moyenne, mediane, rangQ1, rangQ3, q1, q3, etendue, resume, moyP, deplier, ecc, fr, pc, serie, exact, fracS, valeur, num, freq, mot, vraiFaux, tableau, boite, axe, tirage, serieMediane, serieMoyenne };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="st-bul">${t}</span>`;

  /* ---------- Glisser-déposer : les tickets rangés selon leur médiane ---------- */
  C.triCategories = [
    { id: '8', label: 'Médiane 8', hint: 'Me = 8' },
    { id: '10', label: 'Médiane 10', hint: 'Me = 10' },
    { id: '12', label: 'Médiane 12', hint: 'Me = 12' }
  ];
  C.triItems = function (count = 12) {
    const items = [];
    [8, 10, 12].forEach(me => {
      for (let k = 0; k < 4; k++) {
        const n = pick([5, 6, 7, 8]);
        let s;
        do { s = serieMediane(n, me, 2, 19); } while (Math.abs(moyenne(s) - me) < .01 && Math.random() < .7);
        const t = croissant(s), m = Math.floor(n / 2);
        const why = n % 2
          ? `${t.join(' ; ')} : ${n} valeurs, la ${m + 1}<sup>e</sup> est la médiane, ${me}.`
          : `${t.join(' ; ')} : ${n} valeurs, Me = (${t[m - 1]} + ${t[m]}) ÷ 2 = ${me}.`;
        items.push({ cat: String(me), html: `<span class="st-ticket-serie">${t.join(' ; ')}</span>`, why });
      }
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tickets rangés !', parfait: 'Aucune erreur : tour de manège gratuit !', reste: 'Tickets', unite: 'ticket',
    consigne: 'Glisse chaque ticket dans le bon guichet : chaque série est déjà rangée dans l’ordre croissant, cherche sa médiane.',
    choisir: 'Choisis maintenant un guichet.', rate: 'Pas ce guichet !', nomCible: 'Guichet'
  };

  /* ---------- Dominos : une même fréquence, plusieurs écritures ---------- */
  /* Fréquences en pourcentage entier p, avec un effectif total N pour lequel l'effectif p × N / 100 est entier */
  const TOTAUX = [20, 25, 40, 50, 30, 60, 80];
  const totalPour = p => shuffle(TOTAUX).find(N => (p * N) % 100 === 0) || 100;
  function ecrituresDom(p) {
    const N = totalPour(p), k = p * N / 100, [a, d] = reduce(p, 100);
    const w = [
      { html: `<span class="st-dom">${pc(p)}</span>` },
      { html: `<span class="st-dom">${fr(p / 100)}</span>` },
      { html: `<span class="st-dom">${frac(a, d)}</span>` },
      { html: `<span class="st-dom-txt">${k} sur ${N}</span>` }
    ];
    if (k !== a) w.push({ html: `<span class="st-dom">${frac(k, N)}</span>` });
    return shuffle(w).slice(0, 3);
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const P = shuffle([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70, 75, 80, 85, 90, 12, 8, 24, 36, 48, 4, 16]);
    const chaine = P.slice(0, nb + 2), autres = P.slice(nb + 2, nb + 2 + intrus);
    const W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(p => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(p)[0], d: ecrituresDom(cible)[0], vg: p, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est la même fréquence que la moitié qui l’attend : pourcentage, écriture décimale, fraction ou « k sur N ».',
    faux: 'Ces deux moitiés ne sont pas la même fréquence. Pense : effectif ÷ effectif total.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { // fréquence
      const N = pick([20, 25, 40, 50]), k = rand(1, N / 2) , p = 100 * k / N;
      return { q: `${k} élèves sur ${N}<br><small>fréquence en % ?</small>`, why: `${k} ÷ ${N} = ${fr(k / N)} = ${pc(p)}.`, choices: choix(pc(p), [pc(k), pc(N - k > 0 ? 100 * (N - k) / N : p + 10), pc(p / 10), pc(Math.min(99, p + 5))]) };
    },
    () => { // moyenne
      const s = serieMoyenne(pick([4, 5]), 4, 18), m = moyenne(s);
      return { q: `Moyenne de<br><small>${serie(s)}</small>`, why: `(${s.join(' + ')}) ÷ ${s.length} = ${somme(s)} ÷ ${s.length} = ${fr(m)}.`, choices: choix(fr(m), [fr(mediane(s)), fr(somme(s)), fr(m + .5), fr(m - 1)].filter(x => x !== fr(m))) };
    },
    () => { // médiane impaire
      const s = serieMediane(pick([5, 7]), rand(8, 14), 2, 20), me = mediane(s);
      return { q: `Médiane de<br><small>${serie(croissant(s))}</small>`, why: `${s.length} valeurs rangées : la valeur du milieu est ${me}.`, choices: choix(fr(me), [fr(croissant(s)[Math.floor(s.length / 2) - 1]), fr(Math.round(moyenne(s))), fr(me + 1), fr(me - 2)]) };
    },
    () => { // médiane paire
      const s = serieMediane(pick([4, 6]), rand(8, 14), 2, 20), me = mediane(s), t = croissant(s), m = s.length / 2;
      return { q: `Médiane de<br><small>${serie(t)}</small>`, why: `${t.join(' ; ')} : Me = (${t[m - 1]} + ${t[m]}) ÷ 2 = ${fr(me)}.`, choices: choix(fr(me), [fr(t[m - 1]), fr(t[m]), fr((s[m - 1] + s[m]) / 2), fr(me + 1)]) };
    },
    () => { // étendue
      const s = tirage(pick([5, 6, 7]), 2, 25), e = etendue(s);
      if (!e) return QB[4]();
      return { q: `Étendue de<br><small>${serie(s)}</small>`, why: `${Math.max(...s)} − ${Math.min(...s)} = ${e}.`, choices: choix(fr(e), [fr(Math.max(...s)), fr(s[s.length - 1] - s[0] || e + 2), fr(e + 1), fr(Math.max(...s) + Math.min(...s))]) };
    },
    () => { // rang de Q1 ou Q3
      const n = rand(9, 40), q = pick([1, 3]), r = q === 1 ? rangQ1(n) : rangQ3(n);
      return { q: `${n} valeurs rangées :<br><small>rang de Q<sub>${q}</sub> ?</small>`, why: `${q === 1 ? '' : '3 × '}${n} ÷ 4 = ${fr(q * n / 4)} : on prend l’entier égal ou juste au-dessus, ${r}.`, choices: choix(String(r), [String(Math.floor(q * n / 4) || r + 1), String(r + 1), String(Math.ceil(n / 2))]) };
    },
    () => { // lire Q1, Q3 sur une série rangée
      const s = croissant(tirage(pick([8, 10, 12]), 3, 30)), q = pick([1, 3]), v = q === 1 ? q1(s) : q3(s), r = q === 1 ? rangQ1(s.length) : rangQ3(s.length);
      return { q: `<small>${serie(s)}</small><br>Q<sub>${q}</sub> = ?`, why: `${s.length} valeurs : Q<sub>${q}</sub> est la ${r}<sup>e</sup>, soit ${v}.`, choices: choix(fr(v), [fr(s[r]), fr(s[r - 2] != null ? s[r - 2] : s[r + 1]), fr(mediane(s)), fr(v + 1), fr(v - 1)]) };
    },
    () => { // problème inverse
      const k = pick([3, 4]), m = rand(10, 14), cible = m + pick([1, 2]), total = (k + 1) * cible - k * m;
      if (total > 20) return QB[7]();
      return { q: `${k} notes, moyenne ${m}.<br><small>Quelle note pour avoir ${cible} de moyenne avec une note de plus ?</small>`, why: `${k + 1} × ${cible} = ${(k + 1) * cible} points ; on en a ${k} × ${m} = ${k * m}. Il manque ${total}.`, choices: choix(String(total), [String(cible), String(cible + 1), String(2 * cible - m)]) };
    },
    () => pick([
      { q: 'Somme des fréquences ?', why: 'La somme des fréquences d’une série vaut toujours 1 (100 %).', choices: choix('1', ['0', '100', 'l’effectif total']) },
      { q: 'L’étendue est un indicateur de…', why: 'Moyenne et médiane : position. Étendue et écart interquartile : dispersion.', choices: choix('dispersion', ['position', 'fréquence']) },
      { q: 'La médiane est un indicateur de…', why: 'La médiane résume le niveau de la série : c’est un indicateur de position.', choices: choix('position', ['dispersion', 'fréquence']) },
      { q: 'Dans la boîte, entre Q<sub>1</sub> et Q<sub>3</sub> :', why: 'Environ la moitié des valeurs sont dans la boîte.', choices: choix('environ 50 %', ['25 %', '75 %', '100 %']) },
      { q: 'Q<sub>1</sub> est-il toujours une valeur de la série ?', why: 'Oui : Q₁ et Q₃ sont toujours des valeurs de la série (pas forcément la médiane).', choices: choix('oui', ['non']) },
      { q: 'Avant de chercher une médiane, il faut…', why: 'On range toujours les valeurs dans l’ordre croissant d’abord.', choices: choix('ranger les valeurs', ['calculer la moyenne', 'tout additionner']) },
      { q: 'Classe A : 11 kg (31 élèves).<br>Classe B : 5 kg (19 élèves).<br><small>Moyenne des 50 élèves ?</small>', why: '(31 × 11 + 19 × 5) ÷ 50 = 436 ÷ 50 = 8,72 kg : les classes n’ont pas le même effectif.', choices: choix('8,72 kg', ['8 kg', '16 kg', '8,5 kg']) },
      { q: '27 élèves, moyenne 12 :<br><small>somme des notes ?</small>', why: 'Somme = moyenne × effectif = 27 × 12 = 324 points.', choices: choix('324', ['39', '12', '2,25']) },
      { q: 'Fréquence de 9 sur 25 ?', why: '9 ÷ 25 = 0,36.', choices: choix('0,36', ['0,9', '0,25', '9,25']) },
      { q: 'Écart interquartile :<br><small>Q₁ = 9 et Q₃ = 15</small>', why: 'Q₃ − Q₁ = 15 − 9 = 6.', choices: choix('6', ['24', '12', '9']) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Le tir aux ballons', intro: 'Une question s’affiche en haut. Vise avec la carabine à fléchettes le ballon qui porte la bonne réponse.',
    feu: '🎈 À vos fléchettes !', perdu: 'Plus de fléchettes !', fini: 'Le stand ferme !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch07'] = C;
})(window.MJ);
