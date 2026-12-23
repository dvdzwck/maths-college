/* Exercices (type A) du chapitre 1 de 6e « Les nombres entiers ».
   Un exercice par grande partie de la leçon de David (I. Chiffres et nombres, II. Lire et écrire, III. Décomposer,
   IV. Comparer et ranger), avec ses exemples et sa fiche d'exercices corrigée.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 1 000 = 1000 ; unités facultatives ; nombres en lettres avec ou sans traits d'union. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { mot, vraiFaux } = MJ.Dec;
  const { ecr, lettres, GROUPES, chiffre, nombreDe, des, morceaux, decomp, num, enLettres, signe, pourquoiCompare, distincts, paire } = MJ.Ent;
  const C = MJ.CONTENT['6e/ch01'];
  const s = (k, m) => `${ecr(k)} ${m}${k > 1 ? 's' : ''}`;   // « 3 centaines », « 1 centaine »

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };

  /* ================= Partie I : chiffres et nombres ================= */
  const P1 = [
    () => { // le bon chiffre (fiche, exercice 1)
      const n = distincts(9), R = [rand(0, 2), rand(3, 5), rand(6, 8)];
      return { consigne: 'Le bon chiffre.', html: `Dans ${ecr(n)} :<br>${R.map((r, i) => `chiffre ${des(r)} : {${i}}`).join('<br>')}`, trous: R.map(r => num(chiffre(n, r))),
        pourquoi: 'Repère d’abord la classe (unités, mille, millions), puis le rang dans la classe.', taille: 2 };
    },
    () => { // chiffre ou nombre (fiche, exercice 2)
      const l = rand(4, 6), n = distincts(l), r = rand(1, Math.min(3, l - 2)), a = chiffre(n, r), k = nombreDe(n, r), g = GROUPES[r];
      return { consigne: 'Chiffre ou nombre ?', html: `Dans ${ecr(n)}, le <strong>chiffre</strong> des ${g} est {0} et le <strong>nombre</strong> de ${g} est {1}.`,
        trous: [num(a, a === k ? {} : { [k]: 'Le chiffre, c’est un seul chiffre.' }), num(k, a === k ? {} : { [a]: `Ça, c’est le chiffre des ${g}. Combien y en a-t-il en tout ?` })],
        pourquoi: `Pour le nombre de ${g}, on lit tous les chiffres jusqu’au rang des ${g} : ${ecr(k)}.`, taille: 6 };
    },
    () => { // les sachets (leçon : le jardinier ; fiche : les œufs)
      const n = distincts(4), p = pick([10, 100]), k = Math.floor(n / p), [t, u] = pick([[`Talpa a déterré ${ecr(n)} pièces romaines. Elle les range en sacs de ${p} pièces. Elle remplit {0} sacs et il reste {1} pièces.`, 'sacs'], [`L’atelier a trié ${ecr(n)} morceaux de mosaïque, rangés en boîtes de ${p}. Il y a {0} boîtes pleines et il reste {1} morceaux.`, 'boîtes'], [`La caisse du musée contient ${ecr(n)} €. On peut les changer contre {0} billets de ${p} € et il reste {1} €.`, 'billets']]);
      return { consigne: 'Combien en tout ?', html: t, trous: [num(k, { [k % 10]: `C’est seulement le chiffre des ${p === 10 ? 'dizaines' : 'centaines'} : il y a bien plus de ${u} !` }), num(n % p)],
        pourquoi: `${ecr(n)} = ${ecr(k)} × ${p} + ${n % p} : le nombre de ${p === 10 ? 'dizaines' : 'centaines'} est ${ecr(k)}.`, taille: 5 };
    },
    () => ({ // vocabulaire
      consigne: 'Complète la définition.', html: 'Notre numération est {0} (on groupe par dix) et de {1} (la valeur d’un chiffre dépend de son rang).',
      trous: [mot(['décimale', 'décimal']), mot(['position'])], etiquettes: shuffle(['décimale', 'position', 'romaine']), pourquoi: 'Décimale : on groupe par dix. De position : la place compte.', taille: 10
    }),
    () => { // le cadenas
      const n = distincts(3), r = rand(0, 2), c = chiffre(n, r), N = ['unités', 'dizaines', 'centaines'];
      if (c < 2) return P1[4]();
      return { consigne: 'Le code du coffre.', html: `Le code du coffre est ${n}. Dans ce nombre, le chiffre ${c} vaut ${c} {0}.`, trous: [mot([N[r], N[r].slice(0, -1)])], etiquettes: N, pourquoi: `${n} = ${decomp(n)}.`, taille: 10 };
    },
    () => { // les classes
      const a = rand(11, 99), b = rand(101, 989), c = rand(11, 99), n = a * 1e6 + b * 1000 + c, [nom, v] = pick([['des millions', a], ['des mille', b]]);
      return { consigne: 'Les classes de trois chiffres.', html: `Dans ${ecr(n)}, on lit {0} dans la classe ${nom}.`, trous: [num(v)], pourquoi: `Les classes, de gauche à droite : ${a} millions, ${b} mille et ${c} unités.`, taille: 4 };
    },
    () => { // que vaut ce chiffre ? (activité : le poids de chaque chiffre)
      const n = distincts(5), r = rand(1, 4), c = chiffre(n, r);
      if (!c) return P1[6]();
      return { consigne: 'Le poids d’un chiffre.', html: `Dans ${ecr(n)}, le chiffre ${c} vaut {0}.`, trous: [num(c * 10 ** r, { [c]: 'Regarde son rang : il ne vaut pas seulement des unités.' })], pourquoi: `${c} est le chiffre ${des(r)} : il vaut ${c} × ${ecr(10 ** r)} = ${ecr(c * 10 ** r)}.`, taille: 7 };
    }
  ];

  /* ================= Partie II : lire et écrire les grands nombres ================= */
  const P2 = [
    () => pick([ // million et milliard
      { consigne: 'Million et milliard.', html: '1 million = {0} milliers', trous: [num(1000)], pourquoi: `${ecr(1000)} × ${ecr(1000)} = ${ecr(1e6)}.`, taille: 6 },
      { consigne: 'Million et milliard.', html: '1 milliard = {0} millions', trous: [num(1000)], pourquoi: `${ecr(1000)} millions font 1 milliard.`, taille: 6 },
      { consigne: 'Compte les zéros.', html: 'Après le 1, on écrit {0} zéros pour un million et {1} zéros pour un milliard.', trous: [num(6), num(9)], pourquoi: `${ecr(1e6)} et ${ecr(1e9)} : une classe de plus, donc 3 zéros de plus.`, taille: 2 }
    ]),
    () => { // en chiffres, jusqu'aux mille (fiche, exercice 4)
      const n = pick([32604, 90900, 80200, 40015, 7080, 12003, 60040, 200300, 5009, 300080]);
      return { consigne: 'Écris en chiffres.', html: `« ${lettres(n)} » : {0}`, trous: [num(n)], pourquoi: `Après « mille », il faut trois chiffres : ${ecr(n)}.`, taille: 8 };
    },
    () => { // en chiffres, millions et milliards
      const n = pick([8050000, 2300015, 2003000007, 7080000, 3000400000, 5000020, 1200000, 40000300, 6000380]);
      return { consigne: 'Écris en chiffres.', html: `« ${lettres(n)} » : {0}`, trous: [num(n)], pourquoi: `Trois chiffres par classe, même pour une classe vide (000) : ${ecr(n)}.`, taille: 13 };
    },
    () => { // l'Univers en grands nombres (fiche, exercice 7 ; activité)
      const [t, k, u, f] = pick([['La Terre compte environ', 8, 'milliards', 'd’habitants'], ['La France compte environ', 68, 'millions', 'd’habitants'], ['Le Soleil est à environ', 150, 'millions', 'de km de la Terre'], ['Le cœur bat environ', 3, 'milliards', 'de fois dans une vie']]), n = k * (u === 'millions' ? 1e6 : 1e9);
      return Math.random() < .5
        ? { consigne: 'De grands nombres plus faciles à lire.', html: `${t} ${ecr(n)} ${f} : c’est {0} {1}.`, trous: [num(k), mot([u, u.slice(0, -1)])], etiquettes: shuffle([String(k), String(k * 10), 'milliers', 'millions', 'milliards']), pourquoi: `${u === 'millions' ? 'Six zéros : des millions' : 'Neuf zéros : des milliards'}.`, taille: 9 }
        : { consigne: 'Écris le nombre en chiffres.', html: `${t} ${k} ${u} ${f} : {0}`, trous: [num(n)], pourquoi: `${k} suivi de ${u === 'millions' ? 'six' : 'neuf'} zéros : ${ecr(n)}.`, taille: 13 };
    },
    () => { // avec ou sans s ?
      const [t, r, L, w] = pick([
        ['80 : quatre-{0}', 'vingts', ['vingt', 'vingts'], '« Vingt » est multiplié par 4 et termine le nombre : il prend un s.'], ['84 : quatre-{0}-quatre', 'vingt', ['vingt', 'vingts'], '« Vingt » ne termine pas le nombre : pas de s.'],
        ['300 : trois-{0}', 'cents', ['cent', 'cents'], '« Cent » est multiplié par 3 et termine le nombre : il prend un s.'], ['520 : cinq-{0}-vingt', 'cent', ['cent', 'cents'], '« Cent » ne termine pas le nombre : pas de s.'],
        [`${ecr(4000)} : quatre-{0}`, 'mille', ['mille', 'milles'], '« Mille » est invariable.'], [`${ecr(2e6)} : deux {0}`, 'millions', ['million', 'millions'], '« Million » est un nom : il prend un s au pluriel.'],
        [`${ecr(80000)} : quatre-{0}-mille`, 'vingt', ['vingt', 'vingts'], '« Vingt » est suivi de « mille » : pas de s.']
      ]);
      return { consigne: 'Avec ou sans s ?', html: t, trous: [{ rep: r, check: x => ({ ok: x.trim().toLowerCase() === r, msg: '' }) }], etiquettes: L, pourquoi: w, taille: 8 };
    },
    () => { // en lettres (fiche, exercice 5, avec des nombres courts)
      const n = pick([71, 80, 92, 200, 480, 600, 3000, 280, 1015, 2100, 403]);
      return { consigne: 'Écris en lettres.', html: `${ecr(n)} : {0}`, trous: [enLettres(n)], pourquoi: `${ecr(n)} s’écrit « ${lettres(n)} ».`, taille: 24, aide: 'Tape le nombre en lettres. Les traits d’union sont conseillés, mais pas obligatoires ici.' };
    },
    () => { // le chèque (fiche, exercice 6)
      const [a, b] = pick([[250080, 250800], [40020, 40200], [3006000, 3600000], [70015, 7015], [100004, 104000]]), v = Math.random() < .5, x = v ? a : b;
      return { consigne: 'Le don au musée.', html: `Sur le chèque, on lit « ${lettres(a)} euros ». Le comptable écrit ${ecr(x)} €.<br>A-t-il raison ? {0}`, trous: [{ ...vraiFaux(v), rep: v ? 'oui' : 'non' }], etiquettes: ['oui', 'non'], pourquoi: v ? `Oui : c’est bien ${ecr(a)} €.` : `Non : ${ecr(b)} se lit « ${lettres(b)} ». Il fallait écrire ${ecr(a)} €.`, taille: 5 };
    }
  ];

  /* ================= Partie III : décomposer ================= */
  const P3 = [
    () => pick([ // unités de numération
      { consigne: 'Dix d’un rang font un du rang suivant.', html: '1 centaine = {0} dizaines = {1} unités', trous: [num(10), num(100)], pourquoi: '10 × 10 = 100.', taille: 5 },
      { consigne: 'Dix d’un rang font un du rang suivant.', html: '1 millier = {0} centaines = {1} unités', trous: [num(10), num(1000)], pourquoi: `10 × 100 = ${ecr(1000)}.`, taille: 5 },
      { consigne: 'Les boîtes d’allumettes.', html: 'Un paquet contient 10 allumettes, une boîte contient 10 paquets, un carton contient 10 boîtes.<br>Un carton contient {0} allumettes.', trous: [num(1000)], pourquoi: `10 × 10 × 10 = ${ecr(1000)}.`, taille: 6 }
    ]),
    () => { // compléter les chiffres (leçon : 29 306)
      const n = pick([rand(2, 9) * 10000 + rand(1, 9) * 1000 + rand(1, 9) * 100 + rand(1, 9), rand(2, 9) * 1000 + rand(1, 9) * 100 + rand(1, 9) * 10, rand(2, 9) * 10000 + rand(1, 9) * 10]), M = morceaux(n);
      return { consigne: 'Complète la décomposition.', html: `${ecr(n)} = ${M.map(([, p], i) => `<span class="mu-nb">{${i}} × ${ecr(p)}</span>`).join(' + ')}`, trous: M.map(([c]) => num(c)), pourquoi: `${ecr(n)} = ${decomp(n)}.`, taille: 2 };
    },
    () => { // compléter 1 000, 100, 10 (fiche, exercice 8)
      const n = pick([rand(2, 9) * 1000 + rand(1, 9) * 100, rand(2, 9) * 10000 + rand(1, 9) * 10, rand(2, 9) * 1000 + rand(1, 9) * 10]) , M = morceaux(n);
      return { consigne: 'Par combien multiplie-t-on ?', html: `${ecr(n)} = ${M.map(([c], i) => `<span class="mu-nb">${c} × {${i}}</span>`).join(' + ')}`, trous: M.map(([, p]) => num(p)), pourquoi: `${ecr(n)} = ${decomp(n)}.`, taille: 7 };
    },
    () => { // recomposer, avec un rang vide
      const a = rand(1, 9), b = rand(1, 9), c = rand(1, 9), [p, q, r] = pick([[100000, 1000, 10], [10000, 100, 1], [10000, 1000, 10], [1000, 100, 1]]), n = a * p + b * q + c * r;
      return { consigne: 'Recompose le nombre.', html: `${[[a, p], [b, q], [c, r]].map(([x, y]) => `<span class="mu-nb">${x} × ${ecr(y)}</span>`).join(' + ')} = {0}`, trous: [num(n, { [Number(`${a}${b}${c}`)]: 'Il y a des rangs vides : écris un 0 à ces places.' })], pourquoi: `On écrit 0 dans chaque rang vide : ${ecr(n)}.`, taille: 8 };
    },
    () => { // 35 centaines 7 unités
      const k = rand(12, 98), u = rand(1, 9);
      return { consigne: 'Décompose autrement.', html: `${ecr(k * 100 + u)} = {0} centaines {1} unités`, trous: [num(k, { [k % 10]: 'C’est le chiffre des centaines. Combien y a-t-il de centaines en tout ?' }), num(u)], pourquoi: `${ecr(k * 100 + u)} = ${k} × 100 + ${u}.`, taille: 4 };
    },
    () => { // des unités mélangées (leçon : 4 milliers 12 centaines ; fiche, exercice 9)
      const a = rand(2, 8), b = rand(11, 19), [m1, p1, m2, p2] = pick([['millier', 1000, 'centaine', 100], ['centaine', 100, 'dizaine', 10], ['dizaine', 10, 'unité', 1]]), n = a * p1 + b * p2;
      return { consigne: 'Des unités mélangées.', html: `${s(a, m1)} ${s(b, m2)} = {0}`, trous: [num(n, { [Number(`${a}${b}`) * p2]: `${b} ${m2}s, c’est déjà 1 ${m1} et ${b - 10} ${m2}${b > 11 ? 's' : ''}.` })], pourquoi: `${ecr(a * p1)} + ${ecr(b * p2)} = ${ecr(n)}.`, taille: 7 };
    },
    () => { // combien d'unités ?
      const k = rand(11, 89), [m, p] = pick([['dizaines', 10], ['centaines', 100], ['milliers', 1000]]);
      return { consigne: 'Écris en chiffres.', html: `${k} ${m} = {0}`, trous: [num(k * p)], pourquoi: `${k} × ${ecr(p)} = ${ecr(k * p)}.`, taille: 7 };
    }
  ];

  /* ================= Partie IV : comparer et ranger ================= */
  const P4 = [
    () => { // trois comparaisons (fiche, exercice 10)
      const L = [paire(), paire(), paire()];
      return { consigne: 'Complète par < ou >.', html: L.map(([a, b], i) => `<span class="mu-nb">${ecr(a)} {${i}} ${ecr(b)}</span>`).join('<br>'), trous: L.map(([a, b]) => signe(a, b)), etiquettes: ['<', '>'], pourquoi: L.map(([a, b]) => pourquoiCompare(a, b)).join('<br>'), taille: 2 };
    },
    () => ({ // la méthode
      consigne: 'Complète la méthode.', html: 'Le nombre qui a le plus de {0} est le plus grand. S’ils en ont autant, on compare les chiffres un par un, en partant de la {1}.',
      trous: [mot(['chiffres', 'chiffre']), mot(['gauche'])], etiquettes: shuffle(['chiffres', 'zéros', 'gauche', 'droite']), pourquoi: 'On commence par le plus grand rang, à gauche.', taille: 9
    }),
    () => { // ranger (leçon : les stades)
      const m = rand(2, 9), a = rand(1, 4), b = rand(5, 9), L = shuffle([a * 100 + b * 10, b * 100 + a * 10, a * 10 + b, b * 10 + a, a * 100 + b]).slice(0, 4).map(x => m * 1000 + x), cr = Math.random() < .5, S = L.slice().sort((x, y) => (cr ? x - y : y - x));
      return { consigne: `Range dans l’ordre ${cr ? 'croissant' : 'décroissant'}.`, html: S.map((_, i) => `{${i}}`).join(cr ? ' &lt; ' : ' &gt; '), trous: S.map(x => num(x)), etiquettes: shuffle(S).map(ecr), pourquoi: `${S.map(ecr).join(cr ? ' &lt; ' : ' &gt; ')}.`, taille: 6 };
    },
    () => { // vocabulaire
      const [t, r, L] = pick([['Du plus petit au plus grand, c’est l’ordre {0}.', 'croissant', ['croissant', 'décroissant']], ['Du plus grand au plus petit, c’est l’ordre {0}.', 'décroissant', ['croissant', 'décroissant']], ['Le signe &lt; se lit « est {0} à ».', 'inférieur', ['inférieur', 'supérieur']], ['Le signe &gt; se lit « est {0} à ».', 'supérieur', ['inférieur', 'supérieur']]]);
      return { consigne: 'Le bon mot.', html: t, trous: [mot([r])], etiquettes: L, pourquoi: 'Croissant : ça grandit. Inférieur : plus petit. Supérieur : plus grand.', taille: 11 };
    },
    () => { // sommets, fleuves (leçon ; fiche, exercice 11)
      const [q, u, L] = pick([['Le sommet le plus haut est {0}. Le moins haut est {1}.', 'm', [['Mont Blanc', 4806], ['Everest', 8849], ['Kilimandjaro', 5895], ['Puy de Dôme', 1465]]], ['Le fleuve le plus long est {0}. Le plus court est {1}.', 'km', [['Amazone', 6400], ['Nil', 6650], ['Yangtsé', 6300], ['Mississippi', 3770]]]]), T = shuffle(L), S = L.slice().sort((a, b) => b[1] - a[1]);
      return { consigne: u === 'm' ? 'Le plus haut sommet.' : 'Les plus longs fleuves.', html: `<table class="mu-tab"><tr>${T.map(x => `<th>${x[0]}</th>`).join('')}</tr><tr>${T.map(x => `<td>${ecr(x[1])} ${u}</td>`).join('')}</tr></table>${q}`, trous: [mot([S[0][0]]), mot([S[3][0]])], etiquettes: T.map(x => x[0]), pourquoi: `${S.map(x => ecr(x[1])).join(' &gt; ')}.`, taille: 12 };
    },
    () => { // le nombre juste avant, juste après
      const p = pick([rand(1, 9) * 1000, 10 ** rand(4, 6), rand(11, 99) * 100]), ap = Math.random() < .5;
      return { consigne: 'Le voisin.', html: ap ? `Le nombre entier juste après ${ecr(p - 1)} est {0}.` : `Le nombre entier juste avant ${ecr(p)} est {0}.`, trous: [num(ap ? p : p - 1)], pourquoi: `${ecr(p - 1)} + 1 = ${ecr(p)}.`, taille: 8 };
    },
    () => { // le plus grand nombre avec ces chiffres
      const L = shuffle([0, ...shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2)]), max = Math.random() < .5, S = L.slice().sort((a, b) => b - a), n = max ? Number(S.join('')) : S[1] * 100 + S[0];
      return { consigne: 'Les étiquettes de chiffres.', html: `Avec les chiffres ${L[0]}, ${L[1]} et ${L[2]}, chacun utilisé une seule fois, le plus ${max ? 'grand' : 'petit'} nombre à trois chiffres est {0}.`, trous: [num(n, max ? {} : { [S[1] * 10 + S[0]]: 'Un nombre à trois chiffres ne commence pas par 0.' })], pourquoi: max ? `On met le plus grand chiffre à gauche : ${n}.` : `Le nombre ne peut pas commencer par 0 : ${n}.`, taille: 4 };
    },
    () => { // le nombre mystère (fiche, exercice 12, en plus simple)
      const m = rand(11, 98), c = rand(1, 4), n = m * 1000 + c * 100 + 2 * c * 10;
      return { consigne: 'Le nombre mystère.', html: `Mon nombre de milliers est ${m}. Mon chiffre des centaines est ${c}, mon chiffre des dizaines est son double et mon chiffre des unités est 0. Qui suis-je ? {0}`, trous: [num(n)], pourquoi: `${m} milliers, puis ${c}, puis 2 × ${c} = ${2 * c}, puis 0 : ${ecr(n)}.`, taille: 7 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.gens = { P1, P2, P3, P4 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre en chiffres (1\u00a0000 ou 1000) ou un mot.';
})(window.MJ);
