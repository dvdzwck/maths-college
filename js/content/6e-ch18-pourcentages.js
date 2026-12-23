/* Contenu du chapitre 18 de 6e « Proportionnalité et pourcentages » (univers « Le Marché aux mille épices »).
   Ce fichier contient :
   - MJ.Epi : tableaux avec coefficient de proportionnalité, règle du plan (échelle), tapis de carreaux colorés
     (grille de 100, 50, 25, 20 ou 10 carreaux), calcul et explication d'un pourcentage, trous « pourcentage » et « fraction » ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   L'écriture des nombres et des prix et la lecture des réponses tapées viennent de MJ.Prop (6e, chapitre 6, à charger avant).
   Le carnet (6e-ch18-carnet.js) et les exercices (6e-ch18-exos.js) complètent MJ.CONTENT['6e/ch18'].
   Source : la leçon de David « [cours]Proportionnalite et pourcentages.tex », sa fiche d'exercices et ses questions flash
   (Drive, dossier « Chapitre 18 - Proportionnalite et pourcentages »). */
(function (MJ) {
  const { rand, pick, shuffle, frac, lireNombre } = MJ.U;
  const { nb, prix, num } = MJ.Prop;
  const O = '#3a1730';

  /* ================= Tableaux ================= */
  /* tableau(['Sachets', 2, '{0}'], ['Prix (€)', 6, 9], { coef: '3', retour: true }) : nombres écrits à la française, trous possibles */
  const cel = c => (typeof c === 'number' ? nb(c) : c);
  const tableau = (l1, l2, o = {}) => {
    const ligne = l => `<tr>${l.map((c, i) => (i || o.sansTitre ? `<td>${cel(c)}</td>` : `<th>${c}</th>`)).join('')}</tr>`;
    const t = `<table class="ep-tab ${o.classe || ''}">${ligne(l1)}${ligne(l2)}</table>`;
    return o.coef ? `<div class="ep-tab-coef">${t}<div class="ep-coefs"><span>↓ × ${o.coef}</span>${o.retour ? `<span class="ep-remonte">↑ ÷ ${o.coef}</span>` : ''}</div></div>` : t;
  };

  /* Deux grandeurs proportionnelles du marché : [titre 1, titre 2, coefficients simples, unité 1, unité 2] */
  const GRANDEURS = [
    ['Sachets d’épices', 'Prix (€)', [2, 3, 4, 5, 1.5, 2.5], 'sachets', '€'],
    ['Boîtes', 'Biscuits', [6, 10, 12, 20], 'boîtes', 'biscuits'],
    ['Théières', 'Verres de thé', [4, 5, 6, 8], 'théières', 'verres'],
    ['Heures de marche', 'Kilomètres', [3, 4, 5], 'heures', 'km'],
    ['Paniers', 'Citrons', [5, 6, 8, 10], 'paniers', 'citrons'],
    ['Bâtons de cannelle', 'Masse (g)', [0.5, 2, 4], 'bâtons', 'g']
  ];
  /* n valeurs de départ faciles à multiplier de tête par k (paires quand k n'est pas entier) */
  const departs = (k, n) => shuffle(Number.isInteger(k) ? [2, 3, 4, 5, 6, 8, 10] : [2, 4, 6, 8, 10]).slice(0, n).sort((a, b) => a - b);

  /* ================= Plan et échelle ================= */
  /* La règle du plan : graduée tous les demi-centimètres, de 0 à 10 cm. reperes : [{ x, nom, haut? }], trait : [a, b] */
  const R = { W: 640, x0: 40, u: 56 };
  const RX = x => R.x0 + x * R.u;
  function regle(o = {}) {
    let s = `<svg class="ep-regle ${o.classe || ''}" viewBox="0 0 ${R.W} 150" role="img" aria-label="${o.alt || 'Un plan mesuré avec une règle graduée en centimètres'}">`;
    if (o.trait) s += `<path d="M${RX(o.trait[0])} 62H${RX(o.trait[1])}" stroke="${O}" stroke-width="16"/><path d="M${RX(o.trait[0])} 62H${RX(o.trait[1])}" stroke="#f2b45c" stroke-width="9"/>`;
    (o.reperes || []).forEach(p => {
      s += `<path d="M${RX(p.x)} 40V84" stroke="#b8432f" stroke-width="4"/><circle cx="${RX(p.x)}" cy="62" r="9" fill="#ffcf5c" stroke="${O}" stroke-width="3.5"/><text x="${RX(p.x)}" y="28" text-anchor="${p.x < .8 ? 'start' : p.x > 9.2 ? 'end' : 'middle'}" ${p.x < .8 ? 'dx="-26"' : p.x > 9.2 ? 'dx="26"' : ''} class="ep-svgt" font-size="21">${p.nom}</text>`;
    });
    s += `<rect x="8" y="84" width="${R.W - 16}" height="58" rx="8" fill="#ffe9ad" stroke="${O}" stroke-width="3.5"/>`;
    for (let i = 0; i <= 20; i++) s += `<path d="M${RX(i / 2)} 84v${i % 2 ? 12 : 21}" stroke="${O}" stroke-width="${i % 2 ? 2 : 3}"/>`;
    for (let i = 0; i <= 10; i++) s += `<text x="${RX(i)}" y="130" text-anchor="middle" class="ep-svgt" font-size="${i === 10 ? 21 : 22}">${i}${i === 10 ? ' cm' : ''}</text>`;
    return s + '</svg>';
  }
  /* Abscisse en cm (au demi-centimètre) d'une position horizontale du dessin */
  regle.inverse = X => Math.max(0, Math.min(10, Math.round((X - R.x0) / R.u * 2) / 2));
  regle.X = RX;
  /* Longueur réelle en m, écrite en km quand elle est grande */
  const reel = m => (m >= 1000 ? `${nb(m)} m = ${nb(m / 1000)} km` : `${nb(m)} m`);

  /* ================= Tapis de carreaux ================= */
  /* total → [colonnes, lignes] ; comme dans la leçon, on colorie ligne par ligne en partant du haut */
  const FORMES = { 100: [10, 10], 50: [10, 5], 25: [5, 5], 20: [5, 4], 10: [5, 2] };
  function tapis(k, total = 100, o = {}) {
    const [c, l] = FORMES[total], t = o.cote || (total === 100 ? 20 : 40), f = o.nu ? 0 : 12, W = c * t + 2 * f, H = l * t + 2 * f;
    let s = `<svg class="ep-tapis ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt || `Tapis de ${total} carreaux, dont ${k} colorés`}">`;
    if (!o.nu) s += `<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="5" fill="#1f7a78" stroke="${O}" stroke-width="3"/>`;
    for (let i = 0; i < total; i++) {
      const x = f + (i % c) * t, y = f + Math.floor(i / c) * t, plein = i < k;
      s += `<rect data-n="${i + 1}" x="${x}" y="${y}" width="${t}" height="${t}" fill="${plein ? '#e2572b' : '#fff4d6'}" stroke="${O}" stroke-width="${total === 100 ? 1.2 : 2}"/>`;
      if (plein && total < 100 && !o.nu) s += `<path pointer-events="none" d="M${x + t / 2} ${y + 8}L${x + t - 8} ${y + t / 2}L${x + t / 2} ${y + t - 8}L${x + 8} ${y + t / 2}Z" fill="#ffcf5c"/>`;
    }
    return s + '</svg>';
  }

  /* ================= Pourcentages ================= */
  const part = (p, Q) => Math.round(p * Q * 1000) / 100000;
  /* À connaître : 50 % la moitié, 25 % le quart, 10 % le dixième, 75 % les trois quarts */
  const MOTS = { 1: 'le centième', 10: 'le dixième', 25: 'le quart', 50: 'la moitié', 75: 'les trois quarts', 100: 'le tout' };
  /* Le calcul expliqué, de tête : « 30 % de 80 € : 10 % font 8 €, et 3 × 8 = 24, donc 24 €. » */
  function calcul(p, Q, u = '') {
    const r = nb(part(p, Q)), e = u ? ' ' + u : '', q = nb(Q), deb = `${p} % de ${q}${e} : `;
    if (p === 100) return `${deb}c’est le tout, <strong>${r}${e}</strong>.`;
    if (p === 50) return `${deb}c’est la moitié, ${q} ÷ 2 = <strong>${r}${e}</strong>.`;
    if (p === 25) return `${deb}c’est le quart, ${q} ÷ 4 = <strong>${r}${e}</strong>.`;
    if (p === 10) return `${deb}c’est le dixième, ${q} ÷ 10 = <strong>${r}${e}</strong>.`;
    if (p === 1) return `${deb}c’est le centième, ${q} ÷ 100 = <strong>${r}${e}</strong>.`;
    if (p === 75) return `${deb}le quart est ${nb(Q / 4)}, et 3 × ${nb(Q / 4)} = <strong>${r}${e}</strong>.`;
    if (p === 5) return `${deb}10 % font ${nb(Q / 10)}, et la moitié de ${nb(Q / 10)} est <strong>${r}${e}</strong>.`;
    if (p % 10 === 0) return `${deb}10 % font ${nb(Q / 10)}, et ${p / 10} × ${nb(Q / 10)} = <strong>${r}${e}</strong>.`;
    if (p === 15) return `${deb}10 % font ${nb(Q / 10)} et 5 % font ${nb(Q / 20)}, donc <strong>${r}${e}</strong>.`;
    return `${deb}${q} ÷ 100 × ${p} = <strong>${r}${e}</strong>.`;
  }
  /* k sur total → pourcentage, avec la méthode de la leçon (combien cela ferait sur 100 ?) */
  const sur100 = (k, total) => {
    if (total === 100) return `${k} sur 100, c’est <strong>${k} %</strong>.`;
    if (total > 100) return `${nb(total)} ÷ ${total / 100} = 100, donc ${nb(k)} ÷ ${total / 100} = ${nb(k * 100 / total)} : <strong>${nb(k * 100 / total)} %</strong>.`;
    return `${total} × ${100 / total} = 100, donc ${k} × ${100 / total} = ${k * 100 / total} : <strong>${k * 100 / total} %</strong>.`;
  };
  /* Quantités pour lesquelles p % se calcule de tête */
  const QUANTITES = { 100: [13, 45, 80], 50: [14, 24, 36, 60, 80, 120], 25: [8, 12, 20, 36, 40, 60, 80, 120, 200], 75: [8, 12, 20, 40, 60, 80], 10: [30, 50, 60, 70, 120, 240], 1: [200, 300, 500, 700], 5: [20, 40, 60, 200], 20: [20, 30, 40, 50, 60, 200], 30: [20, 40, 50, 80, 200], 40: [20, 30, 50, 60, 200], 60: [20, 50, 200], 70: [20, 50, 200], 80: [20, 50, 200], 90: [20, 50, 200] };

  /* ================= Trous particuliers ================= */
  /* Pourcentage déjà suivi de « % » dans l'énoncé : on accepte 25 et 25 % */
  const pc = (val, msgs = {}) => { const t = num(val, msgs); return { rep: t.rep, check: s => t.check(String(s).replace(/%/g, '')) }; };
  /* Fraction : toutes les fractions égales sont acceptées (1/2 = 50/100) */
  const fraction = (a, b) => ({
    rep: `${a}/${b}`,
    check: s => {
      const x = lireNombre(s);
      if (!x) return { ok: false, msg: 'Écris une fraction, par exemple 1/2.' };
      if (!/[/÷:]/.test(s)) return { ok: false, msg: 'Écris une fraction, par exemple 1/2.' };
      return { ok: x.n * b === x.d * a, msg: '' };
    }
  });

  MJ.Epi = { tableau, GRANDEURS, departs, regle, reel, tapis, part, calcul, sur100, pc, fraction, MOTS, QUANTITES, O };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Tri : le coefficient de chaque marchand ---------- */
  const LOTS = [[2, 3, 5], [2, 4, 10], [3, 4, 5], [0.5, 2, 3], [2, 5, 10]];
  C.triCategories = [];
  C.triItems = function (count = 12) {
    const ks = pick(LOTS);   // les trois coefficients du jour (les jarres sont redessinées à chaque partie)
    C.triCategories = ks.map(k => ({ id: String(k), label: `× ${nb(k)}`, hint: `prix = ${nb(k)} × nombre` }));
    const items = [];
    ks.forEach(k => {
      const xs = shuffle(k < 1 ? [2, 4, 6, 8, 10, 12] : [2, 3, 4, 5, 6, 7, 10]), noms = shuffle(['sachets', 'bâtons', 'bols', 'fioles']);
      const why = x => `${nb(x * k)} ÷ ${x} = ${nb(k)} : le coefficient est ${nb(k)}.`;
      for (let i = 0; i < 2; i++) items.push({ cat: String(k), html: `<span class="ep-ticket">${xs[i]} ${noms[i]}<b>${nb(xs[i] * k)} €</b></span>`, why: why(xs[i]) });
      for (let i = 2; i < 6; i += 2) {
        const [a, b] = [xs[i], xs[i + 1]].sort((u, v) => u - v);
        items.push({ cat: String(k), html: tableau([a, b], [a * k, b * k], { sansTitre: true, classe: 'ep-mini' }), why: `${nb(a * k)} ÷ ${a} = ${nb(k)} et ${nb(b * k)} ÷ ${b} = ${nb(k)} : le coefficient est ${nb(k)}.` });
      }
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tous les tickets sont rangés !', parfait: 'Aucune erreur : les trois marchands t’offrent un thé !', reste: 'Tickets', unite: 'ticket',
    consigne: 'Par quel nombre multiplie-t-on pour trouver le prix ? Glisse chaque ticket dans la jarre du bon marchand.', choisir: 'Choisis maintenant une jarre.', rate: 'Ce n’est pas le bon marchand !', nomCible: 'Jarre'
  };

  /* ---------- Dominos : un même pourcentage sous plusieurs écritures (pourcentage à gauche, autre écriture à droite) ---------- */
  const DOMS = { 50: [1, 2], 25: [1, 4], 75: [3, 4], 10: [1, 10], 20: [2, 10], 30: [3, 10], 90: [9, 10], 1: [1, 100], 100: null };
  const autresEcritures = p => [
    DOMS[p] && { html: frac(...DOMS[p]) },
    MOTS[p] && { html: `<span class="ep-dom-mot">${MOTS[p].replace(' ', '<br>')}</span>` },
    { html: tapis(p, 100, { nu: true, cote: 10 }), pic: true },
    p % 10 === 0 && p !== 50 && p < 100 && { html: `<span class="ep-dom-mot">${p / 10}<br>sur 10</span>` }
  ].filter(Boolean);
  C.dominos = function (nb_ = 6, intrus = 1) {
    const P = shuffle(Object.keys(DOMS).map(Number)).slice(0, nb_ + 2 + intrus), chaine = P.slice(0, nb_ + 2), autres = P.slice(nb_ + 2);
    const G = p => ({ html: `<span class="ep-dom-pc">${p} %</span>` }), D = p => pick(autresEcritures(p)), dominos = [];
    for (let i = 0; i <= nb_; i++) dominos.push({ g: G(chaine[i]), d: D(chaine[i + 1]), vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(p => { const c = pick(chaine.slice(2)); return { g: G(p), d: D(c), vg: p, vd: c, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_ };
  };
  C.dominosTextes = {
    consigne: 'Regarde le bout de la chaîne : fraction, mot ou tapis de 100 carreaux. Accroche le domino qui porte le bon pourcentage à gauche.',
    faux: 'Ces deux moitiés ne valent pas la même chose. Pense : « pour cent » veut dire « sur 100 ».'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="ep-bul${t.replace(/<[^>]*>/g, '').length > 6 ? ' ep-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const pos = L => L.filter(x => x > 0);
  const qPart = p => {
    const Q = pick(QUANTITES[p]), r = part(p, Q);
    return { q: `${p} % de ${nb(Q)} ?`, why: calcul(p, Q), choices: choix(nb(r), pos([r * 2, r / 2, r * 10, Q - r, r + 5, Q - p]).filter(x => x !== r).map(nb)) };
  };
  const QB = [
    () => qPart(50), () => qPart(10), () => qPart(25), () => qPart(pick([20, 30, 1, 5])),
    () => { // du pourcentage à la fraction
      const [p, d] = pick([[50, [1, 2]], [25, [1, 4]], [10, [1, 10]], [75, [3, 4]]]);
      return { q: `${p} % = ?`, why: `${p} % = ${p}/100 : ${p === 75 ? 'ce sont' : 'c’est'} ${MOTS[p]}.`, choices: choix(frac(...d), [[1, 2], [1, 4], [1, 10], [3, 4], [1, 5]].map(x => frac(...x))) };
    },
    () => { // de la fraction ou du mot au pourcentage
      const [p, t] = pick([[50, frac(1, 2)], [25, frac(1, 4)], [10, frac(1, 10)], [75, frac(3, 4)], [50, 'La moitié'], [25, 'Le quart'], [10, 'Le dixième'], [100, 'Le tout']]);
      return { q: `${t} = ? %`, why: `${MOTS[p].replace(/^./, c => c.toUpperCase())}, c’est ${p} sur 100.`, choices: choix(`${p} %`, [10, 25, 50, 75, 100, 20].map(x => `${x} %`)) };
    },
    () => { // k sur total
      const T = pick([10, 20, 25, 50]), k = T === 10 ? rand(1, 9) : pick([2, 3, 4, 6, 8, 9]), p = k * 100 / T;
      return { q: `${k} sur ${T}${petit('en pourcentage ?')}`, why: sur100(k, T), choices: choix(`${p} %`, pos([k, p / 2, p * 2, p + 5, 100 - p]).filter(x => x !== p && x <= 100).map(x => `${nb(x)} %`)) };
    },
    () => { // soldes
      const [P, p] = pick([[40, 50], [20, 10], [60, 50], [40, 25], [50, 10], [80, 25], [20, 50], [100, 30], [50, 20]]), r = part(p, P);
      return { q: `Lanterne à ${P} €${petit(`soldée à −${p} %`)}`, why: `${calcul(p, P, '€')} Il reste ${P} − ${nb(r)} = ${nb(P - r)} €.`, choices: choix(`${nb(P - r)} €`, pos([r, P - p, P - r + 5, P + r]).filter(x => x !== P - r).map(x => `${nb(x)} €`)) };
    },
    () => { // coefficient
      const k = pick([2, 3, 4, 5, 10]), [x, y] = departs(k, 2);
      return { q: `${x} → ${x * k} ; ${y} → ${y * k}${petit('Coefficient ?')}`, why: `${x * k} ÷ ${x} = ${k} et ${y * k} ÷ ${y} = ${k}.`, choices: choix(`× ${k}`, [k + 1, k - 1, x * k - x, k * 2].filter(v => v > 0 && v !== k).map(v => `× ${v}`)) };
    },
    () => { // utiliser le coefficient
      const k = pick([1.2, 1.5, 2.5, 4, 6, 12]), x = pick(k === 1.2 ? [10] : [2, 4, 10]), r = part(k * 100, x);
      return { q: `Coefficient ${nb(k)}${petit(`${x} → ?`)}`, why: `On multiplie par ${nb(k)} : ${x} × ${nb(k)} = ${nb(r)}.`, choices: choix(nb(r), pos([r + x, r + 1, x + k, r * 10, r - 1]).filter(v => v !== r).map(nb)) };
    },
    () => { // échelle
      const e = pick([2, 5, 10, 100, 500]), x = pick([2, 3, 4, 6, 8]), r = e * x;
      return { q: `Plan : 1 cm pour ${e} m${petit(`${x} cm, c’est… ?`)}`, why: `${x} × ${e} = ${nb(r)} m.`, choices: choix(`${nb(r)} m`, pos([e + x, r * 10, r + e, r / 2]).filter(v => v !== r).map(v => `${nb(v)} m`)) };
    },
    () => { // échelle à l'envers
      const e = pick([2, 5, 10, 100]), x = pick([3, 4, 6, 8]), r = e * x;
      return { q: `Plan : 1 cm pour ${e} m${petit(`${nb(r)} m en vrai, sur le plan ?`)}`, why: `${nb(r)} ÷ ${e} = ${x} cm.`, choices: choix(`${x} cm`, [x + 1, x * 10, x / 2, x + 2].map(v => `${nb(v)} cm`)) };
    }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles du thé à la menthe', intro: 'Une question s’affiche en haut. Vise avec la théière la bulle qui porte la bonne réponse.', feu: '🫖 Servir le thé !', perdu: 'La théière est vide !', fini: 'Le thé est servi !' };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch18'] = C;
})(window.MJ);
