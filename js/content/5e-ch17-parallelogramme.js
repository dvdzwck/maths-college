/* Contenu du chapitre 17 de 5e « Connaître le parallélogramme » (univers « La Station Parallélia », une station spatiale).
   Ce fichier contient :
   - MJ.Para : parallélogrammes dessinés à l'échelle (pose, fig : côtés, angle, hauteur, diagonales cotés et codés), jeux de longueurs cohérentes
     (DIAG : côtés et diagonales entiers), quadrilatères sur quadrillage qui sont ou non des parallélogrammes (debris, estPara),
     quatrième sommet dans un repère (quatre, repere), phrases vraies ou fausses (DITS), trous « aire » et « angle » ;
   - le jeu de tri (parallélogramme, rectangle, losange, carré) et les questions du jeu de bulles.
   Chaque question montre sa figure, avec les lettres et les mesures utiles (règle de David).
   À charger après MJ.Quad (6e-ch19-quadrilateres.js), MJ.Sym (5e-ch05), MJ.Angl (5e-ch09) et MJ.Aire (5e-ch08).
   Source : la leçon de David « [cours]Connaitre le parallelogramme.tex » et ses exercices (Drive, 5e, chapitre 17). */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { T } = MJ.Ciel, Z = MJ.Quad, { ang } = MJ.Angl;
  const RAD = Math.PI / 180, n1 = x => Math.round(x * 10) / 10;

  /* ================= Figures ================= */
  /* Les 4 sommets d'un parallélogramme de côtés L et l, d'angle a (en degrés) au premier sommet, centrés dans un cadre w × h (y vers le bas).
     Ordre du cours : A en bas à gauche, B en bas à droite, C en haut à droite, D en haut à gauche. */
  function pose(L, l, a, { w = 340, h = 220, m = 44, rot = 0 } = {}) {
    const t = a * RAD, r = rot * RAD, P = [[0, 0], [L, 0], [L + l * Math.cos(t), -l * Math.sin(t)], [l * Math.cos(t), -l * Math.sin(t)]].map(([x, y]) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]);
    const b = [0, 1].map(i => [Math.min(...P.map(p => p[i])), Math.max(...P.map(p => p[i]))]), k = Math.min((w - 2 * m) / (b[0][1] - b[0][0]), (h - 2 * m) / (b[1][1] - b[1][0]));
    return P.map(p => [w / 2 + (p[0] - (b[0][0] + b[0][1]) / 2) * k, h / 2 + (p[1] - (b[1][0] + b[1][1]) / 2) * k]);
  }
  /* fig({ L, l, ang, rot, m, hauteur: true | '3 cm', pied: 'H', … }) : les autres options sont celles de MJ.Quad.fig
     (noms, cotes, diag, centre, codeDiag, mes, angle, w, h, fs, classe). La hauteur est issue du quatrième sommet, sans rotation. */
  function fig(o) {
    const w = o.w || 340, h = o.h || 220, P = pose(o.L || 6, o.l || 4, o.ang || 62, { w, h, m: o.m || 44, rot: o.rot || 0 });
    const q = Object.assign({ type: 'parallelogramme', aria: 'Un parallélogramme' }, o, { w, h, P, classe: `sp-fig ${o.classe || ''}` });
    if (o.hauteur) {
      const H = [P[3][0], P[0][1]], n = o.pied || '_h';
      q.autres = { [n]: H };
      q.traits = [{ t: 's', p: [P[3], H], c: 'rouge', w: 3, dash: true }];
      if (H[0] < P[0][0] - 1) q.traits.push({ t: 's', p: [H, P[0]], c: '#8a94b0', w: 2, dash: true });
      q.droits = [[H, P[1], P[3]]];
      if (typeof o.hauteur === 'string') q.mesures = [[P[3], H, o.hauteur, 1]];
    }
    return Z.fig(q);
  }

  /* Côtés L, l et diagonales AC, BD, tous entiers : la figure reste à l'échelle quand on donne les quatre longueurs */
  const DIAG = [[7, 4, 9, 7], [7, 6, 11, 7], [9, 7, 14, 8], [9, 8, 13, 11], [11, 7, 14, 12], [10, 5, 13, 9], [13, 9, 20, 10], [13, 11, 18, 16]];
  const angDe = (L, l, d) => Math.acos((d * d - L * L - l * l) / (2 * L * l)) / RAD;
  const NOMS = ['ABCD', 'EFGH', 'KLMN', 'MNPQ', 'RSTU'];
  /* Le nom de l'angle de sommet L[i] : avec ABCD et i = 0, DAB sous son chapeau */
  const angle = (L, i) => ang(L[(i + 3) % 4] + L[i] + L[(i + 1) % 4]);
  const centre = L => pick([...'OIJ'].filter(x => !L.includes(x)));

  /* ================= Sur quadrillage ================= */
  const v = (p, q) => [q[0] - p[0], q[1] - p[1]], croix = (a, b) => a[0] * b[1] - a[1] * b[0];
  const estPara = ([a, b, c, d]) => a[0] + c[0] === b[0] + d[0] && a[1] + c[1] === b[1] + d[1];
  /* combien de paires de côtés opposés parallèles */
  const paires = ([a, b, c, d]) => (croix(v(a, b), v(d, c)) === 0 ? 1 : 0) + (croix(v(b, c), v(a, d)) === 0 ? 1 : 0);
  const convexe = P => { const s = P.map((p, i) => Math.sign(croix(v(p, P[(i + 1) % 4]), v(P[(i + 1) % 4], P[(i + 2) % 4])))); return s.every(x => x && x === s[0]); };
  const aire2 = P => Math.abs(P.reduce((s, p, i) => s + croix(p, P[(i + 1) % 4]), 0));
  const cadre = (P, W, H) => {
    const [x0, y0, x1, y1] = [0, 1].map(k => Math.min(...P.map(p => p[k]))).concat([0, 1].map(k => Math.max(...P.map(p => p[k]))));
    if (x1 - x0 > W || y1 - y0 > H || y1 - y0 < 2) return null;
    const dx = rand(0, W - x1 + x0) - x0, dy = rand(0, H - y1 + y0) - y0;
    return P.map(([x, y]) => [x + dx, y + dy]);
  };
  /* un parallélogramme à coordonnées entières (sorte : 'penche', 'rectangle' ou 'losange') */
  function paraGrille(W, H, sorte = 'penche') {
    for (;;) {
      let P;
      if (sorte === 'losange') { const a = rand(2, 3), b = rand(1, 2); if (a === b) continue; P = pick([[[0, 0], [a, -b], [2 * a, 0], [a, b]], [[0, 0], [b, -a], [2 * b, 0], [b, a]]]); }
      else {
        const u = sorte === 'rectangle' ? [rand(2, 5), 0] : [rand(2, 5), pick([0, 0, 1, -1])], t = sorte === 'rectangle' ? [0, rand(2, 4)] : [pick([-2, -1, 1, 2]), rand(2, 4)];
        P = [[0, 0], u, [u[0] + t[0], u[1] + t[1]], t];
        if (sorte === 'penche' && (u[0] * t[0] + u[1] * t[1] === 0 || Math.hypot(...u) === Math.hypot(...t))) continue;
      }
      if (aire2(P) < 8) continue;
      P = cadre(P, W, H);
      if (P) return P;
    }
  }
  /* un quadrilatère qui n'est pas un parallélogramme : trapèze (une seule paire de côtés parallèles) ou quelconque (aucune) */
  function autreGrille(W, H, trapeze) {
    for (;;) {
      const P = paraGrille(W, H, pick(['penche', 'penche', 'rectangle'])), i = rand(0, 3), k = pick([[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]]);
      P[i] = [P[i][0] + k[0], P[i][1] + k[1]];
      if (P.some(p => p[0] < 0 || p[1] < 0 || p[0] > W || p[1] > H) || !convexe(P) || aire2(P) < 7 || paires(P) !== (trapeze ? 1 : 0)) continue;
      return P;
    }
  }
  /* quatre figures dont une seule est un parallélogramme : [{ P, ok, sorte }] */
  function debris(W = 7, H = 5, nb = 4) {
    const sorte = pick(['penche', 'penche', 'penche', 'losange', 'rectangle']);
    return shuffle([{ P: paraGrille(W, H, sorte), ok: true, sorte }, ...Array.from({ length: nb - 1 }, (_, i) => ({ P: autreGrille(W, H, i % 2 === 0), ok: false, sorte: i % 2 ? 'quelconque' : 'trapeze' }))]);
  }

  /* ================= Le quatrième sommet, dans un repère =================
     quatre(W, H) → P : 4 points entiers dans l'ordre A, B, C, D (jamais plats, bien séparés). Le sommet i s'obtient avec les trois autres : P[i−1] + P[i+1] − P[i+2]. */
  function quatre(W, H, bord = 0) {
    for (;;) {
      const u = [rand(-6, 6), rand(-4, 4)], t = [rand(-6, 6), rand(-4, 4)], A = [rand(bord, W), rand(bord, H)];
      const P = [A, [A[0] + u[0], A[1] + u[1]], [A[0] + u[0] + t[0], A[1] + u[1] + t[1]], [A[0] + t[0], A[1] + t[1]]];
      if (P.some(p => p[0] < bord || p[1] < bord || p[0] > W || p[1] > H) || Math.abs(croix(u, t)) < 6 || Math.min(Math.hypot(...u), Math.hypot(...t)) < 2) continue;
      if (P.some((p, i) => P.some((q, j) => i < j && Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.9))) continue;
      return P;
    }
  }
  const quatrieme = (P, i) => [0, 1].map(k => P[(i + 3) % 4][k] + P[(i + 1) % 4][k] - P[(i + 2) % 4][k]);
  /* « 2 vers la droite et 3 vers le haut » */
  const chemin = (p, q) => { const [x, y] = v(p, q); return [x && `${Math.abs(x)} vers la ${x > 0 ? 'droite' : 'gauche'}`, y && `${Math.abs(y)} vers le ${y > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(' et '); };
  /* quadrillage de MJ.Sym avec ses deux axes gradués */
  function repere(W, H, o = {}) {
    const G = MJ.Sym.plan(W, H, Object.assign({ K: 34, M: 40, fs: 21, trait: '#c5cfe6' }, o)), c = o.axe || '#4a5680';
    G.brut(`<path d="M${G.X(0)} ${G.Y(0)} H${G.X(W) + 16} m-9 -6 l9 6 l-9 6 M${G.X(0)} ${G.Y(0)} V${G.Y(H) - 16} m-6 9 l6 -9 l6 9" fill="none" stroke="${c}" stroke-width="2.6"/>`, 'bas');
    const t = (x, y, n) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="700" fill="${c}" class="ob-mes" stroke="none">${n}</text>`;
    let s = t(G.X(0) - 13, G.Y(0) + 20, 0);
    for (let i = 1; i <= W; i++) s += t(G.X(i), G.Y(0) + 21, i);
    for (let j = 1; j <= H; j++) s += t(G.X(0) - 15, G.Y(j) + 6, j);
    return G.brut(s, 'bas');
  }
  /* direction (en degrés, y vers le haut) pour écrire le nom d'un sommet à l'extérieur de la figure */
  const dehors = (P, p) => { const m = [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2]; return Math.atan2(p[1] - m[1], p[0] - m[0]) / RAD; };

  /* ================= Phrases vraies ou fausses ================= */
  const DITS = {
    prop: [
      ['Les côtés opposés d’un parallélogramme ont la même longueur.', true, 'C’est une propriété du parallélogramme.'],
      ['Les angles opposés d’un parallélogramme ont la même mesure.', true, 'C’est une propriété du parallélogramme.'],
      ['Les diagonales d’un parallélogramme ont le même milieu.', true, 'Ce milieu est le centre du parallélogramme.'],
      ['Un parallélogramme a un centre de symétrie.', true, 'C’est le point où ses diagonales se coupent.'],
      ['Si les diagonales d’un quadrilatère ont le même milieu, c’est un parallélogramme.', true, 'C’est la propriété réciproque.'],
      ['Les diagonales d’un parallélogramme ont toujours la même longueur.', false, 'C’est vrai seulement dans un rectangle (ou un carré).'],
      ['Un parallélogramme a toujours un axe de symétrie.', false, 'Il a un centre de symétrie, mais pas toujours d’axe.'],
      ['Deux angles consécutifs d’un parallélogramme sont toujours égaux.', false, 'Leur somme vaut 180°. Ce sont les angles opposés qui sont égaux.']
    ],
    fam: [
      ['Tout rectangle est un parallélogramme.', true, 'Ses côtés opposés sont parallèles.'],
      ['Tout losange est un parallélogramme.', true, 'Ses côtés opposés sont parallèles.'],
      ['Tout carré est un losange.', true, 'Un carré a 4 côtés de même longueur.'],
      ['Tout parallélogramme est un rectangle.', false, 'Un parallélogramme n’a pas toujours d’angle droit.'],
      ['Tout parallélogramme est un losange.', false, 'Ses 4 côtés n’ont pas toujours la même longueur.'],
      ['Les diagonales d’un rectangle sont toujours perpendiculaires.', false, 'Elles ont la même longueur. Elles sont perpendiculaires dans un losange.'],
      ['Un parallélogramme qui a un angle droit est un rectangle.', true, 'Ses 4 angles sont alors droits.']
    ]
  };
  /* Indices sur la nature d'un parallélogramme : [phrase courte, nature, explication] */
  const INDICES = [
    ['diagonales de même longueur', 'rectangle', 'Un parallélogramme dont les diagonales ont la même longueur est un rectangle.'],
    ['un angle droit', 'rectangle', 'Un parallélogramme qui a un angle droit est un rectangle.'],
    ['diagonales perpendiculaires', 'losange', 'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.'],
    ['deux côtés consécutifs égaux', 'losange', 'Un parallélogramme qui a deux côtés consécutifs égaux est un losange.'],
    ['diagonales perpendiculaires et de même longueur', 'carre', 'Même longueur : rectangle. Perpendiculaires : losange. Les deux à la fois : c’est un carré.'],
    ['un angle droit et deux côtés consécutifs égaux', 'carre', 'Rectangle et losange à la fois : c’est un carré.']
  ];

  /* ================= Réponses tapées ================= */
  const aire = (x, msgs = {}) => MJ.Aire.nb(x, msgs, { genre: 'A' }), long = (x, msgs = {}) => MJ.Aire.nb(x, msgs, { genre: 'L' }), deg = (x, msgs) => MJ.Angl.mes(x, msgs);

  MJ.Para = { pose, fig, DIAG, angDe, NOMS, angle, centre, estPara, paires, paraGrille, autreGrille, debris, quatre, quatrieme, chemin, repere, dehors, DITS, INDICES, aire, long, deg };

  /* ================= Données du chapitre ================= */
  const C = {};
  const NAT = { para: 'parallélogramme', rectangle: 'rectangle', losange: 'losange', carre: 'carré' };

  /* ---------- Glisser-déposer : quel sas ? ---------- */
  C.triCategories = [
    { id: 'para', label: 'Parallélogramme', hint: 'sans rien de plus' },
    { id: 'rectangle', label: 'Rectangle', hint: 'angles droits' },
    { id: 'losange', label: 'Losange', hint: '4 côtés égaux' },
    { id: 'carre', label: 'Carré', hint: 'les deux à la fois' }
  ];
  const mini = (type, code, rot = 0) => { const [a, b] = type === 'carre' ? [33, 33] : type === 'losange' ? [52, 33] : [50, 31]; return Z.fig(Object.assign({ type, a, b, rot, w: 146, h: 104, fond: false, classe: 'kt-mini' }, code)); };
  const miniP = code => fig(Object.assign({ L: 6, l: 3.6, ang: pick([60, 115]), w: 146, h: 104, m: 13, fs: 17, fond: false, classe: 'kt-mini' }, code));
  const MESSAGES = {
    para: [['Mes côtés opposés sont parallèles, et c’est tout !', 'C’est la définition du parallélogramme, sans rien de plus'], ['Mes côtés mesurent 6 m, 4 m, 6 m et 4 m, et j’ai un angle de 70°', 'Côtés opposés égaux, mais ni angle droit, ni 4 côtés égaux'], ['Mes diagonales de 5 m et 8 m ont le même milieu. Elles ne sont pas perpendiculaires', 'Même milieu, mais ni même longueur, ni perpendiculaires']],
    rectangle: [['Parallélogramme, avec des diagonales de 9 m toutes les deux, non perpendiculaires', 'Même milieu et même longueur, sans être perpendiculaires'], ['Parallélogramme de côtés 7 m et 3 m, avec un angle droit', 'Un angle droit suffit, et les 4 côtés ne sont pas égaux']],
    losange: [['Parallélogramme, avec des diagonales de 4 m et 9 m, perpendiculaires', 'Diagonales perpendiculaires, mais pas de même longueur'], ['Parallélogramme : deux côtés consécutifs de 5 m et un angle de 60°', 'Deux côtés consécutifs égaux, mais pas d’angle droit']],
    carre: [['Losange avec un angle droit', 'Losange et rectangle à la fois'], ['Rectangle avec des diagonales perpendiculaires', 'Rectangle et losange à la fois'], ['Parallélogramme : diagonales de 6 m toutes les deux, perpendiculaires', 'Diagonales de même longueur et perpendiculaires']]
  };
  C.triItems = function (count = 12) {
    const items = [], fin = { para: 'c’est un parallélogramme, sans plus.', rectangle: 'c’est un rectangle.', losange: 'c’est un losange.', carre: 'c’est un carré.' };
    const add = (cat, html, w) => items.push({ cat, html, why: `${w} : ${fin[cat]}` });
    add('para', miniP({ cotes: true }), 'Les côtés opposés ont la même longueur');
    add('para', miniP({ diag: true, codeDiag: true }), 'Les diagonales ont le même milieu, mais pas la même longueur');
    ['rectangle', 'losange', 'carre'].forEach(n => shuffle(Z.PREUVES[n]).slice(0, 2).forEach(([code, why]) => items.push({ cat: n, why, html: mini(n, code, n === 'carre' ? pick([0, 45]) : pick([0, 0, 12, -12])) })));
    Object.keys(MESSAGES).forEach(n => { const [t, w] = pick(MESSAGES[n]); add(n, `<span class="sp-dit">${t}</span>`, w); });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tous les modules sont à bord !', parfait: 'Sans aucune erreur : manœuvre parfaite !', reste: 'Modules', unite: 'module',
    consigne: 'Ce sont tous des parallélogrammes. Glisse chaque module dans le sas qui a le nom le plus précis.', choisir: 'Choisis maintenant un sas.', rate: 'Pas ce sas !', nomCible: 'Sas'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => { const n = t.replace(/<[^>]*>/g, '').length; return `<span class="sp-bul${n > 8 ? ' sp-petit' : ''}">${t}</span>`; };
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const Q = (t, f = '') => `<div class="sp-bul-q">${f}<span>${T(t)}</span></div>`;
  const B = o => fig(Object.assign({ w: 300, h: 180, m: 38, fs: 26, classe: 'sp-fig-bul' }, o)), S = s => T(`$[${s}]$`);
  const U = (L, u) => L.filter(x => x > 0).map(x => `${dec(x)} ${u}`), oui = (ok, a = 'vrai', c = 'faux') => choix(ok ? a : c, [a, c]);
  const nom = () => pick(NOMS);
  const QB = [
    () => { const N = nom(), s = pick(Z.cotes(N)); return { q: Q(`Côté parallèle à $[${s}]$ ?`, B({ noms: N })), why: `Les côtés opposés [${s}] et [${Z.oppose(N, s)}] sont parallèles.`, choices: choix(S(Z.oppose(N, s)), [...Z.consecutifs(N, s), ...Z.diags(N)].map(S)) }; },
    () => { const N = nom(), O = centre(N); return { q: Q('Le centre du parallélogramme ?', B({ noms: N, diag: true, centre: O })), why: `Le centre est le point où les diagonales se coupent : ${O}.`, choices: choix(T(`$${O}$`), [...N].map(x => T(`$${x}$`))) }; },
    () => { const [L, l, d, e] = pick(DIAG.filter(x => x[2] % 2 === 0)), N = nom(), O = centre(N); return { q: Q(`$${N[0]}${N[2]}$ = ${d} m. $${O}${N[0]}$ = ?`, B({ L, l, ang: angDe(L, l, d), noms: N, diag: true, centre: O })), why: `${O} est le milieu de [${N[0]}${N[2]}] : ${d} ÷ 2 = ${d / 2} m.`, choices: choix(`${d / 2} m`, U([d, 2 * d, d / 2 + 1, d / 2 - 1], 'm')) }; },
    () => { const [L, l, d, e] = pick(DIAG.filter(x => x[3] % 2 === 0)), N = nom(), O = centre(N); return { q: Q(`$${O}${N[1]}$ = ${e / 2} m. $${N[1]}${N[3]}$ = ?`, B({ L, l, ang: angDe(L, l, d), noms: N, diag: true, centre: O })), why: `${O} est le milieu de [${N[1]}${N[3]}] : ${e / 2} × 2 = ${e} m.`, choices: choix(`${e} m`, U([e / 2, e / 4, e + 2, e - 2], 'm')) }; },
    () => { const [L, l] = pick(DIAG), N = nom(), h = Math.random() < .5; return { q: Q(`$${h ? N[2] + N[3] : N[0] + N[3]}$ = ?`, B({ L, l, noms: N, mes: { [N[0] + N[1]]: `${L} m`, [N[1] + N[2]]: `${l} m` }, m: 46 })), why: `Les côtés opposés ont la même longueur : ${h ? L : l} m.`, choices: choix(`${h ? L : l} m`, U([h ? l : L, L + l, L - l + 10, 2 * l], 'm')) }; },
    ...[0, 1].map(k => () => { const a = pick([50, 60, 70, 80, 110, 120]), N = nom(); return { q: Q('Angle « ? »', B({ ang: a, noms: N, angle: { [N[0]]: `${a}°`, [N[k ? 1 : 2]]: '?' } })), why: k ? `Angles consécutifs : 180 − ${a} = ${180 - a}°.` : `Les angles opposés ont la même mesure : ${a}°.`, choices: choix(`${k ? 180 - a : a}°`, [`${k ? a : 180 - a}°`, '90°', `${a / 2}°`, '180°']) }; }),
    () => { const [L, l] = pick([[6, 4], [7, 3], [5, 4], [8, 6], [6, 3], [9, 6], [12, 8]]); return { q: Q('Périmètre ?', B({ L, l, noms: 'ABCD', mes: { AB: `${L} m`, BC: `${l} m` }, m: 46 })), why: `2 × (${L} + ${l}) = ${2 * (L + l)} m.`, choices: choix(`${2 * (L + l)} m`, U([L + l, L * l, 2 * L + l, 2 * (L + l) + 2], 'm')) }; },
    () => { const [L, h] = pick([[5, 3], [6, 4], [7, 2], [8, 3], [9, 2], [10, 4], [6, 5]]); return { q: Q('Aire ?', B({ L, l: h / Math.sin(65 * RAD), ang: 65, noms: 'ABCD', hauteur: `${h} m`, mes: { AB: `${L} m` }, m: 40 })), why: `Base × hauteur : ${L} × ${h} = ${L * h} m².`, choices: choix(`${L * h} m²`, [L + h, 2 * (L + h), L * h + L, L * h - h].map(x => `${x} m²`)) }; },
    () => { const [L, h] = pick([[5, 3], [6, 4], [7, 2], [8, 3], [9, 2], [10, 4]]); return { q: Q(`Base ${L} m, aire ${L * h} m². Hauteur ?`, B({ L, l: h / Math.sin(65 * RAD), ang: 65, noms: 'ABCD', hauteur: '?', mes: { AB: `${L} m` }, m: 40 })), why: `Hauteur = aire ÷ base : ${L * h} ÷ ${L} = ${h} m.`, choices: choix(`${h} m`, U([L * h - L, h + 1, h + 2, L], 'm')) }; },
    ...INDICES.map(([t, n, w]) => () => ({ q: Q(`Un parallélogramme avec ${t}, c’est un…`), why: w, choices: choix(NAT[n], ['rectangle', 'losange', 'carré', 'trapèze']) })),
    ...['prop', 'prop', 'fam', 'fam'].map(k => () => { const [t, ok, w] = pick(DITS[k].filter(x => x[0].length < 72)); return { q: Q(t), why: w, choices: oui(ok) }; })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles d’apesanteur', intro: 'Une question apparaît en haut. Vise la bulle d’eau qui porte la bonne réponse avec le jet d’Orbi.', feu: '💧 Ouvrir le jet !', perdu: 'Le réservoir est vide !', fini: 'Retour de la gravité !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire, et [AB] = [BA].';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch17'] = C;
})(window.MJ);
