/* Contenu du chapitre 19 de 6e « Quadrilatères » (univers « Le Festival des cerfs-volants »).
   Ce fichier contient :
   - MJ.Quad : quadrilatères à l'échelle, codés et cotés (forme, fig), nature d'un quadrilatère (nature), noms possibles (noms, nomValide),
     quadrilatères sur quadrillage à compléter (tirerGrille), lectures des réponses tapées (seg, paire, nomme), phrases « tout carré est un losange » (FAMILLE) ;
   - le jeu de tri (rectangle, losange, carré, aucun des trois) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David). À charger après 6e-ch02-points.js (MJ.Ciel) et 6e-ch11-mediatrice.js (MJ.Med).
   Source : la leçon de David « [cours]Quadrilateres.tex », sa fiche d'exercices et ses questions flash (Drive, 6e, chapitre 19). */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { T, sur, vers, milieu, dist, inter, lettres, canon } = MJ.Ciel;
  const RAD = Math.PI / 180, n1 = x => Math.round(x * 10) / 10;

  /* ================= Formes =================
     forme(type, a, b, rot, centre) : les 4 sommets dans l'ordre, en tournant ; a et b sont les demi-dimensions
     (demi-côtés d'un rectangle, demi-diagonales d'un losange). L'axe des y descend. */
  const MOULES = {
    rectangle: (a, b) => [[-a, b], [a, b], [a, -b], [-a, -b]],
    carre: a => [[-a, a], [a, a], [a, -a], [-a, -a]],
    losange: (a, b) => [[-a, 0], [0, b], [a, 0], [0, -b]],
    cerfvolant: (a, b) => [[-a, 0], [-a * .25, b], [a, 0], [-a * .25, -b]],
    parallelogramme: (a, b) => [[-a, b], [a * .55, b], [a, -b], [-a * .55, -b]],
    trapeze: (a, b) => [[-a, b], [a, b], [a * .35, -b], [-a, -b]],
    quelconque: (a, b) => [[-a, b * .75], [a * .8, b], [a, -b * .6], [-a * .5, -b]],
    quelconque2: (a, b) => [[-a * .8, b], [a, b * .45], [a * .55, -b], [-a, -b * .55]]
  };
  const forme = (type, a = 90, b = 60, rot = 0, c = [0, 0]) => MOULES[type](a, b).map(([x, y]) => { const t = rot * RAD; return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)]; });

  /* Nature d'un quadrilatère d'après ses sommets : 'carre', 'rectangle', 'losange' ou 'quelconque' (aucun des trois) */
  function nature(P, eps = .01) {
    const L = P.map((p, i) => dist(p, P[(i + 1) % 4])), m = Math.max(...L);
    const egaux = L.every(l => Math.abs(l - L[0]) < eps * m);
    const droits = P.every((p, i) => { const q = P[(i + 1) % 4], r = P[(i + 3) % 4]; return Math.abs((q[0] - p[0]) * (r[0] - p[0]) + (q[1] - p[1]) * (r[1] - p[1])) < eps * m * m; });
    return egaux && droits ? 'carre' : droits ? 'rectangle' : egaux ? 'losange' : 'quelconque';
  }
  const NOM = { carre: 'carré', rectangle: 'rectangle', losange: 'losange', quelconque: 'quelconque' };

  /* ================= Figures =================
     fig({ type, noms: 'ABCD' (ou rien), a, b, rot, w, h, fs, teinte,
           cotes: true        les côtés de même longueur portent le même codage,
           angles: true | n   les 4 angles droits (ou les n premiers),
           diag: true         les diagonales ; centre: 'O' ; codeDiag: true (demi-diagonales codées) ; perp: true (angle droit au centre),
           P: [4 sommets]     sommets déjà placés (à la place de type, a, b et rot) ; autres: { H: [x, y] }, traits, droits, mesures, plus : compléments pour MJ.Med.fig,
           mes: { AB: '5 cm', OA: '4 cm' }   longueurs écrites le long des segments ; angle: { A: '60°' } ; axes: true (axes de symétrie), classe, aria }) */
  const CODES = { rectangle: [2, 1, 2, 1], carre: [1, 1, 1, 1], losange: [1, 1, 1, 1], cerfvolant: [1, 2, 2, 1], parallelogramme: [2, 1, 2, 1] };
  const CODEDIAG = { rectangle: [3, 3], carre: [3, 3], losange: [2, 3], parallelogramme: [2, 3] };
  const ARIA = { rectangle: 'Un quadrilatère à quatre angles droits', carre: 'Un quadrilatère', losange: 'Un quadrilatère' };
  function fig(o) {
    const w = o.w || 340, h = o.h || 220, type = o.type, P = o.P || forme(type, o.a || 100, o.b || 62, o.rot || 0, [w / 2, h / 2]);
    const N = o.noms ? [...o.noms] : ['_0', '_1', '_2', '_3'], C = inter(P[0], P[2], P[1], P[3]), pts = {};
    N.forEach((n, i) => { pts[n] = P[i]; });
    if (o.centre) pts[o.centre] = C;
    Object.assign(pts, o.autres);
    const traits = N.map((n, i) => ({ t: 's', p: [n, N[(i + 1) % 4]], c: 'bleu', w: 3.6 })), marques = [], droits = [];
    if (o.diag) traits.push({ t: 's', p: [N[0], N[2]], c: 'rouge', w: 2.6 }, { t: 's', p: [N[1], N[3]], c: 'rouge', w: 2.6 });
    if (o.cotes && CODES[type]) CODES[type].forEach((n, i) => marques.push([P[i], P[(i + 1) % 4], n]));
    if (o.codeDiag && CODEDIAG[type]) P.forEach((p, i) => marques.push([p, C, CODEDIAG[type][i % 2]]));
    if (o.angles) P.slice(0, o.angles === true ? 4 : o.angles).forEach((p, i) => droits.push([p, P[(i + 1) % 4], P[(i + 3) % 4]]));
    if (o.perp) droits.push([C, P[2], P[3]]);
    if (o.axes) {
      const D = [0, 1].map(i => [milieu(P[i], P[i + 1]), milieu(P[i + 2], P[(i + 3) % 4])]), diago = [[P[0], P[2]], [P[1], P[3]]];
      (type === 'carre' ? [...D, ...diago] : type === 'rectangle' ? D : type === 'losange' ? diago : []).forEach(([p, q]) => { const u = vers(p, q); traits.push({ t: 's', p: [sur(p, u, -26), sur(q, u, 26)], c: '#7a4fd0', w: 3, dash: true }); });
    }
    /* longueurs : à l'extérieur pour un côté, à côté du trait pour une diagonale */
    const mes = Object.entries(o.mes || {}).map(([k, t]) => {
      const p = pts[k[0]], q = pts[k[1]], m = milieu(p, q), u = vers(p, q), s = u[1] * (m[0] - C[0]) - u[0] * (m[1] - C[1]);
      return [p, q, t, Math.abs(s) < 1 ? 1 : Math.sign(s)];
    });
    traits.push(...(o.traits || [])); droits.push(...(o.droits || [])); mes.push(...(o.mesures || []));
    let plus = o.plus || '';
    Object.entries(o.angle || {}).forEach(([n, t]) => {
      const i = N.indexOf(n), s = P[i], u = vers(s, P[(i + 1) % 4]), v = vers(s, P[(i + 3) % 4]), a = sur(s, u, 26), b = sur(s, v, 26), bi = vers([0, 0], [u[0] + v[0], u[1] + v[1]]), fs = o.fs || 20;
      const m = sur(s, bi, 26 + fs * (t.length > 1 ? 1.15 : .8));
      plus += `<path d="M${n1(a[0])} ${n1(a[1])} A26 26 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${n1(b[0])} ${n1(b[1])}" fill="none" stroke="#d9480f" stroke-width="3"/><text x="${n1(m[0])}" y="${n1(m[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="#d9480f" class="ob-mes" stroke="#fff" stroke-width="5">${t}</text>`;
    });
    const sous = `<polygon points="${P.map(p => p.map(n1).join()).join(' ')}" fill="${o.teinte || '#e3f1fd'}"/>`;
    return MJ.Med.fig({ w, h, fs: o.fs || 20, fond: o.fond, pts, traits, marques, droits, mes, sous, plus, classe: `kt-fig ${o.classe || ''}`, aria: o.aria || ARIA[type] || 'Un quadrilatère', evite: Object.keys(o.angle || {}).map(n => { const s = pts[n]; return [s, sur(s, vers(s, C), 40)]; }) });
  }

  /* ================= Noms ================= */
  /* Les 8 noms possibles d'un quadrilatère : on tourne dans un sens ou dans l'autre */
  const noms = L => { const l = [...L], r = [...L].reverse(); return [0, 1, 2, 3].flatMap(i => [l, r].map(x => [...x.slice(i), ...x.slice(0, i)].join(''))); };
  const permuts = L => (L.length < 2 ? [L] : [...L].flatMap((x, i) => permuts([...L.slice(0, i), ...L.slice(i + 1)].join('')).map(p => x + p)));
  const nomFaux = L => pick(permuts(L).filter(p => !noms(L).includes(p)));
  const cotes = L => [0, 1, 2, 3].map(i => L[i] + L[(i + 1) % 4]);
  const diags = L => [L[0] + L[2], L[1] + L[3]];
  const memeSeg = (a, b) => [...a].sort().join('') === [...b].sort().join('');
  const oppose = (L, s) => { const c = cotes(L), i = c.findIndex(x => memeSeg(x, s)); return c[(i + 2) % 4]; };
  const consecutifs = (L, s) => { const c = cotes(L), i = c.findIndex(x => memeSeg(x, s)); return [c[(i + 3) % 4], c[(i + 1) % 4]]; };
  const enFace = (L, p) => L[(L.indexOf(p) + 2) % 4];
  const crochets = s => `$[${s}]$`;

  /* ================= Réponses tapées ================= */
  const lu = s => canon(s).replace(/[^A-Z]/g, '');
  /* un segment : [CD] = [DC] = CD ; les parenthèses (droite) sont refusées avec un message */
  const seg = (...bons) => ({ rep: `[${bons[0]}]`, check: s => { const ok = bons.some(b => memeSeg(b, lu(s))); return !ok ? { ok, msg: '' } : /[()]/.test(s) ? { ok: false, msg: 'Un côté est un segment : on l’écrit avec des crochets.' } : { ok }; } });
  /* deux segments dans n'importe quel ordre : verifier(vals) d'un exercice */
  const paire = L => vals => { const r = vals.map(v => seg(...L).check(v)); if (r.every(x => x.ok) && memeSeg(lu(vals[0]), lu(vals[1]))) r[1] = { ok: false, msg: 'Tu as écrit deux fois le même segment.' }; return r; };
  const point = p => ({ rep: p, check: s => ({ ok: lu(s) === p, msg: '' }) });
  const nomme = L => ({ rep: L, check: s => { const v = lu(s); return noms(L).includes(v) ? { ok: true } : { ok: false, msg: [...v].sort().join('') === [...L].sort().join('') ? 'On cite les sommets dans l’ordre, en tournant autour de la figure.' : '' }; } });

  /* ================= Sur quadrillage : le quatrième sommet =================
     nat : 'rectangle', 'losange' ou 'carre' ; penche : côtés de travers. Renvoie 4 points à coordonnées entières dans un cadre W × H (y vers le haut). */
  function tirerGrille(nat, penche, W = 11, H = 7) {
    for (;;) {
      const s = () => pick([-1, 1]);
      let P;
      const p = rand(1, 4), q = rand(1, 4);
      if (nat === 'losange' && !penche) { if (p === q) continue; P = [[-p, 0], [0, -q], [p, 0], [0, q]]; }
      else {
        const u = penche ? [p, q * s()] : [rand(2, 7), 0];
        let v;
        if (nat === 'losange') { if (p === q) continue; v = pick([[u[1], u[0]], [-u[1], -u[0]]]); if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 5) continue; }
        else if (nat === 'carre') v = [-u[1], u[0]];
        else { const k = penche ? pick([.5, 2, 3]) : rand(1, 6) / u[0]; if (k === 1) continue; v = [-u[1] * k, u[0] * k]; }
        P = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
      }
      const [x0, y0, x1, y1] = [0, 1].map(k => Math.min(...P.map(a => a[k]))).concat([0, 1].map(k => Math.max(...P.map(a => a[k]))));
      if (P.flat().some(x => Math.abs(x - Math.round(x)) > 1e-9) || x1 - x0 > W || y1 - y0 > H || Math.min(x1 - x0, y1 - y0) < 2) continue;
      const dx = rand(0, W - x1 + x0) - x0, dy = rand(0, H - y1 + y0) - y0, r = rand(0, 3);
      P = P.map(([x, y]) => [Math.round(x + dx), Math.round(y + dy)]);
      P = [...P.slice(r), ...P.slice(0, r)];
      if (Math.random() < .5) P.reverse();
      if (nature(P) !== nat) continue;
      return { nat, penche, P };
    }
  }

  /* ================= La famille ================= */
  const FAMILLE = [
    ['Tout carré est un rectangle.', true, 'Un carré a 4 angles droits : c’est un rectangle particulier.'], ['Tout carré est un losange.', true, 'Un carré a 4 côtés de même longueur : c’est un losange particulier.'],
    ['Tout rectangle est un carré.', false, 'Un rectangle n’a pas toujours 4 côtés de même longueur.'], ['Tout losange est un carré.', false, 'Un losange n’a pas toujours d’angle droit.'],
    ['Tout rectangle est un losange.', false, 'Un rectangle n’a pas toujours 4 côtés de même longueur.'], ['Un losange qui a un angle droit est un carré.', true, 'Il a 4 côtés de même longueur et ses angles sont droits : c’est un carré.'],
    ['Les diagonales d’un losange ont toujours la même longueur.', false, 'Elles sont perpendiculaires, mais n’ont pas toujours la même longueur.'], ['Les diagonales d’un rectangle ont la même longueur.', true, 'C’est une propriété du rectangle.'],
    ['Les diagonales d’un rectangle sont toujours perpendiculaires.', false, 'C’est vrai dans un losange, pas dans tous les rectangles.']
  ];
  const AXES = { rectangle: 'Un rectangle a 2 axes de symétrie : les médiatrices de ses côtés.', losange: 'Un losange a 2 axes de symétrie : ses diagonales.', carre: 'Un carré a 4 axes de symétrie : 2 médiatrices et 2 diagonales.' };
  const nbAxes = { rectangle: 2, losange: 2, carre: 4 };

  /* Tirages de figures codées dont on demande la nature. Chaque codage suffit pour conclure. */
  const penche = () => pick([0, 0, -14, 12, 18]);
  const PREUVES = {
    rectangle: [
      [{ angles: true, cotes: true }, '4 angles droits, mais des côtés de longueurs différentes : c’est un rectangle.'],
      [{ diag: true, codeDiag: true }, 'Les diagonales ont la même longueur et le même milieu : c’est un rectangle.']],
    losange: [
      [{ cotes: true }, '4 côtés de même longueur : c’est un losange.'],
      [{ diag: true, codeDiag: true, perp: true }, 'Les diagonales se coupent en leur milieu et sont perpendiculaires : c’est un losange.']],
    carre: [
      [{ cotes: true, angles: 1 }, '4 côtés de même longueur et un angle droit : c’est un carré.'],
      [{ cotes: true, angles: true }, '4 angles droits et 4 côtés de même longueur : c’est un carré.'],
      [{ diag: true, codeDiag: true, perp: true }, 'Diagonales de même longueur, de même milieu et perpendiculaires : c’est un carré.']]
  };
  const DIM = { rectangle: [[92, 52], [98, 44], [84, 56]], losange: [[96, 54], [92, 48], [56, 84]], carre: [[60, 60], [64, 64]] };
  /* codee('losange', { noms, i }) → { svg, why } */
  function codee(nat, o = {}) {
    const [code, why] = o.i == null ? pick(PREUVES[nat]) : PREUVES[nat][o.i % PREUVES[nat].length], [a, b] = pick(DIM[nat]);
    return { nat, why, svg: fig(Object.assign({ type: nat, a, b, rot: nat === 'carre' ? pick([0, 45, 45, 14, -18]) : penche(), h: 230 }, code, o)) };
  }

  MJ.Quad = { forme, nature, NOM, fig, noms, nomFaux, cotes, diags, memeSeg, oppose, consecutifs, enFace, seg, paire, point, nomme, tirerGrille, FAMILLE, AXES, nbAxes, PREUVES, codee };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quelle cabane ? ---------- */
  C.triCategories = [
    { id: 'rectangle', label: 'Rectangle', hint: '4 angles droits' },
    { id: 'losange', label: 'Losange', hint: '4 côtés de même longueur' },
    { id: 'carre', label: 'Carré', hint: 'les deux à la fois' },
    { id: 'autre', label: 'Aucun', hint: 'aucun des trois' }
  ];
  const mini = (type, code, rot = 0, a = 50, b = 31) => fig(Object.assign({ type, rot, a, b, w: 146, h: 104, fond: false, classe: 'kt-mini' }, code));
  const DIT = {
    rectangle: [['4 angles droits, côtés de 5 cm et 3 cm', 'Les angles sont droits, mais les côtés n’ont pas tous la même longueur'], ['Mes diagonales ont la même longueur et le même milieu, mais ne sont pas perpendiculaires', 'Même longueur et même milieu : c’est un rectangle, sans être un carré']],
    losange: [['4 côtés de 6 cm, aucun angle droit', 'Les 4 côtés ont la même longueur, mais il n’y a pas d’angle droit'], ['Diagonales de 4 cm et 7 cm, perpendiculaires, de même milieu', 'Diagonales perpendiculaires et de même milieu, mais pas de même longueur']],
    carre: [['Un losange qui a un angle droit', 'Un losange avec un angle droit a 4 angles droits'], ['Un rectangle dont les 4 côtés mesurent 5 cm', 'Il est à la fois rectangle et losange'], ['Mes diagonales ont la même longueur, le même milieu et sont perpendiculaires', 'C’est à la fois un rectangle et un losange']],
    autre: [['Côtés de 3 cm, 4 cm, 5 cm et 7 cm', 'Dans les trois figures, les côtés opposés ont la même longueur'], ['Mes diagonales ne se coupent pas en leur milieu', 'Dans les trois figures, les diagonales se coupent en leur milieu']]
  };
  C.triItems = function (count = 12) {
    const items = [], W = { rectangle: 'c’est un rectangle.', losange: 'c’est un losange.', carre: 'c’est un carré.', autre: 'ce n’est ni un rectangle, ni un losange, ni un carré.' };
    ['rectangle', 'losange', 'carre'].forEach(n => shuffle(PREUVES[n]).slice(0, 2).forEach(([code, why]) => items.push({ cat: n, why, html: n === 'carre' ? mini(n, code, pick([0, 45, 45]), 33) : mini(n, code, pick([0, 0, 12, -12])) })));
    shuffle([
      [mini('cerfvolant', { cotes: true }, -90, 46, 34), 'Le cerf-volant classique a seulement ses côtés égaux deux par deux'],
      [mini('parallelogramme', { cotes: true }, 0, 56, 28), 'Pas d’angle droit, et les 4 côtés n’ont pas la même longueur'],
      [mini('trapeze', { angles: 1 }, 0, 50, 30), 'Les côtés opposés n’ont pas la même longueur'],
      [mini('quelconque', {}, 0, 50, 34), 'Ses côtés et ses angles sont tous différents']
    ]).slice(0, 2).forEach(([html, w]) => items.push({ cat: 'autre', html, why: `${w} : ${W.autre}` }));
    Object.keys(W).forEach(n => { const [t, w] = pick(DIT[n]); items.push({ cat: n, html: `<span class="kt-dit">${t}</span>`, why: `${w} : ${W[n]}` }); });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Chaque toile est dans sa cabane !', parfait: 'Sans aucune erreur : le vent peut se lever !', reste: 'Fiches', unite: 'fiche',
    consigne: 'Lis le codage et glisse chaque fiche dans la cabane qui a le nom le plus précis.', choisir: 'Choisis maintenant une cabane.', rate: 'Pas cette cabane !', nomCible: 'Cabane'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => { const n = t.replace(/<[^>]*>/g, '').length; return `<span class="kt-bul${n > 8 ? ' kt-petit' : ''}">${t}</span>`; };
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const Q = (t, f = '') => `<div class="kt-bul-q">${f}<span>${T(t)}</span></div>`;
  const B = o => fig(Object.assign({ w: 300, h: 190, fs: 27, a: 88, b: 54, classe: 'kt-fig-bul' }, o)), S = s => T(crochets(s)), cm = L => L.filter(x => x > 0).map(x => `${dec(x)} cm`);
  const nom4 = () => { const L = lettres(4).join(''); return { L, svg: B({ type: pick(['quelconque', 'quelconque2']), noms: L, h: 200, b: 62 }) }; };
  const QN = [['rectangle', 0], ['rectangle', 1], ['losange', 0], ['losange', 1], ['carre', 0], ['carre', 2]].map(([n, i]) => () => { const E = codee(n, { i, w: 260, h: 190, classe: 'kt-fig-bul', a: { rectangle: 88, losange: 88, carre: 56 }[n], b: { rectangle: 50, losange: 52, carre: 56 }[n], rot: n === 'carre' ? pick([0, 45]) : 0 }); return { q: Q('Nom le plus précis ?', E.svg), why: E.why, choices: choix(NOM[n], ['carré', 'rectangle', 'losange', 'quelconque']) }; });
  const QB = [
    ...QN,
    () => { const { L, svg } = nom4(), s = pick(cotes(L)); return { q: Q(`Côté opposé à ${crochets(s)} ?`, svg), why: `[${oppose(L, s)}] n’a aucun sommet commun avec [${s}].`, choices: choix(S(oppose(L, s)), [...consecutifs(L, s), ...diags(L)].map(S)) }; },
    () => { const { L, svg } = nom4(), p = pick([...L]); return { q: Q(`Sommet opposé à $${p}$ ?`, svg), why: `[${p}${enFace(L, p)}] est une diagonale : ${enFace(L, p)} est opposé à ${p}.`, choices: choix(T(`$${enFace(L, p)}$`), [...L].filter(x => x !== p).map(x => T(`$${x}$`))) }; },
    () => { const { L, svg } = nom4(), d = pick(diags(L)); return { q: Q('Laquelle est une diagonale ?', svg), why: `[${d}] relie deux sommets opposés.`, choices: choix(S(d), cotes(L).map(S)) }; },
    () => { const { L, svg } = nom4(), ok = Math.random() < .5, n = ok ? pick(noms(L).filter(x => x !== L)) : nomFaux(L); return { q: Q(`Peut-on l’appeler $${n}$ ?`, svg), why: ok ? `Oui : ${n} cite les sommets en tournant.` : `Non : ${n} saute d’un sommet au sommet opposé.`, choices: choix(ok ? 'oui' : 'non', ['oui', 'non']) }; },
    () => { const c = rand(2, 10); return { q: Q(`Périmètre : ${4 * c} cm. Longueur d’un côté ?`, B({ type: 'losange', cotes: true })), why: `4 côtés de même longueur : ${4 * c} ÷ 4 = ${c} cm.`, choices: choix(`${c} cm`, cm([2 * c, 4 * c, c + 1, c + 2])) }; },
    () => { const c = pick([2, 2.5, 3, 4, 5, 6, 7, 8, 10]); return { q: Q(`Côté : ${dec(c)} cm. Périmètre du carré ?`, B({ type: 'carre', a: 56, cotes: true, angles: true })), why: `4 × ${dec(c)} = ${dec(4 * c)} cm.`, choices: choix(`${dec(4 * c)} cm`, cm([2 * c, 4 * c + 4, 3 * c, c + 4])) }; },
    () => { const d = rand(5, 15); return { q: Q(`$AC$ = ${d} cm. $BD$ = ?`, B({ type: 'rectangle', noms: 'ABCD', diag: true, angles: true })), why: `Dans un rectangle, les diagonales ont la même longueur : ${d} cm.`, choices: choix(`${d} cm`, cm([2 * d, d + 2, d - 2, d - 1])) }; },
    () => { const m = rand(2, 9); return { q: Q(`$AC$ = ${2 * m} cm. $OA$ = ?`, B({ type: 'rectangle', noms: 'ABCD', diag: true, angles: true, centre: 'O' })), why: `Les diagonales se coupent en leur milieu : ${2 * m} ÷ 2 = ${m} cm.`, choices: choix(`${m} cm`, cm([2 * m, 4 * m, m + 1, m + 2])) }; },
    ...['rectangle', 'losange', 'carre'].map(n => () => ({ q: Q('Combien d’axes de symétrie ?', B(Object.assign({ type: n, angles: n !== 'losange', cotes: true }, n === 'carre' ? { a: 56 } : {}))), why: AXES[n], choices: choix(String(nbAxes[n]), ['0', '1', '2', '4']) })),
    () => ({ q: Q('Angle entre les diagonales d’un losange ?', B({ type: 'losange', cotes: true, diag: true })), why: 'Les diagonales d’un losange sont perpendiculaires : 90°.', choices: choix('90°', ['45°', '60°', '180°']) }),
    () => { const a = pick([60, 70, 80]), t = Math.tan(a / 2 * RAD); return { q: Q('Angle « ? » du losange', B({ type: 'losange', noms: 'ABCD', a: 92, b: 92 * t > 74 ? 74 : 92 * t, h: 210, cotes: true, angle: { A: `${a}°`, C: '?' } })), why: `Dans un losange, les angles opposés ont la même mesure : ${a}°.`, choices: choix(`${a}°`, [`${180 - a}°`, '90°', `${a / 2}°`, `${2 * a}°`]) }; },
    ...[0, 1].map(() => () => { const [t, ok, w] = pick(FAMILLE.filter(f => f[0].length < 52)); return { q: Q(t), why: w, choices: choix(ok ? 'vrai' : 'faux', ['vrai', 'faux']) }; }),
    () => { const [t, r, w] = pick([['Pour tracer un angle droit ?', 'équerre', 'L’équerre sert à tracer des angles droits.'], ['Pour reporter une longueur sans mesurer ?', 'compas', 'Le compas garde le même écartement.']]); return { q: Q(t), why: w, choices: choix(r, ['équerre', 'compas', 'ciseaux', 'gomme']) }; }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les ballons du festival', intro: 'Une question apparaît en haut. Vise le ballon qui porte la bonne réponse avec ta machine à vent.', feu: '💨 Que le vent souffle !', perdu: 'Le vent est tombé !', fini: 'Le vent se calme !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire, et [AB] = [BA].';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch19'] = C;
})(window.MJ);
