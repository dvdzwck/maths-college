/* Exercices (type A) du chapitre 10 de 4e « Équations du premier degré » : un exercice par partie de la leçon
   (I. Équation et solution, II. Résoudre, III. Mettre en équation). Calculs simples, à faire de tête.
   Écritures acceptées : −0,5 = -1/2 = « x = −0,5 » ; oui / non ; toute équation équivalente à l'énoncé. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, frac } = MJ.U;
  const { nb, num } = MJ.Aff;
  const { bin } = MJ.Dist;
  const { T, equation, signe } = MJ.Eq;
  const { eq, plus, calc, texte, test, pourquoiTest, sol, balance, PB } = MJ.Cara;
  const C = MJ.CONTENT['4e/ch10'];

  const mot = (ok, msgs = {}) => {
    const net = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|on) /, '');
    return { rep: ok[0], check: s => { const v = net(s); if (ok.some(m => net(m) === v)) return { ok: true }; const k = Object.keys(msgs).find(m => net(m) === v); return { ok: false, msg: k ? msgs[k] : '' }; } };
  };
  const ouiNon = v => mot(v ? ['oui', 'vrai'] : ['non', 'faux']);
  const L = (attendu, msgs = {}) => MJ.Lit.expr(attendu, { rep: attendu, msgs });
  const serie = (gens, n) => { const out = []; let sac = []; while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); } return out; };
  const NOMBRE = 'Tape un nombre, par exemple −3, 4,5 ou 9/2.';

  /* ================= Partie I : équation et solution ================= */
  const tester = (E, v) => {
    const { g, d } = test(E, v), ok = g === d;
    return { consigne: `Le nombre ${nb(v)} est-il solution de l’équation ?`, html: `${eq(texte(E))}<br>Pour x = ${nb(v)} : à gauche {0}, à droite {1}.<br>${nb(v)} est-il solution ? {2}`, trous: [num(g), num(d), ouiNon(ok)],
      aide: 'Tape deux nombres, puis oui ou non.', taille: 4, pourquoi: pourquoiTest(E, v) };
  };
  const P1 = [
    () => { const E = T.deuxCotes({ positif: true, max: 5 }); return tester(E, E.s); },
    () => { const E = T.deuxCotes({ max: 4 }); return tester(E, E.s + pick([1, -1])); },
    () => { const E = T.simple({ positif: true }); return tester(E, pick([E.s, E.s + 1])); },
    () => { const v = -rand(1, 3), a = rand(2, 4), b = rand(5, 9), ok = Math.random() < .5; return tester({ a, b, c: 0, d: a * v + b + (ok ? 0 : 2) }, v); },
    () => ({ consigne: 'Complète les définitions.', html: 'Une {0} est une égalité dans laquelle un nombre est inconnu.<br>Ce nombre, noté par une lettre, est l’{1}.', trous: [mot(['équation']), mot(['inconnue'])], etiquettes: shuffle(['équation', 'inconnue', 'solution', 'expression']), taille: 10, pourquoi: 'Dans 3x + 2 = x + 10, l’inconnue est x.' }),
    () => ({ consigne: 'Complète les définitions.', html: 'Une {0} est une valeur de l’inconnue pour laquelle l’égalité est {1}.<br>{2} une équation, c’est trouver toutes ses solutions.', trous: [mot(['solution']), mot(['vraie']), mot(['résoudre'], { tester: 'Tester, c’est essayer une seule valeur.' })], etiquettes: shuffle(['solution', 'vraie', 'fausse', 'Résoudre', 'Tester']), taille: 9, pourquoi: '4 est la solution de 3x + 2 = x + 10, car 14 = 14.' }),
    () => { // la balance de l'activité
      const s = rand(2, 6), c = 1, k = rand(1, 2), a = c + k, b = rand(1, 5), d = k * s + b;
      return { consigne: 'La balance est en équilibre. Traduis-la par une équation, puis teste.', html: `${balance({ x: a, n: b }, { x: c, n: d })}Chaque boîte pèse x kg : {0}<br>Pour x = ${s}, le plateau de gauche pèse {1} kg.`, trous: [equation(`${bin(a, b)} = ${bin(c, d)}`, { [`${bin(a, 0)} = ${bin(c, d)}`]: `N’oublie pas le poids de ${b} kg.` }), num(a * s + b)],
        aide: 'Tape une équation avec x, sans unité, puis un nombre.', taille: 13, pourquoi: `${bin(a, b)} = ${bin(c, d)}. ${pourquoiTest({ a, b, c, d }, s)}` };
    },
    () => { const E = T.deuxCotes(); return { consigne: 'Une équation a deux membres.', html: `Dans ${eq(E.texte)}, le membre de gauche est {0} et le membre de droite est {1}.`, trous: [L(bin(E.a, E.b)), L(bin(E.c, E.d))], aide: 'Tape une expression comme 3x + 2.', taille: 8, pourquoi: 'Les deux membres sont de chaque côté du signe =.' }; },
    () => { const E = T.simple({ positif: true }); return { consigne: 'Un de ces nombres est la solution. Lequel ?', html: `${eq(E.texte)}<br>La solution est {0}.`, trous: [sol(E.s)], etiquettes: shuffle([E.s, E.s + 1, E.s + 2, E.s + 3]).map(nb), pourquoi: `${calc(E.a, E.b, E.s)}.` }; },
    () => { const v = pick([3, -1, 2]), g = v * v, d = 2 * v + 3; return { consigne: `Le nombre ${nb(v)} est-il solution de l’équation ?`, html: `${eq('x² = 2x + 3')}<br>Pour x = ${nb(v)} : à gauche {0}, à droite {1}.<br>${nb(v)} est-il solution ? {2}`, trous: [num(g, { [-g]: '(−1)² = (−1) × (−1) = 1.' }), num(d), ouiNon(g === d)], aide: 'Tape deux nombres, puis oui ou non.', taille: 4, pourquoi: `${v < 0 ? `(${nb(v)})` : v}² = ${g} et 2 × ${v < 0 ? `(${nb(v)})` : v} + 3 = ${d}.` }; }
  ];

  /* ================= Partie II : résoudre ================= */
  const P2 = [
    () => { const s = -rand(1, 9), a = rand(2, 9), g = Math.random() < .5; return { consigne: 'Résous en une étape.', html: `${eq(`x ${g ? '+' : '−'} ${a} = ${nb(g ? s + a : s - a)}`)}<br>x = {0}`, trous: [sol(s, { [g ? s + 2 * a : s - 2 * a]: `Fais l’opération contraire : on ${g ? 'retire' : 'ajoute'} ${a} des deux côtés.` })], aide: NOMBRE, pourquoi: `On ${g ? 'retire' : 'ajoute'} ${a} des deux côtés : x = ${nb(s)}.` }; },
    () => { const s = signe() * rand(2, 9), a = pick([-1, 1]) * rand(2, 9); return { consigne: 'Résous en une étape.', html: `${eq(`${nb(a)}x = ${nb(a * s)}`)}<br>x = {0}`, trous: [sol(s, { [-s]: 'Pense à la règle des signes.', [a * s - a]: `${nb(a)}x veut dire ${nb(a)} × x : on divise.` })], aide: NOMBRE, pourquoi: `On divise des deux côtés par ${nb(a)} : x = ${nb(s)}.` }; },
    () => { const [k, d] = pick([[3, -5], [5, 1.2], [4, 3], [2, -7], [10, 0.6], [6, 2]]); return { consigne: 'Résous en une étape.', html: `${eq(`${frac('x', k)} = ${nb(d)}`)}<br>x = {0}`, trous: [sol(k * d, { [d / k]: `x est divisé par ${k} : on multiplie par ${k} des deux côtés.` })], aide: NOMBRE, pourquoi: `On multiplie des deux côtés par ${k} : x = ${nb(k * d)}.` }; },
    () => { const E = T.simple(); return { consigne: 'Résous en deux étapes.', html: `${eq(E.texte)}<br>${E.a}x = {0}<br>x = {1}`, trous: [num(E.a * E.s, { [E.d + E.b]: `On ${E.b > 0 ? 'retire' : 'ajoute'} ${Math.abs(E.b)} des deux côtés.` }), sol(E.s)], aide: NOMBRE, taille: 4, pourquoi: `${E.a}x = ${nb(E.d)} ${plus(-E.b)} = ${nb(E.a * E.s)}, puis x = ${nb(E.a * E.s)} ÷ ${E.a} = ${nb(E.s)}.` }; },
    () => { const [a, c, d, s] = pick([[4, 2, 0, -.5], [4, 1, 2, .25], [2, 3, 4, .5], [2, 5, 0, -2.5], [5, 1, 2, .2]]); return { consigne: 'La solution n’est pas un nombre entier.', html: `${eq(`${a}x + ${c} = ${d}`)}<br>${a}x = {0}<br>x = {1}`, trous: [num(d - c), sol(s)], aide: NOMBRE, taille: 4, pourquoi: `${a}x = ${nb(d - c)}, donc x = ${nb(d - c)} ÷ ${a} = ${nb(s)}.` }; },
    () => { const s = rand(1, 5), a = rand(2, 4), b = rand(5, 12), d = b - a * s; return { consigne: 'Attention au signe −.', html: `${eq(`${b} − ${a}x = ${nb(d)}`)}<br>−${a}x = {0}<br>x = {1}`, trous: [num(-a * s), sol(s, { [-s]: `On divise par −${a}.` })], aide: NOMBRE, taille: 4, pourquoi: `On retire ${b} : −${a}x = ${nb(-a * s)}. On divise par −${a} : x = ${s}.` }; },
    () => { const E = T.deuxCotes(), k = E.a - E.c; return { consigne: 'L’inconnue est des deux côtés.', html: `${eq(E.texte)}<br>${k}x = {0}<br>x = {1}`, trous: [num(k * E.s, { [E.d + E.b]: `On ${E.b > 0 ? 'retire' : 'ajoute'} ${Math.abs(E.b)} des deux côtés.` }), sol(E.s)], aide: NOMBRE, taille: 4, pourquoi: `On retire ${bin(E.c, 0)}, puis on ${E.b > 0 ? 'retire' : 'ajoute'} ${Math.abs(E.b)} : ${k}x = ${nb(k * E.s)}, donc x = ${nb(E.s)}.` }; },
    () => { const E = T.deuxCotes(), k = E.a - E.c; return { consigne: 'Regroupe d’abord les termes en x.', html: `${eq(E.texte)}<br>On retire ${bin(E.c, 0)} des deux côtés :<br>{0} = ${nb(E.d)}<br>x = {1}`, trous: [L(bin(k, E.b), { [bin(E.a + E.c, E.b)]: `On retire ${bin(E.c, 0)} : ${bin(E.a, 0)} − ${bin(E.c, 0)}.` }), sol(E.s)], aide: 'Tape une expression, puis un nombre.', taille: 8, pourquoi: `${bin(k, E.b)} = ${nb(E.d)}, puis ${k}x = ${nb(k * E.s)} et x = ${nb(E.s)}.` }; },
    () => { const k = rand(2, 5), s = signe() * rand(1, 6), q = signe() * rand(1, 5), d = k * (s + q); return { consigne: 'Développe d’abord.', html: `${eq(`${k}(x ${plus(q)}) = ${nb(d)}`)}<br>{0} = ${nb(d)}<br>x = {1}`, trous: [L(bin(k, k * q), { [bin(k, q)]: `${k} multiplie toute la parenthèse.` }), sol(s)], aide: 'Tape une expression, puis un nombre.', taille: 8, pourquoi: `${bin(k, k * q)} = ${nb(d)}, puis ${k}x = ${nb(k * s)} et x = ${nb(s)}.` }; },
    () => { const [a, b, d, n, k] = pick([[3, 5, -2, -7, 3], [3, 1, -1, -2, 3], [3, 2, 7, 5, 3], [7, 4, 6, 2, 7], [3, -4, 7, 11, 3]]); return { consigne: 'Donne la valeur exacte, avec une fraction.', html: `${eq(`${bin(a, b)} = ${nb(d)}`)}<br>${a}x = {0}<br>x = {1}`, trous: [num(n), sol(n / k, {}, `${nb(n)}/${k}`)], aide: 'Tape un nombre, puis une fraction comme −7/3.', taille: 5, pourquoi: `${a}x = ${nb(n)}, donc x = ${n < 0 ? '−' : ''}${frac(Math.abs(n), k)}. On garde la valeur exacte.` }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Une égalité reste vraie si on ajoute ou si on {0} un même nombre à ses deux {1}.<br>Elle reste vraie si on multiplie ou si on {2} ses deux membres par un même nombre non {3}.', trous: [mot(['soustrait', 'retire', 'enlève']), mot(['membres', 'côtés']), mot(['divise']), mot(['nul', 'zéro'])], etiquettes: shuffle(['soustrait', 'membres', 'divise', 'nul', 'négatif']), taille: 9, pourquoi: 'On fait toujours la même chose des deux côtés, comme sur une balance.' }),
    () => { const k = rand(2, 4), b = rand(2, 5), s = rand(1, 4), d = -k * s, ligne = d + b; return { consigne: 'Cherche l’erreur de Yanis et corrige-la.', html: `${eq(`${k}x + ${b} = ${nb(d + b)}`)}<br>Yanis écrit : ${k}x = ${nb(ligne + b)}.<br>La bonne ligne est ${k}x = {0}, donc x = {1}.`, trous: [num(d), sol(-s)], aide: NOMBRE, taille: 4, pourquoi: `Il a ajouté ${b} à droite au lieu de le retirer : ${nb(d + b)} − ${b} = ${nb(d)}.` }; }
  ];

  /* ================= Partie III : mettre un problème en équation ================= */
  const probleme = f => () => { const P = f(); return { consigne: P.nom, html: `${P.texte}${P.fig ? `<div class="sah-fig">${P.fig}</div>` : '<br>'}Soit x ${P.x}.<br>Équation : {0}<br>x = {1}${P.unite ? ` ${P.unite}` : ''}`, trous: [equation(P.eq, P.msgs), sol(P.sol)], aide: 'Tape l’équation avec la lettre x et sans unité, puis la valeur de x.', taille: 17, pourquoi: `${P.eq}. ${P.resout} ${P.phrase}` }; };
  const P3 = [
    ...PB.map(probleme),
    () => ({ consigne: 'Remets les quatre étapes dans l’ordre.', html: '1. {0} l’inconnue.<br>2. {1} l’énoncé par une équation.<br>3. {2} l’équation.<br>4. {3} le résultat, puis conclure.', trous: [mot(['choisir']), mot(['traduire']), mot(['résoudre']), mot(['vérifier'])], etiquettes: shuffle(['Choisir', 'Traduire', 'Résoudre', 'Vérifier']), taille: 9, pourquoi: 'On vérifie toujours que le résultat a un sens dans le problème.' }),
    () => { const p = rand(3, 9), f = pick([10, 15, 20, 30]), a = rand(2, 9); return { consigne: 'Traduis avec x.', html: `Prix de x tapis à ${p} pièces l’un : {0}<br>Prix avec ${f} pièces de livraison en plus : {1}<br>L’âge de Naïm dans ${a} ans, s’il a x ans : {2}`, trous: [L(`${p}x`), L(`${f} + ${p}x`), L(`x + ${a}`, { [`${a}x`]: 'Dans quelques années : on ajoute.' })], aide: 'Tape une expression comme 3x + 2.', taille: 8, pourquoi: `${p}x, puis ${f} + ${p}x, et x + ${a}.` }; }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 6) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = NOMBRE;
})(window.MJ);
