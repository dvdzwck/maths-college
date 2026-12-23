/* Contenu du chapitre 9 de 6e « Les angles » (univers « Le Skatepark des angles »).
   Ce fichier contient :
   - MJ.Skate : figures à l'échelle bâties sur MJ.Angl (5e, chapitre 9, à charger avant) : angle simple (figAngle), triangle ou
     quadrilatère aux angles marqués ou à toucher (figPoly, tirePoly), deux angles aux côtés de longueurs différentes (planches),
     bissectrice codée (figBis), rapporteur à deux échelles (rapporteur, figRap), horloge (horloge) ; nature d'un angle (nature)
     et nature tapée (nat) ; le skateur qui descend une planche (rider) ;
   - le jeu de tri (aigu, droit, obtus, plat) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David).
   Source : la leçon de David « [cours]Les angles.tex », ses exercices et ses questions flash (Drive, 6e, chapitre 9). */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ang, dessin, mot, ROUGE, BLEU, VERT, INK } = MJ.Angl;
  const RAD = Math.PI / 180, P0 = [0, 0];
  const n1 = x => Math.round(x * 10) / 10;
  const it = t => `<span class="cf-v">${t}</span>`;
  /* demi-droite [Ox), lettres en italique */
  const dd = (o, x) => `<span class="nowrap">[${it(o + x)})</span>`;

  /* ================= Nature d'un angle ================= */
  const nature = a => (a < 90 ? 'aigu' : a === 90 ? 'droit' : a < 180 ? 'obtus' : 'plat');
  const POURQUOI = { aigu: 'entre 0° et 90°', droit: 'exactement 90°', obtus: 'entre 90° et 180°', plat: 'exactement 180°' };
  const dire = a => `${a}° : ${POURQUOI[nature(a)]}, c’est un angle ${nature(a)}.`;
  const nat = n => mot([n, `un angle ${n}`, `angle ${n}`, `${n}s`], { [n === 'aigu' ? 'obtus' : 'aigu']: 'Compare avec l’angle droit : aigu, c’est plus petit que 90° ; obtus, c’est plus grand.' });

  /* ================= Figures ================= */
  /* Un angle : a, rot, L ou [L1, L2], noms : ['x', 'O', 'y'], txt : mesure écrite, pts : ['A', 'B'] points placés sur les côtés */
  function figAngle({ a, rot = 0, L = 125, noms, txt, pts, c = ROUGE, r = 34, fs = 18, classe = '', aria }) {
    const F = dessin(fs), [l1, l2] = [].concat(L, L), N = noms || [];
    F.secteur(P0, rot, rot + a, { txt, c, r, droit: a === 90 });
    F.rayon(P0, rot, l1, { nom: N[0] }).rayon(P0, rot + a, l2, { nom: N[2] });
    if (N[1] || a === 180) F.point(P0, N[1] || '', rot + a / 2 + 180);
    if (pts) { F.point(F.vers(P0, rot, l1 * .68), pts[0], rot - 90); F.point(F.vers(P0, rot + a, l2 * .68), pts[1], rot + a + 90); }
    return F.svg({ classe, aria: aria || (noms ? `Un angle de sommet ${N[1]}` : 'Un angle') });
  }

  /* Polygone : pts { A: [x, y]… } dans l'ordre, traits en plus (diagonales), marques : [{ t: 'ABC', c, txt, n, r }], clic : secteurs à toucher */
  const deg = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / RAD;
  function figPoly({ pts, plus = [], marques = [], fs = 20, classe = '', centre, aria }) {
    const F = dessin(fs), noms = Object.keys(pts), n = noms.length;
    marques.forEach(m => {
      const [p, s, q] = [...m.t].map(x => pts[x]);
      let a = deg(s, p), b = deg(s, q);
      if (((b - a) % 360 + 360) % 360 > 180) [a, b] = [b, a];
      F.secteur(s, a, a + ((b - a) % 360 + 360) % 360, { txt: m.txt, c: m.c || ROUGE, r: m.r || 30, n: m.n, op: m.op, w: m.w });
    });
    const seg = (a, b) => { const p = pts[a], q = pts[b]; F.ligne(p, deg(p, q), 0, Math.hypot(q[0] - p[0], q[1] - p[1])); };
    if (centre) noms.filter(x => x !== centre).forEach(x => seg(centre, x)); else noms.forEach((x, i) => seg(x, noms[(i + 1) % n]));
    plus.forEach(([a, b]) => seg(a, b));
    const g = noms.reduce((s, x) => [s[0] + pts[x][0] / n, s[1] + pts[x][1] / n], [0, 0]);
    noms.forEach(x => F.point(pts[x], x, x === centre ? deg(g, pts[x]) : deg(centre ? pts[centre] : g, pts[x])));
    return F.svg({ classe, aria: aria || `Une figure avec les points ${noms.join(', ')}` });
  }
  /* Une figure au hasard et la liste de ses angles : { pts, plus, centre, angles: ['ABC'…] } (la lettre du milieu est le sommet) */
  const FORMES = {
    triangle: [[[0, 0], [190, 16], [76, 135]], [[0, 0], [180, -12], [120, 120]], [[0, 0], [170, 0], [30, 140]]],
    quadri: [[[0, 0], [175, 18], [206, 135], [36, 118]], [[0, 0], [190, 0], [150, 125], [20, 110]]],
    diagonale: [[[0, 0], [175, -6], [214, 122], [48, 142]], [[0, 0], [170, -20], [205, 130], [30, 148]]],
    eventail: [[[0, 0], [165, -10], [128, 96], [18, 158], [-105, 112]], [[0, 0], [160, 14], [92, 130], [-42, 146]]]
  };
  const lettres = n => shuffle([...'ABCDEFGHKLMNPRST']).slice(0, n);
  function tirePoly(type) {
    const f = pick(FORMES[type]), t = rand(-16, 16) * RAD, m = pick([1, -1]), N = lettres(f.length), pts = {}, L = f.length;
    f.forEach(([x, y], i) => { x *= m; pts[N[i]] = [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; });
    if (type === 'eventail') return { pts, centre: N[0], plus: [], angles: N.slice(2).map((x, i) => N[i + 1] + N[0] + x) };
    if (type === 'diagonale') return { pts, plus: [[N[0], N[2]]], angles: [N[1] + N[0] + N[2], N[2] + N[0] + N[3], N[0] + N[1] + N[2], N[1] + N[2] + N[0], N[0] + N[2] + N[3], N[2] + N[3] + N[0]] };
    return { pts, plus: [], angles: N.map((x, i) => N[(i + L - 1) % L] + x + N[(i + 1) % L]) };
  }
  const envers = t => [...t].reverse().join('');

  /* Un angle fait de deux planches, dans un cadre fixe (la longueur des côtés compte à l'œil) */
  function planches({ a, rot = 0, L = 110, c = '#d9984f', txt = '', w = 260, h = 230, aria }) {
    const [l1, l2] = [].concat(L, L), pt = (t, k) => [k * Math.cos(t * RAD), -k * Math.sin(t * RAD)];
    const A = pt(rot, l1), B = pt(rot + a, l2), xs = [0, A[0], B[0]], ys = [0, A[1], B[1]];
    const ox = w / 2 - (Math.min(...xs) + Math.max(...xs)) / 2, oy = h / 2 - (Math.min(...ys) + Math.max(...ys)) / 2, r = Math.min(30, Math.min(l1, l2) * .6);
    const p = q => `${n1(q[0])} ${n1(q[1])}`, D = `M${p(A)} L0 0 L${p(B)}`, m = pt(rot + a / 2, r + 24);
    return `<svg class="sk-planches" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria || 'Un angle formé par deux planches'}"><g transform="translate(${n1(ox)} ${n1(oy)})"><path d="M0 0 L${p(pt(rot, r))} A${r} ${r} 0 0 0 ${p(pt(rot + a, r))} Z" fill="#ff5d4a55" stroke="#c22f1d" stroke-width="3"/><path d="${D}" fill="none" stroke="#1f2540" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${txt ? `<text x="${n1(m[0])}" y="${n1(m[1] + 9)}" text-anchor="middle" font-size="26" class="cf-mes" fill="#c22f1d">${txt}</text>` : ''}</g></svg>`;
  }

  /* Bissectrice [Oz) : a1 et a2 (égaux si c'en est une), t1, t2 : mesures écrites, code : même symbole sur les deux angles */
  function figBis({ a1, a2 = a1, t1, t2, rot = 0, noms = ['x', 'z', 'y'], S = 'O', code = a1 === a2, fs = 18, classe = '', L = 130 }) {
    const F = dessin(fs), m = rot + a1;
    [[rot, m, t1, ROUGE], [m, m + a2, t2, BLEU]].forEach(([a, b, t, c]) => { F.secteur(P0, a, b, { txt: t, c: code ? VERT : c, r: 46 }); if (code) F.secteur(P0, a, b, { c: VERT, r: 40, op: 0 }); });
    F.rayon(P0, rot, L, { nom: noms[0] }).rayon(P0, m, L + 8, { nom: noms[1], c: ROUGE }).rayon(P0, m + a2, L, { nom: noms[2] }).point(P0, S, rot + (a1 + a2) / 2 + 180);
    return F.svg({ classe, aria: `Une demi-droite [${S}${noms[1]}) partage l’angle ${noms[0]}${S}${noms[2]} en deux angles` });
  }

  /* ================= Rapporteur =================
     Centre en (0, 0), y vers le bas. Échelle bleue (extérieure) : 0 à droite ; échelle orange (intérieure) : 0 à gauche. */
  const R = 230, ECH = { d: '#1864ab', g: '#b8400a' };
  function rapporteur() {
    const p = (a, k) => `${n1(k * Math.cos(a * RAD))} ${n1(-k * Math.sin(a * RAD))}`;
    let fins = '', gros = '', txt = '';
    for (let a = 0; a <= 180; a++) { const d = `M${p(a, R)} L${p(a, R - (a % 10 === 0 ? 20 : a % 5 === 0 ? 15 : 9))} `; if (a % 5) fins += d; else gros += d; }
    for (let a = 0; a <= 180; a += 10) {
      const lab = (k, t, c, fs) => { const [x, y] = p(a, k).split(' '); return `<text x="${x}" y="${y}" dy=".35em" transform="rotate(${90 - a} ${x} ${y})" text-anchor="middle" font-size="${fs}" fill="${c}">${t}</text>`; };
      if (a % 180) txt += lab(R - 35, a, ECH.d, 19) + lab(R - 66, 180 - a, ECH.g, 17);
    }
    /* 0 et 180 s'écrivent sous la ligne de base, pour ne pas être cachés par le côté de l'angle */
    [[1, 0], [-1, 180]].forEach(([s, a]) => { txt += `<text x="${s * (R - 26)}" y="20" text-anchor="middle" font-size="19" fill="${ECH.d}">${a}</text><text x="${s * (R - 68)}" y="20" text-anchor="middle" font-size="17" fill="${ECH.g}">${180 - a}</text>`; });
    return `<g class="sk-rap"><path d="M${-R} 0 A${R} ${R} 0 0 1 ${R} 0 V27 H${-R} Z" fill="#fffbe0" fill-opacity=".94" stroke="#6d6a55" stroke-width="2.5"/><path d="M${-R + 52} 0 A${R - 52} ${R - 52} 0 0 1 ${R - 52} 0" fill="none" stroke="#c9c39a" stroke-width="1.5"/><path d="${fins}" stroke="#8a8670" stroke-width="1"/><path d="${gros}" stroke="#3a3830" stroke-width="2"/><path d="M${-R} 0 H${R}" stroke="#8a8670" stroke-width="1.5"/>${txt}<circle r="4" fill="#c22f1d"/></g>`;
  }
  /* direction (0 à 180, sens inverse des aiguilles d'une montre) du second côté : sens 'd' = [Ox) à droite, 'g' = à gauche */
  const dirRap = (a, sens) => (sens === 'd' ? a : 180 - a);
  /* Rapporteur posé sur l'angle xOy : a (null : second côté absent), sens, noms, reps : [{ a (direction), nom }] repères au bord,
     arc : montre l'arc et l'échelle à lire, plus : SVG ajouté par-dessus */
  function figRap({ a, sens = 'd', noms = ['x', 'O', 'y'], reps = [], arc, plus = '', classe = '', fond = '' }) {
    const s = sens === 'd' ? 1 : -1, c = ECH[sens], t = a == null ? 0 : dirRap(a, sens), p = (k, u = t) => [n1(k * Math.cos(u * RAD)), n1(-k * Math.sin(u * RAD))];
    const nom = (x, y, n) => `<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="30" class="cf-nom" fill="${INK}">${n}</text>`;
    const cote = (x, y) => `<path d="M0 0 L${x} ${y}" stroke="#1f2540" stroke-width="3.5" stroke-linecap="round"/>`;
    let o = cote(262 * s, 0) + nom(280 * s, 0, noms[0]) + nom(0, 44, noms[1]);
    if (a != null) o += cote(...p(262)) + nom(...p(282), noms[2]);
    if (arc && a != null) { const r = 118, [x, y] = p(r); o = `<path d="M${r * s} 0 A${r} ${r} 0 0 ${s > 0 ? 0 : 1} ${x} ${y}" fill="none" stroke="${c}" stroke-width="7"/>${o}`; }
    o += reps.map(q => { const [x, y] = p(R + 4, q.a), [u, v] = p(R + 30, q.a); return `<circle cx="${x}" cy="${y}" r="7" fill="#e03131" stroke="#fff" stroke-width="2"/>${nom(u, v, q.nom)}`; }).join('');
    return `<svg class="sk-figrap ${classe}" viewBox="-300 -304 600 368" role="img" aria-label="Un rapporteur posé sur un angle de sommet ${noms[1]}">${fond}${rapporteur()}${o}${plus}</svg>`;
  }
  const NOMECH = { d: 'bleue', g: 'orange' };

  /* Le skateur qui descend une planche de direction t (0 à 180) jusqu'à la distance d1 du sommet */
  function rider(src, t, { d0 = 226, d1 = 70, k = 92 } = {}) {
    const g = t > 90, s = g ? -1 : 1;
    return `<g transform="rotate(${g ? 180 - t : -t})"><g class="sk-glisse" style="--d0:${s * d0}px;--d1:${s * d1}px"><image href="${src}" x="${-k / 2}" y="${-k - 2}" width="${k}" height="${k}"/></g></g>`;
  }

  /* ================= Horloge ================= */
  const MESH = h => { const e = h % 12; return 30 * Math.min(e, 12 - e); };
  /* horloge(h) : heure pile ; h null : petite aiguille absente ; arc : montre l'angle ; clic : les heures 1 à 11 se touchent */
  function horloge(h, { arc, clic, faux, classe = '' } = {}) {
    const p = (k, u) => [n1(k * Math.sin(u * 30 * RAD)), n1(-k * Math.cos(u * 30 * RAD))];
    let o = '';
    if (arc && h != null) {
      const [u, v] = h <= 6 ? [0, h] : [h, 12], [x1, y1] = p(44, u), [x2, y2] = p(44, v);
      o += `<path d="M0 0 L${x1} ${y1} A44 44 0 0 1 ${x2} ${y2} Z" fill="#ff5d4a66" stroke="#c22f1d" stroke-width="3"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const [x, y] = p(94, i), [a, b] = p(112, i), [c, d] = p(120, i);
      o += `<path d="M${a} ${b} L${c} ${d}" stroke="#1f2540" stroke-width="4" stroke-linecap="round"/>`;
      const t = `<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="24" font-weight="800" fill="${faux === i ? '#c22f1d' : '#1f2540'}">${i}</text>`;
      o += clic && i < 12 ? `<g class="sk-heure" data-n="${i}" role="button" tabindex="0" aria-label="${i} heures"><circle cx="${x}" cy="${y}" r="21"/>${t}</g>` : t;
    }
    const main = (k, u, w, c) => { const [x, y] = p(k, u); return `<path d="M0 0 L${x} ${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    o += main(74, 0, 6, '#1f2540') + (h == null ? '' : main(52, h, 9, '#0b7a75')) + '<circle r="7" fill="#1f2540"/>';
    return `<svg class="sk-horloge ${classe}" viewBox="-136 -136 272 272" role="img" aria-label="${h == null ? 'Une horloge sans petite aiguille' : `Une horloge à ${h} heure${h > 1 ? 's' : ''}`}"><circle r="129" fill="#fffef7" stroke="#1f2540" stroke-width="9"/>${o}</svg>`;
  }
  const ecarts = h => { const e = MESH(h) / 30; return `De 12 à ${h}, il y a ${e} écart${e > 1 ? 's' : ''} d’une heure : ${e} × 30° = ${30 * e}°.`; };

  MJ.Skate = { it, dd, ang, nature, POURQUOI, dire, nat, figAngle, figPoly, tirePoly, envers, lettres, planches, figBis, rapporteur, figRap, dirRap, R, ECH, NOMECH, rider, horloge, MESH, ecarts };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : aigu, droit, obtus ou plat ? ---------- */
  C.triCategories = [
    { id: 'aigu', label: 'aigu', hint: 'plus petit que 90°' },
    { id: 'droit', label: 'droit', hint: '90°' },
    { id: 'obtus', label: 'obtus', hint: 'entre 90° et 180°' },
    { id: 'plat', label: 'plat', hint: '180°' }
  ];
  const TIRE = { aigu: () => pick([8, 25, 38, 47, 60, 72]), droit: () => 90, obtus: () => pick([95, 110, 120, 135, 150, 170]), plat: () => 180 };
  /* pour une figure sans mesure : nettement aigu ou obtus */
  const VU = { aigu: () => pick([25, 35, 45, 55]), droit: () => 90, obtus: () => pick([115, 125, 135, 150]), plat: () => 180 };
  const HEURE = { aigu: [1, 2, 10, 11], droit: [3, 9], obtus: [4, 5, 7, 8], plat: [6] };
  C.triItems = function (count = 12) {
    const items = [];
    ['aigu', 'droit', 'obtus', 'plat'].forEach(cat => {
      const m = TIRE[cat](), v = VU[cat](), hh = pick(HEURE[cat]);
      items.push(
        { cat, html: `<b class="sk-gros">${m}°</b>`, why: dire(m) },
        { cat, html: figAngle({ a: v, rot: cat === 'droit' ? pick([0, 90, 25]) : pick([0, 0, 20, -15, 40]), L: 92, classe: 'sk-fig-tri' }), why: cat === 'droit' ? 'Le petit carré code un angle droit.' : cat === 'plat' ? 'Les deux côtés sont dans le prolongement l’un de l’autre : angle plat.' : `L’ouverture est plus ${cat === 'aigu' ? 'petite' : 'grande'} qu’un angle droit : angle ${cat}.` },
        { cat, html: horloge(hh, { arc: true, classe: 'sk-horl-tri' }), why: `${ecarts(hh)} Angle ${cat}.` });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = i => i.why;
  C.triTextes = {
    titre: 'Le skatepark est prêt !', parfait: 'Aucune erreur : tu es la star du skatepark !', reste: 'Autocollants', unite: 'autocollant',
    consigne: 'Aigu, droit, obtus ou plat ? Glisse chaque autocollant sur le bon module.', choisir: 'Choisis maintenant un module.', rate: 'Pas ce module !', nomCible: 'Module'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = (t, petit) => `<span class="sk-bul${petit ? ' sk-petit' : ''}">${t}</span>`;
  const choix = (bon, faux, petit) => shuffle([{ html: b(bon, petit), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f, petit), good: false }))]);
  const degs = (bon, faux) => choix(`${bon}°`, faux.filter(x => x > 0).map(x => `${x}°`));
  const Q = (t, f = '') => `<div class="sk-bul-q">${f}<span>${t}</span></div>`;
  const NATS = ['aigu', 'droit', 'obtus', 'plat'];
  const QB = [
    () => { const [x, y, z] = lettres(3); return { q: Q(`Le sommet de l’angle ${ang(x + y + z)} est…`), why: `La lettre du sommet est toujours au milieu : ${y}.`, choices: choix(it(y), [x, z].map(it)) }; },
    () => { const [x, y, z] = lettres(3); return { q: Q(`Quel autre nom pour l’angle ${ang(x + y + z)} ?`), why: `Le sommet ${y} reste au milieu : ${ang(z + y + x)}.`, choices: choix(ang(z + y + x), [ang(y + x + z), ang(x + z + y), ang(z + x + y)]) }; },
    () => { const m = pick([15, 38, 45, 72, 89, 91, 100, 120, 135, 165]); return { q: Q(`Un angle de ${m}° est…`), why: dire(m), choices: choix(nature(m), NATS, true) }; },
    () => { const n = pick(['aigu', 'droit', 'obtus', 'plat']), a = VU[n](); return { q: Q('Cet angle est…', figAngle({ a, rot: pick([0, 15, 30]), L: 95, classe: 'sk-fig-bul' })), why: `Son ouverture : ${POURQUOI[n]}. Angle ${n}.`, choices: choix(n, NATS, true) }; },
    () => ({ q: Q('Un angle droit mesure…'), why: 'Un angle droit mesure 90°.', choices: degs(90, [180, 45, 100, 60]) }),
    () => ({ q: Q('Un angle plat mesure…'), why: 'Un angle plat mesure 180°.', choices: degs(180, [90, 100, 360, 120]) }),
    () => { const hh = pick([1, 2, 3, 4, 5, 6]); return { q: Q('Quel angle forment les aiguilles ?', horloge(hh, { arc: true, classe: 'sk-horl-bul' })), why: ecarts(hh), choices: degs(MESH(hh), [30, 60, 90, 120, 150, 180]) }; },
    () => { const n = pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 120, 140]); return { q: Q(`La bissectrice d’un angle de ${n}° le partage en deux angles de…`), why: `La moitié : ${n} ÷ 2 = ${n / 2}°.`, choices: degs(n / 2, [2 * n, n, n / 2 + 10, n / 2 + 5]) }; },
    () => { const n = pick([10, 15, 20, 25, 30, 35, 40, 45]); return { q: Q(`${dd('O', 'z')} est la bissectrice de ${ang('xOy')} et ${ang('xOz')} = ${n}°. Donc ${ang('xOy')} = ?`), why: `Le double : 2 × ${n} = ${2 * n}°.`, choices: degs(2 * n, [n, n + 10, 2 * n + 10, 90 - n].filter(x => x !== 2 * n)) }; },
    () => { const m = pick([110, 120, 130, 140, 150, 160]); return { q: Q(`Tom lit ${m}° pour un angle aigu : mauvaise échelle ! La mesure est…`), why: `L’autre échelle donne 180 − ${m} = ${180 - m}°.`, choices: degs(180 - m, [m, 190 - m, 90, 170 - m]) }; },
    () => ({ q: Q('On place le centre du rapporteur sur…'), why: 'Le centre du rapporteur va sur le sommet de l’angle.', choices: choix('le sommet', ['un côté', 'l’arc', 'le bout d’un côté'], true) }),
    () => ({ q: Q('On prolonge les côtés d’un angle. Sa mesure…'), why: 'La grandeur d’un angle ne dépend pas de la longueur de ses côtés.', choices: choix('ne change pas', ['augmente', 'diminue', 'double'], true) }),
    () => { const [x, y, z] = lettres(3); return { q: Q(`Un côté de l’angle ${ang(x + y + z)} est…`), why: `Les côtés partent du sommet ${y} : ${dd(y, x)} et ${dd(y, z)}.`, choices: choix(dd(y, x), [dd(x, y), dd(x, z), dd(z, x)]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bombes de peinture', intro: 'Une question apparaît en haut. Vise la bulle de peinture qui porte la bonne réponse et repeins le mur !', feu: '🎨 À tes bombes !', perdu: 'Plus de peinture !', fini: 'Le mur est superbe !' };
  C.aideSaisie = 'Tape ta réponse : le signe ° et les majuscules ne comptent pas.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch09'] = C;
})(window.MJ);
