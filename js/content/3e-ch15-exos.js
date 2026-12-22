/* Exercices (type A) du chapitre 15 de 3e « Probabilités ».
   Un exercice par grande partie du cours (I. Vocabulaire, II. Calculer une probabilité, III. Deux épreuves, IV. Fréquence).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, verifier?, pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées : 3/4 = 6/8 = 0,75 = 75 % = « 3 chances sur 4 » ; 0,33 ou 33 % pour 1/3.
   Calculs simples, à faire de tête. Chaque question montre le sac, la roue ou le tableau dont elle parle. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { nb, egal, contraire, prob, num, mot, FRUITS, compte, contenu, sac, roue, evenements, issues, liste, EXP, epreuve, compter, tableau } = MJ.Proba;
  const C = MJ.CONTENT['3e/ch15'];

  const vraiFaux = v => mot(v ? ['vrai', 'vraie'] : ['faux', 'fausse']);
  const ouiNon = v => mot(v ? ['oui', 'vrai'] : ['non', 'faux']);
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const duo = (dessin, texte) => `<div class="hz-duo">${dessin}<div>${texte}</div></div>`;
  const AIDE = 'Tape une fraction (3/4), un décimal (0,75) ou un pourcentage (75 %).';
  const AIDE_N = 'Tape un nombre.';
  const roue8 = () => roue([1, 2, 3, 4, 5, 6, 7, 8]);
  const vf = (liste3, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: liste3.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: liste3.map(([, v]) => vraiFaux(v)), etiquettes: ['vrai', 'faux'], pourquoi });
  /* Liste d'issues tapée : « 2, 4, 6 » ; « 2 4 6 » ; « 6 et 2 et 4 » */
  const ensemble = L => ({
    rep: L.join(' ; '),
    check: s => {
      const v = [...new Set((String(s).match(/\d+/g) || []).map(Number))];
      if (!v.length) return { ok: false, msg: 'Écris les numéros séparés par des virgules.' };
      const trop = v.filter(x => !L.includes(x)), manque = L.filter(x => !v.includes(x));
      if (!trop.length && !manque.length) return { ok: true };
      return { ok: false, msg: trop.length ? `${trop[0]} ne réalise pas l’événement.` : 'Il manque au moins une issue.' };
    }
  });

  /* ================= Partie I : vocabulaire ================= */
  const P1 = [
    () => ({ consigne: 'Complète les définitions.', html: 'Une expérience {0} est une expérience dont on ne peut pas prévoir le résultat.<br>Chaque résultat possible s’appelle une {1}.<br>Un {2} est un ensemble d’issues.',
      trous: [mot(['aléatoire', 'aleatoire']), mot(['issue']), mot(['événement', 'evenement'])], etiquettes: ['aléatoire', 'issue', 'événement', 'fréquence'], pourquoi: 'Lancer un dé est une expérience aléatoire ; « 4 » est une issue ; « obtenir un nombre pair » est un événement.', taille: 10 }),
    () => ({ consigne: 'Complète les définitions.', html: `Une issue qui réalise un événement est dite {0}.<br>L’événement ${contraire('A')} est l’événement {1} de A.<br>Deux événements qui ne peuvent pas se réaliser en même temps sont {2}.`,
      trous: [mot(['favorable']), mot(['contraire']), mot(['incompatibles', 'incompatible'])], etiquettes: ['favorable', 'contraire', 'incompatibles', 'équiprobables'], pourquoi: `${contraire('A')} se lit « non A » : il est réalisé quand A ne l’est pas.`, taille: 13 }),
    () => { const e = pick(evenements(8)), L = issues(8, e.f);
      return { consigne: 'Quelles issues sont favorables ?', html: duo(roue8(), `On fait tourner la roue.<br>Issues qui réalisent « obtenir ${e.t} » : {0}`), trous: [ensemble(L)], aide: 'Tape les numéros séparés par des virgules, dans l’ordre que tu veux.', taille: 14, pourquoi: `Les issues favorables sont ${liste(L)}.` }; },
    () => { const e = pick(evenements(6)), L = issues(6, x => !e.f(x));
      return { consigne: 'L’événement contraire.', html: `On lance un dé à six faces. A : « obtenir ${e.t} ».<br>Issues qui réalisent ${contraire('A')} : {0}`, trous: [ensemble(L)], aide: 'Tape les numéros séparés par des virgules.', taille: 14, pourquoi: `${contraire('A')} : « obtenir ${e.c} », réalisé par ${liste(L)}.` }; },
    () => { const L = shuffle([['obtenir 7', 'impossible'], ['obtenir moins de 10', 'certain'], ['obtenir 6', 'possible'], ['obtenir un nombre négatif', 'impossible'], ['obtenir un nombre pair ou impair', 'certain'], ['obtenir un multiple de 3', 'possible']]).slice(0, 3);
      return { consigne: 'On lance un dé à six faces : impossible, possible ou certain ?', html: L.map(([t], i) => `« ${t} » : {${i}}`).join('<br>'), trous: L.map(([, r]) => mot([r], { possible: r === 'certain' ? 'C’est même toujours réalisé !' : 'Aucune face ne convient.' })), etiquettes: ['impossible', 'possible', 'certain'], taille: 11,
        pourquoi: 'Impossible : aucune issue favorable. Certain : toutes les issues sont favorables.' }; },
    () => { const [t, c, f] = pick([['tirer une voyelle', 'tirer une consonne', 'tirer un A'], ['tirer un M', 'tirer une autre lettre que M', 'tirer une consonne'], ['tirer une consonne', 'tirer une voyelle', 'tirer un E']]);
      return { consigne: 'On tire au hasard une lettre du mot MATHEMATIQUES.', html: `L’événement contraire de « ${t} » est : {0}`, trous: [mot([c])], etiquettes: shuffle([c, f, 'tirer un Z']), taille: 26, pourquoi: `Quand « ${t} » n’est pas réalisé, c’est « ${c} » qui l’est.` }; },
    () => { const [a, c, v, w] = pick([['tirer un M', 'tirer une consonne', false, 'M est une consonne : les deux se réalisent ensemble.'], ['tirer un A', 'tirer une consonne', true, 'A est une voyelle : impossible de réaliser les deux.'], ['tirer un T', 'tirer une voyelle', true, 'T est une consonne : impossible de réaliser les deux.'], ['tirer un E', 'tirer une voyelle', false, 'E est une voyelle : les deux se réalisent ensemble.']]);
      return { consigne: 'On tire au hasard une lettre du mot MATHEMATIQUES.', html: `« ${a} » et « ${c} » sont-ils incompatibles ? {0}`, trous: [ouiNon(v)], etiquettes: ['oui', 'non'], pourquoi: w }; },
    () => { const [t, n, w] = pick([['On lance une pièce', 2, 'pile et face'], ['On lance un dé à six faces', 6, '1, 2, 3, 4, 5 et 6'], ['On tire une carte dans un jeu de 32 cartes', 32, 'chaque carte est une issue'], ['On tire un jour de la semaine au hasard', 7, 'de lundi à dimanche']]);
      return { consigne: 'Compte les issues.', html: `${t}.<br>Nombre d’issues : {0}`, trous: [num(n)], aide: AIDE_N, pourquoi: `Il y a ${n} issues : ${w}.` }; },
    () => vf(shuffle([['Lancer un dé est une expérience aléatoire', true], ['On connaît d’avance le résultat d’une expérience aléatoire', false], ['« Obtenir pair » et « obtenir impair » sont contraires', true], ['Un événement peut contenir plusieurs issues', true], ['Deux événements incompatibles peuvent se réaliser ensemble', false], ['Avec un dé, « obtenir 3 » et « obtenir un impair » sont incompatibles', false]]).slice(0, 3), 'On connaît les issues possibles d’une expérience aléatoire, mais pas le résultat. « Incompatibles » veut dire « jamais en même temps ».')
  ];

  /* ================= Partie II : calculer une probabilité ================= */
  const urne = () => { const f = shuffle(Object.keys(FRUITS)).slice(0, 3); const [x, y, z] = pick([[5, 3, 2], [4, 7, 9], [6, 3, 1], [4, 4, 2], [2, 1, 2], [10, 6, 4], [2, 5, 1]]); return { f, S: { [f[0]]: x, [f[1]]: y, [f[2]]: z }, n: x + y + z, k: [x, y, z] }; };
  const P2 = [
    () => { const u = urne(), i = rand(0, 2), [f] = [u.f[i]];
      return { consigne: 'On pioche un fruit au hasard, les yeux fermés.', html: duo(sac(u.S), `Le sac contient ${contenu(u.S)}.<br>Nombre total de fruits : {0}<br>P(${FRUITS[f].un}) = {1}`), trous: [num(u.n), prob(u.k[i], u.n)], aide: AIDE, pourquoi: `P(${FRUITS[f].un}) = ${egal(u.k[i], u.n)}.` }; },
    () => { const u = urne(), f = u.f[1];
      return { consigne: 'L’événement contraire.', html: duo(sac(u.S), `Le sac contient ${contenu(u.S)}.<br>P(${FRUITS[f].un}) = {0}<br>P(pas ${FRUITS[f].art}) = {1}`), trous: [prob(u.k[1], u.n), prob(u.n - u.k[1], u.n, { non: true })], aide: AIDE, pourquoi: `${egal(u.k[1], u.n)}, et 1 − ${frac(u.k[1], u.n)} = ${egal(u.n - u.k[1], u.n)}.` }; },
    () => { const u = urne(), s = u.k[0] + u.k[2];
      return { consigne: 'Deux événements incompatibles : on ajoute.', html: duo(sac(u.S), `Le sac contient ${contenu(u.S)}.<br>P(${FRUITS[u.f[0]].un} ou ${FRUITS[u.f[2]].un}) = {0}`), trous: [prob(s, u.n)], aide: AIDE, pourquoi: `${frac(u.k[0], u.n)} + ${frac(u.k[2], u.n)} = ${egal(s, u.n)}.` }; },
    () => { const e = pick(evenements(8)), L = issues(8, e.f);
      return { consigne: 'La roue est équilibrée.', html: duo(roue8(), `P(obtenir ${e.t}) = {0}`), trous: [prob(L.length, 8)], aide: AIDE, pourquoi: `Issues favorables : ${liste(L)}. Donc ${egal(L.length, 8)}.` }; },
    () => { const [k, n] = pick([[3, 4], [2, 5], [1, 2], [7, 10], [1, 4], [3, 5], [9, 20], [12, 25]]);
      return { consigne: 'Écris la même probabilité de deux autres façons.', html: `${frac(k, n)} = {0} en écriture décimale<br>${frac(k, n)} = {1} %`, trous: [prob(k, n, { forme: 'decimal' }), prob(k, n, { forme: 'pourcent' })], aide: AIDE_N, pourquoi: `${k} ÷ ${n} = ${nb(k / n)}, c’est-à-dire ${nb(100 * k / n)} %.` }; },
    () => { const p = pick([.35, .15, .4, .05, .62, .8]);
      return { consigne: 'Utilise l’événement contraire.', html: `P(A) = ${nb(p)}, donc P(${contraire('A')}) = {0}`, trous: [prob(Math.round((1 - p) * 100), 100, { non: true })], aide: AIDE, pourquoi: `1 − ${nb(p)} = ${nb(1 - p)}.` }; },
    () => { const [t, k] = pick([['un cœur', 8], ['un roi', 4], ['le roi de cœur', 1], ['une carte qui n’est pas un roi', 28], ['une carte rouge', 16]]);
      return { consigne: 'On tire une carte dans un jeu de 32 cartes.', html: `Il y a 4 couleurs (cœur, carreau, trèfle, pique) de 8 cartes : 7, 8, 9, 10, valet, dame, roi, as. Cœur et carreau sont rouges.<br>P(${t}) = {0}`, trous: [prob(k, 32)], aide: AIDE, pourquoi: `${k} carte${k > 1 ? 's' : ''} sur 32 : ${egal(k, 32)}.` }; },
    () => { const [n, p] = pick([[20, .35], [20, .4], [10, .3], [50, .2], [40, .25], [30, .5]]), k = Math.round(n * p);
      return { consigne: 'Retrouve la composition du sac.', html: `Un sac contient ${n} fruits : des mangues et des bananes. P(mangue) = ${nb(p)}.<br>Nombre de mangues : {0}<br>Nombre de bananes : {1}`, trous: [num(k), num(n - k)], aide: AIDE_N, pourquoi: `${nb(p)} × ${n} = ${k} mangues, et ${n} − ${k} = ${n - k} bananes.` }; },
    () => { const [a, c] = pick([[.5, .3], [.25, .5], [.2, .2], [.1, .6], [.45, .35]]), r = Math.round((1 - a - c) * 100);
      return { consigne: 'La somme de toutes les probabilités vaut 1.', html: `Un totem lance un sort au hasard : pluie, soleil ou vent.<br>P(pluie) = ${nb(a)} ; P(soleil) = ${nb(c)} ; P(vent) = {0}`, trous: [prob(r, 100)], aide: AIDE, pourquoi: `1 − ${nb(a)} − ${nb(c)} = ${nb(r / 100)}.` }; },
    () => vf(shuffle([['Une probabilité peut valoir 1,2', false], ['Si P(A) = 0,35, alors P(non A) = 0,65', true], ['Un événement impossible a pour probabilité 0', true], ['Avec un dé équilibré, 6 est moins probable que 1', false], ['Après cinq fois pile, face est plus probable', false], ['Un événement certain a pour probabilité 1', true]]).slice(0, 3), 'Une probabilité est entre 0 et 1, P(non A) = 1 − P(A), les faces d’un dé équilibré sont équiprobables et une pièce n’a pas de mémoire.'),
    () => ({ consigne: 'Complète la formule.', html: `Quand les issues sont équiprobables :<br>P(A) = (nombre d’issues {0}) ÷ (nombre {1} d’issues)`, trous: [mot(['favorables', 'favorable'], { contraires: 'On compte les issues qui réalisent A.' }), mot(['total'])], etiquettes: ['favorables', 'total', 'contraires'], pourquoi: 'On compte les issues favorables, puis on divise par le nombre total d’issues.', taille: 10 })
  ];

  /* ================= Partie III : expériences à deux épreuves ================= */
  const deux = cle => () => {
    const { E, ev, fav, n } = epreuve(cle);
    return { consigne: E.nom, html: `<p class="hz-enonce">${E.intro}</p>${duo(tableau(E), `Nombre d’issues : {0}<br>P(${ev.t}) = {1}`)}`, trous: [num(n, E.sansRemise ? { 16: 'Les cases barrées ne comptent pas.' } : {}), prob(fav, n)], aide: AIDE,
      pourquoi: `${fav} case${fav > 1 ? 's' : ''} favorable${fav > 1 ? 's' : ''} sur ${n} : ${egal(fav, n)}.` };
  };
  /* Compléter trois cases du tableau, puis une probabilité */
  const completer = cle => () => {
    const { E, ev, fav, n } = epreuve(cle), nL = E.lignes.length, nC = E.cols.length;
    const T = shuffle(Array.from({ length: nL * nC }, (_, k) => k)).slice(0, 3).sort((a, b) => a - b);
    return { consigne: 'Complète le tableau à double entrée, puis calcule.', html: `<p class="hz-enonce">${E.intro}</p>${duo(tableau(E, { cell: (i, j, t) => { const k = T.indexOf(i * nC + j); return k < 0 ? t : `{${k}}`; } }), `P(${ev.t}) = {3}`)}`,
      trous: [...T.map(k => num(E.val(Math.floor(k / nC), k % nC))), prob(fav, n)], aide: AIDE, taille: 3, pourquoi: `Il y a ${n} cases, dont ${fav} favorable${fav > 1 ? 's' : ''} : ${egal(fav, n)}.` };
  };
  const P3 = [
    deux('piece'), deux('roue'), deux('menu'), deux('cadenas'), deux('sans22'), deux('sans31'), deux('chifoumi'), deux('somme6'), completer('somme4'), completer('produit4'),
    () => { const [a, c, t] = pick([[6, 6, 'On lance deux dés à six faces'], [3, 2, 'On tourne une roue à 3 secteurs, puis on lance une pièce'], [4, 3, 'On choisit un sentier parmi 4, puis une pirogue parmi 3'], [6, 2, 'On lance un dé à six faces, puis une pièce']]);
      return { consigne: 'Combien de cases dans le tableau ?', html: `${t}.<br>Nombre d’issues : {0}`, trous: [num(a * c, { [a + c]: 'On multiplie : chaque ligne du tableau a autant de cases qu’il y a de colonnes.' })], aide: AIDE_N, pourquoi: `Le tableau a ${a} lignes et ${c} colonnes : ${a} × ${c} = ${a * c} issues.` }; },
    () => { const E = EXP.somme4(), alex = pick([[5, 6], [4, 5], [2, 3, 4], [5, 7]]), f = (i, j) => alex.includes(E.val(i, j)), { fav, n } = compter(E, { f });
      return { consigne: 'Le jeu est-il équitable ?', html: `<p class="hz-enonce">${E.intro} Alex gagne si la somme est ${liste(alex).replace(' et ', ' ou ')} ; sinon, c’est Sam.</p>${duo(tableau(E), 'P(Alex gagne) = {0}<br>Le jeu est-il équitable ? {1}')}`, trous: [prob(fav, n), ouiNon(2 * fav === n)], aide: 'Tape une probabilité, puis oui ou non.', pourquoi: `Alex gagne dans ${fav} cases sur 16, Sam dans ${n - fav} : le jeu ${2 * fav === n ? 'est' : 'n’est pas'} équitable.` }; }
  ];

  /* ================= Partie IV : fréquence et probabilité ================= */
  const P4 = [
    () => { const [k, n, t] = pick([[620, 1000, 'une punaise : elle tombe 620 fois pointe en l’air'], [350, 1000, 'un coquillage : il tombe 350 fois sur le dos'], [90, 200, 'une noix fendue : elle tombe 90 fois côté creux'], [400, 500, 'un bouchon : il tombe 400 fois sur le côté']]);
      return { consigne: 'Estime la probabilité par la fréquence.', html: `On lance ${nb(n)} fois ${t}.<br>Fréquence : {0}<br>On peut donc estimer la probabilité à environ {1}.`, trous: [prob(k, n), prob(k, n)], aide: AIDE, pourquoi: `${nb(k)} ÷ ${nb(n)} = ${nb(k / n)}. Sur un grand nombre d’essais, la fréquence est proche de la probabilité.` }; },
    () => { const f = pick([.25, .3, .4]), n = pick([1000, 2000, 3000]), k = Math.round(f * n);
      return { consigne: 'Le dé du sorcier est-il truqué ?', html: `On lance un dé ${nb(n)} fois : le 6 sort ${nb(k)} fois.<br>Fréquence du 6 : {0}<br>Pour un dé équilibré, on attend environ 0,17. Ce dé semble-t-il truqué ? {1}`, trous: [prob(k, n), ouiNon(true)], aide: 'Tape une fréquence, puis oui ou non.', pourquoi: `${nb(k)} ÷ ${nb(n)} = ${nb(f)}, bien loin de ${frac(1, 6)} ≈ 0,17 : le dé est sans doute truqué.` }; },
    () => { const e = [98, 102, 95, 104, 99, 102];
      return { consigne: 'Lina lance 600 fois un dé.', html: `<div class="hz-tab-wrap"><table class="hz-tab"><tr><th>Face</th>${e.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr><tr><th>Effectif</th>${e.map(x => `<td>${x}</td>`).join('')}</tr></table></div>Fréquence du 6 : {0}<br>Le dé semble-t-il équilibré ? {1}`, trous: [prob(102, 600), ouiNon(true)], aide: 'Tape une fréquence, puis oui ou non.', pourquoi: `102 ÷ 600 = 0,17, très proche de ${frac(1, 6)} ≈ 0,167. Les six faces sortent à peu près autant.` }; },
    () => { const [n, k, d, t] = pick([[600, 100, 6, 'un dé équilibré : combien de 6'], [1000, 500, 2, 'une pièce équilibrée : combien de pile'], [300, 50, 6, 'un dé équilibré : combien de 1'], [2000, 1000, 2, 'une pièce équilibrée : combien de face']]);
      return { consigne: 'Prévoir un résultat.', html: `On lance ${nb(n)} fois ${t} peut-on espérer, environ ? {0}`, trous: [num(k)], aide: AIDE_N, pourquoi: `${frac(1, d)} de ${nb(n)}, c’est ${nb(n)} ÷ ${d} = ${nb(k)}. Le nombre exact dépend du hasard.` }; },
    () => ({ consigne: 'Complète la loi des grands nombres.', html: 'Quand on répète un {0} nombre de fois une expérience aléatoire, la {1} d’un événement se rapproche de sa {2}.', trous: [mot(['grand', 'très grand']), mot(['fréquence', 'frequence'], { probabilité: 'La probabilité ne change pas : c’est la fréquence observée qui varie.' }), mot(['probabilité', 'probabilite'], { fréquence: 'La fréquence est ce qu’on observe.' })], etiquettes: ['grand', 'petit', 'fréquence', 'probabilité'], pourquoi: 'La fréquence observée se rapproche de la probabilité quand le nombre d’essais est grand.', taille: 11 }),
    () => { const n = pick([20, 50, 10, 25]), k = rand(2, n - 2);
      return { consigne: 'Calcule une fréquence.', html: `Le singe pioche ${n} fois dans un sac, en remettant le fruit à chaque fois. Il obtient ${k} mangues.<br>Fréquence des mangues : {0}`, trous: [prob(k, n)], aide: AIDE, pourquoi: `${k} ÷ ${n} = ${nb(k / n)}.` }; },
    () => { const p = rand(2, 8), k = p * 100 + pick([-14, 9, 12, -8]);
      return { consigne: 'Que contient le sac mystère ?', html: duo(sac({}, { ferme: true }), `Il y a 10 fruits dans le sac : des mangues et des bananes. On pioche 1 000 fois, en remettant le fruit : on obtient ${k} mangues.<br>Nombre de mangues le plus probable : {0}`), trous: [num(p)], aide: AIDE_N, pourquoi: `La fréquence ${nb(k / 1000)} est proche de ${nb(p / 10)} = ${frac(p, 10)} : il y a sans doute ${p} mangue${p > 1 ? 's' : ''}.` }; },
    () => { const n = pick([600, 300, 900]), g = n / 3;
      return { consigne: 'Le jeu de la fête du village.', html: `La probabilité de gagner est ${frac(1, 3)}. Le jeu coûte 1 € et rapporte 3 € si on gagne. Sur ${n} parties :<br>nombre de parties gagnées, environ : {0}<br>somme reversée par le forain, environ : {1} €`, trous: [num(g), num(3 * g)], aide: AIDE_N, pourquoi: `${n} ÷ 3 = ${g} parties gagnées ; ${g} × 3 € = ${3 * g} €. Le forain encaisse ${n} € : en moyenne, il ne gagne rien.` }; },
    () => vf(shuffle([['Sur 10 lancers, la fréquence est toujours égale à la probabilité', false], ['Sur 10 000 lancers, la fréquence est proche de la probabilité', true], ['Une pièce équilibrée peut donner 7 fois pile sur 10', true], ['La probabilité d’obtenir pile change après cinq piles', false], ['On peut estimer une probabilité inconnue par une fréquence', true], ['7 piles sur 10 lancers prouvent que la pièce est truquée', false]]).slice(0, 3), 'Il faut un très grand nombre d’essais pour que la fréquence soit proche de la probabilité. Sur 10 essais, tout peut arriver.')
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8) };
  C.aideSaisie = AIDE;
})(window.MJ);
