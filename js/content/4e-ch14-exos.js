/* Exercices (type A) du chapitre 14 de 4e « Probabilités » : un exercice par partie de la leçon
   (I. Le vocabulaire du hasard, II. Calculer une probabilité, III. Fréquence et probabilité). Calculs simples, à faire de tête.
   Écritures acceptées : 3/4 = 6/8 = 0,75 = 75 % = « 3 chances sur 4 » ; 0,33 pour 1/3 ; listes d'issues dans n'importe quel ordre. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { nb, egal, contraire, prob, num, mot, evenements, issues, liste } = MJ.Proba;
  const { COUL, contenu, bocal, horloge, egalAngle, ROUES, parquet, casesDes } = MJ.Manoir;
  const C = MJ.CONTENT['4e/ch14'];

  const vraiFaux = v => mot(v ? ['vrai', 'vraie'] : ['faux', 'fausse']);
  const ouiNon = v => mot(v ? ['oui', 'vrai'] : ['non', 'faux']);
  const tirer = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const duo = (dessin, texte) => `<div class="hz-duo">${dessin}<div>${texte}</div></div>`;
  const AIDE = 'Tape une fraction (3/4), un décimal (0,75) ou un pourcentage (75 %).';
  const AIDE_N = 'Tape un nombre.';
  const vf = (L, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: L.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: L.map(([, v]) => vraiFaux(v)), etiquettes: ['vrai', 'faux'], pourquoi: pourquoi || L.map(([, , w]) => w).join(' ') });
  /* Liste d'issues tapée : « 2, 4, 6 » ; « 2 4 6 » ; « 6 et 2 et 4 » */
  const ensemble = L => ({
    rep: L.join(' ; '),
    check: s => {
      const v = [...new Set((String(s).match(/\d+/g) || []).map(Number))];
      if (!v.length) return { ok: false, msg: 'Écris les nombres séparés par des virgules.' };
      const trop = v.filter(x => !L.includes(x)), manque = L.filter(x => !v.includes(x));
      if (!trop.length && !manque.length) return { ok: true };
      return { ok: false, msg: trop.length ? `${trop[0]} ne réalise pas cet événement.` : 'Il manque au moins une issue.' };
    }
  });

  /* ================= Partie I : le vocabulaire du hasard ================= */
  const P1 = [
    () => ({ consigne: 'Complète les définitions.', html: 'Dans une expérience {0}, on connaît tous les résultats possibles, mais on ne peut pas prévoir le résultat.<br>Chaque résultat possible est une {1}.<br>Un {2} est constitué d’une ou de plusieurs issues.',
      trous: [mot(['aléatoire']), mot(['issue']), mot(['événement'])], etiquettes: shuffle(['aléatoire', 'issue', 'événement', 'fréquence']), taille: 10, pourquoi: 'Lancer un dé est une expérience aléatoire, « 4 » est une issue, « obtenir un nombre pair » est un événement.' }),
    () => ({ consigne: 'Complète les définitions.', html: 'Un événement {0} ne peut pas se réaliser.<br>Un événement {1} se réalise toujours.<br>L’événement {2} de A se réalise quand A ne se réalise pas.',
      trous: [mot(['impossible']), mot(['certain']), mot(['contraire'])], etiquettes: shuffle(['impossible', 'certain', 'contraire', 'probable']), taille: 11, pourquoi: `Le contraire de A se note ${contraire('A')} ou « non A ».` }),
    () => { const e = pick(evenements(8)), L = issues(8, e.f);
      return { consigne: 'On lance un dé équilibré à 8 faces, numérotées de 1 à 8.', html: `Issues qui réalisent « obtenir ${e.t} » :<br>{0}`, trous: [ensemble(L)], aide: 'Tape les nombres séparés par des virgules, dans l’ordre que tu veux.', taille: 16, pourquoi: `${L.length > 1 ? 'Les issues sont' : 'La seule issue est'} ${liste(L)}.` }; },
    () => { const e = pick(evenements(6)), L = issues(6, x => !e.f(x));
      return { consigne: 'On lance un dé équilibré à 6 faces.', html: `A : « obtenir ${e.t} ».<br>Issues qui réalisent le contraire ${contraire('A')} : {0}`, trous: [ensemble(L)], aide: 'Tape les nombres séparés par des virgules.', taille: 16, pourquoi: `${contraire('A')} : « obtenir ${e.c} », réalisé par ${liste(L)}.` }; },
    () => { const [m, n, L, w] = pick([['HASARD', 5, 'H, A, S, R et D', 'A apparaît deux fois, mais c’est la même issue.'], ['MANOIR', 6, 'M, A, N, O, I et R', 'Toutes les lettres sont différentes.'], ['GRENIER', 5, 'G, R, E, N et I', 'R et E apparaissent deux fois.'], ['BONBON', 3, 'B, O et N', 'Chaque lettre apparaît deux fois.'], ['CARAMEL', 6, 'C, A, R, M, E et L', 'A apparaît deux fois, mais c’est la même issue.']]);
      return { consigne: `On tire au hasard une lettre du mot ${m}.`, html: 'On regarde quelle lettre est sortie.<br>Nombre d’issues possibles : {0}', trous: [num(n, { [m.length]: 'Une lettre qui se répète ne donne qu’une seule issue.' })], aide: AIDE_N, pourquoi: `Les issues sont ${L}. ${w}` }; },
    () => { const L = shuffle([['obtenir au moins 5', '4 ou moins'], ['obtenir plus de 2', '1 ou 2'], ['obtenir un nombre pair', 'un nombre impair'], ['obtenir au moins 2', '1'], ['obtenir 6', '5 ou moins']]).slice(0, 3), autres = ['5 ou moins', '1 ou 2', '3 ou plus'].filter(x => !L.some(l => l[1] === x));
      return { consigne: 'Avec un dé à 6 faces, retrouve l’événement contraire.', html: L.map(([t], i) => `Le contraire de « ${t} » est « obtenir {${i}} ».`).join('<br>'), trous: L.map(([, r]) => mot([r])), etiquettes: shuffle([...L.map(l => l[1]), autres[0]]), taille: 16, pourquoi: 'L’événement et son contraire se partagent toutes les issues, sans en oublier et sans en répéter.' }; },
    () => { const L = shuffle([['obtenir 3', 'ni l’un ni l’autre'], ['obtenir un nombre positif', 'certain'], ['obtenir un multiple de 9', 'impossible'], ['obtenir un nombre supérieur à 5', 'ni l’un ni l’autre'], ['obtenir 0', 'impossible'], ['obtenir moins de 9', 'certain']]).slice(0, 3);
      return { consigne: 'On lance un dé à 8 faces, numérotées de 1 à 8 : certain, impossible ou ni l’un ni l’autre ?', html: L.map(([t], i) => `« ${t} » : {${i}}`).join('<br>'), trous: L.map(([, r]) => mot([r, ...(r.startsWith('ni') ? ['ni l un ni l autre', 'possible'] : [])])), etiquettes: ['certain', 'impossible', 'ni l’un ni l’autre'], taille: 17, pourquoi: 'Certain : toutes les faces conviennent. Impossible : aucune face ne convient.' }; },
    () => { const r = rand(1, 6), L = shuffle([['obtenir un nombre pair', r % 2 === 0], ['obtenir au moins 4', r >= 4], ['obtenir un multiple de 3', r % 3 === 0], ['obtenir moins de 3', r < 3], ['obtenir un nombre premier', [2, 3, 5].includes(r)]]).slice(0, 3);
      return { consigne: `On lance un dé : on obtient ${r}. L’événement est-il réalisé ?`, html: L.map(([t], i) => `« ${t} » : {${i}}`).join('<br>'), trous: L.map(([, v]) => ouiNon(v)), etiquettes: ['oui', 'non'], pourquoi: `Un événement est réalisé quand l’issue obtenue, ici ${r}, en fait partie.` }; },
    () => vf(shuffle([['Lancer un dé est une expérience aléatoire', true, 'On ne peut pas prévoir le résultat d’un dé.'], ['Un événement peut contenir plusieurs issues', true, '« Obtenir un pair » contient 2, 4 et 6.'], ['« Obtenir 6 » et « obtenir 1 » sont contraires', false, 'Le contraire de « obtenir 6 » est « obtenir 5 ou moins ».'], ['Avec un dé, « obtenir moins de 7 » est certain', true, 'Toutes les faces d’un dé sont inférieures à 7.'], ['« Au moins 3 » veut dire « plus de 3 »', false, '« Au moins 3 » comprend le 3.'], ['Un événement très rare est impossible', false, 'Un événement rare peut quand même arriver.']]).slice(0, 3))
  ];

  /* ================= Partie II : calculer une probabilité ================= */
  const trois = () => { const c = shuffle(Object.keys(COUL)).slice(0, 3), k = pick([[5, 3, 2], [4, 4, 2], [6, 9, 5], [2, 1, 2], [10, 6, 4], [2, 5, 1], [3, 5, 2], [8, 7, 5]]); return { c, k, n: k[0] + k[1] + k[2], S: { [c[0]]: k[0], [c[1]]: k[1], [c[2]]: k[2] } }; };
  const roue3 = () => { const D = shuffle(pick(ROUES.filter(r => r.every(Boolean)))), c = shuffle(['o', 'v', 'm']); return { D, c, parts: D.map((deg, i) => ({ deg, c: c[i] })) }; };
  const P2 = [
    () => { const u = trois(), i = rand(0, 2), un = COUL[u.c[i]].un;
      return { consigne: 'On prend un bonbon au hasard dans le bocal.', html: duo(bocal(u.S), `Le bocal contient ${contenu(u.S)}.<br>Nombre total de bonbons : {0}<br>P(${un}) = {1}`), trous: [num(u.n), prob(u.k[i], u.n)], aide: AIDE, pourquoi: `P(${un}) = ${egal(u.k[i], u.n)}.` }; },
    () => { const u = trois(), un = COUL[u.c[0]].un;
      return { consigne: 'Utilise l’événement contraire.', html: duo(bocal(u.S), `Le bocal contient ${contenu(u.S)}.<br>P(${un}) = {0}<br>P(pas ${un}) = {1}`), trous: [prob(u.k[0], u.n), prob(u.n - u.k[0], u.n, { non: true })], aide: AIDE, pourquoi: `P(${un}) = ${egal(u.k[0], u.n)} et 1 − ${frac(u.k[0], u.n)} = ${egal(u.n - u.k[0], u.n)}.` }; },
    () => { const [t, p, r] = pick([['Le bus est à l’heure', .82, .18], ['Il pleut demain', .3, .7], ['Le fantôme passe la porte', .45, .55], ['Le chat dort', .9, .1]]);
      return { consigne: 'Calcule la probabilité de l’événement contraire.', html: `A : « ${t} ». P(A) = ${nb(p)}.<br>P(${contraire('A')}) = {0}`, trous: [prob(Math.round(r * 100), 100, { non: true })], aide: AIDE, pourquoi: `1 − ${nb(p)} = ${nb(r)}.` }; },
    () => { const [t, k, w] = pick([['le roi de pique', 1, 'Une seule carte convient'], ['un as', 4, 'Il y a 4 as'], ['une carte rouge', 16, 'Il y a 8 cœurs et 8 carreaux'], ['une figure (valet, dame ou roi)', 12, 'Il y a 3 figures dans chacune des 4 couleurs'], ['un cœur', 8, 'Il y a 8 cœurs']]);
      return { consigne: 'On tire une carte dans un jeu de 32 cartes.', html: `Il y a 4 couleurs (cœur, carreau, trèfle, pique) de 8 cartes : 7, 8, 9, 10, valet, dame, roi, as. Cœur et carreau sont rouges.<br>P(${t}) = {0}`, trous: [prob(k, 32)], aide: AIDE, pourquoi: `${w} : ${egal(k, 32)}.` }; },
    () => { const { D, c, parts } = roue3(), i = rand(0, 2), un = COUL[c[i]].un;
      return { consigne: 'La probabilité est proportionnelle à l’angle du secteur.', html: duo(horloge(parts), `On fait tourner l’aiguille au hasard.<br>P(${un}) = {0}`), trous: [prob(D[i], 360, { msg: 'Divise l’angle du secteur par 360°.' })], aide: AIDE, pourquoi: `P(${un}) = ${egalAngle(D[i])}.` }; },
    () => { const { D, c, parts } = roue3(), i = rand(0, 2), un = COUL[c[i]].un, autres = D.filter((_, k) => k !== i);
      return { consigne: 'Un angle est effacé : retrouve-le.', html: duo(horloge(parts.map((p, k) => (k === i ? { ...p, t: '?' } : p))), `Angle du secteur ${un} : {0}°<br>P(${un}) = {1}`), trous: [num(D[i]), prob(D[i], 360)], aide: 'Tape un angle, puis une probabilité.', pourquoi: `360 − ${autres.join(' − ')} = ${D[i]}°, donc P(${un}) = ${egalAngle(D[i])}.` }; },
    () => { const [l, H] = pick([[4, 4], [5, 5], [6, 5], [2, 5], [5, 4], [3, 3], [8, 5]]);
      return { consigne: 'Une plume tombe au hasard sur le parquet de 10 dalles sur 10.', html: duo(parquet(l, H), `Le tapis mesure ${l} dalles sur ${H}.<br>P(sur le tapis) = {0}<br>P(à côté) = {1}`), trous: [prob(l * H, 100), prob(100 - l * H, 100, { non: true })], aide: AIDE, pourquoi: `${l} × ${H} = ${l * H} dalles sur 100 : ${nb(l * H / 100)}. À côté : 1 − ${nb(l * H / 100)} = ${nb(1 - l * H / 100)}.` }; },
    () => { const [n, p] = pick([[15, .6], [20, .4], [10, .3], [50, .2], [40, .25], [30, .5]]), k = Math.round(n * p);
      return { consigne: 'Retrouve le contenu du bocal.', html: duo(bocal({}, { ferme: true }), `Le bocal contient ${n} bonbons, des verts et des orange. P(vert) = ${nb(p)}.<br>Nombre de bonbons verts : {0}<br>Nombre de bonbons orange : {1}`), trous: [num(k), num(n - k)], aide: AIDE_N, pourquoi: `${nb(p)} × ${n} = ${k} verts, et ${n} − ${k} = ${n - k} orange.` }; },
    () => { const [a, b2, bon] = pick([[[3, 8], [4, 12], 'A'], [[1, 2], [4, 10], 'A'], [[3, 5], [5, 10], 'A'], [[7, 10], [3, 5], 'A'], [[5, 20], [3, 10], 'B'], [[6, 20], [2, 5], 'B']]);
      return { consigne: 'Quel bocal choisir pour avoir un bonbon vert ?', html: `Bocal A : ${a[0]} bonbons verts sur ${a[1]}. Bocal B : ${b2[0]} bonbons verts sur ${b2[1]}.<br>P(vert) avec A = {0}<br>P(vert) avec B = {1}<br>Le meilleur bocal est {2}.`, trous: [prob(...a), prob(...b2), mot([bon, `bocal ${bon}`])], aide: 'Tape deux probabilités, puis A ou B.', pourquoi: `${frac(...a)} ${bon === 'A' ? '>' : '<'} ${frac(...b2)}, car ${MJ.Proba.decimal(...a) ? '' : '≈ '}${nb(Math.round(a[0] / a[1] * 1000) / 1000)} ${bon === 'A' ? '>' : '<'} ${nb(Math.round(b2[0] / b2[1] * 1000) / 1000)}.` }; },
    () => { const e = pick([['un multiple de 5', x => x % 5 === 0], ['un nombre inférieur à 6', x => x < 6], ['un nombre pair', x => x % 2 === 0], ['un multiple de 10', x => x % 10 === 0], ['un nombre premier', MJ.Proba.premier]]), L = issues(20, e[1]);
      return { consigne: 'Un sac contient 20 jetons numérotés de 1 à 20. On en tire un.', html: `P(obtenir ${e[0]}) = {0}<br>P(ne pas obtenir ${e[0]}) = {1}`, trous: [prob(L.length, 20), prob(20 - L.length, 20, { non: true })], aide: AIDE, pourquoi: `Issues favorables : ${liste(L)}. ${egal(L.length, 20)}, et le contraire : ${egal(20 - L.length, 20)}.` }; },
    () => { const s = pick([7, 12, 4, 10, 5, 2]), k = casesDes(x => x === s);
      const T = Array.from({ length: 6 }, (_, i) => `<tr><th>${i + 1}</th>${Array.from({ length: 6 }, (_, j) => `<td>${i + j + 2}</td>`).join('')}</tr>`).join('');
      return { consigne: 'On lance deux dés et on ajoute les nombres obtenus.', html: duo(`<div class="hz-tab-wrap"><table class="hz-tab hz-grand"><tr><th>+</th>${[1, 2, 3, 4, 5, 6].map(x => `<th>${x}</th>`).join('')}</tr>${T}</table></div>`, `Nombre de cases en tout : {0}<br>Cases où la somme est ${s} : {1}<br>P(somme = ${s}) = {2}`), trous: [num(36), num(k), prob(k, 36)], aide: AIDE, pourquoi: `${k} case${k > 1 ? 's' : ''} sur 36 : ${egal(k, 36)}.` }; },
    () => vf(shuffle([['Une probabilité peut être égale à 1,2', false, 'Une probabilité est comprise entre 0 et 1.'], ['Un événement de probabilité 0,02 est impossible', false, '0,02 : c’est très peu probable, mais possible.'], [`Si P(A) = 45 %, alors P(${contraire('A')}) = 55 %`, true, '100 − 45 = 55.'], ['Un événement certain a pour probabilité 1', true, 'Certain : P = 1.'], ['Un événement impossible a pour probabilité 0', true, 'Impossible : P = 0.'], ['La somme des probabilités de toutes les issues est 1', true, 'La somme de toutes les probabilités est 1.']]).slice(0, 3)),
    () => ({ consigne: 'Complète la définition.', html: 'Quand toutes les issues ont la même chance, il y a {0}. Alors :<br>P(A) = (nombre d’issues {1}) ÷ (nombre {2} d’issues)', trous: [mot(['équiprobabilité']), mot(['favorables', 'favorable']), mot(['total'])], etiquettes: shuffle(['équiprobabilité', 'favorables', 'total', 'contraires']), taille: 15, pourquoi: 'On compte les issues favorables, puis on divise par le nombre total d’issues.' })
  ];

  /* ================= Partie III : fréquence et probabilité ================= */
  const P3 = [
    () => { const [n, d, t] = pick([[600, 6, 'un dé équilibré. Nombre de 6 attendu'], [300, 6, 'un dé équilibré. Nombre de 1 attendu'], [1000, 2, 'une pièce équilibrée. Nombre de piles attendu'], [800, 8, 'un dé équilibré à 8 faces. Nombre de 5 attendu'], [120, 6, 'un dé équilibré. Nombre de 4 attendu']]);
      return { consigne: 'Prévois un résultat.', html: `On lance ${nb(n)} fois ${t}, environ : {0}<br>Est-on certain d’obtenir exactement ce nombre ? {1}`, trous: [num(n / d), ouiNon(false)], aide: 'Tape un nombre, puis oui ou non.', pourquoi: `${nb(n)} × ${frac(1, d)} = ${nb(n / d)}. Le nombre obtenu sera sans doute proche, mais rarement égal.` }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Quand on répète un {0} nombre de fois une expérience aléatoire, la {1} d’un événement se rapproche de sa {2}.', trous: [mot(['grand', 'très grand']), mot(['fréquence'], { probabilité: 'La probabilité ne change pas : c’est la fréquence observée qui varie.' }), mot(['probabilité'], { fréquence: 'La fréquence est ce qu’on observe.' })], etiquettes: shuffle(['grand', 'petit', 'fréquence', 'probabilité']), taille: 11, pourquoi: 'C’est la stabilisation des fréquences.' }),
    () => { const n = pick([10, 20, 50, 100, 200]), k = pick([.2, .3, .4, .6, .7, .9]) * n;
      return { consigne: 'Calcule une fréquence.', html: `Drapo pousse la même porte ${n} fois. Elle grince ${Math.round(k)} fois.<br>Fréquence des grincements : {0}`, trous: [prob(Math.round(k), n)], aide: AIDE, pourquoi: `${Math.round(k)} ÷ ${n} = ${nb(Math.round(k) / n)}.` }; },
    () => { const [t, d] = pick([['« pile » est sorti cinq fois de suite. P(pile) au lancer suivant', 2], ['« face » est sorti huit fois de suite. P(pile) au lancer suivant', 2], ['le 6 n’est pas sorti depuis vingt lancers d’un dé. P(6) au lancer suivant', 6], ['un dé vient de donner 3 et encore 3. P(3) au lancer suivant', 6]]);
      return { consigne: 'Le hasard a-t-il une mémoire ?', html: `Objet équilibré : ${t} = {0}`, trous: [prob(1, d)], aide: AIDE, pourquoi: `Le hasard n’a pas de mémoire : la probabilité reste ${frac(1, d)}.` }; },
    () => { const [k, n] = pick([[90, 300], [150, 500], [240, 600], [300, 1000]]);
      return { consigne: 'Le dé de Sofiane est-il truqué ?', html: `Sofiane lance ${nb(n)} fois un dé et obtient ${k} fois la face 6.<br>Fréquence du 6 : {0}<br>Avec un dé équilibré, on attend environ 0,17. Le dé semble-t-il truqué ? {1}`, trous: [prob(k, n), ouiNon(true)], aide: 'Tape une fréquence, puis oui ou non.', pourquoi: `${k} ÷ ${nb(n)} = ${nb(k / n)}, loin de 0,17, et sur un grand nombre de lancers : le dé est très probablement truqué.` }; },
    () => { const [k, n] = pick([[3, 10], [4, 10], [2, 5], [6, 20]]);
      return { consigne: 'Peut-on accuser le dé d’Inès ?', html: `Inès lance ${n} fois un dé et obtient ${k} fois la face 6.<br>Fréquence du 6 : {0}<br>A-t-elle fait assez de lancers pour conclure ? {1}`, trous: [prob(k, n), ouiNon(false)], aide: 'Tape une fréquence, puis oui ou non.', pourquoi: `La fréquence est ${nb(k / n)}, mais ${n} lancers ne suffisent pas pour conclure.` }; },
    () => { const p = rand(2, 8), k = p * 100 + pick([-14, 9, 12, -8]);
      return { consigne: 'Que contient le bocal mystère ?', html: duo(bocal({}, { ferme: true }), `Il y a 10 bonbons dans le bocal, des verts et des orange. On en prend un, on le remet, et on recommence 1 000 fois : on obtient ${k} verts.<br>Nombre de bonbons verts le plus probable : {0}`), trous: [num(p)], aide: AIDE_N, pourquoi: `La fréquence ${nb(k / 1000)} est proche de ${nb(p / 10)} = ${frac(p, 10)} : il y a sans doute ${p} bonbons verts.` }; },
    () => { const [p, t] = pick([[.5, '0,5'], [.2, '0,2'], [.75, '0,75'], [.3, '0,3']]), pts = []; let s = 0;
      for (let n = 1; n <= 3000; n++) { if (Math.random() < p) s++; if (n < 20 || n % 60 === 0) pts.push([n, s / n]); }
      return { consigne: 'Lis la courbe des fréquences.', html: duo(MJ.Oeufs.courbe(pts, { max: 3000, quoi: 'd’essais' }), 'La probabilité de l’événement est sans doute {0}.'), trous: [prob(Math.round(p * 100), 100)], etiquettes: shuffle(['0,5', '0,2', '0,75', '0,3', '1'].filter((x, i, L) => x === t || !(t === '0,2' && x === '0,3') && !(t === '0,3' && x === '0,2'))), pourquoi: `Quand le nombre d’essais est grand, la fréquence se stabilise près de ${t}.` }; },
    () => vf(shuffle([['Sur 10 lancers, la fréquence est toujours égale à la probabilité', false, 'Sur 10 lancers, tout peut arriver.'], ['Sur 10 000 lancers, la fréquence est proche de la probabilité', true, 'Sur un grand nombre d’essais, la fréquence se stabilise.'], ['Une pièce équilibrée peut donner 7 piles sur 10', true, '7 piles sur 10 : c’est possible.'], ['Après cinq piles, « face » devient plus probable', false, 'Le hasard n’a pas de mémoire.'], ['4 fois le 6 sur 12 lancers prouvent que le dé est truqué', false, '12 lancers ne suffisent pas pour conclure.']]).slice(0, 3))
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = AIDE;
})(window.MJ);
