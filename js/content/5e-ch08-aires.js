/* Contenu du chapitre 8 de 5e « Calculer des longueurs et des aires » (univers « La Ferme des arpenteurs »).
   Ce fichier contient :
   - MJ.Aire : écriture des nombres (2 827,4), lecture des réponses tapées (31,4 ; 31.4 cm ; 10π ; 10 pi ; 350 dm² ; 2,4 ha),
     trous de cours (nombre, valeur exacte avec π, valeur approchée, formule) et figures en SVG
     (rectangle, carré, triangle, triangle rectangle, parallélogramme, disque, polygone, maison, figure en L) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les mots (vrai/faux, définitions) utilisent MJ.Dec.mot (js/content/6e-ch08-decimaux.js, chargé avant).
   Source : la leçon de David « [cours]Calculer des longueurs et des aires.tex » et ses questions flash
   (Drive, Mes cours de collège, 5e, chapitre 8). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre } = MJ.U;

  /* ================= Écriture ================= */
  const arr = (x, n = 6) => Math.round(x * 10 ** n) / 10 ** n;
  /* 2827.4 → « 2 827,4 » (espace insécable entre les milliers, seulement dans la partie entière) */
  const fmt = x => {
    const r = arr(x), neg = r < 0;
    let [e, d] = String(Math.abs(r)).split('.');
    e = e.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
    return (neg ? '−' : '') + e + (d ? ',' + d : '');
  };
  /* Valeur exacte k × π : « 10π », « π », « 2,5π » */
  const pi = k => (k === 1 ? 'π' : fmt(k) + 'π');
  /* Une lettre de formule, en italique (pour ne pas la confondre avec ×) */
  const v = l => `<span class="fe-var">${l}</span>`;

  /* ================= Lecture des réponses tapées ================= */
  const UNITE = /(km|hm|dam|dm|cm|mm|m)(²|2|\^2|carres?)?$|(hectares?|ha|ares?|a)$/;
  /* lire(« 350 dm² ») → { v: 350, genre: 'A' } ; lire(« 10π ») → { v: 31.41…, k: 10, pi: true } ; null si illisible */
  function lire(s) {
    let t = String(s == null ? '' : s).toLowerCase().normalize('NFC')
      .replace(/[\s\u00a0\u202f]+/g, '').replace(/[−–]/g, '-').replace(/pi/g, 'π');
    let genre = null;
    const m = t.match(UNITE);
    if (m && m.index > 0) {
      genre = m[3] || m[2] ? 'A' : 'L';
      t = t.slice(0, m.index);
    }
    if (!t) return null;
    if (t.includes('π')) {
      if ((t.match(/π/g) || []).length > 1) return null;
      const c = t.replace(/[×*x·]/g, '').replace('π', '');
      let k = 1;
      if (c) { const n = lireNombre(c); if (!n) return null; k = n.n / n.d; }
      return { v: k * Math.PI, k, pi: true, genre };
    }
    const n = lireNombre(t.replace(/[×*x]/g, '?'));
    if (!n) return null;
    return { v: n.n / n.d, pi: false, genre };
  }
  const egal = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
  const msgDe = (msgs, x) => { const k = Object.keys(msgs).find(k => egal(x, Number(k))); return k ? msgs[k] : ''; };
  const MSG_GENRE = {
    A: 'Attention à l’unité : une aire s’exprime en unités d’aire (cm², m², ha…).',
    L: 'Attention à l’unité : une longueur s’exprime en unités de longueur (cm, m…), pas en cm².'
  };

  /* Trou numérique : toute écriture du bon nombre (31,4 ; 31.4 ; 157/5 ; avec ou sans unité).
     o.genre ('L' ou 'A') : refuse une unité du mauvais genre (cm au lieu de cm²). msgs : { valeur fausse: conseil }. */
  const nb = (x, msgs = {}, o = {}) => ({
    rep: fmt(x),
    check: s => {
      const r = lire(s);
      if (!r) return { ok: false, msg: 'Écris un nombre.' };
      if (r.pi) return { ok: false, msg: 'Ici, on attend un nombre sans π.' };
      if (o.genre && r.genre && r.genre !== o.genre) return { ok: false, msg: MSG_GENRE[o.genre] };
      if (egal(r.v, x)) return { ok: true };
      return { ok: false, msg: msgDe(msgs, r.v) };
    }
  });
  /* Valeur exacte k π (10π, 10 pi, 10 × π, π × 10). msgs : { coefficient faux: conseil } */
  const exact = (k, msgs = {}, o = {}) => ({
    rep: pi(k),
    check: s => {
      const r = lire(s);
      if (!r) return { ok: false, msg: 'Écris la valeur exacte avec π, par exemple 10π.' };
      if (o.genre && r.genre && r.genre !== o.genre) return { ok: false, msg: MSG_GENRE[o.genre] };
      if (!r.pi) {
        if (Math.abs(r.v - k * Math.PI) < .2 * k || egal(r.v, k * 3.14)) return { ok: false, msg: 'C’est une valeur approchée : on demande la valeur exacte, écrite avec π.' };
        return { ok: false, msg: 'On demande la valeur exacte : écris-la avec π, par exemple ' + pi(k) + '.' };
      }
      if (egal(r.k, k)) return { ok: true };
      return { ok: false, msg: msgDe(msgs, r.k) };
    }
  });
  /* Valeur approchée de k π au dixième (prec = 1) : on accepte k × 3,14 et l'arrondi de k × π (et la valeur exacte). */
  const approx = (k, msgs = {}, o = {}) => {
    const prec = o.prec == null ? 1 : o.prec, tol = .5 * 10 ** -prec + 1e-9;
    const bon = arr(k * 3.14, 4);
    return {
      rep: fmt(Math.abs(bon - arr(bon, prec)) < 1e-9 ? bon : arr(k * Math.PI, prec)),
      check: s => {
        const r = lire(s);
        if (!r) return { ok: false, msg: 'Écris un nombre.' };
        if (o.genre && r.genre && r.genre !== o.genre) return { ok: false, msg: MSG_GENRE[o.genre] };
        if (r.pi) return egal(r.k, k) ? { ok: true } : { ok: false, msg: msgDe(msgs, r.k * 3.14) };
        if (Math.abs(r.v - bon) <= tol || Math.abs(r.v - k * Math.PI) <= tol) return { ok: true };
        return { ok: false, msg: msgDe(msgs, r.v) };
      }
    };
  };
  /* Formule : « b × h ÷ 2 » = « b*h/2 » = « (b × h) / 2 » = « bh/2 » */
  const normF = s => String(s || '').toLowerCase().replace(/\s+/g, '').replace(/[×*·x]/g, '').replace(/÷|:/g, '/').replace(/[()]/g, '').replace(/pi/g, 'π').replace(/ℓ/g, 'l');
  const formule = (oks, msgs = {}) => ({
    rep: oks[0],
    check: s => {
      const t = normF(s);
      if (oks.some(o => normF(o) === t)) return { ok: true };
      const k = Object.keys(msgs).find(m => normF(m) === t);
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Signe <, > ou = entre deux aires a et b (déjà converties dans la même unité) */
  const signe = (a, b, why = '') => {
    const bon = egal(a, b) ? '=' : a < b ? '<' : '>';
    const lireS = s => { const t = MJ.U.normTexte(s); return t === '<' || /inferieur|plus petit/.test(t) ? '<' : t === '>' || /superieur|plus grand/.test(t) ? '>' : t === '=' || /egal/.test(t) ? '=' : null; };
    return { rep: bon, check: s => { const x = lireS(s); if (!x) return { ok: false, msg: 'Réponds avec <, > ou =.' }; return x === bon ? { ok: true } : { ok: false, msg: why || 'Convertis d’abord les deux aires dans la même unité.' }; } };
  };

  /* ================= Figures (SVG) =================
     Les figures ne sont pas en vraie grandeur : les proportions sont gardées dans des limites raisonnables. */
  const INK = '#3d2b1f', HAUT = '#d6336c';
  const lim = (x, a, b) => (isNaN(x) ? (a + b) / 2 : Math.max(a, Math.min(b, x)));
  /* Polygone avec une étiquette par côté ('' : pas d'étiquette), placée à l'extérieur du côté */
  function poly(pts, labels, o = {}) {
    const fs = o.fs || 16, cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    let s = `<path d="M${pts.map(p => p.join(' ')).join(' L')} Z" fill="${o.fill || '#c9ec9f'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], t = labels[i];
      if (o.marques && o.marques[i]) {   // codage des côtés égaux
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / L * 6, ny = (q[0] - p[0]) / L * 6;
        s += `<path d="M${mx - nx} ${my - ny} L${mx + nx} ${my + ny}" stroke="${INK}" stroke-width="2.5"/>`;
      }
      if (!t) return;
      const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      let nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L;
      if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
      let x = mx + nx * 8, y = my + ny * 8, a = 'middle';
      if (Math.abs(nx) > .75) a = nx > 0 ? 'start' : 'end';
      else { y += ny > 0 ? fs * .85 : -2; }
      if (a !== 'middle') y += fs * .35;
      s += `<text x="${x}" y="${y}" text-anchor="${a}" class="fe-lab" font-size="${fs}">${t}</text>`;
    });
    return s;
  }
  const angleDroit = (x, y, dx, dy, c = INK) => `<path d="M${x + dx * 10} ${y} V${y + dy * 10} H${x}" fill="none" stroke="${c}" stroke-width="2"/>`;
  const hauteur = (x1, y1, x2, y2, lab, fs, cote = 1) =>
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${HAUT}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    (lab ? `<text x="${x1 + 6 * cote}" y="${(y1 + y2) / 2 + fs * .35}" text-anchor="${cote > 0 ? 'start' : 'end'}" class="fe-lab" font-size="${fs}" fill="${HAUT}">${lab}</text>` : '');
  const boite = (corps, x0, y0, x1, y1, o) => `<svg class="fe-fig ${o.classe || ''}" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" role="img" aria-label="${String(o.aria || 'Figure').replace(/<[^>]+>/g, '')}">${corps}</svg>`;
  /* Texte d'une étiquette : nombre + unité, ou lettre de formule (le <span> devient un <tspan> SVG) */
  const L_ = (x, u) => (x == null || x === '' ? '' : typeof x === 'string' ? x.replace(/<span class="fe-var">(.*?)<\/span>/g, '<tspan class="fe-var-svg">$1</tspan>') : `${fmt(x)}${u ? '\u00a0' + u : ''}`);

  /* fig({ type, … , u: 'cm', fs, classe }) — types :
     rect {L, l} · carre {c} · tri {b, h, cote?, t?} · trirect {a, b} · para {b, h, cote?} · disque {r} ou {d}
     · maison {L, l, t} · elle {L, H, a, b} (rectangle L×H privé d'un coin a×b) · polygone {cotes: [..]} (3 à 6 côtés) */
  function fig(o) {
    const u = o.u || '', fs = o.fs || 16, f = o.fill;
    let s = '', pts;
    switch (o.type) {
      case 'rect': case 'carre': {
        const L = o.type === 'carre' ? o.c : o.L, l = o.type === 'carre' ? o.c : o.l;
        const W = 150, H = o.type === 'carre' ? 110 : 150 * lim(l / L, .32, .75);
        const w = o.type === 'carre' ? 110 : W;
        pts = [[0, 0], [w, 0], [w, H], [0, H]];
        s = poly(pts, ['', o.type === 'carre' ? '' : L_(l, u), L_(L, u), ''], { fs, fill: f, marques: o.type === 'carre' ? [1, 1, 1, 1] : null }) + angleDroit(0, H, 1, -1);
        return boite(s, -20, -14, w + (o.type === 'carre' ? 20 : 70), H + fs + 14, { ...o, aria: o.type === 'carre' ? `Carré de côté ${L_(L, u)}` : `Rectangle de ${L_(L, u)} sur ${L_(l, u)}` });
      }
      case 'tri': {
        const W = 150, H = W * lim(o.h / o.b, .38, .8), t = o.t == null ? .3 : o.t, ax = t * W;
        pts = [[0, H], [W, H], [ax, 0]];
        s = poly(pts, ['', o.cote2 ? L_(o.cote2, u) : '', o.cote ? L_(o.cote, u) : ''], { fs, fill: f });
        // base « en bas »
        s += `<text x="${W / 2}" y="${H + fs + 6}" text-anchor="middle" class="fe-lab" font-size="${fs}">${L_(o.b, u)}</text>`;
        if (ax > W || ax < 0) s += `<path d="M${ax < 0 ? 0 : W} ${H} H${ax}" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>`;
        s += hauteur(ax, 0, ax, H, L_(o.h, u), fs, ax > W * .7 && ax <= W ? -1 : 1) + angleDroit(ax, H, ax > W * .5 ? -1 : 1, -1, HAUT);
        return boite(s, Math.min(0, ax) - 60, -14, Math.max(W, ax) + 66, H + fs + 14, { ...o, aria: `Triangle de base ${L_(o.b, u)} et de hauteur ${L_(o.h, u)}` });
      }
      case 'trirect': {
        const W = 140, H = W * lim(o.b / o.a, .4, .9);
        pts = [[0, H], [W, H], [0, 0]];
        s = poly(pts, [L_(o.a, u), o.hyp ? L_(o.hyp, u) : '', L_(o.b, u)], { fs, fill: f }) + angleDroit(0, H, 1, -1);
        return boite(s, -66, -14, W + 30, H + fs + 14, { ...o, aria: `Triangle rectangle de côtés ${L_(o.a, u)} et ${L_(o.b, u)}` });
      }
      case 'para': {
        const W = 130, H = W * lim(o.h / o.b, .38, .75), off = 42;
        pts = [[0, H], [W, H], [W + off, 0], [off, 0]];
        s = poly(pts, [L_(o.b, u), '', '', o.cote ? L_(o.cote, u) : ''], { fs, fill: f });
        s += hauteur(off, 0, off, H, L_(o.h, u), fs, 1) + angleDroit(off, H, 1, -1, HAUT);
        return boite(s, -62, -14, W + off + 16, H + fs + 14, { ...o, aria: `Parallélogramme de base ${L_(o.b, u)} et de hauteur ${L_(o.h, u)}` });
      }
      case 'disque': {
        const R = 56;
        s = `<circle cx="0" cy="0" r="${R}" fill="${f || '#ffd98a'}" stroke="${INK}" stroke-width="3"/><circle r="3" fill="${INK}"/>`;
        if (o.r != null) s += `<path d="M0 0 H${R}" stroke="${HAUT}" stroke-width="3"/><text x="${R / 2}" y="-8" text-anchor="middle" class="fe-lab" font-size="${fs}" fill="${HAUT}">${L_(o.r, u)}</text>`;
        else s += `<path d="M${-R} 0 H${R}" stroke="${HAUT}" stroke-width="3"/><text x="0" y="-8" text-anchor="middle" class="fe-lab" font-size="${fs}" fill="${HAUT}">${L_(o.d, u)}</text>`;
        if (o.demi) s = `<path d="M${-R} 0 A${R} ${R} 0 0 1 ${R} 0 Z" fill="${f || '#ffd98a'}" stroke="${INK}" stroke-width="3"/><circle r="3" fill="${INK}"/><path d="M0 0 H${R}" stroke="${HAUT}" stroke-width="3"/><text x="${R / 2}" y="${fs + 4}" text-anchor="middle" class="fe-lab" font-size="${fs}" fill="${HAUT}">${L_(o.r, u)}</text>`;
        return boite(s, -R - 8, -R - 8, R + 8, o.demi ? fs + 12 : R + 8, { ...o, aria: o.r != null ? `Disque de rayon ${L_(o.r, u)}` : `Disque de diamètre ${L_(o.d, u)}` });
      }
      case 'maison': {
        const W = 140, H = W * lim(o.l / o.L, .35, .7), T = W * lim(o.t / o.L, .2, .45);
        pts = [[0, T + H], [W, T + H], [W, T], [W / 2, 0], [0, T]];
        s = poly(pts, [L_(o.L, u), L_(o.l, u), '', '', ''], { fs, fill: f });
        s += `<path d="M0 ${T} H${W}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>` + hauteur(W / 2, 0, W / 2, T, L_(o.t, u), fs, 1);
        return boite(s, -16, -12, W + 70, T + H + fs + 14, { ...o, aria: 'Rectangle surmonté d’un triangle' });
      }
      case 'elle': {   // rectangle L × H auquel on a enlevé le coin en haut à droite (a × b)
        const W = 150, H = W * lim(o.H / o.L, .45, .8), a = W * o.a / o.L, b = H * o.b / o.H;
        pts = [[0, H], [W, H], [W, b], [W - a, b], [W - a, 0], [0, 0]];
        s = poly(pts, [L_(o.L, u), L_(o.H - o.b, u), L_(o.a, u), L_(o.b, u), L_(o.L - o.a, u), L_(o.H, u)], { fs: fs * .9, fill: f });
        return boite(s, -62, -24, W + 62, H + fs + 14, { ...o, aria: 'Figure en forme de L' });
      }
      case 'polygone': {
        const n = o.cotes.length;
        const formes = {
          3: [[0, 110], [160, 110], [55, 0]],
          4: [[0, 100], [150, 100], [170, 20], [40, 0]],
          5: [[0, 110], [150, 110], [150, 45], [75, 0], [0, 45]],
          6: [[0, 110], [160, 110], [160, 50], [90, 50], [90, 0], [0, 0]]
        };
        pts = formes[n];
        s = poly(pts, o.cotes.map(c => L_(c, typeof c === 'string' ? '' : u)), { fs, fill: f });
        return boite(s, -64, -26, 236, 136 + fs, { ...o, aria: `Polygone à ${n} côtés` });
      }
    }
    return '';
  }

  MJ.Aire = { arr, fmt, pi, v, lire, egal, nb, exact, approx, formule, signe, fig, normF };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="fe-bul">${t}</span>`;

  /* Une figure usuelle d'aire A (en cm²) : rectangle, carré, triangle, triangle rectangle ou parallélogramme */
  const diviseurs = n => { const d = []; for (let i = 2; i <= n / 2; i++) if (n % i === 0 && n / i <= 14 && i <= 14) d.push(i); return d; };
  function formesAire(A, o = {}) {
    const out = [];
    diviseurs(A).forEach(l => { const L = A / l; if (L > l) out.push({ fig: { type: 'rect', L, l }, calc: `${L} × ${l}`, why: `Rectangle : ${L} × ${l} = ${A} cm².` }); });
    const c = Math.sqrt(A); if (Number.isInteger(c)) out.push({ fig: { type: 'carre', c }, calc: `${c} × ${c}`, why: `Carré : ${c} × ${c} = ${A} cm².` });
    diviseurs(2 * A).forEach(h => {
      const bb = 2 * A / h;
      out.push({ fig: { type: 'tri', b: bb, h, t: pick([.25, .4, .65, 1.2]) }, calc: `${bb} × ${h} ÷ 2`, why: `Triangle : ${bb} × ${h} ÷ 2 = ${A} cm².` });
      if (bb >= h) out.push({ fig: { type: 'trirect', a: bb, b: h }, calc: `${bb} × ${h} ÷ 2`, why: `Triangle rectangle : ${bb} × ${h} ÷ 2 = ${A} cm².` });
    });
    diviseurs(A).forEach(h => { const bb = A / h; out.push({ fig: { type: 'para', b: bb, h, cote: o.sansCote ? null : h + rand(1, 2) }, calc: `${bb} × ${h}`, why: `Parallélogramme : ${bb} × ${h} = ${A} cm² (on prend la hauteur, pas le côté oblique).` }); });
    return out;
  }
  C.formesAire = formesAire;

  /* ---------- Glisser-déposer : chaque parcelle dans l'enclos de son aire ---------- */
  C.triCategories = [];
  C.triItems = function (count = 12) {
    const A3 = shuffle([12, 16, 18, 20, 24, 30, 36]).slice(0, 3).sort((a, b) => a - b);
    C.triCategories.length = 0;
    A3.forEach(A => C.triCategories.push({ id: String(A), label: `${A} cm²`, hint: 'aire de la parcelle' }));
    const items = [];
    A3.forEach(A => {
      const types = new Set();
      shuffle(formesAire(A)).forEach(F => {
        if (items.filter(i => i.cat === String(A)).length >= 4) return;
        if (types.has(F.fig.type) && types.size < 3) return;
        types.add(F.fig.type);
        items.push({ cat: String(A), html: fig({ ...F.fig, u: 'cm', fs: 26, classe: 'fe-fig-tri' }), why: F.why });
      });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Parcelles rangées !', parfait: 'Aucune erreur : un vrai géomètre !', reste: 'Parcelles', unite: 'parcelle',
    consigne: 'Calcule l’aire de chaque parcelle et glisse-la dans le bon enclos. Gare aux côtés obliques !', choisir: 'Choisis maintenant un enclos.', rate: 'Pas cet enclos !', nomCible: 'Enclos'
  };

  /* ---------- Dominos : une même aire, plusieurs écritures ---------- */
  function ecrituresDom(A) {
    const F = shuffle(formesAire(A, { sansCote: true })).sort((x, y) => (x.fig.type === 'tri') - (y.fig.type === 'tri'));   // pas de triangle obtus en figure : trop petit
    const w = [
      { html: fig({ ...F[0].fig, u: 'cm', fs: 36, classe: 'fe-fig-dom' }), pic: true },
      { html: `<span class="fe-dom-txt">${F[1 % F.length].calc}</span>` },
      { html: `<span class="fe-dom">${fmt(A)} cm²</span>` },
      { html: `<span class="fe-dom">${fmt(A * 100)} mm²</span>` },
      { html: `<span class="fe-dom">${fmt(A / 100)} dm²</span>` }
    ];
    return [w[0], ...shuffle(w.slice(1)).slice(0, 2)];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle([6, 8, 10, 12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48]).slice(0, nb + 2 + intrus);
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaine.map(ecrituresDom);
    const dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][1] : W[i][1 + (i % 2)], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(k)[1], d: ecrituresDom(cible)[0], vg: k, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche donne la même aire que la parcelle qui l’attend : calcul, aire en cm², en mm² ou en dm².',
    faux: 'Ces deux moitiés n’ont pas la même aire : refais le calcul (et attention aux unités : 1 cm² = 100 mm²).'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const cm = (x, u = 'cm') => b(`${fmt(x)} ${u}`);
  const QB = [
    () => { const c = pick([2.5, 3, 4, 5, 6, 7, 8, 9, 12]); return { q: `Périmètre d’un carré<br><small>de côté ${fmt(c)} cm ?</small>`, why: `P = 4 × ${fmt(c)} = ${fmt(4 * c)} cm.`, choices: choix(cm(4 * c), [cm(c * c, 'cm²'), cm(2 * c), cm(4 * c + 4)]) }; },
    () => { const [L, l] = pick([[6, 4], [7, 3], [8, 5], [9, 2], [10, 4], [5, 3]]); return { q: `Périmètre d’un rectangle<br><small>de ${L} m sur ${l} m ?</small>`, why: `P = 2 × (${L} + ${l}) = ${2 * (L + l)} m.`, choices: choix(cm(2 * (L + l), 'm'), [cm(L + l, 'm'), cm(L * l, 'm'), cm(2 * L + l, 'm')]) }; },
    () => { const c = pick([5, 6, 7, 8, 9, 10, 12]); return { q: `Carré de périmètre ${4 * c} cm :<br><small>son côté ?</small>`, why: `${4 * c} ÷ 4 = ${c} cm.`, choices: choix(cm(c), [cm(2 * c), cm(4 * c / 2), cm(c + 4)]) }; },
    () => { const d = pick([2, 3, 4, 5, 6, 10, 12]); return { q: `Longueur exacte d’un cercle<br><small>de diamètre ${d} cm ?</small>`, why: `P = π × d = ${pi(d)} cm.`, choices: choix(b(pi(d) + ' cm'), [b(pi(2 * d) + ' cm'), b(pi(d / 2) + ' cm'), b(pi(d * d) + ' cm')]) }; },
    () => { const r = pick([2, 3, 4, 5, 6, 10]); return { q: `Longueur exacte d’un cercle<br><small>de rayon ${r} m ?</small>`, why: `P = 2 × π × r = ${pi(2 * r)} m.`, choices: choix(b(pi(2 * r) + ' m'), [b(pi(r) + ' m'), b(pi(r * r) + ' m'), b(pi(4 * r) + ' m')]) }; },
    () => ({ q: 'π vaut environ…', why: 'π ≈ 3,14 (valeur approchée au centième).', choices: choix(b('3,14'), [b('3'), b('2,14'), b('31,4')]) }),
    () => { const [L, l] = pick([[7, 8], [6, 9], [5, 12], [4, 11], [9, 3]]); return { q: `Aire d’un rectangle<br><small>de ${L} cm sur ${l} cm ?</small>`, why: `A = ${L} × ${l} = ${L * l} cm².`, choices: choix(cm(L * l, 'cm²'), [cm(2 * (L + l), 'cm²'), cm(L * l, 'cm'), cm(L + l, 'cm²')]) }; },
    () => { const [bb, h] = pick([[10, 3], [8, 5], [6, 4], [12, 5], [7, 4], [9, 6]]); return { q: `Aire d’un triangle<br><small>base ${bb} cm, hauteur ${h} cm ?</small>`, why: `A = ${bb} × ${h} ÷ 2 = ${bb * h / 2} cm².`, choices: choix(cm(bb * h / 2, 'cm²'), [cm(bb * h, 'cm²'), cm(bb + h, 'cm²'), cm(bb * h / 4, 'cm²')]) }; },
    () => { const [bb, h] = pick([[5, 4], [7, 3], [6, 5], [8, 2], [9, 4]]); return { q: `Aire d’un parallélogramme<br><small>base ${bb} cm, hauteur ${h} cm ?</small>`, why: `A = ${bb} × ${h} = ${bb * h} cm².`, choices: choix(cm(bb * h, 'cm²'), [cm(bb * h / 2, 'cm²'), cm(2 * (bb + h), 'cm²'), cm(bb + h, 'cm²')]) }; },
    () => { const r = pick([2, 3, 4, 5, 6, 10]); return { q: `Aire exacte d’un disque<br><small>de rayon ${r} cm ?</small>`, why: `A = π × r × r = ${pi(r * r)} cm².`, choices: choix(b(pi(r * r) + ' cm²'), [b(pi(2 * r) + ' cm²'), b(pi(r) + ' cm²'), b(pi(4 * r) + ' cm²')]) }; },
    () => { const d = pick([4, 6, 10, 8]); return { q: `Aire exacte d’un disque<br><small>de diamètre ${d} cm ?</small>`, why: `Le rayon vaut ${d / 2} cm : A = π × ${d / 2} × ${d / 2} = ${pi(d * d / 4)} cm².`, choices: choix(b(pi(d * d / 4) + ' cm²'), [b(pi(d * d) + ' cm²'), b(pi(d) + ' cm²'), b(pi(d / 2) + ' cm²')]) }; },
    () => ({ q: 'Le rayon double :<br><small>l’aire est multipliée par…</small>', why: 'π × (2r) × (2r) = 4 × π × r × r : l’aire est multipliée par 4.', choices: choix(b('4'), [b('2'), b('8'), b('3')]) }),
    () => { const k = pick([1, 3, 5, 7, 2.5, 4]); return { q: `${fmt(k)} m² = ? dm²`, why: `1 m² = 100 dm² : ${fmt(k)} m² = ${fmt(k * 100)} dm².`, choices: choix(b(fmt(k * 100)), [b(fmt(k * 10)), b(fmt(k * 1000)), b(fmt(k / 100))]) }; },
    () => { const k = pick([3, 4, 6, 1.5, 12]); return { q: `${fmt(k)} cm² = ? mm²`, why: `1 cm² = 100 mm² : ${fmt(k)} cm² = ${fmt(k * 100)} mm².`, choices: choix(b(fmt(k * 100)), [b(fmt(k * 10)), b(fmt(k * 1000)), b(fmt(k / 10))]) }; },
    () => { const k = pick([2, 3, 1.5, 5]); return { q: `${fmt(k)} ha = ? m²`, why: `1 ha = 10 000 m² : ${fmt(k)} ha = ${fmt(k * 10000)} m².`, choices: choix(b(fmt(k * 10000)), [b(fmt(k * 100)), b(fmt(k * 1000)), b(fmt(k * 100000))]) }; },
    () => ({ q: '1 a (are) = ? m²', why: '1 are = 1 dam² = 100 m² (un carré de 10 m de côté).', choices: choix(b('100'), [b('10'), b('1 000'), b('10 000')]) }),
    () => ({ q: 'Un périmètre en mètres<br><small>s’écrit en…</small>', why: 'Un périmètre est une longueur : il s’exprime en m.', choices: choix(b('m'), [b('m²')]) }),
    () => ({ q: '50 cm² = ? m²', why: '1 m² = 10 000 cm² : 50 cm² = 0,005 m².', choices: choix(b('0,005'), [b('0,5'), b('0,05'), b('5 000')]) }),
    () => ({ q: 'Demi-disque de rayon 2 :<br><small>aire exacte ?</small>', why: 'π × 2 × 2 = 4π, puis la moitié : 2π.', choices: choix(b('2π'), [b('4π'), b('π'), b('8π')]) })
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de la mare', intro: 'Une question s’affiche en haut. Vise avec le jet d’eau la bulle qui porte la bonne réponse.',
    feu: '💦 C’est parti !', perdu: 'La mare est à sec !', fini: 'Fin de la récré à la mare !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch08'] = C;
})(window.MJ);
