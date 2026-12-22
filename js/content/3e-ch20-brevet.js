/* Contenu du chapitre 20 de 3e « Algorithmique : sujets DNB Scratch » (univers « L’Atelier des lutins de Noël »).
   Ce fichier contient :
   - MJ.Dnb : programmes types du brevet (blocs personnalisés, frises, suites de calculs), tableau de suivi des variables,
     le dessin du lutin, la comparaison de deux tracés ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les blocs Scratch et leur exécution sont dans MJ.Scr (js/content/3e-ch04-scratch.js), les conditions dans MJ.Cond
   (js/content/3e-ch13-conditions.js), les probabilités tapées dans MJ.Proba (js/content/3e-ch15-probabilites.js).
   Source : la leçon de David « [cours]Algorithmique sujets DNB Scratch.tex », les questions flash et le contrôle du même dossier
   (Drive, Mes cours de collège, 3e, chapitre 20) : I. Rappels : les briques de base, II. Se déplacer et dessiner,
   III. Les blocs personnalisés, IV. Le hasard. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond, fr = S.fr;
  const { v, inf, sup, eg, et } = K;
  const rep = { rep: true }, par = nom => ({ par: nom });
  const typo = K.typo;
  if (MJ.Lit && MJ.Lit.themesItalique && !MJ.Lit.themesItalique.includes('lutins')) MJ.Lit.themesItalique.push('lutins');

  /* ================= Raccourcis d'écriture des blocs ================= */
  const av = n => ({ op: 'avancer', n }), g = a => ({ op: 'gauche', a }), d = a => ({ op: 'droite', a });
  const met = (nom, n) => ({ op: 'mettre', v: nom, n }), aj = (nom, n) => ({ op: 'ajouter', v: nom, n });
  const rp = (n, ...corps) => ({ op: 'repeter', n, corps }), dire = n => ({ op: 'dire', n });
  const app = (nom, n) => ({ op: 'bloc', nom, n }), stylo = { op: 'stylo' }, lever = { op: 'lever' };
  const DRAP = { op: 'drapeau' };

  /* ================= Blocs personnalisés de la leçon ================= */
  const DEF = {
    carre: { op: 'definir', nom: 'carré', par: 'côté', corps: [stylo, rp(4, av(par('côté')), g(90)), lever] },
    triangle: { op: 'definir', nom: 'triangle', par: 'côté', corps: [stylo, rp(3, av(par('côté')), g(120)), lever] }
  };

  /* ================= Tracés ================= */
  /* Deux tracés identiques ? Chaque trait est découpé en petits morceaux : l'ordre et le sens n'ont pas d'importance. */
  const morceaux = traits => {
    const out = new Set();
    traits.forEach(([a, b, c, e]) => {
      const n = Math.max(1, Math.round(Math.hypot(c - a, e - b) / 5));
      for (let i = 0; i < n; i++) out.add(`${Math.round(a + (c - a) * (i + .5) / n)},${Math.round(b + (e - b) * (i + .5) / n)}`);
    });
    return out;
  };
  const memeTrace = (t1, t2) => {
    const A = [...morceaux(t1)], B = [...morceaux(t2)];
    const proche = (p, L) => { const [x, y] = p.split(',').map(Number); return L.some(q => { const [a, b] = q.split(',').map(Number); return Math.abs(a - x) <= 1 && Math.abs(b - y) <= 1; }); };
    return A.length > 0 && B.length > 0 && A.every(p => proche(p, B)) && B.every(p => proche(p, A));
  };
  /* Cadre [xmin, xmax, ymin, ymax] d'un ou plusieurs tracés, arrondi au pas du quadrillage */
  const cadre = (listes, pas) => {
    const X = listes.flatMap(t => t.flatMap(s => [s[0], s[2]])).concat(0), Y = listes.flatMap(t => t.flatMap(s => [s[1], s[3]])).concat(0);
    return [Math.floor(Math.min(...X) / pas - .5) * pas, Math.ceil(Math.max(...X) / pas + .5) * pas, Math.floor(Math.min(...Y) / pas - .5) * pas, Math.ceil(Math.max(...Y) / pas + .5) * pas];
  };
  /* Le lutin vu de dessus, tourné vers le haut : bonnet vert, pompon, oreilles pointues */
  const LUTIN = (k = 1) => `<g transform="scale(${k})">
      <path d="M-13 4 L-25 10 L-12 13 Z M13 4 L25 10 L12 13 Z" fill="#ffd9b8" stroke="#3a1420" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="0" cy="6" r="14" fill="#ffd9b8" stroke="#3a1420" stroke-width="3"/>
      <path d="M-15 4 Q-10 -20 0 -30 Q10 -20 15 4 Q0 -4 -15 4 Z" fill="#1f8a4c" stroke="#3a1420" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-16 5 Q0 -5 16 5" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-31" r="5.5" fill="#ffc94a" stroke="#3a1420" stroke-width="2.5"/>
    </g>`;

  /* ================= Programmes à suivre pas à pas (tableau de suivi) =================
     Chaque programme : { avant: [blocs], boucle: bloc, noms: [variables], fin: variable dite à la fin } */
  const valeurs = P => {
    /* valeurs des variables avant la boucle (passage 0), puis après chaque passage */
    const corps = P.boucle.corps, lignes = [S.executer(P.avant).vars];
    const fini = () => (P.boucle.op === 'jusqua' ? S.evaluer(P.boucle.c, lignes[lignes.length - 1]) : lignes.length > P.boucle.n);
    while (!fini() && lignes.length < 12) lignes.push(S.executer(corps, { vars: lignes[lignes.length - 1] }).vars);
    return lignes;
  };
  const script = P => [DRAP, ...P.avant, P.boucle, dire(v(P.fin))];
  const SUIVI = {
    somme() { const p = pick([2, 3, 5, 10]); return { avant: [met('n', 0), met('s', 0)], boucle: rp(4, aj('n', p), aj('s', v('n'))), noms: ['n', 's'], fin: 's' }; },
    double() { const n = pick([1, 1, 2, 3]); return { avant: [met('n', n), met('s', 0)], boucle: rp(n > 1 ? 3 : 4, met('n', { fois: [v('n'), 2] }), aj('s', v('n'))), noms: ['n', 's'], fin: 's' }; },
    jusqua() { const p = pick([3, 4, 6, 7]), t = rand(3, 5); return { avant: [met('n', 0), met('t', 0)], boucle: { op: 'jusqua', c: sup(v('n'), p * (t - 1) + pick([0, 1])), corps: [aj('n', p), aj('t', 1)] }, noms: ['n', 't'], fin: 't' }; },
    stock() { const p = pick([4, 5, 6]), q = rand(3, 4), r = rand(0, p - 1); return { avant: [met('n', p * q + r), met('t', 0)], boucle: { op: 'jusqua', c: inf(v('n'), p), corps: [aj('n', -p), aj('t', 1)] }, noms: ['n', 't'], fin: 'n' }; },
    pairs() { return { avant: [met('n', pick([0, 1, 2])), met('s', 0)], boucle: rp(4, aj('n', 1), { op: 'si', c: eg({ mod: [v('n'), 2] }, 0), corps: [aj('s', v('n'))] }), noms: ['n', 's'], fin: 's' }; },
    affine() { const n = rand(0, 3), k = pick([2, 2, 3]), b = rand(1, 3); return { avant: [met('n', n)], boucle: rp(k === 3 ? 3 : 4, met('n', { plus: [{ fois: [v('n'), k] }, b] })), noms: ['n'], fin: 'n' }; }
  };

  MJ.Dnb = { av, g, d, met, aj, rp, dire, app, stylo, lever, DRAP, DEF, par, rep, morceaux, memeTrace, cadre, LUTIN, SUIVI, valeurs, script };

  /* ================= Données du chapitre ================= */
  const C = {};
  const sp = blocs => S.script(blocs, { petit: true });

  /* ---------- Glisser-déposer : quel bloc faut-il réparer ? ---------- */
  C.triCategories = [
    { id: 'tours', label: 'Le compteur', hint: 'nombre de répétitions' },
    { id: 'angle', label: 'L’angle', hint: 'degrés du virage' },
    { id: 'cond', label: 'La condition', hint: 'le test du « si »' },
    { id: 'depart', label: 'Le départ', hint: 'valeur au début' }
  ];
  const L = () => pick([30, 40, 50, 60]);
  const poly = (n, t, a) => { const s = pick([g, d]); return [rp(t, av(L()), s(a))]; };
  const PANNES = {
    tours: [
      () => { const t = pick([2, 3]); return ['Tracer un carré.', poly(4, t, 90), `un carré a 4 côtés, il faut répéter 4 fois et non ${t}`]; },
      () => ['Tracer un hexagone régulier.', poly(6, 5, 60), '6 côtés, donc 6 répétitions ; l’angle 360 ÷ 6 = 60° est juste'],
      () => ['Tracer un triangle équilatéral.', poly(3, 2, 120), '3 côtés, donc 3 répétitions ; l’angle 120° est juste'],
      () => { const m = rand(5, 8); return [`Tracer un escalier de ${m} marches.`, [rp(m - 1, av(20), g(90), av(20), d(90))], `une marche par tour : il faut répéter ${m} fois`]; },
      () => { const n = pick([100, 500, 1000]); return [`Simuler ${fr(n)} lancers de dé.`, [rp(n / 10, met('dé', { hasard: [1, 6] }))], `il faut répéter ${fr(n)} fois`]; }
    ],
    angle: [
      () => ['Tracer un triangle équilatéral.', poly(3, 3, 60), 'le lutin tourne de l’angle extérieur : 360 ÷ 3 = 120°'],
      () => ['Tracer un pentagone régulier.', poly(5, 5, 108), '108° est l’angle intérieur ; il faut tourner de 360 ÷ 5 = 72°'],
      () => ['Tracer un octogone régulier.', poly(8, 8, 135), '135° est l’angle intérieur ; il faut tourner de 360 ÷ 8 = 45°'],
      () => ['Tracer un hexagone régulier.', poly(6, 6, 120), '120° est l’angle intérieur ; il faut tourner de 360 ÷ 6 = 60°'],
      () => ['Tracer un carré.', poly(4, 4, 45), 'il faut tourner de 360 ÷ 4 = 90°']
    ],
    cond: [
      () => ['Dire si une année est divisible par 4.', [{ op: 'sinon', c: eg({ mod: [rep, 4] }, 1), corps: [dire('oui')], autre: [dire('non')] }], 'divisible par 4 : le reste vaut 0, pas 1'],
      () => ['Dire si un nombre est pair.', [{ op: 'sinon', c: eg({ mod: [rep, 2] }, 1), corps: [dire('pair')], autre: [dire('impair')] }], 'un nombre pair a pour reste 0 dans la division par 2'],
      () => ['Compter les 6 du dé.', [{ op: 'si', c: inf(v('dé'), 6), corps: [aj('six', 1)] }], 'il faut tester « dé = 6 »'],
      () => ['Compter les points à moins de 100 pas du centre.', [{ op: 'si', c: sup(v('distance'), 100), corps: [aj('compteur', 1)] }], 'il faut tester « distance &lt; 100 »'],
      () => ['Dire « majeur » à partir de 18 ans.', [{ op: 'si', c: inf(v('âge'), 18), corps: [dire('majeur')] }], 'le test est à l’envers : il faut « âge &gt; 17 »']
    ],
    depart: [
      () => ['Calculer 2 × 2 × 2 × 2.', [met('p', 0), rp(4, met('p', { fois: [v('p'), 2] }))], 'en partant de 0, le produit reste nul : il faut partir de 1'],
      () => { const p = pick([5, 7, 9]); return [`Partir de 0 et ajouter trois fois ${p}.`, [met('s', p), rp(3, aj('s', p))], `il faut partir de 0, pas de ${p}`]; },
      () => ['Compter les essais du joueur, un par un.', [met('essais', 1), rp(3, aj('essais', 1))], 'avant de jouer, il y a 0 essai'],
      () => ['Partir du bord gauche et tracer un trait vers la droite.', [{ op: 'aller', x: 240, y: 0 }, { op: 'orienter', d: 90 }, av(200)], 'le bord gauche a pour abscisse −240'],
      () => ['Tracer des carrés de côtés 20, 40 et 60.', [met('L', 0), rp(3, app('carré', v('L')), aj('L', 20))], 'le premier carré aurait un côté nul : L doit partir de 20']
    ]
  };
  const NOMPANNE = { tours: 'Compteur à régler', angle: 'Angle à régler', cond: 'Condition à changer', depart: 'Valeur de départ à changer' };
  C.triItems = function (count = 12) {
    const items = Object.entries(PANNES).flatMap(([cat, l]) => shuffle(l).slice(0, 3).map(f => { const [but, blocs, why] = f(); return { cat, html: `<span class="lu-panne"><b>${typo(but)}</b>${sp(blocs)}</span>`, why: typo(`${NOMPANNE[cat]} : ${why}.`) }; }));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Jouets réparés !', parfait: 'Aucune erreur : tu repères les pannes au premier coup d’œil !', reste: 'Jouets', unite: 'jouet',
    consigne: typo('Chaque jouet a un but et un programme avec une seule erreur. Glisse-le vers l’établi de la pièce à réparer.'),
    choisir: 'Choisis maintenant un établi.', rate: typo('Pas cet établi !'), nomCible: 'Établi'
  };

  /* ---------- Dominos : un programme de calcul, plusieurs écritures ----------
     Une valeur est un polynôme [c0, c1, c2] : 3x + 6 → [6, 3, 0] */
  const xi = S.xi;
  const dtxt = t => ({ html: `<span class="lu-dom-txt">${t}</span>` }), dmath = t => ({ html: `<span class="lu-dom">${t}</span>` });
  const sgn = b => (b < 0 ? `− ${-b}` : `+ ${b}`), fait = b => (b < 0 ? `enlever ${-b}` : `ajouter ${b}`);
  const sgnx = a => (Math.abs(a) === 1 ? (a < 0 ? '−\u00a0' : '+\u00a0') : sgn(a));   // coefficient de x : − x et non − 1x
  const PROG = {
    plusFois: (a, k) => ({ p: [a * k, k, 0], w: [dtxt(`${fait(a)},<br>puis × ${k}`), dmath(`${k}(${xi} ${sgn(a)})`), dmath(`${k}${xi} ${sgn(a * k)}`)] }),
    foisPlus: (k, b) => ({ p: [b, k, 0], w: [dtxt(`× ${k}, puis<br>${fait(b)}`), dmath(`${k}${xi} ${sgn(b)}`), dtxt(`a = réponse × ${k}<br>dire a ${sgn(b)}`)] }),
    carrePlus: b => ({ p: [b, 0, 1], w: [dtxt(`mettre au carré, puis ${fait(b)}`), dmath(`${xi}² ${sgn(b)}`), dtxt(`a = réponse<br>dire a × a ${sgn(b)}`)] }),
    plusCarre: a => ({ p: [a * a, 2 * a, 1], w: [dtxt(`${fait(a)}, puis mettre au carré`), dmath(`(${xi} ${sgn(a)})²`), dmath(`${xi}² ${sgnx(2 * a)}${xi}<br>+ ${a * a}`)] }),
    foisLui: a => ({ p: [0, a, 1], w: [dtxt(`${fait(a)}, puis × réponse`), dmath(`${xi}(${xi} ${sgn(a)})`), dmath(`${xi}² ${sgnx(a)}${xi}`)] }),
    doublePlusLui: b => ({ p: [b, 3, 0], w: [dtxt(`doubler, ajouter réponse, ${fait(b)}`), dmath(`2${xi} + ${xi} ${sgn(b)}`), dmath(`3${xi} ${sgn(b)}`)] })
  };
  C.dominos = function (nb = 8, intrus = 2) {
    const tous = shuffle([
      PROG.plusFois(2, 3), PROG.plusFois(3, 2), PROG.plusFois(1, 5), PROG.plusFois(-2, 4), PROG.plusFois(4, 2), PROG.plusFois(-1, 3),
      PROG.foisPlus(3, 2), PROG.foisPlus(2, 3), PROG.foisPlus(5, 1), PROG.foisPlus(4, -2), PROG.foisPlus(2, 5),
      PROG.carrePlus(1), PROG.carrePlus(4), PROG.carrePlus(-9), PROG.plusCarre(1), PROG.plusCarre(2), PROG.plusCarre(-3),
      PROG.foisLui(2), PROG.foisLui(-1), PROG.doublePlusLui(4), PROG.doublePlusLui(-5)
    ]);
    const chaine = tous.slice(0, nb + 2), autres = tous.slice(nb + 2, nb + 2 + intrus), W = chaine.map(p => shuffle(p.w)), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: i, vd: i + 1 });
    const pieges = autres.map((p, i) => { const j = rand(2, nb); return { g: pick(p.w), d: pick(chaine[j].w), vg: 100 + i, vd: j, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: typo('x est la réponse du joueur. Accroche le domino dont la moitié gauche donne toujours le même résultat : consignes, expression factorisée ou développée.'),
    faux: typo('Ces deux programmes ne donnent pas toujours le même résultat. Teste-les avec x = 1, puis x = 2.')
  };
  C.PROG = PROG;

  /* ---------- Bulles (questions flash de tout le chapitre) ---------- */
  const b = t => `<span class="lu-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const p = t => `<small>${t}</small>`, i = t => `<i class="ro-var">${t}</i>`;
  const POLY = [[3, 'triangle équilatéral'], [4, 'carré'], [5, 'pentagone régulier'], [6, 'hexagone régulier'], [8, 'octogone régulier']];
  const QB = [
    () => { const [n, nom] = pick(POLY); return { q: `${nom[0].toUpperCase() + nom.slice(1)}<br>${p('le lutin tourne de…')}`, why: `360 ÷ ${n} = ${360 / n}°.`, choices: choix(`${360 / n}°`, [`${180 - 360 / n}°`, '100°', `${360 / n / 2}°`, `${360 / n + 30}°`]) }; },
    () => { const a = rand(2, 9), k = rand(2, 6); return { q: `${i('n')} = ${a}<br>${p(`ajouter ${k} à n`)}<br>${i('n')} = ?`, why: `${a} + ${k} = ${a + k}.`, choices: choix(a + k, [k, a * k, a + k + 1, a]) }; },
    () => { const a = pick([3, 4, 5, 6, 10]); return { q: `${i('a')} = ${a}<br>${p('mettre a à a * a')}<br>${i('a')} = ?`, why: `${a} × ${a} = ${a * a}.`, choices: choix(a * a, [2 * a, a, a * a + a, a + 2]) }; },
    () => { const k = pick([3, 4, 5]), q = pick([2, 5, 10]); return { q: `${i('n')} = 0<br>${p(`répéter ${k} fois : ajouter ${q} à n`)}<br>${i('n')} = ?`, why: `${k} × ${q} = ${k * q}.`, choices: choix(k * q, [k + q, q, (k - 1) * q, k * q + 1]) }; },
    () => { const m = pick([3, 5, 10]), a = m * rand(1, 5) + rand(0, m - 1), r = a % m; return { q: `${a} modulo ${m} = ?`, why: `${a} = ${m} × ${(a - r) / m} + ${r} : le reste est ${r}.`, choices: choix(r, [(a - r) / m, a - m, m, r + 1]) }; },
    () => { const l = pick([10, 20, 30]), k0 = pick([1, 3]); let k = k0; while (k <= l) k *= 2; return { q: `${i('k')} = ${k0}<br>${p(`répéter jusqu’à k &gt; ${l} :<br>mettre k à 2 * k`)}<br>fin : ${i('k')} = ?`, why: `${k / 2} n’est pas plus grand que ${l}, ${k} oui.`, choices: choix(k, [k / 2, k * 2, l, l + 1]) }; },
    () => { const k = rand(3, 6), a = pick([20, 30, 50]); return { q: `répéter ${k} fois<br>${p(`avancer de ${a}`)}<br>distance ?`, why: `${k} × ${a} = ${k * a} pas.`, choices: choix(`${k * a} pas`, [`${k + a} pas`, `${a} pas`, `${(k - 1) * a} pas`]) }; },
    () => { const c = pick([20, 30, 40, 50]), t = pick([3, 4]); return { q: `${t === 3 ? 'triangle' : 'carré'} ${c}<br>${p('longueur tracée par ce bloc ?')}`, why: `${t} côtés de ${c} pas : ${t * c} pas.`, choices: choix(`${t * c} pas`, [`${c} pas`, `${(7 - t) * c} pas`, `${c + t} pas`]) }; },
    () => { const x = pick([-200, -150, -100]), k = pick([3, 4, 5]), a = pick([20, 40, 50]); return { q: `${i('x')} = ${fr(x)}, vers la droite<br>${p(`répéter ${k} fois : avancer de ${a}`)}<br>${i('x')} = ?`, why: `${fr(x)} + ${k} × ${a} = ${fr(x + k * a)}.`, choices: choix(fr(x + k * a), [fr(x - k * a), fr(x + a), String(k * a), fr(x + (k - 1) * a)]) }; },
    () => { const n = pick([4, 5, 10, 20]); return { q: `aléatoire entre 1 et ${n}<br>${p(`probabilité d’obtenir ${rand(1, n)} ?`)}`, why: `${n} nombres équiprobables : 1/${n}.`, choices: choix(`1/${n}`, [`1/${n - 1}`, '1/2', `1/${n + 1}`]) }; },
    () => { const n = pick([5, 10, 4]), t = pick([100, 1000]); return { q: `aléatoire entre 1 et ${n},<br>${fr(t)} fois<br>${p('environ combien de 3 ?')}`, why: `${fr(t)} ÷ ${n} = ${fr(t / n)}.`, choices: choix(fr(t / n), [fr(t / 2), String(n), '3', fr(t / n * 3)]) }; },
    () => pick([
      { q: `Orientation 90 :<br>${p('le lutin regarde…')}`, why: '90 : vers la droite.', choices: choix('à droite', ['en haut', 'à gauche', 'en bas']) },
      { q: `Orientation 0 :<br>${p('le lutin regarde…')}`, why: '0 : vers le haut.', choices: choix('en haut', ['à droite', 'à gauche', 'en bas']) },
      { q: 'Centre de la scène ?', why: 'Le centre est l’origine du repère.', choices: choix('(0 ; 0)', ['(240 ; 180)', '(180 ; 240)', '(90 ; 0)']) },
      { q: `Tester si ${i('n')} est pair :`, why: 'Le reste de la division par 2 doit être 0.', choices: choix('n modulo 2 = 0', ['n modulo 2 = 1', 'n = 2', 'n / 2 = 0']) },
      { q: `Le bloc « carré côté » :<br>${p('« côté » est…')}`, why: 'C’est la valeur d’entrée du bloc : son paramètre.', choices: choix('un paramètre', ['une boucle', 'un capteur', 'un angle']) },
      { q: `Une suite d’instructions<br>${p('rangée sous un nom ?')}`, why: 'C’est un bloc personnalisé.', choices: choix('un bloc perso', ['une variable', 'une condition', 'un lutin']) },
      { q: `aléatoire entre 1 et 10<br>${p('probabilité d’un nombre pair ?')}`, why: '5 nombres pairs sur 10 : 1/2.', choices: choix('1/2', ['1/10', '1/5', '2/10']) },
      { q: `${i('x')} = 7<br>${p('« x &gt; 5 et x &lt; 7 » est…')}`, why: '7 &lt; 7 est fausse.', choices: choix('fausse', ['vraie']) },
      { q: `Dans « répéter jusqu’à »,<br>${p('on sort quand la condition est…')}`, why: 'On répète tant qu’elle est fausse.', choices: choix('vraie', ['fausse']) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.QB = QB;
  C.bullesTextes = {
    titre: 'Les boules du sapin', intro: 'Les boules du sapin s’envolent ! Une question flash s’affiche en haut : lance une boule de neige sur celle qui porte la bonne réponse.',
    feu: '❄️ Lancer la partie', perdu: typo('Le sapin est tout nu !'), fini: typo('Le sapin est décoré !')
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch20'] = C;
})(window.MJ);
