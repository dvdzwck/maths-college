/* Exercices (type A) du chapitre 13 de 3e « Algorithmique : instructions conditionnelles ».
   Un exercice par grande partie de la leçon de David (I. Conditions, II. Les instructions conditionnelles, III. Capteurs et
   boucles conditionnelles), avec les exemples de la leçon, de l’interrogation et du contrôle (cinéma, livraison gratuite,
   parc d’attractions, tarif de la piscine, pair ou impair, le plus grand de trois nombres, nombre mystère, Syracuse, voiture autonome).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Une condition tapée est acceptée sous toutes ses écritures équivalentes pour un entier : x > 9 = non (x < 10) = 9 < x.
   Les nombres restent simples, pour le calcul de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond;
  const { fr, script, condition, executer, evaluer, num, vraiFaux, xi } = S;
  const { v, X, inf, sup, eg, et, ou, non } = K;
  const C = MJ.CONTENT['3e/ch13'];

  const tirer = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const sc = (blocs, classe = '') => `<div class="ro-q-script ar-defile">${script(blocs, { classe })}</div>`;
  const cd = c => `<span class="ar-cond">${condition(c)}</span>`;
  const it = n => `<i class="ro-var">${n}</i>`;
  const dire = n => ({ op: 'dire', n });
  const rep = { rep: true };
  const PRENOMS = ['Inès', 'Hugo', 'Léa', 'Nolan', 'Jade', 'Yanis', 'Chloé', 'Adam'];
  const eur = n => (Number.isInteger(n) ? fr(n) : n.toFixed(2).replace('.', ',')) + ' €';
  const mv = K.mot;
  const mot = (...a) => S.mot(...a);
  /* « vraie » ou « fausse » (vrai, faux, oui, non, V, F acceptés) */
  const verite = (b, msg = '') => mot(b ? ['vraie', 'vrai', 'v', 'oui'] : ['fausse', 'faux', 'f', 'non'], Object.fromEntries((b ? ['fausse', 'faux', 'f', 'non'] : ['vraie', 'vrai', 'v', 'oui']).map(k => [k, msg])));
  const VF = ['vraie', 'fausse'];
  /* Ce que dit le lutin quand on répond n */
  const dit = (blocs, n, vars) => executer(blocs, { reponse: n, vars }).dits[0];

  /* ================= Partie I : conditions ================= */
  const P1 = [
    () => { // comparaisons simples, avec un nombre négatif
      const a = rand(2, 9), b = -rand(1, 8), A = v('a'), B = v('b');
      const l = shuffle([sup(A, B), inf(A, B), eg(B, -b), inf(B, 0), sup(B, b - 1), sup(A, a), eg(A, a), inf({ plus: [A, B] }, 0)]).slice(0, 2);
      const r = l.map(c => evaluer(c, { a, b }));
      return { consigne: 'Vraie ou fausse ?', html: `${it('a')} vaut ${a} et ${it('b')} vaut ${fr(b)}.<br>${l.map((c, i) => `${cd(c)} est {${i}}`).join('<br>')}`,
        trous: r.map(x => verite(x)), etiquettes: VF, pourquoi: l.map((c, i) => `${K.txt(c)} : ${mv(r[i])}`).join(' ; ') + '.', taille: 7 };
    },
    () => { // et / ou avec les mêmes conditions
      const a = rand(3, 9), A = v('a'), c1 = pick([sup(A, 0), inf(A, 10), sup(A, a - 1)]), c2 = pick([sup(A, a + 1), inf(A, a), eg(A, a + 2)]), l = Math.random() < .5 ? [c1, c2] : [c2, c1];
      const m = l.map(c => mv(evaluer(c, { a })));
      return { consigne: '« et », « ou » : attention à la différence !', html: `${it('a')} vaut ${a}.<br>${cd(et(...l))} est {0}<br>${cd(ou(...l))} est {1}`,
        trous: [verite(false, 'Avec « et », il faut que les deux soient vraies.'), verite(true, 'Avec « ou », il suffit qu’une des deux soit vraie.')], etiquettes: VF, pourquoi: `La première est ${m[0]}, la seconde est ${m[1]} : « et » donne fausse, « ou » donne vraie.`, taille: 7 };
    },
    () => { // non
      const a = rand(2, 12), k = pick([a, a + 2]), c = pick([eg, inf, sup])(v('a'), k), r = evaluer(c, { a });
      return { consigne: 'Vraie ou fausse ?', html: `${it('a')} vaut ${a}.<br>${cd(c)} est {0}, donc ${cd(non(c))} est {1}`, trous: [verite(r), verite(!r, '« non » donne le contraire.')], etiquettes: VF, pourquoi: `${K.txt(c)} est ${mv(r)} ; « non » donne le contraire : ${mv(!r)}.`, taille: 7 };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Une {0} est une affirmation qui est soit {1}, soit fausse. Dans Scratch, elle a une forme {2}.',
      trous: [mot(['condition']), mot(['vraie', 'vrai']), mot(['hexagonale', 'hexagone', 'd’hexagone'])], etiquettes: ['condition', 'variable', 'vraie', 'répétée', 'hexagonale', 'ovale'], pourquoi: 'Une condition est vraie ou fausse, et son bloc est hexagonal.', taille: 11
    }),
    () => ({ // règles et, ou, non
      consigne: 'Complète avec et, ou, non.', html: '« … {0} … » est vraie si les deux conditions sont vraies.<br>« … {1} … » est vraie si au moins une des deux est vraie.<br>« {2} … » est vraie si la condition est fausse.',
      trous: [mot(['et']), mot(['ou']), mot(['non'])], etiquettes: ['et', 'ou', 'non'], pourquoi: '« et » : les deux ; « ou » : au moins une ; « non » : le contraire.', taille: 5
    }),
    () => { // traduire une phrase en condition (texte libre)
      const k = rand(2, 15);
      const [t, c, ex] = pick([
        [`${xi} est supérieur ou égal à ${k}`, sup(X, k - 1), `non (${xi} &lt; ${k})`], [`${xi} est inférieur ou égal à ${k}`, inf(X, k + 1), `non (${xi} &gt; ${k})`],
        [`${xi} est différent de ${k}`, non(eg(X, k))], [`${xi} est positif ou nul`, sup(X, -1), `non (${xi} &lt; 0)`],
        [`${xi} est compris entre 1 et ${k + 4} (inclus)`, et(sup(X, 0), inf(X, k + 5))], [`${xi} est strictement plus petit que ${k}`, inf(X, k)]
      ]);
      return { consigne: 'Traduis en Scratch. Écris la condition avec <, =, >, et, ou, non.', html: `${xi} est un nombre <strong>entier</strong>.<br>« ${t} » : {0}`, trous: [K.trou(c)],
        aide: 'Exemples d’écriture : x > 3 ; non (x = 5) ; (x > 2) et (x < 8).', pourquoi: `Par exemple ${K.txt(c)}${ex ? `, ou bien ${ex}` : ''}.`, taille: 22 };
    },
    () => { // note ⩾ 10
      const k = pick([5, 8, 10, 12, 15]);
      return { consigne: 'Scratch n’a pas de bloc ⩾. Complète.', html: `La note est un nombre entier. « note ⩾ ${k} » s’écrit :<br>${cd(sup(v('note'), '{0}'))} ou bien ${cd(non(inf(v('note'), '{1}')))}`,
        trous: [num(k - 1, { [k]: `« note &gt; ${k} » est fausse pour ${k} : il faut accepter ${k}.` }), num(k, { [k - 1]: `« note &lt; ${k - 1} » laisse passer ${k - 1}.`, [k + 1]: `« note &lt; ${k + 1} » refuse ${k}.` })], pourquoi: `Un entier au moins égal à ${k} est plus grand que ${k - 1}, et n’est pas plus petit que ${k}.`, taille: 3 };
    },
    () => { // intervalle à compléter
      const a = rand(2, 9), b = a + rand(3, 9);
      return { consigne: 'Le tournoi de la salle d’arcade.', html: `Le tournoi est ouvert aux joueurs de <strong>${a + 5} à ${b + 5} ans</strong>, bornes comprises (l’âge est entier).<br>${cd(`${condition(sup(v('âge'), '{0}'))} {1} ${condition(inf(v('âge'), '{2}'))}`)}`,
        trous: [num(a + 4, { [a + 5]: `« âge &gt; ${a + 5} » refuserait les joueurs de ${a + 5} ans.` }), mot(['et'], { ou: 'Avec « ou », tout le monde entrerait !' }), num(b + 6, { [b + 5]: `« âge &lt; ${b + 5} » refuserait les joueurs de ${b + 5} ans.` })], pourquoi: `Il faut âge &gt; ${a + 4} et âge &lt; ${b + 6}.`, taille: 3 };
    },
    () => { // modulo
      const m = pick([2, 3, 5, 10]), q = rand(2, 7), r = rand(0, m - 1), n = m * q + r;
      return { consigne: '« modulo » donne le reste de la division euclidienne.', html: `${n} modulo ${m} = {0}. La condition ${cd(eg({ mod: [n, m] }, 0))} est {1}`,
        trous: [num(r, { [q]: 'C’est le quotient ! On demande le reste.' }), verite(r === 0)], pourquoi: `${n} = ${m} × ${q} + ${r} : le reste est ${r}${r ? `, ${n} n’est pas un multiple de ${m}` : `, ${n} est un multiple de ${m}`}.`, taille: 6 };
    },
    () => { // multiple de… en Scratch (texte libre)
      const m = pick([2, 3, 5, 10]);
      return { consigne: 'Traduis en Scratch, avec « modulo ».', html: `${xi} est un nombre entier. « ${xi} est un multiple de ${m} » s’écrit :<br>${cd(eg({ mod: [X, '{0}'] }, '{1}'))}`, trous: [num(m), num(0, { 1: 'Le reste doit être nul pour un multiple.' })], pourquoi: `${xi} est un multiple de ${m} quand le reste de la division par ${m} est 0.`, taille: 3 };
    }
  ];

  /* ================= Partie II : si… alors… sinon ================= */
  const P2 = [
    () => { // que dit le lutin ? (exercice 3)
      const k = pick([10, 20]), bl = [{ op: 'demander', q: 'Donne un nombre' }, { op: 'sinon', c: sup(rep, k), corps: [dire({ moins: [rep, k] })], autre: [dire({ fois: [rep, 2] })] }];
      const n = [k + rand(1, 9), pick([k, k - rand(1, 6)])];
      return { consigne: 'Que dit le lutin ?', html: `${sc(bl)}On répond ${n[0]} : il dit {0}.<br>On répond ${n[1]} : il dit {1}.`,
        trous: n.map(x => num(dit(bl, x), x === k ? { 0: `${k} &gt; ${k} est fausse : on va dans le « sinon ».` } : {})), pourquoi: `${n[0]} &gt; ${k} est vraie : ${n[0]} − ${k} = ${n[0] - k}. ${n[1]} &gt; ${k} est fausse : ${n[1]} × 2 = ${n[1] * 2}.`, taille: 4 };
    },
    () => { // le cinéma
      const lim = pick([12, 14, 16]), a = pick([4, 4.5, 5]), b = 9, bl = [{ op: 'demander', q: 'Quel âge as-tu ?' }, { op: 'sinon', c: inf(rep, lim), corps: [{ op: 'mettre', v: 'prix', n: a }], autre: [{ op: 'mettre', v: 'prix', n: b }] }, dire(v('prix'))];
      const x = lim - rand(1, 5);
      return { consigne: 'Le prix du cinéma.', html: `${sc(bl)}Pour ${x} ans : {0} € &nbsp; Pour ${lim} ans : {1} €`, trous: [num(a), num(b, { [a]: `${lim} &lt; ${lim} est fausse !` })], pourquoi: `${x} &lt; ${lim} est vraie : ${eur(a)}. ${lim} &lt; ${lim} est fausse : ${eur(b)}.`, taille: 4 };
    },
    () => { // glace, liquide, vapeur
      const bl = [{ op: 'sinon', c: inf(v('température'), 0), corps: [dire('Glace')], autre: [{ op: 'sinon', c: inf(v('température'), 100), corps: [dire('Liquide')], autre: [dire('Vapeur')] }] }];
      const l = shuffle([-rand(2, 20), rand(5, 90), rand(101, 130), 0, 100]).slice(0, 2), r = l.map(t => dit(bl, 0, { 'température': t }));
      return { consigne: 'Conditions imbriquées.', html: `${sc(bl)}Pour ${fr(l[0])} °C, le lutin dit {0}. Pour ${fr(l[1])} °C, il dit {1}.`, trous: r.map(t => mot([t])), etiquettes: ['Glace', 'Liquide', 'Vapeur'],
        pourquoi: l.map((t, i) => (t < 0 ? `${fr(t)} &lt; 0 est vraie : Glace` : `${fr(t)} &lt; 0 est fausse, puis ${fr(t)} &lt; 100 est ${mv(t < 100)} : ${r[i]}`)).join(' ; ') + '.', taille: 9 };
    },
    () => { // livraison gratuite (exercice 4)
      const s = pick([30, 40, 50]), f = pick([4, 4.9, 5]), x = s - 10;
      const bl = [{ op: 'demander', q: 'Montant de la commande ?' }, { op: 'sinon', c: inf(rep, '{0}'), corps: [dire({ plus: [rep, '{1}'] })], autre: [dire(rep)] }];
      return { consigne: `Livraison gratuite dès ${s} € d’achats ; sinon, elle coûte ${eur(f)}.`, html: `${sc(bl)}Pour une commande de ${x} €, le lutin dit {2}.`,
        trous: [num(s, { [s - 1]: `Et une commande de ${s - 1},50 € ?`, [s + 1]: `À ${s} €, la livraison est déjà gratuite.` }), num(f), num(x + f, { [x]: 'N’oublie pas la livraison.' })], pourquoi: `Si réponse &lt; ${s}, on ajoute ${fr(f)} : ${x} + ${fr(f)} = ${fr(x + f)}.`, taille: 4 };
    },
    () => { // le parc d'attractions (interrogation)
      const bl = [{ op: 'demander', q: 'Ta taille en cm ?' }, { op: 'sinon', c: inf(rep, 140), corps: [dire('Accès refusé')], autre: [{ op: 'sinon', c: sup(rep, 195), corps: [dire('Accès refusé')], autre: [dire('Bon voyage !')] }] }];
      return { consigne: 'Le parc d’attractions : qui peut monter ?', html: `${sc(bl)}Tailles autorisées (en cm entiers) : de {0} à {1}.`,
        trous: [num(140, { 141: '140 &lt; 140 est fausse : 140 passe.', 139: '139 &lt; 140 est vraie : accès refusé.' }), num(195, { 194: '195 &gt; 195 est fausse : 195 passe.', 196: '196 &gt; 195 est vraie : accès refusé.' })], pourquoi: '140 &lt; 140 et 195 &gt; 195 sont fausses : les deux limites sont autorisées.', taille: 4 };
    },
    () => { // pair ou impair
      const bl = [{ op: 'demander', q: 'Un nombre entier ?' }, { op: 'sinon', c: eg({ mod: [rep, '{0}'] }, '{1}'), corps: [dire('pair')], autre: [dire('{2}')] }];
      return { consigne: 'Complète le script : pair ou impair ?', html: sc(bl, 'ar-large'), trous: [num(2), num(0, { 1: 'Reste 1 : le nombre serait impair.' }), mot(['impair'])], pourquoi: 'Un nombre est pair quand le reste de sa division par 2 est 0.', taille: 5 };
    },
    () => { // le tarif de la piscine (contrôle)
      const bl = [{ op: 'sinon', c: inf(v('âge'), 4), corps: [dire(0)], autre: [{ op: 'sinon', c: ou(inf(v('âge'), 18), sup(v('âge'), 64)), corps: [dire(3)], autre: [dire(5)] }] }];
      const l = shuffle([rand(1, 3), pick([4, 9, 15, 17]), pick([18, 30, 40, 64]), pick([65, 70, 80])]).slice(0, 2), r = l.map(a => dit(bl, 0, { 'âge': a }));
      return { consigne: 'Le tarif de la piscine, en euros.', html: `${sc(bl)}À ${l[0]} an${l[0] > 1 ? "s" : ""}, on paie {0} €. À ${l[1]} ans, on paie {1} €.`, trous: r.map(x => num(x)), pourquoi: 'Gratuit avant 4 ans ; 3 € de 4 à 17 ans et à partir de 65 ans ; 5 € de 18 à 64 ans.', taille: 3 };
    },
    () => { // le plus grand de trois nombres (exercice 6)
      const [a, b, c] = shuffle([rand(1, 5), rand(6, 10), rand(11, 15)]);
      const bl = [{ op: 'mettre', v: 'max', n: v('a') }, { op: 'si', c: sup(v('b'), v('max')), corps: [{ op: 'mettre', v: 'max', n: v('b') }] }, { op: 'si', c: sup(v('c'), v('max')), corps: [{ op: 'mettre', v: 'max', n: v('c') }] }];
      const t = executer(bl, { vars: { a, b, c } }).tests;
      return { consigne: 'Suis la variable « max ».', html: `${sc(bl)}${it('a')} = ${a}, ${it('b')} = ${b}, ${it('c')} = ${c}. À la fin, max = {0}. La première condition testée est {1}`, trous: [num(Math.max(a, b, c)), verite(t[0].vrai)],
        pourquoi: `max = ${a} ; ${b} &gt; ${a} est ${mv(t[0].vrai)} ; puis ${c} &gt; ${t[1].vars.max} est ${mv(t[1].vrai)}. À la fin, max vaut ${Math.max(a, b, c)} : c’est le plus grand.`, taille: 7 };
    },
    () => { // deux « si » à la suite
      const s = rand(4, 7), g = pick([3, 5]), k = 8, bl = [{ op: 'mettre', v: 'score', n: s }, { op: 'si', c: sup(v('score'), 3), corps: [{ op: 'ajouter', v: 'score', n: g }] }, { op: 'si', c: sup(v('score'), k), corps: [{ op: 'ajouter', v: 'score', n: 10 }] }];
      const E = executer(bl), f = E.vars.score;
      return { consigne: 'Deux « si… alors » à la suite.', html: `${sc(bl)}À la fin, score = {0}.`, trous: [num(f, { [s + g === f ? s + g + 10 : s + g]: `Au deuxième test, le score vaut déjà ${s + g}.` })],
        pourquoi: `${s} &gt; 3 est vraie : score = ${s + g}. Puis ${s + g} &gt; ${k} est ${mv(E.tests[1].vrai)} : score = ${f}.`, taille: 4 };
    },
    () => ({ // vocabulaire
      consigne: 'Complète.', html: 'Dans « si… alors… sinon », si la condition est vraie, on exécute le {0} groupe de blocs ; si elle est fausse, on exécute le {1}. On n’exécute jamais les {2}.',
      trous: [mot(['premier', '1er', 'un']), mot(['second', 'deuxième', '2e', '2ème']), mot(['deux', '2'])], etiquettes: ['premier', 'second', 'deux', 'trois'], pourquoi: 'Un seul des deux groupes est exécuté.', taille: 9
    })
  ];

  /* ================= Partie III : capteurs et « répéter jusqu'à » ================= */
  const SYR = [{ op: 'jusqua', c: eg(v('n'), 1), corps: [{ op: 'sinon', c: eg({ mod: [v('n'), 2] }, 0), corps: [{ op: 'mettre', v: 'n', n: { div: [v('n'), 2] } }], autre: [{ op: 'mettre', v: 'n', n: { plus: [{ fois: [3, v('n')] }, 1] } }] }, { op: 'ajouter', v: 'étapes', n: 1 }] }];
  const NOIR = { couleur: '#111', nom: 'noire' }, JAUNE = { couleur: '#ffd43b', nom: 'jaune' }, ROUGE = { couleur: '#e03131', nom: 'rouge' }, VERT = { couleur: '#2f9e44', nom: 'verte' };
  const P3 = [
    () => ({ // définition
      consigne: 'Complète.', html: 'Avec « répéter jusqu’à », les blocs sont répétés tant que la condition est {0}. Dès qu’elle devient {1}, on {2} de la boucle.',
      trous: [verite(false, 'Tant que la condition n’est pas remplie, on continue.'), verite(true), mot(['sort', 'quitte'])], etiquettes: ['vraie', 'fausse', 'sort', 'entre'], pourquoi: 'On répète tant que la condition est fausse, on sort quand elle est vraie.', taille: 8
    }),
    () => { // valeur finale et nombre de tours
      const pas = pick([2, 3, 4, 5, 10]), lim = pas * rand(2, 4) + pick([0, 1]), bl = [{ op: 'mettre', v: 'x', n: 0 }, { op: 'jusqua', c: sup(X, lim), corps: [{ op: 'ajouter', v: 'x', n: pas }] }], E = executer(bl), x = E.vars.x;
      return { consigne: 'Quand la boucle s’arrête-t-elle ?', html: `${sc(bl)}À la fin, ${xi} = {0}. La boucle a tourné {1} fois.`,
        trous: [num(x, { [x - pas]: `${x - pas} &gt; ${lim} est fausse : on continue.`, [lim]: `${xi} avance de ${pas} en ${pas}, et ${lim} &gt; ${lim} est fausse.` }), num(x / pas)], pourquoi: `${xi} vaut ${Array.from({ length: x / pas + 1 }, (_, i) => i * pas).join(', ')} : ${x} est le premier nombre plus grand que ${lim}.`, taille: 4 };
    },
    () => { // compte à rebours
      const n = pick([10, 12, 20]), pas = pick([2, 5, 4].filter(p => n % p === 0)), bl = [{ op: 'mettre', v: 'énergie', n }, { op: 'jusqua', c: eg(v('énergie'), 0), corps: [{ op: 'ajouter', v: 'énergie', n: -pas }] }, dire('Game over')];
      return { consigne: 'La barre d’énergie du joueur.', html: `${sc(bl)}Quand le lutin dit « Game over », énergie = {0}. La boucle a tourné {1} fois.`, trous: [num(0), num(n / pas)], pourquoi: `On enlève ${pas} à chaque tour : ${n} ÷ ${pas} = ${n / pas} tours pour arriver à 0.`, taille: 3 };
    },
    () => { // le nombre mystère (exercice 7)
      const m = rand(20, 45), p = 50, q = pick([10, 15]);
      return { consigne: 'Le jeu du nombre mystère.', html: `<div class="ar-defile">${script([{ op: 'jusqua', c: eg(rep, v('mystère')), corps: [{ op: 'demander', q: 'Ton nombre ?' }, { op: 'ajouter', v: 'essais', n: 1 }, { op: 'si', c: inf(rep, v('mystère')), corps: [dire('Plus grand')] }, { op: 'si', c: sup(rep, v('mystère')), corps: [dire('Plus petit')] }] }], { petit: true })}</div>Au départ, essais = 0. Le nombre mystère est ${m}. On propose ${p} : le lutin dit {0}. On propose ${q} : il dit {1}. On propose ${m} : la boucle s’arrête et essais = {2}.`,
        trous: [mot(['Plus petit']), mot(['Plus grand']), num(3, { 2: 'La dernière proposition compte aussi.' })], etiquettes: ['Plus petit', 'Plus grand', '2', '3'], pourquoi: `${p} &gt; ${m} : « Plus petit » ; ${q} &lt; ${m} : « Plus grand » ; 3 propositions en tout.`, taille: 11 };
    },
    () => { // Syracuse (contrôle)
      const n = pick([4, 5, 8, 16, 6, 10]), E = executer(SYR, { vars: { n, 'étapes': 0 } }), suite = E.tests.filter(t => t.b.op === 'jusqua').map(t => t.vars.n);
      return { consigne: 'L’algorithme de Syracuse.', html: `${sc(SYR)}On part de ${it('n')} = ${n} et étapes = 0. Après un tour, ${it('n')} = {0}. À la fin, étapes = {1}.`, trous: [num(suite[1]), num(suite.length - 1, { [suite.length]: 'Le nombre de départ ne compte pas comme une étape.' })], pourquoi: `${suite.join(' → ')} : ${suite.length - 1} étapes.`, taille: 4 };
    },
    () => ({ // quel capteur ?
      consigne: 'Quel capteur ?', html: 'Le joueur appuie sur une flèche du clavier : <span class="ar-nb">« {0} pressée ? »</span><br>Le lutin arrive sur la ligne rouge : <span class="ar-nb">« {1} touchée ? »</span><br>Ces deux blocs sont des {2} : ils donnent vrai ou faux.',
      trous: [mot(['touche', 'flèche']), mot(['couleur', 'couleur rouge']), mot(['capteurs', 'conditions', 'capteur', 'condition'])], etiquettes: ['touche', 'couleur', 'capteurs', 'variables'], pourquoi: '« touche … pressée ? » surveille le clavier, « couleur … touchée ? » surveille le décor.', taille: 9
    }),
    () => { // la course vers la ligne rouge
      const pas = pick([5, 10]), k = rand(4, 9) * (pas === 5 ? 2 : 1), x0 = -200, xf = x0 + pas * k;
      const bl = [{ op: 'aller', x: x0, y: 0 }, { op: 'jusqua', c: ROUGE, corps: [{ op: 'si', c: { touche: 'flèche droite' }, corps: [{ op: 'ajx', n: pas }] }] }, dire('Arrivé !')];
      return { consigne: 'La course du lutin.', html: `${sc(bl)}Le lutin touche la ligne rouge quand son abscisse est ${fr(xf)}. Il faut {0} appuis sur la flèche droite. Si on n’appuie jamais, le programme s’arrête-t-il ? {1}`,
        trous: [num(k), vraiFaux(false, 'Sans appui, le lutin ne bouge pas : la condition reste fausse.')], pourquoi: `De −200 à ${fr(xf)}, il y a ${pas * k} pas : ${pas * k} ÷ ${pas} = ${k} appuis. Sans appui, la boucle tourne sans fin.`, taille: 4 };
    },
    () => { // la voiture autonome (contrôle)
      const bl = [{ op: 'jusqua', c: ROUGE, corps: [{ op: 'si', c: NOIR, corps: [{ op: 'droite', a: 15 }] }, { op: 'si', c: JAUNE, corps: [{ op: 'gauche', a: 15 }] }, { op: 'avancer', n: 2 }] }];
      return { consigne: 'La voiture autonome.', html: `${sc(bl)}Elle touche le noir : elle tourne à {0}. Elle touche le jaune : elle tourne à {1}. Elle ne touche ni l’un ni l’autre : elle {2}. Elle touche le rouge : elle {3}.`,
        trous: [mot(['droite']), mot(['gauche']), mot(['avance', 'avance tout droit', 'avance de 2', 'avance de 2 pas', 'va tout droit']), mot(['s’arrête', 'arrête', 'stoppe', 'sort de la boucle', 'sort'])], etiquettes: ['droite', 'gauche', 'avance', 's’arrête', 'recule'], pourquoi: 'Deux « si… alors » : si aucune couleur n’est touchée, la voiture avance sans tourner. Le rouge fait sortir de la boucle.', taille: 9 };
    },
    () => { // le labyrinthe (exercice 8)
      const pas = pick([3, 5, 10]);
      const bl = [{ op: 'jusqua', c: VERT, corps: [{ op: 'si', c: { touche: 'flèche droite' }, corps: [{ op: 'ajx', n: pas }] }, { op: 'si', c: NOIR, corps: [{ op: 'aller', x: -200, y: -150 }] }] }];
      const x = pick([-100, -50, 0, 50]);
      return { consigne: 'Le labyrinthe : les murs sont noirs, la sortie est verte.', html: `${sc(bl)}Le lutin est en (${fr(x)} ; −150). On appuie une fois sur la flèche droite, il ne touche rien : son abscisse est {0}. Plus loin, il touche un mur : il va en {1}.`,
        trous: [num(x + pas), S.coord(-200, -150)], pourquoi: `${fr(x)} + ${pas} = ${fr(x + pas)}. S’il touche le noir, « aller à » le renvoie au départ : (−200 ; −150).`, taille: 11 };
    },
    () => { // économiser pour une manette
      const d = pick([0, 5, 10]), g = pick([5, 10]), p = pick([30, 40, 45]), bl = [{ op: 'mettre', v: 'jetons', n: d }, { op: 'jusqua', c: non(inf(v('jetons'), p)), corps: [{ op: 'ajouter', v: 'jetons', n: g }, { op: 'ajouter', v: 'jours', n: 1 }] }], E = executer(bl, { vars: { jours: 0 } });
      return { consigne: `${pick(PRENOMS)} veut un lot à ${p} jetons.`, html: `${sc(bl)}Au départ, jours = 0. À la fin, jetons = {0} et jours = {1}.`, trous: [num(E.vars.jetons), num(E.vars.jours)], pourquoi: `« non (jetons &lt; ${p}) » veut dire « au moins ${p} jetons ». On part de ${d} et on ajoute ${g} : ${E.vars.jours} jours pour avoir ${E.vars.jetons} jetons.`, taille: 4 };
    }
  ];

  const typo = MJ.Cond.typo, soigner = l => l.map(q => Object.assign(q, { html: typo(q.html), consigne: typo(q.consigne), pourquoi: typo(q.pourquoi) }));
  C.exos = { p1: () => soigner(tirer(P1, 8)), p2: () => soigner(tirer(P2, 8)), p3: () => soigner(tirer(P3, 8)) };
  C.aideSaisie = typo('Tape ta réponse : un nombre, « vraie » ou « fausse », ou un mot.');
})(window.MJ);
