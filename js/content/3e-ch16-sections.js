/* Contenu du chapitre 16 de 3e « Agrandissements, réductions et sections de solides » (univers « Le Parc des dinosaures »).
   Ce fichier contient :
   - MJ.Sol : solides en perspective coupés par un plan, dessinés à l'échelle et cotés (pavé, cylindre, cône, pyramide, sphère),
     boules, demi-boules et cornet pour les volumes, deux dinosaures de même forme, lecture des réponses tapées
     (rapport, longueur, aire, volume, volume exact avec π, nature d'une section) ;
   - des solides aux dimensions simples (MJ.Sol.CONES, PYR, SPH) dont tous les calculs se font de tête ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres tapés sont lus par MJ.Aire (js/content/5e-ch08-aires.js) et MJ.Hom (js/content/3e-ch12-homotheties.js).
   Source : la leçon de David « [cours]Agrandissements reductions et sections de solides.tex », ses questions flash et son contrôle
   (Drive, Mes cours de collège, 3e, chapitre 16). */
(function (MJ) {
  const { pick, shuffle, frac, reduce } = MJ.U;
  const C = {};
  const fmt = x => MJ.Aire.fmt(x), pi = k => MJ.Aire.pi(k);
  const v = l => `<span class="dn-var">${l}</span>`, K = v('k');
  /* Nombre p/q : en texte (« 1/3 ») ou en fraction verticale */
  const fr = (p, q) => { const [a, b] = reduce(p, q); return b === 1 ? String(a) : `${a}/${b}`; };
  const frH = (p, q) => { const [a, b] = reduce(p, q); return b === 1 ? String(a) : frac(a, b); };

  /* ================= Figures =================
     Noir : le solide (pointillés : arêtes cachées) ; rouge : la section ; bleu : les longueurs du solide. */
  const INK = '#2c2416', BLEU = '#1d5fbf', ROUGE = '#c8321f', GRIS = '#8b8068', FOND = '#fff7df';
  const n1 = x => (Math.round(x * 10) / 10).toString();
  const texte = (x, y, t, c = INK, a = 'middle', fs = 17) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" class="dn-pt" font-size="${fs}" fill="${c}">${t}</text>`;
  const point = (x, y, c = INK) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="3.6" fill="${c}"/>`;
  const trait = (a, b, c = INK, w = 2.6, d = '') => `<path d="M${n1(a[0])} ${n1(a[1])} L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const cache = (a, b) => trait(a, b, GRIS, 2, '6 5');
  const poly = (P, plein, c, w = 2.6) => `<path d="M${P.map(p => n1(p[0]) + ' ' + n1(p[1])).join(' L')} Z" fill="${plein}" stroke="${c || 'none'}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const section = P => poly(P, '#f2694c99', ROUGE, 3);
  const ellipse = (x, y, rx, ry, plein, c, w = 2.6) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${plein}" stroke="${c}" stroke-width="${w}"/>`;
  /* Base vue de dessus : l'arrière en pointillés, l'avant en trait plein */
  const base = (x, y, rx, ry) => `<path d="M${n1(x - rx)} ${n1(y)} A${n1(rx)} ${n1(ry)} 0 0 1 ${n1(x + rx)} ${n1(y)}" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/><path d="M${n1(x - rx)} ${n1(y)} A${n1(rx)} ${n1(ry)} 0 0 0 ${n1(x + rx)} ${n1(y)}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  const svg = (x0, y0, w, h, corps, aria, classe = '') => `<svg class="dn-fig ${classe}" viewBox="${n1(x0)} ${n1(y0)} ${n1(w)} ${n1(h)}" style="--w:${Math.round(w)}px" role="img" aria-label="${aria}">${corps}</svg>`;
  const coul = (t, c) => (String(t).includes('?') ? ROUGE : c);
  /* Cote verticale en x entre y1 et y2, avec ses lignes de rappel qui partent de xa ; texte à gauche (-1) ou à droite (1) */
  function coteV(x, y1, y2, t, c, cote, xa1, xa2) {
    const q = coul(t, c);
    return trait([xa1, y1], [x, y1], q, 1.2, '3 4') + trait([xa2, y2], [x, y2], q, 1.2, '3 4') + trait([x, y1], [x, y2], q, 2)
      + trait([x - 5, y1], [x + 5, y1], q, 2) + trait([x - 5, y2], [x + 5, y2], q, 2) + texte(x + cote * 8, (y1 + y2) / 2 + 6, t, q, cote < 0 ? 'end' : 'start');
  }
  const larg = t => String(t || '').length * 9 + 12;
  const borne = (x, a, b) => Math.max(a, Math.min(b, x));

  /* Cône ou pyramide de hauteur H, coupé parallèlement à la base à la distance h du sommet.
     o : { H, R (rayon) ou c (côté de la base), h (absent : pas de coupe), base: 'disque' | 'carre' | 'tri', lab: { H, h, R, r },
           bas: true (pointe en bas), plein: couleur du petit solide, sommet: false (le sommet a disparu), lettres: false, px } */
  function pointu(o) {
    const lab = o.lab || {}, hh = o.px || 165, t = o.h ? o.h / o.H : 0, rond = !o.base || o.base === 'disque', L = o.lettres !== false;
    const demi = borne(hh * (rond ? o.R : o.c / 2) / o.H, hh * .34, hh * .62), w = 2 * demi, sens = o.bas ? -1 : 1;
    const S = [0, 0], O = [0, sens * hh], y = k => sens * hh * k;
    const forme = rond ? null : (o.base === 'tri' ? [[-.52, .02], [.12, .17], [.4, -.19]] : [[-.64, .13], [.36, .13], [.64, -.13], [-.36, -.13]]).map(([a, b]) => [a * w, b * w]);
    const P = k => forme.map(([a, b]) => [a * k, y(k) + b * k]), ry = demi * .25;
    const ext = rond ? demi : Math.max(...forme.map(p => Math.abs(p[0])));
    let s = '';
    if (rond) {
      s += `<path d="M0 0 L${n1(-demi)} ${n1(O[1])} A${n1(demi)} ${n1(ry)} 0 0 ${o.bas ? 1 : 0} ${n1(demi)} ${n1(O[1])} Z" fill="${FOND}"/>`;
      if (o.plein && t) s += `<path d="M0 0 L${n1(-demi * t)} ${n1(y(t))} A${n1(demi * t)} ${n1(ry * t)} 0 0 0 ${n1(demi * t)} ${n1(y(t))} Z" fill="${o.plein}"/>`;
      s += o.bas ? ellipse(0, O[1], demi, ry, '#fff', INK) : base(0, O[1], demi, ry);
      const a = o.sommet === false ? t : 0;
      s += trait([-demi * a, y(a)], [-demi, O[1]]) + trait([demi * a, y(a)], [demi, O[1]]);
      if (a) s += trait([0, 0], [-demi * a, y(a)], GRIS, 2, '4 5') + trait([0, 0], [demi * a, y(a)], GRIS, 2, '4 5');
      if (t) s += ellipse(0, y(t), demi * t, ry * t, '#f2694c99', ROUGE, 3);
    } else {
      const B = P(1), n = B.length;
      s += poly([S, B[0], B[1], B[2]], FOND) + poly(B, FOND);
      s += n === 4 ? cache(B[0], B[3]) + cache(B[3], B[2]) + cache(S, B[3]) : cache(B[0], B[2]);
      if (t) s += section(P(t));
      s += trait(B[0], B[1]) + trait(B[1], B[2]) + [0, 1, 2].map(i => trait(S, B[i])).join('');
    }
    if (lab.H || lab.R || L) s += cache(S, O) + point(0, O[1]);
    if (t && L) s += point(0, y(t), ROUGE) + texte(-9, y(t) - 5, 'O′', ROUGE, 'end', 16);
    if (L) s += texte(0, sens < 0 ? 21 : -8, 'S') + texte(-9, O[1] + (rond ? -5 : 5), 'O', INK, 'end');
    if (lab.R) {
      if (rond) s += trait(O, [demi, O[1]], coul(lab.R, BLEU), 2.4) + texte(demi / 2 + 2, O[1] + (o.bas ? -ry - 8 : ry + 19), lab.R, coul(lab.R, BLEU));
      else { const B = P(1); s += texte((B[0][0] + B[1][0]) / 2, B[0][1] + 20 + (o.base === 'tri' ? 14 : 0), lab.R, coul(lab.R, BLEU)); }
    }
    const xr = lab.r ? (rond ? demi * t : P(t || 1)[2][0]) : 0;
    if (lab.r && t) {
      if (rond) s += trait([0, y(t)], [demi * t, y(t)], ROUGE, 2.4);
      s += texte(xr + 9, y(t) + 6, lab.r, ROUGE, 'start');
    }
    let xg = -ext - 12, xd = ext + 12;
    if (lab.H) { const x = -ext - 20; s += coteV(x, 0, O[1], lab.H, BLEU, -1, -6, -ext); xg = x - larg(lab.H); }
    if (lab.h && t) { const x = Math.max(ext + 16, lab.r ? xr + larg(lab.r) + 8 : 0); s += coteV(x, 0, y(t), lab.h, ROUGE, 1, 6, xr + (lab.r ? larg(lab.r) : 0) + (rond && !lab.r ? demi * t : 0)); xd = x + larg(lab.h); }
    const noms = !rond && L ? P(1).map((p, i) => texte(p[0] + [-10, 3, 11, -8][i], p[1] + [12, 17, 4, -4][i] - (i === 1 && lab.R ? 0 : 0), 'ABCD'[i], INK, 'middle', 15)).join('') : '';
    const haut = o.bas ? O[1] - ry - (lab.R ? 28 : 8) : -26, bas = o.bas ? 28 : O[1] + (rond ? ry : w * .17) + 26 + (o.base === 'tri' ? 10 : 0);
    const nom = rond ? 'Cône' : o.base === 'tri' ? 'Pyramide à base triangulaire' : 'Pyramide à base carrée';
    return svg(xg, haut, xd - xg, bas - haut, s + noms, `${nom}${t ? ' coupé parallèlement à sa base' : ''}`, o.classe);
  }
  const cone = o => pointu({ ...o, base: 'disque' });
  const pyramide = o => pointu({ base: 'carre', ...o });

  /* Pavé droit ABCDEFGH (ABCD dessous, ABFE devant). o : { L: AB, P: BC, H: BF, lab: { L, P, H }, t: position de la coupe (0 à 1),
     coupe: 'cote' (parallèle à BCGF) | 'devant' (parallèle à ABFE) | 'dessus' (parallèle à ABCD) | 'arete' (parallèle à l'arête [BF]) | 'biais' (parallèle à l'arête [AB]) } */
  function pave(o) {
    const lab = o.lab || {}, t = o.t == null ? .55 : o.t, ax = .46, ay = .36, L = o.lettres !== false;
    const e = Math.min((o.px || 210) / (o.L + ax * o.P), (o.py || 160) / (o.H + ay * o.P));
    const p = (x, y, z) => [(x + ax * z) * e, -(y + ay * z) * e], { L: l, P: d, H: h } = o;
    const A = p(0, 0, 0), B = p(l, 0, 0), Cc = p(l, 0, d), D = p(0, 0, d), E = p(0, h, 0), F = p(l, h, 0), G = p(l, h, d), H = p(0, h, d);
    const coupes = {
      cote: () => [p(t * l, 0, 0), p(t * l, 0, d), p(t * l, h, d), p(t * l, h, 0)], devant: () => [p(0, 0, t * d), p(l, 0, t * d), p(l, h, t * d), p(0, h, t * d)],
      dessus: () => [p(0, t * h, 0), p(l, t * h, 0), p(l, t * h, d), p(0, t * h, d)], arete: () => [p(.2 * l, 0, 0), p(.8 * l, 0, d), p(.8 * l, h, d), p(.2 * l, h, 0)],
      biais: () => [A, B, G, H]
    };
    let s = poly([A, B, Cc, G, H, E], FOND) + cache(A, D) + cache(D, Cc) + cache(D, H);
    if (o.coupe) s += section(coupes[o.coupe]());
    s += [[A, B], [B, F], [F, E], [E, A], [B, Cc], [Cc, G], [G, F], [E, H], [H, G]].map(x => trait(...x)).join('');
    if (lab.L) s += texte((A[0] + B[0]) / 2, 21, lab.L, coul(lab.L, BLEU));
    if (lab.P) s += texte((B[0] + Cc[0]) / 2 + 9, (B[1] + Cc[1]) / 2 + 15, lab.P, coul(lab.P, BLEU), 'start');
    if (lab.H) s += texte(-9, E[1] / 2 + 6, lab.H, coul(lab.H, BLEU), 'end');
    if (L) s += [[A, 'A', -9, 13], [B, 'B', 5, 16], [Cc, 'C', 11, 6], [D, 'D', 10, -5], [E, 'E', -10, 2], [F, 'F', -9, -6], [G, 'G', 9, -4], [H, 'H', -6, -7]].map(([q, n, dx, dy]) => texte(q[0] + dx, q[1] + dy, n, INK, 'middle', 15)).join('');
    const xg = -Math.max(20, lab.H ? larg(lab.H) : 0), xd = Math.max(Cc[0] + 22, lab.P ? (B[0] + Cc[0]) / 2 + larg(lab.P) + 8 : 0);
    return svg(xg, G[1] - 22, xd - xg, 28 - G[1] + 22, s, 'Pavé droit' + (o.coupe ? ' coupé par un plan' : ''), o.classe);
  }
  const cube = o => pave({ L: o.a, P: o.a, H: o.a, px: 150, py: 150, ...o });

  /* Cylindre. o : { R, H, lab: { R, H }, coupe: 'perp' (perpendiculaire à l'axe, à la hauteur t) | 'axe' (parallèle à l'axe, à la distance d de l'axe) } */
  function cylindre(o) {
    const lab = o.lab || {}, max = o.px || 160, e = Math.min(max / o.H, max * .62 / o.R), hh = Math.max(o.H * e, 46), r = Math.max(o.R * e, 34), ry = r * .27, t = o.t == null ? .5 : o.t;
    const pt = (a, y) => [r * Math.cos(a), y + ry * Math.sin(a)];
    let s = `<path d="M${n1(-r)} ${n1(-hh)} V0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 V${n1(-hh)} Z" fill="${FOND}"/>` + base(0, 0, r, ry) + trait([-r, 0], [-r, -hh]) + trait([r, 0], [r, -hh]);
    if (o.coupe === 'perp') s += ellipse(0, -hh * t, r, ry, '#f2694c99', ROUGE, 3);
    s += ellipse(0, -hh, r, ry, o.coupe === 'axe' ? 'none' : '#fffdf5', INK);
    s += cache([0, 0], [0, -hh]) + point(0, 0) + point(0, -hh);
    if (o.coupe === 'axe') {
      const b = Math.acos((o.d || 0) / o.R), a = 1.25, h1 = pt(a - b, -hh), h2 = pt(a + b, -hh);
      s += section([pt(a - b, 0), h1, h2, pt(a + b, 0)]);
      if (o.d) { const m = [(h1[0] + h2[0]) / 2, (h1[1] + h2[1]) / 2]; s += trait([0, -hh], m, INK, 2.2) + point(m[0], m[1], ROUGE) + texte(m[0] + 5, m[1] + 17, 'H', ROUGE, 'middle', 15); }
      s += texte(-9, -hh - 3, 'O', INK, 'end', 15);
    }
    if (lab.R) s += trait([0, 0], [r, 0], coul(lab.R, BLEU), 2.4) + texte(r / 2, ry + 19, lab.R, coul(lab.R, BLEU));
    let xg = -r - 12;
    if (lab.H) { s += coteV(-r - 16, -hh, 0, lab.H, BLEU, -1, -r, -r); xg = -r - 16 - larg(lab.H); }
    return svg(xg, -hh - ry - 14, r + 14 - xg, hh + 2 * ry + 40, s, 'Cylindre' + (o.coupe ? ' coupé par un plan' : ''), o.classe);
  }

  /* Sphère de centre O et de rayon R coupée à la distance d du centre. o : { R, d, lab: { R, d, r }, triangle: false } */
  function sphere(o) {
    const q = o.px || 88, lab = o.lab || {}, y = -q * (o.d || 0) / o.R, r = Math.sqrt(Math.max(0, q * q - y * y)), tri = o.triangle !== false;
    let s = `<circle r="${q}" fill="${FOND}" stroke="${INK}" stroke-width="2.6"/>`;
    if (o.d) s += `<ellipse rx="${q}" ry="${n1(q * .22)}" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/>`;
    if (o.d != null) s += ellipse(0, y, r, r * .22, '#f2694c99', ROUGE, 3);
    s += point(0, 0) + texte(-7, 19, 'O', INK, 'end');
    if (o.d && tri) {
      s += trait([0, 0], [0, y], coul(lab.d, INK), 2.6) + trait([0, y], [r, y], ROUGE, 2.6) + trait([0, 0], [r, y], BLEU, 2.6) + trait([0, y + 9], [9, y + 9], INK, 1.6) + trait([9, y + 9], [9, y], INK, 1.6);
      s += point(0, y, ROUGE) + texte(-7, y - 5, 'H', ROUGE, 'end', 16) + point(r, y, ROUGE) + texte(r + 11, y - 2, 'M', ROUGE, 'start', 16);
      if (lab.d) s += texte(-9, y / 2 + 6, lab.d, coul(lab.d, INK), 'end');
      if (lab.r) s += texte(r / 2 + 3, y - 7, lab.r, ROUGE);
      if (lab.R) s += texte(r / 2 + 10, y / 2 + 17, lab.R, BLEU, 'start');
    } else if (lab.R) s += trait([0, 0], [q, 0], BLEU, 2.6) + texte(q / 2, -7, lab.R, coul(lab.R, BLEU));
    return svg(-q - 8, -q - 8, 2 * q + 40, 2 * q + 16, s, 'Sphère' + (o.d != null ? ' coupée par un plan' : ''), o.classe);
  }

  /* Boule pour les volumes. o : { r: texte du rayon ou d: texte du diamètre, px, demi: true, tube: true (dans son cylindre), taches: true (œuf de dinosaure) } */
  function boule(o) {
    const q = o.px || 70, c = coul(o.r || o.d, BLEU), rx = q * .24;
    let s = '';
    if (o.tube) s += `<path d="M${-q} ${-q} V${q} A${q} ${n1(rx)} 0 0 0 ${q} ${q} V${-q}" fill="#e6f1ff" stroke="${INK}" stroke-width="2.6"/>` + ellipse(0, -q, q, rx, '#f5faff', INK) + `<path d="M${-q} ${q} A${q} ${n1(rx)} 0 0 1 ${q} ${q}" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/>`;
    s += o.demi ? `<path d="M${-q} 0 A${q} ${q} 0 0 0 ${q} 0 Z" fill="${FOND}" stroke="${INK}" stroke-width="2.6"/>` + ellipse(0, 0, q, rx, '#fffdf5', INK)
      : `<circle r="${q}" fill="${FOND}" stroke="${INK}" stroke-width="2.6"/>`;
    if (o.taches) s += [[-.45, .5, .16], [.5, .45, .13], [.05, .72, .12], ...(o.demi ? [] : [[-.55, -.4, .14], [.35, -.62, .15], [-.1, -.72, .09]])].map(([a, b, z]) => `<circle cx="${n1(a * q)}" cy="${n1(b * q)}" r="${n1(z * q)}" fill="#7cc08a"/>`).join('');
    if (!o.demi) s += base(0, 0, q, rx);
    s += o.d ? trait([-q, 0], [q, 0], c, 2.6) : trait([0, 0], [q, 0], c, 2.6);
    s += point(0, 0) + texte(o.d ? 0 : q / 2, -8, o.d || o.r, c);
    const l = Math.max(q, larg(o.d || o.r) / 2 + (o.d ? 0 : q / 2)) + 6, hy = o.demi ? Math.max(rx, 24) + 4 : o.tube ? q + rx + 6 : q + 6;
    return svg(-Math.max(q + 6, o.d ? l : 0), -hy, Math.max(q + 6, o.d ? l : 0) + l, hy + q + (o.tube ? rx : 0) + 6, s, o.demi ? 'Demi-boule' : 'Boule', o.classe);
  }
  /* Cornet : un cône de rayon R et de hauteur H, surmonté d'une demi-boule de même rayon */
  function cornet(o) {
    const h = 130, r = borne(h * o.R / o.H, 34, 70), rx = r * .24;
    const s = `<path d="M${n1(-r)} 0 L0 ${h} L${n1(r)} 0 Z" fill="#f4c983" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${n1(-r)} 0 A${n1(r)} ${n1(r)} 0 0 1 ${n1(r)} 0 A${n1(r)} ${n1(rx)} 0 0 1 ${n1(-r)} 0 Z" fill="#ffd9e2" stroke="${INK}" stroke-width="2.6"/>`
      + `<path d="M${n1(-r)} 0 A${n1(r)} ${n1(rx)} 0 0 1 ${n1(r)} 0" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/>` + cache([0, 0], [0, h]) + trait([0, 0], [r, 0], BLEU, 2.6) + point(0, 0) + texte(r / 2, -8, `${o.R} cm`, BLEU)
      + coteV(-r - 16, 0, h, `${o.H} cm`, BLEU, -1, -r, 0);
    return svg(-r - 84, -r - 8, 2 * r + 96, h + r + 16, s, 'Un cône surmonté d’une demi-boule');
  }
  /* Deux dinosaures de même forme, à l'échelle (l'écart est réduit au-delà d'un rapport 4). a et b : { h: hauteur, t: texte } */
  function dinos(a, b, img = 'img/dinos/trex.png') {
    const m = Math.max(a.h, b.h), px = x => Math.max(36, 150 * x / m), r = 360 / 270, sol = 160;
    let x = 78, s = trait([0, sol], [470, sol], '#7a9a4d', 4);
    [[a, BLEU], [b, ROUGE]].forEach(([q, c]) => {
      const h = px(q.h), w = h * r;
      s += `<image href="${img}" x="${n1(x)}" y="${n1(sol - h)}" width="${n1(w)}" height="${n1(h)}"/>` + coteV(x - 6, sol - h, sol, q.t, c, -1, x + w * .55, x - 6);
      x += w + 92;
    });
    return svg(0, 0, x - 84, 168, s, 'Deux dinosaures de même forme et de tailles différentes', 'dn-dinos');
  }

  /* ================= Lecture des réponses tapées ================= */
  const { rapport, mesure, nombre } = MJ.Hom, { mot, vraiFaux } = MJ.Dec;
  /* Volume exact k π : 36π = 36 × π = 36 pi = 36π cm³ ; 4/3π = 4π/3 */
  const volPi = (k, msgs = {}, rep) => {
    const t = MJ.Aire.exact(k, msgs);
    return { rep: rep || pi(k), check: s => {
      const u = String(s).trim();
      if (/(c|d|m)?m\s*(²|\^2)$/i.test(u)) return { ok: false, msg: 'Un volume s’exprime en cm³, m³…' };
      return t.check(u.replace(/\s*(km|dm|cm|mm|m)\s*(³|\^?3)$/i, ''));
    } };
  };
  /* Rapport k = p/q : 1/3 = 2/6, 0,5 = 1/2 */
  const rap = (p, q, msgs = {}) => rapport(p / q, { [q / p]: p < q ? 'Le petit solide est une réduction : k est plus petit que 1.' : 'C’est un agrandissement : k est plus grand que 1.', ...msgs }, fr(p, q));
  /* Nature d'une section : « un disque » = « disque » = « cercle » */
  const NATURE = { disque: ['disque', 'cercle', 'rond'], rectangle: ['rectangle'], carre: ['carré'], triangle: ['triangle'] };
  const nature = (n, msgs = {}) => mot(NATURE[n], msgs);

  /* ================= Solides aux calculs simples =================
     CONES : hauteur H, rayon R, distance h du sommet au plan de coupe, rapport p/q (volumes : R² × H ÷ 3 × π)
     PYR : pyramides à base carrée de côté c ; SPH : [R, d, r] avec r² = R² − d² */
  const CONES = [[12, 6, 6, 1, 2], [9, 6, 3, 1, 3], [12, 4, 3, 1, 4], [9, 9, 3, 1, 3], [30, 10, 3, 1, 10], [6, 6, 3, 1, 2], [12, 10, 6, 1, 2], [15, 5, 3, 1, 5], [9, 3, 6, 2, 3], [12, 4, 6, 1, 2]]
    .map(([H, R, h, p, q]) => { const V = R * R * H / 3, k = p / q, r = R * p / q, vp = Math.round(V * k ** 3 * 1e6) / 1e6; return { H, R, h, p, q, r, V, v: vp, reste: V - vp }; });
  const PYR = [[9, 6, 3, 1, 3], [9, 9, 3, 1, 3], [6, 6, 3, 1, 2], [12, 4, 6, 1, 2], [12, 4, 3, 1, 4], [6, 10, 3, 1, 2], [30, 10, 3, 1, 10], [6, 8, 3, 1, 2], [9, 6, 6, 2, 3]]
    .map(([H, c, h, p, q]) => { const V = c * c * H / 3, vp = Math.round(V * (p / q) ** 3 * 1e6) / 1e6; return { H, c, h, p, q, c2: c * p / q, V, v: vp, reste: V - vp }; });
  const SPH = [[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [13, 12, 5], [15, 9, 12], [15, 12, 9], [20, 12, 16]];
  const figCone = (c, lab = {}, o = {}) => cone({ H: c.H, R: c.R, h: c.h, lab: { H: c.H + ' cm', h: c.h + ' cm', ...lab }, ...o });
  const figPyr = (c, lab = {}, o = {}) => pyramide({ H: c.H, c: c.c, h: c.h, lab: { H: c.H + ' cm', h: c.h + ' cm', ...lab }, ...o });

  /* Toutes les coupes du cours, avec leur figure : { n: nature, nom: légende, fig(options), why } */
  const COUPES = [
    { n: 'rectangle', nom: 'Pavé droit, plan parallèle à une face', fig: o => pave({ L: 9, P: 5, H: 6, coupe: 'cote', ...o }), why: 'Pavé coupé parallèlement à une face : un rectangle identique à cette face.' },
    { n: 'rectangle', nom: 'Pavé droit, plan parallèle à une face', fig: o => pave({ L: 9, P: 7, H: 4, coupe: 'dessus', ...o }), why: 'Pavé coupé parallèlement à une face : un rectangle identique à cette face.' },
    { n: 'rectangle', nom: 'Pavé droit, plan parallèle à une arête', fig: o => pave({ L: 9, P: 6, H: 6, coupe: 'arete', ...o }), why: 'Pavé coupé parallèlement à une arête : un rectangle.' },
    { n: 'rectangle', nom: 'Pavé droit, plan parallèle à une arête', fig: o => pave({ L: 9, P: 6, H: 5, coupe: 'biais', ...o }), why: 'Pavé coupé parallèlement à une arête : un rectangle.' },
    { n: 'carre', nom: 'Cube, plan parallèle à une face', fig: o => cube({ a: 6, coupe: 'cote', ...o }), why: 'Cube coupé parallèlement à une face : un carré identique à la face.' },
    { n: 'rectangle', nom: 'Cylindre, plan parallèle à l’axe', fig: o => cylindre({ R: 4, H: 8, coupe: 'axe', ...o }), why: 'Cylindre coupé parallèlement à son axe : un rectangle.' },
    { n: 'rectangle', nom: 'Cylindre, plan parallèle à l’axe', fig: o => cylindre({ R: 5, H: 6, coupe: 'axe', d: 2.5, ...o }), why: 'Cylindre coupé parallèlement à son axe : un rectangle.' },
    { n: 'disque', nom: 'Cylindre, plan perpendiculaire à l’axe', fig: o => cylindre({ R: 4, H: 8, coupe: 'perp', ...o }), why: 'Cylindre coupé perpendiculairement à son axe : un disque de même rayon que la base.' },
    { n: 'disque', nom: 'Cylindre, plan perpendiculaire à l’axe', fig: o => cylindre({ R: 6, H: 5, coupe: 'perp', ...o }), why: 'Cylindre coupé perpendiculairement à son axe : un disque de même rayon que la base.' },
    { n: 'disque', nom: 'Cône, plan parallèle à la base', fig: o => cone({ H: 10, R: 5, h: 5, ...o }), why: 'Cône coupé parallèlement à sa base : un disque, réduction de la base.' },
    { n: 'disque', nom: 'Cône, plan parallèle à la base', fig: o => cone({ H: 9, R: 6, h: 6, ...o }), why: 'Cône coupé parallèlement à sa base : un disque, réduction de la base.' },
    { n: 'disque', nom: 'Boule coupée par un plan', fig: o => sphere({ R: 5, d: 3, triangle: false, ...o }), why: 'Une boule coupée par un plan : toujours un disque.' },
    { n: 'disque', nom: 'Boule, plan passant par le centre', fig: o => sphere({ R: 5, d: 0, ...o }), why: 'Le plan passe par le centre : un disque de même rayon que la boule.' },
    { n: 'carre', nom: 'Pyramide à base carrée, plan parallèle à la base', fig: o => pyramide({ H: 9, c: 8, h: 5.5, ...o }), why: 'Pyramide à base carrée coupée parallèlement à sa base : un carré, réduction de la base.' },
    { n: 'triangle', nom: 'Pyramide à base triangulaire, plan parallèle à la base', fig: o => pyramide({ base: 'tri', H: 9, c: 10, h: 5.5, ...o }), why: 'Pyramide à base triangulaire coupée parallèlement à sa base : un triangle, réduction de la base.' },
    { n: 'triangle', nom: 'Pyramide à base triangulaire, plan parallèle à la base', fig: o => pyramide({ base: 'tri', H: 9, c: 9, h: 3.5, ...o }), why: 'Pyramide à base triangulaire coupée parallèlement à sa base : un triangle, réduction de la base.' }
  ];

  /* ================= Jeu de tri : la forme de la section ================= */
  C.triCategories = [
    { id: 'rec', label: 'Rectangle', hint: 'ou carré' },
    { id: 'dis', label: 'Disque', hint: 'section ronde' },
    { id: 'tri', label: 'Triangle', hint: 'trois côtés' }
  ];
  C.triItems = function () {
    const cat = { rectangle: 'rec', carre: 'rec', disque: 'dis', triangle: 'tri' };
    const de = c => shuffle(COUPES.filter(x => cat[x.n] === c));
    return shuffle([...de('rec').slice(0, 5), ...de('dis').slice(0, 5), ...de('tri').slice(0, 2)])
      .map(x => ({ cat: cat[x.n], why: x.why, html: x.fig({ lettres: false, classe: 'dn-fig-tri' }) + `<small class="dn-leg-tri">${x.nom}</small>` }));
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Fossiles rangés !', parfait: 'Aucune erreur : digne d’un grand paléontologue !', reste: 'Fossiles', unite: 'fossile',
    consigne: 'Glisse chaque fossile coupé vers l’enclos qui porte la forme de sa section (en rouge).',
    choisir: 'Choisis maintenant un enclos.', rate: 'Pas cet enclos !', nomCible: 'Enclos'
  };

  /* ================= Dominos : un même rapport k, plusieurs écritures ================= */
  const VALS = [[1, 2], [1, 3], [1, 4], [1, 5], [1, 10], [2, 3], [3, 4], [2, 1], [3, 1], [4, 1], [5, 1], [10, 1]];
  function ecrituresDom([p, q]) {
    const red = p < q, z = q === 10 || p === 10 ? 1 : pick([2, 3]);
    const figure = red
      ? { html: `<span class="dn-dom-fig">${cone({ H: q, R: q * .5, h: p, px: 74, lettres: false, classe: 'dn-dom-cone' })}<span class="dn-dom-t">SO = ${q * z} cm<br>SO′ = ${p * z} cm</span></span>` }
      : { html: `<span class="dn-dom-t">une griffe<br>de ${q * z} cm<br>devient ${p * z} cm</span>` };
    return [figure, ...shuffle([
      { html: `<span class="dn-dom">${K} = ${frH(p, q)}</span>` },
      { html: `<span class="dn-dom-t">aires<br><b>× ${frH(p * p, q * q)}</b></span>` },
      { html: `<span class="dn-dom-t">volumes<br><b>× ${frH(p ** 3, q ** 3)}</b></span>` }
    ]).slice(0, 2)];
  }
  C.dominos = function (nbD = 8, intrus = 2) {
    const vals = shuffle(VALS).slice(0, nbD + 2 + intrus), chaine = vals.slice(0, nbD + 2), autres = vals.slice(nbD + 2);
    const W = chaine.map(ecrituresDom), cle = ([p, q]) => fr(p, q), dominos = [];
    for (let i = 0; i <= nbD; i++) dominos.push({ g: i === 0 ? W[0][1] : W[i][1 + (i % 2)], d: W[i + 1][0], vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(k)[1], d: ecrituresDom(cible)[0], vg: cle(k), vd: cle(cible), intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nbD };
  };
  C.dominosTextes = {
    consigne: 'Le petit cône (sommet S) est une réduction du grand. Accroche au bout le domino dont la moitié gauche donne le même rapport k.',
    faux: 'Ces deux moitiés ne donnent pas le même rapport : k = SO′ ÷ SO, les aires sont multipliées par k² et les volumes par k³.'
  };

  /* ================= Bulles : questions de tout le chapitre ================= */
  const b = t => `<span class="dn-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const NOM = { disque: 'disque', rectangle: 'rectangle', carre: 'carré', triangle: 'triangle' };
  const mini = f => `<span class="dn-bul-fig">${f}</span>`;
  const qNature = () => { const c = pick(COUPES); return { q: `${mini(c.fig({ lettres: false }))}Section ?`, why: c.why, choices: choix(NOM[c.n], ['disque', 'triangle', ...(c.n === 'carre' ? [] : ['carré']), ...(c.n === 'carre' ? [] : ['rectangle'])].filter(x => x !== NOM[c.n])) }; };
  const QB = [
    qNature, qNature, qNature,
    () => { const k = pick([2, 3, 5, 10]); return { q: `${K} = ${k}<br><small>les aires sont multipliées par…</small>`, why: `Aires × k² : ${k}² = ${k * k}.`, choices: choix(k * k, [k, 2 * k, k ** 3, k + 2]) }; },
    () => { const k = pick([2, 3, 10]); return { q: `${K} = ${k}<br><small>les volumes sont multipliés par…</small>`, why: `Volumes × k³ : ${k}³ = ${fmt(k ** 3)}.`, choices: choix(fmt(k ** 3), [k, 3 * k, k * k, k + 3]) }; },
    () => { const q = pick([2, 3, 10]); return { q: `${K} = 1/${q}<br><small>les volumes sont divisés par…</small>`, why: `${q}³ = ${fmt(q ** 3)} : volumes divisés par ${fmt(q ** 3)}.`, choices: choix(fmt(q ** 3), [q, 3 * q, q * q]) }; },
    () => { const q = pick([2, 3, 4, 5, 10]); return { q: `${K} = 1/${q}<br><small>les aires sont divisées par…</small>`, why: `${q}² = ${q * q} : aires divisées par ${q * q}.`, choices: choix(q * q, [q, 2 * q + 1, q ** 3]) }; },
    () => { const k = pick([2, 3, 4, 5, 6]); return { q: `Aires multipliées par ${k * k}<br><small>${K} = ?</small>`, why: `${k}² = ${k * k} donc k = ${k}.`, choices: choix(k, [k * k, 2 * k, k + 1, k * k + k]) }; },
    () => { const k = pick([2, 3, 10]); return { q: `Volumes multipliés par ${fmt(k ** 3)}<br><small>${K} = ?</small>`, why: `${k}³ = ${fmt(k ** 3)} donc k = ${k}.`, choices: choix(k, [k * k, k + 1, 3 * k]) }; },
    () => { const c = pick(CONES); return { q: `${mini(cone({ H: c.H, R: c.R, h: c.h, lettres: false }))}SO′ = ${c.h}, SO = ${c.H}<br><small>${K} = ?</small>`, why: `k = SO′ ÷ SO = ${c.h} ÷ ${c.H} = ${fr(c.p, c.q)}.`, choices: choix(fr(c.p, c.q), [fr(c.q, c.p), fr(c.p, c.q + 1), fr(1, c.H - c.h + 3), fr(c.q - c.p + 3, c.q + 3)]) }; },
    () => { const c = pick(CONES.filter(z => z.p === 1)); return { q: `${mini(cone({ H: c.H, R: c.R, h: c.h, lettres: false }))}Grande base : rayon ${c.R}. ${K} = ${fr(c.p, c.q)}<br><small>rayon de la section ?</small>`, why: `${c.R} × ${fr(c.p, c.q)} = ${fmt(c.r)}.`, choices: choix(fmt(c.r), [fmt(c.R), fmt(c.R * c.q), fmt(c.r + 1), fmt(c.R / 2 + c.r)]) }; },
    () => { const [R, d, r] = pick(SPH); return { q: `${mini(sphere({ R, d }))}R = ${R}, OH = ${d}<br><small>rayon HM de la section ?</small>`, why: `r² = ${R}² − ${d}² = ${R * R} − ${d * d} = ${r * r}, donc r = ${r}.`, choices: choix(r, [R - d, R + d, r + 1, r * r]) }; },
    () => { const R = pick([4, 7, 9]); return { q: `${mini(sphere({ R, d: 0 }))}R = ${R}, plan par le centre<br><small>rayon de la section ?</small>`, why: `Le plan passe par le centre : grand cercle de rayon ${R}.`, choices: choix(R, [0, 2 * R, R - 1, R * R]) }; },
    () => ({ q: 'Volume d’une boule<br><small>de rayon r ?</small>', why: 'V = 4/3 × π × r³.', choices: choix('4/3 π r³', ['4 π r²', '3/4 π r³', 'π r²']) }),
    () => { const d = pick([4, 6, 10, 12]); return { q: `${mini(boule({ d: String(d) }))}Diamètre ${d}<br><small>rayon ?</small>`, why: `Le rayon est la moitié du diamètre : ${d / 2}.`, choices: choix(d / 2, [d, 2 * d, d - 1]) }; },
    () => { const r = pick([2, 3, 4, 10]); return { q: `${r}³ = ?`, why: `${r} × ${r} × ${r} = ${fmt(r ** 3)}.`, choices: choix(fmt(r ** 3), [3 * r, r * r, r ** 3 + r]) }; },
    () => { const [r, V] = pick([[3, 36], [6, 288]]); return { q: `${mini(boule({ r: String(r) }))}Boule de rayon ${r}<br><small>volume exact ?</small>`, why: `4/3 × ${r ** 3} × π = ${V}π.`, choices: choix(V + 'π', [r ** 3 + 'π', 4 * r * r + 'π' === V + 'π' ? 12 * r + 'π' : 4 * r * r + 'π', 4 * r ** 3 + 'π', V / 4 + 'π']) }; },
    () => { const c = pick([3, 4, 5, 6, 10]); return { q: `${mini(cube({ a: 6, coupe: 'cote', lettres: false }))}Cube d’arête ${c} cm<br><small>aire de la section ?</small>`, why: `Un carré identique à la face : ${c} × ${c} = ${c * c} cm².`, choices: choix(`${c * c} cm²`, [`${4 * c} cm²`, `${c ** 3} cm²`, `${2 * c} cm²`]) }; }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesGens = QB;
  C.bullesTextes = {
    titre: 'Les bulles du geyser', intro: 'Une question s’affiche en haut. Vise avec le lance-cailloux la bulle qui porte la bonne réponse.',
    feu: '🌋 Ça bouillonne !', perdu: 'Le geyser s’est endormi !', fini: 'Le geyser se calme !'
  };

  MJ.Sol = { fmt, pi, v, K, fr, frH, cone, pyramide, pave, cube, cylindre, sphere, boule, cornet, dinos, figCone, figPyr, CONES, PYR, SPH, COUPES, NOM, rapport, rap, mesure, nombre, volPi, nature, mot, vraiFaux, BLEU, ROUGE, INK };
  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch16'] = C;
})(window.MJ);
