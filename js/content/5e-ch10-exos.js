/* Exercices (type A) du chapitre 10 de 5e « Calculer avec des fractions ».
   Un exercice par grande partie de la leçon de David, avec ses exemples et ceux de sa fiche d'exercices. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures égales sont acceptées (5/6 = 10/12, 1/2 = 0,5, 7/6 = 1 + 1/6) ; quand la consigne dit « simplifie », la fraction doit être irréductible. */
(function (MJ) {
  const { rand, pick, shuffle, frac: f, disque } = MJ.U;
  const { rep, tirer, resultat, explique, calcul, suite, ppcm, note, NOTES } = MJ.Mus;
  const { mot, vraiFaux } = MJ.Dec;
  const C = MJ.CONTENT['5e/ch10'];
  const T = n => `{${n}}`;

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const reponse = (c, o = {}) => rep(...resultat(c), { c, ...o });
  const calculer = (genre, s) => { const c = tirer(genre, s); return { consigne: 'Calcule.', html: `${calcul(c)} = {0}`, trous: [reponse(c)], pourquoi: `${explique(c)}.` }; };

  /* ================= Partie I : même dénominateur ================= */
  const P1 = [
    () => ({
      consigne: 'Complète la propriété.', html: 'Pour additionner deux fractions de même dénominateur, on additionne les {0} et on garde le {1}.',
      trous: [mot(['numérateurs', 'numérateur'], { 'dénominateurs': 'On n’additionne jamais les dénominateurs !' }), mot(['dénominateur'])],
      etiquettes: ['numérateurs', 'dénominateur', 'dénominateurs', 'résultat'], pourquoi: `3 huitièmes + 2 huitièmes = 5 huitièmes : ${f(3, 8)} + ${f(2, 8)} = ${f(5, 8)}.`, taille: 13
    }),
    () => { // la pizza
      const d = pick([6, 8, 10]), a = rand(1, d / 2), b = rand(1, d / 2 - 1), [A, B] = shuffle(['Léo', 'Mia', 'Zoé', 'Tom']);
      return { consigne: 'La pizza.', html: `<span class="q-fig">${disque(d, a + b)}</span> ${A} a mangé ${f(a, d)} de la pizza et ${B} ${f(b, d)}.<br>Ensemble, ils en ont mangé {0}.`, trous: [reponse({ n: a, d, m: b, e: d, s: 1 })], pourquoi: `${f(a, d)} + ${f(b, d)} = ${suite(a + b, d)}.` };
    },
    () => calculer('meme', 1),
    () => calculer('meme', -1),
    () => { // simplifier
      const [n, m, d] = pick([[4, 2, 9], [5, 1, 8], [4, 8, 15], [3, 9, 10], [1, 3, 6], [3, 3, 8], [5, 7, 6], [1, 5, 12], [7, 1, 10], [2, 7, 12]]), c = { n, d, m, e: d, s: 1 };
      return { consigne: 'Calcule et simplifie au maximum.', html: `${calcul(c)} = {0}`, trous: [reponse(c, { irr: true })], pourquoi: `${explique(c)}.` };
    },
    () => {
      const [n, m, d] = pick([[7, 1, 12], [13, 5, 4], [17, 7, 10], [9, 5, 8], [11, 2, 12], [7, 3, 6], [8, 3, 10], [13, 4, 6]]), c = { n, d, m, e: d, s: -1 };
      return { consigne: 'Calcule et simplifie au maximum.', html: `${calcul(c)} = {0}`, trous: [reponse(c, { irr: true })], pourquoi: `${explique(c)}.` };
    },
    () => { // numérateur manquant
      const d = rand(5, 12), t = rand(3, d + 2), a = rand(1, t - 1);
      return { consigne: 'Trouve le numérateur manquant.', html: `${f(a, d)} + ${f(T(0), d)} = ${f(t, d)}`, trous: [rep(t - a)], pourquoi: `${a} + ${t - a} = ${t} : on compte des parts de même taille.`, taille: 3 };
    },
    () => { // trois termes
      const [a, b, c, d] = pick([[2, 2, 2, 3], [1, 2, 3, 6], [3, 1, 4, 8], [1, 1, 3, 5], [2, 3, 4, 9], [1, 2, 3, 4], [2, 1, 4, 7]]);
      return { consigne: 'Calcule la somme des trois fractions.', html: `${f(a, d)} + ${f(b, d)} + ${f(c, d)} = {0}`, trous: [rep(a + b + c, d, { msgs: { [`${a + b + c}/${3 * d}`]: 'On n’additionne jamais les dénominateurs !' } })], pourquoi: `${a} + ${b} + ${c} = ${a + b + c} : on obtient ${suite(a + b + c, d)}.` };
    },
    () => { // vrai ou faux
      const d = pick([5, 7, 9, 11]), a = rand(1, 2), b = rand(1, 2), vrai = Math.random() < .4;
      return { consigne: 'Vrai ou faux ?', html: `${f(a, d)} + ${f(b, d)} = ${f(a + b, vrai ? d : 2 * d)} : {0}`, trous: [vraiFaux(vrai)], etiquettes: ['vrai', 'faux'], pourquoi: `On garde le dénominateur : ${f(a, d)} + ${f(b, d)} = ${f(a + b, d)}.`, taille: 5 };
    }
  ];

  /* ================= Partie II : dénominateurs différents ================= */
  /* Calcul guidé : on écrit chaque fraction avec le dénominateur commun */
  const guide = genre => {
    const c = tirer(genre, pick([1, -1])), [N, D] = resultat(c), s = c.s > 0 ? '+' : '−', x = c.n * D / c.d, y = c.m * D / c.e;
    return {
      consigne: 'Écris les deux fractions avec le même dénominateur, puis calcule.',
      html: `${calcul(c)} = ${f(T(0), D)} ${s} ${f(T(1), D)} = {2}`,
      trous: [rep(x, 1, { msgs: c.d === D ? {} : { [c.n]: 'Multiplie aussi le numérateur.' } }), rep(y, 1, { msgs: c.e === D ? {} : { [c.m]: 'Multiplie aussi le numérateur.' } }), rep(N, D, { c })],
      pourquoi: `${explique(c)}.`, taille: 4
    };
  };
  const P2 = [
    () => guide('multiple'), () => guide('quelconque'), () => guide('quelconque'),
    () => calculer('multiple', 1), () => calculer('multiple', -1),
    () => ({ ...calculer('quelconque', 1), consigne: 'Calcule (cherche d’abord un dénominateur commun).' }),
    () => { // un entier moins (ou plus) une fraction
      const k = pick([1, 2, 2, 3]), d = pick([3, 4, 5, 7, 8]), n = rand(1, d - 1), s = pick([1, -1]);
      return { consigne: `Pense à écrire ${k} avec le dénominateur ${d}.`, html: `${k} = ${f(T(0), d)} &nbsp; donc &nbsp; ${k} ${s > 0 ? '+' : '−'} ${f(n, d)} = {1}`, trous: [rep(k * d, 1, { msgs: { [k]: `${k} unité${k > 1 ? 's' : ''}, c’est ${k} × ${d} parts.` } }), rep(k * d + s * n, d)], pourquoi: `${k} = ${f(k * d, d)}, donc ${f(k * d, d)} ${s > 0 ? '+' : '−'} ${f(n, d)} = ${f(k * d + s * n, d)}.`, taille: 4 };
    },
    () => { // chercher un dénominateur commun
      const [d, e] = pick([[3, 4], [4, 6], [2, 5], [6, 9], [2, 7], [3, 5], [6, 8], [4, 10], [5, 15], [3, 12]]), D = ppcm(d, e);
      return {
        consigne: 'Trouve un dénominateur commun (il y a plusieurs réponses possibles).', html: `Pour calculer ${f(1, d)} + ${f(1, e)}, on peut prendre comme dénominateur commun {0}.`,
        trous: [{ rep: String(D), check: s => { const x = MJ.Mus.lire(s); const n = x && x.d === 1 ? x.n : 0; return n > 0 && n % d === 0 && n % e === 0 ? { ok: true } : { ok: false, msg: `Il faut un nombre qui soit à la fois multiple de ${d} et de ${e}.` }; } }],
        pourquoi: `${D} est un multiple de ${d} et de ${e} (c’est le plus petit). Tous les multiples de ${D} conviennent aussi.`
      };
    },
    () => { // simplifier
      const c = pick([{ n: 7, d: 10, m: 1, e: 5, s: -1 }, { n: 5, d: 6, m: 1, e: 3, s: -1 }, { n: 11, d: 12, m: 3, e: 4, s: -1 }, { n: 1, d: 3, m: 1, e: 6, s: 1 }, { n: 1, d: 2, m: 1, e: 6, s: 1 }, { n: 3, d: 10, m: 1, e: 2, s: 1 }, { n: 1, d: 4, m: 5, e: 12, s: 1 }]);
      return { consigne: 'Calcule et simplifie au maximum.', html: `${calcul(c)} = {0}`, trous: [reponse(c, { irr: true })], pourquoi: `${explique(c)}.` };
    },
    () => pick([
      { consigne: 'Complète la méthode.', html: 'Pour additionner des fractions de dénominateurs différents, on cherche d’abord un {0} commun.', trous: [mot(['dénominateur'])], etiquettes: ['dénominateur', 'numérateur', 'diviseur'], pourquoi: 'C’est un multiple commun aux deux dénominateurs.', taille: 13 },
      { consigne: 'Complète la méthode.', html: 'Le dénominateur commun est un {0} commun aux deux dénominateurs.', trous: [mot(['multiple'], { diviseur: 'Il doit être dans la table des deux dénominateurs : c’est un multiple.' })], etiquettes: ['multiple', 'diviseur', 'quotient'], pourquoi: '12 est un multiple commun à 4 et à 3.', taille: 10 },
      { consigne: 'Vrai ou faux ?', html: `${f(1, 2)} + ${f(1, 3)} = ${f(2, 5)} : {0}`, trous: [vraiFaux(false, `${f(2, 5)} est plus petit que ${f(1, 2)}, c’est impossible !`)], etiquettes: ['vrai', 'faux'], pourquoi: `${f(1, 2)} + ${f(1, 3)} = ${f(3, 6)} + ${f(2, 6)} = ${f(5, 6)}.`, taille: 5 }
    ])
  ];

  /* ================= Partie III : problèmes ================= */
  /* Deux parts connues, la part restante, puis une quantité */
  const SITUATIONS = [
    { t: 'Le budget de Léna', q: (x, y) => `Léna dépense ${x} de son argent en livres et ${y} en sorties.`, r: 'Il lui reste', total: 'Elle avait', u: '€', fin: 'Il lui reste' },
    { t: 'Le collège', q: (x, y) => `Au collège, ${x} des élèves viennent à pied, ${y} en bus et les autres à vélo.`, r: 'À vélo', total: 'Le collège compte', u: 'élèves', fin: 'À vélo' },
    { t: 'L’orchestre', q: (x, y) => `Dans l’orchestre, ${x} des musiciens jouent des cordes, ${y} des vents et les autres des percussions.`, r: 'Aux percussions', total: 'L’orchestre compte', u: 'musiciens', fin: 'Aux percussions' },
    { t: 'Le vote des délégués', q: (x, y) => `Anna obtient ${x} des voix, Bilal ${y} et Chloé toutes les autres.`, r: 'Chloé', total: 'Il y a', u: 'voix', fin: 'Chloé' }
  ];
  /* Parts [n, d], [m, e] ; les quantités restent simples */
  const PARTS = [[2, 5, 1, 4], [1, 3, 1, 2], [1, 2, 1, 4], [1, 4, 1, 3], [2, 5, 1, 3], [1, 2, 1, 5], [1, 2, 2, 5], [3, 8, 1, 4], [1, 2, 1, 6], [3, 10, 1, 2]];
  const reste = ([n, d, m, e]) => { const D = ppcm(d, e), x = n * D / d, y = m * D / e; return { D, x, y, z: D - x - y }; };
  const restante = () => {
    const S = pick(SITUATIONS), P = pick(PARTS), { D, x, y, z } = reste(P), [n, d, m, e] = P;
    return {
      consigne: `${S.t} : la part restante.`, html: `${S.q(f(n, d), f(m, e))}<br>Les deux ensemble : {0} du total. ${S.r} : {1} du total.`,
      trous: [rep(x + y, D, { c: { n, d, m, e, s: 1 } }), rep(z, D, { msgs: { [`${x + y}/${D}`]: 'Ça, c’est la part déjà connue : soustrais-la de 1.' } })],
      pourquoi: `${f(n, d)} + ${f(m, e)} = ${f(x, D)} + ${f(y, D)} = ${suite(x + y, D)}, puis 1 − ${f(x + y, D)} = ${suite(z, D)}.`
    };
  };
  const quantite = () => {
    const S = pick(SITUATIONS), P = pick(PARTS), { D, x, y, z } = reste(P), [n, d, m, e] = P, k = pick([2, 3, 4, 5, 10].filter(q => q * D <= 200 && q * D >= 16)), Q = k * D;
    return {
      consigne: `${S.t} : la part, puis la quantité.`, html: `${S.q(f(n, d), f(m, e))} ${S.total} ${Q} ${S.u}.<br>${S.fin} : {0} du total, soit {1} ${S.u}.`,
      trous: [rep(z, D, { msgs: { [`${x + y}/${D}`]: 'Ça, c’est la part déjà connue : soustrais-la de 1.' } }), rep(z * k, 1, { msgs: { [k]: `Ça, c’est ${f(1, D)} du total.` } })],
      pourquoi: `1 − ${f(n, d)} − ${f(m, e)} = ${f(D, D)} − ${f(x, D)} − ${f(y, D)} = ${suite(z, D)} ; ${Q} ÷ ${D} = ${k} et ${k} × ${z} = ${z * k}.`
    };
  };
  const P3 = [
    restante, restante, quantite, quantite,
    () => { const d = rand(3, 12); return { consigne: 'Complète la méthode.', html: `Le tout correspond au nombre {0}, que l’on peut écrire ${f(T(1), d)}.`, trous: [rep(1), rep(d)], pourquoi: `La totalité, c’est 1 = ${f(d, d)}.`, taille: 3 }; },
    () => ({ consigne: 'Complète la méthode.', html: 'Pour trouver la part restante, on {0} les parts connues, puis on {1} le résultat de 1.', trous: [mot(['additionne', 'ajoute']), mot(['soustrait', 'enlève', 'retire'])], etiquettes: ['additionne', 'soustrait', 'multiplie', 'divise'], pourquoi: 'Tout = parts connues + part restante.', taille: 11 }),
    () => { // le réservoir
      const c = pick([{ n: 3, d: 4, m: 1, e: 2, s: -1 }, { n: 5, d: 6, m: 1, e: 2, s: -1 }, { n: 7, d: 8, m: 1, e: 4, s: -1 }, { n: 3, d: 4, m: 1, e: 3, s: -1 }]);
      return { consigne: 'Le réservoir.', html: `Le réservoir de la voiture est plein aux ${f(c.n, c.d)}. Un trajet utilise ${f(c.m, c.e)} du réservoir.<br>Il reste {0} du réservoir.`, trous: [reponse(c)], pourquoi: `${explique(c)} du réservoir.` };
    },
    () => ({ // la journée de Tom
      consigne: 'La journée de Tom.', html: `Tom dort ${f(1, 3)} de la journée, passe ${f(1, 4)} au collège et ${f(1, 8)} devant des écrans.<br>Cela fait {0} de la journée. Il lui reste {1} heures.`,
      trous: [rep(17, 24, { msgs: { '3/15': 'On n’additionne jamais les dénominateurs : pense à 24 heures.' } }), rep(7, 1, { msgs: { 17: 'Ça, ce sont les heures déjà occupées.' } })], pourquoi: `${f(8, 24)} + ${f(6, 24)} + ${f(3, 24)} = ${f(17, 24)} ; il reste ${f(7, 24)} de 24 h, donc 7 h.`
    }),
    () => { // la partition de musique
      const [ids, manque] = pick([[['blanche', 'noire', 'croche'], 'une croche'], [['blanche', 'noire'], 'une noire'], [['noire', 'croche', 'croche'], 'une blanche'], [['blanche', 'croche', 'croche'], 'une noire'], [['blanche', 'noire', 'croche', 'double'], 'une double-croche']]);
      const t = ids.reduce((s, i) => s + NOTES[i].t, 0), g = 16 - t;
      return {
        consigne: 'La partition de musique : une mesure doit durer exactement une ronde, donc 1.',
        html: `<div class="or-valeurs">${ids.map(i => `<span>${note(i)} ${NOTES[i].nom} <b>${f(NOTES[i].n, NOTES[i].d)}</b></span>`).join('')}</div>Ces notes durent {0} de ronde. Il manque {1} de ronde.`,
        trous: [rep(t, 16), rep(g, 16)], pourquoi: `En seizièmes : ${ids.map(i => f(NOTES[i].t, 16)).join(' + ')} = ${suite(t, 16)}. Il manque ${suite(g, 16)} : ${manque}.`
      };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.aideSaisie = 'Tape une fraction avec la barre / (par exemple 5/6) ou un nombre entier. Toutes les fractions égales sont acceptées, sauf si on demande de simplifier.';
})(window.MJ);
