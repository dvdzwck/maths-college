/* Contenu du chapitre 6 de 4e « Proportionnalité et fonctions » (univers « Le Grand Envol des montgolfières »).
   Ce fichier contient :
   - MJ.Montg : tableaux, repère gradué avec courbes (graphe), formules avec les lettres en italique (f),
     dessin d'une montgolfière (ballon), vols de montgolfière (VOLS), situations à mettre en formule (SITUATIONS) ;
   - le jeu de tri et les questions du jeu de bulles.
   L'écriture des nombres et la lecture des réponses tapées viennent de MJ.Prop (6e-ch06-propor.js), les expressions de MJ.Lit (5e-ch06-litteral.js).
   Le carnet (4e-ch06-carnet.js) et les exercices (4e-ch06-exos.js) complètent MJ.CONTENT['4e/ch06'].
   Source : la leçon de David « [cours]Proportionnalite et fonctions.pdf » (Drive, Mes cours de collège / 4e). */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb } = MJ.Prop;
  const O = '#1f3354';
  if (!MJ.Lit.themesItalique.includes('montgolfieres')) MJ.Lit.themesItalique.push('montgolfieres');   // x en italique, pour ne pas le confondre avec ×

  /* Formule : les lettres isolées passent en italique (« h = 2x + 4 ») */
  const f = t => `<span class="mtg-f">${String(t).replace(/(^|[^A-Za-zÀ-ÿ&<\/])([A-Za-z])(?![A-Za-zÀ-ÿ;])/g, '$1<i class="m-var">$2</i>')}</span>`;

  /* ================= Tableaux ================= */
  const cel = c => (typeof c === 'number' ? nb(c) : c);
  /* tab([titre, …valeurs], [titre, …valeurs], { classe, coef }) */
  const tab = (l1, l2, o = {}) => {
    const ligne = l => `<tr>${l.map((c, i) => (i ? `<td>${cel(c)}</td>` : `<th>${c}</th>`)).join('')}</tr>`;
    const t = `<table class="mtg-tab ${o.classe || ''}">${ligne(l1)}${ligne(l2)}</table>`;
    return o.coef ? `<div class="mtg-tab-coef">${t}<span class="mtg-coef">× ${o.coef}</span></div>` : t;
  };

  /* ================= Repère et courbes ================= */
  /* graphe({ nx, ny, px, py, ex, ey, u, lx, ly, courbes, points, repere, muet, classe, alt })
     nx, ny : nombre de carreaux ; px, py : valeur d'un carreau ; ex, ey : une étiquette tous les ex (ey) carreaux ; u : taille d'un carreau.
     courbes : [{ pts: [[x, y]…] en valeurs, lisse, col, nom }] ; points : [[x, y]…] ; repere : [x, y] pour les pointillés de lecture.
     muet : sans nombres ni titres. Le dessin vide .mtg-calque sert aux jeux. */
  const mesures = o => { const u = o.u || 36, v = o.v || u, g = o.muet ? 16 : 58, h = o.muet ? 14 : 34, b = o.muet ? 16 : 50, d = o.muet ? 14 : 22; return { u, v, g, h, W: g + o.nx * u + d, H: h + o.ny * v + b }; };
  const posX = (o, x) => { const m = mesures(o); return m.g + x / (o.px || 1) * m.u; };
  const posY = (o, y) => { const m = mesures(o); return m.h + (o.ny - y / (o.py || 1)) * m.v; };
  /* Carreau le plus proche d'un point du dessin : [abscisse, ordonnée] en valeurs */
  const inverse = (o, X, Y) => { const m = mesures(o); return [Math.round((X - m.g) / m.u) * (o.px || 1), Math.round(o.ny - (Y - m.h) / m.v) * (o.py || 1)]; };
  /* Courbe lisse (Catmull-Rom) ou ligne brisée passant par les points */
  const chemin = (o, pts, lisse) => {
    const P = pts.map(([x, y]) => [posX(o, x), posY(o, y)]), r = z => z.toFixed(1);
    let s = `M${r(P[0][0])} ${r(P[0][1])}`;
    for (let i = 1; i < P.length; i++) {
      if (!lisse) { s += ` L${r(P[i][0])} ${r(P[i][1])}`; continue; }
      const a = P[i - 2] || P[i - 1], b = P[i - 1], c = P[i], d = P[i + 1] || c;
      s += ` C${r(b[0] + (c[0] - a[0]) / 6)} ${r(b[1] + (c[1] - a[1]) / 6)} ${r(c[0] - (d[0] - b[0]) / 6)} ${r(c[1] - (d[1] - b[1]) / 6)} ${r(c[0])} ${r(c[1])}`;
    }
    return s;
  };
  function graphe(o) {
    const { u, v, g, h, W, H } = mesures(o), px = o.px || 1, py = o.py || 1, ex = o.ex || 1, ey = o.ey || 1, X = i => g + i * u, Y = j => h + (o.ny - j) * v;
    let s = `<svg class="mtg-graphe ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt || `Graphique : ${o.ly || 'ordonnées'} en fonction de ${o.lx || 'abscisses'}`}"><rect x="${X(0)}" y="${Y(o.ny)}" width="${o.nx * u}" height="${o.ny * v}" fill="#fff"/>`;
    for (let i = 0; i <= o.nx; i++) s += `<path d="M${X(i)} ${Y(0)}V${Y(o.ny)}" stroke="#c3d2e4" stroke-width="${i % ex ? 1 : 1.8}"/>`;
    for (let j = 0; j <= o.ny; j++) s += `<path d="M${X(0)} ${Y(j)}H${X(o.nx)}" stroke="#c3d2e4" stroke-width="${j % ey ? 1 : 1.8}"/>`;
    s += `<path d="M${X(0)} ${Y(o.ny) - 6}V${Y(0)}H${X(o.nx) + 9}" fill="none" stroke="${O}" stroke-width="${o.muet ? 6 : 3.5}" stroke-linecap="round"/>`;
    if (!o.muet) {
      for (let i = ex; i <= o.nx; i += ex) s += `<text x="${X(i)}" y="${Y(0) + 19}" text-anchor="middle" class="mtg-grad">${nb(i * px)}</text>`;
      for (let j = ey; j <= o.ny; j += ey) s += `<text x="${g - 8}" y="${Y(j) + 5}" text-anchor="end" class="mtg-grad">${nb(j * py)}</text>`;
      s += `<text x="${g - 8}" y="${Y(0) + 19}" text-anchor="end" class="mtg-grad">0</text><text x="${W - 6}" y="${H - 9}" text-anchor="end" class="mtg-axe">${o.lx || ''}</text><text x="8" y="18" class="mtg-axe">${o.ly || ''}</text>`;
    }
    if (o.repere) s += `<path d="M${posX(o, o.repere[0])} ${Y(0)}V${posY(o, o.repere[1])}H${X(0)}" fill="none" stroke="#7a3b9c" stroke-width="3" stroke-dasharray="7 5"/>`;
    (o.courbes || []).forEach(c => {
      s += `<path d="${chemin(o, c.pts, c.lisse)}" fill="none" stroke="${c.col || '#d0342c'}" stroke-width="${o.muet ? 8 : 4.5}" stroke-linejoin="round" stroke-linecap="round"/>`;
      if (c.nom) { const [x, y] = c.ou || c.pts[c.pts.length - 1]; s += `<text x="${posX(o, x) + (c.dx || 0)}" y="${posY(o, y) + (c.dy || -8)}" text-anchor="middle" class="mtg-axe" fill="${c.col || '#d0342c'}">${c.nom}</text>`; }
    });
    (o.points || []).forEach(([x, y]) => { s += `<circle cx="${posX(o, x)}" cy="${posY(o, y)}" r="${o.muet ? 12 : 7}" fill="${o.colPoints || '#d0342c'}" stroke="${O}" stroke-width="2.5"/>`; });
    return s + '<g class="mtg-calque"></g></svg>';
  }

  /* ================= Une montgolfière ================= */
  /* ballon(x, y, échelle, [bord, milieu, centre], { img, classe, tx }) : (x, y) est le bas de la nacelle ; hauteur totale : 160 × échelle ; img : passager */
  const COULEURS = [['#d0342c', '#ffc93c', '#fff4d6'], ['#1d6fb8', '#8fd3ff', '#ffffff'], ['#2f8f4e', '#ffe066', '#f4ffe8'], ['#7a3b9c', '#ff9ec4', '#fff0f7'], ['#e8772e', '#ffe3a3', '#ffffff']];
  function ballon(x, y, e = 1, col = COULEURS[0], o = {}) {
    const [a, b, c] = col;
    return `<g class="mtg-ballon ${o.classe || ''}" transform="translate(${x} ${y}) scale(${e})" stroke="${O}" stroke-width="3.5" stroke-linejoin="round">
      <path d="M-13 -46 L-12 -24 M13 -46 L12 -24 M-4 -46 L-5 -24 M4 -46 L5 -24" fill="none" stroke-width="2.2"/>
      ${o.img ? `<image href="${o.img}" x="-16" y="-45" width="32" height="32" preserveAspectRatio="xMidYMax meet"/>` : ''}
      <path d="M-16 -23 H16 L13 0 H-13 Z" fill="#b9772f"/><path d="M-15 -15 H15 M-14 -8 H14" stroke-width="2" fill="none"/>
      <path d="M0 -160 C34 -160 55 -136 55 -108 C55 -78 24 -62 15 -46 H-15 C-24 -62 -55 -78 -55 -108 C-55 -136 -34 -160 0 -160Z" fill="${a}"/>
      <path d="M0 -160 C22 -160 34 -136 34 -108 C34 -78 14 -62 9 -46 H-9 C-14 -62 -34 -78 -34 -108 C-34 -136 -22 -160 0 -160Z" fill="${b}"/>
      <path d="M0 -160 C8 -160 13 -136 13 -108 C13 -78 5 -62 3 -46 H-3 C-5 -62 -13 -78 -13 -108 C-13 -136 -8 -160 0 -160Z" fill="${c}"/>
      <path d="M-15 -46 H15" stroke-width="6"/></g>`;
  }
  /* Une flamme de brûleur, sous l'enveloppe d'un ballon posé en (x, y) */
  const flamme = (x, y, e = 1) => `<g class="mtg-flamme" transform="translate(${x} ${y - 28 * e}) scale(${e})"><path d="M0 -26 C10 -14 9 -4 0 0 C-9 -4 -10 -14 0 -26Z" fill="#ff8a1f" stroke="${O}" stroke-width="2"/><path d="M0 -16 C5 -9 4 -3 0 -1 C-4 -3 -5 -9 0 -16Z" fill="#ffe066"/></g>`;

  /* Sur téléphone, la ligne d'explications est au-dessus du jeu, souvent hors de l'écran : on la répète sous les réponses */
  function echo(api) {
    const el = MJ.U.h('p', { class: 'mtg-echo' });
    new MutationObserver(() => { el.innerHTML = api.info.firstElementChild && api.info.firstElementChild.tagName === 'STRONG' ? api.info.innerHTML : ''; }).observe(api.info, { childList: true });
    return el;
  }

  /* ================= Vols de montgolfière : altitude relevée chaque minute ================= */
  const VOLS = [
    [20, 50, 80, 100, 100, 100, 120, 120, 90, 50, 0], [0, 30, 60, 90, 90, 90, 90, 110, 80, 40, 0], [10, 40, 70, 70, 70, 110, 120, 100, 60, 30, 0],
    [0, 20, 40, 60, 80, 80, 80, 120, 100, 50, 10], [30, 60, 90, 120, 110, 80, 80, 80, 50, 20, 0], [40, 40, 40, 70, 100, 110, 90, 60, 60, 30, 0]
  ];
  /* Instants (entiers) où l'altitude y est atteinte, ou null si elle l'est aussi entre deux relevés ou pendant une pause */
  const instants = (V, y) => {
    const out = [];
    for (let i = 0; i < V.length; i++) {
      if (V[i] === y) out.push(i);
      if (i && (V[i - 1] - y) * (V[i] - y) < 0) return null;
      if (i && V[i] === y && V[i - 1] === y) return null;
    }
    return out;
  };
  /* Pauses : [début, fin] des paliers */
  const paliers = V => { const out = []; let i = 0; while (i < V.length - 1) { let j = i; while (j < V.length - 1 && V[j + 1] === V[i]) j++; if (j > i) out.push([i, j]); i = Math.max(j, i + 1); } return out; };

  /* ================= Situations à traduire par une formule ================= */
  /* txt : l'histoire ; nom : grandeur cherchée ; e : formule (tapée, x la variable) ; jeu : étiquettes de la bonne réponse ; plus : étiquettes en trop ; prop : proportionnel ? */
  const SITUATIONS = [
    { txt: 'Un tour en montgolfière coûte <strong>8 €</strong> par personne. Quel est le prix, en euros, pour x personnes ?', e: '8x', jeu: ['8', '×', 'x'], plus: ['+', '10'], prop: true, why: '8 € pour chaque personne : on multiplie.' },
    { txt: 'La carte du club coûte <strong>15 €</strong>, puis chaque vol coûte <strong>5 €</strong>. Quel est le prix, en euros, pour x vols ?', e: '15+5x', jeu: ['15', '+', '5', '×', 'x'], plus: ['−', '20'], prop: false, why: 'Les 15 € de la carte sont payés une seule fois, les 5 € à chaque vol.' },
    { txt: 'Le ballon part d’une colline à <strong>12 m</strong> et monte de <strong>4 m</strong> par seconde. Quelle est son altitude, en mètres, au bout de x secondes ?', e: '12+4x', jeu: ['12', '+', '4', '×', 'x'], plus: ['−', '16'], prop: false, why: 'On part de 12 m et on ajoute 4 m à chaque seconde.' },
    { txt: 'Le ballon est à <strong>40 m</strong> et descend de <strong>2 m</strong> par seconde. Quelle est son altitude, en mètres, au bout de x secondes ?', e: '40-2x', jeu: ['40', '−', '2', '×', 'x'], plus: ['+', '38'], prop: false, why: 'On part de 40 m et on enlève 2 m à chaque seconde.' },
    { txt: 'Le ballon part du sol et monte de <strong>3 m</strong> par seconde. Quelle est son altitude, en mètres, au bout de x secondes ?', e: '3x', jeu: ['3', '×', 'x'], plus: ['+', '10'], prop: true, why: 'Du sol, on monte de 3 m à chaque seconde : on multiplie.' },
    { txt: 'La nacelle a un plancher carré de côté x mètres. Quelle est l’<strong>aire</strong> du plancher, en m² ?', e: 'x*x', jeu: ['x', '×', 'x'], plus: ['4', '+', '2'], prop: false, why: 'Aire d’un carré = côté × côté. Attention, 4 × x donne le périmètre.' },
    { txt: 'La nacelle a un plancher carré de côté x mètres. Quel est le <strong>périmètre</strong> du plancher, en mètres ?', e: '4x', jeu: ['4', '×', 'x'], plus: ['+', '2', 'x'], prop: true, why: 'Un carré a 4 côtés de même longueur.' },
    { txt: 'Une bougie de <strong>18 cm</strong> diminue de <strong>2 cm</strong> par heure. Quelle est sa hauteur, en cm, au bout de x heures ?', e: '18-2x', jeu: ['18', '−', '2', '×', 'x'], plus: ['+', '16'], prop: false, why: 'On part de 18 cm et on enlève 2 cm par heure.' },
    { txt: 'Dans une corde de <strong>20 m</strong>, on coupe <strong>3 morceaux</strong> de x mètres. Quelle longueur de corde reste-t-il, en mètres ?', e: '20-3x', jeu: ['20', '−', '3', '×', 'x'], plus: ['+', '17'], prop: false, why: 'On enlève 3 morceaux de x mètres, soit 3 × x.' },
    { txt: 'x amis se partagent également une location de ballon à <strong>60 €</strong>. Combien paie chacun, en euros ?', e: '60/x', jeu: ['60', '÷', 'x'], plus: ['×', '−', '2'], prop: false, why: 'On partage 60 € en x parts égales : on divise.' },
    { txt: 'Dans une toile de <strong>50 m²</strong>, on découpe un carré de côté x mètres. Quelle aire de toile reste-t-il, en m² ?', e: '50-x*x', jeu: ['50', '−', 'x', '×', 'x'], plus: ['+', '4'], prop: false, why: 'L’aire du carré découpé est x × x, et on l’enlève de 50.' },
    { txt: 'Un taxi prend <strong>3 €</strong> au départ, puis <strong>2 €</strong> par kilomètre. Quel est le prix, en euros, pour x kilomètres ?', e: '3+2x', jeu: ['3', '+', '2', '×', 'x'], plus: ['−', '5'], prop: false, why: 'Les 3 € sont payés une seule fois, les 2 € à chaque kilomètre.' },
    { txt: 'Un pique-nique coûte <strong>6 €</strong>. Le panier est offert : on enlève <strong>4 €</strong> du total. Quel est le prix, en euros, de x pique-niques ?', e: '6x-4', jeu: ['6', '×', 'x', '−', '4'], plus: ['+', '2'], prop: false, why: 'x pique-niques coûtent 6 × x euros, puis on enlève 4 €.' }
  ];

  MJ.Montg = { f, tab, graphe, mesures, posX, posY, inverse, chemin, ballon, flamme, COULEURS, echo, VOLS, instants, paliers, SITUATIONS };

  const C = {};

  /* ---------- Tri : trois pilotes, trois formules ---------- */
  /* Chaque pilote : a (départ), k (mètres par seconde), formule, phrase */
  const PILOTES = [
    [{ a: 0, k: 2 }, { a: 4, k: 2 }, { a: 12, k: -1 }],
    [{ a: 0, k: 3 }, { a: 3, k: 1 }, { a: 10, k: -2 }],
    [{ a: 0, k: 1 }, { a: 2, k: 2 }, { a: 12, k: -2 }],
    [{ a: 0, k: 2 }, { a: 5, k: 1 }, { a: 11, k: -2 }]
  ];
  const formule = p => (p.a === 0 ? `h = ${p.k === 1 ? '' : p.k}x` : `h = ${p.a} ${p.k > 0 ? '+' : '−'} ${Math.abs(p.k) === 1 ? '' : Math.abs(p.k)}x`);
  const G = { nx: 6, ny: 12, u: 34, v: 17, muet: true };
  C.triCategories = [];
  C.triItems = function () {
    const T = pick(PILOTES), h = (p, x) => p.a + p.k * x, items = [];
    C.triCategories = T.map((p, i) => ({ id: 'abc'[i], label: formule(p), hint: ['part du sol', 'part d’une colline', 'redescend'][i] }));
    T.forEach((p, i) => {
      const cat = 'abc'[i], F = f(formule(p)), k = Math.abs(p.k);
      items.push({ cat, html: `<span class="mtg-txt">${p.k > 0 ? (p.a ? `Départ à ${p.a} m, monte de ${k} m par seconde` : `Départ du sol, monte de ${k} m par seconde`) : `Départ à ${p.a} m, descend de ${k} m par seconde`}</span>`, why: `On part de ${p.a} m et on ${p.k > 0 ? 'ajoute' : 'enlève'} ${k} m par seconde : ${F}.` });
      const xs = [1, 2, 4];
      items.push({ cat, html: tab([f('x'), ...xs], [f('h'), ...xs.map(x => h(p, x))], { classe: 'mtg-mini' }), why: `Pour ${f('x = 1')}, on trouve ${h(p, 1)} ; pour ${f('x = 2')}, on trouve ${h(p, 2)} : ${F}.` });
      const bout = Math.min(6, p.k > 0 ? (12 - p.a) / p.k : p.a / k);
      items.push({ cat, html: graphe({ ...G, courbes: [{ pts: [[0, p.a], [bout, h(p, bout)]], col: ['#d0342c', '#1d6fb8', '#2f8f4e'][i] }] }), why: `La droite part de ${p.a === 0 ? 'l’origine' : `${p.a} sur l’axe vertical`} et ${p.k > 0 ? 'monte' : 'descend'} : ${F}.` });
      const x = [3, 2, 1, 4].find(z => T.every(q => q === p || h(q, z) !== h(p, z)));
      items.push({ cat, html: `<span class="mtg-txt">Au bout de ${x} s, il est à <b>${h(p, x)} m</b></span>`, why: `Pour ${f(`x = ${x}`)} : ${p.a ? `${p.a} ${p.k > 0 ? '+' : '−'} ` : ''}${k} × ${x} = ${h(p, x)}.` });
    });
    return shuffle(items);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tous les carnets sont rendus !', parfait: 'Sans aucune erreur : les trois pilotes te saluent !', reste: 'Fiches', unite: 'fiche',
    consigne: 'Chaque pilote suit une formule : elle donne l’altitude (en m) au bout de x secondes. Glisse chaque fiche vers son pilote.',
    choisir: 'Touche maintenant un pilote.', rate: 'Ce n’est pas ce pilote !', nomCible: 'Pilote'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => `<span class="mtg-bul">${t}</span>`;
  const q = (Q, why, bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const x of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(x))) { vus.add(String(x)); out.push({ html: b(x), good: false }); } }
    return { q: Q, why, choices: shuffle(out) };
  };
  const nbs = (L, u = '') => L.filter(x => x > 0).map(x => `${nb(x)}${u}`);
  const QB = [
    () => { const n = pick([2, 4, 5]), u = rand(2, 9), m = pick([3, 6, 7, 10]); return q(`${n} tours : ${n * u} €<br><small>${m} tours ?</small>`, `1 tour coûte ${n * u} ÷ ${n} = ${u} €, donc ${m} × ${u} = ${m * u} €.`, `${m * u} €`, nbs([n * u + m - n, m * u + u, m * u - u, n * u + m], ' €')); },
    () => { const u = rand(3, 9); return q(`4 sacs : ${4 * u} kg, 2 sacs : ${2 * u} kg<br><small>6 sacs ?</small>`, `6 = 4 + 2, donc ${4 * u} + ${2 * u} = ${6 * u} kg.`, `${6 * u} kg`, nbs([8 * u, 4 * u + 2, 6 * u + 2, 5 * u], ' kg')); },
    () => { const k = pick([1.5, 2.5, 3, 4, 5, 0.5]), x = pick([2, 4, 6]), y = pick([8, 10]); return q(`${x} → ${nb(x * k)} &nbsp; ${y} → ${nb(y * k)}<br><small>coefficient ?</small>`, `${nb(x * k)} ÷ ${x} = ${nb(k)}.`, `× ${nb(k)}`, nbs([k + 1, k * 2, k + .5, k * x], '').map(z => `× ${z}`)); },
    () => { const [p, Q] = pick([[10, 80], [20, 50], [25, 40], [50, 70], [30, 20], [5, 200], [40, 50], [75, 40], [10, 250]]), r = p * Q / 100; return q(`${p} % de ${Q} ?`, `${Q} × ${p} ÷ 100 = ${nb(r)}.`, nb(r), nbs([r * 2, r + 5, Q - p, r / 2, r * 10])); },
    () => { const [a, n, p] = pick([[7, 28, 25], [5, 10, 50], [3, 10, 30], [4, 20, 20], [15, 20, 75], [6, 50, 12], [9, 25, 36], [2, 5, 40]]); return q(`${a} vols réussis sur ${n}<br><small>quel pourcentage ?</small>`, `${a} ÷ ${n} × 100 = ${p}.`, `${p} %`, nbs([a, p + 10, n - a, p * 2 > 100 ? p - 15 : p * 2, a + n], ' %')); },
    () => { const [P, p] = pick([[40, 10], [50, 20], [80, 25], [60, 50], [200, 30], [30, 10]]), r = P * p / 100, plus = Math.random() < .4; return q(`${P} €, ${plus ? 'en hausse de' : 'soldé à −'}${plus ? ` ${p}` : p} %<br><small>nouveau prix ?</small>`, `${p} % de ${P} € = ${nb(r)} €, et ${P} ${plus ? '+' : '−'} ${nb(r)} = ${nb(plus ? P + r : P - r)} €.`, `${nb(plus ? P + r : P - r)} €`, nbs([r, plus ? P - r : P + r, plus ? P + p : P - p, P - r / 2], ' €')); },
    () => { const [N, L] = pick([[25000, 4], [100000, 3], [50000, 2], [100000, 7], [50000, 6], [25000, 8]]), km = N * L / 100000; return q(`Carte au 1/${nb(N)}<br><small>${L} cm sur la carte ?</small>`, `${L} × ${nb(N)} = ${nb(L * N)} cm = ${nb(km)} km.`, `${nb(km)} km`, nbs([km * 10, km / 10, km * 2, km * 100], ' km')); },
    () => { const [cm, m, N] = pick([[2, 1, 50], [5, 10, 200], [10, 5, 50], [4, 4, 100], [3, 15, 500], [12, 6, 50]]); return q(`${cm} cm pour ${m} m en vrai<br><small>quelle échelle ?</small>`, `${m} m = ${m * 100} cm, et ${m * 100} ÷ ${cm} = ${N}.`, `1/${N}`, nbs([N * 10, N * 2, N / 10 >= 5 ? N / 10 : N * 5, m * 100]).map(z => `1/${z}`)); },
    () => { const [a, k, x] = pick([[4, 2, 3], [5, 3, 2], [10, 4, 5], [1, 2, 6], [15, 5, 4]]), r = a + k * x; return q(`${f(`h = ${a} + ${k}x`)}<br><small>pour ${f(`x = ${x}`)} ?</small>`, `${a} + ${k} × ${x} = ${a} + ${k * x} = ${r}.`, r, [(a + k) * x, a + k + x, k * x, r + k]); },
    () => { const [a, k, x] = pick([[18, 2, 4], [20, 3, 5], [40, 5, 6], [12, 1.5, 2], [30, 4, 5]]), r = a - k * x; return q(`${f(`h = ${a} − ${nb(k)}x`)}<br><small>pour ${f(`x = ${x}`)} ?</small>`, `${a} − ${nb(k)} × ${x} = ${a} − ${nb(k * x)} = ${nb(r)}.`, nb(r), nbs([(a - k) * x, a + k * x, r + k, a - k])); },
    () => { const [t, e, F] = pick([['7 € par vol, x vols', '7x', ['7 + x', 'x ÷ 7', '7 − x']], ['10 € de carte, puis 4 € par vol', '10 + 4x', ['14x', '10x + 4', '40x']], ['départ à 30 m, descend de 2 m/s', '30 − 2x', ['30 + 2x', '28x', '2x − 30']], ['départ à 5 m, monte de 3 m/s', '5 + 3x', ['8x', '5x + 3', '15x']], ['aire d’un carré de côté x', 'x²', ['4x', '2x', 'x + 2']]]); return q(`${t}<br><small>quelle formule ?</small>`, `C’est ${f(e)}.`, f(e), F.map(f)); },
    () => { const [t, oui, why] = pick([['droite qui passe par l’origine', true, 'Points alignés avec l’origine : proportionnel.'], ['droite qui passe par (0 ; 3)', false, 'La droite ne passe pas par l’origine.'], ['courbe qui n’est pas une droite', false, 'Les points ne sont pas alignés.'], [f('P = 6x'), true, 'On multiplie toujours par 6.'], [f('P = 6x + 2'), false, 'Pour 0, on trouve 2 et pas 0.'], [f('A = c²'), false, 'Le quotient change : 1 → 1 mais 2 → 4.']]); return q(`${t}<br><small>proportionnel ?</small>`, why, oui ? 'oui' : 'non', [oui ? 'non' : 'oui']); },
    () => { const [a, n, c, d] = pick([[3, 5, 6, 10], [4, 7, 8, 14], [2, 9, 6, 27], [5, 8, 10, 16]]); return q(`${a} → ${n} &nbsp; ${c} → ?<br><small>produit en croix</small>`, `${n} × ${c} ÷ ${a} = ${d}.`, d, [n + c - a, d + 1, n + c, d - a]); }
  ];
  C.QB = QB;
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les ballons de la fête', intro: 'Une question s’affiche en haut. Lance un bouchon sur le ballon de baudruche qui porte la bonne réponse.',
    feu: '🎈 C’est parti !', perdu: 'Plus de bouchons !', fini: 'La fête est finie !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch06'] = C;
})(window.MJ);
