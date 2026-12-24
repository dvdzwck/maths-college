/* Exercices (type A) du chapitre 1 de 4e « Nombres relatifs ».
   Un exercice par grande partie de la leçon de David (I. Additionner et soustraire, II. Multiplier, III. Diviser, IV. Enchaîner),
   avec ses situations, ses exemples et ses exercices corrigés. Les calculs se font de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : −2,5 = -2.5 = « moins 2,5 » ; +3 = 3 ; unités facultatives. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ecr, somme, simple, pourquoiAdd, pourquoiSou, pourquoiSomme, nb, mot, rangees } = MJ.Som;
  const { K, p, mul, quo, fois, div, fr, prod, nbNeg, pourquoiMul, pourquoiDiv, pourquoiSigne, N, val, rendu, etapes, nz } = MJ.Abys;
  const C = MJ.CONTENT['4e/ch01'];

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const lignes = L => L.map((t, i) => `${t} = {${i}}`).join('<br>');
  const signeMot = m => mot(m < 0 ? ['négatif', '−', '-', 'moins'] : ['positif', '+', 'plus']);
  const SIGNES = ['positif', 'négatif'];
  const plus = (a, b) => `${ecr(a)} + ${p(b)}`, moins = (a, b) => `${ecr(a)} − ${p(b)}`;

  /* ================= Partie I : additionner et soustraire ================= */
  const contraires = () => { const g = pick([-1, 1]), a = rand(2, 12); let c; do { c = rand(1, 12); } while (c === a); return [g * a * K, -g * c * K]; };
  const P1 = [
    () => { const a = -rand(2, 9) * K, b = -rand(2, 9) * K, c = contraires(); return { consigne: 'Calcule.', html: lignes([plus(a, b), plus(...c)]), trous: [nb(a + b), nb(c[0] + c[1])], pourquoi: `${pourquoiAdd(a, b)}<br>${pourquoiAdd(...c)}` }; },
    () => { const a = nz(-9, 9) * K, b = -rand(2, 9) * K; return { consigne: 'Soustraire, c’est ajouter l’opposé.', html: `${moins(a, b)} = ${ecr(a)} + {0} = {1}`, trous: [nb(-b, { [b]: 'Il faut l’opposé du second nombre.' }), nb(a - b)], pourquoi: pourquoiSou(a, b) }; },
    () => { const a = -rand(2, 9) * K, b = rand(2, 9) * K, c = rand(1, 9) * K, d = -rand(1, 9) * K; return { consigne: 'Calcule.', html: lignes([`${ecr(a)} − ${ecr(b)}`, moins(c, d)]), trous: [nb(a - b), nb(c - d)], pourquoi: `${pourquoiSou(a, b)}<br>${pourquoiSou(c, d)}` }; },
    () => { // les jetons de la leçon
      const a = rand(2, 7); let b; do { b = rand(2, 7); } while (b === a);
      return { consigne: 'Un jeton + et un jeton − s’annulent.', html: `${rangees(a, -b)}${a} + (−${b}) = {0}`, trous: [nb((a - b) * K)], pourquoi: pourquoiAdd(a * K, -b * K) };
    },
    () => { const g = pick([0, 1]); return g
      ? { consigne: 'Complète la règle : même signe.', html: 'On garde le {0} commun et on {1} les distances à zéro.', trous: [mot(['signe']), mot(['ajoute', 'additionne'])], etiquettes: shuffle(['signe', 'ajoute', 'soustrait', 'nombre']), pourquoi: '(−3) + (−5) = −8.', taille: 9 }
      : { consigne: 'Complète la règle : signes contraires.', html: 'On prend le signe de celui qui a la plus {0} distance à zéro et on {1} les distances à zéro.', trous: [mot(['grande']), mot(['soustrait'])], etiquettes: shuffle(['grande', 'petite', 'ajoute', 'soustrait']), pourquoi: '7 + (−10) = −3.', taille: 9 }; },
    () => ({ consigne: 'Complète la règle.', html: 'Soustraire un nombre relatif, c’est {0} son {1}.', trous: [mot(['ajouter', 'additionner']), mot(['opposé'])], etiquettes: shuffle(['ajouter', 'enlever', 'opposé', 'signe']), pourquoi: '3 − (−7) = 3 + 7 = 10.', taille: 9 }),
    () => { let L; do { L = [-rand(1, 9), rand(2, 15), -rand(1, 9), rand(1, 9)].map(x => x * K); } while (Math.abs(somme(L)) > 10 * K); return { consigne: 'Regroupe les termes positifs et les termes négatifs.', html: `${simple(L)}<br>= {0} − {1}<br>= {2}`, trous: [nb(L[1] + L[3]), nb(-L[0] - L[2], { [L[0] + L[2]]: 'Le signe − est déjà écrit devant la case.' }), nb(somme(L))], pourquoi: pourquoiSomme(L), taille: 4 }; },
    () => { const a = -(rand(1, 6) * K + 500), b = -(rand(1, 5) * K + 500), c = rand(2, 9) * K, d = -(rand(1, 3) * K + 500); return { consigne: 'Avec des nombres décimaux.', html: lignes([plus(a, b), moins(c, d)]), trous: [nb(a + b), nb(c - d)], pourquoi: `${pourquoiAdd(a, b)}<br>${pourquoiSou(c, d)}` }; },
    () => { const a = rand(6, 20), b = rand(2, 9); return { consigne: 'Une dette effacée.', html: `Lou a ${a} € sur son compte. La banque retire une dépense de ${b} € comptée par erreur : ${a} − (−${b}). Son compte passe à {0} €.`, trous: [nb((a + b) * K, { [(a - b) * K]: 'Retirer une dépense, c’est comme ajouter de l’argent.' })], pourquoi: `${a} − (−${b}) = ${a} + ${b} = ${a + b}.` }; },
    () => { const a = rand(2, 9) * 10, b = rand(1, 12) * 10; return { consigne: 'Le sous-marin.', html: `Le sous-marin est à l’altitude ${ecr(-a * K)} m. Il descend encore de ${b} m. Il est maintenant à {0} m.`, trous: [nb((-a - b) * K)], pourquoi: `${ecr(-a * K)} − ${b} = ${ecr((-a - b) * K)}.` }; }
  ];

  /* ================= Partie II : multiplier ================= */
  const REGLE = 'Pense à la règle des signes.';
  const P2 = [
    () => { const a = [-rand(2, 9) * K, rand(2, 9) * K], b = [-rand(2, 9) * K, -rand(2, 9) * K]; return { consigne: 'Calcule.', html: lignes([fois(a), fois(b)]), trous: [nb(mul(...a), { [-mul(...a)]: REGLE }), nb(mul(...b), { [-mul(...b)]: REGLE })], pourquoi: `${pourquoiMul(...a)}<br>${pourquoiMul(...b)}` }; },
    () => ({ consigne: 'Complète la règle des signes.', html: 'Le produit de deux nombres de même signe est {0}.<br>Le produit de deux nombres de signes contraires est {1}.', trous: [signeMot(1), signeMot(-1)], etiquettes: SIGNES, pourquoi: '(−2) × (−3) = 6 et (−2) × 3 = −6.', taille: 8 }),
    () => ({ consigne: 'Complète la règle : plusieurs facteurs.', html: 'Si le nombre de facteurs négatifs est {0}, le produit est positif.<br>S’il est {1}, le produit est négatif.', trous: [mot(['pair']), mot(['impair'])], etiquettes: shuffle(['pair', 'impair']), pourquoi: '(−1) × (−1) = 1, mais (−1) × (−1) × (−1) = −1.', taille: 7 }),
    () => { const L = Array.from({ length: rand(3, 5) }, () => nz(-9, 9) * K + pick([0, 0, 100, 500])); if (!nbNeg(L)) L[0] = -L[0]; return { consigne: 'Donne le signe, sans calculer.', html: `${fois(L)}<br>Il y a {0} facteur(s) négatif(s) : le produit est {1}.`, trous: [nb(nbNeg(L) * K), signeMot(nbNeg(L) % 2 ? -1 : 1)], pourquoi: pourquoiSigne(L), taille: 7 }; },
    () => { const a = nz(-9, 9) * K, b = -(rand(1, 9) * K + 300); return { consigne: 'Multiplier par −1.', html: lignes([fois([-K, a]), fois([b, -K])]), trous: [nb(-a), nb(-b)], pourquoi: 'Multiplier un nombre par −1, c’est prendre son opposé.' }; },
    () => { // calculer malin (leçon, exercice 5)
      const [x, y] = pick([[2, 5], [2, 50], [4, 25], [5, 20]]), c = rand(3, 9), g = pick([-1, 1]), L = shuffle([-x * K, -y * K, g * c * K]);
      return { consigne: 'Calcule en regroupant astucieusement.', html: `${fois(L)} = {0}`, trous: [nb(prod(L), { [-prod(L)]: 'Compte les facteurs négatifs.' })], pourquoi: `${pourquoiSigne(L)} ${x} × ${y} = ${x * y}, puis ${x * y} × ${c} = ${ecr(x * y * c * K)}. Résultat : ${ecr(prod(L))}.` };
    },
    () => { // le sous-marin (activité d'accroche)
      const v = pick([5, 10, 15, 20]), t = rand(2, 5), passe = Math.random() < .5;
      return passe
        ? { consigne: 'Le sous-marin est à la surface (altitude 0 m).', html: `Il descend de ${v} m chaque minute. Où était-il il y a ${t} minutes ?<br>(−${t}) × (−${v}) = {0}`, trous: [nb(t * v * K, { [-t * v * K]: 'Avant de descendre jusqu’à 0, il était plus haut !' })], pourquoi: `${t * v} m au-dessus de l’eau : c’était un avion !` }
        : { consigne: 'Le sous-marin est à la surface (altitude 0 m).', html: `Il descend de ${v} m chaque minute. Où sera-t-il dans ${t} minutes ?<br>${t} × (−${v}) = {0}`, trous: [nb(-t * v * K)], pourquoi: pourquoiMul(t * K, -v * K) };
    },
    () => { // la suite de produits
      const v = rand(2, 9);
      return { consigne: 'Observe : le résultat augmente toujours du même nombre.', html: `${fois([2 * K, -v * K])} = ${ecr(-2 * v * K)}<br>${fois([K, -v * K])} = ${ecr(-v * K)}<br>${fois([0, -v * K])} = {0}<br>${fois([-K, -v * K])} = {1}<br>${fois([-2 * K, -v * K])} = {2}`, trous: [nb(0), nb(v * K), nb(2 * v * K)], pourquoi: `On ajoute ${v} à chaque ligne : moins par moins donne plus.`, taille: 4 };
    },
    () => { const n = rand(5, 40); return { consigne: 'Un très long produit.', html: `Un produit de ${n} facteurs tous égaux à −1 est égal à {0}.`, trous: [nb(n % 2 ? -K : K, { [-n * K]: 'C’est un produit, pas une somme.', [n * K]: 'C’est un produit, pas une somme.' })], pourquoi: `${n} est ${n % 2 ? 'impair : −1' : 'pair : 1'}.` }; },
    () => { const a = rand(2, 9), b = rand(2, 9), c = pick([2, 4, 6, 8]), x = [-a * 100, b * K], y = [-500, -c * K]; return { consigne: 'Avec des nombres décimaux.', html: lignes([fois(x), fois(y)]), trous: [nb(mul(...x)), nb(mul(...y))], pourquoi: `${pourquoiMul(...x)}<br>${pourquoiMul(...y)}` }; }
  ];

  /* ================= Partie III : diviser ================= */
  const quoti = () => { const d = nz(-9, 9), r = nz(-9, 9), D = Math.abs(d) < 2 ? 2 * Math.sign(d) : d; return [D * r * K, D * K]; };
  const P3 = [
    () => { let L; do { L = [quoti(), quoti()]; } while (L.every(x => x[0] > 0 && x[1] > 0)); return { consigne: 'Calcule.', html: lignes(L.map(x => div(...x))), trous: L.map(x => nb(quo(...x), { [-quo(...x)]: REGLE })), pourquoi: L.map(x => pourquoiDiv(...x)).join('<br>') }; },
    () => { let L; do { L = [quoti(), quoti()]; } while (!L.some(x => x[1] < 0)); return { consigne: 'Le trait de fraction est une division.', html: `${fr(...L[0])} = {0} &nbsp; et &nbsp; ${fr(...L[1])} = {1}`, trous: L.map(x => nb(quo(...x), { [-quo(...x)]: REGLE })), pourquoi: L.map(x => pourquoiDiv(...x)).join('<br>') }; },
    () => { const a = nz(-9, 9) * K, r = nz(-9, 9) * K, c = mul(a, r); return { consigne: 'Trouve le facteur manquant.', html: `${p(a)} × {0} = ${ecr(c)}`, trous: [nb(r, { [-r]: REGLE })], pourquoi: `${div(c, a)} = ${ecr(r)}, et ${fois([a, r])} = ${ecr(c)}.` }; },
    () => { const b = nz(-6, 6) * K, r = nz(-6, 6) * K, a = mul(b, r); return Math.random() < .5
      ? { consigne: 'Trouve le nombre manquant.', html: `{0} ÷ ${p(b)} = ${ecr(r)}`, trous: [nb(a, { [-a]: REGLE })], pourquoi: `On multiplie : ${fois([r, b])} = ${ecr(a)}.` }
      : { consigne: 'Trouve le nombre manquant.', html: `${p(a)} ÷ {0} = ${ecr(r)}`, trous: [nb(b, { [-b]: REGLE })], pourquoi: `${div(a, b)} = ${ecr(r)}.` }; },
    () => ({ consigne: 'Complète la règle des signes.', html: 'Le quotient de deux nombres de même signe est {0}.<br>Le quotient de deux nombres de signes contraires est {1}.', trous: [signeMot(1), signeMot(-1)], etiquettes: SIGNES, pourquoi: 'C’est la même règle que pour la multiplication.', taille: 8 }),
    () => { const n = pick([2, 4, 5]), r = rand(2, 9) * K + 500; return { consigne: 'La dette partagée.', html: `${n} amis ont ensemble une dette de ${ecr(n * r)} €, notée ${ecr(-n * r)}. Ils la partagent équitablement :<br>${div(-n * r, n * K)} = {0}`, trous: [nb(-quo(n * r, n * K))], pourquoi: pourquoiDiv(-n * r, n * K) }; },
    () => { const d = rand(2, 9), r = rand(2, 9), a = -d * r * 100, b = pick([-1, 1]) * d * K; return { consigne: 'Avec un nombre décimal.', html: `${div(a, b)} = {0}`, trous: [nb(quo(a, b))], pourquoi: pourquoiDiv(a, b) }; },
    () => { // écritures fractionnaires égales
      const [a, b] = pick([[5, 3], [2, 7], [4, 9], [3, 8]]), F = [[`${fr(-a * K, b * K)}`, -1], [`${fr(a * K, -b * K)}`, -1], [`${fr(-a * K, -b * K)}`, 1]], [f, s] = pick(F);
      return { consigne: 'Le quotient est-il positif ou négatif ?', html: `${f} est un nombre {0}.`, trous: [signeMot(s)], etiquettes: SIGNES, pourquoi: s > 0 ? `Même signe : ${f} = ${fr(a * K, b * K)}.` : `Signes contraires : ${f} = −${fr(a * K, b * K)}.`, taille: 8 };
    },
    () => { // moyenne de températures (leçon, exercice 10, en plus court)
      let T, s; do { T = [-rand(2, 9), -rand(1, 9), nz(-4, 5), -rand(1, 6)]; s = T.reduce((x, y) => x + y); } while (s % 4 || s >= 0);
      return { consigne: 'La température moyenne.', html: `On a relevé (en °C) : ${T.map(x => ecr(x * K)).join(' ; ')}.<br>La somme est {0}, la moyenne est {1} °C.`, trous: [nb(s * K), nb(s / 4 * K)], pourquoi: `${div(s * K, 4 * K)} = ${ecr(s / 4 * K)}.`, taille: 4 };
    }
  ];

  /* ================= Partie IV : enchaîner ================= */
  const q = (consigne, t, msgs = {}, extra) => ({ consigne, html: `${rendu(t)} = {0}`, trous: [nb(val(t), msgs)], pourquoi: `${etapes(t).join(' = ')}.${extra ? ' ' + extra : ''}` });
  const PRIO = 'La multiplication est prioritaire.';
  const P4 = [
    () => { const t = N(rand(2, 9) * K, '−', N(rand(2, 5) * K, '×', -rand(2, 5) * K)); return { consigne: 'Calcule étape par étape.', html: `${rendu(t)}<br>= ${ecr(t.a)} − {0}<br>= {1}`, trous: [nb(val(t.b), { [-val(t.b)]: 'Le signe − de la soustraction est déjà écrit.' }), nb(val(t))], pourquoi: `${etapes(t).join(' = ')}.` }; },
    () => { const a = -rand(2, 9) * K, b = rand(2, 6) * K, c = -rand(2, 5) * K, t = N(a, '+', N(b, '×', c)); return q('Calcule.', t, { [mul(a + b, c)]: PRIO }); },
    () => { let a, b; do { a = -rand(2, 9) * K; b = rand(2, 9) * K; } while (a + b === 0); const t = N(N(a, '+', b, { par: true }), '×', nz(-6, 6) * K); return q('Calcule.', t, { [a + mul(b, t.b)]: 'Commence par les parenthèses.' }); },
    () => { const d = rand(2, 5), r = rand(2, 6), t = N(N(-d * r * K, '÷', d * K), '+', N(rand(2, 5) * K, '×', -rand(2, 5) * K)); return { consigne: 'Deux opérations prioritaires.', html: `${rendu(t)}<br>= {0} + {1}<br>= {2}`, trous: [nb(val(t.a)), nb(val(t.b)), nb(val(t))], pourquoi: `${etapes(t).slice(-2).join(' = ')}.`, taille: 4 }; },
    () => { // trait de fraction
      const den = pick([-2, -3, -4, -5]), r = nz(-5, 5), num = den * r, b = rand(2, 5), c = -rand(2, 5), a = num - b * c, u = rand(1, 6), t = N(N(a * K, '+', N(b * K, '×', c * K)), '÷', N(u * K, '−', (u - den) * K), { barre: true });
      return { consigne: 'Le trait de fraction joue le rôle de parenthèses.', html: `${rendu(t)} = <span class="aby-frac"><span>{0}</span><i class="aby-trait"></i><span>{1}</span></span> = {2}`, trous: [nb(num * K), nb(den * K), nb(r * K)], pourquoi: `Numérateur : ${ecr(a * K)} + ${p(b * c * K)} = ${ecr(num * K)}. Dénominateur : ${u} − ${u - den} = ${ecr(den * K)}. ${pourquoiDiv(num * K, den * K)}`, taille: 3 };
    },
    () => { const x = rand(2, 9); return { consigne: 'Attention aux carrés !', html: `(−${x})² = {0}<br>−${x}² = {1}`, trous: [nb(x * x * K, { [-x * x * K]: `(−${x})² = (−${x}) × (−${x}).`, [2 * x * K]: 'Le carré n’est pas le double.' }), nb(-x * x * K, { [x * x * K]: `Dans −${x}², seul ${x} est au carré.` })], pourquoi: `(−${x}) × (−${x}) = ${x * x}, mais −(${x} × ${x}) = −${x * x}.` }; },
    () => ({ consigne: 'Dans quel ordre calcule-t-on ?', html: '1. les {0}<br>2. les {1} et les divisions<br>3. les {2} et les soustractions', trous: [mot(['parenthèses', 'parenthèse']), mot(['multiplications', 'multiplication']), mot(['additions', 'addition'])], etiquettes: shuffle(['parenthèses', 'multiplications', 'additions']), pourquoi: '7 − 3 × (−4) = 7 − (−12) = 19.', taille: 14 }),
    () => { const s = rand(3, 9) * 10, n = rand(2, 5), v = pick([10, 20]), f = s - n * v, t = N(s * K, '+', N(n * K, '×', -v * K)); return { consigne: 'Le jeu télévisé.', html: `Une candidate a ${s} points. Elle perd ${n} fois ${v} points :<br>${rendu(t)} = {0}`, trous: [nb(f * K, { [(s + n) * -v * K]: PRIO })], pourquoi: `${etapes(t).join(' = ')}.` }; },
    () => { let x; do { x = nz(-4, 9); } while (x === 5); const d = x - 5; return { consigne: 'Le programme de calcul.', html: `Choisis un nombre, soustrais 5, multiplie par −3, puis ajoute le triple du nombre de départ.<br>Avec ${ecr(x * K)} : ${p(d * K)} × (−3) = {0}, puis on ajoute ${ecr(3 * x * K)} et on trouve {1}.`, trous: [nb(-3 * d * K), nb(15 * K)], pourquoi: `${ecr(-3 * d * K)} + ${p(3 * x * K)} = 15. On trouve toujours 15, quel que soit le nombre choisi !`, taille: 4 }; },
    () => { const b = rand(6, 12), m = rand(3, 9), t = N(N(b * K, '×', 3 * K), '+', N(m * K, '×', -K)); return { consigne: 'Le concours.', html: `Une bonne réponse rapporte 3 points, une mauvaise −1 point. Inès a ${b} bonnes réponses et ${m} mauvaises. Son score est {0}.`, trous: [nb(val(t))], pourquoi: `${rendu(t)} = ${3 * b} − ${m} = ${ecr(val(t))}.` }; },
    () => { const d = rand(2, 9), h = rand(2, 6), t = N(d * K, '+', N(h * K, '×', -2 * K)); return { consigne: 'Une nuit en montagne.', html: `À 18 h, il fait ${d} °C. La température baisse de 2 °C par heure. ${h} heures plus tard, il fait {0} °C.`, trous: [nb(val(t))], pourquoi: `${etapes(t).join(' = ')}.` }; }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.gens = { P1, P2, P3, P4 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse, avec le signe − si le nombre est négatif : −2,5 ou -2.5.';
})(window.MJ);
