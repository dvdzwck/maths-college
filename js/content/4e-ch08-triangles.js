/* Contenu du chapitre 8 de 4e « Triangles égaux » (univers « L’Atelier des vitraux jumeaux »).
   Ce fichier contient :
   - MJ.Verre : triangles à l'échelle à partir de leurs côtés (T = { c: [côtés], a: [angles] }, le côté i est en face du sommet i),
     poses tournées ou retournées (poser, duo), figures codées et cotées en SVG (fig), paires de triangles codées selon les cas d'égalité (paire),
     configurations classiques des démonstrations (CONFIGS, config : cerf-volant, triangle isocèle, rivière, parallélogramme, médiatrice…),
     animation de superposition (superposer) ;
   - le jeu de tri (quel cas d'égalité ?) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David). Seuls calculs : des sommes d'angles simples.
   Source : la leçon de David « [cours]Triangles egaux.pdf » (Drive, 4e, chapitre 8). À charger après MJ.Angl, MJ.Ciel, MJ.Med et MJ.Aire. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { dist, vers, sur, milieu, dSegment, T, mot, nota } = MJ.Ciel;
  const { ang, mes, nomAngle } = MJ.Angl;
  const RAD = Math.PI / 180, INK = '#2a2140', ROUGE = '#c2255c', BLEU = '#1864ab', VERT = '#2b8a3e', JAUNE = '#ffd97a', CIEL = '#9fdcf5';
  const COUL = ['', ROUGE, BLEU, VERT];                        // couleur du codage n° 1, 2, 3
  const VERRES = ['#e8590c', '#1c7ed6', '#2f9e44', '#c2255c', '#7048e8', '#f2b01e', '#0c8599'];
  const n1 = x => Math.round(x * 10) / 10, xy = p => `${n1(p[0])} ${n1(p[1])}`;

  /* ================= Triangles ================= */
  const angles = ([a, b, c]) => { const f = (x, y, z) => Math.acos((y * y + z * z - x * x) / (2 * y * z)) / RAD; return [f(a, b, c), f(b, a, c), f(c, a, b)]; };
  /* côtés entiers dont les angles sont presque entiers, et bien différents */
  const TRIS = [[4, 5, 6], [5, 7, 8], [5, 8, 9], [6, 9, 10], [7, 8, 10], [7, 9, 10], [7, 11, 12], [9, 11, 12]].map(c => ({ c, a: angles(c).map(Math.round) }));
  const deCotes = c => ({ c, a: angles(c) });
  /* deux côtés p, q et l'angle entre eux : le troisième côté est en face du sommet 0 */
  const deCAC = (p, q, A) => deCotes([Math.sqrt(p * p + q * q - 2 * p * q * Math.cos(A * RAD)), p, q]);
  const melange = t => { const o = shuffle([0, 1, 2]); return { c: o.map(i => t.c[i]), a: o.map(i => t.a[i]) }; };
  const tirer = () => melange(pick(TRIS));
  const NOMS = ['ABC', 'DEF', 'RST', 'KLM', 'MNP', 'GHI', 'EFG', 'UVW'];
  /* deux noms sans lettre commune ; dans le second, la lettre i est homologue de la lettre i du premier */
  const deuxNoms = () => { let a, b; do { [a, b] = shuffle(NOMS); } while ([...a].some(l => b.includes(l))); return [a, shuffle([...b]).join('')]; };
  const co = (p, q) => (p < q ? p + q : q + p);
  const autres = i => [0, 1, 2].filter(k => k !== i);
  const cote = (N, i) => autres(i).map(k => N[k]).join('');                       // côté en face du sommet i
  const angle = (N, i) => { const [p, q] = autres(i); return N[p] + N[i] + N[q]; };
  const tr = N => [...N].sort().join('');

  /* sommets du triangle (côtés en unités), tourné de rot degrés, retourné si flip ; y vers le bas */
  function poser(t, rot = 0, flip = false) {
    const A = angles(t.c)[0] * RAD, P = [[0, 0], [t.c[2], 0], [t.c[1] * Math.cos(A), -t.c[1] * Math.sin(A)]], r = rot * RAD;
    return P.map(([x, y]) => { if (flip) x = -x; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; });
  }
  const boite = P => { const X = P.map(p => p[0]), Y = P.map(p => p[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)]; };
  /* plusieurs triangles à la même échelle, chacun centré dans sa case [x, y, largeur, hauteur] ; m : marge */
  function placer(L, m) {
    const k = Math.min(...L.map(({ P, z }) => { const b = boite(P); return Math.min((z[2] - 2 * m) / b[2], (z[3] - 2 * m) / b[3]); }));
    return L.map(({ P, z }) => { const b = boite(P); return P.map(p => [z[0] + z[2] / 2 + (p[0] - b[0] - b[2] / 2) * k, z[1] + z[3] / 2 + (p[1] - b[1] - b[3] / 2) * k]); });
  }
  const ROTS = [70, 100, 130, 160, 180, 200, 230, 260, 290];
  /* deux triangles côte à côte (ou l'un sous l'autre : debout). o : { w, h, m, debout, t2, rot2, flip2 } */
  function duo(t, o = {}) {
    const W = o.w || 640, H = o.h || 320, m = o.m || 46, d = o.debout, z = d ? [[0, 0, W, H / 2], [0, H / 2, W, H / 2]] : [[0, 0, W / 2, H], [W / 2, 0, W / 2, H]];
    const [P1, P2] = placer([{ P: poser(t, o.rot1 == null ? pick([0, 0, 12, -12]) : o.rot1), z: z[0] }, { P: poser(o.t2 || t, o.rot2 == null ? pick(ROTS) : o.rot2, o.flip2 == null ? Math.random() < .5 : o.flip2), z: z[1] }], m);
    return { W, H, P1, P2 };
  }

  /* ================= Figures =================
     fig({ w, h, pts: { A: [x, y] }, polys: [{ p: ['A','B','C'], c, op }], segs: [{ p: ['A','B'], c, w, dash, id }],
           ticks: [['A','B', n]], arcs: [{ s, p, q (sommet puis deux côtés), n, c, txt, id, r }], droits: [['S','P','Q']],
           mes: [{ p: ['A','B'], txt, c, hors: [x, y] (le texte s'écarte de ce point) }], points: [{ p, id }] (sommets à toucher),
           fs, noms: false (sans lettres), fond, sous, plus, classe, aria })
     Un point dont le nom commence par « _ » n'a pas de lettre. Les éléments avec un id se touchent (data-p). */
  function fig(o) {
    const W = o.w || 340, H = o.h || 220, fs = o.fs || 20, k = fs / 20, P = o.pts, pt = n => (typeof n === 'string' ? P[n] : n), touch = (id, nom) => (id ? ` class="vx-touche" data-p="${id}" role="button" tabindex="0" aria-label="${nom}"` : '');
    const murs = (o.segs || []).map(s => s.p.map(pt));
    let bas = '', haut = '';
    const places = [];
    (o.polys || []).forEach(q => { bas += `<path d="M${q.p.map(n => xy(pt(n))).join(' L')} Z" fill="${q.c || JAUNE}" fill-opacity="${q.op == null ? .75 : q.op}"${q.cl ? ` class="${q.cl}"` : ''}/>`; });
    (o.segs || []).forEach(s => {
      const [a, b] = s.p.map(pt), L = `x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke-linecap="round"`;
      bas += `<g${touch(s.id, `côté ${s.nom || ''}`)}>${s.id ? `<line ${L} stroke="transparent" stroke-width="44"/>` : ''}<line class="vx-trait" ${L} stroke="${s.c || INK}" stroke-width="${s.w || 3.5}"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}/></g>`;
    });
    (o.arcs || []).forEach(g => {
      const S = pt(g.s), u = vers(S, pt(g.p)), v = vers(S, pt(g.q)), c = g.c || COUL[g.n] || ROUGE, n = g.n || 1, om = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))), r = Math.min(g.r || fs * 1.15, dist(S, pt(g.p)) * .4, dist(S, pt(g.q)) * .4), sens = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
      const arc = R => `M${xy(sur(S, u, R))} A${n1(R)} ${n1(R)} 0 0 ${sens} ${xy(sur(S, v, R))}`, w = vers([0, 0], [u[0] + v[0], u[1] + v[1]]);
      bas += `<g${touch(g.id, `angle ${g.nom || ''}`)}>${g.id ? `<path d="M${xy(S)} L${xy(sur(S, u, r * 1.9))} A${n1(r * 1.9)} ${n1(r * 1.9)} 0 0 ${sens} ${xy(sur(S, v, r * 1.9))} Z" fill="transparent"/>` : ''}<path class="vx-secteur" d="${arc(r).replace('M', `M${xy(S)} L`)} Z" fill="${c}" fill-opacity="${g.op || .3}"/>${Array.from({ length: n }, (_, i) => `<path class="vx-arc" d="${arc(r + i * 4.6 * k)}" fill="none" stroke="${c}" stroke-width="${n1(2.8 * k)}"/>`).join('')}</g>`;
      if (g.txt != null) {   // assez loin du sommet pour tenir entre les deux côtés
        const l = String(g.txt).length * fs * .26, D = Math.max(r + (n - 1) * 4.6 * k + fs * .75, (l + fs * .32) / Math.tan(om / 2)), q = sur(S, w, Math.min(D, r + fs * 2.6));
        haut += `<text x="${n1(q[0])}" y="${n1(q[1] + fs * .34)}" text-anchor="middle" font-size="${n1(fs * .92)}" fill="${c}" stroke="#fff" stroke-width="${n1(4.5 * k)}" class="ob-mes">${g.txt}</text>`; places.push(q);
      }
    });
    (o.droits || []).forEach(([s, p, q, c]) => { bas += MJ.Med.angleDroit(pt(s), pt(p), pt(q), c || ROUGE, 13 * k); });
    (o.ticks || []).forEach(([a, b, n, c]) => {
      const p = pt(a), q = pt(b), u = vers(p, q), m = milieu(p, q);
      for (let i = 0; i < n; i++) { const x = sur(m, u, (i - (n - 1) / 2) * 6.5 * k), e = 8 * k; haut += `<line x1="${n1(x[0] + u[1] * e)}" y1="${n1(x[1] - u[0] * e)}" x2="${n1(x[0] - u[1] * e)}" y2="${n1(x[1] + u[0] * e)}" stroke="${c || COUL[n]}" stroke-width="${n1(3.2 * k)}" stroke-linecap="round" pointer-events="none"/>`; }
    });
    (o.mes || []).forEach(z => {
      const [a, b] = z.p.map(pt), m = milieu(a, b), u = vers(a, b), l = String(z.txt).length * fs * .27;
      let v = [-u[1], u[0]]; if (z.hors && v[0] * (m[0] - z.hors[0]) + v[1] * (m[1] - z.hors[1]) < 0) v = [-v[0], -v[1]];
      const q = sur(m, v, 11 * k + Math.abs(v[0]) * l + Math.abs(v[1]) * fs * .5); places.push(q);
      haut += `<text x="${n1(q[0])}" y="${n1(q[1] + fs * .34)}" text-anchor="middle" font-size="${fs}" fill="${z.c || INK}" stroke="#fff" stroke-width="${n1(5 * k)}" class="ob-mes">${z.txt}</text>`;
    });
    if (o.noms !== false) Object.keys(P).filter(n => n[0] !== '_').forEach(n => {
      let best = null;
      for (let i = 0; i < 16; i++) {
        const a = i * 22.5 * RAD, q = sur(P[n], [Math.cos(a), Math.sin(a)], fs * .92);
        let s = q[0] < fs * .5 || q[0] > W - fs * .5 || q[1] < fs * .55 || q[1] > H - fs * .55 ? -100 : 0, m = 60;
        murs.forEach(([p1, p2]) => { m = Math.min(m, dSegment(q, p1, p2)); }); places.forEach(p => { m = Math.min(m, dist(q, p) - fs * .7); });
        s += m; if (!best || s > best.s + .01) best = { q, s };
      }
      places.push(best.q);
      haut += `<text x="${n1(best.q[0])}" y="${n1(best.q[1] + fs * .34)}" text-anchor="middle" font-size="${n1(fs * 1.08)}" fill="${INK}" stroke="#fff" stroke-width="${n1(5 * k)}" class="ob-nom">${n}</text>`;
    });
    (o.points || []).forEach(z => { const p = pt(z.p); haut += `<g${touch(z.id, `sommet ${z.nom || ''}`)}>${z.id ? `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(26 * k)}" fill="transparent"/>` : ''}<circle class="vx-pt" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(8 * k)}" fill="${z.c || '#fff'}" stroke="${INK}" stroke-width="${n1(3 * k)}"/></g>`; });
    return `<svg class="ob-fig vx-fig ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="${o.clic ? 'group' : 'img'}" aria-label="${o.aria || 'Figure de géométrie'}">${o.fond === false ? '' : `<rect width="${W}" height="${H}" rx="10" fill="${o.fond || '#fff'}"/>`}${o.sous || ''}${bas}${haut}${o.plus || ''}</svg>`;
  }

  /* Un triangle prêt à dessiner : P (3 sommets), N (nom), c (verre),
     ticks : { i: n }, arcs : { i: n }, mc : { i: texte } (côtés), ma : { i: texte } (angles), ids : { c, a, s } préfixe des éléments à toucher,
     cc : { i: couleur } (côtés), ca : { i: couleur } (angles) */
  function piece(z) {
    const N = [...(z.N || `${z.cle || 'u'}`.repeat(3))].map((l, i) => (z.N ? l : `_${z.cle || ''}${i}`)), P = z.P, G = [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3), id = (t, i) => (z.ids && z.ids.includes(t) ? `${z.cle || ''}${t}${i}` : null), O = { pts: {}, polys: [{ p: N, c: z.c || JAUNE, op: z.op, cl: z.cl }], segs: [], ticks: [], arcs: [], mes: [], points: [] };
    N.forEach((n, i) => {
      const [p, q] = autres(i).map(j => N[j]), nm = z.N ? cote(z.N, i) : '', cc = (z.cc || {})[i], ca = (z.ca || {})[i];
      O.pts[n] = P[i];
      O.segs.push({ p: [p, q], id: id('c', i), nom: nm, c: cc, w: cc ? 7 : 3.5 });
      if ((z.ticks || {})[i]) O.ticks.push([p, q, z.ticks[i]]);
      if ((z.mc || {})[i] != null) O.mes.push({ p: [p, q], txt: z.mc[i], hors: G, c: cc });
      if ((z.arcs || {})[i] || (z.ma || {})[i] != null || ca || id('a', i)) O.arcs.push({ s: n, p, q, n: (z.arcs || {})[i] || 1, c: ca || ((z.arcs || {})[i] ? null : z.coulA || '#8a5a00'), txt: (z.ma || {})[i], id: id('a', i), nom: z.N ? angle(z.N, i) : '', op: ca ? .6 : null, r: z.r });
      if ((z.cs || {})[i] || id('s', i)) O.points.push({ p: n, id: id('s', i), nom: z.N ? z.N[i] : '', c: (z.cs || {})[i] });
    });
    return O;
  }
  const unir = L => { const R = { pts: {} }; L.forEach(o => { Object.assign(R.pts, o.pts); ['polys', 'segs', 'ticks', 'arcs', 'mes', 'points', 'droits'].forEach(k => { R[k] = [...(R[k] || []), ...(o[k] || [])]; }); }); return R; };
  /* deux triangles dans une même figure : figDuo(D, z1, z2, options de fig) */
  const figDuo = (D, z1, z2, o = {}) => fig(Object.assign({ w: D.W, h: D.H }, unir([piece(Object.assign({ P: D.P1, cle: 'u' }, z1)), piece(Object.assign({ P: D.P2, cle: 'v', c: CIEL }, z2))]), o));

  /* ================= Superposition animée =================
     Fait glisser, tourner et se retourner le triangle P1 jusque sur P2 (sommet i sur sommet i), dans le svg déjà affiché. */
  function superposer(svg, P1, P2, fin) {
    if (!svg) return;
    const g = P => [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3), G1 = g(P1), G2 = g(P2), sg = P => (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0]), f = sg(P1) * sg(P2) < 0 ? -1 : 1;
    const a1 = Math.atan2(P1[0][1] - G1[1], P1[0][0] - G1[0]), a2 = Math.atan2(P2[0][1] - G2[1], P2[0][0] - G2[0]);
    let th = a2 - f * a1; while (th > Math.PI) th -= 2 * Math.PI; while (th < -Math.PI) th += 2 * Math.PI;
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    Object.entries({ fill: JAUNE, 'fill-opacity': .72, stroke: ROUGE, 'stroke-width': 4, 'stroke-linejoin': 'round', 'pointer-events': 'none' }).forEach(([k, v]) => el.setAttribute(k, v));
    svg.append(el);
    const pas = k => { const e = k * k * (3 - 2 * k), s = 1 + (f - 1) * e, t = th * e, c = [0, 1].map(j => G1[j] + (G2[j] - G1[j]) * e); el.setAttribute('d', 'M' + P1.map(p => { const x = p[0] - G1[0], y = (p[1] - G1[1]) * s; return xy([c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)]); }).join(' L') + ' Z'); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pas(1); return fin && fin(); }
    const t0 = performance.now(), D = 1300;
    (function tour(t) { const k = Math.min(1, Math.max(0, (t - t0) / D)); pas(k); if (!el.isConnected) return; k < 1 ? requestAnimationFrame(tour) : fin && fin(); })(t0);
  }

  /* ================= Les trois cas ================= */
  const CAS = { CCC: 'trois côtés', CAC: 'un angle entre deux côtés', ACA: 'un côté entre deux angles' };
  const NUM = { CCC: '1er', CAC: '2e', ACA: '3e' };
  /* Deux triangles codés. sorte : CCC, CAC, ACA (forcément égaux), AAA, CCA, DEUX (on ne peut pas conclure : les triangles dessinés sont différents) */
  function paire(sorte, o = {}) {
    let t = o.t || tirer(), t2 = t, ticks = {}, arcs = {};
    const i = o.i == null ? rand(0, 2) : o.i, [j, k] = autres(i);
    if (sorte === 'CCC') ticks = { 0: 1, 1: 2, 2: 3 };
    else if (sorte === 'CAC') { ticks = { [j]: 1, [k]: 2 }; arcs = { [i]: 1 }; }
    else if (sorte === 'ACA') { ticks = { [i]: 1 }; arcs = { [j]: 1, [k]: 2 }; }
    else if (sorte === 'AAA') { t2 = { c: t.c.map(x => x * .66), a: t.a }; arcs = { 0: 1, 1: 2, 2: 3 }; }
    else if (sorte === 'CCA') { const c = pick([[5, 8, 9], [6, 9, 10], [7, 11, 12]]); t = deCotes(c); t2 = deCotes([c[0], c[1], 2 * c[1] * Math.cos(t.a[0] * RAD) - c[2]]); ticks = { 0: 1, 1: 2 }; arcs = { 0: 1 }; }
    else { t = deCotes(pick([[5, 7, 8], [7, 9, 10], [6, 9, 10]])); t2 = deCAC(t.c[1] * .62, t.c[2], t.a[0]); ticks = { 2: 1 }; arcs = { 0: 1 }; }
    const D = duo(t, Object.assign({ t2 }, o));
    return { sorte, t, t2, D, ok: !!CAS[sorte], svg: figDuo(D, Object.assign({ ticks, arcs, r: o.r }, o.z1), Object.assign({ ticks, arcs, r: o.r }, o.z2), Object.assign({ classe: o.classe, fs: o.fs, noms: o.noms, fond: o.fond, aria: 'Deux triangles codés' })) };
  }
  const NON = {
    AAA: 'Trois angles ne suffisent pas : même forme, mais pas forcément la même taille.',
    CCA: 'L’angle n’est pas compris entre les deux côtés : on ne peut pas conclure.',
    DEUX: 'Deux informations ne suffisent pas : il en faut trois.'
  };
  const OUI = { CCC: 'Les trois côtés ont deux à deux la même longueur.', CAC: 'L’angle est compris entre les deux côtés.', ACA: 'Le côté est compris entre les deux angles.' };

  /* ================= Configurations des démonstrations =================
     t1[i] est homologue de t2[i]. faits : [type 's' (côté) ou 'a' (angle), dans t1, dans t2, justification] */
  const J = { commun: 'côté commun', opp: 'angles opposés par le sommet', droit: 'angles droits', para: 'côtés opposés d’un parallélogramme', rect: 'côtés opposés d’un rectangle', alt: 'angles alternes-internes', enonce: 'd’après l’énoncé' };
  const parag = { pts: { E: [40, 185], F: [230, 185], G: [300, 50], H: [110, 50] }, segs: ['EF', 'FG', 'GH', 'HE', 'EG'], t1: 'EFG', t2: 'GHE', sets: ['EFGH', 'ABCD', 'KLMN'] };
  const CONFIGS = {
    cerf: { nom: 'Le cerf-volant', sets: ['ABCD', 'EFGH', 'KLMN'], pts: { A: [50, 112], B: [125, 32], C: [300, 112], D: [125, 192] }, segs: ['AB', 'BC', 'CD', 'DA', 'AC'], t1: 'ABC', t2: 'ADC', cas: 'CCC', enonce: '$ABCD$ est un cerf-volant : $AB$ = $AD$ et $CB$ = $CD$.', faits: [['s', 'AB', 'AD', J.enonce], ['s', 'CB', 'CD', J.enonce], ['s', 'AC', 'AC', J.commun]] },
    iso: { nom: 'Le triangle isocèle', sets: ['ABCM', 'RSTM', 'EFGM'], pts: { A: [170, 34], B: [70, 185], C: [270, 185], M: [170, 185] }, segs: ['AB', 'AC', 'BM', 'MC', 'AM'], t1: 'ABM', t2: 'ACM', cas: 'CCC', enonce: '$ABC$ est isocèle en $A$ et $M$ est le milieu de $[BC]$.', faits: [['s', 'AB', 'AC', '$ABC$ est isocèle en $A$'], ['s', 'BM', 'CM', '$M$ est le milieu de $[BC]$'], ['s', 'AM', 'AM', J.commun]] },
    croix: { nom: 'Les baguettes croisées', sets: ['ABCDO', 'EFGHO', 'KLMNO'], pts: { A: [60, 68], B: [280, 156], C: [105, 184], D: [235, 40], O: [170, 112] }, segs: ['AB', 'CD', 'AC', 'BD'], t1: 'OAC', t2: 'OBD', cas: 'CAC', enonce: '$[AB]$ et $[CD]$ se coupent en $O$, le milieu de chacun d’eux.', faits: [['s', 'OA', 'OB', '$O$ est le milieu de $[AB]$'], ['s', 'OC', 'OD', '$O$ est le milieu de $[CD]$'], ['a', 'AOC', 'BOD', J.opp]] },
    riviere: { nom: 'La largeur de la rivière', sets: ['ABCDM', 'EFGHM', 'RSTUM'], pts: { A: [80, 34], B: [80, 112], C: [260, 112], D: [260, 190], M: [170, 112] }, segs: ['AB', 'BC', 'CD', 'AD'], t1: 'ABM', t2: 'DCM', cas: 'ACA', enonce: '$(AB)$ et $(CD)$ sont perpendiculaires à $(BC)$. $M$ est le milieu de $[BC]$, et $A$, $M$, $D$ sont alignés.', faits: [['a', 'ABM', 'DCM', J.droit], ['s', 'BM', 'CM', '$M$ est le milieu de $[BC]$'], ['a', 'AMB', 'DMC', J.opp]] },
    para1: Object.assign({}, parag, { nom: 'La diagonale', cas: 'CCC', enonce: '$EFGH$ est un parallélogramme. On trace la diagonale $[EG]$.', faits: [['s', 'EF', 'GH', J.para], ['s', 'FG', 'HE', J.para], ['s', 'EG', 'GE', J.commun]] }),
    para2: Object.assign({}, parag, { nom: 'La diagonale', cas: 'ACA', enonce: '$EFGH$ est un parallélogramme, donc $(EF)$ // $(HG)$ et $(FG)$ // $(EH)$.', faits: [['a', 'FEG', 'HGE', J.alt], ['a', 'FGE', 'HEG', J.alt], ['s', 'EG', 'GE', J.commun]] }),
    med: { nom: 'La médiatrice', sets: ['ABIM', 'CDIM', 'EFIM'], pts: { A: [60, 176], B: [280, 176], I: [170, 176], M: [170, 52], _x: [170, 12], _y: [170, 214] }, segs: ['AI', 'IB', 'MA', 'MB'], droite: true, t1: 'AIM', t2: 'BIM', cas: 'CAC', enonce: 'La droite violette est la médiatrice de $[AB]$. Elle coupe $[AB]$ en $I$, et $M$ est sur cette droite.', faits: [['s', 'IA', 'IB', '$I$ est le milieu de $[AB]$'], ['a', 'AIM', 'BIM', J.droit], ['s', 'IM', 'IM', J.commun]] },
    rect: { nom: 'Le rectangle plié', sets: ['ABCDM', 'EFGHM', 'RSTUM'], pts: { A: [50, 45], B: [290, 45], C: [290, 180], D: [50, 180], M: [170, 45] }, segs: ['AB', 'BC', 'CD', 'DA', 'MD', 'MC'], t1: 'AMD', t2: 'BMC', cas: 'CAC', enonce: '$ABCD$ est un rectangle et $M$ est le milieu de $[AB]$.', faits: [['s', 'AM', 'BM', '$M$ est le milieu de $[AB]$'], ['a', 'MAD', 'MBC', J.droit], ['s', 'AD', 'BC', J.rect]] },
    biss: { nom: 'La bissectrice', sets: ['OABM', 'OEFM', 'ORSM'], pts: { O: [40, 112], A: [190, 36], B: [190, 188], M: [292, 112] }, segs: ['OA', 'OB', 'AM', 'BM', 'OM'], t1: 'OAM', t2: 'OBM', cas: 'CAC', enonce: '$OA$ = $OB$ et $[OM)$ est la bissectrice de l’angle @AOB@.', faits: [['s', 'OA', 'OB', J.enonce], ['a', 'AOM', 'BOM', '$[OM)$ est la bissectrice'], ['s', 'OM', 'OM', J.commun]] }
  };
  const norme = (ty, s) => (ty === 's' ? co(...s) : s[1] + co(s[0], s[2]));
  /* une configuration avec ses lettres tirées au hasard. Renvoie { …, eq(fait), homol: égalités déduites, faux: égalités fausses, svg(options) } */
  function config(id, lettres) {
    const K = CONFIGS[id], L0 = K.sets[0], L = lettres || pick(K.sets), m = Object.fromEntries([...L0].map((l, i) => [l, L[i]])), R = s => s.replace(/[A-Z]/g, l => m[l] || l);
    const txt = s => T(s.replace(/\$[^$]+\$|@[A-Z]+@/g, R).replace(/@([A-Z]+)@/g, (_, a) => ang(a)));
    const pts = Object.fromEntries(Object.entries(K.pts).map(([n, p]) => [m[n] || n, p])), t1 = R(K.t1), t2 = R(K.t2);
    const faits = K.faits.map(([ty, a, b, w]) => ({ ty, a: R(a), b: R(b), why: txt(w) }));
    const eq = f => (f.ty === 's' ? T(`$${f.a}$ = $${f.b}$`) : `${ang(f.a)} = ${ang(f.b)}`), cle = f => [norme(f.ty, f.a), norme(f.ty, f.b)].sort().join('=');
    const tous = [0, 1, 2].flatMap(i => [{ ty: 's', a: cote(t1, i), b: cote(t2, i) }, { ty: 'a', a: angle(t1, i), b: angle(t2, i) }]), pris = new Set(faits.map(cle));
    const homol = tous.filter(f => !pris.has(cle(f)) && norme(f.ty, f.a) !== norme(f.ty, f.b));
    const val = (ty, s) => { const P = [...s].map(l => pts[l]); if (ty === 's') return dist(P[0], P[1]) / 200; const u = vers(P[1], P[0]), v = vers(P[1], P[2]); return Math.acos(u[0] * v[0] + u[1] * v[1]) / RAD / 70; };
    const faux = []; ['s', 'a'].forEach(ty => [0, 1, 2].forEach(i => [0, 1, 2].forEach(j => { const f = { ty, a: ty === 's' ? cote(t1, i) : angle(t1, i), b: ty === 's' ? cote(t2, j) : angle(t2, j) }; if (i !== j && Math.abs(val(ty, f.a) - val(ty, f.b)) > .12) faux.push(f); })));
    const droit = f => f.ty === 'a' && f.why === J.droit;
    /* o : { code (faits codés, oui par défaut), nb (faits visibles), mes: { AB: '4 m' }, mesA: { ABC: '40°' }, montre: [fait] (en couleur), fs, w, h, sous, classe } */
    const svg = (o = {}) => {
      const S = K.segs.map(R), couleurs = {}; (o.montre || []).filter(f => f.ty === 's').forEach(f => { couleurs[co(...f.a)] = ROUGE; couleurs[co(...f.b)] = ROUGE; });
      const O = { w: 340, h: 224, pts, polys: [{ p: [...t1], c: JAUNE }, { p: [...t2], c: CIEL }], segs: S.map(s => ({ p: [...s], c: couleurs[co(...s)], w: couleurs[co(...s)] ? 7 : 3.5 })), ticks: [], arcs: [], droits: [], mes: [] };
      if (K.droite) O.segs.unshift({ p: ['_x', '_y'], c: '#7048e8', w: 3.5 });
      if (o.code !== false) { let n = 0, q = 0; faits.slice(0, o.nb == null ? 3 : o.nb).forEach(f => { if (droit(f)) [f.a, f.b].forEach(x => O.droits.push([x[1], x[0], x[2]])); else if (f.ty === 'a') { q++; [f.a, f.b].forEach(x => O.arcs.push({ s: x[1], p: x[0], q: x[2], n: q, c: q > 1 ? BLEU : VERT })); } else if (norme('s', f.a) !== norme('s', f.b)) { n++; O.ticks.push([...f.a, n], [...f.b, n]); } else O.segs.push({ p: [...f.a], c: VERT, w: 6 }); }); }
      (o.montre || []).filter(f => f.ty === 'a').forEach(f => [f.a, f.b].forEach(x => O.arcs.push({ s: x[1], p: x[0], q: x[2], n: 1, c: ROUGE, op: .55, r: 26 })));
      const G = [170, 112]; Object.entries(o.mes || {}).forEach(([s, t]) => { const tri = [t1, t2].find(z => [...s].every(l => z.includes(l))) || t1, P = [...tri].map(l => pts[l]); O.mes.push({ p: [...s], txt: t, c: /\?/.test(t) ? ROUGE : INK, hors: tri ? [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3) : G }); });
      Object.entries(o.mesA || {}).forEach(([s, t]) => O.arcs.push({ s: s[1], p: s[0], q: s[2], n: 1, c: /\?/.test(t) ? ROUGE : '#8a5a00', txt: t }));
      return fig(Object.assign(O, { fs: o.fs || 20, classe: o.classe, sous: o.sous, fond: o.fond, noms: o.noms, aria: `${K.nom}${K.t1 ? ` : triangles ${t1} et ${t2}` : ''}` }));
    };
    return { id, nom: K.nom, cas: K.cas, enonce: txt(K.enonce), t1, t2, pts, faits, homol, faux, eq, svg, R };
  }

  /* ================= Réponses tapées ================= */
  const long = (x, msgs = {}) => MJ.Aire.nb(x, msgs, { genre: 'L' });
  const seg = (s, msg) => { const n = nota(`[${s}]`, s); return { rep: `[${s}]`, check: v => { const r = n.check(v); return r.ok || !msg ? r : { ok: false, msg }; } }; };

  /* ================= Phrases vraies ou fausses ================= */
  const DITS = {
    def: [
      ['Deux triangles égaux sont superposables.', true, 'C’est la définition, même s’il faut en retourner un.'],
      ['Si on retourne un triangle, il reste égal au triangle de départ.', true, 'Glisser, tourner ou retourner ne change ni les longueurs, ni les angles.'],
      ['Deux triangles égaux ont la même aire.', true, 'Ils se superposent parfaitement : même aire, même périmètre.'],
      ['Deux triangles égaux doivent être tournés dans le même sens.', false, 'On peut les tourner ou les retourner : seule la superposition compte.'],
      ['Deux triangles de même aire sont toujours égaux.', false, 'Base 4 et hauteur 3, ou base 6 et hauteur 2 : même aire, mais pas le même triangle.']
    ],
    cas: [
      ['Deux triangles qui ont les mêmes angles sont toujours égaux.', false, NON.AAA],
      ['Deux triangles qui ont les trois mêmes longueurs de côtés sont égaux.', true, 'C’est le 1er cas d’égalité.'],
      ['Il faut toujours connaître les six mesures pour prouver que deux triangles sont égaux.', false, 'Trois informations bien choisies suffisent.'],
      ['Dans le 2e cas, l’angle doit être compris entre les deux côtés.', true, 'Sinon, on ne peut pas conclure.'],
      ['Deux triangles équilatéraux sont toujours égaux.', false, 'Ils ont les mêmes angles (60°), mais pas forcément la même taille.']
    ],
    dem: [
      ['Un côté commun aux deux triangles compte comme une information.', true, 'Il a la même longueur dans les deux triangles.'],
      ['Deux angles opposés par le sommet sont égaux.', true, 'On s’en sert souvent dans les démonstrations.'],
      ['Pour prouver que deux longueurs sont égales, il suffit de les mesurer sur la figure.', false, 'Une figure ne prouve rien : il faut une démonstration.']
    ]
  };

  MJ.Verre = { INK, ROUGE, BLEU, VERT, JAUNE, CIEL, COUL, VERRES, TRIS, angles, deCotes, deCAC, melange, tirer, deuxNoms, co, autres, cote, angle, tr, poser, boite, placer, ROTS, duo, fig, piece, unir, figDuo, superposer, CAS, NUM, OUI, NON, paire, CONFIGS, config, long, seg, mes, nomAngle, ang, DITS };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quel cas d'égalité ? ---------- */
  C.triCategories = [
    { id: 'CCC', label: '3 côtés', hint: '1er cas d’égalité' },
    { id: 'CAC', label: 'Angle entre 2 côtés', hint: '2e cas d’égalité' },
    { id: 'ACA', label: 'Côté entre 2 angles', hint: '3e cas d’égalité' },
    { id: 'NON', label: 'Pas sûr', hint: 'on ne peut pas conclure' }
  ];
  C.triItems = function (count = 12) {
    const L = shuffle(TRIS), it = (cat, s) => ({ cat, html: paire(s, { t: melange(L.pop()), w: 176, h: 112, m: 8, fs: 15, r: 13, noms: false, fond: false, classe: 'vx-mini' }).svg, why: cat === 'NON' ? NON[s] : `${OUI[s]} C’est le ${NUM[s].replace('er', '<sup>er</sup>').replace(/(\d)e/, '$1<sup>e</sup>')} cas d’égalité.` });
    const S = [['CCC', 'CCC'], ['CCC', 'CCC'], ['CAC', 'CAC'], ['CAC', 'CAC'], ['ACA', 'ACA'], ['ACA', 'ACA'], ['NON', 'AAA'], ['NON', 'CCA'], ['NON', 'DEUX'], [pick(['CAC', 'ACA'])], ['CAC', 'CAC'], ['ACA', 'ACA']];
    return shuffle(S.slice(0, count)).map(([a, b]) => { if (!L.length) L.push(...shuffle(TRIS)); return it(a, b || a); });
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tous les casiers sont pleins !', parfait: 'Sans aucune erreur : tu connais tes trois cas par cœur !', reste: 'Paires', unite: 'paire',
    consigne: 'Ces deux verres sont-ils égaux, et grâce à quel cas ? Glisse chaque paire dans son casier.', choisir: 'Choisis maintenant un casier.', rate: 'Pas ce casier !', nomCible: 'Casier'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => { const n = String(t).replace(/<[^>]*>/g, '').length; return `<span class="vx-bul${n > 8 ? ' vx-petit' : ''}">${t}</span>`; };
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(f => f !== String(bon))).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const Q = (t, f = '') => `<div class="vx-bul-q">${f}<span>${T(t)}</span></div>`;
  const PETIT = { w: 340, h: 170, m: 26, fs: 23, classe: 'vx-fig-bul', noms: false };
  const COURT = { CCC: '3 côtés', CAC: 'angle entre 2 côtés', ACA: 'côté entre 2 angles', NON: 'pas sûr' };
  const oui = (ok, v = 'vrai', f = 'faux') => choix(ok ? v : f, [v, f]);
  const cas = s => () => { const X = paire(s, PETIT); return { q: Q('Égaux ? Avec quel cas ?', X.svg), why: X.ok ? `${OUI[s]} Les triangles sont égaux.` : NON[s], choices: choix(COURT[X.ok ? s : 'NON'], Object.values(COURT)) }; };
  const qNoms = f => () => { const [N, M] = deuxNoms(), i = rand(0, 2), h = [0, 1, 2].map(k => `$${N[k]}$ ↔ $${M[k]}$`).join(' &nbsp; '); return f(N, M, i, h); };
  const qConf = f => () => f(config(pick(Object.keys(CONFIGS))));
  const QB = [
    cas('CCC'), cas('CAC'), cas('ACA'), cas('CAC'), cas('ACA'), cas('AAA'), cas('CCA'),
    ...[0, 1].map(() => qNoms((N, M, i, h) => ({ q: Q(`Triangles égaux : ${h}<br>Le côté homologue de $[${cote(N, i)}]$ ?`), why: T(`$${cote(N, i)[0]}$ va sur $${cote(M, i)[0]}$ et $${cote(N, i)[1]}$ va sur $${cote(M, i)[1]}$ : c’est $[${cote(M, i)}]$.`), choices: choix(T(`$[${cote(M, i)}]$`), autres(i).map(k => T(`$[${cote(M, k)}]$`))) }))),
    qNoms((N, M, i, h) => ({ q: Q(`Triangles égaux : ${h}<br>L’angle homologue de ${ang(angle(N, i))} ?`), why: T(`Le sommet $${N[i]}$ va sur $${M[i]}$ : l’angle a pour sommet $${M[i]}$.`), choices: choix(ang(angle(M, i)), autres(i).map(k => ang(angle(M, k)))) })),
    qNoms((N, M, i, h) => { const n = rand(3, 12); return { q: Q(`Triangles égaux : ${h}<br>$${cote(N, i)}$ = ${n} cm. Quel côté mesure aussi ${n} cm ?`), why: T(`$[${cote(N, i)}]$ et $[${cote(M, i)}]$ sont homologues : même longueur.`), choices: choix(T(`$[${cote(M, i)}]$`), autres(i).map(k => T(`$[${cote(M, k)}]$`))) }; }),
    () => { const t = tirer(), i = rand(0, 2), [j, k] = autres(i), X = duo(t, PETIT); return { q: Q('Triangles égaux. L’angle « ? »', figDuo(X, { ma: { [j]: `${t.a[j]}°`, [k]: `${t.a[k]}°` }, ticks: { 0: 1, 1: 2, 2: 3 } }, { ma: { [i]: '?' }, coulA: ROUGE, ticks: { 0: 1, 1: 2, 2: 3 } }, { fs: 20, noms: false, classe: 'vx-fig-bul' })), why: `180 − ${t.a[j]} − ${t.a[k]} = ${t.a[i]}, et les angles homologues sont égaux.`, choices: choix(`${t.a[i]}°`, [`${t.a[j]}°`, `${t.a[k]}°`, `${t.a[i] + 10}°`]) }; },
    () => { const [p, q] = pick([[50, 60], [40, 80], [30, 70], [60, 80], [90, 40], [45, 65], [90, 30]]), r = 180 - p - q; return { q: Q(`Deux angles d’un triangle : ${p}° et ${q}°. Le troisième ?`), why: `180 − ${p} − ${q} = ${r}.`, choices: choix(`${r}°`, [`${p + q}°`, `${r + 10}°`, `${r - 10}°`, `${Math.abs(p - q) + 5}°`]) }; },
    ...[0, 1].map(() => qConf(K => { const F = pick(K.faits.filter(f => !/énoncé/.test(f.why))); const L = ['côté commun', 'opposés par le sommet', 'angles droits', 'milieu', 'alternes-internes', 'côtés opposés'], w = /commun/.test(F.why) ? L[0] : /sommet/.test(F.why) ? L[1] : /droits/.test(F.why) ? L[2] : /milieu/.test(F.why) ? L[3] : /alternes/.test(F.why) ? L[4] : /opposés d/.test(F.why) ? L[5] : null; if (!w) return QB[QB.length - 1](); return { q: Q(`${K.eq(F)} : pourquoi ?`, K.svg({ code: false, montre: [F], fs: 24, classe: 'vx-fig-bul' })), why: `${K.eq(F)} : ${F.why}.`, choices: choix(w, L) }; })),
    qConf(K => ({ q: Q('Triangles jaune et bleu égaux : quel cas ?', K.svg({ fs: 24, classe: 'vx-fig-bul' })), why: `${OUI[K.cas]}`, choices: choix(COURT[K.cas], [COURT.CCC, COURT.CAC, COURT.ACA]) })),
    ...['def', 'cas', 'cas', 'dem'].map(k => () => { const [t, ok, w] = pick(DITS[k].filter(x => x[0].length < 76)); return { q: Q(t), why: w, choices: oui(ok) }; })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles du souffleur de verre', intro: 'Une question apparaît en haut. Vise avec la canne de verrier la bulle de verre qui porte la bonne réponse.', feu: '🔥 Souffler !', perdu: 'Le four s’est éteint !', fini: 'La fournée est finie !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire, AB = BA et ABC = CBA.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch08'] = C;
})(window.MJ);
