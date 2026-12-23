/* Contenu du chapitre 5 de 5e « Utiliser une symétrie » (univers « Le Jardin des reflets »).
   Ce fichier contient :
   - MJ.Sym : symétrique d'un point par rapport à un point ou à un axe, figures sur quadrillage en SVG (plan),
     triangle et son symétrique avec leurs mesures (paire), segment coupé en son milieu (milieu),
     lettres, mots et figures avec leurs axes et leur centre de symétrie (FIGURES, mot),
     lecture des réponses tapées (7 = 7 cm ; A' = A’ = A′ ; [AB] = AB = BA) ;
   - le jeu de tri (axe, centre, les deux, aucun), les dominos et les questions du jeu de bulles.
   Chaque question montre sa figure, avec les lettres, les mesures utiles et l'unité (règle de David).
   Source : la leçon de David « [cours]Utiliser une symetrie.tex », ses exercices, ses questions flash et son interrogation (Drive, 5e, chapitre 5). */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fmt, lireN } = MJ.Angl;
  const RAD = Math.PI / 180;
  const INK = '#1f3a3d', ROUGE = '#c92a2a', BLEU = '#1864ab', VERT = '#2b8a3e', VIOLET = '#6741d9';
  const n1 = x => Math.round(x * 10) / 10;

  /* ================= Symétriques (coordonnées en carreaux, y vers le haut) ================= */
  /* s = { type: 'centre', O: [x, y] } | { type: 'vert', x } (axe vertical) | { type: 'horiz', y } | { type: 'diag', O } (axe qui monte à 45° et passe par O) */
  const sym = (p, s) => s.type === 'centre' ? [2 * s.O[0] - p[0], 2 * s.O[1] - p[1]]
    : s.type === 'vert' ? [2 * s.x - p[0], p[1]]
      : s.type === 'horiz' ? [p[0], 2 * s.y - p[1]]
        : [s.O[0] + p[1] - s.O[1], s.O[1] + p[0] - s.O[0]];
  const memePoint = (p, q) => Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
  /* « 3 à droite et 1 en haut » */
  const depl = (dx, dy) => [dx && `${fmt(Math.abs(dx))} à ${dx > 0 ? 'droite' : 'gauche'}`, dy && `${fmt(Math.abs(dy))} en ${dy > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(' et ');

  /* ================= Figures =================
     const G = plan(l, h, { K: pixels par carreau, M: marge, grille, fs }) ;
     G.seg(p, q, { c, w, dash }), G.poly(P, { c, fill, noms, prime }), G.point(p, nom, { c, a }), G.croix(O, nom), G.axe(s), G.fleche(p, q, { c }),
     G.cercle(p, r, { c }), G.texte(p, t, c), G.traits(p, q, n), G.droit(p, a), G.angle(s, p, q, { txt, c }), G.img(href, p, taille), G.brut(svg) ;
     G.svg({ classe, aria }). a : direction du nom du point, en degrés. */
  function plan(l, h, o = {}) {
    const K = o.K || 30, M = o.M == null ? 24 : o.M, fs = o.fs || 19;
    const X = x => n1(M + x * K), Y = y => n1(M + (h - y) * K), fond = [], bas = [], haut = [];
    if (o.grille !== false) {
      let d = '';
      for (let i = 0; i <= l; i++) d += `M${X(i)} ${Y(0)} V${Y(h)} `;
      for (let j = 0; j <= h; j++) d += `M${X(0)} ${Y(j)} H${X(l)} `;
      fond.push(`<path d="${d}" stroke="${o.trait || '#a9c9c4'}" stroke-width="1.3" fill="none"/>`);
    }
    const G = {
      K, X, Y,
      seg(p, q, a = {}) { bas.push(`<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" stroke="${a.c || INK}" stroke-width="${a.w || 3}" stroke-linecap="round"${a.dash ? ' stroke-dasharray="7 6"' : ''}/>`); return G; },
      poly(P, a = {}) {
        const c = a.c || BLEU, g = [0, 1].map(k => P.reduce((s, p) => s + p[k], 0) / P.length);
        bas.push(`<polygon points="${P.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="${a.fill || c + '2e'}" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`);
        if (a.noms) P.forEach((p, i) => G.texte([p[0] + (p[0] - g[0]) / Math.hypot(p[0] - g[0], p[1] - g[1]) * fs * .95 / K, p[1] + (p[1] - g[1]) / Math.hypot(p[0] - g[0], p[1] - g[1]) * fs * .85 / K], a.noms[i], c, 'cf-nom'));
        return G;
      },
      point(p, nom, a = {}) {
        const c = a.c || INK, t = (a.a == null ? 135 : a.a) * RAD, d = fs * (.95 + .22 * (String(nom || '').length - 1)) / K;
        haut.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${c}"/>`);
        if (nom) G.texte([p[0] + Math.cos(t) * d, p[1] + Math.sin(t) * d], nom, c, 'cf-nom');
        return G;
      },
      croix(p, nom = 'O', a = {}) {
        const c = a.c || ROUGE, x = X(p[0]), y = Y(p[1]);
        haut.push(`<path d="M${x - 7} ${y - 7} l14 14 M${x + 7} ${y - 7} l-14 14" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`);
        if (nom) { const t = (a.a == null ? 300 : a.a) * RAD; G.texte([p[0] + Math.cos(t) * fs * 1.1 / K, p[1] + Math.sin(t) * fs * 1.1 / K], nom, c, 'cf-nom'); }
        return G;
      },
      axe(s, a = {}) {
        const c = a.c || VIOLET, e = .45;
        const [p, q] = s.type === 'vert' ? [[s.x, -e], [s.x, h + e]] : s.type === 'horiz' ? [[-e, s.y], [l + e, s.y]] : (() => { const k0 = Math.min(s.O[0], s.O[1]), k1 = Math.min(l - s.O[0], h - s.O[1]); return [[s.O[0] - k0, s.O[1] - k0], [s.O[0] + k1, s.O[1] + k1]]; })();
        G.seg(p, q, { c, w: 4 });
        if (a.nom !== false) G.texte(s.type === 'vert' ? [s.x + fs * .95 / K, h - .1] : s.type === 'horiz' ? [l - .3, s.y + fs * .75 / K] : [q[0] - .75, q[1] - .1], '(d)', c, 'cf-nom');
        return G;
      },
      fleche(p, q, a = {}) {
        const c = a.c || VERT, t = Math.atan2(q[1] - p[1], q[0] - p[0]), x = X(q[0]), y = Y(q[1]), r = b => `${n1(x - 12 * Math.cos(t + b))} ${n1(y + 12 * Math.sin(t + b))}`;
        haut.push(`<path d="M${X(p[0])} ${Y(p[1])} L${x} ${y} M${r(.5)} L${x} ${y} L${r(-.5)}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`);
        return G;
      },
      /* le déplacement de p à q : horizontal puis vertical */
      trajet(p, q, a) { const m = [q[0], p[1]]; if (!memePoint(p, m)) G.fleche(p, m, a); if (!memePoint(m, q)) G.fleche(m, q, a); return G; },
      cercle(p, r, a = {}) { bas.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${n1(r * K)}" fill="${a.fill || (a.c || BLEU) + '2e'}" stroke="${a.c || BLEU}" stroke-width="3.5"/>`); return G; },
      texte(p, t, c = INK, cls = 'cf-mes') { haut.push(`<text x="${X(p[0])}" y="${n1(Y(p[1]) + fs * .35)}" text-anchor="middle" font-size="${fs}" fill="${c}" class="${cls} jk-t">${t}</text>`); return G; },
      traits(p, q, n = 2, c = INK) {
        const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], t = Math.atan2(q[1] - p[1], q[0] - p[0]), u = [Math.cos(t), -Math.sin(t)];
        for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 7, x = X(m[0]) + u[0] * d, y = Y(m[1]) + u[1] * d; haut.push(`<line x1="${n1(x + u[1] * 8)}" y1="${n1(y - u[0] * 8)}" x2="${n1(x - u[1] * 8)}" y2="${n1(y + u[0] * 8)}" stroke="${c}" stroke-width="2.5"/>`); }
        return G;
      },
      droit(p, a = 0, c = VIOLET) { haut.push(`<path d="M13 0 v-13 h-13" transform="translate(${X(p[0])} ${Y(p[1])}) rotate(${-a})" fill="none" stroke="${c}" stroke-width="2.5"/>`); return G; },
      angle(s, p, q, a = {}) {
        let t1 = Math.atan2(p[1] - s[1], p[0] - s[0]), t2 = Math.atan2(q[1] - s[1], q[0] - s[0]);
        while (t2 < t1) t2 += 2 * Math.PI;
        if (t2 - t1 > Math.PI) { [t1, t2] = [t2, t1 + 2 * Math.PI]; }
        const c = a.c || ROUGE, r = fs * 1.15 / K, m = (t1 + t2) / 2, P = (k, t) => `${X(s[0] + k * Math.cos(t))} ${Y(s[1] + k * Math.sin(t))}`;
        if (a.droit) { bas.push(`<path d="M${P(r * .7, t1)} L${P(r * .99, m)} L${P(r * .7, t2)}" fill="none" stroke="${c}" stroke-width="2.5"/>`); return G; }
        bas.push(`<path d="M${P(r, t1)} A${n1(r * K)} ${n1(r * K)} 0 0 0 ${P(r, t2)}" fill="none" stroke="${c}" stroke-width="3"/>`);
        if (a.txt) { const d = r + fs * (.55 + .35 * Math.abs(Math.cos(m)) + (t2 - t1 < .75 ? .55 : 0)) / K; G.texte([s[0] + d * Math.cos(m), s[1] + d * Math.sin(m)], a.txt, c); }
        return G;
      },
      img(href, p, t, extra = '', dedans = '') { haut.push(`<image href="${href}" x="${n1(X(p[0]) - t / 2)}" y="${n1(Y(p[1]) - t / 2)}" width="${t}" height="${t}" ${extra}>${dedans}</image>`); return G; },
      brut(s, ou = 'haut') { (ou === 'fond' ? fond : ou === 'bas' ? bas : haut).push(s); return G; },
      svg(a = {}) { return `<svg class="jk-fig ${a.classe || ''}" viewBox="0 0 ${n1(l * K + 2 * M)} ${n1(h * K + 2 * M)}" role="img" aria-label="${a.aria || 'Figure sur quadrillage'}">${o.eau ? `<rect width="100%" height="100%" fill="${o.eau}"/>` : ''}${fond.join('')}${bas.join('')}${haut.join('')}</svg>`; }
    };
    return G;
  }

  /* ----- Un point A et son symétrique, codés -----
     milieu({ type: 'centre' | 'axe', demi, tout, noms: ['A', 'O', 'A′'] }) : demi est écrit entre A et O, tout sur la double flèche de A à A′ */
  function milieu(o = {}) {
    const N = o.noms || ['A', 'O', 'A′'], fs = o.fs || 19, L = 4.6, incl = o.type === 'axe' || o.plat ? 0 : .7, y0 = 1.5, G = plan(2 * L, y0 + 2 * incl + 1.2, { grille: false, fs, M: fs * 1.6 });
    const A = [0, y0], O = [L, y0 + incl], B = [2 * L, y0 + 2 * incl];
    if (o.type === 'axe') { G.seg([L, .7], [L, y0 + 1.5], { c: VIOLET, w: 4 }); if (N[1]) G.texte([L + fs / 28, y0 + 1.4], '(d)', VIOLET, 'cf-nom'); G.droit(O, 0); }
    G.seg(A, B).traits(A, O).traits(O, B).point(A, N[0], { a: 100 }).point(B, N[2], { a: 80, c: ROUGE });
    if (o.type !== 'axe') G.croix(O, N[1], { a: 95 });
    if (o.demi) G.texte([L / 2, y0 + incl / 2 - fs / 26], o.demi, BLEU);
    if (o.demi2) G.texte([L * 1.5, y0 + incl * 1.5 - fs / 26], o.demi2, BLEU);
    if (o.tout) {
      const y = incl ? -.15 : .1;
      G.fleche([L, y], [0, y], { c: VERT }).fleche([L, y], [2 * L, y], { c: VERT });
      G.brut(`<text x="${G.X(L)}" y="${n1(G.Y(y) + fs * .35)}" text-anchor="middle" font-size="${fs}" fill="${VERT}" class="cf-mes jk-t jk-sur">${o.tout}</text>`);
    }
    return G.svg({ classe: o.classe, aria: o.aria || `${N[0]} et ${N[2]} symétriques par rapport à ${o.type === 'axe' ? 'la droite (d)' : 'O'}` });
  }

  /* ----- Triangles aux mesures simples ----- cotes : [P0P1, P1P2, P2P0] en cm ; angles : aux sommets 0, 1, 2 (arrondis au degré, somme 180) */
  const TRI = [
    { cotes: [4, 3, 5], angles: [37, 90, 53], aire: 6 }, { cotes: [8, 6, 10], angles: [37, 90, 53], aire: 24 }, { cotes: [12, 9, 15], angles: [37, 90, 53], aire: 54 },
    { cotes: [6, 5, 5], angles: [53, 53, 74], aire: 12 }, { cotes: [12, 10, 10], angles: [53, 53, 74], aire: 48 }, { cotes: [12, 5, 13], angles: [23, 90, 67], aire: 30 }, { cotes: [8, 5, 5], angles: [37, 37, 106], aire: 12 }
  ];
  const NOMS = ['KLM', 'RST', 'ABC', 'EFG', 'BCD'];
  const prime = t => t.split('').map(x => x + '′').join('');
  const perim = T => T.cotes[0] + T.cotes[1] + T.cotes[2];
  /* Le triangle (en bleu) et son symétrique (en rouge).
     paire(T, { mode: 'centre' | 'axe', noms: 'KLM', cotes: [textes], angles: [textes], cotes2, angles2, fs, classe }) */
  function paire(T, o = {}) {
    const [a, b, c] = T.cotes, x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(c * c - x * x), W = Math.max(...T.angles) > 95 ? 6 : 4.7, k = W / a, H = y * k, N = o.noms || 'KLM', fs = o.fs || 19;
    const P = [[0, 0], [a * k, 0], [x * k, H]], axe = o.mode === 'axe', d = T.angles[1] === 90 && !(o.sansNoms && !o.cotes) ? 2.4 : o.sansNoms ? 1.2 : 1.75, s = axe ? { type: 'vert', x: W + d } : { type: 'centre', O: [W + d, H / 2] };
    const G = plan(2 * W + 2 * d, H, { grille: false, fs, M: fs * 1.75 }), Q = P.map(p => sym(p, s));
    const dess = (V, col, ct, an, nom) => {
      G.poly(V, { c: col });
      const g = [0, 1].map(i => (V[0][i] + V[1][i] + V[2][i]) / 3);
      [0, 1, 2].forEach(i => {
        const p = V[i], q = V[(i + 1) % 3], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
        let u = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L]; if (u[0] * (m[0] - g[0]) + u[1] * (m[1] - g[1]) < 0) u = [-u[0], -u[1]];
        if (ct && ct[i]) { const e = fs / 30 * (.72 + .26 * String(ct[i]).length * Math.abs(u[0])); G.texte([m[0] + u[0] * e, m[1] + u[1] * e], ct[i], ct[i] === '?' ? ROUGE : INK); }
        const w = V[(i + 2) % 3];
        if (T.angles[i] === 90 && !(an && an[i] === '?')) G.angle(p, q, w, { droit: true, c: col }); else if (an && an[i]) G.angle(p, q, w, { txt: an[i], c: an[i] === '?' ? ROUGE : VERT });
        if (nom) { const t = Math.atan2(p[1] - g[1], p[0] - g[0]), e = fs * 1.05 / 30; G.texte([p[0] + Math.cos(t) * e, p[1] + Math.sin(t) * e], nom[i], col, 'cf-nom'); }
      });
    };
    dess(P, BLEU, o.cotes, o.angles, o.sansNoms ? null : N.split(''));
    dess(Q, ROUGE, o.cotes2, o.angles2, o.sansNoms ? null : N.split('').map(z => z + '′'));
    if (axe) G.seg([s.x, -.5], [s.x, H + .6], { c: VIOLET, w: 4 }).texte([s.x + fs / 26, H + .5], '(d)', VIOLET, 'cf-nom'); else G.croix(s.O, 'O', { a: 270 });
    return G.svg({ classe: o.classe, aria: `Le triangle ${N} et son symétrique ${prime(N)} par rapport à ${axe ? '(d)' : 'O'}` });
  }
  /* mesures écrites sur le triangle de départ */
  const cm = L => L.map(x => (x == null ? null : `${fmt(x)} cm`)), deg = L => L.map(x => (x == null || x === 90 ? null : `${x}°`));

  /* Quatre points candidats autour du symétrique d'un point A sur quadrillage */
  function quiEstLeSym(type, o = {}) {
    const W = o.W || 10, H = o.H || 6;
    for (;;) {
      const s = type === 'centre' ? { type, O: [rand(4, W - 4), rand(2, H - 2)] } : { type: 'vert', x: rand(4, W - 4) };
      const c = type === 'centre' ? s.O : [s.x, 3], A = [rand(0, W), rand(0, H)], B = sym(A, s), dx = c[0] - A[0], dy = c[1] - A[1];
      if (Math.abs(dx) < 2 || (type === 'centre' && !dy) || B[0] < 0 || B[0] > W || B[1] < 0 || B[1] > H) continue;
      const faux = (type === 'centre' ? [[B[0], A[1]], [A[0], B[1]], [B[0] - Math.sign(dx), B[1]], [B[0], B[1] - Math.sign(dy)], [B[0] + Math.sign(dx), B[1]]] : [[B[0] + 1, B[1]], [B[0] - 1, B[1]], [B[0], H - A[1]], [A[0], H - A[1]], [B[0], A[1] + 2], [B[0], A[1] - 2]])
        .filter((p, i, L) => p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H && !memePoint(p, A) && !memePoint(p, B) && !memePoint(p, c) && !(type !== 'centre' && p[0] === s.x) && L.findIndex(q => memePoint(p, q)) === i);
      if (faux.length < 3) continue;
      const pts = shuffle([B, ...shuffle(faux).slice(0, 3)]);
      if (pts.some(p => [...pts, A].some(q => p[0] === q[0] && p[1] === q[1] - 1))) continue;   // un point ne cache pas le nom de celui du dessous
      const noms = ['E', 'F', 'G', 'H'], G = plan(W, H, { fs: o.fs, M: 28 });
      if (type === 'centre') G.croix(s.O); else G.axe(s);
      G.point(A, 'A', { c: BLEU, a: 90 }); pts.forEach((p, i) => G.point(p, noms[i], { c: INK, a: 90 }));
      return { s, A, B, bon: noms[pts.findIndex(p => p === B)], noms, dx, dy, svg: G.svg({ classe: o.classe, aria: `Le point A et quatre points E, F, G, H sur un quadrillage` }) };
    }
  }

  /* ================= Lettres et figures : axes et centre de symétrie ================= */
  /* Lettres dessinées dans une boîte de 40 × 50, pour que leurs symétries soient exactes. [tracé, axes, centre] */
  const LET = {
    A: ['M4 50 L20 0 L36 50 M9.8 32 H30.2', 'v'], B: ['M6 0 V50 M6 0 H20 A12.5 12.5 0 0 1 20 25 H6 M20 25 A12.5 12.5 0 0 1 20 50 H6', 'h'], C: ['M34 9 C28 -3 4 -3 4 25 C4 53 28 53 34 41', 'h'],
    D: ['M6 0 V50 H14 C43 50 43 0 14 0 Z', 'h'], E: ['M34 0 H6 V50 H34 M6 25 H28', 'h'], F: ['M34 0 H6 V50 M6 23 H28', ''], G: ['M34 9 C28 -3 4 -3 4 25 C4 53 28 53 34 41 V28 H22', ''],
    H: ['M6 0 V50 M34 0 V50 M6 25 H34', 'vh', 1], I: ['M20 0 V50', 'vh', 1], J: ['M30 0 V36 C30 54 8 54 8 38', ''], K: ['M6 0 V50 M34 0 L6 25 L34 50', 'h'], L: ['M6 0 V50 H34', ''],
    M: ['M4 50 V0 L20 30 L36 0 V50', 'v'], N: ['M6 50 V0 L34 50 V0', '', 1], O: ['M20 0 A17 25 0 0 1 20 50 A17 25 0 0 1 20 0', 'vh', 1], P: ['M6 50 V0 H20 A13 13 0 0 1 20 27 H6', ''],
    R: ['M6 50 V0 H20 A13 13 0 0 1 20 27 H6 M20 27 L34 50', ''], S: ['M34 9 C30 -4 5 -3 6 13 C7 27 33 23 34 37 C35 53 10 54 6 41', '', 1], T: ['M4 0 H36 M20 0 V50', 'v'], U: ['M6 0 V32 C6 56 34 56 34 32 V0', 'v'],
    V: ['M4 0 L20 50 L36 0', 'v'], W: ['M2 0 L11 50 L20 14 L29 50 L38 0', 'v'], X: ['M4 0 L36 50 M36 0 L4 50', 'vh', 1], Y: ['M4 0 L20 24 L36 0 M20 24 V50', 'v'], Z: ['M5 0 H35 L5 50 H35', '', 1]
  };
  /* Le mot entier : axe vertical s'il se lit pareil à l'envers avec des lettres à axe vertical, etc. */
  function analyser(m) {
    const L = [...m], n = L.length, sur = (i, k) => LET[L[i]][1].includes(k);
    const v = L.every((x, i) => x === L[n - 1 - i] && sur(i, 'v')), h = L.every((x, i) => sur(i, 'h')), c = L.every((x, i) => x === L[n - 1 - i] && LET[x][2]);
    return { axes: v + h, centre: c, v, h };
  }
  const cat = f => (f.axes && f.centre ? 'deux' : f.axes ? 'axe' : f.centre ? 'centre' : 'aucun');
  /* Un mot en grandes lettres ; o.sym : dessine ses axes et son centre */
  function mot(m, o = {}) {
    const w = m.length * 52 - 12, A = analyser(m), col = o.c || BLEU;
    return `<svg class="jk-mot ${o.classe || ''}" viewBox="-14 -14 ${w + 28} 78" role="img" aria-label="${m.length > 1 ? 'Le mot' : 'La lettre'} ${m}">${[...m].map((x, i) => `<path d="${LET[x][0]}" transform="translate(${i * 52} 0)" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${o.sym ? `${A.v ? `<path d="M${w / 2} -11 V61" stroke="${VIOLET}" stroke-width="3" stroke-dasharray="6 4"/>` : ''}${A.h ? `<path d="M-11 25 H${w + 11}" stroke="${VIOLET}" stroke-width="3" stroke-dasharray="6 4"/>` : ''}${A.centre ? `<circle cx="${w / 2}" cy="25" r="5" fill="${ROUGE}"/>` : ''}` : ''}</svg>`;
  }

  const pol = (n, r, a0 = -90, r2) => { const P = []; for (let i = 0; i < n * (r2 ? 2 : 1); i++) { const R = r2 && i % 2 ? r2 : r, a = (a0 + i * 360 / (n * (r2 ? 2 : 1))) * RAD; P.push(`${n1(50 + R * Math.cos(a))},${n1(50 + R * Math.sin(a))}`); } return P.join(' '); };
  const pg = (pts, c = '#ffd8a8') => `<polygon points="${pts}" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const petales = (n, c) => Array.from({ length: n }, (_, i) => `<path d="M50 50 C30 34 36 10 50 8 C64 10 70 34 50 50" transform="rotate(${i * 360 / n} 50 50)" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('') + `<circle cx="50" cy="50" r="7" fill="#ffd43b" stroke="${INK}" stroke-width="3"/>`;
  const pales = (n, c) => Array.from({ length: n }, (_, i) => `<path d="M50 50 C34 40 30 16 50 8 C48 22 56 34 50 50" transform="rotate(${i * 360 / n} 50 50)" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('') + `<circle cx="50" cy="50" r="5" fill="${INK}"/>`;
  /* nom, article, axes (Infinity : une infinité), centre, dessin */
  const FIG = [
    ['carré', 'un carré', 4, 1, pg('16,16 84,16 84,84 16,84')], ['rectangle', 'un rectangle', 2, 1, pg('8,26 92,26 92,74 8,74')], ['losange', 'un losange', 2, 1, pg('50,6 82,50 50,94 18,50')],
    ['parallélogramme', 'un parallélogramme', 0, 1, pg('6,78 66,78 94,24 34,24')], ['triangle équilatéral', 'un triangle équilatéral', 3, 0, pg('50,14 91.6,86 8.4,86')], ['triangle isocèle', 'un triangle isocèle', 1, 0, pg('50,6 78,90 22,90')],
    ['triangle quelconque', 'un triangle quelconque', 0, 0, pg('8,82 92,82 30,20')], ['cercle', 'un cercle', Infinity, 1, `<circle cx="50" cy="50" r="40" fill="#ffd8a8" stroke="${INK}" stroke-width="4"/>`],
    ['cœur', 'un cœur', 1, 0, `<path d="M50 88 C10 58 6 38 16 24 C28 10 46 16 50 32 C54 16 72 10 84 24 C94 38 90 58 50 88 Z" fill="#ff8787" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`],
    ['étoile à cinq branches', 'une étoile à cinq branches', 5, 0, pg(pol(5, 44, -90, 18), '#ffe066')], ['hexagone régulier', 'un hexagone régulier', 6, 1, pg(pol(6, 43, 0), '#c0eb75')],
    ['fleur à cinq pétales', 'une fleur à cinq pétales', 5, 0, petales(5, '#ffc9de')], ['fleur à six pétales', 'une fleur à six pétales', 6, 1, petales(6, '#d0bfff')],
    ['hélice à deux pales', 'une hélice à deux pales', 0, 1, pales(2, '#74c0fc')], ['moulin à trois pales', 'un moulin à trois pales', 0, 0, pales(3, '#ffa94d')], ['moulin à quatre pales', 'un moulin à quatre pales', 0, 1, pales(4, '#ff8787')],
    ['éventail', 'un éventail', 1, 0, `<path d="M50 88 L6 40 A64 64 0 0 1 94 40 Z" fill="#ffd8a8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M50 88 L34 25 M50 88 L66 25" stroke="${INK}" stroke-width="3"/>`],
    ['sens interdit', 'un panneau sens interdit', 2, 1, `<circle cx="50" cy="50" r="42" fill="#e03131" stroke="${INK}" stroke-width="4"/><rect x="22" y="41" width="56" height="18" fill="#fff"/>`],
    ['flèche', 'une flèche', 1, 0, pg('50,8 82,44 62,44 62,92 38,92 38,44 18,44', '#8ce99a')], ['trapèze isocèle', 'un trapèze isocèle', 1, 0, pg('28,24 72,24 94,78 6,78')]
  ].map(([nom, un, axes, centre, d]) => ({ nom, un, axes, centre: !!centre, dessin: d }));
  const FIGURES = Object.fromEntries(FIG.map(f => [f.nom, f]));
  const figSvg = (f, classe = '') => `<svg class="jk-forme ${classe}" viewBox="0 0 100 100" role="img" aria-label="${f.un}">${f.dessin}</svg>`;
  const nbAxes = n => (n === Infinity ? 'une infinité d’axes' : n === 0 ? 'aucun axe' : `${n} axe${n > 1 ? 's' : ''}`);
  const bilan = f => `${nbAxes(f.axes)} de symétrie, ${f.centre ? 'et un centre' : f.axes ? 'pas de centre' : 'et pas de centre'}`;
  const maj1 = t => t[0].toUpperCase() + t.slice(1);
  /* Dominos (le jeu) : points placés comme sur un vrai domino */
  const PTS = { 0: [], 1: [[25, 25]], 2: [[12, 38], [38, 12]], 3: [[12, 38], [25, 25], [38, 12]], 4: [[12, 12], [38, 12], [12, 38], [38, 38]], 5: [[12, 12], [38, 12], [25, 25], [12, 38], [38, 38]], 6: [[12, 12], [25, 12], [38, 12], [12, 38], [25, 38], [38, 38]] };
  const domino = (a, b, classe = '') => `<svg class="jk-mot ${classe}" viewBox="0 0 108 58" role="img" aria-label="Le domino ${a} | ${b}"><rect x="4" y="4" width="100" height="50" rx="7" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M54 4 V54" stroke="${INK}" stroke-width="3"/>${PTS[a].map(([x, y]) => `<circle cx="${x + 4}" cy="${y + 4}" r="4.5" fill="${INK}"/>`).join('')}${PTS[b].map(([x, y]) => `<circle cx="${x + 54}" cy="${y + 4}" r="4.5" fill="${INK}"/>`).join('')}</svg>`;

  /* ================= Lecture des réponses tapées ================= */
  /* Trou « mesure » : 7 = 7,0 = 7 cm. genre : 'L' (cm), 'A' (cm²), 'D' (degrés), 'N' (nombre seul) ; unite : 'cm' ou 'm' */
  const num = (x, genre = 'N', msgs = {}, unite = 'cm') => ({
    rep: fmt(x),
    check: s => {
      let t = String(s == null ? '' : s).toLowerCase().replace(/[\s\u00a0\u202f]+/g, '');
      const u = t.match(/(mm|cm|dm|km|m)(²|2|\^2)?$/);
      if (u && genre !== 'N') {
        if (genre === 'D') return { ok: false, msg: 'Un angle se mesure en degrés.' };
        if (!!u[2] !== (genre === 'A')) return { ok: false, msg: genre === 'A' ? 'Une aire s’exprime en cm², pas en cm.' : 'Une longueur s’exprime en cm, pas en cm².' };
        if (u[1] !== unite) return { ok: false, msg: 'Donne ta réponse avec l’unité de l’énoncé.' };
        t = t.slice(0, u.index);
      }
      t = t.replace(/(carreaux?|axes?)$/, '');
      const r = lireN(t);
      if (r == null) return { ok: false, msg: 'Écris un nombre.' };
      return Math.abs(r - x) < 1e-6 ? { ok: true } : { ok: false, msg: msgs[fmt(r)] || '' };
    }
  });
  /* Trou « point, segment ou droite » : A' = A’ = A′ ; [AB] = AB = BA */
  const lettres = (bon, msgs = {}) => {
    const lire = s => (String(s || '').toUpperCase().replace(/[’'´`‘]/g, '′').match(/[A-Z]′?/g) || []);
    const B = lire(bon);
    return { rep: bon, check: s => { const L = lire(String(s || '').replace(/^\s*(le point|les points|point|la droite|le segment|le|la)\s+/i, '')), t = L.join(''); return t === B.join('') || t === [...B].reverse().join('') ? { ok: true } : { ok: false, msg: msgs[t] || '' }; } };
  };

  MJ.Sym = { INK, ROUGE, BLEU, VERT, VIOLET, sym, memePoint, depl, plan, milieu, TRI, NOMS, prime, perim, paire, cm, deg, quiEstLeSym, LET, analyser, cat, mot, FIG, FIGURES, figSvg, nbAxes, bilan, maj1, domino, num, lettres };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : axe, centre, les deux, aucun ? ---------- */
  C.triCategories = [
    { id: 'axe', label: 'axe', hint: 'se superpose par pliage seulement' },
    { id: 'centre', label: 'centre', hint: 'se superpose par demi-tour seulement' },
    { id: 'deux', label: 'les deux', hint: 'pliage et demi-tour' },
    { id: 'aucun', label: 'aucun', hint: 'ni pliage, ni demi-tour' }
  ];
  const MOTS = { axe: ['TOT', 'CHOC', 'BEC', 'MAM', 'A', 'T', 'M', 'E', 'D', 'V'], centre: ['SOS', 'NON', 'Z', 'S', 'N'], deux: ['OXO', 'HOH', 'H', 'X', 'O', 'I'], aucun: ['ELLE', 'LOL', 'PAPA', 'F', 'L', 'R', 'J'] };
  const objets = c => [...FIG.filter(f => cat(f) === c && f.nom !== 'triangle quelconque').map(f => ({ html: figSvg(f), un: f.un, f })), ...MOTS[c].map(m => ({ html: mot(m), un: m.length > 1 ? `le mot ${m}` : `la lettre ${m}`, f: analyser(m) }))];
  C.triItems = function (count = 12) {
    const items = [];
    ['axe', 'centre', 'deux', 'aucun'].forEach(c => shuffle(objets(c)).slice(0, 3).forEach(x => items.push({ cat: c, html: x.html, why: `${maj1(x.un)} : ${bilan(x.f)}.` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Galets bien rangés !', parfait: 'Aucune erreur : le jardin est en parfaite harmonie !', reste: 'Galets', unite: 'galet',
    consigne: 'Axe de symétrie, centre de symétrie, les deux ou aucun ? Glisse chaque galet dans le bon bassin.', choisir: 'Choisis maintenant un bassin.', rate: 'Pas ce bassin !', nomCible: 'Bassin'
  };

  /* ---------- Dominos : une même longueur, plusieurs façons de la trouver ---------- */
  const dom = t => `<span class="jk-dom">${t}</span>`, domTxt = t => `<span class="jk-dom-txt">${t}</span>`;
  /* petite figure dessinée pour la moitié d'un domino : grands nombres, A et A′, O ou (d) */
  function figDom(m) {
    const axe = Math.random() < .5, double = Math.random() < .5, demi = double ? fmt(m / 2) : '?', tout = double ? '?' : fmt(m * 2);
    const t = (x, y, z, c, cl = 'cf-mes', f = 19) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" fill="${c}" class="${cl}">${z}</text>`;
    return `<svg class="jk-fig-dom" viewBox="0 0 110 96" role="img" aria-label="A et A′ symétriques par rapport à ${axe ? 'la droite (d)' : 'O'} ; de A à ${axe ? 'la droite' : 'O'} : ${demi} ; de A à A′ : ${tout}">
      <path d="M10 36 H100" stroke="${INK}" stroke-width="2.5"/><path d="M31 31 v10 M35 31 v10 M75 31 v10 M79 31 v10" stroke="${INK}" stroke-width="2"/>
      ${axe ? `<path d="M55 8 V56" stroke="${VIOLET}" stroke-width="3"/><path d="M55 28 h8 v8" fill="none" stroke="${VIOLET}" stroke-width="2"/>${t(70, 18, '(d)', VIOLET, 'cf-nom', 15)}` : `<path d="M49 30 l12 12 m0 -12 l-12 12" stroke="${ROUGE}" stroke-width="3.5" stroke-linecap="round"/>${t(55, 23, 'O', ROUGE, 'cf-nom', 16)}`}
      <circle cx="10" cy="36" r="3.5" fill="${INK}"/><circle cx="100" cy="36" r="3.5" fill="${ROUGE}"/>${t(10, 55, 'A', INK, 'cf-nom', 16)}${t(99, 55, 'A′', ROUGE, 'cf-nom', 16)}
      ${t(29, 24, demi, BLEU)}<path d="M10 66 H100 M16 61 l-6 5 l6 5 M94 61 l6 5 l-6 5" fill="none" stroke="${VERT}" stroke-width="2.5"/>${t(55, 88, tout, VERT)}</svg>`;
  }
  function ecrituresDom(m) {
    const x = fmt(m), phrases = [`[AB] mesure<br>${x} cm.<br>Et [A′B′] ?`, `Cercle de<br>rayon ${x} cm.<br>Rayon de<br>l’image ?`, `OA = ${x} cm.<br>Et OA′ ?`, `AA′ = ${fmt(2 * m)} cm.<br>Et OA ?`, `OA = ${fmt(m / 2)} cm.<br>Et AA′ ?`];
    return [{ html: figDom(m), pic: true }, ...shuffle([{ html: dom(`${x} cm`) }, { html: domTxt(pick(phrases)) }])];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 30]).slice(0, nb + 2 + intrus);
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2), W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(m => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(m)[1], d: ecrituresDom(cible)[0], vg: m, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Trouve la longueur « ? » (en cm), puis accroche le domino dont la moitié gauche donne la même longueur. A′ est toujours le symétrique de A, et O (croix rouge) le centre.',
    faux: 'Ces deux moitiés ne donnent pas la même longueur : AA′ est le double de OA, et une symétrie conserve les longueurs.'
  };

  /* ---------- Bulles (questions de tout le chapitre, chacune avec sa figure) ---------- */
  const b = t => `<span class="jk-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const Q = (f, txt) => `<div class="cf-bul-q">${f}<span>${txt}</span></div>`;
  const petit = { fs: 27, classe: 'jk-fig-bul' };
  const L = (x, faux, u = ' cm') => choix(`${fmt(x)}${u}`, faux.filter(y => y > 0 && y !== x).map(y => `${fmt(y)}${u}`));
  const CAT = { axe: 'axe', centre: 'centre', deux: 'les deux', aucun: 'aucun' };
  const mode = () => pick(['centre', 'centre', 'axe']);
  const qSym = () => { const E = quiEstLeSym(pick(['centre', 'centre', 'axe']), { fs: 24, classe: 'jk-fig-bul' }), ax = E.s.type !== 'centre'; return { q: Q(E.svg, `Symétrique de A<br>par rapport à ${ax ? '(d)' : 'O'} ?`), why: ax ? `A est à ${Math.abs(E.dx)} carreaux de (d) : son symétrique ${E.bon} aussi, de l’autre côté.` : `De A à O : ${depl(E.dx, E.dy)}. On recommence à partir de O : c’est ${E.bon}.`, choices: choix(E.bon, E.noms) }; };
  const qNature = () => { const c = pick(['axe', 'centre', 'deux', 'aucun']), x = pick(objets(c)); return { q: Q(x.html.replace('class="', 'class="jk-fig-bul '), 'Axe ou centre<br>de symétrie ?'), why: `${maj1(x.un)} : ${bilan(x.f)}.`, choices: choix(CAT[c], Object.values(CAT)) }; };
  const QB = [
    qSym, qSym, qNature, qNature,
    () => { const m = pick([3, 4, 5, 6, 3.5, 2.5, 4.5, 7, 8]), type = pick(['centre', 'axe']); return { q: Q(milieu({ ...petit, type, demi: `${fmt(m)} cm`, tout: '?' }), 'AA′ = ?'), why: `AA′ = 2 × ${fmt(m)} = ${fmt(2 * m)} cm.`, choices: L(2 * m, [m, m + 2, 2 * m + 1, 2 * m + 2]) }; },
    () => { const m = pick([6, 8, 10, 12, 14, 7, 9, 18]), type = pick(['centre', 'axe']); return { q: Q(milieu({ ...petit, type, tout: `${m} cm`, demi: '?' }), type === 'axe' ? 'Distance de A<br>à (d) ?' : 'OA = ?'), why: `C’est la moitié de AA′ : ${m} ÷ 2 = ${fmt(m / 2)} cm.`, choices: L(m / 2, [m, 2 * m, m / 2 + 1, m / 2 - 1]) }; },
    () => { const T = pick(TRI), i = rand(0, 2), N = pick(NOMS), c2 = [null, null, null]; c2[i] = '?'; return { q: Q(paire(T, { ...petit, mode: mode(), sansNoms: true, cotes: T.cotes.map(fmt), cotes2: c2 }), 'Longueur « ? »<br>(en cm)'), why: `Une symétrie conserve les longueurs : ${T.cotes[i]} cm.`, choices: L(T.cotes[i], [...T.cotes, 2 * T.cotes[i], T.cotes[i] + 1], '') }; },
    () => { const T = pick(TRI.filter(t => t.angles[0] !== 90)), i = 0, a = T.angles[i]; return { q: Q(paire(T, { ...petit, mode: mode(), sansNoms: true, angles: [`${a}°`], angles2: ['?'] }), 'Angle « ? » :'), why: `Une symétrie conserve les angles : ${a}°.`, choices: L(a, [180 - a, 90 - a, 2 * a, a + 10], '°') }; },
    () => { const T = pick(TRI); return { q: Q(paire(T, { ...petit, mode: mode(), sansNoms: true }), `Aire bleue : ${T.aire} cm².<br>Aire rouge ?`), why: `Une symétrie conserve les aires : ${T.aire} cm².`, choices: L(T.aire, [2 * T.aire, T.aire / 2, T.aire + 5], ' cm²') }; },
    () => { const r = pick([2, 3, 4, 5, 2.5, 3.5]), G = plan(10, 3.4, { grille: false, fs: 27 }); G.cercle([1.7, 1.7], 1.7).cercle([8.3, 1.7], 1.7, { c: ROUGE }).seg([1.7, 1.7], [3.4, 1.7], { c: BLEU }).seg([8.3, 1.7], [6.6, 1.7], { c: ROUGE }).texte([1.7, 2.35], `${fmt(r)} cm`, BLEU).texte([8.3, 2.35], '?', ROUGE).croix([5, 1.7]); return { q: Q(G.svg({ classe: 'jk-fig-bul', aria: 'Un cercle et son symétrique par rapport à O' }), 'Rayon du cercle<br>rouge ?'), why: `Le symétrique d’un cercle est un cercle de même rayon : ${fmt(r)} cm.`, choices: L(r, [2 * r, r / 2, r + 1]) }; },
    () => { const f = pick(FIG.filter(x => ['carré', 'rectangle', 'losange', 'parallélogramme', 'triangle équilatéral', 'triangle isocèle'].includes(x.nom))); return { q: Q(figSvg(f, 'jk-fig-bul'), 'Combien d’axes<br>de symétrie ?'), why: `${maj1(f.un)} : ${nbAxes(f.axes)}.`, choices: choix(String(f.axes), ['0', '1', '2', '3', '4']) }; },
    () => ({ q: Q(droites({ fs: 27, classe: 'jk-fig-bul' }), 'Les droites (d)<br>et (d′) sont…'), why: 'Le symétrique d’une droite par rapport à un point est une droite parallèle.', choices: choix('parallèles', ['perpen-<br>diculaires', 'sécantes']) })
  ];
  /* Une droite (d) et sa symétrique (d′) par rapport à O */
  function droites(o = {}) {
    const G = plan(10, 4.6, { grille: false, fs: o.fs || 19, M: 20 }), P = o.pente == null ? pick([-.18, .16, .22]) : o.pente, O = [5, 2.3], y = x => 1.1 + P * (x - 4), A = [2, y(2)], B = [4, y(4)], s = { type: 'centre', O }, f = p => sym(p, s);
    G.seg([.3, y(.3)], [7.6, y(7.6)], { c: BLEU }).seg(f([.3, y(.3)]), f([7.6, y(7.6)]), { c: ROUGE });
    if (o.points) G.seg(A, f(A), { c: '#868e96', w: 2, dash: true }).seg(B, f(B), { c: '#868e96', w: 2, dash: true }).point(A, 'A', { c: BLEU, a: 270 }).point(B, 'B', { c: BLEU, a: 270 }).point(f(A), 'A′', { c: ROUGE, a: 90 }).point(f(B), 'B′', { c: ROUGE, a: 90 });
    G.croix(O, 'O', { a: 0 }).texte([8.3, y(8.3)], '(d)', BLEU, 'cf-nom').texte(f([8.3, y(8.3)]), '(d′)', ROUGE, 'cf-nom');
    return G.svg({ classe: o.classe, aria: 'Une droite (d) et sa symétrique (d′) par rapport au point O' });
  }
  MJ.Sym.droites = droites; MJ.Sym.objets = objets;

  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de la carpe', intro: 'Les carpes koï soufflent des bulles ! Regarde la figure en haut, puis touche la bulle qui porte la bonne réponse.',
    feu: '🎏 Au bord du bassin !', perdu: 'Les carpes sont parties se cacher !', fini: 'Le soir tombe sur le bassin !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch05'] = C;
})(window.MJ);
