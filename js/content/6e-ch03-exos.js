/* Exercices (type A) du chapitre 3 de 6e « Notion de multiple et de diviseur » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices et ses questions flash. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 1070 = 1 070 ; listes dans n'importe quel ordre ; oui/non ou vrai/faux ;
   majuscules, accents et pluriels ignorés. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { diviseurs, fmt, ent, unNombre, liste, ouiNon, ppcm, pgcd } = MJ.Arith;
  const { critere, egalite, paires, communs, multiples, division } = MJ.Mult;
  const { mot, vraiFaux } = MJ.Dec;
  const C = MJ.CONTENT['6e/ch03'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const AIDE_LISTE = 'Tape les nombres séparés par des points-virgules (1 ; 2 ; 3), dans l’ordre que tu veux.';
  const ON = ['oui', 'non'];
  const s = n => (n > 1 ? 's' : '');

  /* ================= Partie I : la division euclidienne ================= */
  const P1 = [
    () => {
      const { d, q, r, n } = division(3, 9, 4, 10);
      return { consigne: 'Quotient et reste.', html: `${n} = ${d} × {0} + {1} &nbsp; avec un reste plus petit que ${d}`,
        trous: [ent(q, { [q - 1]: 'Tu peux encore faire une part de plus.', [q + 1]: `${d} × ${q + 1} dépasse ${n}.` }), ent(r, { [r + d]: `Le reste doit être plus petit que ${d}.` })],
        pourquoi: `${d} × ${q} = ${d * q} et ${n} − ${d * q} = ${r}.`, taille: 3 };
    },
    () => { // les mots de la division
      const { d, q, r, n } = division(4, 9, 10, 15);
      const [val, nom] = pick([[n, 'dividende'], [d, 'diviseur'], [q, 'quotient'], [r, 'reste']]);
      return { consigne: 'Les mots de la division.', html: `Voici la division euclidienne de ${n} par ${d} :<br>${n} = ${d} × ${q} + ${r}<br>Le {0} est ${val}.`, trous: [mot([nom])], etiquettes: ['dividende', 'diviseur', 'quotient', 'reste'],
        pourquoi: `Dividende ${n}, diviseur ${d}, quotient ${q}, reste ${r}.`, taille: 9 };
    },
    () => { // les cartes
      const d = pick([4, 5, 6]), q = rand(5, 10), r = rand(1, d - 1), n = d * q + r;
      return { consigne: 'La distribution.', html: `On distribue ${n} cartes à ${d} joueurs, le plus possible et en parts égales.<br>Chacun reçoit {0} cartes et il en reste {1}.`, trous: [ent(q), ent(r)], pourquoi: `${n} = ${d} × ${q} + ${r}.`, taille: 3 };
    },
    () => { // boîtes pleines
      const [d, quoi, dans] = pick([[6, 'gâteaux', 'boîtes'], [10, 'macarons', 'boîtes'], [5, 'joueurs', 'équipes'], [8, 'roses', 'bouquets']]), q = rand(3, 9), r = rand(1, d - 1), n = d * q + r;
      return { consigne: 'Des groupes complets.', html: `Avec ${n} ${quoi}, combien ${dans === 'équipes' ? 'd’' : 'de '}${dans} ${dans === 'bouquets' ? 'complets' : 'complètes'} de ${d} peut-on faire ? {0}<br>Combien de ${quoi} restent ? {1}`, trous: [ent(q, { [q + 1]: 'Le dernier groupe ne serait pas complet.' }), ent(r)], pourquoi: `${n} = ${d} × ${q} + ${r}.`, taille: 3 };
    },
    () => { // arrondir au-dessus
      const [d, a, b] = pick([[5, 'élèves partent en voiture. Chaque voiture transporte', 'élèves. Combien faut-il de voitures'], [10, 'élèves partent en minibus. Chaque minibus transporte', 'élèves. Combien faut-il de minibus'], [4, 'amis montent dans une grande roue. Chaque nacelle a', 'places. Combien faut-il de nacelles']]), q = rand(3, 9), r = rand(1, d - 1), n = d * q + r;
      return { consigne: 'Il faut de la place pour tout le monde.', html: `${n} ${a} ${d} ${b} ? {0}`, trous: [ent(q + 1, { [q]: `Avec ${q}, il reste encore ${r} personne${s(r)} sans place.` })],
        pourquoi: `${n} = ${d} × ${q} + ${r} : ${q} ne suffisent pas, il en faut ${q + 1}.`, taille: 3 };
    },
    () => { // heures et minutes
      const n = pick([75, 80, 90, 100, 130, 135, 145, 150, 190]);
      return { consigne: 'Convertis avec la division par 60.', html: `${n} minutes = {0} h {1} min`, trous: [ent(Math.floor(n / 60)), ent(n % 60, { [n - 60]: 'Il reste plus de 60 minutes : tu peux faire une heure de plus.' })], pourquoi: `${egalite(n, 60)}.`, taille: 3 };
    },
    () => { // semaines et jours
      const n = pick([15, 17, 23, 30, 31, 40, 50, 60]);
      return { consigne: 'Convertis avec la division par 7.', html: `${n} jours = {0} semaines et {1} jour${s(n % 7)}`, trous: [ent(Math.floor(n / 7)), ent(n % 7, { [n % 7 + 7]: 'Tu peux faire une semaine de plus.' })], pourquoi: `${egalite(n, 7)}.`, taille: 3 };
    },
    () => { // reste possible ?
      const d = rand(4, 9), r = d + rand(-2, 2), ok = r < d;
      return { consigne: 'Ce reste est-il possible ?', html: `Quand on divise par ${d}, peut-on avoir un reste égal à ${r} ? {0}`, trous: [ouiNon(ok, `Compare ${r} et ${d}.`)], etiquettes: ON, pourquoi: `Le reste est toujours strictement inférieur au diviseur, et ${r} ${ok ? '&lt;' : r === d ? '=' : '&gt;'} ${d}.`, taille: 5 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'dividende = diviseur × {0} + {1}', trous: [mot(['quotient'], { reste: 'Le reste s’ajoute à la fin.' }), mot(['reste'])], etiquettes: shuffle(['quotient', 'reste', 'dividende']), pourquoi: 'Par exemple 52 = 5 × 10 + 2.', taille: 9 }),
    () => ({ consigne: 'Complète la règle.', html: 'Dans une division euclidienne, le reste est toujours strictement {0} au {1}.', trous: [mot(['inférieur', 'plus petit']), mot(['diviseur'], { dividende: 'On compare le reste au nombre par lequel on divise.' })], etiquettes: shuffle(['inférieur', 'supérieur', 'diviseur', 'dividende']), pourquoi: 'Sinon, on pourrait encore faire une part de plus !', taille: 10 }),
    () => { // bonne ou mauvaise égalité (exercice 2)
      const [t, n, d, ok, why] = pick([['47 = 5 × 9 + 2', 47, 5, true, '2 &lt; 5 : le quotient est 9 et le reste est 2.'], ['50 = 7 × 6 + 8', 50, 7, false, '8 &gt; 7 : le reste est trop grand. 50 = 7 × 7 + 1.'], ['63 = 9 × 7 + 0', 63, 9, true, 'Le reste est nul : le partage tombe juste.'], ['38 = 4 × 8 + 6', 38, 4, false, '6 &gt; 4 : le reste est trop grand. 38 = 4 × 9 + 2.']]);
      return { consigne: 'Bonne ou mauvaise égalité ?', html: `L’égalité ${t} est juste.<br>Est-ce la division euclidienne de ${n} par ${d} ? {0}`, trous: [ouiNon(ok, `Compare le reste et ${d}.`)], etiquettes: ON, pourquoi: why, taille: 5 };
    }
  ];

  /* ================= Partie II : multiples et diviseurs ================= */
  const P2 = [
    () => {
      const [x, y] = pick([[7, 9], [8, 7], [6, 9], [9, 8], [6, 7], [5, 8]]), n = x * y;
      return { consigne: 'Multiple ou diviseur ?', html: `${n} = ${x} × ${y}, donc ${n} est un {0} de ${x}, et ${x} est un {1} de ${n}.`,
        trous: [mot(['multiple'], { diviseur: 'Le résultat du produit est le multiple.' }), mot(['diviseur'], { multiple: `${x} divise ${n}.` })], etiquettes: ['multiple', 'diviseur'], pourquoi: `On dit aussi que ${n} est divisible par ${x}.`, taille: 9 };
    },
    () => {
      const [x, y, r] = pick([[9, 63, 'diviseur'], [80, 8, 'multiple'], [56, 7, 'multiple'], [5, 45, 'diviseur'], [1, 12, 'diviseur'], [0, 6, 'multiple']]);
      return { consigne: 'Multiple ou diviseur ?', html: `${x} est un {0} de ${y}.`, trous: [mot([r])], etiquettes: ['multiple', 'diviseur'], pourquoi: r === 'diviseur' ? `${y} = ${x} × ${y / x}.` : `${x} = ${y} × ${x / y}.`, taille: 9 };
    },
    () => {
      const [t, ok, why] = pick([['72 est un multiple de 8', true, '72 = 8 × 9.'], ['9 est un diviseur de 81', true, '81 = 9 × 9.'], ['45 est divisible par 6', false, '45 = 6 × 7 + 3 : le reste n’est pas nul.'], ['4 est un diviseur de 100', true, '100 = 4 × 25.'], ['8 est un diviseur de 60', false, '60 = 8 × 7 + 4.'],
        ['4 est un multiple de 20', false, 'C’est 20 qui est un multiple de 4 : 20 = 4 × 5.'], ['1 est un diviseur de tous les nombres', true, 'Tout nombre s’écrit 1 × lui-même.'], ['0 est un multiple de 7', true, '0 = 7 × 0.']]);
      return { consigne: 'Vrai ou faux ?', html: `${t} : {0}`, trous: [vraiFaux(ok)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => {
      const d = rand(3, 9), ok = Math.random() < .5, n = d * rand(4, 10) + (ok ? 0 : rand(1, d - 1));
      return { consigne: 'Dans la table ?', html: `${n} est-il un multiple de ${d} ? {0}`, trous: [ouiNon(ok, `Récite la table de ${d}.`)], etiquettes: ON, pourquoi: critere(n, d).replace(/^Le chiffre.*$/, `${egalite(n, d)}.`), taille: 5 };
    },
    () => { // trois multiples
      const k = rand(3, 9);
      return { consigne: 'Les premiers multiples.', html: `Les quatre premiers multiples non nuls de ${k} : {0}`, trous: [liste(multiples(k, 4), { trop: t => (t.includes(0) ? '0 est un multiple, mais on demande les multiples non nuls.' : `${t[0]} n’est pas dans la liste attendue.`) })], aide: AIDE_LISTE, pourquoi: `C’est la table de ${k} : ${multiples(k, 4).join(' ; ')}.`, taille: 16 };
    },
    () => { // multiple entre deux nombres
      const k = pick([6, 7, 8, 9]), m = k * rand(4, 9), a = m - rand(1, k - 1);
      return { consigne: 'Cherche le multiple.', html: `Le multiple de ${k} compris entre ${a} et ${a + k} est {0}.`, trous: [unNombre(x => x === m, m, x => (x % k ? `${x} n’est pas un multiple de ${k}.` : `${x} n’est pas entre ${a} et ${a + k}.`))], pourquoi: `${m} = ${k} × ${m / k}.`, taille: 4 };
    },
    () => { // paires
      const [n, x, y] = pick([[30, 3, 5], [24, 3, 4], [36, 4, 2], [28, 2, 4], [40, 5, 4], [42, 6, 3]]);
      return { consigne: 'Les diviseurs vont par paires.', html: `${n} = ${x} × {0} &nbsp; et &nbsp; ${n} = ${y} × {1}`, trous: [ent(n / x), ent(n / y)], pourquoi: `Donc ${x}, ${n / x}, ${y} et ${n / y} sont des diviseurs de ${n}.`, taille: 3 };
    },
    ...[[10, 12, 18, 20], [15, 16, 25, 28, 30]].map(l => () => { // tous les diviseurs
      const n = pick(l);
      return { consigne: 'La liste complète.', html: `Tous les diviseurs de ${n} : {0}`, trous: [liste(diviseurs(n), { aide: 'Cherche-les par paires : 1 × …, 2 × …, 3 × …', trop: t => `${t.join(' ; ')} : pas un diviseur de ${n}.` })], aide: AIDE_LISTE,
        pourquoi: `Par paires : ${paires(n).map(p => p.join(' × ')).join(' ; ')}. Donc ${diviseurs(n).join(' ; ')}.`, taille: 20 };
    }),
    () => { // le potager
      const n = pick([18, 20, 24, 30]), k = pick([3, 4, 5, 6, 7]), ok = n % k === 0;
      return { consigne: 'Le potager.', html: `Un jardinier a ${n} plants de tomates. Peut-il les planter en ${k} rangées complètes, toutes pareilles ? {0}`, trous: [ouiNon(ok, `${n} est-il divisible par ${k} ?`)], etiquettes: ON, pourquoi: `${egalite(n, k)}${ok ? '' : ' : le reste n’est pas nul'}.`, taille: 5 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'Quand le {0} d’une division euclidienne est nul, on dit que le dividende est {1} par le diviseur.', trous: [mot(['reste']), mot(['divisible'])], etiquettes: shuffle(['reste', 'quotient', 'divisible', 'diviseur']), pourquoi: '42 = 6 × 7 : le reste est nul, 42 est divisible par 6.', taille: 9 }),
    () => ({ consigne: 'Petite devinette.', html: 'Le nombre qui est un diviseur de tous les nombres est {0}.', trous: [ent(1, { 0: 'On ne peut pas diviser par 0.', 2: '2 ne divise pas les nombres impairs.' })], pourquoi: 'Tout nombre s’écrit 1 × lui-même.', taille: 3 })
  ];

  /* ================= Partie III : critères de divisibilité ================= */
  const NB = [230, 455, 1008, 3333, 98, 345, 1208, 990, 77, 5004, 7385, 358, 1070, 435, 2020, 780, 4375, 6290, 641];
  const P3 = [
    () => {
      const [t, r, e, why] = pick([
        ['Un nombre est divisible par 10 si son chiffre des unités est {0}.', ent(0), ['0', '1', '5'], '780 et 9 000 sont divisibles par 10.'],
        ['Un nombre divisible par 2 est un nombre {0}.', mot(['pair'], { impair: 'Les nombres impairs se terminent par 1, 3, 5, 7 ou 9.' }), ['pair', 'impair'], 'Il se termine par 0, 2, 4, 6 ou 8.'],
        ['Pour savoir si un nombre est divisible par 2, 5 ou 10, on regarde son chiffre des {0}.', mot(['unités', 'unité']), ['unités', 'dizaines', 'centaines'], 'C’est le dernier chiffre du nombre.']]);
      return { consigne: 'Complète le critère.', html: t, trous: [r], etiquettes: e, pourquoi: why, taille: 9 };
    },
    () => ({ consigne: 'Complète le critère.', html: 'Un nombre est divisible par 5 si son chiffre des unités est {0} ou {1}.', verifier: vals => {
      const n = vals.map(x => (/^\d+$/.test(x) ? Number(x) : -1)), ok = [0, 5].includes(n[0]) && [0, 5].includes(n[1]) && n[1] !== n[0];
      return [{ ok }, { ok }];
    }, trous: [ent(0), ent(5)], pourquoi: '435 et 2 020 sont divisibles par 5.', taille: 3 }),
    () => ({ consigne: 'Deux d’un coup.', html: 'Un nombre divisible par 10 est toujours divisible par {0} et par {1}.', verifier: vals => {
      const n = vals.map(x => (/^\d+$/.test(x) ? Number(x) : -1)), ok = [1, 2, 5, 10].includes(n[0]) && [1, 2, 5, 10].includes(n[1]) && n[0] !== n[1];
      return [{ ok, msg: 'Cherche deux nombres différents qui divisent 10.' }, { ok }];
    }, trous: [ent(2), ent(5)], etiquettes: ['2', '3', '4', '5'], pourquoi: 'Il se termine par 0, donc il est divisible par 2 et par 5.', taille: 3 }),
    ...[0, 1].map(() => () => {
      const n = pick(NB), d = pick([2, 5, 10]);
      return { consigne: 'Sans poser de division.', html: `${fmt(n)} est-il divisible par ${d} ? {0}`, trous: [ouiNon(n % d === 0, 'Regarde le chiffre des unités.')], etiquettes: ON, pourquoi: critere(n, d), taille: 5 };
    }),
    () => {
      const n = pick(NB);
      return { consigne: 'Oui ou non ?', html: `Le nombre ${fmt(n)} est-il divisible…<br>par 2 ? {0} &nbsp; par 5 ? {1} &nbsp; par 10 ? {2}`, trous: [2, 5, 10].map(d => ouiNon(n % d === 0)), etiquettes: ON, pourquoi: `Le chiffre des unités de ${fmt(n)} est ${n % 10}.`, taille: 4 };
    },
    () => { // citer dans une liste (exercice du cours)
      const d = pick([2, 5, 10]); let l; do { l = shuffle(NB).slice(0, 5); } while (!l.some(x => x % d === 0) || l.every(x => x % d === 0));
      return { consigne: 'Trie la liste.', html: `Dans la liste ${l.map(fmt).join(' ; ')}, les nombres divisibles par ${d} sont : {0}`, trous: [liste(l.filter(x => x % d === 0), { trop: t => (l.includes(t[0]) ? critere(t[0], d) : 'Choisis seulement des nombres de la liste.') })], aide: AIDE_LISTE, pourquoi: `On regarde le chiffre des unités : ${{ 2: '0, 2, 4, 6 ou 8', 5: '0 ou 5', 10: '0' }[d]}.`, taille: 18 };
    },
    () => { // le chiffre caché (exercice 10)
      const [t, ok, sols] = pick([['divisible par 5 mais pas par 2', n => n % 10 === 5, [5]], ['divisible par 2 et par 5', n => n % 10 === 0, [0]], ['divisible par 5', n => n % 5 === 0, [0, 5]], ['divisible par 10', n => n % 10 === 0, [0]], ['divisible par 2', n => n % 2 === 0, [0, 2, 4, 6, 8]]]), a = rand(11, 98);
      return { consigne: 'Le chiffre caché.', html: `Le nombre ${a}<span class="dg-cache">?</span> est ${t}.<br>Toutes les valeurs possibles du chiffre caché : {0}`, trous: [liste(sols, { trop: x => (x[0] > 9 ? 'Écris seulement le chiffre caché.' : `Avec ${x[0]}, on obtient ${a}${x[0]} : ça ne convient pas.`) })], aide: 'S’il y a plusieurs chiffres possibles, sépare-les par des points-virgules (1 ; 2 ; 3).', pourquoi: `Le dernier chiffre peut être ${sols.join(' ; ')}.`, taille: 10 };
    },
    () => { // billes
      const [n, e] = pick([[45, 2], [38, 2], [65, 5], [52, 5], [70, 10], [84, 10], [126, 2], [130, 5]]), ok = n % e === 0;
      return { consigne: 'Le partage des billes.', html: `Peut-on partager ${n} billes entre ${e} enfants sans reste ? {0}`, trous: [ouiNon(ok, 'Regarde le chiffre des unités.')], etiquettes: ON, pourquoi: critere(n, e), taille: 5 };
    },
    () => { // réponse libre
      const [t, ok, rep] = pick([['divisible par 10', n => n % 10 === 0, 340], ['divisible par 5 mais pas par 2', n => n % 10 === 5, 125], ['divisible par 2 mais pas par 5', n => n % 2 === 0 && n % 5 !== 0, 114]]);
      return { consigne: 'À toi d’inventer !', html: `Écris un nombre de trois chiffres ${t} : {0}`, trous: [unNombre(n => n > 99 && n < 1000 && ok(n), rep, n => (n < 100 || n > 999 ? 'On veut un nombre de trois chiffres.' : `Le chiffre des unités de ${n} est ${n % 10}.`))], pourquoi: `Il y a beaucoup de réponses, par exemple ${rep}.`, taille: 5 };
    },
    () => { // petit défi
      const [t, x, why] = pick([['Le plus grand nombre de deux chiffres divisible par 5 est {0}.', 95, '96, 97, 98 et 99 ne se terminent ni par 0 ni par 5.'], ['Le plus grand nombre de deux chiffres divisible par 2 est {0}.', 98, '99 est impair.'], ['Le nombre divisible par 10 juste après 234 est {0}.', 240, 'Il doit se terminer par 0.'], ['Le nombre divisible par 5 juste après 61 est {0}.', 65, 'Il se termine par 0 ou 5.']]);
      return { consigne: 'Petit défi.', html: t, trous: [ent(x)], pourquoi: why, taille: 5 };
    }
  ];

  /* ================= Partie IV : diviseurs communs et multiples communs ================= */
  const COUPLES = [[12, 18], [20, 30], [10, 15], [12, 8], [18, 24], [16, 20], [14, 21]];
  const MULT = [[2, 3], [3, 4], [4, 6], [3, 5], [6, 8], [6, 9], [4, 10], [2, 5]];
  const P4 = [
    () => { // les listes sont données
      const [a, b] = pick(COUPLES), l = communs(a, b);
      return { consigne: 'Repère les diviseurs communs.', html: `Diviseurs de ${a} : ${diviseurs(a).join(' ; ')}<br>Diviseurs de ${b} : ${diviseurs(b).join(' ; ')}<br>Diviseurs communs : {0}`, trous: [liste(l, { trop: t => `${t[0]} n’est pas dans les deux listes.` })], aide: AIDE_LISTE, pourquoi: `Dans les deux listes : ${l.join(' ; ')}.`, taille: 14 };
    },
    () => {
      const [a, b] = pick([[6, 9], [6, 10], [8, 12], [10, 20], [9, 15], [4, 10]]), l = communs(a, b);
      return { consigne: 'Sans les listes, cette fois.', html: `Tous les diviseurs communs à ${a} et ${b} : {0}`, trous: [liste(l, { aide: 'N’oublie pas 1.', trop: t => `${t[0]} ne divise pas ${a % t[0] ? a : b}.` })], aide: AIDE_LISTE, pourquoi: `Diviseurs de ${a} : ${diviseurs(a).join(' ; ')}. Diviseurs de ${b} : ${diviseurs(b).join(' ; ')}.`, taille: 12 };
    },
    () => { // les bonbons, les bouquets
      const [a, b] = pick([[18, 24], [24, 30], [20, 30], [12, 18], [10, 15]]), g = pgcd(a, b), [x, y, z, art, un] = pick([['sucettes', 'caramels', 'sachets', 'identiques', 'bonbon'], ['roses', 'tulipes', 'bouquets', 'identiques', 'fleur']]);
      return { consigne: 'Le plus possible !', html: `Avec ${a} ${x} et ${b} ${y}, on fait des ${z} tous ${art}, sans qu’il reste un${un === 'fleur' ? 'e' : ''} seul${un === 'fleur' ? 'e' : ''} ${un}. On peut faire au plus {0} ${z}.`,
        trous: [ent(g, Object.fromEntries(communs(a, b).slice(0, -1).map(k => [k, 'C’est possible, mais on peut en faire plus.'])))], pourquoi: `Diviseurs communs à ${a} et ${b} : ${communs(a, b).join(' ; ')}. Le plus grand est ${g}.`, taille: 3 };
    },
    () => {
      const [a, b, g] = pick([[18, 24, 6], [24, 30, 6], [20, 30, 10], [12, 18, 3], [15, 25, 5]]);
      return { consigne: 'Le contenu d’un bouquet.', html: `Avec ${a} roses et ${b} tulipes, on fait ${g} bouquets identiques.<br>Chaque bouquet contient {0} roses et {1} tulipes.`, trous: [ent(a / g), ent(b / g)], pourquoi: `${a} = ${g} × ${a / g} et ${b} = ${g} × ${b / g}.`, taille: 3 };
    },
    () => { // les deux bus
      const [a, b] = pick([[6, 8], [4, 6], [10, 15], [5, 6], [4, 10], [6, 9]]), m = ppcm(a, b);
      return { consigne: 'Les deux bus.', html: `Un bus part toutes les ${a} minutes, un autre toutes les ${b} minutes. Ils partent ensemble à 8 h.<br>Ils repartiront ensemble pour la première fois à 8 h {0}.`, trous: [ent(m, { [a * b]: 'Ils seront ensemble, mais il y a une fois avant.' })], pourquoi: `${m} est le premier multiple commun non nul à ${a} et ${b}.`, taille: 3 };
    },
    () => {
      const [a, b] = pick(MULT), m = ppcm(a, b);
      return { consigne: 'Le premier multiple commun.', html: `Le plus petit multiple non nul commun à ${a} et ${b} est {0}.`, trous: [ent(m, { 0: 'On cherche un multiple non nul.', [a * b]: `${a * b} est un multiple commun, mais il y en a un plus petit.` })], pourquoi: `${m} = ${a} × ${m / a} et ${m} = ${b} × ${m / b}.`, taille: 3 };
    },
    () => {
      const [a, b] = pick([[4, 10], [2, 5], [4, 6], [2, 3], [5, 10], [3, 5]]), m = ppcm(a, b);
      return { consigne: 'Trois multiples communs.', html: `Les trois premiers multiples communs non nuls à ${a} et ${b} : {0}`, trous: [liste(multiples(m, 3), { trop: t => (t[0] === 0 ? 'On cherche des multiples non nuls.' : t[0] % a || t[0] % b ? `${t[0]} n’est pas un multiple de ${t[0] % a ? a : b}.` : 'Prends seulement les trois premiers.') })], aide: AIDE_LISTE, pourquoi: `Ce sont les premiers multiples de ${m} : ${multiples(m, 3).join(' ; ')}.`, taille: 12 };
    },
    () => {
      const [a, b] = pick(MULT), m = ppcm(a, b), ok = Math.random() < .5, n = ok ? m : m + (Math.random() < .5 ? a : b);
      return { consigne: 'Commun ou pas ?', html: `${n} est-il un multiple commun à ${a} et ${b} ? {0}`, trous: [ouiNon(ok, 'Il doit être dans les deux tables.')], etiquettes: ON, pourquoi: `${egalite(n, a)} et ${egalite(n, b)}.`, taille: 5 };
    },
    () => {
      const [a, b] = pick([[12, 18], [20, 30], [15, 20]]), k = pick([2, 3, 4, 5, 6]), ok = a % k === 0 && b % k === 0;
      return { consigne: 'Commun ou pas ?', html: `${k} est-il un diviseur commun à ${a} et ${b} ? {0}`, trous: [ouiNon(ok, 'Il doit diviser les deux nombres.')], etiquettes: ON, pourquoi: `${egalite(a, k)} et ${egalite(b, k)}.`, taille: 5 };
    },
    () => {
      const [t, r] = pick([['Un nombre qui divise à la fois 18 et 24 est un {0} commun à 18 et 24.', 'diviseur'], ['Un nombre qui est à la fois dans la table de 6 et dans celle de 8 est un {0} commun à 6 et 8.', 'multiple']]);
      return { consigne: 'Le bon mot.', html: t, trous: [mot([r])], etiquettes: ['multiple', 'diviseur'], pourquoi: r === 'diviseur' ? '1, 2, 3 et 6 divisent 18 et 24.' : '24 et 48 sont dans les deux tables.', taille: 9 };
    },
    () => { // les deux phares, les nombres mystères
      const [t, x, why] = pick([['Je suis compris entre 40 et 70. Je suis un multiple de 4 et de 6. Je ne suis pas divisible par 5. Je suis {0}.', 48, 'Multiples communs entre 40 et 70 : 48 et 60. Mais 60 est divisible par 5.'], ['Je suis compris entre 20 et 40. Je suis un multiple de 3 et de 5. Je suis {0}.', 30, 'Multiples communs à 3 et 5 : 15 ; 30 ; 45…'], ['Je suis plus grand que 5. Je divise 14 et 21. Je suis {0}.', 7, 'Diviseurs communs à 14 et 21 : 1 et 7.'], ['Je suis compris entre 30 et 50. Je suis un multiple de 6 et de 9. Je suis {0}.', 36, 'Multiples communs à 6 et 9 : 18 ; 36 ; 54…']]);
      return { consigne: 'Le nombre mystère.', html: t, trous: [ent(x)], pourquoi: why, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3, p4: P4 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre entier, avec ou sans espace (1 070 ou 1070).';
})(window.MJ);
