/* Contenu du chapitre 17 de 4e « Pyramides, cônes et volumes » (univers « L'Île du volcan mystérieux »).
   Ce fichier contient :
   - MJ.Ile : pyramides (base carrée, rectangle, triangle rectangle ou polygone régulier) et cônes en perspective, avec lettres et cotes ;
     réservoirs (pavé, cylindre) qui se remplissent de sable ; patrons justes ou faux ; tirages aux calculs simples ; réponses tapées ;
   - le jeu de tri et les questions du jeu de bulles.
   À charger après MJ.Dec (6e, chapitre 8), MJ.Aire (5e, chapitre 8), MJ.Vol (5e, chapitre 15) et MJ.Esp (3e, chapitre 8).
   Source : la leçon de David « [cours]Pyramides cones et volumes.pdf » (Drive, 4e, chapitre 17). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre } = MJ.U;
  const { fmt, pi, v } = MJ.Aire, { m } = MJ.Vol, { mot } = MJ.Dec;

  /* ================= Dessin ================= */
  const INK = '#3a1f1a', BLEU = '#0b5cad', ROUGE = '#c42b12', GRIS = '#8a6f63', SABLE = '#f4c95d', SABLE2 = '#ffe39a';
  const FACES = ['#ffd9a8', '#f3b26b', '#e39a52'];
  const n1 = x => String(Math.round(x * 10) / 10);
  const nu = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '');
  const enSvg = t => String(t).replace(/<span class="fe-var">(.*?)<\/span>/g, '<tspan class="fe-var-svg">$1</tspan>');
  const chemin = P => 'M' + P.map(p => `${n1(p[0])} ${n1(p[1])}`).join(' L');
  const poly = (P, f, c = INK, w = 2.6) => `<path d="${chemin(P)} Z" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const trait = (a, b, c = INK, w = 2.6, d = '') => `<path d="${chemin([a, b])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const cache = (a, b) => trait(a, b, GRIS, 2, '6 5');
  const coul = (t, c = BLEU) => (nu(t).includes('?') ? ROUGE : c);
  const texte = (x, y, t, c = BLEU, a = 'middle', fs = 17) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" class="iv-cote" font-size="${fs}" fill="${coul(t, c)}">${enSvg(t)}</text>`;
  const larg = (t, fs) => nu(t).length * fs * .56 + 8;
  const borne = (x, a, b) => Math.max(a, Math.min(b, x));

  /* Cadre qui s'adapte à ce qu'on dessine : on déclare chaque point et chaque texte */
  function toile(fs) {
    const B = [Infinity, Infinity, -Infinity, -Infinity];
    let s = '';
    const vu = (x, y) => { B[0] = Math.min(B[0], x); B[1] = Math.min(B[1], y); B[2] = Math.max(B[2], x); B[3] = Math.max(B[3], y); };
    return {
      add(t, ...pts) { s += t; pts.forEach(p => vu(...p)); },
      txt(x, y, t, c, a = 'middle') { const l = larg(t, fs), g = a === 'middle' ? x - l / 2 : a === 'end' ? x - l : x; s += texte(x, y, t, c, a, fs); vu(g, y - fs); vu(g + l, y + fs * .3); },
      svg(aria, classe = '') { const p = 5; return `<svg class="iv-fig ${classe}" viewBox="${n1(B[0] - p)} ${n1(B[1] - p)} ${n1(B[2] - B[0] + 2 * p)} ${n1(B[3] - B[1] + 2 * p)}" style="--w:${Math.round(B[2] - B[0] + 2 * p)}px" role="img" aria-label="${aria}">${s}</svg>`; }
    };
  }
  const dire = (nom, lab) => { const l = Object.values(lab).map(nu).filter(Boolean); return nom + (l.length ? ` : ${l.join(', ')}` : ''); };

  /* Base vue de dessus en perspective. Renvoie les sommets dessinés, dans l'ordre, et le pied de la hauteur. */
  const KX = .5, KY = .34;
  function base(o) {
    if (o.n && o.n !== 4) {   // polygone régulier, un côté devant
      const r = o.rayon || 78, a0 = -Math.PI / 2 - Math.PI / o.n + (o.n % 2 ? .22 : .1);
      return { P: Array.from({ length: o.n }, (_, i) => { const a = a0 + 2 * Math.PI * i / o.n; return [r * Math.cos(a), -r * .36 * Math.sin(a)]; }), H: [0, 0] };
    }
    const max = Math.max(o.a || 1, o.b || 1), px = o.px || 130, a = Math.max((o.a || 1) / max, .45) * px, b = Math.max((o.b || 1) / max, .45) * px;
    const D = [KX * b, -KY * b];
    if (o.tri) return { P: [[0, 0], [a, 0], D], H: [(a + D[0]) / 3, D[1] / 3], droit: true };
    return { P: [[0, 0], [a, 0], [a + D[0], D[1]], D], H: [(a + D[0]) / 2, D[1] / 2] };
  }
  /* Pyramide. o : { a, b (base rectangle ou carrée) | n (polygone régulier) | tri: true (triangle rectangle de côtés a et b), h,
     lab: { a, b, h, aire, arete }, noms: 'SABCDH' (sommet, base, pied de la hauteur), fs, px, hpx, plein (sable), sansHauteur, classe } */
  function pyramide(o) {
    const lab = o.lab || {}, fs = o.fs || 17, t = toile(fs), { P, H, droit } = base(o), n = P.length;
    const ref = Math.max(o.a || 1, o.b || 1), hp = o.hpx || (o.h && o.a ? borne(o.h / ref * (o.px || 130), 78, 168) : 132), S = [H[0], H[1] - hp];
    const signe = i => { const p = P[i], q = P[(i + 1) % n]; return (q[0] - p[0]) * (S[1] - p[1]) - (q[1] - p[1]) * (S[0] - p[0]); };
    const devant = Math.sign(signe(P.reduce((b, p, i) => { const y = j => P[j][1] + P[(j + 1) % n][1]; return y(i) > y(b) ? i : b; }, 0)));
    const vue = P.map((_, i) => signe(i) * devant > 1), avant = i => (i + n - 1) % n, F = o.plein ? [SABLE2, SABLE, '#e6b23c'] : FACES;
    P.forEach((p, i) => { if (vue[i]) t.add(poly([p, P[(i + 1) % n], S], i === 0 ? F[0] : F[1 + i % 2], 'none'), p, P[(i + 1) % n], S); });
    P.forEach((p, i) => { t.add('', p); if (!vue[i]) t.add(droit && i === 2 && lab.b ? trait(p, P[0], coul(lab.b), 2.4, '6 5') : cache(p, P[(i + 1) % n])); if (!vue[i] && !vue[avant(i)]) t.add(cache(p, S)); });
    if (!o.sansHauteur) {
      const c = coul(lab.h || '', ROUGE);
      t.add(trait(S, H, c, 2.2, '5 4') + `<path d="M${n1(H[0] + 9)} ${n1(H[1])} v-9 h-9" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${n1(H[0])}" cy="${n1(H[1])}" r="3" fill="${c}"/>`);
    }
    if (droit && !o.sansDroit) t.add(`<path d="M12 0 L${n1(12 + KX * 11)} ${n1(-KY * 11)} L${n1(KX * 11)} ${n1(-KY * 11)}" fill="none" stroke="${INK}" stroke-width="1.7"/>`);
    P.forEach((p, i) => { const q = P[(i + 1) % n]; if (vue[i]) t.add(trait(p, q)); if (vue[i] || vue[avant(i)]) t.add(trait(p, S)); });
    if (lab.a) t.txt((P[0][0] + P[1][0]) / 2, P[0][1] + fs + 3, lab.a);
    if (lab.b) droit ? t.txt(P[2][0] / 2 - 7, P[2][1] / 2 + 2, lab.b, BLEU, 'end') : t.txt((P[1][0] + P[2][0]) / 2 + 8, (P[1][1] + P[2][1]) / 2 + fs * .8, lab.b, BLEU, 'start');
    if (lab.h) t.txt(H[0] + 7, H[1] - hp * .4, lab.h, ROUGE, 'start');
    if (lab.aire) t.txt(P[0][0] + (P[1][0] - P[0][0]) / 2, Math.max(...P.map(p => p[1])) + fs + 4, lab.aire);
    if (lab.arete) { const B = P[1]; t.txt((B[0] + S[0]) / 2 + 9, (B[1] + S[1]) / 2, lab.arete, BLEU, 'start'); }
    if (o.noms) {
      const L = [...o.noms]; t.txt(S[0], S[1] - 7, L[0], INK);
      P.forEach((p, i) => { if (!L[i + 1]) return; const d = [p[0] - H[0], p[1] - H[1]], l = Math.hypot(...d); t.txt(p[0] + d[0] / l * 13, p[1] + (d[1] >= 0 ? 17 : d[0] < 0 ? -5 : 2), L[i + 1], INK); });
      if (L[n + 1]) t.txt(H[0] - 9, H[1] + 5, L[n + 1], INK, 'end');
    }
    return t.svg(o.aria || dire('Pyramide', lab), o.classe);
  }
  /* Cône. o : { r, h, lab: { r, d, h, g, aire }, noms: true (S, O, A), px, hpx, plein, classe } */
  function cone(o) {
    const lab = o.lab || {}, fs = o.fs || 17, t = toile(fs), e = o.px || 78, k = e / Math.max(o.r || 3, (o.h || 5) * .55);
    const r = o.rpx || borne((o.r || 3) * k, 40, 84), h = o.hpx || borne((o.h || 5) * k, 76, 166), ry = r * .27, S = [0, -h];
    const x = r * .985, y = ry * .17, F = o.plein ? SABLE : FACES[1];
    t.add(`<path d="M0 ${n1(-h)} L${n1(-x)} ${n1(-y)} A${n1(r)} ${n1(ry)} 0 1 0 ${n1(x)} ${n1(-y)} Z" fill="${F}"/><path d="M0 ${n1(-h)} L${n1(-x)} ${n1(-y)} A${n1(r)} ${n1(ry)} 0 0 0 ${n1(-r * .2)} ${n1(ry * .98)} Z" fill="${o.plein ? SABLE2 : FACES[0]}"/>`, S, [-r, ry], [r, ry]);
    t.add(`<path d="M${n1(-x)} ${n1(-y)} A${n1(r)} ${n1(ry)} 0 0 1 ${n1(x)} ${n1(-y)}" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/>`);
    if (!o.sansHauteur) { const c = coul(lab.h || '', ROUGE); t.add(trait([0, 0], S, c, 2.2, '5 4') + `<path d="M9 0 v-9 h-9" fill="none" stroke="${c}" stroke-width="1.6"/>`); }
    if (lab.r || o.noms) t.add(trait([0, 0], [r, 0], coul(lab.r || ''), 2.4));
    if (lab.d) t.add(trait([-r, 0], [r, 0], coul(lab.d), 2.4));
    t.add(`<path d="M${n1(-x)} ${n1(-y)} A${n1(r)} ${n1(ry)} 0 1 0 ${n1(x)} ${n1(-y)} L0 ${n1(-h)} Z" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><circle r="3" fill="${INK}"/>`);
    if (lab.h) t.txt(-7, -h * .36, lab.h, ROUGE, 'end');
    if (lab.r) t.txt(r / 2, ry + fs + 2, lab.r);
    if (lab.d) t.txt(0, ry + fs + 2, lab.d);
    if (lab.aire) t.txt(0, ry + fs + 2, lab.aire);
    if (lab.g) t.txt(r / 2 + 10, -h / 2, lab.g, '#2b7a35', 'start');
    if (lab.g) t.add(trait([x, -y], S, '#2b7a35', 3.4));
    if (o.noms) { t.txt(0, -h - 7, 'S', INK); t.txt(-9, 7, 'O', INK, 'end'); t.txt(r + 7, 5, 'A', INK, 'start'); }
    return t.svg(o.aria || dire('Cône', lab), o.classe);
  }
  /* Réservoirs : mêmes bases que pyramide() et cone(), en pixels. niveau : 0 à 1 ; trop : un tas de sable déborde */
  function boite(o) {
    const lab = o.lab || {}, fs = o.fs || 17, t = toile(fs), { P } = base(o), H = o.hpx, up = (p, h) => [p[0], p[1] - h], [A, B, C, D] = P, T = P.map(p => up(p, H));
    t.add(poly([A, B, C, T[2], T[3], T[0]], '#eaf6f4', 'none'), ...P, ...T); t.add(cache(A, D) + cache(D, C) + cache(D, T[3]));
    if (o.niveau > 0) { const N = P.map(p => up(p, H * Math.min(1, o.niveau))); t.add(poly([A, B, N[1], N[0]], SABLE, 'none') + poly([B, C, N[2], N[1]], '#dfa93a', 'none') + poly(N, SABLE2, 'none')); }
    if (o.trop) { const c = [(T[0][0] + T[2][0]) / 2, (T[0][1] + T[2][1]) / 2]; t.add(`<path d="M${n1(T[0][0] + 6)} ${n1(c[1])} Q${n1(c[0])} ${n1(c[1] - 62)} ${n1(T[2][0] - 6)} ${n1(c[1])} Z" fill="${SABLE}" stroke="#c48a1e" stroke-width="2"/>`, [c[0], c[1] - 34]); }
    [[A, B], [B, C], [A, T[0]], [B, T[1]], [C, T[2]], [T[0], T[1]], [T[1], T[2]], [T[2], T[3]], [T[3], T[0]]].forEach(z => t.add(trait(...z)));
    if (lab.a) t.txt((A[0] + B[0]) / 2, fs + 3, lab.a);
    if (lab.b) t.txt((B[0] + C[0]) / 2 + 8, C[1] / 2 + fs * .8, lab.b, BLEU, 'start');
    if (lab.h) t.txt(-8, -H / 2 + 5, lab.h, ROUGE, 'end');
    return t.svg(o.aria || dire('Pavé droit', lab), o.classe);
  }
  function tube(o) {
    const lab = o.lab || {}, fs = o.fs || 17, t = toile(fs), r = o.rpx, H = o.hpx, ry = r * .27;
    const corps = (h, c, d) => `<path d="M${n1(-r)} ${n1(-h)} V0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 V${n1(-h)} Z" fill="${c}"/><ellipse cy="${n1(-h)}" rx="${n1(r)}" ry="${n1(ry)}" fill="${d}"/>`;
    t.add(corps(H, '#eaf6f4', '#fff'), [-r, ry], [r, -H - ry]);
    if (o.niveau > 0) t.add(corps(H * Math.min(1, o.niveau), SABLE, SABLE2));
    if (o.trop) t.add(`<path d="M${n1(-r + 5)} ${n1(-H)} Q0 ${n1(-H - 66)} ${n1(r - 5)} ${n1(-H)} Z" fill="${SABLE}" stroke="#c48a1e" stroke-width="2"/>`, [0, -H - 36]);
    t.add(`<path d="M${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 1 ${n1(r)} 0" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/><path d="M${n1(-r)} ${n1(-H)} V0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 V${n1(-H)}" fill="none" stroke="${INK}" stroke-width="2.6"/><ellipse cy="${n1(-H)}" rx="${n1(r)}" ry="${n1(ry)}" fill="none" stroke="${INK}" stroke-width="2.6"/>`);
    if (lab.r) { t.add(trait([0, 0], [r, 0], BLEU, 2.4) + `<circle r="3" fill="${INK}"/>`); t.txt(r / 2, ry + fs + 2, lab.r); }
    if (lab.h) t.txt(-r - 8, -H / 2 + 5, lab.h, ROUGE, 'end');
    return t.svg(o.aria || dire('Cylindre', lab), o.classe);
  }

  /* ================= Patrons ================= */
  const cadre = (L, s, aria, classe) => { const xs = L.map(p => p[0]), ys = L.map(p => p[1]), x0 = Math.min(...xs) - 5, y0 = Math.min(...ys) - 5, w = Math.max(...xs) - x0 + 5, h = Math.max(...ys) - y0 + 5; return `<svg class="iv-fig iv-patron ${classe || ''}" viewBox="${n1(x0)} ${n1(y0)} ${n1(w)} ${n1(h)}" style="--w:${Math.round(w)}px" role="img" aria-label="${aria}">${s}</svg>`; };
  const tourner = (P, a) => P.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
  /* Patron d'une pyramide régulière : base à n côtés de longueur c, arêtes latérales l.
     type : 'etoile' (triangles autour de la base) ou 'eventail' (triangles côte à côte) ; faux : 'moins' (un triangle oublié), 'court' (triangles trop courts), 'rect' (rectangles).
     lab : { c, l } : longueurs écrites */
  function patronPyr(n, c, l, o = {}) {
    const ap = c / 2 / Math.tan(Math.PI / n), R = c / 2 / Math.sin(Math.PI / n), e = o.e || 1, L = [], rot = o.rot || 0;
    let s = '';
    const pose = (P, f) => { const Q = tourner(P, rot).map(p => p.map(x => x * e)); L.push(...Q); s += poly(Q, f); };
    const som = i => { const a = Math.PI / 2 - Math.PI / n + 2 * Math.PI * i / n; return [R * Math.cos(a), R * Math.sin(a)]; };
    const B = Array.from({ length: n }, (_, i) => som(i)), nb = o.faux === 'moins' ? n - 1 : n;
    if (o.type === 'eventail') {
      /* le premier triangle est sous le côté 0 de la base, les autres tournent autour du sommet S */
      const ht = Math.sqrt(l * l - c * c / 4), S = [0, ap + ht], th = 2 * Math.asin(c / 2 / l), p = i => { const a = -Math.PI / 2 + th * (i - .5); return [S[0] + l * Math.cos(a), S[1] + l * Math.sin(a)]; };
      const d = Math.floor((nb - 1) / 2);
      for (let i = -d; i < nb - d; i++) pose([p(i), p(i + 1), S], FACES[1]);
    } else for (let i = 0; i < nb; i++) {
      const p = B[i], q = B[(i + 1) % n], a = Math.PI / 2 + 2 * Math.PI * i / n, u = [Math.cos(a), Math.sin(a)];
      if (o.faux === 'rect') { const h = l * .8; pose([p, q, [q[0] + u[0] * h, q[1] + u[1] * h], [p[0] + u[0] * h, p[1] + u[1] * h]], FACES[1]); continue; }
      const h = o.faux === 'court' ? ap * .62 : Math.sqrt(l * l - c * c / 4);
      pose([p, q, [u[0] * (ap + h), u[1] * (ap + h)]], FACES[1]);
    }
    pose(B, FACES[0]);
    if (o.lab) {
      const ht = Math.sqrt(l * l - c * c / 4);
      if (o.lab.c) s += texte(0, ap * e - 7, o.lab.c);
      if (o.lab.l) { const x = (c / 4) * e + 7, y = (ap + ht / 2) * e + 6; s += texte(x, y, o.lab.l, BLEU, 'start'); L.push([x + larg(o.lab.l, 17), y]); }
    }
    return cadre(L, s, `Patron : une base à ${n} côtés et ${nb} ${o.faux === 'rect' ? 'rectangles' : 'triangles'}`, o.classe);
  }
  /* Patron d'un cône : portion de disque de rayon g et d'angle ang (juste : 360 × r ÷ g), disque de rayon r.
     faux : 'triangle' (au lieu de la portion), 'rect' (patron d'un cylindre) ; rd : rayon du disque dessiné ; lab : { g, r, ang } */
  function patronCone(r, g, o = {}) {
    const e = o.e || 1, ang = o.ang || 360 * r / g, R = g * e, rd = (o.rd || r) * e, a = ang / 2 * Math.PI / 180, L = [];
    let s;
    if (o.faux === 'rect') { const w = 2 * Math.PI * r * e, h = R; s = poly([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], FACES[1]); L.push([-w / 2, 0], [w / 2, h]); [-1, 1].forEach(k => { const y = k < 0 ? -rd : h + rd; s += `<circle cy="${n1(y)}" r="${n1(rd)}" fill="${FACES[0]}" stroke="${INK}" stroke-width="2.6"/>`; L.push([0, y - rd], [0, y + rd]); }); return cadre(L, s, 'Patron : un rectangle et deux disques', o.classe); }
    const P = [-Math.sin(a) * R, Math.cos(a) * R], Q = [Math.sin(a) * R, Math.cos(a) * R];
    if (o.faux === 'triangle') { const b = r * 1.25 * e, h = R * .92; s = poly([[0, 0], [b, h], [-b, h]], FACES[1]); L.push([0, 0], [b, h], [-b, h]); s += `<circle cy="${n1(h + rd)}" r="${n1(rd)}" fill="${FACES[0]}" stroke="${INK}" stroke-width="2.6"/>`; L.push([-rd, h + 2 * rd], [rd, h]); return cadre(L, s, 'Patron : un triangle et un disque', o.classe); }
    s = `<path d="M0 0 L${n1(Q[0])} ${n1(Q[1])} A${n1(R)} ${n1(R)} 0 ${ang > 180 ? 1 : 0} 1 ${n1(P[0])} ${n1(P[1])} Z" fill="${FACES[1]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
    if (o.lab) s += `<path d="M0 0 L${n1(Q[0])} ${n1(Q[1])} A${n1(R)} ${n1(R)} 0 ${ang > 180 ? 1 : 0} 1 ${n1(P[0])} ${n1(P[1])}" fill="none" stroke="${INK}" stroke-width="2.6"/><path d="M${n1(P[0])} ${n1(P[1])} A${n1(R)} ${n1(R)} 0 ${ang > 180 ? 1 : 0} 0 ${n1(Q[0])} ${n1(Q[1])}" fill="none" stroke="${ROUGE}" stroke-width="4"/>`;
    s += `<circle cy="${n1(R + rd)}" r="${n1(rd)}" fill="${FACES[0]}" stroke="${o.lab ? ROUGE : INK}" stroke-width="${o.lab ? 4 : 2.6}"/>`;
    L.push([0, 0], P, Q, [0, R + 2 * rd], [-rd, R], [rd, R]);
    if (ang >= 180) L.push([-R, 0], [R, 0]);
    if (o.lab) {
      const u = Math.min(26, R * .28), c = Math.cos(a), si = Math.sin(a);
      s += `<path d="M${n1(si * u)} ${n1(c * u)} A${n1(u)} ${n1(u)} 0 ${ang > 180 ? 1 : 0} 1 ${n1(-si * u)} ${n1(c * u)}" fill="none" stroke="#2b7a35" stroke-width="2.4"/>`;
      if (o.lab.ang) s += texte(0, u + 20, o.lab.ang, '#2b7a35');
      if (o.lab.g) { const x = Q[0] / 2 + 10, y = Q[1] / 2 - 4; s += texte(x, y, o.lab.g, BLEU, 'start'); L.push([x + larg(o.lab.g, 17), y], [x, y - 16]); }
      if (o.lab.r) { s += trait([0, R + rd], [rd, R + rd], BLEU, 2.4) + texte(rd + 8, R + rd + 6, o.lab.r, BLEU, 'start'); L.push([rd + 8 + larg(o.lab.r, 17), R + rd]); }
    }
    return cadre(L, s, 'Patron : une portion de disque et un disque', o.classe);
  }

  /* ================= Pavé repéré ================= */
  /* Le pavé du cours : ABCDEFGH, origine A, abscisses sur [AB), ordonnées sur [AD), altitudes sur [AE). pts : [{ p: [x, y, z], nom }] */
  function repere(L, P, H, o = {}) {
    const R = MJ.Esp.Pave({ L, P, H, u: o.u || Math.min(44, 230 / (L + P * .36)), marge: 48 });
    return R.svg(R.aretes(INK, 3) + R.axes() + (o.chemin ? R.chemin(...o.chemin) : '') + R.noms(17, { A: [-13, 16], B: [15, 21], D: [13, 17], E: [-15, -8], H: [12, -10] }) + (o.sansCotes ? '' : R.graduations(13))
      + (o.pts || []).map(z => R.point(...z.p, { nom: z.nom, col: ROUGE, dx: 9, dy: z.dy || -8, taille: 18 })).join(''), 'iv-fig iv-pave').replace('<svg ', `<svg style="--w:${Math.round(R.W)}px" `);
  }

  /* ================= Tirages aux calculs simples (dimensions en cm) ================= */
  const PYRS = [[5, 5, 9], [4, 3, 5], [6, 5, 2], [3, 3, 10], [6, 4, 5], [10, 10, 6], [10, 6, 4], [5, 4, 6], [4, 4, 3], [3, 2, 10], [10, 3, 7], [5, 2, 9], [6, 6, 5], [2, 2, 9], [10, 9, 2], [5, 5, 6], [10, 5, 6], [3, 3, 7]]
    .map(([a, b, h]) => ({ a, b, h, A: a * b, V: a * b * h / 3 }));
  const TRIS = [[4, 3, 8], [6, 5, 4], [5, 4, 6], [6, 3, 10], [10, 6, 5], [8, 3, 10], [4, 3, 7]].map(([a, b, h]) => ({ a, b, h, tri: true, A: a * b / 2, V: a * b * h / 6 }));
  /* cônes : volume = k × π */
  const CONES = [[3, 10], [3, 4], [3, 5], [2, 6], [2, 3], [1, 9], [1, 6], [5, 6], [5, 3], [10, 3], [6, 10], [6, 5], [3, 7], [10, 6], [4, 3], [2, 9], [5, 9]].map(([r, h]) => ({ r, h, k: r * r * h / 3 }));
  const labP = p => ({ a: `${p.a} cm`, b: `${p.b} cm`, h: `${p.h} cm` });
  const POLY = { 3: 'triangle', 4: 'carré', 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone' };
  const ADJ = { 3: 'triangulaire', 4: 'carrée', 5: 'pentagonale', 6: 'hexagonale', 7: 'heptagonale', 8: 'octogonale' };

  /* ================= Réponses tapées ================= */
  /* Nombre simple : 5 = 5 faces ; 120 = 120° ; 1/3 = 0,333… ; msgs : { valeur fausse: conseil } */
  const nb = (x, msgs = {}, rep) => ({
    rep: rep || fmt(x),
    check: s => {
      const r = lireNombre(String(s).replace(/(°|degrés?|faces?|sommets?|arêtes?|côtés?|triangles?|fois)\s*$/i, '').replace(/^\s*k\s*=\s*/i, ''));
      if (!r) return { ok: false, msg: 'Écris un nombre.' };
      const y = r.n / r.d, tol = Number.isInteger(x) ? 1e-9 : .004;
      if (Math.abs(y - x) <= tol) return { ok: true };
      const k = Object.keys(msgs).find(z => Math.abs(z - y) < 1e-9);
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Segment : [SH] = SH = HS ; msgs : { SA: conseil } */
  const net = s => String(s).toUpperCase().replace(/[^A-Z]/g, '').split('').sort().join('');
  const seg = (s, msgs = {}) => ({ rep: `[${s}]`, check: t => { if (net(t) === net(s)) return { ok: true }; const k = Object.keys(msgs).find(z => net(z) === net(t)); return { ok: false, msg: k ? msgs[k] : 'Écris un segment avec deux lettres, par exemple [AB].' }; } });
  /* k, k², k³ : k² = k^2 = k2 = k × k */
  const puis = (e, msgs = {}) => { const f = s => String(s).toLowerCase().replace(/[\s×*^]/g, '').replace('²', '2').replace('³', '3').replace(/^kkk$/, 'k3').replace(/^kk$/, 'k2'), B = ['', 'k', 'k²', 'k³']; return { rep: B[e], check: s => { const i = B.findIndex((b, j) => j && f(b) === f(s)); return i === e ? { ok: true } : { ok: false, msg: msgs[i] || '' }; } }; };
  const vf = ok => mot(ok ? ['vrai', 'oui'] : ['faux', 'non']);

  /* ================= Phrases vraies ou fausses ================= */
  const DITS = {
    p1: [
      ['Une pyramide à base triangulaire a 4 faces.', true, 'Trois faces latérales et la base : 3 + 1 = 4.'],
      ['Les faces latérales d’une pyramide sont des rectangles.', false, 'Ce sont des triangles qui se rejoignent au sommet.'],
      ['La hauteur d’un cône est égale à la longueur d’une génératrice.', false, 'La génératrice est plus longue : c’est l’hypoténuse d’un triangle rectangle.'],
      ['Une pyramide à base pentagonale a 10 arêtes.', true, '5 arêtes à la base et 5 qui montent au sommet.'],
      ['La base d’un cône est un disque.', true, 'C’est le disque de centre O et de rayon OA.'],
      ['Une pyramide a toujours une base carrée.', false, 'La base peut être n’importe quel polygone.']
    ],
    p2: [
      ['Le volume d’une pyramide est la moitié de celui du prisme de même base et de même hauteur.', false, 'C’est le tiers : il faut verser trois fois la pyramide.'],
      ['Un cône a un volume trois fois plus petit que le cylindre de même base et de même hauteur.', true, 'Le volume du cône est le tiers de celui du cylindre.'],
      ['Pour calculer le volume d’un cône, on utilise le rayon de la base.', true, 'Si on connaît le diamètre, on le divise d’abord par 2.'],
      ['Une aire en cm² multipliée par une hauteur en m donne des cm³.', false, 'Les longueurs doivent être dans la même unité.']
    ],
    p4: [
      ['Si on double toutes les longueurs, le volume double.', false, 'Il est multiplié par 2³ = 8.'],
      ['Si on triple toutes les longueurs, les aires sont multipliées par 9.', true, '3² = 9.'],
      ['Si k est plus petit que 1, le solide est réduit.', true, 'Par exemple, avec k = 1/2, les longueurs sont divisées par 2.'],
      ['Si on double toutes les longueurs, les aires sont multipliées par 8.', false, 'Les aires sont multipliées par 2² = 4. C’est le volume qui est multiplié par 8.']
    ]
  };

  MJ.Ile = { INK, BLEU, ROUGE, FACES, SABLE, SABLE2, pyramide, cone, boite, tube, patronPyr, patronCone, repere, PYRS, TRIS, CONES, labP, POLY, ADJ, nb, seg, puis, vf, DITS, texte, poly, trait };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : pyramide, cône ou autre solide ? ---------- */
  C.triCategories = [
    { id: 'pyr', label: 'Pyramide', hint: 'des triangles et un sommet' },
    { id: 'cone', label: 'Cône', hint: 'un disque et un sommet' },
    { id: 'autre', label: 'Autre solide', hint: 'ni pyramide, ni cône' }
  ];
  const dit = t => `<span class="iv-dit">${t}</span>`, F = { fs: 20, sansHauteur: true, classe: 'iv-fig-tri' }, FP = { classe: 'iv-fig-tri' };
  const TRI = {
    pyr: [
      [() => pyramide({ n: pick([3, 5, 6]), ...F }), 'Un polygone pour base et des triangles qui se rejoignent au sommet.'],
      [() => pyramide({ a: 1, b: 1, ...F }), 'Une base carrée et quatre faces triangulaires.'],
      [() => patronPyr(4, 40, 52, FP), 'Un carré et quatre triangles : on replie, et ils se rejoignent au sommet.'],
      [() => patronPyr(3, 48, 58, FP), 'Un triangle pour base et trois triangles autour : une pyramide à base triangulaire.'],
      [() => dit('J’ai 7 faces, 7 sommets et 12 arêtes.'), 'Une pyramide à base hexagonale : 6 triangles et la base.'],
      [() => dit('J’ai 4 faces, et ce sont toutes des triangles.'), 'Une pyramide à base triangulaire.'],
      [() => dit('Je suis un célèbre monument de verre, au Louvre.'), 'La pyramide du Louvre a une base carrée et quatre faces triangulaires.']
    ],
    cone: [
      [() => cone(F), 'Une base en forme de disque et un sommet.'],
      [() => patronCone(20, 60, FP), 'Une portion de disque et un disque : c’est le patron d’un cône.'],
      [() => patronCone(24, 48, FP), 'Un demi-disque et un disque : c’est le patron d’un cône.'],
      [() => dit('Je suis un triangle rectangle qui a tourné autour d’un côté de son angle droit.'), 'C’est la définition du cône de révolution.'],
      [() => dit('J’ai une seule base, un disque, et des génératrices de même longueur.'), 'Les génératrices relient le sommet au bord du disque.'],
      [() => dit('Je tiens ta boule de glace sans la laisser couler.'), 'Un cornet de glace a la forme d’un cône.']
    ],
    autre: [
      [() => tube({ rpx: 46, hpx: 96, ...F }), 'Deux disques pour bases : c’est un cylindre.'],
      [() => boite({ a: 1.4, b: 1, px: 110, hpx: 74, ...F }), 'Six faces rectangulaires : c’est un pavé droit.'],
      [() => patronCone(11, 44, { ...FP, faux: 'rect' }), 'Un rectangle et deux disques : c’est le patron d’un cylindre.'],
      [() => dit('J’ai 6 faces, toutes rectangulaires.'), 'C’est un pavé droit.'],
      [() => dit('J’ai deux bases parallèles et superposables.'), 'Un prisme ou un cylindre : une pyramide et un cône n’ont qu’une base.'],
      [() => dit('Je roule dans tous les sens et je n’ai aucun sommet.'), 'C’est une boule.']
    ]
  };
  C.triItems = (count = 12) => shuffle(Object.entries(TRI).flatMap(([cat, L]) => shuffle(L).slice(0, count / 3).map(([f, why]) => ({ cat, html: f(), why }))));
  C.TRI = TRI;
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Les trois grottes sont pleines !', parfait: 'Aucune erreur : Piton le toucan est épaté !', reste: 'Trouvailles', unite: 'trouvaille',
    consigne: 'Dessin, patron ou devinette : glisse chaque trouvaille dans la bonne grotte.', choisir: 'Choisis maintenant une grotte.', rate: 'Pas cette grotte !', nomCible: 'Grotte'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => `<span class="iv-bul${nu(t).length > 7 ? ' iv-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(f => f !== String(bon))).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const cm3 = x => m(x, 'cm³'), FB = { fs: 21, classe: 'iv-fig-bul' }, Q = (t, f = '') => `<div class="iv-bul-q">${f}<span>${t}</span></div>`;
  const QB = [
    ...[0, 1].map(i => () => { const n = rand(3, 8), quoi = i ? 'arêtes' : pick(['faces', 'sommets']), x = i ? 2 * n : n + 1; return { q: Q(`Pyramide à base ${ADJ[n]} (${n} côtés).<br>Combien de ${quoi} ?`), why: i ? `${n} arêtes à la base et ${n} vers le sommet : ${x}.` : quoi === 'faces' ? `${n} triangles et la base : ${x}.` : `${n} sommets à la base et le sommet principal : ${x}.`, choices: choix(x, [n, 2 * n, n + 1, n + 2, 3 * n]) }; }),
    () => ({ q: Q('Les faces latérales d’une pyramide sont des…'), why: 'Ce sont des triangles qui se rejoignent au sommet.', choices: choix('triangles', ['rectangles', 'disques', 'carrés']) }),
    () => ({ q: Q('La base d’un cône est un…'), why: 'C’est un disque.', choices: choix('disque', ['triangle', 'carré', 'losange']) }),
    () => { const [r, h, g] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), w = pick(['hauteur', 'génératrice', 'rayon']), x = { hauteur: h, génératrice: g, rayon: r }; return { q: Q(`Quelle est la longueur ${w === 'rayon' ? 'du rayon' : w === 'hauteur' ? 'de la hauteur' : 'd’une génératrice'} ?`, cone({ r, h, lab: { r: `${r} cm`, h: `${h} cm`, g: `${g} cm` }, ...FB })), why: 'La hauteur part du sommet, perpendiculaire à la base. La génératrice va du sommet au bord du disque.', choices: choix(`${x[w]} cm`, [r, h, g, r + g].map(z => `${z} cm`)) }; },
    () => { const V = pick([30, 60, 90, 15, 24, 36, 120]); return { q: Q(`Prisme : ${cm3(V)}.<br>Pyramide de même base et même hauteur ?`), why: `Le tiers : ${V} ÷ 3 = ${V / 3}.`, choices: choix(cm3(V / 3), [cm3(V / 2), cm3(V * 3), cm3(V), cm3(V / 3 + 5)]) }; },
    () => { const V = pick([5, 10, 7, 20, 12]); return { q: Q(`Cône : ${cm3(V)}.<br>Cylindre de même base et même hauteur ?`), why: `Trois fois plus : ${V} × 3 = ${3 * V}.`, choices: choix(cm3(3 * V), [cm3(2 * V), cm3(V), cm3(4 * V), cm3(V + 3)]) }; },
    ...[0, 1].map(() => () => { const [A, h] = pick([[12, 5], [9, 7], [10, 6], [6, 4], [15, 2], [30, 4], [20, 3], [7, 9]]); return { q: Q(`Pyramide : base de ${m(A, 'cm²')}, hauteur ${h} cm.<br>Volume ?`), why: `${A} × ${h} ÷ 3 = ${A * h / 3}.`, choices: choix(cm3(A * h / 3), [cm3(A * h), cm3(A * h / 2), cm3(A + h), cm3(A * h / 3 + 10)]) }; }),
    ...[0, 1].map(() => () => { const c = pick(CONES); return { q: Q(`Volume exact d’un cône<br>de rayon ${c.r} cm et de hauteur ${c.h} cm ?`), why: `π × ${c.r}² × ${c.h} ÷ 3 = ${pi(c.k)}.`, choices: choix(`${pi(c.k)} cm³`, [3 * c.k, c.r * c.h, 4 * c.k, c.k + 6, 2 * c.k].map(x => `${pi(x)} cm³`)) }; }),
    () => { const h = pick([6, 9, 3, 12]), A = pick([5, 10, 4]); return { q: Q(`Pyramide de volume ${cm3(A * h / 3)} et de base ${m(A, 'cm²')}.<br>Hauteur ?`), why: `${A * h / 3} × 3 ÷ ${A} = ${h}.`, choices: choix(`${h} cm`, [h / 3, h + 1, h * 2, h * 3].map(x => `${x} cm`)) }; },
    ...[0, 1].map(() => () => { const p = [rand(1, 6), rand(1, 5), rand(1, 4)], i = rand(0, 2), N = ['l’abscisse', 'l’ordonnée', 'l’altitude']; return { q: Q(`M(${p.join(' ; ')})<br>Quelle est ${N[i]} de M ?`), why: 'On écrit toujours l’abscisse, puis l’ordonnée, puis l’altitude.', choices: choix(p[i], [...p, p[0] + p[1], 0, 7]) }; }),
    () => { const [L, P, H] = pick([[6, 4, 3], [5, 3, 4], [5, 4, 2]]), S = { B: [L, 0, 0], C: [L, P, 0], D: [0, P, 0], E: [0, 0, H], F: [L, 0, H], G: [L, P, H], H: [0, P, H] }, n = pick(Object.keys(S)), c = p => `(${p.join(' ; ')})`; return { q: Q(`Coordonnées de ${n} ?`, repere(L, P, H).replace('iv-pave', 'iv-pave iv-fig-bul')), why: `${n}${c(S[n])}.`, choices: choix(c(S[n]), Object.values(S).filter(p => p !== S[n]).map(c)) }; },
    ...[0, 1, 2].map(i => () => { const k = pick([2, 3, 10, 5].slice(0, i === 2 ? 3 : 4)), [n, x] = [['les longueurs sont', k], ['les aires sont', k * k], ['le volume est', k ** 3]][i]; return { q: Q(`Agrandissement de rapport ${k} :<br>${n} multiplié${['es', 'es', ''][i]} par…`), why: ['Les longueurs sont multipliées par k.', `k² = ${k * k}.`, `k³ = ${k ** 3}.`][i], choices: choix(fmt(x), [k, k * k, k ** 3, 2 * k, 3 * k].map(fmt)) }; }),
    ...['p1', 'p2', 'p4'].map(k => () => { const [t, ok, w] = pick(DITS[k].filter(x => x[0].length < 78)); return { q: Q(t), why: w, choices: choix(ok ? 'vrai' : 'faux', ['vrai', 'faux']) }; })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bombes de lave', intro: 'Le volcan gronde ! Une question apparaît en haut. Lance une noix de coco sur la bombe de lave qui porte la bonne réponse.', feu: '🌋 Que ça chauffe !', perdu: 'Le volcan a gagné !', fini: 'Le volcan se rendort !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire. Pour une valeur exacte, écris par exemple 12π ou 12 pi.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch17'] = C;
})(window.MJ);
