/* Contenu du chapitre 4 de 6e « Droites parallèles et perpendiculaires ».
   Ce fichier contient l'outil de dessin des figures (MJ.Geo), le jeu de tri et les dominos.
   Le carnet (6e-ch04-carnet.js) et les exercices (6e-ch04-exos.js) complètent MJ.CONTENT['6e/ch04']. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;

  /* ================= Outil de dessin : MJ.Geo.fig =================
     fig({ w, h, grille, droites: [{ x, y, a, nom, col, dash }], codes: [[i, j]], points: [{ x, y, nom }] })
     Une droite passe par (x, y) avec un angle a en degrés (0 = horizontale, sens trigonométrique).
     codes : paires d'indices de droites dont on code l'angle droit au point d'intersection. */
  const COULEURS = ['#d6336c', '#1d6fa3', '#2c7a4b', '#e8590c', '#7048e8'];
  const rad = a => a * Math.PI / 180;
  const dir = a => [Math.cos(rad(a)), -Math.sin(rad(a))];
  const r1 = x => Math.round(x * 10) / 10;

  function bornes(x, y, u, w, h, m) {
    // valeurs de t pour lesquelles (x, y) + t·u reste dans le rectangle [m, w-m] × [m, h-m]
    let t0 = -1e9, t1 = 1e9;
    [[x, u[0], w], [y, u[1], h]].forEach(([p, d, L]) => {
      if (Math.abs(d) < 1e-9) return;
      const a = (m - p) / d, b = (L - m - p) / d;
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    });
    return [t0, t1];
  }
  function inter(d1, d2) {
    const u = dir(d1.a), v = dir(d2.a);
    const det = u[0] * -v[1] - u[1] * -v[0];
    if (Math.abs(det) < 1e-9) return null;
    const dx = d2.x - d1.x, dy = d2.y - d1.y;
    const t = (dx * -v[1] - dy * -v[0]) / det;
    return [d1.x + t * u[0], d1.y + t * u[1]];
  }

  function fig({ w = 220, h = 150, grille = false, droites = [], codes = [], points = [], classe = 'q-geo' } = {}) {
    let s = `<svg class="${classe}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Figure de géométrie">`;
    s += `<rect width="${w}" height="${h}" rx="10" fill="#fff"/>`;
    if (grille) {
      let g = '';
      for (let x = 0; x <= w; x += grille) g += `M${x} 0 V${h} `;
      for (let y = 0; y <= h; y += grille) g += `M0 ${y} H${w} `;
      s += `<path d="${g}" stroke="#a9c7e8" stroke-width="1"/>`;
    }
    droites.forEach((d, i) => {
      const u = dir(d.a), col = d.col || COULEURS[i % COULEURS.length];
      const [t0, t1] = bornes(d.x, d.y, u, w, h, 2);
      s += `<line x1="${r1(d.x + t0 * u[0])}" y1="${r1(d.y + t0 * u[1])}" x2="${r1(d.x + t1 * u[0])}" y2="${r1(d.y + t1 * u[1])}" stroke="${col}" stroke-width="3" stroke-linecap="round"${d.dash ? ' stroke-dasharray="7 5"' : ''}/>`;
      if (d.nom) {
        const [, tl] = bornes(d.x, d.y, u, w, h, 16);
        const sens = d.cote || 1;
        const lx = d.x + (tl - (d.recul || 4)) * u[0] - sens * u[1] * 11, ly = d.y + (tl - (d.recul || 4)) * u[1] + sens * u[0] * 11;
        const cl = (v, a, b) => Math.max(a, Math.min(b, v));
        s += `<text x="${r1(cl(lx, 18, w - 18))}" y="${r1(cl(ly + 5, 16, h - 6))}" font-family="Nunito, sans-serif" font-weight="800" font-size="14" text-anchor="middle" fill="${col}" paint-order="stroke" stroke="#fff" stroke-width="4">${d.nom}</text>`;
      }
    });
    codes.forEach(([i, j]) => {
      const A = droites[i], B = droites[j], I = inter(A, B);
      if (!I) return;
      const u = dir(A.a), v = dir(B.a), k = 10;
      const p1 = [I[0] + k * u[0], I[1] + k * u[1]], p3 = [I[0] + k * v[0], I[1] + k * v[1]], p2 = [p1[0] + k * v[0], p1[1] + k * v[1]];
      s += `<path d="M${r1(p1[0])} ${r1(p1[1])} L${r1(p2[0])} ${r1(p2[1])} L${r1(p3[0])} ${r1(p3[1])}" fill="none" stroke="#24324a" stroke-width="2"/>`;
    });
    points.forEach(p => {
      s += `<path d="M${p.x - 4} ${p.y - 4} l8 8 M${p.x + 4} ${p.y - 4} l-8 8" stroke="#24324a" stroke-width="2.2"/>`;
      if (p.nom) s += `<text x="${p.x + (p.dx ?? 8)}" y="${p.y + (p.dy ?? -6)}" font-family="Nunito, sans-serif" font-weight="800" font-size="14" fill="#24324a" paint-order="stroke" stroke="#fff" stroke-width="4">${p.nom}</text>`;
    });
    return s + '</svg>';
  }

  /* Deux droites (d1) et (d2) dans une position donnée :
     perp (angle droit codé), semble (presque 90°, sans codage), para (parallèles), sec (sécantes sans angle droit) */
  function paire(type, { w = 220, h = 150, noms = ['(d1)', '(d2)'], point = null, classe } = {}) {
    const a = rand(0, 170), cx = w / 2 + rand(-15, 15), cy = h / 2 + rand(-10, 10);
    const d1 = { x: cx, y: cy, a, nom: noms[0] };
    let d2, codes = [];
    if (type === 'perp') { d2 = { x: cx, y: cy, a: a + 90, nom: noms[1] }; codes = [[0, 1]]; }
    else if (type === 'semble') d2 = { x: cx, y: cy, a: a + pick([89, 90, 91]), nom: noms[1] };
    else if (type === 'para') { const u = dir(a), e = pick([-1, 1]) * rand(34, 46); d2 = { x: cx - u[1] * e, y: cy + u[0] * e, a, nom: noms[1] }; }
    else d2 = { x: cx, y: cy, a: a + pick([-1, 1]) * rand(30, 62), nom: noms[1] };
    d2.cote = -1;
    const pts = point && type !== 'para' ? [{ x: cx, y: cy, nom: point, dx: 6, dy: 18 }] : [];
    return fig({ w, h, droites: [d1, d2], codes, points: pts, classe });
  }

  const C = { fig, paire };
  MJ.Geo = { fig, paire, dir };

  /* ================= Glisser-déposer : ranger chaque figure dans le bon wagon ================= */
  C.triCategories = [
    { id: 'perp', label: 'Perpendiculaires', hint: 'angle droit codé' },
    { id: 'para', label: 'Parallèles', hint: 'jamais de point commun' },
    { id: 'sec', label: 'Sécantes', hint: 'sans angle droit' }
  ];
  C.triItems = function (count = 12) {
    const n = { perp: 4, para: 4, sec: 4 };
    const items = [];
    Object.entries(n).forEach(([cat, k]) => { for (let i = 0; i < k; i++) items.push({ cat, html: paire(cat, { w: 120, h: 120, noms: ['', ''], classe: 'tri-geo' }) }); });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => ({
    perp: 'Le petit carré code un angle droit : les droites sont perpendiculaires.',
    para: 'Ces droites ne se coupent jamais, même prolongées : elles sont parallèles.',
    sec: 'Ces droites se coupent, mais sans angle droit : elles sont sécantes.'
  })[it.cat];
  C.triTextes = {
    titre: 'Tous les wagons sont chargés !', parfait: 'Sans aucune erreur, en voiture !', reste: 'Figures', unite: 'figure',
    consigne: 'Glisse chaque figure dans le bon wagon.', choisir: 'Choisis maintenant un wagon.', rate: 'Pas ce wagon !', nomCible: 'Wagon'
  };

  /* ================= Dominos : une même relation, plusieurs écritures ================= */
  const PAIRES = [['(d1)', '(d2)'], ['(d)', '(d’)'], ['(AB)', '(CD)'], ['(EF)', '(GH)'], ['(d3)', '(d4)'], ['(xy)', '(zt)']];
  const MOTS = { perp: 'perpendiculaire', para: 'parallèle' };
  const SYMB = { perp: '⊥', para: '//' };
  function ecritures(rel, [a, b]) {
    return shuffle([
      { t: 'nota', html: `<span class="dom-nota">${a} ${SYMB[rel]}<br>${b}</span>` },
      { t: 'nota2', html: `<span class="dom-nota">${b} ${SYMB[rel]}<br>${a}</span>` },
      { t: 'phrase', html: `<span class="dom-txt">${a} est ${MOTS[rel].replace('perpendiculaire', 'perpendi&shy;culaire')} à ${b}</span>` },
      { t: 'fig', html: paire(rel, { w: 120, h: 120, noms: [a, b], classe: 'dom-geo' }), pic: true }
    ]);
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const tous = shuffle(PAIRES.flatMap(p => [['perp', p], ['para', p]]));
    const chaine = tous.slice(0, nb + 2), autres = tous.slice(nb + 2, nb + 2 + intrus);
    const cle = ([r, p]) => r + p.join('');
    const W = chaine.map(([r, p]) => ecritures(r, p));
    const dominos = [];
    for (let i = 0; i <= nb; i++) {
      const gauche = i === 0 ? W[0][0] : W[i][1];
      dominos.push({ g: gauche, d: W[i + 1][0], vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    }
    const pieges = autres.map(v => {
      const cible = pick(chaine.slice(2));
      return { g: ecritures(...v)[0], d: ecritures(...cible)[0], vg: cle(v), vd: cle(cible), intrus: true };
    });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = { consigne: 'Accroche au bout du train le domino dont la moitié gauche dit la même chose que la moitié qui l’attend.', faux: 'Les deux moitiés qui se touchent ne décrivent pas les mêmes droites dans la même position.' };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch04'] = C;
})(window.MJ);
