/* Exercices (type A) du chapitre 5 de 4e « Fractions ».
   Un exercice par grande partie de la leçon de David, avec ses exemples et ceux de ses exercices. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures égales sont acceptées (−3/4 = 3/−4 = −0,75) ; quand la consigne dit « simplifie », la fraction doit être irréductible. */
(function (MJ) {
  const { rand, pick, shuffle, frac: F } = MJ.U;
  const { norm, som, dif, opp, pro, inv, val, ppcm, fr, ecr, par, calc, etSom, etPro, etQuo, tirerSom, tirerPro, tirerQuo, rep, taglio } = MJ.Piz;
  const { mot, vraiFaux, signe } = MJ.Dec;
  const C = MJ.CONTENT['4e/ch05'];
  const f = (n, d) => ecr([n, d]), T = n => `{${n}}`, IRR = { irr: true };
  const serie = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };

  /* ================= Partie I : nombres rationnels ================= */
  const comparer = (a, b, pourquoi) => ({ consigne: 'Compare : complète par <, > ou =.', html: `${ecr(a)} {0} ${ecr(b)}`, trous: [signe(val(a), val(b))], etiquettes: ['<', '>', '='], pourquoi, taille: 3 });
  const P1 = [
    () => { // signe d'un quotient
      const [n, d] = pick([[2, 3], [5, 7], [3, 4], [1, 6], [7, 2]]), L = shuffle([[-n, d], [n, -d], [-n, -d]]).slice(0, 2), nom = ([x, y]) => (x * y > 0 ? 'positif' : 'négatif');
      return { consigne: 'Positif ou négatif ?', html: L.map((x, i) => `${fr(...x)} est {${i}}.`).join('<br>'), trous: L.map(x => mot([nom(x)])), etiquettes: ['positif', 'négatif'], pourquoi: L.map(x => `${fr(...x)} = ${ecr(norm(...x))}`).join(' et ') + '.', taille: 9 };
    },
    () => { // simplifier avec un signe
      const [n, d] = pick([[3, 4], [2, 3], [5, 6], [1, 4], [2, 5], [3, 2]]), k = pick([2, 3, 5, 6]), [x, y] = pick([[-n * k, d * k], [n * k, -d * k], [-n * k, -d * k]]), r = norm(x, y);
      return { consigne: 'Simplifie au maximum.', html: `${fr(x, y)} = {0}`, trous: [rep(r, IRR)], pourquoi: `On divise le numérateur et le dénominateur par ${k}, et on compte les signes − : ${fr(x, y)} = ${ecr(r)}.` };
    },
    () => { // numérateur manquant
      const [n, d] = pick([[-3, 4], [-2, 5], [-5, 3], [-1, 6], [-4, 7]]), k = rand(2, 5);
      return { consigne: 'Trouve le numérateur manquant.', html: `${ecr([n, d])} = ${F(T(0), d * k)}`, trous: [rep([n * k, 1])], pourquoi: `${d} × ${k} = ${d * k}, donc ${par([n, 1])} × ${k} = ${ecr([n * k, 1])}.`, taille: 4 };
    },
    () => { // quotient de décimaux
      const [a, b, n, d] = pick([['1,2', '0,5', 12, 5], ['0,3', '0,7', 3, 7], ['1,5', '0,4', 15, 4], ['0,9', '0,4', 9, 4], ['2,1', '0,8', 21, 8]]);
      return { consigne: 'Écris ce quotient avec deux nombres entiers.', html: `${F(a, b)} = {0}`, trous: [rep([n, d])], pourquoi: `On multiplie le numérateur et le dénominateur par 10 : ${F(a, b)} = ${f(n, d)}.` };
    },
    () => { // comparer : signes différents ou autour de 1
      const [a, b, t] = pick([[[-7, 5], [1, 8], 'Un nombre négatif est plus petit qu’un nombre positif.'], [[2, 9], [-9, 2], 'Un nombre positif est plus grand qu’un nombre négatif.'], [[7, 6], [8, 9], `${f(7, 6)} &gt; 1 et ${f(8, 9)} &lt; 1.`], [[3, 5], [5, 3], `${f(3, 5)} &lt; 1 et ${f(5, 3)} &gt; 1.`], [[-4, 3], [-5, 6], `${f(-4, 3)} &lt; −1 et ${f(-5, 6)} &gt; −1.`]]);
      return comparer(a, b, t);
    },
    () => { // comparer deux positifs
      const [a, b] = shuffle(pick([[[5, 18], [1, 2]], [[7, 12], [5, 8]], [[3, 4], [5, 6]], [[2, 3], [3, 5]], [[5, 6], [7, 9]]])), D = ppcm(a[1], b[1]);
      return comparer(a, b, `${ecr(a)} = ${f(a[0] * D / a[1], D)} et ${ecr(b)} = ${f(b[0] * D / b[1], D)}.`);
    },
    () => { // comparer deux négatifs
      const [a, b] = shuffle(pick([[[5, 6], [2, 3]], [[3, 4], [1, 2]], [[5, 12], [2, 3]], [[3, 4], [5, 8]], [[1, 3], [1, 2]]])), D = ppcm(a[1], b[1]), s = val(a) < val(b);
      return comparer(opp(a), opp(b), `${ecr(a)} = ${f(a[0] * D / a[1], D)} et ${ecr(b)} = ${f(b[0] * D / b[1], D)}, donc ${ecr(a)} ${s ? '&lt;' : '&gt;'} ${ecr(b)}. Pour les opposés, l’ordre s’inverse : ${ecr(opp(a))} ${s ? '&gt;' : '&lt;'} ${ecr(opp(b))}.`);
    },
    () => pick([
      { consigne: 'Complète la définition.', html: 'Un nombre rationnel peut s’écrire comme le {0} de deux entiers relatifs.', trous: [mot(['quotient'], { produit: 'Un nombre rationnel s’écrit avec une division.' })], etiquettes: ['quotient', 'produit', 'reste'], pourquoi: `Par exemple, −3 = ${fr(-3, 1)} et 0,5 = ${f(1, 2)} sont rationnels.`, taille: 10 },
      { consigne: 'Complète la méthode.', html: 'Deux nombres négatifs sont rangés dans l’ordre {0} de leurs opposés.', trous: [mot(['inverse', 'contraire'])], etiquettes: ['inverse', 'habituel'], pourquoi: `2 &lt; 3, mais −2 &gt; −3.`, taille: 10 }
    ])
  ];

  /* ================= Partie II : additionner et soustraire ================= */
  const somme = (c, consigne = 'Calcule et simplifie.') => ({ consigne, html: `${calc(ecr(c.a), c.s > 0 ? '+' : '−', par(c.b))} = {0}`, trous: [rep(c.r, { irr: true, msgs: { [`${c.a[0] + c.s * c.b[0]}/${c.a[1] + c.b[1]}`]: 'On n’additionne jamais les dénominateurs !' } })], pourquoi: `${etSom(c.a, c.b, c.s)}.` });
  const mk = (a, b, s) => ({ a, b, s, r: s > 0 ? som(a, b) : dif(a, b) });
  const P2 = [
    () => somme(tirerSom(true)), () => somme(tirerSom(true)), () => somme(tirerSom(false)),
    () => somme(mk(...pick([[[3, 4], [-1, 8], 1], [[-2, 3], [1, 6], 1], [[1, 9], [-1, 3], 1], [[2, 5], [-7, 10], 1], [[-1, 2], [-1, 4], 1]]))),
    () => { // étape guidée
      const c = tirerSom(true), D = ppcm(c.a[1], c.b[1]), x = c.a[0] * D / c.a[1], y = c.b[0] * D / c.b[1];
      return { consigne: 'Écris les deux nombres avec le même dénominateur, puis calcule.', html: `${calc(ecr(c.a), c.s > 0 ? '+' : '−', par(c.b))} = ${F(T(0), D)} ${c.s > 0 ? '+' : '−'} ${F(T(1), D)} = {2}`, trous: [rep([x, 1]), rep([y, 1]), rep(c.r)], pourquoi: `${etSom(c.a, c.b, c.s)}.`, taille: 4 };
    },
    () => { // entier et fraction
      const k = pick([1, 2, 3, 4]), d = pick([3, 5]), n = k * d + pick([-1, 1, 2]);
      return somme(mk([k, 1], [n, d], -1), `Pense à écrire ${k} = ${f(k * d, d)}.`);
    },
    () => { // le pichet
      const [a, b] = pick([[[1, 4], [5, 6]], [[1, 3], [3, 4]], [[2, 5], [1, 2]], [[1, 6], [3, 4]], [[1, 2], [2, 3]]]), r = som(a, b), oui = val(r) > 1;
      return { consigne: 'Le pichet de 1 L.', html: `On verse ${ecr(a)} L de sirop et ${ecr(b)} L d’eau.<br>Cela fait {0} L. Est-ce que ça déborde ? {1}`, trous: [rep(r), mot(oui ? ['oui'] : ['non'])], pourquoi: `${etSom(a, b)} ${oui ? '&gt;' : '&lt;'} 1 : ${oui ? 'ça déborde' : 'ça ne déborde pas'}.` };
    },
    () => { // la part restante
      const [a, b, x, y] = pick([[[3, 8], [1, 4], 'tomates', 'olives'], [[1, 2], [1, 6], 'champignons', 'poivrons'], [[1, 3], [1, 4], 'courgettes', 'oignons'], [[2, 5], [3, 10], 'tomates', 'basilic']]), s = som(a, b);
      return { consigne: 'Le potager de la pizzeria.', html: `${ecr(a)} du potager est planté en ${x} et ${ecr(b)} en ${y}.<br>Il reste {0} du potager.`, trous: [rep(dif([1, 1], s), { msgs: { [`${s[0]}/${s[1]}`]: 'Ça, c’est la partie plantée : soustrais-la de 1.' } })], pourquoi: `${etSom(a, b)}, puis ${etSom([1, 1], s, -1)}.` };
    }
  ];

  /* ================= Partie III : multiplier ================= */
  const produit = c => ({ consigne: 'Calcule et simplifie.', html: `${calc(ecr(c.a), '×', par(c.b))} = {0}`, trous: [rep(c.r, IRR)], pourquoi: `${etPro(c.a, c.b)}.` });
  const mp = (a, b) => ({ a, b, r: pro(a, b) });
  const P3 = [
    () => produit(tirerPro(false, false)), () => produit(tirerPro(true, false)), () => produit(tirerPro(true, true)), () => produit(tirerPro(undefined, true)),
    () => produit(mp([rand(2, 9), 1], [rand(1, 5), pick([7, 8, 9])].map((x, i, L) => (i ? x : (MJ.U.gcd(x, L[1]) === 1 ? x : 1))))),
    () => { // la part de la part, avec sa figure
      const [n, d] = pick([[4, 5], [3, 4], [2, 3], [3, 5]]), [p, q] = pick([[2, 3], [1, 2], [1, 3], [3, 4]]), r = pro([p, q], [n, d]);
      return { consigne: 'La part de la part.', html: `<div class="pz-exo-fig">${taglio(d, q, n, Array.from({ length: p }, (_, i) => i), { classe: 'pz-petit' })}</div>Il reste ${f(n, d)} de la pizza (partie garnie). Jade en prend les ${f(p, q)} (en rouge).<br>Jade prend {0} de la pizza entière.`, trous: [rep(r, { msgs: { [`${n * p}/${n * q}`]: `Compte toutes les parts de la pizza entière : ${d} × ${q}.` } })], pourquoi: `${etPro([p, q], [n, d])} : ${n * p} parts sur ${d * q}.` };
    },
    () => { // fraction d'une quantité
      const [n, d, q, u] = pick([[3, 4, 20, '€'], [2, 5, 30, 'pizzas'], [5, 6, 60, 'pizzas'], [3, 8, 24, '€'], [2, 3, 45, '€']]);
      return { consigne: 'Prends une fraction de la quantité.', html: `Les ${f(n, d)} de ${q} ${u} : {0} ${u}.`, trous: [rep([n * q / d, 1], { msgs: { [q / d]: `Ça, c’est ${f(1, d)} de ${q}.` } })], pourquoi: `${f(n, d)} × ${q} = ${n} × ${q / d} = ${n * q / d}.` };
    },
    () => pick([
      { consigne: 'Vrai ou faux ?', html: 'Pour multiplier deux fractions, il faut d’abord le même dénominateur : {0}', trous: [vraiFaux(false, 'Le dénominateur commun ne sert qu’à additionner, soustraire et comparer.')], etiquettes: ['vrai', 'faux'], pourquoi: 'On multiplie directement les numérateurs entre eux et les dénominateurs entre eux.', taille: 5 },
      { consigne: 'Complète la propriété.', html: 'Pour multiplier deux fractions, on {0} les numérateurs entre eux et on {1} les dénominateurs entre eux.', trous: [mot(['multiplie']), mot(['multiplie'])], etiquettes: ['multiplie', 'multiplie', 'additionne', 'garde'], pourquoi: `${f(2, 3)} × ${f(4, 5)} = ${F('2 × 4', '3 × 5')} = ${f(8, 15)}.`, taille: 10 }
    ])
  ];

  /* ================= Partie IV : inverse et division ================= */
  const quotient = c => ({ consigne: 'Calcule et simplifie.', html: `${calc(ecr(c.a), '÷', par(c.b))} = {0}`, trous: [rep(c.r, { irr: true, msgs: { [pro(c.a, c.b).join('/')]: 'Tu as multiplié sans prendre l’inverse.', [inv(c.r).join('/')]: 'C’est le deuxième nombre qu’on remplace par son inverse.' } })], pourquoi: `${etQuo(c.a, c.b)}.` });
  const P4 = [
    () => { // opposé et inverse
      const a = pick([[3, 4], [-6, 1], [-1, 5], [9, 2], [-5, 3], [2, 7], [8, 1]]);
      return { consigne: 'Opposé ou inverse ? Ne les confonds pas.', html: `L’inverse de ${ecr(a)} est {0}.<br>L’opposé de ${ecr(a)} est {1}.`, trous: [rep(inv(a), { msgs: { [opp(a).join('/')]: 'Ça, c’est l’opposé.', [opp(inv(a)).join('/')]: 'Un nombre et son inverse ont le même signe.' } }), rep(opp(a), { msgs: { [inv(a).join('/')]: 'Ça, c’est l’inverse.' } })], pourquoi: `${par(a)} × ${par(inv(a))} = 1 et ${ecr(a)} + ${par(opp(a))} = 0.` };
    },
    () => { // inverse d'un décimal
      const [t, a] = pick([['0,1', [1, 10]], ['0,25', [1, 4]], ['0,5', [1, 2]], ['−0,5', [-1, 2]], ['0,2', [1, 5]]]);
      return { consigne: 'Trouve l’inverse.', html: `${a[0] < 0 ? `(${t})` : t} × {0} = 1, donc l’inverse de ${t} est {1}.`, trous: [rep(inv(a)), rep(inv(a))], pourquoi: `${t} = ${ecr(a)}, donc son inverse est ${ecr(inv(a))}.` };
    },
    () => { // étape guidée
      const c = tirerQuo(false);
      return { consigne: 'Transforme la division en multiplication, puis calcule.', html: `${calc(ecr(c.a), '÷', ecr(c.b))} = ${ecr(c.a)} × {0} = {1}`, trous: [rep(inv(c.b), { msgs: { [c.b.join('/')]: 'Prends l’inverse de ce nombre.' } }), rep(c.r)], pourquoi: `${etQuo(c.a, c.b)}.` };
    },
    () => quotient(tirerQuo(false)), () => quotient(tirerQuo(true)), () => quotient(tirerQuo()),
    () => { // les verres de limonade
      const [q, n, d, t] = pick([[3, 1, 4, 'verres'], [2, 1, 5, 'verres'], [6, 3, 4, 'bouteilles'], [9, 3, 4, 'bouteilles'], [5, 1, 3, 'verres'], [6, 3, 2, 'bouteilles']]), r = q * d / n;
      return { consigne: 'La limonade.', html: `Avec ${q} L de limonade, on remplit des ${t} de ${f(n, d)} L.<br>On remplit {0} ${t}.`, trous: [rep([r, 1])], pourquoi: `${etQuo([q, 1], [n, d])}.` };
    },
    () => pick([
      { consigne: 'Complète la définition.', html: 'Deux nombres sont inverses si leur {0} est égal à {1}.', trous: [mot(['produit'], { somme: 'La somme nulle, c’est pour les opposés.' }), mot(['1', 'un'], { 0: 'Pour les inverses, le produit vaut 1.' })], etiquettes: ['produit', 'somme', '1', '0'], pourquoi: `${f(3, 5)} × ${f(5, 3)} = 1.`, taille: 9 },
      { consigne: 'Complète la propriété.', html: 'Diviser par un nombre non nul, c’est multiplier par son {0}.', trous: [mot(['inverse'], { 'opposé': 'L’opposé change seulement le signe.' })], etiquettes: ['inverse', 'opposé', 'double'], pourquoi: `3 ÷ ${f(1, 4)} = 3 × 4 = 12.`, taille: 9 }
    ])
  ];

  /* ================= Partie V : enchaîner et résoudre ================= */
  const E = (a, o1, b, o2, c, paren) => ({ a, o1, b, o2, c, paren });
  C.EXPR = [ // expressions de la leçon et calculs du même genre
    E([5, 3], '+', [1, 3], '×', [6, 5]), E([5, 3], '+', [1, 3], '×', [6, 5], true), E([3, 4], '−', [1, 2], '÷', [4, 5]), E([1, 4], '−', [7, 4], '×', [2, 3]),
    E([1, 2], '+', [3, 4], '×', [2, 3]), E([1, 2], '+', [1, 4], '×', [2, 3], true), E([1, 6], '−', [3, 4], '÷', [7, 2], true), E([1, 1], '−', [2, 3], '×', [3, 4]),
    E([1, 2], '−', [2, 5], '÷', [2, 5]), E([2, 1], '−', [1, 2], '÷', [3, 4], true), E([1, 3], '+', [1, 2], '÷', [3, 2]), E([1, 5], '−', [3, 5], '×', [1, 2], true)
  ];
  /* Résultat de la première opération, résultat final, étapes rédigées */
  C.op = (a, o, b) => ({ '+': som, '−': dif, '×': pro, '÷': MJ.Piz.quo }[o](a, b));
  C.derouler = x => {
    if (x.paren) { const i = C.op(x.a, x.o1, x.b), r = C.op(i, x.o2, x.c); return { i, r, t: `${calc(ecr(i), x.o2, par(x.c))} = ${ecr(r)}`, un: calc(ecr(x.a), x.o1, par(x.b)) }; }
    const i = C.op(x.b, x.o2, x.c), r = C.op(x.a, x.o1, i); return { i, r, t: `${calc(ecr(x.a), x.o1, par(i))} = ${ecr(r)}`, un: calc(ecr(x.b), x.o2, par(x.c)) };
  };
  C.ecrire = x => calc(x.paren ? `<span class="pz-par">(${ecr(x.a)} ${x.o1} ${par(x.b)})</span>` : `${ecr(x.a)} ${x.o1} ${par(x.b)}`, x.o2, par(x.c));
  const chaine = guide => {
    const x = pick(C.EXPR), R = C.derouler(x);
    return { consigne: guide ? 'Quelle opération fait-on en premier ? Écris son résultat, puis termine.' : 'Calcule. Attention aux priorités, et simplifie.', html: `${C.ecrire(x)}<br>${guide ? 'Première étape : {0} &nbsp; Résultat : {1}' : '= {0}'}`, trous: guide ? [rep(R.i), rep(R.r)] : [rep(R.r, IRR)], pourquoi: `D’abord ${x.paren ? 'les parenthèses' : x.o2 === '×' ? 'la multiplication' : 'la division'} : ${R.un} = ${ecr(R.i)}. Puis ${R.t}.` };
  };
  const P5 = [
    () => chaine(true), () => chaine(true), () => chaine(false),
    () => { // le reste du reste
      const [a, b, n1, n2] = pick([[[2, 5], [1, 4], 'Awa', 'Ben'], [[1, 3], [1, 2], 'Léo', 'Mia'], [[1, 4], [2, 3], 'Zoé', 'Tom'], [[1, 2], [1, 3], 'Inès', 'Hugo'], [[1, 3], [3, 5], 'Yanis', 'Lina']]), r1 = dif([1, 1], a), p = pro(b, r1), r = dif(r1, p);
      return { consigne: 'Le mot « reste » est important.', html: `${n1} mange ${ecr(a)} de la pizza. ${n2} mange ${ecr(b)} <strong>du reste</strong>.<br>Après ${n1}, il reste {0} de la pizza. ${n2} en mange {1} de la pizza entière.`, trous: [rep(r1), rep(p, { msgs: { [b.join('/')]: `C’est ${ecr(b)} du reste, pas de la pizza entière.` } })], pourquoi: `1 − ${ecr(a)} = ${ecr(r1)}, puis ${etPro(b, r1)}. À la fin, il reste ${ecr(r)} de la pizza.` };
    },
    () => { // argent de poche
      const [a, b, q, u] = pick([[[1, 3], [3, 5], 45, '€'], [[1, 4], [1, 3], 40, '€'], [[1, 2], [2, 5], 50, '€']]), r1 = dif([1, 1], a), g = dif([1, 1], b), r = pro(g, r1), x = q * r[0] / r[1];
      return { consigne: 'L’argent de poche.', html: `Yanis a ${q} ${u}. Il dépense ${ecr(a)} de son argent dans un livre, puis ${ecr(b)} de ce qui lui reste dans un jeu.<br>Il lui reste {0} de son argent, soit {1} €.`, trous: [rep(r), rep([x, 1])], pourquoi: `Après le livre, il reste ${ecr(r1)}. Il garde ${ecr(g)} du reste : ${etPro(g, r1)}. Et ${ecr(r)} × ${q} = ${x}.` };
    },
    () => { // mise en bouteilles
      const [q, n, d, a] = pick([[45, 3, 4, [5, 6]], [30, 3, 4, [1, 2]], [12, 2, 3, [2, 3]], [15, 3, 2, [3, 5]]]), t = q * d / n;
      return { consigne: 'La mise en bouteilles.', html: `Avec ${q} L de jus, on remplit des bouteilles de ${f(n, d)} L : cela fait {0} bouteilles.<br>On en vend les ${ecr(a)}, soit {1} bouteilles.`, trous: [rep([t, 1]), rep([t * a[0] / a[1], 1])], pourquoi: `${etQuo([q, 1], [n, d])}, puis ${ecr(a)} × ${t} = ${t * a[0] / a[1]}.` };
    },
    () => ({ consigne: 'Complète l’ordre des priorités.', html: 'On calcule d’abord les {0}, puis les {1} et les divisions, et enfin les {2} et les soustractions.', trous: [mot(['parenthèses']), mot(['multiplications', 'multiplication']), mot(['additions', 'addition'])], etiquettes: shuffle(['parenthèses', 'multiplications', 'additions']), pourquoi: 'Les priorités sont les mêmes qu’avec les nombres entiers.', taille: 16 }),
    () => { // les robinets
      const [a, b] = pick([[6, 3], [4, 4], [6, 12], [10, 15]]), r = som([1, a], [1, b]);
      return { consigne: 'Deux robinets remplissent ensemble une cuve.', html: `Le premier la remplit seul en ${a} h, le second en ${b} h.<br>En 1 h, ils remplissent ensemble {0} de la cuve. La cuve est pleine en {1} h.`, trous: [rep(r), rep(inv(r))], pourquoi: `${etSom([1, a], [1, b])} de la cuve par heure. ${etQuo([1, 1], r)}.` };
    }
  ];

  C.gens = { P1, P2, P3, P4, P5 };
  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8), p5: () => serie(P5, 8) };
  C.touches = [{ texte: '−', ajoute: '−' }, { texte: '/', ajoute: '/' }];
  C.aideSaisie = 'Tape une fraction avec la barre / (par exemple −5/6) ou un nombre entier. Toutes les écritures égales sont acceptées, sauf si on demande de simplifier.';
})(window.MJ);
