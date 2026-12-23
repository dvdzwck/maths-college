/* Contenu du chapitre 15 de 5e « Calculer des volumes » (univers « Le Labo de Litron »).
   Ce fichier contient :
   - MJ.Vol : unités de volume et de contenance, lecture des réponses tapées (3500 = 3 500 cm³ = 3500 cm3 = 3500 mL ; 90π = 90 pi),
     solides en perspective cavalière avec leurs cotes, vides ou remplis de liquide (pave, prisme, cylindre), pavé en petits cubes (cubes) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres passent par MJ.Aire (js/content/5e-ch08-aires.js) et les mots par MJ.Dec.mot (js/content/6e-ch08-decimaux.js), chargés avant.
   Source : la leçon de David « [cours]Calculer des volumes.tex », ses exercices et ses questions flash (Drive, 5e, chapitre 15). */
(function (MJ) {
  const { pick, shuffle } = MJ.U;
  const { fmt, pi, v, egal, arr } = MJ.Aire;

  /* ================= Unités ================= */
  /* Valeur de chaque unité en cm³ */
  const EN_CM3 = { 'm³': 1e6, 'dm³': 1000, 'cm³': 1, 'mm³': .001, hL: 1e5, daL: 1e4, L: 1000, dL: 100, cL: 10, mL: 1 };
  const convertir = (x, de, vers) => arr(x * EN_CM3[de] / EN_CM3[vers], 9);
  /* « 3 500 cm³ », avec une espace insécable */
  const m = (x, u) => `${fmt(x)}\u00a0${u}`;

  /* ================= Lecture des réponses tapées ================= */
  const CONT = { hl: 'hL', dal: 'daL', dl: 'dL', cl: 'cL', ml: 'mL', l: 'L', litre: 'L', litres: 'L' };
  /* lire(« 3 500 cm3 ») → { v: 3500, u: 'cm³', genre: 'V' } ; lire(« 12 cm² ») → { v: 12, u: 'cm²', genre: 'A' } ; lire(« 90 pi ») → { k: 90, pi: true … } */
  function lire(s) {
    let t = String(s == null ? '' : s).toLowerCase().normalize('NFC').replace(/[\s\u00a0\u202f]+/g, '');
    let u = null, genre = null, r;
    if ((r = t.match(/(dam|dm|cm|mm|m)(³|\^?3|cubes?)$/))) { u = r[1] + '³'; genre = 'V'; }
    else if ((r = t.match(/(dam|dm|cm|mm|m)(²|\^?2|carrés?)$/))) { u = r[1] + '²'; genre = 'A'; }
    else if ((r = t.match(/(hl|dal|dl|cl|ml|litres?|l)$/))) { u = CONT[r[1]]; genre = 'V'; }
    else if ((r = t.match(/(dam|dm|cm|mm|m)$/))) { u = r[1]; genre = 'L'; }
    if (r) t = t.slice(0, r.index);
    const n = MJ.Aire.lire(t);
    return n && { v: n.v, k: n.k, pi: n.pi, u, genre };
  }
  const GENRE = {
    V: 'Attention à l’unité : un volume s’exprime en cm³, dm³, m³… ou en L, mL.',
    A: 'Attention à l’unité : une aire s’exprime en cm², m²…',
    L: 'Attention à l’unité : une longueur s’exprime en cm, m…'
  };
  const msgDe = (msgs, x) => { const k = Object.keys(msgs).find(q => egal(x, Number(q))); return k ? msgs[k] : ''; };
  const memeUnite = (a, b) => a === b || (EN_CM3[a] && EN_CM3[a] === EN_CM3[b]);   // cm³ et mL, dm³ et L
  /* Trou « mesure » : x dans l'unité u, écrite après le trou. L'élève peut répéter l'unité.
     genre : 'V' (volume), 'A' (aire) ou 'L' (longueur) ; msgs : { valeur fausse: conseil } */
  const mesure = genre => (x, u, msgs = {}) => ({
    rep: fmt(x),
    check: s => {
      const r = lire(s);
      if (!r) return { ok: false, msg: 'Écris un nombre.' };
      if (r.pi) return { ok: false, msg: 'Ici, on attend un nombre sans π.' };
      if (r.genre && r.genre !== genre) return { ok: false, msg: GENRE[genre] };
      if (r.u && !memeUnite(r.u, u)) return { ok: false, msg: u ? `On demande la réponse en ${u}.` : 'Écris seulement un nombre, sans unité.' };
      return egal(r.v, x) ? { ok: true } : { ok: false, msg: msgDe(msgs, r.v) };
    }
  });
  const vol = mesure('V'), aire = mesure('A'), long = mesure('L');
  /* Volume exact k × π, dans l'unité u : 90π = 90 pi = π × 90 = 90π cm³ */
  const volPi = (k, u, msgs = {}) => ({
    rep: pi(k),
    check: s => {
      const r = lire(s);
      if (!r) return { ok: false, msg: `Écris la valeur exacte avec π, par exemple 10π.` };
      if (r.genre && r.genre !== 'V') return { ok: false, msg: GENRE.V };
      if (r.u && !memeUnite(r.u, u)) return { ok: false, msg: u ? `On demande la réponse en ${u}.` : 'Écris seulement un nombre, sans unité.' };
      if (!r.pi) return { ok: false, msg: egal(r.v, k) ? 'Il manque π dans ta réponse.' : 'On demande la valeur exacte : garde π dans ta réponse.' };
      return egal(r.k, k) ? { ok: true } : { ok: false, msg: msgDe(msgs, r.k) };
    }
  });
  /* Valeur approchée de k × π, à l'unité près : k × 3,14 ou l'arrondi de k × π */
  const volApprox = (k, u) => ({
    rep: fmt(Math.round(k * Math.PI)),
    check: s => {
      const r = lire(s);
      if (!r) return { ok: false, msg: 'Écris un nombre.' };
      if (r.genre && r.genre !== 'V') return { ok: false, msg: GENRE.V };
      if (r.u && !memeUnite(r.u, u)) return { ok: false, msg: u ? `On demande la réponse en ${u}.` : 'Écris seulement un nombre, sans unité.' };
      if (r.pi) return { ok: false, msg: 'Ici, on attend une valeur approchée, sans π.' };
      return Math.min(Math.abs(r.v - k * Math.PI), Math.abs(r.v - k * 3.14)) <= .5 + 1e-9 ? { ok: true } : { ok: false, msg: egal(r.v, k) ? 'Il reste à multiplier par π ≈ 3,14.' : '' };
    }
  });

  /* ================= Figures =================
     Perspective cavalière. Bleu : les longueurs ; rouge : ce qu'on cherche (« ? ») et la base du prisme ; pointillés : arêtes cachées.
     Les proportions sont limitées pour que toutes les cotes restent lisibles. */
  const INK = '#123441', BLEU = '#0b5cad', ROUGE = '#c2321f', GRIS = '#7d95a0', VERRE = '#eefaff', EAU = '#3fc1e0', EAU2 = '#8fe3f3';
  const n1 = x => String(Math.round(x * 10) / 10);
  const P = pts => pts.map(p => `${n1(p[0])} ${n1(p[1])}`).join(' L');
  const poly = (pts, plein, c = 'none', w = 2.6, o = 1) => `<path d="M${P(pts)} Z" fill="${plein}" fill-opacity="${o}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const trait = (a, b, c = INK, w = 2.6) => `<path d="M${P([a, b])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const cache = (a, b) => `<path d="M${P([a, b])}" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
  const enSvg = t => String(t).replace(/<span class="fe-var">(.*?)<\/span>/g, '<tspan class="lv-var-svg">$1</tspan>');
  const nu = t => String(t).replace(/<[^>]+>/g, '');
  const coul = (t, c = BLEU) => (nu(t).includes('?') ? ROUGE : c);
  const texte = (x, y, t, c = BLEU, a = 'middle', fs = 17) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" class="lv-cote" font-size="${fs}" fill="${coul(t, c)}">${enSvg(t)}</text>`;
  const larg = (t, fs) => nu(t || '').length * fs * .56 + 10;
  const svg = (x0, y0, x1, y1, corps, aria, classe = '') => `<svg class="lv-fig ${classe}" viewBox="${n1(x0)} ${n1(y0)} ${n1(x1 - x0)} ${n1(y1 - y0)}" style="--w:${Math.round(x1 - x0)}px" role="img" aria-label="${aria}">${corps}</svg>`;
  const borne = (x, a, b) => Math.max(a, Math.min(b, x));
  const AX = .5, AY = .36;   // une arête fuyante de longueur 1 se dessine (0,5 ; 0,36)
  const dire = (nom, lab) => { const l = Object.values(lab).map(nu).filter(Boolean); return nom + (l.length ? ` : ${l.join(', ')}` : ''); };

  /* Pavé droit. o : { L, l, h, lab: { L, l, h }, eau: 0 à 1 (hauteur du liquide), px, py, fs, classe } */
  function pave(o) {
    const lab = o.lab || {}, fs = o.fs || 17, max = Math.max(o.L, o.l, o.h);
    const [a, b, c] = [o.L, o.l, o.h].map(x => Math.max(x, max * .24));
    const e = Math.min((o.px || 200) / (a + AX * b), (o.py || 150) / (c + AY * b));
    const p = (x, y, z) => [(x + AX * z) * e, -(y + AY * z) * e];
    const boite = h => [p(0, 0, 0), p(a, 0, 0), p(a, 0, b), p(0, 0, b), p(0, h, 0), p(a, h, 0), p(a, h, b), p(0, h, b)];
    const [A, B, C, D, E, F, G, H] = boite(c);
    let s = poly([A, B, C, G, H, E], VERRE);
    if (o.eau > 0) { const w = boite(c * Math.min(1, o.eau)); s += poly([w[0], w[1], w[5], w[4]], EAU) + poly([w[1], w[2], w[6], w[5]], '#2aa5c6') + poly([w[4], w[5], w[6], w[7]], EAU2); }
    s += cache(A, D) + cache(D, C) + cache(D, H);
    s += [[A, B], [B, F], [F, E], [E, A], [B, C], [C, G], [G, F], [E, H], [H, G]].map(x => trait(...x)).join('');
    if (lab.L) s += texte((A[0] + B[0]) / 2, fs + 3, lab.L, BLEU, 'middle', fs);
    if (lab.l) s += texte((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2 + fs * .8, lab.l, BLEU, 'start', fs);
    if (lab.h) s += texte(-8, E[1] / 2 + fs * .35, lab.h, BLEU, 'end', fs);
    const g = lab.h ? 8 + larg(lab.h, fs) : 4, d = Math.max(C[0] + 4, lab.l ? (B[0] + C[0]) / 2 + 8 + larg(lab.l, fs) : 0);
    return svg(-g, G[1] - 6, d, lab.L || lab.l ? fs + 9 : 4, s, dire('Pavé droit', lab), o.classe);
  }
  const cube = (c, t, o = {}) => pave({ L: 1, l: 1, h: 1, px: 130, py: 130, lab: t ? { L: t } : {}, ...o });

  /* Bases de prisme : sommets dans le sens direct (y vers le haut), traits en plus et cotes. d : dimensions et textes */
  const BASES = {
    trirect: d => ({ pts: [[0, 0], [d.a, 0], [0, d.b]], droit: [[0, 0, 1]], cotes: [[d.a / 2, 0, 'bas', d.ta], [0, d.b / 2, 'gauche', d.tb]], nom: 'triangle rectangle' }),
    tri: d => ({ pts: [[0, 0], [d.b, 0], [d.b * .35, d.h]], haut: [d.b * .35, d.h, d.th], cotes: [[d.b / 2, 0, 'bas', d.tb]], nom: 'triangle' }),
    para: d => ({ pts: [[0, 0], [d.b, 0], [d.b * 1.28, d.h], [d.b * .28, d.h]], haut: [d.b * .28, d.h, d.th], cotes: [[d.b / 2, 0, 'bas', d.tb]], nom: 'parallélogramme' }),
    rect: d => ({ pts: [[0, 0], [d.a, 0], [d.a, d.b], [0, d.b]], droit: [[0, 0, 1]], cotes: [[d.a / 2, 0, 'bas', d.ta], [0, d.b / 2, 'gauche', d.tb]], nom: 'rectangle' }),
    aire: d => ({ pts: d.forme === 'elle' ? [[0, 0], [9, 0], [9, 3.4], [4.2, 3.4], [4.2, 7], [0, 7]] : [[1.4, 0], [6.6, 0], [8.4, 4], [4, 7], [0, 4]], centre: d.forme === 'elle' ? [2.1, 1.6] : [4.1, 2.9], dedans: d.t, cotes: [], nom: 'polygone' })
  };
  /* Prisme droit posé sur une face, sa base devant. o : { base: nom de BASES, d: dimensions, H, lab: texte de la hauteur du prisme, prof: 0 à 1 (extrusion), px, fs, classe } */
  function prisme(o) {
    const B = BASES[o.base](o.d), fs = o.fs || 17, W = Math.max(...B.pts.map(p => p[0])), T = Math.max(...B.pts.map(p => p[1]));
    const e = Math.min((o.px || 130) / W, (o.py || 100) / T), ey = Math.max(e, 52 / T), ex = Math.max(e, 60 / W);
    const q = borne(o.H * e, 46, 110) * (o.prof == null ? 1 : o.prof), dx = q * .82, dy = -q * .5;
    const A = B.pts.map(p => [p[0] * ex, -p[1] * ey]), Z = A.map(p => [p[0] + dx, p[1] + dy]), n = A.length;
    /* une face latérale est visible quand sa normale sortante va dans le sens de la fuite (repère SVG : y vers le bas, sommets en sens direct) */
    const vis = A.map((p, i) => { const r = A[(i + 1) % n]; return -(r[1] - p[1]) * dx + (r[0] - p[0]) * dy > 1e-6; });
    let s = '';
    if (q > 1) {
      A.forEach((p, i) => { const j = (i + 1) % n; if (vis[i]) s += poly([p, A[j], Z[j], Z[i]], VERRE); });
      s += poly(A, '#ffdcd2');
      A.forEach((p, i) => { const j = (i + 1) % n; if (!vis[i]) s += cache(Z[i], Z[j]); if (!vis[i] && !vis[(i + n - 1) % n]) s += cache(p, Z[i]); });
      A.forEach((p, i) => { const j = (i + 1) % n; if (vis[i]) s += trait(Z[i], Z[j]); if (vis[i] || vis[(i + n - 1) % n]) s += trait(p, Z[i]); });
    } else s += poly(A, '#ffdcd2');
    s += poly(A, 'none', ROUGE, 3);
    (B.droit || []).forEach(() => { s += `<path d="M11 0 V-11 H0" fill="none" stroke="${INK}" stroke-width="1.8"/>`; });
    if (B.haut) {
      const hx = B.haut[0] * ex, hy = -B.haut[1] * ey;
      s += `<path d="M${n1(hx)} ${n1(hy)} V0" stroke="${BLEU}" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M${n1(hx + 9)} 0 v-9 h-9" fill="none" stroke="${BLEU}" stroke-width="1.6"/>` + (B.haut[2] ? texte(hx + 6, hy * .42 + fs * .3, B.haut[2], BLEU, 'start', fs) : '');
    }
    let g = 4, bas = 6;
    B.cotes.forEach(([x, y, ou, t]) => {
      if (!t) return;
      if (ou === 'bas') { s += texte(x * ex, fs + 4, t, BLEU, 'middle', fs); bas = fs + 10; }
      else { s += texte(-8, -y * ey + fs * .35, t, BLEU, 'end', fs); g = Math.max(g, 8 + larg(t, fs)); }
    });
    if (B.dedans) s += texte(B.centre[0] * ex, -B.centre[1] * ey + fs * .3, B.dedans, ROUGE, 'middle', fs);
    let d = Math.max(...A.map(p => p[0]), ...Z.map(p => p[0])) + 6;
    if (o.lab && q > 1) {   // hauteur du prisme : le long de l'arête la plus à droite du bas
      const i = A.reduce((b, p, k) => (p[0] - p[1] * -.2 > A[b][0] - A[b][1] * -.2 && p[1] > -2 ? k : b), 1), r = A[i];
      const x = r[0] + dx / 2 + 8, y = r[1] + dy / 2 + fs;
      s += texte(x, y, o.lab, BLEU, 'start', fs); d = Math.max(d, x + larg(o.lab, fs)); bas = Math.max(bas, y + 8);
    }
    return svg(-g, Math.min(...Z.map(p => p[1])) - 6, d, bas, s, `Prisme droit dont la base est un ${B.nom}${o.lab ? `, hauteur du prisme ${nu(o.lab)}` : ''}`, o.classe);
  }

  /* Cylindre. o : { r, h, lab: { r, d, h, aire }, eau, px, py, fs, classe } (r, d : trait sur la base du dessus ; aire : aire de la base) */
  function cylindre(o) {
    const lab = o.lab || {}, fs = o.fs || 17, e = Math.min((o.px || 130) / (2 * o.r), (o.py || 140) / o.h);
    const r = borne(o.r * e, 34, 80), h = borne(o.h * e, 34, 150), ry = r * .27;
    const corps = (y, c, dessus) => `<path d="M${n1(-r)} ${n1(-y)} V0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 V${n1(-y)} Z" fill="${c}"/><ellipse cx="0" cy="${n1(-y)}" rx="${n1(r)}" ry="${n1(ry)}" fill="${dessus}"/>`;
    let s = corps(h, VERRE, '#fff');
    if (o.eau > 0) s += corps(h * Math.min(1, o.eau), EAU, EAU2);
    s += `<path d="M${n1(-r)} 0 A${n1(r)} ${n1(ry)} 0 0 1 ${n1(r)} 0" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 5"/><path d="M${n1(-r)} ${n1(-h)} V0 A${n1(r)} ${n1(ry)} 0 0 0 ${n1(r)} 0 V${n1(-h)}" fill="none" stroke="${INK}" stroke-width="2.6"/><ellipse cx="0" cy="${n1(-h)}" rx="${n1(r)}" ry="${n1(ry)}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
    const haut = lab.r || lab.d || lab.aire;
    if (lab.r) s += trait([0, -h], [r, -h], coul(lab.r)) + `<circle cx="0" cy="${n1(-h)}" r="3.4" fill="${INK}"/>`;
    if (lab.d) s += trait([-r, -h], [r, -h], coul(lab.d));
    if (lab.r || lab.d) s += texte(lab.r ? r / 2 : 0, -h - ry - 7, lab.r || lab.d, BLEU, 'middle', fs);
    if (lab.aire) s += texte(0, -h - ry - 7, lab.aire, ROUGE, 'middle', fs);
    let d = r + 6;
    if (lab.h) { const x = r + 14, c = coul(lab.h); s += trait([x, -h], [x, 0], c, 2) + trait([x - 5, -h], [x + 5, -h], c, 2) + trait([x - 5, 0], [x + 5, 0], c, 2) + texte(x + 8, -h / 2 + fs * .35, lab.h, BLEU, 'start', fs); d = x + 8 + larg(lab.h, fs); }
    const demi = haut ? larg(haut, fs) / 2 : 0, xg = Math.max(r + 6, lab.r ? demi - r / 2 : demi);
    return svg(-xg, -h - ry - (haut ? fs + 10 : 6), Math.max(d, (lab.r ? r / 2 : 0) + demi), ry + 6, s, dire('Cylindre', lab), o.classe);
  }

  /* Pavé formé de petits cubes de 1 cm³ : L cubes de long, l de large, h couches (une couche sur deux est plus foncée) */
  function cubes(L, l, h, o = {}) {
    const e = o.e || 24, p = (x, y, z) => [(x + AX * z) * e, -(y + AY * z) * e];
    let s = '';
    for (let y = 0; y < h; y++) {
      const [c1, c2] = y % 2 ? ['#58cbe6', '#2f9fbe'] : ['#a9ecf7', '#6cc9de'];
      for (let x = 0; x < L; x++) s += poly([p(x, y, 0), p(x + 1, y, 0), p(x + 1, y + 1, 0), p(x, y + 1, 0)], c1, INK, 1.6);
      for (let z = 0; z < l; z++) s += poly([p(L, y, z), p(L, y, z + 1), p(L, y + 1, z + 1), p(L, y + 1, z)], c2, INK, 1.6);
    }
    for (let z = 0; z < l; z++) for (let x = 0; x < L; x++) s += poly([p(x, h, z), p(x + 1, h, z), p(x + 1, h, z + 1), p(x, h, z + 1)], '#e3fbff', INK, 1.6);
    const G = o.cadre ? p(o.cadre, o.cadre, o.cadre) : p(L, h, l);
    return svg(-4, G[1] - 4, G[0] + 4, 4, s, `Pavé de petits cubes : ${L} de long, ${l} de large, ${h} couche${h > 1 ? 's' : ''}`, o.classe);
  }

  /* ================= Solides aux calculs simples (dimensions en cm) ================= */
  const PAVES = [[3, 2, 2], [4, 3, 2], [5, 3, 2], [4, 3, 3], [5, 4, 2], [5, 4, 3], [8, 5, 2], [6, 5, 3], [10, 5, 2], [6, 5, 4], [7, 5, 4], [10, 5, 3], [10, 5, 4], [10, 6, 5], [10, 10, 3], [10, 7, 2], [10, 9, 2]]
    .map(([L, l, h]) => ({ L, l, h, V: L * l * h }));
  const labPave = (p, u = ' cm') => ({ L: p.L + u, l: p.l + u, h: p.h + u });
  /* Prismes : aire de base A, hauteur H */
  const PRISMES = [
    ...[[3, 4, 10], [4, 5, 6], [6, 5, 10], [8, 5, 3], [6, 4, 5], [10, 6, 4], [8, 3, 10]].map(([a, b, H]) => ({ base: 'trirect', d: { a, b, ta: a + ' cm', tb: b + ' cm' }, H, A: a * b / 2, calc: `${a} × ${b} ÷ 2`, deux: a * b })),
    ...[[6, 5, 4], [10, 4, 5], [8, 6, 10], [5, 4, 9], [10, 7, 2]].map(([b, h, H]) => ({ base: 'tri', d: { b, h, tb: b + ' cm', th: h + ' cm' }, H, A: b * h / 2, calc: `${b} × ${h} ÷ 2`, deux: b * h })),
    ...[[6, 5, 3], [7, 3, 10], [8, 5, 5], [9, 4, 10]].map(([b, h, H]) => ({ base: 'para', d: { b, h, tb: b + ' cm', th: h + ' cm' }, H, A: b * h, calc: `${b} × ${h}` }))
  ].map(q => ({ ...q, V: q.A * q.H }));
  const figPrisme = (q, o = {}) => prisme({ base: q.base, d: q.d, H: q.H, lab: q.H + ' cm', ...o });

  MJ.Vol = { EN_CM3, convertir, m, lire, vol, aire, long, volPi, volApprox, pave, cube, prisme, cylindre, cubes, PAVES, PRISMES, labPave, figPrisme, fmt, pi, v };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : plus petit, égal ou plus grand que 1 L ---------- */
  C.triCategories = [
    { id: 'moins', label: 'Moins de 1 L', hint: 'moins de 1 dm³' },
    { id: 'un', label: '1 L pile', hint: '1 dm³ = 1 000 cm³' },
    { id: 'plus', label: 'Plus de 1 L', hint: 'plus de 1 dm³' }
  ];
  const TRI = {
    moins: [[500, 'cm³'], [75, 'cL'], [.8, 'dm³'], [330, 'mL'], [100, 'cm³'], [10000, 'mm³'], [50, 'cL'], [900, 'mL'], { L: 10, l: 10, h: 5 }, { L: 10, l: 5, h: 4 }],
    un: [[1, 'dm³'], [1000, 'cm³'], [1000, 'mL'], [100, 'cL'], [.001, 'm³'], [1000000, 'mm³'], { L: 10, l: 10, h: 10 }, { L: 20, l: 10, h: 5 }],
    plus: [[1, 'm³'], [1200, 'cm³'], [150, 'cL'], [2, 'dm³'], [.5, 'm³'], [1500, 'mL'], [3000, 'cm³'], { L: 20, l: 10, h: 10 }, { L: 30, l: 10, h: 5 }]
  };
  C.triItems = function (count = 12) {
    return shuffle(Object.entries(TRI).flatMap(([cat, l]) => {
      const solides = shuffle(l.filter(x => !Array.isArray(x))).slice(0, 1), mesures = shuffle(l.filter(Array.isArray)).slice(0, count / 3 - 1);
      return [...solides, ...mesures].map(x => {
        if (Array.isArray(x)) {
          const [n, u] = x, L = convertir(n, u, 'L');
          return { cat, html: `<span class="lv-piece">${m(n, u)}</span>`, why: u === 'dm³' ? `${m(n, u)} = ${m(n, 'L')}.` : `${m(n, u)} = ${m(L, 'L')}.` };
        }
        const V = x.L * x.l * x.h;
        return { cat, html: pave({ ...x, lab: { L: String(x.L), l: String(x.l), h: String(x.h) }, fs: 30, classe: 'lv-fig-tri' }) + '<small class="lv-encm">en cm</small>', why: `${x.L} × ${x.l} × ${x.h} = ${m(V, 'cm³')} = ${m(V / 1000, 'L')}.` };
      });
    }));
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Flacons rangés !', parfait: 'Aucune erreur : Litron est épaté !', reste: 'Étiquettes', unite: 'étiquette',
    consigne: 'Compare chaque volume à 1 litre, puis glisse-le sur la bonne étagère.', choisir: 'Choisis maintenant une étagère.', rate: 'Pas cette étagère !', nomCible: 'Étagère'
  };

  /* ---------- Dominos : un même volume, plusieurs écritures ---------- */
  const parVolume = {};
  PAVES.forEach(p => { (parVolume[p.V] = parVolume[p.V] || []).push(p); });
  const VOLS = Object.keys(parVolume).map(Number);
  function ecrituresDom(V) {
    const p = pick(parVolume[V]), h = pick([2, 5, 10].filter(k => V % k === 0));
    const w = [
      { html: `<span class="lv-dom-calc">${p.L} × ${p.l} × ${p.h}</span>` },
      { html: `<span class="lv-dom">${m(V, 'cm³')}</span>` },
      { html: `<span class="lv-dom">${m(V, 'mL')}</span>` },
      { html: `<span class="lv-dom-t">prisme<br>base ${V / h} cm²<br>hauteur ${h} cm</span>` }
    ];
    if (V >= 100) w.push({ html: `<span class="lv-dom">${m(V / 1000, 'L')}</span>` });
    return [{ html: pave({ ...p, lab: { L: String(p.L), l: String(p.l), h: String(p.h) }, fs: 36, classe: 'lv-fig-dom' }), pic: true }, ...shuffle(w)];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle(VOLS).slice(0, nb + 2 + intrus), chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(k)[1], d: ecrituresDom(cible)[0], vg: k, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Calcule le volume du dernier pavé (longueurs en cm), puis accroche le domino dont la moitié gauche donne le même volume.',
    faux: 'Ces deux moitiés n’ont pas le même volume. Rappel : 1 cm³ = 1 mL et 1 L = 1 000 cm³.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="lv-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const conv = (x, de, vers, faux) => { const r = convertir(x, de, vers); return { q: `${m(x, de)} = ? ${vers}`, why: `${m(x, de)} = ${m(r, vers)}.`, choices: choix(fmt(r), (faux || [r * 10, r / 10, r * 100, r / 100]).map(fmt)) }; };
  const cm3 = x => m(x, 'cm³');
  const QB = [
    () => conv(pick([1, 2, 5, 3.2, 4.5]), 'dm³', 'cm³'),
    () => conv(pick([1, 2, 3, 6]), 'm³', 'L'),
    () => conv(pick([1, 3, 7]), 'L', 'dm³', [10, 100, 1000]),
    () => conv(pick([25, 33, 50, 75]), 'cL', 'cm³'),
    () => conv(pick([500, 250, 750]), 'mL', 'L'),
    () => conv(pick([2000, 6000, 8000]), 'cm³', 'dm³'),
    () => conv(pick([15, 40, 330]), 'cm³', 'mL', [1, 150, 400, 3.3]),
    () => { const c = pick([2, 3, 4, 5, 10]); return { q: `Volume d’un cube<br><small>d’arête ${c} cm ?</small>`, why: `${c} × ${c} × ${c} = ${cm3(c ** 3)}.`, choices: choix(cm3(c ** 3), [cm3(3 * c), cm3(c * c), cm3(12 * c), cm3(c ** 3 + c)]) }; },
    ...[0, 1].map(() => () => { const p = pick(PAVES); return { q: `Volume d’un pavé<br><small>${p.L} cm, ${p.l} cm et ${p.h} cm ?</small>`, why: `${p.L} × ${p.l} × ${p.h} = ${cm3(p.V)}.`, choices: choix(cm3(p.V), [cm3(p.L + p.l + p.h), cm3(p.L * p.l), cm3(p.V * 2), cm3(p.V + p.L)]) }; }),
    () => ({ q: 'Cube de 10 cm d’arête :<br><small>il contient…</small>', why: '10 × 10 × 10 = 1 000 cm³ = 1 dm³ = 1 L.', choices: choix(m(1, 'L'), [m(10, 'L'), m(100, 'L'), m(30, 'cL')]) }),
    () => { const [A, h] = pick([[12, 5], [35, 2], [20, 6], [15, 4], [8, 10]]); return { q: `Prisme droit : base ${A} cm²<br><small>hauteur ${h} cm. Volume ?</small>`, why: `${A} × ${h} = ${cm3(A * h)}.`, choices: choix(cm3(A * h), [cm3(A * h / 2), cm3(A + h), cm3(A * h * 2)]) }; },
    () => { const q = pick(PRISMES.filter(z => z.base === 'trirect')); return { q: `Base : triangle rectangle<br><small>${q.d.ta} et ${q.d.tb}. Aire de la base ?</small>`, why: `${q.calc} = ${q.A} cm².`, choices: choix(m(q.A, 'cm²'), [m(q.deux, 'cm²'), m(q.d.a + q.d.b, 'cm²'), m(2 * q.deux, 'cm²')]) }; },
    () => { const [A, h] = pick([[20, 5], [10, 7], [12, 4], [25, 4], [30, 3]]); return { q: `Volume ${cm3(A * h)}, base ${A} cm²<br><small>hauteur ?</small>`, why: `${A * h} ÷ ${A} = ${h} cm.`, choices: choix(m(h, 'cm'), [m(h + 1, 'cm'), m(h * 10, 'cm'), m(h * 2, 'cm'), m(A, 'cm')]) }; },
    () => ({ q: 'Volume d’un cylindre ?', why: 'Aire du disque de base × hauteur : π × r × r × h.', choices: choix('π × r × r × h', ['2 × π × r × h', 'π × r × h', 'π × d × h']) }),
    ...[0, 1].map(() => () => { const [r, h] = pick([[1, 10], [2, 5], [3, 10], [2, 10], [5, 2], [10, 3], [4, 10], [5, 4]]), k = r * r * h; return { q: `Cylindre : rayon ${r} cm<br><small>hauteur ${h} cm. Volume exact ?</small>`, why: `π × ${r} × ${r} × ${h} = ${pi(k)} cm³.`, choices: choix(`${pi(k)} cm³`, [2 * r * h, r * h, 4 * k, k + r].map(x => `${pi(x)} cm³`)) }; }),
    () => ({ q: 'On double la hauteur<br><small>d’un cylindre : volume × ?</small>', why: 'La base ne change pas : le volume est multiplié par 2.', choices: choix('2', ['4', '8', '6']) }),
    () => ({ q: 'On double toutes les arêtes<br><small>d’un cube : volume × ?</small>', why: '2 × 2 × 2 = 8 : le volume est multiplié par 8.', choices: choix('8', ['2', '4', '6']) }),
    () => ({ q: 'Combien de cubes de 1 cm<br><small>dans un cube de 1 dm ?</small>', why: '10 × 10 × 10 = 1 000.', choices: choix(fmt(1000), ['10', '100', '30']) }),
    () => { const [t, bon] = pick([['Une goutte d’eau', 'mm³'], ['Une piscine', 'm³'], ['Un dé à jouer', 'cm³']]); return { q: `${t} :<br><small>quelle unité ?</small>`, why: `${t} : ${bon}.`, choices: choix(bon, ['mm³', 'm³', 'cm³', 'cm²'].filter(x => x !== bon)) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;
  C.bullesTextes = {
    titre: 'Les bulles du ballon', intro: 'Ça bouillonne ! Lis la question en haut et vise avec le compte-gouttes la bulle qui porte la bonne réponse.',
    feu: '🧪 Allumer le bec !', perdu: 'Le ballon a débordé !', fini: 'L’ébullition est terminée !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch15'] = C;
})(window.MJ);
