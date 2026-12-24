/* Contenu du chapitre 4 de 4e « Théorème de Pythagore » (univers « Les Bâtisseurs de Samos »).
   Ce fichier contient :
   - MJ.Pyth : triangles en SVG (fig : rectangles ou « à main levée », cotés, côtés à toucher), carrés posés sur les côtés (carres),
     puzzle de la démonstration (puzzle), triplets et triangles non rectangles aux calculs simples, écriture des racines (rac),
     lecture des réponses tapées (egalite : BC² = AB² + AC² dans tous les ordres ; racine : √28 = racine de 28 = V28 ; long, seg) ;
   - le jeu de tri (théorème, réciproque ou contraposée ?) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David). Calculs de tête : triplets 3-4-5, 6-8-10, 5-12-13…
   Source : la leçon de David « [cours]Theoreme de Pythagore.pdf » (Drive, 4e, chapitre 4). À charger après MJ.Ciel, MJ.Med et MJ.Aire. */
(function (MJ) {
  const { rand, pick, shuffle, dec, normTexte } = MJ.U;
  const { dist, vers, sur, milieu, T, mot, nota } = MJ.Ciel;
  const RAD = Math.PI / 180, INK = '#1f2f56', ROUGE = '#c2361d', VERT = '#2b8a3e', n1 = x => Math.round(x * 10) / 10;

  /* ================= Nombres ================= */
  const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
  const SIMPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
  /* trois longueurs d'un triangle non rectangle, la plus grande à la fin */
  const RATES = [[2, 3, 4], [4, 5, 6], [5, 6, 8], [6, 7, 9], [4, 6, 7], [5, 7, 9], [3, 6, 7], [5, 5, 7], [6, 8, 11], [3, 5, 6], [8, 9, 12], [4, 7, 8], [7, 8, 10]];
  /* [p, q] côtés de l'angle droit au hasard, puis l'hypoténuse */
  const tirer = (L = TRIPLETS) => { const [a, b, c] = pick(L); return Math.random() < .5 ? [a, b, c] : [b, a, c]; };
  const estRect = (a, b, c) => { const [x, y, z] = [a, b, c].sort((p, q) => p - q); return Math.abs(x * x + y * y - z * z) < 1e-9; };
  /* noms de triangles : la première lettre est le sommet de l'angle droit (ou le sommet opposé au plus grand côté) */
  const NOMS = ['ABC', 'DEF', 'RST', 'KLM', 'EFG', 'MNP', 'GHI', 'UVW', 'PQR', 'IJK'];
  const nom = () => shuffle([...pick(NOMS)]).join('');
  const tr = N => [...N].sort().join('');                    // nom du triangle, dans l'ordre alphabétique
  const co = (p, q) => (p < q ? p + q : q + p);              // nom d'un côté
  const cotes = N => ({ a: co(N[0], N[1]), b: co(N[0], N[2]), h: co(N[1], N[2]) });
  const L2 = s => `$${s}$²`;
  const rac = n => `<span class="gr-rac">√<span>${n}</span></span>`;

  /* ================= Figure : un triangle =================
     fig({ noms: 'ABC' (angle droit en A), a (AB), b (AC), ang (90), rot, flip, mes: { AB: '8 cm' }, droit (codage), hyp (hypoténuse en rouge),
           couleurs: { AB: '#…' }, clic (côtés à toucher : data-p = nom du côté), sansNoms, w, h, m (marge), fs, fond, zone: [x, y, l, h], plus, classe }) */
  function trace(o) {
    const N = o.noms || 'ABC', W = o.w || 320, H = o.h || 200, m = o.m == null ? 44 : o.m, fs = o.fs || 20, Z = o.zone || [0, 0, W, H], ang = (o.ang || 90) * RAD, k = cotes(N);
    let a = o.a || 4, b = o.b || 3;
    const r = Math.max(.5, Math.min(2, b / a)); b = a * r;    // forme lisible, même pour 5-12-13
    const t = (o.rot || 0) * RAD, s = o.flip ? -1 : 1, tourne = ([x, y]) => [s * x * Math.cos(t) - y * Math.sin(t), s * x * Math.sin(t) + y * Math.cos(t)];
    let P = [[0, 0], [a, 0], [b * Math.cos(ang), -b * Math.sin(ang)]].map(tourne);
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), L = Math.max(...xs) - x0, Q = Math.max(...ys) - y0, mx = m + (o.m == null && o.mes ? 18 : 0), e = Math.min((Z[2] - 2 * mx) / L, (Z[3] - 2 * m) / Q);   // plus de place à gauche et à droite pour les longueurs
    P = P.map(p => [Z[0] + (Z[2] - L * e) / 2 + (p[0] - x0) * e, Z[1] + (Z[3] - Q * e) / 2 + (p[1] - y0) * e]);
    const G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], C = {}, mes = {};
    Object.entries(o.couleurs || {}).forEach(([c, v]) => { C[co(...c)] = v; });
    Object.entries(o.mes || {}).forEach(([c, v]) => { mes[co(...c)] = v; });
    if (o.hyp) C[k.h] = ROUGE;
    let bas = `<path d="M${P.map(p => p.map(n1).join(' ')).join(' L')} Z" fill="${o.teinte || '#fff3d6'}"/>`, haut = '';
    const milieux = {};
    [[k.a, P[0], P[1]], [k.b, P[0], P[2]], [k.h, P[1], P[2]]].forEach(([c, p, q]) => {
      const ligne = `x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}" stroke-linecap="round"`, col = C[c] || INK, mi = milieu(p, q), u = vers(p, q);
      let n = [-u[1], u[0]]; if (n[0] * (mi[0] - G[0]) + n[1] * (mi[1] - G[1]) < 0) n = [-n[0], -n[1]];
      milieux[c] = mi;
      bas += o.clic ? `<g class="gr-cote" data-p="${c}" role="button" tabindex="0" aria-label="Côté ${c}"><line ${ligne} stroke="transparent" stroke-width="40"/><line class="gr-trait" ${ligne} stroke="${col}" stroke-width="${C[c] ? 11 : 7}"/></g>` : `<line ${ligne} stroke="${col}" stroke-width="${C[c] ? 5.5 : 3.5}"/>`;
      if (mes[c] != null) {
        const x = String(mes[c]), l = x.length * fs * .27, q2 = sur(mi, n, 8 + Math.abs(n[0]) * l + Math.abs(n[1]) * fs * .55);
        haut += `<text x="${n1(q2[0])}" y="${n1(q2[1] + fs * .34)}" text-anchor="middle" font-size="${fs}" fill="${C[c] || VERT}" stroke="#fff" stroke-width="5" class="ob-mes">${x}</text>`;
      }
    });
    if (o.droit == null ? (o.ang || 90) === 90 : o.droit) bas += MJ.Med.angleDroit(P[0], P[1], P[2], INK, fs * .72);
    if (!o.sansNoms) P.forEach((p, i) => { const q = sur(p, vers(G, p), fs * .85); haut += `<text x="${n1(q[0])}" y="${n1(q[1] + fs * .34)}" text-anchor="middle" font-size="${n1(fs * 1.1)}" fill="${INK}" stroke="#fff" stroke-width="5" class="ob-nom">${N[i]}</text>`; });
    return { s: bas + haut, P, milieux };
  }
  function fig(o) {
    const W = o.w || 320, H = o.h || 200, N = o.noms || 'ABC';
    return `<svg class="ob-fig gr-fig ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="${o.clic ? 'group' : 'img'}" aria-label="${o.aria || `Triangle ${tr(N)}${(o.ang || 90) === 90 && o.droit !== false ? ` rectangle en ${N[0]}` : ''}`}">${o.fond === false ? '' : `<rect width="${W}" height="${H}" rx="10" fill="#fff"/>`}${o.sous || ''}${trace(o).s}${o.plus || ''}</svg>`;
  }
  const pose = () => ({ rot: pick([0, 0, 90, 180, 270, 25, -25, 160]), flip: Math.random() < .5 });
  /* triangle dont on connaît les trois côtés [a, b, c] : tracé à main levée, l'angle dessiné ne dit rien */
  const leve = (N, [a, b, c], u = 'cm', o = {}) => { const k = cotes(N), d = x => `${dec(x)}${u ? ` ${u}` : ''}`; return fig(Object.assign({ noms: N, a, b, ang: pick([85, 88, 92, 95]), droit: false, mes: { [k.a]: d(a), [k.b]: d(b), [k.h]: d(c) } }, pose(), o)); };

  /* ================= Carrés posés sur les côtés =================
     carres({ a, b, txt: [sur a, sur b, sur c], cote: [texte…] (longueurs), carreaux, plein: [bool…], w, h }) */
  const TEINTES = ['#2f7fc4', '#7f9b4b', '#c8553d'];
  function carres(o) {
    const { a, b } = o, W = o.w || 420, H = o.h || 330, m = o.m || 10, e = Math.min((W - 2 * m) / (a + 2 * b), (H - 2 * m) / (2 * a + b)), ox = (W - (a + 2 * b) * e) / 2 + b * e, oy = (H - (2 * a + b) * e) / 2 + (a + b) * e, c = Math.hypot(a, b);
    const p = (x, y) => [ox + x * e, oy + y * e], q = L => 'M' + L.map(z => z.map(n1).join(' ')).join(' L') + ' Z';
    const S = [[p(0, 0), p(a, 0), p(a, a), p(0, a)], [p(0, 0), p(0, -b), p(-b, -b), p(-b, 0)], [p(a, 0), p(0, -b), p(b, -a - b), p(a + b, -a)]], cotesN = [a, b, c], plein = o.plein || [true, true, true];
    let s = '';
    S.forEach((R, i) => {
      s += `<path d="${q(R)}" fill="${plein[i] ? TEINTES[i] : '#fff'}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"${plein[i] ? (i === 2 && o.anime ? ' class="gr-pose"' : '') : ' stroke-dasharray="9 8"'}/>`;
      if (plein[i] && o.carreaux && Number.isInteger(cotesN[i])) { let g = ''; const n = cotesN[i], f = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; for (let j = 1; j < n; j++) [[f(R[0], R[1], j / n), f(R[3], R[2], j / n)], [f(R[1], R[2], j / n), f(R[0], R[3], j / n)]].forEach(([A, B]) => { g += `M${A.map(n1).join(' ')} L${B.map(n1).join(' ')} `; }); s += `<path d="${g}" stroke="#fff" stroke-width="${n > 9 ? 1 : 1.8}" opacity=".6"/>`; }
    });
    s += `<path d="${q([p(0, 0), p(a, 0), p(0, -b)])}" fill="#fff3d6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${MJ.Med.angleDroit(p(0, 0), p(a, 0), p(0, -b), INK, Math.min(12, e * a * .3))}`;
    (o.txt || []).forEach((t, i) => { if (t == null) return; const R = S[i], x = (R[0][0] + R[2][0]) / 2, y = (R[0][1] + R[2][1]) / 2, fs = Math.max(o.mini || 15, Math.min(40, cotesN[i] * e * .42)); s += `<text x="${n1(x)}" y="${n1(y + fs * .34)}" text-anchor="middle" font-size="${n1(fs)}" fill="${plein[i] ? '#fff' : ROUGE}" stroke="${plein[i] ? INK : '#fff'}" stroke-width="${n1(fs * .2)}" class="ob-mes">${t}</text>`; });
    return `<svg class="ob-fig gr-carres ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Un triangle rectangle avec un carré sur chaque côté">${o.fond === false ? '' : `<rect width="${W}" height="${H}" rx="10" fill="#fff"/>`}${s}</svg>`;
  }

  /* Le puzzle des deux carrés de côté a + b */
  function puzzle() {
    const a = 50, b = 80, n = a + b, y = 14, t = (x, z, s, c = '#fff') => `<text x="${x}" y="${z}" text-anchor="middle" font-size="22" fill="${c}" stroke="${INK}" stroke-width="4" class="ob-mes">${s}</text>`, tri = (...P) => `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="#f6c445" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const G = 20, D = 200;
    return `<svg class="ob-fig gr-puzzle" viewBox="0 0 350 164" role="img" aria-label="Deux grands carrés identiques : à gauche il reste a² et b², à droite il reste c²"><rect width="350" height="164" rx="10" fill="#fff"/>
      <rect x="${G}" y="${y}" width="${a}" height="${a}" fill="${TEINTES[0]}"/><rect x="${G + a}" y="${y + a}" width="${b}" height="${b}" fill="${TEINTES[1]}"/>
      ${tri([G + a, y], [G + n, y], [G + n, y + a])}${tri([G + a, y], [G + a, y + a], [G + n, y + a])}${tri([G, y + a], [G + a, y + a], [G, y + n])}${tri([G + a, y + a], [G + a, y + n], [G, y + n])}
      <rect x="${D}" y="${y}" width="${n}" height="${n}" fill="${TEINTES[2]}"/>${tri([D, y], [D + a, y], [D, y + b])}${tri([D + a, y], [D + n, y], [D + n, y + a])}${tri([D + n, y + a], [D + n, y + n], [D + b, y + n])}${tri([D + b, y + n], [D, y + n], [D, y + b])}
      <path d="M${G} ${y} h${n} v${n} h-${n} Z M${D} ${y} h${n} v${n} h-${n} Z" fill="none" stroke="${INK}" stroke-width="3.5"/>${t(G + a / 2, y + a / 2 + 8, 'a²')}${t(G + a + b / 2, y + a + b / 2 + 8, 'b²')}${t(D + n / 2, y + n / 2 + 8, 'c²')}<text x="175" y="${y + n / 2 + 10}" text-anchor="middle" font-size="28" fill="${INK}" class="ob-mes">=</text></svg>`;
  }

  /* ================= Réponses tapées ================= */
  const long = (x, msgs = {}) => MJ.Aire.nb(x, msgs, { genre: 'L' }), aire = (x, msgs = {}) => MJ.Aire.nb(x, msgs, { genre: 'A' });
  const nb = (x, msgs = {}) => MJ.Aire.nb(x, msgs);
  const seg = (s, msg) => { const n = nota(`[${s}]`, s); return { rep: `[${s}]`, check: v => { const r = n.check(v); return r.ok || !msg ? r : { ok: false, msg }; } }; };
  /* égalité de Pythagore : BC² = AB² + AC², dans tous les ordres, ou écrite avec une soustraction ; ² = ^2 = 2 */
  function egalite(N) {
    const k = cotes(N), rep = `${k.h}² = ${k.a}² + ${k.b}²`;
    return { rep, check: s => {
      const t = String(s || '').toUpperCase().replace(/[−–]/g, '-').replace(/²|\^2|\*\*2/g, '2').replace(/[\s\u00a0\u202f[\]()]/g, ''), P = t.split('=');
      if (P.length !== 2 || !P[0] || !P[1]) return { ok: false, msg: 'Écris une égalité avec le signe =.' };
      if (/[A-Z]{2}(?!2)/.test(t)) return { ok: false, msg: 'Chaque longueur doit être au carré.' };
      if (!P.every(x => /^[+-]?[A-Z]{2}2([+-][A-Z]{2}2)*$/.test(x))) return { ok: false, msg: `Écris par exemple ${rep.replace(/[A-Z]{2}/g, () => 'XY')}, avec les lettres de la figure.` };
      const v = {};
      P.forEach((x, i) => (x.match(/[+-]?[A-Z]{2}2/g)).forEach(m => { const g = m[0] === '-' ? -1 : 1, c = co(...m.replace(/^[+-]/, '')); v[c] = (v[c] || 0) + g * (i ? -1 : 1); }));
      const e = v[k.h];
      if (Object.keys(v).length === 3 && Math.abs(e) === 1 && v[k.a] === -e && v[k.b] === -e) return { ok: true };
      return { ok: false, msg: Object.keys(v).some(c => ![k.a, k.b, k.h].includes(c)) ? 'Utilise les trois côtés de la figure.' : 'Le côté tout seul, c’est l’hypoténuse : le côté opposé à l’angle droit.' };
    } };
  }
  /* valeur exacte √n : √28, V28, racine de 28, sqrt(28) */
  const racine = (n, msgs = {}) => ({ rep: `√${n}`, check: s => {
    const t = normTexte(String(s || '').replace(/√/g, ' racine ')).replace(/\b(carree|de|cm|m)\b/g, '').replace(/ /g, ''), m = t.match(/^(racine|v|rac|sqrt)(\d+)$/);
    if (m) return +m[2] === n ? { ok: true } : { ok: false, msg: msgs[+m[2]] || '' };
    const x = MJ.U.lireNombre(s);
    if (x && x.n === n * x.d) return { ok: false, msg: 'Ça, c’est le carré de la longueur : prends la racine carrée.' };
    if (x && Math.abs(x.n / x.d - Math.sqrt(n)) < .06) return { ok: false, msg: 'C’est une valeur approchée : écris la valeur exacte avec √.' };
    return { ok: false, msg: 'Écris la valeur exacte avec le signe √.' };
  } });

  /* ================= Phrases vraies ou fausses ================= */
  const DITS = {
    th: [
      ['L’hypoténuse est toujours le plus long côté d’un triangle rectangle.', true, 'Elle est opposée à l’angle droit, le plus grand des trois angles.'],
      ['L’hypoténuse est le côté opposé à l’angle droit.', true, 'C’est la définition.'],
      ['Le théorème de Pythagore marche dans tous les triangles.', false, 'Il faut un triangle rectangle.'],
      ['L’hypoténuse est toujours le côté du bas.', false, 'Peu importe la position : elle est en face de l’angle droit.'],
      ['L’hypoténuse touche l’angle droit.', false, 'Elle est en face de l’angle droit, elle ne le touche pas.']
    ],
    rec: [
      ['Pour utiliser la réciproque, il faut connaître les trois côtés.', true, 'On compare le carré du plus grand côté et la somme des deux autres carrés.'],
      ['On compare toujours avec le carré du plus grand côté.', true, 'Si le triangle est rectangle, l’hypoténuse est le plus grand côté.'],
      ['Quand une propriété est vraie, sa contraposée est vraie.', true, 'C’est toujours le cas. La réciproque, elle, peut être fausse.'],
      ['Quand une propriété est vraie, sa réciproque est toujours vraie.', false, 'Un chien est un animal, mais un animal n’est pas toujours un chien.'],
      ['On peut prouver qu’un triangle est rectangle en regardant la figure.', false, 'Il faut une preuve : on calcule les carrés des côtés.']
    ]
  };

  MJ.Pyth = { INK, ROUGE, VERT, TEINTES, TRIPLETS, SIMPLES, RATES, tirer, estRect, NOMS, nom, tr, co, cotes, L2, rac, trace, fig, pose, leve, carres, puzzle, long, aire, nb, seg, egalite, racine, DITS };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quel énoncé utiliser ? ---------- */
  C.triCategories = [
    { id: 'th', label: 'Théorème', hint: 'calculer une longueur' },
    { id: 'rec', label: 'Réciproque', hint: 'prouver : rectangle' },
    { id: 'con', label: 'Contraposée', hint: 'prouver : pas rectangle' }
  ];
  const PETIT = { w: 160, h: 112, m: 31, fs: 19, fond: false, sansNoms: true, classe: 'gr-mini' };
  const PHRASES = {
    th: [['Triangle rectangle : je connais deux côtés, je cherche le troisième.', 'On cherche une longueur'], ['Quelle est la longueur du raccourci en diagonale ?', 'On cherche une longueur'], ['À quelle hauteur l’échelle touche-t-elle le mur ?', 'On cherche une longueur'], ['Le triangle est rectangle, donc BC² = AB² + AC².', 'On part d’un triangle rectangle']],
    rec: [['Trois côtés connus : le carré du plus grand est égal à la somme des deux autres carrés.', 'L’égalité est vraie'], ['36 + 64 = 100, donc l’angle est droit !', 'L’égalité prouve l’angle droit'], ['5² = 3² + 4² : que dire du triangle ?', '25 = 9 + 16, l’égalité est vraie']],
    con: [['Trois côtés connus : le carré du plus grand n’est pas égal à la somme des deux autres carrés.', 'L’égalité est fausse'], ['4² ≠ 2² + 3² : que dire du triangle ?', '16 ≠ 4 + 9, l’égalité est fausse'], ['81 ≠ 85, donc les murs ne sont pas perpendiculaires.', 'Les deux nombres sont différents']]
  };
  const FIN = { th: 'c’est le théorème de Pythagore.', rec: 'c’est la réciproque.', con: 'c’est la contraposée.' };
  C.triItems = function (count = 12) {
    const items = [], add = (cat, html, w) => items.push({ cat, html, why: `${w} : ${FIN[cat]}` });
    Object.keys(PHRASES).forEach(c => shuffle(PHRASES[c]).slice(0, 2).forEach(([t, w]) => add(c, `<span class="gr-dit">${t}</span>`, w)));
    shuffle(SIMPLES).slice(0, 2).forEach(([a, b, c], i) => add('th', fig(Object.assign({}, PETIT, { a, b, flip: i === 0, mes: i ? { AB: a, AC: b, BC: '?' } : { AB: a, AC: '?', BC: c } })), 'L’angle droit est codé et on cherche une longueur'));
    shuffle([[3, 4, 5], [6, 8, 10]]).forEach(([a, b, c], i) => add('rec', leve('ABC', [a, b, c], '', Object.assign({}, PETIT, { rot: 0, flip: i === 0 })), `${a}² + ${b}² = ${a * a + b * b} = ${c}²`));
    shuffle([[2, 3, 4], [4, 5, 6], [5, 6, 8]]).slice(0, 2).forEach(([a, b, c], i) => add('con', leve('ABC', [a, b, c], '', Object.assign({}, PETIT, { rot: 0, flip: i === 0 })), `${a}² + ${b}² = ${a * a + b * b}, mais ${c}² = ${c * c}`));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Toutes les jarres sont pleines !', parfait: 'Sans aucune erreur : Pythagore serait fier de toi !', reste: 'Tablettes', unite: 'tablette',
    consigne: 'Quel énoncé faut-il utiliser ? Glisse chaque tablette dans la bonne jarre.', choisir: 'Choisis maintenant une jarre.', rate: 'Pas cette jarre !', nomCible: 'Jarre'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = t => { const n = String(t).replace(/<[^>]*>/g, '').length; return `<span class="gr-bul${n > 7 ? ' gr-petit' : ''}">${t}</span>`; };
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(f => f !== String(bon))).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const Q = (t, f = '') => `<div class="gr-bul-q">${f}<span>${T(t)}</span></div>`;
  const B = o => fig(Object.assign({ w: 300, h: 180, m: 40, fs: 26, classe: 'gr-fig-bul' }, o));
  const oui = (ok, a = 'vrai', c = 'faux') => choix(ok ? a : c, [a, c]);
  const quelHyp = o => () => { const N = nom(), k = cotes(N); return { q: Q(o.droit === false ? `Rectangle en $${N[0]}$. L’hypoténuse ?` : 'L’hypoténuse ?', B(Object.assign({ noms: N, a: 4, b: 3 }, pose(), o))), why: `L’hypoténuse [${k.h}] est en face de l’angle droit.`, choices: choix(T(`$[${k.h}]$`), [T(`$[${k.a}]$`), T(`$[${k.b}]$`)]) }; };
  const QB = [
    quelHyp({}), quelHyp({ droit: false }),
    () => { const N = nom(), k = cotes(N); return { q: Q(`${L2(k.h)} = ?`, B(Object.assign({ noms: N, a: 4, b: 3 }, pose()))), why: `Égalité de Pythagore : ${k.h}² = ${k.a}² + ${k.b}².`, choices: choix(T(`${L2(k.a)} + ${L2(k.b)}`), [T(`${L2(k.a)} − ${L2(k.b)}`), T(`$${k.a}$ + $${k.b}$`)]) }; },
    ...[0, 1].map(() => () => { const [p, q, c] = tirer(SIMPLES); return { q: Q('Longueur « ? »', B({ a: p, b: q, sansNoms: true, mes: { AB: `${p} m`, AC: `${q} m`, BC: '?' } })), why: `${p * p} + ${q * q} = ${c * c}, et √${c * c} = ${c}.`, choices: choix(`${c} m`, [`${p + q} m`, `${c + 1} m`, `${c * c} m`, `${Math.abs(p - q)} m`]) }; }),
    ...[0, 1].map(() => () => { const [p, q, c] = tirer(SIMPLES); return { q: Q('Longueur « ? »', B({ a: p, b: q, sansNoms: true, mes: { AB: '?', AC: `${q} m`, BC: `${c} m` } })), why: `${c * c} − ${q * q} = ${p * p}, et √${p * p} = ${p}.`, choices: choix(`${p} m`, [`${c - q} m`, `${c + q} m`, `${p + 1} m`, `${p * p} m`]) }; }),
    () => { const [p, q] = pick([[2, 3], [1, 4], [2, 5], [3, 5], [1, 2]]), n = p * p + q * q; return { q: Q('Valeur exacte de « ? »', B({ a: q, b: p, sansNoms: true, mes: { AB: `${q}`, AC: `${p}`, BC: '?' } })), why: `${p * p} + ${q * q} = ${n} : la longueur exacte est √${n}.`, choices: choix(rac(n), [n, p + q, rac(p + q), rac(n + 1)]) }; },
    () => { const n = rand(4, 12); return { q: Q(`${rac(n * n)} = ?`), why: `${n} × ${n} = ${n * n}.`, choices: choix(n, [n + 1, n - 1, n * 2, n + 2]) }; },
    () => { const n = rand(5, 12); return { q: Q(`${n}² = ?`), why: `${n} × ${n} = ${n * n}.`, choices: choix(n * n, [2 * n, n * n + n, n * n - n, (n + 1) ** 2]) }; },
    ...[true, false].map(ok => () => { const t = ok ? pick(SIMPLES.slice(0, 2)) : pick(RATES.slice(0, 5)), [p, q, c] = t; return { q: Q('Triangle rectangle ?', leve('ABC', t, '', { w: 300, h: 180, m: 40, fs: 26, sansNoms: true, classe: 'gr-fig-bul', rot: 0 })), why: `${p}² + ${q}² = ${p * p + q * q} et ${c}² = ${c * c} : ${ok ? 'il est rectangle.' : 'il n’est pas rectangle.'}`, choices: oui(ok, 'oui', 'non') }; }),
    () => { const [t, r, w] = pick([['On calcule une longueur avec…', 'le théorème', 'Dans un triangle rectangle, le théorème donne la longueur manquante.'], ['On prouve qu’un triangle est rectangle avec…', 'la réciproque', 'L’égalité est vraie : réciproque.'], ['On prouve qu’un triangle n’est pas rectangle avec…', 'la contraposée', 'L’égalité est fausse : contraposée.']]); return { q: Q(t), why: w, choices: choix(r, ['le théorème', 'la réciproque', 'la contraposée']) }; },
    ...['th', 'th', 'rec'].map(k => () => { const [t, ok, w] = pick(DITS[k].filter(x => x[0].length < 68)); return { q: Q(t), why: w, choices: oui(ok) }; })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles de la mer Égée', intro: 'Une question apparaît en haut. Vise avec la corne la bulle qui porte la bonne réponse.', feu: '🐚 Souffler !', perdu: 'La corne est fêlée !', fini: 'La mer se calme !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire, et AB = BA.';
  C.touches = [{ texte: '√', ajoute: '√' }, { texte: '²', ajoute: '²' }, { texte: '=', ajoute: ' = ' }, { texte: '+', ajoute: ' + ' }];

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch04'] = C;
})(window.MJ);
