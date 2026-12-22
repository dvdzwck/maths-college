/* Exercices (type A) du chapitre 20 de 3e « Algorithmique : sujets DNB Scratch ».
   Un exercice par grande partie de la leçon de David (I. Rappels : les briques de base, II. Se déplacer et dessiner,
   III. Les blocs personnalisés, IV. Le hasard), avec les exemples et les exercices de la leçon, des questions flash et du contrôle
   (programme de calcul, tableau de suivi, année bissextile, escalier, frises, nombre mystère, simulation de dé, jeu de la cible).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Les nombres restent simples, pour le calcul de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond, D = MJ.Dnb;
  const { fr, script, executer, num, coord, vraiFaux, xi } = S;
  const { v, inf, sup, eg, et } = K;
  const { av, g, d, met, aj, rp, dire, app, DEF, DRAP, rep, par, stylo, lever } = D;
  const mot = (...a) => S.mot(...a);
  const ouiNon = (v, msg) => ({ ...vraiFaux(v, msg), rep: v ? 'oui' : 'non' });
  const C = MJ.CONTENT['3e/ch20'];

  const tirer = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const sc = (...listes) => `<div class="ro-q-script lu-scripts">${listes.map(b => `<div class="ar-defile">${script(b)}</div>`).join('')}</div>`;
  const it = n => `<i class="ro-var">${n}</i>`;
  const dem = q => ({ op: 'demander', q });
  const prob = (k, n, o) => { const t = MJ.Proba.prob(k, n, o); return t; };
  const expr = (attendu, o) => MJ.Lit.expr(attendu, o);
  const x2 = a => ({ fois: [a, a] });
  const POLY = [[3, 'triangle équilatéral'], [4, 'carré'], [5, 'pentagone'], [6, 'hexagone'], [8, 'octogone']];

  /* ================= Partie I : les briques de base ================= */
  const P1 = [
    () => { // le programme de la leçon : boucle puis condition
      const p = pick([2, 3, 4, 5, 6]), but = 12, bl = [met('n', 0), { op: 'jusqua', c: sup(v('n'), 10), corps: [aj('n', p)] }, { op: 'sinon', c: eg(v('n'), but), corps: [dire('Gagné')], autre: [dire('Perdu')] }];
      const E = executer(bl), n = E.vars.n;
      return { consigne: 'Fais le tableau de suivi de n dans ta tête.', html: `${sc(bl)}À la fin, ${it('n')} = {0} et le lutin dit {1}.`, trous: [num(n, { [n - p]: `${n - p} &gt; 10 est fausse : la boucle continue.` }), mot([E.dits[0]])], etiquettes: ['Gagné', 'Perdu', '10', '12', '15'],
        pourquoi: `${it('n')} vaut ${Array.from({ length: n / p + 1 }, (_, i) => i * p).join(', ')}. ${n} &gt; 10 : on sort de la boucle${n === but ? '' : `, et ${n} n’est pas égal à 12`}.`, taille: 6 };
    },
    () => { // programme de calcul au carré (exercice 1)
      const a = rand(1, 3), c = pick([1, 4, 9]), bl = [dem('Choisis un nombre'), met('a', { plus: [rep, a] }), met('b', x2(v('a'))), met('c', { moins: [v('b'), c] }), dire(v('c'))];
      const r = [rand(1, 5), -a - rand(1, 3)], f = r.map(n => executer(bl, { reponse: n }).dits[0]);
      return { consigne: 'Que dit le lutin ?', html: `${sc(bl)}On répond ${r[0]} : il dit {0}.<br>On répond ${fr(r[1])} : il dit {1}.`, trous: f.map(n => num(n)),
        pourquoi: r.map(n => `Avec ${fr(n)} : a = ${fr(n + a)}, b = ${(n + a) ** 2}, c = ${fr((n + a) ** 2 - c)}`).join(' ; ') + '.', taille: 4 };
    },
    () => { // traduire par une expression
      const a = rand(2, 6), k = rand(2, 5), T = pick([
        [[met('a', { plus: [rep, a] }), met('b', { fois: [v('a'), k] }), dire(v('b'))], `${k}(x + ${a})`, `${k}x + ${a}`, 'Tout le résultat de l’addition est multiplié : pense aux parenthèses.'],
        [[met('a', { fois: [rep, k] }), met('b', { plus: [v('a'), a] }), dire(v('b'))], `${k}x + ${a}`, `${k}(x + ${a})`, 'On multiplie d’abord, puis on ajoute.'],
        [[met('a', x2(rep)), aj('a', a), dire(v('a'))], `x² + ${a}`, `(x + ${a})²`, 'On met d’abord le nombre au carré, puis on ajoute.'],
        [[met('a', { plus: [rep, a] }), met('a', x2(v('a'))), dire(v('a'))], `(x + ${a})²`, `x² + ${a}`, 'C’est toute la somme qui est mise au carré.']
      ]);
      return { consigne: 'Traduis le programme par une expression.', html: `${sc([dem('Nombre ?'), ...T[0]])}On répond ${xi}. Le lutin dit : {0}`, trous: [expr(T[1], { msgs: { [T[2]]: T[3] } })],
        aide: 'Toute expression égale est acceptée. Pour un carré, tape ² ou ^2.', pourquoi: `Le résultat est ${T[1]}.`, taille: 12 };
    },
    () => { // quel nombre pour obtenir 0 ?
      const k = rand(2, 6), s = pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), b = k * s, bl = [dem('Nombre ?'), met('a', { fois: [rep, k] }), met('b', b > 0 ? { moins: [v('a'), b] } : { plus: [v('a'), -b] }), dire(v('b'))];
      return { consigne: 'Remonte le programme.', html: `${sc(bl)}Le lutin dit 0. Le nombre choisi est {0}.`, trous: [num(s, { [-s]: 'Attention au signe !', [Math.abs(b)]: `Il reste à diviser par ${k}.` })], pourquoi: `${k}x ${b > 0 ? `− ${b}` : `+ ${-b}`} = 0 donne ${k}x = ${fr(b)}, donc x = ${fr(s)}.`, taille: 4 };
    },
    () => { // tableau de suivi (exercice 2)
      const n0 = pick([1, 1, 2]), bl = [met('n', n0), met('s', 0), rp(3, met('n', { fois: [v('n'), 2] }), aj('s', v('n'))), dire(v('s'))];
      const n = [1, 2, 3].map(i => n0 * 2 ** i), s = [n[0], n[0] + n[1], n[0] + n[1] + n[2]];
      return { consigne: 'Complète le tableau de suivi.', html: `${sc(bl)}<div class="ar-defile"><table class="ro-tab lu-tab"><tr><th>Passage</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><th>${it('n')}</th><td>${n0}</td><td>${n[0]}</td><td>{0}</td><td>{1}</td></tr><tr><th>${it('s')}</th><td>0</td><td>${s[0]}</td><td>{2}</td><td>{3}</td></tr></table></div>`,
        trous: [num(n[1]), num(n[2]), num(s[1], { [n[1]]: '« ajouter » : on garde l’ancienne valeur de s.' }), num(s[2])], pourquoi: `${it('n')} double à chaque passage, et ${it('s')} additionne : ${n.join(' + ')} = ${s[2]}.`, taille: 3 };
    },
    () => { // deux programmes (contrôle)
      const n = pick([2, 3, 4, 5, -2, -3, -4]), A = [dem('Nombre ?'), met('A', { plus: [rep, 1] }), met('A', x2(v('A'))), dire(v('A'))], B = [dem('Nombre ?'), met('B', x2(rep)), aj('B', 1), dire(v('B'))];
      return { consigne: 'Deux programmes qui se ressemblent.', html: `${sc(A, B)}Avec ${fr(n)}, le premier programme donne {0} et le second donne {1}.`, trous: [num((n + 1) ** 2, { [n * n + 1]: 'On ajoute 1 avant de mettre au carré.' }), num(n * n + 1, { [(n + 1) ** 2]: 'On met au carré avant d’ajouter 1.' })],
        pourquoi: `(${fr(n)} + 1)² = ${(n + 1) ** 2} et ${n < 0 ? `(${fr(n)})` : n}² + 1 = ${n * n + 1}.`, taille: 4 };
    },
    () => { // doubler jusqu'à dépasser
      const k0 = pick([1, 3, 5]), l = pick([10, 20, 30]), E = executer([met('k', k0), { op: 'jusqua', c: sup(v('k'), l), corps: [met('k', { fois: [2, v('k')] })] }]), k = E.vars.k, t = E.tests.length - 1;
      return { consigne: 'Quand la boucle s’arrête-t-elle ?', html: `${sc([met('k', k0), { op: 'jusqua', c: sup(v('k'), l), corps: [met('k', { fois: [2, v('k')] })] }])}Valeur finale : ${it('k')} = {0}. La boucle s’exécute {1} fois.`, trous: [num(k, { [k / 2]: `${k / 2} &gt; ${l} est fausse : on continue.` }), num(t, { [t + 1]: 'La valeur de départ ne compte pas comme un passage.' })],
        pourquoi: `${E.tests.map(x => x.vars.k).join(' → ')} : ${t} passages.`, taille: 4 };
    },
    () => { // année bissextile (exercice 7)
      const a = pick([2024, 2028, 2032]), bl = [dem('Année ?'), { op: 'sinon', c: eg({ mod: [rep, 4] }, 1), corps: [dire('bissextile')], autre: [dire('non bissextile')] }];
      return { consigne: 'Trouve l’erreur. Règle simplifiée : une année est bissextile si elle est divisible par 4.', html: `${sc(bl)}Pour ${a}, réponse modulo 4 = {0}. Il faut donc remplacer le 1 de la condition par {1}.`, trous: [num(0, { [a / 4]: 'C’est le quotient : on demande le reste.' }), num(0)], pourquoi: `${a} = 4 × ${a / 4} : le reste est 0. Il faut tester « réponse modulo 4 = 0 ».`, taille: 4 };
    },
    () => ({ // définitions
      consigne: 'Complète les définitions.', html: 'Une case mémoire qui porte un nom : c’est une {0}.<br>Répéter des instructions : c’est une {1}.<br>« Si… alors… sinon » : c’est une instruction {2}.',
      trous: [mot(['variable']), mot(['boucle']), mot(['conditionnelle'])], etiquettes: ['variable', 'boucle', 'conditionnelle', 'aléatoire'], pourquoi: 'Variables, boucles et conditions : les trois briques de presque tous les programmes du brevet.', taille: 14
    }),
    () => { // mettre ou ajouter
      const a = rand(2, 6), b = rand(3, 9), k = rand(2, 5), bl = [met('n', a), aj('n', b), met('m', v('n')), met('n', k), aj('m', v('n'))], E = executer(bl);
      return { consigne: '« mettre » remplace, « ajouter » augmente.', html: `${sc(bl)}À la fin, ${it('n')} = {0} et ${it('m')} = {1}.`, trous: [num(E.vars.n, { [a + b + k]: '« mettre » efface l’ancienne valeur.' }), num(E.vars.m, { [2 * k]: `${it('m')} a gardé la valeur ${a + b}.` })], pourquoi: `${it('n')} = ${a} + ${b} = ${a + b}, copié dans ${it('m')}. Puis ${it('n')} = ${k} et ${it('m')} = ${a + b} + ${k} = ${E.vars.m}.`, taille: 4 };
    }
  ];

  /* ================= Partie II : se déplacer et dessiner ================= */
  const marches = (x, y, n, l, h) => [{ op: 'aller', x, y }, { op: 'orienter', d: 90 }, stylo, rp(n, av(l), g(90), av(h), d(90))];
  const P2 = [
    () => ({ // la scène
      consigne: 'Le repère de la scène.', html: `Sur la scène, ${xi} va de {0} à 240 et ${S.yi} va de −180 à {1}. Le centre a pour coordonnées {2}.`,
      trous: [num(-240), num(180), coord(0, 0)], pourquoi: 'La scène mesure 480 sur 360, et son centre est (0 ; 0).', aide: 'Des coordonnées s’écrivent (3 ; −2).', taille: 8
    }),
    () => { // orientation après un virage
      const o = pick([90, 0]), s = pick(['droite', 'gauche']), E = executer([{ op: 'orienter', d: o }, { op: s, a: 90 }]), m = S.DIR[E.d].replace(/^vers (le |la )/, '');
      return { consigne: 'Dans quelle direction regarde le lutin ?', html: `${sc([{ op: 'orienter', d: o }, { op: s, a: 90 }])}Au début, il regarde vers {0}. À la fin, il regarde vers {1}.`, trous: [mot(o === 90 ? ['la droite', 'droite'] : ['le haut', 'haut']), mot({ haut: ['le haut', 'haut'], bas: ['le bas', 'bas'], droite: ['la droite', 'droite'], gauche: ['la gauche', 'gauche'] }[m])],
        etiquettes: ['le haut', 'le bas', 'la droite', 'la gauche'], pourquoi: `Orientation ${o} : ${S.DIR[o]}. Après le virage : ${S.DIR[E.d]}.`, taille: 10 };
    },
    () => { // angle d'un polygone
      const [a, b] = shuffle(POLY).slice(0, 2);
      return { consigne: 'De quel angle faut-il tourner à chaque sommet ?', html: `Pour un ${a[1]}${a[0] > 4 ? ' régulier' : ''} : {0}°.<br>Pour un ${b[1]}${b[0] > 4 ? ' régulier' : ''} : {1}°.`, trous: [a, b].map(([n]) => num(360 / n, n === 4 ? {} : { [180 - 360 / n]: 'C’est l’angle intérieur : le lutin tourne de l’angle extérieur.' })), pourquoi: `360 ÷ ${a[0]} = ${360 / a[0]} et 360 ÷ ${b[0]} = ${360 / b[0]}.`, taille: 4 };
    },
    () => { // quelle figure ? (exercice 4)
      const [n, nom] = pick(POLY), c = pick([20, 30, 50, 60]);
      return { consigne: 'Quelle figure ?', html: `${sc([stylo, rp(n, av(c), d(360 / n))])}Le lutin trace un {0} de côté ${c}. Son périmètre est de {1} pas.`, trous: [mot(n === 3 ? ['triangle équilatéral', 'triangle'] : n === 4 ? ['carré'] : [nom, `${nom} régulier`]), num(n * c)], etiquettes: [...POLY.map(p => p[1]), String(n * c)], pourquoi: `${n} côtés égaux et ${n} × ${360 / n} = 360° : ${n} × ${c} = ${n * c} pas.`, taille: 20 };
    },
    () => { // escalier (exercice 5)
      const n = rand(3, 5), l = pick([20, 30, 40]), h = pick([10, 20, 30]), x = pick([-150, -100, 0]), y = pick([-100, -50, 0]), X = x + n * l, Y = y + n * h;
      return { consigne: 'L’escalier du brevet.', html: `${sc(marches(x, y, n, l, h))}À la fin, le lutin est au point de coordonnées {0}.`, trous: [coord(X, Y)], aide: 'Des coordonnées s’écrivent (3 ; −2).', pourquoi: `${xi} = ${fr(x)} + ${n} × ${l} = ${fr(X)} et ${S.yi} = ${fr(y)} + ${n} × ${h} = ${fr(Y)}.`, taille: 10 };
    },
    () => { // ne pas sortir de la scène
      const h = pick([20, 30, 40, 50]), y = pick([-100, -60, -20, 0]), m = Math.floor((180 - y) / h);
      return { consigne: 'Attention au bord de la scène !', html: `Un escalier part de l’ordonnée ${fr(y)}. Chaque marche monte de ${h} pas. La scène s’arrête à ${S.yi} = 180.<br>Le lutin doit monter d’au plus {0} pas : il peut tracer au maximum {1} marches.`, trous: [num(180 - y), num(m, { [m + 1]: `${m + 1} × ${h} = ${(m + 1) * h} : c’est trop haut.` })], pourquoi: `180 − ${y < 0 ? `(${fr(y)})` : y} = ${180 - y}, et ${m} × ${h} = ${m * h} ⩽ ${180 - y}.`, taille: 4 };
    },
    () => { // angle extérieur
      const [n, nom] = pick(POLY.filter(p => p[0] > 4)), i = 180 - 360 / n;
      return { consigne: 'Angle intérieur ou extérieur ?', html: `Dans un ${nom} régulier, l’angle intérieur mesure ${i}°. Le lutin tourne de 180 − ${i} = {0}°. En ${n} virages, il tourne en tout de {1}°.`, trous: [num(180 - i), num(360)], pourquoi: `${n} × ${180 - i} = 360 : un tour complet.`, taille: 4 };
    },
    () => { // compléter un script
      const [n, nom] = pick(POLY), c = pick([40, 50, 70, 80]);
      return { consigne: `Complète pour tracer un ${nom}${n > 4 ? ' régulier' : ''} de périmètre ${n * c} pas.`, html: sc([DRAP, stylo, rp('<b>{0}</b>', av('<b>{1}</b>'), g('<b>{2}</b>'))]), trous: [num(n), num(c, { [n * c]: 'C’est le périmètre : on veut un seul côté.' }), num(360 / n, n === 4 ? {} : { [180 - 360 / n]: 'C’est l’angle intérieur.' })], pourquoi: `${n} côtés ; ${n * c} ÷ ${n} = ${c} pas ; 360 ÷ ${n} = ${360 / n}°.`, taille: 4 };
    },
    () => { // modifier l'escalier (exercice 5, question 3)
      const n = rand(4, 6), L = pick([120, 180, 240]), l = pick([20, 30, 40].filter(k => L % k === 0)), h = pick([10, 20]);
      return { consigne: 'Modifie le programme.', html: `${sc([rp(5, av(l), g(90), av(h), d(90))])}On veut que l’escalier mesure ${L} pas de large. Il faut remplacer 5 par {0}. Il aura alors une hauteur de {1} pas.`, trous: [num(L / l), num(L / l * h)], pourquoi: `${L} ÷ ${l} = ${L / l} marches, et ${L / l} × ${h} = ${L / l * h}.`, taille: 4 };
    }
  ];

  /* ================= Partie III : les blocs personnalisés ================= */
  const frise = (nom, x0, t, pas, n) => [DRAP, { op: 'aller', x: x0, y: 0 }, { op: 'orienter', d: 90 }, met('L', t), rp(n, app(nom, v('L')), av(v('L')), aj('L', pas))];
  const motif = c => ({ op: 'definir', nom: 'motif', corps: [stylo, rp(3, av(c), g(120)), lever] });
  const P3 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Un bloc {0} regroupe une suite d’instructions sous un {1}. On peut lui donner une valeur d’entrée : c’est son {2}.',
      trous: [mot(['personnalisé', 'perso']), mot(['nom']), mot(['paramètre'])], etiquettes: ['personnalisé', 'nom', 'paramètre', 'lutin', 'capteur'], pourquoi: 'On évite ainsi de répéter le même code, et le programme est plus lisible.', taille: 13
    }),
    () => { // frise de carrés
      const n = pick([3, 4]), t = pick([10, 20]), pas = pick([10, 20]), x0 = pick([-200, -150, -100]), c = Array.from({ length: n }, (_, i) => t + i * pas), X = x0 + c.reduce((a, b) => a + b, 0);
      return { consigne: 'La frise de carrés.', html: `${sc([DEF.carre], frise('carré', x0, t, pas, n))}Le côté du dernier carré mesure {0} pas. À la fin, l’abscisse du lutin est {1}.`, trous: [num(c[n - 1], { [c[n - 1] + pas]: 'L augmente encore après le dernier carré, mais on ne trace plus.' }), num(X)], pourquoi: `Côtés : ${c.join(', ')}. ${fr(x0)} + ${c.join(' + ')} = ${fr(X)}.`, taille: 5 };
    },
    () => { // longueur totale (exercice 6)
      const n = pick([3, 4]), t = pick([10, 20, 30]), pas = pick([10, 20]), c = Array.from({ length: n }, (_, i) => t + i * pas), s = c.reduce((a, b) => a + b, 0);
      return { consigne: 'Quelle longueur le stylo a-t-il tracée ?', html: `${sc([DEF.triangle], [DRAP, met('L', t), rp(n, app('triangle', v('L')), aj('L', pas))])}Le programme trace {0} triangles. Le plus grand a pour côté {1}. Longueur totale tracée : {2} pas.`, trous: [num(n), num(c[n - 1], { [c[n - 1] + pas]: 'L augmente encore après le dernier triangle.' }), num(3 * s, { [s]: 'Chaque triangle a trois côtés.' })], pourquoi: `3 × (${c.join(' + ')}) = 3 × ${s} = ${3 * s} pas.`, taille: 4 };
    },
    () => { // la frise de triangles (contrôle)
      const c = pick([30, 40, 50]), e = pick([10, 20]), a = c + e, n = pick([3, 4, 5]), x0 = -200;
      return { consigne: 'La frise de triangles.', html: `${sc([motif(c)], [DRAP, { op: 'aller', x: x0, y: 0 }, { op: 'orienter', d: 90 }, rp(n, app('motif'), av(a))])}Deux triangles voisins sont séparés de {0} pas. À la fin, l’abscisse du lutin est {1}.`, trous: [num(e, { [a]: `${a} est la distance entre deux départs : enlève la largeur du triangle.` }), num(x0 + n * a)], pourquoi: `${a} − ${c} = ${e}, et −200 + ${n} × ${a} = ${fr(x0 + n * a)}.`, taille: 5 };
    },
    () => { // compléter un bloc
      const [n, nom] = pick(POLY);
      return { consigne: `Complète le bloc « ${nom} ».`, html: sc([{ op: 'definir', nom, par: 'côté', corps: [stylo, rp('<b>{0}</b>', av(par('côté')), g('<b>{1}</b>')), lever] }]), trous: [num(n), num(360 / n, n === 4 ? {} : { [180 - 360 / n]: 'C’est l’angle intérieur.' })], pourquoi: `${n} côtés, et 360 ÷ ${n} = ${360 / n}°.`, taille: 4 };
    },
    () => { // le bloc polygone à paramètre
      const [n, nom] = pick(POLY.filter(p => p[0] !== 4));
      return { consigne: 'Un seul bloc pour tous les polygones.', html: `${sc([{ op: 'definir', nom: 'polygone', par: 'n', corps: [rp(par('n'), av(40), g({ div: [360, par('n')] }))] }], [app('polygone', n)])}Le lutin trace un {0}. À chaque sommet, il tourne de {1}°.`, trous: [mot(n === 3 ? ['triangle équilatéral', 'triangle'] : [nom, `${nom} régulier`]), num(360 / n)], etiquettes: [...POLY.map(p => p[1]), ...[...new Set(['60', '90', String(360 / n)])]], pourquoi: `Le paramètre vaut ${n} : ${n} côtés, et 360 ÷ ${n} = ${360 / n}.`, taille: 20 };
    },
    () => { // nombre maximal de motifs
      const a = pick([50, 60, 70, 80]), c = a - pick([10, 20]), x0 = -200, m = Math.floor((240 - x0 - c) / a) + 1;
      return { consigne: 'La frise ne doit pas dépasser l’abscisse 240.', html: `Le bloc « motif » trace un triangle de côté ${c}. Le premier part de l’abscisse −200, puis le lutin avance de ${a} entre deux motifs.<br>Le 2<sup>e</sup> triangle part de l’abscisse {0} et se termine à l’abscisse {1}. On peut tracer au maximum {2} motifs.`, trous: [num(x0 + a), num(x0 + a + c), num(m, { [m + 1]: `Le ${m + 1}ᵉ se terminerait à ${x0 + a * m + c}.` })],
        pourquoi: `Le ${m}ᵉ motif se termine à −200 + ${m - 1} × ${a} + ${c} = ${fr(x0 + a * (m - 1) + c)}, le suivant dépasserait 240.`, taille: 5 };
    },
    () => { // où est le lutin après le bloc ?
      const x = pick([-100, -50, 0, 50]), c = pick([30, 40, 60]);
      return { consigne: 'Où est le lutin ?', html: `${sc([DEF.carre], [{ op: 'aller', x, y: 0 }, { op: 'orienter', d: 90 }, app('carré', c), av(c)])}Juste après le bloc « carré », l’abscisse du lutin est {0}. À la fin du programme, elle est {1}.`, trous: [num(x, { [x + c]: 'Après 4 côtés, le lutin est revenu à son départ.' }), num(x + c)], pourquoi: `Le carré ramène le lutin en ${fr(x)}, puis il avance de ${c} : ${fr(x)} + ${c} = ${fr(x + c)}.`, taille: 5 };
    },
    () => { // appeler le bon bloc
      const c = pick([25, 30, 45, 60]), n = pick([3, 5, 6]);
      return { consigne: 'Le paramètre change, le bloc reste le même.', html: `${sc([DEF.carre])}L’appel « carré ${c} » trace {0} pas. Si on l’appelle ${n} fois au même endroit, le stylo parcourt {1} pas.`, trous: [num(4 * c, { [c * c]: 'C’est l’aire : on demande la longueur du trait.' }), num(4 * c * n)], pourquoi: `4 × ${c} = ${4 * c}, puis ${n} × ${4 * c} = ${4 * c * n}.`, taille: 5 };
    }
  ];

  /* ================= Partie IV : le hasard ================= */
  const alea = (a, b) => `<span class="sb-script">${S.ovale({ hasard: [a, b] })}</span>`;
  const P4 = [
    () => { // probabilité d'une valeur, d'un nombre pair
      const n = pick([4, 6, 8, 10, 20]), k = rand(1, n);
      return { consigne: 'Quelle est la probabilité ?', html: `${alea(1, n)}<br>Obtenir ${k} : {0} &nbsp; Obtenir un nombre pair : {1}`, trous: [prob(1, n), prob(n / 2, n)], pourquoi: `${n} nombres équiprobables, dont ${n / 2} pairs : 1/${n} et ${n / 2}/${n} = 1/2.`, aide: 'Fraction, décimal ou pourcentage.', taille: 5 };
    },
    () => { // combien environ ?
      const n = pick([2, 4, 5, 10]), t = pick([100, 200, 1000]);
      return { consigne: 'Un grand nombre d’essais.', html: `${sc([rp(t, met('tirage', { hasard: [1, n] }), { op: 'si', c: eg(v('tirage'), 1), corps: [aj('compteur', 1)] })])}Au départ, compteur = 0. À la fin, il vaut environ {0}.`, trous: [num(t / n)], pourquoi: `La probabilité d’obtenir 1 est 1/${n} : ${fr(t)} ÷ ${n} = ${fr(t / n)}.`, taille: 5 };
    },
    () => { // simulation de dé (exercice 8)
      const N = pick([1000, 10000]), f = N === 1000 ? rand(155, 178) : rand(1610, 1720);
      return { consigne: 'La simulation de dé.', html: `${sc([met('six', 0), rp(N, met('dé', { hasard: [1, 6] }), { op: 'si', c: eg(v('dé'), 6), corps: [aj('six', 1)] }), dire(v('six'))])}Le lutin dit ${fr(f)}. La fréquence des 6 est {0}. Est-ce cohérent avec 1/6 ≈ 0,167 ? {1}`, trous: [num(f / N), ouiNon(true, 'La fréquence est proche de 0,167.')], aide: 'Écris la fréquence en décimal, puis réponds par oui ou non.', pourquoi: `${fr(f)} ÷ ${fr(N)} = ${fr(f / N)}, proche de 0,167.`, taille: 7 };
    },
    () => { // compter les pairs
      const [m, t] = pick([[2, 'nombres pairs'], [3, 'multiples de 3'], [5, 'multiples de 5']]);
      return { consigne: `Complète pour compter les ${t}.`, html: sc([met('tirage', { hasard: [1, 30] }), { op: 'si', c: eg({ mod: [v('tirage'), '<b>{0}</b>'] }, '<b>{1}</b>'), corps: [aj('compteur', '<b>{2}</b>')] }]), trous: [num(m), num(0, { 1: 'Le reste doit être nul.' }), num(1)], pourquoi: `Un multiple de ${m} a pour reste 0 dans la division par ${m}. On compte un par un.`, taille: 3 };
    },
    () => { // le jeu de la cible (contrôle)
      const [a, b, c] = pick([[60, 80, 100], [30, 40, 50], [80, 60, 100], [90, 120, 150], [40, 30, 50]]), x = pick([-1, 1]) * a, y = pick([-1, 1]) * b, oui = c < 100;
      return { consigne: 'Le jeu de la cible : le compteur augmente quand le point M est à moins de 100 pas du centre O.', html: `${sc([met('d', { racine: { plus: [x2(v('x')), x2(v('y'))] } }), { op: 'si', c: inf(v('d'), 100), corps: [aj('compteur', 1)] }])}${xi} = ${fr(x)} et ${S.yi} = ${fr(y)}. La distance OM vaut {0}. Le compteur augmente-t-il ? {1}`, trous: [num(c, { [a + b]: 'Utilise le théorème de Pythagore.', [c * c]: 'Il reste à prendre la racine carrée.' }), ouiNon(oui, c === 100 ? '100 &lt; 100 est fausse.' : 'Compare la distance avec 100.')],
        aide: 'Réponds par un nombre, puis par oui ou non.', pourquoi: `${a}² + ${b}² = ${fr(a * a + b * b)} = ${c}². ${c} &lt; 100 est ${K.mot(oui)}.`, taille: 5 };
    },
    () => { // nombre mystère (exercice 3)
      const m = rand(27, 48), N = pick([50, 100]), haut = rand(m + 1, 50), bas = rand(5, 25);
      return { consigne: 'Le jeu du nombre mystère.', html: `${sc([met('mystère', { hasard: [1, N] }), { op: 'jusqua', c: eg(rep, v('mystère')), corps: [dem('Ton nombre ?'), { op: 'si', c: inf(rep, v('mystère')), corps: [dire('Plus grand')] }, { op: 'si', c: sup(rep, v('mystère')), corps: [dire('Plus petit')] }] }])}Le nombre mystère est ${m}. On propose ${haut} : le lutin dit {0}. On propose ${bas} : il dit {1}. Probabilité de trouver dès le premier essai : {2}`,
        trous: [mot(['Plus petit']), mot(['Plus grand']), prob(1, N)], etiquettes: ['Plus petit', 'Plus grand', `1/${N}`, '1/2', `${m}/${N}`], pourquoi: `${haut} &gt; ${m} et ${bas} &lt; ${m}. Il y a ${N} nombres possibles : 1/${N}.`, taille: 12 };
    },
    () => { // combien d'issues ?
      const a = pick([-10, -5, -3, 0, 5]), b = pick([5, 10, 12].filter(k => k > a)), n = b - a + 1;
      return { consigne: 'Combien de nombres possibles ?', html: `${alea(a, b)}<br>Ce bloc peut donner {0} nombres différents. La probabilité d’obtenir ${b} est {1}.`, trous: [num(n, { [n - 1]: 'Compte aussi le premier nombre.' }), prob(1, n)], pourquoi: `De ${fr(a)} à ${b}, il y a ${b} − ${a < 0 ? `(${fr(a)})` : a} + 1 = ${n} entiers.`, taille: 5 };
    },
    () => { // une condition et sa probabilité
      const n = pick([6, 10, 20]), k = n === 6 ? rand(2, 4) : n === 10 ? rand(2, 8) : pick([5, 10, 15]), s = pick([inf, sup]), fav = s === inf ? k - 1 : n - k;
      return { consigne: 'Quelle est la probabilité que la condition soit vraie ?', html: `${sc([met('tirage', { hasard: [1, n] }), { op: 'si', c: s(v('tirage'), k), corps: [dire('Gagné')] }])}Il y a {0} nombres gagnants. Le lutin dit « Gagné » avec une probabilité de {1}.`, trous: [num(fav, { [fav + 1]: `${k} ${s === inf ? '&lt;' : '&gt;'} ${k} est fausse : ${k} ne gagne pas.` }), prob(fav, n)], pourquoi: `Gagnants : de ${s === inf ? 1 : k + 1} à ${s === inf ? k - 1 : n}, soit ${fav} sur ${n}.`, taille: 5 };
    },
    () => ({ // vocabulaire
      consigne: 'Complète.', html: `${alea(1, 6)}<br>Ce bloc permet de {0} un dé. Les six nombres sont {1}. Sur un grand nombre d’essais, la {2} de chaque nombre est proche de sa probabilité.`,
      trous: [mot(['simuler', 'remplacer', 'imiter']), mot(['équiprobables']), mot(['fréquence'])], etiquettes: ['simuler', 'équiprobables', 'fréquence', 'moyenne', 'croissants'], pourquoi: 'C’est le lien entre fréquence et probabilité.', taille: 14
    })
  ];

  const typo = K.typo, soigner = l => l.map(q => Object.assign(q, { html: typo(q.html), consigne: typo(q.consigne), pourquoi: typo(q.pourquoi) }));
  C.gens = { P1, P2, P3, P4 };
  C.exos = { p1: () => soigner(tirer(P1, 8)), p2: () => soigner(tirer(P2, 8)), p3: () => soigner(tirer(P3, 8)), p4: () => soigner(tirer(P4, 8)) };
  C.aideSaisie = 'Tape ta réponse : un nombre ou un mot.';
})(window.MJ);
