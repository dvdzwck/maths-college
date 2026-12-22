/* Exercices (type A) du chapitre 10 de 3e « Équations, équation produit nul et factorisation ».
   Un exercice par grande partie du cours (I. Vocabulaire, II. Premier degré, III. Produit nul, IV. x² = a, V. Mettre en équation).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, verifier?, pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées : 4,5 = 9/2 = « x = 4,5 » ; « 3 et −5 » = « −5 ; 3 » = « x = 3 ou x = −5 » ;
   √7 = « racine de 7 » ; « aucune » = « pas de solution » ; toutes les équations équivalentes à l’énoncé.
   Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, frac } = MJ.U;
  const { nb, num } = MJ.Aff;
  const { bin, par } = MJ.Dist;
  const { sols, equation, T, PB, pn, signe } = MJ.Eq;
  const C = MJ.CONTENT['3e/ch10'];

  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const v = sansArticle(s);
      if (ok.some(m => sansArticle(m) === v)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === v);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });
  const ouiNon = v => mot(v ? ['oui', 'vrai'] : ['non', 'faux']);
  const vraiFaux = v => mot(v ? ['vrai', 'vraie'] : ['faux', 'fausse']);
  const L = (attendu, msgs = {}) => MJ.Lit.expr(attendu, { rep: attendu, msgs });
  const sol = (v, msgs) => sols([v], msgs);
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const eq = t => `<span class="fw-eq">${t}</span>`;
  const AIDE1 = 'Tape un nombre, par exemple −3, 4,5 ou 9/2.';
  const AIDE2 = 'Tape les solutions séparées par « et », par exemple 3 et −5 (l’ordre ne compte pas). S’il n’y en a pas, tape « aucune ».';
  const AIDE_EQ = 'Tape l’équation avec la lettre x et sans unité, par exemple 2x + 3 = 15, puis la réponse au problème.';

  /* Valeur d'un membre ax + b écrite pas à pas */
  const calc = (a, b, x) => `${a === 1 ? '' : `${nb(a)} × `}${a === 1 ? nb(x) : pn(x)}${b ? ` ${b < 0 ? '−' : '+'} ${nb(Math.abs(b))}` : ''} = ${nb(a * x + b)}`;

  /* ================= Partie I : vocabulaire, tester une valeur ================= */
  const tester = juste => {
    const E = T.deuxCotes({ max: 4 }), x = juste ? E.s : E.s + pick([1, -1, 2]);
    const g = E.a * x + E.b, d = E.c * x + E.d;
    return { consigne: `Le nombre ${nb(x)} est-il solution de l’équation ?`, html: `${eq(E.texte)}<br>Pour x = ${nb(x)} : membre de gauche = {0} ; membre de droite = {1}<br>${nb(x)} est-il solution ? {2}`,
      trous: [num(g), num(d), ouiNon(g === d)], aide: 'Tape un nombre dans les deux premières cases, puis oui ou non.',
      pourquoi: `${calc(E.a, E.b, x)} et ${calc(E.c, E.d, x)}. ${g === d ? 'Les deux membres sont égaux' : 'Les deux membres sont différents'} : ${nb(x)} ${g === d ? 'est' : 'n’est pas'} solution.` };
  };
  const P1 = [
    () => tester(true),
    () => tester(false),
    () => ({ consigne: 'Complète les définitions.', html: 'Une {0} est une égalité dans laquelle figure un nombre inconnu.<br>Une {1} est une valeur de l’inconnue pour laquelle l’égalité est vraie.',
      trous: [mot(['équation', 'equation']), mot(['solution'])], etiquettes: ['équation', 'solution', 'inconnue', 'expression'], pourquoi: '3x + 2 = 14 est une équation ; 4 est sa solution car 3 × 4 + 2 = 14.', taille: 9 }),
    () => ({ consigne: 'Complète la définition.', html: '{0} une équation, c’est trouver {1} ses solutions.',
      trous: [mot(['résoudre', 'resoudre'], { tester: 'Tester, c’est seulement essayer une valeur.' }), mot(['toutes'], { 'une de': 'Il faut les trouver toutes.' })], etiquettes: ['Résoudre', 'Tester', 'toutes', 'une de'], pourquoi: 'Résoudre une équation, c’est trouver toutes ses solutions.', taille: 9 }),
    () => {
      const s = rand(2, 9), n = rand(3, 5), b = rand(1, 9), t = n * s + b;
      return { consigne: 'La balance de l’épicier : traduis l’équilibre par une équation.', html: `À gauche : ${n} sacs identiques et un poids de ${b} kg. À droite : ${t} kg.<br>En notant x la masse d’un sac : {0}<br>Pour x = ${s}, le plateau de gauche pèse {1} kg.`,
        trous: [equation(`${n}x + ${b} = ${t}`, { [`${n}(x + ${b}) = ${t}`]: `Il y a un seul poids de ${b} kg, pas un par sac.` }), num(t)], aide: 'Tape une équation avec la lettre x, sans unité, puis un nombre.', taille: 12,
        pourquoi: `${n} sacs pèsent ${n}x : ${n}x + ${b} = ${t}. Pour x = ${s} : ${n} × ${s} + ${b} = ${t}, l’équilibre est respecté.` };
    },
    () => {
      const x = pick([-2, 5, 0, 1]), g = x * x - 3 * x;
      return { consigne: `Le nombre ${nb(x)} est-il solution de l’équation ?`, html: `${eq('x² − 3x = 10')}<br>Pour x = ${nb(x)} : x² − 3x = {0}<br>${nb(x)} est-il solution ? {1}`,
        trous: [num(g, x === -2 ? { '-10': '(−2)² = 4 : le carré d’un nombre négatif est positif.', 2: '(−2)² = 4 et −3 × (−2) = +6.', '-2': '−3 × (−2) = +6.' } : {}), ouiNon(g === 10)], aide: 'Tape un nombre, puis oui ou non.',
        pourquoi: `${pn(x)}² − 3 × ${pn(x)} = ${nb(x * x)} ${x < 0 ? '+' : '−'} ${Math.abs(3 * x)} = ${nb(g)}${g === 10 ? ' : oui, c’est bien 10' : ' ≠ 10'}.` };
    },
    () => {
      const E = T.simple({ positif: true }), prop = shuffle([...new Set([E.s, E.s + 1, E.s + 2, Math.max(0, E.s - 1)])]);
      return { consigne: 'Quel nombre est solution de l’équation ? Teste les valeurs.', html: `${eq(E.texte)}<br>La solution est {0}`, trous: [sol(E.s)], etiquettes: prop.map(nb),
        pourquoi: `${calc(E.a, E.b, E.s)} : ${E.s} est la solution.` };
    },
    () => {
      const E = T.deuxCotes();
      return { consigne: 'Une équation a deux membres, de chaque côté du signe =.', html: `Dans ${eq(E.texte)}, le membre de gauche est {0} et le membre de droite est {1}.<br>L’inconnue est la lettre {2}.`,
        trous: [L(bin(E.a, E.b)), L(bin(E.c, E.d)), L('x')], pourquoi: 'Le membre de gauche est à gauche du signe =, le membre de droite est à sa droite.', aide: 'Tape une expression comme 3x + 2.', taille: 8 };
    },
    () => {
      const V = shuffle([['4 est solution de 3x + 2 = 14', true], ['5 est solution de x² − 3x = 2x', true], ['0,5 est solution de 4(x − 1) = −2', true], ['−2 est solution de 3x + 8 = x + 4', true], ['3 est solution de 2x + 1 = 8', false], ['0 est solution de x + 5 = 5x', false], ['−3 est solution de x² = −9', false], ['2 est solution de 5x − 4 = 2x + 5', false]]).slice(0, 3);
      return { consigne: 'Vrai ou faux ? Remplace x par la valeur dans chaque membre.', html: V.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: V.map(([, v]) => vraiFaux(v)), etiquettes: ['vrai', 'faux'],
        pourquoi: 'On calcule chaque membre séparément : si les deux résultats sont égaux, le nombre est solution.' };
    }
  ];

  /* ================= Partie II : équations du premier degré ================= */
  const P2 = [
    () => { const s = signe() * rand(1, 9), a = rand(2, 9), plus = Math.random() < .6, d = plus ? s + a : s - a;
      return { consigne: 'Résous l’équation.', html: `${eq(`x ${plus ? '+' : '−'} ${a} = ${nb(d)}`)}<br>x = {0}`, trous: [sol(s, { [plus ? d + a : d - a]: `Fais l’opération contraire : on ${plus ? 'retire' : 'ajoute'} ${a} aux deux membres.` })], aide: AIDE1,
        pourquoi: `On ${plus ? 'retire' : 'ajoute'} ${a} aux deux membres : x = ${nb(d)} ${plus ? '−' : '+'} ${a} = ${nb(s)}.` }; },
    () => { const [a, s] = pick([[6, -4.5], [4, 2.5], [2, -3.5], [5, 7], [3, -8], [8, 0.5], [7, -6]]);
      return { consigne: 'Résous l’équation.', html: `${eq(`${a}x = ${nb(a * s)}`)}<br>x = {0}`, trous: [sol(s, { [a * s - a]: `${a}x veut dire ${a} × x : on divise par ${a}, on ne soustrait pas.` })], aide: AIDE1, pourquoi: `On divise les deux membres par ${a} : x = ${nb(a * s)} ÷ ${a} = ${nb(s)}.` }; },
    () => { const [a, d] = pick([[5, 1.2], [4, 3], [3, -5], [2, 4.5], [10, 0.7], [6, 2]]);
      return { consigne: 'Résous l’équation.', html: `${eq(`${frac('x', a)} = ${nb(d)}`)}<br>x = {0}`, trous: [sol(a * d, { [d / a]: `x est divisé par ${a} : on multiplie les deux membres par ${a}.` })], aide: AIDE1, pourquoi: `On multiplie les deux membres par ${a} : x = ${nb(d)} × ${a} = ${nb(a * d)}.` }; },
    () => { const E = T.simple();
      return { consigne: 'Résous l’équation.', html: `${eq(E.texte)}<br>${E.a}x = {0}<br>x = {1}`, trous: [num(E.a * E.s, { [E.d + E.b]: `On ${E.b > 0 ? 'retire' : 'ajoute'} ${Math.abs(E.b)} aux deux membres.` }), sol(E.s)], aide: AIDE1,
        pourquoi: `On ${E.b > 0 ? 'retire' : 'ajoute'} ${Math.abs(E.b)} : ${E.a}x = ${nb(E.a * E.s)}, puis on divise par ${E.a} : x = ${nb(E.s)}.` }; },
    () => { const a = rand(2, 5), s = signe() * rand(1, 6), b = rand(1, 9), d = -a * s + b;
      return { consigne: 'Résous l’équation (attention au signe).', html: `${eq(`−${a}x + ${b} = ${nb(d)}`)}<br>x = {0}`, trous: [sol(s, { [-s]: `On divise par −${a} : le signe change.` })], aide: AIDE1, pourquoi: `−${a}x = ${nb(d - b)}, puis on divise par −${a} : x = ${nb(s)}.` }; },
    () => { const [a, d] = pick([[8, 2.5], [10, 3], [6, 9], [7, 7.5], [5, 12]]);
      return { consigne: 'Résous l’équation.', html: `${eq(`${a} − x = ${nb(d)}`)}<br>x = {0}`, trous: [sol(a - d, { [d - a]: 'C’est −x que tu as trouvé : change le signe.' })], aide: AIDE1, pourquoi: `−x = ${nb(d)} − ${a} = ${nb(d - a)}, donc x = ${nb(a - d)}. Vérification : ${a} − ${pn(a - d)} = ${nb(d)}.` }; },
    () => { const E = T.deuxCotes(), k = E.a - E.c;
      return { consigne: 'L’inconnue est des deux côtés : regroupe, puis résous.', html: `${eq(E.texte)}<br>${k}x = {0}<br>x = {1}`, trous: [num(E.d - E.b, { [E.d + E.b]: `${E.b > 0 ? '+' : '−'}${Math.abs(E.b)} change de signe quand on le fait passer dans l’autre membre.` }), sol(E.s)], aide: AIDE1,
        pourquoi: `On retire ${bin(E.c, 0)} et on ${E.b > 0 ? 'retire' : 'ajoute'} ${Math.abs(E.b)} : ${k}x = ${nb(E.d - E.b)}, donc x = ${nb(E.s)}.` }; },
    () => { const k = rand(2, 5), s = signe() * rand(1, 6), b = rand(1, 5), d = k * (s + b);
      return { consigne: 'Développe d’abord, puis résous.', html: `${eq(`${k}(x + ${b}) = ${nb(d)}`)}<br>Forme développée du membre de gauche : {0}<br>x = {1}`, trous: [L(bin(k, k * b), { [bin(k, b)]: `${k} multiplie aussi ${b}.` }), sol(s)], aide: 'Tape une expression, puis un nombre.', taille: 8,
        pourquoi: `${bin(k, k * b)} = ${nb(d)}, donc ${k}x = ${nb(k * s)} et x = ${nb(s)}.` }; },
    () => { const a = rand(2, 9), b = rand(1, 5), d = rand(6, 9), moins = Math.random() < .5;
      return { consigne: 'Attention, équation piège !', html: `${eq(`${a}x + ${b} = ${a}x ${moins ? '−' : '+'} ${d}`)}<br>Solution : {0}`, trous: [sols([], { aucune: `Retire ${a}x de chaque côté : reste-t-il une égalité vraie ? Sinon, tape « aucune ».` })], aide: 'Tape un nombre, ou « aucune » s’il n’y a pas de solution.', taille: 9,
        pourquoi: `En retirant ${a}x de chaque côté, on obtient ${b} = ${moins ? '−' : ''}${d} : c’est impossible, il n’y a aucune solution.` }; },
    () => { const [n, d, r] = pick([[3, 4, 9], [2, 3, 4], [2, 5, 6], [3, 2, 9], [3, 5, 6]]);
      return { consigne: 'Résous l’équation avec une fraction.', html: `${eq(`${frac(n, d)}x = ${r}`)}<br>x = ${r} × {0} = {1}`, trous: [num(d / n, { [n / d]: `Diviser par une fraction, c’est multiplier par son inverse.` }), sol(r * d / n)].map((t, i) => (i ? t : { ...t, rep: `${d}/${n}` })), aide: 'Tape une fraction comme 3/2, puis un nombre.',
        pourquoi: `Diviser par ${frac(n, d)}, c’est multiplier par ${frac(d, n)} : x = ${r} × ${frac(d, n)} = ${r * d / n}.` }; },
    () => ({ consigne: 'Complète les règles de la balance.', html: 'Une égalité reste vraie si on ajoute ou on {0} un même nombre aux deux {1}.<br>Elle reste vraie si on multiplie ou on {2} les deux membres par un même nombre non {3}.',
      trous: [mot(['soustrait', 'retire', 'enlève', 'enleve']), mot(['membres', 'côtés', 'cotes']), mot(['divise']), mot(['nul', 'zéro', 'zero'])], etiquettes: ['soustrait', 'divise', 'membres', 'nul', 'négatif'], pourquoi: 'On fait toujours la même opération des deux côtés, comme sur une balance.', taille: 9 })
  ];

  /* ================= Partie III : équations produit nul et factorisation ================= */
  const P3 = [
    () => ({ consigne: 'Complète la propriété.', html: 'Un produit de facteurs est {0} si et seulement si {1} de ses facteurs est nul.<br>A × B = 0 équivaut à A = 0 {2} B = 0.',
      trous: [mot(['nul', 'égal à 0', 'egal a zero', 'zéro']), mot(['au moins un', 'un', 'l’un'], { chacun: 'Un seul facteur nul suffit.' }), mot(['ou'], { et: 'Un seul facteur nul suffit : c’est « ou ».' })], etiquettes: ['nul', 'au moins un', 'chacun', 'ou', 'et'], pourquoi: '5 × 0 = 0 et 0 × (−3) = 0 : il suffit qu’un facteur soit nul.', taille: 11 }),
    () => { const E = T.produit(), [p, q] = E.s;
      return { consigne: 'Résous l’équation produit nul.', html: `${eq(E.texte)}<br>Solutions : {0}`, trous: [sols([p, q], { ...(p === -q ? {} : { [-p]: `${bin(...E.F[0])} = 0 donne x = ${nb(p)} : attention au signe.` }) })], aide: AIDE2, taille: 10,
        pourquoi: `${bin(...E.F[0])} = 0 ou ${bin(...E.F[1])} = 0, donc x = ${nb(p)} ou x = ${nb(q)}.` }; },
    () => { const E = T.produit({ coef: true }), [p, q] = E.s;
      return { consigne: 'Résous l’équation produit nul, facteur par facteur.', html: `${eq(E.texte)}<br>${bin(...E.F[0])} = 0 donne x = {0}<br>${bin(...E.F[1])} = 0 donne x = {1}`, trous: [sol(p), sol(q)], aide: AIDE1,
        pourquoi: `Les solutions sont ${nb(p)} et ${nb(q)}. On ne développe surtout pas !` }; },
    () => { const a = rand(2, 9), k = pick([1, 1, 2, 3, 5]);
      return { consigne: 'Résous l’équation produit nul.', html: `${eq(`${k === 1 ? '' : k}x(${a} − x) = 0`)}<br>Solutions : {0}`, trous: [sols([0, a], { [-a]: `${a} − x = 0 donne x = ${a}.` })], aide: AIDE2, taille: 10, pourquoi: `${k === 1 ? '' : k}x = 0 donne x = 0, et ${a} − x = 0 donne x = ${a}.` }; },
    () => { const a = signe() * rand(2, 9), t = `x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}x`;
      return { consigne: 'Factorise d’abord, puis résous.', html: `${eq(`${t} = 0`)}<br>${t} = x({0})<br>Solutions : {1}`, trous: [L(bin(1, a), { [bin(1, -a)]: 'Vérifie le signe en développant.' }), sols([0, -a], { [a]: `${bin(1, a)} = 0 donne x = ${nb(-a)}.` })], aide: 'Complète la parenthèse, puis tape les solutions, par exemple 0 et 7.', taille: 9,
        pourquoi: `x(${bin(1, a)}) = 0, donc x = 0 ou x = ${nb(-a)}.` }; },
    () => { const k = rand(2, 5), a = signe() * rand(1, 5), t = `${k}x² ${a < 0 ? '−' : '+'} ${Math.abs(k * a)}x`;
      return { consigne: 'Factorise d’abord, puis résous.', html: `${eq(`${t} = 0`)}<br>${t} = ${k}x({0})<br>Solutions : {1}`, trous: [L(bin(1, a), { [bin(1, k * a)]: `${k}x est déjà devant : ${Math.abs(k * a)}x = ${k}x × ${Math.abs(a)}.` }), sols([0, -a])], aide: 'Complète la parenthèse, puis tape les solutions, par exemple 0 et 7.', taille: 9,
        pourquoi: `${k}x(${bin(1, a)}) = 0, donc x = 0 ou x = ${nb(-a)}.` }; },
    () => { // (x + a)(x + b) + (x + a)(x + c), b + c pair
      let a, b, c, s2; do { a = signe() * rand(1, 5); b = signe() * rand(1, 6); c = signe() * rand(1, 6); s2 = -(b + c) / 2; } while ((b + c) % 2 || b + c === 0 || s2 === -a || b === a || c === a);
      const A = par(bin(1, a));
      return { consigne: 'Trouve le facteur commun, factorise, puis résous.', html: `${eq(`${A}${par(bin(1, b))} + ${A}${par(bin(1, c))} = 0`)}<br>Forme factorisée : ${A}({0}) = 0<br>Solutions : {1}`,
        trous: [L(bin(2, b + c)), sols([-a, s2])], aide: 'Additionne les deux autres facteurs, puis tape les solutions séparées par « et ».', taille: 9,
        pourquoi: `Le facteur commun est ${A}. Les autres facteurs s’ajoutent : (${bin(1, b)}) + (${bin(1, c)}) = ${bin(2, b + c)}. Solutions : ${nb(-a)} et ${nb(s2)}.` };
    },
    () => { const V = shuffle([['Si A × B = 0, alors A = 0 ou B = 0', true], ['Pour résoudre (x − 2)(x + 3) = 0, on développe d’abord', false], ['5 est solution de (x − 5)(x + 1) = 0', true], ['1 est solution de (x − 5)(x + 1) = 0', false], ['0 est solution de x(x + 4) = 0', true], ['(x − 3)(x − 3) = 0 a une seule solution', true], ['x² − 7x = 0 a une seule solution', false]]).slice(0, 3);
      return { consigne: 'Vrai ou faux ?', html: V.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: V.map(([, v]) => vraiFaux(v)), etiquettes: ['vrai', 'faux'], pourquoi: 'Un produit est nul quand au moins un facteur est nul : on garde la forme factorisée et on cherche la valeur qui annule chaque facteur.' }; },
    () => { const [a, s] = pick([[4, -0.25], [2, -0.5], [2, 2.5], [2, -1.5], [4, 0.5]]), p = rand(1, 6);
      return { consigne: 'Résous l’équation produit nul (une solution est décimale).', html: `${eq(`(x + ${p})(${bin(a, -a * s)}) = 0`)}<br>Solutions : {0}`, trous: [sols([-p, s])], aide: AIDE2, taille: 10, pourquoi: `x + ${p} = 0 donne x = −${p} ; ${a}x = ${nb(a * s)} donne x = ${nb(s)}.` }; }
  ];

  /* ================= Partie IV : équations x² = a ================= */
  const P4 = [
    () => { const s = rand(2, 12); return { consigne: 'Résous l’équation.', html: `${eq(`x² = ${s * s}`)}<br>Solutions : {0}`, trous: [sols([s, -s], { [s * s / 2]: 'x² veut dire x × x, pas 2 × x.' })], aide: AIDE2, taille: 10, pourquoi: `${s}² = ${s * s} et (−${s})² = ${s * s} : deux solutions, ${s} et −${s}.` }; },
    () => { const s = pick([0.5, 0.6, 0.2, 0.9, 0.3, 0.1]), q = Math.round(s * s * 100) / 100; return { consigne: 'Résous l’équation.', html: `${eq(`x² = ${nb(q)}`)}<br>Solutions : {0}`, trous: [sols([s, -s], { [Math.round(s * s * 1e4) / 1e5]: `Vérifie : quel nombre multiplié par lui-même donne ${nb(q)} ?` })], aide: AIDE2, taille: 11, pourquoi: `${nb(s)} × ${nb(s)} = ${nb(q)} : les solutions sont ${nb(s)} et −${nb(s)}.` }; },
    () => { const a = pick([2, 3, 5, 6, 7, 10, 11]);
      const t = sols([`√${a}`, `−√${a}`]);
      return { consigne: 'Résous l’équation. Donne les valeurs exactes.', html: `${eq(`x² = ${a}`)}<br>Solutions : {0} et {1}`, trous: [{ ...t, rep: `√${a}` }, { ...t, rep: `−√${a}` }],
        verifier: vals => { const r = t.check(`${vals[0]} ; ${vals[1]}`); return r.ok ? [r, r] : vals.map((v, i) => { const un = [sols([`√${a}`]), sols([`−√${a}`])].map(k => k.check(v)); const ok = un.some(u => u.ok) && !(i === 1 && sols([`√${a}`]).check(vals[0]).ok === sols([`√${a}`]).check(v).ok); return ok ? { ok } : { ok, msg: r.msg }; }); },
        etiquettes: [`√${a}`, `−√${a}`, nb(a / 2), nb(-a / 2)], pourquoi: `${a} n’est pas le carré d’un nombre entier : les solutions exactes sont √${a} et −√${a}.`, taille: 7 }; },
    () => { const s = rand(2, 9), forme = pick([0, 1]); const t = forme ? `x² + ${s * s} = 0` : `x² = −${s * s}`;
      return { consigne: 'Résous l’équation.', html: `${eq(t)}<br>Solutions : {0}`, trous: [sols([], { aucune: `(−${s})² = +${s * s} : un carré n’est jamais négatif. Tape « aucune ».` })], aide: AIDE2, taille: 10, pourquoi: `${forme ? `x² = −${s * s} : u` : 'U'}n carré est toujours positif ou nul, il n’y a aucune solution.` }; },
    () => { const k = rand(2, 5), s = rand(2, 6); return { consigne: 'Ramène-toi à x² = a, puis résous.', html: `${eq(`${k}x² = ${k * s * s}`)}<br>x² = {0}<br>Solutions : {1}`, trous: [num(s * s), sols([s, -s])], aide: AIDE2, taille: 9, pourquoi: `On divise par ${k} : x² = ${s * s}, donc x = ${s} ou x = −${s}.` }; },
    () => { const s = rand(3, 9), b = rand(1, 9), moins = Math.random() < .5; const d = moins ? s * s - b : s * s + b;
      return { consigne: 'Ramène-toi à x² = a, puis résous.', html: `${eq(`x² ${moins ? '−' : '+'} ${b} = ${d}`)}<br>x² = {0}<br>Solutions : {1}`, trous: [num(s * s), sols([s, -s])], aide: AIDE2, taille: 9, pourquoi: `On ${moins ? 'ajoute' : 'retire'} ${b} : x² = ${s * s}, donc x = ${s} ou x = −${s}.` }; },
    () => { const s = pick([20, 30, 40, 50, 10, 9, 8]); return { consigne: 'Le champ carré.', html: `Un champ carré a une aire de ${nb(s * s)} m².<br>Son côté mesure {0} m et son périmètre {1} m.`, trous: [num(s, { [s * s / 4]: 'L’aire est côté × côté : cherche le nombre dont le carré vaut ' + nb(s * s) + '.' }), num(4 * s)], aide: 'Tape un nombre.', pourquoi: `c² = ${nb(s * s)} et c est positif : c = ${s} m. Périmètre : 4 × ${s} = ${4 * s} m.` }; },
    () => ({ consigne: 'Combien de solutions a l’équation x² = a ?', html: 'Si a &gt; 0 : {0} ; si a = 0 : {1} ; si a &lt; 0 : {2}.', trous: [mot(['deux', '2', 'deux solutions', '2 solutions']), mot(['une', '1', 'une solution', '1 solution', 'une seule']), mot(['aucune', '0', 'zéro', 'pas de solution', 'aucune solution'])], etiquettes: ['aucune', 'une', 'deux', 'trois'],
      pourquoi: 'x² = 49 a deux solutions (7 et −7), x² = 0 en a une (0), x² = −4 n’en a aucune.', taille: 8 }),
    () => { const s = rand(4, 12); return { consigne: 'Le carreleur : quelle solution garder ?', html: `Un carrelage carré a une aire de ${s * s} m². On note c son côté, en mètres.<br>L’équation c² = ${s * s} a pour solutions {0}.<br>Le côté du carrelage mesure {1} m.`, trous: [sols([s, -s]), num(s, { [-s]: 'Une longueur ne peut pas être négative.' })], aide: AIDE2, taille: 9, pourquoi: `Les solutions sont ${s} et −${s}, mais une longueur est positive : le côté mesure ${s} m.` }; }
  ];

  /* ================= Partie V : mettre un problème en équation ================= */
  const deProbleme = i => () => {
    const P = PB[i]();
    const msgs = {}; P.fausses.forEach(f => { msgs[f] = 'Relis l’énoncé et traduis-le morceau par morceau.'; });
    return { consigne: `${P.nom} : écris l’équation, puis résous-la.`, html: `${P.texte}<br>On note x ${P.x}.<br>Équation : {0}<br>x = {1}${P.unite ? ' ' + P.unite : ''}`,
      trous: [equation(P.eq, msgs), sol(P.sol, P.carre ? { [-P.sol]: 'Une longueur ne peut pas être négative.' } : {})], aide: AIDE_EQ, taille: Math.min(22, P.eq.length + 2), pourquoi: `${P.eq}. ${P.pourquoi} ${P.phrase}` };
  };
  const P5 = [
    ...PB.map((_, i) => deProbleme(i)),
    () => ({ consigne: 'Remets les 4 étapes dans l’ordre.', html: '1. {0}<br>2. {1}<br>3. {2}<br>4. {3}',
      trous: [mot(['choisir l’inconnue', 'choisir une inconnue', 'choisir x']), mot(['mettre en équation', 'écrire l’équation']), mot(['résoudre', 'résoudre l’équation']), mot(['vérifier et conclure', 'conclure', 'vérifier'])], etiquettes: ['Résoudre', 'Vérifier et conclure', 'Choisir l’inconnue', 'Mettre en équation'], pourquoi: 'Choisir l’inconnue, mettre en équation, résoudre, vérifier et conclure par une phrase.', taille: 20 }),
    () => { const a = rand(2, 9), k = rand(2, 5);
      return { consigne: 'Traduis chaque phrase par une expression, en notant x le nombre.', html: `Le nombre augmenté de ${a} : {0}<br>${k === 2 ? 'Le double' : k === 3 ? 'Le triple' : `${k} fois`} ${k > 3 ? 'le' : 'du'} nombre, diminué de ${a} : {1}<br>${k} fois la somme du nombre et de ${a} : {2}`,
        trous: [L(`x + ${a}`), L(`${k}x − ${a}`), L(`${k}(x + ${a})`, { [`${k}x + ${a}`]: `${k} multiplie toute la somme : il faut des parenthèses.` })], aide: 'Tape une expression comme 3x + 2 ou 3(x + 2).', taille: 9, pourquoi: `x + ${a} ; ${k}x − ${a} ; ${k}(x + ${a}), qui est égal à ${k}x + ${k * a}.` }; },
    () => { const [a, b] = pick([[4, 2], [6, 2], [6, 3], [8, 4]].filter(([p, q]) => Number.isInteger(p * q / (p - q)))), s = a * b / (a - b);
      return { consigne: 'Le carré et le rectangle : pour quelle valeur de x ont-ils la même aire ?', html: `Un carré a pour côté x cm. Un rectangle a pour dimensions (x + ${a}) cm et (x − ${b}) cm.<br>(x + ${a})(x − ${b}) = x² + {0}x − {1}<br>Les aires sont égales pour x = {2}`, trous: [num(a - b), num(a * b), sol(s)], aide: AIDE1,
        pourquoi: `x² = x² + ${a - b}x − ${a * b} donne ${a - b}x = ${a * b}, donc x = ${s}. C’est possible car x − ${b} = ${s - b} est positif.` }; }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8), p5: () => tirer(P5, 8) };
  C.aideSaisie = 'Tape ta réponse : un nombre, des solutions (3 et −5), une équation ou un mot.';
})(window.MJ);
