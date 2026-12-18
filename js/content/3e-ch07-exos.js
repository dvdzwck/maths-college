/* Exercices (type A) du chapitre 7 de 3e « Statistiques ».
   Un exercice par grande partie de la leçon de David (I. Fréquences, II. Moyenne, III. Médiane, IV. Étendue,
   V. Quartiles et boîte à moustaches), avec ses exemples, ses « À toi de jouer » et ses exercices de synthèse.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 0,4 = 2/5 = 12/30 = 40 % ; 12,5 = 25/2 ; 15 = 15/20 pour une note ;
   13,33 pour 40/3 ; unités ignorées (3 °C, 65 points) ; majuscules et accents ignorés dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const S = MJ.Stat;
  const { croissant, somme, moyenne, mediane, rangQ1, rangQ3, q1, q3, etendue, moyP, ecc, fr, pc, serie, fracS, num, freq, mot, vraiFaux, tableau, boite, axe, tirage, serieMediane, serieMoyenne } = S;
  const C = MJ.CONTENT['3e/ch07'];
  const f = frac;
  const T = n => `{${n}}`;   // trou

  const tirerSerie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const PRENOMS = ['Inès', 'Hugo', 'Léa', 'Nolan', 'Jade', 'Yanis', 'Chloé', 'Adam', 'Lina', 'Sacha'];

  /* ================= Partie I : effectifs et fréquences ================= */
  const P1 = [
    () => ({ // définitions
      consigne: 'Complète les définitions.', html: 'L’{0} d’une donnée est le nombre de fois où elle apparaît.<br>L’{1} est le nombre total de données.<br>La {2} est la proportion de l’effectif par rapport à l’effectif total.',
      trous: [mot(['effectif']), mot(['effectif total']), mot(['fréquence', 'frequence'])], etiquettes: ['effectif', 'effectif total', 'fréquence'], pourquoi: 'Fréquence = effectif ÷ effectif total.', taille: 13
    }),
    () => { // effectif total
      const v = [0, 1, 2, 3, 4], e = v.map(() => rand(1, 12));
      return { consigne: 'Le stand de pêche : nombre de canards pêchés par joueur.', html: `${tableau({ titre: 'Canards pêchés', valeurs: v, effectifs: e, total: true, trous: { 'eff:tot': T(0) } })}`,
        trous: [num(somme(e))], pourquoi: `L’effectif total est la somme des effectifs : ${e.join(' + ')} = ${somme(e)}.` };
    },
    () => { // fréquence sous trois formes
      const N = pick([20, 25, 40, 50]), k = rand(1, N - 1), p = 100 * k / N;
      if (!Number.isInteger(p * 10)) return P1[2]();
      return { consigne: 'Écris la fréquence de trois façons.', html: `Sur ${N} tickets vendus, ${k} étaient pour le grand huit.<br>Fréquence : en fraction {0} ; en écriture décimale {1} ; en pourcentage {2} %`,
        trous: [freq(k, N, { forme: 'fraction' }), freq(k, N, { forme: 'decimal' }), freq(k, N, { forme: 'pourcent' })], pourquoi: `${k}/${N} = ${k} ÷ ${N} = ${fr(k / N)} = ${pc(p)}.` };
    },
    () => { // le sac de billes (À toi de jouer 1)
      const N = pick([40, 50, 20, 25]), r = rand(2, N / 4), bl = rand(2, N / 2);
      const v = N - r - bl;
      if (v <= 0) return P1[3]();
      return { consigne: 'Le sac de billes.', html: `Dans un sac de ${N} billes, il y a ${r} billes rouges, ${bl} billes bleues et des billes vertes.<br>Billes vertes : {0} &nbsp; Fréquence des bleues en % : {1} %`,
        trous: [num(v), freq(bl, N, { forme: 'pourcent' })], pourquoi: `${N} − (${r} + ${bl}) = ${v} billes vertes. Bleues : ${bl} ÷ ${N} = ${fr(bl / N)} = ${pc(100 * bl / N)}.` };
    },
    () => { // fréquence manquante
      const fs = pick([[.12, .2, .36, .24, .08], [.1, .4, .3, .2], [.15, .25, .35, .25], [.05, .3, .45, .2], [.2, .2, .32, .28]]);
      const i = rand(0, fs.length - 1), trous = {};
      trous['freq:' + i] = T(0);
      const vals = fs.map((_, j) => j + 1);
      const eff = fs.map(x => Math.round(x * 100));
      return { consigne: 'Une fréquence a disparu du tableau.', html: tableau({ titre: 'Tours de manège', valeurs: vals, effectifs: eff, lignes: ['freq'], total: true, trous }),
        trous: [num(fs[i], { [fs[i] * 100]: 'Les fréquences sont écrites en décimal ici (0,…).' })], pourquoi: `La somme des fréquences vaut 1 : 1 − (${fs.filter((_, j) => j !== i).map(fr).join(' + ')}) = ${fr(fs[i])}.` };
    },
    () => { // effectif à partir de la fréquence
      const N = pick([20, 25, 30, 40, 50]), p = pick([10, 20, 30, 40, 50, 60]);
      if ((N * p) % 100) return P1[5]();
      return { consigne: 'Retrouve l’effectif.', html: `${N} enfants ont joué au chamboule-tout. ${p} % ont gagné une peluche.<br>Nombre de gagnants : {0}`,
        trous: [num(N * p / 100)], pourquoi: `${p} % de ${N} = ${fr(p / 100)} × ${N} = ${N * p / 100}.` };
    },
    () => { // vrai ou faux
      return pick([
        { consigne: 'Vrai ou faux ?', html: 'Une fréquence peut valoir 1,2. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Une fréquence est toujours comprise entre 0 et 1.', taille: 5 },
        { consigne: 'Vrai ou faux ?', html: 'La somme de toutes les fréquences d’une série vaut 100 %. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'La somme des fréquences vaut 1, c’est-à-dire 100 %.', taille: 5 },
        { consigne: 'Vrai ou faux ?', html: 'La fréquence d’une donnée est son effectif multiplié par l’effectif total. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'C’est un quotient : effectif ÷ effectif total.', taille: 5 }
      ]);
    },
    () => { // le nombre de prénoms (exemple 2)
      const e = [3, 12, 9, 6], i = pick([0, 2, 3]), trous = { ['freq:' + i]: T(0) };
      return { consigne: 'Le nombre de prénoms dans une classe : complète la fréquence.', html: tableau({ titre: 'Nombre de prénoms', valeurs: [1, 2, 3, 4], effectifs: e, lignes: ['eff', 'freq'], total: true, trous }),
        trous: [freq(e[i], 30)], pourquoi: `${e[i]} ÷ 30 = ${fr(e[i] / 30)}.` };
    }
  ];

  /* ================= Partie II : moyenne ================= */
  const P2 = [
    () => { // moyenne simple
      const s = serieMoyenne(pick([4, 5, 6]), 3, 20), m = moyenne(s), nom = pick(PRENOMS);
      return { consigne: 'Calcule la moyenne.', html: `Les notes de ${nom} : ${serie(s)}.<br>Somme : {0} &nbsp; Moyenne : {1}`,
        trous: [num(somme(s)), num(m, { [mediane(s)]: 'Ça, c’est la médiane. La moyenne, c’est la somme ÷ le nombre de notes.' }, { note: true })], pourquoi: `${s.join(' + ')} = ${somme(s)} ; ${somme(s)} ÷ ${s.length} = ${fr(m)}.` };
    },
    () => ({ // formule
      consigne: 'Complète la formule.', html: 'Moyenne = somme de toutes les {0} ÷ {1}',
      trous: [mot(['valeurs', 'valeur', 'données', 'donnees', 'notes']), mot(['effectif total', 'nombre de valeurs', 'l effectif total'])], etiquettes: ['valeurs', 'effectif total', 'fréquences', 'médiane'], pourquoi: 'Moyenne = somme des valeurs ÷ effectif total, donc somme = moyenne × effectif total.', taille: 13
    }),
    () => { // problème inverse (Damien)
      const k = pick([3, 4, 5]), cible = rand(11, 15);
      const s = serieMoyenne(k, 6, 18), tot = somme(s), manque = (k + 1) * cible - tot;
      if (manque < 0 || manque > 20 || !Number.isInteger(manque)) return P2[2]();
      return { consigne: 'Le problème inverse.', html: `Notes : ${serie(s)}. Pour gagner une console, il faut ${cible} de moyenne avec un contrôle de plus.<br>Points nécessaires : {0} &nbsp; Note minimale au dernier contrôle : {1}`,
        trous: [num((k + 1) * cible), num(manque, {}, { note: true })], pourquoi: `${k + 1} × ${cible} = ${(k + 1) * cible} points ; il en a ${tot} ; il manque ${(k + 1) * cible} − ${tot} = ${manque}.` };
    },
    () => { // moyenne pondérée par des effectifs
      const v = [0, 1, 2, 3, 4], e = v.map(() => rand(1, 10));
      const m = moyP(v, e);
      if (!S.exact(m)) return P2[3]();
      return { consigne: 'Moyenne pondérée par les effectifs.', html: `${tableau({ titre: 'Boîtes tombées', valeurs: v, effectifs: e, nomEff: 'Nombre de lancers' })}Nombre moyen de boîtes tombées par lancer : {0}`,
        trous: [num(m, { [moyenne(v)]: 'Il faut tenir compte des effectifs : valeur × effectif.' })], pourquoi: `(${v.map((x, i) => `${x} × ${e[i]}`).join(' + ')}) ÷ ${somme(e)} = ${somme(v.map((x, i) => x * e[i]))} ÷ ${somme(e)} = ${fr(m)}.` };
    },
    () => { // coefficients (Inès)
      const n = [rand(8, 16), rand(8, 18), rand(8, 18)], c = shuffle([1, 2, 3]), m = moyP(n, c);
      return { consigne: 'Les coefficients. Arrondis au centième si besoin.', html: `${pick(PRENOMS)} a eu ${n[0]}/20 (coef. ${c[0]}), ${n[1]}/20 (coef. ${c[1]}) et ${n[2]}/20 (coef. ${c[2]}).<br>Somme des coefficients : {0} &nbsp; Moyenne : {1}`,
        trous: [num(6), num(m, { [moyenne(n)]: 'Il faut multiplier chaque note par son coefficient.' }, { arrondi: true, note: true })], pourquoi: `(${n.map((x, i) => `${x} × ${c[i]}`).join(' + ')}) ÷ 6 = ${somme(n.map((x, i) => x * c[i]))} ÷ 6 ${S.exact(m) ? '=' : '≈'} ${fr(m)}.` };
    },
    () => { // moyenne de moyennes
      const [n1, m1, n2, m2] = pick([[31, 11, 19, 5], [20, 12, 30, 7], [24, 10, 16, 15], [12, 9, 28, 14], [25, 8, 15, 16]]);
      const m = (n1 * m1 + n2 * m2) / (n1 + n2);
      return { consigne: 'Moyenne de deux groupes.', html: `Au ramassage de déchets, ${n1} élèves ont ramassé en moyenne ${m1} kg et ${n2} autres en moyenne ${m2} kg.<br>Masse moyenne par élève : {0} kg`,
        trous: [num(m, { [(m1 + m2) / 2]: 'Les deux groupes n’ont pas le même effectif : on ne fait pas (m1 + m2) ÷ 2.' })], pourquoi: `(${n1} × ${m1} + ${n2} × ${m2}) ÷ ${n1 + n2} = ${n1 * m1 + n2 * m2} ÷ ${n1 + n2} = ${fr(m)} kg.` };
    },
    () => { // interpréter une moyenne
      const n = rand(20, 30), m = rand(9, 14);
      return { consigne: 'La somme des notes.', html: `Une classe de ${n} élèves a ${m} de moyenne. La somme de toutes les notes vaut {0} points.`,
        trous: [num(n * m)], pourquoi: `Somme = moyenne × effectif total = ${m} × ${n} = ${n * m}.` };
    },
    () => { // problème inverse avec coefficient 2 (exercice 4)
      const m = pick([11.5, 12, 10.5, 12.5, 11]), cible = pick([13, 12, 14]), tot = 4 * m, manque = 6 * cible - tot;
      if (manque % 2 || manque / 2 > 20 || manque < 0) return P2[7]();
      return { consigne: 'Le dernier contrôle compte double.', html: `Après 4 contrôles (coef. 1), un élève a ${fr(m)} de moyenne. Le dernier contrôle est coefficient 2.<br>Somme des 4 notes : {0} &nbsp; Note à obtenir pour avoir ${cible} : {1}`,
        trous: [num(tot), num(manque / 2, { [manque]: 'Ce contrôle compte double : divise les points manquants par 2.' }, { note: true })], pourquoi: `4 × ${fr(m)} = ${fr(tot)} ; 6 × ${cible} = ${6 * cible} ; il manque ${fr(manque)} points, soit ${fr(manque)} ÷ 2 = ${fr(manque / 2)}.` };
    }
  ];

  /* ================= Partie III : médiane ================= */
  const P3 = [
    () => { // effectif impair
      const s = serieMediane(pick([5, 7]), rand(8, 14), 2, 20), t = croissant(s), me = mediane(s);
      return { consigne: 'Trouve la médiane de la série rangée.', html: `Série rangée dans l’ordre croissant : ${serie(t)}.<br>La médiane est la {0}<sup>e</sup> valeur : Me = {1}`,
        trous: [num((s.length + 1) / 2), num(me)], pourquoi: `${t.join(' ; ')} : ${s.length} valeurs, la ${(s.length + 1) / 2}<sup>e</sup> est ${me}.` };
    },
    () => { // effectif pair
      const s = serieMediane(pick([4, 6, 8]), rand(10, 25), 3, 35), t = croissant(s), me = mediane(s), m = s.length / 2;
      return { consigne: 'Effectif pair : trouve la médiane.', html: `Série rangée dans l’ordre croissant : ${serie(t)}.<br>Me = {0}`,
        trous: [num(me, { [t[m - 1]]: 'Il y a deux valeurs au milieu : fais leur moyenne.', [t[m]]: 'Il y a deux valeurs au milieu : fais leur moyenne.' })], pourquoi: `${t.join(' ; ')} : la médiane est entre la ${m}<sup>e</sup> (${t[m - 1]}) et la ${m + 1}<sup>e</sup> valeur (${t[m]}) : (${t[m - 1]} + ${t[m]}) ÷ 2 = ${fr(me)}.` };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Les valeurs étant rangées dans l’ordre {0}, la médiane partage la série en deux groupes de même {1}.',
      trous: [mot(['croissant']), mot(['effectif'])], etiquettes: ['croissant', 'décroissant', 'effectif', 'moyenne'], pourquoi: 'Autant de valeurs en dessous qu’au-dessus de la médiane.', taille: 11
    }),
    () => { // rang de la valeur dans un tableau d'ECC
      const v = [8, 9, 10, 11, 12, 13, 14], e = v.map(() => rand(1, 7)), E = ecc(e), N = E[E.length - 1], r = rand(1, N);
      const val = v[E.findIndex(x => x >= r)];
      return { consigne: 'Lis le tableau des effectifs cumulés croissants.', html: `${tableau({ titre: 'Notes', valeurs: v, effectifs: e, lignes: ['eff', 'ecc'] })}La ${r}<sup>e</sup> valeur de la série rangée est {0}.`,
        trous: [num(val)], pourquoi: `Les ECC donnent les rangs : ${val} occupe les rangs ${E[v.indexOf(val)] - e[v.indexOf(val)] + 1} à ${E[v.indexOf(val)]}.` };
    },
    () => { // médiane avec un tableau d'effectifs (exercice 2)
      const v = [0, 1, 2, 3, 4], e = v.map(() => rand(2, 12)), N = somme(e), s = v.flatMap((x, i) => Array(e[i]).fill(x)), me = mediane(s);
      return { consigne: 'Nombre d’enfants à charge des salariés.', html: `${tableau({ titre: 'Nombre d’enfants', valeurs: v, effectifs: e, lignes: ['eff', 'ecc'] })}Effectif total : {0} &nbsp; Médiane : {1}`,
        trous: [num(N), num(me)], pourquoi: N % 2 ? `${N} valeurs : la médiane est la ${(N + 1) / 2}<sup>e</sup>, soit ${fr(me)}.` : `${N} valeurs : la médiane est entre la ${N / 2}<sup>e</sup> et la ${N / 2 + 1}<sup>e</sup> valeur : ${fr(me)}.` };
    },
    () => ({ // interprétation
      consigne: 'Interprète la médiane.', html: 'La note médiane d’un contrôle est 13 : au moins {0} des élèves ont une note inférieure ou égale à 13.',
      trous: [mot(['la moitié', 'moitie', '50 %', '50%', '50'])], etiquettes: ['la moitié', 'un quart', 'trois quarts', 'tous'], pourquoi: 'La médiane partage la série en deux groupes de même effectif : au moins 50 % en dessous, au moins 50 % au-dessus.', taille: 11
    }),
    () => pick([ // vrai ou faux
      { consigne: 'Vrai ou faux ?', html: 'La médiane est toujours une valeur de la série. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Avec un effectif pair, la médiane peut tomber entre deux valeurs (11 et 13 donnent 12).', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'Avec un effectif impair, la médiane est une valeur de la série. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'C’est la valeur du milieu.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'Pour 12 ; 3 ; 8, la médiane est 3 car c’est la valeur du milieu. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Il faut ranger d’abord : 3 ; 8 ; 12, donc Me = 8.', taille: 5 }
    ]),
    () => { // série B : 6 valeurs, médiane non entière
      const s = serieMediane(6, rand(18, 26), 12, 34), me = mediane(s), t = croissant(s);
      return { consigne: 'Six valeurs : la médiane est entre deux valeurs.', html: `Série rangée dans l’ordre croissant : ${serie(t)}.<br>3<sup>e</sup> valeur : {0} &nbsp; 4<sup>e</sup> valeur : {1} &nbsp; Me = {2}`,
        trous: [num(t[2]), num(t[3]), num(me)], pourquoi: `${t.join(' ; ')} : Me = (${t[2]} + ${t[3]}) ÷ 2 = ${fr(me)}.` };
    }
  ];

  /* ================= Partie IV : étendue ================= */
  const P4 = [
    () => { // calculer une étendue
      const s = tirage(pick([6, 7, 8]), 2, 30), e = etendue(s);
      return { consigne: 'Calcule l’étendue.', html: `Temps d’attente au grand huit (min) : ${serie(s)}.<br>Étendue : {0} min`,
        trous: [num(e, { [s[s.length - 1] - s[0]]: 'Prends la plus grande et la plus petite valeur, pas la dernière et la première.' })], pourquoi: `${Math.max(...s)} − ${Math.min(...s)} = ${e} min.` };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Étendue = valeur {0} − valeur {1}',
      trous: [mot(['maximale', 'max', 'maximum', 'la plus grande']), mot(['minimale', 'min', 'minimum', 'la plus petite'])], etiquettes: ['maximale', 'minimale', 'médiane', 'moyenne'], pourquoi: 'L’étendue est la différence entre la plus grande et la plus petite valeur.', taille: 10
    }),
    () => ({ // position / dispersion
      consigne: 'Position ou dispersion ?', html: 'La moyenne et la médiane sont des indicateurs de {0}. L’étendue est un indicateur de {1}.',
      trous: [mot(['position']), mot(['dispersion'])], etiquettes: ['position', 'dispersion'], pourquoi: 'Moyenne et médiane résument le niveau ; l’étendue mesure l’écart entre les valeurs.', taille: 10
    }),
    () => { // Brest / Strasbourg
      const [v1, v2] = shuffle(['Brest', 'Strasbourg']), a = rand(12, 15), A = tirage(7, a, a + 3), B = tirage(7, rand(5, 9), rand(19, 24));
      const eA = etendue(A), eB = etendue(B);
      if (!eA || eA >= eB) return P4[3]();
      return { consigne: 'Quelle ville a les températures les plus régulières ?', html: `${v1} : ${serie(A)} °C<br>${v2} : ${serie(B)} °C<br>Étendue à ${v1} : {0} °C &nbsp; à ${v2} : {1} °C. La plus régulière : {2}`,
        trous: [num(eA), num(eB), mot([v1])], etiquettes: [v1, v2], pourquoi: `${Math.max(...A)} − ${Math.min(...A)} = ${eA} et ${Math.max(...B)} − ${Math.min(...B)} = ${eB} : l’étendue la plus petite est à ${v1}.`, taille: 10 };
    },
    () => { // retrouver le maximum
      const mn = rand(2, 10), e = rand(5, 15);
      return { consigne: 'Retrouve la valeur manquante.', html: `Le plus petit score est ${mn} et l’étendue vaut ${e}. Le plus grand score est {0}.`, trous: [num(mn + e, { [e - mn]: 'Étendue = max − min, donc max = min + étendue.' })], pourquoi: `max = min + étendue = ${mn} + ${e} = ${mn + e}.` };
    },
    () => { // homogène ou hétérogène
      const [eA, eB] = shuffle([rand(3, 7), rand(12, 18)]);
      const hom = eA < eB ? 'A' : 'B';
      return { consigne: 'Comparer deux classes.', html: `En 3<sup>e</sup> A, l’étendue des notes est ${eA} points ; en 3<sup>e</sup> B, elle est ${eB} points.<br>Les résultats les plus homogènes sont ceux de la 3<sup>e</sup> {0}.`,
        trous: [mot([hom])], etiquettes: ['A', 'B'], pourquoi: `Plus l’étendue est petite, plus les valeurs sont regroupées : la 3e ${hom}.`, taille: 3 };
    },
    () => { // Léo et Maya (exercice 3)
      return { consigne: 'Les archers Léo et Maya.', html: 'Léo : 22 ; 24 ; 23 ; 25 ; 24 ; 23 ; 27. Maya : 12 ; 29 ; 15 ; 28 ; 30 ; 24 ; 30.<br>Moyenne de Léo : {0} ; de Maya : {1}. Étendue de Léo : {2} ; de Maya : {3}. Le plus régulier : {4}',
        trous: [num(24), num(24), num(5), num(18), mot(['Léo', 'Leo'])], etiquettes: ['Léo', 'Maya'], pourquoi: 'Même moyenne (168 ÷ 7 = 24), mais l’étendue de Léo (27 − 22 = 5) est bien plus petite que celle de Maya (30 − 12 = 18).', taille: 5 };
    },
    () => { // buts (exercice 1)
      const s = croissant(tirage(10, 0, 5)), e = etendue(s);
      return { consigne: 'Buts marqués lors des 10 derniers matchs (rangés dans l’ordre croissant).', html: `${serie(s)}<br>Étendue : {0} &nbsp; Médiane : {1}`, trous: [num(e), num(mediane(s))], pourquoi: `Rangée : ${croissant(s).join(' ; ')}. Étendue ${Math.max(...s)} − ${Math.min(...s)} = ${e} ; Me = moyenne des 5e et 6e valeurs = ${fr(mediane(s))}.` };
    }
  ];

  /* ================= Partie V : quartiles et boîte à moustaches ================= */
  const P5 = [
    () => { // rangs de Q1 et Q3
      const N = rand(9, 45);
      return { consigne: 'Trouve les rangs des quartiles.', html: `Une série rangée a ${N} valeurs.<br>Rang de Q<sub>1</sub> : {0} &nbsp; Rang de Q<sub>3</sub> : {1}`,
        trous: [num(rangQ1(N), { [Math.floor(N / 4)]: 'On prend l’entier égal ou juste AU-DESSUS de N ÷ 4.' }), num(rangQ3(N), { [Math.floor(3 * N / 4)]: 'On prend l’entier égal ou juste AU-DESSUS de 3N ÷ 4.' })],
        pourquoi: `${N} ÷ 4 = ${fr(N / 4)} → ${rangQ1(N)} ; 3 × ${N} ÷ 4 = ${fr(3 * N / 4)} → ${rangQ3(N)}.` };
    },
    () => { // Q1 et Q3 d'une série rangée
      const s = croissant(tirage(pick([8, 10, 12, 16]), 3, 30));
      return { consigne: 'Détermine les quartiles.', html: `Série rangée (${s.length} valeurs) : ${serie(s)}.<br>Q<sub>1</sub> = {0} &nbsp; Q<sub>3</sub> = {1} &nbsp; écart interquartile : {2}`,
        trous: [num(q1(s)), num(q3(s)), num(q3(s) - q1(s))], pourquoi: `${s.length} ÷ 4 = ${fr(s.length / 4)} → ${rangQ1(s.length)}<sup>e</sup> valeur : ${q1(s)} ; 3 × ${s.length} ÷ 4 = ${fr(3 * s.length / 4)} → ${rangQ3(s.length)}<sup>e</sup> valeur : ${q3(s)}. Q₃ − Q₁ = ${q3(s) - q1(s)}.` };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Q<sub>1</sub> est la plus petite valeur de la série telle qu’au moins {0} % des données soient inférieures ou égales à Q<sub>1</sub>. Pour Q<sub>3</sub>, c’est au moins {1} %.',
      trous: [num(25), num(75)], etiquettes: ['25', '50', '75'], pourquoi: 'Q₁ : un quart (25 %). Q₃ : trois quarts (75 %).', taille: 4
    }),
    () => { // lire une boîte à moustaches
      const s = tirage(pick([12, 16, 20]), 4, 40), r = S.resume(s), ax = axe(s);
      if (!Number.isInteger(r.me)) return P5[3]();
      return { consigne: 'Lis la boîte à moustaches.', html: `${boite(r, { ...ax, noms: true })}min = {0} &nbsp; Q<sub>1</sub> = {1} &nbsp; Me = {2} &nbsp; Q<sub>3</sub> = {3} &nbsp; max = {4}`,
        trous: [num(r.min), num(r.q1), num(r.me), num(r.q3), num(r.max)], pourquoi: `De gauche à droite : min ${r.min}, Q₁ ${r.q1}, Me ${r.me} (trait rouge), Q₃ ${r.q3}, max ${r.max}.`, taille: 4 };
    },
    () => { // étendue et écart interquartile d'après une boîte
      const s = tirage(16, 5, 45), r = S.resume(s), ax = axe(s);
      if (!Number.isInteger(r.me)) return P5[4]();
      return { consigne: 'Étendue et écart interquartile.', html: `${boite(r, { ...ax, noms: true, valeurs: true })}Étendue : {0} &nbsp; Écart interquartile : {1}`,
        trous: [num(r.max - r.min, { [r.q3 - r.q1]: 'Ça, c’est l’écart interquartile.' }), num(r.q3 - r.q1, { [r.max - r.min]: 'Ça, c’est l’étendue.' })], pourquoi: `Étendue : ${r.max} − ${r.min} = ${r.max - r.min}. Écart interquartile : ${r.q3} − ${r.q1} = ${r.q3 - r.q1}.` };
    },
    () => { // interpréter Q3
      const q = rand(18, 30);
      return { consigne: 'Interprète le troisième quartile.', html: `Pour les trajets domicile-collège, Q<sub>3</sub> = ${q} min.<br>Au moins {0} % des élèves ont un trajet inférieur ou égal à ${q} min.`, trous: [num(75)], etiquettes: ['25', '50', '75'], pourquoi: 'Q₃ : au moins trois quarts (75 %) des valeurs sont inférieures ou égales.', taille: 4 };
    },
    () => pick([ // vrai ou faux
      { consigne: 'Vrai ou faux ?', html: 'Q<sub>1</sub> et Q<sub>3</sub> sont toujours des valeurs de la série. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'Oui, contrairement à la médiane.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'Dans une boîte à moustaches, environ 50 % des valeurs sont dans la boîte. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'Entre Q₁ et Q₃, il y a environ la moitié des valeurs.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'Pour 10 valeurs, Q<sub>1</sub> est la 2<sup>e</sup> valeur car 10 ÷ 4 = 2,5. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'On prend l’entier juste au-dessus de 2,5 : la 3e valeur.', taille: 5 }
    ]),
    () => { // quartiles avec les ECC
      const v = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], e = v.map(() => rand(1, 6)), E = ecc(e), N = E[E.length - 1], s = v.flatMap((x, i) => Array(e[i]).fill(x));
      return { consigne: 'Les quartiles avec les ECC.', html: `${tableau({ titre: 'Notes', valeurs: v, effectifs: e, lignes: ['eff', 'ecc'] })}Effectif total : ${N}. Q<sub>1</sub> = {0} &nbsp; Q<sub>3</sub> = {1}`,
        trous: [num(q1(s)), num(q3(s))], pourquoi: `${N} ÷ 4 = ${fr(N / 4)} → rang ${rangQ1(N)} : Q₁ = ${q1(s)}. 3 × ${N} ÷ 4 = ${fr(3 * N / 4)} → rang ${rangQ3(N)} : Q₃ = ${q3(s)}.` };
    }
  ];

  C.exos = { p1: () => tirerSerie(P1, 8), p2: () => tirerSerie(P2, 8), p3: () => tirerSerie(P3, 8), p4: () => tirerSerie(P4, 8), p5: () => tirerSerie(P5, 8) };
  C.aideSaisie = 'Tape un nombre (12,5 ou 12.5 ou 25/2), un pourcentage (40 %) ou un mot.';
})(window.MJ);
