/* Exercices (type A) du chapitre 9 de 4e « Statistiques » : un exercice par grande partie de la leçon de David.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 0,4 = 2/5 = 40 % (sauf quand une écriture est demandée), 90 = 90° ;
   unités facultatives ; majuscules et accents ignorés. Les calculs se font de tête. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { mot, vraiFaux, fr, pc, somme, mediane, croissant } = MJ.Stat;
  const { nb, pct, freq, angle, distinctes, serieDe, calcul } = MJ.Safari;
  const { joueurs, tab, disque, ballons, whyMed, whyMedTab, whyMoyTab, direRang, saison, distincts, rang } = MJ.Foot;
  const C = MJ.CONTENT['4e/ch09'];
  const T = n => `{${n}}`, RES = ['gagnés', 'nuls', 'perdus'], TIRS = ['cadrés', 'à côté', 'arrêtés', 'sur le poteau'];

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const vf = L => { const [t, v, why] = pick(L); return { consigne: 'Vrai ou faux ?', html: `${t} {0}`, trous: [vraiFaux(v)], etiquettes: ['vrai', 'faux'], pourquoi: `${v ? 'Vrai' : 'Faux'}. ${why}`, taille: 6 }; };

  /* ================= Partie I : effectifs et fréquences ================= */
  const P1 = [
    () => pick([
      { consigne: 'Complète les définitions.', html: 'L’{0} d’une valeur est le nombre de fois où elle apparaît. La {1} est l’effectif de la valeur divisé par l’effectif total.', trous: [mot(['effectif']), mot(['fréquence'])], etiquettes: ['effectif', 'fréquence', 'médiane'], pourquoi: 'Effectif : un nombre de matchs, de joueurs… Fréquence : effectif ÷ effectif total.', taille: 10 },
      { consigne: 'Complète la propriété.', html: 'La {0} de toutes les fréquences est égale à {1}, c’est-à-dire à 100 %.', trous: [mot(['somme']), nb(1)], etiquettes: ['somme', 'moyenne', '1', '10'], pourquoi: 'Toutes les parts réunies forment le total : 1, ou 100 %.', taille: 9 }
    ]),
    () => { // effectif total, puis fréquence
      const [N, u] = pick([[20, 5], [10, 10], [25, 4], [50, 2]]), v = distinctes(N, 3), i = rand(0, 2);
      return { consigne: 'La saison du FC Médiane.', html: `${tab([['Matchs', ...RES], ['Effectif', ...v]])}Effectif total : {0}<br>Fréquence des matchs ${RES[i]} : {1} %`,
        trous: [nb(N), pct(v[i] * u, { [v[i]]: 'Ça, c’est l’effectif. Divise-le par l’effectif total.' })], pourquoi: `${v.join(' + ')} = ${N}, puis ${v[i]} ÷ ${N} = ${fr(v[i] / N)} = ${pc(v[i] * u)}.`, taille: 4 };
    },
    () => { // trois écritures
      const [k, N] = pick([[18, 40], [3, 4], [7, 20], [3, 10], [1, 4], [9, 20], [2, 5], [4, 5], [11, 20], [13, 50], [6, 40]]), j = pick(joueurs(1)).nom;
      return { consigne: 'Écris la fréquence de trois façons.', html: `${j} a marqué ${k} but${k > 1 ? 's' : ''} sur ${N} tirs.<br>fraction : {0}<br>décimal : {1}<br>pourcentage : {2} %`,
        trous: [freq(k, N, { forme: 'fraction' }), freq(k, N, { forme: 'decimal' }), pct(100 * k / N)], pourquoi: `${frac(k, N)} = ${fr(k / N)} = ${pc(100 * k / N)}.`, taille: 5 };
    },
    () => { // tableau des fréquences
      const [N, u] = pick([[20, 5], [10, 10], [25, 4], [50, 2]]), v = distinctes(N, 3), i = rand(0, 2), noms = TIRS.filter(x => x !== 'sur le poteau');
      return { consigne: `Les ${N} tirs du match : complète le tableau.`, html: tab([['Tirs', ...noms, 'Total'], ['Effectif', ...v, N], ['Fréquence (%)', ...v.map((x, j) => (j === i ? T(0) : pc(x * u))), T(1)]]),
        trous: [pct(v[i] * u, { [v[i]]: 'Ça, c’est l’effectif. Divise-le par l’effectif total.' }), pct(100, { [N]: 'Ça, c’est l’effectif total : on demande la somme des fréquences.' })],
        pourquoi: `${v[i]} ÷ ${N} = ${pc(v[i] * u)}, et la somme des fréquences vaut 100 %.`, taille: 4 };
    },
    () => { // fréquence manquante, en décimal
      const p = distinctes(10, 3).map(x => x / 10);
      return { consigne: 'Trouve la fréquence qui manque.', html: `${tab([['Matchs', ...RES], ['Fréquence', fr(p[0]), fr(p[1]), '?']])}Fréquence des matchs perdus : {0}`,
        trous: [freq(Math.round(p[2] * 10), 10)], pourquoi: `La somme des fréquences vaut 1 : 1 − ${fr(p[0])} − ${fr(p[1])} = ${fr(p[2])}.`, taille: 4 };
    },
    () => { // de la fréquence à l'effectif
      const [p, N] = pick([[40, 50], [10, 300], [50, 84], [25, 40], [20, 60], [30, 20], [10, 70], [75, 20], [50, 26], [25, 80]]), k = p * N / 100;
      return { consigne: 'De la fréquence à l’effectif.', html: `Au stade, il y a ${N} supporters et ${pc(p)} portent une écharpe. Cela fait {0} écharpes.`,
        trous: [nb(k, { [p]: `${pc(p)}, ce n’est pas ${p} supporters : c’est une part des ${N}.` })], pourquoi: `${fr(p / 100)} × ${N} = ${k}.`, taille: 4 };
    },
    () => { // retrouver l'effectif total
      const [p, m, t] = pick([[50, 2, 'la moitié'], [25, 4, 'le quart'], [10, 10, 'le dixième'], [20, 5, 'le cinquième']]), k = rand(2, 9);
      return { consigne: 'Retrouve l’effectif total.', html: `Les ${k} filles de l’équipe représentent ${pc(p)} du groupe. Le groupe compte {0} joueurs et joueuses.`,
        trous: [nb(k * m)], pourquoi: `${pc(p)}, c’est ${t} : ${k} × ${m} = ${k * m}.`, taille: 4 };
    },
    () => { // comparer deux tireurs
      const [a, c] = joueurs(2), [x, y] = shuffle(pick([[[6, 10], [10, 20]], [[3, 4], [12, 20]], [[4, 5], [14, 20]], [[9, 10], [20, 25]], [[1, 2], [8, 20]], [[7, 10], [30, 50]]])), px = 100 * x[0] / x[1], py = 100 * y[0] / y[1], g = px > py ? a : c;
      return { consigne: 'Qui est le plus efficace ?', html: `${a.nom} : ${x[0]} but${x[0] > 1 ? 's' : ''} sur ${x[1]} tirs, soit {0} %.<br>${c.nom} : ${y[0]} but${y[0] > 1 ? 's' : ''} sur ${y[1]} tirs, soit {1} %.<br>Meilleure fréquence : {2}`,
        trous: [pct(px), pct(py), mot([g.nom])], pourquoi: `${pc(Math.max(px, py))} est plus grand que ${pc(Math.min(px, py))} : on compare les fréquences, pas les nombres de buts.`, taille: 5 };
    },
    () => { // données brutes
      const v = shuffle(pick([[5, 3, 2], [6, 3, 1], [4, 5, 1], [7, 2, 1], [4, 4, 2]])), L = shuffle(['V', 'N', 'D'].flatMap((l, i) => Array(v[i]).fill(l)));
      return { consigne: 'V : victoire, N : match nul, D : défaite.', html: `<span class="fb-res">${L.map(l => `<b class="fb-${l}">${l}</b>`).join('')}</span>Effectif des victoires : {0}<br>Fréquence des victoires : {1}`,
        trous: [nb(v[0]), freq(v[0], 10)], pourquoi: `On compte ${v[0]} V sur 10 matchs : ${frac(v[0], 10)} = ${fr(v[0] / 10)} = ${pc(v[0] * 10)}.`, taille: 5 };
    },
    () => vf([
      ['Une fréquence peut être égale à 1,2.', false, 'Une fréquence est toujours comprise entre 0 et 1.'],
      ['Avec 9 buts sur 36 tirs, la fréquence des buts est 9.', false, '9 est l’effectif. La fréquence est 9 ÷ 36 = 0,25 = 25 %.'],
      ['Une fréquence de 0,25 veut dire « un quart ».', true, '0,25 = 25 % = un quart.'],
      ['0,05 et 50 % sont la même fréquence.', false, '0,05 = 5 % ; 50 % = 0,5.'],
      ['Si un joueur marque tous ses penaltys, la fréquence des penaltys marqués est 1.', true, 'Effectif ÷ effectif total = 1, soit 100 %.']])
  ];

  /* ================= Partie II : diagrammes circulaires ================= */
  const PARTS = [[50, 25, 25], [50, 30, 20], [40, 40, 20], [60, 30, 10], [25, 50, 15, 10], [40, 30, 20, 10], [50, 20, 20, 10], [30, 45, 25], [30, 15, 25, 30]];
  const noms = n => shuffle(TIRS).slice(0, n);
  const diag = (o = {}) => { const p = shuffle(pick(PARTS)), L = noms(p.length); return { p, L, svg: k => disque(p.map((x, i) => ({ nom: 'tirs ' + L[i], val: x })), { angles: true, cache: k, ...o }) }; };
  const P2 = [
    () => { // de l'angle au pourcentage, puis à l'effectif
      const D = diag(), N = pick([20, 40, 60, 200].filter(n => D.p.every(x => x * n % 100 === 0))) || 100, i = D.p.findIndex(x => x !== 45), a = D.p[i] * 3.6;
      return { consigne: `Ce diagramme représente les ${N} tirs du match.`, html: `${D.svg()}Le secteur « tirs ${D.L[i]} » mesure ${fr(a)}°, soit {0} % des tirs.<br>Cela fait {1} tirs.`,
        trous: [pct(D.p[i], { [a]: 'Ça, c’est l’angle en degrés. Divise-le par 360.' }), nb(D.p[i] * N / 100)], pourquoi: `${fr(a)} ÷ 360 = ${fr(D.p[i] / 100)} = ${pc(D.p[i])}, et ${pc(D.p[i])} de ${N} = ${D.p[i] * N / 100}.`, taille: 4 };
    },
    () => { // l'angle qui manque
      const D = diag(), i = rand(0, D.p.length - 1), A = D.p.map(x => fr(x * 3.6));
      return { consigne: 'Un angle s’est effacé.', html: `${D.svg(i)}Secteur « tirs ${D.L[i]} » : {0}°`, trous: [angle(D.p[i] * 3.6)], pourquoi: `Le disque entier mesure 360° : 360 − ${A.filter((_, j) => j !== i).join(' − ')} = ${A[i]}.`, taille: 4 };
    },
    () => { // angle d'un seul, puis d'un secteur
      const [N, u] = pick([[36, 10], [12, 30], [18, 20], [40, 9], [30, 12]]), k = pick([2, 3, 4, 5].filter(x => x * u < 200));
      return { consigne: 'Prépare le diagramme circulaire.', html: `${N} joueurs ↔ 360°, donc 1 joueur ↔ {0}°.<br>Secteur des ${k} gardiens : {1}°`, trous: [angle(u), angle(k * u)], pourquoi: `360 ÷ ${N} = ${u}°, puis ${k} × ${u} = ${k * u}°.`, taille: 4 };
    },
    () => { // tableau des angles
      const [N, u] = pick([[36, 10], [12, 30], [18, 20]]), v = distinctes(N, 3), i = rand(0, 2);
      return { consigne: `L’âge des ${N} joueurs : complète le tableau.`, html: tab([['Âge', '13 ans', '14 ans', '15 ans', 'Total'], ['Effectif', ...v, N], ['Angle', ...v.map((x, j) => (j === i ? T(0) : `${x * u}°`)), T(1)]]),
        trous: [angle(v[i] * u), angle(360, { 100: 'Les angles se mesurent en degrés : combien pour un tour complet ?', 180: 'Le disque entier, c’est un tour complet.' })], pourquoi: `1 joueur ↔ 360 ÷ ${N} = ${u}°, donc ${v[i]} × ${u} = ${v[i] * u}°. Le disque entier mesure 360°.`, taille: 4 };
    },
    () => { // fréquence → angle
      const [t, p] = pick([['50 %', 50], ['25 %', 25], ['75 %', 75], ['10 %', 10], ['20 %', 20], ['Un quart', 25], ['La moitié', 50]]);
      return { consigne: 'Angle = fréquence × 360°.', html: `${t} des tirs sont cadrés. L’angle du secteur est {0}°.`, trous: [angle(p * 3.6, { [p]: 'Attention, 100 % correspond à 360°, pas à 100°.' })], pourquoi: `${fr(p / 100)} × 360 = ${fr(p * 3.6)}°.`, taille: 4 };
    },
    () => { // de l'angle à l'effectif
      const [N, u] = pick([[36, 10], [12, 30], [18, 20], [24, 15]]), k = rand(2, 6);
      return { consigne: 'De l’angle à l’effectif.', html: `Un diagramme circulaire représente ${N} joueurs : 1 joueur ↔ ${u}°.<br>Le secteur des défenseurs mesure ${k * u}° : il y a {0} défenseurs.`, trous: [nb(k)], pourquoi: `${k * u} ÷ ${u} = ${k}.`, taille: 4 };
    },
    () => ({ // propriété
      consigne: 'Complète la propriété.', html: 'L’angle de chaque secteur est {0} à l’effectif. L’effectif total correspond à {1}.', trous: [mot(['proportionnel']), angle(360)], etiquettes: ['proportionnel', 'égal', '360°', '100°'], pourquoi: 'Effectif deux fois plus grand, angle deux fois plus grand ; le total fait un tour complet.', taille: 13
    }),
    () => { // plus grand que le rapporteur
      const a = pick([200, 210, 216, 220, 240, 250, 260, 270, 300]);
      return { consigne: 'Un angle trop grand pour le rapporteur.', html: `Pour tracer un secteur de ${a}°, on trace un angle de {0}° de l’autre côté.`, trous: [angle(360 - a, { [a - 180]: 'Les deux secteurs réunis font un tour complet : 360°.' })], pourquoi: `360 − ${a} = ${360 - a}.`, taille: 4 };
    },
    () => vf([
      ['Un secteur de 90° représente 90 % du total.', false, '90 ÷ 360 = 0,25 : c’est 25 %.'],
      ['Un demi-disque représente 50 % du total.', true, '180 ÷ 360 = 0,5 = 50 %.'],
      ['Si un effectif est deux fois plus grand, son angle est deux fois plus grand.', true, 'L’angle est proportionnel à l’effectif.'],
      ['Un secteur de 36° représente 10 % du total.', true, '36 ÷ 360 = 0,1 = 10 %.'],
      ['La somme des angles d’un diagramme circulaire dépend de l’effectif total.', false, 'Elle vaut toujours 360°.']])
  ];

  /* ================= Partie III : moyenne et médiane ================= */
  const MOY = [
    () => { // moyenne simple
      const n = pick([3, 4, 5]), m = rand(4, 12), s = serieDe(n, m, 1, 18);
      return { consigne: 'Calcule la moyenne.', html: `Points marqués par le club : ${s.join(' ; ')}<br>Somme : {0}<br>Moyenne : {1}`, trous: [nb(m * n), nb(m, { [m * n]: 'Ça, c’est la somme. Il reste à diviser !' })], pourquoi: `${calcul(s)}.`, taille: 5 };
    },
    () => { // moyenne pondérée
      const S = saison(10, pick([3, 4]));
      return { consigne: 'La saison de Nora.', html: `${tab([['Buts dans le match', ...S.v], ['Nombre de matchs', ...S.e]])}Nombre total de buts : {0}<br>Nombre total de matchs : {1}<br>Moyenne : {2} buts par match`,
        trous: [nb(S.S, { [somme(S.v)]: 'Multiplie chaque nombre de buts par son nombre de matchs.' }), nb(10, { [S.v.length]: 'Ça, c’est le nombre de colonnes, pas le nombre de matchs.' }), nb(S.m)], pourquoi: whyMoyTab(S.v, S.e), taille: 4 };
    },
    () => { // choisir le bon calcul
      const S = saison(10, 3, 1);
      return { consigne: 'Quel est le bon calcul ? Complète.', html: `${tab([['Buts dans le match', ...S.v], ['Nombre de matchs', ...S.e]])}Moyenne = ({0}) ÷ {1}`,
        trous: [{ rep: S.v.map((x, i) => `${x} × ${S.e[i]}`).join(' + '), check: s => { const t = String(s).replace(/\s/g, '').replace(/[x*]/gi, '×'), ok = S.v.map((x, i) => [`${x}×${S.e[i]}`, `${S.e[i]}×${x}`]), L = t.split('+'); return { ok: MJ.U.lireNombre(t) && MJ.U.lireNombre(t).n === S.S || (L.length === 3 && ok.every(o => o.some(y => { const k = L.indexOf(y); if (k < 0) return false; L.splice(k, 1); return true; }))), msg: 'Chaque valeur compte autant de fois que son effectif.' }; } }, nb(10, { 3: 'On divise par le nombre de matchs, pas par le nombre de colonnes.' })],
        etiquettes: [...new Set([S.v.map((x, i) => `${x} × ${S.e[i]}`).join(' + '), S.v.join(' + '), S.e.join(' + '), '10', '3'])], pourquoi: whyMoyTab(S.v, S.e), taille: 21 };
    },
    () => { // la note manquante
      let s, m, x; do { m = rand(8, 14); s = distincts(3, 6, 17); x = 4 * m - somme(s); } while (x < 4 || x > 20);
      return { consigne: 'La note qui manque.', html: `Farid a eu ${s.join(' ; ')}. Pour avoir ${m} de moyenne sur 4 notes, il faut un total de {0} points, donc une note de {1} au prochain contrôle.`, trous: [nb(4 * m), MJ.Stat.num(x, {}, { note: true })], pourquoi: `4 × ${m} = ${4 * m} et ${4 * m} − ${somme(s)} = ${x}.`, taille: 4 };
    },
    () => { // la moyenne des moyennes
      const [n1, m1, n2, m2, S, m] = pick([[10, 12, 30, 16, 600, 15], [20, 10, 30, 15, 650, 13], [10, 10, 40, 15, 700, 14], [30, 10, 10, 14, 440, 11], [20, 12, 30, 14, 660, 13.2], [10, 8, 10, 12, 200, 10]]);
      return { consigne: 'Deux équipes réunies.', html: `Équipe A : ${n1} joueurs, ${m1} de moyenne au test physique. Équipe B : ${n2} joueurs, ${m2} de moyenne.<br>Total des points : {0}<br>Moyenne des ${n1 + n2} joueurs : {1}`,
        trous: [nb(S), nb(m, n1 === n2 ? {} : { [(m1 + m2) / 2]: 'Les deux équipes n’ont pas le même effectif : pars du total des points.' })], pourquoi: `${n1} × ${m1} + ${n2} × ${m2} = ${S}, puis ${S} ÷ ${n1 + n2} = ${fr(m)}.`, taille: 4 };
    },
    () => ({ // définition
      consigne: 'Complète la méthode.', html: 'Moyenne avec un tableau : on {0} chaque valeur par son effectif, on {1} les produits, puis on divise par l’{2}.', trous: [mot(['multiplie']), mot(['additionne']), mot(['effectif total'])], etiquettes: ['multiplie', 'additionne', 'effectif total', 'range'], pourquoi: 'Produits, somme, puis quotient par l’effectif total.', taille: 12
    })
  ];
  const MED = [
    () => { // effectif impair
      const s = distincts(pick([5, 5, 7]), 2, 18);
      return { consigne: 'Range, puis trouve le milieu.', html: `Âges : ${s.join(' ; ')}<br>Médiane : {0}`, trous: [nb(mediane(s), { [s[(s.length - 1) / 2]]: 'As-tu rangé les valeurs dans l’ordre croissant ?' })], pourquoi: whyMed(s), taille: 5 };
    },
    () => { // effectif pair
      let s; do { s = distincts(pick([4, 6]), 2, 18); } while (croissant(s)[s.length / 2] - croissant(s)[s.length / 2 - 1] > 4);
      return { consigne: 'Attention, l’effectif est pair.', html: `Buts : ${s.join(' ; ')}<br>Médiane : {0}`, trous: [nb(mediane(s), { [croissant(s)[s.length / 2 - 1]]: 'Il y a deux valeurs au milieu : prends leur moyenne.', [croissant(s)[s.length / 2]]: 'Il y a deux valeurs au milieu : prends leur moyenne.' })], pourquoi: whyMed(s), taille: 5 };
    },
    () => { // rang de la médiane
      const N = pick([9, 11, 15, 21, 25, 31]), P = pick([10, 12, 20, 30, 40]);
      return { consigne: 'Où est la médiane ?', html: `${N} valeurs rangées : c’est la {0}<sup>e</sup>.<br>${P} valeurs rangées : elle est entre la {1}<sup>e</sup> et la {2}<sup>e</sup>.`, trous: [nb((N + 1) / 2), nb(P / 2), nb(P / 2 + 1)], pourquoi: `(${N} + 1) ÷ 2 = ${(N + 1) / 2} ; ${P} ÷ 2 = ${P / 2}, et la suivante.`, taille: 3 };
    },
    () => { // avec les ballons empilés
      const S = saison(pick([9, 11, 13]), 4);
      return { consigne: 'Un ballon = un match. Trouve la médiane.', html: `${ballons(S)}Nombre de matchs : {0}<br>Médiane : {1}`, trous: [nb(S.N), nb(mediane(MJ.Stat.deplier(S.v, S.e)))], pourquoi: whyMedTab(S.v, S.e), taille: 4 };
    },
    () => { // valeur extrême
      const t = croissant(distincts(5, 4, 14)), x = pick([60, 80, 100]);
      return { consigne: 'Une star arrive au club.', html: `Prix des joueurs, en millions d’euros : ${t.join(' ; ')}<br>Médiane : {0}<br>Le joueur à ${t[4]} est remplacé par une star à ${x}. Nouvelle médiane : {1}`, trous: [nb(t[2]), nb(t[2])], pourquoi: `La valeur du milieu reste ${t[2]} : la médiane n’est pas influencée par les valeurs extrêmes.`, taille: 4 };
    },
    () => pick([
      { consigne: 'Complète la définition.', html: 'La médiane d’une série {0} la partage en deux groupes de même {1}.', trous: [mot(['rangée']), mot(['effectif'])], etiquettes: ['rangée', 'effectif', 'moyenne'], pourquoi: 'Autant de valeurs avant qu’après la médiane.', taille: 9 },
      { consigne: 'Interprète.', html: 'La médiane des buts de Nora est 4. Dans au moins la {0} des matchs, Nora a marqué 4 buts ou {1}.', trous: [mot(['moitié']), mot(['plus'])], etiquettes: ['moitié', 'totalité', 'plus', 'jamais'], pourquoi: 'Au moins la moitié des valeurs sont supérieures ou égales à la médiane.', taille: 9 },
      { consigne: 'Qui dit la vérité ?', html: 'Salaires du club : 1 600 € ; 1 650 € ; 1 700 € ; 1 750 € ; 8 300 €.<br>3 000 € est la {0}. 1 700 € est la {1}.', trous: [mot(['moyenne']), mot(['médiane'])], etiquettes: ['moyenne', 'médiane', 'fréquence'], pourquoi: 'La somme est 15 000 €, et 15 000 ÷ 5 = 3 000 €. La valeur du milieu est 1 700 €.', taille: 9 }
    ]),
    () => vf([
      ['Une valeur extrême change beaucoup la moyenne.', true, 'Elle change la somme, donc la moyenne ; la médiane, elle, bouge peu.'],
      ['Pour 3 ; 9 ; 5, la médiane est 9.', false, 'Il faut ranger : 3 ; 5 ; 9. La médiane est 5.'],
      ['La médiane est toujours une valeur de la série.', false, 'La médiane de 4 ; 5 ; 8 ; 9 est 6,5.'],
      ['Deux séries peuvent avoir la même moyenne et des médianes différentes.', true, 'Par exemple 5 ; 5 ; 5 et 1 ; 4 ; 10 : moyenne 5, médianes 5 et 4.'],
      [`Avec 25 valeurs rangées, la médiane est la ${rang(13)}.`, true, direRang(25)]])
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => { const a = serie(MOY, 4), m = serie(MED, 4); return [...a, ...m]; } };
  C.gens = { P1, P2, MOY, MED };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre (0,25 ou 1/4), un pourcentage ou un mot.';
})(window.MJ);
