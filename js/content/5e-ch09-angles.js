/* Contenu du chapitre 9 de 5e « Utiliser les angles » (univers « La Forteresse des angles »).
   Ce fichier contient :
   - MJ.Angl : écriture (angle avec son chapeau, noms de droites), figures en SVG dessinées à l'échelle
     (complémentaires, supplémentaires, opposés par le sommet, adjacents, deux droites et une sécante),
     relation entre deux des huit angles, lecture des réponses tapées (35 = 35° ; xOy = yOx) ;
   - le jeu de tri (alternes-internes, correspondants, opposés), les dominos et les questions du jeu de bulles.
   Chaque question montre sa figure, avec les lettres et les mesures utiles (règle de David).
   Source : la leçon de David « [cours]Utiliser les angles.tex », ses exercices et ses questions flash (Drive, 5e, chapitre 9). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, normTexte } = MJ.U;
  const RAD = Math.PI / 180;

  /* ================= Écriture ================= */
  const fmt = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const v = t => `<span class="cf-v">${t}</span>`;
  const ang = t => `<span class="cf-ang">${t}</span>`;
  const D1 = `(${v('d')}<sub>1</sub>)`, D2 = `(${v('d')}<sub>2</sub>)`, DELTA = `(${v('Δ')})`;
  const PARA = `<span class="nowrap">${D1} // ${D2}</span>`;
  const ROUGE = '#c92a2a', BLEU = '#1864ab', VERT = '#2b8a3e', INK = '#2b2230';

  /* ================= Figures =================
     Repère mathématique (y vers le haut), angles en degrés dans le sens inverse des aiguilles d'une montre.
     const F = dessin() ; F.ligne(p, a, l1, l2, { nom, c, w }) : droite passant par p, de direction a ;
     F.rayon(p, a, l, { nom, c }) ; F.secteur(p, a1, a2, { txt, c, r, droit, n }) : angle marqué de a1 à a2 ;
     F.point(p, nom, a) : nom d'un point, écrit dans la direction a ; F.brut(svg, x0, y0, x1, y1) : décor (y vers le bas) ;
     F.texte(p, t, c) : texte centré en p ;
     F.svg({ fs, classe, aria }) ; F.pos(p) : position en % dans la figure (après F.svg). */
  const nomSvg = t => String(t).replace(/_(\d)/, '<tspan dy="4" font-size=".7em" font-style="normal">$1</tspan>');
  function dessin(fs = 17) {
    const fond = [], bas = [], haut = [], xs = [], ys = [];
    let vue = null;
    const u = a => [Math.cos(a * RAD), Math.sin(a * RAD)];
    const ext = (x, y, m = 0) => { xs.push(x - m, x + m); ys.push(y - m, y + m); };
    const n1 = x => Math.round(x * 10) / 10;
    const texte = (x, y, t, c, cls) => {   // (x, y) : centre du texte, y vers le haut
      const larg = String(t).replace(/<[^>]*>|_/g, '').length * fs * .3;
      ext(x, y, 0); xs.push(x - larg, x + larg); ys.push(y - fs * .55, y + fs * .55);
      haut.push(`<text x="${n1(x)}" y="${n1(-y + fs * .35)}" text-anchor="middle" font-size="${fs}" fill="${c}" class="${cls}">${nomSvg(t)}</text>`);
    };
    const F = {
      ligne(p, a, l1, l2, o = {}) {
        const [c, s] = u(a), A = [p[0] - c * l1, p[1] - s * l1], B = [p[0] + c * l2, p[1] + s * l2];
        ext(...A, 3); ext(...B, 3);
        bas.push(`<line x1="${n1(A[0])}" y1="${n1(-A[1])}" x2="${n1(B[0])}" y2="${n1(-B[1])}" stroke="${o.c || INK}" stroke-width="${o.w || 3}" stroke-linecap="round"/>`);
        if (o.nom) texte(B[0] + c * fs * 1.05, B[1] + s * fs * .85, o.nom, o.c || INK, 'cf-nom');
        return F;
      },
      rayon: (p, a, l, o) => F.ligne(p, a, 0, l, o),
      secteur(p, a1, a2, o = {}) {
        const d = a2 - a1, r = o.r || 30, c = o.c || ROUGE, m = (a1 + a2) / 2;
        const [x1, y1] = u(a1), [x2, y2] = u(a2), P = (k, [x, y]) => `${n1(p[0] + x * k)} ${n1(-(p[1] + y * k))}`;
        const O = `${n1(p[0])} ${n1(-p[1])}`;
        const forme = o.droit
          ? `<path d="M${O} L${P(r * .6, [x1, y1])} L${n1(p[0] + (x1 + x2) * r * .6)} ${n1(-(p[1] + (y1 + y2) * r * .6))} L${P(r * .6, [x2, y2])} Z" fill="${c}22" stroke="${c}" stroke-width="2.5"/>`
          : `<path d="M${O} L${P(r, [x1, y1])} A${r} ${r} 0 ${d > 180 ? 1 : 0} 0 ${P(r, [x2, y2])} Z" fill="${c}" fill-opacity="${o.op == null ? .28 : o.op}" stroke="none"/><path d="M${P(r, [x1, y1])} A${r} ${r} 0 ${d > 180 ? 1 : 0} 0 ${P(r, [x2, y2])}" fill="none" stroke="${c}" stroke-width="${o.w || 3}"/>`;
        bas.push(o.n ? `<g class="cf-sect" data-n="${o.n}">${forme}</g>` : forme);
        ext(p[0], p[1], 4);
        if (o.txt != null && o.txt !== '') {
          const [bx, by] = u(m), larg = String(o.txt).length * fs * .29, hh = fs * .42;
          const travers = Math.abs(by) * larg + Math.abs(bx) * hh, long = Math.abs(bx) * larg + Math.abs(by) * hh;
          const demi = Math.min(90, d / 2);
          const k = Math.max((o.droit ? r * .85 : r) + long + 4, demi < 89 ? travers / Math.tan(demi * RAD) + long * .55 : 0);
          texte(p[0] + bx * k, p[1] + by * k, o.txt, c, 'cf-mes');
        }
        return F;
      },
      point(p, nom, a, dist = fs * .95) {
        const [c, s] = u(a);
        haut.push(`<circle cx="${n1(p[0])}" cy="${n1(-p[1])}" r="3.5" fill="${INK}"/>`);
        if (nom) texte(p[0] + c * dist, p[1] + s * dist, nom, INK, 'cf-nom');
        return F;
      },
      texte(p, t, c = INK, cls = 'cf-mes') { texte(p[0], p[1], t, c, cls); return F; },
      brut(svg, x0, y0, x1, y1) { fond.push(svg); if (x0 != null) { xs.push(x0, x1); ys.push(-y0, -y1); } return F; },
      svg(o = {}) {
        const pad = 5, x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
        vue = { x: x0, y: -y1, w: x1 - x0, h: y1 - y0 };
        return `<svg class="cf-fig ${o.classe || ''}" viewBox="${n1(vue.x)} ${n1(vue.y)} ${n1(vue.w)} ${n1(vue.h)}" role="img" aria-label="${o.aria || 'Figure avec des angles'}">${fond.join('')}${bas.join('')}${haut.join('')}</svg>`;
      },
      pos: p => ({ x: (p[0] - vue.x) / vue.w * 100, y: (-p[1] - vue.y) / vue.h * 100 }),
      vers: (p, a, d) => [p[0] + u(a)[0] * d, p[1] + u(a)[1] * d]
    };
    return F;
  }

  const noms3 = () => pick([['x', 'y', 'z'], ['u', 'v', 'w'], ['r', 's', 't']]);
  /* Deux angles qui se partagent un angle droit : a (rouge) et 90 − a (bleu) */
  function figComp({ a, t1, t2, rot = 0, noms, O: o = 'O', fs = 17, classe = '', L = 125 }) {
    const F = dessin(fs), P = [0, 0], N = noms || [];
    F.secteur(P, rot, rot + 90, { droit: true, r: 24, c: '#7a6f86' })
      .secteur(P, rot, rot + a, { txt: t1, c: ROUGE, r: 40 }).secteur(P, rot + a, rot + 90, { txt: t2, c: BLEU, r: 48 })
      .rayon(P, rot, L, { nom: N[0] }).rayon(P, rot + a, L, { nom: N[1] }).rayon(P, rot + 90, L, { nom: N[2] });
    if (noms) F.point(P, o, rot + 225);
    return F.svg({ classe, aria: `Un angle droit partagé en deux angles : ${t1 || 'un angle'} et ${t2 || 'un autre angle'}` });
  }
  /* Deux angles adjacents qui forment un angle plat : a (rouge) et 180 − a (bleu) */
  function figSup({ a, t1, t2, rot = 0, noms, O: o = 'O', fs = 17, classe = '', L = 125 }) {
    const F = dessin(fs), P = [0, 0], N = noms || [];
    F.secteur(P, rot, rot + a, { txt: t1, c: ROUGE, r: 34 }).secteur(P, rot + a, rot + 180, { txt: t2, c: BLEU, r: 42 })
      .rayon(P, rot, L, { nom: N[0] }).rayon(P, rot + 180, L, { nom: N[2] }).rayon(P, rot + a, L * .88, { nom: N[1] });
    F.point(P, noms ? o : '', rot + 270);
    return F.svg({ classe, aria: `Un angle plat partagé en deux angles : ${t1 || 'un angle'} et ${t2 || 'un autre angle'}` });
  }
  /* Deux droites sécantes : marques = { 0 à 3 : { txt, c } }, les angles 0 et 2 mesurent a, les angles 1 et 3 mesurent 180 − a */
  function figOpp({ a, rot = 0, marques = {}, noms, O: o = 'O', fs = 17, classe = '', L = 115 }) {
    const F = dessin(fs), P = [0, 0], N = noms || [], B = [rot, rot + a, rot + 180, rot + 180 + a, rot + 360];
    Object.entries(marques).forEach(([k, m]) => F.secteur(P, B[+k], B[+k + 1], { txt: m.txt, c: m.c || ROUGE, r: k % 2 ? 26 : 34 }));
    [0, 1, 2, 3].forEach(k => F.rayon(P, B[k], L, { nom: N[k] }));
    F.point(P, noms ? o : '', a < 90 ? rot + a + (180 - a) / 2 + 180 : rot + a / 2 + 180, fs * 1.1);
    return F.svg({ classe, aria: 'Deux droites sécantes et les angles qu’elles forment' });
  }

  /* ----- Deux droites coupées par une sécante : les huit angles, numérotés comme dans la fiche d'exercices -----
     Autour de A, sur (d1) : 1 et 2 entre les droites, 3 et 4 à l'extérieur ; autour de B, sur (d2) : 5 et 6 à l'extérieur, 7 et 8 entre les droites.
     t : mesure de l'angle 1 ; tilt : défaut de parallélisme (0 si les droites sont parallèles). */
  const mesure = (n, t, tilt = 0) => (n <= 4 ? (n % 2 ? t : 180 - t) : (n % 2 ? t - tilt : 180 - t + tilt));
  function relation(i, j) {
    if (i > j) [i, j] = [j, i];
    if ((i <= 4) === (j <= 4)) return j - i === 2 ? 'opp' : 'sup';
    if (j - i === 4) return 'cor';
    if ((i === 1 && j === 7) || (i === 2 && j === 8)) return 'alt';
    return 'autre';
  }
  /* l'angle de l'autre bout de la relation : partenaire(1, 'alt') = 7 ; null s'il n'existe pas */
  const partenaire = (n, r) => [1, 2, 3, 4, 5, 6, 7, 8].find(m => m !== n && relation(n, m) === r) || null;
  const REL = { alt: 'alternes-internes', cor: 'correspondants', opp: 'opposés par le sommet', sup: 'adjacents et supplémentaires' };

  /* secante({ t, tilt, rot, marques: { n: { txt, c, r } }, clic: true (les 8 angles sont cliquables, data-n), nums: true (numéros 1 à 8), noms (true) }) */
  function secante({ t, tilt = 0, rot = 0, marques = {}, clic, nums, noms = true, fs = 17, classe = '', L = 145 }) {
    const F = dessin(fs), dir = rot + t, AB = Math.max(100, Math.min(150, 100 / Math.sin(t * RAD)));
    const A = [0, 0], B = F.vers(A, dir, AB), k = AB * Math.cos(t * RAD) / 2;
    const bornes = n => {
      const base = n <= 4 ? rot : rot + tilt, q = (n - 1) % 4;
      return [[base, dir], [dir, base + 180], [base + 180, dir + 180], [dir + 180, base + 360]][q];
    };
    for (let n = 1; n <= 8; n++) {
      const m = marques[n], S = n <= 4 ? A : B, [a1, a2] = bornes(n);
      if (clic) F.secteur(S, a1, a2, { n, c: m ? m.c || ROUGE : '#b8860b', op: m ? .55 : .12, w: m ? 4 : 1.5, r: 44, txt: m && m.txt });
      else if (m) F.secteur(S, a1, a2, { txt: m.txt, c: m.c || ROUGE, r: m.r || (n % 2 ? 30 : 24) });
      else if (nums) F.secteur(S, a1, a2, { txt: n, c: INK, r: n % 2 ? 14 : 11, op: 0, w: .01 });
    }
    F.ligne(A, rot, L - k, L + k, { nom: noms ? '(d_1)' : null }).ligne(B, rot + tilt, L + k, L - k, { nom: noms ? '(d_2)' : null })
      .ligne(A, dir, 68, AB + 68, { nom: noms ? '(Δ)' : null, c: '#5f3dc4' });
    F.point(A).point(B);
    return F.svg({ classe, aria: `Deux droites ${tilt ? '' : 'parallèles '}coupées par une sécante` });
  }
  const pose = () => pick([0, 0, 0, 12, -12, 18, -18]);
  const mesT = () => pick([50, 55, 60, 65, 70, 75, 80, 100, 105, 110, 115, 120, 125, 130]);

  /* ================= Lecture des réponses tapées ================= */
  function lireN(s) {
    const n = lireNombre(String(s == null ? '' : s).toLowerCase().replace(/[\s\u00a0\u202f]+/g, '').replace(/(°|degr[eé]s?|deg)$/, ''));
    return n ? n.n / n.d : null;
  }
  /* Trou « mesure » : 35 = 35° = 35 degrés = 35,0 */
  const mes = (x, msgs = {}) => ({
    rep: `${fmt(x)}`,
    check: s => {
      const r = lireN(s);
      if (r == null) return { ok: false, msg: 'Écris un nombre.' };
      return Math.abs(r - x) < 1e-6 ? { ok: true } : { ok: false, msg: msgs[r] || '' };
    }
  });
  /* Trou « nom d'angle » : xOy = yOx, avec ou sans le mot « angle » */
  const nomAngle = bon => ({
    rep: bon,
    check: s => {
      const t = String(s || '').normalize('NFD').replace(/[\u0300-\u036f^]/g, '').replace(/angle/i, '').replace(/\s/g, '').toLowerCase(), b = bon.toLowerCase();
      if (t === b || t === [...b].reverse().join('')) return { ok: true };
      return { ok: false, msg: t.length === 3 && t[1] !== b[1] ? `Le sommet ${bon[1]} s’écrit au milieu.` : '' };
    }
  });
  const { mot, vraiFaux } = MJ.Dec;
  /* Trou « relation » : singulier ou pluriel, avec ou sans trait d'union */
  const MOTS = {
    alt: ['alternes-internes', 'alterne-interne', 'alternes-interne', 'alternes internes'], cor: ['correspondants', 'correspondant'],
    opp: ['opposés par le sommet', 'opposé par le sommet', 'opposés', 'opposé'], adj: ['adjacents', 'adjacent'],
    comp: ['complémentaires', 'complémentaire'], sup: ['supplémentaires', 'supplémentaire'], par: ['parallèles', 'parallèle'], egaux: ['égaux', 'égal', 'égales', 'de même mesure', 'la même mesure']
  };
  const rel = (k, msgs = {}) => mot(MOTS[k], msgs);

  MJ.Angl = { fmt, v, ang, D1, D2, DELTA, PARA, ROUGE, BLEU, VERT, INK, dessin, noms3, figComp, figSup, figOpp, secante, mesure, relation, partenaire, REL, pose, mesT, lireN, mes, nomAngle, mot, vraiFaux, rel, normTexte };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quelle relation entre les deux angles colorés ? ---------- */
  C.triCategories = [
    { id: 'alt', label: 'alternes-internes', hint: 'entre les droites, de part et d’autre de la sécante' },
    { id: 'cor', label: 'correspondants', hint: 'même côté de la sécante, à la même place' },
    { id: 'opp', label: 'opposés', hint: 'opposés par le sommet : même sommet, face à face' }
  ];
  const WHY = {
    alt: 'Entre les deux droites, de part et d’autre de la sécante : alternes-internes.',
    cor: 'Du même côté de la sécante et à la même place : correspondants.',
    opp: 'Même sommet et côtés dans le prolongement : opposés par le sommet.'
  };
  C.triItems = function (count = 12) {
    const couples = { alt: [[1, 7], [2, 8]], cor: [[1, 5], [2, 6], [3, 7], [4, 8]], opp: [[1, 3], [2, 4], [5, 7], [6, 8]] };
    const items = [];
    Object.entries(couples).forEach(([cat, L]) => {
      const suite = [...shuffle(L), ...shuffle(L)];
      for (let i = 0; i < 4; i++) {
        const [a, b] = suite[i];
        items.push({ cat, why: WHY[cat], html: secante({ t: mesT(), tilt: pick([0, 0, 8, -8]), rot: pose(), marques: { [a]: { c: ROUGE, r: 38 }, [b]: { c: BLEU, r: 38 } }, noms: false, classe: 'cf-fig-tri' }) });
      }
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Écuyers bien rangés !', parfait: 'Aucune erreur : le roi te nomme chevalier des angles !', reste: 'Blasons', unite: 'blason',
    consigne: 'Regarde l’angle rouge et l’angle bleu : glisse chaque blason sous la bonne bannière.', choisir: 'Choisis maintenant une bannière.', rate: 'Pas cette bannière !', nomCible: 'Bannière'
  };

  /* ---------- Dominos : une même mesure, plusieurs écritures ---------- */
  const dom = t => `<span class="cf-dom">${t}</span>`, domTxt = t => `<span class="cf-dom-txt">${t.replace('mentaire', '&shy;mentaire')}</span>`;
  function figDom(m) {
    const o = { fs: 34, classe: 'cf-fig-dom', L: 84 }, g = [];
    if (m < 90) g.push(() => figComp({ ...o, a: 90 - m, t1: `${90 - m}°`, t2: '?', rot: pick([0, 90]) }));
    g.push(() => figSup({ ...o, a: 180 - m, t1: `${180 - m}°`, t2: '?' }), () => figSup({ ...o, a: m, t1: '?', t2: `${180 - m}°` }));
    g.push(() => figOpp({ ...o, a: m, rot: pick([0, 15, -15]), marques: { 0: { txt: `${m}°` }, 2: { txt: '?', c: BLEU } } }));
    return pick(g)();
  }
  function ecrituresDom(m) {
    const phrases = [`supplémentaire de ${180 - m}°`];
    if (m < 90) phrases.push(`complémentaire de ${90 - m}°`);
    return [{ html: figDom(m), pic: true }, ...shuffle([{ html: dom(`${m}°`) }, { html: domTxt(pick(phrases)) }])];
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vals = shuffle([20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 100, 110, 115, 120, 130, 140, 150]).slice(0, nb + 2 + intrus);
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2), W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(m => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(m)[1], d: ecrituresDom(cible)[0], vg: m, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Trouve la mesure de l’angle « ? », puis accroche le domino dont la moitié gauche donne la même mesure.',
    faux: 'Ces deux moitiés ne donnent pas la même mesure : complémentaires → 90°, supplémentaires → 180°, opposés → égaux.'
  };

  /* ---------- Bulles (questions de tout le chapitre, chacune avec sa figure) ---------- */
  const b = t => `<span class="cf-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const Q = (fig, txt) => `<div class="cf-bul-q">${fig}<span>${txt}</span></div>`;
  const deg = (bon, faux) => choix(`${bon}°`, faux.filter(x => x > 0 && x < 180 && x !== bon).map(x => `${x}°`));
  const petit = { fs: 22, classe: 'cf-fig-bul' };
  const NOMS_REL = ['alternes-<br>internes', 'corres-<br>pondants', 'opposés par<br>le sommet', 'adjacents'];
  const QB = [
    () => { const a = pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70]); return { q: Q(figComp({ ...petit, a, t1: `${a}°`, t2: '?' }), 'Angle « ? » :'), why: `Complémentaires : 90 − ${a} = ${90 - a}°.`, choices: deg(90 - a, [180 - a, a, 100 - a, 80 - a]) }; },
    () => { const a = pick([30, 40, 50, 60, 70, 110, 120, 125, 130, 150]); return { q: Q(figSup({ ...petit, a, t1: `${a}°`, t2: '?' }), 'Angle « ? » :'), why: `Supplémentaires : 180 − ${a} = ${180 - a}°.`, choices: deg(180 - a, [90 - a, a, 190 - a, 170 - a, 200 - a]) }; },
    () => { const a = pick([40, 50, 65, 70, 110, 120]); return { q: Q(figOpp({ ...petit, a, rot: 15, marques: { 0: { txt: `${a}°` }, 2: { txt: '?', c: BLEU } } }), 'Angle « ? » :'), why: `Opposés par le sommet : même mesure, ${a}°.`, choices: deg(a, [180 - a, 90 - a, a + 10, a - 10]) }; },
    () => { const t = mesT(), r = pick(['alt', 'cor']), n = r === 'alt' ? pick([1, 2]) : pick([1, 2, 3, 4]), m = partenaire(n, r), x = mesure(n, t); return { q: Q(secante({ ...petit, t, noms: false, marques: { [n]: { txt: `${x}°` }, [m]: { txt: '?', c: BLEU } } }), `Droites parallèles.<br>Angle « ? » :`), why: `Droites parallèles, angles ${REL[r]} : même mesure, ${x}°.`, choices: deg(x, [180 - x, 90 - x, x + 10, x - 10]) }; },
    () => { const r = pick(['alt', 'cor', 'opp']), n = r === 'alt' ? pick([1, 2]) : rand(1, 4), m = partenaire(n, r); return { q: Q(secante({ ...petit, t: mesT(), noms: false, marques: { [n]: { r: 38 }, [m]: { c: BLEU, r: 38 } } }), 'Ces deux angles sont…'), why: WHY[r], choices: choix(NOMS_REL[['alt', 'cor', 'opp'].indexOf(r)], NOMS_REL) }; },
    () => { const a = pick([30, 45, 60, 70]); return { q: Q(figComp({ ...petit, a, t1: `${a}°`, t2: `${90 - a}°` }), 'Ces deux angles sont…'), why: `${a} + ${90 - a} = 90 : complémentaires.`, choices: choix('complé-<br>mentaires', ['supplé-<br>mentaires', 'égaux', 'opposés par<br>le sommet'].filter(x => a !== 45 || x !== 'égaux')) }; },
    () => { const a = pick([40, 70, 110, 130]); return { q: Q(figSup({ ...petit, a, t1: `${a}°`, t2: `${180 - a}°` }), 'Ces deux angles sont…'), why: `${a} + ${180 - a} = 180 : supplémentaires.`, choices: choix('supplé-<br>mentaires', ['complé-<br>mentaires', 'égaux', 'opposés par<br>le sommet']) }; },
    () => { const t = pick([60, 70, 110, 120]), ok = Math.random() < .5, tilt = ok ? 0 : pick([4, -4, 6]), n = pick([1, 2]), m = partenaire(n, pick(['alt', 'cor'])); return { q: Q(secante({ ...petit, t, tilt, noms: false, marques: { [n]: { txt: `${mesure(n, t)}°` }, [m]: { txt: `${mesure(m, t, tilt)}°`, c: BLEU } } }), 'Les deux droites sont…'), why: ok ? `Angles ${REL[relation(n, m)]} égaux : les droites sont parallèles.` : `Angles ${REL[relation(n, m)]} différents : pas parallèles.`, choices: choix(ok ? 'parallèles' : 'pas<br>parallèles', ['parallèles', 'pas<br>parallèles', 'perpen-<br>diculaires']) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du dragon', intro: 'Le dragon souffle des bulles de feu ! Regarde la figure en haut, puis tire à l’arbalète sur la bulle qui porte la bonne réponse.',
    feu: '🏹 Aux remparts !', perdu: 'Le dragon a gagné !', fini: 'Le dragon s’envole !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch09'] = C;
})(window.MJ);
