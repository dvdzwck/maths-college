/* Contenu du chapitre 12 de 3e « Homothéties » (univers « Le Studio Grand Écran », studio de cinéma).
   Ce fichier contient :
   - MJ.Hom : écriture des nombres et des lettres, figures en SVG à l'échelle (points sur une droite, droite graduée,
     triangle et son image, quadrillage, lampe et ombre, triangles cotés, rectangle, cube), lecture des réponses tapées
     (rapport « k = −2 », longueur, aire, volume, expression |k|, k², |k|³) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres tapés sont lus par MJ.Aire.nb (js/content/5e-ch08-aires.js) et les mots par MJ.Dec.mot (js/content/6e-ch08-decimaux.js).
   Source : la leçon de David « [cours]Homotheties.tex » et ses questions flash (Drive, Mes cours de collège, 3e, chapitre 12). */
(function (MJ) {
  const { rand, pick, shuffle, frac, reduce } = MJ.U;
  const C = {};

  /* ================= Écriture ================= */
  const fmt = x => MJ.Aire.fmt(x);
  /* Une lettre de formule (italique arrondi, pour ne pas la confondre avec ×) */
  const v = l => `<span class="ci-var">${l}</span>`;
  const K = v('k');
  /* Rapport p/q : texte (« −3/2 »), HTML (fraction verticale) */
  const fr = (p, q) => { const [a, b] = reduce(Math.abs(p), Math.abs(q)); const s = p * q < 0 ? '−' : ''; return s + (b === 1 ? a : `${a}/${b}`); };
  const frH = (p, q) => { const [a, b] = reduce(Math.abs(p), Math.abs(q)); const s = p * q < 0 ? '−' : ''; return s + (b === 1 ? a : frac(a, b)); };
  const cote = k => (k > 0 ? 'du même côté' : 'de l’autre côté');

  /* ================= Figures =================
     Bleu : figure de départ ; rouge : son image ; noir : le centre O. */
  const INK = '#1f1b3a', BLEU = '#1d5fbf', ROUGE = '#d6283c', VERT = '#1b8a4c', GRIS = '#8d86a8';
  const n1 = x => (Math.round(x * 10) / 10).toString();
  const texte = (x, y, t, c = INK, fs = 18, a = 'middle') => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" class="ci-pt" font-size="${fs}" fill="${c}">${t}</text>`;
  const point = (x, y, c = INK, r = 4.5) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.2"/>`;
  const trait = (x1, y1, x2, y2, c = INK, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)} L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const poly = (P, c, plein = '22') => `<path d="M${P.map(p => n1(p[0]) + ' ' + n1(p[1])).join(' L')} Z" fill="${c}${plein}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
  const svg = (w, hh, corps, aria, classe = '', x0 = 0, y0 = 0) => `<svg class="ci-fig ${classe}" viewBox="${n1(x0)} ${n1(y0)} ${n1(w)} ${n1(hh)}" style="--w:${Math.round(w)}px" role="img" aria-label="${aria}">${corps}</svg>`;
  /* Cote entre deux points d'une horizontale */
  const accolade = (x1, x2, y, t, c, haut) => trait(x1, y, x2, y, c, 2) + trait(x1, y - 5, x1, y + 5, c, 2) + trait(x2, y - 5, x2, y + 5, c, 2) + texte((x1 + x2) / 2, haut ? y - 7 : y + 19, t, String(t).includes('?') ? ROUGE : c, 17);

  /* O, M et M′ sur une droite, à l'échelle. o : { k, noms: ['O','M','M′'], om: '3 cm', om2: '?', image: false pour cacher M′ } */
  function ligne(o) {
    const [nO, nM, nI] = o.noms || ['O', 'M', 'M′'], k = o.k, W = 380;
    const min = Math.min(0, k, 0), max = Math.max(1, k), u = (W - 90) / (max - min);
    const X = t => 45 + (t - min) * u;
    let s = trait(8, 60, W - 8, 60, GRIS, 2.5);
    if (o.om) s += accolade(X(0), X(1), 28, o.om, BLEU, true);
    if (o.om2) s += accolade(Math.min(X(0), X(k)), Math.max(X(0), X(k)), 104, o.om2, ROUGE, false);
    s += point(X(0), 60) + texte(X(0), 84, nO) + point(X(1), 60, BLEU) + texte(X(1), 84, nM, BLEU);
    if (o.image !== false) s += point(X(k), 60, ROUGE) + texte(X(k), 84, nI, ROUGE);
    return svg(W, o.om2 ? 130 : 96, s, `Les points ${nO}, ${nM}${o.image !== false ? ' et ' + nI : ''} sont alignés`, 'ci-ligne ' + (o.classe || ''));
  }

  /* Droite graduée de a à b, une graduation = 1 unité. pts : [{ x, l, c }] ; o.unite : dessine l'unité ;
     o.large : largeur totale imposée (l'unité s'adapte), o.marge : marge de chaque côté */
  function droite(a, b, pts, o = {}) {
    const m = o.marge || 25, u = o.large ? (o.large - 2 * m) / (b - a) : o.u || 30, W = (b - a) * u + 2 * m, X = x => m + (x - a) * u, y = 40;
    let s = trait(6, y, W - 10, y, INK, 2.5) + `<path d="M${W - 14} ${y - 6} L${W - 4} ${y} L${W - 14} ${y + 6}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    for (let x = a; x <= b; x++) s += trait(X(x), y - 6, X(x), y + 6, INK, 2);
    pts.forEach(p => { s += point(X(p.x), y, p.c || INK, 5.5) + texte(X(p.x), p.bas === false ? y - 14 : y + 27, p.l, p.c || INK, o.fs || 19); });
    if (o.unite !== false) s += trait(X(0), y - 20, X(1), y - 20, VERT, 2.5) + texte(X(.5), y - 26, '1', VERT, 14);
    return svg(W, 76, s, 'Droite graduée avec les points ' + pts.map(p => p.l).join(', '), 'ci-droite ' + (o.classe || ''));
  }

  /* Lettre placée à l'extérieur d'un polygone */
  function dehors(P, i, r) {
    const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length;
    const d = Math.hypot(P[i][0] - cx, P[i][1] - cy) || 1;
    return [P[i][0] + (P[i][0] - cx) / d * r, P[i][1] + (P[i][1] - cy) / d * r + 6];
  }

  /* Un triangle et son image par l'homothétie de centre O et de rapport k, à l'échelle.
     o : { k, centre: false pour cacher O et les rayons, noms: ['A','B','C'], suffixe: '′', lettres: false } */
  function image(o) {
    const k = o.k, noms = o.noms || ['A', 'B', 'C'], suf = o.suffixe || '′';
    const inc = (o.inc == null ? rand(-25, 25) : o.inc) * Math.PI / 180;
    const T = [[78, -14], [118, 12], [98, -44]].map(([x, y]) => [x * Math.cos(inc) - y * Math.sin(inc), x * Math.sin(inc) + y * Math.cos(inc)]);
    const I = T.map(p => p.map(c => c * k)), tous = [[0, 0], ...T, ...I];
    const bx = tous.map(p => p[0]), by = tous.map(p => p[1]);
    const e = Math.min(330 / (Math.max(...bx) - Math.min(...bx)), 210 / (Math.max(...by) - Math.min(...by)));
    const S = P => P.map(p => p.map(c => c * e)), Te = S(T), Ie = S(I);
    let s = '';
    if (o.centre !== false) {
      Te.forEach((p, i) => { const q = Ie[i], loin = k > 1 ? q : p, autre = k < 0 ? q : [0, 0]; s += trait(autre[0], autre[1], loin[0], loin[1], GRIS, 1.8, '6 5'); });
    }
    s += poly(Te, BLEU) + poly(Ie, ROUGE);
    if (o.centre !== false) s += point(0, 0) + texte(-2, k < 0 ? 24 : 22, o.O || 'O');
    if (o.lettres !== false) for (let i = 0; i < 3; i++) {
      const a = dehors(Te, i, 14), b = dehors(Ie, i, 16);
      s += texte(a[0], a[1], noms[i], BLEU, 17) + texte(b[0], b[1], noms[i] + suf, ROUGE, 17);
    }
    const xs = [0, ...Te, ...Ie].map(p => p[0] || 0), ys = [0, ...Te, ...Ie].map(p => p[1] || 0), m = 30;
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return svg(Math.max(...xs) - x0 + m, Math.max(...ys) - y0 + m, s, 'Un triangle bleu et son image rouge par une homothétie', o.classe || '', x0, y0);
  }

  /* Quadrillage. o : { x0, x1, y0, y1, polys: [{ p, n, c }], O: [x, y], rayons: [[x, y]…], pts: [{ p, l, c }], axes } */
  const PAS = 26, BORD = 16;
  function grille(o) {
    const X = x => BORD + (x - o.x0) * PAS, Y = y => BORD + (o.y1 - y) * PAS;
    const W = (o.x1 - o.x0) * PAS + 2 * BORD, H = (o.y1 - o.y0) * PAS + 2 * BORD;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    for (let x = o.x0; x <= o.x1; x++) s += trait(X(x), Y(o.y0), X(x), Y(o.y1), '#cfcae0', 1.2);
    for (let y = o.y0; y <= o.y1; y++) s += trait(X(o.x0), Y(y), X(o.x1), Y(y), '#cfcae0', 1.2);
    if (o.axes) s += trait(X(o.x0), Y(0), X(o.x1), Y(0), INK, 2) + trait(X(0), Y(o.y0), X(0), Y(o.y1), INK, 2) + texte(X(1), Y(0) + 17, '1', INK, 14) + texte(X(0) - 10, Y(1) + 5, '1', INK, 14);
    (o.rayons || []).forEach(([a, b]) => { s += trait(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), GRIS, 1.8, '6 5'); });
    (o.polys || []).forEach(q => {
      const P = q.p.map(([x, y]) => [X(x), Y(y)]);
      s += poly(P, q.c || BLEU);
      (q.n || []).forEach((l, i) => { const d = dehors(P, i, 13); s += texte(d[0], d[1], l, q.c || BLEU, 17); });
    });
    (o.pts || []).forEach(q => { s += point(X(q.p[0]), Y(q.p[1]), q.c || INK, 5) + texte(X(q.p[0]) + 11, Y(q.p[1]) - 8, q.l, q.c || INK, 17); });
    if (o.O) s += point(X(o.O[0]), Y(o.O[1]), INK, 5.5) + texte(X(o.O[0]) - 12, Y(o.O[1]) + 18, 'O');
    s += '<g class="ci-calque"></g>';
    return svg(W, H, s, o.aria || 'Figure sur quadrillage', 'ci-grille ' + (o.classe || ''));
  }
  /* Nœud du quadrillage touché par l'élève */
  grille.noeud = (el, ev, o) => {
    const r = el.getBoundingClientRect(), W = (o.x1 - o.x0) * PAS + 2 * BORD, e = W / r.width;
    const x = Math.round(((ev.clientX - r.left) * e - BORD) / PAS + o.x0), y = Math.round(o.y1 - ((ev.clientY - r.top) * e - BORD) / PAS);
    return [Math.max(o.x0, Math.min(o.x1, x)), Math.max(o.y0, Math.min(o.y1, y))];
  };
  grille.X = (o, x) => BORD + (x - o.x0) * PAS;
  grille.Y = (o, y) => BORD + (o.y1 - y) * PAS;

  /* Lampe L, silhouette à la distance d, écran à la distance D : l'ombre est l'image de la silhouette.
     o : { d, D, labels: { d, D, h, H }, sil: chemin d'image, ombre: false pour ne pas montrer l'ombre, max: distance maximale du dessin } */
  function lampe(o) {
    const W = 460, x0 = 38, ax = 112, lab = o.labels || {}, max = o.max || o.D;
    const e = (W - x0 - 78) / max, Hpx = (o.hmax || 164) * (o.max ? o.D / o.max : 1), hpx = Hpx * o.d / o.D;
    const xs = x0 + o.d * e, xe = x0 + o.D * e, img = o.sil || 'img/cinema/dino.png', r = 1.066;
    const pic = (x, hh, noir) => `<image href="${img}" x="${n1(x - hh * r / 2)}" y="${n1(ax - hh / 2)}" width="${n1(hh * r)}" height="${n1(hh)}" preserveAspectRatio="none"${noir ? ' style="filter:brightness(0);opacity:.62"' : ''}/>`;
    let s = `<rect x="${n1(xe - 3)}" y="14" width="9" height="196" rx="2" fill="#cfcae0" stroke="${INK}" stroke-width="2"/>`;
    if (o.ombre !== false) s += `<path d="M${x0} ${ax} L${n1(xe)} ${n1(ax - Hpx / 2)} V${n1(ax + Hpx / 2)} Z" fill="#ffd84d55"/>` + trait(x0, ax, xe, ax - Hpx / 2, '#e09b00', 2, '7 5') + trait(x0, ax, xe, ax + Hpx / 2, '#e09b00', 2, '7 5') + trait(xe + 1, ax - Hpx / 2, xe + 1, ax + Hpx / 2, INK, 7);
    s += trait(xs, ax - hpx / 2, xs, ax + hpx / 2, BLEU, 5);
    s += `<g class="ci-sil">${pic(xs, hpx, false)}</g>`;
    s += `<circle cx="${x0}" cy="${ax}" r="11" fill="#ffd43b" stroke="${INK}" stroke-width="3"/>` + texte(x0 - 22, ax + 6, 'L');
    if (lab.d) s += accolade(x0, xs, 226, lab.d, BLEU, false);
    if (lab.D) s += accolade(x0, xe, 262, lab.D, ROUGE, false);
    if (lab.h) s += texte(xs, ax - hpx / 2 - 10, lab.h, BLEU, 17);
    if (lab.H) s += texte(xe + 12, ax + 6, lab.H, ROUGE, 17, 'start');
    return svg(W, lab.D ? 288 : lab.d ? 252 : 216, s, 'Une lampe L éclaire une silhouette ; son ombre se forme sur un écran parallèle', 'ci-lampe ' + (o.classe || ''));
  }

  /* Triangle à l'échelle. o : { c: [c0, c1, c2] longueurs (côté i entre les sommets i et i+1), lab: textes des côtés,
     ang: textes des angles, n: lettres, taille: plus grande dimension en px, rot, col } */
  function triangle(o) {
    const [a, b, c] = o.c, x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x));
    let P = [[0, 0], [a, 0], [x, -y]];
    const rot = (o.rot == null ? rand(-40, 40) : o.rot) * Math.PI / 180, sy = o.sym ? -1 : 1;
    P = P.map(([px, py]) => { px *= sy; return [px * Math.cos(rot) - py * Math.sin(rot), px * Math.sin(rot) + py * Math.cos(rot)]; });
    const dim = Q => Math.max(Math.max(...Q.map(p => p[0])) - Math.min(...Q.map(p => p[0])), Math.max(...Q.map(p => p[1])) - Math.min(...Q.map(p => p[1])));
    const e = (o.taille || 130) / dim(P);
    P = P.map(p => p.map(z => z * e));
    const g = [0, 1].map(i => (P[0][i] + P[1][i] + P[2][i]) / 3), col = o.col || BLEU, fs = 16;
    let s = poly(P, col);
    (o.lab || []).forEach((t, i) => {
      if (t == null) return;
      const p = P[i], q = P[(i + 1) % 3], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      let nx = q[1] - p[1], ny = p[0] - q[0]; const l = Math.hypot(nx, ny); nx /= l; ny /= l;
      if ((mx - g[0]) * nx + (my - g[1]) * ny < 0) { nx = -nx; ny = -ny; }
      const r = 13 + String(t).length * 4.2 * Math.abs(nx);
      s += texte(mx + nx * r, my + ny * r + 5.5, t, String(t).includes('?') ? ROUGE : INK, fs);
    });
    (o.ang || []).forEach((t, i) => {
      const p = P[i], u = [1, 2].map(j => { const q = P[(i + j) % 3], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; });
      if (t == null) return;
      const rr = 17, dr = u[0][0] * u[1][1] - u[0][1] * u[1][0] > 0 ? 1 : 0;
      if (t === '⟂') { s += `<path d="M${n1(p[0] + u[0][0] * 12)} ${n1(p[1] + u[0][1] * 12)} l${n1(u[1][0] * 12)} ${n1(u[1][1] * 12)} L${n1(p[0] + u[1][0] * 12)} ${n1(p[1] + u[1][1] * 12)}" fill="none" stroke="${INK}" stroke-width="2"/>`; return; }
      s += `<path d="M${n1(p[0] + u[0][0] * rr)} ${n1(p[1] + u[0][1] * rr)} A${rr} ${rr} 0 0 ${dr} ${n1(p[0] + u[1][0] * rr)} ${n1(p[1] + u[1][1] * rr)}" fill="none" stroke="${ROUGE}" stroke-width="2.5"/>`;
      const d = dehors(P, i, o.n ? 34 : 20); s += texte(d[0], d[1], t, String(t).includes('?') ? ROUGE : INK, fs);
    });
    (o.n || []).forEach((l, i) => { const d = dehors(P, i, 13); s += texte(d[0], d[1], l, col, 17); });
    const m = o.ang ? 44 : 34, xs = P.map(p => p[0]), ys = P.map(p => p[1]), X0 = Math.min(...xs) - m, Y0 = Math.min(...ys) - m + 6;
    return svg(Math.max(...xs) - X0 + m, Math.max(...ys) - Y0 + m - 4, s, 'Triangle' + (o.n ? ' ' + o.n.join('') : ''), 'ci-tri3 ' + (o.classe || ''), X0, Y0);
  }

  /* Rectangle coté (photo, affiche) et cube coté ; dedans : texte écrit à l'intérieur */
  function rectangle(l, hh, o = {}) {
    const e = (o.taille || 110) / Math.max(l, hh), w = l * e, H = hh * e, col = o.col || BLEU;
    return svg(w + 90, H + 44, `<rect x="16" y="8" width="${n1(w)}" height="${n1(H)}" rx="3" fill="${col}22" stroke="${col}" stroke-width="3"/>` + texte(16 + w / 2, H + 28, o.l || '', INK, 16) + texte(w + 22, H / 2 + 13, o.h || '', INK, 16, 'start') + (o.dedans ? texte(16 + w / 2, H / 2 + 14, o.dedans, col, 16) : ''), 'Rectangle', 'ci-rect ' + (o.classe || ''));
  }
  function cube(t, o = {}) {
    const a = o.taille || 70, d = a * .38, col = o.col || BLEU, y = 8 + d;
    return svg(a + d + 70, a + d + 40, `<path d="M12 ${n1(y)} l${n1(d)} ${n1(-d)} h${a} l${n1(-d)} ${n1(d)} Z" fill="${col}14" stroke="${col}" stroke-width="3" stroke-linejoin="round"/><path d="M${12 + a} ${n1(y)} l${n1(d)} ${n1(-d)} v${a} l${n1(-d)} ${n1(d)} Z" fill="${col}38" stroke="${col}" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="${n1(y)}" width="${a}" height="${a}" fill="${col}22" stroke="${col}" stroke-width="3"/>` + texte(12 + a / 2, y + a + 22, t, INK, 16) + (o.dedans ? texte(12 + a / 2, y + a / 2 + 6, o.dedans, col, 15) : ''), 'Cube', 'ci-cube ' + (o.classe || ''));
  }
  /* Un petit objet et un immeuble (ou un arbre), leurs ombres et les rayons du soleil parallèles : deux triangles semblables.
     o : { h, o, H, O } textes des hauteurs et des ombres ; miroir : le petit triangle est retourné (rayon réfléchi) ; arbre */
  function ombres(o) {
    const y = 150, gH = 118, gO = 150, pH = 47, pO = 60, x1 = 70, x2 = o.miroir ? 70 : 290;
    let s = `<rect x="0" y="${y}" width="470" height="46" fill="#efe6d2"/>` + trait(0, y, 470, y, INK, 3);
    const tri = (x, hh, w, c) => `<path d="M${x} ${y} V${y - hh} L${x + w} ${y} Z" fill="${c}22"/>` + trait(x + w, y, x, y - hh, '#e09b00', 2.5, '7 5') + `<path d="M${x + (w > 0 ? 10 : -10)} ${y} v-10 h${w > 0 ? -10 : 10}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
    s += tri(x1, gH, gO, ROUGE);
    if (o.arbre) s += trait(x1, y, x1, y - gH + 34, '#7a4a1d', 9) + `<circle cx="${x1}" cy="${y - gH + 26}" r="26" fill="#58b368" stroke="${INK}" stroke-width="2.5"/>`;
    else s += `<rect x="${x1 - 34}" y="${y - gH}" width="34" height="${gH}" fill="#b9b3d6" stroke="${INK}" stroke-width="2.5"/>` + [0, 1, 2, 3].map(i => `<rect x="${x1 - 25}" y="${y - gH + 12 + i * 25}" width="16" height="12" fill="#ffe08a" stroke="${INK}" stroke-width="1.5"/>`).join('');
    const xp = o.miroir ? x1 + gO + pO : x2;
    s += tri(xp, pH, o.miroir ? -pO : pO, BLEU) + trait(xp, y, xp, y - pH, BLEU, 6);
    if (o.miroir) s += trait(x1 + gO - 12, y, x1 + gO + 12, y, '#4cc9f0', 7) + texte(x1 + gO, y - 14, 'miroir', INK, 14);
    const a = o.miroir ? x1 + gO : xp, z = o.miroir ? xp : xp + pO;
    s += accolade(x1, x1 + gO - (o.miroir ? 3 : 0), y + 16, o.O, ROUGE, false) + accolade(a + (o.miroir ? 3 : 0), z, y + 16, o.o, BLEU, false);
    s += texte(o.arbre ? x1 - 30 : x1 - 40, y - 40, o.H, String(o.H).includes('?') ? ROUGE : INK, 17, 'end') + texte(o.miroir ? xp + 10 : xp - 9, y - pH / 2 + 6, o.h, BLEU, 17, o.miroir ? 'start' : 'end');
    return svg(470, 196, s, 'Deux objets verticaux et leurs triangles rectangles semblables', 'ci-ombres ' + (o.classe || ''));
  }
  const duo = (a, b, fleche = '→') => `<div class="ci-duo">${a}<span class="ci-fleche">${fleche}</span>${b}</div>`;

  /* ================= Lecture des réponses tapées ================= */
  const { mot, vraiFaux } = MJ.Dec;
  /* Rapport : « k = −2 », « -2 », « +1,5 », « 3/2 ». rep : écriture affichée dans la correction */
  const rapport = (x, msgs = {}, rep) => {
    const t = MJ.Aire.nb(x, msgs);
    return { rep: rep || fmt(x), check: s => {
      const u = String(s).replace(/^\s*k\s*=\s*/i, '').replace(/^\s*\+\s*/, ''), r = t.check(u);
      if (!r.ok && !r.msg) { const y = MJ.U.lireNombre(u); if (y && Math.abs(y.n / y.d + x) < 1e-9) return { ok: false, msg: 'La valeur est bonne, mais regarde le signe : même côté de O, rapport positif ; de l’autre côté, rapport négatif.' }; if (y && Math.abs(y.n / y.d - x) < .01) return { ok: false, msg: 'C’est une valeur approchée : écris la valeur exacte avec une fraction.' }; }
      return r;
    } };
  };
  /* Longueur (L), aire (A) ou volume (V) : l'unité est facultative, mais doit être du bon genre */
  const VOL = /(km|dm|cm|mm|m)\s*(³|3|\^3)$|(litres?|l)$/i;
  const mesure = (x, genre, msgs = {}) => {
    const t = MJ.Aire.nb(x, msgs, { genre: genre === 'V' ? null : genre });
    return { rep: fmt(x), check: s => {
      const u = String(s).trim(), vol = VOL.test(u) && !/^\d+$/.test(u);
      if (genre !== 'V' && vol) return { ok: false, msg: genre === 'A' ? 'Une aire s’exprime en cm², m²…, pas en unités de volume.' : 'Une longueur s’exprime en cm, m…, pas en unités de volume.' };
      if (genre === 'V' && !vol && /[a-z²]\s*2?$/i.test(u)) return { ok: false, msg: 'Un volume s’exprime en cm³, m³…' };
      return t.check(genre === 'V' ? u.replace(VOL, '') : u);
    } };
  };
  const nombre = (x, msgs = {}) => MJ.Aire.nb(x, msgs);
  /* Expression : |k|, k², |k|³ (k^2, k × k, |k|^3… acceptés) */
  const normE = s => String(s || '').toLowerCase().replace(/\s+/g, '').replace(/[×*]/g, '').replace(/\^?2/g, '²').replace(/\^?3/g, '³').replace(/^\|k\|²$|^kk$|^\(k\)²$|^\|k²\|$/, 'k²').replace(/^\|k³\|$|^\|k\|\|k\|\|k\|$/, '|k|³').replace(/^valeurabsoluedek$/, '|k|');
  const expr = (bon, msgs = {}) => ({ rep: bon, check: s => {
    const t = normE(s);
    if (t === normE(bon)) return { ok: true };
    if (t === 'k' && bon === '|k|') return { ok: false, msg: 'k peut être négatif, mais une longueur est toujours positive : écris |k|.' };
    if (t === 'k³' && bon === '|k|³') return { ok: false, msg: 'k peut être négatif, mais un volume est toujours positif : écris |k|³.' };
    const m = Object.keys(msgs).find(z => normE(z) === t);
    return { ok: false, msg: m ? msgs[m] : '' };
  } });

  /* ================= Jeu de tri : agrandissement, réduction ou même taille ================= */
  C.triCategories = [
    { id: 'red', label: 'Réduction', hint: 'l’image est plus petite' },
    { id: 'eq', label: 'Même taille', hint: 'ni l’un ni l’autre' },
    { id: 'agr', label: 'Agrandissement', hint: 'l’image est plus grande' }
  ];
  const kTxt = t => `<span class="ci-tri-k">${K} = ${t}</span>`;
  C.triItems = function () {
    const pourquoi = (k, t) => (Math.abs(k) > 1 ? `${t} est plus grand que 1 en valeur absolue : agrandissement.` : Math.abs(k) < 1 ? `${t} est entre −1 et 1 : réduction.` : k === 1 ? 'k = 1 : la figure ne bouge pas.' : 'k = −1 : symétrie centrale, la figure garde sa taille.');
    const deK = (k, html = fmt(k), t = fmt(k)) => ({ k, html: kTxt(html), why: pourquoi(k, t) });
    const deFig = k => ({ k, html: image({ k, classe: 'ci-fig-tri', lettres: false }) + '<small class="ci-leg-tri">bleu → rouge</small>', why: `La figure rouge (l’image) est plus ${Math.abs(k) > 1 ? 'grande' : 'petite'} que la bleue.` });
    const deLong = (a, b, autre) => ({ k: b / a, html: `<span class="ci-tri-t">OM = ${a} cm<br>OM′ = ${b} cm${autre ? '<br><small>de l’autre côté de O</small>' : ''}</span>`, why: a === b ? 'OM′ = OM : la figure garde sa taille.' : `OM′ est plus ${b > a ? 'grand' : 'petit'} que OM : ${b > a ? 'agrandissement' : 'réduction'}.` });
    const aire = (html, k, t) => ({ k, html: `<span class="ci-tri-t">${html}</span>`, why: t });
    const agr = shuffle([deK(pick([3, 2.5, 4])), deK(pick([-2, -3, -1.5])), deK(1.4, frac(7, 5), '7/5'), deFig(pick([1.8, 2.2, 2.5])), deFig(-2), deLong(3, pick([7, 9, 12])), deLong(2, 5, true), aire('Aires × 9', 3, 'Les aires sont multipliées par 9 = 3² : les longueurs sont multipliées par 3.')]).slice(0, 5);
    const red = shuffle([deK(pick([.4, .7, .25])), deK(pick([-.5, -.2, -.8])), deK(.75, frac(3, 4), '3/4'), deFig(pick([.4, .5])), deFig(-.5), deLong(8, pick([2, 4, 6])), deLong(6, 3, true), aire('Maquette au ' + frac(1, 50), .02, 'Une maquette au 1/50 est 50 fois plus petite : réduction.'), aire('Aires × 0,25', .5, '0,25 = 0,5² : les longueurs sont divisées par 2.')]).slice(0, 5);
    const eq = shuffle([deK(1), deK(-1), aire('Symétrie centrale', -1, 'La symétrie centrale est l’homothétie de rapport −1 : même taille.'), deLong(4, 4, true)]).slice(0, 2);
    return shuffle([...agr.map(x => ({ ...x, cat: 'agr' })), ...red.map(x => ({ ...x, cat: 'red' })), ...eq.map(x => ({ ...x, cat: 'eq' }))]);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Bobines rangées !', parfait: 'Aucune erreur : digne d’un grand monteur !', reste: 'Bobines', unite: 'bobine',
    consigne: 'Glisse chaque homothétie dans la bonne boîte : réduction, même taille ou agrandissement.',
    choisir: 'Choisis maintenant une boîte.', rate: 'Pas cette boîte !', nomCible: 'Boîte'
  };

  /* ================= Dominos : un même rapport, plusieurs écritures ================= */
  const VALS = [[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [-1, 1], [5, 2], [-5, 2], [1, 3], [-1, 3], [4, 1], [1, 4]];
  function ecrituresDom([p, q]) {
    const z = pick([2, 3]);
    const pic = { html: droite(Math.min(0, p), Math.max(q, p), [{ x: 0, l: 'O' }, { x: q, l: 'A', c: BLEU }, { x: p, l: 'A′', c: ROUGE }], { unite: false, classe: 'ci-dom-fig', large: 124, marge: 17, fs: 20 }) };
    const w = [
      { html: `<span class="ci-dom-t">OA = ${q * z}<br>OA′ = ${Math.abs(p) * z}<br>${cote(p)} de O</span>` },
      { html: `<span class="ci-dom">${K} = ${q === 1 ? (p < 0 ? '−' : '') + frac(Math.abs(p) * z, z) : frH(p, q)}</span>` }
    ];
    if (q !== 3) w.push({ html: `<span class="ci-dom">${K} = ${fmt(p / q)}</span>` });
    if (p === -1 && q === 1) w.push({ html: '<span class="ci-dom-t">symétrie centrale<br>de centre O</span>' });
    return [pic, ...shuffle(w).slice(0, 2)];
  }
  C.dominos = function (nbD = 8, intrus = 2) {
    const vals = shuffle(VALS).slice(0, nbD + 2 + intrus);
    const chaine = vals.slice(0, nbD + 2), autres = vals.slice(nbD + 2);
    const W = chaine.map(ecrituresDom), cle = ([p, q]) => fr(p, q);
    const dominos = [];
    for (let i = 0; i <= nbD; i++) dominos.push({ g: i === 0 ? W[0][1] : W[i][1 + (i % 2)], d: W[i + 1][0], vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(k)[1], d: ecrituresDom(cible)[0], vg: cle(k), vd: cle(cible), intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nbD };
  };
  C.dominosTextes = {
    consigne: 'A′ est l’image de A par l’homothétie de centre O et de rapport k. Accroche au bout le domino dont la moitié gauche donne le même rapport.',
    faux: 'Ces deux moitiés ne donnent pas le même rapport : calcule OA′ ÷ OA, puis regarde si A et A′ sont du même côté de O.'
  };

  /* ================= Bulles : questions de tout le chapitre ================= */
  const b = t => `<span class="ci-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const om = rand(2, 6), k = rand(2, 5); return { q: `OM = ${om} cm, ${K} = ${k}<br><small>OM′ = ? cm</small>`, why: `OM′ = ${k} × ${om} = ${om * k} cm.`, choices: choix(om * k, [om + k, om * k + om, om * k * k, k]) }; },
    () => { const om = pick([4, 6, 8, 10]); return { q: `OM = ${om} cm, ${K} = −0,5<br><small>OM′ = ? cm</small>`, why: `OM′ = 0,5 × ${om} = ${om / 2} cm, de l’autre côté de O.`, choices: choix(om / 2, [om * 2, fmt(-om / 2), om * 5, fmt(om - .5)]) }; },
    () => { const oa = pick([2, 3, 4]), k = pick([2, 3, 1.5, 2.5]); return { q: `OA = ${oa}, OA′ = ${fmt(oa * k)}, même côté<br><small>${K} = ?</small>`, why: `k = ${fmt(oa * k)} ÷ ${oa} = ${fmt(k)}.`, choices: choix(fmt(k), [fmt(-k), fmt(oa * k - oa), fmt(oa * oa * k), fmt(k + 1)]) }; },
    () => { const oa = pick([2, 3, 5]), k = pick([2, 3, 4]); return { q: `OA = ${oa}, OA′ = ${oa * k}, <small>de part et d’autre de O</small><br><small>${K} = ?</small>`, why: `${oa * k} ÷ ${oa} = ${k}, de l’autre côté de O : k = −${k}.`, choices: choix(fmt(-k), [k, fmt(-oa * k), '1/' + k, fmt(-(k + 1))]) }; },
    () => { const k = pick([3, 2.5, -2, -4]); return { q: `Rapport ${K} = ${fmt(k)}<br><small>effet ?</small>`, why: `${fmt(k)} n’est pas entre −1 et 1 : agrandissement.`, choices: choix('agrandit', ['réduit', 'aucun']) }; },
    () => { const k = pick([.4, -.5, .8, -.1]); return { q: `Rapport ${K} = ${fmt(k)}<br><small>effet ?</small>`, why: `${fmt(k)} est entre −1 et 1 : réduction.`, choices: choix('réduit', ['agrandit', 'aucun']) }; },
    () => ({ q: `Rapport ${K} = −1<br><small>c’est une symétrie…</small>`, why: 'k = −1 : symétrie centrale de centre O.', choices: choix('centrale', ['axiale', 'aucune']) }),
    () => { const l = rand(2, 9), k = pick([2, 3, -2, -3]); return { q: `Segment de ${l} cm, ${K} = ${fmt(k)}<br><small>nouvelle longueur ?</small>`, why: `Longueurs × |k| : ${l} × ${Math.abs(k)} = ${l * Math.abs(k)} cm.`, choices: choix(l * Math.abs(k), [l * k * k, l + Math.abs(k), fmt(-l * Math.abs(k)), l * Math.abs(k) + 1]) }; },
    () => { const a = pick([2, 3, 4, 5]), k = pick([2, 3, -2, 10]); return { q: `Aire de ${a} cm², ${K} = ${fmt(k)}<br><small>nouvelle aire ?</small>`, why: `Aires × k² : ${a} × ${k * k} = ${a * k * k} cm².`, choices: choix(a * k * k, [a * Math.abs(k), a + k * k, a * 2 * k * k, a * Math.abs(k) ** 3]) }; },
    () => { const vv = pick([1, 2, 3, 5]), k = pick([2, 10]); return { q: `Volume de ${vv} cm³, ${K} = ${k}<br><small>nouveau volume ?</small>`, why: `Volumes × |k|³ : ${vv} × ${k ** 3} = ${fmt(vv * k ** 3)} cm³.`, choices: choix(fmt(vv * k ** 3), [vv * k, vv * k * k, fmt(vv * k * 3 + 1)]) }; },
    () => { const k = rand(2, 7); return { q: `Aires multipliées par ${k * k}<br><small>rapport positif ${K} = ?</small>`, why: `k² = ${k * k} donc k = ${k}.`, choices: choix(k, [k * k, fmt(k * k / 2), k + 1, 2 * k]) }; },
    () => { const k = pick([2, 3]); return { q: `Volumes multipliés par ${k ** 3}<br><small>rapport ${K} = ?</small>`, why: `${k}³ = ${k ** 3} donc k = ${k}.`, choices: choix(k, [k ** 3 / k, k ** 3, k + 2]) }; },
    () => ({ q: 'Une homothétie conserve…<br><small>quoi ?</small>', why: 'Elle conserve les angles, l’alignement et le parallélisme.', choices: choix('les angles', ['les aires', 'les longueurs', 'les volumes']) }),
    () => ({ q: 'L’image d’une droite est une droite…<br><small>par rapport à la première</small>', why: 'L’image d’une droite est une droite qui lui est parallèle.', choices: choix('parallèle', ['sécante', 'courbe']) }),
    () => { const a = pick([30, 40, 50, 70]), k = pick([2, 3, .5]); return { q: `Angle de ${a}°, ${K} = ${fmt(k)}<br><small>angle image ?</small>`, why: `Les angles sont conservés : ${a}°.`, choices: choix(a + '°', [fmt(a * k) + '°', 180 - a + '°', a + 10 + '°']) }; },
    () => { const [t, k] = pick([[[2, 3, 4], 3], [[3, 4, 5], 2], [[2, 4, 5], 2], [[3, 5, 6], 2]]); return { q: `Côtés ${t.join(' ; ')} et ${t[0] * k} ; ${t[1] * k} ; ?<br><small>triangles semblables</small>`, why: `Rapport ${k} : ${t[2]} × ${k} = ${t[2] * k}.`, choices: choix(t[2] * k, [t[2] + t[0] * k - t[0], t[2] * k + k, t[2] * k * k]) }; },
    () => { const [a, c] = pick([[50, 70], [40, 60], [30, 80], [90, 35]]); return { q: `Angles de ${a}° et ${c}°<br><small>troisième angle du triangle ?</small>`, why: `180 − ${a} − ${c} = ${180 - a - c}°.`, choices: choix(180 - a - c + '°', [a + c + '°', 190 - a - c + '°', 90 - Math.min(a, c) + '°']) }; }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () {
    if (!sacQB.length) sacQB = shuffle(QB);
    return sacQB.pop()();
  };
  C.bullesTextes = {
    titre: 'La fontaine à soda', intro: 'Une question s’affiche en haut. Vise avec la paille la bulle de soda qui porte la bonne réponse.',
    feu: '🥤 Moteur… action !', perdu: 'Le gobelet est vide !', fini: 'Fin de l’entracte !'
  };

  MJ.Hom = { fmt, v, K, fr, frH, cote, ligne, droite, image, grille, lampe, triangle, rectangle, cube, ombres, duo, rapport, mesure, nombre, expr, mot, vraiFaux, BLEU, ROUGE, VERT, INK };
  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch12'] = C;
})(window.MJ);
