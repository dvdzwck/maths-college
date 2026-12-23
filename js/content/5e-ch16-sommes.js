/* Contenu du chapitre 16 de 5e « Additionner et soustraire les nombres relatifs » (univers « L’Arcade Plus ou Moins »).
   Ce fichier contient :
   - MJ.Som : écriture (+3), (−3) ou −3, sommes algébriques (3 − 5 + 2), explications des calculs, lecture des nombres
     et des sommes tapés, rangées de jetons + et −, flèche sur la droite graduée, case de réponse avec touche ± ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres sont manipulés en MILLIÈMES ENTIERS, comme dans MJ.Dec (−2,5 → −2500).
   Source : la leçon de David « [cours]Additionner et soustraire les nombres relatifs.tex », sa fiche d'exercices et ses
   questions flash (Drive, 5e, chapitre 16). */
(function (MJ) {
  const { rand, pick, shuffle, h } = MJ.U;
  const { ecr, mot } = MJ.Dec;
  const O = '#0d2f36', BLEU = '#1666b8', ROUGE = '#c8322b';

  /* ================= Écriture ================= */
  const plus = m => (m > 0 ? '+' : '') + ecr(m);                                            // « +3 », « −3 », « 0 »
  const nw = t => `<span class="jt-nb">${t}</span>`;                                        // jamais coupé en fin de ligne
  const par = m => nw(m ? `(${plus(m)})` : '0');                                            // « (+3) »
  const add = (a, b) => `${par(a)} + ${par(b)}`, sou = (a, b) => `${par(a)} − ${par(b)}`;
  const signe = m => (m < 0 ? '−' : '+');
  const v = l => `<i class="m-var">${l}</i>`;                                               // lettre en italique (x ≠ ×)
  const somme = L => L.reduce((s, x) => s + x, 0);
  /* Termes [3000, −5000, 2000] → « 3 − 5 + 2 » (texte simple, espaces insécables après chaque signe) */
  const simple = L => L.map((m, i) => (i ? ` ${signe(m)}\u00a0${ecr(Math.abs(m))}` : ecr(m))).join('');
  /* La même somme avec des parenthèses : ops[i] = '−' pour un terme soustrait */
  const longue = (L, ops) => L.map((m, i) => (i ? ` ${ops[i]} ${par(ops[i] === '−' ? -m : m)}` : par(m))).join('');
  const termes = L => ({ pos: L.filter(m => m > 0), neg: L.filter(m => m < 0) });

  /* ================= Explications ================= */
  function pourquoiAdd(a, b) {
    const s = a + b, A = Math.abs(a), B = Math.abs(b);
    if (!a || !b) return `Ajouter 0 ne change rien : ${ecr(s)}.`;
    if (!s) return `${ecr(a)} et ${ecr(b)} sont opposés : leur somme est 0.`;
    if (a * b > 0) return `Même signe : on garde ${signe(a)} et on additionne ${ecr(A)} + ${ecr(B)} = ${ecr(A + B)}. Résultat : ${plus(s)}.`;
    return `Signes contraires : ${ecr(Math.max(A, B))} &gt; ${ecr(Math.min(A, B))}, donc le signe est ${signe(s)} ; ${ecr(Math.max(A, B))} − ${ecr(Math.min(A, B))} = ${ecr(Math.abs(s))}. Résultat : ${plus(s)}.`;
  }
  const pourquoiSou = (a, b) => `On ajoute l’opposé : ${sou(a, b)} = ${add(a, -b)} = ${plus(a - b)}.`;
  function pourquoiSomme(L) {
    const { pos, neg } = termes(L), P = somme(pos), N = -somme(neg);
    if (!pos.length || !neg.length) return `${simple(L)} = ${ecr(somme(L))}.`;
    return `Positifs : ${pos.map(m => ecr(m)).join(' + ')}${pos.length > 1 ? ` = ${ecr(P)}` : ''}. Négatifs : ${neg.map(m => ecr(-m)).join(' + ')}${neg.length > 1 ? ` = ${ecr(N)}` : ''}. ${ecr(P)} − ${ecr(N)} = ${ecr(P - N)}.`;
  }
  const pourquoiDist = (a, b) => { const g = Math.max(a, b), p = Math.min(a, b); return `Le plus grand moins le plus petit : ${ecr(g)} − ${p < 0 ? `(${ecr(p)})` : ecr(p)} = ${p < 0 ? `${ecr(g)} + ${ecr(-p)} = ` : ''}${ecr(g - p)}.`; };

  /* ================= Lecture des réponses tapées ================= */
  const tirets = s => String(s == null ? '' : s).replace(/[—–−]/g, '-');
  const valeur = s => MJ.Dec.valeur(tirets(s).trim().replace(/^\((.*)\)$/, '$1').trim().replace(/^moins\s*/i, '-').replace(/^(plus\s*|\+\s*)/i, '').replace(/^-\s+/, '-').replace(/°\s*c?$/i, '').replace(/\s*(ans?|degr[ée]s?)$/i, ''));
  /* Trou « nombre relatif » : toute écriture du bon nombre ; une erreur de signe a son propre message */
  const nb = (m, msgs = {}) => ({
    rep: ecr(m),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre, avec son signe s’il est négatif.' };
      if (x === m) return { ok: true };
      const k = Object.keys(msgs).find(c => Number(c) === x);
      return { ok: false, msg: k ? msgs[k] : x === -m ? 'Attention au signe !' : '' };
    }
  });
  /* Trou « signe » */
  const sgn = m => ({
    rep: signe(m),
    check: s => { const t = tirets(s).trim().toLowerCase(), x = /^(-|moins|n[ée]gatif)$/.test(t) ? '−' : /^(\+|plus|positif)$/.test(t) ? '+' : null; return x === signe(m) ? { ok: true } : { ok: false, msg: x ? '' : 'Réponds avec + ou −.' }; }
  });
  /* Somme tapée : « 3 - 5 + 2 » → { termes: [3000, −5000, 2000], parentheses } ; null si ce n'est pas une somme */
  function lireSomme(s) {
    let t = tirets(s).replace(/\s+/g, '').replace(/\./g, ',');
    const parentheses = /[()]/.test(t);
    t = t.replace(/\(([+-]?\d+(?:,\d+)?)\)/g, '$1');
    if (!/^([+-]{0,2}\d+(,\d+)?)([+-]{1,2}\d+(,\d+)?)*$/.test(t)) return null;
    return { parentheses, double: /[+-]{2}/.test(t), termes: t.match(/[+-]{0,2}\d+(,\d+)?/g).map(x => MJ.Dec.valeur(x.replace(/[+-]/g, '')) * ((x.match(/-/g) || []).length % 2 ? -1 : 1)) };
  }
  /* Trou « écris sans parenthèses » : les mêmes termes, dans n'importe quel ordre */
  const ecriture = L => ({
    rep: simple(L).replace(/\u00a0/g, ' '),
    check: s => {
      const r = lireSomme(s);
      if (!r) return { ok: false, msg: 'Écris une somme, par exemple 3 − 5 + 2.' };
      if (r.parentheses || r.double) return { ok: false, msg: 'Il ne doit rester ni parenthèses, ni deux signes qui se suivent.' };
      const tri = T => T.slice().sort((x, y) => x - y).join();
      if (tri(r.termes) === tri(L)) return { ok: true };
      return { ok: false, msg: r.termes.length !== L.length ? 'Recopie tous les termes, sans calculer.' : 'Vérifie les signes : soustraire un nombre, c’est ajouter son opposé.' };
    }
  });

  /* ================= Dessins ================= */
  /* Un jeton + (bleu) ou − (rouge) : le signe est écrit, la couleur ne suffit jamais */
  const jeton = (s, x, y, r = 14, cl = '') => `<g class="jt-jeton ${cl}"><circle cx="${x}" cy="${y}" r="${r}" fill="${s > 0 ? BLEU : ROUGE}" stroke="${O}" stroke-width="${r / 6}"/><circle cx="${x}" cy="${y}" r="${r * .74}" fill="none" stroke="#fff" stroke-width="${r / 11}" stroke-dasharray="${r / 3.4} ${r / 4.4}" opacity=".7"/><path d="M${x - r * .42} ${y}h${r * .84}${s > 0 ? `M${x} ${y - r * .42}v${r * .84}` : ''}" stroke="#fff" stroke-width="${r / 4}" stroke-linecap="round"/></g>`;
  /* Rangées de jetons pour a + b (entiers) ; barre = true raye les paires qui s'annulent */
  function rangees(a, b, { barre = false, r = 14, classe = '' } = {}) {
    const n = Math.max(Math.abs(a), Math.abs(b), 1), pas = r * 2.4, W = n * pas + 8, H = 2 * pas + 8, paires = a * b < 0 ? Math.min(Math.abs(a), Math.abs(b)) : 0;
    let s = `<svg class="jt-rangees ${classe}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${Math.abs(a)} jetons ${a < 0 ? 'moins' : 'plus'} et ${Math.abs(b)} jetons ${b < 0 ? 'moins' : 'plus'}">`;
    [a, b].forEach((k, j) => { for (let i = 0; i < Math.abs(k); i++) s += jeton(k, 4 + pas * (i + .5), 4 + pas * (j + .5), r, i < paires ? 'jt-paire' : 'jt-reste'); });
    if (barre) for (let i = 0; i < paires; i++) s += `<path d="M${4 + pas * (i + .5) - r} ${H - 4}L${4 + pas * (i + .5) + r} 4" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`;
    return s + '</svg>';
  }
  /* Droite graduée avec des flèches successives : fleches([−4, 10]) part de −4 et avance de 10 (en unités) */
  function fleches(depart, pas, { lo, hi, classe = '', largeur = 520 } = {}) {
    const pts = [depart]; pas.forEach(p => pts.push(pts[pts.length - 1] + p));
    lo = lo == null ? Math.min(0, ...pts) - 1 : lo; hi = hi == null ? Math.max(0, ...pts) + 1 : hi;
    const W = largeur, y = 78, X = x => 24 + (x - lo) / (hi - lo) * (W - 48), serre = (hi - lo) > 16;
    let s = `<svg class="jt-fleches ${classe}" viewBox="0 0 ${W} 116" role="img" aria-label="Droite graduée : on part de ${ecr(depart * 1000)}${pas.map(p => `, on ${p < 0 ? 'recule' : 'avance'} de ${ecr(Math.abs(p) * 1000)}`).join('')}"><path d="M8 ${y}H${W - 6}" stroke="${O}" stroke-width="3"/><path d="M${W - 4} ${y}l-11 -6v12z" fill="${O}"/>`;
    for (let i = lo; i <= hi; i++) { const g = i === 0 || pts.includes(i); s += `<path d="M${X(i)} ${y - (g ? 9 : 5)}v${g ? 18 : 10}" stroke="${O}" stroke-width="${g ? 3 : 2}"/>`; if (g || (!serre && i % 5 === 0)) s += `<text class="jt-num" x="${X(i)}" y="${y + 30}" text-anchor="middle">${ecr(i * 1000)}</text>`; }
    pas.forEach((p, k) => {
      const a = X(pts[k]), b = X(pts[k + 1]), c = p < 0 ? ROUGE : BLEU, ht = Math.min(46, 16 + Math.abs(b - a) * .22), sens = p < 0 ? 1 : -1;
      s += `<path d="M${a} ${y - 12}Q${(a + b) / 2} ${y - 12 - 2 * ht + 14} ${b} ${y - 14}" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M${b} ${y - 10}l${sens * 11} -5l${-sens * 3} -9z" fill="${c}"/><text class="jt-num" x="${(a + b) / 2}" y="${y - ht - 8}" text-anchor="middle" style="fill:${c}">${plus(p * 1000)}</text>`;
    });
    return s + '</svg>';
  }

  /* Case de réponse avec une touche ± : le clavier numérique d'un téléphone n'a pas toujours le signe − */
  function champ(label, valider, size = 5) {
    const c = h('input', { class: 'q-trou', size, inputmode: 'decimal', autocomplete: 'off', 'aria-label': label });
    c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
    const b = h('button', { class: 'jt-signe', type: 'button', 'aria-label': `Changer le signe (${label})`, onclick: () => {
      if (c.readOnly) return;
      c.value = /^\s*[-−–]/.test(c.value) ? c.value.replace(/^\s*[-−–]\s*/, '') : '−' + c.value.replace(/^\s*\+\s*/, '');
      c.focus({ preventScroll: true });
    } }, '±');
    return { c, el: h('span', { class: 'jt-champ' }, b, c) };
  }

  MJ.Som = { ecr, plus, par, nw, add, sou, signe, v, somme, simple, longue, termes, pourquoiAdd, pourquoiSou, pourquoiSomme, pourquoiDist, valeur, nb, sgn, lireSomme, ecriture, mot, jeton, rangees, fleches, champ };

  /* ================= Données du chapitre ================= */
  const C = {};
  C.touches = [{ texte: '−', ajoute: '−' }, { texte: '+', ajoute: '+' }];   // sous les exercices à taper
  const K = 1000, nz = (a, z) => { let x; do { x = rand(a, z); } while (!x); return x; };   // entier non nul

  /* ---------- Glisser-déposer : le résultat est-il négatif, nul ou positif ? ---------- */
  C.triCategories = [
    { id: 'neg', label: 'négatif', hint: 'le résultat est plus petit que 0' },
    { id: 'nul', label: 'nul', hint: 'le résultat est 0' },
    { id: 'pos', label: 'positif', hint: 'le résultat est plus grand que 0' }
  ];
  C.triItems = function (count = 12) {
    const items = [], vus = new Set();
    const pousse = (cat, html, why, val) => { if (vus.has(html) || Math.sign(val) !== { neg: -1, nul: 0, pos: 1 }[cat]) return false; vus.add(html); items.push({ cat, val, html: `<span class="jt-carte">${html}</span>`, why }); return true; };
    const s = { neg: -1, pos: 1 };
    ['neg', 'pos'].forEach(cat => {
      const g = s[cat], a = rand(2, 9), b = rand(2, 9), d = rand(2, 7), e = rand(2, 9), f = rand(1, 9);
      pousse(cat, add(g * a * K, g * b * K), pourquoiAdd(g * a * K, g * b * K), g * (a + b));
      pousse(cat, ...(x => [add(...x), pourquoiAdd(...x), x[0] + x[1]])(shuffle([g * (d + e) * K, -g * d * K])));
      const x = g * f * K, y = -g * e * K; pousse(cat, sou(x, y), pourquoiSou(x, y), x - y);
      let L; do { L = shuffle([nz(-12, 12), nz(-9, 9), nz(-9, 9)]).map(t => t * K); } while (Math.sign(somme(L)) !== g || new Set(L.map(Math.abs)).size < 3 || L.every(t => t > 0));
      pousse(cat, nw(simple(L)), pourquoiSomme(L), somme(L));
    });
    const [a, b, c] = shuffle([2, 3, 4, 5, 6, 7, 8, 9]), x = c + rand(1, 5);
    pousse('nul', add(-a * K, a * K), pourquoiAdd(-a * K, a * K), 0);
    pousse('nul', sou(-b * K, -b * K), `Un nombre moins lui-même donne 0 : ${add(-b * K, b * K)} = 0.`, 0);
    pousse('nul', nw(simple([x * K, -c * K, -(x - c) * K])), pourquoiSomme([x * K, -c * K, -(x - c) * K]), 0);
    pousse('nul', add(a * K + 500, -a * K - 500), pourquoiAdd(a * K + 500, -a * K - 500), 0);
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tous les jetons sont rangés !', parfait: 'Aucune erreur : Cubo te donne un bonus !', reste: 'Tickets', unite: 'ticket',
    consigne: 'Le résultat est-il négatif, nul ou positif ? Glisse chaque calcul dans la bonne borne.', choisir: 'Choisis maintenant une borne.', rate: 'Pas cette borne !', nomCible: 'Borne'
  };

  /* ---------- Dominos : un même nombre, des calculs différents ---------- */
  function ecrituresDom(n) {
    const m = n * K, t = (s, petit) => ({ html: `<span class="jt-dom${petit ? ' jt-petit' : ''}">${s}</span>` });
    const autre = (...non) => { let x; do { x = nz(-9, 9); } while (non.includes(x)); return x; };
    const a = autre(n), b = autre(-n), L = [t(add(a * K, m - a * K), true), t(sou((n - b) * K, -b * K), true)];
    const c = rand(Math.max(1, n + 1), 10), d = nz(-6, 6), e = n - c - d; if (e && Math.abs(e) <= 10) L.push(t([c * K, d * K, e * K].map((x, i) => (i ? `${signe(x)}\u00a0${ecr(Math.abs(x))}` : ecr(x))).join(' '), true));
    if (Math.abs(n) <= 4) { const k = rand(1, 5 - Math.abs(n) + 0) || 1, g = n < 0 ? -1 : 1; L.push(t(rangees(g * (Math.abs(n) + k), -g * k, { r: 14 }))); }
    if (n > 1) { const g = rand(1, n - 1); L.push(t(`distance entre ${ecr(-g * K)} et ${ecr((n - g) * K)}`, true)); }
    return [t(plus(m)), ...shuffle(L)];   // d'abord le résultat, puis les calculs
  }
  C.dominos = function (nbD = 8, intrus = 2) {
    const L = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, Math.ceil((nbD + 2 + intrus) / 2));   // toujours un nombre et son opposé
    const vals = shuffle(L.flatMap(x => [x, -x])).slice(0, nbD + 2 + intrus), chaine = vals.slice(0, nbD + 2), autres = vals.slice(nbD + 2);
    const W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nbD; i++) dominos.push({ g: W[i][0], d: W[i + 1][1], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const c = pick(chaine.slice(2)); return { g: ecrituresDom(k)[0], d: ecrituresDom(c)[1], vg: k, vd: c, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nbD };
  };
  C.dominosTextes = {
    consigne: 'Fais le calcul au bout de la chaîne, puis accroche le domino qui porte le résultat à gauche. Un jeton + et un jeton − s’annulent.',
    faux: 'Ce n’est pas le résultat du calcul. Refais-le et vérifie les signes.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="jt-bul">${t}</span>`, petit = t => `<br><small>${t}</small>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const leurres = (r, a, c) => [ecr(-r), ecr(a - c), ecr(c - a), ecr(r + K), ecr(r - K)].filter(x => x !== ecr(r));
  const QB = [
    () => { const g = pick([-1, -1, 1]), x = g * rand(2, 12) * K, y = g * rand(2, 9) * K; return { q: add(x, y), why: pourquoiAdd(x, y), choices: choix(ecr(x + y), leurres(x + y, x, y)) }; },
    () => { let x, y; do { x = nz(-12, 12) * K; y = nz(-12, 12) * K; } while (x * y > 0 || x + y === 0); return { q: add(x, y), why: pourquoiAdd(x, y), choices: choix(ecr(x + y), leurres(x + y, x, y)) }; },
    () => { const x = nz(-15, 15) * K; return { q: add(x, -x), why: pourquoiAdd(x, -x), choices: choix('0', [ecr(2 * x), ecr(-2 * x), ecr(x)]) }; },
    () => { let x, y; do { x = nz(-9, 9) * K; y = nz(-9, 9) * K; } while (x === y); return { q: sou(x, y), why: pourquoiSou(x, y), choices: choix(ecr(x - y), leurres(x - y, x, -y)) }; },
    () => { const x = nz(-9, 9) * K, y = nz(-9, 9) * K; return { q: `${sou(x, y)}<br>= ${par(x)} + ?`, why: `Soustraire ${plus(y)}, c’est ajouter ${plus(-y)}.`, choices: choix(plus(-y), [plus(y), plus(-x), '0', plus(-y + (y < 0 ? K : -K))]) }; },
    () => { const L = [rand(1, 9), nz(-9, 9), nz(-9, 9)].map(x => x * K), r = somme(L); return { q: simple(L), why: pourquoiSomme(L), choices: choix(ecr(r), [ecr(-r), ecr(r + K), ecr(r - K), ecr(L[0] - L[1] + L[2]), ecr(r + 2 * K)]) }; },
    () => { const L = [-rand(1, 9), -rand(1, 9), rand(2, 15)].map(x => x * K), r = somme(L); return { q: simple(L), why: pourquoiSomme(L), choices: choix(ecr(r), [ecr(-r), ecr(r + K), ecr(r - K), ecr(-L[0] - L[1] + L[2])]) }; },
    () => { const x = -rand(1, 9) * K, y = rand(1, 9) * K; return { q: `Distance entre<br>${ecr(x)} et ${ecr(y)} ?`, why: pourquoiDist(x, y), choices: choix(ecr(y - x), [ecr(x - y), ecr(Math.abs(y + x)), ecr(y - x + K), ecr(y - x - K)]) }; },
    () => { const p = rand(2, 9), g = p + rand(2, 9), x = -g * K, y = -p * K; return { q: `Distance entre<br>${ecr(x)} et ${ecr(y)} ?`, why: pourquoiDist(x, y), choices: choix(ecr(y - x), [ecr(x - y), ecr(-x - y), ecr(y - x + K), ecr(x + y)]) }; },
    () => { const t = rand(2, 9), d = t + nz(-1, 8) + 1, r = (d - t) * K; return { q: `<small>Il fait ${ecr(-t * K)} °C. La température monte de ${d} degrés.</small>`, why: `${add(-t * K, d * K)} = ${plus(r)}.`, choices: choix(`${ecr(r)} °C`, [`${ecr(-r)} °C`, `${t + d} °C`, `${ecr(-(t + d) * K)} °C`, `${ecr(r + K)} °C`]) }; },
    () => { const x = rand(1, 9) * 5, y = rand(1, 9) * 5; return { q: `<small>Score : ${ecr(-x * K)}. Tu perds encore ${y} points.</small>`, why: pourquoiAdd(-x * K, -y * K), choices: choix(ecr(-(x + y) * K), [ecr((x + y) * K), ecr((y - x) * K || K), ecr((x - y) * K || -K), '0']) }; },
    () => { const x = nz(-9, 9) * K; let r; do { r = nz(-12, 12) * K; } while (r === x); return { q: `${par(x)} + ? = ${plus(r)}`, why: `${plus(r)} − ${par(x)} = ${plus(r - x)}, et ${add(x, r - x)} = ${plus(r)}.`, choices: choix(plus(r - x), [plus(x - r), plus(r + x), plus(r - x + K), plus(r - x - K)]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les bulles pixels', intro: 'La borne s’emballe et crache des bulles ! Un calcul s’affiche en haut : vise avec le joystick la bulle qui porte le bon résultat.',
    feu: '🕹️ Insérer un jeton', perdu: 'Game over !', fini: 'Fin de la partie !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch16'] = C;
})(window.MJ);
