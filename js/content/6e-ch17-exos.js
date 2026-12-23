/* Exercices (type A) du chapitre 17 de 6e « Repérage sur une demi-droite graduée ».
   Un exercice par grande partie de la leçon de David, avec ses exemples, sa fiche d'exercices et ses questions flash.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 1,5 = 1,50 = 3/2 = 1 + 1/2 ; unités facultatives. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { mot, vraiFaux } = MJ.Dec;
  const { q, plus, moins, fois, texte, ecr, trou, trouEntre, axe, loupe, SYST, systeme, en, libres, phrasePas, phraseLire } = MJ.Grad;
  const C = MJ.CONTENT['6e/ch17'];
  const ent = (n, msgs = []) => trou(q(n), msgs.map(([w, m]) => [q(w), m]));
  const VF = ['vrai', 'faux'];

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  /* k graduations sans nombre écrit, rangées et pas collées (les noms des points restent lisibles) */
  const places = (S, k) => {
    for (;;) { const L = shuffle(libres(S)).slice(0, k).sort((a, b) => a - b); if (L.every((x, i) => !i || x - L[i - 1] > 1)) return L; }
  };
  const LETTRES = [['A', 'B', 'C'], ['E', 'F', 'G'], ['K', 'L', 'M'], ['R', 'S', 'T']];
  const PAS_FAUX = 'As-tu cherché la valeur d’un intervalle ?';
  const champ = (S, i) => trou(en(S, i), [[plus(en(S, Math.floor(i / S.k) * S.k), q(i % S.k)), PAS_FAUX], [en(S, i + 1), 'Recompte les intervalles.'], [en(S, i - 1), 'Recompte les intervalles.']], S.den ? `${i}/${S.den}` : null);

  /* Lire l'abscisse de k points */
  const lireAbs = (S, k, consigne) => {
    const L = places(S, k), N = pick(LETTRES);
    return { consigne, html: `${axe({ ...S, points: L.map((i, j) => ({ i, nom: N[j] })) })}${L.map((i, j) => `${N[j]} : {${j}}`).join(' &nbsp; ')}`, trous: L.map(i => champ(S, i)), pourquoi: `${phrasePas(S)} ${L.map((i, j) => `${N[j]} : ${ecr(en(S, i), S.den)}`).join(' ; ')}.`, taille: 5 };
  };

  /* ================= Partie I : vocabulaire ================= */
  const P1 = [
    () => ({ consigne: 'Complète la définition.', html: 'Une demi-droite graduée a une {0}, le point d’abscisse 0, et une {1} de longueur, reportée régulièrement.', trous: [mot(['origine']), mot(['unité'])], etiquettes: shuffle(['origine', 'unité', 'abscisse']), pourquoi: 'On part de l’origine, et on reporte toujours la même unité.', taille: 9 }),
    () => ({ consigne: 'Complète.', html: 'Le nombre qui repère un point sur une demi-droite graduée s’appelle son {0}.', trous: [mot(['abscisse'])], etiquettes: shuffle(['abscisse', 'origine', 'unité']), pourquoi: 'A(3) : le point A a pour abscisse 3.', taille: 9 }),
    () => { const n = rand(2, 12), L = pick(['A', 'B', 'M', 'K']); return { consigne: 'Lis la notation.', html: `${L}(${n}) se lit : « le point {0} d’{1} ${n} ».`, trous: [mot([L]), mot(['abscisse'])], etiquettes: shuffle([L, 'abscisse', 'origine']), pourquoi: `Entre parenthèses, on écrit l’abscisse du point ${L}.`, taille: 9 }; },
    () => { // quel point ?
      const S = systeme(q(0), q(1), 8, 1), L = places({ ...S, k: 9 }, 3), N = pick(LETTRES), j = rand(0, 2);
      return { consigne: 'Quel est ce point ?', html: `${axe({ ...S, points: [{ i: 0, nom: 'O' }, ...L.map((i, a) => ({ i, nom: N[a] }))] })}Le point d’abscisse ${L[j]} est le point {0}. Le point d’abscisse 0 est l’origine : c’est le point {1}.`, trous: [mot([N[j]]), mot(['O', '0'])], pourquoi: `On écrit ${N[j]}(${L[j]}) et O(0).`, taille: 3 };
    },
    () => { const S = systeme(q(0), q(1), 9, 1), i = rand(2, 8); return { consigne: 'Écris l’abscisse.', html: `${axe({ ...S, points: [{ i: 0, nom: 'O' }, { i, nom: 'A' }] })}A({0}) et O({1})`, trous: [ent(i), ent(0)], pourquoi: `A est à ${i} unités de l’origine O, dont l’abscisse est 0.`, taille: 3 }; },
    () => { const u = rand(2, 5), n = rand(2, 6); return { consigne: 'Distance à l’origine.', html: `Sur une demi-droite graduée d’origine O, l’unité mesure ${u} cm.<br>Le point A(${n}) est à {0} cm du point O.`, trous: [ent(u * n, [[n, `${n}, c’est le nombre d’unités. Combien de centimètres ?`], [u + n, 'On reporte l’unité plusieurs fois : c’est une multiplication.']])], pourquoi: `On reporte ${n} fois l’unité : ${n} × ${u} = ${u * n} cm.`, taille: 4 }; },
    () => { const c = rand(2, 9), mm = rand(1, 9); return { consigne: 'La règle graduée.', html: `Sur une règle graduée en centimètres, chaque centimètre est partagé en {0} millimètres.<br>À ${c} cm et ${mm} mm du 0, on lit l’abscisse {1}.`, trous: [ent(10), trou(q(c * 10 + mm, 10))], pourquoi: `Un millimètre, c’est 0,1 cm : ${c},${mm}.`, taille: 4 }; },
    () => pick([
      { consigne: 'Vrai ou faux ?', html: 'B(4) et C(7) : le point B est plus près de l’origine que le point C. {0}', trous: [vraiFaux(true)], etiquettes: VF, pourquoi: 'Vrai : 4 &lt; 7, donc B est à 4 unités de O et C à 7 unités.', taille: 6 },
      { consigne: 'Vrai ou faux ?', html: 'L’origine d’une demi-droite graduée a pour abscisse 1. {0}', trous: [vraiFaux(false)], etiquettes: VF, pourquoi: 'Faux : l’origine a pour abscisse 0.', taille: 6 },
      { consigne: 'Vrai ou faux ?', html: 'L’unité peut changer de longueur le long de la demi-droite. {0}', trous: [vraiFaux(false)], etiquettes: VF, pourquoi: 'Faux : on reporte toujours la même unité.', taille: 6 }
    ])
  ];

  /* ================= Partie II : lire une abscisse ================= */
  const lirePas = S => {
    const [i] = places(S, 1);
    return { consigne: 'Trouve d’abord le pas.', html: `${axe({ ...S, points: [{ i, nom: 'A' }] })}Un intervalle vaut {0}, donc A({1}).`, trous: [trou(S.pas, [[q(S.k), 'C’est le nombre d’intervalles. Combien vaut un seul intervalle ?']]), champ(S, i)], pourquoi: phraseLire(S, i), taille: 5 };
  };
  const P2 = [
    () => lirePas(SYST.entier()), () => lirePas(SYST.dixieme()), () => lirePas(pick([SYST.quart, SYST.demi])()),
    () => lireAbs(SYST.entier(), 3, 'Lis les abscisses.'), () => lireAbs(SYST.dixieme(), 3, 'Lis les abscisses.'), () => lireAbs(SYST.centieme(), 3, 'Lis les abscisses.'),
    () => lireAbs(pick([SYST.tiersF, SYST.cinquiemeF, SYST.quartF])(), 2, 'Donne les abscisses sous forme de fraction.'),
    () => { const [a, e, n] = pick([[0, 10, 5], [0, 100, 4], [0, 15, 3], [400, 600, 4], [3, 4, 10], [0, 1, 4], [7, 8, 10], [0, 1, 5], [20, 30, 2], [0, 1, 2]]), p = q(e - a, n); return { consigne: 'Calcule le pas.', html: `Il y a ${n} intervalles entre ${a} et ${e}.<br>Un intervalle vaut {0}.`, trous: [trou(p, [[q(n, e - a), 'On partage l’écart entre les deux nombres : écart ÷ nombre d’intervalles.'], [q(e - a), 'C’est l’écart entre les deux nombres. Partage-le !']])], pourquoi: `${e} − ${a} = ${e - a}, puis ${e - a} ÷ ${n} = ${texte(p)}.`, taille: 5 }; },
    () => ({ consigne: 'Complète la méthode.', html: 'Je cherche deux graduations dont je {0} les abscisses. Je compte les {1} entre elles et je trouve la valeur du {2}. Je compte ensuite jusqu’au point.', trous: [mot(['connais']), mot(['intervalles']), mot(['pas'])], etiquettes: shuffle(['connais', 'intervalles', 'pas', 'milieu']), pourquoi: 'Le pas, c’est la valeur d’un intervalle.', taille: 11 })
  ];

  /* ================= Partie III : placer un point ================= */
  const quiEst = (S, f) => { // quel point a cette abscisse ?
    const L = places(S, 3), N = pick(LETTRES), j = rand(0, 2);
    return { consigne: 'Quel point a cette abscisse ?', html: `${axe({ ...S, points: L.map((i, a) => ({ i, nom: N[a] })) })}Le point d’abscisse ${ecr(en(S, L[j]), f)} est le point {0}.`, trous: [mot([N[j]])], etiquettes: N, pourquoi: phraseLire(f ? { ...S, den: f } : S, L[j]), taille: 3 };
  };
  const P3 = [
    () => quiEst(SYST.quart()), () => quiEst(SYST.tiersF(), 3), () => quiEst(SYST.quartF(), 4), () => quiEst(SYST.cinquiemeF(), 5), () => quiEst(SYST.dixieme()),
    () => { // compter les intervalles (leçon : M, N, P)
      const S = pick([SYST.quart, SYST.demi, SYST.quart])(), i = pick(libres(S));
      return { consigne: 'Combien d’intervalles faut-il compter ?', html: `${axe({ ...S, points: [{ i: 0, nom: 'O' }] })}Un intervalle vaut {0}. Pour placer M(${texte(en(S, i))}), on compte {1} intervalles à partir de O.`, trous: [trou(S.pas), ent(i)], pourquoi: `${phrasePas(S)} ${i} × ${texte(S.pas)} = ${texte(en(S, i))}.`, taille: 4 };
    },
    () => { const d = pick([3, 4, 5, 6, 8]), n = rand(1, 2 * d); if (n % d === 0) return P3[6](); return { consigne: 'Complète la méthode.', html: `Pour placer ${frac(n, d)}, on partage l’unité en {0} parts égales et on compte {1} part${n > 1 ? 's' : ''} à partir de l’origine.`, trous: [ent(d, [[n, 'C’est le nombre du bas, le dénominateur, qui dit en combien on partage.']]), ent(n, [[d, 'C’est le nombre du haut, le numérateur, qui dit combien de parts on compte.']])], pourquoi: `Dénominateur ${d} : on partage en ${d}. Numérateur ${n} : on compte ${n}.`, taille: 3 }; },
    () => { const d = pick([2, 3, 4, 5]), e = rand(1, 3), r = rand(1, d - 1); return { consigne: 'Entre quels entiers ?', html: `${frac(e * d + r, d)} = {0} + ${frac(r, d)}<br>Ce point est donc entre les graduations {1} et {2}.`, trous: [ent(e), ent(e), ent(e + 1)], pourquoi: `${frac(e * d, d)} = ${e}, et il reste ${frac(r, d)} : un peu après ${e}.`, taille: 3 }; },
    () => { // choisir une graduation (leçon : 1/2, 1/3 et 5/6)
      const [F, k] = pick([[[[1, 2], [1, 3], [5, 6]], 6], [[[1, 2], [3, 4]], 4], [[[1, 2], [2, 5]], 10], [[[1, 3], [1, 4]], 12], [[[1, 2], [2, 3]], 6], [[[3, 4], [5, 8]], 8]]), L = F.map(([a, d]) => d);
      return { consigne: 'Choisis la graduation.', html: `Pour placer ${F.map(f => frac(...f)).join(' et ').replace(' et ', F.length > 2 ? ', ' : ' et ')}, le plus petit partage de l’unité qui convient est un partage en {0} parts égales.`, trous: [{ rep: String(k), check: s => { const v = Number(String(s).trim()); return v === k ? { ok: true } : { ok: false, msg: v > k && v % k === 0 ? 'Ce partage convient, mais il y en a un plus petit.' : L.some(d => v % d) ? `${L.find(d => v % d)} ne va pas un nombre entier de fois dans ${Number.isFinite(v) ? v : 'ce nombre'}.` : '' }; } }], pourquoi: `${F.map(([a, d]) => (d === k ? '' : `${frac(a, d)} = ${frac(a * k / d, k)}`)).filter(Boolean).join(' et ')}.`, taille: 3 };
    },
    () => { const [a, d] = pick([[1, 2], [1, 4], [3, 4], [3, 2], [1, 5], [5, 4], [2, 5], [5, 2], [7, 4]]); return { consigne: 'Le même point.', html: `${frac(a, d)} et {0} (écriture à virgule) repèrent le même point.`, trous: [{ rep: texte(q(a, d)), check: s => (/[/÷:]/.test(s) ? { ok: false, msg: 'Écris ce nombre avec une virgule.' } : trou(q(a, d)).check(s)) }], pourquoi: `${a} ÷ ${d} = ${texte(q(a, d))}.`, taille: 5 }; }
  ];

  /* ================= Partie IV : zoomer pour intercaler ================= */
  const P4 = [
    () => { // compléter la loupe (fiche, exercice 7)
      const e = rand(1, 9), i = rand(1, 8), j = pick([2, 3, 4, 6, 7, 8]), S = systeme(q(e), q(1, 10), 10, 10), Z = systeme(en(S, i), q(1, 100), 10, 10);
      return { consigne: 'Complète la loupe.', html: `${loupe(S, i, { ...Z, labels: [[0, '?'], [10, '?']], points: [{ i: j, nom: 'V' }] })}La loupe agrandit l’intervalle entre {0} et {1}.<br>L’abscisse de V est {2}.`, trous: [trou(en(S, i)), trou(en(S, i + 1)), trou(en(Z, j), [[en(S, i + j), 'Dans la loupe, un intervalle vaut 0,01.']])], pourquoi: `Dans la loupe, un intervalle vaut 0,01 : V est en ${texte(en(Z, j))}.`, taille: 5 };
    },
    () => { const m = rand(11, 98), a = q(m, 10), b = q(m + 1, 10); return { consigne: 'Intercale un nombre.', html: `${texte(a)} &lt; {0} &lt; ${texte(b)}`, trous: [trouEntre(a, b)], pourquoi: `On zoome en partageant en 10 : ${texte(q(m * 10 + 1, 100))} ; ${texte(q(m * 10 + 5, 100))} ; ${texte(q(m * 10 + 9, 100))}… conviennent.`, taille: 6 }; },
    () => { const n = rand(1, 12); return { consigne: 'Intercale un nombre.', html: `${n} &lt; {0} &lt; ${n + 1}`, trous: [trouEntre(q(n), q(n + 1))], pourquoi: `Par exemple ${n},5 : il y en a une infinité.`, taille: 6 }; },
    () => { const m = rand(11, 98), a = q(m, 100), b = q(m + 1, 100); return { consigne: 'Intercale un nombre.', html: `${texte(a)} &lt; {0} &lt; ${texte(b)}`, trous: [trouEntre(a, b)], pourquoi: `On partage encore en 10, on passe aux millièmes : ${texte(q(m * 10 + 5, 1000))}, par exemple.`, taille: 7 }; },
    () => { const e = rand(1, 5); return { consigne: 'Intercale un entier.', html: `${frac(2 * e - 1, 2)} &lt; {0} &lt; ${frac(2 * e + 1, 2)}<br>Écris un nombre entier.`, trous: [ent(e)], pourquoi: `${2 * e - 1} ÷ 2 = ${texte(q(2 * e - 1, 2))} et ${2 * e + 1} ÷ 2 = ${texte(q(2 * e + 1, 2))} : l’entier entre les deux est ${e}.`, taille: 4 }; },
    () => { const m = rand(110, 989), a = q(Math.floor(m / 10), 10); if (m % 10 === 0) return P4[5](); return { consigne: 'Encadre au dixième.', html: `Pour placer ${texte(q(m, 100))}, je zoome entre {0} et {1}.`, trous: [trou(a), trou(plus(a, q(1, 10)))], pourquoi: `${texte(a)} &lt; ${texte(q(m, 100))} &lt; ${texte(plus(a, q(1, 10)))}.`, taille: 5 }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Entre deux nombres décimaux, on peut {0} en intercaler d’autres. On zoome en partageant un intervalle en {1} : on passe des dixièmes aux {2}.', trous: [mot(['toujours']), mot(['10', 'dix']), mot(['centièmes'])], etiquettes: shuffle(['toujours', 'parfois', '10', 'centièmes']), pourquoi: 'On peut continuer aussi longtemps qu’on veut.', taille: 10 }),
    () => { // le chronométrage
      const m = rand(281, 358), c = rand(2, 8);
      return { consigne: 'Le chronométrage.', html: `Léa a nagé en ${texte(q(m, 10))} s, Inès en ${texte(q(m + 1, 10))} s. Zoé est arrivée entre les deux.<br>Son temps possible : {0} s.`, trous: [trouEntre(q(m, 10), q(m + 1, 10), texte(q(m * 10 + c, 100)))], pourquoi: `Par exemple ${texte(q(m * 10 + c, 100))} s : ${texte(q(m, 10))} &lt; ${texte(q(m * 10 + c, 100))} &lt; ${texte(q(m + 1, 10))}.`, taille: 6 };
    },
    () => pick([
      { consigne: 'Vrai ou faux ?', html: '3,5 est entre 3,45 et 3,46. {0}', trous: [vraiFaux(false)], etiquettes: VF, pourquoi: 'Faux : 3,5 = 3,50, c’est plus grand que 3,46.', taille: 6 },
      { consigne: 'Vrai ou faux ?', html: 'Entre 1,2 et 1,3, il n’y a aucun nombre. {0}', trous: [vraiFaux(false)], etiquettes: VF, pourquoi: 'Faux : 1,25 par exemple. On peut toujours zoomer.', taille: 6 },
      { consigne: 'Vrai ou faux ?', html: '0,3 est entre 1/4 et 1/2. {0}', trous: [vraiFaux(true)], etiquettes: VF, pourquoi: 'Vrai : 1/4 = 0,25 et 1/2 = 0,5.', taille: 6 }
    ])
  ];

  /* ================= Partie V : distance entre deux points ================= */
  const demi = (a, b) => q(rand(2 * a, 2 * b), 2);
  const P5 = [
    () => { const a = demi(1, 8), d = demi(1, 6), b = plus(a, d); return { consigne: 'Calcule la distance.', html: `A(${texte(a)}) et B(${texte(b)}) : AB = {0}`, trous: [trou(d, [[plus(a, b), 'On cherche l’écart entre les deux points : c’est une soustraction.']])], pourquoi: `AB = ${texte(b)} − ${texte(a)} = ${texte(d)}.`, taille: 5 }; },
    () => { // sur la figure
      const S = systeme(q(0), q(1), 10, 2), a = rand(1, 4), b = a + rand(3, 5);
      return { consigne: 'Lis, puis calcule.', html: `${axe({ ...S, points: [{ i: a, nom: 'A' }, { i: b, nom: 'B' }] })}A({0}), B({1}), donc AB = {2}.`, trous: [ent(a), ent(b), ent(b - a)], pourquoi: `AB = ${b} − ${a} = ${b - a}.`, taille: 3 };
    },
    () => { // la ligne de bus (fiche, exercice 9)
      const S = systeme(q(0), q(1, 2), 12, 2), L = places({ ...S, k: 13 }, 2);
      while (L[1] - L[0] < 3) L.splice(0, 2, ...places({ ...S, k: 13 }, 2));
      const [c, p] = L.map(i => en(S, i));
      return { consigne: 'La ligne de bus.', html: `${axe({ ...S, points: [{ i: 0, nom: 'Gare' }, { i: L[0], nom: 'C' }, { i: L[1], nom: 'P' }] })}Les distances sont en km depuis la gare.<br>Collège C : {0} km, piscine P : {1} km.<br>Du collège à la piscine, il y a {2} km.`, trous: [trou(c), trou(p), trou(moins(p, c))], pourquoi: `Un intervalle vaut 0,5 km. ${texte(p)} − ${texte(c)} = ${texte(moins(p, c))} km.`, taille: 4 };
    },
    () => { const a = demi(1, 9), d = demi(1, 5); return { consigne: 'Plus loin.', html: `L a pour abscisse ${texte(a)}. Le point M est ${texte(d)} unité${d.n / d.d >= 2 ? 's' : ''} après L.<br>L’abscisse de M est {0}.`, trous: [trou(plus(a, d))], pourquoi: `On avance : ${texte(a)} + ${texte(d)} = ${texte(plus(a, d))}.`, taille: 5 }; },
    () => { const d = demi(1, 4), b = plus(d, demi(1, 6)); return { consigne: 'Plus près de l’origine.', html: `B a pour abscisse ${texte(b)}. Le point A est entre O et B, à ${texte(d)} unité${d.n / d.d >= 2 ? 's' : ''} de B.<br>L’abscisse de A est {0}.`, trous: [trou(moins(b, d), [[plus(b, d), 'A est entre O et B : son abscisse est plus petite que celle de B.']])], pourquoi: `On recule : ${texte(b)} − ${texte(d)} = ${texte(moins(b, d))}.`, taille: 5 }; },
    () => { const a = rand(0, 10), d = rand(1, 6); return { consigne: 'Au milieu.', html: `A(${a}) et B(${a + 2 * d}).<br>L’abscisse du milieu de [AB] est {0}.`, trous: [ent(a + d, [[2 * d, 'C’est la distance AB. Avance de la moitié à partir de A.'], [d, `C’est la moitié de AB. Pars maintenant de A(${a}).`]])], pourquoi: `AB = ${2 * d}, la moitié est ${d} : ${a} + ${d} = ${a + d}.`, taille: 4 }; },
    () => ({ consigne: 'Complète la propriété.', html: 'La distance entre deux points est la {0} entre la plus {1} et la plus {2} abscisse.', trous: [mot(['différence']), mot(['grande']), mot(['petite'])], etiquettes: shuffle(['différence', 'somme', 'grande', 'petite']), pourquoi: 'Avec A(3) et B(8,5) : AB = 8,5 − 3 = 5,5.', taille: 11 }),
    () => { // la frise (fiche, exercice 10, avec des nombres ronds)
      const n = rand(2, 9), e = pick([10, 20, 50]); return { consigne: 'La frise chronologique.', html: `Sur une frise, 1 cm représente ${e} ans. Elle commence en 1700.<br>L’année ${1700 + n * e} est à {0} cm du début.`, trous: [ent(n, [[n * e, 'C’est le nombre d’années. Combien de centimètres ?']])], pourquoi: `${1700 + n * e} − 1700 = ${n * e} ans, et ${n * e} ÷ ${e} = ${n} cm.`, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 9), p3: () => serie(P3, 10), p4: () => serie(P4, 8), p5: () => serie(P5, 8) };
  C.gens = { P1, P2, P3, P4, P5 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre à virgule (1,5) ou une fraction (7/3).';
})(window.MJ);
