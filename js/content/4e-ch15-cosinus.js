/* Contenu du chapitre 15 de 4e « Cosinus d'un angle aigu » (univers « L'Expédition du mont Cosinus »).
   Ce fichier contient :
   - MJ.Cordee : la table du guide (TAB : neuf angles dont le cosinus tombe presque juste au dixième), triangles rectangles dont l'angle dessiné
     est le bon (situ), triangle partagé par sa hauteur (hauteur), triangles emboîtés (emboites), toit (toit), quotients à écrire (quotient),
     phrases vraies ou fausses (DITS), réponses tapées (lg : BC = CB ; long et angle : valeur de la table ou de la calculatrice) ;
   - le jeu de tri (hypoténuse, côté adjacent ou autre côté ?) et les questions du jeu de bulles.
   Chaque question montre sa figure et donne le cosinus utile (règle de David) : les calculs se font de tête.
   Source : la leçon de David « [cours]Cosinus d un angle.pdf » (Drive, 4e, chapitre 15). À charger après MJ.Trigo, MJ.Ciel et MJ.Med. */
(function (MJ) {
  const { pick, shuffle, frac } = MJ.U;
  const { T } = MJ.Ciel;
  const { fmt, ang, triangle, fig, nb, memeCote } = MJ.Trigo;
  const INK = '#1b2a4e', ROUGE = '#d6336c', BLEU = '#1c6fb8', VERT = '#2b8a3e', RAD = Math.PI / 180;

  /* ================= La table du guide ================= */
  const TAB = [[26, 0.9], [37, 0.8], [46, 0.7], [53, 0.6], [60, 0.5], [66, 0.4], [73, 0.3], [78, 0.2], [84, 0.1]];
  const cosDe = a => TAB.find(l => l[0] === a)[1], angleDe = k => TAB.find(l => Math.abs(l[1] - k) < 1e-9)[0];
  const eg = a => (a === 60 ? '=' : '≈');
  const donne = a => `cos(${a}°) ${eg(a)} ${fmt(cosDe(a))}`;
  const table = (o = {}) => `<div class="hm-table${o.classe ? ` ${o.classe}` : ''}" role="img" aria-label="Table du guide : ${TAB.map(([a, k]) => `cosinus de ${a} degrés, ${fmt(k)}`).join(' ; ')}"><div class="hm-col hm-tete"><span>angle</span><span>cosinus</span></div>${TAB.map(([a, k]) => `<div class="hm-col${o.vu === a ? ' hm-vu' : ''}"><span>${a}°</span><span>${fmt(k)}</span></div>`).join('')}</div>`;

  /* Longueurs entières : [angle, côté adjacent, hypoténuse] */
  const LONGS = [[60, 3, 6], [60, 4, 8], [60, 5, 10], [60, 6, 12], [60, 10, 20], [37, 4, 5], [37, 8, 10], [37, 16, 20], [53, 3, 5], [53, 6, 10], [53, 12, 20], [66, 2, 5], [66, 4, 10], [66, 8, 20], [26, 9, 10], [26, 18, 20], [46, 7, 10], [46, 14, 20]];
  const longueurs = (L = LONGS) => pick(L);

  /* ================= Figures ================= */
  /* Triangle rectangle avec un angle aigu choisi : S.A (nom, adj, opp, hyp), S.f({ cotes: { adj, hyp, opp }, couleurs: { adj… }, … }) */
  function situ(deg = pick([26, 37, 46, 53, 60])) {
    const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X), cle = r => (r === 'hyp' ? 'h' : A.cle[r]), c = Math.cos(deg * RAD), s = Math.sin(deg * RAD);
    const forme = X === t.E ? { a: c, b: s } : { a: s, b: c }, pose = { rot: pick([0, 0, 90, 180, 270, 20, -20]), flip: Math.random() < .5 };
    const cles = o => (o ? Object.fromEntries(Object.entries(o).map(([r, v]) => [cle(r), v])) : undefined);
    return { t, X, Y: X === t.E ? t.F : t.E, A, deg, cle, nom: t.D + t.E + t.F, rect: `$${[t.D, t.E, t.F].sort().join('')}$ est rectangle en $${t.D}$.`,
      f: (o = {}) => fig({ t, ...forme, ...pose, angle: X, angleLoin: deg < 35 ? 72 : 52, fill: '#e6f3fc', fs: 19, ...o, cotes: cles(o.cotes), couleurs: cles(o.couleurs) }) };
  }
  const n1 = x => Math.round(x * 10) / 10;
  const L = (x, y, s, c = INK, cl = 'ob-nom', fs = 20) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="middle" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="5" class="${cl}">${s}</text>`;
  const cadre = (w, h, s, aria, cl = '') => `<svg class="ob-fig hm-fig ${cl}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><rect width="${w}" height="${h}" rx="10" fill="#fff"/>${s}</svg>`;
  const poly = (P, c, w = 3.5) => `<path d="M${P.map(p => p.map(n1).join(' ')).join(' L')} Z" fill="${c}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
  /* Secteur d'angle de sommet S entre les directions de P et Q */
  function secteur(S, P, Q, r = 28) {
    const u = p => { const d = Math.hypot(p[0] - S[0], p[1] - S[1]); return [(p[0] - S[0]) / d, (p[1] - S[1]) / d]; }, a = u(P), b = u(Q), z = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0;
    return `<path d="M${S.map(n1).join(' ')} L${n1(S[0] + a[0] * r)} ${n1(S[1] + a[1] * r)} A${r} ${r} 0 0 ${z} ${n1(S[0] + b[0] * r)} ${n1(S[1] + b[1] * r)} Z" fill="${ROUGE}33" stroke="${ROUGE}" stroke-width="3"/>`;
  }
  /* Triangle $ABC$ rectangle en A et sa hauteur [AH]. montre : 'ABC' | 'ABH' | 'ACH' (colorié), sommet : lettre de l'angle marqué */
  const NOMSH = [['A', 'B', 'C'], ['R', 'S', 'T'], ['M', 'N', 'P'], ['E', 'F', 'G'], ['K', 'L', 'M']];
  function hauteur([A, B, C], montre, sommet, flip) {
    const W = 340, x0 = 36, l = 268, p = flip ? .64 : .36, y = 172, h = l * Math.sqrt(p * (1 - p)), P = { [B]: [x0, y], [C]: [x0 + l, y], H: [x0 + l * p, y], [A]: [x0 + l * p, y - h] };
    let s = poly([P[A], P[B], P[C]], '#fff') + (montre ? poly([...montre].map(k => P[k]), '#ffe08a') : '');
    if (sommet) s += secteur(P[sommet], P[A], P[sommet === B ? C : B]);
    s += `<path d="M${P[A].map(n1).join(' ')} L${P[B].join(' ')} L${P[C].join(' ')} Z M${P[A].map(n1).join(' ')} L${P.H.map(n1).join(' ')}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>${MJ.Med.angleDroit(P[A], P[B], P[C], INK, 13)}${MJ.Med.angleDroit(P.H, P[A], P[C], INK, 13)}`;
    return cadre(W, 206, s + L(P[A][0], P[A][1] - 10, A) + L(P[B][0] - 14, y + 8, B) + L(P[C][0] + 14, y + 8, C) + L(P.H[0], y + 24, 'H'), `Triangle ${A}${B}${C} rectangle en ${A} et sa hauteur ${A}H`);
  }
  /* Deux triangles emboîtés de sommet O. c : longueurs { OA: hypoténuse du petit, OM: côté adjacent du petit, OB, ON } */
  function emboites(c) {
    const O = [34, 194], a = 37 * RAD, q = d => [[O[0] + d * Math.cos(a), O[1] - d * Math.sin(a)], [O[0] + d * Math.cos(a), O[1]]], [A, M] = q(142), [B, N] = q(262);
    const s = poly([O, B, N], '#e6f3fc') + poly([O, A, M], '#ffe08a') + secteur(O, B, N, 34) + MJ.Med.angleDroit(M, A, O, INK, 12) + MJ.Med.angleDroit(N, B, O, INK, 12);
    const dy = p => p[1] - 12;
    return cadre(320, 254, s + L(O[0] - 12, O[1] + 18, 'O') + L(A[0] - 8, dy(A), 'A') + L(B[0] - 4, dy(B), 'B') + L(M[0], O[1] + 21, 'M') + L(N[0] + 10, O[1] + 21, 'N')
      + L(O[0] + 48, O[1] - 60, c.OA, ROUGE, 'ob-mes', 17) + L((A[0] + B[0]) / 2 - 34, (A[1] + B[1]) / 2 - 2, c.OB, ROUGE, 'ob-mes', 17) + L((O[0] + M[0]) / 2, O[1] + 20, c.OM, VERT, 'ob-mes', 17) + L(168, O[1] + 46, c.ON, VERT, 'ob-mes', 17), 'Deux triangles rectangles emboîtés, avec le même angle en O');
  }
  /* Toit isocèle de sommet S et de base [AB], H milieu de [AB] */
  function toit(deg, base, pan) {
    const l = 116, a = Math.min(deg, 55) * RAD, H = [160, 158], S = [160, 158 - l * Math.tan(a) * .86], A = [160 - l, 158], B = [160 + l, 158];
    return cadre(320, 216, poly([S, A, B], '#ffd9b8') + `<path d="M${S.map(n1).join(' ')} V158" stroke="${INK}" stroke-width="3" stroke-dasharray="7 6"/>` + secteur(A, B, S, 30) + MJ.Med.angleDroit(H, S, B, INK, 13)
      + L(160, S[1] - 9, 'S') + L(A[0] - 14, 166, 'A') + L(B[0] + 14, 166, 'B') + L(160, 181, 'H') + L(A[0] + 52, 150, `${deg}°`, ROUGE, 'ob-mes', 16) + L((A[0] + S[0]) / 2 - 20, (A[1] + S[1]) / 2 - 6, pan, ROUGE, 'ob-mes', 18) + L(160, 206, `AB = ${base}`, VERT, 'ob-mes', 18), 'Un toit isocèle de sommet S et sa hauteur SH');
  }

  /* ================= Quotients à écrire ================= */
  /* { figure, texte, num, den, cotes: [les longueurs proposées], why, pieges: { longueur: conseil } } */
  function quotient(sorte = pick(['lettres', 'nombres', 'hauteur'])) {
    if (sorte === 'hauteur') {
      const [A, B, C] = shuffle(pick(NOMSH)), grand = Math.random() < .5, S = pick([B, C]), autre = S === B ? C : B, montre = grand ? [A, B, C].sort().join('') : A + S + 'H';
      const co = (x, y) => (y === 'H' || (x !== 'H' && x < y) ? x + y : y + x), num = grand ? co(A, S) : co(S, 'H'), den = grand ? co(B, C) : co(A, S);
      return { figure: hauteur([A, B, C], montre, S, Math.random() < .5), texte: `Dans le triangle jaune $${montre}$ :`, q: `cos(${ang(A + S + autre)})`, num, den, cotes: shuffle([...new Set([co(A, B), co(A, C), co(B, C), co(S, 'H'), co(A, 'H')])]),
        indice: `Dans $${montre}$, l’angle droit est en $${grand ? A : 'H'}$ : l’hypoténuse est $[${den}]$.`, why: `Dans $${montre}$, rectangle en $${grand ? A : 'H'}$ : le côté adjacent est $[${num}]$ et l’hypoténuse est $[${den}]$.` };
    }
    const nombres = sorte === 'nombres', [deg, a, c] = nombres ? pick(LONGS.filter(x => x[2] <= 10 && x[0] < 66)) : [undefined, 0, 0], S = situ(deg), o = Math.round(Math.sqrt(c * c - a * a) * 10) / 10;
    const v = nombres ? { adj: fmt(a), hyp: fmt(c), opp: fmt(o) } : { adj: S.A.adj, hyp: S.A.hyp, opp: S.A.opp };
    return { figure: S.f(nombres ? { cotes: v } : {}), texte: nombres ? 'Avec les longueurs de la figure (en m) :' : S.rect, q: `cos(${ang(S.A.nom)})`, num: v.adj, den: v.hyp, cotes: shuffle([v.adj, v.hyp, v.opp]), S,
      indice: `Le cosinus, c’est côté adjacent ÷ hypoténuse. L’hypoténuse est en face de l’angle droit en $${S.t.D}$.`, why: `Côté adjacent : ${nombres ? `${v.adj} m` : `$[${v.adj}]$`}. Hypoténuse : ${nombres ? `${v.hyp} m` : `$[${v.hyp}]$`}.` };
  }

  /* ================= Phrases vraies ou fausses ================= */
  const DITS = {
    def: [
      ['Le cosinus d’un angle aigu est toujours plus petit que 1.', true, 'Le côté adjacent est plus court que l’hypoténuse.'],
      ['L’hypoténuse est le plus grand côté d’un triangle rectangle.', true, 'Elle est en face de l’angle droit.'],
      ['Quand un angle aigu augmente, son cosinus diminue.', true, 'Par exemple, cos(37°) ≈ 0,8 et cos(60°) = 0,5.'],
      ['Le cosinus se mesure en centimètres.', false, 'C’est un quotient de deux longueurs : il n’a pas d’unité.'],
      ['Un cosinus peut valoir 1,5.', false, 'Le cosinus d’un angle aigu est compris entre 0 et 1.'],
      ['Si on agrandit un triangle rectangle, le cosinus de ses angles augmente.', false, 'Les angles ne changent pas, donc le cosinus non plus.']
    ],
    angle: [
      ['Les deux angles aigus d’un triangle rectangle ont pour somme 90°.', true, 'On dit qu’ils sont complémentaires.'],
      ['La touche arccos donne un angle.', true, 'On lui donne le cosinus, elle rend l’angle.'],
      ['Si cos(angle) = 0,5, alors l’angle mesure 60°.', true, 'cos(60°) = 0,5.'],
      ['Un angle de 80° a un plus grand cosinus qu’un angle de 10°.', false, 'Plus l’angle aigu est grand, plus son cosinus est petit.'],
      ['Le cosinus sert dans tous les triangles, même non rectangles.', false, 'En 4e, il faut un triangle rectangle.']
    ]
  };

  /* ================= Réponses tapées ================= */
  const lg = (bon, msg = '') => ({ rep: bon, check: s => { const ok = memeCote(s, bon); return { ok, msg: ok ? '' : /^[^a-z]*[a-z]\W*[a-z][^a-z]*$/i.test(String(s).trim()) ? msg : 'Écris une longueur avec ses deux lettres.' }; } });
  /* longueur : valeur trouvée avec la table, ou valeur (arrondie) de la calculatrice */
  const long = (x, vrai, msgs = {}) => nb(x, msgs, { alt: vrai == null ? [] : [vrai], tol: vrai == null ? 0 : Math.max(.051, Math.abs(vrai) * .0006) });
  const angle = (a, msgs = {}) => nb(a, msgs, { alt: [Math.acos((TAB.find(l => l[0] === a) || [0, Math.cos(a * RAD)])[1]) / RAD], tol: .06 });

  MJ.Cordee = { INK, ROUGE, BLEU, VERT, RAD, TAB, cosDe, angleDe, eg, donne, table, LONGS, longueurs, situ, hauteur, emboites, toit, secteur, quotient, DITS, lg, long, angle };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : hypoténuse, côté adjacent ou autre côté ? ---------- */
  C.triCategories = [
    { id: 'hyp', label: 'Hypoténuse', hint: 'en face de l’angle droit' },
    { id: 'adj', label: 'Côté adjacent', hint: 'touche l’angle marqué' },
    { id: 'opp', label: 'Autre côté', hint: 'ni l’un ni l’autre' }
  ];
  const PHRASES = {
    hyp: [['Je suis toujours en face de l’angle droit.', 'En face de l’angle droit'], ['Je suis toujours le plus grand côté.', 'Le plus grand côté'], ['On divise toujours par moi pour calculer un cosinus.', 'Au dénominateur du cosinus']],
    adj: [['Je touche l’angle marqué, mais je ne suis pas l’hypoténuse.', 'Un côté de l’angle, sauf l’hypoténuse'], ['Je suis au numérateur du cosinus.', 'Au numérateur du cosinus'], ['Une échelle contre un mur, angle marqué au pied : je suis le sol.', 'Le sol touche l’angle au pied de l’échelle']],
    opp: [['Je ne touche pas l’angle marqué, mais je touche l’angle droit.', 'En face de l’angle marqué'], ['Une échelle contre un mur, angle marqué au pied : je suis le mur.', 'Le mur ne touche pas l’angle au pied de l’échelle'], ['Je ne sers pas pour calculer le cosinus de l’angle marqué.', 'Le cosinus utilise les deux autres côtés']]
  };
  const FIN = { hyp: 'c’est l’hypoténuse.', adj: 'c’est le côté adjacent.', opp: 'c’est l’autre côté.' };
  const POURQUOI = { hyp: 'Le côté rouge est en face de l’angle droit', adj: 'Le côté rouge touche l’angle marqué et l’angle droit', opp: 'Le côté rouge ne touche pas l’angle marqué' };
  C.triItems = function (count = 12) {
    const items = [];
    ['hyp', 'adj', 'opp'].forEach(r => {
      const [t, w] = pick(PHRASES[r]); items.push({ cat: r, html: `<span class="hm-dit">${t}</span>`, why: `${w} : ${FIN[r]}` });
      for (let i = 0; i < 3; i++) items.push({ cat: r, html: situ().f({ couleurs: { [r]: '#e03131' }, sansNoms: true, pad: 14, classe: 'hm-mini' }), why: `${POURQUOI[r]} : ${FIN[r]}` });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Les sacs sont prêts !', parfait: 'Sans aucune erreur : la cordée peut partir !', reste: 'Cartes', unite: 'carte',
    consigne: 'Quel est le côté rouge, vu depuis l’angle marqué ? Glisse chaque carte dans le bon sac.', choisir: 'Choisis maintenant un sac.', rate: 'Pas ce sac !', nomCible: 'Sac'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => { const n = String(t).replace(/<[^>]*>/g, '').length; return `<span class="hm-bul${n > 7 ? ' hm-petit' : ''}">${t}</span>`; };
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(f => f !== String(bon))).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const Q = (t, f = '') => `<div class="hm-bul-q">${f}<span>${T(t)}</span></div>`;
  const F = (S, o = {}) => S.f({ fs: 24, pad: 36, classe: 'hm-fig-bul', ...o });
  const cote = r => () => { const S = situ(); return { q: Q(r === 'hyp' ? 'L’hypoténuse ?' : `Côté adjacent à ${ang(S.A.nom)} ?`, F(S)), why: r === 'hyp' ? `L’hypoténuse [${S.A.hyp}] est en face de l’angle droit.` : `Le côté adjacent [${S.A.adj}] touche l’angle et n’est pas l’hypoténuse.`, choices: choix(T(`$[${S.A[r]}]$`), ['hyp', 'adj', 'opp'].filter(x => x !== r).map(x => T(`$[${S.A[x]}]$`))) }; };
  const QB = [
    cote('hyp'), cote('adj'), cote('adj'),
    () => { const S = situ(), f = (x, y) => T(frac(`$${x}$`, `$${y}$`)); return { q: Q(`cos(${ang(S.A.nom)}) = ?`, F(S)), why: `cos = côté adjacent ÷ hypoténuse = ${S.A.adj} ÷ ${S.A.hyp}.`, choices: choix(f(S.A.adj, S.A.hyp), [f(S.A.opp, S.A.hyp), f(S.A.hyp, S.A.adj), f(S.A.opp, S.A.adj)]) }; },
    () => { const [d, a, c] = pick(LONGS.filter(x => x[2] <= 10 && x[0] < 66)), S = situ(d), o = fmt(Math.round(Math.sqrt(c * c - a * a) * 10) / 10); return { q: Q('cos(angle marqué) = ?', F(S, { sansNoms: true, cotes: { adj: a, hyp: c, opp: o } })), why: `Côté adjacent ÷ hypoténuse = ${a} ÷ ${c}.`, choices: choix(frac(a, c), [frac(c, a), frac(o, c), frac(o, a)]) }; },
    ...[0, 1].map(() => () => { const [d, a, c] = longueurs(), S = situ(d); return { q: Q(`Longueur « ? » <small>${donne(d)}</small>`, F(S, { sansNoms: true, angleTxt: `${d}°`, cotes: { adj: '?', hyp: `${c} m` } })), why: `côté adjacent = ${c} × ${fmt(cosDe(d))} = ${a} m.`, choices: choix(`${a} m`, [`${fmt(Math.round(c / cosDe(d) * 10) / 10)} m`, `${c + 1} m`, `${a + 1} m`, `${Math.max(1, a - 1)} m`]) }; }),
    ...[0, 1].map(() => () => { const [d, a, c] = longueurs(LONGS.filter(x => x[0] !== 46)), S = situ(d); return { q: Q(`Longueur « ? » <small>${donne(d)}</small>`, F(S, { sansNoms: true, angleTxt: `${d}°`, cotes: { adj: `${a} m`, hyp: '?' } })), why: `hypoténuse = ${a} ÷ ${fmt(cosDe(d))} = ${c} m.`, choices: choix(`${c} m`, [`${fmt(Math.round(a * cosDe(d) * 100) / 100)} m`, `${c + 2} m`, `${a} m`, `${c + 5} m`]) }; }),
    () => { const a = pick([20, 25, 30, 35, 40, 50, 55, 65, 70]); return { q: Q('L’autre angle aigu ?', F(situ(a < 27 ? 27 : a), { sansNoms: true, angleTxt: `${a}°` })), why: `90° − ${a}° = ${90 - a}°.`, choices: choix(`${90 - a}°`, [`${180 - a}°`, `${a}°`, `${100 - a}°`, `${80 - a}°`]) }; },
    () => { const [x, y] = pick([[20, 70], [30, 60], [10, 50], [40, 80], [25, 65]]); return { q: Q('Le plus grand des deux ?'), why: `Plus l’angle aigu est petit, plus son cosinus est grand : cos(${x}°).`, choices: choix(`cos(${x}°)`, [`cos(${y}°)`]) }; },
    () => { const bon = pick(['0,3', '0,75', '0,9']); return { q: Q('Lequel peut être le cosinus d’un angle aigu ?'), why: 'Le cosinus d’un angle aigu est compris entre 0 et 1.', choices: choix(bon, ['1,2', '3', '45', '1,8']) }; },
    () => ({ q: Q('cos(60°) = ?'), why: 'cos(60°) = 0,5 : c’est la valeur exacte.', choices: choix('0,5', ['60', '0,6', '1']) }),
    () => { const [t, r, w] = pick([['On connaît cos(angle). Pour trouver l’angle :', 'arccos', 'La touche arccos (ou cos⁻¹) donne l’angle.'], ['On connaît l’angle. Pour trouver son cosinus :', 'cos', 'La touche cos donne le cosinus de l’angle.']]); return { q: Q(t), why: w, choices: choix(r, ['cos', 'arccos', '√', 'x²']) }; },
    () => { const [t, r, w] = pick([['On cherche le côté adjacent : hypoténuse … cosinus', '×', 'côté adjacent = hypoténuse × cosinus.'], ['On cherche l’hypoténuse : côté adjacent … cosinus', '÷', 'hypoténuse = côté adjacent ÷ cosinus.']]); return { q: Q(t), why: w, choices: choix(r, ['×', '÷', '+', '−']) }; },
    ...['def', 'def', 'angle'].map(k => () => { const [t, ok, w] = pick(DITS[k].filter(x => x[0].length < 70)); return { q: Q(t), why: w, choices: choix(ok ? 'vrai' : 'faux', ['vrai', 'faux']) }; })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles de la source chaude', intro: 'Pause au chaud ! Une question apparaît en haut : vise la bulle qui porte la bonne réponse.', feu: '♨️ Plonger !', perdu: 'La source a gelé !', fini: 'Fin de la baignade !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire, et AB = BA.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch15'] = C;
})(window.MJ);
