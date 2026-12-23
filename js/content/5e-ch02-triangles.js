/* Contenu du chapitre 2 de 5e « Utiliser les triangles » (univers « La Ruche des triangles »).
   Ce fichier contient :
   - MJ.Tri : triangles à l'échelle (à partir des angles ou des côtés), figures en SVG avec lettres, angles, longueurs et codages,
     droites remarquables (médiatrice, hauteur, médiane), tirages de longueurs (constructible, aplati, impossible),
     lecture des réponses tapées (12 = 12 cm² ; AB = BA = [AB]) ;
   - le jeu de tri (constructible, aplati, impossible), les dominos et les questions du jeu de bulles.
   Chaque question montre sa figure, avec les lettres, les mesures utiles et l'unité (règle de David).
   Source : la leçon de David « [cours]Utiliser les triangles.tex », ses questions flash et son interrogation (Drive, 5e, chapitre 2). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { fmt, v, ang, dessin, lireN, ROUGE, BLEU, VERT, INK } = MJ.Angl;
  const RAD = Math.PI / 180, MIEL = '#ffe08a';

  /* ================= Calculs sur les points (y vers le haut) ================= */
  const moins = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const milieu = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const dir = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / RAD;
  const sur = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const pied = (c, a, b) => { const d = moins(b, a), e = moins(c, a); return sur(a, b, (d[0] * e[0] + d[1] * e[1]) / (d[0] ** 2 + d[1] ** 2)); };
  const tourner = (P, r) => P.map(([x, y]) => [x * Math.cos(r * RAD) - y * Math.sin(r * RAD), x * Math.sin(r * RAD) + y * Math.cos(r * RAD)]);
  /* le triangle est ramené à la taille L (plus grand côté), puis tourné */
  const cadrer = (P, L, rot) => { const k = L / Math.max(dist(P[0], P[1]), dist(P[1], P[2]), dist(P[2], P[0])); return tourner(P.map(p => [p[0] * k, p[1] * k]), rot); };
  /* a, b : angles aux deux premiers sommets ; les sommets tournent dans le sens inverse des aiguilles d'une montre */
  function deAngles(a, b, rot = 0, L = 215) {
    const k = Math.sin(b * RAD) / Math.sin((a + b) * RAD);
    return cadrer([[0, 0], [1, 0], [k * Math.cos(a * RAD), k * Math.sin(a * RAD)]], L, rot);
  }
  function deCotes(ab, ac, bc, rot = 0, L = 215) {
    const x = (ab * ab + ac * ac - bc * bc) / (2 * ab);
    return cadrer([[0, 0], [ab, 0], [x, Math.sqrt(Math.max(0, ac * ac - x * x))]], L, rot);
  }
  /* Centre du cercle circonscrit */
  function centre([A, B, C]) {
    const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])), n = p => p[0] ** 2 + p[1] ** 2;
    return [(n(A) * (B[1] - C[1]) + n(B) * (C[1] - A[1]) + n(C) * (A[1] - B[1])) / d, (n(A) * (C[0] - B[0]) + n(B) * (A[0] - C[0]) + n(C) * (B[0] - A[0])) / d];
  }

  /* ================= Figures ================= */
  const n1 = x => Math.round(x * 10) / 10;
  /* n petits traits au milieu de [pq] : longueurs égales */
  function traits(F, p, q, n = 1, c = INK) {
    const m = milieu(p, q), a = dir(p, q) * RAD, u = [Math.cos(a), Math.sin(a)];
    for (let i = 0; i < n; i++) {
      const d = (i - (n - 1) / 2) * 6, x = m[0] + u[0] * d, y = m[1] + u[1] * d, w = 8;
      F.brut(`<line x1="${n1(x - u[1] * w)}" y1="${n1(-(y + u[0] * w))}" x2="${n1(x + u[1] * w)}" y2="${n1(-(y - u[0] * w))}" stroke="${c}" stroke-width="2.5"/>`);
    }
  }
  const poly = (F, P, c) => F.brut(`<polygon points="${P.map(p => `${n1(p[0])},${n1(-p[1])}`).join(' ')}" fill="${c}"/>`);
  const segment = (F, p, q, o = {}) => F.ligne(p, dir(p, q), o.av || 0, dist(p, q) + (o.ap || 0), o);
  const droit = (F, p, a, c = ROUGE) => F.secteur(p, a, a + 90, { droit: true, r: 22, c });

  /* fig({ pts, noms, angles: [au sommet 0, 1, 2], cotes: [01, 12, 20], ticks: [01, 12, 20], plus: (F, pts) => …, fs, classe, fond })
     hors : mesures écrites à l'extérieur, sous la base et au-dessus du sommet (petites figures posées à plat).
     un angle : texte, { txt, c }, 'droit' (codé par un carré) ou rien. */
  function fig(o) {
    const fs = o.fs || 17, F = dessin(fs), P = o.pts, G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    poly(F, P, o.fond || '#fff3c4');
    if (o.avant) o.avant(F, P);
    [0, 1, 2].forEach(i => {
      const s = P[i], a1 = dir(s, P[(i + 1) % 3]); let a2 = dir(s, P[(i + 2) % 3]); while (a2 < a1) a2 += 360;
      const m = (o.angles || [])[i];
      if (m === 'droit') F.secteur(s, a1, a2, { droit: true, r: fs * 1.3, c: ROUGE });
      else if (m) { const A = typeof m === 'object' ? m : { txt: m }; const c = A.c || (A.txt === '?' ? BLEU : ROUGE); F.secteur(s, a1, a2, { txt: o.hors ? null : A.txt, c, r: Math.min(fs * 1.6, dist(s, P[(i + 1) % 3]) * .3) }); if (o.hors) F.texte([s[0], s[1] + (i === 2 ? .8 : -.8) * fs], A.txt, c); }
    });
    [0, 1, 2].forEach(i => {
      const p = P[i], q = P[(i + 1) % 3], n = (o.ticks || [])[i], t = (o.cotes || [])[i];
      F.ligne(p, dir(p, q), 0, dist(p, q));
      if (n) traits(F, p, q, n);
      if (t) {
        const L = dist(p, q), u = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L], C = typeof t === 'object' ? t : { txt: t };
        const e = (C.loin || 0) + 7 + fs * .5 * Math.abs(u[1]) + String(C.txt).length * fs * .29 * Math.abs(u[0]), m = milieu(p, q);
        F.texte([m[0] + u[0] * e, m[1] + u[1] * e], C.txt, C.c || INK);
      }
    });
    if (o.plus) o.plus(F, P);
    if (o.noms) P.forEach((p, i) => F.point(p, o.noms[i], dir(G, p) + ((o.decale || [])[i] || 0)));
    return F.svg({ classe: 'ru-fig ' + (o.classe || ''), aria: o.aria || `Un triangle${o.noms ? ' ' + o.noms.join('') : ''}` });
  }

  const NOMS = ['ABC', 'RST', 'KLM', 'DEF', 'GHI', 'MNP'];
  const noms = () => [...pick(NOMS)];
  const pose = () => pick([0, 0, 15, -15, 180, 165]);

  /* ----- Une droite remarquable, codée ----- type : mediatrice, hauteur, mediane, ou deux pièges 'perp' et 'cevienne' (aucune des trois).
     Le côté choisi est [P0 P1], le sommet opposé P2. */
  function remarquable(type, o = {}) {
    const obtus = type === 'hauteur' && o.obtus;
    const [a, b] = obtus ? pick([[118, 34], [34, 118]]) : pick([[72, 42], [42, 72], [66, 38], [38, 66], [75, 50], [50, 75]]);
    const pts = deAngles(a, b, o.rot == null ? pose() : o.rot, obtus ? 190 : 210), N = o.noms || noms();
    const [A, B, C] = pts, M = milieu(A, B), H = pied(C, A, B), d = dir(A, B), c = o.c || ROUGE;
    const plus = F => {
      if (type === 'hauteur') {
        if (obtus) F.ligne(A, d, a > 90 ? dist(A, H) + 25 : 0, b > 90 ? dist(A, H) + 25 : 0, { w: 1.5, c: '#7a6f86' });
        segment(F, C, H, { c, w: 4, av: 18, ap: 22 }); droit(F, H, d, c);
        if (o.pied) F.point(H, o.pied, d - 125);
      } else if (type === 'mediane') {
        segment(F, C, M, { c, w: 4, av: 18, ap: 22 }); traits(F, A, M, 2); traits(F, M, B, 2);
        if (o.pied) F.point(M, o.pied, d - 125);
      } else if (type === 'mediatrice') {
        F.ligne(M, d + 90, 40, 135, { c, w: 4 }); droit(F, M, d, c); traits(F, A, M, 2); traits(F, M, B, 2);
        if (o.pied) F.point(M, o.pied, d - 125);
      } else {
        const petit = dist(A, H) < dist(H, B) ? .7 : .3, K = sur(A, B, petit), e = [Math.sin(d * RAD) * (17 + 15 * Math.abs(Math.sin(d * RAD))), -Math.cos(d * RAD) * 17];
        if (type === 'perp') { F.ligne(K, d + 90, 36, 115, { c, w: 4 }); droit(F, K, d, c); } else segment(F, C, K, { c, w: 4, av: 18, ap: 14 });
        const L = petit > .5 ? [7, 3] : [3, 7], q = p => [p[0] + e[0], p[1] + e[1]];
        F.texte(q(milieu(A, K)), `${L[0]} cm`).texte(q(milieu(K, B)), `${L[1]} cm`);
      }
    };
    return { N, pts, svg: fig({ pts, noms: o.sansNoms ? null : N, plus, decale: type === 'mediatrice' || type === 'perp' ? null : [0, 0, H[0] === M[0] ? 0 : 70], fs: o.fs, classe: o.classe, aria: 'Un triangle et une droite rouge codée' }) };
  }
  const REM = { mediatrice: 'médiatrice', hauteur: 'hauteur', mediane: 'médiane' };
  const WHY_REM = {
    mediatrice: 'Perpendiculaire au côté en son milieu : c’est une médiatrice.',
    hauteur: 'Elle passe par un sommet et elle est perpendiculaire au côté opposé : c’est une hauteur.',
    mediane: 'Elle passe par un sommet et par le milieu du côté opposé : c’est une médiane.',
    perp: 'Perpendiculaire au côté, mais ni en son milieu, ni par un sommet : aucune des trois.',
    cevienne: 'Elle passe par un sommet, mais elle n’est ni perpendiculaire au côté, ni au milieu : aucune des trois.'
  };
  const WHY_IMP = {   // « ce n'est pas une… » : ce qui manque
    mediatrice: 'La médiatrice est perpendiculaire au côté en son milieu.', hauteur: 'La hauteur passe par un sommet et est perpendiculaire au côté opposé.', mediane: 'La médiane passe par un sommet et par le milieu du côté opposé.'
  };

  /* ================= Trois longueurs : constructible, aplati ou impossible ? ================= */
  function troisCotes(type, dec = Math.random() < .3) {
    let a, b, c;
    do {
      a = rand(2, 8) + (dec ? .5 : 0); b = rand(2, 8) + (dec ? pick([0, .5]) : 0);
      c = type === 'aplati' ? a + b : type === 'impossible' ? a + b + rand(1, 4) : a + b - rand(1, 3);
    } while (c > 14 || c <= a || c <= b);
    return { a, b, c, type };
  }
  const pourquoi3 = ({ a, b, c, type }) => `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}` + { possible: ` et ${fmt(c)} < ${fmt(a + b)} : on peut construire le triangle.`, aplati: ` : c’est exactement le plus grand côté. Les trois points sont alignés, le triangle est aplati.`, impossible: ` et ${fmt(c)} > ${fmt(a + b)} : impossible, les arcs ne se coupent pas.` }[type];
  /* Trois baguettes de cire dessinées à l'échelle */
  function baguettes(L, classe = '') {
    const k = 150 / Math.max(...L), C = ['#f6b73c', '#f08c5a', '#8cc152'];
    return `<svg class="ru-bag ${classe}" viewBox="0 0 230 86" role="img" aria-label="Trois baguettes : ${L.map(x => fmt(x) + ' cm').join(', ')}">${L.map((x, i) => `<rect x="4" y="${6 + i * 28}" width="${n1(x * k)}" height="17" rx="8" fill="${C[i]}" stroke="${INK}" stroke-width="2.5"/><text x="${n1(x * k + 12)}" y="${21 + i * 28}" font-size="19" class="cf-mes" fill="${INK}">${fmt(x)} cm</text>`).join('')}</svg>`;
  }

  /* ================= Lecture des réponses tapées ================= */
  /* Trou « nombre » : 12 = 12,0 = 12 cm = 12 cm² ; une unité du mauvais genre est refusée. genre : 'L' (longueur), 'A' (aire) */
  const num = (x, genre = 'L', msgs = {}) => ({
    rep: fmt(x),
    check: s => {
      let t = String(s || '').toLowerCase().replace(/[\s\u00a0\u202f]+/g, '');
      const u = t.match(/(mm|cm|dm|km|m)(²|2|\^2)?$/);
      if (u) {
        if (!!u[2] !== (genre === 'A')) return { ok: false, msg: genre === 'A' ? 'Une aire s’exprime en cm², pas en cm.' : 'Une longueur s’exprime en cm, pas en cm².' };
        if (u[1] !== 'cm') return { ok: false, msg: 'Donne ta réponse avec l’unité de l’énoncé.' };
        t = t.slice(0, u.index);
      }
      const r = lireN(t);
      if (r == null) return { ok: false, msg: 'Écris un nombre.' };
      return Math.abs(r - x) < 1e-6 ? { ok: true } : { ok: false, msg: msgs[r] || '' };
    }
  });
  /* Trou « segment » : AB = BA = [AB] */
  const seg = (bon, msg = '') => ({
    rep: `[${bon}]`,
    check: s => { const t = String(s || '').toUpperCase().replace(/[^A-Z]/g, ''); return { ok: t === bon || t === [...bon].reverse().join(''), msg }; }
  });

  MJ.Tri = { milieu, dist, dir, sur, pied, centre, deAngles, deCotes, traits, poly, segment, droit, fig, noms, pose, remarquable, REM, WHY_REM, WHY_IMP, troisCotes, pourquoi3, baguettes, num, seg, MIEL };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : constructible, aplati ou impossible ? ---------- */
  C.triCategories = [
    { id: 'possible', label: 'constructible', hint: 'plus grand côté < somme des deux autres' },
    { id: 'aplati', label: 'aplati', hint: 'plus grand côté = somme : points alignés' },
    { id: 'impossible', label: 'impossible', hint: 'plus grand côté > somme des deux autres' }
  ];
  C.triItems = function (count = 12) {
    const items = [], vus = new Set();
    ['possible', 'aplati', 'impossible'].forEach(cat => {
      for (let i = 0; i < 4;) {
        const T = troisCotes(cat), cle = [T.a, T.b, T.c].sort().join();
        if (vus.has(cle)) continue;
        vus.add(cle); i++;
        items.push({ cat, T, why: pourquoi3(T), html: baguettes(shuffle([T.a, T.b, T.c]), 'ru-bag-tri') });
      }
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Baguettes bien rangées !', parfait: 'Aucune erreur : la reine te confie les plans de la ruche !', reste: 'Lots de baguettes', unite: 'lot',
    consigne: 'Avec ces trois baguettes, peut-on construire un triangle ? Glisse chaque lot dans le bon pot.', choisir: 'Choisis maintenant un pot.', rate: 'Pas ce pot !', nomCible: 'Pot'
  };

  /* ---------- Dominos : un même angle, plusieurs écritures ---------- */
  const dom = t => `<span class="ru-dom">${t}</span>`, domTxt = t => `<span class="ru-dom-txt">${t}</span>`;
  function figAngle(m, o = {}) {   // un triangle dont l'angle « ? » mesure m
    const g = [() => {   // quelconque
      const s = 180 - m, a = pick([30, 40, 50, 60, 70, 80, 100].filter(x => s - x >= 30 && s - x <= 110 && x !== s - x)) || s / 2 - 10, b = s - a;
      return { pts: deAngles(a, b, 0), angles: [`${a}°`, `${b}°`, '?'], why: `180 − (${a} + ${b}) = 180 − ${s} = ${m}°.` };
    }];
    if (m >= 30 && m <= 60) g.push(() => ({ pts: deAngles(90, 90 - m, 0), angles: ['droit', `${90 - m}°`, '?'], why: `Triangle rectangle : 90 − ${90 - m} = ${m}°.` }));
    if (m >= 40 && m <= 75) g.push(() => ({ pts: deAngles(m, m, 0), angles: ['?', null, `${180 - 2 * m}°`], ticks: [0, 1, 1], why: `Triangle isocèle : (180 − ${180 - 2 * m}) ÷ 2 = ${2 * m} ÷ 2 = ${m}°.` }));
    if (m >= 40 && m <= 120 && m % 2 === 0) g.push(() => ({ pts: deAngles(90 - m / 2, 90 - m / 2, 0), angles: [`${90 - m / 2}°`, null, '?'], ticks: [0, 1, 1], why: `Isocèle : 180 − 2 × ${90 - m / 2} = ${m}°.` }));
    const f = pick(g)();
    return { svg: fig({ ...f, ...o }), why: f.why };
  }
  function ecrituresDom(m) {
    const phrases = [];
    if (m < 90) phrases.push(`rectangle :<br>l’autre angle aigu<br>mesure ${90 - m}°`);
    if (m < 85) phrases.push(`angle à la base<br>d’un isocèle de<br>sommet ${180 - 2 * m}°`);
    if (m % 2 === 0) phrases.push(`sommet d’un<br>isocèle de<br>base ${90 - m / 2}°`);
    const s = 180 - m, a = pick([40, 50, 60, 70].filter(x => x < s - 15));
    phrases.push(`180° − (${a}° + ${s - a}°)`);
    if (m === 60) phrases.push('angle d’un<br>triangle<br>équilatéral');
    return [{ html: figAngle(m, { fs: 36, classe: 'cf-fig-dom', hors: true }).svg, pic: true }, ...shuffle([{ html: dom(`${m}°`) }, { html: domTxt(pick(phrases)) }])];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle([30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100, 110]).slice(0, nb + 2 + intrus);
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2), W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(m => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(m)[1], d: ecrituresDom(cible)[0], vg: m, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Calcule l’angle « ? » du triangle au bout de la chaîne, puis accroche le domino dont la moitié gauche donne le même angle.',
    faux: 'Ces deux moitiés ne donnent pas le même angle : la somme des trois angles vaut 180°.'
  };

  /* ---------- Bulles (questions de tout le chapitre, chacune avec sa figure) ---------- */
  const b = t => `<span class="ru-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const Q = (f, txt) => `<div class="cf-bul-q">${f}<span>${txt}</span></div>`;
  const deg = (bon, faux) => choix(`${bon}°`, faux.filter(x => x > 0 && x < 180 && x !== bon).map(x => `${x}°`));
  const petit = { fs: 24, classe: 'cf-fig-bul' };
  const NOMS_REM = ['médiatrice', 'hauteur', 'médiane', 'côté'];
  const qAngle = () => { const m = pick([30, 40, 45, 50, 60, 70, 75, 80, 100]), f = figAngle(m, { ...petit, hors: true }); return { q: Q(f.svg, 'Angle « ? » :'), why: f.why, choices: deg(m, [m + 10, m - 10, 180 - m, m + 20, 90 - m]) }; };
  const QB = [
    qAngle, qAngle,
    () => { const T = troisCotes(pick(['possible', 'aplati', 'impossible'])); return { q: Q(baguettes([T.a, T.b, T.c], 'cf-fig-bul'), 'Ce triangle est…'), why: pourquoi3(T), choices: choix({ possible: 'construc-<br>tible', aplati: 'aplati', impossible: 'impossible' }[T.type], ['construc-<br>tible', 'aplati', 'impossible']) }; },
    () => { const type = pick(['mediatrice', 'hauteur', 'mediane']); return { q: Q(remarquable(type, { ...petit, sansNoms: true }).svg, 'La droite rouge est une…'), why: WHY_REM[type], choices: choix(REM[type], NOMS_REM) }; },
    () => { const type = pick(['mediatrice', 'hauteur', 'mediane']); return { q: Q(remarquable(type, { ...petit, sansNoms: true }).svg, 'La droite rouge est une…'), why: WHY_REM[type], choices: choix(REM[type], NOMS_REM) }; },
    () => { const [B, h] = pick([[6, 4], [8, 5], [10, 3], [6, 3], [4, 7], [10, 6], [8, 3]]), A = B * h / 2; return { q: Q(figAire(B, h, petit), 'Aire (en cm²) ?'), why: `${B} × ${h} ÷ 2 = ${fmt(A)} cm².`, choices: choix(fmt(A), [B * h, B + h, A + 2, A + 5].map(fmt)) }; },
    () => { const A = pick([12, 20, 24, 30, 40, 50]); return { q: Q(figMediane(petit), `Aire du triangle : ${A} cm².<br>Aire de la part verte ?`), why: `La médiane partage le triangle en deux parts de même aire : ${A} ÷ 2 = ${A / 2} cm².`, choices: choix(`${A / 2} cm²`, [`${A} cm²`, `${A * 2} cm²`, `${A / 2 + 5} cm²`, `${A / 2 - 2} cm²`]) }; },
    () => { const c = pick([6, 8, 10, 12, 14]); return { q: Q(figCirconscrit({ ...petit, rect: true, cotes: `${c} cm` }), 'Rayon du cercle<br>circonscrit ?'), why: `Triangle rectangle : le centre est le milieu de l’hypoténuse. ${c} ÷ 2 = ${c / 2} cm.`, choices: choix(`${c / 2} cm`, [`${c} cm`, `${c * 2} cm`, `${c / 2 + 1} cm`]) }; }
  ];

  /* Triangle avec sa base, sa hauteur (en rouge) et, en option, un côté oblique piège */
  function figAire(B, h, o = {}) {
    const x = B * pick([.3, .35, .62]), k = 190 / Math.max(B, h * 1.1), pts = [[0, 0], [B * k, 0], [x * k, h * k]], N = o.noms;
    return fig({ pts, cotes: [{ txt: `${fmt(B)} cm`, loin: o.pied ? (o.fs || 17) * 1.15 : 0 }, o.piege ? `${fmt(o.piege)} cm` : null, null], ...o, plus: F => {
      const H = [x * k, 0]; segment(F, pts[2], H, { c: ROUGE, w: 4 }); droit(F, H, 0);
      F.texte([H[0] + (o.fs || 17) * 1.75, h * k * .4], `${fmt(h)} cm`, ROUGE);
      if (o.pied) F.point(H, o.pied, 235);
    }, noms: N, aria: `Un triangle de base ${fmt(B)} cm et de hauteur ${fmt(h)} cm` });
  }
  /* Une médiane et les deux parts colorées */
  function figMediane(o = {}) {
    const pts = deAngles(70, 42, 0), M = milieu(pts[0], pts[1]);
    return fig({ pts, ...o, avant: F => { poly(F, [pts[0], M, pts[2]], '#ffd54f'); poly(F, [M, pts[1], pts[2]], '#9ccc65'); }, plus: F => {
      segment(F, pts[2], M, { c: BLEU, w: 4 }); traits(F, pts[0], M, 2); traits(F, M, pts[1], 2);
      if (o.pied) F.point(M, o.pied, 270);
    }, aria: 'Un triangle partagé en deux par une médiane' });
  }
  /* Le cercle circonscrit ; rect : triangle rectangle (hypoténuse en bas) ; rayons : textes sur [OA], [OB], [OC] ; droites : médiatrices */
  function figCirconscrit(o = {}) {
    const pts = o.rect ? deAngles(58, 32, 0, 190) : deAngles(64, 50, 0, 185), O = centre(pts), r = dist(O, pts[0]), N = o.noms;
    return fig({ pts, ...o, cotes: o.rect && o.cotes ? [o.cotes, null, null] : null, angles: o.rect ? [null, null, 'droit'] : null, avant: F => F.brut(`<circle cx="${n1(O[0])}" cy="${n1(-O[1])}" r="${n1(r)}" fill="none" stroke="${ROUGE}" stroke-width="3"/>`, O[0] - r, -O[1] - r, O[0] + r, -O[1] + r), plus: F => {
      if (o.droites) [0, 1, 2].slice(0, o.droites).forEach(i => { const p = pts[i], q = pts[(i + 1) % 3], M = milieu(p, q), d = dir(p, q); F.ligne(M, d + 90, 28, dist(M, O) + 30, { c: BLEU, w: 2.5 }); droit(F, M, d, BLEU); traits(F, p, M, i + 1); traits(F, M, q, i + 1); });
      (o.rayons || []).forEach((t, i) => { if (t == null) return; segment(F, O, pts[i], { c: VERT, w: 3 }); if (t) { const m = milieu(O, pts[i]), a = (dir(O, pts[i]) + 90) * RAD; F.texte([m[0] + Math.cos(a) * 20, m[1] + Math.sin(a) * 14], t, VERT); } });
      if (o.O !== false) F.point(O, o.O || 'O', o.rect ? 90 : 330);
    }, noms: N, aria: 'Un triangle et son cercle circonscrit' });
  }
  Object.assign(MJ.Tri, { figAngle, figAire, figMediane, figCirconscrit });

  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les gouttes de miel', intro: 'Des bulles de miel montent de la ruche ! Regarde la figure en haut, puis envoie l’abeille sur la bulle qui porte la bonne réponse.',
    feu: '🐝 Bzzz, c’est parti !', perdu: 'La ruche est à court de miel !', fini: 'La récolte est finie !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch02'] = C;
})(window.MJ);
