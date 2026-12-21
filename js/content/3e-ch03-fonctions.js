/* Contenu du chapitre 3 de 3e « Fonctions : image et antécédent » (univers « L’Atelier des Inventeurs »).
   Ce fichier contient :
   - MJ.Fn : écriture des nombres (−3, 1,5) et des lettres en italique (x, f), lecture des réponses tapées
     (un nombre, une liste d’antécédents « 2 et −2 », « aucun »), formules simples, tableaux de valeurs
     et courbes lisses (interpolation monotone, sans dépassement) dans un repère ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Fonctions image et antecedent.tex » (Drive, Mes cours de collège, 3e, chapitre 3) :
   I. Notion de fonction, II. Image et antécédent, III. Les trois représentations d’une fonction (tableau, courbe, formule),
   IV. Fonctions et situations concrètes. Les questions flash du même dossier ont servi pour les jeux.
   Calculs simples, à faire de tête : petits entiers, quelques nombres négatifs. */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, normTexte } = MJ.U;

  /* ================= Écriture ================= */
  /* 2.5 → « 2,5 » ; −3 → « −3 » (vrai signe moins) */
  const nb = x => {
    const r = Math.round(x * 1e6) / 1e6;
    return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ',');
  };
  /* Nombre entre parenthèses s'il est négatif : 3 × (−2) */
  const par = x => (x < 0 ? `(${nb(x)})` : nb(x));
  /* Lettre en italique mathématique (pour ne pas confondre x et ×) */
  const v = t => `<span class="in-var">${t}</span>`;
  const X = v('x');
  /* f(3), g(x), f(−2) */
  const fde = (f = 'f', a = 'x') => `${v(f)}(${a === 'x' || a === 't' ? v(a) : nb(a)})`;
  /* Texte d'une formule : « 2x − 1 » avec x en italique. termes : [[coef, 'x²'|'x'|''], …] */
  function formule(termes) {
    let s = '';
    termes.forEach(([c, l], i) => {
      if (!c) return;
      const lettre = l === 'x²' ? `${X}²` : l === 'x' ? X : '';
      const abs = Math.abs(c), coef = lettre && abs === 1 ? '' : nb(abs);
      if (!s) s = (c < 0 ? '−' : '') + coef + lettre;
      else s += (c < 0 ? ' − ' : ' + ') + coef + lettre;
      void i;
    });
    return s || '0';
  }

  /* ================= Fonctions toutes prêtes =================
     Chaque fonction : { f: x => …, txt: '2x − 1' (HTML), plain: '2x − 1', calc: x => '2 × 3 − 1 = 5' } */
  const affine = (a, b) => ({
    f: x => a * x + b, txt: formule([[a, 'x'], [b, '']]), type: 'affine', a, b,
    calc: x => `${a === 1 ? '' : a === -1 ? '−' : nb(a) + ' × '}${a === 1 || a === -1 ? par(x) : par(x)}${b ? (b < 0 ? ' − ' + nb(-b) : ' + ' + nb(b)) : ''} = ${nb(a * x + b)}`
  });
  /* f(x) = k·x² + c */
  const carre = (c, k = 1) => ({
    f: x => k * x * x + c, txt: formule([[k, 'x²'], [c, '']]), type: 'carre', c, k,
    calc: x => `${k === 1 ? '' : k === -1 ? '−' : nb(k) + ' × '}${par(x)}²${c ? (c < 0 ? ' − ' + nb(-c) : ' + ' + nb(c)) : ''} = ${nb(k * x * x + c)}`
  });
  /* f(x) = c − x² */
  const moinsCarre = c => ({
    f: x => c - x * x, txt: `${nb(c)} − ${X}²`, type: 'moinsCarre', c,
    calc: x => `${nb(c)} − ${par(x)}² = ${nb(c)} − ${nb(x * x)} = ${nb(c - x * x)}`
  });
  /* f(x) = a(x + b) */
  const facto = (a, b) => ({
    f: x => a * (x + b), txt: `${nb(a)}(${formule([[1, 'x'], [b, '']])})`, type: 'facto', a, b,
    calc: x => `${nb(a)} × (${nb(x)} ${b < 0 ? '−' : '+'} ${nb(Math.abs(b))}) = ${nb(a)} × ${par(x + b)} = ${nb(a * (x + b))}`
  });
  /* Une fonction simple au hasard, pour calculer de tête */
  function fonctionSimple(sorte) {
    const s = sorte || pick(['affine', 'affine', 'carre', 'moinsCarre', 'facto']);
    if (s === 'affine') return affine(pick([2, 3, 4, 5, -2]), pick([-5, -4, -3, -1, 1, 2, 3, 5, 6]));
    if (s === 'carre') return carre(pick([-4, -3, -1, 1, 2, 5]));
    if (s === 'moinsCarre') return moinsCarre(pick([5, 8, 10]));
    return facto(pick([2, 3]), pick([-3, -1, 1, 2, 4, 5]));
  }

  /* ================= Lecture des réponses tapées ================= */
  /* Valeur d'une saisie : −3 ; -3 ; 1,5 ; 1.5 ; 3/2 ; « x = 4 » ; « f(2) = 5 » (on garde ce qui suit le dernier =) ;
     unités ignorées (12 °C, 19 €, 18 km, 60 cm, 49 cm²). null si ce n'est pas un nombre. */
  const valeur = s => {
    let t = String(s == null ? '' : s).trim().replace(/[−–—]/g, '-').replace(/^.*=/, '').trim()
      .replace(/^-\s+/, '-')
      .replace(/\s*(°\s*c?|degrés?|degres?|€|euros?|km|cm²|cm2|cm|m²|m2|m|h|heures?|s|secondes?|min|semaines?|points?|pièces?|pieces?|robots?)\.?\s*$/i, '');
    const x = lireNombre(t);
    return x ? x.n / x.d : null;
  };
  const proche = (a, b) => a != null && Math.abs(a - b) < 1e-6;
  /* Trou numérique : { rep, check } ; msgs : { valeur fausse fréquente: message } */
  const num = (x, msgs = {}) => ({
    rep: nb(x),
    check: s => {
      const y = valeur(s);
      if (y == null) return { ok: false, msg: 'Écris un nombre (par exemple −3 ou 1,5).' };
      if (proche(y, x)) return { ok: true };
      const k = Object.keys(msgs).find(k => proche(Number(k), y));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Liste de nombres tapée : « 2 et −2 », « −2 ; 2 », « 2 ou -2 », « aucun » (liste vide). null si illisible. */
  const AUCUN = /^(aucun|aucune|pas d.*|il n y en a pas|rien|ensemble vide|vide|0 antecedent|zero antecedent|∅)$/;
  function lireListe(s) {
    const n = normTexte(String(s || '').replace(/∅/g, ' aucun '));
    if (AUCUN.test(n) || n === 'aucun antecedent' || n === 'pas d antecedent') return [];
    const t = String(s || '').replace(/[−–—]/g, '-').replace(/-\s+/g, '-').replace(/\b(x|antécédents?|antecedents?)\s*=?/gi, ' ');
    const morceaux = t.split(/\s*(?:;|\bet\b|\bou\b|\s)\s*/i).map(m => m.trim()).filter(Boolean);
    if (!morceaux.length) return null;
    const vals = morceaux.map(m => valeur(m));
    return vals.some(x => x == null) ? null : vals;
  }
  /* Trou « liste d'antécédents » : l'ordre ne compte pas, « aucun » pour une liste vide */
  const liste = (attendus, msgs = {}) => ({
    rep: attendus.length ? attendus.slice().sort((a, b) => a - b).map(nb).join(' et ') : 'aucun',
    check: s => {
      const L = lireListe(s);
      if (L == null) return { ok: false, msg: 'Écris les nombres séparés par « et » ou « ; » (par exemple 2 et −2), ou « aucun ».' };
      const u = [...new Set(L.map(x => Math.round(x * 1e6) / 1e6))];
      const bons = attendus.every(a => u.some(x => proche(x, a))) && u.every(x => attendus.some(a => proche(x, a)));
      if (bons) return { ok: true };
      if (!attendus.length) return { ok: false, msg: msgs.aucun || 'Ce nombre n’a aucun antécédent : écris « aucun ».' };
      if (u.length && u.every(x => attendus.some(a => proche(x, a)))) return { ok: false, msg: msgs.manque || 'Il manque un antécédent : cherche-les tous !' };
      return { ok: false, msg: msgs.faux || '' };
    }
  });
  const mot = (...a) => MJ.Dec.mot(...a);
  const vraiFaux = (...a) => MJ.Dec.vraiFaux(...a);
  /* Formule tapée (g(x) = 2x + 10, 2(x+5), 2*x+10…) : toutes les écritures égales sont acceptées */
  const exprF = (attendu, o = {}) => {
    const base = MJ.Lit.expr(attendu, o);
    return { rep: o.rep || base.rep, check: s => base.check(String(s || '').replace(/^\s*[a-z]\s*\(\s*[a-z]\s*\)\s*=\s*/i, '').replace(/^\s*[a-z]\s*:\s*[a-z]\s*(↦|⟼|->|→)\s*/i, '')) };
  };

  /* ================= Tableau de valeurs ================= */
  /* tableau(xs, ys, { nom: 'g', var: 'x', trous: { 'x:2': '{0}', 'y:3': '{1}' }, classe }) */
  function tableau(xs, ys, o = {}) {
    const nom = o.nom || 'f', vr = o.var || 'x', tr = o.trous || {};
    const cel = (k, t) => `<td${o.cliquable ? ` data-k="${k}"` : ''}>${tr[k] != null ? tr[k] : t}</td>`;
    const tete1 = o.tete1 || v(vr), tete2 = o.tete2 || fde(nom, vr);
    return `<table class="in-tab ${o.classe || ''}"><tr><th>${tete1}</th>${xs.map((x, i) => cel('x:' + i, nb(x))).join('')}</tr>` +
      `<tr><th>${tete2}</th>${ys.map((y, i) => cel('y:' + i, nb(y))).join('')}</tr></table>`;
  }

  /* ================= Courbes ================= */
  /* Tangentes de Fritsch-Carlson : la courbe passe par les points sans jamais dépasser (pas de bosse cachée).
     Entre deux points, elle va de l'un à l'autre de façon monotone ; un sommet du tableau reste un sommet de la courbe. */
  function tangentes(P) {
    const n = P.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
    for (let i = 0; i < n; i++) {
      if (i === 0) m.push(d[0]);
      else if (i === n - 1) m.push(d[n - 2]);
      else m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
    }
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
    }
    return m;
  }
  /* Chemin SVG lisse dans le repère R passant par les points P = [[x, y], …] (x croissants) */
  function cheminCourbe(R, P) {
    const m = tangentes(P);
    let s = `M${R.X(P[0][0])} ${R.Y(P[0][1])}`;
    for (let i = 0; i < P.length - 1; i++) {
      const [x0, y0] = P[i], [x1, y1] = P[i + 1], hh = x1 - x0;
      s += ` C${R.X(x0 + hh / 3)} ${R.Y(y0 + m[i] * hh / 3)} ${R.X(x1 - hh / 3)} ${R.Y(y1 - m[i + 1] * hh / 3)} ${R.X(x1)} ${R.Y(y1)}`;
    }
    return s;
  }
  /* Antécédents exacts de b sur une courbe définie par ses points entiers :
     null si la droite y = b coupe la courbe entre deux points (lecture non entière) ou suit un palier. */
  function antecedentsPoints(P, b) {
    const out = [];
    for (let i = 0; i < P.length; i++) {
      if (P[i][1] === b) out.push(P[i][0]);
      if (i < P.length - 1) {
        const y0 = P[i][1], y1 = P[i + 1][1];
        if ((y0 < b && b < y1) || (y1 < b && b < y0)) return null;
        if (y0 === b && y1 === b) return null;
      }
    }
    return out;
  }
  /* Points entiers d'une courbe « en montagnes » : x de xmin à xmax, y entre ymin et ymax, pas de −2 à 2 */
  function pointsCourbe(xmin = -3, xmax = 5, ymin = -2, ymax = 5) {
    for (let essai = 0; essai < 200; essai++) {
      const P = []; let y = rand(ymin, ymax), changements = 0, sens = 0;
      for (let x = xmin; x <= xmax; x++) {
        P.push([x, y]);
        let pas = pick([-2, -1, -1, 1, 1, 2, 0]);
        if (y + pas > ymax || y + pas < ymin) pas = -pas;
        if (pas && Math.sign(pas) !== sens) { changements++; sens = Math.sign(pas); }
        y += pas;
      }
      if (changements >= 2 && changements <= 4 && new Set(P.map(p => p[1])).size >= 4) return P;
    }
    return [[-3, 1], [-2, 3], [-1, 4], [0, 3], [1, 1], [2, 0], [3, 1], [4, 3], [5, 4]];
  }
  /* Repère avec une courbe : graphe({ P, xmin, xmax, ymin, ymax, ux, nom, lectures: [{x, y}], horiz: b, classe }) */
  function graphe(o) {
    const R = MJ.Repere(Object.assign({ xmin: -4, xmax: 6, ymin: -3, ymax: 6, ux: 30, classe: 'in-graphe' }, o.rep || {}));
    let s = `<path d="${cheminCourbe(R, o.P)}" fill="none" stroke="${o.col || '#1f6f8b'}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (o.horiz != null) s += `<path d="M${R.X(R.xmin)} ${R.Y(o.horiz)} H${R.X(R.xmax)}" stroke="#2f9a5a" stroke-width="2" stroke-dasharray="6 4"/>`;
    (o.lectures || []).forEach(p => { s += R.lecture(p.x, p.y, p.col || '#d64933') + R.point(p.x, p.y, { col: p.col || '#d64933' }); });
    if (o.nom) { const [xn, yn] = o.P[o.P.length - 1]; s += `<text x="${R.X(xn) - 6}" y="${R.Y(yn) - 10}" font-family="STIX Two Text, serif" font-style="italic" font-weight="700" font-size="17" fill="${o.col || '#1f6f8b'}" text-anchor="end" paint-order="stroke" stroke="#fff" stroke-width="4">${o.nom}</text>`; }
    s += o.extra ? o.extra(R) : '';
    return R.svg(s, o.attrs || '');
  }
  /* La courbe de température du randonneur (exemple de la leçon) */
  const TEMP = [[0, 0], [2, -2], [4, -3], [6, -2], [8, 2], [10, 6], [12, 10], [14, 12], [16, 11], [18, 7], [20, 4], [22, 2], [24, 1]];
  const grapheTemperature = (o = {}) => graphe(Object.assign({ P: TEMP, rep: { xmin: 0, xmax: 24, ymin: -4, ymax: 14, ux: 20, uy: 13, sx: 2, sy: 2, gx: 2, gy: 2, xlabel: 'heure', ylabel: '°C' } }, o));
  /* La courbe de h de la leçon : h(x) = 0,5(x − 1)² − 1 */
  const H_LECON = [-2.5, -2, -1, 0, 1, 2, 3, 4, 4.6].map(x => [x, 0.5 * (x - 1) ** 2 - 1]);

  MJ.Fn = { nb, par, v, X, fde, formule, affine, carre, moinsCarre, facto, fonctionSimple, valeur, proche, num, lireListe, liste, mot, vraiFaux, exprF, tableau, tangentes, cheminCourbe, antecedentsPoints, pointsCourbe, graphe, grapheTemperature, TEMP, H_LECON };

  /* ================= Données du chapitre ================= */
  const C = {};
  const bul = t => `<span class="in-bul">${t}</span>`;

  /* ---------- Glisser-déposer : chaque pièce va dans le casier de son résultat ---------- */
  const CIBLES = [2, 5, 9];
  C.triCategories = CIBLES.map(n => ({ id: String(n), label: nb(n), hint: `Résultat ${nb(n)}` }));
  /* Une étiquette dont le résultat vaut t, de cinq sortes différentes */
  const PIECES = [
    t => { // image par une fonction affine
      const a = pick([2, 3]), x = rand(1, 3), b = t - a * x, F = affine(a, b);
      return { html: `${fde('f', x)}<br><small>${fde('f')} = ${F.txt}</small>`, why: `${fde('f', x)} = ${F.calc(x)}.` };
    },
    t => { // image par x² + c (avec un nombre négatif)
      const x = pick([-3, -2, -1, 2, 3]), c = t - x * x, F = carre(c);
      return { html: `${fde('g', x)}<br><small>${fde('g')} = ${F.txt}</small>`, why: `${fde('g', x)} = ${F.calc(x)}.` };
    },
    t => { // antécédent par x + c
      const c = pick([2, 3, 4, 6, -1]), F = affine(1, c);
      return { html: `l’antécédent de ${nb(t + c)}<br><small>par ${X} ⟼ ${F.txt}</small>`, why: `${nb(t)} + ${c < 0 ? '(' + nb(c) + ')' : nb(c)} = ${nb(t + c)} : ${nb(t)} est l’antécédent de ${nb(t + c)}.` };
    },
    t => { // antécédent par 2x
      const k = pick([2, 3]);
      return { html: `l’antécédent de ${nb(k * t)}<br><small>par ${X} ⟼ ${k}${X}</small>`, why: `${k} × ${nb(t)} = ${nb(k * t)}.` };
    },
    t => { // programme de calcul
      const a = pick([2, 3]), x = rand(1, 3), b = t - a * x;
      if (b <= 0) return { html: `On part de ${nb(t + 2)}, on enlève 2`, why: `${nb(t + 2)} − 2 = ${nb(t)}.` };
      return { html: `On part de ${x}, on multiplie par ${a}, puis on ajoute ${b}`, why: `${x} × ${a} + ${b} = ${nb(t)}.` };
    },
    t => { // point sur la courbe
      const x = pick([-2, -1, 1, 3, 4]);
      return { html: `A(${nb(x)} ; ${nb(t)}) est sur la courbe de ${v('f')} :<br>${fde('f', x)} = ?`, why: `Le point A(${nb(x)} ; ${nb(t)}) est sur la courbe, donc ${fde('f', x)} = ${nb(t)} (on lit l’ordonnée).` };
    }
  ];
  C.triItems = function (count = 12) {
    const items = [];
    CIBLES.forEach(t => shuffle(PIECES).slice(0, 4).forEach(g => { const p = g(t); items.push({ cat: String(t), html: `<span class="in-piece">${p.html}</span>`, why: p.why }); }));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Pièces rangées !', parfait: 'Aucune erreur : l’atelier est impeccable !', reste: 'Pièces', unite: 'pièce',
    consigne: 'Calcule le résultat de chaque pièce (une image, un antécédent…) et glisse-la dans le casier qui porte ce nombre.',
    choisir: 'Choisis maintenant un casier.', rate: 'Pas ce casier !', nomCible: 'Casier'
  };

  /* ---------- Dominos : une même information, plusieurs écritures ---------- */
  /* Relation f(a) = b écrite de 5 façons */
  const ECRITURES = [
    (a, b) => `<span class="in-dom">${fde('f', a)} = ${nb(b)}</span>`,
    (a, b) => `<span class="in-dom-txt">l’image de ${nb(a)} est ${nb(b)}</span>`,
    (a, b) => `<span class="in-dom-txt">${nb(a)} est un antécédent de ${nb(b)}</span>`,
    (a, b) => `<span class="in-dom">${nb(a)} ⟼ ${nb(b)}</span>`,
    (a, b) => `<span class="in-dom-txt">le point (${nb(a)} ; ${nb(b)}) est sur la courbe</span>`
  ];
  const ecr = (a, b) => shuffle(ECRITURES).slice(0, 3).map(w => ({ html: w(a, b) }));
  C.dominos = function (nb_ = 8, intrus = 2) {
    const paires = [], cle = (a, b) => `${a}|${b}`, vus = new Set();
    while (paires.length < nb_ + 2) {
      const a = rand(-4, 8), b = rand(-4, 9);
      if (a === b || vus.has(cle(a, b)) || vus.has(cle(b, a)) || paires.some(p => p[0] === a)) continue;   // f est une fonction : une seule image par nombre
      vus.add(cle(a, b)); paires.push([a, b]);
    }
    const W = paires.map(([a, b]) => ecr(a, b)), dominos = [];
    for (let i = 0; i <= nb_; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: cle(...paires[i]), vd: cle(...paires[i + 1]) });
    /* Intrus : les rôles inversés (b ⟼ a au lieu de a ⟼ b) */
    const pieges = shuffle(paires.slice(2)).slice(0, intrus).map(([a, b]) => {
      const cible = pick(paires.slice(2));
      return { g: ecr(b, a)[0], d: ecr(...cible)[0], vg: cle(b, a), vd: cle(...cible), intrus: true };
    });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_ };
  };
  C.dominosTextes = {
    consigne: `Accroche au bout le domino dont la moitié gauche dit la même chose que la moitié qui l’attend : f(3) = 7, « l’image de 3 est 7 », « 3 est un antécédent de 7 », 3 ⟼ 7 ou « le point (3 ; 7) est sur la courbe ».`,
    faux: 'Ces deux moitiés ne disent pas la même chose. Attention : l’image se lit à l’arrivée, l’antécédent au départ.'
  };

  /* ---------- Bulles (questions de tout le chapitre, à faire de tête) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bul(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: bul(f), good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { // image par une fonction affine
      const F = affine(pick([2, 3, 4, 5]), pick([-3, -1, 1, 2, 5])), x = rand(-2, 4), y = F.f(x);
      return { q: `${fde('f')} = ${F.txt}<br><small>${fde('f', x)} = ?</small>`, why: `${fde('f', x)} = ${F.calc(x)}.`, choices: choix(nb(y), [nb(y + 1), nb(F.a + x + F.b), nb(-y), nb(F.a * x - F.b), nb(y - 2)]) };
    },
    () => { // image par x² + c avec un nombre négatif
      const F = carre(pick([-4, -3, -1, 1, 2])), x = pick([-3, -2, -1]), y = F.f(x);
      return { q: `${fde('g')} = ${F.txt}<br><small>${fde('g', x)} = ?</small>`, why: `${fde('g', x)} = ${F.calc(x)} : un carré n’est jamais négatif.`, choices: choix(nb(y), [nb(-x * x + F.c), nb(2 * x + F.c), nb(y + 1), nb(x + F.c)]) };
    },
    () => { // antécédent par x + c
      const c = pick([3, 4, 5, 7]), a = rand(-2, 6);
      return { q: `${fde('f')} = ${X} + ${c}<br><small>antécédent de ${nb(a + c)} ?</small>`, why: `${nb(a)} + ${c} = ${nb(a + c)}.`, choices: choix(nb(a), [nb(a + 2 * c), nb(a + c), nb(a + 1), nb(-a)]) };
    },
    () => { // antécédents de n² par x²
      const a = pick([2, 3, 4, 5, 6]);
      return { q: `${fde('f')} = ${X}²<br><small>antécédents de ${a * a} ?</small>`, why: `${a}² = ${a * a} et (−${a})² = ${a * a} : deux antécédents.`, choices: choix(`${a} et −${a}`, [`${a} seulement`, `${a * a * a * a}`, `${a * a / 2}`, 'aucun']) };
    },
    () => pick([ // vocabulaire
      { q: `${fde('f', 5)} = 3 :<br><small>3 est … de 5</small>`, why: '3 est le résultat : c’est l’image de 5.', choices: choix('l’image', ['un antécédent', 'la variable', 'la fonction']) },
      { q: `${fde('f', 5)} = 3 :<br><small>5 est … de 3</small>`, why: '5 est le nombre de départ : c’est un antécédent de 3.', choices: choix('un antécédent', ['l’image', 'la courbe', 'la formule']) },
      { q: 'Un nombre a combien d’images ?', why: 'Une fonction associe à chaque nombre une seule image.', choices: choix('une seule', ['deux', 'plusieurs', 'aucune']) },
      { q: 'Un nombre peut avoir combien d’antécédents ?', why: 'Zéro, un ou plusieurs antécédents.', choices: choix('0, 1 ou plusieurs', ['un seul', 'toujours deux', 'aucun']) },
      { q: `Les images se lisent<br><small>sur l’axe des…</small>`, why: 'On lit l’image sur l’axe des ordonnées (vertical).', choices: choix('ordonnées', ['abscisses']) },
      { q: `Les antécédents se lisent<br><small>sur l’axe des…</small>`, why: 'On lit les antécédents sur l’axe des abscisses (horizontal).', choices: choix('abscisses', ['ordonnées']) },
      { q: `A(3 ; −2) est sur la courbe de ${v('f')} :`, why: 'Point (abscisse ; ordonnée) = (x ; f(x)).', choices: choix(`${fde('f', 3)} = −2`, [`${fde('f', -2)} = 3`, `${fde('f', 3)} = 3`, `${fde('f', 0)} = −2`]) },
      { q: `${fde('f')} = ${X}²<br><small>antécédent de −4 ?</small>`, why: 'Un carré est toujours positif : −4 n’a aucun antécédent.', choices: choix('aucun', ['−2', '2', '16']) },
      { q: `${v('f')} : ${X} ⟼ 3${X} − 1<br><small>comment s’appelle ${X} ?</small>`, why: 'x est la variable.', choices: choix('la variable', ['l’image', 'la courbe']) }
    ]),
    () => { // tableau de valeurs
      const xs = [-1, 0, 2, 3], ys = xs.map(() => rand(-3, 6)), i = rand(0, 3);
      return { q: `<small>${tableau(xs, ys, { classe: 'in-tab-mini' })}</small>${fde('f', xs[i])} = ?`, why: `On part de ${nb(xs[i])} sur la 1<sup>re</sup> ligne et on lit dessous : ${nb(ys[i])}.`, choices: choix(nb(ys[i]), ys.filter((_, k) => k !== i).map(nb).concat([nb(xs[i]), nb(ys[i] + 1)])) };
    },
    () => { // programme de calcul
      const a = pick([2, 3, 4]), b = pick([1, 3, 5]), x = rand(-2, 5);
      return { q: `Ajouter ${b}, puis multiplier par ${a}<br><small>en partant de ${nb(x)} ?</small>`, why: `(${nb(x)} + ${b}) × ${a} = ${nb((x + b) * a)}.`, choices: choix(nb((x + b) * a), [nb(x * a + b), nb(x + b + a), nb((x + b) * a + 1), nb(x * b + a)]) };
    },
    () => { // situation concrète
      const pc = pick([2, 3, 4]), k = pick([2, 3]), d = rand(3, 10);
      return { q: `Taxi : ${pc} € + ${k} € par km<br><small>prix pour ${d} km ?</small>`, why: `${fde('p', d)} = ${pc} + ${k} × ${d} = ${pc + k * d} €.`, choices: choix(`${pc + k * d} €`, [`${(pc + k) * d} €`, `${pc + d} €`, `${k * d} €`, `${pc * d + k} €`]) };
    },
    () => { // aire du carré
      const c = rand(3, 9);
      return { q: `${fde('A')} = ${X}² (aire du carré)<br><small>${fde('A', c)} = ?</small>`, why: `${c}² = ${c * c} cm².`, choices: choix(`${c * c}`, [`${2 * c}`, `${4 * c}`, `${c * c + c}`]) };
    }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de vapeur', intro: 'Une question s’affiche en haut. Avec le pistolet à rivets, touche la bulle de vapeur qui porte la bonne réponse avant qu’elle s’échappe par la cheminée.',
    feu: '⚙️ Pression maximale !', perdu: 'Plus de rivets !', fini: 'La machine s’arrête !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch03'] = C;
})(window.MJ);
