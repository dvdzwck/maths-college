/* Contenu du chapitre 13 de 4e « Théorème de Thalès » (univers « Le Théâtre des ombres »).
   Ce fichier contient :
   - MJ.Omb : triangles emboîtés aux longueurs simples (calculs de tête), figures cotées ou à toucher (fig), scènes posées au sol (sol :
     lampe et marionnette, bâton et arbre, poteau et tour), partage d'un segment (partage), explications rédigées, réponses tapées ;
   - le jeu de tri (quel outil choisir ?) et les questions du jeu de bulles.
   Rôles des points, partout : S est le sommet commun, M et N ceux du petit triangle, B et C ceux du grand, avec M sur [SB] et N sur [SC].
   À charger après MJ.Ciel (notations), MJ.Aire (nombres tapés) et MJ.Angl (angles tapés).
   Source : la leçon de David « [cours]Theoreme de Thales.pdf » (Drive, 4e, chapitre 13). */
(function (MJ) {
  const { pick, shuffle, rand, frac, reduce, dec, lireNombre, memeValeur } = MJ.U;
  const { T, mot, lettres } = MJ.Ciel;
  const C = {};

  /* ================= Écriture ================= */
  const INK = '#2b1433', BLEU = '#1864ab', ORANGE = '#c2410c', ROUGE = '#d6336c', VERT = '#2b8a3e', COTE = '#7a3e00';
  const fmt = x => dec(x);
  const seg = (n, k) => n[k[0]] + n[k[1]];                       // seg(n, 'SM') → « AM »
  const nom = (n, k) => T(`$${seg(n, k)}$`);
  const quot = (n, a, b) => frac(nom(n, a), nom(n, b));          // quotient de deux longueurs
  const val = (a, b) => frac(fmt(a), fmt(b));
  const fr = (p, q) => { const [a, b] = reduce(p, q); return b === 1 ? String(a) : frac(a, b); };
  const para = n => T(`$(${seg(n, 'MN')})$ ∥ $(${seg(n, 'BC')})$`);
  const droites = n => T(`$(${seg(n, 'MN')})$ et $(${seg(n, 'BC')})$`);
  const dans = n => T(`$${n.M}$ ∈ $[${seg(n, 'SB')}]$ et $${n.N}$ ∈ $[${seg(n, 'SC')}]$`);
  const tri = n => T(`$${n.S}${n.B}${n.C}$`);

  /* ================= Tirages ================= */
  const CLASSIQUES = ['AMNBC', 'AEFBC', 'REFST', 'SABCD', 'PUVKL', 'DGHIJ', 'KLMRT', 'EGHPR'];
  const noms = s => { const [S, M, N, B, C2] = s || (Math.random() < .5 ? pick(CLASSIQUES) : lettres(5).join('')); return { S, M, N, B, C: C2 }; };
  /* Rapport p/q ; grand triangle q × (a, b, c), petit triangle p × (a, b, c) : tout tombe juste */
  const K = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5]];
  const COTES = [[2, 3, 4], [3, 4, 5], [2, 4, 5], [3, 3, 4], [4, 5, 6], [2, 3, 3], [3, 5, 6], [3, 4, 6], [2, 5, 6]];
  function cas(o = {}) {
    const [p, q] = o.k || pick(K), [a, b, c] = shuffle(pick(COTES)), s = o.demi && Math.random() < .35 ? .5 : 1;
    const L = { SM: p * a * s, SN: p * b * s, MN: p * c * s, SB: q * a * s, SC: q * b * s, BC: q * c * s };
    L.MB = L.SB - L.SM; L.NC = L.SC - L.SN;
    return { p, q, k: p / q, L };
  }
  /* Quatre longueurs sur les côtés : quotients égaux, ou différents (SC décalée d'une unité) */
  function mesures(egal, o = {}) {
    for (;;) {
      const { p, q, k, L } = cas(o), m = { p, q, k, egal, L };
      if (egal && L.SB === L.SC) continue;
      if (!egal) { L.SC += pick([1, -1]); if (L.SC <= L.SN || L.SM * L.SC === L.SN * L.SB) continue; L.NC = L.SC - L.SN; }
      return m;
    }
  }

  /* ================= Explications ================= */
  /* Quatrième proportionnelle : inconnue x dans a/b = c/d (clés des segments) */
  function calcul(n, L, x, autre) {
    const [a, b] = autre, G = { SM: 'SB', SN: 'SC', MN: 'BC' }, haut = Object.keys(G).find(k => G[k] === x || k === x), petit = haut === x, w = petit ? G[x] : haut;
    const f = petit ? [w, a, b] : [w, b, a];      // petit = grand × a ÷ b ; grand = petit × b ÷ a
    return `${nom(n, x)} = ${fmt(L[f[0]])} × ${fmt(L[f[1]])} ÷ ${fmt(L[f[2]])} = ${fmt(L[x])}`;
  }
  const comparer = (n, m) => {
    const { SM, SB, SN, SC } = m.L, [a, b] = reduce(Math.round(SM * 10), Math.round(SB * 10)), [c, d] = reduce(Math.round(SN * 10), Math.round(SC * 10));
    const simple = (x, y, u, w) => (x === u && y === w ? val(x, y) : `${val(x, y)} = ${fr(u, w)}`);
    if (m.egal) return `${simple(SM, SB, a, b)} et ${simple(SN, SC, c, d)} : quotients égaux.`;
    return `${fmt(SM)} × ${fmt(SC)} = ${fmt(SM * SC)} mais ${fmt(SB)} × ${fmt(SN)} = ${fmt(SB * SN)} : quotients différents.`;
  };

  /* ================= Figure =================
     fig({ n, k, kN (N placé à part), cotes: { SM: '4', SB: '10'… }, sens: 'gauche' | 'haut' | 'droite' | 'bas' (où est S), para (droites bleues),
           clic: ['SM', 'SB'…] (segments à toucher ; un côté entier est une double flèche), teintes: { MN: couleur }, decor, fs, classe })
     Les longueurs SB et SC s'écrivent le long d'une double flèche, pour ne pas les confondre avec SM et SN. */
  const n1 = x => Math.round(x * 10) / 10;
  const ANGLE = { gauche: 0, haut: 90, droite: 180, bas: -90 };
  function fig(o) {
    const n = o.n, fs = o.fs || 19, ct = o.cotes || {}, k = Math.max(.36, Math.min(.68, o.k || .5)), kN = k + (o.dN || 0), clic = o.clic || [], tt = o.teintes || {};
    const a = ((o.sens ? ANGLE[o.sens] : pick([0, 90, 180, -90])) + (o.droit ? 0 : rand(-9, 9))) * Math.PI / 180, mir = o.droit ? (o.sens === 'haut' || o.sens === 'droite' ? -1 : 1) : pick([1, -1]);
    const u = o.droit ? 105 : rand(70, 125), v = o.droit ? 105 : rand(70, 125), base = { S: [0, 0], B: [230, -u * mir], C: [230, v * mir] };
    base.M = base.B.map(x => x * k); base.N = base.C.map(x => x * kN);
    const P = {}; for (const z in base) { const [x, y] = base[z]; P[z] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }
    const ext = [], larg = t => String(t).length * fs * .52, noter = (x, y, w, h) => ext.push([x - w / 2, y - h / 2], [x + w / 2, y + h / 2]);
    const unit = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
    const ecrit = (x, y, t, cl, col) => { noter(x, y, larg(t), fs); return `<text x="${n1(x)}" y="${n1(y + fs * .35)}" text-anchor="middle" font-size="${fs}" fill="${col}" stroke="#fff" stroke-width="5" class="${cl}">${t}</text>`; };
    const cote = t => (String(t).includes('?') ? ROUGE : COTE);
    /* normale à [pq], du côté opposé au point r */
    const norm = (p, q, r) => { const [x, y] = unit(p, q); return (-y * (p[0] - r[0]) + x * (p[1] - r[1])) > 0 ? [-y, x] : [y, -x]; };
    const loin = (w, t) => 7 + Math.abs(w[0]) * larg(t) / 2 + Math.abs(w[1]) * fs / 2;
    const col = o.para ? BLEU : ORANGE, traits = { SM: INK, MB: INK, SN: INK, NC: INK, MN: col, BC: col };
    const chemin = (p, q) => `M${n1(p[0])} ${n1(p[1])} L${n1(q[0])} ${n1(q[1])}`;
    const bois = o.decor === 'echelle' || o.decor === 'toit';
    let bas = `<path d="${chemin(P.S, P.B)} L${n1(P.C[0])} ${n1(P.C[1])} Z" fill="${o.decor === 'lac' ? '#d8f5a2' : o.fond || '#fff3d0'}"/>`, haut = '', textes = '', touches = '';
    if (o.decor === 'lac') { const m = [(P.B[0] + P.C[0]) / 2, (P.B[1] + P.C[1]) / 2]; bas += `<ellipse cx="${n1(m[0])}" cy="${n1(m[1] - 6)}" rx="84" ry="27" fill="#74c0fc" stroke="${BLEU}" stroke-width="2.5"/><path d="M${n1(m[0] - 44)} ${n1(m[1] - 14)} q8 -7 16 0 t16 0 M${n1(m[0] + 6)} ${n1(m[1] - 10)} q8 -7 16 0 t16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`; }
    if (bois) bas += `<path d="${chemin(P.S, P.B)} ${chemin(P.S, P.C)}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${chemin(P.S, P.B)} ${chemin(P.S, P.C)}" stroke="#c98b4a" stroke-width="9" stroke-linecap="round"/>`;
    for (const s in traits) haut += `<path d="${chemin(P[s[0]], P[s[1]])}" stroke="${tt[s] || traits[s]}" stroke-width="${tt[s] ? 8 : s === 'MN' || s === 'BC' ? 4.5 : bois ? 2 : 3.4}" stroke-linecap="round"/>`;
    /* côtés du triangle : cotes au bord, puis double flèche plus loin pour le côté entier */
    [['SM', 'MB', 'SB', 'B', 'C'], ['SN', 'NC', 'SC', 'C', 'B']].forEach(([s1, s2, s, z, w]) => {
      const nn = norm(P.S, P[z], P[w]), mil = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      let e = 8 + Math.abs(nn[0]) * fs + Math.abs(nn[1]) * fs * 1.2;
      [s1, s2].forEach(c => { if (ct[c] == null) return; const m = mil(P[c[0]], P[c[1]]), d = loin(nn, ct[c]) + (bois ? 6 : 0); textes += ecrit(m[0] + nn[0] * d, m[1] + nn[1] * d, ct[c], 'ob-mes', cote(ct[c])); e = Math.max(e, 2 * d - 4); });
      if (ct[s] == null && !clic.includes(s)) return;
      const p = P.S.map((x, i) => x + nn[i] * e), q = P[z].map((x, i) => x + nn[i] * e), m = mil(p, q), c = tt[s] || COTE, vv = unit(p, q);
      const pointe = (b, sg) => `M${n1(b[0] + sg * vv[0] * 10 - vv[1] * 6)} ${n1(b[1] + sg * vv[1] * 10 + vv[0] * 6)} L${n1(b[0])} ${n1(b[1])} L${n1(b[0] + sg * vv[0] * 10 + vv[1] * 6)} ${n1(b[1] + sg * vv[1] * 10 - vv[0] * 6)}`;
      ext.push(p, q);
      haut += `<path d="${chemin(P.S, p)} ${chemin(P[z], q)}" stroke="${COTE}" stroke-width="1.2" stroke-dasharray="3 4"/><path d="${chemin(p, q)} ${pointe(p, 1)} ${pointe(q, -1)}" fill="none" stroke="${c}" stroke-width="${tt[s] ? 6 : 2.4}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (ct[s] != null) { const d = loin(nn, ct[s]); textes += ecrit(m[0] + nn[0] * d, m[1] + nn[1] * d, ct[s], 'ob-mes', cote(ct[s])); }
      if (clic.includes(s)) touches += touche(s, p, q);
    });
    [['MN', 'S'], ['BC', 'S']].forEach(([s, r]) => { if (ct[s] == null) return; const p = P[s[0]], q = P[s[1]], w = norm(p, q, P[r]), d = loin(w, ct[s]); textes += ecrit((p[0] + q[0]) / 2 + w[0] * d, (p[1] + q[1]) / 2 + w[1] * d, ct[s], 'ob-mes', cote(ct[s])); });
    /* noms des points */
    const G = [(P.B[0] + P.C[0]) / 2, (P.B[1] + P.C[1]) / 2];
    ['S', 'B', 'C', 'M', 'N'].forEach(z => {
      let w = z === 'S' ? unit(G, P.S) : z === 'M' ? norm(P.S, P.B, P.C) : z === 'N' ? norm(P.S, P.C, P.B) : null;
      if (!w) { const e = unit(P.S, P[z]), f = norm(P.B, P.C, P.S), g = [e[0] * .3 + f[0], e[1] * .3 + f[1]], l = Math.hypot(...g); w = [g[0] / l, g[1] / l]; }
      const d = fs * (bois && z !== 'B' && z !== 'C' ? 1.15 : .88);
      textes += `<circle cx="${n1(P[z][0])}" cy="${n1(P[z][1])}" r="4" fill="${INK}"/>${ecrit(P[z][0] + w[0] * d, P[z][1] + w[1] * d, n[z], 'ob-nom', INK)}`;
    });
    function touche(s, p, q) { return `<g class="om-touche" data-p="${s}" role="button" tabindex="0" aria-label="Segment ${seg(n, s)}"><path d="${chemin(p, q)}" stroke="#000" stroke-opacity="0" stroke-width="24" stroke-linecap="round"/><path class="om-trait" d="${chemin(p, q)}" stroke="${BLEU}" stroke-opacity="0" stroke-width="9" stroke-linecap="round"/></g>`; }
    clic.filter(s => traits[s]).forEach(s => { touches += touche(s, P[s[0]], P[s[1]]); });
    Object.values(P).forEach(p => ext.push(p));
    const xs = ext.map(p => p[0]), ys = ext.map(p => p[1]), x0 = Math.min(...xs) - 10, y0 = Math.min(...ys) - 10, w = Math.max(...xs) + 10 - x0, h = Math.max(...ys) + 10 - y0;
    return `<svg class="om-fig ${o.classe || ''}" viewBox="${n1(x0)} ${n1(y0)} ${n1(w)} ${n1(h)}" fill="none" role="${clic.length ? 'group' : 'img'}" aria-label="${o.aria || `Triangles emboîtés de sommet ${n.S} : ${n.S}${n.M}${n.N} dans ${n.S}${n.B}${n.C}`}">${bas}${haut}${textes}${touches}</svg>`;
  }
  const leg = u => `<small class="om-leg">Longueurs en ${u}. Figure à main levée.</small>`;

  /* ================= Scène au sol =================
     sol({ n, L: { SM, SB, MN, BC }, cotes, petit: 'baton' | 'poteau' | 'marionnette', grand: 'arbre' | 'tour' | 'ecran', sil (image) })
     S est au sol, à gauche ; M et B sont les pieds, N et C les sommets. */
  function sol(o) {
    const { n, L } = o, ct = o.cotes || {}, G = 226, x0 = 46, H = 180, X = 350 / L.SB, xm = x0 + L.SM * X, xb = x0 + 350, hp = H * L.SM / L.SB, nuit = o.grand === 'ecran', W = 480;
    const t = (x, y, s, c, cl = 'ob-mes', an = 'middle') => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${an}" font-size="19" fill="${c}" stroke="#fff" stroke-width="5" class="${cl}">${s}</text>`;
    const cote = s => (String(s).includes('?') ? ROUGE : COTE);
    let s = `<rect width="${W}" height="${G}" fill="${nuit ? '#ded0ea' : '#ffe8c2'}"/><rect y="${G}" width="${W}" height="96" fill="${nuit ? '#e8c9a0' : '#d8f5a2'}"/><path d="M${x0} ${G} L${xb} ${G - H} V${G} Z" fill="#fff3b0" opacity=".85"/><path d="M0 ${G} H${W}" stroke="${INK}" stroke-width="3"/>`;
    if (o.grand === 'arbre') s += `<path d="M${xb} ${G} V${G - H + 40}" stroke="#7a4a1d" stroke-width="13"/><path d="M${xb - 46} ${G - 66} Q${xb - 56} ${G - 112} ${xb - 28} ${G - 130} Q${xb - 22} ${G - H} ${xb} ${G - H} Q${xb + 26} ${G - H} ${xb + 28} ${G - 130} Q${xb + 56} ${G - 112} ${xb + 46} ${G - 66} Z" fill="#69b34c" stroke="${INK}" stroke-width="3"/>`;
    if (o.grand === 'tour') s += `<path d="M${xb} ${G} V${G - H} H${xb + 46} V${G} Z" fill="#b8a9c9" stroke="${INK}" stroke-width="3"/><path d="M${xb - 0} ${G - H} v-14 h10 v14 h8 v-14 h10 v14 h8 v-14 h10 v14" fill="#b8a9c9" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${xb + 16} ${G - 120} h14 v26 h-14 Z" fill="${INK}"/>`;
    if (nuit) s += `<path d="M${xb} ${G} V${G - H - 16}" stroke="${INK}" stroke-width="9"/><path d="M${xb} ${G - 2} V${G - H}" stroke="#fff" stroke-width="4"/>`;
    if (o.petit === 'marionnette' && o.sil) { const w = Math.min(90, hp * o.sil[1]); s += `<image href="${o.sil[0]}" x="${n1(xm - w / 2)}" y="${n1(G - hp)}" width="${n1(w)}" height="${n1(hp)}" opacity=".5"/>`; }
    s += `<path d="M${n1(xm)} ${G} V${n1(G - hp)}" stroke="${INK}" stroke-width="${o.petit === 'poteau' ? 10 : 6}" stroke-linecap="round"/>${o.petit === 'poteau' ? `<path d="M${n1(xm)} ${G - 2} V${n1(G - hp + 2)}" stroke="#c98b4a" stroke-width="5"/>` : ''}`;
    s += `<path d="M${x0} ${G} L${xb} ${G - H}" stroke="#e67700" stroke-width="3.4"/>`;
    if (nuit) s += `<circle cx="${x0}" cy="${G - 1}" r="17" fill="#ffd43b" opacity=".45"/><circle cx="${x0}" cy="${G - 1}" r="8" fill="#ffd43b" stroke="${INK}" stroke-width="3"/>`;
    const fl = (a, b, y) => `<path d="M${n1(a)} ${y} H${n1(b)} M${n1(a + 9)} ${y - 5} L${n1(a)} ${y} l9 5 M${n1(b - 9)} ${y - 5} L${n1(b)} ${y} l-9 5" stroke="${COTE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (ct.SM != null) s += fl(x0, xm, G + 32) + t((x0 + xm) / 2, G + 52, ct.SM, cote(ct.SM));
    if (ct.SB != null) s += fl(x0, xb, G + 66) + t((x0 + xb) / 2 + 40, G + 86, ct.SB, cote(ct.SB));
    if (ct.MN != null) s += t(xm + 10, G - Math.max(14, hp * .36), ct.MN, cote(ct.MN), 'ob-mes', 'start');
    if (ct.BC != null) s += t(xb - (o.grand === 'arbre' ? 52 : 12), G - 44, ct.BC, cote(ct.BC), 'ob-mes', 'end');
    [['S', x0 - 24, G - 6], ['M', xm, G + 21], ['N', xm - 12, G - hp - 8], ['B', xb, G + 21], ['C', xb + (o.grand === 'tour' ? -14 : 18), G - H - 4]].forEach(([z, x, y]) => { s += t(x, y, n[z], INK, 'ob-nom'); });
    return `<svg class="om-fig om-sol" viewBox="0 12 ${W} 308" fill="none" role="img" aria-label="${o.aria || 'Deux objets verticaux et le rayon qui passe par leurs sommets'}">${s}</svg>`;
  }

  /* ================= Partager un segment =================
     partage({ nb (graduations), q (graduation reliée à B), p (parallèle), tout, clic, choisis }) */
  function partage(o) {
    const A = [40, 250], B = [440, 250], u = [40, -29.5], nb = o.nb || 7, pt = i => [A[0] + u[0] * i, A[1] + u[1] * i], M = i => [A[0] + (B[0] - A[0]) * i / o.q, A[1]];
    const li = (a, b, c, w, d = '', cl = '') => `<path d="M${n1(a[0])} ${n1(a[1])} L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}${cl ? ` class="${cl}"` : ''}/>`;
    const nomP = (x, y, t, c = INK) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="middle" font-size="23" fill="${c}" stroke="#fff" stroke-width="5" class="ob-nom">${t}</text>`;
    const haut = pt(nb + .6)[1] - 24;   // la vue est coupée juste au-dessus de la demi-droite
    let s = `<rect y="${n1(haut)}" width="480" height="${n1(300 - haut)}" fill="#fff8ea"/>`;
    if (o.tout) for (let i = 1; i < o.q; i++) if (i !== o.p) s += li(pt(i), M(i), '#adb5bd', 2.4, '6 6') + `<circle cx="${n1(M(i)[0])}" cy="250" r="4" fill="#868e96"/>`;
    s += li(A, B, '#a61e4d', 8) + li(A, pt(nb + .6), INK, 3);
    if (o.relie) s += li(pt(o.q), B, BLEU, 4.5, '', o.neuf === 'q' ? 'om-trace' : '');
    if (o.pose) s += li(pt(o.p), M(o.p), BLEU, 4.5, '', o.neuf === 'p' ? 'om-trace' : '') + `<circle cx="${n1(M(o.p)[0])}" cy="250" r="8" fill="#f2b632" stroke="${INK}" stroke-width="3"/>` + nomP(M(o.p)[0], 284, 'M');
    s += `<circle cx="40" cy="250" r="5" fill="${INK}"/><circle cx="440" cy="250" r="5" fill="${INK}"/>${nomP(30, 284, 'A')}${nomP(448, 284, 'B')}${nomP(pt(nb + .6)[0] + 14, pt(nb + .6)[1] + 4, 'x')}`;
    for (let i = 1; i <= nb; i++) { const [x, y] = pt(i), on = (o.relie && i === o.q) || (o.pose && i === o.p), ko = (o.faux || []).includes(i); s += `<g${o.clic ? ` class="om-cran" data-p="${i}" role="button" tabindex="0" aria-label="Repère ${i}"` : ''}><circle cx="${n1(x)}" cy="${n1(y)}" r="20" fill="#000" fill-opacity="0"/><circle class="om-rond" cx="${n1(x)}" cy="${n1(y)}" r="13" fill="${on ? '#ffd43b' : ko ? '#ffc9c9' : '#fff'}" stroke="${INK}" stroke-width="3"/><text x="${n1(x)}" y="${n1(y + 6)}" text-anchor="middle" font-size="17" fill="${INK}" class="ob-mes">${i}</text></g>`; }
    return `<svg class="om-fig om-partage" viewBox="0 ${n1(haut)} 480 ${n1(300 - haut)}" fill="none" role="${o.clic ? 'group' : 'img'}" aria-label="Un segment AB et une demi-droite graduée régulièrement à partir de A">${s}</svg>`;
  }

  /* ================= Réponses tapées ================= */
  const long = (x, msgs = {}) => MJ.Aire.nb(x, msgs, { genre: 'L' });
  /* quotient : 0,4 = 2/5 = 4/10 = 40 % */
  const quo = (p, q, msg = '') => { const [a, b] = reduce(Math.round(p * 100), Math.round(q * 100)); return { rep: Number.isInteger(a * 100 / b) ? fmt(a / b) : `${a}/${b}`, check: s => { const r = lireNombre(s); return !r ? { ok: false, msg: 'Écris un nombre : fraction ou décimal.' } : memeValeur(r, a, b) ? { ok: true } : { ok: false, msg: r.n * a === r.d * b ? 'Tu as inversé le quotient.' : Math.abs(r.n / r.d - a / b) < .01 ? 'Donne la valeur exacte : une fraction, pas un arrondi.' : msg }; } }; };
  const segt = (s, msg = '') => { const x = [...s].sort().join(''); return { rep: s, check: v => { const t = String(v).toUpperCase().replace(/[^A-Z]/g, ''); return t.length !== 2 ? { ok: false, msg: 'Écris deux lettres.' } : { ok: [...t].sort().join('') === x, msg }; } }; };
  const ouinon = (b, msg = '') => ({ rep: b ? 'oui' : 'non', check: s => { const t = String(s).trim().toLowerCase(), o = /^(oui|o|vrai)$/.test(t), z = /^(non|n|faux)$/.test(t); return o || z ? { ok: o === b, msg } : { ok: false, msg: 'Réponds par oui ou non.' }; } });

  MJ.Omb = { INK, BLEU, ORANGE, ROUGE, VERT, K, fmt, seg, nom, quot, val, fr, para, droites, dans, tri, noms, cas, mesures, calcul, comparer, fig, leg, sol, partage, long, quo, segt, ouinon, mot };

  /* ================= Glisser-déposer : quel outil choisir ? ================= */
  C.triCategories = [
    { id: 'th', label: 'Théorème', hint: 'je calcule une longueur' },
    { id: 'rec', label: 'Réciproque', hint: 'elles sont parallèles' },
    { id: 'con', label: 'Conséquence', hint: 'elles ne sont pas parallèles' }
  ];
  C.triItems = (nb = 12) => shuffle(['th', 'rec', 'con'].flatMap(c => [c, c, c, c])).slice(0, nb).map(cat => {
    const n = noms(), m = mesures(cat !== 'con', { k: pick([[1, 2], [1, 3], [1, 4], [2, 3]]) }), L = m.L, th = cat === 'th', e = k => `${nom(n, k)} = ${fmt(L[k])}`;
    return { cat, html: `${fig({ n, k: m.k, dN: th ? 0 : pick([-.03, .03]), para: th, fs: 30, sens: pick(['gauche', 'droite']), classe: 'om-fig-tri' })}<small>${th ? `${para(n)}<br>${e('SM')} ; ${e('SB')}<br>${e('SN')} ; ${nom(n, 'SC')} = ?` : `${e('SM')} ; ${e('SB')}<br>${e('SN')} ; ${e('SC')}<br>${para(n)} ?`}</small>`,
      why: th ? `On sait que ${para(n)} et on cherche une longueur : c’est le théorème.` : cat === 'rec' ? `${comparer(n, m)} Les droites sont parallèles : c’est la réciproque.` : `${comparer(n, m)} Les droites ne sont pas parallèles : c’est la conséquence du théorème.` };
  });
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout est prêt en coulisses !', parfait: 'Aucune erreur : quel régisseur !', reste: 'Plans', unite: 'plan',
    consigne: 'Quel outil pour ce plan ? Une longueur à calculer, ou deux quotients à comparer ? Glisse-le dans la bonne malle.',
    choisir: 'Choisis maintenant une malle.', rate: 'Pas cette malle !', nomCible: 'Malle'
  };

  /* ================= Bulles ================= */
  const b = t => `<span class="om-bul${String(t).replace(/<[^>]*>/g, '').length > 8 ? ' om-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => { const vus = new Set([String(bon)]), f = shuffle(faux.map(String)).filter(x => !vus.has(x) && vus.add(x)).slice(0, 3); return shuffle([{ html: b(bon), good: true }, ...f.map(x => ({ html: b(x), good: false }))]); };
  const A = noms('AMNBC'), PQ = quot(A, 'MN', 'BC');
  const thales = '<small>(MN) ∥ (BC), M ∈ [AB], N ∈ [AC]</small><br>';
  const FACILES = [[1, 2], [1, 3], [1, 4], [1, 5]];   // un petit côté 2, 3, 4 ou 5 fois plus court : calcul de tête immédiat
  const QB = [
    () => { const { q, L } = cas({ k: pick(FACILES) }); return { q: `${thales}AM = ${L.SM}, AB = ${L.SB}, AN = ${L.SN}. AC = ?`, why: `AC = ${L.SN} × ${L.SB} ÷ ${L.SM} = ${L.SC}.`, choices: choix(L.SC, [L.SC + 1, L.SN + L.SB - L.SM === L.SC ? L.SC + 2 : L.SN + L.SB - L.SM, L.NC, L.SC + q]) }; },
    () => { const { q, L } = cas({ k: pick(FACILES) }); return { q: `${thales}AM = ${L.SM}, AB = ${L.SB}, BC = ${L.BC}. MN = ?`, why: `MN = ${L.BC} × ${L.SM} ÷ ${L.SB} = ${L.MN}.`, choices: choix(L.MN, [L.MN + 1, L.BC - L.MN, L.BC, L.MN + q]) }; },
    () => { const [p, q] = pick(K), k = pick([2, 3, 4]); return { q: `AM = ${p * k} et AB = ${q * k} :<br>${quot(A, 'SM', 'SB')} = ?`, why: `${p * k}/${q * k} = ${p}/${q}.`, choices: choix(frac(p, q), [frac(q, p), frac(p, q + p), frac(p + 1, q + 1)]) }; },
    () => ({ q: `${thales}${quot(A, 'SM', 'SB')} = ${quot(A, 'SN', 'SC')} = ?`, why: 'Petit triangle en haut, grand triangle en bas : MN/BC.', choices: choix(PQ, [quot(A, 'BC', 'MN'), quot(A, 'MB', 'NC'), quot(A, 'SM', 'MN')]) }),
    () => { const [x, y] = pick([[2, 3], [3, 5], [4, 6], [5, 5], [6, 2], [3, 9]]); return { q: `M ∈ [AB], AM = ${x} et MB = ${y} :<br>AB = ?`, why: `AB = AM + MB = ${x + y}.`, choices: choix(x + y, [y, x * y, Math.abs(y - x) || 1, x + y + 1]) }; },
    () => { const egal = Math.random() < .5, { L } = mesures(egal, { k: pick([[1, 2], [1, 3], [2, 3], [1, 4]]) }); return { q: `${val(L.SM, L.SB)} et ${val(L.SN, L.SC)} :<br>ces quotients sont…`, why: `${L.SM} × ${L.SC} = ${L.SM * L.SC} et ${L.SB} × ${L.SN} = ${L.SB * L.SN}.`, choices: choix(egal ? 'égaux' : 'différents', [egal ? 'différents' : 'égaux']) }; },
    () => ({ q: 'Quotients égaux :<br>les droites sont…', why: 'C’est la réciproque du théorème de Thalès.', choices: choix('parallèles', ['sécantes', 'perpendiculaires']) }),
    () => ({ q: 'Quotients différents :<br>les droites…', why: 'C’est la conséquence du théorème.', choices: choix('ne sont pas parallèles', ['sont parallèles', 'sont confondues']) }),
    () => ({ q: 'Pour prouver que deux droites<br>sont parallèles, j’utilise…', why: 'Des longueurs vers le parallélisme : la réciproque.', choices: choix('la réciproque', ['le théorème', 'la moyenne']) }),
    () => { const k = pick([2, 3, 4, 5, 10]); return { q: `Longueurs multipliées par ${k} :<br>l’aire est multipliée par…`, why: `L’aire est multipliée par ${k}² = ${k * k}.`, choices: choix(k * k, [k === 2 ? 8 : 2 * k, k, k * k + k]) }; },
    () => { const k = pick([2, 3, 5]), a = pick([30, 40, 50]); return { q: `Agrandissement de rapport ${k} :<br>un angle de ${a}° devient…`, why: 'Les angles ne changent pas.', choices: choix(`${a}°`, [`${a * k}°`, `${a + k}°`, `${a * k * k}°`]) }; },
    () => { const [k, t] = pick([['0,5', 0], ['0,2', 0], ['3', 1], ['1,5', 1], ['2,5', 1], ['0,75', 0]]); return { q: `On multiplie les longueurs par ${k} :<br>c’est…`, why: t ? `${k} > 1 : agrandissement.` : `${k} < 1 : réduction.`, choices: choix(t ? 'agrandis-<br>sement' : 'réduction', [t ? 'réduction' : 'agrandis-<br>sement']) }; },
    () => { const h = pick([1, 1.5, 2]), s = pick([2, 3, 4]), m = pick([2, 3, 4, 5]); return { q: `Un bâton de ${fmt(h)} m a une ombre de ${s} m.<br>Ombre de l’arbre : ${s * m} m. Sa hauteur ?`, why: `Ombre ${m} fois plus longue : ${m} × ${fmt(h)} = ${fmt(h * m)} m.`, choices: choix(`${fmt(h * m)} m`, [`${fmt(h + s * m - s + 7)} m`, `${fmt(h * m + 2)} m`, `${fmt(h * s * m + 1)} m`]) }; },
    () => { const x = pick([6, 8, 10, 12, 14]); return { q: `I milieu de [AB], J milieu de [AC],<br>BC = ${x} cm : IJ = ?`, why: `Rapport 1/2 : IJ = ${x / 2} cm.`, choices: choix(`${x / 2} cm`, [`${x} cm`, `${x * 2} cm`, `${x / 2 + 1} cm`]) }; }
  ];
  C.QB = QB;
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du spectacle', intro: 'La machine à bulles s’est emballée ! Une question s’affiche en haut : vise avec le projecteur la bulle qui porte la bonne réponse.',
    feu: '🎭 Lever de rideau !', perdu: 'Le projecteur a grillé !', fini: 'Le rideau tombe !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch13'] = C;
})(window.MJ);
