/* Contenu du chapitre 13 de 6e « Unités de longueur, de masse et de contenance » (univers « Le Zoo des mesures »).
   Ce fichier contient :
   - MJ.Uni : outils du chapitre (conversions, tableau de conversion, mesures tapées, repères, tirages des mini-jeux) ;
   - le jeu de tri et les questions du jeu de bulles.
   Les nombres sont en MILLIÈMES ENTIERS, comme dans MJ.Dec (js/content/6e-ch08-decimaux.js, chargé avant) : 2,35 → 2350.
   Source : la leçon de David « [cours]Unites de longueur, de masse et de contenance.tex », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 6e, chapitre 13). Les calculs sont simples, faisables de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ecr, ent, valeur, mot } = MJ.Dec;
  const K = 1000;

  /* ================= Unités ================= */
  const GRANDEURS = {
    L: { nom: 'longueur', base: 'mètre', u: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] },
    M: { nom: 'masse', base: 'gramme', u: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'] },
    C: { nom: 'contenance', base: 'litre', u: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'] }
  };
  const PREFIXES = ['kilo', 'hecto', 'déca', '', 'déci', 'centi', 'milli'];
  /* Rang de chaque unité dans son tableau : 0 à gauche, 6 à droite ; la tonne est 3 rangs avant le kilogramme */
  const RANG = { t: { g: 'M', i: -3 } }, NOM = { t: 'tonne' };
  for (const [g, G] of Object.entries(GRANDEURS)) G.u.forEach((u, i) => { RANG[u] = { g, i }; NOM[u] = PREFIXES[i] + G.base; });
  const rangs = (de, vers) => RANG[vers].i - RANG[de].i;   // > 0 : vers une unité plus petite, on multiplie
  /* Convertit m (millièmes) ; null si le résultat a plus de trois chiffres après la virgule */
  const conv = (m, de, vers) => {
    const n = rangs(de, vers);
    if (n >= 0) return m * 10 ** n;
    return m % 10 ** -n === 0 ? m / 10 ** -n : null;
  };
  const mes = (m, u) => `${ecr(m).replace(/ /g, '\u00a0')}\u00a0${u}`;          // « 2 400 m », insécable
  const Mes = (m, u) => `<span class="zo-mes">${mes(m, u)}</span>`;
  /* « 1 m = 100 cm » */
  const egalite = (a, b) => { const [g, p] = rangs(a, b) > 0 ? [a, b] : [b, a]; return `1\u00a0${g} = ${ent(10 ** Math.abs(rangs(g, p))).replace(/ /g, '\u00a0')}\u00a0${p}`; };
  const pourquoi = (m, de, vers) => {
    const n = rangs(de, vers), k = ent(10 ** Math.abs(n));
    return `${egalite(de, vers)}, donc on ${n > 0 ? 'multiplie' : 'divise'} par ${k} : ${ecr(m)} ${n > 0 ? '×' : '÷'} ${k} = ${ecr(conv(m, de, vers))}.`;
  };

  /* ================= Réponses tapées ================= */
  const LU = {};
  for (const u of Object.keys(RANG)) { LU[u.toLowerCase()] = u; LU[MJ.U.normTexte(NOM[u])] = u; LU[MJ.U.normTexte(NOM[u]) + 's'] = u; }
  /* Trou « mesure » : m dans l'unité u, écrite après le trou. L'élève peut répéter l'unité ; une autre unité est refusée, avec un conseil. */
  const trou = (m, u, msgs = {}) => ({
    rep: ecr(m),
    check: s => {
      const r = String(s || '').trim().match(/^(.*?)\s*([a-zA-ZÀ-ÿ]*)\.?$/), x = r && valeur(r[1]);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      const lue = r[2] && LU[MJ.U.normTexte(r[2])];
      if (r[2] && !lue) return { ok: false, msg: `Je ne connais pas l’unité « ${MJ.U.esc(r[2])} ».` };
      if (lue && lue !== u) return { ok: false, msg: RANG[lue].g === RANG[u].g && conv(x, lue, u) === m ? `Ta mesure est juste, mais on la demande en ${u}.` : `On demande la réponse en ${u}.` };
      if (x === m) return { ok: true };
      if (msgs[x]) return { ok: false, msg: msgs[x] };
      const q = Math.log10(x / m);
      return { ok: false, msg: x > 0 && Math.abs(q - Math.round(q)) < 1e-9 ? 'Les chiffres sont bons, mais compte bien les rangs dans le tableau.' : '' };
    }
  });
  /* Trou « unité » : cm, CM, centimètre, centimètres */
  const unite = (u, msgs = {}) => mot([u, NOM[u], NOM[u] + 's'], msgs);

  /* ================= Tableau de conversion =================
     colonnes(m, u, vers) → les 7 cases (chiffre ou ''), la virgule étant après la colonne `vers` */
  function colonnes(m, u, vers) {
    const iu = RANG[u].i, iv = RANG[vers].i;
    const c = Array.from({ length: 7 }, (_, i) => { const x = m * 10 ** (i - iu) / K; return Math.floor(x + 1e-9) % 10; });
    const nz = c.map((d, i) => (d ? i : -1)).filter(i => i >= 0);
    const a = Math.min(nz[0], iv), b = Math.max(nz[nz.length - 1], iv);
    return c.map((d, i) => (i >= a && i <= b ? String(d) : ''));
  }
  const virguleApres = (c, i) => c.slice(i + 1).some(x => x !== '');
  /* tableau('L', [[2400, 'km', 'm'], …]) */
  function tableau(g, lignes, noms = true) {
    const U = GRANDEURS[g].u;
    return `<div class="zo-tab-wrap"><table class="zo-tab" aria-label="Tableau de conversion des unités de ${GRANDEURS[g].nom}"><thead><tr>${U.map((u, i) => `<th${i === 3 ? ' class="zo-base"' : ''}>${u}${noms ? `<small>${NOM[u]}</small>` : ''}</th>`).join('')}</tr></thead><tbody>${
      lignes.map(([m, de, vers]) => { const c = colonnes(m, de, vers), iv = RANG[vers].i, v = virguleApres(c, iv); return `<tr>${c.map((x, i) => `<td class="${i === 3 ? 'zo-base ' : ''}${i === iv ? 'zo-vers' : ''}">${x}${i === iv && v ? '<b>,</b>' : ''}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
  }

  /* ================= Tirages ================= */
  const PAIRES = {
    L: { 1: [['m', 'cm'], ['cm', 'mm'], ['km', 'm'], ['cm', 'm'], ['mm', 'cm'], ['m', 'km']], 2: [['m', 'mm'], ['dm', 'cm'], ['dm', 'm'], ['hm', 'm'], ['dam', 'm'], ['hm', 'km'], ['mm', 'm']] },
    M: { 1: [['kg', 'g'], ['g', 'kg'], ['t', 'kg'], ['kg', 't']], 2: [['g', 'mg'], ['mg', 'g'], ['hg', 'g'], ['dag', 'g'], ['hg', 'kg']] },
    C: { 1: [['L', 'cL'], ['cL', 'L'], ['L', 'mL'], ['mL', 'cL'], ['cL', 'mL']], 2: [['hL', 'L'], ['dL', 'cL'], ['mL', 'L'], ['dL', 'L'], ['daL', 'L'], ['L', 'hL']] }
  };
  /* Une conversion simple : { g, m, de, vers, r }. Le plus grand des deux nombres n'a que deux chiffres utiles, sauf des zéros */
  function tirer(g, niveau) {
    const [de, vers] = pick(PAIRES[g][niveau]), n = rangs(de, vers);
    for (;;) {
      const x = pick([() => rand(2, 9) * K, () => rand(1, 9) * K + rand(1, 9) * 100, () => rand(2, 9) * 100, () => pick([250, 750, 1250, 1500, 2500, 80, 50]), () => rand(11, 45) * K])();
      const m = n > 0 ? x : x * 10 ** -n;   // x est la mesure dans la plus grande des deux unités
      const petit = x * 10 ** Math.abs(n);
      if (petit % 100 || petit > 9e6 || petit < 2000 && Math.abs(n) > 1) continue;
      return { g, m, de, vers, r: conv(m, de, vers) };
    }
  }

  /* ---------- Repères : [image, texte avec « … », unité, autres unités (absurdes)] ---------- */
  const REPERES = [
    ['elephant', 'Un éléphant pèse environ 5 …', 't', ['kg', 'g'], '5 kg, c’est la masse d’un chat !'],
    ['elephant', 'Un éléphant boit 150 … d’eau par jour', 'L', ['mL', 'cL'], '150 cL, c’est une seule bouteille.'],
    ['girafe', 'Une girafe mesure 5 … de haut', 'm', ['cm', 'km'], '5 m, c’est presque la hauteur de deux étages.'],
    ['girafe', 'La langue d’une girafe mesure 45 …', 'cm', ['mm', 'm'], '45 mm, c’est plus court qu’un doigt.'],
    ['hippo', 'Un hippopotame pèse environ 2 …', 't', ['g', 'kg'], '2 t, c’est la masse de deux voitures.'],
    ['hippo', 'Le bassin des hippopotames contient 900 …', 'hL', ['mL', 'cL'], '900 cL, c’est 9 L : à peine un seau.'],
    ['autruche', 'Un œuf d’autruche pèse 1 500 …', 'g', ['mg', 't'], '1 500 g, c’est 1,5 kg.'],
    ['autruche', 'Une autruche mesure 2,4 … de haut', 'm', ['cm', 'km'], 'Elle est plus haute qu’une porte de 2 m.'],
    ['kangourou', 'Un kangourou saute à 8 …', 'm', ['mm', 'km'], '8 km, c’est plus d’une heure de marche !'],
    ['kangourou', 'À la naissance, un bébé kangourou mesure 2 …', 'cm', ['m', 'km'], 'Il tient sur un doigt.'],
    ['manchot', 'Ce petit manchot mesure 60 …', 'cm', ['mm', 'm'], '60 m, c’est la hauteur d’un immeuble !'],
    ['manchot', 'Ce petit manchot pèse 3 …', 'kg', ['g', 't'], '3 g, c’est la masse de trois trombones.'],
    ['ecureuil', 'Un écureuil pèse 300 …', 'g', ['kg', 'mg'], '300 kg, c’est la masse d’un gros cochon.'],
    ['panda', 'Un panda mange 12 … de bambou par jour', 'kg', ['mg', 't'], '12 t, c’est plus que deux éléphants !'],
    ['crocodile', 'Un crocodile mesure 4 …', 'm', ['mm', 'km'], '4 mm, c’est la taille d’une fourmi.'],
    ['zebre', 'Un zèbre pèse 300 …', 'kg', ['g', 'mg'], '300 g, c’est la masse d’un écureuil.'],
    ['foin', 'Une botte de foin pèse 15 …', 'kg', ['g', 'mg'], '15 g, c’est la masse d’une petite cuillère.'],
    ['banane', 'Une banane mesure 18 …', 'cm', ['mm', 'm'], '18 mm, c’est la largeur de deux doigts.'],
    ['pomme', 'Une pomme pèse 180 …', 'g', ['kg', 't'], '180 kg, c’est plus lourd qu’un adulte !'],
    ['pasteque', 'Une pastèque pèse 4 …', 'kg', ['mg', 't'], '4 t, c’est presque un éléphant.'],
    ['carotte', 'Une carotte mesure 20 …', 'cm', ['m', 'km'], '20 m, c’est la longueur d’une piscine.'],
    ['robinet', 'Le seau du soigneur contient 10 …', 'L', ['mL', 'hL'], 'Un seau : 10 L. C’est un repère à connaître.'],
    ['lionceau', 'Le biberon du lionceau contient 250 …', 'mL', ['L', 'hL'], '250 L, c’est plus qu’une baignoire !'],
    ['koala', 'Une cuillère à café de sirop pour le koala : 5 …', 'mL', ['L', 'hL'], 'Une cuillère à café : 5 mL. C’est un repère à connaître.'],
    ['filou', 'La grande allée du zoo mesure 2 …', 'km', ['mm', 'cm'], '2 km, c’est environ 24 min à pied.'],
    ['filou', 'Filou boit un verre d’eau de 20 …', 'cL', ['L', 'hL'], 'Un verre : 20 cL. C’est un repère à connaître.'],
    ['filou', 'La porte de l’enclos mesure 2 … de haut', 'm', ['mm', 'km'], 'Une porte : 2 m. C’est un repère à connaître.'],
    ['perroquet', 'Un comprimé pour le perroquet pèse 500 …', 'mg', ['g', 'kg'], '500 mg, c’est un demi-gramme.'],
    ['perroquet', 'La plume du perroquet mesure 12 …', 'cm', ['m', 'km'], '12 m, c’est plus long qu’un bus.'],
    ['tortue', 'Cette tortue géante pèse 200 …', 'kg', ['mg', 'g'], '200 g, c’est la masse d’une grosse pomme.'],
    ['phoque', 'Le phoque avale un poisson de 25 …', 'cm', ['m', 'km'], '25 m, c’est la longueur d’une piscine.'],
    ['paon', 'La queue du paon mesure 1,5 …', 'm', ['mm', 'km'], '1,5 mm, c’est l’épaisseur d’une pièce.']
  ];

  /* ---------- La balance : l'animal à peser { img, nom, g (masse en grammes), m, u (écriture de l'étiquette) } ---------- */
  const PESEES = {
    1: [['ecureuil', 'l’écureuil', [350, 320, 270]], ['perroquet', 'le perroquet', [450, 520, 380]], ['koala', 'le bébé koala', [650, 750, 1200]], ['tortue', 'la petite tortue', [1300, 1500, 1150]]],
    2: [['manchot', 'le petit manchot', [2700, 3200, 3050]], ['lionceau', 'le lionceau', [2400, 1850, 3100]], ['panda', 'le bébé panda', [1350, 2080, 1650]], ['pasteque', 'la pastèque', [3500, 2750, 4200]]],
    3: [['loutre', 'la jeune loutre', [2300, 1700, 3400]], ['flamant', 'le flamant rose', [2600, 3100, 2200]], ['filou', 'Filou', [4200, 3700, 4500]], ['koala', 'le bébé koala', [850, 950, 700]]]
  };
  function pesee(niveau) {
    const [img, nom, l] = pick(PESEES[niveau]), g = pick(l), u = niveau === 3 ? pick(g % 100 ? ['dag'] : ['hg', 'dag']) : 'kg';
    return { img, nom, g, u, m: conv(g * K, 'g', u) };
  }

  /* ---------- La toise : { img, nom, cm, pas, max, m, u } (hauteurs en centimètres) ---------- */
  const TAILLES = {
    grande: [['girafe', 'La girafe', [430, 460, 480]], ['girafe', 'Le girafon', [180, 210, 240]], ['elephant', 'L’éléphant', [290, 310, 330]], ['autruche', 'L’autruche', [230, 250, 260]], ['kangourou', 'Le grand kangourou', [160, 170, 190]]],
    petite: [['flamant', 'Le flamant rose', [115, 130, 145]], ['manchot', 'Le manchot', [65, 90, 105]], ['panda', 'Le panda debout', [155, 160, 175]], ['zebre', 'Le zèbre', [135, 145, 150]], ['loutre', 'La loutre debout', [70, 85, 95]], ['phoque', 'Le phoque', [95, 110, 125]]]
  };
  const toise = niveau => {
    const grand = niveau !== 2, [img, nom, l] = pick(TAILLES[grand ? 'grande' : 'petite']), cm = pick(l);
    const u = pick(niveau === 1 ? ['cm', 'dm'] : niveau === 2 ? ['cm', 'dm', 'mm'] : ['mm', 'dam', 'hm'].filter(v => conv(cm * K, 'cm', v) != null));
    return { img, nom, cm, pas: grand ? 10 : 5, max: grand ? 500 : 200, u, m: conv(cm * K, 'cm', u) };
  };

  /* ---------- Le bain : nb récipients qui font exactement le total (en mL) ---------- */
  const formes = ml => ['mL', 'cL', 'dL', 'L'].map(u => [conv(ml * K, 'mL', u), u]).filter(([m]) => m != null && (m >= K || m % 100 === 0 || m % 10 === 0));
  function bain(niveau) {
    const nb = niveau === 3 ? 3 : 2, pas = niveau === 1 ? 100 : 50, total = niveau === 1 ? 1000 : pick([1500, 2000]);
    for (;;) {
      const a = pas * rand(150 / pas | 0 || 1, (total - 200) / pas | 0), b = nb === 2 ? total - a : pas * rand(3, 20), c = total - a - b;
      const sol = nb === 2 ? [a, b] : [a, b, c];
      if (sol.some(x => x < 100) || new Set(sol).size < nb) continue;
      const vol = [...sol];
      while (vol.length < 6) {
        const s = pick(sol), x = pick([s + pas, s - pas, s / 10, s + 2 * pas, s - 2 * pas, s + 3 * pas, s + 5 * pas]);
        if (x >= 20 && x < 2000 && Number.isInteger(x) && !vol.includes(x)) vol.push(x);
      }
      const us = shuffle(['mL', 'cL', 'L', 'dL', 'cL', 'L']);
      return { total, nb, sol, bidons: shuffle(vol.map((ml, i) => { const F = formes(ml), f = F.find(([, u]) => u === us[i]) || pick(F); return { ml, m: f[0], u: f[1] }; })) };
    }
  }

  /* ---------- La photo de groupe : des mesures proches, écrites dans des unités différentes ---------- */
  const PHOTOS = [
    { img: 'girafe', qui: 'girafons', g: 'L', ordre: 'du plus petit au plus grand', u: ['m', 'cm', 'dm', 'mm'], ref: 'cm', c: [180, 210], pas: [1, 4], ech: 1 },
    { img: 'tortue', qui: 'tortues', g: 'L', ordre: 'de la plus petite à la plus grande', u: ['m', 'cm', 'mm', 'dm'], ref: 'cm', c: [74, 84], pas: [1, 4], ech: 1 },
    { img: 'autruche', qui: 'autruches', g: 'L', ordre: 'de la plus petite à la plus grande', u: ['m', 'cm', 'dm', 'mm'], ref: 'cm', c: [205, 230], pas: [2, 6], ech: 1 },
    { img: 'manchot', qui: 'manchots', g: 'M', ordre: 'du plus léger au plus lourd', u: ['kg', 'g', 'hg', 'dag'], ref: 'dag', c: [280, 330], pas: [3, 15], ech: 1 },
    { img: 'ecureuil', qui: 'écureuils', g: 'M', ordre: 'du plus léger au plus lourd', u: ['kg', 'g', 'dag', 'hg'], ref: 'dag', c: [27, 33], pas: [1, 3], ech: 1 },
    { img: 'lionceau', qui: 'lionceaux', g: 'C', boit: true, ordre: 'de celui qui boit le moins à celui qui boit le plus', u: ['L', 'cL', 'mL', 'dL'], ref: 'cL', c: [22, 36], pas: [1, 5], ech: 1 }
  ];
  const PRENOMS = ['Zoé', 'Malik', 'Nora', 'Lucas', 'Jade', 'Enzo', 'Lila', 'Tom', 'Inès', 'Hugo'];
  function photo(P, n) {
    let x = rand(...P.c); const noms = shuffle(PRENOMS), us = shuffle([...P.u, pick(P.u.slice(0, 2))].slice(0, n));
    const l = Array.from({ length: n }, (_, i) => { if (i) x += rand(...P.pas); return { x, nom: noms[i], u: us[i], m: conv(x * K, P.ref, us[i]) }; });
    return { ...P, betes: shuffle(l), tries: l };
  }

  MJ.Uni = { K, GRANDEURS, RANG, NOM, rangs, conv, mes, Mes, egalite, pourquoi, trou, unite, colonnes, virguleApres, tableau, PAIRES, tirer, REPERES, pesee, toise, bain, PHOTOS, photo };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : les sacs de nourriture, moins de 1 kg, pile 1 kg ou plus ---------- */
  C.triCategories = [
    { id: 'moins', label: 'Moins', hint: 'moins de 1 kg' },
    { id: 'pile', label: 'Pile 1 kg', hint: 'exactement 1 kg' },
    { id: 'plus', label: 'Plus', hint: 'plus de 1 kg' }
  ];
  const SACS = {
    moins: [[950, 'g'], [.8, 'kg'], [9, 'hg'], [90, 'dag'], [.09, 'kg'], [750, 'g'], [1000, 'mg'], [99, 'g'], [7, 'hg'], [60, 'dag'], [.5, 'kg']],
    pile: [[1000, 'g'], [10, 'hg'], [100, 'dag'], [.001, 't']],
    plus: [[1200, 'g'], [1.05, 'kg'], [12, 'hg'], [.01, 't'], [150, 'dag'], [1010, 'g'], [2500, 'g'], [11, 'hg'], [.002, 't'], [200, 'dag']]
  };
  C.sacs = SACS;   // pour les vérifications automatiques
  C.triItems = function (count = 12) {
    const items = [];
    for (const [cat, n] of [['moins', 5], ['pile', 2], ['plus', count - 7]]) for (const [x, u] of shuffle(SACS[cat]).slice(0, n)) {
      const m = Math.round(x * K), img = pick(['carotte', 'banane', 'pomme', 'foin', 'pasteque']);
      items.push({ cat, m, u, html: `<span class="zo-sac"><img src="img/zoo/${img}.png" alt="" draggable="false">${Mes(m, u)}</span>` });
    }
    return shuffle(items);
  };
  C.triExplain = it => {
    if (it.u === 'kg') return `${mes(it.m, 'kg')} : c’est ${it.cat === 'moins' ? 'plus petit' : 'plus grand'} que 1 kg.`;
    if (it.u === 'mg') return `1 000 mg = 1 g : c’est très léger !`;
    return `${mes(it.m, it.u)} = ${mes(conv(it.m, it.u, 'kg'), 'kg')}, car ${egalite(it.u, 'kg')}.`;
  };
  C.triTextes = {
    titre: 'Toutes les brouettes sont prêtes !', parfait: 'Aucune erreur : les animaux peuvent passer à table !', reste: 'Sacs', unite: 'sac',
    consigne: 'Compare chaque sac de nourriture à 1 kg, puis glisse-le dans la bonne brouette.',
    choisir: 'Choisis maintenant une brouette.', rate: 'Pas cette brouette !', nomCible: 'Brouette'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="zo-bul">${s}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const conversion = (g, niv) => () => {
    const { m, de, vers, r } = tirer(g, niv);
    const faux = [r * 10, r * 100, r / 10, r / 100, r * 1000].filter(x => Number.isInteger(x) && x > 0 && x < 1e9);
    return { q: `${mes(m, de)} = … ${vers}`, why: pourquoi(m, de, vers), choices: choix(ecr(r), faux.map(x => ecr(x))) };
  };
  const QB = [
    ...['L', 'L', 'M', 'C'].map(g => conversion(g, 1)), ...['L', 'M', 'C'].map(g => conversion(g, 2)),
    () => { const [a, c] = pick([['km', 'm'], ['m', 'cm'], ['cm', 'mm'], ['m', 'mm'], ['kg', 'g'], ['t', 'kg'], ['g', 'mg'], ['L', 'cL'], ['L', 'mL'], ['hL', 'L']]), n = rangs(a, c); return { q: `1 ${a} = … ${c}`, why: `${egalite(a, c)}.`, choices: choix(ent(10 ** n), [10, 100, 1000, 10000].filter(x => x !== 10 ** n).map(ent)) }; },
    () => { const [t, r, f] = pick([['1 km + 500 m', '1 500 m', ['501 m', '1 050 m', '6 000 m']], ['2 m + 30 cm', '230 cm', ['32 cm', '203 cm', '2 030 cm']], ['1 kg + 200 g', '1 200 g', ['201 g', '1 020 g', '3 000 g']], ['1 L − 25 cL', '75 cL', ['24 cL', '125 cL', '7,5 cL']], ['1 L + 50 cL', '1,5 L', ['51 L', '1,05 L', '6 L']], ['2 t + 100 kg', '2 100 kg', ['102 kg', '2 010 kg', '300 kg']], ['1 m − 40 cm', '60 cm', ['6 cm', '39 cm', '96 cm']]]); return { q: t, why: `On écrit tout dans la même unité : ${r}.`, choices: choix(r, f) }; },
    () => { const [t, r, f, w] = pick([['Le plus long ?', '2 m', ['150 cm', '18 dm', '900 mm'], '2 m = 200 cm = 20 dm.'], ['Le plus lourd ?', '1,2 kg', ['900 g', '1 100 g', '8 hg'], '1,2 kg = 1 200 g.'], ['La plus grande contenance ?', '1 L', ['80 cL', '900 mL', '7 dL'], '1 L = 100 cL = 1 000 mL = 10 dL.'], ['Le plus court ?', '35 mm', ['4 cm', '1 dm', '0,5 m'], '4 cm = 40 mm.'], ['Le plus léger ?', '0,5 kg', ['600 g', '7 hg', '1 000 g'], '0,5 kg = 500 g.']]); return { q: t, why: w, choices: choix(r, f) }; },
    () => { const [t, r, f] = pick([['Une girafe mesure 5 …', 'm', ['cm', 'km', 'kg']], ['Un éléphant pèse 5 …', 't', ['g', 'mg', 'm']], ['Un seau contient 10 …', 'L', ['mL', 'km', 'g']], ['Un verre contient 20 …', 'cL', ['hL', 'L', 'cm']], ['Une pomme pèse 180 …', 'g', ['t', 'kg', 'mL']], ['Une banane mesure 18 …', 'cm', ['km', 'm', 'cL']], ['Une fourmi mesure 4 …', 'mm', ['m', 'dm', 'mg']]]); return { q: t, why: `L’unité qui convient est le ${NOM[r]}.`.replace('le tonne', 'la tonne'), choices: choix(r, f) }; },
    () => { const [t, r, f] = pick([['L’unité principale de longueur', 'mètre', ['litre', 'gramme', 'kilomètre']], ['L’unité principale de masse', 'gramme', ['mètre', 'litre', 'tonne']], ['L’unité principale de contenance', 'litre', ['gramme', 'mètre', 'millilitre']]]); return { q: t, why: `C’est le ${r}.`, choices: choix(r, f) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Les bulles du phoque', intro: 'Le phoque souffle des bulles pleines de mesures ! Lis la question en haut, puis vise la bonne bulle avec le jet d’eau.',
    feu: '🦭 Que ça bulle !', perdu: 'Plus d’eau dans le tuyau !', fini: 'Le spectacle est terminé !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch13'] = C;
})(window.MJ);
