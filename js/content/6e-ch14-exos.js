/* Exercices (type A) du chapitre 14 de 6e « Symétrie axiale » : un exercice de 8 questions par grande partie du cours.
   { consigne, html (trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi }
   Écritures acceptées : 7 = 7 cm ; A' = A’ = A′ ; [AB] = AB = BA ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { T, mot, num } = MJ.Ciel, S = MJ.Sym;
  const { plan, sym, milieu, paire, TRI, NOMS, prime, perim, cm, deg, lettres, analyser, BLEU, ROUGE } = S;
  const { candidats, deux, dire, FORMES, forme, nbAxes } = MJ.Carn;
  const C = MJ.CONTENT['6e/ch14'];
  /* étiquettes mélangées, sauf les nombres et les couples oui / non, vrai / faux */
  const melange = L => (L && L.length > 2 && !L.every(e => /^\d+$/.test(e) || /^[EFGH]$/.test(e)) ? { etiquettes: shuffle(L) } : {});
  const Q = q => Object.assign(q, melange(q.etiquettes), { consigne: T(q.consigne), html: T(q.html), pourquoi: T(q.pourquoi) });
  const serie = (gens, n = 8) => shuffle(gens).slice(0, n).map(g => Q(g()));
  const etq = (...L) => shuffle([...new Set(L.map(String))]);
  const maj1 = t => t[0].toUpperCase() + t.slice(1);
  const OUINON = ok => ({ trous: [mot(ok ? 'oui' : 'non')], etiquettes: ['oui', 'non'] });
  const vraiFaux = (html, ok, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: `${html} {0}`, trous: [mot(ok ? 'vrai' : 'faux')], etiquettes: ['vrai', 'faux'], pourquoi });
  const fig = (nom, o = {}) => forme(nom, Object.assign({ classe: 'ca-forme-q' }, o));
  const long = x => `${dec(x)} cm`;

  /* ================= Partie I : figures symétriques ================= */
  const paireQ = (quoi, type) => () => { const E = deux(quoi, { type }); return Object.assign({ consigne: 'Les deux figures sont-elles symétriques par rapport à $(d)$ ?', html: `${E.svg}{0}`, pourquoi: E.why }, OUINON(E.ok)); };
  const droite = () => {
    const ok = Math.random() < .5, [n, a, w] = ok ? pick([['carré', 45, 'La diagonale d’un carré est un axe de symétrie.'], ['masque', 90, 'Les deux moitiés du masque se superposent.'], ['éventail', 90, 'Les deux moitiés de l’éventail se superposent.'], ['losange', 0, 'La diagonale d’un losange est un axe de symétrie.']])
      : pick([['rectangle', 30, 'Si on plie un rectangle sur sa diagonale, les coins ne se superposent pas.'], ['masque', 0, 'Le haut et le bas du masque sont différents.'], ['parallélogramme', 90, 'Les deux moitiés ne se superposent pas.'], ['cœur', 0, 'Le haut et le bas du cœur sont différents.']]);
    return Object.assign({ consigne: 'La droite violette est-elle un axe de symétrie ?', html: `${fig(n, { droite: a })}{0}`, pourquoi: w }, OUINON(ok));
  };
  const lettre = () => { const l = pick([...'EKNTWZAHRBS']), n = analyser(l).axes; return { consigne: 'Compte les axes de symétrie de la lettre.', html: `${S.mot(l, { classe: 'jk-mot-q', c: '#7b3fb5' })}La lettre ${l} a {0} axe(s) de symétrie.`, trous: [num(n)], etiquettes: ['0', '1', '2', '3'], pourquoi: `La lettre ${l} : ${nbAxes({ axes: n })}.` }; };
  const P1 = [
    paireQ('ok', 'vert'), paireQ('glisse', 'vert'), () => paireQ(pick(['loin', 'decale']), 'vert')(), paireQ('ok', 'horiz'), droite, droite, lettre,
    () => ({ consigne: 'Complète la définition.', html: 'Deux figures sont symétriques par rapport à $(d)$ si elles se {0} quand on {1} le long de $(d)$.', trous: [mot('superposent'), mot('plie')], etiquettes: ['superposent', 'coupent', 'plie', 'glisse'], pourquoi: 'La symétrie axiale, c’est un pliage : les deux figures se superposent.' }),
    () => ({ consigne: 'Complète la phrase.', html: `${deux('ok').svg}La droite $(d)$ s’appelle l’{0} de symétrie. La figure rouge est l’{1} de la figure bleue.`, trous: [mot('axe'), mot(['image'])], etiquettes: ['axe', 'image', 'angle', 'ombre'], pourquoi: '$(d)$ est l’axe de symétrie, et chaque figure est l’image de l’autre.' }),
    () => { const n = pick(['masque', 'cœur', 'éventail', 'parallélogramme', 'rectangle']), f = FORMES[n]; return { consigne: 'Imagine les pliages possibles.', html: `${fig(n)}Nombre d’axes de symétrie : {0}`, trous: [num(f.axes)], etiquettes: ['0', '1', '2', '3', '4'], pourquoi: `${maj1(f.un)} : ${nbAxes(f)}.` }; }
  ];

  /* ================= Partie II : symétrique d'un point ================= */
  const quel = type => () => { const E = candidats(type); return { consigne: 'Quel point est le symétrique de $A$ ?', html: `${E.svg}Le symétrique de $A$ par rapport à $(d)$ est {0}.`, trous: [lettres(E.bon)], etiquettes: E.noms, pourquoi: `${E.why} C’est $${E.bon}$.` }; };
  const DEMI = [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10];
  const P2 = [
    quel('vert'), quel('horiz'), quel('diag'),
    () => ({ consigne: 'Complète la définition.', html: `${milieu({ type: 'axe' })}$A′$ est le symétrique de $A$ : $(d)$ est la {0} de $[AA′]$. Elle est {1} à $[AA′]$ et passe par son {2}.`, trous: [mot('médiatrice'), mot('perpendiculaire'), mot('milieu')], etiquettes: etq('médiatrice', 'perpendiculaire', 'milieu', 'parallèle', 'extrémité'), pourquoi: 'La médiatrice d’un segment le coupe en son milieu, à angle droit.' }),
    () => { const m = pick(DEMI); return { consigne: `$A$ est à ${long(m)} de $(d)$.`, html: `${milieu({ type: 'axe', demi: long(m), demi2: '?' })}Son symétrique $A′$ est à {0} cm de $(d)$.`, trous: [num(m, { [dec(2 * m)]: 'C’est la distance entre A et A′.' })], pourquoi: `$A$ et $A′$ sont à la même distance de $(d)$ : ${long(m)}.` }; },
    () => { const m = pick(DEMI); return { consigne: `$A$ est à ${long(m)} de $(d)$.`, html: `${milieu({ type: 'axe', demi: long(m), tout: '?' })}$AA′$ = {0} cm`, trous: [num(2 * m, { [dec(m)]: 'C’est seulement la distance de A à (d).' })], pourquoi: `$(d)$ passe par le milieu de $[AA′]$ : 2 × ${dec(m)} = ${long(2 * m)}.` }; },
    () => { const m = pick([4, 6, 8, 10, 12, 14, 16, 18, 20, 5, 7, 9]); return { consigne: `$AA′$ = ${long(m)}.`, html: `${milieu({ type: 'axe', demi: '?', tout: long(m) })}$A$ est à {0} cm de $(d)$.`, trous: [num(m / 2, { [dec(m)]: 'C’est la longueur entière, de A à A′.', [dec(2 * m)]: 'On cherche la moitié, pas le double.' })], pourquoi: `On partage en deux : ${m} ÷ 2 = ${long(m / 2)}.` }; },
    () => { const G = plan(8, 4).axe({ type: 'vert', x: 4 }).point([4, rand(1, 3)], 'M', { c: BLEU, a: 0 }); return { consigne: '$M$ est sur l’axe $(d)$.', html: `${G.svg({ aria: 'Un point M sur l’axe (d)' })}Le symétrique de $M$ est {0}.`, trous: [{ rep: 'M', check: s => (lettres('M').check(s).ok || /lui.?m[eê]me/i.test(s) ? { ok: true } : { ok: false, msg: 'Quand on plie le long de (d), M ne bouge pas.' }) }], pourquoi: 'Un point de l’axe est son propre symétrique : c’est $M$ lui-même.', taille: 9 }; },
    () => { const n = rand(2, 4), g = Math.random() < .5, G = plan(10, 4).axe({ type: 'vert', x: 5 }).point([g ? 5 - n : 5 + n, rand(1, 3)], 'A', { c: BLEU, a: 90 }); return { consigne: 'Compte les carreaux.', html: `${G.svg({ aria: 'Un point A et un axe vertical sur quadrillage' })}$A′$ est à {0} carreaux de $(d)$, du côté {1}.`, trous: [num(n, { [2 * n]: 'C’est la distance entre A et A′.' }), mot(g ? ['droit', 'droite'] : ['gauche'])], etiquettes: etq(n, n + 1, 2 * n, 'gauche', 'droit'), pourquoi: `Même distance, de l’autre côté : ${dire(n, { type: 'vert' })} à ${g ? 'droite' : 'gauche'} de $(d)$.` }; },
    () => ({ consigne: 'Construire le symétrique de $A$ au compas.', html: 'On choisit deux points $M$ et $N$ sur {0}. On trace un arc de centre $M$, puis un arc de centre $N$ : ils passent tous les deux par {1}.', trous: [{ rep: '(d)', check: s => ({ ok: /^\s*(l[’']?\s*axe\s*)?\(?\s*d\s*\)?\s*$/i.test(s) || /^\s*l?[’']?\s*axe\s*$/i.test(s), msg: '' }) }, lettres('A')], etiquettes: ['(d)', 'A', '[MN]', 'M'], pourquoi: 'Les deux arcs passent par $A$. Ils se recoupent en $A′$, de l’autre côté de $(d)$.' }),
    () => { const [t, ok, w] = pick([['$(AA′)$ et $(d)$ sont parallèles.', false, 'Elles sont perpendiculaires.'], ['$(d)$ passe par le milieu de $[AA′]$.', true, '$(d)$ est la médiatrice de $[AA′]$.'], ['$A$ et $A′$ sont du même côté de $(d)$.', false, 'Ils sont de part et d’autre de $(d)$.'], ['$(AA′)$ et $(d)$ sont perpendiculaires.', true, '$(d)$ est la médiatrice de $[AA′]$.']]); return vraiFaux(`${milieu({ type: 'axe' })}${t}`, ok, w); }
  ];

  /* ================= Partie III : propriétés ================= */
  const tri = () => { const t = pick(TRI), N = pick(NOMS), i = rand(0, 2); return { t, N, N2: prime(N), i, cote: N[i] + N[(i + 1) % 3], cote2: prime(N[i] + N[(i + 1) % 3]) }; };
  const fT = (E, o = {}) => paire(E.t, Object.assign({ mode: 'axe', noms: E.N }, o));
  const angle = t => MJ.Angl.ang(t);
  const LONGUEUR = () => { const E = tri(), c2 = [null, null, null]; c2[E.i] = '?'; return { consigne: `$${E.N2}$ est le symétrique de $${E.N}$ par rapport à $(d)$.`, html: `${fT(E, { cotes: cm(E.t.cotes), cotes2: c2 })}$${E.cote2}$ = {0} cm`, trous: [num(E.t.cotes[E.i])], pourquoi: `La symétrie conserve les longueurs : $${E.cote2}$ = $${E.cote}$ = ${long(E.t.cotes[E.i])}.` }; };
  const P3 = [
    LONGUEUR, LONGUEUR,
    () => { const E = tri(), i = pick([0, 1, 2].filter(k => E.t.angles[k] !== 90)), a = E.t.angles[i], a2 = [null, null, null], n = E.N[(i + 2) % 3] + E.N[i] + E.N[(i + 1) % 3]; a2[i] = '?'; return { consigne: `$${E.N2}$ est le symétrique de $${E.N}$ par rapport à $(d)$.`, html: `${fT(E, { angles: deg(E.t.angles), angles2: a2 })}${angle(prime(n))} = {0}°`, trous: [num(a)], pourquoi: `La symétrie conserve les angles : ${angle(prime(n))} = ${angle(n)} = ${a}°.` }; },
    () => { const E = tri(), p = perim(E.t); return { consigne: `$${E.N2}$ est le symétrique de $${E.N}$ par rapport à $(d)$.`, html: `${fT(E, { cotes: cm(E.t.cotes) })}Le périmètre de $${E.N2}$ est {0} cm.`, trous: [num(p, { [dec(2 * p)]: 'C’est le périmètre des deux triangles.' })], pourquoi: `La symétrie conserve les périmètres : ${E.t.cotes.map(dec).join(' + ')} = ${long(p)}.` }; },
    () => { const E = tri(); return { consigne: `L’aire du triangle $${E.N}$ est ${E.t.aire} cm².`, html: `${fT(E)}L’aire de son symétrique $${E.N2}$ est {0} cm².`, trous: [S.num(E.t.aire, 'A', { [dec(2 * E.t.aire)]: 'Le triangle ne grandit pas.' })], pourquoi: `La symétrie conserve les aires : ${E.t.aire} cm².` }; },
    () => { const r = pick([2, 3, 4, 5, 2.5, 6]), G = plan(10, 4, { grille: false }).axe({ type: 'vert', x: 5 }).cercle([2, 2], 1.7).cercle([8, 2], 1.7, { c: ROUGE }).seg([2, 2], [3.7, 2], { c: BLEU }).texte([2.7, 2.5], long(r), BLEU).point([2, 2], 'O', { c: BLEU, a: 250 }).point([8, 2], 'O′', { c: ROUGE, a: 270 }); return { consigne: 'Le cercle rouge est le symétrique du cercle bleu.', html: `${G.svg({ aria: 'Un cercle de centre O et son symétrique de centre O′' })}Son rayon mesure {0} cm. Son centre $O′$ est le {1} de $O$.`, trous: [num(r, { [dec(2 * r)]: 'Le cercle ne grandit pas.' }), mot('symétrique')], etiquettes: etq(dec(r), dec(2 * r), 'symétrique', 'milieu'), pourquoi: `Le symétrique d’un cercle est un cercle de même rayon : ${long(r)}.` }; },
    () => { const E = tri(), [a, b] = [E.cote, E.cote2]; return { consigne: `$${E.N2}$ est le symétrique de $${E.N}$ par rapport à $(d)$.`, html: `${fT(E)}Le symétrique du segment $[${a}]$ est le segment {0}.`, trous: [lettres(`[${b}]`)], etiquettes: [0, 1, 2].map(k => `[${prime(E.N[k] + E.N[(k + 1) % 3])}]`), pourquoi: `$${a[0]}$ a pour symétrique $${prime(a[0])}$ et $${a[1]}$ a pour symétrique $${prime(a[1])}$ : c’est $[${b}]$.` }; },
    () => { const [t, r, w, L] = pick([['Le symétrique d’une droite est {0}.', ['une droite', 'droite'], 'La symétrie conserve l’alignement.', ['une droite', 'un cercle', 'un point']], ['Le symétrique d’un segment est un segment de même {0}.', ['longueur'], 'La symétrie conserve les longueurs.', ['longueur', 'couleur', 'milieu']], ['La figure est retournée, mais elle n’est pas {0}.', ['déformée'], 'Longueurs, angles et aires ne changent pas.', ['déformée', 'pliée', 'déplacée']]]); return { consigne: 'Complète la propriété.', html: t, trous: [mot(r)], etiquettes: L, pourquoi: w }; },
    () => { const c = rand(3, 9), [t, ok, w] = pick([[`Le symétrique d’un carré de côté ${c} cm est un carré de côté ${c} cm.`, true, 'La symétrie conserve les longueurs et les angles.'], [`Le symétrique d’un segment de ${c} cm mesure ${2 * c} cm.`, false, `La symétrie conserve les longueurs : il mesure ${c} cm.`], ['Le symétrique d’un angle droit est un angle droit.', true, 'La symétrie conserve les angles.'], ['La symétrie axiale agrandit les figures.', false, 'Elle conserve les longueurs et les aires.']]); return vraiFaux(t, ok, w); }
  ];

  /* ================= Partie IV : axes des figures usuelles ================= */
  const AIDE = {
    'carré': 'Les deux diagonales et les deux médiatrices des côtés : 4 axes.', 'rectangle': 'Les deux médiatrices des côtés : 2 axes. Les diagonales n’en sont pas.', 'losange': 'Ses deux diagonales : 2 axes.',
    'triangle isocèle': 'Un seul axe : il passe par le sommet principal.', 'triangle équilatéral': 'Les médiatrices des trois côtés : 3 axes.', 'segment': 'Sa médiatrice et la droite qui le porte : 2 axes.', 'octogone régulier': 'L’octogone régulier a 8 côtés égaux et 8 axes : 4 passent par les sommets, 4 par les milieux des côtés.'
  };
  const PIEGE = { rectangle: { 4: 'Attention : les diagonales d’un rectangle ne sont pas des axes.' }, 'carré': { 2: 'Pense aussi aux diagonales.' }, segment: { 1: 'Il y a aussi la droite qui porte le segment.' }, losange: { 4: 'Seules les diagonales sont des axes.' } };
  const combien = n => () => { const f = FORMES[n]; return { consigne: 'Combien d’axes de symétrie ?', html: `${fig(n)}${maj1(f.un)} a {0} axe(s) de symétrie.`, trous: [num(f.axes, PIEGE[n] || {})], pourquoi: AIDE[n] }; };
  const P4 = [
    combien('carré'), combien('rectangle'), combien('losange'), combien('triangle isocèle'), combien('triangle équilatéral'), combien('segment'), combien('octogone régulier'),
    () => ({ consigne: 'Le cercle est spécial !', html: `${fig('cercle')}Un cercle a {0} d’axes : toutes les droites qui passent par son {1}.`, trous: [mot(['une infinité', 'infinité']), mot('centre')], etiquettes: ['une infinité', 'une dizaine', 'centre', 'rayon'], pourquoi: 'Chaque droite qui passe par le centre est un axe de symétrie du cercle.' }),
    () => { const [n, r] = pick([[4, 'carré'], [3, 'triangle équilatéral'], [1, 'triangle isocèle']]); return { consigne: 'Qui suis-je ?', html: `J’ai exactement ${n} axe${n > 1 ? 's' : ''} de symétrie. Je suis un {0}.`, trous: [mot(r)], etiquettes: ['carré', 'rectangle', 'triangle équilatéral', 'triangle isocèle'], pourquoi: AIDE[r] }; },
    () => { const [t, ok, w] = pick([['Les diagonales d’un rectangle sont des axes de symétrie.', false, AIDE.rectangle], ['Les diagonales d’un losange sont des axes de symétrie.', true, AIDE.losange], ['Un triangle aux trois côtés différents n’a aucun axe de symétrie.', true, 'Avec un axe, deux côtés auraient la même longueur.'], ['Le carré a plus d’axes que le rectangle.', true, 'Le carré en a 4, le rectangle 2.']]); return vraiFaux(t, ok, w); }
  ];

  C.exos = { p1: () => serie(P1), p2: () => serie(P2), p3: () => serie(P3), p4: () => serie(P4) };
  C.GENS = { P1, P2, P3, P4 };   // pour les vérifications
})(window.MJ);
