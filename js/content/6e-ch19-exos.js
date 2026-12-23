/* Exercices (type A) du chapitre 19 de 6e « Quadrilatères » : un exercice de 8 questions par grande partie du cours.
   { consigne, html (trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, verifier?, pourquoi }
   Écritures acceptées : [AB] = [BA] = AB ; 7 = 7 cm ; ABCD = BCDA = DCBA ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { T, mot, num, lettres } = MJ.Ciel, Z = MJ.Quad;
  const { fig, noms, nomFaux, cotes, diags, oppose, consecutifs, enFace, seg, paire, point, nomme, FAMILLE, AXES, nbAxes, codee, NOM } = Z;
  const C = MJ.CONTENT['6e/ch19'];
  const fixe = L => L.length <= 2 || L.every(e => /^\d+$/.test(e) || /^[EFGH]$/.test(e));
  const Q = q => Object.assign(q, q.etiquettes && !fixe(q.etiquettes) ? { etiquettes: shuffle(q.etiquettes) } : {}, { consigne: T(q.consigne), html: T(q.html), pourquoi: T(q.pourquoi) });
  /* « un parmi » : une liste de générateurs de même sorte, dont on ne garde qu'un seul par série */
  const serie = (gens, n = 8) => shuffle(gens).slice(0, n).map(g => Q((Array.isArray(g) ? pick(g) : g)()));
  const OUINON = ok => ({ trous: [mot(ok ? 'oui' : 'non')], etiquettes: ['oui', 'non'] });
  const vraiFaux = (html, ok, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: `${html} {0}`, trous: [mot(ok ? 'vrai' : 'faux')], etiquettes: ['vrai', 'faux'], pourquoi });
  const G = s => `[${s}]`;

  /* ================= Partie I : vocabulaire ================= */
  const quad = (o = {}) => { const L = pick(['ABCD', 'MNPQ', 'RSTU', 'EFGH', 'KLMN', lettres(4).join('')]); return { L, svg: fig(Object.assign({ type: pick(['quelconque', 'quelconque2']), noms: L, b: 70 }, o)) }; };
  const deux = L => ({ trous: L.map(x => seg(x)), verifier: paire(L) });
  const P1 = [
    () => { const { L, svg } = quad(), s = pick(cotes(L)); return { consigne: `On regarde le quadrilatère $${L}$.`, html: `${svg}Le côté opposé à $${G(s)}$ est {0}.`, trous: [seg(oppose(L, s))], pourquoi: `$${G(oppose(L, s))}$ n’a aucun sommet commun avec $${G(s)}$.` }; },
    () => { const { L, svg } = quad(), s = pick(cotes(L)), c = consecutifs(L, s); return Object.assign({ consigne: `On regarde le quadrilatère $${L}$.`, html: `${svg}Les deux côtés consécutifs à $${G(s)}$ sont {0} et {1}.`, pourquoi: `$${G(c[0])}$ et $${G(c[1])}$ ont chacun un sommet commun avec $${G(s)}$.` }, deux(c)); },
    () => { const { L, svg } = quad(), p = pick([...L]); return { consigne: `On regarde le quadrilatère $${L}$.`, html: `${svg}Le sommet opposé à $${p}$ est {0}.`, trous: [point(enFace(L, p))], pourquoi: `$${G(p + enFace(L, p))}$ est une diagonale : $${enFace(L, p)}$ est le sommet opposé à $${p}$.` }; },
    () => { const { L, svg } = quad(), d = diags(L); return Object.assign({ consigne: `On regarde le quadrilatère $${L}$.`, html: `${svg}Ses diagonales sont {0} et {1}.`, pourquoi: `Une diagonale relie deux sommets opposés : $${G(d[0])}$ et $${G(d[1])}$.` }, deux(d)); },
    () => { const { L, svg } = quad({ diag: true }); return { consigne: 'Compte sur la figure.', html: `${svg}Un quadrilatère a {0} côtés, {1} sommets et {2} diagonales.`, trous: [num(4), num(4), num(2)], pourquoi: `4 côtés, 4 sommets, et 2 diagonales : $${G(diags(L)[0])}$ et $${G(diags(L)[1])}$.` }; },
    () => { const { L, svg } = quad(), ok = Math.random() < .5, n = ok ? pick(noms(L).filter(x => x !== L)) : nomFaux(L); return Object.assign({ consigne: 'Le nom est-il correct ?', html: `${svg}Peut-on appeler ce quadrilatère $${n}$ ? {0}`, pourquoi: ok ? `Oui : $${n}$ cite les sommets dans l’ordre, en tournant.` : `Non : dans $${n}$, on ne tourne pas autour de la figure.` }, OUINON(ok)); },
    () => { const { L, svg } = quad(), n = pick(noms(L).filter(x => x[0] !== L[0])); return { consigne: 'Complète le nom en tournant autour de la figure.', html: `${svg}$${n[0]}$ $${n[1]}$ {0} {1}`, trous: [point(n[2]), point(n[3])], taille: 3, pourquoi: `On continue de tourner dans le même sens : $${n}$.` }; },
    () => { const { L, svg } = quad(); return { consigne: 'Donne un nom à ce quadrilatère.', html: `${svg}Ce quadrilatère s’appelle {0}.`, trous: [nomme(L)], taille: 7, pourquoi: `Par exemple $${L}$. Il y a 8 noms possibles, si on cite les sommets en tournant.` }; },
    () => ({ consigne: 'Complète les définitions.', html: 'Deux côtés qui ont un sommet commun sont {0}. Deux côtés qui n’ont pas de sommet commun sont {1}.', trous: [mot('consécutifs'), mot('opposés')], etiquettes: ['consécutifs', 'opposés', 'parallèles', 'égaux'], pourquoi: 'Consécutifs : ils se suivent. Opposés : ils sont face à face.' }),
    () => { const { L, svg } = quad({ diag: true }); return { consigne: 'Complète la définition.', html: `${svg}$${G(diags(L)[0])}$ relie deux sommets opposés : c’est une {0}. $${G(cotes(L)[0])}$ est un {1}.`, trous: [mot('diagonale'), mot('côté')], etiquettes: ['diagonale', 'côté', 'médiatrice', 'sommet'], pourquoi: 'Une diagonale relie deux sommets opposés, un côté relie deux sommets qui se suivent.' }; }
  ];

  /* ================= Partie II : quadrilatères particuliers ================= */
  const nature = n => () => { const E = codee(n); return { consigne: 'Lis le codage et donne le nom le plus précis.', html: `${E.svg}C’est un {0}.`, trous: [mot(NOM[n], n === 'carre' ? { rectangle: 'C’est vrai, mais il y a un nom plus précis.', losange: 'C’est vrai, mais il y a un nom plus précis.' } : {})], etiquettes: ['rectangle', 'losange', 'carré', 'quadrilatère quelconque'], pourquoi: E.why }; };
  const TRIPLETS = [[4, 3, 5], [8, 6, 10], [12, 5, 13], [12, 9, 15], [16, 12, 20]];
  const NR = ['ABCD', 'EFGH', 'MNPQ', 'RSTU'];
  const P2 = [
    nature('rectangle'), nature('losange'), nature('carre'),
    () => { const [l, h, d] = pick(TRIPLETS), L = pick(NR); return { consigne: `$${L}$ est un rectangle. Réponds sans mesurer.`, html: `${fig({ type: 'rectangle', noms: L, angles: true, diag: true, a: 104, b: Math.max(44, 104 * h / l), h: 250, mes: { [L[0] + L[1]]: `${l} cm`, [L[1] + L[2]]: `${h} cm` } })}$${L[0]}${L[2]}$ = ${d} cm<br>$${L[2]}${L[3]}$ = {0} cm, $${L[0]}${L[3]}$ = {1} cm, $${L[1]}${L[3]}$ = {2} cm`, trous: [num(l), num(h), num(d)], pourquoi: `Les côtés opposés ont la même longueur, et les deux diagonales aussi.` }; },
    () => { const m = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 2.5]), L = pick(NR); return { consigne: `$${L}$ est un rectangle de centre $O$.`, html: `${fig({ type: 'rectangle', noms: L, angles: true, diag: true, centre: 'O' })}$${L[0]}${L[2]}$ = ${dec(2 * m)} cm, donc $O${L[0]}$ = {0} cm.`, trous: [num(m, { [dec(2 * m)]: 'C’est la diagonale entière.', [dec(4 * m)]: 'On cherche la moitié, pas le double.' })], pourquoi: `Les diagonales se coupent en leur milieu : ${dec(2 * m)} ÷ 2 = ${dec(m)} cm.` }; },
    [
      () => { const c = pick([3, 4, 5, 6, 7, 8, 9, 10, 2.5]); return { consigne: `Ce losange a un périmètre de ${dec(4 * c)} cm.`, html: `${fig({ type: 'losange', cotes: true, a: 100, b: 60 })}Chaque côté mesure {0} cm.`, trous: [num(c, { [dec(2 * c)]: 'Il y a 4 côtés, pas 2.' })], pourquoi: `Les 4 côtés ont la même longueur : ${dec(4 * c)} ÷ 4 = ${dec(c)} cm.` }; },
      () => { const c = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 1.5, 2.5]); return { consigne: `Ce carré a un côté de ${dec(c)} cm.`, html: `${fig({ type: 'carre', cotes: true, angles: true, a: 64 })}Son périmètre est {0} cm.`, trous: [num(4 * c, { [dec(2 * c)]: 'Il y a 4 côtés, pas 2.' })], pourquoi: `4 côtés de même longueur : 4 × ${dec(c)} = ${dec(4 * c)} cm.` }; }
    ],
    () => { const L = pick(['KLMN', 'ABCD', 'EFGH']); return { consigne: `$${L}$ est un losange de centre $I$.`, html: `${fig({ type: 'losange', noms: L, cotes: true, diag: true, centre: 'I', a: 105, b: 70 })}L’angle ${MJ.Angl.ang(`${L[0]}I${L[1]}`)} mesure {0}°.`, trous: [num(90)], pourquoi: 'Les diagonales d’un losange sont perpendiculaires : 90°.' }; },
    () => { const a = pick([60, 70, 80]), L = pick(NR), t = Math.tan(a / 2 * Math.PI / 180), b = Math.min(80, 100 * t); return { consigne: `$${L}$ est un losange.`, html: `${fig({ type: 'losange', noms: L, cotes: true, a: b / t, b, h: 240, angle: { [L[0]]: `${a}°`, [L[2]]: '?' } })}L’angle en $${L[2]}$ mesure {0}°.`, trous: [num(a)], pourquoi: `Dans un losange, les angles opposés ont la même mesure : ${a}°.` }; },
    () => { const n = pick(['rectangle', 'losange', 'carre']); return { consigne: 'Imagine les pliages possibles.', html: `${fig({ type: n, a: n === 'carre' ? 64 : 100, b: 58, angles: n !== 'losange', cotes: true })}Nombre d’axes de symétrie : {0}`, trous: [num(nbAxes[n], n === 'rectangle' ? { 4: 'Les diagonales d’un rectangle ne sont pas des axes.' } : n === 'carre' ? { 2: 'Pense aussi aux diagonales.' } : {})], etiquettes: ['0', '1', '2', '3', '4'], pourquoi: AXES[n] }; },
    () => ({ consigne: 'Complète les définitions.', html: 'Un rectangle a 4 {0}. Un losange a 4 {1}. Un carré a les deux à la fois.', trous: [mot('angles droits'), mot('côtés de même longueur')], etiquettes: ['angles droits', 'côtés de même longueur', 'axes de symétrie', 'diagonales'], pourquoi: 'Rectangle : 4 angles droits. Losange : 4 côtés de même longueur. Carré : les deux.' }),
    [
      () => ({ consigne: 'Complète la propriété.', html: `${fig({ type: 'losange', cotes: true, diag: true, a: 100, b: 60 })}Les diagonales d’un losange sont {0} et se coupent en leur {1}.`, trous: [mot('perpendiculaires'), mot('milieu')], etiquettes: ['perpendiculaires', 'milieu', 'parallèles', 'sommet'], pourquoi: 'Perpendiculaires, et de même milieu.' }),
      () => ({ consigne: 'Complète la propriété.', html: `${fig({ type: 'rectangle', angles: true, diag: true })}Les diagonales d’un rectangle ont la même {0} et se coupent en leur {1}.`, trous: [mot('longueur'), mot('milieu')], etiquettes: ['longueur', 'milieu', 'direction', 'sommet'], pourquoi: 'Même longueur et même milieu.' })
    ],
    () => vraiFaux(...pick(FAMILLE.filter(f => f[1]))),
    () => vraiFaux(...pick(FAMILLE.filter(f => !f[1]))),
    () => { const ok = Math.random() < .4, d = pick([50, 80, 100, 119]), e = ok ? d : d + pick([-1, 1, 2]); return Object.assign({ consigne: 'Un jardinier trace un terrain avec des cordes.', html: `Les côtés opposés ont bien la même longueur. Une diagonale mesure ${d} m et l’autre ${e} m. Le terrain est-il un rectangle ? {0}`, pourquoi: ok ? 'Oui : côtés opposés de même longueur et diagonales de même longueur.' : 'Non : dans un rectangle, les diagonales ont la même longueur.' }, OUINON(ok)); }
  ];

  /* ================= Partie III : construire ================= */
  const plan = (t, k, nom, ...v) => { const p = Z.programme(t, ...v, nom); return { p, svg: p.dessin(k) }; };
  /* le quatrième sommet, parmi quatre points d'un quadrillage */
  function quatrieme(nat) {
    const W = 11, H = 6, dans = p => p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H, meme = (p, q) => p[0] === q[0] && p[1] === q[1];
    for (;;) {
      const E = Z.tirerGrille(nat, Math.random() < .5, W, H), [A, B, K, D] = E.P;
      const faux = [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [0, 2], [-2, 0], [0, -2], [1, 1], [-1, -1]].map(d => [D[0] + d[0], D[1] + d[1]]).filter(p => dans(p) && ![A, B, K].some(q => meme(p, q)));
      const pts = shuffle([D, ...shuffle(faux).slice(0, 3)]), tous = [...pts, A, B, K];
      if (pts.length < 4 || tous.some(p => tous.some(q => p[0] === q[0] && p[1] === q[1] - 1))) continue;
      const g = MJ.Sym.plan(W, H, { fs: 21, M: 34 }).seg(A, B, { c: MJ.Sym.BLEU }).seg(B, K, { c: MJ.Sym.BLEU }), N = ['E', 'F', 'G', 'H'];
      const c = [(A[0] + K[0]) / 2, (A[1] + K[1]) / 2], angle = p => Math.round(Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI);
      [[A, 'A'], [B, 'B'], [K, 'C']].forEach(([p, n]) => g.point(p, n, { c: MJ.Sym.BLEU, a: angle(p) }));
      pts.forEach((p, i) => g.point(p, N[i], { c: MJ.Sym.ROUGE, a: 90 }));
      return { bon: N[pts.indexOf(D)], N, svg: g.svg({ aria: 'Trois sommets A, B, C et quatre points E, F, G, H sur un quadrillage' }) };
    }
  }
  const sommet4 = n => () => { const E = quatrieme(n); return { consigne: `$A$, $B$ et $C$ sont trois sommets d’un ${NOM[n]}.`, html: `${E.svg}Le quatrième sommet est le point {0}.`, trous: [point(E.bon)], etiquettes: E.N, pourquoi: `En reliant $A$, $B$, $C$ et $${E.bon}$, on obtient un ${NOM[n]}.` }; };
  const P3 = [
    sommet4('rectangle'), sommet4('losange'), sommet4('carre'),
    () => ({ consigne: 'Choisis le bon instrument.', html: 'Pour tracer un angle droit, j’utilise l’{0}. Pour reporter une longueur sans mesurer, j’utilise le {1}.', trous: [mot('équerre'), mot('compas')], etiquettes: ['équerre', 'compas', 'rapporteur', 'crayon'], pourquoi: 'L’équerre pour les angles droits, le compas pour garder un même écartement.' }),
    () => { const [l, h] = pick(Z.MESURES.rectPerp), N = pick(NR), { svg } = plan('rectPerp', 2, N, l, h); return { consigne: `On construit le rectangle $${N}$ : $${N.slice(0, 2)}$ = ${dec(l)} cm et $${N.slice(1, 3)}$ = ${dec(h)} cm.`, html: `${svg}$${N[3]}$ sera à {0} cm de $${N[0]}$, et $${N[2]}${N[3]}$ = {1} cm.`, trous: [num(h), num(l)], pourquoi: `Les côtés opposés d’un rectangle ont la même longueur : ${dec(h)} cm et ${dec(l)} cm.` }; },
    () => { const [c, d] = pick(Z.MESURES.losCompas), N = pick(NR), { svg } = plan('losCompas', 1, N, c, d); return { consigne: `On construit au compas le losange $${N}$ de côté ${dec(c)} cm.`, html: `${svg}On trace deux arcs de centre $${N[0]}$ et de rayon {0} cm, puis deux arcs de centre $${N[2]}$ et de rayon {1} cm.`, trous: [num(c, { [dec(d)]: 'C’est la longueur de la diagonale.' }), num(c, { [dec(d)]: 'C’est la longueur de la diagonale.' })], pourquoi: `Tous les côtés mesurent ${dec(c)} cm : on garde le même écartement.` }; },
    () => { const [d1, d2] = pick(Z.MESURES.losDiag), N = pick(NR), { svg } = plan('losDiag', 2, N, d1, d2); return { consigne: `On construit le losange $${N}$ : $${N[0]}${N[2]}$ = ${d1} cm et $${N[1]}${N[3]}$ = ${d2} cm.`, html: `${svg}Sur la médiatrice, on place $${N[1]}$ et $${N[3]}$ à {0} cm de $O$.`, trous: [num(d2 / 2, { [dec(d2)]: 'C’est la diagonale entière, d’un sommet à l’autre.' })], pourquoi: `$O$ est le milieu de $[${N[1]}${N[3]}]$ : ${d2} ÷ 2 = ${dec(d2 / 2)} cm.` }; },
    () => { const [r] = pick(Z.MESURES.carreDiag), N = pick(NR), { svg } = plan('carreDiag', 4, N, r); return { consigne: `Le cercle a pour centre $O$ et pour rayon ${dec(r)} cm. Les droites sont perpendiculaires.`, html: `${svg}Chaque diagonale mesure {0} cm. $${N}$ est un {1}.`, trous: [num(2 * r, { [dec(r)]: 'C’est le rayon : la diagonale est un diamètre.' }), mot(['carré'], { losange: 'C’est vrai, mais il y a un nom plus précis.', rectangle: 'C’est vrai, mais il y a un nom plus précis.' })], pourquoi: `Diagonales de ${dec(2 * r)} cm, de même milieu et perpendiculaires : c’est un carré.` }; },
    () => { const [d] = pick(Z.MESURES.rectCercle), N = pick(NR), { svg } = plan('rectCercle', 4, N, d); return { consigne: `$[${N[0]}${N[2]}]$ et $[${N[1]}${N[3]}]$ sont deux diamètres du cercle, non perpendiculaires.`, html: `${svg}$${N}$ est un {0}, car ses diagonales ont la même {1} et le même {2}.`, trous: [mot('rectangle'), mot('longueur'), mot('milieu')], etiquettes: ['rectangle', 'losange', 'longueur', 'milieu', 'angle'], pourquoi: `Deux diamètres : même longueur (${dec(d)} cm) et même milieu $O$. C’est un rectangle.` }; },
    () => ({ consigne: 'Comment suivre un programme de construction ?', html: 'On le lit en {0}, on fait une figure à {1}, puis on construit avec les {2}.', trous: [mot(['entier']), mot(['main levée']), mot(['instruments'])], etiquettes: ['entier', 'main levée', 'instruments', 'diagonale', 'couleur'], pourquoi: 'La figure à main levée aide à imaginer le résultat avant de sortir les instruments.' })
  ];

  C.exos = { p1: () => serie(P1), p2: () => serie(P2), p3: () => serie(P3) };
  C.GENS = { P1: P1.flat(), P2: P2.flat(), P3: P3.flat() };   // pour les vérifications
})(window.MJ);
