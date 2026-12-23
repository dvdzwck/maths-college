/* Outils et jeux du chapitre 14 de 5e « Représenter l'espace » (univers « Le Chantier des solides »).
   MJ.Bati contient :
   - des solides en perspective cavalière, dessinés à l'échelle : pavé, prismes (debout, couchés), pyramide, cylindre, cône, boule ;
     les arêtes cachées sont calculées et mises en pointillés ;
   - des patrons (cube, pavé, prisme, cylindre) et leur pliage animé ;
   - les 35 figures de 6 carrés, dont les 11 patrons du cube, reconnues en les pliant vraiment ;
   - des empilements de blocs ; la lecture des noms d'arêtes tapés ([AD] = DA).
   Puis les données des jeux communs : tri, dominos, bulles.
   Source : la leçon de David « [cours]Representer l espace », sa fiche d'exercices et ses questions flash (Drive, 5e, chapitre 14). */
(function (MJ) {
  const { pick, rand, shuffle } = MJ.U;
  const O = '#33261d', GRIS = '#8d7f70', BLEU = '#1f5fae', ROUGE = '#c4320a';
  const n1 = x => (Math.round(x * 10) / 10).toString();
  const v = l => `<span class="bt-var">${l}</span>`;

  /* ================= Solides en perspective cavalière =================
     Repère : x vers la droite, y vers le haut, z vers l'arrière. Fuyantes à 45°, réduites de moitié. */
  const K = Math.SQRT1_2 / 2;
  const proj = ([x, y, z]) => [x + K * z, -(y + K * z)];
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const milieu = L => L[0].map((_, i) => L.reduce((s, p) => s + p[i], 0) / L.length);

  /* Solide convexe { V: sommets, F: faces (listes d'indices) } : ajoute les normales, les faces vues et les arêtes (vues ou cachées) */
  function solide(V, F) {
    const c = milieu(V);
    const faces = F.map(f => {
      const P = f.map(i => V[i]);
      let n = cross(sub(P[1], P[0]), sub(P[2], P[0]));
      if (dot(n, sub(milieu(P), c)) < 0) n = n.map(x => -x);
      const l = Math.hypot(...n); n = n.map(x => x / l);
      return { i: f, n, vue: dot(n, [K, K, -1]) > 1e-9 };
    });
    const aretes = new Map();
    faces.forEach(f => f.i.forEach((a, k) => {
      const b = f.i[(k + 1) % f.i.length], cle = [Math.min(a, b), Math.max(a, b)].join('-');
      const e = aretes.get(cle) || { a: Math.min(a, b), b: Math.max(a, b), vue: false };
      e.vue = e.vue || f.vue; aretes.set(cle, e);
    }));
    return { V, faces, aretes: [...aretes.values()] };
  }
  /* Prisme : une base (sommets en 3 dimensions) et le vecteur qui mène à l'autre base */
  function extrusion(base, w) {
    const n = base.length, V = [...base, ...base.map(p => p.map((x, i) => x + w[i]))];
    return solide(V, [base.map((_, i) => i), base.map((_, i) => n + i), ...base.map((_, i) => [i, (i + 1) % n, n + (i + 1) % n, n + i])]);
  }
  const regulier = (n, r, a0) => Array.from({ length: n }, (_, i) => { const a = a0 + 2 * Math.PI * i / n; return [r * Math.cos(a), r * Math.sin(a)]; });
  /* Base face à nous (dessinée en vraie grandeur), le prisme s'enfonce vers l'arrière */
  const prismeFace = (pts, prof) => extrusion(pts.map(([x, y]) => [x, y, 0]), [0, 0, prof]);
  /* Prisme posé sur sa base : la base est à l'horizontale */
  const prismeDebout = (pts, h) => extrusion(pts.map(([x, z]) => [x, 0, z]), [0, h, 0]);
  /* Prisme couché dans la longueur (comme une tente vue de côté) */
  const prismeLong = (pts, L) => extrusion(pts.map(([z, y]) => [0, y, z]), [L, 0, 0]);
  /* Pavé : sommets A, B, F, E devant puis D, C, G, H derrière, comme dans la fiche d'exercices */
  const paveDroit = (L, H, P) => prismeFace([[0, 0], [L, 0], [L, H], [0, H]], P);
  const LETTRES = ['A', 'B', 'F', 'E', 'D', 'C', 'G', 'H'];
  function pyramideDe(pts, h) {
    const n = pts.length, m = milieu(pts), V = [...pts.map(([x, z]) => [x, 0, z]), [m[0], h, m[1]]];
    return solide(V, [pts.map((_, i) => i), ...pts.map((_, i) => [i, (i + 1) % n, n])]);
  }

  const texte = (x, y, t, c = O, a = 'middle', fs = 16) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" font-size="${fs}" fill="${c}" class="bt-pt">${t}</text>`;
  const trait = (a, b, c = O, w = 2.8, d = '') => `<path d="M${n1(a[0])} ${n1(a[1])} L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const poly = (P, f, c = 'none', w = 2.8) => `<path d="M${P.map(p => n1(p[0]) + ' ' + n1(p[1])).join(' L')} Z" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const teinte = n => (n[2] < -.7 ? '#ffd9a0' : n[1] > .5 ? '#fff0d2' : '#f6bd74');
  const TIRETS = '6 6';

  /* Ligne de cote horizontale à deux flèches, avec son texte au-dessus du milieu */
  const fleche = (xa, xb, y, t, c) => trait([xa + 5, y], [xb - 5, y], c, 2.2) + `<path d="M${n1(xa + 13)} ${n1(y - 5)} L${n1(xa + 5)} ${n1(y)} L${n1(xa + 13)} ${n1(y + 5)} M${n1(xb - 13)} ${n1(y - 5)} L${n1(xb - 5)} ${n1(y)} L${n1(xb - 13)} ${n1(y + 5)}" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` + texte((xa + xb) / 2, y - 7, t, c, 'middle', 17);

  /* Dessin d'un solide à faces planes. o : { px: taille maximale, lettres: [noms des sommets], cotes: [{ a, b, t, c }] (longueur écrite au milieu
     de l'arête a-b, à l'extérieur), face: n° d'une face à colorer, arete: [a, b] à colorer, sommet: n°, faux: 'plein' | 'inverse' | 'sans'
     (dessin erroné : arêtes cachées en trait plein, pointillés mal placés, arêtes cachées oubliées), classe, aria } */
  function dessin(S, o = {}) {
    const B = S.V.map(proj), xs = B.map(p => p[0]), ys = B.map(p => p[1]);
    const L = Math.max(...xs) - Math.min(...xs), H = Math.max(...ys) - Math.min(...ys), px = o.px || 150, e = Math.min(px / L, (o.py || px) / H);
    const Q = B.map(p => [(p[0] - Math.min(...xs)) * e, (p[1] - Math.min(...ys)) * e]), centre = [L * e / 2, H * e / 2];
    let s = S.faces.filter(f => f.vue).map(f => poly(f.i.map(i => Q[i]), teinte(f.n))).join('');
    if (o.face != null) s += poly(S.faces[o.face].i.map(i => Q[i]), '#6fb1f0', 'none').replace('/>', ' opacity=".75"/>');
    const cachees = S.aretes.filter(a => !a.vue), vues = S.aretes.filter(a => a.vue);
    let inverse = null;
    if (o.faux === 'inverse') {   // trois arêtes vues du sommet de devant, en haut à droite, passent en pointillés
      const j = S.V.length / 2 === 4 ? 2 : vues[0].a; inverse = vues.filter(a => a.a === j || a.b === j);
    }
    if (o.faux !== 'sans') s += cachees.map(a => (o.faux ? trait(Q[a.a], Q[a.b]) : trait(Q[a.a], Q[a.b], GRIS, 2.2, TIRETS))).join('');
    s += vues.map(a => (inverse && inverse.includes(a) ? trait(Q[a.a], Q[a.b], GRIS, 2.2, TIRETS) : trait(Q[a.a], Q[a.b]))).join('');
    if (o.arete) s += trait(Q[o.arete[0]], Q[o.arete[1]], BLEU, 6);
    if (o.sommet != null) s += `<circle cx="${n1(Q[o.sommet][0])}" cy="${n1(Q[o.sommet][1])}" r="6.5" fill="${ROUGE}"/>`;
    let g = 6, d = 6, h = 6, b = 6;
    (o.cotes || []).forEach(c => {
      const p = Q[c.a], q = Q[c.b], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      let n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l];
      if (dot(n, sub(m, centre)) < 0) n = n.map(x => -x);
      const larg = String(c.t).length * 8.6, horiz = Math.abs(n[0]) < .3;
      s += texte(m[0] + n[0] * 9, m[1] + n[1] * 9 + (horiz ? (n[1] > 0 ? 10 : 0) : 5), c.t, c.c || BLEU, horiz ? 'middle' : n[0] > 0 ? 'start' : 'end', 17);
      if (horiz) { if (n[1] > 0) b = 28; else h = 26; } else if (n[0] > 0) d = Math.max(d, m[0] + 12 + larg - L * e); else g = Math.max(g, larg + 12 - m[0]);
    });
    if (o.lettres) {
      s += Q.map((p, i) => {   // la lettre s'écarte du centre ; les sommets cachés restent lisibles
        const u = sub(p, centre), l = Math.hypot(...u) || 1;
        return texte(p[0] + u[0] / l * 15, p[1] + u[1] / l * 13 + 6, o.lettres[i], O, 'middle', 18);
      }).join('');
      g = Math.max(g, 24); d = Math.max(d, 24); h = Math.max(h, 24); b = Math.max(b, 24);
    }
    return `<svg class="bt-fig ${o.classe || ''}" viewBox="${n1(-g)} ${n1(-h)} ${n1(L * e + g + d)} ${n1(H * e + h + b)}" style="--w:${Math.round(L * e + g + d)}px" role="img" aria-label="${o.aria || 'Solide en perspective cavalière'}">${s}</svg>`;
  }

  /* Solides ronds. o : { px, R: texte du rayon, D: texte du diamètre, H: texte de la hauteur, r, h (dimensions, pour les proportions) } */
  const cadre = (x, y, w, h, s, o, aria) => `<svg class="bt-fig ${o.classe || ''}" viewBox="${n1(x)} ${n1(y)} ${n1(w)} ${n1(h)}" style="--w:${Math.round(w)}px" role="img" aria-label="${aria}">${s}</svg>`;
  function cylindre(o = {}) {
    const px = o.px || 150, r = Math.max(px * .22, Math.min(px * .42, px * (o.r || 1) / (o.h || 2.4))), h = px - r * .6, ry = r * .3;
    let s = `<path d="M${n1(-r)} ${n1(-h)} V0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 V${n1(-h)} Z" fill="#f6bd74" stroke="${O}" stroke-width="2.8"/><path d="M${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 1 ${n1(r)} 0" fill="none" stroke="${GRIS}" stroke-width="2.2" stroke-dasharray="${TIRETS}"/><ellipse cy="${n1(-h)}" rx="${n1(r)}" ry="${n1(ry)}" fill="#fff0d2" stroke="${O}" stroke-width="2.8"/>`;
    let d = 6, haut = 6;
    if (o.R) { s += trait([0, -h], [r, -h], ROUGE, 2.8) + `<circle cy="${n1(-h)}" r="3.4" fill="${ROUGE}"/>` + texte(0, -h - ry - 8, o.R, ROUGE, 'middle', 17); haut = 28; }
    if (o.D) { s += trait([-r, -h], [r, -h], ROUGE, 2.8) + texte(0, -h - ry - 8, o.D, ROUGE, 'middle', 17); haut = 28; }
    if (o.H) { s += texte(r + 9, -h / 2 + 6, o.H, BLEU, 'start', 17); d = String(o.H).length * 9 + 14; }
    const g = Math.max(6, (o.R || o.D) ? 40 - r : 0);
    return cadre(-r - g, -h - ry - haut, 2 * r + g + Math.max(d, g), h + 2 * ry + haut + 6, s, o, 'Cylindre');
  }
  /* Cylindre couché : le disque de devant est en vraie grandeur */
  function cylindreFace(o = {}) {
    const px = o.px || 150, r = px * .3, f = px * .34, u = r * Math.SQRT1_2;
    const s = `<path d="M${n1(-u)} ${n1(-u)} L${n1(f - u)} ${n1(-f - u)} A${n1(r)} ${n1(r)} 0 0 1 ${n1(f + u)} ${n1(-f + u)} L${n1(u)} ${n1(u)} Z" fill="#f6bd74" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><path d="M${n1(f - u)} ${n1(-f - u)} A${n1(r)} ${n1(r)} 0 0 0 ${n1(f + u)} ${n1(-f + u)}" fill="none" stroke="${GRIS}" stroke-width="2.2" stroke-dasharray="${TIRETS}"/><circle r="${n1(r)}" fill="#ffd9a0" stroke="${O}" stroke-width="2.8"/>`;
    return cadre(-r - 6, -f - r - 6, 2 * r + f + 12, 2 * r + f + 12, s, o, 'Cylindre couché');
  }
  function cone(o = {}) {
    const px = o.px || 150, r = px * .36, h = px * .84, ry = r * .28;
    return cadre(-r - 6, -h - 6, 2 * r + 12, h + ry + 12, `<path d="M0 ${n1(-h)} L${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 Z" fill="#f6bd74" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><path d="M${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 1 ${n1(r)} 0" fill="none" stroke="${GRIS}" stroke-width="2.2" stroke-dasharray="${TIRETS}"/>`, o, 'Cône');
  }
  function boule(o = {}) {
    const r = (o.px || 150) * .42, ry = r * .28;
    return cadre(-r - 6, -r - 6, 2 * r + 12, 2 * r + 12, `<circle r="${n1(r)}" fill="#ffd9a0" stroke="${O}" stroke-width="2.8"/><path d="M${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0" fill="none" stroke="${O}" stroke-width="2"/><path d="M${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 1 ${n1(r)} 0" fill="none" stroke="${GRIS}" stroke-width="2.2" stroke-dasharray="${TIRETS}"/>`, o, 'Boule');
  }

  /* ================= Patrons et pliage =================
     Un patron est une liste de faces { P: points du plan (y vers le haut), pere, a, b (les deux points du pli), angle } ; la face 0 ne bouge pas. */
  const DROIT = Math.PI / 2;
  /* Rotation du point p autour de la droite (a, d) */
  function tourne(p, a, d, ang) {
    const l = Math.hypot(...d), u = d.map(x => x / l), w = sub(p, a), c = Math.cos(ang), s = Math.sin(ang), uw = cross(u, w), k = dot(u, w) * (1 - c);
    return w.map((x, i) => a[i] + x * c + uw[i] * s + u[i] * k);
  }
  /* Point de la face i une fois le patron plié à la fraction t (0 : à plat, 1 : fermé). On plie vers l'arrière : la face imprimée reste dehors. */
  function plie(N, i, p, t) {
    let q = [p[0], p[1], 0];
    for (let f = N[i]; f.pere != null; f = N[f.pere]) {
      const a = [...f.a, 0], d = [f.b[0] - f.a[0], f.b[1] - f.a[1], 0], w = sub([...milieu(f.P), 0], a);
      q = tourne(q, a, d, (cross(d, w)[2] > 0 ? -1 : 1) * f.angle * t);
    }
    return q;
  }
  /* Vue du pliage : de face quand le patron est à plat, puis on tourne autour du solide */
  function vue([x, y, z], t) {
    const a = -.55 * t, b = .42 * t, x2 = x * Math.cos(a) + z * Math.sin(a), z2 = -x * Math.sin(a) + z * Math.cos(a);
    return [x2, -(y * Math.cos(b) - z2 * Math.sin(b)), y * Math.sin(b) + z2 * Math.cos(b)];
  }
  /* o : { px, t, dessus: (i, s) => SVG dessiné sur la face i (repère centré sur la face, s = échelle), couleur: i => teinte } */
  function pliage(N, o = {}) {
    const t = o.t || 0;
    if (!N.cadre) {   // même cadre pendant toute l'animation
      const X = [], Y = [];
      [0, .2, .4, .6, .8, 1].forEach(k => N.forEach((f, i) => f.P.forEach(p => { const q = vue(plie(N, i, p, k), k); X.push(q[0]); Y.push(q[1]); })));
      N.cadre = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
    }
    const [x0, y0, x1, y1] = N.cadre, e = (o.px || 260) / Math.max(x1 - x0, y1 - y0);
    const F = N.map((f, i) => {
      const Q = f.P.map(p => vue(plie(N, i, p, t), t)), m = milieu(f.P), c = vue(plie(N, i, m, t), t);
      const ux = sub(vue(plie(N, i, [m[0] + 1, m[1]], t), t), c), uy = sub(vue(plie(N, i, [m[0], m[1] - 1], t), t), c);
      return { i, Q, c, ux, uy, devant: ux[0] * uy[1] - ux[1] * uy[0] > 1e-6, z: c[2] };
    }).sort((a, b) => a.z - b.z);
    const s = F.map(f => {
      const col = o.couleur ? o.couleur(f.i) : '#ffd9a0';
      let r = poly(f.Q.map(p => [p[0] * e, p[1] * e]), f.devant ? col : '#d9b78c', O, 2.6);
      if (o.dessus && f.devant) r += `<g transform="matrix(${[f.ux[0], f.ux[1], f.uy[0], f.uy[1]].map(x => x.toFixed(3)).join(' ')} ${n1(f.c[0] * e)} ${n1(f.c[1] * e)})">${o.dessus(f.i, e)}</g>`;
      return `<g data-face="${f.i}">${r}</g>`;
    }).join('');
    return `<svg class="bt-fig bt-pli" viewBox="${n1(x0 * e - 5)} ${n1(y0 * e - 5)} ${n1((x1 - x0) * e + 10)} ${n1((y1 - y0) * e + 10)}" style="--w:${Math.round((x1 - x0) * e + 10)}px" role="img" aria-label="${o.aria || 'Patron'}">${s}</svg>`;
  }
  /* Plie (ou déplie) le patron dans l'élément el, en ms millisecondes */
  function animer(el, N, o = {}, ms = 900, fin) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 1;
    const t0 = performance.now();
    (function pas(now) {
      if (!el.isConnected) return;
      const k = Math.min(1, Math.max(0, (now - t0) / ms)), t = k * k * (3 - 2 * k);
      el.innerHTML = pliage(N, { ...o, t: o.ouvrir ? 1 - t : t });
      if (k < 1) requestAnimationFrame(pas); else if (fin) fin();
    })(t0);
  }

  /* ---------- Figures de 6 carrés ---------- */
  const VOIS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const cleDe = c => c.map(p => p.join(',')).sort().join(' ');
  const cale = c => { const x = Math.min(...c.map(p => p[0])), y = Math.min(...c.map(p => p[1])); return c.map(p => [p[0] - x, p[1] - y]); };
  const SYM = [([x, y]) => [x, y], ([x, y]) => [-y, x], ([x, y]) => [-x, -y], ([x, y]) => [y, -x], ([x, y]) => [-x, y], ([x, y]) => [y, x], ([x, y]) => [x, -y], ([x, y]) => [-y, -x]];
  const canon = c => SYM.map(f => cleDe(cale(c.map(f)))).sort()[0];
  /* Patron plié d'une figure de carrés : on accroche chaque carré à un voisin déjà placé, en partant du plus entouré */
  function deCarres(cells) {
    const nb = c => cells.filter(d => Math.abs(c[0] - d[0]) + Math.abs(c[1] - d[1]) === 1).length;
    const ordre = [cells.slice().sort((a, b) => nb(b) - nb(a))[0]], pere = [null];
    for (let k = 0; k < ordre.length; k++) for (const [dx, dy] of VOIS) {
      const c = cells.find(d => d[0] === ordre[k][0] + dx && d[1] === ordre[k][1] + dy);
      if (c && !ordre.includes(c)) { ordre.push(c); pere.push(k); }
    }
    return ordre.map(([x, y], i) => {
      const f = { P: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], pere: pere[i], angle: DROIT, cell: [x, y] };
      if (pere[i] != null) {
        const [px, py] = ordre[pere[i]];
        [f.a, f.b] = px < x ? [[x, y], [x, y + 1]] : px > x ? [[x + 1, y], [x + 1, y + 1]] : py < y ? [[x, y], [x + 1, y]] : [[x, y + 1], [x + 1, y + 1]];
      }
      return f;
    });
  }
  const centres = N => N.map((f, i) => plie(N, i, milieu(f.P), 1));
  const loin = (p, q) => Math.hypot(...sub(p, q));
  /* Deux faces qui se superposent une fois pliées (null si aucune) */
  function superposees(N) {
    const C = centres(N);
    for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) if (loin(C[i], C[j]) < .01) return [i, j];
    return null;
  }
  /* Face opposée à la face i dans un patron de cube */
  const opposee = (N, i) => { const C = centres(N); return C.findIndex(c => Math.abs(loin(c, C[i]) - 1) < .01); };
  let hexa = null;
  function hexaminos() {
    if (hexa) return hexa;
    let niveau = new Map([['0,0', [[0, 0]]]]);
    for (let n = 1; n < 6; n++) {
      const suite = new Map();
      niveau.forEach(c => c.forEach(([x, y]) => VOIS.forEach(([dx, dy]) => {
        const p = [x + dx, y + dy];
        if (c.some(q => q[0] === p[0] && q[1] === p[1])) return;
        const d = cale([...c, p]), k = canon(d);
        if (!suite.has(k)) suite.set(k, d);
      })));
      niveau = suite;
    }
    hexa = { bons: [], faux: [] };
    niveau.forEach(c => (superposees(deCarres(c)) ? hexa.faux : hexa.bons).push(c));
    return hexa;
  }
  const bloc22 = c => c.some(([x, y]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => c.some(q => q[0] === x + a && q[1] === y + b)));
  const ligneMax = c => Math.max(...[0, 1].flatMap(k => [0, 1, 2, 3, 4, 5].map(z => c.filter(p => p[k] === z).length)));
  /* Tire une figure de 6 carrés : patron du cube (bon) ou non, tournée au hasard */
  function tireCube(bon) {
    const H = hexaminos();
    /* les barres de 6 et les figures trop faciles sortent moins souvent */
    const src = bon ? H.bons : Math.random() < .75 ? H.faux.filter(c => ligneMax(c) < 5) : H.faux;
    const cells = cale(pick(src).map(pick(SYM))), N = deCarres(cells);
    return { cells, N, bon, double: superposees(N), why: bon ? 'Les 6 carrés se replient sur les 6 faces, sans se chevaucher.'
      : ligneMax(cells) >= 5 ? `Avec ${ligneMax(cells)} carrés alignés, le ruban fait plus d’un tour : deux faces se superposent.`
        : bloc22(cells) ? 'Quatre carrés en bloc (2 × 2) : on ne peut pas plier autour de leur coin commun.' : 'Une fois plié, deux faces se superposent (en rouge) et il manque une face.' };
  }

  /* ---------- Patrons d'un pavé et d'un prisme droit ----------
     Bande de rectangles côte à côte (largeurs : les côtés de la base, hauteur h), une base au-dessus et une au-dessous du rectangle k.
     deuxEnHaut : patron faux, les deux bases du même côté. */
  function bande(cotes, angles, h, k, deuxEnHaut) {
    const n = cotes.length, X = [0]; cotes.forEach(c => X.push(X[X.length - 1] + c));
    const rect = i => [[X[i], 0], [X[i + 1], 0], [X[i + 1], h], [X[i], h]], N = [], rang = {};
    const ajoute = (i, pere, bord) => { rang[i] = N.length; N.push({ P: rect(i), pere: pere == null ? null : rang[pere], angle: angles[bord], a: bord == null ? null : [X[bord], 0], b: bord == null ? null : [X[bord], h], lat: i }); };
    ajoute(k);
    for (let i = k + 1; i < n; i++) ajoute(i, i - 1, i);
    for (let i = k - 1; i >= 0; i--) ajoute(i, i + 1, i + 1);
    /* La base se construit en marchant le long de ses côtés, à partir du côté k */
    const base = (j, haut) => {
      const y = haut ? h : 0, s = haut ? 1 : -1, P = [[X[j], y], [X[j + 1], y]];
      let d = 0;
      for (let q = 1; q < n - 1; q++) { d += angles[(j + q) % n]; const p = P[P.length - 1], c = cotes[(j + q) % n]; P.push([p[0] + c * Math.cos(d), p[1] + s * c * Math.sin(d)]); }
      N.push({ P, pere: rang[j], angle: DROIT, a: [X[j], y], b: [X[j + 1], y], base: true });
    };
    base(k, true);
    deuxEnHaut ? base((k + 2) % n, true) : base(k, false);
    N.X = X; N.h = h;
    return N;
  }
  /* angles[i] : angle dont on tourne entre le côté i-1 et le côté i */
  const patronPave = (a, b, h, k = 1) => bande([a, b, a, b], [DROIT, DROIT, DROIT, DROIT], h, k);
  const patronRegulier = (n, c, h, k = 1, faux) => bande(Array(n).fill(c), Array(n).fill(2 * Math.PI / n), h, k, faux);
  /* Prisme dont la base est le triangle rectangle de côtés 3, 4, 5 (ou un multiple) : côtés dans l'ordre 3, 4, 5 */
  const patron345 = (m, h, k = 1) => bande([3 * m, 4 * m, 5 * m], [Math.PI - Math.atan2(4, 3), DROIT, Math.PI - Math.atan2(3, 4)], h, k);

  /* Patron à plat, avec des cotes placées en coordonnées du patron. o : { px, py, cotes: [{ x, y, t, c, a }], couleur: (f, i) => teinte, dessus: (i, e) => SVG, clic: true } */
  function aplat(N, o = {}) {
    const T = N.flatMap(f => f.P), x0 = Math.min(...T.map(p => p[0])), x1 = Math.max(...T.map(p => p[0])), y0 = Math.min(...T.map(p => p[1])), y1 = Math.max(...T.map(p => p[1]));
    const e = Math.min((o.px || 260) / (x1 - x0), (o.py || o.px || 260) / (y1 - y0)), Q = p => [(p[0] - x0) * e, (y1 - p[1]) * e];
    let s = N.map((f, i) => { const m = Q(milieu(f.P)); return `<g data-face="${i}" class="bt-face">${poly(f.P.map(Q), o.couleur ? o.couleur(f, i) : f.base ? '#f6a861' : '#ffd9a0', O, 2.6)}${o.dessus ? `<g transform="translate(${n1(m[0])} ${n1(m[1])})">${o.dessus(i, e)}</g>` : ''}</g>`; }).join('');
    s += (o.cotes || []).map(c => { const q = Q([c.x, c.y]); if (c.x2 != null) return fleche(q[0], Q([c.x2, c.y])[0], q[1] + (c.dy || 0), c.t, c.c || BLEU); return texte(q[0] + (c.dx || 0), q[1] + 6 + (c.dy || 0), c.t, c.c || BLEU, c.a || 'middle', 17); }).join('');
    const m = o.marge || 6;
    return `<svg class="bt-fig ${o.classe || ''}" viewBox="${-m} ${-m} ${n1((x1 - x0) * e + 2 * m)} ${n1((y1 - y0) * e + 2 * m)}" style="--w:${Math.round((x1 - x0) * e + 2 * m)}px" role="img" aria-label="${o.aria || 'Patron'}">${s}</svg>`;
  }
  /* Patron d'un cylindre : deux disques et un rectangle dont la longueur est le périmètre du disque. o : { L, H, R: textes, r, h, px, texte } */
  function patronCylindre(o = {}) {
    const r = o.r || 1, h = o.h || 3, L = 2 * Math.PI * r, e = Math.min((o.px || 280) / L, (o.py || 230) / (h + 4 * r)), rr = r * e, w = L * e, H = h * e;
    let s = `<rect x="0" y="0" width="${n1(w)}" height="${n1(H)}" fill="#ffd9a0" stroke="${O}" stroke-width="2.6"/><circle cx="${n1(w * .28)}" cy="${n1(-rr)}" r="${n1(rr)}" fill="#f6a861" stroke="${O}" stroke-width="2.6"/><circle cx="${n1(w * .72)}" cy="${n1(H + rr)}" r="${n1(rr)}" fill="#f6a861" stroke="${O}" stroke-width="2.6"/>`;
    if (o.R) s += trait([w * .28, -rr], [w * .28 + rr, -rr], ROUGE, 2.6) + texte(w * .28 + rr + 8, -rr + 6, o.R, ROUGE, 'start', 17);
    if (o.D) s += trait([w * .28 - rr, -rr], [w * .28 + rr, -rr], ROUGE, 2.6) + texte(w * .28 + rr + 8, -rr + 6, o.D, ROUGE, 'start', 17);
    if (o.L) s += fleche(0, w, H - 12, o.L, o.c || BLEU);
    if (o.H) s += texte(w + 9, H / 2 + 6, o.H, o.c || BLEU, 'start', 17);
    const d = o.H ? String(o.H).length * 9 + 24 : 6;
    return cadre(-6, -2 * rr - 6, w + 6 + d, H + 4 * rr + 12, s, o, 'Patron d’un cylindre : deux disques et un rectangle');
  }

  /* ================= Empilements de blocs =================
     haut[z][x] : nombre de blocs de la colonne x (de gauche à droite), rangée z (0 : devant). Les hauteurs baissent vers la droite
     et vers l'avant : le dessus de chaque colonne reste visible, on peut donc compter sans deviner.
     o : { px, ecart: écart entre les étages (0 à 1), nums: écrit le nombre de blocs de chaque étage } */
  const etages = haut => { const m = Math.max(...haut.flat()); return Array.from({ length: m }, (_, y) => haut.flat().filter(c => c > y).length); };
  function blocs(haut, o = {}) {
    const P = haut.length, L = haut[0].length, E = etages(haut), M = E.length, f = .42, ec = (o.ecart || 0) * (P * f + .35), W = L + P * f, Ht = M + P * f + (M - 1) * ec;
    const e = Math.min((o.px || 300) / W, (o.py || 230) / Ht), q = (x, y, z) => `${n1((x + f * z) * e)} ${n1(-(y + f * z) * e)}`;
    let s = '';
    for (let y = 0; y < M; y++) {
      let g = ''; const b = y * (1 + ec);
      for (let z = P - 1; z >= 0; z--) for (let x = 0; x < L; x++) if (haut[z][x] > y) {
        g += `<path d="M${q(x, b, z)} L${q(x + 1, b, z)} L${q(x + 1, b + 1, z)} L${q(x, b + 1, z)} Z" fill="#ffc98a"/><path d="M${q(x + 1, b, z)} L${q(x + 1, b, z + 1)} L${q(x + 1, b + 1, z + 1)} L${q(x + 1, b + 1, z)} Z" fill="#e2935a"/><path d="M${q(x, b + 1, z)} L${q(x + 1, b + 1, z)} L${q(x + 1, b + 1, z + 1)} L${q(x, b + 1, z + 1)} Z" fill="#fff0d2"/>`;
      }
      s += `<g stroke="${O}" stroke-width="2.2" stroke-linejoin="round">${g}</g>`;
      if (o.nums) s += texte((L + P * f) * e + 10, -(b + .5) * e + 6, E[y], ROUGE, 'start', 20);
    }
    const d = o.nums ? 38 : 5;
    return `<svg class="bt-fig" viewBox="-5 ${n1(-Ht * e - 5)} ${n1(W * e + 5 + d)} ${n1(Ht * e + 10)}" style="--w:${Math.round(W * e + 5 + d)}px" role="img" aria-label="Empilement de blocs">${s}</svg>`;
  }
  /* Tire un empilement de min à max blocs */
  function tirePile(min, max, larg, prof, haut) {
    for (;;) {
      const L = rand(2, larg), P = rand(1, prof), H = [];
      for (let z = P - 1; z >= 0; z--) for (let x = 0; x < L; x++) {
        const borne = Math.min(z < P - 1 ? H[z + 1][x] : haut, x ? H[z][x - 1] : haut);
        (H[z] = H[z] || [])[x] = x === 0 && z === P - 1 ? rand(2, haut) : rand(borne > 1 && Math.random() < .5 ? borne - 1 : borne ? 1 : 0, borne);
      }
      const n = H.flat().reduce((a, b) => a + b, 0), E = etages(H);
      if (n >= min && n <= max && new Set(H.flat()).size > 1 && H.flat().every(c => c > 0)) return { haut: H, n, etages: E, L, P, H: E.length };
    }
  }

  /* ================= Réponses tapées ================= */
  /* Arêtes : « [AD], [DC] et [DH] » = « DA ; CD ; HD ». une : une seule arête suffit parmi la liste. */
  function segments(liste, o = {}) {
    const norme = s => [...s].sort().join(''), bons = new Set(liste.map(norme));
    return {
      rep: (o.une ? liste.slice(0, 1) : liste).map(s => `[${s}]`).join(' ; '),
      check: s => {
        const t = String(s).toUpperCase().replace(/\bET\b/g, ' ').match(/[A-Z]+/g) || [];
        if (!t.length || t.some(x => x.length !== 2)) return { ok: false, msg: 'Écris une arête avec ses deux lettres, par exemple [AB].' };
        const d = new Set(t.map(norme)), trop = t.find(x => !bons.has(norme(x)));
        if (trop) return { ok: false, msg: `[${trop}] ne convient pas.` };
        if (o.une) return d.size === 1 ? { ok: true } : { ok: false, msg: 'Une seule arête suffit.' };
        return d.size === bons.size ? { ok: true } : { ok: false, msg: `Il en manque ${bons.size - d.size}.` };
      }
    };
  }

  /* ================= Banque de solides ================= */
  const NOMS = { 3: 'triangle', 4: 'rectangle', 5: 'pentagone', 6: 'hexagone', 8: 'octogone' };
  const ADJ = { 3: 'triangulaire', 5: 'pentagonale', 6: 'hexagonale', 8: 'octogonale' };
  const compte = n => ({ f: n + 2, a: 3 * n, s: 2 * n });
  const tri = () => pick([[[0, 0], [3, 0], [.9, 2.4]], [[0, 0], [3, 0], [1.5, 2.5]], [[0, 0], [3.2, 0], [0, 2.2]]]);
  const DEPART = { 5: DROIT, 6: 0, 8: Math.PI / 8 };
  /* Prisme droit dont la base a n côtés. pose : 'debout', 'face' ou 'long' */
  function prisme(n, pose, o = {}) {
    const S = pose === 'debout' ? prismeDebout(n === 3 ? [[0, 0], [2.4, 0], [1.6, 2.6]] : regulier(n, 1.35, n === 5 ? .35 : n === 6 ? .2 : .15), 2.4)
      : pose === 'long' ? prismeLong(n === 3 ? [[0, 0], [2.6, 0], [1.3, 2]] : regulier(n, 1.2, DEPART[n]), 3.6)
        : prismeFace(n === 3 ? tri() : regulier(n, 1.4, DEPART[n]), 3);
    return dessin(S, { aria: `Prisme droit à base ${ADJ[n]}`, ...o });
  }
  const pave = (L, H, P, o) => dessin(paveDroit(L, H, P), { aria: L === H && H === P ? 'Cube' : 'Pavé droit', ...o });
  const pyramide = (n, o) => dessin(pyramideDe(n === 4 ? [[0, 0], [2.6, 0], [2.6, 2.6], [0, 2.6]] : [[0, 0], [2.6, 0], [1.6, 2.6]], 2.6), { aria: 'Pyramide', ...o });

  MJ.Bati = { v, K, proj, solide, prismeFace, prismeDebout, prismeLong, paveDroit, LETTRES, dessin, cylindre, cylindreFace, cone, boule, pliage, animer, deCarres, superposees, opposee, hexaminos, tireCube,
    patronPave, patronRegulier, patron345, aplat, patronCylindre, blocs, etages, tirePile, segments, prisme, pave, pyramide, compte, NOMS, ADJ, COUL: { O, GRIS, BLEU, ROUGE } };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : quel solide ? ---------- */
  C.triCategories = [
    { id: 'pave', label: 'Pavé droit', hint: '6 faces rectangles' },
    { id: 'prisme', label: 'Autre prisme', hint: '2 bases superposables, faces latérales rectangles' },
    { id: 'cylindre', label: 'Cylindre', hint: '2 bases qui sont des disques' },
    { id: 'autre', label: 'Autre solide', hint: 'ni prisme, ni cylindre' }
  ];
  const objet = (emoji, t) => `<span class="bt-objet"><b>${emoji}</b>${t}</span>`, F = { px: 104, py: 92 };
  const TRI = {
    pave: [() => pave(3, 1.6, 2.4, F), () => pave(2, 2, 2, F), () => pave(1.4, 3, 1.6, F), () => pave(3.6, 1, 2, F), () => objet('📦', 'un carton'), () => objet('🧱', 'une brique pleine'), () => objet('🎲', 'un dé'), () => objet('📚', 'un livre fermé')],
    prisme: [() => prisme(3, 'face', F), () => prisme(3, 'debout', F), () => prisme(3, 'long', F), () => prisme(5, 'debout', F), () => prisme(6, 'debout', F), () => prisme(6, 'face', F), () => prisme(5, 'face', F), () => objet('⛺', 'une tente canadienne'), () => objet('🍫', 'une boîte de Toblerone')],
    cylindre: [() => cylindre(F), () => cylindre({ ...F, r: 1, h: 1.6 }), () => cylindreFace(F), () => objet('🥫', 'une boîte de conserve'), () => objet('🧀', 'une boîte de camembert'), () => objet('🛢️', 'un baril')],
    autre: [() => cone(F), () => boule(F), () => pyramide(4, F), () => pyramide(3, F), () => objet('⚽', 'un ballon de foot'), () => objet('🍦', 'un cornet de glace')]
  };
  const POURQUOI = {
    pave: 'Ses 6 faces sont des rectangles (ou des carrés) : c’est un pavé droit.',
    prisme: 'Deux bases superposables et parallèles, reliées par des rectangles : c’est un prisme droit.',
    cylindre: 'Deux disques superposables reliés par une surface courbe : c’est un cylindre.',
    autre: 'Il n’a pas deux bases superposables et parallèles : ce n’est ni un prisme, ni un cylindre.'
  };
  C.triItems = (nb = 12) => shuffle(Object.entries(TRI).flatMap(([cat, l]) => shuffle(l).slice(0, nb / 4).map(g => ({ cat, html: g() }))));
  C.triExplain = it => POURQUOI[it.cat];
  C.triTextes = {
    titre: 'Livraison rangée !', parfait: 'Aucune erreur : Rabot remue la queue !', reste: 'Solides', unite: 'solide',
    consigne: 'Cherche les deux bases, puis glisse chaque solide sur la bonne palette.', choisir: 'Choisis maintenant une palette.', rate: 'Pas cette palette !', nomCible: 'Palette'
  };

  /* ---------- Dominos : un même solide, plusieurs façons de le présenter ---------- */
  const D = { px: 100, py: 78 }, dt = s => `<span class="bt-dom-txt">${s}</span>`, fas = (f, a, s) => dt(`${f} faces<br>${a} arêtes<br>${s} sommets`);
  const pn = N => aplat(N, { px: 104, py: 80 });
  const fiche = {
    cube: () => [{ pic: 1, html: pave(2, 2, 2, D) }, { html: dt('cube') }, { html: dt('6 faces carrées') }, { pic: 1, html: pn(deCarres([[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]])) }],
    pave: () => [{ pic: 1, html: pave(3.4, 1.4, 2.6, D) }, { html: dt('pavé droit qui n’est pas un cube') }, { pic: 1, html: pn(patronPave(3, 2, 1.4)) }],
    ...Object.fromEntries([3, 5, 6, 8].map(n => ['p' + n, () => { const c = compte(n); return [{ pic: 1, html: prisme(n, pick(['debout', 'face']), D) }, { html: dt(`prisme droit à base ${ADJ[n]}`) }, { html: fas(c.f, c.a, c.s) }, { pic: 1, html: pn(patronRegulier(n, 1, n === 3 ? 1.6 : 1.8)) }]; }])),
    cylindre: () => [{ pic: 1, html: cylindre({ px: 82 }) }, { html: dt('cylindre') }, { html: dt('2 disques et une surface courbe') }, { pic: 1, html: patronCylindre({ px: 100, py: 78, r: 1, h: 2 }) }],
    boule: () => [{ pic: 1, html: boule({ px: 90 }) }, { html: dt('boule') }],
    pyramide: () => [{ pic: 1, html: pyramide(4, D) }, { html: dt('pyramide à base carrée') }, { html: fas(5, 8, 5) }],
    cone: () => [{ pic: 1, html: cone({ px: 88 }) }, { html: dt('cône') }]
  };
  C.dominos = function (nb = 8, intrus = 2) {
    /* 10 solides différents : une chaîne de 9 dominos (le premier est posé) et deux intrus qui commencent par les solides des extrémités */
    const cles = shuffle(Object.keys(fiche)), W = cles.map(k => shuffle(fiche[k]()));
    const moitie = i => W[i][0], autre = i => W[i][1], dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: autre(i), d: moitie(i + 1), vg: cles[i], vd: cles[i + 1] });
    const pieges = [0, nb + 1].slice(0, intrus).map(i => { const j = rand(2, nb - 1); return { g: i ? autre(i) : moitie(i), d: moitie(j), vg: cles[i], vd: cles[j], intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = { consigne: 'Accroche au bout le domino dont la moitié gauche présente le même solide : son dessin, son nom, ses faces ou son patron.', faux: 'Ces deux moitiés ne parlent pas du même solide.' };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="bt-bul">${s}</span>`;
  const choix = (bon, faux) => { const l = shuffle([...new Set(faux.map(String))].filter(x => x !== String(bon))).slice(0, 3); return shuffle([{ html: b(bon), good: true }, ...l.map(f => ({ html: b(f), good: false }))]); };
  const Q = (q, why, bon, faux) => ({ q, why, choices: choix(bon, faux) });
  const SOL = ['cube', 'pavé droit', 'cylindre', 'prisme droit', 'boule'];
  const QB = [
    () => { const [t, r] = pick([['Une boîte de camembert', 'cylindre'], ['Une canette', 'cylindre'], ['Une tente canadienne', 'prisme droit'], ['Un ballon de foot', 'boule'], ['Une boîte à chaussures', 'pavé droit'], ['Un dé à jouer', 'cube']]); return Q(`${t} ?`, `C’est ${r === 'boule' ? 'une' : 'un'} ${r}.`, r, r === 'cube' ? ['cylindre', 'boule', 'cône'] : r === 'pavé droit' ? ['cylindre', 'boule', 'cube'] : r === 'prisme droit' ? ['cylindre', 'boule', 'cube'] : SOL); },
    () => { const [t, x, f] = pick([['faces', 6, [4, 8, 12, 5]], ['arêtes', 12, [6, 8, 10, 4]], ['sommets', 8, [6, 12, 4, 10]]]); return Q(`Nombre de ${t} d’un cube ?`, 'Un cube a 6 faces, 12 arêtes et 8 sommets.', x, f); },
    ...[0, 1].map(() => () => { const n = pick([3, 5, 6]), c = compte(n), [t, x] = pick([['faces', c.f], ['arêtes', c.a], ['sommets', c.s]]); return Q(`Prisme à base ${ADJ[n]} :<br><small>nombre de ${t} ?</small>`, `Base à ${n} côtés : ${n} + 2 = ${c.f} faces, 3 × ${n} = ${c.a} arêtes, 2 × ${n} = ${c.s} sommets.`, x, [c.f, c.a, c.s, n, x + 1, x - 1]); }),
    () => { const n = pick([3, 5, 6, 8]); return Q(`Un prisme a ${2 * n} sommets.<br><small>Forme de sa base ?</small>`, `${2 * n} ÷ 2 = ${n} sommets par base : un ${NOMS[n]}.`, NOMS[n], ['triangle', 'pentagone', 'hexagone', 'octogone', 'carré']); },
    () => Q('Une arête cachée se dessine…', 'Les arêtes cachées sont en pointillés.', 'en pointillés', ['en trait plein', 'en rouge', 'jamais']),
    () => Q('Quelle face est en vraie grandeur ?', 'La face avant (et la face arrière).', 'la face avant', ['le dessus', 'le côté droit', 'le dessous']),
    () => { const p = pick([2, 4, 6, 8, 10, 12]); return Q(`Profondeur ${p} cm.<br><small>Fuyante réduite de moitié ?</small>`, `${p} ÷ 2 = ${p / 2} cm.`, `${p / 2} cm`, [`${p} cm`, `${2 * p} cm`, `${p / 2 + 1} cm`, `${p / 2 + 2} cm`]); },
    () => Q('Deux arêtes parallèles sont, sur le dessin…', 'En perspective cavalière, elles restent parallèles.', 'parallèles', ['sécantes', 'de travers', 'effacées']),
    () => Q('Arêtes cachées d’un pavé droit ?', 'On ne voit pas les 3 arêtes qui partent du sommet caché.', 3, [2, 4, 6, 9]),
    () => { const f = shuffle([1, 2, 3, 4, 5, 6])[0]; return Q(`Dé : face opposée au ${f} ?`, `La somme de deux faces opposées vaut 7 : 7 − ${f} = ${7 - f}.`, 7 - f, [1, 2, 3, 4, 5, 6].filter(x => x !== f)); },
    () => Q('Patron du cylindre :<br><small>2 disques et…</small>', 'La surface courbe se déroule en rectangle.', 'un rectangle', ['un disque', 'un triangle', 'deux carrés']),
    () => Q('Combien de patrons différents du cube ?', 'Il en existe 11.', 11, [1, 6, 8, 12]),
    () => { const n = pick([3, 5, 6]); return Q(`Rectangles dans le patron d’un prisme à base ${ADJ[n]} ?`, `Un rectangle par côté de la base : ${n}.`, n, [n + 2, n + 1, 2 * n, 2]); },
    () => { const a = pick([2, 3]); return Q(`Cubes de 1 cm pour un cube d’arête ${a} cm ?`, `${a} × ${a} × ${a} = ${a ** 3}.`, a ** 3, [a * a, 3 * a, a * 4, 6 * a, a ** 3 + 2]); },
    () => { const d = pick([1, 2, 10, 20]); return Q(`Cylindre de diamètre ${d} cm :<br><small>longueur du rectangle ? (π ≈ 3,14)</small>`, `C’est le périmètre du disque : 3,14 × ${d}.`, `${MJ.Aire.fmt(3.14 * d)} cm`, [`${d} cm`, `${2 * d + 1} cm`, `${MJ.Aire.fmt(6.28 * d)} cm`, `${MJ.Aire.fmt(1.57 * d)} cm`]); },
    () => { const c = pick([true, false]), z = tireCube(c); return Q(`${aplat(z.N, { px: 104, py: 78 })}<br><small>Patron d’un cube ?</small>`, z.why, c ? 'oui' : 'non', [c ? 'non' : 'oui']); }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = { titre: 'Les bulles de peinture', intro: 'Les pots de peinture débordent ! Lis la question en haut et vise la bulle qui porte la bonne réponse.', feu: '🎨 Peindre !', perdu: 'Plus de peinture !', fini: 'La façade est peinte !' };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch14'] = C;
})(window.MJ);
