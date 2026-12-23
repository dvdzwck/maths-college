/* Exercices (type A) du chapitre 4 de 5e « Traiter des données statistiques ».
   Un exercice par grande partie de la leçon de David (I. Organiser, II. Représenter, III. Moyenne),
   avec ses exemples, sa fiche d'exercices corrigée et ses questions flash.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 0,4 = 2/5 = 4/10 = 40 % (sauf quand une écriture est demandée),
   90 = 90° ; unités facultatives ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { mot, vraiFaux, fr, pc, somme, moyenne } = MJ.Stat;
  const { ANIM, pl, nbA, animaux, mini, nb, pct, freq, angle, tab, barres, camembert, courbe, journee, distinctes, serieDe, calcul } = MJ.Safari;
  const C = MJ.CONTENT['5e/ch04'];
  const T = n => `{${n}}`;
  
  const nomMot = a => mot([ANIM[a][0], ANIM[a][1], 'les ' + ANIM[a][1], 'le ' + ANIM[a][0], 'la ' + ANIM[a][0]]);

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };

  /* ================= Partie I : organiser des données ================= */
  const P1 = [
    () => { // compter pour remplir un tableau d'effectifs
      const A = animaux(3), e = distinctes(12, 3), L = shuffle(A.flatMap((a, i) => Array(e[i]).fill(a)));
      return { consigne: 'Suri a photographié ces animaux. Complète le tableau des effectifs.', html: `<div class="sf-rang">${L.map(a => mini(a)).join('')}</div>${tab([['Animal', ...A.map(a => ANIM[a][0]), 'Total'], ['Effectif', T(0), T(1), T(2), T(3)]])}`,
        trous: [...e, 12].map(x => nb(x)), pourquoi: `L’effectif d’un animal est le nombre de fois où il apparaît : ${e.join(' + ')} = 12.`, taille: 3 };
    },
    () => pick([ // vocabulaire
      { consigne: 'Complète les définitions.', html: 'L’{0} d’une valeur est le nombre de fois où elle apparaît. La {1} est l’effectif de la valeur divisé par l’effectif total.', trous: [mot(['effectif']), mot(['fréquence'])], etiquettes: ['effectif', 'fréquence', 'moyenne'], pourquoi: 'Effectif : un nombre d’animaux, d’élèves… Fréquence : effectif ÷ effectif total.', taille: 10 },
      { consigne: 'Suri demande à chaque élève de la classe son animal préféré.', html: 'Les élèves de la classe forment la {0}. L’animal préféré est le {1} étudié.', trous: [mot(['population']), mot(['caractère'])], etiquettes: ['population', 'caractère', 'effectif'], pourquoi: 'Population : l’ensemble étudié. Caractère : ce que l’on étudie.', taille: 11 },
      { consigne: 'Suri note l’âge de chaque éléphant de la réserve.', html: 'La population est l’ensemble des {0}. Le caractère étudié est l’{1}.', trous: [mot(['éléphants', 'éléphants de la réserve', 'éléphant']), mot(['âge'])], etiquettes: ['éléphants', 'âge', 'photos'], pourquoi: 'Population : l’ensemble étudié. Caractère : ce que l’on étudie.', taille: 11 }
    ]),
    () => { // une situation, trois écritures
      const [k, N] = pick([[3, 4], [7, 20], [12, 30], [1, 4], [9, 20], [6, 25], [3, 10], [11, 50], [8, 20], [2, 5], [15, 20], [13, 25]]);
      return { consigne: 'Écris la fréquence de trois façons.', html: `Sur ${N} animaux, il y a ${nbA(k, pick(['zebre', 'lion', 'hippo', 'elephant']))}.<br>fraction : {0}<br>décimal : {1}<br>pourcentage : {2} %`,
        trous: [freq(k, N, { forme: 'fraction' }), freq(k, N, { forme: 'decimal' }), pct(100 * k / N)], pourquoi: `${frac(k, N)} = ${fr(k / N)} = ${pc(100 * k / N)}.`, taille: 5 };
    },
    () => { // tableau de fréquences
      const [N, u] = pick([[20, 5], [10, 10], [25, 4], [50, 2]]), A = animaux(3), e = distinctes(N, 3), i = rand(0, 2);
      return { consigne: 'Complète le tableau des fréquences.', html: tab([['Animal', ...A.map(a => ANIM[a][0]), 'Total'], ['Effectif', ...e, N], ['Fréquence (%)', ...e.map((x, j) => (j === i ? T(0) : pc(x * u))), T(1)]]),
        trous: [pct(e[i] * u, { [e[i]]: 'Ça, c’est l’effectif. Divise-le par l’effectif total.' }), pct(100, { [N]: 'Ça, c’est l’effectif total : on demande la somme des fréquences.' })],
        pourquoi: `${e[i]} ÷ ${N} = ${pc(e[i] * u)}, et la somme des fréquences vaut toujours 100 %.`, taille: 4 };
    },
    () => { // fréquence manquante
      const A = animaux(3), p = distinctes(100, 3, 10);
      return { consigne: 'Trouve la fréquence qui manque.', html: `${tab([['Animal', ...A.map(a => ANIM[a][0])], ['Fréquence', pc(p[0]), pc(p[1]), '?']])}Fréquence des ${pl(A[2])} : {0} %`,
        trous: [pct(p[2])], pourquoi: `La somme des fréquences vaut 100 % : 100 − ${p[0]} − ${p[1]} = ${p[2]}.`, taille: 4 };
    },
    () => { // effectif à partir d'une fréquence
      const [p, N] = pick([[40, 50], [10, 300], [50, 84], [25, 40], [20, 60], [30, 20], [10, 70], [75, 20], [50, 26], [1, 600]]), k = p * N / 100, a = pick(animaux(1));
      return { consigne: 'De la fréquence à l’effectif.', html: `Dans une réserve de ${N} animaux, ${pc(p)} sont des ${pl(a)}. Il y a {0} ${pl(a)}.`,
        trous: [nb(k, { [p]: `${pc(p)}, ce n’est pas ${p} animaux : c’est une part des ${N} animaux.` })], pourquoi: `${fr(p / 100)} × ${N} = ${k}.`, taille: 4 };
    },
    () => { // conversions (questions flash)
      const [a, d] = pick([[3, 4], [1, 4], [1, 2], [1, 5], [3, 5], [7, 10]]), p = pick([30, 60, 5, 45, 80, 12, 9]);
      return { consigne: 'Change d’écriture.', html: `${fr(p / 100)} = {0} %<br>${frac(a, d)} en décimal : {1}`, trous: [pct(p), freq(a, d, { forme: 'decimal' })], pourquoi: `${fr(p / 100)} = ${frac(p, 100)} = ${pc(p)} et ${a} ÷ ${d} = ${fr(a / d)}.`, taille: 5 };
    },
    () => { // effectif total puis fréquence
      const A = animaux(4), N = pick([10, 20]), e = distinctes(N, 4), i = rand(0, 3);
      return { consigne: 'Calcule d’abord l’effectif total.', html: `${tab([['Animal', ...A.map(a => ANIM[a][0])], ['Effectif', ...e]])}Effectif total : {0}<br>Fréquence des ${pl(A[i])} : {1}`,
        trous: [nb(N), freq(e[i], N)], pourquoi: `${e.join(' + ')} = ${N}, puis ${frac(e[i], N)} = ${fr(e[i] / N)} = ${pc(100 * e[i] / N)}.`, taille: 5 };
    },
    () => { // vrai ou faux
      const [t, v, why] = pick([
        ['Une fréquence peut être égale à 1,5.', false, 'Une fréquence est toujours comprise entre 0 et 1 (entre 0 % et 100 %).'],
        ['La somme de toutes les fréquences vaut 1.', true, 'Elle vaut toujours 1, c’est-à-dire 100 %.'],
        ['Si 5 animaux sur 20 sont des lions, la fréquence des lions est 5.', false, '5 est l’effectif. La fréquence est 5 ÷ 20 = 0,25 = 25 %.'],
        ['Une fréquence de 0,5 veut dire « la moitié ».', true, '0,5 = 50 % = la moitié.'],
        ['0,07 et 70 % sont la même fréquence.', false, '0,07 = 7 % ; 70 % = 0,7.'],
        [`${frac(3, 10)} et 30 % sont la même fréquence.`, true, '3 ÷ 10 = 0,3 = 30 %.']]);
      return { consigne: 'Vrai ou faux ?', html: `${t} {0}`, trous: [vraiFaux(v)], etiquettes: ['vrai', 'faux'], pourquoi: `${v ? 'Vrai' : 'Faux'}. ${why}`, taille: 6 };
    },
    () => { // l'élection (fiche, exercice 3)
      const A = animaux(3), [N, k, reste] = pick([[24, 12, [9, 3]], [20, 11, [5, 4]], [40, 20, [12, 8]], [10, 6, [3, 1]], [50, 25, [15, 10]]]), elu = k > N / 2;
      return { consigne: 'L’élection du chef de la savane.', html: `${tab([['Candidat', ...A.map(a => ANIM[a][0]), 'Total'], ['Voix', k, ...reste, N]])}Fréquence des voix pour « ${ANIM[A[0]][0]} » : {0} %<br>Il faut <strong>plus</strong> de la moitié des voix pour être élu. Est-ce le cas ? {1}`,
        trous: [pct(100 * k / N), mot(elu ? ['oui', 'vrai'] : ['non', 'faux'])], pourquoi: `${k} ÷ ${N} = ${pc(100 * k / N)}. ${elu ? 'C’est plus de la moitié : élection au premier tour !' : 'C’est exactement la moitié, pas plus : il faut un second tour.'}`, taille: 4 };
    }
  ];

  /* ================= Partie II : représenter des données ================= */
  const diag = () => {
    const pas = pick([2, 5, 10]), A = animaux(4), v = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4).map(x => x * pas);
    return { A, v, pas, svg: barres({ labels: A.map(a => ANIM[a][0]), vals: v, pas, max: 6 * pas, axe: 'nombre d’animaux', titre: 'animaux photographiés', larg: 104 }) };
  };
  const P2 = [
    () => { // lire un diagramme en barres
      const D = diag(), i = rand(0, 3), m = D.v.indexOf(Math.max(...D.v));
      return { consigne: 'Lis le diagramme en barres.', html: `${D.svg}Nombre de ${pl(D.A[i])} : {0}<br>Animal le plus photographié : {1}`,
        trous: [nb(D.v[i]), nomMot(D.A[m])], pourquoi: `La barre « ${ANIM[D.A[i]][0]} » monte jusqu’à ${D.v[i]}. La plus haute est « ${ANIM[D.A[m]][0]} ».`, taille: 9 };
    },
    () => { // total et comparaison
      const D = diag(), S = somme(D.v), [i, j] = shuffle([0, 1, 2, 3]).sort((a, b) => D.v[b] - D.v[a]).filter((_, k) => k % 3 === 0);
      return { consigne: 'Lis le diagramme en barres.', html: `${D.svg}Effectif total : {0}<br>Il y a {1} ${pl(D.A[i])} de plus que de ${pl(D.A[j])}.`,
        trous: [nb(S), nb(D.v[i] - D.v[j])], pourquoi: `${D.v.join(' + ')} = ${S} et ${D.v[i]} − ${D.v[j]} = ${D.v[i] - D.v[j]}.`, taille: 4 };
    },
    () => { // échelle : hauteur proportionnelle
      const u = pick([2, 5, 10]), h = rand(2, 5), k = rand(6, 9);
      return { consigne: 'La hauteur est proportionnelle à l’effectif.', html: `Dans un diagramme en barres, 1 cm représente ${u} animaux.<br>Pour ${u * h} animaux, la barre mesure {0} cm.<br>Une barre de ${k} cm représente {1} animaux.`,
        trous: [nb(h), nb(k * u)], pourquoi: `${u * h} ÷ ${u} = ${h} et ${k} × ${u} = ${k * u}.`, taille: 4 };
    },
    () => { // angle d'un animal, puis d'un secteur
      const [N, u] = pick([[36, 10], [12, 30], [30, 12], [18, 20], [20, 18]]), k = pick([2, 3, 4, 5].filter(x => x * u !== N)), a = pick(animaux(1));
      return { consigne: 'Prépare le diagramme circulaire.', html: `${N} animaux ↔ 360°, donc 1 animal ↔ {0}°.<br>Secteur des ${k} ${pl(a)} : {1}°`,
        trous: [angle(u), angle(k * u, { [k * 10]: `Multiplie ${k} par l’angle d’un seul animal.` })], pourquoi: `360 ÷ ${N} = ${u}°, puis ${k} × ${u} = ${k * u}°.`, taille: 4 };
    },
    () => { // tableau des angles
      const [N, u] = pick([[36, 10], [12, 30], [18, 20]]), A = animaux(3), e = distinctes(N, 3, N / 6 > 3 ? 3 : 1), L = [0, 1, 2], i = pick(L);
      return { consigne: 'Complète le tableau des angles.', html: tab([['Animal', ...A.map(a => ANIM[a][0]), 'Total'], ['Effectif', ...e, N], ['Angle', ...e.map((x, j) => (j === i ? T(0) : `${x * u}°`)), T(1)]]),
        trous: [angle(e[i] * u), angle(360, { 100: 'Les angles se mesurent en degrés : combien pour un tour complet ?', 180: 'Le disque entier, c’est un tour complet.' })], pourquoi: `1 animal ↔ 360 ÷ ${N} = ${u}°, donc ${e[i]} × ${u} = ${e[i] * u}°. Le disque entier mesure 360°.`, taille: 4 };
    },
    () => { // pourcentage → angle
      const [t, p] = pick([['50 %', 50], ['25 %', 25], ['75 %', 75], ['10 %', 10], ['20 %', 20], ['La moitié', 50], ['Un quart', 25]]);
      return { consigne: 'Angle = fréquence × 360°.', html: `${t} du total : l’angle du secteur est {0}°.`, trous: [angle(p * 3.6, { [p]: 'Attention, 100 % correspond à 360°, pas à 100°.' })], pourquoi: `${fr(p / 100)} × 360 = ${fr(p * 3.6)}°.`, taille: 4 };
    },
    () => { // lire un diagramme circulaire
      const [N, V] = pick([[40, [20, 10, 10]], [12, [6, 3, 3]], [60, [30, 15, 15]], [20, [10, 5, 5]]]), A = animaux(3);
      return { consigne: `Ce diagramme représente ${N} animaux.`, html: `${camembert(A.map((a, i) => ({ nom: ANIM[a][0], val: V[i] })))}Fréquence des ${pl(A[0])} : {0} %<br>Le secteur « ${ANIM[A[1]][0]} » est un quart du disque : cela fait {1} animaux.`,
        trous: [pct(50), nb(V[1])], pourquoi: `Un demi-disque, c’est la moitié : 50 %. Et ${N} ÷ 4 = ${V[1]}.`, taille: 4 };
    },
    () => { // choisir sa représentation
      const L = { barres: ['Comparer le nombre de lions de 4 réserves', 'Comparer les médailles de cinq pays'], circ: ['Montrer la répartition du budget d’une famille', 'Montrer la part de chaque espèce dans le troupeau'], cart: ['Montrer le poids d’un bébé girafe chaque mois', 'Montrer l’évolution d’une température', 'Montrer l’évolution du nombre d’habitants d’une ville'] };
      const [x, y] = shuffle(Object.keys(L)), N = { barres: mot(['barres', 'en barres', 'diagramme en barres']), circ: mot(['circulaire', 'diagramme circulaire']), cart: mot(['cartésien', 'graphique cartésien']) };
      return { consigne: 'Quelle représentation choisir ?', html: `${pick(L[x])} : {0}<br>${pick(L[y])} : {1}`, trous: [N[x], N[y]], etiquettes: ['barres', 'circulaire', 'cartésien'], pourquoi: 'Comparer : barres. Part d’un tout : circulaire. Évolution : cartésien.', taille: 11 };
    },
    () => { // lire un graphique cartésien
      const J = journee(), i = rand(1, 6), m = J.ys.indexOf(Math.max(...J.ys));
      return { consigne: 'Lis le graphique cartésien.', html: `${courbe(J)}Température à ${J.xs[i]} h : {0} °C<br>Le maximum est atteint à {1} h.`,
        trous: [nb(J.ys[i]), nb(J.xs[m], { [J.ys[m]]: 'Ça, c’est la température maximale. On demande l’heure.' })], pourquoi: `À ${J.xs[i]} h, le point est à la hauteur ${J.ys[i]}. Le point le plus haut (${J.ys[m]} °C) est à ${J.xs[m]} h.`, taille: 4 };
    },
    () => { // variations
      const J = journee(), m = J.ys.indexOf(Math.max(...J.ys));
      return { consigne: 'Décris l’évolution.', html: `${courbe(J)}Entre ${J.xs[0]} h et ${J.xs[m]} h, la température {0}. Ensuite, elle {1}.`, trous: [mot(['augmente', 'monte']), mot(['diminue', 'descend', 'baisse'])], etiquettes: ['augmente', 'diminue'],
        pourquoi: `La courbe monte jusqu’à ${J.xs[m]} h, puis elle descend.`, taille: 10 };
    }
  ];

  /* ================= Partie III : calculer une moyenne ================= */
  const P3 = [
    () => { // moyenne de deux ou trois valeurs (questions flash)
      const n = pick([2, 3]), m = rand(5, 14), s = serieDe(n, m, 2, 20);
      return { consigne: 'Calcule la moyenne.', html: `Moyenne de ${s.join(' ; ')} : {0}`, trous: [nb(m, { [somme(s)]: 'Ça, c’est la somme. Il reste à diviser !' })], pourquoi: `${calcul(s)}.`, taille: 5 };
    },
    () => { // en contexte
      const [t, u] = pick([['Nombre de photos prises par Suri chaque jour', 'photos par jour'], ['Points marqués par Ayoub à ses matchs', 'points par match'], ['Nombre de lions vus à chaque sortie', 'lions par sortie'], ['Températures relevées (en °C)', '°C']]), n = pick([4, 5]), s = serieDe(n, rand(6, 11), 3, 16);
      return { consigne: 'Somme, puis quotient.', html: `${t} : ${s.join(' ; ')}<br>Somme : {0}<br>Moyenne : {1} ${u}`, trous: [nb(somme(s)), nb(moyenne(s))], pourquoi: `${calcul(s)}.`, taille: 5 };
    },
    () => { // moyenne non entière
      const [s, m] = pick([[[4, 5], 4.5], [[10, 13], 11.5], [[2, 3, 4, 5], 3.5], [[1, 2, 2, 5], 2.5], [[7, 8], 7.5], [[0, 1, 2, 3], 1.5], [[6, 9], 7.5]]), L = shuffle(s);
      return { consigne: 'Une moyenne n’est pas toujours un nombre entier.', html: `Moyenne de ${L.join(' ; ')} : {0}`, trous: [nb(m)], pourquoi: `${calcul(L)}.`, taille: 5 };
    },
    () => { // de la moyenne à la somme
      const n = pick([4, 5, 10]), m = rand(8, 15);
      return { consigne: 'Retrouve la somme.', html: `La moyenne de ${n} notes est ${m}. La somme des notes est {0}.`, trous: [nb(m * n)], pourquoi: `Somme = moyenne × effectif = ${m} × ${n} = ${m * n}.`, taille: 5 };
    },
    () => { // avec un tableau d'effectifs
      const v = [0, 1, 2, 3], e = distinctes(10, 4);
      const S = somme(v.map((x, i) => x * e[i])), m = S / 10;
      return { consigne: 'Moyenne avec un tableau.', html: `${tab([['Lionceaux par portée', ...v, 'Total'], ['Nombre de portées', ...e, 10]])}Nombre total de lionceaux : {0}<br>Moyenne : {1} lionceaux par portée`,
        trous: [nb(S, S === 6 ? {} : { 6: 'Multiplie chaque valeur par son effectif.' }), nb(m)], pourquoi: `${v.map((x, i) => `${x} × ${e[i]}`).join(' + ')} = ${S}, puis ${S} ÷ 10 = ${fr(m)}.`, taille: 5 };
    },
    () => { // valeur manquante
      const m = rand(6, 14), s = serieDe(3, m, 3, 20), x = s[2];
      return { consigne: 'Trouve la valeur cachée.', html: `La moyenne de ${s[0]} ; ${s[1]} et {0} est ${m}.`, trous: [nb(x)], pourquoi: `Il faut une somme de 3 × ${m} = ${3 * m}. Il manque ${3 * m} − ${s[0]} − ${s[1]} = ${x}.`, taille: 4 };
    },
    () => { // la note manquante (fiche, exercice 10)
      let s, m, x; do { m = rand(11, 15); s = Array.from({ length: 3 }, () => rand(8, 17)); x = 4 * m - somme(s); } while (x < 10 || x > 20);
      return { consigne: 'La note qui manque.', html: `Léna a eu ${s.join(' ; ')}. Pour avoir ${m} de moyenne sur 4 contrôles, il faut une somme de {0}, donc une note de {1} au quatrième.`,
        trous: [nb(4 * m), MJ.Stat.num(x, {}, { note: true })], pourquoi: `4 × ${m} = ${4 * m} et ${4 * m} − ${somme(s)} = ${x}.`, taille: 4 };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Moyenne = {0} des valeurs ÷ {1} de valeurs', trous: [mot(['somme']), mot(['nombre'])], etiquettes: ['somme', 'nombre', 'produit'], pourquoi: 'On additionne toutes les valeurs, puis on divise par le nombre de valeurs.', taille: 9
    }),
    () => { // égaliser
      const n = pick([3, 4]), m = rand(4, 8), s = serieDe(n, m, 1, 12);
      return { consigne: 'La moyenne « égalise » les valeurs.', html: `${n} éléphants ont ${s.slice(0, -1).join(', ')} et ${s[n - 1]} pastèques. Ils les partagent pour en avoir tous autant : chacun en reçoit {0}.`, trous: [nb(m)], pourquoi: `C’est la moyenne : ${calcul(s)}.`, taille: 4 };
    },
    () => { // vrai ou faux
      const [t, v, why] = pick([
        ['La moyenne est toujours une des valeurs de la série.', false, 'La moyenne de 4 et 5 est 4,5, qui n’est pas dans la série.'],
        ['La moyenne est toujours comprise entre la plus petite et la plus grande valeur.', true, 'On égalise les valeurs : le résultat est forcément entre les deux.'],
        ['Avec 11 ; 16 ; 13 et 8, on peut encore atteindre 15 de moyenne au 5<sup>e</sup> contrôle (noté sur 20).', false, 'Il faudrait 15 × 5 = 75 points. On en a 48 : il manquerait 27, plus que 20.'],
        ['Si toutes les valeurs sont égales à 7, la moyenne est 7.', true, 'Les valeurs sont déjà égalisées.'],
        ['La moyenne de 0 et 10 est 10.', false, 'Le 0 compte aussi : (0 + 10) ÷ 2 = 5.']]);
      return { consigne: 'Vrai ou faux ?', html: `${t} {0}`, trous: [vraiFaux(v)], etiquettes: ['vrai', 'faux'], pourquoi: `${v ? 'Vrai' : 'Faux'}. ${why}`, taille: 6 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre (0,25 ou 1/4), un pourcentage ou un mot.';
})(window.MJ);
