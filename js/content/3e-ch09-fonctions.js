/* Contenu du chapitre 9 de 3e « Fonctions affines et linéaires » (univers « La base spatiale Affine »).
   Ce fichier contient :
   - MJ.Aff : écriture des fonctions (2x − 1), lecture des réponses tapées (toutes les écritures correctes) ;
   - MJ.Repere : dessin d'un repère avec droites et points (carnet, exercices, mini-jeux) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Le carnet (3e-ch09-carnet.js) et les exercices (3e-ch09-exos.js) complètent MJ.CONTENT['3e/ch09']. */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre } = MJ.U;

  /* ================= Écriture des nombres et des fonctions ================= */
  /* 2.5 -> "2,5" ; -3 -> "−3" (vrai signe moins) */
  const nb = x => {
    const r = Math.round(x * 1e6) / 1e6;
    return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ',');
  };
  /* Nombre entre parenthèses s'il est négatif : 3 × (−2) */
  const par = x => (x < 0 ? `(${nb(x)})` : nb(x));
  /* ax + b écrit proprement : 2x − 1, −x + 3, 0,5x, 4, x */
  function expr(a, b, v = 'x') {
    let t = '';
    if (a === 1) t = v; else if (a === -1) t = '−' + v; else if (a !== 0) t = nb(a) + v;
    if (!t) return nb(b);
    if (b > 0) t += ' + ' + nb(b); else if (b < 0) t += ' − ' + nb(-b);
    return t;
  }
  /* f(x) = 2x − 1 */
  const fx = (a, b, f = 'f') => `${f}(x) = ${expr(a, b)}`;

  /* Lit une expression tapée par l'élève et renvoie { a, b } si c'est une fonction affine, sinon null.
     Accepte : 2x-1, 2x − 1, -1+2x, 2*x-1, 2×x−1, f(x)=2x-1, y = 2x - 1, x/4, 2x/3, 2/3x, 0,5x, 1/2x, 5… */
  function lireAffine(brut) {
    if (brut == null) return null;
    let t = String(brut).toLowerCase()
      .replace(/[−–—]/g, '-').replace(/,/g, '.').replace(/\s+/g, '')
      .replace(/^[a-z]\(x\)=/, '').replace(/^y=/, '').replace(/^[a-z]?:?x(↦|->|→|\|->)/, '')
      .replace(/[×*·]/g, '').replace(/÷/g, '/');
    if (!t || /[^0-9.x+\-/]/.test(t)) return null;
    t = t.replace(/(^|[^+\-])-/g, '$1+-');
    const termes = t.split('+').filter(s => s !== '');
    if (!termes.length) return null;
    let a = 0, b = 0;
    const N = s => (s === '' ? 1 : (/^\d*\.?\d+$|^\d+\.$/.test(s) ? Number(s) : NaN));
    for (let s of termes) {
      let signe = 1;
      while (s.startsWith('-')) { signe = -signe; s = s.slice(1); }
      let m;
      if ((m = s.match(/^([\d.]*)x$/))) a += signe * N(m[1]);
      else if ((m = s.match(/^([\d.]*)x\/([\d.]+)$/))) a += signe * N(m[1]) / N(m[2]);
      else if ((m = s.match(/^([\d.]+)\/([\d.]+)x$/))) a += signe * N(m[1]) / N(m[2]);
      else if ((m = s.match(/^([\d.]+)$/))) b += signe * N(m[1]);
      else if ((m = s.match(/^([\d.]+)\/([\d.]+)$/))) b += signe * N(m[1]) / N(m[2]);
      else return null;
    }
    if (!isFinite(a) || !isFinite(b)) return null;
    return { a, b };
  }
  const proche = (x, y) => Math.abs(x - y) < 1e-6;
  /* Lit un nombre (2,5 ; 5/2 ; −3 ; 25 %…) et renvoie sa valeur, ou null */
  const valeur = s => { const x = lireNombre(String(s || '').replace(/[−–]/g, '-')); return x ? x.n / x.d : null; };

  /* Vérificateurs pour les exercices à trous : { rep, check } */
  const num = (v, msgs = {}) => ({
    rep: nb(v),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      if (proche(x, v)) return { ok: true };
      const k = Object.keys(msgs).find(k => proche(Number(k), x));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  const fonction = (a, b) => ({
    rep: expr(a, b),
    check: s => {
      const f = lireAffine(s);
      if (!f) return { ok: false, msg: 'Écris une expression comme 3x + 2.' };
      if (proche(f.a, a) && proche(f.b, b)) return { ok: true };
      if (proche(f.a, 0) && proche(b, 0) && proche(f.b, a)) return { ok: false, msg: `N’oublie pas le x : ${expr(a, 0)}.` };
      if (a !== b && proche(f.a, b) && proche(f.b, a)) return { ok: false, msg: 'Tu as inversé a et b : a multiplie x, b s’ajoute.' };
      if (proche(f.a, a)) return { ok: false, msg: 'Le coefficient a est bon, vérifie b.' };
      if (proche(f.b, b)) return { ok: false, msg: 'L’ordonnée à l’origine b est bonne, vérifie a.' };
      return { ok: false, msg: '' };
    }
  });

  MJ.Aff = { nb, par, expr, fx, lireAffine, proche, valeur, num, fonction };

  /* ================= Dessin d'un repère =================
     const R = MJ.Repere({ xmin, xmax, ymin, ymax, ux, uy, sx, sy, gx, gy, xlabel, ylabel, classe })
     R.X(x), R.Y(y) : position à l'écran ; R.inv(px, py) : coordonnées dans le repère.
     R.droite(a, b, { col, w, dash, x1, x2, nom }) ; R.point(x, y, { col, nom, r }) ; R.svg(contenu). */
  function Repere(o = {}) {
    const R = Object.assign({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, ux: 30, uy: 0, marge: 22, sx: 1, sy: 1, gx: 1, gy: 1, xlabel: '', ylabel: '', classe: 'rep-svg', fondCol: '#fff', grilleCol: '#d5dcf5', axeCol: '#1f2557' }, o);
    R.uy = R.uy || R.ux;
    R.W = (R.xmax - R.xmin) * R.ux + 2 * R.marge;
    R.H = (R.ymax - R.ymin) * R.uy + 2 * R.marge;
    const r1 = v => Math.round(v * 10) / 10;
    R.X = x => r1(R.marge + (x - R.xmin) * R.ux);
    R.Y = y => r1(R.marge + (R.ymax - y) * R.uy);
    R.inv = (px, py) => [R.xmin + (px - R.marge) / R.ux, R.ymax - (py - R.marge) / R.uy];
    const ax0 = R.xmin <= 0 && R.xmax >= 0 ? 0 : R.xmin;   // abscisse de l'axe des ordonnées
    const ay0 = R.ymin <= 0 && R.ymax >= 0 ? 0 : R.ymin;   // ordonnée de l'axe des abscisses
    const lab = (x, y, t, anchor = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" font-family="Nunito, sans-serif" font-weight="700" font-size="11" fill="${R.axeCol}" text-anchor="${anchor}">${t}</text>`;
    const multiples = (min, max, pas) => { const out = []; for (let v = Math.ceil(min / pas - 1e-9) * pas; v <= max + 1e-9; v += pas) out.push(Math.round(v * 1e6) / 1e6); return out; };
    R.fond = () => {
      let s = `<rect width="${R.W}" height="${R.H}" rx="10" fill="${R.fondCol}"/>`;
      let g = '';
      multiples(R.xmin, R.xmax, R.gx).forEach(x => { g += `M${R.X(x)} ${R.Y(R.ymin)} V${R.Y(R.ymax)} `; });
      multiples(R.ymin, R.ymax, R.gy).forEach(y => { g += `M${R.X(R.xmin)} ${R.Y(y)} H${R.X(R.xmax)} `; });
      s += `<path d="${g}" stroke="${R.grilleCol}" stroke-width="1"/>`;
      const fl = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${R.axeCol}" stroke-width="2"/>`;
      s += fl(R.X(R.xmin), R.Y(ay0), R.X(R.xmax) + 10, R.Y(ay0)) + `<path d="M${R.X(R.xmax) + 12} ${R.Y(ay0)} l-8 -4 v8 z" fill="${R.axeCol}"/>`;
      s += fl(R.X(ax0), R.Y(R.ymin), R.X(ax0), R.Y(R.ymax) - 10) + `<path d="M${R.X(ax0)} ${R.Y(R.ymax) - 12} l-4 8 h8 z" fill="${R.axeCol}"/>`;
      multiples(R.xmin, R.xmax, R.sx).forEach(x => { if (x !== ax0 || ax0 !== 0) s += lab(R.X(x) + (x === ax0 ? 0 : 0), R.Y(ay0) + 13, nb(x)); s += `<path d="M${R.X(x)} ${R.Y(ay0) - 3} v6" stroke="${R.axeCol}" stroke-width="1.5"/>`; });
      multiples(R.ymin, R.ymax, R.sy).forEach(y => { if (y !== ay0 || ay0 !== 0) s += lab(R.X(ax0) - 5, R.Y(y) + 4, nb(y), 'end'); s += `<path d="M${R.X(ax0) - 3} ${R.Y(y)} h6" stroke="${R.axeCol}" stroke-width="1.5"/>`; });
      if (ax0 === 0 && ay0 === 0) s += lab(R.X(0) - 6, R.Y(0) + 13, 'O', 'end');
      if (R.xlabel) s += lab(R.X(R.xmax), R.Y(ay0) - 7, R.xlabel, 'end');
      if (R.ylabel) s += lab(R.X(ax0) + 6, R.Y(R.ymax) - 2, R.ylabel, 'start');
      return s;
    };
    /* Segment de la droite y = ax + b visible dans la fenêtre (et dans [x1, x2] si donné) */
    R.bornes = (a, b, x1 = R.xmin, x2 = R.xmax) => {
      let lo = Math.max(R.xmin, x1), hi = Math.min(R.xmax, x2);
      if (a !== 0) { const p = (R.ymin - b) / a, q = (R.ymax - b) / a; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); }
      else if (b < R.ymin || b > R.ymax) return null;
      return lo < hi ? [lo, hi] : null;
    };
    R.droite = (a, b, { col = '#e8590c', w = 3, dash = false, x1, x2, nom = '', classe = '' } = {}) => {
      const bb = R.bornes(a, b, x1, x2); if (!bb) return '';
      const [lo, hi] = bb;
      let s = `<line class="${classe}" x1="${R.X(lo)}" y1="${R.Y(a * lo + b)}" x2="${R.X(hi)}" y2="${R.Y(a * hi + b)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="7 5"' : ''}/>`;
      if (nom) {
        const xn = a >= 0 ? hi - (hi - lo) * 0.12 : lo + (hi - lo) * 0.2, yn = a * xn + b;
        s += `<text x="${R.X(xn)}" y="${R.Y(yn) - 8}" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="${col}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">${nom}</text>`;
      }
      return s;
    };
    R.point = (x, y, { col = '#7048e8', nom = '', r = 4.5, dx = 8, dy = -8 } = {}) =>
      `<circle cx="${R.X(x)}" cy="${R.Y(y)}" r="${r}" fill="${col}" stroke="#fff" stroke-width="1.5"/>` +
      (nom ? `<text x="${R.X(x) + dx}" y="${R.Y(y) + dy}" font-family="Nunito, sans-serif" font-weight="800" font-size="12" fill="${col}" paint-order="stroke" stroke="#fff" stroke-width="4">${nom}</text>` : '');
    /* Pointillés de lecture d'un point (x ; y) vers les axes */
    R.lecture = (x, y, col = '#7048e8') => `<path d="M${R.X(x)} ${R.Y(ay0)} V${R.Y(y)} H${R.X(ax0)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    /* Flèches « +1 vers la droite, puis +a » qui montrent le coefficient directeur à partir du point (x0 ; y0) */
    R.escalier = (x0, a, b, col = '#2f9a5a') => {
      const y0 = a * x0 + b, y1 = y0 + a;
      return `<path d="M${R.X(x0)} ${R.Y(y0)} H${R.X(x0 + 1)} V${R.Y(y1)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-dasharray="5 3"/>` +
        `<text x="${(R.X(x0) + R.X(x0 + 1)) / 2}" y="${R.Y(y0) + (a >= 0 ? 14 : -6)}" font-family="Nunito" font-weight="800" font-size="11" fill="${col}" text-anchor="middle">+1</text>` +
        `<text x="${R.X(x0 + 1) + 4}" y="${(R.Y(y0) + R.Y(y1)) / 2 + 4}" font-family="Nunito" font-weight="800" font-size="11" fill="${col}">${a > 0 ? '+' : ''}${nb(a)}</text>`;
    };
    R.svg = (contenu = '', attrs = '') => `<svg class="${R.classe}" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Repère avec une ou plusieurs droites"${attrs}>${R.fond()}${contenu}</svg>`;
    return R;
  }
  MJ.Repere = Repere;

  /* Petit graphique d'une droite (dominos, tri, radar) */
  const miniGraphe = (a, b, { classe = 'dom-geo', col = '#e8590c', n = 4 } = {}) => {
    const R = Repere({ xmin: -n, xmax: n, ymin: -n, ymax: n, ux: 13, marge: 8, sx: 99, sy: 99, classe });
    return R.svg(R.droite(a, b, { col, w: 3 }));
  };
  MJ.Aff.miniGraphe = miniGraphe;

  const C = {};

  /* ================= Glisser-déposer : ranger chaque cargaison dans le bon module ================= */
  C.triCategories = [
    { id: 'lin', label: 'Linéaire', hint: 'f(x) = ax · proportionnalité' },
    { id: 'aff', label: 'Affine', hint: 'f(x) = ax + b avec b ≠ 0' },
    { id: 'non', label: 'Ni l’une ni l’autre', hint: 'pas une droite' }
  ];
  const tableau = (xs, ys) => `<table class="e-tab"><tr><th>x</th>${xs.map(x => `<td>${nb(x)}</td>`).join('')}</tr><tr><th>f(x)</th>${ys.map(y => `<td>${nb(y)}</td>`).join('')}</tr></table>`;
  const courbe = (classe = 'tri-geo') => {
    const R = Repere({ xmin: -4, xmax: 4, ymin: -4, ymax: 4, ux: 13, marge: 8, sx: 99, sy: 99, classe });
    const k = pick([1, 2, 3]);
    let d = '';
    if (k === 1) for (let x = -2; x <= 2.001; x += .1) d += (d ? 'L' : 'M') + R.X(x) + ' ' + R.Y(x * x - 2) + ' ';
    else if (k === 2) for (let x = -3.5; x <= 3.501; x += .1) d += (d ? 'L' : 'M') + R.X(x) + ' ' + R.Y(1.5 * Math.sin(x * 1.3) + .5) + ' ';
    else for (let x = .3; x <= 4.001; x += .1) d += (d ? 'L' : 'M') + R.X(x) + ' ' + R.Y(1 / x) + ' ';
    return R.svg(`<path d="${d}" fill="none" stroke="#e8590c" stroke-width="3"/>`);
  };
  const GEN_TRI = {
    lin: [
      () => { const a = pick([2, 3, -4, 0.5, -1.5, 5, -2]); return `<span class="e-expr">f(x) = ${expr(a, 0)}</span>`; },
      () => `<span class="e-expr">g(x) = <span class="frac"><span>x</span><span>${pick([3, 4, 5])}</span></span></span>`,
      () => { const a = pick([2, 3, -1, -2, 0.5]); return miniGraphe(a, 0, { classe: 'tri-geo' }); },
      () => { const a = pick([2, 3, 1.5, 4]); const xs = [1, 2, 4]; return tableau(xs, xs.map(x => a * x)); },
      () => `<span class="e-txt">${pick(['Prix des clémentines à 2,40 € le kg', 'Prix de l’essence à 1,90 € le litre', 'Périmètre d’un carré de côté x', 'Prix après une hausse de 20 %', 'Distance parcourue à 80 km/h pendant x heures'])}</span>`
    ],
    aff: [
      () => { const a = pick([2, 3, -4, 0.5, -1]); const b = pick([1, -3, 5, -2, 4]); return `<span class="e-expr">f(x) = ${expr(a, b)}</span>`; },
      () => `<span class="e-expr">h(x) = ${pick(['7 − 2x', '5 + x', '1 − x', '3 + 0,5x'])}</span>`,
      () => { const a = pick([1, -1, 2, -2, 0.5]); const b = pick([2, -2, 3, -1]); return miniGraphe(a, b, { classe: 'tri-geo' }); },
      () => { const a = pick([2, 3]); const b = pick([1, 5]); const xs = [1, 2, 4]; return tableau(xs, xs.map(x => a * x + b)); },
      () => `<span class="e-txt">${pick(['Location de vélo : 3 € + 1,50 € par heure', 'Taxi : 2,80 € + 1,60 € par km', 'Salle de sport : 20 € d’inscription + 8 € la séance', 'Abonnement 4 € + 0,20 € par film'])}</span>`
    ],
    non: [
      () => `<span class="e-expr">${pick(['f(x) = x²', 'g(x) = 2x² + 1', 'h(x) = <span class="frac"><span>3</span><span>x</span></span> + 1', 'k(x) = x² − 1', 'm(x) = <span class="frac"><span>1</span><span>x</span></span>'])}</span>`,
      () => courbe(),
      () => { const xs = [1, 2, 3]; return tableau(xs, pick([[1, 4, 9], [2, 3, 5], [12, 6, 4]])); },
      () => `<span class="e-txt">${pick(['Aire d’un carré de côté x', 'Aire d’un disque de rayon x', 'Volume d’un cube d’arête x'])}</span>`
    ]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(GEN_TRI).forEach(cat => { const gens = shuffle(GEN_TRI[cat]); for (let i = 0; i < 4; i++) items.push({ cat, html: gens[i % gens.length]() }); });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => ({
    lin: 'Linéaire : f(x) = ax, la droite passe par l’origine, c’est une situation de proportionnalité.',
    aff: 'Affine (et pas linéaire) : f(x) = ax + b avec b ≠ 0, une partie fixe et une partie proportionnelle. La droite ne passe pas par l’origine.',
    non: 'Ni affine ni linéaire : il y a un x², un x au dénominateur, ou les points ne sont pas alignés.'
  })[it.cat];
  C.triTextes = {
    titre: 'Cargaisons rangées !', parfait: 'Sans aucune erreur, la station te dit bravo !', reste: 'Cargaisons', unite: 'cargaison',
    consigne: 'Glisse chaque cargaison dans le bon module.', choisir: 'Choisis maintenant un module.', rate: 'Pas ce module !', nomCible: 'Module'
  };

  /* ================= Dominos : une même fonction, plusieurs écritures ================= */
  const FONCTIONS = [[2, -1], [-1, 3], [3, 0], [0.5, 2], [-2, 4], [1, 2], [2, 1], [-1, -2], [-0.5, 1], [3, -2], [1, -3], [-2, 0], [0.5, 0], [-3, 1]];
  function ecritures(a, b) {
    const L = [
      { html: `<span class="dom-expr">f(x) =<br>${expr(a, b)}</span>` },
      { html: `<span class="dom-txt">a = ${nb(a)}<br>b = ${nb(b)}</span>` },
      { html: miniGraphe(a, b), pic: true },
      { html: `<span class="dom-txt">f(0) = ${nb(b)}<br>f(1) = ${nb(a + b)}</span>` },
      { html: `<span class="dom-txt">f(2) = ${nb(2 * a + b)}<br>f(−1) = ${nb(-a + b)}</span>` }
    ];
    if (b !== 0 && a !== 0) L.push({ html: `<span class="dom-expr">f(x) =<br>${nb(b)} ${a > 0 ? '+' : '−'} ${Math.abs(a) === 1 ? '' : nb(Math.abs(a))}x</span>` });
    return shuffle(L);
  }
  C.dominos = function (nb_ = 8, intrus = 2) {
    const tous = shuffle(FONCTIONS);
    const chaine = tous.slice(0, nb_ + 2), autres = tous.slice(nb_ + 2, nb_ + 2 + intrus);
    const cle = f => f.join('|');
    const W = chaine.map(f => ecritures(...f));
    const dominos = [];
    for (let i = 0; i <= nb_; i++) {
      const gauche = i === 0 ? W[0][0] : W[i][1];
      dominos.push({ g: gauche, d: W[i + 1][0], vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    }
    const pieges = autres.map(v => {
      const cible = pick(chaine.slice(2));
      return { g: ecritures(...v)[0], d: ecritures(...cible)[0], vg: cle(v), vd: cle(cible), intrus: true };
    });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_ };
  };
  C.dominosTextes = { consigne: 'Accroche au bout le domino dont la moitié gauche décrit la même fonction que la moitié qui l’attend.', faux: 'Ces deux moitiés ne décrivent pas la même fonction : compare a et b.' };

  /* ================= Jeu de bulles : images, antécédents, coefficients ================= */
  const choixNombres = (bon, faux) => {
    const vus = new Set([nb(bon)]);
    const out = [{ html: nb(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; const t = nb(f); if (!vus.has(t)) { vus.add(t); out.push({ html: t, good: false }); } }
    let k = 1; while (out.length < 4) { const t = nb(bon + k * (k % 2 ? 1 : -1)); if (!vus.has(t)) { vus.add(t); out.push({ html: t, good: false }); } k++; }
    return shuffle(out);
  };
  const QB = [
    () => { // image par une fonction affine
      const a = pick([2, 3, -2, 4, -3, 5]), b = pick([1, -1, 3, -4, 5, 2]), x = pick([-3, -2, -1, 2, 3, 4]);
      const y = a * x + b;
      return { q: `${fx(a, b)}<br><small>f(${nb(x)}) = ?</small>`, why: `f(${nb(x)}) = ${nb(a)} × ${par(x)} ${b < 0 ? '−' : '+'} ${nb(Math.abs(b))} = ${nb(y)}.`, choices: choixNombres(y, [a * x - b, a + x + b, -y, a * (x + b), y + a]) };
    },
    () => { // image par une fonction linéaire
      const a = pick([2, 3, -4, 0.5, 1.5, -2]), x = pick([-6, -4, 2, 4, 6, 10]);
      const y = a * x;
      return { q: `${fx(a, 0)}<br><small>image de ${nb(x)} ?</small>`, why: `On multiplie par ${nb(a)} : ${nb(a)} × ${par(x)} = ${nb(y)}.`, choices: choixNombres(y, [a + x, -y, x / a, y + 1]) };
    },
    () => { // antécédent linéaire
      const a = pick([2, 3, 4, 5, -2, -3]), x = pick([-4, -3, 2, 3, 5, 6, 7]);
      const y = a * x;
      return { q: `${fx(a, 0)}<br><small>antécédent de ${nb(y)} ?</small>`, why: `On résout ${nb(a)}x = ${nb(y)} : x = ${nb(y)} ÷ ${par(a)} = ${nb(x)}.`, choices: choixNombres(x, [y * a, -x, y - a, x + 1]) };
    },
    () => { // antécédent affine
      const a = pick([2, 3, 4, -2]), b = pick([1, -3, 5, -1, 4]), x = pick([-2, 1, 2, 3, 4, 5]);
      const y = a * x + b;
      return { q: `${fx(a, b)}<br><small>antécédent de ${nb(y)} ?</small>`, why: `${expr(a, b)} = ${nb(y)}, donc ${nb(a)}x = ${nb(y - b)} et x = ${nb(x)}.`, choices: choixNombres(x, [a * y + b, (y + b) / a, -x, y - b]) };
    },
    () => { // lire a
      const a = pick([2, -3, 0.5, -1, 4, 5]), b = pick([3, -2, 7, 1, -5]);
      const ecr = Math.random() < .5 ? expr(a, b) : `${nb(b)} ${a > 0 ? '+' : '−'} ${Math.abs(a) === 1 ? '' : nb(Math.abs(a))}x`;
      return { q: `f(x) = ${ecr}<br><small>coefficient directeur a ?</small>`, why: `a est le nombre qui multiplie x : a = ${nb(a)}.`, choices: choixNombres(a, [b, -a, -b, a + b]) };
    },
    () => { // lire b
      const a = pick([2, -3, 0.5, -1, 4]), b = pick([3, -2, 7, 1, -5]);
      return { q: `f(x) = ${expr(a, b)}<br><small>ordonnée à l’origine b ?</small>`, why: `b est le nombre ajouté : b = ${nb(b)}, et f(0) = ${nb(b)}.`, choices: choixNombres(b, [a, -b, -a, a + b]) };
    },
    () => { // pourcentages
      const [t, k, txt] = pick([[20, 1.2, 'hausse de 20 %'], [15, 0.85, 'baisse de 15 %'], [30, 0.7, 'remise de 30 %'], [5, 1.05, 'hausse de 5 %'], [10, 0.9, 'baisse de 10 %'], [50, 1.5, 'hausse de 50 %']]);
      return { q: `${txt[0].toUpperCase() + txt.slice(1)}<br><small>x ↦ ? × x</small>`, why: `Une ${txt} revient à multiplier par ${nb(k)}.`, choices: choixNombres(k, [t, t / 100, 2 - k, 1 + t]) };
    },
    () => { // déterminer une fonction linéaire
      const a = pick([2, 3, 2.5, -2, 4, 1.5]), x = pick([2, 4, 6]);
      return { q: `f linéaire et f(${x}) = ${nb(a * x)}<br><small>coefficient a ?</small>`, why: `a = ${nb(a * x)} ÷ ${x} = ${nb(a)}.`, choices: choixNombres(a, [a * x * x, a * x - x, x / (a * x), -a]) };
    },
    () => { // coefficient à partir de deux points
      const a = pick([2, 3, -1, -2, 4]), b = pick([1, -1, 2, 3]), x1 = pick([1, 2]), x2 = x1 + pick([2, 3]);
      const y1 = a * x1 + b, y2 = a * x2 + b;
      return { q: `f(${x1}) = ${nb(y1)} et f(${x2}) = ${nb(y2)}<br><small>coefficient a ?</small>`, why: `a = (${nb(y2)} − ${par(y1)}) ÷ (${x2} − ${x1}) = ${nb(y2 - y1)} ÷ ${x2 - x1} = ${nb(a)}.`, choices: choixNombres(a, [y2 - y1, x2 - x1, -a, (x2 - x1) / (y2 - y1)]) };
    }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Canon à bulles d’oxygène', intro: 'Une fonction et une question apparaissent en haut. Tire sur la bulle qui porte la bonne réponse.',
    feu: '🚀 Mise à feu !', perdu: 'Plus d’oxygène !', fini: 'Fin de la mission !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch09'] = C;
})(window.MJ);
