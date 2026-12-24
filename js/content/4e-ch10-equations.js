/* Contenu du chapitre 10 de 4e « Équations du premier degré » (univers « La Caravane des sables »).
   Source : la leçon de David « [cours]Equations du premier degre.pdf » (Drive, 4e, chapitre 10), 3 parties :
   I. Équation et solution, II. Résoudre une équation, III. Mettre un problème en équation.
   Ce fichier contient :
   - MJ.Cara : écriture des équations (eq), test d'une valeur dans chaque membre (test, pourquoiTest), solution tapée (sol),
     tirage d'équations à une ou deux étapes et leurs opérations (chemin), résolution rédigée ligne par ligne (lignes),
     balance dessinée (balance), banque de problèmes à traduire avec des étiquettes (PB) ;
   - le jeu de tri et les questions du jeu de bulles.
   À charger après MJ.Aff, MJ.Lit, MJ.Dist et MJ.Eq (js/content/3e-ch10-equations.js). */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { nb } = MJ.Aff;
  const { bin } = MJ.Dist;
  const { pn, signe } = MJ.Eq;

  /* Lettres des formules en italique (x ≠ ×) */
  if (!MJ.Lit.themesItalique.includes('caravane')) MJ.Lit.themesItalique.push('caravane');

  const O = '#4a2412';
  const eq = t => `<span class="sah-eq">${t}</span>`;
  const plus = b => `${b < 0 ? '−' : '+'} ${nb(Math.abs(b))}`;

  /* ================= Tester une valeur ================= */
  /* Un membre ax + b calculé pour une valeur : « 3 × (−2) + 5 = −1 » */
  const calc = (a, b, v) => (a === 0 ? nb(b) : a === 1 && !b ? nb(v) : `${a === 1 ? nb(v) : `${nb(a)} × ${pn(v)}`}${b ? ` ${plus(b)}` : ''} = ${nb(a * v + b)}`);
  /* E = { a, b, c, d } : l'équation ax + b = cx + d */
  const texte = E => `${bin(E.a, E.b)} = ${bin(E.c || 0, E.d)}`;
  const test = (E, v) => ({ g: E.a * v + E.b, d: (E.c || 0) * v + E.d });
  function pourquoiTest(E, v) {
    const { g, d } = test(E, v), ok = MJ.Aff.proche(g, d);
    return `À gauche : ${calc(E.a, E.b, v)}. À droite : ${calc(E.c || 0, E.d, v)}. ${nb(v)} ${ok ? 'est' : 'n’est pas'} solution.`;
  }

  /* Solution tapée : « −3 », « x = −3 », « -7/3 ». ecrit : écriture exacte quand la solution est une fraction */
  function sol(v, msgs = {}, ecrit) {
    const T = MJ.Eq.sols([v], msgs);
    return { rep: ecrit || nb(v), check: s => {
      const r = T.check(s);
      if (r.ok || r.msg || !ecrit) return r;
      const x = MJ.Eq.lireSolutions(s);
      return x && x.length === 1 && Math.abs(x[0] - v) < .06 ? { ok: false, msg: 'C’est une valeur approchée : donne la valeur exacte, avec une fraction.' } : r;
    } };
  }

  /* ================= Équations à inconnue dans un seul membre, vues comme un chemin =================
     On part de x, on fait une ou deux opérations et on arrive à un nombre. ops : [signe, nombre], val : valeurs à chaque étape. */
  const FAIRE = { '+': (x, k) => x + k, '−': (x, k) => x - k, '×': (x, k) => x * k, '÷': (x, k) => x / k };
  const CONTRAIRE = { '+': '−', '−': '+', '×': '÷', '÷': '×' };
  function chemin(type) {
    const k = rand(2, 5), b = rand(2, 9), pm = pick(['+', '−']), s = signe() * rand(1, 6);
    const C = {
      add: () => ({ s, ops: [[pm, b]], texte: v => `x ${pm} ${b} = ${v}` }),
      mul: () => ({ s, ops: [['×', k]], texte: v => `${k}x = ${v}` }),
      div: () => ({ s: s * k, ops: [['÷', k]], texte: v => `${frac('x', k)} = ${v}` }),
      deux: () => ({ s, ops: [['×', k], [pm, b]], texte: v => `${k}x ${pm} ${b} = ${v}` }),
      quot: () => ({ s: s * k, ops: [['÷', k], [pm, b]], texte: v => `${frac('x', k)} ${pm} ${b} = ${v}` }),
      par: () => ({ s, ops: [[pm, b], ['×', k]], texte: v => `${k}(x ${pm} ${b}) = ${v}` })
    }[type]();
    C.val = [C.s]; C.ops.forEach(([o, n]) => C.val.push(FAIRE[o](C.val[C.val.length - 1], n)));
    if (C.ops.some(([o, n], i) => C.val[i] === 0 && o === '×')) return chemin(type);     // 0 × 3 : retour sans intérêt
    C.texte = C.texte(nb(C.val[C.val.length - 1]));
    return C;
  }

  /* ================= Résolution rédigée, ligne par ligne =================
     { L: lignes dans l'ordre (la première est l'équation de départ), fait: ce qu'on a fait pour passer à chaque ligne, piege: ligne fausse, pourquoi, s } */
  function lignes(type) {
    const a0 = rand(2, 4), c = rand(1, 3), k = a0, a = c + k, s = signe() * rand(1, 6);
    let b; do { b = signe() * rand(1, 9); } while (k * s + b === 0);
    const d = k * s + b, oteX = `on retire ${bin(c, 0)} des deux côtés`, oteN = `on ${b > 0 ? 'retire' : 'ajoute'} ${Math.abs(b)} des deux côtés`, div = `on divise par ${k} des deux côtés`;
    const piege = { t: `${k}x = ${nb(d + b)}`, msg: `On ${b > 0 ? 'retire' : 'ajoute'} ${Math.abs(b)} des deux côtés : à droite, ${nb(d)} ${plus(-b)} = ${nb(d - b)}.` };
    const fin = [[`${bin(k, b)} = ${nb(d)}`, oteX], [`${k}x = ${nb(k * s)}`, oteN], [`x = ${nb(s)}`, div]];
    let T;
    if (type === 'par') {                                                             // p(x + q) = cx + d, avec pq = b
      const p = a, q = signe() * rand(1, 3), B = p * q, D = k * s + B;
      if (D === 0) return lignes(type);
      T = [[`${p}(x ${plus(q)}) = ${bin(c, D)}`, ''], [`${bin(p, B)} = ${bin(c, D)}`, 'on développe'], [`${bin(k, B)} = ${nb(D)}`, oteX], [`${k}x = ${nb(k * s)}`, `on ${B > 0 ? 'retire' : 'ajoute'} ${Math.abs(B)} des deux côtés`], [`x = ${nb(s)}`, div]];
      Object.assign(piege, { t: `${bin(p, q)} = ${bin(c, D)}`, msg: `${p} multiplie toute la parenthèse : ${p} × ${pn(q)} = ${nb(B)}.` });
    } else if (type === 'un') T = [[`${bin(k, b)} = ${nb(d)}`, ''], ...fin.slice(1)];
    else T = [[`${bin(a, b)} = ${bin(c, d)}`, ''], ...fin];
    return { L: T.map(t => t[0]), fait: T.map(t => t[1]), piege, s };
  }

  /* ================= Balance du cours ================= */
  /* balance({ x: 3, n: 2 }, { x: 1, n: 10 }) : boîtes marquées x et poids de n kg sur chaque plateau */
  function balance(G, D) {
    const boite = (x, y) => `<rect x="${x}" y="${y}" width="30" height="30" rx="5" fill="#e0913f" stroke="${O}" stroke-width="3"/><text x="${x + 15}" y="${y + 22}" text-anchor="middle" class="sah-var-svg" font-size="22" fill="${O}">x</text>`;
    const poids = (x, y, n) => `<path d="M${x + 5} ${y + 8}h26l6 22h-38z" fill="#1f7f8c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 12} ${y + 8}q6 -10 12 0" fill="none" stroke="${O}" stroke-width="3"/><text x="${x + 18}" y="${y + 27}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="17" fill="#fff">${n}</text>`;
    const plateau = (cx, P) => {
      const n = P.x + (P.n ? 1 : 0), w = P.x * 33 + (P.n ? 40 : 0); let s = `<path d="M${cx - 88} 92H${cx + 88}L${cx + 62} 108H${cx - 62}Z" fill="#c9a06a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`, x = cx - w / 2;
      for (let i = 0; i < P.x; i++) { s += boite(x, 61); x += 33; }
      return n ? s + (P.n ? poids(x + 2, 60, P.n) : '') : s;
    };
    return `<svg class="sah-balance" viewBox="0 0 420 160" role="img" aria-label="Balance en équilibre : à gauche ${G.x} boîte${G.x > 1 ? 's' : ''}${G.n ? ` et ${G.n} kg` : ''}, à droite ${D.x ? `${D.x} boîte${D.x > 1 ? 's' : ''}` : ''}${D.x && D.n ? ' et ' : ''}${D.n ? `${D.n} kg` : ''}">
      <path d="M105 108V122H315V108M210 122V144" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><path d="M168 156L182 142H238L252 156Z" fill="#8a4b1f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${plateau(105, G)}${plateau(315, D)}</svg>`;
  }

  /* ================= Problèmes à mettre en équation =================
     { nom, texte, x (ce que représente x), fig?, eq, tuiles (étiquettes de l'équation, dans l'ordre), leurres, msgs, sol, unite, resout, phrase } */
  const V = t => `<tspan class="sah-var-svg">x</tspan>${t || ''}`, txt = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Baloo 2" font-weight="800" font-size="19" fill="${O}">${t}</text>`;
  const PB = [
    () => { // la sortie de la leçon, version oasis
      const s = rand(4, 12), k = rand(2, 5), f = pick([10, 20, 30, 40]), t = f + k * s;
      return { nom: 'La visite de l’oasis', texte: `Un groupe paie ${t} pièces : ${f} pièces pour le guide, plus ${k} pièces par voyageur.`, x: 'le nombre de voyageurs', eq: `${f} + ${k}x = ${t}`, tuiles: [`${f}`, '+', `${k}x`, '=', `${t}`], leurres: ['x', '−'],
        msgs: { [`${f} + x = ${t}`]: `Chaque voyageur paie ${k} pièces : ${k}x pour x voyageurs.` }, sol: s, unite: 'voyageurs', resout: `${k}x = ${t} − ${f} = ${k * s}, donc x = ${s}.`, phrase: `Il y a ${s} voyageurs.` };
    },
    () => { // le nombre mystère
      const s = signe() * rand(2, 6), k = rand(2, 5), b = rand(1, 12), t = k * s + b;
      return { nom: 'Le nombre mystère', texte: `Je pense à un nombre. Je le multiplie par ${k}, j’ajoute ${b} et j’obtiens ${nb(t)}.`, x: 'le nombre cherché', eq: `${k}x + ${b} = ${nb(t)}`, tuiles: [`${k}x`, '+', `${b}`, '=', nb(t)], leurres: ['x', `${k}`],
        msgs: { [`x + ${b} = ${nb(t)}`]: `Le nombre est d’abord multiplié par ${k}.` }, sol: s, unite: '', resout: `${k}x = ${nb(t)} − ${b} = ${nb(k * s)}, donc x = ${nb(s)}.`, phrase: `Le nombre est ${nb(s)}.` };
    },
    () => { // le rectangle de la leçon
      const s = rand(2, 9), a = rand(1, 5), t = 4 * s + 2 * a;
      return { nom: 'Le tapis rectangulaire', texte: `La longueur d’un tapis mesure ${a} m de plus que sa largeur. Son périmètre est ${t} m.`, x: 'la largeur du tapis, en mètres',
        fig: `<svg viewBox="0 0 260 130" role="img" aria-label="Rectangle de largeur x et de longueur x + ${a}, en mètres"><rect x="56" y="14" width="180" height="80" fill="#f3b562" stroke="${O}" stroke-width="4"/><rect x="66" y="24" width="160" height="60" fill="none" stroke="#a23b2a" stroke-width="4" stroke-dasharray="8 6"/>${txt(30, 60, V())}${txt(146, 118, V(` + ${a}`))}</svg>`,
        eq: `2(x + x + ${a}) = ${t}`, tuiles: ['2', '×', '(', 'x', '+', `x + ${a}`, ')', '=', `${t}`], leurres: [`${a}x`],
        msgs: { [`x + x + ${a} = ${t}`]: 'Le périmètre compte deux largeurs et deux longueurs.' }, sol: s, unite: 'm', resout: `4x + ${2 * a} = ${t}, donc 4x = ${4 * s} et x = ${s}.`, phrase: `Le tapis mesure ${s} m sur ${s + a} m.` };
    },
    () => { // les angles du triangle
      const s = pick([25, 30, 35, 40]), a = 180 - 4 * s;
      return { nom: 'La voile triangulaire', texte: `Dans le triangle ABC, l’angle B mesure le double de l’angle A, et l’angle C mesure ${a}° de plus que l’angle A.`, x: 'la mesure de l’angle A, en degrés',
        fig: `<svg viewBox="0 0 260 170" role="img" aria-label="Triangle ABC : angle A égal à x, angle B égal à 2x, angle C égal à x + ${a}, figure à main levée"><path d="M24 144L236 144L176 20Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${txt(12, 160, 'A')}${txt(248, 160, 'B')}${txt(176, 15, 'C')}${txt(72, 138, V('°'))}${txt(206, 138, `2${V('°')}`)}${txt(163, 82, V(` + ${a}`))}</svg>`,
        eq: `x + 2x + x + ${a} = 180`, tuiles: ['x', '+', '2x', '+', `x + ${a}`, '=', '180'], leurres: ['360', `${a}x`],
        msgs: { [`x + 2x + x + ${a} = 360`]: 'La somme des angles d’un triangle est 180°.' }, sol: s, unite: '°', resout: `4x + ${a} = 180, donc 4x = ${4 * s} et x = ${s}.`, phrase: `Les angles mesurent ${s}°, ${2 * s}° et ${s + a}°.` };
    },
    () => { // l'âge du père
      const e = rand(8, 14), s = rand(Math.max(4, 21 - e), 18), p = 2 * e + s;
      return { nom: 'L’âge du chamelier', texte: `Naïm a ${e} ans et sa mère a ${p} ans. Dans quelques années, l’âge de sa mère sera le double de celui de Naïm.`, x: 'le nombre d’années à attendre', eq: `${p} + x = 2(${e} + x)`, tuiles: [`${p} + x`, '=', '2', '×', '(', `${e} + x`, ')'], leurres: [`${e}`, `${p}`],
        msgs: { [`${p} = 2(${e} + x)`]: 'La mère vieillit aussi de x années.' }, sol: s, unite: 'ans', resout: `${p} + x = ${2 * e} + 2x, donc x = ${p} − ${2 * e} = ${s}.`, phrase: `Dans ${s} ans, ils auront ${p + s} ans et ${e + s} ans.` };
    },
    () => { // entiers consécutifs
      const s = rand(3, 20), t = 3 * s + 3;
      return { nom: 'Les trois bornes', texte: `Trois bornes de la piste portent des nombres entiers qui se suivent. Leur somme est ${t}.`, x: 'le plus petit des trois nombres', eq: `x + x + 1 + x + 2 = ${t}`, tuiles: ['x', '+', 'x + 1', '+', 'x + 2', '=', `${t}`], leurres: ['2x', '3x'],
        msgs: { [`x + x + 1 + 3x = ${t}`]: 'Après x et x + 1, l’entier suivant est x + 2.', [`x + x + 1 + 2x = ${t}`]: 'Après x et x + 1, l’entier suivant est x + 2.' }, sol: s, unite: '', resout: `3x + 3 = ${t}, donc 3x = ${3 * s} et x = ${s}.`, phrase: `Ce sont ${s}, ${s + 1} et ${s + 2}.` };
    },
    () => { // un partage
      const s = rand(3, 12), a = rand(2, 9), t = 4 * s + a;
      return { nom: 'Le partage des dattes', texte: `Trois marchands se partagent ${t} dattes. Idir en reçoit le double de Lina, et Samy en reçoit ${a} de plus que Lina.`, x: 'le nombre de dattes de Lina', eq: `x + 2x + x + ${a} = ${t}`, tuiles: ['x', '+', '2x', '+', `x + ${a}`, '=', `${t}`], leurres: [`${a}x`, 'x + 2'],
        msgs: { [`x + 2x + ${a}x = ${t}`]: `« ${a} de plus », c’est x + ${a}, pas ${a}x.`, [`x + x + 2 + x + ${a} = ${t}`]: 'Le double de x, c’est 2x.' }, sol: s, unite: 'dattes', resout: `4x + ${a} = ${t}, donc 4x = ${4 * s} et x = ${s}.`, phrase: `Lina a ${s} dattes, Idir ${2 * s} et Samy ${s + a}.` };
    },
    () => { // un reste à payer
      const s = rand(2, 9), n = rand(2, 5), r = rand(1, 9), t = n * s + r;
      return { nom: 'La monnaie rendue', texte: `Un marchand achète ${n} lanternes identiques avec ${t} pièces. On lui rend ${r} pièce${r > 1 ? 's' : ''}.`, x: 'le prix d’une lanterne, en pièces', eq: `${t} − ${n}x = ${r}`, tuiles: [`${t}`, '−', `${n}x`, '=', `${r}`], leurres: ['+', 'x'],
        msgs: { [`${t} + ${n}x = ${r}`]: 'Il paie les lanternes : ses pièces diminuent.' }, sol: s, unite: 'pièces', resout: `${n}x = ${t} − ${r} = ${n * s}, donc x = ${s}.`, phrase: `Une lanterne coûte ${s} pièces.` };
    }
  ];

  /* Sur téléphone, la ligne d'explications est au-dessus du jeu, souvent hors de l'écran : on la répète sous les réponses (style .sah-echo) */
  function echo(api) {
    const el = MJ.U.h('p', { class: 'sah-echo', 'aria-hidden': 'true' });
    const obs = new MutationObserver(() => {
      if (!el.isConnected) return obs.disconnect();
      const t = api.info.innerHTML; if (/^<strong>/.test(t)) el.innerHTML = t;
    });
    obs.observe(api.info, { childList: true, subtree: true });
    return el;
  }

  MJ.Cara = { echo, eq, plus, calc, texte, test, pourquoiTest, sol, chemin, CONTRAIRE, lignes, balance, PB };

  const C = {};

  /* ================= Glisser-déposer : quelle est la solution ? ================= */
  let VAL = [-2, 0, 5];
  C.triCategories = [];
  const ITEMS = [
    s => { const a = rand(2, 9); return [`x + ${a} = ${nb(s + a)}`, `x = ${nb(s + a)} − ${a} = ${nb(s)}`]; },
    s => { const a = rand(1, 9); return [`x − ${a} = ${nb(s - a)}`, `x = ${nb(s - a)} + ${a} = ${nb(s)}`]; },
    s => { const a = rand(2, 9); return [`${a}x = ${nb(a * s)}`, `x = ${nb(a * s)} ÷ ${a} = ${nb(s)}`]; },
    s => { const a = rand(2, 4), b = rand(1, 9); return [`${a}x + ${b} = ${nb(a * s + b)}`, `${a}x = ${nb(a * s)}, donc x = ${nb(s)}`]; },
    s => { const a = rand(2, 4), b = rand(1, 9); return [`${a}x − ${b} = ${nb(a * s - b)}`, `${a}x = ${nb(a * s)}, donc x = ${nb(s)}`]; },
    s => { const a = rand(6, 9); return [`${a} − x = ${nb(a - s)}`, `${a} − ${pn(s)} = ${nb(a - s)}, donc x = ${nb(s)}`]; },
    s => { const a = rand(2, 5); return [`${a + 1}x = ${a === 1 ? '' : a}x${s ? ` ${plus(s)}` : ''}`, `on retire ${a}x des deux côtés : x = ${nb(s)}`]; }
  ];
  C.triItems = function (count = 12) {
    VAL = [-rand(1, 5), 0, rand(2, 6)];
    C.triCategories = VAL.map((v, i) => ({ id: `s${i}`, label: `x = ${nb(v)}`, hint: ['négative', 'nulle', 'positive'][i] }));
    const items = VAL.flatMap((v, i) => shuffle(ITEMS).slice(0, 4).map(f => { const [t, why] = f(v); return { cat: `s${i}`, val: v, t, why, html: `<span class="sah-carte">${t}</span>` }; }));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => `${it.t} : ${it.why}.`;
  C.triTextes = {
    titre: 'Le campement est prêt !', parfait: 'Aucune erreur : Babouche peut enfin dormir !', reste: 'Paquets', unite: 'paquet',
    consigne: 'Résous de tête, puis glisse chaque équation vers la tente qui porte sa solution.', choisir: 'Choisis maintenant une tente.', rate: 'Pas cette tente !', nomCible: 'Tente'
  };

  /* ================= Bulles (questions de tout le chapitre) ================= */
  const b = t => `<span class="sah-bul${t.length > 7 ? ' sah-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of faux) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const choixNb = (s, faux) => choix(nb(s), [...shuffle(faux), s + 1, s - 1, s + 2].map(nb));
  const R = '<small>Résous</small><br>';
  const QB = [
    () => { const s = signe() * rand(1, 9), a = rand(2, 9); return { q: `${R}x + ${a} = ${nb(s + a)}`, why: `On retire ${a} des deux côtés : x = ${nb(s)}.`, choices: choixNb(s, [s + 2 * a, -s]) }; },
    () => { const s = signe() * rand(1, 9), a = rand(2, 9); return { q: `${R}x − ${a} = ${nb(s - a)}`, why: `On ajoute ${a} des deux côtés : x = ${nb(s)}.`, choices: choixNb(s, [s - 2 * a, -s]) }; },
    () => { const s = signe() * rand(2, 9), a = rand(2, 6); return { q: `${R}${a}x = ${nb(a * s)}`, why: `On divise par ${a} : x = ${nb(s)}.`, choices: choixNb(s, [a * s - a, -s]) }; },
    () => { const s = rand(2, 9), a = rand(2, 6), g = signe(); return { q: `${R}−${a}x = ${nb(-a * s * g)}`, why: `On divise par −${a} : x = ${nb(s * g)}.`, choices: choixNb(s * g, [-s * g, -a * s * g + a]) }; },
    () => { const a = rand(2, 5), s = signe() * rand(2, 6); return { q: `${R}${frac('x', a)} = ${nb(s)}`, why: `On multiplie par ${a} : x = ${nb(a * s)}.`, choices: choixNb(a * s, [s, a + s, -a * s]) }; },
    () => { const s = rand(1, 6), a = rand(2, 5), c = rand(1, 9); return { q: `${R}${a}x + ${c} = ${a * s + c}`, why: `${a}x = ${a * s}, donc x = ${s}.`, choices: choixNb(s, [a * s, s + c]) }; },
    () => { const s = signe() * rand(1, 6), a = rand(2, 5), c = rand(1, 9); return { q: `${R}${a}x − ${c} = ${nb(a * s - c)}`, why: `${a}x = ${nb(a * s)}, donc x = ${nb(s)}.`, choices: choixNb(s, [a * s, -s]) }; },
    () => { const s = rand(2, 9), k = rand(2, 4), c = rand(2, 5); return { q: `${R}${k + c}x = ${c}x + ${k * s}`, why: `On retire ${c}x : ${k}x = ${k * s}, donc x = ${s}.`, choices: choixNb(s, [k * s, -s, s + c]) }; },
    () => { const s = rand(1, 5), a = rand(2, 5), c = rand(1, 9), E = { a, b: c, c: 0, d: a * s + c }; return { q: `<small>Quel nombre est solution de</small><br>${texte(E)} ?`, why: `${calc(a, c, s)}.`, choices: choixNb(s, [s + 1, s + 2, s + 3]) }; },
    () => { const c = rand(2, 9); return { q: `<small>Pour enlever « + ${c} » dans</small><br>${rand(2, 5)}x + ${c} = 20<br><small>des deux côtés, on…</small>`, why: `Le contraire d’ajouter ${c}, c’est retirer ${c}.`, choices: choix(`retire ${c}`, [`ajoute ${c}`, `divise par ${c}`, `retire 20`]) }; },
    () => { const c = rand(2, 9); return { q: `<small>Pour trouver x dans</small><br>${c}x = ${c * rand(2, 6)}<br><small>des deux côtés, on…</small>`, why: `${c}x veut dire ${c} × x : on divise par ${c}.`, choices: choix(`divise par ${c}`, [`retire ${c}`, `multiplie par ${c}`, `ajoute ${c}`]) }; },
    () => { const k = rand(2, 4), a = rand(2, 9), [t, r, f] = pick([[`le ${k === 2 ? 'double' : k === 3 ? 'triple' : 'quadruple'} de x`, `${k}x`, [`x + ${k}`, `x ÷ ${k}`, `x − ${k}`]], [`${a} de plus que x`, `x + ${a}`, [`${a}x`, `x − ${a}`, `${a} − x`]], [`${a} de moins que x`, `x − ${a}`, [`x + ${a}`, `${a}x`, `x ÷ ${a}`]], [`le prix de x tapis à ${a} pièces`, `${a}x`, [`x + ${a}`, `x ÷ ${a}`, `x − ${a}`]]]); return { q: `<small>Traduis :</small><br>${t}`, why: `${t} : ${r}.`, choices: choix(r, f) }; },
    () => { const [t, r, f] = pick([['Une égalité où un nombre est inconnu', 'équation', ['solution', 'somme', 'membre']], ['Une valeur qui rend l’égalité vraie', 'solution', ['inconnue', 'équation', 'membre']], ['Trouver toutes les solutions', 'résoudre', ['tester', 'réduire', 'développer']]]); return { q: `<small>${t}, c’est…</small>`, why: `${t} : ${r}.`, choices: choix(r, f) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les bulles de l’oasis', intro: 'Des bulles montent de la source ! Une question s’affiche en haut : arrose avec la gourde la bulle qui porte la bonne réponse.',
    feu: '💦 Arroser !', perdu: 'La gourde est vide !', fini: 'La nuit tombe sur l’oasis !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch10'] = C;
})(window.MJ);
