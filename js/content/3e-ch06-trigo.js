/* Contenu du chapitre 6 de 3e « Trigonométrie » (univers « La station des Trois Pentes »).
   Ce fichier contient :
   - MJ.Trigo : écriture (nombres, noms de points en italique, angle avec son chapeau, segment, rapport),
     valeurs de cos, sin et tan arrondies au centième, triangle rectangle en SVG (`MJ.Trigo.fig`, côtés cliquables),
     lecture des réponses tapées (côté [AB] = AB = BA, rapport AB/BC, mots, nombres avec ° ou unité) ;
   - le jeu de tri (cos, sin ou tan ?), les dominos (une même valeur : figure, fraction, décimal, cos 60°…)
     et les questions du jeu de bulles.
   Les calculs restent faisables de tête : côtés de 10, 20, 100…, valeurs données au centième (sin 37° ≈ 0,6),
   triangles 3-4-5, 6-8-10, 5-12-13.
   Source : la leçon de David « [cours]Trigonometrie.tex » et ses questions flash (Drive, Mes cours de collège, 3e, chapitre 6). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, frac, normTexte } = MJ.U;

  /* ================= Écriture ================= */
  const arr = (x, n = 6) => Math.round(x * 10 ** n) / 10 ** n;
  const fmt = x => {
    const r = arr(x), neg = r < 0;
    let [e, d] = String(Math.abs(r)).split('.');
    e = e.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
    return (neg ? '−' : '') + e + (d ? ',' + d : '');
  };
  /* Noms de points en italique (police des formules) */
  const v = t => `<span class="tr-v">${t}</span>`;
  /* Angle avec son chapeau : ang('ABC') */
  const ang = t => `<span class="tr-ang">${t}</span>`;
  const seg = t => `[${v(t)}]`;
  const rap = (a, b) => frac(v(a), v(b));
  const deg = x => `${fmt(x)}°`;

  /* Valeurs arrondies au centième (on les « donne » dans les énoncés) */
  const RAD = Math.PI / 180;
  const vrai = (f, a) => Math[f](a * RAD);
  const val = (f, a) => {
    if (f === 'cos' && a === 60 || f === 'sin' && a === 30) return 0.5;
    if (f === 'tan' && a === 45) return 1;
    return arr(vrai(f, a), 2);
  };
  const arc = (f, x) => Math[{ cos: 'acos', sin: 'asin', tan: 'atan' }[f]](x) / RAD;
  const NOMF = { cos: 'cosinus', sin: 'sinus', tan: 'tangente' };
  /* Les rapports du cours */
  const FORM = {
    cos: ['côté adjacent', 'hypoténuse'],
    sin: ['côté opposé', 'hypoténuse'],
    tan: ['côté opposé', 'côté adjacent']
  };

  /* Un triangle rectangle au hasard : D est le sommet de l'angle droit, E et F les sommets des angles aigus. */
  const NOMS = [['A', 'B', 'C'], ['E', 'F', 'G'], ['R', 'S', 'T'], ['K', 'L', 'M'], ['I', 'J', 'K'], ['M', 'N', 'P'], ['D', 'E', 'F'], ['U', 'V', 'W'], ['H', 'I', 'J'], ['P', 'Q', 'R']];
  function triangle() {
    const [D, E, F] = shuffle(pick(NOMS));
    return {
      D, E, F,
      /* l'angle aigu en E ou en F : son nom, ses côtés */
      angle(X) {
        const Y = X === E ? F : E;
        return { nom: D + X + Y, sommet: X, hyp: E + F, adj: D + X, opp: D + Y, cle: X === E ? { adj: 'e', opp: 'f' } : { adj: 'f', opp: 'e' } };
      }
    };
  }

  /* ================= Lecture des réponses tapées ================= */
  const lettres = s => String(s || '').toUpperCase().replace(/[\s[\]()]/g, '');
  /* [AB] = AB = BA = [BA] */
  const memeCote = (s, t) => { const a = lettres(s), b = lettres(t); return a.length === 2 && b.length === 2 && [...a].sort().join('') === [...b].sort().join(''); };
  /* lireN(« 30° ») → 30 ; lireN(« 6,5 cm ») → 6.5 ; lireN(« 3/5 ») → 0.6 ; null si illisible */
  function lireN(s) {
    const t = String(s == null ? '' : s).toLowerCase().replace(/[\s\u00a0\u202f]+/g, '')
      .replace(/(°|degres?|degrés?|deg)$/, '').replace(/(km|dm|cm|mm|m)$/, '').replace(/°$/, '');
    if (!t) return null;
    const n = lireNombre(t);
    return n ? n.n / n.d : null;
  }
  const egal = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol + 1e-9 * Math.max(1, Math.abs(b));
  const msgDe = (msgs, x) => { const k = Object.keys(msgs).find(k => egal(x, Number(k), 1e-6)); return k ? msgs[k] : ''; };

  /* Trou « nombre » : toute écriture du bon nombre (6,5 ; 6.5 ; 13/2 ; 6,5 cm ; 30°).
     o.alt : autres valeurs acceptées (valeur calculée avec la calculatrice), o.tol : tolérance (arrondi). */
  const nb = (x, msgs = {}, o = {}) => ({
    rep: o.rep || fmt(x) + (o.u || ''),
    check: s => {
      const r = lireN(s);
      if (r == null) return { ok: false, msg: 'Écris un nombre.' };
      if (egal(r, x, o.tol || 0) || (o.alt || []).some(a => egal(r, a, o.tol || 0))) return { ok: true };
      return { ok: false, msg: msgDe(msgs, r) };
    }
  });
  /* Trou « côté » : [AB], AB, BA… */
  const cote = (bon, msgs = {}) => ({
    rep: `[${bon}]`,
    check: s => {
      if (lettres(s).length !== 2 || /[^A-Z]/.test(lettres(s))) return { ok: false, msg: 'Écris le nom d’un côté avec ses deux lettres, par exemple [AB].' };
      if (memeCote(s, bon)) return { ok: true };
      const k = Object.keys(msgs).find(m => memeCote(s, m));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Trou « mot » : sans majuscules, accents ni article */
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|en|a|au|aux|cote|side) /, '').replace(/^cote /, '');
  const mot = (oks, msgs = {}) => ({
    rep: oks[0],
    check: s => {
      const t = sansArticle(s);
      if (oks.some(m => sansArticle(m) === t)) return { ok: true };
      const k = Object.keys(msgs).find(m => sansArticle(m) === t);
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  const MOTS = {
    cos: ['cosinus', 'cos', 'le cosinus'], sin: ['sinus', 'sin', 'le sinus'], tan: ['tangente', 'tan', 'la tangente'],
    hyp: ['hypoténuse', 'hypotenuse', 'l’hypoténuse'], adj: ['adjacent', 'côté adjacent', 'cote adjacent'], opp: ['opposé', 'oppose', 'côté opposé', 'cote oppose']
  };
  const VRAI = ['vrai', 'oui'], FAUX = ['faux', 'non'];
  const vraiFaux = (b, msg = '') => mot(b ? VRAI : FAUX, Object.fromEntries((b ? FAUX : VRAI).map(m => [m, msg])));

  /* ================= Figure : un triangle rectangle =================
     fig({ t: triangle(), a, b (longueurs [DE] et [DF], pour la forme), rot (degrés), flip,
           angle: sommet marqué (E ou F), angleTxt: '35°' | '?' | '', angleLoin: distance du texte au sommet (52 par défaut, plus pour un petit angle),
           cotes: { e: texte sur [DE], f: texte sur [DF], h: texte sur [EF] },
           couleurs: { e: '#c00', … }, clic: true (côtés cliquables, data-cote = e | f | h), fs, classe }) */
  const INK = '#1d3557', ARC = '#e63946';
  function fig(o) {
    const t = o.t, fs = o.fs || 17;
    let a = o.a || 4, b = o.b || 3;
    const r = Math.max(.45, Math.min(2.2, b / a));
    const S = 150, A = r >= 1 ? S / r : S, B = r >= 1 ? S : S * r;
    const rot = (o.rot == null ? 0 : o.rot) * RAD, sx = o.flip ? -1 : 1;
    const tr = ([x, y]) => [x * sx * Math.cos(rot) - y * Math.sin(rot), x * sx * Math.sin(rot) + y * Math.cos(rot)];
    const P = { D: tr([0, 0]), E: tr([A, 0]), F: tr([0, -B]) };
    const G = [(P.D[0] + P.E[0] + P.F[0]) / 3, (P.D[1] + P.E[1] + P.F[1]) / 3];
    const unit = (p, q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; };
    const xs = Object.values(P).map(p => p[0]), ys = Object.values(P).map(p => p[1]);
    const pad = o.pad || 46;
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, W = Math.max(...xs) - Math.min(...xs) + 2 * pad, H = Math.max(...ys) - Math.min(...ys) + 2 * pad;
    let s = `<path d="M${P.D.join(' ')} L${P.E.join(' ')} L${P.F.join(' ')} Z" fill="${o.fill || '#eaf6ff'}" stroke="none"/>`;
    // côtés
    const SEG = { e: ['D', 'E'], f: ['D', 'F'], h: ['E', 'F'] };
    Object.entries(SEG).forEach(([k, [p, q]]) => {
      const c = (o.couleurs && o.couleurs[k]) || INK, w = o.couleurs && o.couleurs[k] ? 5 : 3.5;
      const l = `x1="${P[p][0]}" y1="${P[p][1]}" x2="${P[q][0]}" y2="${P[q][1]}"`;
      s += o.clic
        ? `<g class="tr-cote" data-cote="${k}"><line ${l} stroke="transparent" stroke-width="30" stroke-linecap="round"/><line class="tr-seg" ${l} stroke="${c}" stroke-width="${w}" stroke-linecap="round"/></g>`
        : `<line ${l} stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    });
    // angle droit en D
    const uE = unit(P.D, P.E), uF = unit(P.D, P.F), q = 14;
    s += `<path d="M${P.D[0] + uE[0] * q} ${P.D[1] + uE[1] * q} L${P.D[0] + (uE[0] + uF[0]) * q} ${P.D[1] + (uE[1] + uF[1]) * q} L${P.D[0] + uF[0] * q} ${P.D[1] + uF[1] * q}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    // angle aigu marqué
    if (o.angle) {
      const X = o.angle === t.E ? 'E' : 'F', Y = X === 'E' ? 'F' : 'E';
      const u1 = unit(P[X], P.D), u2 = unit(P[X], P[Y]), R = 30;
      const cr = u1[0] * u2[1] - u1[1] * u2[0];
      s += `<path d="M${P[X][0] + u1[0] * R} ${P[X][1] + u1[1] * R} A${R} ${R} 0 0 ${cr > 0 ? 1 : 0} ${P[X][0] + u2[0] * R} ${P[X][1] + u2[1] * R} L${P[X][0]} ${P[X][1]} Z" fill="${ARC}33" stroke="${ARC}" stroke-width="3"/>`;
      if (o.angleTxt) {
        const bx = u1[0] + u2[0], by = u1[1] + u2[1], L = Math.hypot(bx, by) || 1;
        s += `<text x="${P[X][0] + bx / L * (o.angleLoin || 52)}" y="${P[X][1] + by / L * (o.angleLoin || 52) + fs * .35}" text-anchor="middle" class="tr-lab" font-size="${fs}" fill="${ARC}">${o.angleTxt}</text>`;
      }
    }
    // noms des sommets
    if (t && !o.sansNoms) ['D', 'E', 'F'].forEach(k => {
      const u = unit(G, P[k]);
      s += `<text x="${P[k][0] + u[0] * 17}" y="${P[k][1] + u[1] * 17 + fs * .35}" text-anchor="middle" class="tr-pt" font-size="${fs * 1.1}">${t[k]}</text>`;
    });
    // textes sur les côtés
    Object.entries(SEG).forEach(([k, [p, qq]]) => {
      const txt = o.cotes && o.cotes[k];
      if (!txt) return;
      const mx = (P[p][0] + P[qq][0]) / 2, my = (P[p][1] + P[qq][1]) / 2;
      const d = unit(P[p], P[qq]);
      let nx = -d[1], ny = d[0];
      if (nx * (mx - G[0]) + ny * (my - G[1]) < 0) { nx = -nx; ny = -ny; }
      const anc = Math.abs(nx) > .7 ? (nx > 0 ? 'start' : 'end') : 'middle';
      const c = (o.couleurs && o.couleurs[k]) || INK;
      s += `<text x="${mx + nx * 10}" y="${my + ny * (anc === 'middle' ? 10 + (ny > 0 ? fs * .75 : 0) : 10) + (anc === 'middle' ? (ny > 0 ? 0 : -2) : fs * .35)}" text-anchor="${anc}" class="tr-lab" font-size="${fs}" fill="${c}">${txt}</text>`;
    });
    const aria = String(o.aria || (t ? `Triangle ${t.D}${t.E}${t.F} rectangle en ${t.D}` : 'Triangle rectangle'));
    return `<svg class="tr-fig ${o.classe || ''}" viewBox="${x0} ${y0} ${W} ${H}" role="img" aria-label="${aria}">${s}</svg>`;
  }
  /* Forme et position au hasard */
  const pose = () => ({ rot: pick([0, 0, 90, 180, 270, 20, -20, 200, 160]), flip: Math.random() < .5 });

  MJ.Trigo = { arr, fmt, v, ang, seg, rap, deg, val, vrai, arc, NOMF, FORM, triangle, lireN, egal, nb, cote, mot, MOTS, vraiFaux, memeCote, fig, pose };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="tr-bul">${t}</span>`;
  /* Triplets de Pythagore : [côté 1, côté 2, hypoténuse] */
  const PYTHA = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]];

  /* ---------- Glisser-déposer : quelle formule relie le côté connu et le côté cherché ? ---------- */
  C.triCategories = [
    { id: 'cos', label: 'cosinus', hint: 'adjacent et hypoténuse' },
    { id: 'sin', label: 'sinus', hint: 'opposé et hypoténuse' },
    { id: 'tan', label: 'tangente', hint: 'opposé et adjacent' }
  ];
  const ROLES = { cos: ['adj', 'hyp'], sin: ['opp', 'hyp'], tan: ['opp', 'adj'] };
  const cap = t => t[0].toUpperCase() + t.slice(1);
  const NOM_ROLE = { adj: 'le côté adjacent', opp: 'le côté opposé', hyp: 'l’hypoténuse' };
  function itemTri(f) {
    if (Math.random() < .3) {   // phrase
      const [r1, r2] = shuffle(ROLES[f]);
      return { cat: f, html: `<span class="tr-tri-txt">On connaît ${NOM_ROLE[r1]}, on cherche ${NOM_ROLE[r2]}.</span>`, why: `${cap(NOM_ROLE[r1])} et ${NOM_ROLE[r2]} : c’est le ${NOMF[f]}.` };
    }
    const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X);
    const [connu, cherche] = shuffle(ROLES[f]);
    const cle = r => (r === 'hyp' ? 'h' : A.cle[r]);
    const cotes = { [cle(connu)]: String(rand(3, 12)), [cle(cherche)]: '?' };
    const html = fig({ t, ...pose(), a: rand(3, 6), b: rand(2, 6), angle: X, angleTxt: `${pick([25, 30, 35, 40, 50, 55, 60])}°`, cotes, couleurs: { [cle(cherche)]: '#e63946' }, fs: 22, classe: 'tr-fig-tri' });
    return { cat: f, html, why: `Pour l’angle ${ang(A.nom)}, on connaît ${NOM_ROLE[connu]} et on cherche ${NOM_ROLE[cherche]} : c’est le ${NOMF[f]}.` };
  }
  C.triItems = function (count = 12) {
    const items = [];
    ['cos', 'sin', 'tan'].forEach(f => { for (let i = 0; i < 4; i++) items.push(itemTri(f)); });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Remontées bien choisies !', parfait: 'Aucune erreur : CAH, SOH, TOA n’a plus de secret pour toi !', reste: 'Skieurs', unite: 'skieur',
    consigne: 'Le côté connu est écrit, le côté cherché porte un « ? » en rouge : glisse chaque figure vers la remontée de la bonne formule.', choisir: 'Choisis maintenant une remontée.', rate: 'Pas cette remontée !', nomCible: 'Remontée'
  };

  /* ---------- Dominos : une même valeur, plusieurs écritures ---------- */
  /* Chaque valeur : fraction, écriture décimale, valeurs remarquables, et des figures (fonction, côtés) */
  const VALS = [
    { v: 0.5, fr: [1, 2], spe: ['cos 60°', 'sin 30°'], figs: [['cos', 4, 8], ['sin', 5, 10], ['tan', 3, 6], ['sin', 1, 2]] },
    { v: 0.6, fr: [3, 5], figs: [['sin', 3, 5], ['cos', 6, 10], ['tan', 3, 5]] },
    { v: 0.8, fr: [4, 5], figs: [['cos', 4, 5], ['sin', 8, 10], ['tan', 4, 5]] },
    { v: 0.75, fr: [3, 4], figs: [['tan', 3, 4], ['tan', 6, 8], ['cos', 3, 4]] },
    { v: 1, fr: [5, 5], spe: ['tan 45°'], figs: [['tan', 5, 5], ['tan', 7, 7]] },
    { v: 0.4, fr: [2, 5], figs: [['sin', 2, 5], ['cos', 4, 10], ['tan', 2, 5]] },
    { v: 0.25, fr: [1, 4], figs: [['tan', 1, 4], ['sin', 2, 8], ['cos', 3, 12]] },
    { v: 2, fr: [6, 3], figs: [['tan', 6, 3], ['tan', 8, 4]] },
    { v: 0.3, fr: [3, 10], figs: [['sin', 3, 10], ['cos', 3, 10], ['tan', 3, 10]] },
    { v: 0.9, fr: [9, 10], figs: [['cos', 9, 10], ['sin', 9, 10]] },
    { v: 0.2, fr: [1, 5], figs: [['sin', 1, 5], ['tan', 2, 10], ['cos', 2, 10]] },
    { v: 1.5, fr: [3, 2], figs: [['tan', 3, 2], ['tan', 6, 4]] }
  ];
  /* Figure : f(angle) = n / d, les deux côtés concernés sont cotés */
  function figVal(f, n, d) {
    const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X);
    const [r1, r2] = ROLES[f], cle = r => (r === 'hyp' ? 'h' : A.cle[r]);
    const cotes = { [cle(r1)]: String(n), [cle(r2)]: String(d) };
    // forme : les côtés de l'angle droit [DE] (a) et [DF] (b)
    let a, bb;
    const autre = (h, c) => Math.sqrt(Math.max(h * h - c * c, .2 * h * h));
    if (f === 'tan') { const adj = d, opp = n; [a, bb] = A.cle.adj === 'e' ? [adj, opp] : [opp, adj]; }
    else if (f === 'cos') { const adj = n, opp = autre(d, n); [a, bb] = A.cle.adj === 'e' ? [adj, opp] : [opp, adj]; }
    else { const opp = n, adj = autre(d, n); [a, bb] = A.cle.adj === 'e' ? [adj, opp] : [opp, adj]; }
    return `<div class="tr-dom-fig">${fig({ t, ...pose(), a, b: bb, angle: X, cotes, fs: 30, classe: 'tr-fig-dom', pad: 40 })}<span class="tr-dom-q">${f} ${ang(A.nom)}</span></div>`;
  }
  function ecrituresDom(V) {
    const f = pick(V.figs);
    const w = [
      { html: `<span class="tr-dom">${frac(V.fr[0], V.fr[1])}</span>` },
      { html: `<span class="tr-dom">${fmt(V.v)}</span>` }
    ];
    if (V.spe) w.push({ html: `<span class="tr-dom-txt">${pick(V.spe)}</span>` });
    return [{ html: figVal(...f), pic: true }, ...shuffle(w).slice(0, 2)];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle(VALS).slice(0, nb + 2 + intrus);
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2);
    const W = chaine.map(ecrituresDom);
    const dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][1] : W[i][1 + (i % 2)] || W[i][1], d: W[i + 1][0], vg: chaine[i].v, vd: chaine[i + 1].v });
    const pieges = autres.map(V => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(V)[1], d: ecrituresDom(cible)[0], vg: V.v, vd: cible.v, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche vaut le même nombre que la moitié qui l’attend : la figure donne un cosinus, un sinus ou une tangente à calculer.',
    faux: 'Ces deux moitiés ne valent pas le même nombre : relis CAH, SOH, TOA et refais le quotient.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { const t = triangle(); return { q: `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br><small>son hypoténuse ?</small>`, why: `L’hypoténuse est le côté opposé à l’angle droit : [${t.E}${t.F}].`, choices: choix(b(seg(t.E + t.F)), [b(seg(t.D + t.E)), b(seg(t.D + t.F))]) }; },
    () => { const t = triangle(), A = t.angle(pick([t.E, t.F])); return { q: `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br><small>côté opposé à ${ang(A.nom)} ?</small>`, why: `Le côté opposé ne touche pas le sommet ${A.sommet} : [${A.opp}].`, choices: choix(b(seg(A.opp)), [b(seg(A.adj)), b(seg(A.hyp))]) }; },
    () => { const t = triangle(), A = t.angle(pick([t.E, t.F])); return { q: `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br><small>côté adjacent à ${ang(A.nom)} ?</small>`, why: `Le côté adjacent touche le sommet ${A.sommet} et n’est pas l’hypoténuse : [${A.adj}].`, choices: choix(b(seg(A.adj)), [b(seg(A.opp)), b(seg(A.hyp))]) }; },
    () => { const f = pick(['cos', 'sin', 'tan']), [n, d] = FORM[f]; return { q: `${f} = ?`, why: `${f} = ${n} ÷ ${d} (CAH – SOH – TOA).`, choices: choix(b(frac(n.replace('côté ', ''), d.replace('côté ', ''))), ['cos', 'sin', 'tan'].filter(g => g !== f).map(g => b(frac(FORM[g][0].replace('côté ', ''), FORM[g][1].replace('côté ', '')))).concat([b(frac('hypoténuse', 'adjacent'))])) }; },
    () => { const t = triangle(), A = t.angle(pick([t.E, t.F])), f = pick(['cos', 'sin', 'tan']);
      const r = { cos: [A.adj, A.hyp], sin: [A.opp, A.hyp], tan: [A.opp, A.adj] };
      return { q: `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br><small>${f} ${ang(A.nom)} = ?</small>`, why: `${f} = ${FORM[f][0]} ÷ ${FORM[f][1]} = ${r[f][0]} ÷ ${r[f][1]}.`,
        choices: choix(b(rap(...r[f])), ['cos', 'sin', 'tan'].filter(g => g !== f).map(g => b(rap(...r[g]))).concat([b(rap(r[f][1], r[f][0]))])) }; },
    () => { const [a, c, h] = pick(PYTHA), f = pick(['cos', 'sin', 'tan']); const x = { cos: [a, h], sin: [c, h], tan: [c, a] }[f];
      return { q: `Côtés : adjacent ${a}, opposé ${c},<br>hypoténuse ${h}. <small>${f} = ?</small>`, why: `${f} = ${FORM[f][0]} ÷ ${FORM[f][1]} = ${x[0]}/${x[1]}.`, choices: choix(b(frac(x[0], x[1])), [b(frac(x[1], x[0])), b(frac(a, h)), b(frac(c, h)), b(frac(c, a)), b(frac(a, c))]) }; },
    () => ({ q: 'cos 60° = ?', why: 'cos 60° = 0,5 (à vérifier sur la calculatrice en mode degrés).', choices: choix(b('0,5'), [b('60'), b('1'), b('0,6')]) }),
    () => ({ q: 'sin 30° = ?', why: 'sin 30° = 0,5.', choices: choix(b('0,5'), [b('30'), b('0,3'), b('1')]) }),
    () => ({ q: 'tan 45° = ?', why: 'tan 45° = 1 : les deux côtés de l’angle droit sont égaux.', choices: choix(b('1'), [b('0,5'), b('45'), b('0,45')]) }),
    () => ({ q: 'Un cosinus peut-il valoir 1,2 ?', why: 'Non : le cosinus et le sinus d’un angle aigu sont compris entre 0 et 1.', choices: choix(b('non'), [b('oui')]) }),
    () => ({ q: 'Une tangente peut-elle valoir 3 ?', why: 'Oui : la tangente peut être plus grande que 1 (si le côté opposé est plus long que l’adjacent).', choices: choix(b('oui'), [b('non')]) }),
    () => ({ q: 'On connaît l’hypoténuse,<br><small>on cherche l’opposé :</small>', why: 'Opposé et hypoténuse : le sinus (SOH).', choices: choix(b('sin'), [b('cos'), b('tan')]) }),
    () => ({ q: 'On connaît les deux côtés<br><small>de l’angle droit :</small>', why: 'Opposé et adjacent : la tangente (TOA).', choices: choix(b('tan'), [b('cos'), b('sin')]) }),
    () => ({ q: 'On connaît l’adjacent<br><small>et l’hypoténuse :</small>', why: 'Adjacent et hypoténuse : le cosinus (CAH).', choices: choix(b('cos'), [b('sin'), b('tan')]) }),
    () => { const h = pick([10, 20, 100, 8, 6]); return { q: `Hypoténuse ${h}, angle 60° :<br><small>adjacent = ? (cos 60° = 0,5)</small>`, why: `adjacent = ${h} × cos 60° = ${h} × 0,5 = ${fmt(h / 2)}.`, choices: choix(b(fmt(h / 2)), [b(fmt(h * 2)), b(fmt(h + .5)), b(fmt(h - 6))]) }; },
    () => { const h = pick([10, 20, 100, 12]), k = pick([0.25, 0.4, 0.6, 0.8]); return { q: `sin ${ang('B')} = AC ÷ ${h} et sin ${ang('B')} = ${fmt(k)}<br><small>AC = ?</small>`, why: `AC = ${h} × ${fmt(k)} = ${fmt(h * k)}.`, choices: choix(b(fmt(h * k)), [b(fmt(arr(h / k, 2))), b(fmt(h + k)), b(fmt(arr(k / h, 3)))]) }; },
    () => { const [a, k] = pick([[6, 0.4], [3, 0.5], [8, 0.8], [6, 0.6], [4, 0.5], [9, 0.9]]); return { q: `cos ${ang('B')} = ${a} ÷ BC et cos ${ang('B')} = ${fmt(k)}<br><small>BC = ?</small>`, why: `BC = ${a} ÷ ${fmt(k)} = ${fmt(a / k)}.`, choices: choix(b(fmt(a / k)), [b(fmt(arr(a * k, 2))), b(fmt(a + k)), b(fmt(arr(k / a, 3)))]) }; },
    () => { const [f, x, a] = pick([['cos', '0,5', 60], ['sin', '0,5', 30], ['tan', '1', 45]]); return { q: `${f} ${ang('A')} = ${x}<br><small>${ang('A')} = ?</small>`, why: `${f} ${a}° = ${x}, donc l’angle mesure ${a}° (touche ${f}⁻¹).`, choices: choix(b(`${a}°`), [30, 45, 60, 90].filter(z => z !== a).map(z => b(`${z}°`))) }; },
    () => ({ q: 'Pour trouver un angle,<br><small>on utilise la touche…</small>', why: 'Les touches cos⁻¹, sin⁻¹ ou tan⁻¹ (Arccos, Arcsin, Arctan) donnent l’angle.', choices: choix(b('cos⁻¹'), [b('x²'), b('√'), b('π')]) }),
    () => ({ q: 'La calculatrice doit être<br><small>en mode…</small>', why: 'En mode degrés (D ou DEG à l’écran). Vérification : cos(60) = 0,5.', choices: choix(b('degrés'), [b('radians'), b('grades')]) }),
    () => ({ q: 'Le plus grand côté d’un<br><small>triangle rectangle ?</small>', why: 'L’hypoténuse, opposée à l’angle droit, est le plus grand côté.', choices: choix(b('hypoténuse'), [b('adjacent'), b('opposé')]) })
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les boules de neige', intro: 'Une question s’affiche en haut. Lance une boule de neige sur le flocon qui porte la bonne réponse.',
    feu: '❄️ C’est parti !', perdu: 'Avalanche !', fini: 'Fin de la bataille de boules de neige !'
  };

  C.VALS = VALS; C.PYTHA = PYTHA; C.ROLES = ROLES;
  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch06'] = C;
})(window.MJ);
