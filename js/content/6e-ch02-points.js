/* Contenu du chapitre 2 de 6e « Points et droites » (univers « L’Observatoire des étoiles »).
   Ce fichier contient :
   - MJ.Ciel : figures de points et de traits en SVG (fig : droite, demi-droite, segment, codages, cotes, version « papier » avec des croix
     ou version « nuit » avec des étoiles), tirage de figures lisibles (ligne, ciel, reseau, prolonge), écriture des notations (N, T)
     et lecture des notations tapées (nota : [AB] = [BA], (AB) = (BA), mais [AB) ≠ [BA) ; espaces et minuscules acceptés) ;
   - le jeu de tri (droite, demi-droite, segment) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David).
   Source : la leçon de David « [cours]Points et droites.tex », ses exercices, ses questions flash et l'activité « Le jeu des messages codés » (Drive, 6e, chapitre 2). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, lireNombre, memeValeur, dec } = MJ.U;
  const RAD = Math.PI / 180;
  const JOUR = { ink: '#1b2145', bleu: '#1c5fc4', rouge: '#d6336c', vert: '#2b8a3e', orange: '#d9480f', halo: '#fff' };
  const NUIT = { ink: '#fff', bleu: '#7fe3ff', rouge: '#ff9ec4', vert: '#9cf0a8', orange: '#ffb35c', halo: '#141a45' };
  const n1 = x => Math.round(x * 10) / 10;

  /* ================= Géométrie ================= */
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const vers = (p, q) => { const d = dist(p, q) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
  const sur = (p, u, t) => [p[0] + t * u[0], p[1] + t * u[1]];
  const milieu = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  /* distance d'un point à la droite (ab), puis au segment [ab] */
  const dDroite = (p, a, b) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / dist(a, b);
  const dSegment = (p, a, b) => { const L = dist(a, b), u = vers(a, b), t = Math.max(0, Math.min(L, (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1])); return dist(p, sur(a, u, t)); };
  function inter(a, b, c, d) {
    const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]], det = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(det) < 1e-6) return null;
    const t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / det;
    return [a[0] + t * u[0], a[1] + t * u[1]];
  }
  /* valeurs de t pour lesquelles p + t·u reste dans le cadre, à m pixels des bords */
  function bornes(p, u, W, H, m) {
    let t0 = -1e9, t1 = 1e9;
    [[p[0], u[0], W], [p[1], u[1], H]].forEach(([x, d, L]) => {
      if (Math.abs(d) < 1e-9) return;
      const a = (m - x) / d, b = (L - m - x) / d;
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    });
    return [t0, t1];
  }
  /* les deux bouts du trait dessiné : 'd' droite, 'dd' demi-droite d'origine a, 's' segment */
  function bouts(t, a, b, W, H) {
    if (t === 's') return [a, b];
    const u = vers(a, b), [t0, t1] = bornes(a, u, W, H, 4);
    return [t === 'dd' ? a : sur(a, u, t0), sur(a, u, t1)];
  }

  /* ================= Écriture ================= */
  /* N('[AB)') : lettres en italique arrondi, crochets et parenthèses droits ; T('Le point $M$ est sur $(d1)$') : le texte entre $ est une notation */
  const N = t => `<span class="ob-n">${t.replace(/[A-Za-z]+(\d?)/g, (m, n) => `<i>${n ? m.slice(0, -1) : m}</i>${n ? `<sub>${n}</sub>` : ''}`)}</span>`;
  const T = t => t.replace(/\$([^$]+)\$/g, (_, m) => N(m));
  const svgNom = t => t.replace(/(\d)/, '<tspan font-size=".72em" dy=".25em" font-style="normal">$1</tspan>');

  /* ================= Figures =================
     fig({ w, h, nuit, fs, pts: { A: [x, y] }, traits: [{ t: 'd' | 'dd' | 's', p: ['A', 'B'], nom: 'd1', c: 'bleu', dash, w, cl }],
           marques: [['A', 'I', 2]], cotes: [['A', 'B', '8 cm', côté, écart]], clic (étoiles à toucher), choisis: ['A'], juste: ['B'], faux: ['C'], fond, classe, aria,
           sous (SVG dessiné sous la figure, ex. des cercles), plus (SVG par-dessus), evite (segments que les noms doivent éviter) })
     clic : true, ou la liste des étoiles à toucher. Un point dont le nom commence par « _ » n'a pas d'étiquette.
     Le nom de chaque point se place tout seul là où il gêne le moins. */
  function fig(o) {
    const W = o.w || 340, H = o.h || 200, C = o.nuit ? NUIT : JOUR, fs = o.fs || (o.nuit ? 27 : 20), P = o.pts || {};
    const pt = n => (typeof n === 'string' ? P[n] : n), noms = Object.keys(P), touch = n => o.clic === true || (o.clic || []).includes(n);
    const traits = (o.traits || []).map(t => { const a = pt(t.p[0]), b = pt(t.p[1]); return Object.assign({}, t, { bouts: bouts(t.t, a, b, W, H), col: C[t.c] || t.c || C.bleu }); });
    const murs = [...traits.map(t => t.bouts), ...(o.evite || [])], places = [];
    const libre = (q, moi) => {
      let s = Math.min(34, q[0] - fs * .6, W - q[0] - fs * .6, q[1] - fs * .6, H - q[1] - fs * .6) < 0 ? -200 : 0, m = 40;
      murs.forEach(([a, b]) => { m = Math.min(m, dSegment(q, a, b)); });
      noms.forEach(n => { if (n !== moi) m = Math.min(m, dist(q, P[n]) - 6); });
      places.forEach(p => { m = Math.min(m, dist(q, p) - fs * .55); });
      return s + m;
    };
    let bas = '', haut = '';
    traits.forEach(t => {
      const [a, b] = t.bouts;
      bas += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${t.col}" stroke-width="${t.w || (o.nuit ? 4.5 : 3)}" stroke-linecap="round"${t.dash ? ' stroke-dasharray="3 9"' : ''}${t.cl ? ` class="${t.cl}"` : ''}/>`;
    });
    (o.cotes || []).forEach(([a, b, txt, cote = 1, e = 30, c = 'vert']) => {
      const p = pt(a), q = pt(b), u = vers(p, q), v = [u[1] * cote, -u[0] * cote], p1 = sur(p, v, e), q1 = sur(q, v, e), m = milieu(p1, q1), col = C[c];
      const fl = (x, s) => [.45, -.45].map(k => `L${n1(x[0])} ${n1(x[1])} l${n1(9 * s * (u[0] * Math.cos(k) - u[1] * Math.sin(k)))} ${n1(9 * s * (u[1] * Math.cos(k) + u[0] * Math.sin(k)))} M${n1(x[0])} ${n1(x[1])}`).join(' ');
      bas += `<path d="M${n1(p1[0])} ${n1(p1[1])} L${n1(q1[0])} ${n1(q1[1])} ${fl(q1, -1)} M${n1(p1[0])} ${n1(p1[1])} ${fl(p1, 1)}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
      haut += `<text x="${n1(m[0])}" y="${n1(m[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="${col}" class="ob-mes" stroke="${C.halo}" stroke-width="9">${txt}</text>`;
      murs.push([p1, q1]); places.push(m);
    });
    (o.marques || []).forEach(([a, b, n = 2]) => {
      const p = pt(a), q = pt(b), u = vers(p, q), m = milieu(p, q);
      for (let i = 0; i < n; i++) { const x = sur(m, u, (i - (n - 1) / 2) * 7); haut += `<line x1="${n1(x[0] + u[1] * 9)}" y1="${n1(x[1] - u[0] * 9)}" x2="${n1(x[0] - u[1] * 9)}" y2="${n1(x[1] + u[0] * 9)}" stroke="${C.orange}" stroke-width="3.2" stroke-linecap="round"/>`; }
    });
    /* nom d'une droite : près d'un bout, du côté le plus libre */
    traits.forEach(t => {
      if (!t.nom) return;
      const [a, b] = t.bouts, u = vers(a, b), L = dist(a, b);
      let best = null;
      [fs * 1.1, fs * 1.9, L - fs * 1.1, L - fs * 1.9].forEach(k => [1, -1].forEach(s => { const q = sur(sur(a, u, k), [u[1] * s, -u[0] * s], fs * .95), v = libre(q); if (!best || v > best.v) best = { q, v }; }));
      places.push(best.q);
      haut += `<text x="${n1(best.q[0])}" y="${n1(best.q[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="${t.col}" class="ob-nom ob-nd" stroke="${C.halo}" stroke-width="5">(<tspan font-style="italic">${svgNom(t.nom)}</tspan>${/\d/.test(t.nom) ? '<tspan dy="-.18em">)</tspan>' : ')'}</text>`;
    });
    noms.forEach(n => {
      const p = P[n], r = fs * .82 + (o.nuit ? 9 : 4);
      const muet = n.startsWith('_');
      let best = null;
      if (!muet) for (let k = 0; k < 16; k++) { const a = -90 + k * 22.5, q = [p[0] + r * Math.cos(a * RAD), p[1] + r * Math.sin(a * RAD)], v = libre(q, n) - k * .01; if (!best || v > best.v) best = { q, v }; }
      if (best) places.push(best.q);
      const etat = (o.juste || []).includes(n) ? ' ob-juste' : (o.faux || []).includes(n) ? ' ob-faux' : (o.choisis || []).includes(n) ? ' ob-choisi' : '';
      haut += `<g class="ob-pt${etat}"${touch(n) ? ` data-p="${n}" role="button" tabindex="0" aria-label="${muet ? 'point' : `Étoile ${n}`}"` : ''}>${o.nuit
        ? `<circle class="ob-aura" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${touch(n) ? 24 : 15}"/><path d="${etoile(p, 12)}" class="ob-et"/>${touch(n) ? `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="34" fill="transparent"/>` : ''}`
        : `<path d="M${n1(p[0] - 5)} ${n1(p[1] - 5)} l10 10 M${n1(p[0] + 5)} ${n1(p[1] - 5)} l-10 10" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`}${best ? `<text x="${n1(best.q[0])}" y="${n1(best.q[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="${C.ink}" class="ob-nom" stroke="${C.halo}" stroke-width="5">${n}</text>` : ''}</g>`;
    });
    return `<svg class="ob-fig ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="${o.clic ? 'group' : 'img'}" aria-label="${o.aria || 'Figure de géométrie'}">${o.nuit || o.fond === false ? '' : `<rect width="${W}" height="${H}" rx="10" fill="#fff"/>`}${o.nuit ? poussiere(W, H) : ''}${o.sous || ''}${bas}${haut}${o.plus || ''}</svg>`;
  }
  /* Toucher une étoile (souris, doigt ou clavier) : fn(nom) */
  function ecoute(el, fn) {
    const lire = e => { const g = e.target.closest('[data-p]'); if (g) { e.preventDefault(); fn(g.dataset.p); } };
    el.addEventListener('click', lire);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') lire(e); });
  }
  const etoile = ([x, y], r) => 'M' + Array.from({ length: 10 }, (_, i) => { const R = i % 2 ? r * .46 : r, a = (-90 + i * 36) * RAD; return `${n1(x + R * Math.cos(a))} ${n1(y + R * Math.sin(a))}`; }).join(' L') + ' Z';
  /* poussière d'étoiles, toujours la même, très pâle : elle ne peut pas être prise pour un point de la figure */
  const poussiere = (W, H) => { let d = '', s = 7; for (let i = 0; i < 46; i++) { s = (s * 73 + 41) % 1009; const x = s / 1009 * W; s = (s * 73 + 41) % 1009; d += `M${n1(x)} ${n1(s / 1009 * H)} h.01 `; } return `<path d="${d}" stroke="#aeb8ff" stroke-width="2.4" stroke-linecap="round" opacity=".42"/>`; };

  /* ================= Tirages de figures lisibles ================= */
  const lettres = n => shuffle([...'ABCDEFGHKLMNPRST']).slice(0, n);
  /* n points alignés, dans l'ordre de la droite */
  function ligne(W, H, n, { gap = 60, bord = 40, pente = 30 } = {}) {
    for (;;) {
      const c = [W * (.35 + Math.random() * .3), H * (.35 + Math.random() * .3)], a = rand(-pente, pente) * RAD, u = [Math.cos(a), Math.sin(a)], [t0, t1] = bornes(c, u, W, H, bord), jeu = t1 - t0 - gap * (n - 1);
      if (jeu < 0) continue;
      const r = Array.from({ length: n }, () => Math.random() * jeu).sort((x, y) => x - y);
      return r.map((x, i) => sur(c, u, t0 + x + i * gap));
    }
  }
  /* un point à l'écart : loin des droites données et des autres points (null si pas de place) */
  function ecart(W, H, droites, pts, { dmin = 40, gap = 60, bord = 34 } = {}) {
    for (let i = 0; i < 400; i++) {
      const p = [rand(bord, W - bord), rand(bord, H - bord)];
      if (droites.every(([a, b]) => dDroite(p, a, b) >= dmin) && pts.every(q => dist(p, q) >= gap)) return p;
    }
    return null;
  }
  /* un ciel de nb étoiles dont trois exactement sont alignées ; les autres trios sont nettement non alignés */
  function ciel(W, H, nb, { gap = 70, bord = 40, net = 24 } = {}) {
    for (;;) {
      const L = ligne(W, H, 3, { gap: gap * 1.15, bord, pente: 60 }), pts = L.slice();
      while (pts.length < nb) {
        let ok = null;
        for (let i = 0; i < 250 && !ok; i++) {
          const p = [rand(bord, W - bord), rand(bord, H - bord)];
          if (pts.some(q => dist(p, q) < gap)) continue;
          let bon = true;
          for (let a = 0; a < pts.length && bon; a++) for (let b = a + 1; b < pts.length && bon; b++) { const A = pts[a], B = pts[b], D = [dist(A, B), dist(A, p), dist(B, p)], g = Math.max(...D); if (dDroite(p, A, B) * D[0] / g < net) bon = false; }
          if (bon) ok = p;
        }
        if (!ok) break;
        pts.push(ok);
      }
      if (pts.length < nb) continue;
      const nm = lettres(nb), P = {};
      shuffle(pts.map((p, i) => i)).forEach(i => { P[nm[i]] = pts[i]; });
      return { pts: P, trio: nm.slice(0, 3) };   // trio dans l'ordre de la droite
    }
  }
  /* n droites sécantes deux à deux, tous les points d'intersection visibles et bien séparés */
  function reseau(W, H, n, { gap = 62, bord = 36 } = {}) {
    for (;;) {
      const D = Array.from({ length: n }, () => { const c = [rand(W * .25, W * .75), rand(H * .25, H * .75)], a = rand(0, 179) * RAD; return [c, [c[0] + 100 * Math.cos(a), c[1] + 100 * Math.sin(a)]]; }), I = [];
      let ok = true;
      for (let i = 0; i < n && ok; i++) for (let j = i + 1; j < n && ok; j++) {
        const p = inter(...D[i], ...D[j]);
        ok = p && p[0] > bord && p[0] < W - bord && p[1] > bord && p[1] < H - bord && I.every(q => dist(p, q.p) >= gap) && Math.abs(Math.sin(Math.atan2(D[i][1][1] - D[i][0][1], D[i][1][0] - D[i][0][0]) - Math.atan2(D[j][1][1] - D[j][0][1], D[j][1][0] - D[j][0][0]))) > .42;
        if (ok) I.push({ p, i, j });
      }
      if (!ok) continue;
      const nm = lettres(I.length), P = {};
      I.forEach((x, k) => { x.nom = nm[k]; P[nm[k]] = x.p; });
      return { pts: P, inter: I, traits: D.map((p, i) => ({ t: 'd', p, nom: `d${i + 1}`, c: ['bleu', 'rouge', 'vert', 'orange'][i] })) };
    }
  }
  /* deux segments qui ne se touchent pas mais dont les droites se coupent, avec quatre étoiles candidates */
  function prolonge(W, H, { k = 1, bord = 34 } = {}) {
    const dans = p => p[0] > bord && p[0] < W - bord && p[1] > bord && p[1] < H - bord;
    for (;;) {
      const J = [rand(bord + 20, W - bord - 20), rand(bord + 20, H - bord - 20)], a = rand(0, 359), b = a + pick([1, -1]) * rand(38, 100), u = [Math.cos(a * RAD), Math.sin(a * RAD)], v = [Math.cos(b * RAD), Math.sin(b * RAD)];
      const rb = rand(95, 150) * k, rd = rand(95, 150) * k, B = sur(J, u, rb), A = sur(B, u, rand(85, 130) * k), D = sur(J, v, rd), C = sur(D, v, rand(85, 130) * k);
      if (![A, B, C, D].every(dans) || dist(B, D) < 70 * k || dist(A, C) < 70 * k) continue;
      const e1 = sur(J, u, pick([-1, .5]) * rb * .95), e2 = sur(J, v, pick([-1, .5]) * rd * .95), base = [A, B, C, D, J];
      if (![e1, e2].every(p => dans(p) && base.every(q => dist(p, q) > 44 * k)) || dist(e1, e2) < 60 * k) continue;
      const e3 = ecart(W, H, [[A, B], [C, D]], [...base, e1, e2], { dmin: 45 * k, gap: 60 * k, bord });
      if (!e3) continue;
      return { A, B, C, D, J, leurres: [e1, e2, e3] };
    }
  }

  /* ================= Lecture des réponses tapées ================= */
  /* Forme unique d'une notation : [BA] → [AB], (BA) → (AB), (AB] → [BA), « appartient à » → ∈ ; [AB) et [BA) restent différentes */
  function canon(s) {
    let t = String(s == null ? '' : s).replace(/n[’' ]?appartient pas [àa]/gi, '∉').replace(/appartient [àa]/gi, '∈')
      .replace(/(la |le |les |une |un )?(demi-droites?|droites?|segments?|points?|longueurs?)\s/gi, '').replace(/[\s\u00a0\u202f]+/g, '').replace(/[{⟦]/g, '[').replace(/[}⟧]/g, ']').replace(/[₁₂₃₄]/g, c => '₁₂₃₄'.indexOf(c) + 1).toUpperCase();
    t = t.replace(/\(([A-Z])([A-Z])\]/g, '[$2$1)');
    t = t.replace(/([[(])([A-Z])([A-Z])([\])])/g, (m, o, a, b, f) => ((o === '[') === (f === ']') && a > b ? o + b + a + f : m));
    return t.replace(/(^|[^A-Z[(])([A-Z])([A-Z])(?=$|[^A-Z\])])/g, (m, x, a, b) => (a > b ? x + b + a : m));   // une longueur : BA = AB
  }
  /* Trou « notation » : bon = '[AB)' ; message propre à l'erreur de crochet ou d'ordre */
  const nota = (bon, ...autres) => ({
    rep: bon,
    check: s => {
      const v = canon(s);
      if ([bon, ...autres].some(b => canon(b) === v)) return { ok: true };
      const L = x => (canon(x).match(/[A-Z]/g) || []).sort().join('');
      if (/^[[(]?[A-Z]{2}[\])]?$/.test(v) && L(v) === L(bon)) {
        const m = canon(bon).match(/^\[([A-Z])([A-Z])\)$/);
        if (m && v === `[${m[2]}${m[1]})`) return { ok: false, msg: 'L’origine s’écrit en premier, du côté du crochet.' };
        return { ok: false, msg: 'Regarde les bouts : crochet si le tracé s’arrête, parenthèse s’il continue.' };
      }
      return { ok: false, msg: '' };
    }
  });
  const app = ok => ({ rep: ok ? '∈' : '∉', check: s => { const v = canon(s); return { ok: v === (ok ? '∈' : '∉'), msg: /[∈∉]/.test(v) ? '' : 'Écris ∈ ou ∉.' }; } });
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d) /, '');
  const mot = (ok, msgs = {}) => { ok = [].concat(ok); return { rep: ok[0], check: s => { const v = sansArticle(s); if (ok.some(m => sansArticle(m) === v)) return { ok: true }; const k = Object.keys(msgs).find(x => sansArticle(x) === v); return { ok: false, msg: k ? msgs[k] : '' }; } }; };
  /* Trou « nombre » : 3,5 = 3.5 = 7/2 ; unité facultative */
  const num = (x, msgs = {}) => ({ rep: dec(x), check: s => { const r = lireNombre(s), k = Math.round(x * 100); if (!r) return { ok: false, msg: 'Écris un nombre.' }; return memeValeur(r, k, 100) ? { ok: true } : { ok: false, msg: msgs[dec(r.n / r.d)] || '' }; } });

  const NOM = { d: 'droite', dd: 'demi-droite', s: 'segment' };
  const ecrire = (t, a, b) => (t === 'd' ? `(${a}${b})` : t === 's' ? `[${a}${b}]` : `[${a}${b})`);
  const phrase = (t, a, b) => (t === 'd' ? `la droite passant par $${a}$ et $${b}$` : t === 's' ? `le segment d’extrémités $${a}$ et $${b}$` : `la demi-droite d’origine $${a}$ passant par $${b}$`);
  /* Position x (0, 1, 2… dans l'ordre de la droite) d'un point par rapport au trait de a vers b */
  const contient = (t, x, a, b) => t === 'd' || (t === 's' ? (x - a) * (x - b) <= 0 : (b > a ? x >= a : x <= a));

  MJ.Ciel = { JOUR, NUIT, dist, vers, sur, milieu, dDroite, dSegment, inter, bornes, bouts, etoile, ecoute, N, T, fig, lettres, ligne, ecart, ciel, reseau, prolonge, canon, nota, app, mot, num, NOM, ecrire, phrase, contient };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : droite, demi-droite ou segment ? ---------- */
  C.triCategories = [
    { id: 'd', label: 'Droite', hint: 'illimitée des deux côtés' },
    { id: 'dd', label: 'Demi-droite', hint: 'une origine, puis sans fin' },
    { id: 's', label: 'Segment', hint: 'deux extrémités' }
  ];
  const mini = (t, a, b) => {
    const P = { [a]: t === 'dd' ? [28, 62] : [42, 62], [b]: t === 'dd' ? [92, 34] : [104, 34] };
    return fig({ w: 146, h: 96, fs: 21, fond: false, pts: P, traits: [{ t, p: [a, b], c: 'bleu' }], classe: 'ob-mini', aria: 'Un tracé avec deux points' });
  };
  const VIE = {
    dd: [['🔦 Le faisceau d’une lampe torche', 'Le faisceau part de la lampe et file sans fin'], ['🚨 Le rayon d’un phare', 'Le rayon part du phare et continue sans fin'], ['Un rayon laser qui part de la Terre vers l’espace', 'Le rayon part de la Terre et ne s’arrête pas']],
    s: [['🌉 Un câble tendu entre deux arbres', 'Le câble s’arrête aux deux arbres'], ['👕 Une corde à linge entre deux poteaux', 'La corde s’arrête aux deux poteaux'], ['📏 Le bord d’une règle', 'Le bord de la règle a deux bouts']],
    d: [['Un trait droit qu’on imagine sans fin des deux côtés', 'Aucun bout : le trait est illimité'], ['Une route toute droite, sans début ni fin', 'Sans début ni fin : elle est illimitée des deux côtés']]
  };
  const DIT = {
    d: ['Aucune extrémité', 'Illimitée des deux côtés'], dd: ['Une origine, mais pas de fin', 'Limitée d’un seul côté'], s: ['Deux extrémités', 'On peut mesurer sa longueur']
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(NOM).forEach(t => {
      const [a, b, c, d] = lettres(4), v = pick(VIE[t]), q = pick(DIT[t]), un = `${t === 's' ? 'un' : 'une'} ${NOM[t]}`;
      items.push(
        { cat: t, html: `<b class="ob-gros">${N(ecrire(t, a, b))}</b>`, why: T(`$${ecrire(t, a, b)}$ : ${t === 'd' ? 'deux parenthèses, on continue des deux côtés' : t === 's' ? 'deux crochets, on s’arrête aux deux points' : `un crochet en $${a}$, une parenthèse du côté de $${b}$`}. C’est ${un}.`) },
        { cat: t, html: mini(t, c, d), why: T(t === 'd' ? 'Le tracé dépasse les deux points : c’est une droite.' : t === 's' ? 'Le tracé s’arrête aux deux points : c’est un segment.' : `Le tracé commence en $${c}$ et dépasse $${d}$ : c’est une demi-droite.`) },
        { cat: t, html: `<span class="ob-vie">${v[0]}</span>`, why: `${v[1]} : c’est ${un}.` },
        { cat: t, html: `<span class="ob-vie">${q}</span>`, why: `« ${q} » : c’est ${un}.` });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout est classé !', parfait: 'Sans aucune erreur : l’observatoire peut ouvrir !', reste: 'Fiches', unite: 'fiche',
    consigne: 'Droite, demi-droite ou segment ? Glisse chaque fiche sous la bonne coupole.', choisir: 'Choisis maintenant une coupole.', rate: 'Pas cette coupole !', nomCible: 'Coupole'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = (t, petit) => `<span class="ob-bul${petit ? ' ob-petit' : ''}">${t}</span>`;
  const choix = (bon, faux, petit) => shuffle([{ html: b(bon, petit), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f, petit), good: false }))]);
  const Q = (txt, f = '') => `<div class="ob-bul-q">${f}<span>${T(txt)}</span></div>`;
  const petite = o => fig(Object.assign({ w: 260, h: 120, fs: 24, fond: false, classe: 'ob-fig-bul' }, o));
  const QB = [
    () => { const t = pick(['d', 'dd', 's']), [x, y] = lettres(2); return { q: Q(`${phrase(t, x, y)[0].toUpperCase()}${phrase(t, x, y).slice(1)} se note…`), why: T(`C’est $${ecrire(t, x, y)}$ : crochet si on s’arrête, parenthèse si on continue.`), choices: choix(N(ecrire(t, x, y)), [`(${x}${y})`, `[${x}${y}]`, `[${x}${y})`, `[${y}${x})`].filter(z => !(t !== 'dd' && z === `[${y}${x})` )).map(N)) }; },
    () => { const t = pick(['d', 'dd', 's']), [x, y] = lettres(2); return { q: Q(`$${ecrire(t, x, y)}$ est…`), why: T(`$${ecrire(t, x, y)}$ est ${phrase(t, x, y)}.`), choices: choix(`${t === 's' ? 'un' : 'une'} ${NOM[t]}`, ['une droite', 'un segment', 'une demi-droite', 'un point'], true) }; },
    () => { const [x, y] = lettres(2); return { q: Q(`L’origine de $[${x}${y})$ est…`), why: T(`La demi-droite $[${x}${y})$ part de $${x}$, du côté du crochet.`), choices: choix(N(x), [N(y), 'le milieu', 'il n’y en a pas']) }; },
    () => { const t = pick(['d', 'dd', 's']), [x, y] = lettres(2), P = { [x]: [70, 82], [y]: [180, 42] }; return { q: Q('Ce tracé se note…', petite({ pts: P, traits: [{ t, p: [x, y] }] })), why: T(`C’est ${phrase(t, x, y)} : $${ecrire(t, x, y)}$.`), choices: choix(N(ecrire(t, x, y)), [`(${x}${y})`, `[${x}${y}]`, `[${x}${y})`, `[${y}${x})`].map(N)) }; },
    () => { const n = rand(2, 15), [x, y] = lettres(2); return { q: Q(`$I$ est le milieu de $[${x}${y}]$ et $${x}${y}$ = ${2 * n} cm. $${x}I$ = ?`), why: `On prend la moitié : ${2 * n} ÷ 2 = ${n} cm.`, choices: choix(`${n} cm`, [`${2 * n} cm`, `${4 * n} cm`, `${n + 1} cm`, `${n + 2} cm`]) }; },
    () => { const n = rand(2, 12), [x, y] = lettres(2); return { q: Q(`$I$ est le milieu de $[${x}${y}]$ et $${x}I$ = ${n} cm. $${x}${y}$ = ?`), why: `On prend le double : 2 × ${n} = ${2 * n} cm.`, choices: choix(`${2 * n} cm`, [`${n} cm`, `${2 * n + 1} cm`, `${n + 2} cm`, `${3 * n} cm`].filter(z => z !== `${2 * n} cm`)) }; },
    () => ({ q: Q('Combien de droites passent par deux points distincts ?'), why: 'Par deux points distincts, il passe une seule droite.', choices: choix('une seule', ['aucune', 'deux', 'une infinité'], true) }),
    () => ({ q: Q('Combien de droites passent par un seul point ?'), why: 'Par un seul point, on peut tracer autant de droites que l’on veut.', choices: choix('une infinité', ['aucune', 'une seule', 'deux'], true) }),
    () => ({ q: Q('Deux droites sécantes ont…'), why: 'Deux droites sécantes ont un seul point commun : leur point d’intersection.', choices: choix('un seul point commun', ['aucun point commun', 'deux points communs', 'une infinité'], true) }),
    () => { const [x, y, z] = lettres(3); return { q: Q(`$${x}$, $${y}$ et $${z}$ sont sur une même droite. Ils sont…`), why: 'Des points sont alignés lorsqu’ils appartiennent à une même droite.', choices: choix('alignés', ['sécants', 'égaux', 'au milieu'], true) }; },
    () => { const t = Math.random() < .5, [m] = lettres(1); return { q: Q(`Le point $${m}$ ${t ? 'est sur' : 'n’est pas sur'} la droite $(d)$. On écrit…`), why: T(`$${m} ${t ? '∈' : '∉'} (d)$ : le point s’écrit toujours en premier.`), choices: choix(N(`${m} ${t ? '∈' : '∉'} (d)`), [`${m} ${t ? '∉' : '∈'} (d)`, `(d) ${t ? '∈' : '∉'} ${m}`, `${m} = (d)`].map(N)) }; },
    () => { const [x, y, m] = lettres(3), P = { [x]: [30, 60], [m]: [130, 60], [y]: [230, 60] }; return { q: Q(`$${m}$ est…`, petite({ pts: P, traits: [{ t: 's', p: [x, y] }], marques: [[x, m], [m, y]] })), why: T(`$${m}$ est sur le segment et le codage dit que $${m}${x}$ = $${m}${y}$ : c’est le milieu.`), choices: choix(T(`le milieu de $[${x}${y}]$`), [T(`l’origine de $[${x}${y})$`), T(`une extrémité de $[${x}${y}]$`), 'hors de la droite'], true) }; },
    () => { const [x, y] = lettres(2); return { q: Q(`La longueur du segment $[${x}${y}]$ se note…`), why: 'Une longueur est un nombre : on l’écrit sans crochets ni parenthèses.', choices: choix(N(`${x}${y}`), [`[${x}${y}]`, `(${x}${y})`, `[${x}${y})`].map(N)) }; },
    () => { const [x, y] = lettres(2); return { q: Q(`Quel est l’autre nom de la droite $(${x}${y})$ ?`), why: T(`$(${x}${y})$ et $(${y}${x})$ désignent la même droite.`), choices: choix(N(`(${y}${x})`), [`[${x}${y}]`, `[${y}${x})`, `[${x}${y})`].map(N)) }; }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'La pluie d’étoiles filantes', intro: 'Une question apparaît en haut. Pointe la lunette : touche la bulle d’étoile qui porte la bonne réponse.', feu: '🔭 Ouvrir la coupole', perdu: 'Les nuages arrivent !', fini: 'Le jour se lève !' };

  /* Touches d'aide des exercices à taper (crochets et ∈ sont difficiles à trouver sur un téléphone) */
  C.TOUCHES = ['(', ')', '[', ']', '∈', '∉'].map(x => ({ texte: x, ajoute: x }));
  C.aideSaisie = 'Tape ta réponse : les espaces et les minuscules ne comptent pas.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch02'] = C;
})(window.MJ);
