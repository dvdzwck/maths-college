/* Contenu du chapitre 14 de 6e « Symétrie axiale » (univers « Le Carnaval des miroirs »).
   Ce fichier contient :
   - MJ.Carn : figures sur quadrillage pour la symétrie axiale seule (deux : une figure et son image, vraie ou fausse ; candidats : retrouver A′ ;
     corde : retrouver l'axe), figures usuelles avec leurs axes tracés (FORMES, forme, axesDe), papier plié puis découpé (papier, tirerPapier) ;
   - le jeu de tri (aucun axe, un seul, plusieurs) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David). À charger après 5e-ch05-symetries.js (MJ.Sym) et 6e-ch02-points.js (MJ.Ciel).
   Source : la leçon de David « [cours]Symetrie axiale.tex », sa fiche d'exercices et ses questions flash (Drive, 6e, chapitre 14). */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { T } = MJ.Ciel, S = MJ.Sym;
  const { plan, sym, memePoint, paire, milieu, TRI, FIGURES, mot, analyser, BLEU, ROUGE, VIOLET, INK } = S;
  const RAD = Math.PI / 180;

  /* ================= Sur quadrillage ================= */
  /* Un axe au hasard dans un cadre l × h : 'vert', 'horiz' ou 'diag' (diagonale des carreaux) */
  const axeAu = (type, l, h) => type === 'vert' ? { type, x: l / 2 } : type === 'horiz' ? { type, y: h / 2 } : { type, O: [Math.floor((l - h) / 2), 0] };
  const dans = (p, l, h) => p[0] >= 0 && p[0] <= l && p[1] >= 0 && p[1] <= h;
  /* distance à l'axe : en carreaux, ou en diagonales de carreau */
  const ecart = (p, s) => s.type === 'vert' ? Math.abs(p[0] - s.x) : s.type === 'horiz' ? Math.abs(p[1] - s.y) : Math.abs((p[1] - s.O[1]) - (p[0] - s.O[0])) / 2;
  const dire = (n, s) => `${dec(n)} ${s.type === 'diag' ? 'diagonale' : 'carreau'}${n > 1 ? (s.type === 'diag' ? 's' : 'x') : ''}`;

  /* Un point A, un axe et quatre points dont un seul est A′. Renvoie { s, A, B, bon, noms, svg, d } */
  function candidats(type, o = {}) {
    const W = o.W || 10, H = 6, noms = ['E', 'F', 'G', 'H'];
    for (;;) {
      const s = type === 'vert' ? { type, x: rand(4, W - 4) } : type === 'horiz' ? { type, y: 3 } : { type, O: [rand(1, W - 7), 0] };
      const A = [rand(0, W), rand(0, H)], B = sym(A, s), d = ecart(A, s);
      if (d < 1.5 || !dans(B, W, H)) continue;
      const faux = (type === 'vert' ? [[B[0] + 1, B[1]], [B[0] - 1, B[1]], [B[0], H - A[1]], [B[0], A[1] + 2], [B[0], A[1] - 2], [A[0], H - A[1]]]
        : type === 'horiz' ? [[B[0], B[1] + 1], [B[0], B[1] - 1], [B[0] + 2, B[1]], [B[0] - 2, B[1]], [B[0] + 3, A[1]], [B[0] - 3, A[1]]]
          : [[B[0], A[1]], [A[0], B[1]], [B[0] + 1, B[1]], [B[0], B[1] + 1], [B[0] - 1, B[1] + 1], [B[0] + 1, B[1] - 1], [2 * s.O[0] + 6 - A[0], A[1]]])
        .filter((p, i, L) => dans(p, W, H) && ecart(p, s) > 0 && !memePoint(p, A) && !memePoint(p, B) && L.findIndex(q => memePoint(p, q)) === i);
      if (faux.length < 3) continue;
      const pts = shuffle([B, ...shuffle(faux).slice(0, 3)]);
      if (pts.some(p => [...pts, A].some(q => p[0] === q[0] && p[1] === q[1] - 1))) continue;   // un point ne cache pas le nom de celui du dessous
      const G = plan(W, H, { fs: o.fs, M: 38 }).axe(s).point(A, 'A', { c: BLEU, a: 90 });
      pts.forEach((p, i) => G.point(p, noms[i], { a: 90 }));
      const why = type === 'diag' ? `On suit la diagonale des carreaux : ${dire(d, s)} de chaque côté de $(d)$.` : `$A$ est à ${dire(d, s)} de $(d)$ : son symétrique aussi, juste en face, de l’autre côté.`;
      return { s, A, B, d, noms, bon: noms[pts.indexOf(B)], why: T(why), svg: G.svg({ classe: o.classe, aria: 'Le point A, l’axe (d) et quatre points E, F, G, H sur un quadrillage' }) };
    }
  }

  /* Une petite figure sans aucune symétrie, dans un carré de 3 carreaux ; d'un côté de l'axe */
  const PIECES = [[[0, 0], [2, 0], [2, 3]], [[0, 0], [3, 0], [1, 2]], [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [3, 1], [1, 1], [0, 2]], [[0, 0], [1, 0], [3, 2], [0, 3]], [[0, 1], [2, 0], [3, 3]]];
  const bouger = (P, dx, dy) => P.map(p => [p[0] + dx, p[1] + dy]);
  const memeFig = (P, Q) => P.length === Q.length && P.every(p => Q.some(q => memePoint(p, q)));

  /* Deux figures de part et d'autre de (d), vraiment symétriques ou non.
     quoi : 'ok', 'glisse' (simple glissement), 'loin' (pas à la même distance), 'decale' (pas en face). Axe vertical ou horizontal. */
  const PASSYM = { ok: 'En pliant le long de $(d)$, les deux figures se superposent.', glisse: 'La figure a seulement glissé : elle n’est pas retournée.', loin: 'Les deux figures ne sont pas à la même distance de $(d)$.', decale: 'Les deux figures ne sont pas en face l’une de l’autre.' };
  function deux(quoi, o = {}) {
    const vert = o.type !== 'horiz', [W, H] = vert ? [10, 5] : [6, 8];
    for (;;) {
      const s = axeAu(vert ? 'vert' : 'horiz', W, H), P = bouger(pick(PIECES), rand(0, 2), rand(0, 2)), Q0 = P.map(p => sym(p, s));
      const m = k => Math.min(...P.map(p => p[k])) + Math.max(...P.map(p => p[k])), i = vert ? 0 : 1;   // milieu de la boîte, doublé
      const dep = quoi === 'loin' ? pick([-1, 1]) : quoi === 'decale' ? pick([-1, 1]) : 0;
      const Q = quoi === 'glisse' ? P.map(p => { const q = p.slice(); q[i] += (vert ? W : H) - m(i); return q; }) : Q0.map(q => { const r = q.slice(); r[quoi === 'loin' ? i : 1 - i] += dep; return r; });
      if (![...P, ...Q].every(p => dans(p, W, H)) || P.some(p => p[i] > (vert ? W : H) / 2) || Q.some(q => q[i] < (vert ? W : H) / 2)) continue;
      if (quoi !== 'ok' && memeFig(Q, Q0)) continue;
      const G = plan(W, H, { fs: o.fs, K: o.K }).axe(s).poly(P).poly(Q, { c: ROUGE });
      return { s, P, Q, ok: quoi === 'ok', why: T(PASSYM[quoi]), svg: G.svg({ classe: o.classe, aria: 'Deux figures de part et d’autre de l’axe (d)' }) };
    }
  }

  /* Une figure et son image : quatre droites numérotées, une seule est l'axe. Renvoie { P, Q, L: [axes], bon } */
  function corde(type, W = 12, H = 7) {
    for (;;) {
      const s = type === 'vert' ? { type, x: rand(4, W - 4) } : type === 'horiz' ? { type, y: rand(3, H - 3) } : { type, O: [rand(1, W - H - 1), 0] };
      const P = bouger(pick(PIECES), rand(0, W - 3), rand(0, H - 3)), Q = P.map(p => sym(p, s));
      if (![...P, ...Q].every(p => dans(p, W, H)) || P.some(p => Math.sign(ecartSigne(p, s)) !== Math.sign(ecartSigne(P[0], s)) || ecart(p, s) < .5)) continue;
      const O = type === 'vert' ? [s.x, rand(2, H - 2)] : type === 'horiz' ? [rand(4, W - 4), s.y] : [s.O[0] + 3, 3];
      const autres = [...(type === 'vert' ? [{ type, x: s.x - 1 }, { type, x: s.x + 1 }] : type === 'horiz' ? [{ type, y: s.y - 1 }, { type, y: s.y + 1 }] : [{ type, O: [s.O[0] - 1, 0] }, { type, O: [s.O[0] + 1, 0] }]),
        ...['vert', 'horiz', 'diag'].filter(t => t !== type).map(t => t === 'vert' ? { type: t, x: O[0] } : t === 'horiz' ? { type: t, y: O[1] } : { type: t, O: [O[0] - O[1], 0] })];
      if (autres.some(a => a.type === 'diag' && (a.O[0] < 0 || a.O[0] > W - H))) continue;
      const L = shuffle([s, ...shuffle(autres).slice(0, 3)]);
      if (L.some(a => a !== s && memeFig(P.map(p => sym(p, a)), Q))) continue;
      return { type, P, Q, L, bon: L.indexOf(s) };
    }
  }
  function ecartSigne(p, s) { return s.type === 'vert' ? p[0] - s.x : s.type === 'horiz' ? p[1] - s.y : (p[1] - s.O[1]) - (p[0] - s.O[0]); }

  /* ================= Figures usuelles et leurs axes ================= */
  const tous = (n, a0 = 90) => Array.from({ length: n }, (_, i) => (a0 + i * 180 / n) % 180);
  const poly = (n, a0, c) => `<polygon points="${Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * RAD; return `${(50 + 42 * Math.cos(a)).toFixed(1)},${(50 + 42 * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const F = (nom, dirs, pivot) => Object.assign({}, FIGURES[nom], { dirs, pivot: pivot || [50, 50] });
  const N = (nom, un, dirs, dessin) => ({ nom, un, axes: dirs.length, dirs, pivot: [50, 50], dessin });
  const FORMES = Object.fromEntries([
    F('carré', tous(4)), F('rectangle', tous(2)), F('losange', tous(2)), F('parallélogramme', []), F('triangle équilatéral', tous(3), [50, 62]), F('triangle isocèle', [90]), F('triangle quelconque', []),
    F('cercle', tous(6)), F('cœur', [90]), F('étoile à cinq branches', tous(5)), F('hexagone régulier', tous(6)), F('éventail', [90]), F('sens interdit', tous(2)), F('flèche', [90]), F('trapèze isocèle', [90]), F('moulin à quatre pales', []),
    N('segment', 'un segment', [0, 90], `<path d="M14 50 H86" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M14 40 v20 M86 40 v20" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`),
    N('pentagone régulier', 'un pentagone régulier', tous(5), poly(5, -90, '#ffc9de')),
    N('octogone régulier', 'un octogone régulier (panneau Stop)', tous(8), poly(8, 22.5, '#ff8787')),
    N('masque', 'un masque de carnaval', [90], MJ.ART.carnaval.loup())
  ].map(f => [f.nom, f]));
  /* o.axes : trace tous les axes ; o.droite : trace une seule droite, dans la direction donnée (degrés) */
  function forme(nom, o = {}) {
    const f = FORMES[nom], L = o.axes ? f.dirs : o.droite == null ? [] : [o.droite], [x, y] = f.pivot;
    return `<svg class="jk-forme ${o.classe || ''}" viewBox="-12 -12 124 124" role="img" aria-label="${f.un}">${f.dessin}${L.map(a => `<line x1="-58" x2="58" y1="0" y2="0" transform="translate(${x} ${y}) rotate(${a})" stroke="${VIOLET}" stroke-width="${f.nom === 'cercle' ? 2 : 3}" stroke-dasharray="7 4" stroke-linecap="round"/>`).join('')}</svg>`;
  }
  const nbAxes = f => (f.axes === Infinity ? 'une infinité d’axes de symétrie' : f.axes === 0 ? 'aucun axe de symétrie' : `${f.axes} axe${f.axes > 1 ? 's' : ''} de symétrie`);

  /* ================= Papier plié puis découpé =================
     Le demi-papier occupe 0 ≤ x ≤ 50, le pli est en x = 0. Une découpe touche le pli, l'autre est un trou à l'intérieur. */
  const PLI = [[[0, 10], [26, 22], [0, 42]], [[0, 8], [14, 8], [30, 26], [0, 36]], [[0, 12], [30, 12], [0, 40]], [[0, 10], [12, 10], [12, 26], [28, 26], [28, 38], [0, 38]], [[0, 18], [22, 8], [16, 24], [30, 40], [0, 32]]];
  const TROU = [[[12, 0], [38, 6], [18, 28]], [[14, 2], [24, 2], [24, 18], [38, 18], [38, 28], [14, 28]], [[34, 0], [40, 26], [12, 20]], [[12, 6], [28, 0], [22, 14], [38, 26], [14, 24]]];
  function tirerPapier() {
    const hautPli = Math.random() < .5, a = pick(PLI), b = pick(TROU);
    return { coupes: [bouger(a, 0, hautPli ? 0 : 48), bouger(b, 0, hautPli ? 60 : 12)], sens: pick(['v', 'v', 'h']), c: pick(['#e64980', '#12a594', '#f59f00', '#7b3fb5']) };
  }
  const chem = P => `<polygon points="${P.map(p => p.join()).join(' ')}" fill="#fffdf6" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  /* moitié gauche : 'ok' (retournée), 'glisse' (recopiée sans retourner), 'tete' (à l'envers), 'unseul' (le trou manque) */
  const GAUCHE = {
    ok: P => P.map(([x, y]) => [-x, y]), glisse: P => P.map(([x, y]) => [x - 50, y]), tete: P => P.map(([x, y]) => [-x, 100 - y])
  };
  /* k : ouverture de la moitié gauche, de 1 (pliée sur l'autre) à −1 (à plat) */
  function papier(E, quoi, o = {}) {
    const plie = quoi === 'plie', dr = E.coupes.map(chem).join(''), bord = x => `<rect x="${x}" y="0" width="50" height="100" fill="${E.c}" stroke="${INK}" stroke-width="2"/>`;
    const g = plie ? '' : quoi === 'ouvre' ? `<g transform="scale(${o.k.toFixed(3)} 1)">${bord(0)}${dr}</g>` : `${bord(-50)}${E.coupes.filter((_, i) => quoi !== 'unseul' || i === 0).map(P => chem((GAUCHE[quoi] || GAUCHE.ok)(P))).join('')}`;
    return `<svg class="ca-papier" viewBox="-56 -6 112 112" role="img" aria-label="${plie ? 'La feuille pliée et découpée' : 'Une feuille dépliée'}"><g${E.sens === 'h' ? ' transform="rotate(-90 0 50)"' : ''}>${quoi === 'ouvre' && o.k < 0 ? g : ''}${bord(0)}${dr}${quoi === 'ouvre' && o.k < 0 ? '' : g}<path d="M0 -4 V104" stroke="${plie ? VIOLET : '#fff'}" stroke-width="${plie ? 4 : 2.4}" stroke-dasharray="6 4"/></g></svg>`;
  }

  MJ.Carn = { axeAu, dans, ecart, dire, candidats, PIECES, bouger, memeFig, deux, corde, FORMES, forme, nbAxes, tirerPapier, papier };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : combien d'axes de symétrie ? ---------- */
  C.triCategories = [
    { id: 'zero', label: 'Aucun axe', hint: 'aucun pliage ne marche' },
    { id: 'un', label: 'Un seul axe', hint: 'un seul pliage possible' },
    { id: 'plus', label: 'Plusieurs axes', hint: '2, 3, 4… ou une infinité' }
  ];
  const LETTRES = { zero: ['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z'], un: ['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'], plus: ['H', 'I', 'O', 'X'] };
  const maj1 = t => t[0].toUpperCase() + t.slice(1);
  const rang = f => (f.axes === 0 ? 'zero' : f.axes === 1 ? 'un' : 'plus');
  C.triItems = function (count = 12) {
    const items = [];
    ['zero', 'un', 'plus'].forEach(c => {
      const formes = shuffle(Object.values(FORMES).filter(f => rang(f) === c)).slice(0, 2), lettres = shuffle(LETTRES[c]).slice(0, 4 - formes.length);
      formes.forEach(f => items.push({ cat: c, html: forme(f.nom), why: `${maj1(f.un)} : ${nbAxes(f)}.` }));
      lettres.forEach(l => { const n = analyser(l).axes; items.push({ cat: c, html: mot(l, { c: '#7b3fb5' }), why: `La lettre ${l} : ${nbAxes({ axes: n })}.` }); });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Toutes les loges sont prêtes !', parfait: 'Sans aucune erreur : que le défilé commence !', reste: 'Costumes', unite: 'costume',
    consigne: 'Combien d’axes de symétrie ? Glisse chaque dessin dans la bonne loge.', choisir: 'Choisis maintenant une loge.', rate: 'Pas cette loge !', nomCible: 'Loge'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = (t, petit) => `<span class="ca-bul${petit ? ' ca-petit' : ''}">${t}</span>`;
  const choix = (bon, faux, petit) => shuffle([{ html: b(bon, petit), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f, petit), good: false }))]);
  const Q = (txt, f = '') => `<div class="ca-bul-q">${f}<span>${T(txt)}</span></div>`;
  const P = { fs: 27, classe: 'ca-fig-bul' }, cm = L => L.filter(x => x > 0).map(x => `${dec(x)} cm`);
  const OUI = ok => choix(ok ? 'oui' : 'non', [ok ? 'non' : 'oui']);
  const compte = noms => () => { const f = FORMES[pick(noms)]; return { q: Q('Combien d’axes de symétrie ?', forme(f.nom, { classe: 'ca-fig-bul' })), why: `${maj1(f.un)} : ${nbAxes(f)}.`, choices: choix(f.axes === Infinity ? 'une infinité' : String(f.axes), f.axes === Infinity ? ['1', '2', '4'] : ['0', '1', '2', '3', '4'], f.axes === Infinity) }; };
  const QB = [
    ...['vert', 'horiz', 'diag'].map(t => () => { const E = candidats(t, { W: 9, fs: 24, classe: 'ca-fig-bul' }); return { q: Q('Quel point est le symétrique de $A$ ?', E.svg), why: `${E.why} C’est ${E.bon}.`, choices: choix(E.bon, E.noms) }; }),
    ...[0, 1].map(() => () => { const E = deux(pick(['ok', 'ok', 'glisse', 'loin']), { classe: 'ca-fig-bul', fs: 24 }); return { q: Q('Symétriques par rapport à $(d)$ ?', E.svg), why: E.why, choices: OUI(E.ok) }; }),
    () => { const m = rand(2, 9); return { q: Q('$AA′$ = ?', milieu({ ...P, type: 'axe', demi: `${m} cm`, tout: '?' })), why: `C’est le double : 2 × ${m} = ${2 * m} cm.`, choices: choix(`${2 * m} cm`, cm([m, 2 * m + 1, 2 * m + 2, 3 * m])) }; },
    () => { const m = rand(2, 9); return { q: Q('Distance de $A$ à $(d)$ ?', milieu({ ...P, type: 'axe', demi: '?', tout: `${2 * m} cm` })), why: `C’est la moitié : ${2 * m} ÷ 2 = ${m} cm.`, choices: choix(`${m} cm`, cm([2 * m, 4 * m, m + 1, m + 2])) }; },
    () => { const t = pick(TRI), i = rand(0, 2), c2 = [null, null, null]; c2[i] = '?'; return { q: Q('Longueur « ? » (en cm)', paire(t, { ...P, mode: 'axe', sansNoms: true, cotes: t.cotes.map(dec), cotes2: c2 })), why: `La symétrie conserve les longueurs : ${t.cotes[i]} cm.`, choices: choix(`${t.cotes[i]} cm`, cm([...t.cotes, 2 * t.cotes[i], t.cotes[i] + 1])) }; },
    () => { const t = pick(TRI), a = t.angles[0]; return { q: Q('Angle « ? »', paire(t, { ...P, mode: 'axe', sansNoms: true, angles: [`${a}°`], angles2: ['?'] })), why: `La symétrie conserve les angles : ${a}°.`, choices: choix(`${a}°`, [`${2 * a}°`, `${a + 10}°`, `${180 - a}°`]) }; },
    () => { const t = pick(TRI), p = S.perim(t); return { q: Q(`Périmètre bleu : ${p} cm. Périmètre rouge ?`, paire(t, { ...P, mode: 'axe', sansNoms: true })), why: `La symétrie conserve les périmètres : ${p} cm.`, choices: choix(`${p} cm`, cm([2 * p, p / 2, p + 2])) }; },
    compte(['carré', 'rectangle', 'losange']), compte(['triangle équilatéral', 'triangle isocèle', 'parallélogramme']), compte(['cercle', 'segment', 'masque']),
    () => { const ok = Math.random() < .4, [n, a] = ok ? pick([['carré', 45], ['losange', 90], ['rectangle', 0], ['cœur', 90]]) : pick([['rectangle', 30], ['cœur', 0], ['parallélogramme', 90], ['triangle isocèle', 0]]); return { q: Q('La droite violette est-elle un axe ?', forme(n, { droite: a, classe: 'ca-fig-bul' })), why: ok ? 'Les deux moitiés se superposent en pliant.' : 'En pliant, les deux moitiés ne se superposent pas.', choices: OUI(ok) }; },
    () => ({ q: Q('Pour $[AA′]$, la droite $(d)$ est sa…', milieu({ ...P, type: 'axe' })), why: '(d) coupe [AA′] en son milieu, à angle droit : c’est sa médiatrice.', choices: choix('médiatrice', ['parallèle', 'moitié', 'bissectrice'], true) }),
    () => { const G = plan(8, 3, { fs: 24 }).axe({ type: 'vert', x: 4 }).point([4, 1], 'M', { c: BLEU, a: 0 }); return { q: Q('Le symétrique de $M$ est…', G.svg({ classe: 'ca-fig-bul', aria: 'Un point M sur l’axe (d)' })), why: 'M est sur l’axe : il est son propre symétrique.', choices: choix('M lui-même', ['à gauche', 'à droite', 'plus haut'], true) }; }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les ballons de la parade', intro: 'Une question apparaît en haut. Vise le ballon qui porte la bonne réponse avec ton canon à confettis.', feu: '🎉 Lancer les confettis !', perdu: 'Plus de confettis !', fini: 'La parade est passée !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch14'] = C;
})(window.MJ);
