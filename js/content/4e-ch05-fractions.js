/* Contenu mathématique du chapitre 5 de 4e « Fractions » (univers : la pizzeria).
   Source : la leçon de David « [cours]Fractions.pdf » (Drive, Mes cours de collège / 4e).
   MJ.Piz : outils du chapitre. Un nombre rationnel est un couple [n, d] ; les résultats ont toujours d > 0 et sont simplifiés.
     - écriture : ecr (signe devant la fraction), brut (signes laissés où ils sont), par (parenthèses autour d'un négatif) ;
     - calculs : som, dif, pro, quo, inv, opp, et leurs étapes rédigées (etSom, etPro, etQuo) ;
     - tirages de calculs faisables de tête (tirerSom, tirerPro, tirerQuo) et erreurs classiques (faux) ;
     - lecture des réponses tapées : −3/4 = 3/−4 = −6/8 = −0,75 (rep, option irr : fraction irréductible exigée). */
(function (MJ) {
  const { frac: F, gcd, rand, pick, shuffle, lireNombre, dec, disque } = MJ.U;

  /* ---------- Nombres ---------- */
  const norm = (n, d) => { const g = (gcd(n, d) || 1) * (d < 0 ? -1 : 1); return [n / g, d / g]; };
  const som = (a, b) => norm(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  const opp = a => norm(-a[0], a[1]);
  const dif = (a, b) => som(a, opp(b));
  const pro = (a, b) => norm(a[0] * b[0], a[1] * b[1]);
  const inv = a => norm(a[1], a[0]);
  const quo = (a, b) => pro(a, inv(b));
  const val = a => a[0] / a[1];
  const egal = (a, b) => a[0] * b[1] === b[0] * a[1];
  const ppcm = (a, b) => a * b / gcd(a, b);

  /* ---------- Écritures ---------- */
  const m = x => String(x).replace('-', '−');
  const fr = (n, d) => `<span class="pz-nb">${F(m(n), m(d))}</span>`;                        // signes laissés tels quels
  const ecr = ([n, d]) => (d === 1 ? m(n) : `<span class="pz-nb">${n < 0 ? '−' : ''}${F(Math.abs(n), d)}</span>`);
  const par = a => (a[0] < 0 ? `<span class="pz-nb pz-par">(${ecr(a)})</span>` : ecr(a));
  const txt = ([n, d]) => (d === 1 ? m(n) : `${m(n)}/${d}`);
  const calc = (...t) => `<span class="pz-calc">${t.join(' ')}</span>`;
  const plusSimple = (n, d) => { const s = norm(n, d); return s[1] === d ? ecr([n, d]) : `${ecr([n, d])} = ${ecr(s)}`; };

  /* ---------- Étapes rédigées ---------- */
  function etSom(a, b, s = 1) {
    const D = ppcm(a[1], b[1]), x = a[0] * D / a[1], y = b[0] * D / b[1], sg = s > 0 ? '+' : '−';
    const etape = a[1] === D && b[1] === D ? '' : `${ecr([x, D])} ${sg} ${par([y, D])} = `;
    return calc(ecr(a), sg, par(b), '=', etape + plusSimple(x + s * y, D));
  }
  function etPro(a, b) {
    const n = a[0] * b[0], d = a[1] * b[1], neg = n < 0 ? '−' : '';
    const u = [Math.abs(a[0]), Math.abs(b[0])], w = [a[1], b[1]].filter(x => x !== 1);
    return calc(ecr(a), '×', par(b), '=', `<span class="pz-nb">${neg}${F(u.join(' × '), w.join(' × ') || 1)}</span>`, '=', ecr(norm(n, d)));
  }
  const etQuo = (a, b) => calc(ecr(a), '÷', par(b), '=', ecr(a), '×', par(inv(b)), '=', ecr(quo(a, b)));

  /* ---------- Tirages de calculs simples ---------- */
  const PAIRES = [[2, 3], [3, 4], [2, 5], [4, 6], [2, 4], [3, 6], [2, 6], [4, 8], [2, 8], [5, 10], [2, 10], [3, 9], [4, 12], [6, 12], [3, 5]];
  const num = (d, max = d + 2) => {   // numérateur premier avec d
    let n; do n = rand(1, max); while (gcd(n, d) !== 1); return n; };
  /* neg : true (au moins un nombre négatif ou un résultat négatif), false (tout positif) */
  function tirerSom(neg = true) {
    for (;;) {
      const [d, e] = shuffle(pick(PAIRES)), s = pick([1, -1]);
      const a = [num(d) * (neg ? pick([1, -1, -1]) : 1), d], b = [num(e) * (neg && s > 0 ? pick([1, 1, -1]) : 1), e], r = s > 0 ? som(a, b) : dif(a, b);
      const D = ppcm(d, e);
      if (!r[0] || Math.abs(val(r)) > 2.5 || D > 15) continue;
      if (neg ? a[0] > 0 && b[0] > 0 && r[0] > 0 : r[0] < 0) continue;
      return { a, b, s, r };
    }
  }
  /* simp : le produit demande une simplification */
  function tirerPro(simp = Math.random() < .6, neg = Math.random() < .5) {
    for (;;) {
      const DENS = [2, 3, 4, 5, 7, 8, 9], a = [rand(1, 7), pick(DENS)], b = [rand(1, 9), pick(DENS)];
      if (gcd(...a) !== 1 || gcd(...b) !== 1 || a[1] * b[1] > 60 || a[0] * b[0] > 40) continue;
      if ((gcd(a[0] * b[0], a[1] * b[1]) > 1) !== simp) continue;
      if (neg) { const k = rand(0, 2); if (k !== 1) a[0] *= -1; if (k !== 0) b[0] *= -1; }
      return { a, b, r: pro(a, b) };
    }
  }
  function tirerQuo(neg = Math.random() < .4) {
    for (;;) {
      const a = Math.random() < .25 ? [rand(2, 9), 1] : [rand(1, 9), pick([2, 3, 4, 5, 6, 7, 8, 9])], b = [rand(1, 7), pick([2, 3, 4, 5, 7])];
      if (gcd(...a) !== 1 || gcd(...b) !== 1 || egal(a, b)) continue;
      const r = quo(a, b);
      if (r[1] > 20 || r[0] > 30 || egal(r, pro(a, b))) continue;
      if (neg) { const k = rand(0, 2); if (k !== 1) a[0] *= -1; if (k !== 0) b[0] *= -1; }
      return { a, b, r: quo(a, b) };
    }
  }
  /* Garde n propositions fausses, différentes de la bonne et entre elles ; L = [[n, d, indice?], …], complété par des valeurs proches */
  function faux(bon, L, n = 3) {
    const out = [], essai = (a, i) => { if (a[1] && a[0] && !egal(a, bon) && !out.some(o => egal(o.v, a))) out.push({ v: norm(...a), indice: i }); };
    L.forEach(([x, y, i]) => essai([x, y], i));
    for (const [x, y] of [[-bon[0], bon[1]], [bon[0] + 1, bon[1]], [bon[0] + 2, bon[1]], [bon[0], bon[1] + 1], [bon[0] - 1, bon[1]], [bon[0] + 3, bon[1]]]) if (out.length < n) essai([x, y], '');
    return out.slice(0, n);
  }
  const fauxSom = ({ a, b, s, r }) => faux(r, [
    [a[0] + s * b[0], a[1] + (a[1] === b[1] ? 0 : b[1]), 'On n’additionne jamais les dénominateurs.'],
    [a[0] + s * b[0], ppcm(a[1], b[1]), 'Quand on change le dénominateur, le numérateur change aussi.'],
    [-r[0], r[1], 'Attention au signe du résultat.']]);
  const fauxPro = ({ a, b, r }) => faux(r, [
    [-r[0], r[1], 'Attention à la règle des signes.'],
    [a[0] * b[1], a[1] * b[0], 'Ça, c’est la division : pour multiplier, on ne retourne rien.'],
    [a[0] + b[0], a[1] + b[1], 'On multiplie, on n’additionne pas.']]);
  const fauxQuo = ({ a, b, r }) => faux(r, [
    [...pro(a, b), 'Tu as multiplié sans prendre l’inverse.'],
    [...inv(r), 'C’est la deuxième fraction qu’on retourne, pas la première.'],
    [-r[0], r[1], 'L’inverse garde le signe : vérifie la règle des signes.']]);

  /* ---------- Réponses tapées ---------- */
  const lire = s => lireNombre(String(s).replace(/[()]/g, '').replace(/^\s*\+/, '').replace(/^\s*[−–-]\s*/, '-')
    .replace(/\s*(km|kg|cl|cm|m²|m2|[lmhg]|€|euros?|heures?|parts?|verres?|bouteilles?|pizzas?|bocaux)\.?\s*$/i, ''));
  /* Options : irr : fraction irréductible exigée ; msgs : { '3/8': 'message' } pour des erreurs prévues */
  function rep(a, { irr = false, msgs = {} } = {}) {
    return {
      rep: txt(a),
      check(s) {
        const x = lire(s);
        if (!x) return { ok: false, msg: 'Écris un nombre : une fraction (−5/6) ou un entier.' };
        if (x.n * a[1] === a[0] * x.d) {
          if (irr && x.brut && x.forme === 'fraction' && gcd(...x.brut) !== 1) return { ok: false, msg: 'C’est égal, mais on peut encore simplifier !' };
          return { ok: true };
        }
        for (const [k, t] of Object.entries(msgs)) { const y = lireNombre(k); if (y && x.n * y.d === y.n * x.d) return { ok: false, msg: t }; }
        if (x.n * a[1] === -a[0] * x.d) return { ok: false, msg: 'Vérifie le signe.' };
        if (Math.abs(x.n / x.d - val(a)) < 0.01) return { ok: false, msg: 'C’est une valeur approchée : écris plutôt une fraction.' };
        return { ok: false, msg: '' };
      }
    };
  }

  /* ---------- La pizza rectangulaire « al taglio » ----------
     col × lig parts ; garnies : colonnes garnies à partir de la gauche ; prises : indices des lignes servies (sur la partie garnie) */
  function taglio(col, lig, garnies, prises = [], { classe = '', W = 420, H = 230 } = {}) {
    const O = '#4a1d12', w = W / col, k = H / lig, f = x => x.toFixed(1); let s = '';
    s += `<rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="#e3a052" stroke="${O}" stroke-width="5"/>`;
    s += `<rect x="9" y="9" width="${W - 18}" height="${H - 18}" rx="8" fill="#fbeccb"/>`;
    s += `<rect x="9" y="9" width="${f(garnies * w - (garnies === col ? 18 : 9))}" height="${H - 18}" rx="6" fill="#ffcf5c"/>`;
    for (let c = 0; c < garnies; c++) for (const l of prises) s += `<rect x="${f(c * w + 3)}" y="${f(l * k + 3)}" width="${f(w - 6)}" height="${f(k - 6)}" rx="6" fill="#e0472f"/>`;
    const r = Math.min(w, k) * .2;
    for (let c = 0; c < garnies; c++) for (let l = 0; l < lig; l++) s += `<circle cx="${f((c + .5) * w)}" cy="${f((l + .5) * k)}" r="${f(r)}" fill="${prises.includes(l) ? '#fff3d6' : '#b3261e'}" stroke="${O}" stroke-width="2"/>`;
    for (let c = 1; c < col; c++) s += `<path d="M${f(c * w)} 2 V${H - 2}" stroke="${O}" stroke-width="3.5"/>`;
    for (let l = 1; l < lig; l++) s += `<path d="M2 ${f(l * k)} H${W - 2}" stroke="${O}" stroke-width="3.5" stroke-dasharray="10 6"/>`;
    return `<svg class="pz-taglio ${classe}" viewBox="-4 -4 ${W + 8} ${H + 8}" role="img" aria-label="Pizza rectangulaire coupée en ${col} colonnes${lig > 1 ? ` et ${lig} lignes` : ''}, ${garnies} colonne${garnies > 1 ? 's' : ''} garnie${garnies > 1 ? 's' : ''}">${s}</svg>`;
  }

  /* Sur téléphone, la ligne d'explications est au-dessus du jeu, souvent hors de l'écran : on la répète sous les réponses (style .pz-echo) */
  function echo(api) {
    const el = MJ.U.h('p', { class: 'pz-echo' });
    new MutationObserver(() => { el.innerHTML = api.info.firstElementChild && api.info.firstElementChild.tagName === 'STRONG' ? api.info.innerHTML : ''; }).observe(api.info, { childList: true });
    return el;
  }

  MJ.Piz = { echo, norm, som, dif, opp, pro, quo, inv, val, egal, ppcm, fr, ecr, par, txt, calc, plusSimple, etSom, etPro, etQuo, tirerSom, tirerPro, tirerQuo, faux, fauxSom, fauxPro, fauxQuo, lire, rep, taglio, num };

  /* =============== Contenu du chapitre =============== */
  const C = {};

  /* ---------- Dominos : plusieurs écritures d'un même nombre rationnel ---------- */
  const VALEURS = [[1, 2], [-1, 2], [3, 4], [-3, 4], [1, 4], [-1, 4], [2, 5], [-2, 5], [3, 2], [-3, 2], [1, 5], [-1, 5], [2, 3], [-2, 3], [3, 10], [-3, 10], [-3, 1]];
  const D1 = t => ({ html: `<span class="pz-dom">${t}</span>` });
  const gauche = a => (a[0] > 0 && a[0] < a[1] && a[1] <= 5 && Math.random() < .5
    ? { html: disque(a[1], a[0], { fill: '#e0472f', bg: '#ffe9b8' }), pic: true }
    : D1([1, 2, 4, 5, 10].includes(a[1]) && Math.random() < .5 ? m(dec(val(a))) : ecr(a)));
  const droite = ([n, d]) => { const k = d >= 10 ? 1 : pick([2, 2, 3]); return D1(n < 0 ? pick([fr(-n, -d), fr(k * n, k * d), fr(-k * n, -k * d)]) : pick([fr(2 * n, 2 * d), fr(-n, -d), fr(-2 * n, -2 * d)])); };
  C.dominos = function (nb = 6, intrus = 1) {
    const vals = shuffle(VALEURS).slice(0, nb + 2 + intrus), chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2), cle = x => x.join('/');
    const dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: gauche(chaine[i]), d: droite(chaine[i + 1]), vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    const pieges = autres.map(x => { const y = pick(chaine.slice(2)); return { g: gauche(x), d: droite(y), vg: cle(x), vd: cle(y), intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche le domino dont la moitié gauche est le même nombre. Regarde d’abord le signe, puis simplifie.',
    faux: 'Ce n’est pas le même nombre. Un seul signe − : le nombre est négatif ; deux signes − : il est positif.'
  };

  /* ---------- Tri : comparer à −1, à 0 et à 1 ---------- */
  C.triCategories = [
    { id: 'a', label: '< −1', hint: 'le congélateur' },
    { id: 'b', label: 'de −1 à 0', hint: 'le frigo' },
    { id: 'c', label: 'de 0 à 1', hint: 'le plan de travail' },
    { id: 'd', label: '> 1', hint: 'le four' }
  ];
  C.triItems = function (count = 12) {
    const items = [], vus = new Set();
    while (items.length < count) {
      const cat = 'abcd'[items.length % 4], grand = cat === 'a' || cat === 'd', neg = cat === 'a' || cat === 'b';
      const d = rand(2, 12), n = grand ? d + rand(1, 5) : rand(1, d - 1);
      if (gcd(n, d) !== 1 || vus.has(`${n}/${d}`)) continue;
      vus.add(`${n}/${d}`);
      const html = neg ? pick([ecr([-n, d]), fr(-n, d), fr(n, -d)]) : pick([fr(n, d), fr(n, d), fr(-n, -d)]);
      items.push({ html, cat, n, d, neg });
    }
    return shuffle(items);
  };
  C.triExplain = it => {
    const p = fr(it.n, it.d), grand = it.n > it.d, cmp = `${it.n} ${grand ? '&gt;' : '&lt;'} ${it.d}`;
    return it.neg
      ? `Un seul signe − : le nombre est négatif. ${cmp}, donc ${p} ${grand ? '&gt;' : '&lt;'} 1, et −${p} ${grand ? '&lt;' : '&gt;'} −1.`
      : `Le nombre est positif. ${cmp}, donc ${p} ${grand ? '&gt;' : '&lt;'} 1.`;
  };
  C.triTextes = {
    titre: 'La cuisine est rangée !', parfait: 'Sans aucune erreur : Calzone ronronne !', reste: 'Bocaux', unite: 'bocal',
    consigne: 'Compare chaque nombre à −1, à 0 et à 1, puis glisse le bocal au bon endroit de la cuisine.',
    choisir: 'Touche maintenant un endroit de la cuisine.', rate: 'Pas là !', nomCible: 'Endroit'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => `<span class="pz-bul">${t}</span>`;
  const choix = (bon, L) => shuffle([{ html: b(bon), good: true }, ...[...new Set(L)].filter(x => x !== bon).slice(0, 3).map(x => ({ html: b(x), good: false }))]);
  const numerique = (r, L) => choix(ecr(r), L.map(x => ecr(x.v)));
  const facile = t => { let c; do c = t(); while (c.r[1] > 12 || Math.abs(c.r[0]) > 15); return c; };
  const QB = [
    () => { const c = facile(() => tirerSom(true)); return { q: `${calc(ecr(c.a), c.s > 0 ? '+' : '−', par(c.b))} = ?`, why: etSom(c.a, c.b, c.s), choices: numerique(c.r, fauxSom(c)) }; },
    () => { const c = facile(() => tirerSom(false)); return { q: `${calc(ecr(c.a), c.s > 0 ? '+' : '−', par(c.b))} = ?`, why: etSom(c.a, c.b, c.s), choices: numerique(c.r, fauxSom(c)) }; },
    () => { const c = facile(tirerPro); return { q: `${calc(ecr(c.a), '×', par(c.b))} = ?`, why: etPro(c.a, c.b), choices: numerique(c.r, fauxPro(c)) }; },
    () => { const c = facile(tirerPro); return { q: `${calc(ecr(c.a), '×', par(c.b))} = ?`, why: etPro(c.a, c.b), choices: numerique(c.r, fauxPro(c)) }; },
    () => { const c = facile(tirerQuo); return { q: `${calc(ecr(c.a), '÷', par(c.b))} = ?`, why: etQuo(c.a, c.b), choices: numerique(c.r, fauxQuo(c)) }; },
    () => { const c = facile(tirerQuo); return { q: `${calc(ecr(c.a), '÷', par(c.b))} = ?`, why: etQuo(c.a, c.b), choices: numerique(c.r, fauxQuo(c)) }; },
    () => { const a = pick([[2, 3], [-3, 4], [5, 2], [-7, 5], [4, 9], [-1, 6]]), i = Math.random() < .5; return { q: `${i ? 'L’inverse' : 'L’opposé'} de ${ecr(a)} ?`, why: `L’inverse de ${ecr(a)} est ${ecr(inv(a))}, son opposé est ${ecr(opp(a))}.`, choices: choix(ecr(i ? inv(a) : opp(a)), [inv(a), opp(a), opp(inv(a)), a].map(ecr)) }; },
    () => { const [n, d] = pick([[3, 4], [2, 5], [5, 7], [1, 3], [4, 9]]); return { q: `Quel nombre est égal à ${ecr([-n, d])} ?`, why: `Un seul signe − : ${fr(n, -d)} = ${fr(-n, d)} = ${ecr([-n, d])}.`, choices: choix(fr(n, -d), [fr(-n, -d), fr(-d, n), fr(d, n)]) }; },
    () => { const [n, d, q] = pick([[2, 3, 60], [3, 4, 20], [2, 5, 30], [3, 5, 40], [5, 6, 12], [3, 8, 16]]); return { q: `${ecr([n, d])} de ${q} € = ?`, why: `${q} ÷ ${d} = ${q / d}, puis ${q / d} × ${n} = ${q / d * n}.`, choices: choix(`${q / d * n} €`, [q / d, q - q / d * n, q / d * n + 2, q / d * (n + 1), q / d * n + 5].map(x => `${x} €`)) }; },
    () => { const [x, y] = pick([[[2, 3], [3, 4]], [[1, 2], [3, 5]], [[5, 6], [7, 12]], [[3, 8], [1, 4]]]), [p, g] = val(x) < val(y) ? [x, y] : [y, x]; return { q: 'Le plus grand nombre ?', why: `Entre deux négatifs, l’ordre des opposés s’inverse : ${ecr(p)} &lt; ${ecr(g)}, donc ${ecr(opp(p))} &gt; ${ecr(opp(g))}.`, choices: shuffle([[opp(p), true], [opp(g), false], [[-3, 2], false], [[-2, 1], false]].map(([v, good]) => ({ html: b(ecr(v)), good }))) }; }
  ];
  C.QB = QB;
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de sauce tomate', intro: 'La sauce bout ! Une question s’affiche en haut : lance une olive sur la bulle qui porte la bonne réponse.',
    feu: '🍅 À table !', perdu: 'La sauce a débordé !', fini: 'La sauce est prête !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch05'] = C;
})(window.MJ);
