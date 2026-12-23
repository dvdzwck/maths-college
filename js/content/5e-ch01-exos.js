/* Exercices (type A) du chapitre 1 de 5e « Utiliser les nombres décimaux ».
   Un exercice par grande partie de la leçon de David (I. Écrire, II. Comparer et ranger, III. Droite graduée, IV. Plan),
   avec ses exemples, sa fiche d'exercices corrigée et ses questions flash.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 2,5 = 2,50 = 2.5 = 25/10 (sauf quand on demande l'écriture à virgule),
   1 000 = 1000 ; unités facultatives ; vrai = oui ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { ecr, ent, numSur, fd, denMin, chiffres, decomp, num, entier, entre, mot, vraiFaux, signe, droite, RANGS, chiffreRang, tirer } = MJ.Dec;
  const { co, cpl, enRang, plan, thermo } = MJ.Vet;
  const C = MJ.CONTENT['5e/ch01'];
  const f = frac, T = n => `{${n}}`;
  const virg = (m, msgs) => num(m, msgs, { decimal: true });   // écriture à virgule exigée

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };

  /* ================= Partie I : écrire un nombre décimal ================= */
  const P1 = [
    () => { // chiffre d'un rang (fiche, exercice 1)
      const m = 1000 * rand(1000, 9999) + rand(101, 999), [r1, r2, r3] = [pick([4, 5]), pick([0, 1, 2]), 6];
      return { consigne: 'Le bon chiffre.', html: `Dans ${ecr(m, 3)} :<br>chiffre des ${RANGS[r1]} : {0}<br>chiffre des ${RANGS[r2]} : {1}<br>chiffre des ${RANGS[r3]} : {2}`,
        trous: [r1, r2, r3].map(r => entier(chiffreRang(m, r))), pourquoi: `Les rangs se lisent à partir de la virgule : dixièmes, centièmes, millièmes vers la droite ; unités, dizaines, centaines vers la gauche.`, taille: 3 };
    },
    () => { // nombre de dixièmes / centièmes / dizaines
      const m = 1000 * rand(12, 98) + rand(1, 9) * 100 + rand(1, 9) * 10 + rand(1, 9), [nom, p] = pick([['dixièmes', 100], ['centièmes', 10], ['dizaines', 10000]]), n = Math.floor(m / p), c = n % 10;
      return { consigne: 'Chiffre ou nombre ?', html: `Dans ${ecr(m)}, le <strong>nombre</strong> de ${nom} est {0}.`,
        trous: [entier(n, n === c ? {} : { [c]: `Ça, c’est le chiffre des ${nom}. Combien y en a-t-il en tout ?` })], pourquoi: `On lit tout ce qui est à gauche du chiffre des ${nom}, lui compris : ${ent(n)}.`, taille: 6 };
    },
    () => ({ // vocabulaire
      consigne: 'Complète la définition.', html: 'Un nombre décimal est formé d’une partie {0}, à gauche de la virgule, et d’une partie {1}, à droite de la virgule.',
      trous: [mot(['entière', 'entier']), mot(['décimale', 'décimal'])], etiquettes: ['entière', 'décimale', 'graduée'], pourquoi: 'Dans 305,208 : la partie entière est 305 et la partie décimale est 0,208.', taille: 9
    }),
    () => { // partie entière, partie décimale
      const m = 1000 * rand(10, 400) + rand(101, 989), d = m % 1000;
      return { consigne: 'Coupe le nombre en deux.', html: `${ecr(m)} : la partie entière est {0} et la partie décimale est {1}.`,
        trous: [num(m - d), num(d, { [d * 1000]: 'La partie décimale est plus petite que 1 : elle commence par « 0, ».', [Number(String(d).replace(/0+$/, '')) * 1000]: 'La partie décimale est plus petite que 1 : elle commence par « 0, ».' })],
        pourquoi: `${ecr(m)} = ${ecr(m - d)} + ${ecr(d)}.`, taille: 6 };
    },
    () => { // fraction décimale → écriture à virgule
      const m = pick([tirer(9), rand(1, 99), rand(1, 9)]), d = denMin(m);
      return { consigne: 'Donne l’écriture à virgule.', html: `${fd(m, d)} = {0}`, trous: [virg(m)], pourquoi: `Le dernier chiffre se place au rang des ${{ 10: 'dixièmes', 100: 'centièmes', 1000: 'millièmes' }[d]} : ${ecr(m)}.`, taille: 6 };
    },
    () => { // écriture à virgule → numérateur ou dénominateur
      const m = tirer(15), d = denMin(m), n = numSur(m, d);
      return Math.random() < .5
        ? { consigne: 'Écris une fraction décimale.', html: `${ecr(m)} = ${f(T(0), ent(d))}`, trous: [entier(n)], pourquoi: `${ecr(m)} = ${enRang(m)}.`, taille: 6 }
        : { consigne: 'Trouve le dénominateur.', html: `${ecr(m)} = ${f(ent(n), T(0))}`, trous: [entier(d)], pourquoi: `${ecr(m)} a ${String(d).length - 1} chiffre${d > 10 ? 's' : ''} après la virgule : on compte en ${{ 10: 'dixièmes', 100: 'centièmes', 1000: 'millièmes' }[d]}.`, taille: 6 };
    },
    () => { // recomposer, avec un rang absent
      const e = rand(2, 70), a = rand(1, 9), c = rand(1, 9), [h, m] = pick([[`${e} + ${f(a, 10)} + ${f(c, '1 000')}`, e * 1000 + a * 100 + c], [`${e} + ${f(c, 100)}`, e * 1000 + c * 10], [`${e} + ${f(a, 10)} + ${f(c, 100)}`, e * 1000 + a * 100 + c * 10], [`${e} + ${f(c, 100)} + ${f(a, 10)}`, e * 1000 + a * 100 + c * 10]]);
      return { consigne: 'Recompose le nombre.', html: `${h} = {0}`, trous: [virg(m, { [e * 1000 + a * 100 + c * 10]: 'Regarde bien les dénominateurs : quel rang est vide ?', [e * 1000 + c * 100]: 'Des centièmes, pas des dixièmes : le rang des dixièmes est vide.' })], pourquoi: `${ecr(m)} : place chaque chiffre à son rang et écris 0 dans un rang vide.`, taille: 7 };
    },
    () => { // compléter la décomposition
      const m = 1000 * rand(2, 70) + pick([rand(1, 9) * 10, rand(1, 9) * 100 + rand(1, 9) * 10, rand(1, 9) * 100 + rand(1, 9), rand(1, 9) * 10 + rand(1, 9)]), { e, d, c, mi } = chiffres(m);
      const parts = [], trous = [];
      [[d, 10], [c, 100], [mi, 1000]].forEach(([k, r]) => { if (k) { parts.push(f(T(trous.length), ent(r))); trous.push(entier(k)); } });
      return { consigne: 'Complète la décomposition.', html: `${ecr(m)} = ${e} + ${parts.join(' + ')}`, trous, pourquoi: `${ecr(m)} = ${decomp(m)}.`, taille: 3 };
    },
    () => { // écrire en chiffres (questions flash)
      const [t, m, piege] = pick([['douze unités et cinq millièmes', 12005, 12500], ['sept unités et trois centièmes', 7030, 7300], ['vingt unités et quatorze centièmes', 20140, 20014], ['neuf dixièmes', 900, 9000], ['deux unités et vingt-cinq millièmes', 2025, 2250], ['trente-cinq centièmes', 350, 35], ['quatre unités et cent six millièmes', 4106, 4160]]);
      return { consigne: 'Écris en chiffres.', html: `« ${t} » : {0}`, trous: [virg(m, { [piege]: 'Attention au rang du dernier chiffre.' })], pourquoi: `Le dernier chiffre doit être au rang annoncé : ${ecr(m)}.`, taille: 7 };
    },
    () => { // la facture (fiche, exercice 3 : le chèque)
      const [t, m, piege] = pick([['mille deux cent cinq euros et huit centimes', 1205080, 1205800], ['quarante euros et soixante-dix centimes', 40700, 40070], ['cent trois euros et cinq centimes', 103050, 103500], ['soixante-deux euros et neuf centimes', 62090, 62900], ['deux cent dix euros et trente centimes', 210300, 210030]]);
      return { consigne: 'Le chèque de la clinique.', html: `« ${t} » : {0} €`, trous: [virg(m, { [piege]: 'Les centimes sont des centièmes d’euro : 8 centimes = 0,08 €.' })], pourquoi: `Les centimes sont des centièmes d’euro : ${ecr(m, 2)} €.`, taille: 9 };
    },
    () => { // zéros inutiles
      const [a, b, v] = pick([['8', '8,00', true], ['3,40', '3,4', true], ['5,07', '5,7', false], ['0,050', '0,05', true], ['12,30', '12,03', false], ['20,6', '2,6', false]]);
      return { consigne: 'Vrai ou faux ?', html: `${a} = ${b} : {0}`, trous: [vraiFaux(v)], etiquettes: ['vrai', 'faux'], pourquoi: v ? 'Les zéros à la fin de la partie décimale sont inutiles. Un nombre entier est aussi un nombre décimal.' : 'Ces zéros changent le rang des autres chiffres : ils ne sont pas inutiles.', taille: 5 };
    }
  ];

  /* ================= Partie II : comparer et ranger ================= */
  const paire = () => pick([
    () => { const e = rand(0, 12) * 1000, a = rand(2, 9); return [e + a * 100, e + (a - 1) * 100 + rand(1, 9) * 10 + rand(0, 9)]; },    // 5,7 et 5,69
    () => { const e = rand(0, 12) * 1000, a = rand(1, 9); return [e + a * 10, e + a * 100]; },                                         // 0,08 et 0,8
    () => { const m = tirer(12, rand(1, 2)); return [m, m]; },                                                                        // 12,40 et 12,4
    () => { const e = rand(1, 9) * 1000, a = rand(1, 9) * 100; return [e + a - 1, e + a]; },                                           // 3,099 et 3,1
    () => { const e = rand(9, 99); return [(e + 1) * 1000 + rand(1, 9) * 10, e * 1000 + 999 - rand(0, 90)]; }                         // 101,01 et 99,999
  ])();
  const P2 = [
    () => { // trois comparaisons (fiche, exercice 4)
      const L = [0, 1, 2].map(() => (Math.random() < .5 ? paire() : paire().reverse()));
      return { consigne: 'Complète par <, > ou =.', html: L.map(([a, b], i) => `<span class="vet-nb">${a === b ? ecr(a, a % 100 ? 3 : 2) : ecr(a)} {${i}} ${ecr(b)}</span>`).join(' &emsp; '), trous: L.map(([a, b]) => signe(a, b)), etiquettes: ['<', '>', '='],
        pourquoi: `${L.map(([a, b]) => `${ecr(a, 3)} ${a < b ? '&lt;' : a > b ? '&gt;' : '='} ${ecr(b, 3)}`).join(' ; ')}.`, taille: 2 };
    },
    () => { // fraction décimale et nombre à virgule
      const k = rand(1, 9), [a, b, ta, tb] = pick([[k * 100, k * 10, f(k, 10), ecr(k * 10)], [k * 10, k * 100, f(k, 100), ecr(k * 100)], [k * 1100, k * 1100, f(k * 11, 10), ecr(k * 1100)], [k * 10, k * 10, f(k, 100), ecr(k * 10)]]);
      return { consigne: 'Complète par <, > ou =.', html: `${ta} {0} ${tb}`, trous: [signe(a, b)], etiquettes: ['<', '>', '='], pourquoi: `${ta} = ${ecr(a)}.`, taille: 2 };
    },
    () => { // le moins cher (leçon : le plein d'essence)
      const e = rand(1, 4) * 1000, a = rand(3, 9), x = e + a * 100, y = e + (a - 1) * 100 + rand(51, 99), L = shuffle([['Miaou', x], ['Ouaf', y]]);
      return { consigne: 'Le sac de croquettes le moins cher.', html: `Le kilogramme de croquettes coûte ${ecr(L[0][1])} € chez ${L[0][0]} et ${ecr(L[1][1])} € chez ${L[1][0]}. Le moins cher est {0}.`, trous: [mot(['Ouaf', 'chez Ouaf'])], etiquettes: ['Miaou', 'Ouaf'],
        pourquoi: `${ecr(x)} = ${ecr(x, 3)}, et ${ecr(y)} &lt; ${ecr(x, 3)}. On ne compare pas « ${y % 1000} » et « ${a} » !`, taille: 7 };
    },
    () => ({ // la méthode
      consigne: 'Complète la méthode.', html: 'Pour comparer deux nombres décimaux, on compare d’abord les {0}. Si elles sont égales, on compare les chiffres des {1}, puis ceux des {2}.',
      trous: [mot(['parties entières', 'partie entière']), mot(['dixièmes', 'dixième']), mot(['centièmes', 'centième'])], etiquettes: shuffle(['parties entières', 'dixièmes', 'centièmes', 'dizaines']), pourquoi: 'On va de gauche à droite, du plus grand rang au plus petit.', taille: 14
    }),
    () => { // ranger (leçon, exercice : 3,3 ; 3,03 ; 3,303 ; 3,033 ; 3)
      const e = rand(1, 9) * 1000, k = rand(1, 9), L = shuffle([k * 100, k * 10, k * 101, k * 11, 0, k]).slice(0, 4).map(x => e + x), cr = Math.random() < .6, S = L.slice().sort((a, b) => (cr ? a - b : b - a));
      return { consigne: `Range dans l’ordre ${cr ? 'croissant' : 'décroissant'}.`, html: S.map((_, i) => `{${i}}`).join(cr ? ' &lt; ' : ' &gt; '), trous: S.map(m => num(m)), etiquettes: shuffle(S).map(m => ecr(m)),
        pourquoi: `Avec trois chiffres après la virgule : ${S.map(m => ecr(m, 3)).join(cr ? ' &lt; ' : ' &gt; ')}.`, taille: 6 };
    },
    () => { // vocabulaire
      const [t, r, w] = pick([
        ['Ranger du plus petit au plus grand, c’est ranger dans l’ordre {0}.', ['croissant'], ['croissant', 'décroissant']], ['Ranger du plus grand au plus petit, c’est ranger dans l’ordre {0}.', ['décroissant'], ['croissant', 'décroissant']],
        ['Trouver un nombre plus petit et un nombre plus grand que 7,38, c’est {0} 7,38.', ['encadrer'], ['encadrer', 'intercaler', 'ranger']], ['Trouver un nombre compris entre 2,4 et 2,5, c’est {0} un nombre entre 2,4 et 2,5.', ['intercaler'], ['encadrer', 'intercaler', 'ranger']]
      ]);
      return { consigne: 'Le bon mot.', html: t, trous: [mot(r)], etiquettes: w, pourquoi: 'Croissant : ça grandit. Encadrer : un avant, un après. Intercaler : en glisser un au milieu.', taille: 11 };
    },
    () => { // encadrer (fiche, exercice 6)
      const m = rand(1, 60) * 1000 + rand(101, 899), [t, p] = pick([['à l’unité', 1000], ['au dixième', 100], ['au centième', 10]]), i = Math.floor(m / p) * p;
      if (m === i) return P2[6]();
      return { consigne: `Encadre ${t}.`, html: `{0} &lt; ${ecr(m)} &lt; {1}`, trous: [num(i), num(i + p)], pourquoi: `${ecr(i)} &lt; ${ecr(m)} &lt; ${ecr(i + p)} : les deux bornes se suivent.`, taille: 6 };
    },
    () => { // intercaler
      const [a, d] = pick([() => [rand(1, 9) * 1000, 1000], () => [rand(1, 90) * 100, 100], () => [rand(1, 300) * 10, 10]])();
      return { consigne: 'Intercale un nombre, n’importe lequel qui convient.', html: `${ecr(a)} &lt; {0} &lt; ${ecr(a + d)}`, trous: [entre(a, a + d)], pourquoi: `Par exemple ${ecr(a + d / 2)}. Il y en a une infinité !`, taille: 7 };
    },
    () => { // la salle d'attente (d'après la bataille des prix, fiche, exercice 5)
      const noms = shuffle(['Biscuit', 'Moka', 'Noisette', 'Plume', 'Caramel']).slice(0, 4), e = rand(1, 4) * 1000, L = shuffle([500, 450, 99, 400, 50, 409]).slice(0, 4).map(x => e + x), min = noms[L.indexOf(Math.min(...L))], max = noms[L.indexOf(Math.max(...L))];
      return { consigne: 'La salle d’attente.', html: `<table class="vet-tab vet-patients"><tr>${noms.map(n => `<th>${n}</th>`).join('')}</tr><tr>${L.map(m => `<td>${ecr(m)} kg</td>`).join('')}</tr></table>Le plus léger est {0}. Le plus lourd est {1}.`,
        trous: [mot([min]), mot([max])], etiquettes: noms, pourquoi: `${L.slice().sort((a, b) => a - b).map(m => ecr(m, 3)).join(' &lt; ')}.`, taille: 8 };
    },
    () => { // le nombre mystère (fiche, exercice 7, avec des calculs simples)
      const e = rand(3, 8), d = rand(1, 4), mi = rand(1, 9), m = e * 1000 + d * 100 + 2 * d * 10 + mi;
      return { consigne: 'Le nombre mystère.', html: `Je suis entre ${e} et ${e + 1}. Mon chiffre des dixièmes est ${d}, mon chiffre des centièmes est son double et mon chiffre des millièmes est ${mi}. Qui suis-je ? {0}`, trous: [virg(m)], pourquoi: `Partie entière ${e}, puis ${d}, puis 2 × ${d} = ${2 * d}, puis ${mi} : ${ecr(m)}.`, taille: 7 };
    }
  ];

  /* ================= Partie III : droite graduée ================= */
  const L3 = 460;   // largeur des droites : les nombres restent lisibles sur un téléphone
  const P3 = [
    () => { // valeur d'une graduation, puis une abscisse (leçon)
      const n = pick([2, 4, 5, 10]), p = 1000 / n, e = rand(0, 8), i = rand(1, n - 1);
      return { consigne: 'Lis l’abscisse du point A.', html: `${droite({ debut: e * 1000, pas: p, n: n < 5 ? 2 * n : n, labels: n < 5 ? [0, n, 2 * n] : [0, n], largeur: L3, points: [{ i, nom: 'A' }] })}Une graduation vaut {0}, donc A({1}).`,
        trous: [num(p), num(e * 1000 + i * p, { [e * 1000 + i * 100]: 'Compte les intervalles : ici, une graduation ne vaut pas 0,1.' })], pourquoi: `Entre ${e} et ${e + 1}, il y a ${n} intervalles : 1 ÷ ${n} = ${ecr(p)}. Donc A(${ecr(e * 1000 + i * p)}).`, taille: 5 };
    },
    () => { // deux points, une unité sur deux (fiche, exercice 8)
      const n = pick([4, 5]), p = 1000 / n, L = [rand(1, n - 1), rand(n + 1, 2 * n - 1)];
      return { consigne: 'Lis les abscisses.', html: `${droite({ debut: 0, pas: p, n: 2 * n, labels: [0, n], largeur: L3, points: L.map((i, k) => ({ i, nom: 'BC'[k] })) })}B({0}) &emsp; C({1})`,
        trous: L.map(i => num(i * p)), pourquoi: `Une graduation vaut 1 ÷ ${n} = ${ecr(p)}. B : ${L[0]} × ${ecr(p)} = ${ecr(L[0] * p)} ; C : ${L[1]} × ${ecr(p)} = ${ecr(L[1] * p)}.`, taille: 5 };
    },
    () => { // le zoom (leçon et fiche, exercice 9)
      const d = rand(10, 79) * 100, i = rand(1, 9);
      return { consigne: 'Le zoom.', html: `${droite({ debut: d, pas: 10, n: 10, largeur: L3, points: [{ i, nom: 'E' }] })}Une graduation vaut {0}, donc E({1}).`,
        trous: [num(10), num(d + i * 10, { [d + i * 100]: 'L’écart entre les deux nombres écrits est 0,1, pas 1.' })], pourquoi: `Écart : 0,1. Il y a 10 intervalles : 0,1 ÷ 10 = 0,01. Donc E(${ecr(d + i * 10)}).`, taille: 6 };
    },
    () => { // au milieu d'un intervalle (leçon : C(2,3))
      const e = rand(0, 6), i = rand(0, 4), m = e * 1000 + i * 200 + 100;
      return { consigne: 'Entre deux graduations.', html: `${droite({ debut: e * 1000, pas: 200, n: 5, largeur: L3, points: [{ i: i + .5, nom: 'F' }] })}F est au milieu entre {0} et {1}, donc F({2}).`,
        trous: [num(m - 100), num(m + 100), num(m)], pourquoi: `Une graduation vaut 1 ÷ 5 = 0,2. Au milieu entre ${ecr(m - 100)} et ${ecr(m + 100)} : ${ecr(m)}.`, taille: 5 };
    },
    () => { // quel point ?
      const n = pick([4, 5, 10]), p = 1000 / n, e = rand(0, 7), I = shuffle(Array.from({ length: 2 * n - 1 }, (_, i) => i + 1).filter(i => i !== n)).slice(0, 3), k = rand(0, 2);
      return { consigne: 'Quel point ?', html: `${droite({ debut: e * 1000, pas: p, n: 2 * n, labels: [0, n, 2 * n], largeur: L3, points: I.map((i, j) => ({ i, nom: 'GHK'[j] })) })}Le point d’abscisse ${ecr(e * 1000 + I[k] * p)} est le point {0}.`,
        trous: [mot(['GHK'[k]])], etiquettes: ['G', 'H', 'K'], pourquoi: `Une graduation vaut ${ecr(p)} : on compte ${I[k]} graduation${I[k] > 1 ? 's' : ''} après ${e}.`, taille: 3 };
    },
    () => { // le thermomètre (leçon)
      const [pas, n, tous] = pick([[100, 20, 10], [200, 10, 5], [500, 8, 2]]), d = 37000, i = rand(1, n - 1);
      return { consigne: 'Le thermomètre de Biscuit.', html: `<div class="vet-cote">${thermo({ debut: d, pas, n, tous, i })}<div>Une graduation vaut {0} °C.<br>La température est {1} °C.</div></div>`,
        trous: [num(pas), num(d + i * pas)], pourquoi: `De 37 à 38, il y a ${tous} intervalles : 1 ÷ ${tous} = ${ecr(pas)}. On lit ${ecr(d + i * pas)} °C.`, taille: 5 };
    },
    () => { // vocabulaire
      const [t, r] = pick([['Sur une droite graduée, le point O d’abscisse 0 s’appelle l’{0}.', 'origine'], ['Le nombre qui repère un point sur une droite graduée est son {0}.', 'abscisse'], ['On note A(2,5) : le point A a pour {0} 2,5.', 'abscisse']]);
      return { consigne: 'Complète.', html: t, trous: [mot([r])], etiquettes: ['abscisse', 'origine', 'graduation'], pourquoi: 'Une origine, une unité, un sens : chaque point a alors une abscisse.', taille: 10 };
    },
    () => { // milieu (questions flash)
      const a = rand(11, 89) * 100;
      return { consigne: 'Au milieu.', html: `${droite({ debut: a, pas: 50, n: 2, labels: [0, 2], largeur: L3, points: [{ i: 1, nom: 'M' }] })}Le milieu entre ${ecr(a)} et ${ecr(a + 100)} a pour abscisse {0}.`, trous: [num(a + 50)], pourquoi: `${ecr(a, 2)} &lt; ${ecr(a + 50)} &lt; ${ecr(a + 100, 2)}.`, taille: 6 };
    }
  ];

  /* ================= Partie IV : se repérer dans le plan ================= */
  const INV = 'L’abscisse se lit sur l’axe horizontal et s’écrit toujours en premier.';
  /* Deux trous (abscisse ; ordonnée) à partir du trou numéro k */
  const T2 = (x, y) => [num(x * 1000, x === y ? {} : { [y * 1000]: INV }), num(y * 1000, x === y ? {} : { [x * 1000]: INV })];
  const deux = (xm, ym) => { let x, y; do { x = rand(1, xm); y = rand(1, ym); } while (x === y); return [x, y]; };
  const P4 = [
    () => { // coordonnées entières
      const [x, y] = deux(6, 4);
      return { consigne: 'Lis les coordonnées.', html: `${plan({ xmax: 7, ymax: 5, points: [{ x, y, nom: 'A' }] })}A({0} ; {1})`, trous: T2(x, y), pourquoi: `On descend sur l’axe des abscisses : ${x}. Puis on lit sur l’axe des ordonnées : ${y}. A${cpl(x, y)}.`, taille: 3 };
    },
    () => { // coordonnées décimales (fiche, exercice 12)
      const [x, y] = deux(6, 4), X = x + .5 * rand(0, 1), Y = X === x ? y + .5 : y;
      return { consigne: 'Lis les coordonnées.', html: `${plan({ xmax: 7, ymax: 5, points: [{ x: X, y: Y, nom: 'B', couleur: '#c2342b' }] })}B({0} ; {1})`, trous: T2(X, Y), pourquoi: `Au milieu entre deux graduations, on lit un demi : B${cpl(X, Y)}.`, taille: 4 };
    },
    () => { // point sur un axe (leçon)
      const k = rand(1, 5), h = Math.random() < .5, x = h ? k : 0, y = h ? 0 : Math.min(k, 4);
      return { consigne: 'Un point sur un axe.', html: `${plan({ xmax: 6, ymax: 4, points: [{ x, y, nom: 'C' }] })}C({0} ; {1})`, trous: T2(x, y), pourquoi: h ? `C est sur l’axe des abscisses : son ordonnée est 0. C${cpl(x, y)}.` : `C est sur l’axe des ordonnées : son abscisse est 0. C${cpl(x, y)}.`, taille: 3 };
    },
    () => { // quel point ? avec le point aux coordonnées inversées
      const [x, y] = deux(5, 5); let u, v; do { u = rand(1, 6); v = rand(1, 5); } while ((u === x && v === y) || (u === y && v === x));
      const P = shuffle([[x, y], [y, x], [u, v]]), k = P.findIndex(([a, b]) => a === x && b === y);
      return { consigne: 'Quel point ?', html: `${plan({ xmax: 7, ymax: 5, points: P.map(([a, b], i) => ({ x: a, y: b, nom: 'DEF'[i] })) })}Le point de coordonnées ${cpl(x, y)} est le point {0}.`, trous: [mot(['DEF'[k]], { ['DEF'[P.findIndex(([a, b]) => a === y && b === x)]]: INV })], etiquettes: ['D', 'E', 'F'], pourquoi: `On avance de ${x} sur l’axe des abscisses, puis on monte de ${y}.`, taille: 3 };
    },
    () => { // vocabulaire
      const [x, y] = deux(9, 9);
      return pick([
        { consigne: 'Complète.', html: 'L’axe horizontal est l’axe des {0}. L’axe vertical est l’axe des {1}.', trous: [mot(['abscisses', 'abscisse']), mot(['ordonnées', 'ordonnée'])], etiquettes: ['ordonnées', 'abscisses'], pourquoi: 'Abscisses : à l’horizontale. Ordonnées : à la verticale.', taille: 11 },
        { consigne: 'Complète.', html: `Pour M${cpl(x, y)}, l’abscisse est {0} et l’ordonnée est {1}.`, trous: T2(x, y), pourquoi: 'On donne toujours l’abscisse d’abord, puis l’ordonnée.', taille: 3 },
        { consigne: 'Complète.', html: 'Les coordonnées de l’origine O du repère sont ({0} ; {1}).', trous: [num(0), num(0)], pourquoi: 'L’origine est le point de départ des deux axes : O(0 ; 0).', taille: 3 },
        { consigne: 'Complète.', html: 'Un point de l’axe des ordonnées a pour {0} 0.', trous: [mot(['abscisse'])], etiquettes: ['abscisse', 'ordonnée'], pourquoi: 'Il ne s’écarte pas de l’axe vertical : son abscisse est 0.', taille: 10 }
      ]);
    },
    () => { // la carte au trésor (fiche, exercice 12)
      const x = rand(4, 6), y = rand(3, 5), a = rand(1, 3), c = rand(0, 2);
      return { consigne: 'L’os caché.', html: `${plan({ xmax: 7, ymax: 5, points: [{ x: a, y, nom: 'A', texte: '🌳' }, { x, y: c, nom: 'N', texte: '🏠' }] })}Biscuit a caché son os au point qui a la même abscisse que la niche N et la même ordonnée que l’arbre A. L’os est en ({0} ; {1}).`,
        trous: T2(x, y), pourquoi: `Abscisse de N : ${x}. Ordonnée de A : ${y}. L’os est en ${cpl(x, y)}.`, taille: 3 };
    },
    () => { // le carré manquant (fiche, exercice 13)
      const c = rand(2, 3), x = rand(1, 3), y = rand(1, 5 - c);
      return { consigne: 'Le carré manquant.', html: `${plan({ xmax: 7, ymax: 5, relier: [[x, y], [x + c, y], [x + c, y + c]], points: [{ x, y, nom: 'A', pos: 'g' }, { x: x + c, y, nom: 'B' }, { x: x + c, y: y + c, nom: 'C' }] })}ABCD est un carré : D({0} ; {1}).`,
        trous: T2(x, y + c), pourquoi: `D a la même abscisse que A et la même ordonnée que C : D${cpl(x, y + c)}.`, taille: 3 };
    },
    () => { // le centre du carré
      const c = pick([1, 3]) + (Math.random() < .3 ? 1 : 0), x = rand(1, 3), y = rand(1, 5 - c);
      return { consigne: 'Le centre du carré.', html: `${plan({ xmax: 7, ymax: 5, relier: [[x, y], [x + c, y], [x + c, y + c], [x, y + c], [x, y]], points: [{ x: x + c / 2, y: y + c / 2, nom: 'K', couleur: '#c2342b' }] })}Le centre K du carré a pour coordonnées ({0} ; {1}).`,
        trous: T2(x + c / 2, y + c / 2), pourquoi: `K est au milieu : son abscisse est entre ${x} et ${x + c}, son ordonnée entre ${y} et ${y + c}. K${cpl(x + c / 2, y + c / 2)}.`, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.gens = { P1, P2, P3, P4 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre (2,5 ou 2.5) ou un mot.';
})(window.MJ);
