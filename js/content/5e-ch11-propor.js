/* Contenu du chapitre 11 de 5e « Étudier des situations de proportionnalité » (univers « Le Grand Prix des proportions »).
   Ce fichier contient :
   - MJ.GP : tableaux de proportionnalité, graphiques en SVG (quadrillage, points, droite), règle graduée du plan du circuit,
     trous « pourcentage » et « échelle », situations et tableaux proportionnels ou non ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   L'écriture des nombres et des prix et la lecture des réponses tapées viennent de MJ.Prop (6e-ch06-propor.js).
   Le carnet (5e-ch11-carnet.js) et les exercices (5e-ch11-exos.js) complètent MJ.CONTENT['5e/ch11'].
   Source : « [cours]Etudier des situations de proportionnalite.tex », la fiche d'exercices et les questions flash du même dossier. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb, prix, num } = MJ.Prop;
  const O = '#1f2430';

  /* ================= Tableaux ================= */
  /* tableau(['Tours', 2, 4], ['Litres', 5, '{0}'], { coef: '2,5' }) : les nombres sont écrits à la française */
  const cel = c => (typeof c === 'number' ? nb(c) : c);
  const tableau = (l1, l2, o = {}) => {
    const ligne = l => `<tr>${l.map((c, i) => (i || o.sansTitre ? `<td>${cel(c)}</td>` : `<th>${c}</th>`)).join('')}</tr>`;
    const t = `<table class="gp-tab ${o.classe || ''}">${ligne(l1)}${ligne(l2)}</table>`;
    return o.coef ? `<div class="gp-tab-coef">${t}<span class="gp-fleche">× ${o.coef}</span></div>` : t;
  };
  const mini = (xs, ys, classe = '') => tableau(xs, ys, { sansTitre: true, classe: 'gp-mini ' + classe });

  /* Un tableau de trois colonnes, proportionnel ou non. Les quotients de l'explication tombent toujours juste. */
  function tableauOuNon(oui = Math.random() < .5) {
    const k = pick([2, 3, 4, 5, 1.5, 2.5, 0.5]);
    const x0 = pick([1, 2, 4]), xs = [x0, ...shuffle([3, 5, 6, 8, 10].filter(x => x > x0)).slice(0, 2)].sort((a, b) => a - b);
    let ys = xs.map(x => x * k);
    if (oui) return { oui, k, xs, ys, why: `${xs.map((x, i) => `${nb(ys[i])} ÷ ${x} = ${nb(k)}`).join(' ; ')} : tous les quotients sont égaux.` };
    if (Math.random() < .5) { const b = pick([1, 2, 3]); ys = ys.map(y => y + b); } else ys[2] += pick([1, 2, -0.5]);
    const q = ys[0] / xs[0], i = ys[1] !== xs[1] * q ? 1 : 2;
    return { oui, k, xs, ys, why: `${nb(ys[0])} ÷ ${xs[0]} = ${nb(q)}, mais ${xs[i]} × ${nb(q)} = ${nb(xs[i] * q)} et non ${nb(ys[i])} : les quotients ne sont pas tous égaux.` };
  }

  /* ================= Graphiques ================= */
  /* graphe({ nx, ny, px, py, lx, ly, ligne: [[x, y]…], points: [[x, y]…], repere: [x, y], classe, muet })
     nx, ny : nombre de carreaux ; px, py : valeur d'un carreau ; les coordonnées sont en carreaux.
     muet : sans nombres ni titres (vignettes du tri). repere : pointillés de lecture vers les axes. */
  const C0 = 36;
  function graphe(o) {
    const { nx = 8, ny = 8, px = 1, py = 1 } = o, g = o.muet ? 15 : 50, b = o.muet ? 15 : 44, h = o.muet ? 15 : 34, d = o.muet ? 15 : 18;
    const W = g + nx * C0 + d, H = h + ny * C0 + b, X = x => g + x * C0, Y = y => h + (ny - y) * C0;
    let s = `<svg class="gp-graphe ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt || `Graphique : ${o.ly || 'ordonnées'} en fonction de ${o.lx || 'abscisses'}`}">`;
    s += `<rect x="${X(0)}" y="${Y(ny)}" width="${nx * C0}" height="${ny * C0}" fill="#fff"/>`;
    for (let i = 0; i <= nx; i++) s += `<path d="M${X(i)} ${Y(0)} V${Y(ny)}" stroke="#c9d1dc" stroke-width="1.5"/>`;
    for (let j = 0; j <= ny; j++) s += `<path d="M${X(0)} ${Y(j)} H${X(nx)}" stroke="#c9d1dc" stroke-width="1.5"/>`;
    s += `<path d="M${X(0)} ${Y(ny) - 5} V${Y(0)} H${X(nx) + 8}" fill="none" stroke="${O}" stroke-width="${o.muet ? 6 : 3.5}"/>`;
    if (!o.muet) {
      for (let i = 1; i <= nx; i++) s += `<text x="${X(i)}" y="${Y(0) + 18}" text-anchor="middle" class="gp-grad">${nb(i * px)}</text>`;
      for (let j = 1; j <= ny; j++) s += `<text x="${X(0) - 7}" y="${Y(j) + 5}" text-anchor="end" class="gp-grad">${nb(j * py)}</text>`;
      s += `<text x="${X(0) - 7}" y="${Y(0) + 18}" text-anchor="end" class="gp-grad">0</text>`;
      s += `<text x="${X(nx) + 8}" y="${H - 6}" text-anchor="end" class="gp-axe">${o.lx || ''}</text><text x="6" y="17" class="gp-axe">${o.ly || ''}</text>`;
    }
    const col = o.couleur || '#d7263d';
    if (o.repere) s += `<path d="M${X(o.repere[0])} ${Y(0)} V${Y(o.repere[1])} H${X(0)}" fill="none" stroke="#1d5fbf" stroke-width="3" stroke-dasharray="7 5"/>`;
    if (o.ligne) s += `<path d="M${o.ligne.map(([x, y]) => `${X(x)} ${Y(y)}`).join(' L')}" fill="none" stroke="${col}" stroke-width="${o.muet ? 8 : 4}" stroke-linejoin="round"/>`;
    (o.points || []).forEach(([x, y]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="${o.muet ? 12 : 6.5}" fill="${col}" stroke="${O}" stroke-width="2"/>`; });
    return s + '<g class="gp-calque"></g></svg>';
  }
  /* Position d'un carreau dans le dessin (pour placer un point au doigt) */
  graphe.pos = (o, x, y) => [50 + x * C0, 34 + (o.ny - y) * C0];
  graphe.inverse = (o, X, Y) => [Math.round((X - 50) / C0), Math.round(o.ny - (Y - 34) / C0)];

  /* Formes de graphiques pour « proportionnel ou pas ? » (6 carreaux sur 6) */
  const GRAPHES = {
    oui: [
      () => { const e = pick([[6, 6], [6, 4], [4, 6], [6, 3], [6, 5]]); return { ligne: [[0, 0], e], why: 'C’est une droite qui passe par l’origine : proportionnel.' }; },
      () => { const r = pick([1, .5, 1.5]); const xs = r === 1.5 ? [0, 1, 2, 4] : [0, 2, 4, 6]; return { points: xs.map(x => [x, x * r]), why: 'Les points sont alignés avec l’origine : proportionnel.' }; }
    ],
    non: [
      () => { const a = pick([1, 2]); return { ligne: [[0, a], [6, pick([5, 6, 4])]], why: 'La droite ne passe pas par l’origine : pas proportionnel.' }; },
      () => ({ ligne: pick([[[0, 0], [2, 1], [4, 4], [6, 5]], [[0, 0], [1, 3], [3, 5], [6, 6]], [[0, 0], [3, 1], [5, 3], [6, 6]]]), why: 'Ce n’est pas une droite : pas proportionnel.' }),
      () => ({ points: pick([[[0, 1], [2, 2], [4, 3], [6, 4]], [[0, 2], [2, 3], [4, 4], [6, 5]], [[0, 0], [2, 3], [4, 4], [6, 5]]]), why: 'Les points ne sont pas alignés avec l’origine : pas proportionnel.' })
    ]
  };
  const grapheOuNon = (oui = Math.random() < .5) => ({ oui, ...pick(GRAPHES[oui ? 'oui' : 'non'])() });

  /* ================= Plan et échelle ================= */
  const ech = N => MJ.U.frac(1, nb(N));
  /* Une longueur réelle donnée en cm, écrite en m ou en km */
  const reel = cm => (cm >= 100000 ? `${nb(cm / 100000)} km` : `${nb(cm / 100)} m`);
  /* Une ligne droite du circuit posée sur une règle graduée en cm. L : longueur en cm (au demi-centimètre près). */
  const regle = (L, o = {}) => {
    const u = 42, x0 = 24, W = x0 * 2 + 8 * u, X = x => x0 + x * u;
    let s = `<svg class="gp-regle ${o.classe || ''}" viewBox="0 0 ${W} 128" role="img" aria-label="Une ligne droite du circuit mesurée avec une règle graduée en centimètres : ${nb(L)} cm">
      <path d="M${X(0)} 36 H${X(L)}" stroke="${O}" stroke-width="20"/><path d="M${X(0)} 36 H${X(L)}" stroke="#5b6270" stroke-width="13"/><path d="M${X(0)} 36 H${X(L)}" stroke="#fff" stroke-width="2" stroke-dasharray="9 7"/>
      <path d="M${X(0)} 14 V72 M${X(L)} 14 V72" stroke="#d7263d" stroke-width="3"/>
      <text x="${X(0)}" y="11" text-anchor="middle" class="gp-pt">A</text><text x="${X(L)}" y="11" text-anchor="middle" class="gp-pt">B</text>
      <rect x="4" y="72" width="${W - 8}" height="50" rx="6" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`;
    for (let i = 0; i <= 80; i++) s += `<path d="M${X(i / 10)} 72 v${i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 7}" stroke="${O}" stroke-width="${i % 10 === 0 ? 2.5 : 1.2}"/>`;
    for (let i = 0; i <= 8; i++) s += `<text x="${X(i)}" y="108" text-anchor="middle" class="gp-grad">${i}</text>`;
    return s + `<text x="${W - 12}" y="118" text-anchor="end" class="gp-cm">cm</text></svg>`;
  };

  /* ================= Trous particuliers ================= */
  /* Pourcentage déjà suivi de « % » dans l'énoncé : on accepte 25 et 25 % */
  const pc = (val, msgs) => { const t = num(val, msgs); return { rep: t.rep, check: s => t.check(String(s).replace(/%/g, '')) }; };
  /* Dénominateur d'une échelle 1/N : on accepte 500 et 1/500 */
  const denom = (N, msgs) => { const t = num(N, msgs); return { rep: t.rep, check: s => t.check(String(s).replace(/^\s*1\s*[/÷:]\s*/, '')) }; };

  /* ================= Situations ================= */
  const SITUATIONS = [
    { oui: true, court: 'Prix et nombre de baguettes à 1,10 €', why: 'Prix = 1,10 × nombre de baguettes.' },
    { oui: true, court: 'Périmètre d’un carré et longueur du côté', why: 'Périmètre = 4 × côté.' },
    { oui: true, court: 'Prix et litres d’essence à 1,80 € le litre', why: 'Prix = 1,80 × nombre de litres.' },
    { oui: true, court: 'Distance et nombre de tours d’un circuit de 5 km', why: 'Distance = 5 × nombre de tours.' },
    { oui: true, court: 'Pneus montés et nombre de voitures', why: 'Nombre de pneus = 4 × nombre de voitures.' },
    { oui: true, court: 'Distance et durée à vitesse constante', why: 'En 2 fois plus de temps, on parcourt 2 fois plus de distance.' },
    { oui: true, court: 'Vélo en libre-service : 0,25 € par minute', why: 'Prix = 0,25 × nombre de minutes, et 0 min coûte 0 €.' },
    { oui: true, court: 'Longueur sur un plan et longueur réelle', why: 'Le coefficient est donné par l’échelle du plan.' },
    { oui: true, court: 'Prix de places de tribune toutes à 30 €', why: 'Prix = 30 × nombre de places.' },
    { oui: false, court: 'Pointure et âge d’une personne', why: 'À 30 ans, on ne chausse pas 3 fois plus grand qu’à 10 ans.' },
    { oui: false, court: 'Taille et âge d’un enfant', why: 'La taille ne double pas quand l’âge double.' },
    { oui: false, court: 'Forfait : 10 € par mois + 0,05 € par SMS', why: '0 SMS coûte 10 €, pas 0 €.' },
    { oui: false, court: 'Taxi : 4 € de prise en charge + 0,50 € par minute', why: '0 minute coûte déjà 4 €.' },
    { oui: false, court: 'Karting : 5 € le casque + 2 € par tour', why: '1 tour coûte 7 €, 2 tours coûtent 9 € et non 14 €.' },
    { oui: false, court: 'Aire d’un carré et longueur du côté', why: 'Côté 1 → aire 1, mais côté 2 → aire 4 : le quotient change.' },
    { oui: false, court: 'Position à l’arrivée et numéro de la voiture', why: 'Il n’y a aucun lien entre ces deux nombres.' },
    { oui: false, court: 'Température du moteur et durée de la course', why: 'Le moteur chauffe, puis sa température se stabilise.' }
  ];

  MJ.GP = { tableau, mini, tableauOuNon, graphe, grapheOuNon, ech, reel, regle, pc, denom, SITUATIONS };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Tri : proportionnel ou pas ? (situations, tableaux et graphiques) ---------- */
  C.triCategories = [
    { id: 'oui', label: 'Proportionnel', hint: 'même coefficient, droite qui passe par l’origine' },
    { id: 'non', label: 'Pas proportionnel', hint: 'quotients différents, ou pas aligné avec l’origine' }
  ];
  C.triItems = function (count = 12) {
    const items = [];
    [true, false].forEach(oui => {
      const cat = oui ? 'oui' : 'non';
      shuffle(SITUATIONS.filter(s => s.oui === oui)).slice(0, 2).forEach(s => items.push({ cat, html: `<span class="gp-carte-txt">${s.court}</span>`, why: s.why }));
      for (let i = 0; i < 2; i++) { const T = tableauOuNon(oui); items.push({ cat, html: mini(T.xs, T.ys), why: T.why }); }
      shuffle(GRAPHES[cat]).slice(0, 2).forEach(f => { const G = f(); items.push({ cat, html: graphe({ nx: 6, ny: 6, muet: true, ...G }), why: G.why }); });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Contrôle technique terminé !', parfait: 'Aucune erreur : le commissaire de course te félicite !', reste: 'Fiches', unite: 'fiche',
    consigne: 'Glisse chaque fiche dans le bon garage : proportionnel ou pas ?', choisir: 'Choisis maintenant un garage.', rate: 'Pas ce garage !', nomCible: 'Garage'
  };

  /* ---------- Dominos : un même nombre, écrit comme un pourcentage, une valeur manquante ou une distance réelle ---------- */
  const VALEURS = [6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 30, 36, 40];
  function ecritures(v) {
    const out = [{ html: `<span class="gp-dom">${v}</span>` }];
    const P = [10, 20, 25, 50].filter(p => Number.isInteger(v * 100 / p) && v * 100 / p <= (p === 10 ? 200 : p === 50 ? 80 : 60));
    if (P.length) { const p = pick(P); out.push({ html: `<span class="gp-dom-txt">${p} %<br>de ${v * 100 / p}</span>` }); }
    const B = [2, 3, 4, 5, 6, 7].filter(b => v % b === 0 && v / b >= 2);
    if (B.length) { const b = pick(B), a = pick([1, 2, 3, 4, 5, 10].filter(a => a !== b)); out.push({ html: mini([a, b], [a * v / b, '?'], 'gp-mini-dom'), pic: true }); }
    const E = [200, 500, 1000].filter(N => Number.isInteger(v * 100 / N) && v * 100 / N <= 12);
    if (E.length) { const N = pick(E); out.push({ html: `<span class="gp-dom-txt gp-dom-ech">${v * 100 / N} cm<br>au 1/${nb(N)}<br>→ ? m</span>` }); }
    return [out[0], ...shuffle(out.slice(1))];   // d'abord le nombre, puis les calculs
  }
  C.dominos = function (n = 8, intrus = 2) {
    const vals = shuffle(VALEURS).slice(0, n + 2 + intrus), chaine = vals.slice(0, n + 2), autres = vals.slice(n + 2);
    const W = chaine.map(ecritures), dominos = [];
    for (let i = 0; i <= n; i++) dominos.push({ g: W[i][0], d: W[i + 1][1], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(v => { const c = pick(chaine.slice(2)); return { g: ecritures(v)[0], d: ecritures(c)[1], vg: v, vd: c, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: n };
  };
  C.dominosTextes = {
    consigne: 'Fais le calcul au bout de la chaîne, puis accroche le domino qui porte le résultat à gauche. Le « ? » est la valeur manquante d’un tableau de proportionnalité, ou la distance réelle en mètres.',
    faux: 'Ces deux moitiés ne valent pas le même nombre : refais le calcul.'
  };

  /* ---------- Bulles : la station de lavage ---------- */
  const b = t => `<span class="gp-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const q = (q, why, bon, faux) => ({ q, why, choices: choix(bon, faux) });
  const QB = [
    () => { // multiplier une colonne
      const n = rand(2, 5), k = pick([2, 3]), v = n * pick([1, 2, 3, 1.5, 4]);
      return q(`${n} pneus : ${nb(v)} kg<br><small>${n * k} pneus ?</small>`, `${n * k} = ${n} × ${k}, donc ${nb(v)} × ${k} = ${nb(v * k)} kg.`, `${nb(v * k)} kg`, [v + n * k - n, v * k + 1, v * (k + 1), v + k].map(x => `${nb(x)} kg`));
    },
    () => { // diviser une colonne
      const n = pick([4, 6, 8, 10]), v = 2 * rand(3, 12);
      return q(`${n} tours : ${v} L<br><small>${n / 2} tours ?</small>`, `${n / 2} = ${n} ÷ 2, donc ${v} ÷ 2 = ${v / 2} L.`, `${v / 2} L`, [v - n / 2, v * 2, v / 2 + 2, v / 2 + 1].map(x => `${x} L`));
    },
    () => { // additionner deux colonnes
      const u = rand(3, 9), a = pick([2, 4]), c = pick([1, 3]);
      return q(`${a} tours : ${a * u} km, ${c} tour${c > 1 ? 's' : ''} : ${c * u} km<br><small>${a + c} tours ?</small>`, `${a + c} = ${a} + ${c}, donc ${a * u} + ${c * u} = ${(a + c) * u} km.`, `${(a + c) * u} km`, [(a + c) * u + u, a * u + c, (a + c) * u + 2, (a + c) * u - 1].map(x => `${x} km`));
    },
    () => { // passer par l'unité
      const n = pick([2, 4, 5, 10]), u = pick([1.5, 2, 2.5, 3, 0.5]);
      return q(`${n} badges : ${prix(n * u)}<br><small>1 badge ?</small>`, `${nb(n * u)} ÷ ${n} = ${nb(u)}.`, prix(u), [prix(u + 1), prix(n * u * 2), prix(u * 10), prix(u + .5)]);
    },
    () => { // coefficient
      const k = pick([2, 3, 4, 5, 6, 1.5, 2.5]), x = pick([2, 4]), y = pick([6, 8, 10]);
      return q(`${x} → ${nb(x * k)} &nbsp; ${y} → ${nb(y * k)}<br><small>coefficient ?</small>`, `${nb(x * k)} ÷ ${x} = ${nb(k)}.`, `× ${nb(k)}`, [k + 1, x * k - x, k * 2, k + .5].filter(z => z > 0).map(z => `× ${nb(z)}`));
    },
    () => { const [p, Q] = pick([[50, 64], [50, 36], [10, 350], [10, 85], [10, 230], [25, 48], [25, 40], [75, 20], [20, 45], [20, 150], [1, 700], [3, 600], [50, 86], [75, 40]]), r = p * Q / 100;
      return q(`${p} % de ${Q} ?`, `${p} % de ${Q} = ${nb(p / 100)} × ${Q} = ${nb(r)}.`, nb(r), [r * 2, r + 5, r * 10, Q - p, r / 2].filter(x => x > 0).map(nb)); },
    () => { const [p, f, autres] = pick([[50, '1/2', ['1/5', '1/50', '5/100']], [25, '1/4', ['1/25', '2/5', '1/2']], [75, '3/4', ['7/5', '1/75', '4/3']], [10, '1/10', ['10/10', '1/100', '1/5']], [20, '1/5', ['1/20', '1/2', '2/5']]]);
      return q(`${p} % = ?`, `${p} % = ${p}/100 = ${f}.`, f, autres); },
    () => { const [P, p] = pick([[40, 25], [60, 30], [80, 20], [50, 10], [20, 50], [100, 15]]), r = P * p / 100;
      return q(`Casque ${P} €, soldé −${p} %<br><small>nouveau prix ?</small>`, `Réduction : ${nb(r)} €. Prix soldé : ${P} − ${nb(r)} = ${nb(P - r)} €.`, `${nb(P - r)} €`, [r, P - p, P + r, P - r + 5].filter(x => x > 0).map(x => `${nb(x)} €`)); },
    () => { const [N, L] = pick([[100, 3], [100, 7], [200, 4], [500, 2], [500, 6], [1000, 5], [100000, 1], [100000, 4], [50000, 2], [50000, 6]]), r = N * L;
      return q(`Échelle 1/${nb(N)}<br><small>${L} cm sur le plan ?</small>`, `${L} × ${nb(N)} = ${nb(r)} cm = ${reel(r)}.`, reel(r), [r * 10, r / 10, r * 2, r * 100].map(reel)); },
    () => { const [x, y] = pick([[4, 10], [6, 9], [2, 7], [4, 14], [8, 6]]);
      return q(`Le point (${x} ; ${y}) est sur une droite passant par l’origine<br><small>abscisse ${x / 2} ?</small>`, `On divise les deux coordonnées par 2 : ${y} ÷ 2 = ${nb(y / 2)}.`, nb(y / 2), [y - x / 2, y * 2, y / 2 + 1, y].map(nb)); },
    () => { const S = pick(SITUATIONS); return q(`Proportionnel ?<br><small>${S.court}</small>`, S.why, S.oui ? 'oui' : 'non', [S.oui ? 'non' : 'oui']); }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'La station de lavage', intro: 'Une question s’affiche en haut. Vise avec le jet la bulle de savon qui porte la bonne réponse.',
    feu: '🧽 Au lavage !', perdu: 'Plus de savon !', fini: 'Le bolide brille !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch11'] = C;
})(window.MJ);
