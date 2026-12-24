/* Contenu du chapitre 11 de 4e « Translations et parallélogrammes » (univers « La Patinoire d'Axel »).
   Ce fichier contient :
   - MJ.Glace : déplacements en carreaux [x, y] (y vers le haut) et leur écriture (depl), figures sans symétrie (FORMES) et leurs transformées
     (bouger : glissée, tournée, retournée, déformée), quadrillage de glace (glace, d'après MJ.Sym.plan), tirages de translations (translation, candidats),
     configurations sans quadrillage où une translation envoie des points sur d'autres points (config : parallélogramme, hexagone, deux parallélogrammes, pavage),
     triangle et son image cotés (jumeaux), frises (frise) et plaques à la manière d'Escher (plaque, pavage), réponses tapées (point, quadri), commandes des mini-jeux (glisser, fleches) ;
   - le jeu de tri (glissée, tournée, retournée, déformée) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David). Calculs de tête.
   Source : la leçon de David « [cours]Translations et parallelogrammes.pdf » (Drive, 4e, chapitre 11).
   À charger après MJ.Sym (5e, chapitre 5), MJ.Angl, MJ.Ciel, MJ.Aire et MJ.Verre (4e, chapitre 8). */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { T, fig } = MJ.Ciel, { ang } = MJ.Angl, V = MJ.Verre;
  const INK = '#1b2a4e', BLEU = '#1864ab', ROUGE = '#c2255c', VERT = '#2b8a3e', ORANGE = '#d9480f', VIOLET = '#6741d9', JAUNE = '#ffd43b';
  const n1 = x => Math.round(x * 10) / 10;

  /* ================= Déplacements ================= */
  const plus = (p, v) => [p[0] + v[0], p[1] + v[1]], moins = (q, p) => [q[0] - p[0], q[1] - p[1]], egal = (p, q) => Math.abs(p[0] - q[0]) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6;
  const carreaux = n => `${n} carreau${n > 1 ? 'x' : ''}`;
  /* « 5 carreaux vers la droite et 2 vers le bas » */
  const depl = ([x, y]) => {
    const h = x ? [Math.abs(x), x > 0 ? 'la droite' : 'la gauche'] : null, v = y ? [Math.abs(y), y > 0 ? 'le haut' : 'le bas'] : null, L = [h, v].filter(Boolean);
    return L.length ? L.map(([n, s], i) => `${i ? n : carreaux(n)} vers ${s}`).join(' et ') : 'aucun déplacement';
  };
  /* « 5 → 2 ↓ », pour les bulles et les cartes */
  const court = ([x, y]) => [x && `${Math.abs(x)} ${x > 0 ? '→' : '←'}`, y && `${Math.abs(y)} ${y > 0 ? '↑' : '↓'}`].filter(Boolean).join('  ') || '0';

  /* ================= Figures ================= */
  /* Aucune n'a d'axe ni de centre de symétrie : glissée, tournée et retournée ne se confondent jamais. */
  const FORMES = [
    [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]],
    [[0, 0], [3, 0], [1, 2]],
    [[0, 0], [3, 0], [2, 2], [0, 1]],
    [[0, 0], [1, 0], [1, 1], [3, 1], [1, 3], [0, 3]],
    [[0, 0], [3, 0], [3, 1], [1, 1], [0, 2]]
  ];
  const TRIANGLES = [[[0, 0], [3, 0], [1, 2]], [[0, 0], [2, 1], [0, 3]], [[0, 1], [3, 0], [2, 2]], [[0, 0], [3, 1], [1, 3]], [[1, 0], [3, 2], [0, 2]]];
  const boite = P => { const X = P.map(p => p[0]), Y = P.map(p => p[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
  const coin = P => { const b = boite(P); return P.map(p => [p[0] - b[0], p[1] - b[1]]); };
  const deplace = (P, v) => P.map(p => plus(p, v));
  /* sorte : 'glisse', 'tourne', 'retourne' ou 'deforme' (o : variante) ; la figure obtenue est ramenée contre l'origine */
  function bouger(P, sorte, o = 0) {
    if (sorte === 'tourne') return coin(P.map(([x, y]) => (o % 3 === 0 ? [-y, x] : o % 3 === 1 ? [y, -x] : [-x, -y])));
    if (sorte === 'retourne') return coin(P.map(([x, y]) => (o % 2 ? [x, -y] : [-x, y])));
    if (sorte === 'deforme') { const b = boite(P); return coin(P.map(([x, y]) => (o % 2 ? [x * .6, y * .6] : [x, y * (b[3] - b[1] > 2 ? .5 : 1.8)]))); }
    return coin(P);
  }
  /* Quadrillage de glace : celui de MJ.Sym, aux couleurs de la patinoire */
  const glace = (W, H, o = {}) => MJ.Sym.plan(W, H, Object.assign({ K: 34, M: 30, fs: 21, trait: '#b5d3ea', eau: '#f4fbff' }, o));
  /* Points à toucher sur chaque nœud du quadrillage */
  const noeuds = (G, W, H, sauf = []) => { for (let x = 0; x <= W; x++) for (let y = 0; y <= H; y++) if (!sauf.some(p => egal(p, [x, y]))) G.brut(`<circle class="pat-noeud" data-p="${x},${y}" role="button" tabindex="0" aria-label="colonne ${x}, ligne ${y}" cx="${G.X(x)}" cy="${G.Y(y)}" r="${n1(G.K / 2)}"/>`); return G; };
  const dans = (p, W, H, m = 0) => p[0] >= m && p[1] >= m && p[0] <= W - m && p[1] <= H - m;
  /* Un déplacement ni nul ni trop court, avec ses deux composantes le plus souvent */
  function vecteur(X = 6, Y = 3, plat = .15) {
    for (;;) { const v = [rand(-X, X), rand(-Y, Y)]; if (Math.abs(v[0]) + Math.abs(v[1]) < 3) continue; if ((!v[0] || !v[1]) && Math.random() > plat) continue; return v; }
  }
  const surSegment = (p, a, b) => { const u = moins(b, a), w = moins(p, a), L = Math.hypot(...u) || 1, t = (u[0] * w[0] + u[1] * w[1]) / (L * L); return t > -.05 && t < 1.05 && Math.abs(u[0] * w[1] - u[1] * w[0]) / L < .75; };
  const loin = (p, L, d) => L.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= d);
  /* Flèche M → N et point A dont l'image A′ reste sur la glace : { v, M, N, A, B } */
  function translation(W, H, o = {}) {
    for (;;) {
      const v = vecteur(Math.min(o.X || 6, W - 1), Math.min(o.Y || 4, H - 1), o.plat), M = [rand(0, W), rand(0, H)], N = plus(M, v), A = [rand(0, W), rand(0, H)], B = plus(A, v);
      if (![N, B].every(p => dans(p, W, H)) || !loin(A, [M, N], 2) || !loin(B, [M, N], 2) || surSegment(A, M, N) || surSegment(B, M, N)) continue;
      return { v, M, N, A, B };
    }
  }
  /* Quatre images possibles pour A, dont une seule juste. Les pièges : sens contraire, carreaux échangés, un carreau de trop */
  function candidats(t, W, H) {
    const { v, A, B, M, N } = t, L = [plus(A, [-v[0], -v[1]]), plus(A, [v[1], v[0]]), plus(A, [v[0], -v[1]]), plus(A, [-v[0], v[1]]), plus(B, [1, 0]), plus(B, [-1, 0]), plus(B, [0, 1]), plus(B, [0, -1]), plus(B, [2, 0]), plus(B, [-2, 0])];
    const ok = L.filter((p, i) => dans(p, W, H) && ![A, B, M, N].some(q => egal(p, q)) && !surSegment(p, M, N) && L.findIndex(q => egal(p, q)) === i);
    const faux = [...shuffle(ok.filter(p => L.indexOf(p) < 4)), ...shuffle(ok.filter(p => L.indexOf(p) > 3))].slice(0, 3);
    return faux.length < 3 ? null : shuffle([B, ...faux]);
  }
  /* « Quel point est l'image de A ? » : { svg, bon, noms, … } */
  function quiEstImage(o = {}) {
    const W = o.W || 10, H = o.H || 6;
    for (;;) {
      const t = translation(W, H, { plat: .1 }), pts = candidats(t, W, H);
      if (!pts || pts.concat([t.A]).some(p => !loin(p, [t.M, t.N], 1.5)) || [...pts, t.A, t.M, t.N].some((p, i, L) => L.some(q => p[0] === q[0] && p[1] === q[1] - 1))) continue;   // un point ne cache pas le nom de celui du dessous
      const G = glace(W, H, o.plan), noms = ['E', 'F', 'G', 'H'];
      G.fleche(t.M, t.N, { c: ROUGE }).point(t.M, 'M', { c: ROUGE, a: t.v[1] > 0 ? 270 : 90 }).point(t.N, 'N', { c: ROUGE, a: t.v[1] < 0 ? 270 : 90 }).point(t.A, 'A', { c: BLEU, a: 90 });
      pts.forEach((p, i) => G.point(p, noms[i], { a: 90 }));
      return Object.assign(t, { noms, bon: noms[pts.indexOf(t.B)], svg: G.svg({ classe: o.classe, aria: 'Une flèche de M vers N, le point A et quatre points E, F, G, H sur un quadrillage' }) });
    }
  }
  /* Un triangle et son image : noms des images mélangés si o.melange */
  function deuxTriangles(o = {}) {
    const W = o.W || 11, H = o.H || 6;
    for (;;) {
      const F = pick(TRIANGLES), v = vecteur(7, 3, .1), P = deplace(F, [rand(1, W - 4), rand(1, H - 4)]), I = deplace(P, v), a = boite(P), b = boite(I);
      if (!I.every(p => dans(p, W, H, .9)) || !(a[2] < b[0] - .5 || b[2] < a[0] - .5)) continue;
      const N = [...(o.N || 'ABC')], M = o.melange ? shuffle(pick(['DEF', 'KLM', 'RST']).split('')) : N.map(x => `${x}′`);
      const G = glace(W, H, o.plan).poly(P, { c: BLEU, noms: N }).poly(I, { c: ROUGE, noms: M });
      if (o.fleche) G.fleche(P[0], I[0], { c: VERT });
      return { P, I, v, N, M, G, svg: G.svg({ classe: o.classe, aria: 'Un triangle bleu et son image rouge sur un quadrillage' }) };
    }
  }
  /* La figure F et quatre figures numérotées dont une seule est son image par une translation */
  function laquelle(o = {}) {
    const W = 15, H = 8, F = pick(FORMES), S = shuffle(['glisse', 'tourne', 'retourne', 'deforme']), Z = shuffle([[.5, 4.3], [11, 4.3], [.5, .2], [11, .2]]);
    const G = glace(W, H, Object.assign({ K: 26, M: 12, fs: 20 }, o.plan)), P = deplace(F, [6, 3]), M = p => { const b = boite(p); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
    G.poly(P, { c: BLEU }); G.texte([boite(P)[0] + 1.4, 2.2], 'F', BLEU, 'cf-nom');
    const L = S.map((s, i) => { const z = Z[i], Q = deplace(bouger(F, s, rand(0, 5)), [Math.round(z[0]), Math.round(z[1])]); return { s, Q, v: moins(Q[0], P[0]) }; });
    const ordre = L.slice().sort((a, b) => (boite(b.Q)[1] > 3 ? 1 : 0) - (boite(a.Q)[1] > 3 ? 1 : 0) || M(a.Q)[0] - M(b.Q)[0]);
    ordre.forEach((q, i) => { const b = boite(q.Q); G.poly(q.Q, { c: INK, fill: '#dbe4ff' }).texte(b[0] < 6 ? [b[2] + .8, b[1] + .7] : [b[0] - .8, b[1] + .7], i + 1, ORANGE); });
    return { bon: ordre.findIndex(q => q.s === 'glisse') + 1, v: ordre.find(q => q.s === 'glisse').v, ordre, svg: G.svg({ classe: o.classe, aria: 'Une figure F et quatre figures numérotées de 1 à 4' }) };
  }

  /* ================= Sans quadrillage : images de points dans des parallélogrammes =================
     config(sorte) → { pts (en pixels), segs, polys, Q: [{ u, v, x, r }] } : la translation qui transforme u en v transforme x en r. */
  const SORTES = {
    para: { u: [150, 0], v: [52, -112], pts: { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1], O: [.5, .5] }, segs: ['AB', 'BC', 'CD', 'DA', 'AC', 'BD'], dit: (L, m) => `$${m('ABCD')}$ est un parallélogramme de centre $${m('O')}$.` },
    hexa: { u: [84, 0], v: [42, -73], pts: { A: [-1, 1], B: [0, 1], C: [1, 0], D: [1, -1], E: [0, -1], F: [-1, 0], O: [0, 0] }, segs: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA', 'AD', 'BE', 'CF'], dit: (L, m) => `$${m('ABCDEF')}$ est un hexagone régulier de centre $${m('O')}$, formé de six triangles équilatéraux.` },
    double: { u: [128, 0], v: [40, -88], pts: { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1], E: [1.55, -.75], F: [.55, -.75] }, segs: ['AB', 'BC', 'CD', 'DA', 'BE', 'EF', 'FA'], dit: (L, m) => `$${m('ABCD')}$ et $${m('ABEF')}$ sont deux parallélogrammes.` },
    pavage: { u: [92, 0], v: [30, -70], pts: { A: [0, 2], B: [1, 2], C: [2, 2], D: [0, 1], E: [1, 1], F: [2, 1], G: [0, 0], H: [1, 0], I: [2, 0] }, segs: ['AC', 'DF', 'GI', 'AG', 'BH', 'CI'], dit: () => 'Ce pavage est formé de quatre parallélogrammes superposables.' }
  };
  function config(sorte, o = {}) {
    const S = SORTES[sorte], W = o.w || 400, H = o.h || 240, m = o.m || 44, cl = Object.keys(S.pts), mir = Math.random() < .5 ? -1 : 1;
    /* autres lettres : une suite de l'alphabet, dans le même ordre ; O reste le centre */
    const suites = { para: ['ABCD', 'EFGH', 'KLMN', 'RSTU'], hexa: ['ABCDEF', 'GHIJKL'], double: ['ABCDEF', 'KLMNPQ'], pavage: ['ABCDEFGHI'] }[sorte], L = pick(suites), nom = Object.fromEntries(cl.map((c, i) => [c, c === 'O' && sorte !== 'pavage' ? 'O' : L[i]]));
    let P = Object.fromEntries(cl.map(c => { const [a, b] = S.pts[c]; return [nom[c], [mir * (a * S.u[0] + b * S.v[0]), a * S.u[1] + b * S.v[1]]]; }));
    const X = Object.values(P).map(p => p[0]), Y = Object.values(P).map(p => p[1]), k = Math.min((W - 2 * m) / (Math.max(...X) - Math.min(...X)), (H - 2 * m) / (Math.max(...Y) - Math.min(...Y))), c = [(Math.max(...X) + Math.min(...X)) / 2, (Math.max(...Y) + Math.min(...Y)) / 2];
    P = Object.fromEntries(Object.entries(P).map(([n, p]) => [n, [n1(W / 2 + (p[0] - c[0]) * k), n1(H / 2 + (p[1] - c[1]) * k)]]));
    const noms = Object.keys(P), Q = [], R = Object.fromEntries(cl.map(z => [nom[z], S.pts[z]]));
    noms.forEach(u => noms.forEach(v => { if (u !== v) noms.forEach(x => { if (x === u || x === v) return; const z = plus(R[x], moins(R[v], R[u])), r = noms.find(n => egal(R[n], z)); if (r) Q.push({ u, v, x, r, plat: Math.abs((R[v][0] - R[u][0]) * (R[x][1] - R[u][1]) - (R[v][1] - R[u][1]) * (R[x][0] - R[u][0])) < 1e-6 }); }); }));
    /* x = v (deux fois de suite le même déplacement) */
    noms.forEach(u => noms.forEach(v => { const z = plus(R[v], moins(R[v], R[u])), r = noms.find(n => u !== v && egal(R[n], z)); if (r) Q.push({ u, v, x: v, r, plat: true }); }));
    const nomme = t => [...t].map(z => nom[z]).join('');
    return { sorte, W, H, P, Q, segs: S.segs.map(nomme), dit: S.dit(L, nomme) };
  }
  const fl = (p, q, c, cl = '') => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), d = Math.hypot(q[0] - p[0], q[1] - p[1]), e = d > 40 ? 7 : 3, A = [p[0] + e * Math.cos(a), p[1] + e * Math.sin(a)], B = [q[0] - e * Math.cos(a), q[1] - e * Math.sin(a)], r = b => `${n1(B[0] - 15 * Math.cos(a + b))} ${n1(B[1] - 15 * Math.sin(a + b))}`; return `<path class="pat-fl ${cl}" d="M${n1(A[0])} ${n1(A[1])} L${n1(B[0])} ${n1(B[1])} M${r(.48)} L${n1(B[0])} ${n1(B[1])} L${r(-.48)}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`; };
  /* o : { q (question : flèche u → v et point x), clic, etat: { nom: couleur }, reponse: true (flèche x → r) } */
  function figConfig(K, o = {}) {
    const ou = n => K.P[n], q = o.q, rond = (n, c) => `<circle cx="${ou(n)[0]}" cy="${ou(n)[1]}" r="15" fill="${c}" fill-opacity=".45" stroke="${c}" stroke-width="3"/>`;
    const sous = (q ? rond(q.x, '#1c7ed6') : '') + Object.entries(o.etat || {}).map(([n, c]) => rond(n, c)).join('');
    const p = (q ? fl(ou(q.u), ou(q.v), ROUGE) : '') + (o.reponse ? fl(ou(q.x), ou(q.r), VERT, 'pat-trace') : '') + (o.clic ? Object.keys(K.P).map(n => `<circle class="pat-noeud" data-p="${n}" role="button" tabindex="0" aria-label="Point ${n}" cx="${ou(n)[0]}" cy="${ou(n)[1]}" r="26"/>`).join('') : '');
    return fig({ w: K.W, h: K.H, fs: o.fs || 22, pts: K.P, traits: K.segs.map(s => ({ t: 's', p: [s[0], s[1]], c: '#5c7ca8', w: 2.6 })), evite: q ? [[ou(q.u), ou(q.v)]] : [], sous, plus: p, classe: `pat-fig ${o.classe || ''}`, aria: K.dit.replace(/\$/g, ''), clic: o.clic ? [] : null });
  }
  /* Pourquoi r est l'image de x : le parallélogramme u v r x, ou l'alignement */
  const raison = ({ u, v, x, r, plat }) => (plat ? `De $${x}$ à $${r}$, même direction, même sens et même longueur que de $${u}$ à $${v}$.` : `$${u}${v}${r}${x}$ est un parallélogramme : $${x}$ glisse en $${r}$ comme $${u}$ glisse en $${v}$.`);

  /* ================= Triangle et son image, avec leurs mesures ================= */
  const prime = N => [...N].map(x => `${x}′`);
  const jumeaux = (c, z1 = {}, z2 = {}, o = {}) => V.figDuo(V.duo(V.deCotes(c), Object.assign({ w: 440, h: 190, m: 40, rot1: 0, rot2: 0, flip2: false }, o.duo)), Object.assign({ N: 'ABC', c: '#a5d8ff' }, z1), Object.assign({ N: prime(z1.N || 'ABC'), c: '#ffc9de' }, z2), Object.assign({ fs: 19, aria: 'Un triangle et son image par une translation' }, o));

  /* ================= Frises =================
     Un motif tient dans une bande de 2 carreaux de haut et se répète tous les p carreaux : [[couleur, polygone]…] */
  const C1 = '#1c7ed6', C2 = '#e64980', C3 = '#f59f00', C4 = '#2f9e44';
  const FRISES = [
    { p: 2, m: [[C1, [[0, 0], [2, 0], [0, 2]]]] },
    { p: 3, m: [[C2, [[0, 0], [1, 0], [2, 2], [1, 2]]], [C3, [[2, 0], [3, 0], [3, 1]]]] },
    { p: 3, m: [[C4, [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]]]] },
    { p: 4, m: [[C1, [[0, 0], [2, 0], [0, 2]]], [C3, [[2, 0], [4, 0], [2, 2]]]] },
    { p: 4, m: [[C2, [[0, 0], [2, 0], [1, 2]]], [C1, [[2, 2], [4, 2], [3, 0]]]] },
    { p: 4, m: [[C4, [[0, 0], [1, 0], [1, 2], [0, 2]]], [C3, [[1, 0], [3, 0], [1, 1]]]] },
    { p: 5, m: [[C1, [[0, 0], [2, 0], [2, 1], [0, 1]]], [C2, [[3, 0], [5, 0], [3, 2]]]] },
    { p: 5, m: [[C3, [[0, 0], [2, 1], [0, 2]]], [C3, [[2, 0], [4, 1], [2, 2]]], [C1, [[4, 0], [5, 0], [5, 2], [4, 2]]]] },
    { p: 6, m: [[C2, [[0, 0], [2, 0], [0, 2]]], [C1, [[2, 0], [4, 0], [2, 2]]], [C4, [[4, 0], [6, 0], [4, 2]]]] },
    { p: 6, m: [[C1, [[0, 0], [2, 0], [1, 2]]], [C1, [[2, 0], [4, 0], [3, 2]]], [C3, [[4, 1], [5, 0], [6, 1], [5, 2]]]] }
  ];
  /* ce que l'on voit de x = 0 à x = l, si l'on répète les p premiers carreaux de la frise F (p = F.p : la vraie frise) */
  const coupe = (P, a, b) => {   // polygone convexe ou non, coupé par la bande a ≤ x ≤ b
    const bord = (Q, x0, g) => { const R = []; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], dp = g * (p[0] - x0) >= 0, dq = g * (q[0] - x0) >= 0; if (dp) R.push(p); if (dp !== dq) R.push([x0, p[1] + (q[1] - p[1]) * (x0 - p[0]) / (q[0] - p[0])]); }); return R; };
    const R = bord(bord(P, a, 1), b, -1), aire = Math.abs(R.reduce((s, p, i) => { const q = R[(i + 1) % R.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
    return aire > .01 ? R : null;
  };
  function dessinFrise(F, l, p = F.p) {
    const T1 = [], base = [];
    for (let x = 0; x < p; x += F.p) F.m.forEach(([c, P]) => { const q = coupe(deplace(P, [x, 0]), 0, p); if (q) base.push([c, q]); });
    for (let x = 0; x < l; x += p) base.forEach(([c, P]) => { const q = coupe(deplace(P, [x, 0]), 0, l); if (q) T1.push([c, q]); });
    return T1;
  }
  /* o : { p : répéter les p premiers carreaux ; cadre : entourer les p premiers carreaux ; fleche : la translation ; K, fs, classe } */
  function frise(F, l, o = {}) {
    const G = glace(l, 2, Object.assign({ K: 30, M: 14 }, o));
    dessinFrise(F, l, o.p || F.p).forEach(([c, P]) => G.poly(P, { c, fill: `${c}aa` }));
    if (o.cadre) G.brut(`<rect x="${G.X(0) - 4}" y="${G.Y(2) - 4}" width="${o.cadre * G.K + 8}" height="${2 * G.K + 8}" rx="6" fill="none" stroke="${INK}" stroke-width="5"/>`);
    if (o.fleche) G.fleche([0, 0], [F.p, 0], { c: ROUGE });
    return G.svg({ classe: `pat-frise ${o.classe || ''}`, aria: 'Une frise sur quadrillage' });
  }

  /* ================= Plaques à la manière d'Escher =================
     Un carré de 4 sur 4. Un bord est une suite de points [décalage, position], de 0 à 4 : positif = vers la droite (ou vers le haut). */
  const BORDS = [
    [[0, 0], [0, 1], [1.2, 1.2], [0, 3], [0, 4]],
    [[0, 0], [0, .8], [-1, .8], [0, 2.6], [0, 4]],
    [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [0, 4]],
    [[0, 0], [.9, 1], [-.7, 2.4], [0, 4]],
    [[0, 0], [0, 2], [1.1, 3.4], [0, 3.4], [0, 4]]
  ];
  const DROIT = [[0, 0], [0, 4]], miroir = B => B.map(([d, t]) => [-d, t]), renverse = B => B.map(([d, t]) => [d, 4 - t]).reverse();
  /* contour de la plaque de bords gauche g, droit d, bas b, haut h */
  const plaque = ({ g, d, b = DROIT, h = DROIT }) => [...b.map(([e, t]) => [t, e]), ...d.map(([e, t]) => [4 + e, t]), ...h.map(([e, t]) => [t, 4 + e]).reverse(), ...g.map(([e, t]) => [e, t]).reverse()].filter((p, i, L) => !egal(p, L[(i + 1) % L.length]));
  const GLACONS = ['#74c0fc', '#d0ebff', '#99e9f2'];
  /* dessin d'une plaque seule, ou répétée c fois sur l lignes par les translations de 4 */
  function pavage(P, c = 1, l = 1, o = {}) {
    const k = o.k || 16, m = 1.35, W = 4 * c + 2 * m, H = 4 * l + 2 * m, D = plaque(P), xy = (p, i, j) => `${n1((p[0] + 4 * i + m) * k)} ${n1((H - p[1] - 4 * j - m) * k)}`;
    let s = '';
    for (let j = 0; j < l; j++) for (let i = 0; i < c; i++) s += `<path d="M${D.map(p => xy(p, i, j)).join(' L')} Z" fill="${GLACONS[(i + 2 * j) % 3]}" fill-opacity="${c * l > 1 ? .72 : 1}" stroke="${INK}" stroke-width="${o.w || 2.6}" stroke-linejoin="round"/>`;
    return `<svg class="pat-plaque ${o.classe || ''}" viewBox="0 0 ${n1(W * k)} ${n1(H * k)}" role="img" aria-label="${c * l > 1 ? 'Plaques de glace posées côte à côte' : 'Une plaque de glace'}">${o.fond ? `<rect width="100%" height="100%" fill="${o.fond}"/>` : ''}${s}</svg>`;
  }

  /* ================= Réponses tapées ================= */
  const propre = s => String(s == null ? '' : s).toUpperCase().replace(/[’'´`‘"]/g, '′').replace(/[^A-Z′]/g, '');
  const lettres = s => propre(s).match(/[A-Z]′?/g) || [];
  /* un point : C, « le point C », C' = C′ = c' */
  const point = (n, msg = '') => ({ rep: n, check: s => { const v = propre(String(s).replace(/^\s*(le\s+)?point\s+/i, '')); return v === n ? { ok: true } : { ok: false, msg: v.replace(/′/g, '') === n && n.length === 1 ? 'Sans apostrophe : c’est un point de la figure.' : n.length > 1 && v === n[0] ? 'L’image porte une apostrophe.' : msg }; } });
  /* un quadrilatère : AA′B′B = A′B′BA = BB′A′A (on tourne autour, dans un sens ou dans l'autre) */
  const quadri = (n, msg = '') => { const L = lettres(n), ok = L.flatMap((_, i) => { const r = [...L.slice(i), ...L.slice(0, i)]; return [r.join(''), r.slice().reverse().join('')]; }); return { rep: n, check: s => (ok.includes(lettres(s).join('')) ? { ok: true } : { ok: false, msg }) }; };

  /* ================= Commandes communes aux mini-jeux ================= */
  /* fait glisser un élément du dessin (dx, dy en unités du dessin), puis le laisse à l'arrivée */
  function glisser(el, dx, dy) {
    if (!el) return;
    el.setAttribute('transform', `translate(${dx} ${dy})`);
    if (el.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ transform: 'translate(0px, 0px)' }, { transform: `translate(${dx}px, ${dy}px)` }], { duration: 750, easing: 'ease-in-out' });
  }
  /* quatre touches ← ↓ ↑ → d'un carreau, puis d'autres éléments (affichage, bouton « Valider ») */
  const fleches = (fn, ...suite) => {
    const { h } = MJ.U, t = [['←', [-1, 0], 'Un carreau vers la gauche'], ['↓', [0, -1], 'Un carreau vers le bas'], ['↑', [0, 1], 'Un carreau vers le haut'], ['→', [1, 0], 'Un carreau vers la droite']];
    return h('div', { class: 'pat-barre' }, h('div', { class: 'pat-fleches' }, t.map(([s, d, a]) => h('button', { class: 'fo-rep pat-touche', type: 'button', 'aria-label': a, onclick: () => fn(d) }, s))), ...suite);
  };

  /* ================= Phrases vraies ou fausses ================= */
  const DITS = {
    def: [
      ['Une translation fait glisser tous les points de la même longueur.', true, 'Même direction, même sens, même longueur.'],
      ['Par une translation, la figure ne tourne pas.', true, 'Elle glisse sans tourner ni se retourner.'],
      ['Pour décrire une translation, une flèche suffit.', true, 'La flèche donne la direction, le sens et la longueur.'],
      ['Par une translation, une figure peut se retourner.', false, 'Une figure retournée vient d’une symétrie, pas d’une translation.'],
      ['Deux points de la figure peuvent glisser de longueurs différentes.', false, 'Tous les points glissent de la même longueur.'],
      ['Tous les points glissent dans la même direction, mais pas dans le même sens.', false, 'Ils glissent aussi dans le même sens.']
    ],
    para: [
      ['Si B′ est l’image de B quand A va en A′, alors [AA′] et [BB′] ont la même longueur.', true, 'Tous les points glissent de la même longueur.'],
      ['Si ABCD est un parallélogramme, la translation qui transforme A en B transforme D en C.', true, 'D glisse en C comme A glisse en B.'],
      ['Si ABCD est un parallélogramme, la translation qui transforme A en B transforme C en D.', false, 'De C vers D, on va dans le sens contraire : c’est D qui va en C.'],
      ['Dans un parallélogramme de centre O, la translation qui transforme A en O transforme O en C.', true, 'O est le milieu de [AC].'],
      ['Si B′ est l’image de B quand A va en A′, alors AA′BB′ est un parallélogramme.', false, 'Attention à l’ordre des lettres : c’est AA′B′B.']
    ],
    prop: [
      ['Une translation conserve les longueurs.', true, 'La figure et son image sont superposables.'],
      ['Une translation conserve les angles.', true, 'La figure et son image sont superposables.'],
      ['Une translation double les aires.', false, 'Elle conserve les aires.'],
      ['Une figure et son image par une translation sont superposables.', true, 'Même forme, même taille.'],
      ['L’image d’une droite par une translation est une droite parallèle.', true, 'C’est une propriété du cours.'],
      ['L’image d’un segment de 5 cm peut mesurer 6 cm.', false, 'La translation conserve les longueurs : 5 cm.'],
      ['L’image d’une droite est une droite perpendiculaire.', false, 'Elle lui est parallèle.']
    ],
    frise: [
      ['Dans une frise, un motif se répète par une translation.', true, 'C’est la définition d’une frise.'],
      ['Un pavage peut avoir des trous.', false, 'Un pavage recouvre le plan sans trou ni superposition.'],
      ['Un pavage répète un motif dans deux directions.', true, 'Une frise, elle, est une bande : une seule direction.'],
      ['Dans un pavage, les motifs peuvent se superposer.', false, 'Sans trou ni superposition !'],
      ['Avec un carré, on peut paver le plan.', true, 'Comme un carrelage.']
    ]
  };

  MJ.Glace = { INK, BLEU, ROUGE, VERT, ORANGE, VIOLET, JAUNE, plus, moins, egal, depl, court, carreaux, FORMES, TRIANGLES, boite, coin, deplace, bouger, glace, noeuds, dans, vecteur, translation, candidats, quiEstImage, deuxTriangles, laquelle, SORTES, config, figConfig, raison, fl, prime, jumeaux, FRISES, dessinFrise, frise, BORDS, DROIT, miroir, renverse, plaque, pavage, point, quadri, glisser, fleches, DITS };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : comment la figure est-elle passée du bleu au rouge ? ---------- */
  C.triCategories = [
    { id: 'glisse', label: 'Glissée', hint: 'c’est une translation' },
    { id: 'tourne', label: 'Tournée', hint: 'elle a pivoté' },
    { id: 'retourne', label: 'Retournée', hint: 'comme dans un miroir' },
    { id: 'deforme', label: 'Déformée', hint: 'autre forme ou autre taille' }
  ];
  const WHY = { glisse: 'Même forme, même taille, même orientation : elle a glissé, c’est une translation.', tourne: 'Même forme et même taille, mais elle a tourné.', retourne: 'Elle est retournée, comme dans un miroir : c’est une symétrie.', deforme: 'Elle n’est pas superposable à la première.' };
  function mini(F, s, o) {
    const G = glace(8, 4, { K: 18, M: 5, fs: 14 }), P = coin(F), Q = bouger(F, s, o), b = boite(P), c = boite(Q);
    G.poly(deplace(P, [.5, (4 - b[3]) * pick([.2, .8])]), { c: BLEU }).poly(deplace(Q, [7.6 - c[2], Math.max(0, (4 - c[3]) * pick([.2, .8]))]), { c: ROUGE });
    return G.svg({ classe: 'pat-mini', aria: 'Une figure bleue et une figure rouge' });
  }
  const DITS_TRI = {
    glisse: [['Un siège de télésiège avance le long de son câble droit', 'Tous ses points font le même déplacement'], ['Un palet file tout droit sans tourner', 'Tous ses points font le même déplacement'], ['Un tiroir s’ouvre', 'Il glisse tout droit']],
    tourne: [['Axel fait une pirouette sur place', 'Il pivote'], ['L’aiguille d’une montre avance', 'Elle tourne autour du centre'], ['La porte du vestiaire s’ouvre', 'Elle tourne autour de ses gonds']],
    retourne: [['Le reflet d’Axel dans un miroir', 'Gauche et droite sont échangées'], ['On retourne une crêpe comme une page', 'On voit l’autre face']],
    deforme: [['Un ballon que l’on gonfle', 'Sa taille change'], ['Une photo que l’on agrandit', 'Sa taille change'], ['Un bonhomme de neige qui fond', 'Sa forme change']]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(WHY).forEach(s => {
      const o = rand(0, 5);
      shuffle(FORMES).slice(0, 2).forEach((F, i) => items.push({ cat: s, html: mini(F, s, o + i), why: WHY[s] }));
      const [t, w] = pick(DITS_TRI[s]); items.push({ cat: s, html: `<span class="pat-dit">${t}</span>`, why: `${w}.` });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Toutes les figures sont rangées !', parfait: 'Sans aucune erreur : le jury te donne 10 sur 10 !', reste: 'Figures', unite: 'figure',
    consigne: 'Comment la figure bleue est-elle devenue la rouge ? Glisse chaque carte dans le bon casier.', choisir: 'Choisis maintenant un casier.', rate: 'Pas ce casier !', nomCible: 'Casier'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => { const n = String(t).replace(/<[^>]*>/g, '').length; return `<span class="pat-bul${n > 8 ? ' pat-petit' : ''}">${t}</span>`; };
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(f => f !== String(bon))).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const Q = (t, f = '') => `<div class="pat-bul-q">${f}<span>${T(t)}</span></div>`;
  const oui = ok => choix(ok ? 'vrai' : 'faux', ['vrai', 'faux']);
  const PLAN = { K: 34, M: 34, fs: 25 }, FB = 'pat-fig-bul';
  const qConf = s => () => { const K = config(s, { w: 380, h: 210, m: 38 }), q = pick(K.Q); return { q: Q(`$${q.u}$ glisse en $${q.v}$. $${q.x}$ glisse en… ?`, figConfig(K, { q, fs: 26, classe: FB })), why: T(raison(q)), choices: choix(T(`$${q.r}$`), Object.keys(K.P).filter(n => n !== q.x).map(n => T(`$${n}$`))) }; };
  const quad = () => pick([['ABCD', 'un rectangle'], ['EFGH', 'un losange'], ['KLMN', 'un carré']]);
  const QB = [
    ...[0, 1, 2].map(() => () => { const v = vecteur(5, 3, .2), W = Math.abs(v[0]) + 1, H = Math.abs(v[1]) + 1, M = [v[0] < 0 ? W - .5 : .5, v[1] < 0 ? H - .5 : .5].map(Math.floor), G = glace(Math.max(W, 4), Math.max(H, 3), PLAN); G.fleche(M, plus(M, v), { c: ROUGE }).point(M, 'M', { c: ROUGE, a: v[1] > 0 ? 270 : 90 }).point(plus(M, v), 'N', { c: ROUGE, a: v[1] < 0 ? 270 : 90 }); return { q: Q('De $M$ à $N$ ?', G.svg({ classe: FB })), why: `${depl(v)}.`, choices: choix(court(v), [court([-v[0], -v[1]]), court([v[1] || 1, v[0] || 1]), court([v[0], -v[1] || 1]), court([v[0] + Math.sign(v[0] || 1), v[1]])]) }; }),
    ...[0, 1].map(() => () => { const X = quiEstImage({ W: 8, H: 4, plan: PLAN, classe: FB }); return { q: Q('$M$ glisse en $N$. L’image de $A$ ?', X.svg), why: `${depl(X.v)}, à partir de A.`, choices: choix(T(`$${X.bon}$`), X.noms.map(n => T(`$${n}$`))) }; }),
    qConf('para'), qConf('para'), qConf('hexa'), qConf('double'),
    () => { const n = rand(4, 12), k = pick([2, 3]); return { q: Q(`$A′B′$ est l’image de $AB$ par une translation. $AB$ = ${n} cm. $A′B′$ = ?`), why: `La translation conserve les longueurs : ${n} cm.`, choices: choix(`${n} cm`, [`${n * k} cm`, `${n + 2} cm`, `${2 * n + 1} cm`, `${n - 1} cm`]) }; },
    () => { const n = pick([25, 35, 40, 55, 70, 110]); return { q: Q(`Un angle mesure ${n}°. Son image par une translation ?`), why: 'La translation conserve les angles.', choices: choix(`${n}°`, [`${180 - n}°`, `${2 * n}°`, `${n + 10}°`]) }; },
    () => { const n = rand(6, 20); return { q: Q(`Une figure a une aire de ${n} cm². L’aire de son image ?`), why: 'La translation conserve les aires.', choices: choix(`${n} cm²`, [`${2 * n} cm²`, `${n + 4} cm²`, `${n * n} cm²`]) }; },
    () => { const c = rand(3, 9); return { q: Q(`Un losange de côté ${c} cm. Le périmètre de son image ?`), why: `Son image est un losange de côté ${c} cm : 4 × ${c} = ${4 * c} cm.`, choices: choix(`${4 * c} cm`, [`${2 * c} cm`, `${c * c} cm`, `${4 * c + 4} cm`, `${c + 4} cm`]) }; },
    () => { const [n, d] = quad(); return { q: Q(`$${n}$ est ${d}. Son image par une translation ?`), why: 'La figure et son image sont superposables.', choices: choix(d, ['un rectangle', 'un losange', 'un carré', 'un trapèze']) }; },
    () => ({ q: Q('L’image de la droite $(AB)$ est une droite…'), why: 'L’image d’une droite est une droite parallèle.', choices: choix('parallèle à (AB)', ['perpendiculaire à (AB)', 'qui coupe (AB)']) }),
    () => { const a = rand(4, 9), c = rand(1, a - 1), s = pick([1, -1]); return { q: Q(`${a} vers la droite, puis ${c} vers la ${s > 0 ? 'droite' : 'gauche'}. En une fois ?`), why: `${a} ${s > 0 ? '+' : '−'} ${c} = ${a + s * c} vers la droite.`, choices: choix(court([a + s * c, 0]), [court([a - s * c, 0]), court([-(a + s * c), 0]), court([a + s * c + 1, 0])]) }; },
    () => { const v = vecteur(6, 4, 0); return { q: Q(`Axel fait ${court(v)}. Pour revenir au départ ?`), why: 'Même longueur et même direction, mais sens contraire.', choices: choix(court([-v[0], -v[1]]), [court(v), court([-v[0], v[1]]), court([v[0], -v[1]])]) }; },
    ...[0, 1].map(() => () => { const F = pick(FRISES.filter(f => f.p < 6)); return { q: Q('Le motif se répète tous les… ?', frise(F, 12, { classe: FB, K: 26, M: 8 })), why: `La frise se superpose à elle-même en glissant de ${F.p} carreaux.`, choices: choix(carreaux(F.p), [2, 3, 4, 5, 6, 7].filter(n => n % F.p).map(carreaux)) }; }),
    () => { const l = rand(3, 6), n = pick([5, 8, 10, 20]); return { q: Q(`Motif de ${l} cm, frise de ${l * n} cm. Combien de motifs ?`), why: `${l * n} ÷ ${l} = ${n} motifs.`, choices: choix(n, [n - 1, n + 1, n + 5, l * n - l]) }; },
    ...['def', 'def', 'para', 'prop', 'frise'].map(k => () => { const [t, ok, w] = pick(DITS[k].filter(x => x[0].length < 90)); return { q: Q(t), why: w, choices: oui(ok) }; })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles de givre', intro: 'Une question apparaît en haut. Vise avec le lance-boules de neige la bulle de givre qui porte la bonne réponse.', feu: '❄️ Lancer !', perdu: 'La glace a fondu !', fini: 'La patinoire ferme !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire, et A\' = A′.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch11'] = C;
})(window.MJ);
