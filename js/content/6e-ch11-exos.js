/* Exercices (type A) du chapitre 11 de 6e « La médiatrice d'un segment » : un exercice de 8 questions par grande partie du cours.
   { consigne, html (trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, verifier?, pourquoi } */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { T, nota, mot, num, lettres, dist, milieu, vers, sur } = MJ.Ciel;
  const { fig, croisee, equi, cercle3 } = MJ.Med;
  const C = MJ.CONTENT['6e/ch11'], WHY = C.WHY;
  const F = o => fig(Object.assign({ w: 380, h: 200, classe: 'ob-q' }, o)) + '<br>';
  const VF = ['vrai', 'faux'], ON = ['oui', 'non'];
  const Q = q => Object.assign(q, { html: T(q.html), pourquoi: T(q.pourquoi) });
  const serie = (gens, n = 8) => shuffle(gens).slice(0, n).map(g => Q(g()));
  const vraiFaux = (html, ok, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: `${html} {0}`, trous: [mot(ok ? 'vrai' : 'faux')], etiquettes: VF, pourquoi });
  const DOUBLE = 'On cherche la moitié, pas le double.', MOITIE = 'On cherche le segment entier : c’est le double.';

  /* ================= Partie I : définition ================= */
  const estCe = type => () => { const [a, b] = lettres(2), f = croisee(type, { a, b, nom: 'd' }); return { consigne: 'Observe le codage et réponds par oui ou non.', html: `${F(f)}$(d)$ est-elle la médiatrice de $[${a}${b}]$ ? {0}`, trous: [mot(type === 'med' ? 'oui' : 'non')], etiquettes: ON, pourquoi: WHY[type] }; };
  const P1 = [
    estCe('med'), estCe('perp'), estCe('mil'),
    () => ({ consigne: 'Complète la définition.', html: 'La médiatrice d’un segment est la droite {0} à ce segment et qui passe par son {1}.', trous: [mot(['perpendiculaire']), mot('milieu')], etiquettes: ['perpendiculaire', 'parallèle', 'milieu', 'extrémité'], pourquoi: 'Il faut les deux : l’angle droit et le milieu.' }),
    () => { const [a, b] = lettres(2), n = pick([4, 6, 8, 10, 12, 14, 5, 7, 9]); return { consigne: 'Utilise le codage pour calculer.', html: `${F(Object.assign(croisee('med', { a, b, i: 'I', nom: 'd', ang: 0, h: 180 }), { cotes: [[a, b, `${n} cm`, 1, 52]] }))}$I${a}$ = {0} cm`, trous: [num(n / 2, { [dec(2 * n)]: DOUBLE })], pourquoi: `$(d)$ passe par le milieu $I$ : ${n} ÷ 2 = ${dec(n / 2)} cm.` }; },
    () => { const [a, b] = lettres(2), n = pick([2, 3, 4, 5, 6, 7, 2.5, 3.5]); return { consigne: 'Utilise le codage pour calculer.', html: `${F(Object.assign(croisee('med', { a, b, i: 'I', nom: 'd', ang: 0, h: 180 }), { mes: [[a, [190, 90], `${dec(n)} cm`, 1]] }))}$${a}${b}$ = {0} cm`, trous: [num(2 * n, { [dec(n / 2)]: MOITIE })], pourquoi: `$I$ est le milieu de $[${a}${b}]$ : 2 × ${dec(n)} = ${dec(2 * n)} cm.` }; },
    () => { const [a, b] = lettres(2); return { consigne: 'Complète avec la mesure de l’angle.', html: `${F(croisee('med', { a, b, i: 'I', nom: 'd' }))}$(d)$ est la médiatrice de $[${a}${b}]$. Elle forme avec $[${a}${b}]$ un angle de {0}°.`, trous: [num(90)], pourquoi: 'La médiatrice est perpendiculaire au segment : l’angle est droit, il mesure 90°.' }; },
    () => ({ consigne: 'Complète la phrase.', html: 'Une médiatrice est {0}.', trous: [mot(['une droite', 'droite'])], etiquettes: ['une droite', 'un segment', 'un point'], pourquoi: 'La médiatrice est une droite : elle est illimitée.' }),
    () => ({ consigne: 'Complète la phrase.', html: 'Un segment a {0} médiatrice.', trous: [mot(['une seule', 'une', '1', '1 seule'])], etiquettes: ['une seule', 'aucune', 'plus d’une'], pourquoi: 'Le segment n’a qu’un milieu, et par ce point il ne passe qu’une seule perpendiculaire.' }),
    () => { const [a, b] = lettres(2); return { consigne: 'Complète la phrase.', html: `On plie une feuille pour amener $${a}$ sur $${b}$. Le pli est la {0} de $[${a}${b}]$.`, trous: [mot(['médiatrice'])], etiquettes: ['médiatrice', 'longueur', 'parallèle'], pourquoi: `Le pli coupe $[${a}${b}]$ en son milieu, à angle droit.` }; },
    () => vraiFaux('Toute droite qui passe par le milieu d’un segment est sa médiatrice.', false, 'Il faut aussi qu’elle soit perpendiculaire au segment.'),
    () => vraiFaux('Toute droite perpendiculaire à un segment est sa médiatrice.', false, 'Il faut aussi qu’elle passe par le milieu du segment.')
  ];

  /* ================= Partie II : équidistance ================= */
  const deux = () => { const [a, b, m, n] = lettres(4); return { a, b, m, n }; };
  const P2 = [
    () => { const { a, b, m } = deux(), n = pick([4, 5, 6, 7, 8, 9, 4.5, 6.5]); return { consigne: 'Utilise la figure pour trouver la longueur.', html: `${F(Object.assign(equi({ [m]: 105 }, { a, b }), { mes: [[a, m, `${dec(n)} cm`, 1]] }))}$(d)$ est la médiatrice de $[${a}${b}]$. $${m}${b}$ = {0} cm`, trous: [num(n)], pourquoi: `$${m} ∈ (d)$, donc $${m}${b}$ = $${m}${a}$ = ${dec(n)} cm.` }; },
    () => { const { a, b, m, n } = deux(), x = pick([5, 6, 7, 8]), y = pick([3.5, 4, 4.5]); return { consigne: 'Utilise la figure pour trouver les longueurs.', html: `${F(Object.assign(equi({ [m]: 105, [n]: -58 }, { a, b, h: 250, y: 145 }), { mes: [[a, m, `${x} cm`, 1], [n, b, `${dec(y)} cm`, -1]] }))}$(d)$ est la médiatrice de $[${a}${b}]$.<br>$${m}${b}$ = {0} cm &nbsp; et &nbsp; $${n}${a}$ = {1} cm`, trous: [num(x), num(y)], pourquoi: `$${m}$ et $${n}$ sont sur $(d)$ : $${m}${b}$ = $${m}${a}$ et $${n}${a}$ = $${n}${b}$.` }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Si un point est sur la médiatrice d’un segment, alors il est à {0} distance des {1} de ce segment.', trous: [mot(['égale', 'même', 'la même']), mot(['extrémités', 'extrémité', 'bouts'])], etiquettes: ['égale', 'grande', 'extrémités', 'milieux'], pourquoi: 'C’est la propriété d’équidistance.' }),
    () => { const { a, b, m } = deux(); return { consigne: 'Complète la propriété réciproque.', html: `Si $${m}${a}$ = $${m}${b}$, alors $${m}$ est sur la {0} de $[${a}${b}]$.`, trous: [mot('médiatrice')], etiquettes: ['médiatrice', 'parallèle', 'longueur'], pourquoi: `$${m}$ est à égale distance de $${a}$ et de $${b}$.` }; },
    () => ({ consigne: 'Complète avec le mot du cours.', html: 'Un point situé à égale distance de deux points est {0} de ces deux points.', trous: [mot(['équidistant'])], etiquettes: ['équidistant', 'perpendiculaire', 'sécant'], pourquoi: '« Équidistant » veut dire « à égale distance ».' }),
    () => { const { a, b, m } = deux(), x = rand(3, 8), ok = Math.random() < .5, y = ok ? x : x + pick([.5, -.5, .2]); return { consigne: 'Réponds par oui ou non.', html: `$${m}${a}$ = ${x} cm et $${m}${b}$ = ${dec(y)} cm.<br>$${m}$ est-il sur la médiatrice de $[${a}${b}]$ ? {0}`, trous: [mot(ok ? 'oui' : 'non')], etiquettes: ON, pourquoi: ok ? `$${m}${a}$ = $${m}${b}$ : $${m}$ est sur la médiatrice.` : `$${m}${a}$ et $${m}${b}$ sont différents : $${m}$ n’est pas sur la médiatrice.` }; },
    () => { const [k, l, m] = lettres(9).filter(x => !'AB'.includes(x)), x = rand(4, 8), bon = pick([k, l, m]), D = Object.fromEntries([k, l, m].map((p, i) => [p, p === bon ? [x + i, x + i] : [x + i, x + i + pick([1, -1])]])); return { consigne: 'Trouve le point qui est sur la médiatrice.', html: `${[k, l, m].map(p => `$${p}A$ = ${D[p][0]} cm et $${p}B$ = ${D[p][1]} cm`).join('<br>')}<br>Le point qui est sur la médiatrice de $[AB]$ est {0}.`, trous: [nota(bon)], etiquettes: [k, l, m], pourquoi: `$${bon}A$ = $${bon}B$ : $${bon}$ est équidistant de $A$ et de $B$.` }; },
    () => { const [r, s, t] = lettres(3); return { consigne: 'Complète la phrase.', html: `$${r}${s}${t}$ est un triangle isocèle en $${r}$ : $${r}${s}$ = $${r}${t}$.<br>Donc la médiatrice de $[${s}${t}]$ passe par le point {0}.`, trous: [nota(r)], etiquettes: shuffle([r, s, t]), pourquoi: `$${r}$ est à égale distance de $${s}$ et de $${t}$, donc il est sur la médiatrice de $[${s}${t}]$.` }; },
    () => { const { a, b, m } = deux(), n = rand(4, 9), i = rand(2, n - 2); return { consigne: 'Calcule le périmètre du triangle.', html: `${F(Object.assign(equi({ [m]: 105 }, { a, b, i: 'I', y: 145 }), { mes: [[a, m, `${n} cm`, 1], [a, [190, 145], `${i} cm`, -1]] }))}$(d)$ est la médiatrice de $[${a}${b}]$. Le périmètre de $${m}${a}${b}$ est {0} cm.`, trous: [num(2 * n + 2 * i, { [dec(2 * n + i)]: `Attention : $${a}${b}$ est le double de ${i} cm.`.replace(/\$/g, ''), [dec(n + 2 * i)]: 'Il y a trois côtés.' })], pourquoi: `$${m}${a}$ = $${m}${b}$ = ${n} cm et $${a}${b}$ = 2 × ${i} = ${2 * i} cm : ${n} + ${n} + ${2 * i} = ${2 * n + 2 * i} cm.` }; },
    () => { const n = rand(3, 9); return { consigne: 'Complète avec un nombre.', html: `Un incendie est sur la médiatrice de $[AB]$, où $A$ et $B$ sont deux casernes. Il est à ${n} km de $A$, donc à {0} km de $B$.`, trous: [num(n)], pourquoi: `L’incendie est à égale distance des deux casernes : ${n} km.` }; }
  ];

  /* ================= Partie III : construire ================= */
  const P3 = [
    () => ({ consigne: 'Complète la méthode sans compas.', html: 'Je place le {0} du segment, puis je trace la perpendiculaire avec l’{1}.', trous: [mot('milieu'), mot('équerre')], etiquettes: ['milieu', 'bout', 'équerre', 'éponge'], pourquoi: 'La médiatrice passe par le milieu, à angle droit.' }),
    () => ({ consigne: 'Complète la méthode au compas.', html: 'J’ouvre le compas d’un écart plus {0} que la {1} du segment.', trous: [mot('grand'), mot('moitié')], etiquettes: ['grand', 'petit', 'moitié', 'double'], pourquoi: 'Sinon, les arcs ne se coupent pas.' }),
    () => ({ consigne: 'Complète la méthode au compas.', html: 'Quand je passe du centre $A$ au centre $B$, je {0} l’écartement du compas.', trous: [mot(['garde', 'conserve', 'ne change pas'])], etiquettes: ['garde', 'double', 'change'], pourquoi: 'Les points d’intersection doivent être à égale distance de $A$ et de $B$.' }),
    () => { const [a, b] = lettres(2), n = pick([5, 6, 7, 8, 9, 10, 3, 11]); return { consigne: 'Calcule où placer le milieu.', html: `Je trace la médiatrice de $[${a}${b}]$ à l’équerre. $${a}${b}$ = ${n} cm.<br>Je place le milieu à {0} cm de $${a}$.`, trous: [num(n / 2, { [dec(2 * n)]: DOUBLE })], pourquoi: `${n} ÷ 2 = ${dec(n / 2)} cm.` }; },
    () => { const n = pick([6, 8, 10, 12]), bon = n / 2 + pick([1, 2]); return { consigne: 'Choisis le bon écart de compas.', html: `$AB$ = ${n} cm. Pour tracer la médiatrice de $[AB]$ au compas, je peux prendre un écart de {0}.`, trous: [{ rep: `${bon} cm`, check: s => { const v = MJ.U.lireNombre(s); if (!v) return { ok: false, msg: 'Écris une longueur en cm.' }; const x = v.n / v.d; return x > n / 2 ? { ok: true } : { ok: false, msg: 'Les arcs ne se couperaient pas en deux points.' }; } }], etiquettes: shuffle([`${bon} cm`, `${n / 2} cm`, `${n / 2 - 1} cm`, `${n / 2 - 2} cm`]), pourquoi: `L’écart doit être plus grand que ${n} ÷ 2 = ${n / 2} cm.` }; },
    () => { const [e, f, a, b] = lettres(4), x = rand(3, 5), y = x + rand(1, 3); return { consigne: 'Complète la conclusion.', html: `$${e}${a}$ = $${e}${b}$ = ${x} cm et $${f}${a}$ = $${f}${b}$ = ${y} cm.<br>La droite $(${e}${f})$ est la {0} de $[${a}${b}]$.`, trous: [mot('médiatrice')], etiquettes: ['médiatrice', 'parallèle', 'longueur'], pourquoi: `$${e}$ et $${f}$ sont équidistants de $${a}$ et de $${b}$ : ils sont tous les deux sur la médiatrice.` }; },
    () => ({ consigne: 'Complète avec un nombre.', html: 'Pour tracer la médiatrice au compas, il faut {0} points d’intersection des arcs.', trous: [mot(['deux', '2'])], etiquettes: ['deux', 'cinq', 'dix'], pourquoi: 'Deux points suffisent pour tracer une droite.' }),
    () => ({ consigne: 'Quel instrument manque ?', html: 'Sans équerre, on construit une médiatrice avec une règle et un {0}.', trous: [mot(['compas'])], etiquettes: ['compas', 'rapporteur', 'crayon rouge'], pourquoi: 'Le compas permet de trouver deux points équidistants des extrémités.' }),
    () => { const [a, b] = lettres(2), t = pick(['angle', 'long']); return { consigne: 'Que faut-il encore coder ?', html: `${F(Object.assign(croisee('med', { a, b, nom: 'd' }), t === 'angle' ? { droits: [] } : { marques: [] }))}$(d)$ est la médiatrice de $[${a}${b}]$. Sur cette figure, il manque le codage {0}.`, trous: [mot(t === 'angle' ? ['de l’angle droit', 'angle droit'] : ['des longueurs égales', 'longueurs égales'])], etiquettes: ['de l’angle droit', 'des longueurs égales'], pourquoi: 'On code l’angle droit et les deux longueurs égales.' }; },
    () => { const E = shuffle([['A', 'Je trace la droite $(EF)$.', 3], ['B', 'J’ouvre le compas de plus de la moitié de $AB$.', 1], ['C', 'Je trace des arcs de centre $A$, puis de centre $B$.', 2]]).map((e, i) => ['①②③'[i], e[1], e[2]]), r = k => E.find(e => e[2] === k)[0]; return { consigne: 'Remets les étapes dans l’ordre.', html: `${E.map(e => `${e[0]} ${e[1]}`).join('<br>')}<br>Ordre : {0} puis {1} puis {2}`, trous: [1, 2, 3].map(k => ({ rep: r(k), check: s => ({ ok: s.trim() === r(k) || s.trim() === String('①②③'.indexOf(r(k)) + 1) }) })), etiquettes: ['①', '②', '③'], pourquoi: 'On règle le compas, on trace les arcs, puis la droite qui passe par $E$ et $F$.' }; },
    () => vraiFaux('Au compas, on peut construire la médiatrice sans mesurer le segment.', true, 'Il suffit d’un écart plus grand que la moitié : pas besoin de règle graduée.')
  ];

  /* ================= Partie IV : triangle ================= */
  function triangle(r = 82) {
    for (;;) {
      const O = [190, 116], a = rand(0, 359), t = [a, a + rand(80, 150), 0]; t[2] = t[1] + rand(80, 150);
      if (t[2] - a > 285 || t[2] - a < 200) continue;
      return { O, P: t.map(x => [O[0] + r * Math.cos(x * Math.PI / 180), O[1] + r * Math.sin(x * Math.PI / 180)]), r };
    }
  }
  const figTri = ({ cercle = true, meds = 0, nomO = 'O', rayon = false, a = 'A', b = 'B', c = 'C' } = {}) => {
    const { O, P, r } = triangle(), n = [a, b, c], pts = { [a]: P[0], [b]: P[1], [c]: P[2], [nomO]: O };
    const med = (p, q) => { const m = milieu(p, q); return { t: 'd', p: [m, sur(m, [-vers(p, q)[1], vers(p, q)[0]], 50)], c: 'rouge', w: 2.4 }; };
    return { w: 380, h: 232, pts, traits: [[0, 1], [1, 2], [0, 2]].map(([i, j]) => ({ t: 's', p: [n[i], n[j]] })).concat([[0, 1], [1, 2], [0, 2]].slice(0, meds).map(([i, j]) => med(P[i], P[j])), rayon ? [{ t: 's', p: [nomO, a], c: '#5c677d', dash: true }] : []), dessous: cercle ? `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="none" stroke="#1c7ed6" stroke-width="3"/>` : '', mes: [] };
  };
  const P4 = [
    () => { const n = rand(3, 9); return { consigne: 'Utilise la propriété du cercle circonscrit.', html: `${F(Object.assign(figTri({ meds: 2 }), {}))}Les médiatrices du triangle $ABC$ se coupent en $O$. On sait que $OA$ = ${n} cm.<br>$OB$ = {0} cm et $OC$ = {1} cm`, trous: [num(n), num(n)], pourquoi: `$O$ est à égale distance des trois sommets : $OA$ = $OB$ = $OC$ = ${n} cm.` }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Les trois médiatrices d’un triangle sont {0} : elles se coupent en un même point.', trous: [mot(['concourantes'])], etiquettes: ['concourantes', 'parallèles', 'égales'], pourquoi: 'Des droites concourantes se coupent toutes en un même point.' }),
    () => ({ consigne: 'Complète la définition.', html: 'Le cercle qui passe par les trois sommets d’un triangle est son cercle {0}.', trous: [mot(['circonscrit'])], etiquettes: ['circonscrit', 'équidistant', 'concourant'], pourquoi: 'Son centre est le point d’intersection des médiatrices.' }),
    () => ({ consigne: 'Complète avec un nombre.', html: 'Pour trouver le centre du cercle circonscrit, il suffit de tracer {0} médiatrices.', trous: [mot(['deux', '2'])], etiquettes: ['deux', 'cinq', 'six'], pourquoi: 'La troisième passe automatiquement par leur point d’intersection.' }),
    () => { const n = rand(3, 9); return { consigne: 'Calcule.', html: `${F(figTri({ rayon: true }))}Le cercle circonscrit à $ABC$ a pour centre $O$, et $OA$ = ${n} cm.<br>Son diamètre mesure {0} cm.`, trous: [num(2 * n, { [n]: 'C’est le rayon. Le diamètre est le double.' })], pourquoi: `$OA$ est un rayon : 2 × ${n} = ${2 * n} cm.` }; },
    () => { const [v] = shuffle(['A', 'B', 'C']), [x, y] = 'ABC'.replace(v, ''), n = rand(3, 8); return { consigne: 'Trouve la distance manquante.', html: `$O$ est sur la médiatrice de $[${x}${y}]$ et sur celle de $[${y}${v}]$.<br>$O${x}$ = ${n} km, $O${y}$ = ${n} km et $O${v}$ = {0} km.`, trous: [num(n)], pourquoi: `$O${x}$ = $O${y}$ et $O${y}$ = $O${v}$ : les trois distances sont égales.` }; },
    () => ({ consigne: 'Complète la phrase.', html: `${F(figTri({ meds: 3 }))}Le point $O$, où se coupent les médiatrices, est le {0} du cercle circonscrit.`, trous: [mot('centre')], etiquettes: ['centre', 'rayon', 'sommet'], pourquoi: `$O$ est à égale distance de $A$, $B$ et $C$ : c’est le centre du cercle.` }),
    () => ({ consigne: 'Complète la phrase.', html: 'Trois villages veulent une caserne à égale distance de chacun. On la place à l’intersection des {0} du triangle.', trous: [mot(['médiatrices', 'médiatrice'])], etiquettes: ['médiatrices', 'côtés', 'sommets'], pourquoi: 'Le point d’intersection des médiatrices est à égale distance des trois sommets.' }),
    () => vraiFaux('Le centre d’un cercle est sur la médiatrice de $[AB]$ quand $A$ et $B$ sont sur le cercle.', true, 'Le centre est à la même distance de $A$ et de $B$ : c’est le rayon.'),
    () => vraiFaux(`Si $OA$ = $OB$ = $OC$, alors un cercle de centre $O$ passe par $A$, $B$ et $C$.`, true, 'Les trois points sont à la même distance de $O$ : cette distance est le rayon.')
  ];

  C.exos = { p1: () => serie(P1), p2: () => serie(P2), p3: () => serie(P3), p4: () => serie(P4) };
  C.gens = { P1, P2, P3, P4, Q };   // pour les vérifications
})(window.MJ);
