/* L’Archipel décroché · 6e, période 5 (chapitres 17 à 20).
   L’orage a cassé une île volante. L’élève rallume le phare, repêche les morceaux au grappin (dans l’ordre qu’il veut), choisit où les arrimer, puis répare chacun d’eux.
   Demi-droite graduée = ch. 17 (le phare et les quatre lancers de grappin), proportionnalité et pourcentages = ch. 18 (marché), quadrilatères = ch. 19 (voilerie), pavé droit et volume = ch. 20 (citernes) ; le Cœur de vent mêle les quatre.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h, frac } = U, E = MJ.Escape, { champ, bouton, svg, EPREUVES, serie } = E, FAIT = E.fait, fr = E.fr, C = E.COUL;
  /* Tous les sons sont faits pour ce jeu (outil sons-archipel.py) */
  E.bruits(Object.fromEntries(['phare', 'prise', 'arrimage', 'caisse', 'carte', 'ballons', 'voiles', 'mat', 'trace', 'patron', 'cubes', 'eau', 'coeur', 'depart', 'final', 'reveil', 'porte', 'foudre', 'alerte'].map(n => [n, `archipel/${n}.mp3`])));
  E.familles({ vent: 'archipel/f-vent.mp3', orgue: 'archipel/f-orgue.mp3', bois: 'archipel/f-bois.mp3', goutte: 'archipel/f-goutte.mp3' }, () => ({ marche: ['orgue', 'bois'], voilerie: ['bois', 'vent'], citernes: ['goutte', 'vent'], coeur: ['goutte', 'orgue'] })[E.etat() && E.etat().lieu] || ['vent', 'bois']);
  E.fonds(Object.fromEntries([['orage', .24], ['ciel', .24], ['marche', .2], ['voilerie', .24], ['citernes', .26], ['coeur', .22]].map(([n, v]) => [n, [`archipel/fond-${n}.mp3`, 29.0909, v]])));

  /* ---------- Petits outils ---------- */
  const div = (html, cl = '') => h('div', { class: cl, html }), p = (html, cl = '') => h('p', { class: cl, html });
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#fff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const poly = (Q, f, c = C.trait, w = 3, plus = '') => `<path d="M${Q.map(q => q.map(z => +z.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 2.6, ...o }), s_ = n => n > 1 ? 's' : '';
  const net_ = t => t.replace(/\s*(€|%|plumes?|litres?|k?m|cm|dm|[dc]?m[³3]|cubes?|couches?|faces?|sommets?|arêtes?)\s*$/i, '');
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(net_(c.v), vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  const ligne = (...a) => h('div', { class: 'ligne' }, ...a.map(q => typeof q === 'string' ? h('span', { html: q }) : q));
  const deux = (a, b) => h('div', { class: 'deux large' }, a, b);
  const montrer = el => { E.typo(el); setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); };
  const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches, petit = () => innerWidth < 700;
  const r2 = x => Math.round(x * 1000) / 1000, liste = (L, d) => r2(L.reduce((a, b) => a + b, d || 0));

  /* ---------- Demi-droite graduée : de, pas, n intervalles ; etiq(i) = nombre écrit ou null ; on touche une graduation (ou flèches puis Entrée) ---------- */
  const axe = ({ de = 0, pas, n, etiq, fort = () => false, dessus = () => '', clic, aria, H = 190, y = 118, phare }) => {
    const W = petit() ? 480 : 820, X = i => 42 + i * (W - 96) / n, fig = div('', 'figure axe-g'); let cur = 0, vise = false;
    const peindre = () => {
      fig.innerHTML = svg(`0 0 ${W} ${H}`, `<rect width="${W}" height="${H}" rx="16" fill="#2b2f6b"/><path d="M0 ${H - 34}q40-22 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0v60H0z" fill="#6d6fb0" opacity=".45"/>` + (de ? seg([10, y], [22, y], '#fff3da', 5, 'stroke-dasharray="2 9"') : '') + seg([de ? 30 : 42, y], [W - 22, y], '#fff3da', 5) + `<path d="M${W - 8} ${y}l-18-9v18z" fill="#fff3da"/>`
        + Array.from({ length: n + 1 }, (_, i) => { const t = etiq(i), f = t != null || fort(i); return seg([X(i), y - (f ? 15 : 9)], [X(i), y + (f ? 15 : 9)], !de && !i ? '#ffc857' : '#fff3da', f ? 5 : 3) + (t != null ? tx(X(i), y + 42, t, petit() ? 22 : 26, !de && !i ? '#ffc857' : '#fff') : ''); }).join('')
        + dessus(X, y) + (vise ? `<circle cx="${X(cur)}" cy="${y}" r="15" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>` : ''), aria, clic ? 'vise' : '');
      if (clic) { fig.firstChild.setAttribute('tabindex', '0'); fig.firstChild.setAttribute('role', 'application'); }
    };
    if (clic) {
      const borne = i => Math.max(0, Math.min(n, Math.round(i)));
      fig.addEventListener('click', e => { const s = fig.querySelector('svg'), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); vise = false; clic(borne((q.x - 42) / (W - 96) * n)); });
      fig.addEventListener('keydown', e => { const m = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (m) { e.preventDefault(); vise = true; cur = borne(cur + m); peindre(); fig.firstChild.focus(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clic(cur); fig.firstChild.focus(); } });
    }
    peindre(); return { fig, peindre };
  };
  const balise = (x, y, t, c = '#e5484d') => `<path d="M${x} ${y - 4}l-15-26a17 17 0 1 1 30 0z" fill="${c}" stroke="#fff" stroke-width="2.5"/>${tx(x, y - 31, t, 20)}`;
  const miniphare = (x, y) => `<g transform="translate(${x} ${y - 6}) scale(.27)"><path d="M-46 0L-32-206h64L46 0Z" fill="#fff" stroke="#1b1a3a" stroke-width="10"/><path d="M-42-40l4-50h76l4 50zM-35-130l4-50h62l4 50z" fill="#e5484d"/><rect x="-28" y="-262" width="56" height="52" fill="#ffe98a" stroke="#1b1a3a" stroke-width="10"/><path d="M-38-262Q0-320 38-262Z" fill="#e5484d" stroke="#1b1a3a" stroke-width="10"/></g>`;
  const ilot = (x, y, c = '#7be0a6') => `<path d="M${x - 30} ${y - 26}q30-16 60 0-14 22-30 22t-30-22z" fill="${c}" stroke="#1b1a3a" stroke-width="3"/><path d="M${x - 9} ${y - 32}v-16h18v16z" fill="#fff3da" stroke="#1b1a3a" stroke-width="2.5"/><path d="M${x - 14} ${y - 47}l14-13 14 13z" fill="#e5484d" stroke="#1b1a3a" stroke-width="2.5"/>`;
  const corde = (X, y, a, b, t, c = '#ffc857') => `<path d="M${X(a)} ${y - 46}Q${(X(a) + X(b)) / 2} ${y - 92} ${X(b)} ${y - 46}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="10 6"/>` + (t ? tx((X(a) + X(b)) / 2, y - 78, t, 24, c) : '');

  /* ---------- Quadrilatères codés : points, angles droits et marques de longueurs égales ---------- */
  const quad = (Q, { c = '#8fe0ff', angles = [], marques = [], k = 15, w = 4 } = {}) => {
    const u = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    return poly(Q, c, C.trait, w) + angles.map(i => { const a = Q[i], e = u(a, Q[(i + 1) % 4]), f = u(a, Q[(i + 3) % 4]); return `<path d="M${a[0] + e[0] * k} ${a[1] + e[1] * k}L${a[0] + (e[0] + f[0]) * k} ${a[1] + (e[1] + f[1]) * k}L${a[0] + f[0] * k} ${a[1] + f[1] * k}" fill="none" stroke="#a31f3a" stroke-width="3"/>`; }).join('')
      + marques.map((m, i) => { if (!m) return ''; const a = Q[i], b = Q[(i + 1) % 4], e = u(a, b), M = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return Array.from({ length: m }, (_, j) => { const d = (j - (m - 1) / 2) * 6, x = M[0] + e[0] * d, y = M[1] + e[1] * d; return seg([x - e[1] * 8 + e[0] * 3, y + e[0] * 8 + e[1] * 3], [x + e[1] * 8 - e[0] * 3, y - e[0] * 8 - e[1] * 3], C.trait, 3); }).join(''); }).join('');
  };
  const tourner = (Q, a) => { const t = a * Math.PI / 180; return Q.map(([x, y]) => [80 + (x - 80) * Math.cos(t) - (y - 65) * Math.sin(t), 65 + (x - 80) * Math.sin(t) + (y - 65) * Math.cos(t)]); };
  const VOILES = {
    rect: { Q: [[24, 32], [136, 32], [136, 98], [24, 98]], angles: [0, 1, 2, 3], marques: [1, 2, 1, 2], r: 1 }, rect2: { Q: tourner([[28, 42], [132, 42], [132, 88], [28, 88]], -28), angles: [0, 1, 2, 3], r: 1 },
    los: { Q: [[80, 24], [146, 65], [80, 106], [14, 65]], marques: [1, 1, 1, 1], l: 1 }, los2: { Q: [[20, 96], [52, 34], [122, 34], [90, 96]].map(([x, y]) => [x + 8, y]), marques: [1, 1, 1, 1], l: 1 },
    car: { Q: [[38, 23], [122, 23], [122, 107], [38, 107]], angles: [0, 1, 2, 3], marques: [1, 1, 1, 1], r: 1, l: 1 }, car2: { Q: tourner([[43, 28], [117, 28], [117, 102], [43, 102]], 45), angles: [0, 1, 2, 3], marques: [1, 1, 1, 1], r: 1, l: 1 },
    trap: { Q: [[30, 30], [100, 30], [138, 100], [30, 100]], angles: [0, 3] }, cerf: { Q: [[80, 10], [122, 46], [80, 122], [38, 46]], marques: [1, 2, 2, 1] }
  };

  /* ---------- Pavés droits ---------- */
  const cubes = (L, l, H, n) => { const e = Math.min(40, 300 / (L + l)), P = (x, y, z) => [250 + (x - y) * e * .87, 46 + H * e + (x + y) * e * .5 - z * e], A = [[0, 0, 0], [L, 0, 0], [L, l, 0], [0, l, 0], [0, 0, H], [L, 0, H], [L, l, H], [0, l, H]].map(a => P(...a)); let s = [[0, 1], [0, 3], [0, 4]].map(([a, b]) => seg(A[a], A[b], '#9fb4e8', 2.5, 'stroke-dasharray="6 7"')).join('');
    for (let z = 0; z < n; z++) for (let x = 0; x < L; x++) for (let y = 0; y < l; y++) if (z === n - 1 || x === L - 1 || y === l - 1) s += `<g class="${z === n - 1 ? 'pose' : ''}">${poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#ffffff', '#6277b5', 1.8)}${poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#a9c3ec', '#6277b5', 1.8)}${poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#d3e2fa', '#6277b5', 1.8)}</g>`;
    s += [[1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [7, 4], [1, 5], [2, 6], [3, 7]].map(([a, b]) => seg(A[a], A[b], '#ffc857', 3)).join(''); const m = (a, b, dx, dy, t) => tx((A[a][0] + A[b][0]) / 2 + dx, (A[a][1] + A[b][1]) / 2 + dy, t, 25, '#ffe9b8');
    return svg(`0 0 500 ${Math.round(A[2][1] + 44)}`, s + m(1, 2, 40, 22, `${l} m`) + m(3, 2, -34, 26, `${L} m`) + m(3, 7, -36, 8, `${H} m`), `Nacelle de ${L} m sur ${l} m sur ${H} m, avec ${n} couche${s_(n)} de cubes`); };
  const pave = (L, l, H, [a, b, c], col = '#8fe0ff') => { const k = 62 / Math.max(L, l, H) * 1.25, w = L * k, d = l * k * .5, e = H * k, x = 84 - (w + d) / 2, y = 62 + (e + d) / 2 - 8; return poly([[x, y], [x + w, y], [x + w, y - e], [x, y - e]], col, C.trait, 3) + poly([[x + w, y], [x + w + d, y - d], [x + w + d, y - e - d], [x + w, y - e]], '#4f9fd0', C.trait, 3) + poly([[x, y - e], [x + w, y - e], [x + w + d, y - e - d], [x + d, y - e - d]], '#e4faff', C.trait, 3) + tx(x + w / 2, y + 21, a, 17) + tx(x + w + d / 2 + 6, y - d / 2 + 18, b, 17, '#fff', 'start') + tx(x - 5, y - e / 2 + 6, c, 17, '#fff', 'end'); };
  const RECIP = [
    { v: 6, n: '2 dm × 3 dm × 1 dm', d: () => pave(3, 2, 1, ['3 dm', '2 dm', '1 dm']), a: '2 × 3 × 1 = 6 dm³, donc 6 L' }, { v: 8, n: 'Cube de 2 dm d’arête', d: () => pave(2, 2, 2, ['2 dm', '2 dm', '2 dm']), a: '2 × 2 × 2 = 8 dm³, donc 8 L' },
    { v: 1, n: 'Cube de 10 cm d’arête', d: () => pave(1, 1, 1, ['10 cm', '10 cm', '10 cm']), a: '10 cm = 1 dm : 1 dm³, donc 1 L' }, { v: 2, n: '20 cm × 10 cm × 10 cm', d: () => pave(2, 1, 1, ['20 cm', '10 cm', '10 cm']), a: '2 dm × 1 dm × 1 dm = 2 dm³, donc 2 L' },
    { v: 3, n: '3 000 cm³', a: '1 000 cm³ = 1 L, donc 3 L' }, { v: 5, n: '5 L', a: '5 L' }, { v: 4, n: '4 dm³', a: '1 dm³ = 1 L, donc 4 L' }, { v: 7, n: '7 dm³', a: '7 L' }
  ];
  const cruche = t => `<path d="M58 18h52v14q26 16 26 50 0 32-22 40H54q-22-8-22-40 0-34 26-50z" fill="#8fe0ff" stroke="${C.trait}" stroke-width="4"/><path d="M34 72q25-12 50 0t50 0l2 10q0 32-22 40H54q-22-8-22-40z" fill="#2f93c4"/><rect x="52" y="10" width="64" height="12" rx="5" fill="#c98a52" stroke="${C.trait}" stroke-width="3"/>` + tx(84, 100, t, 23);

  const FR = { 6: [[1, 2, 3], [1, 3, 2], [2, 3, 4], [5, 6, 5], [7, 6, 7], [4, 3, 8], [3, 2, 9], [5, 3, 10]], 4: [[1, 2, 2], [3, 4, 3], [5, 4, 5], [3, 2, 6], [7, 4, 7]] };
  const ROUTES = [[[3, 4], [2, 2, 2]], [[4, 2], [3, 5]], [[3, 2], [4, 3]], [[5, 3], [2, 4]], [[2, 3, 4], [4, 4]]];
  const GR = { rect: [[[2, 5], [6, 7], [8, 3], [4, 1]], [[2, 3], [8, 5], [9, 2], [3, 0]], [[1, 4], [5, 2], [7, 6], [3, 8]]], los: [[[10, 6], [5, 6], [2, 2], [7, 2]], [[11, 4], [6, 6], [1, 4], [6, 2]], [[10, 2], [7, 6], [2, 6], [5, 2]]], car: [[[9, 5], [5, 7], [3, 3], [7, 1]], [[8, 6], [4, 6], [4, 2], [8, 2]], [[10, 4], [6, 8], [2, 4], [6, 0]], [[7, 7], [3, 5], [5, 1], [9, 3]]] };
  const DIAG = { rectangle: [1, 0, 1], losange: [0, 1, 1], carré: [1, 1, 1] };

  /* ---------- Étapes : chaque réponse juste fait apparaître la suite ---------- */
  const avance = (ctx, max) => { const e = ctx.etat; e.n = e.n || 0; return { n: () => e.n, plus: () => { e.n++; ctx.garder(); return e.n >= max; } }; };

  const ENIGMES = [
    /* ================= Le phare : ch. 17 ================= */
    {
      id: 'phare', ch: 17, titre: 'Rallumer le phare', partie: 'Lire une abscisse',
      tirage: R => { const n = R.un([4, 5, 10]), u = n === 10 ? 2 : 3, L = R.melange(Array.from({ length: n * u - 1 }, (_, i) => i + 1).filter(i => i % n)).slice(0, 12); let T = L.slice(0, 3); if (T.every(i => i < n)) T[2] = n + 1; return { n, u, T: T.filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b) }; },
      consigne: 'L’orage a déplacé les trois lentilles sur leur rail. Lis l’abscisse de chacune : le mécanisme les remettra en place.',
      rendu({ d, zone, ok, non }) {
        const N = ['A', 'B', 'C'], a = axe({ pas: 1 / d.n, n: d.n * d.u, etiq: i => i % d.n ? null : fr(i / d.n), aria: `Rail gradué de 0 à ${d.u}, chaque unité partagée en ${d.n}`, dessus: (X, y) => d.T.map((i, j) => balise(X(i), y, N[j], ['#e5484d', '#3f8fd0', '#2f9a66'][j])).join('') });
        const c = d.T.map((_, i) => nb('Abscisse de ' + N[i], { large: 3.2 })); zone.append(a.fig, ligne(...c.flatMap((q, i) => [h('span', { class: 'champ-bloc' }, `${N[i]} (`, q.el, ')')])));
        valider(zone, c, d.T.map(i => r2(i / d.n)), 'Tourner la clé', () => ok('Les lentilles sont alignées. Le phare se rallume !'), () => non(`Entre 0 et 1, compte les intervalles : il y en a ${d.n}. Combien vaut un seul intervalle ?`));
      },
      rappel: '<p>On cherche d’abord ce que vaut <b>un intervalle</b>. Si l’unité est partagée en 10, un intervalle vaut 1 ÷ 10 = 0,1. En 5 : 0,2. En 4 : 0,25.</p><p>Ensuite, on compte les intervalles jusqu’au point.</p>',
      pouce: d => `<p>1 ÷ ${d.n} = ${fr(1 / d.n)} : un intervalle vaut ${fr(1 / d.n)}.</p>`,
      solution: d => `<p>${d.T.map((i, j) => `${'ABC'[j]}(<b>${fr(r2(i / d.n))}</b>)`).join(', ')}.</p>`,
      victoire: 'De la lumière ! Regarde, là-bas : les morceaux de l’île !', apres: 'Le phare éclaire tout le ciel.'
    },
    /* ================= Les lancers de grappin : ch. 17 ================= */
    {
      id: 'prise-marche', m: 'marche', ch: 17, titre: 'Grappin sur le marché', partie: 'Distance entre deux points',
      tirage: R => { const a = R.un([1.5, 2.5, 3.5]); return { a, b: a + R.un([3.5, 4, 4.5, 5, 5.5]) }; },
      consigne: d => h('span', { html: `Le phare est à l’abscisse <b>${fr(d.a)}</b>. Le marché dérive à l’abscisse <b>${fr(d.b)}</b>. L’unité est le kilomètre.` }),
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 2), bas = h('div', { class: 'zone' });
        const a = axe({ pas: .5, n: 20, etiq: i => i % 2 ? null : i / 2, aria: 'Demi-droite graduée de 0 à 10, de 0,5 en 0,5', dessus: (X, y) => miniphare(X(d.a * 2), y) + (e.n() ? ilot(X(d.b * 2), y) + corde(X, y, d.a * 2, d.b * 2, '? km') : ''), clic: i => { if (e.n()) return; if (i === d.b * 2) { e.plus(); a.peindre(); bien('Cible verrouillée !'); suite(); } else non(`Tu as visé ${fr(i / 2)}. Ici, un intervalle vaut 0,5.`); } });
        const suite = () => { bas.replaceChildren(); if (!e.n()) return bas.append(p('Vise : touche la graduation où se trouve le marché.', 'etapes')); const c = nb('Longueur de la corde', { unite: 'km', large: 3 }); bas.append(ligne('Longueur de corde entre le phare et le marché :', c.el)); valider(bas, [c], [d.b - d.a], 'Lancer le grappin', () => ok(`${fr(d.b)} − ${fr(d.a)} = ${fr(d.b - d.a)}. Le grappin s’accroche !`), () => non('La distance, c’est la plus grande abscisse moins la plus petite.')); montrer(bas); };
        zone.append(a.fig, bas); suite();
      },
      rappel: '<p>Sur une demi-droite graduée, la <b>distance</b> entre deux points est la différence entre la plus grande et la plus petite abscisse.</p><p>Du km 3 au km 8,5 : 8,5 − 3 = 5,5 km.</p>',
      pouce: d => `<p>Va de ${fr(d.a)} à ${Math.ceil(d.a)}, puis de ${Math.ceil(d.a)} à ${fr(d.b)}. Ajoute les deux bonds.</p>`,
      solution: d => `<p>Le marché est à <b>${fr(d.b)}</b>. Corde : ${fr(d.b)} − ${fr(d.a)} = <b>${fr(d.b - d.a)} km</b>.</p>`, victoire: 'Je le tiens ! Tire, tire !', apres: 'Le marché est bien arrimé.'
    },
    {
      id: 'prise-voilerie', m: 'voilerie', ch: 17, titre: 'Grappin sur la voilerie', partie: 'Placer une fraction',
      tirage: R => { const q = R.un([6, 6, 4]); return { q, L: R.melange(FR[q]).slice(0, 3) }; },
      consigne: 'La voilerie est grande : il faut trois crochets sur la même corde. Place chacun d’eux à la bonne fraction.',
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 3), bas = h('div', { class: 'zone' }), q = d.q;
        const a = axe({ pas: 1 / q, n: 2 * q, etiq: i => i % q ? null : i / q, aria: `Demi-droite graduée de 0 à 2, chaque unité partagée en ${q}`, dessus: (X, y) => d.L.slice(0, e.n()).map(([, , i], j) => balise(X(i), y, j + 1, '#8f6fd8')).join(''), clic: i => { if (e.n() > 2) return; const [x, y, b] = d.L[e.n()]; if (i === b) { const f = e.plus(); a.peindre(); suite(); f ? ok('Les trois crochets tiennent bon !') : bien('Crochet posé. Au suivant !'); } else non(y === q ? `L’unité est partagée en ${q} : compte ${x} intervalle${s_(x)} depuis 0.` : `L’unité est partagée en ${q}. Partage-la en ${y} parts égales : chaque part fait ${q / y} intervalles.`); } });
        const suite = () => { const k = Math.min(2, e.n()); bas.replaceChildren(h('div', { class: 'ligne' }, ...d.L.map(([x, y], i) => h('span', { class: 'carte-f' + (i < e.n() ? ' vu' : i === k ? ' ici' : ''), html: frac(x, y) }))), p(`Place le crochet ${k + 1} : touche la bonne graduation.`, 'etapes')); };
        zone.append(a.fig, bas); suite();
      },
      rappel: `<p>Pour placer ${frac(2, 3)}, on partage l’unité en <b>3</b> parts égales et on compte <b>2</b> parts depuis 0.</p><p>Si l’unité est déjà partagée en 6, un tiers fait 2 intervalles : ${frac(2, 3)} = ${frac(4, 6)}.</p>`,
      pouce: d => `<p>${d.L.map(([x, y]) => `${frac(x, y)} = ${frac(x * d.q / y, d.q)}`).join(' ; ')}</p>`,
      solution: d => `<p>${d.L.map(([x, y, i]) => `${frac(x, y)} : <b>${i}<sup>e</sup></b> graduation après 0`).join(' ; ')}.</p>`, victoire: 'Trois crochets d’un coup ! Quel lancer !', apres: 'La voilerie est bien arrimée.'
    },
    {
      id: 'prise-citernes', m: 'citernes', ch: 17, titre: 'Grappin sur les citernes', partie: 'Zoomer et intercaler',
      tirage: R => ({ e: R.ent(2, 8), x: R.ent(1, 8), c: R.ent(2, 8) }),
      consigne: d => h('span', { html: `Les citernes sont loin et cachées par les nuages. La longue-vue indique l’abscisse <b>${fr(r2(d.e + d.x / 10 + d.c / 100))}</b>. Il va falloir zoomer !` }),
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 3), haut = h('div', { class: 'zone' }), B = r2(d.e + d.x / 10), v = r2(B + d.c / 100), v2 = r2(v + .01);
        const un = axe({ de: d.e, pas: .1, n: 10, etiq: i => i % 10 ? (petit() && i % 2 ? null : fr(r2(d.e + i / 10))) : fr(d.e + i / 10), H: 150, y: 76, aria: `Axe de ${d.e} à ${d.e + 1} gradué en dixièmes`, dessus: (X, y) => e.n() ? `<rect x="${X(d.x) - 4}" y="${y - 26}" width="${X(1) - X(0) + 8}" height="52" rx="12" fill="#ffc857" opacity=".35" stroke="#ffc857" stroke-width="4"/>` : '', clic: i => { if (e.n()) return; if (i === d.x) { e.plus(); un.peindre(); bien('Zoom !'); suite(); } else if (i === d.x + 1) non('Cette graduation est juste après la cible. Il faut celle juste avant.'); else non(`Regarde le chiffre des dixièmes de ${fr(v)}.`); } });
        const deuxA = () => { const a = axe({ de: B, pas: .01, n: 10, etiq: i => i % 10 ? null : fr(r2(B + i / 100)), H: 165, y: 92, aria: `Axe de ${fr(B)} à ${fr(r2(B + .1))} gradué en centièmes`, dessus: (X, y) => e.n() > 1 ? ilot(X(d.c), y) : '', clic: i => { if (e.n() !== 1) return; if (i === d.c) { e.plus(); a.peindre(); bien('En plein dans la longue-vue !'); suite(); } else non(`Tu as visé ${fr(r2(B + i / 100))}. Maintenant, un intervalle vaut 0,01.`); } }); return a.fig; };
        const suite = () => { haut.replaceChildren(p('1. Touche la graduation <b>juste avant</b> les citernes.', 'etapes'), un.fig); if (e.n()) haut.append(p(`2. La longue-vue zoome entre ${fr(B)} et ${fr(r2(B + .1))}. Touche l’endroit exact.`, 'etapes'), deuxA()); if (e.n() > 1) { const c = nb('Un nombre entre les deux', { large: 4.4 }), b = h('div', { class: 'zone' }); const voir = () => { const n = E.lire(c.v); if (n == null) return E.dire('Écris un nombre décimal.'); const bon = n > v + 1e-9 && n < v2 - 1e-9; c.marque(bon); bon ? ok(`${fr(v)} < ${c.v.trim().replace('.', ',')} < ${fr(v2)} : bien joué !`) : non(`Il faut un nombre plus grand que ${fr(v)} et plus petit que ${fr(v2)}. Zoome encore : ajoute un chiffre après la virgule.`); }; b.append(p('3. Le crochet doit passer entre deux antennes. Écris n’importe quel nombre qui convient.', 'etapes'), ligne(`${fr(v)} <`, c.el, `< ${fr(v2)}`), bouton('Lancer le grappin', voir)); E.entree(b, voir); haut.append(b); } montrer(haut.lastChild); };
        zone.append(haut); suite();
      },
      rappel: '<p>Entre deux nombres décimaux, on peut toujours en intercaler d’autres. On « <b>zoome</b> » : on partage un intervalle en 10.</p><p>32,46 est entre 32,4 et 32,5. Entre 32,46 et 32,47, il y a 32,461, 32,465…</p>',
      pouce: d => `<p>${fr(r2(d.e + d.x / 10 + d.c / 100))}, c’est ${d.e} unités, ${d.x} dixième${s_(d.x)} et ${d.c} centièmes.</p>`,
      solution: d => { const v = r2(d.e + d.x / 10 + d.c / 100); return `<p>D’abord <b>${fr(r2(d.e + d.x / 10))}</b>, puis la graduation <b>${fr(v)}</b> (${d.c}<sup>e</sup> après ${fr(r2(d.e + d.x / 10))}). Entre les antennes : par exemple <b>${fr(r2(v + .005))}</b>.</p>`; }, victoire: 'En plein dans le mille ! Ou plutôt, dans le centième !', apres: 'Les citernes sont bien arrimées.'
    },
    /* ================= Le marché : ch. 18 ================= */
    {
      id: 'caisse', ch: 18, titre: 'Les fioles de vent', partie: 'Coefficient de proportionnalité',
      tirage: R => { const k = R.un([3, 4, 1.5, 2.5]), q = R.un([2, 4]); return { k, q, a: q === 2 ? 4 : 2, b: R.un([10, 20]), c: R.un([6, 8]) }; },
      consigne: 'Toutes les étiquettes se sont envolées ! Les prix sont proportionnels au nombre de fioles. Retrouve le coefficient, puis complète le tableau. Ici, on paie en plumes.',
      rendu({ d, zone, ok, non }) {
        const k = nb('Coefficient', { large: 3 }), c = [nb(`Prix de ${d.a} fioles`, { large: 3 }), nb(`Prix de ${d.b} fioles`, { large: 3 }), nb('Nombre de fioles', { large: 3 })];
        const td = x => h('td', {}, typeof x === 'object' ? x.el : String(x)), t = h('table', { class: 'prop' }, h('tr', {}, h('th', {}, 'Fioles'), td(d.q), td(d.a), td(d.b), td(c[2])), h('tr', {}, h('th', {}, 'Prix (plumes)'), td(fr(d.q * d.k)), td(c[0]), td(c[1]), td(fr(d.c * d.k))));
        zone.append(h('div', { class: 'tab-prop' }, h('div', { class: 'defile' }, t), h('div', { class: 'coef' }, h('b', {}, '×'), k.el)));
        valider(zone, [k, ...c], [d.k, d.a * d.k, d.b * d.k, d.c], 'Coller les étiquettes', () => ok(`Une fiole coûte ${fr(d.k)} plume${s_(d.k)}. Les clients reviennent !`), r => non(!r[0] ? `${d.q} fioles coûtent ${fr(d.q * d.k)} plumes. Par combien multiplie-t-on ${d.q} ?` : !r[3] && r[1] && r[2] ? `Pour remonter du prix aux fioles, on divise par ${fr(d.k)}.` : `On multiplie toujours le nombre de fioles par ${fr(d.k)}.`));
      },
      rappel: '<p>Deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre : le <b>coefficient de proportionnalité</b>.</p><p>2 croissants coûtent 2,20 € : le coefficient est 2,20 ÷ 2 = 1,10. Pour revenir en arrière, on divise.</p>',
      pouce: d => `<p>Coefficient : ${fr(d.q * d.k)} ÷ ${d.q}. C’est le prix d’une seule fiole.</p>`,
      solution: d => `<p>Coefficient <b>${fr(d.k)}</b>. ${d.a} fioles : <b>${fr(d.a * d.k)}</b>. ${d.b} fioles : <b>${fr(d.b * d.k)}</b>. Pour ${fr(d.c * d.k)} plumes : <b>${d.c}</b> fioles.</p>`, victoire: 'Coin ! Mes clients peuvent enfin payer.', apres: 'Les étiquettes sont en place. Cling !'
    },
    {
      id: 'carte', ch: 18, titre: 'La carte des livraisons', partie: 'Échelle d’une carte',
      tirage: R => ({ s: R.un([100, 200, 500]), r: R.un(ROUTES), k: R.un([6, 7, 9]) }),
      consigne: d => h('span', { html: `Sur cette carte, <b>1 cm représente ${d.s} m</b> en réalité. Les graduations des chemins sont placées tous les centimètres.` }),
      rendu({ d, zone, ok, non }) {
        const u = 40, trace = (x, y, L, A, c) => { let s = '', n = 0; const pts = [[x, y]]; L.forEach((l, i) => { const a = A[i] * Math.PI / 180; for (let j = 1; j <= l; j++) { x += Math.cos(a) * u; y += Math.sin(a) * u; n++; pts.push([x, y, a]); } }); s += `<path d="M${pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` + pts.slice(1, -1).map(([a, b, t]) => seg([a - Math.sin(t) * 9, b + Math.cos(t) * 9], [a + Math.sin(t) * 9, b - Math.cos(t) * 9], '#fff', 4)).join(''); return [s, pts.at(-1)]; };
        const [a, fa] = trace(70, 150, d.r[0], [-28, 12, -34], '#e5484d'), [b, fb] = trace(70, 150, d.r[1], [38, 2, 32], '#2f6fd0');
        const fig = div(svg('0 0 480 320', `<rect width="480" height="320" rx="12" fill="#f6ecd2"/><path d="M0 250q90-50 170 0t160-10 150 20v60H0z" fill="#bfe0ee"/><path d="M250 20q70-10 120 30t110 20v70q-90 30-150-10t-110-40z" fill="#cfe6b0"/><path d="M0 0h110q-20 60-70 60T0 90z" fill="#cfe6b0"/>` + a + b + `<circle cx="70" cy="150" r="12" fill="#1b1a3a"/>` + tx(58, 124, 'Marché', 21, '#3a2545') + `<circle cx="${fa[0]}" cy="${fa[1]}" r="11" fill="#e5484d" stroke="#1b1a3a" stroke-width="3"/><circle cx="${fb[0]}" cy="${fb[1]}" r="11" fill="#2f6fd0" stroke="#1b1a3a" stroke-width="3"/>` + tx(fa[0] + 18, fa[1] + 7, 'Moulin', 21, '#a3262b', 'start') + tx(fb[0] + 18, fb[1] + 7, 'Verger', 21, '#1f4f9c', 'start') + seg([330, 300], [330 + u, 300], '#1b1a3a', 4) + seg([330, 293], [330, 307], '#1b1a3a', 4) + seg([330 + u, 293], [330 + u, 307], '#1b1a3a', 4) + tx(384, 307, `= ${d.s} m`, 20, '#1b1a3a', 'start'), 'Carte avec un chemin rouge vers le moulin et un chemin bleu vers le verger'), 'figure');
        const S = d.r.map(x => liste(x)), c = [nb('Chemin rouge', { unite: 'm', large: 4.4 }), nb('Chemin bleu', { unite: 'm', large: 4.4 }), nb('Longueur sur la carte', { unite: 'cm' })], dr = h('div', { class: 'zone gauche' }, ligne('<b class="rg">Chemin rouge</b>, en vrai :', c[0].el), ligne('<b class="bl">Chemin bleu</b>, en vrai :', c[1].el), ligne(`Un nouveau chemin de <b>${fr(d.k * d.s)} m</b> : combien sur la carte ?`, c[2].el));
        zone.append(deux(fig, dr)); valider(dr, c, [S[0] * d.s, S[1] * d.s, d.k], 'Tracer les chemins', () => ok('La carte est juste. Les livraisons repartent !'), r => non(!r[0] || !r[1] ? `Compte les centimètres du chemin, puis multiplie par ${d.s}.` : `De la réalité à la carte, on divise par ${d.s}.`));
      },
      rappel: '<p>Sur une carte à l’échelle, les longueurs sont proportionnelles aux longueurs réelles.</p><p>1 cm pour 500 m : 4 cm représentent 4 × 500 = 2 000 m. Dans l’autre sens, on <b>divise</b> : 1 000 m font 1 000 ÷ 500 = 2 cm.</p>',
      pouce: d => `<p>Chemin rouge : ${d.r[0].join(' + ')} = ${liste(d.r[0])} cm. Chemin bleu : ${d.r[1].join(' + ')} = ${liste(d.r[1])} cm.</p>`,
      solution: d => `<p>Rouge : ${liste(d.r[0])} × ${d.s} = <b>${fr(liste(d.r[0]) * d.s)} m</b>. Bleu : ${liste(d.r[1])} × ${d.s} = <b>${fr(liste(d.r[1]) * d.s)} m</b>. Nouveau chemin : ${fr(d.k * d.s)} ÷ ${d.s} = <b>${d.k} cm</b>.</p>`, victoire: 'Coin coin ! Plus personne ne se perdra.', apres: 'Les chemins sont tracés sur la carte.'
    },
    {
      id: 'ballons', ch: 18, titre: 'Gonfler les ballons', partie: 'Pourcentages',
      tirage: R => ({ B: [[50, R.un([36, 48, 60, 84])], [25, R.un([20, 40, 60, 80])], [10, R.un([70, 90, 120, 140])], R.un([[30, 50], [20, 60], [30, 80], [75, 40], [20, 45]])], f: R.un([[8, 25, 4], [7, 20, 5], [3, 10, 10], [9, 50, 2], [6, 20, 5], [7, 25, 4]]) }),
      consigne: 'Un ballon ne se remplit jamais complètement : il éclaterait. Calcule combien de litres d’air il faut souffler dans chacun.',
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 5), bas = h('div', { class: 'zone' }), K = ['#e5484d', '#4fb3e8', '#7be0a6', '#b79bff'], g = h('div', { class: 'ballons' });
        const suite = () => { const n = e.n(); g.replaceChildren(...d.B.map(([q, L], i) => h('div', { class: 'bal' + (i < n ? ' plein' : i === n ? ' ici' : '') + (i === n - 1 ? ' neuf' : '') }, div(svg('0 0 120 130', i < n ? `<path d="M60 112q-5 10 2 18" stroke="#fff" stroke-width="3" fill="none"/><path d="M60 8C22 8 14 40 20 62 26 88 46 104 60 110 74 104 94 88 100 62 106 40 98 8 60 8Z" fill="${K[i]}" stroke="#1b1a3a" stroke-width="4"/><ellipse cx="42" cy="38" rx="9" ry="15" fill="#fff" opacity=".7"/>` : `<path d="M60 104C38 100 30 70 46 58q12-8 30 0c16 14 6 42-16 46z" fill="${K[i]}" stroke="#1b1a3a" stroke-width="4"/><path d="M60 102l-9 14h18z" fill="${K[i]}" stroke="#1b1a3a" stroke-width="4" stroke-linejoin="round"/><path d="M52 72q6 8 2 18M68 70q-4 10 0 18" stroke="#1b1a3a" stroke-width="2.5" fill="none" opacity=".55"/>`, '')), h('b', {}, `${q} % de ${L} L`))));
          bas.replaceChildren(); if (n < 4) { const [q, L] = d.B[n], c = nb(`${q} % de ${L} L`, { unite: 'L', large: 3 }); bas.append(ligne(`<b>${q} % de ${L} L</b> =`, c.el)); valider(bas, [c], [q * L / 100], 'Souffler', () => { e.plus(); bien('Pfffouuu ! Ballon gonflé.'); suite(); }, () => non(q === 50 ? '50 %, c’est la moitié.' : q === 25 ? '25 %, c’est le quart : la moitié de la moitié.' : q === 10 ? '10 %, c’est le dixième : on divise par 10.' : q === 75 ? '75 %, ce sont trois quarts : trois fois 25 %.' : `Calcule 10 % de ${L}, puis multiplie par ${q / 10}.`)); setTimeout(() => c.i.focus({ preventScroll: true }), 40); }
          else { const c = nb('Pourcentage'); bas.append(p(`Dernière question de Madame Cancan : sur ${d.f[1]} ballons, ${d.f[0]} sont rouges. Quel pourcentage ?`, 'etapes'), ligne(`${d.f[0]} sur ${d.f[1]}, c’est comme`, c.el, 'sur 100.')); valider(bas, [c], [d.f[0] * d.f[2]], 'Répondre', () => ok(`${d.f[1]} × ${d.f[2]} = 100 et ${d.f[0]} × ${d.f[2]} = ${d.f[0] * d.f[2]}. C’est gagné !`), () => non(`Par combien multiplie-t-on ${d.f[1]} pour obtenir 100 ?`)); } montrer(bas); };
        zone.append(g, bas); suite();
      },
      rappel: `<p>« 30 % » veut dire « 30 sur 100 ». À connaître : 50 %, c’est la <b>moitié</b> ; 25 %, le <b>quart</b> ; 10 %, le <b>dixième</b> ; 75 %, les trois quarts.</p><p>30 % de 80 : 10 % de 80 = 8, donc 3 × 8 = 24.</p><p>Pour trouver un pourcentage, on cherche combien cela ferait sur 100.</p>`,
      pouce: d => `<p>${d.B[3][0]} % de ${d.B[3][1]} : ${d.B[3][0] === 75 ? `le quart de ${d.B[3][1]}, puis fois 3` : `10 % font ${fr(d.B[3][1] / 10)}, puis fois ${d.B[3][0] / 10}`}. Pour la fin : ${d.f[1]} × ${d.f[2]} = 100.</p>`,
      solution: d => `<p>${d.B.map(([q, L]) => `${q} % de ${L} L : <b>${fr(q * L / 100)} L</b>`).join(' ; ')}. ${d.f[0]} sur ${d.f[1]} : <b>${d.f[0] * d.f[2]} %</b>.</p>`, victoire: 'Coin ! Regarde comme ils sont beaux !', apres: 'Les ballons flottent au-dessus de l’étal.'
    },
    /* ================= La voilerie : ch. 19 ================= */
    {
      id: 'voiles', ch: 19, titre: 'Le tri des voiles', partie: 'Reconnaître les quadrilatères particuliers',
      tirage: R => ({ O: R.melange(Object.keys(VOILES)) }),
      consigne: 'Le vent a tout mélangé ! Regarde bien les codages : les petits carrés rouges montrent les angles droits, et les mêmes traits montrent des côtés de même longueur.',
      rendu(ctx) {
        const { d, zone, etat, ok, non, bien, garder } = ctx, e = avance(ctx, 2); etat.s = etat.s || []; const titre = p('', 'etapes grand');
        const B = d.O.map((k, i) => { const v = VOILES[k]; return h('button', { class: 'voile-b', type: 'button', 'aria-label': 'Voile ' + (i + 1), html: svg('0 0 160 130', quad(v.Q, { ...v, c: ['#fff3da', '#ffd57a', '#ffb3a8', '#a6e3b6', '#a5d8f7', '#d5bdf7', '#ffcfe3', '#cdd6f7'][i] }), ''), onclick: () => { etat.s = etat.s.includes(k) ? etat.s.filter(x => x !== k) : [...etat.s, k]; U.sound('pop'); garder(); peindre(); } }); });
        const peindre = () => { titre.innerHTML = e.n() ? '2. Touche maintenant tous les <b>losanges</b>, même les plus particuliers.' : '1. Touche tous les <b>rectangles</b>, même les plus particuliers.'; B.forEach((b, i) => b.setAttribute('aria-pressed', String(etat.s.includes(d.O[i])))); }; peindre();
        zone.append(titre, h('div', { class: 'voiles' }, ...B), bouton('Ranger ces voiles', () => { const c = e.n() ? 'l' : 'r', bons = d.O.filter(k => VOILES[k][c]), trop = etat.s.filter(k => !VOILES[k][c]), manque = bons.filter(k => !etat.s.includes(k)); if (!etat.s.length) return E.dire('Touche au moins une voile.');
          if (!trop.length && !manque.length) { etat.s = []; if (e.plus()) return ok('Parfait ! Un carré est à la fois un rectangle et un losange.'); bien('Les 4 rectangles sont rangés, carrés compris.'); return peindre(); }
          non(trop.length ? (c === 'r' ? 'Une voile en trop : un rectangle a 4 angles droits.' : 'Une voile en trop : un losange a 4 côtés de même longueur.') : manque.some(k => k.startsWith('car')) ? (c === 'r' ? 'Il en manque. Un carré a aussi 4 angles droits : c’est un rectangle particulier !' : 'Il en manque. Un carré a aussi 4 côtés égaux : c’est un losange particulier !') : 'Il en manque encore. Regarde aussi celles qui sont penchées.'); }));
      },
      rappel: '<p>Un <b>rectangle</b> a 4 angles droits. Un <b>losange</b> a 4 côtés de même longueur.</p><p>Un <b>carré</b> a les deux à la fois : c’est un rectangle particulier, et aussi un losange particulier.</p>',
      pouce: () => '<p>Il y a 4 rectangles et 4 losanges. Les 2 carrés comptent dans les deux familles.</p>',
      solution: d => `<p>Voiles numérotées de gauche à droite, ligne par ligne. Rectangles : <b>${d.O.map((k, i) => VOILES[k].r ? i + 1 : 0).filter(Boolean).join(', ')}</b>. Losanges : <b>${d.O.map((k, i) => VOILES[k].l ? i + 1 : 0).filter(Boolean).join(', ')}</b>.</p>`, victoire: 'Ça, c’est du rangement ! Parole de castor.', apres: 'Les voiles sont bien rangées.'
    },
    {
      id: 'mat', ch: 19, titre: 'Hisser la grand-voile', partie: 'Diagonales des quadrilatères',
      tirage: R => ({ O: R.melange(['rectangle', 'losange', 'carré']) }),
      consigne: 'La toile se tend sur deux barres : ses diagonales. Règle les trois manettes pour obtenir la voile demandée.',
      rendu(ctx) {
        const { d, zone, etat, ok, non, bien, garder } = ctx, e = avance(ctx, 3); etat.r = etat.r || [0, 0, 0]; const fig = div('', 'figure'), cmd = p('', 'etapes grand');
        const M = [['même longueur', 'longueurs différentes'], ['perpendiculaires', 'pas perpendiculaires'], ['se coupent en leur milieu', 'ne se coupent pas en leur milieu']];
        const B = M.map((m, i) => h('button', { class: 'manette', type: 'button', onclick: () => { etat.r[i] = 1 - etat.r[i]; U.sound('pop'); garder(); peindre(); } }));
        const peindre = () => { const [eg, pe, mi] = etat.r, n = Math.min(2, e.n()), D1 = 250, D2 = eg ? 250 : 160, a = (pe ? 90 : 52) * Math.PI / 180, ma = mi ? .5 : .36, mb = mi ? .5 : .3, O = [200, 145], A = [O[0] - D1 * ma, O[1]], Cc = [O[0] + D1 * (1 - ma), O[1]], Bb = [O[0] - Math.cos(a) * D2 * mb, O[1] - Math.sin(a) * D2 * mb], Dd = [O[0] + Math.cos(a) * D2 * (1 - mb), O[1] + Math.sin(a) * D2 * (1 - mb)];
          const mq = (p_, q_, k, c) => { const X = (p_[0] + q_[0]) / 2, Y = (p_[1] + q_[1]) / 2, t = Math.atan2(q_[1] - p_[1], q_[0] - p_[0]) + 1.25; return Array.from({ length: k }, (_, j) => { const s = (j - (k - 1) / 2) * 7; return seg([X + s - Math.cos(t) * 9, Y - Math.sin(t) * 9], [X + s + Math.cos(t) * 9, Y + Math.sin(t) * 9], c, 3.5); }).join(''); };
          fig.innerHTML = svg('0 0 400 300', `<rect width="400" height="300" rx="16" fill="#2b2f6b"/>` + poly([A, Bb, Cc, Dd], '#fff3da', '#fff', 4) + seg(A, Cc, '#e5484d', 7) + seg(Bb, Dd, '#2f6fd0', 7) + (mi ? mq(A, O, 1, '#1b1a3a') + mq(O, Cc, 1, '#1b1a3a') + mq(Bb, O, eg ? 1 : 2, '#1b1a3a') + mq(O, Dd, eg ? 1 : 2, '#1b1a3a') : '') + (pe ? `<path d="M${O[0] + 15} ${O[1]}v-15h-15" fill="none" stroke="#1b1a3a" stroke-width="3.5"/>` : '') + `<circle cx="${O[0]}" cy="${O[1]}" r="6" fill="#1b1a3a"/>`, 'Voile tendue sur ses deux diagonales');
          cmd.innerHTML = `Voile ${n + 1} sur 3 : ${['un <b>rectangle</b> qui n’est pas un carré', 'un <b>losange</b> qui n’est pas un carré', 'un <b>carré</b>'][['rectangle', 'losange', 'carré'].indexOf(d.O[n])]}`; B.forEach((b, i) => { b.setAttribute('aria-pressed', String(!!etat.r[i])); b.textContent = (etat.r[i] ? '✓ ' : '✗ ') + M[i][1 - etat.r[i]]; }); }; peindre();
        zone.append(cmd, deux(fig, h('div', { class: 'zone' }, p('Les deux diagonales…', 'pense'), ...B, bouton('Hisser !', () => { const v = DIAG[d.O[e.n()]], r = etat.r; if (v.every((x, i) => x === r[i])) { const n = d.O[e.n()]; if (e.plus()) return ok('Les trois voiles claquent au vent !'); etat.r = [0, 0, 0]; bien(`Un beau ${n} ! Voile suivante.`); return peindre(); } const k = d.O[e.n()]; non(!r[2] ? 'La voile est de travers : les diagonales d’un rectangle, d’un losange ou d’un carré se coupent en leur milieu.' : k === 'rectangle' ? (r[0] ? 'C’est un carré ! Un rectangle ordinaire n’a pas ses diagonales perpendiculaires.' : 'Les diagonales d’un rectangle ont la même longueur.') : k === 'losange' ? (r[1] ? 'C’est un carré ! Un losange ordinaire a des diagonales de longueurs différentes.' : 'Les diagonales d’un losange sont perpendiculaires.') : 'Le carré a toutes les propriétés du rectangle et du losange à la fois.'); }))));
      },
      rappel: '<p>Dans un <b>rectangle</b>, les diagonales ont la même longueur et se coupent en leur milieu.</p><p>Dans un <b>losange</b>, elles sont perpendiculaires et se coupent en leur milieu.</p><p>Le <b>carré</b> a toutes ces propriétés à la fois.</p>',
      pouce: () => '<p>Pour les trois voiles, les diagonales se coupent en leur milieu. Ensuite : même longueur pour le rectangle, perpendiculaires pour le losange, les deux pour le carré.</p>',
      solution: d => `<p>${d.O.map(k => `${k} : <b>${['même longueur', 'perpendiculaires', 'même milieu'].filter((_, i) => DIAG[k][i]).join(', ')}</b>`).join(' ; ')}.</p>`, victoire: 'Tendue comme un tambour ! Le vent va adorer.', apres: 'La grand-voile est hissée.'
    },
    {
      id: 'trace', ch: 19, titre: 'Tracer les nouvelles voiles', partie: 'Construire un quadrilatère',
      tirage: R => { const m = R.un([0, 1]), f = Q => Q.map(([x, y]) => [m ? 12 - x : x, y]); return { Q: [f(R.un(GR.rect)), f(R.un(GR.los)), f(R.un(GR.car))] }; },
      consigne: 'Maître Queue-Plate a commencé trois patrons. Touche les points du quadrillage pour placer les sommets qui manquent.',
      rendu(ctx) {
        const { d, zone, etat, ok, non, bien, garder } = ctx, e = avance(ctx, 3), fig = div('', 'figure quadri'), cmd = p('', 'etapes grand'); etat.m = etat.m || []; let rate = null, cur = [6, 4], vise = false;
        const INFO = [{ t: 'un <b>rectangle</b> ABCD : place D', cherche: [3], vu: [0, 1, 2] }, { t: 'un <b>losange</b> ABCD de centre O : place C et D', cherche: [2, 3], vu: [0, 1], o: 1 }, { t: 'un <b>carré</b> ABCD de diagonale [AC] : place B et D', cherche: [1, 3], vu: [0, 2], g: 1 }], u = 36, X = ([x, y]) => [34 + x * u, 26 + y * u];
        const peindre = () => { const n = Math.min(2, e.n()), I = INFO[n], Q = d.Q[n], O = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2], ok_ = i => I.vu.includes(i) || etat.m.includes(i), lie = (a, b) => ok_(a) && ok_(b) ? seg(X(Q[a]), X(Q[b]), '#e5484d', 5) : '', cote = (i) => { const a = X(Q[i]), o = X(O), t = Math.hypot(a[0] - o[0], a[1] - o[1]); return tx(a[0] + (a[0] - o[0]) / t * 20, a[1] + (a[1] - o[1]) / t * 20 + 8, 'ABCD'[i], 25, '#8c2f4f'); };
          cmd.innerHTML = `Patron ${n + 1} sur 3 : ${I.t}.`;
          fig.innerHTML = svg('0 0 500 340', `<rect width="500" height="340" rx="14" fill="#f7fbff"/>` + Array.from({ length: 13 }, (_, i) => seg(X([i, 0]), X([i, 8]), '#c3d8ea', 1.6)).join('') + Array.from({ length: 9 }, (_, i) => seg(X([0, i]), X([12, i]), '#c3d8ea', 1.6)).join('') + (I.cherche.every(i => etat.m.includes(i)) ? poly(Q.map(X), 'rgba(255,200,87,.45)', '#e5484d', 5) : '') + [[0, 1], [1, 2], [2, 3], [3, 0]].map(([a, b]) => lie(a, b)).join('') + (I.g ? seg(X(Q[0]), X(Q[2]), '#2f6fd0', 4, 'stroke-dasharray="9 8"') : '') + (I.o ? `<circle cx="${X(O)[0]}" cy="${X(O)[1]}" r="6" fill="#2f6fd0"/>` + tx(X(O)[0] + 15, X(O)[1] - 9, 'O', 22, '#1f4f9c') : '') + [0, 1, 2, 3].filter(ok_).map(i => `<circle cx="${X(Q[i])[0]}" cy="${X(Q[i])[1]}" r="7" fill="#8c2f4f"/>` + cote(i)).join('') + (rate ? seg([X(rate)[0] - 8, X(rate)[1] - 8], [X(rate)[0] + 8, X(rate)[1] + 8], '#c01f2e', 4) + seg([X(rate)[0] + 8, X(rate)[1] - 8], [X(rate)[0] - 8, X(rate)[1] + 8], '#c01f2e', 4) : '') + (vise ? `<circle cx="${X(cur)[0]}" cy="${X(cur)[1]}" r="13" fill="none" stroke="#1b1a3a" stroke-width="3" stroke-dasharray="5 5"/>` : ''), 'Quadrillage avec les sommets déjà placés', 'vise'); fig.firstChild.setAttribute('tabindex', '0'); fig.firstChild.setAttribute('role', 'application'); };
        const AIDE = ['L’angle en C est droit, comme en B. Pour aller de C à D, fais le chemin contraire de celui de A à B.', 'O est le milieu des diagonales : C est de l’autre côté de O, aussi loin que A. Et D est en face de B.', 'Les diagonales d’un carré ont le même milieu, la même longueur, et sont perpendiculaires.'];
        const pose = q => { const n = e.n(); if (n > 2) return; const I = INFO[n], i = I.cherche.find(k => !etat.m.includes(k) && d.Q[n][k] + '' === q + ''); if (i == null) { rate = q; peindre(); return non(AIDE[n]); } rate = null; etat.m.push(i); garder(); peindre(); if (!I.cherche.every(k => etat.m.includes(k))) return bien('Un sommet bien placé. Encore un !'); if (n === 2) { e.plus(); return ok('Trois patrons parfaits !'); } bien(['Un vrai rectangle !', 'Un vrai losange !'][n] + ' Patron suivant…'); setTimeout(() => { if (e.n() !== n) return; e.plus(); etat.m = []; garder(); if (fig.isConnected) peindre(); }, 1100); };
        const borne = (x, m) => Math.max(0, Math.min(m, Math.round(x)));
        fig.addEventListener('click', ev => { const s = fig.querySelector('svg'), q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(s.getScreenCTM().inverse()); vise = false; pose([borne((q.x - 34) / u, 12), borne((q.y - 26) / u, 8)]); });
        fig.addEventListener('keydown', ev => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (m) { ev.preventDefault(); vise = true; cur = [borne(cur[0] + m[0], 12), borne(cur[1] + m[1], 8)]; peindre(); fig.firstChild.focus(); } else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pose(cur.slice()); fig.firstChild.focus(); } });
        // patron terminé juste avant une fermeture : on passe au suivant
        if (e.n() < 2 && INFO[e.n()].cherche.every(k => etat.m.includes(k))) { e.plus(); etat.m = []; } peindre(); zone.append(cmd, fig);
      },
      rappel: '<p>Dans un <b>rectangle</b>, les côtés opposés sont parallèles et de même longueur, et les angles sont droits.</p><p>Dans un <b>losange</b>, les diagonales se coupent en leur milieu et sont perpendiculaires. Dans un <b>carré</b>, elles ont en plus la même longueur.</p>',
      pouce: d => { const [a, b] = d.Q[0], x = a[0] - b[0], y = a[1] - b[1]; return `<p>Rectangle : de B à A, on avance de ${Math.abs(x)} vers la ${x < 0 ? 'gauche' : 'droite'} et de ${Math.abs(y)} vers le ${y < 0 ? 'haut' : 'bas'}. Fais pareil à partir de C. Pour les deux autres, sers-toi du centre.</p>`; },
      solution: d => `<p>Carreaux comptés depuis le coin en bas à gauche (vers la droite, puis vers le haut). ${[[0, [3]], [1, [2, 3]], [2, [1, 3]]].map(([n, L]) => `${['Rectangle', 'Losange', 'Carré'][n]} : ${L.map(i => `${'ABCD'[i]} <b>${d.Q[n][i][0]} ; ${8 - d.Q[n][i][1]}</b>`).join(', ')}${n === 2 ? ' (ou l’inverse)' : ''}`).join('. ')}.</p>`, victoire: 'Du travail de maître voilier !', apres: 'Les trois patrons sont tracés.'
    },
    /* ================= Les citernes : ch. 20 ================= */
    {
      id: 'patron', ch: 20, titre: 'La caisse en kit', partie: 'Pavé droit et patron',
      tirage: R => { const [L, l, H] = R.un([[4, 3, 2], [5, 3, 2], [5, 4, 2], [6, 3, 2], [5, 4, 3]]); return { L, l, H, m: R.ent(0, 2), O: R.melange([[L, l], [L, H], [l, H], [l, l]]) }; },
      consigne: 'Rainette a besoin d’une caisse pour ses outils. Une planche s’est envolée !',
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 3), bas = h('div', { class: 'zone' }), { L, l, H } = d, u = 250 / (2 * H + L + 2) * 1.0, x0 = H * u + 20, F = [[x0, H * u + 12, L, l, 0], [x0, 12 + (2 * H + l) * u, L, l, 1], [x0, 12, L, H, 2], [x0, 12 + (H + l) * u, L, H, 3], [x0 - H * u, 12 + H * u, H, l, 4], [x0 + L * u, 12 + H * u, H, l, 5]], manque = [1, 2, 5][d.m], bon = [[L, l], [L, H], [l, H]][d.m], W = (L + 2 * H) * u + 40, HH = (2 * H + 2 * l) * u + 24;
        const fig = div('', 'figure'), peindre = () => { fig.innerHTML = svg(`0 0 ${W.toFixed(0)} ${HH.toFixed(0)}`, F.map(([x, y, w, k, i]) => i === manque && e.n() < 2 ? `<rect x="${x + 5}" y="${y + 5}" width="${w * u - 10}" height="${k * u - 10}" rx="6" fill="none" stroke="#ffc857" stroke-width="3" stroke-dasharray="8 8"/>` + tx(x + w * u / 2, y + k * u / 2 + 11, '?', 34, '#ffc857') : `<rect x="${x}" y="${y}" width="${w * u}" height="${k * u}" fill="${['#ffd9a0', '#ffd9a0', '#e9b06a', '#e9b06a', '#c9803f', '#c9803f'][i]}" stroke="#1b1a3a" stroke-width="3"/>` + tx(x + w * u / 2, y + k * u / 2 + 6, `${Math.max(w, k)} × ${Math.min(w, k)}`, 17, '#3a2010')).join(''), 'Patron de la caisse, avec une face manquante'); };
        const suite = () => { peindre(); const n = e.n(); bas.replaceChildren(); if (!n) { const c = [nb('Faces'), nb('Arêtes'), nb('Sommets')]; bas.append(p('Une caisse est un pavé droit. Combien a-t-elle de…', 'etapes'), ligne('faces :', c[0].el), ligne('arêtes :', c[1].el), ligne('sommets :', c[2].el)); valider(bas, c, [6, 12, 8], 'Valider', () => { e.plus(); bien('Exact : 6 faces, 12 arêtes, 8 sommets.'); suite(); }, r => non(!r[1] ? 'Arêtes : 4 autour du dessus, 4 autour du dessous, et 4 debout.' : !r[0] ? 'Faces : pense à un dé à jouer.' : 'Sommets : 4 coins en haut et 4 coins en bas.')); }
          else if (n === 1) bas.append(p(`La caisse mesure ${L} dm sur ${l} dm sur ${H} dm. Quelle planche manque dans le patron ?`, 'etapes'), h('div', { class: 'barre-choix' }, ...d.O.map(([a, b]) => h('button', { class: 'tuile planche', type: 'button', html: svg('0 0 130 100', `<rect x="${65 - a * 9}" y="${50 - b * 9}" width="${a * 18}" height="${b * 18}" fill="#e9b06a" stroke="#1b1a3a" stroke-width="3"/>`, '') + `<span>${a} × ${b}</span>`, onclick: () => { if (a === bon[0] && b === bon[1]) { e.plus(); bien('Elle s’emboîte parfaitement !'); suite(); } else non('Les faces opposées d’un pavé droit sont identiques. Quelle planche n’a pas encore sa jumelle ?'); } }))));
          else { const c = nb('Longueur totale des arêtes', { unite: 'dm', large: 3 }); bas.append(p(`Il faut du ruban sur toutes les arêtes : il y en a 4 de ${L} dm, 4 de ${l} dm et 4 de ${H} dm.`, 'etapes'), ligne('Longueur de ruban :', c.el)); valider(bas, [c], [4 * (L + l + H)], 'Fermer la caisse', () => ok('La caisse est solide comme un roc !'), () => non(`Calcule d’abord ${L} + ${l} + ${H}, puis multiplie par 4.`)); } E.typo(bas); };
        zone.append(deux(fig, bas)); suite();
      },
      rappel: '<p>Un <b>pavé droit</b> a 6 faces (des rectangles), 12 arêtes et 8 sommets. Ses faces opposées sont identiques.</p><p>Son <b>patron</b> est formé de 6 rectangles, identiques deux à deux.</p>',
      pouce: d => `<p>Il faut 2 planches ${d.L} × ${d.l}, 2 planches ${d.L} × ${d.H} et 2 planches ${d.l} × ${d.H}. Ruban : 4 × (${d.L} + ${d.l} + ${d.H}).</p>`,
      solution: d => `<p><b>6</b> faces, <b>12</b> arêtes, <b>8</b> sommets. Planche <b>${[[d.L, d.l], [d.L, d.H], [d.l, d.H]][d.m].join(' × ')}</b>. Ruban : 4 × ${d.L + d.l + d.H} = <b>${4 * (d.L + d.l + d.H)} dm</b>.</p>`, victoire: 'Croâ ! Une caisse toute neuve !', apres: 'La caisse de Rainette est fermée.'
    },
    {
      id: 'cubes', ch: 20, titre: 'Les cubes de nuage', partie: 'Volume d’un pavé droit',
      tirage: R => { const [L, l] = R.un([[5, 2], [4, 3], [5, 3], [4, 2], [6, 2]]), H = R.un([3, 4, 5]); return { L, l, H, n: R.ent(1, 2) }; },
      consigne: 'Pour flotter, la nacelle doit être remplie de cubes de nuage de 1 m d’arête, sans un trou. Un cube a un volume de 1 m³.',
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 2), { L, l, H, n } = d, fig = div('', 'figure haute'), bas = h('div', { class: 'zone gauche' });
        const suite = () => { const k = e.n(); fig.innerHTML = cubes(L, l, H, n); bas.replaceChildren(); if (!k) { const c = [nb('Cubes dans une couche'), nb('Volume de la nacelle', { unite: 'm³', large: 3 })]; bas.append(ligne('Cubes dans <b>une couche</b> :', c[0].el), ligne('Volume de <b>toute</b> la nacelle :', c[1].el)); valider(bas, c, [L * l, L * l * H], 'Calculer', () => { e.plus(); bien(`${L} × ${l} × ${H} = ${L * l * H} m³.`); suite(); }, r => non(!r[0] ? `Une couche, c’est ${L} cubes en longueur et ${l} cubes en largeur.` : `La nacelle mesure ${H} m de haut : il y a ${H} couches.`)); }
          else { const c = nb('Cubes à ajouter'); bas.append(p(`Il y a déjà ${n} couche${s_(n)} de cubes dans la nacelle.`, 'etapes'), ligne('Cubes à ajouter pour la remplir :', c.el)); valider(bas, [c], [L * l * (H - n)], 'Charger les cubes', () => { fig.innerHTML = cubes(L, l, H, H); ok('La nacelle est pleine : elle flotte !'); }, () => non(`Il manque ${H - n} couche${s_(H - n)} de ${L * l} cubes.`)); } E.typo(bas); };
        zone.append(deux(fig, bas)); suite();
      },
      rappel: '<p>Le <b>volume</b> mesure la place qu’occupe un solide. On compte les cubes couche par couche.</p><p>Pour un pavé droit : volume = longueur × largeur × hauteur. Avec 4 m, 2 m et 3 m : 4 × 2 × 3 = 24 m³.</p>',
      pouce: d => `<p>Une couche : ${d.L} × ${d.l} = ${d.L * d.l} cubes. Il faut ${d.H} couches en tout.</p>`,
      solution: d => `<p>Une couche : <b>${d.L * d.l}</b>. Volume : <b>${d.L * d.l * d.H} m³</b>. À ajouter : <b>${d.L * d.l * (d.H - d.n)}</b> cubes.</p>`, victoire: 'Elle flotte, elle flotte ! Croâ !', apres: 'La nacelle flotte tranquillement.'
    },
    {
      id: 'eau', ch: 20, titre: 'Remplir le grand bassin', partie: 'Volumes et contenances',
      tirage: R => { const I = R.melange([0, 1, 2, 3]).slice(0, 3).concat(R.melange([4, 5, 6, 7]).slice(0, 3)), L = R.melange(I); return { L, t: liste(R.melange(L).slice(0, 3).map(i => RECIP[i].v)) }; },
      consigne: d => h('span', { html: `Le bassin a besoin d’<b>exactement ${d.t} L</b> d’eau de pluie. Choisis les récipients à vider dedans. Chacun est plein à ras bord.` }),
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.s = etat.s || []; const B = d.L.map(i => { const q = RECIP[i]; return h('button', { class: 'recip', type: 'button', html: svg(q.d ? '-28 -6 216 158' : '0 0 168 128', q.d ? q.d() : cruche(q.n), '') + `<b>${q.d ? q.n : 'Cruche de ' + q.n}</b>`, onclick: () => { etat.s = etat.s.includes(i) ? etat.s.filter(x => x !== i) : [...etat.s, i]; U.sound('pop'); garder(); peindre(); } }); }), peindre = () => B.forEach((b, j) => b.setAttribute('aria-pressed', String(etat.s.includes(d.L[j])))); peindre();
        zone.append(h('div', { class: 'recips' }, ...B), bouton('Verser', () => { if (!etat.s.length) return E.dire('Choisis au moins un récipient.'); const t = liste(etat.s.map(i => RECIP[i].v)); t === d.t ? ok(`${etat.s.map(i => RECIP[i].v).join(' + ')} = ${d.t} L. Pile à ras bord !`) : non(`Cela fait ${t} L : ${t > d.t ? 'ça déborde' : 'il en manque'}. Pense à 1 dm³ = 1 L et 1 000 cm³ = 1 L.`); }));
      },
      rappel: '<p><b>1 dm³ = 1 L</b> et 1 dm³ = 1 000 cm³, donc 1 000 cm³ = 1 L.</p><p>10 cm = 1 dm. Un cube de 10 cm d’arête contient donc exactement 1 L.</p>',
      pouce: d => `<p>${d.L.map(i => `${RECIP[i].n} : ${RECIP[i].a}`).slice(0, 3).join('<br>')}</p>`,
      solution: d => { let S = null; for (let m = 1; m < 64; m++) { const q = d.L.filter((_, j) => m >> j & 1); if (liste(q.map(i => RECIP[i].v)) === d.t && (!S || q.length < S.length)) S = q; } return `<p>${d.L.map(i => `${RECIP[i].n} : ${RECIP[i].a}`).join('<br>')}<br>Par exemple <b>${S.map(i => RECIP[i].n).join(' + ')}</b> = ${d.t} L.</p>`; }, victoire: 'Plouf ! Mon bassin est plein. Tu es le roi des grenouilles !', apres: 'Le bassin est plein à ras bord.'
    },
    /* ================= Le Cœur de vent ================= */
    {
      id: 'prise-coeur', m: 'coeur', ch: 17, titre: 'Le dernier lancer', partie: 'Distance et abscisse',
      tirage: R => ({ a: R.un([3.5, 4, 4.5]), e: R.un([1.5, 2, 2.5, 3]), s: R.un([1, -1]) }),
      consigne: 'Le Cœur de vent se cache dans l’orage. Mais les habitants ont chacun vu quelque chose !',
      rendu(ctx) {
        const { d, zone, ok, non, bien, etat } = ctx, e = avance(ctx, 2), A = r2(d.a - d.e), B = r2(d.a + d.e); etat.v = etat.v || []; const bas = h('div', { class: 'zone' });
        const a = axe({ pas: .5, n: 16, etiq: i => i % 2 ? null : i / 2, aria: 'Demi-droite graduée de 0 à 8, de 0,5 en 0,5', dessus: (X, y) => miniphare(X(d.a * 2), y) + etat.v.map(v => ilot(X(v * 2), y, '#8fe0ff') + corde(X, y, Math.min(v, d.a) * 2, Math.max(v, d.a) * 2, fr(d.e))).join(''), clic: i => { const v = i / 2; if (!e.n()) { if (etat.v.includes(v)) return; if (v === A || v === B) { etat.v.push(v); ctx.garder(); if (etat.v.length === 2) { e.plus(); bien('Les deux endroits possibles sont trouvés. Lequel est le bon ?'); } else bien('C’est possible ! Mais il y a un autre endroit à la même distance.'); a.peindre(); suite(); } else non(`Entre ${fr(v)} et ${fr(d.a)}, la distance est ${fr(Math.abs(r2(v - d.a)))}. Il faut ${fr(d.e)}.`); } else if (v === A || v === B) { v === (d.s > 0 ? B : A) ? ok(`Le Cœur est à l’abscisse ${fr(v)}. Grappin lancé !`) : non('Relis l’indice de Rainette : plus près ou plus loin de l’origine ?'); } } });
        const suite = () => bas.replaceChildren(h('ul', { class: 'indices' }, h('li', { html: `<b>Madame Cancan :</b> le phare est à l’abscisse ${fr(d.a)}.` }), h('li', { html: `<b>Maître Queue-Plate :</b> le Cœur est à une distance de ${fr(d.e)} du phare.` }), h('li', { html: `<b>Rainette :</b> le Cœur est plus ${d.s > 0 ? 'loin' : 'près'} de l’origine que le phare.` })), p(e.n() ? '2. Touche maintenant le bon des deux îlots.' : '1. Touche les <b>deux</b> endroits qui sont à la bonne distance du phare.', 'etapes'));
        zone.append(a.fig, bas); suite();
      },
      rappel: '<p>L’abscisse d’un point, c’est sa distance à l’<b>origine</b> (le point 0).</p><p>Deux points peuvent être à la même distance du phare : l’un avant, l’autre après. On soustrait ou on ajoute la distance.</p>',
      pouce: d => `<p>Calcule ${fr(d.a)} − ${fr(d.e)} et ${fr(d.a)} + ${fr(d.e)}.</p>`,
      solution: d => `<p>Possibles : <b>${fr(r2(d.a - d.e))}</b> et <b>${fr(r2(d.a + d.e))}</b>. Le bon : <b>${fr(r2(d.a + d.s * d.e))}</b>.</p>`, victoire: 'Le Cœur de vent ! On l’a retrouvé !', apres: 'Le Cœur est au sommet de l’île.'
    },
    {
      id: 'coeur', ch: 20, titre: 'Ranimer le Cœur de vent', partie: 'Les quatre chapitres réunis',
      tirage: R => ({ o: R.ent(1, 4), m: R.ent(2, 5), v: R.un([40, 60, 80]), q: R.un([25, 50, 10]), f: R.un(['rectangle', 'losange', 'carré']), b: R.un([[3, 2, 2], [4, 2, 2], [5, 2, 3], [4, 3, 2]]) }),
      consigne: 'Les quatre anneaux du Cœur attendent leurs réglages. Dès que le dernier s’allume, l’île s’envole !',
      rendu(ctx) {
        const { d, zone, ok, non, bien } = ctx, e = avance(ctx, 4), gr = div('', 'figure coeur-f'), bas = h('div', { class: 'zone' }), NOM = ['Altitude', 'Vent', 'Cristal', 'Lest'];
        const suite = () => { const n = e.n(); gr.innerHTML = svg('0 0 620 120', NOM.map((t, i) => `<circle cx="${80 + i * 153}" cy="48" r="34" fill="${i < n ? '#8fe0ff' : '#3a3f7a'}" stroke="${i === n ? '#ffc857' : '#e6b64c'}" stroke-width="${i === n ? 8 : 4}"/><path d="M${80 + i * 153} 24l15 20-15 30-15-30z" fill="${i < n ? '#fff' : '#767a9e'}"/>` + tx(80 + i * 153, 110, t, 24, i === n ? '#ffc857' : '#fff')).join(''), 'Quatre anneaux'); bas.replaceChildren(); const juste = m => { if (e.plus()) { suiteFin(); return ok('Les quatre anneaux brillent. Accroche-toi !'); } bien(m); suite(); };
          if (n === 0) { const v = d.o + d.m, a = axe({ de: 3, pas: .1, n: 10, etiq: i => i % 10 ? null : 3 + i / 10, fort: i => i === 5, H: 160, y: 88, aria: 'Axe des altitudes de 3 à 4 kilomètres, gradué en dixièmes', dessus: (X, y) => `<path d="M${X(d.o)} ${y - 8}l-16-28h32z" fill="#77608f" stroke="#fff" stroke-width="2.5"/>` + tx(X(d.o), y - 42, 'orage', 19, '#d9cdf0'), clic: i => i === v ? juste(`${fr(r2(3 + v / 10))} km : nous passerons au-dessus.`) : non(`Un intervalle vaut 0,1 km. Pars de l’orage et avance de ${fr(d.m / 10)}.`) }); bas.append(p(`<b>Altitude.</b> L’orage monte jusqu’à ${fr(r2(3 + d.o / 10))} km. Il faut voler <b>${fr(d.m / 10)} km plus haut</b>. Touche la bonne graduation.`, 'etapes'), a.fig); }
          if (n === 1) { const c = nb('Vitesse', { unite: 'km/h', large: 3 }); bas.append(p(`<b>Vent.</b> Il souffle à ${d.v} km/h. Les hélices en captent <b>${d.q} %</b>.`, 'etapes'), ligne('Vitesse captée :', c.el)); valider(bas, [c], [d.v * d.q / 100], 'Régler le vent', () => juste('Les hélices tournent !'), () => non(d.q === 50 ? '50 %, c’est la moitié.' : d.q === 25 ? '25 %, c’est le quart.' : '10 %, c’est le dixième.')); }
          if (n === 2) bas.append(p(`<b>Cristal.</b> Ses diagonales se coupent en leur milieu. ${{ rectangle: 'Elles ont la même longueur, mais ne sont pas perpendiculaires.', losange: 'Elles sont perpendiculaires, mais n’ont pas la même longueur.', carré: 'Elles ont la même longueur et sont perpendiculaires.' }[d.f]} Quel cadre lui faut-il ?`, 'etapes'), h('div', { class: 'barre-choix' }, ...['rectangle', 'losange', 'carré'].map(k => h('button', { class: 'tuile', type: 'button', onclick: () => k === d.f ? juste('Le cristal est bien tenu.') : non('Rectangle : diagonales de même longueur. Losange : perpendiculaires. Carré : les deux.') }, k))));
          if (n === 3) { const [L, l, H] = d.b, c = nb('Volume', { unite: 'm³', large: 3 }); bas.append(p('<b>Lest.</b> Pour voler droit, il faut remplir cette cuve d’eau. Quel est son volume ?', 'etapes'), div(svg('0 0 168 128', pave(L, l, H, [L + ' m', l + ' m', H + ' m']), `Cuve de ${L} m sur ${l} m sur ${H} m`), 'cuve-f'), ligne('Volume :', c.el)); valider(bas, [c], [L * l * H], 'Allumer le Cœur', () => juste(), () => non('Volume = longueur × largeur × hauteur.')); }
          montrer(bas); }, suiteFin = () => { gr.querySelectorAll('circle').forEach(c => c.setAttribute('fill', '#8fe0ff')); };
        zone.append(gr, bas); suite();
      },
      rappel: '<p><b>Abscisse :</b> chercher la valeur d’un intervalle, puis compter.</p><p><b>Pourcentages :</b> 50 % = la moitié, 25 % = le quart, 10 % = le dixième.</p><p><b>Diagonales :</b> même longueur pour le rectangle, perpendiculaires pour le losange, les deux pour le carré.</p><p><b>Volume du pavé droit :</b> longueur × largeur × hauteur.</p>',
      pouce: d => `<p>Altitude : ${fr(r2(3 + d.o / 10))} + ${fr(d.m / 10)}. Vent : ${d.v} ÷ ${100 / d.q}. Lest : ${d.b.join(' × ')}.</p>`,
      solution: d => `<p>Altitude : <b>${fr(r2(3 + (d.o + d.m) / 10))} km</b>. Vent : <b>${d.v * d.q / 100} km/h</b>. Cadre : <b>${d.f}</b>. Lest : <b>${d.b.reduce((a, b) => a * b)} m³</b>.</p>`, victoire: 'Il bat ! Le Cœur de vent bat !', apres: 'Le Cœur de vent tourne à pleine vitesse.'
    }
  ];

  /* ---------- Déroulement ---------- */
  const ILES = E.MORCEAUX_ILE, ici = () => E.etat().lieu, reste = m => EPREUVES[m].filter(x => !FAIT(x)), finis = () => ILES.filter(m => FAIT('fini-' + m)), D = id => E.donnees(id);
  const LE = { marche: 'le marché', voilerie: 'la voilerie', citernes: 'les citernes', coeur: 'le Cœur de vent', phare: 'le phare' }, COTE = { g: 'à gauche du phare', d: 'à droite du phare', b: 'sous le phare' };
  const INDICE = { marche: () => ['Madame Cancan a vu…', `<p>Le phare est à l’abscisse <b>${fr(D('prise-coeur').a)}</b>.</p>`], voilerie: () => ['Maître Queue-Plate a mesuré…', `<p>Le Cœur de vent est à une distance de <b>${fr(D('prise-coeur').e)}</b> du phare.</p>`], citernes: () => ['Rainette a remarqué…', `<p>Le Cœur de vent est plus <b>${D('prise-coeur').s > 0 ? 'loin' : 'près'}</b> de l’origine que le phare.</p>`] };
  const poserIle = async (m, k) => { const S = E.etat(); S.detail.ile = { ...S.detail.ile, [m]: k }; E.marquer('arrime-' + m); await E.cine({ id: 'arrimage-' + m }); E.aller(m, true); E.dire(LIEU[m][1]()); };
  /* L’élève choisit où accrocher le morceau : l’île n’a pas la même forme d’une partie à l’autre */
  const choisir = m => {
    const pris = Object.values(E.etat().detail.ile || {}), L = ['g', 'd', 'b'].filter(k => !pris.includes(k)); if (L.length === 1) return poserIle(m, L[0]);
    const G = { g: [22, 54], d: [118, 54], b: [70, 92] }, dessin = k => svg('0 0 180 130', Object.entries(G).map(([q, [x, y]]) => `<rect x="${x}" y="${y}" width="40" height="22" rx="9" fill="${q === k ? '#ffc857' : pris.includes(q) ? '#7be0a6' : 'none'}" stroke="${q === k ? '#fff' : '#9d97d0'}" stroke-width="3" ${q === k || pris.includes(q) ? '' : 'stroke-dasharray="5 5"'}/>`).join('') + `<rect x="70" y="52" width="40" height="22" rx="9" fill="#6fbf57" stroke="#fff" stroke-width="3"/><path d="M82 52l3-36h10l3 36z" fill="#fff" stroke="#1b1a3a" stroke-width="2"/><path d="M83 40h14l-1-10H84z" fill="#e5484d"/>`, '');
    E.fenetre(`Où veux-tu accrocher ${LE[m]} ?`, 'C’est ton île : à toi de choisir sa forme', h('div', { class: 'corps' }, h('div', { class: 'places' }, ...L.map(k => h('button', { class: 'tuile', type: 'button', html: dessin(k) + `<span>${COTE[k][0].toUpperCase() + COTE[k].slice(1)}</span>`, onclick: () => { E.fermer(); poserIle(m, k); } })))), 'e-place');
  };
  const suiteDe = async id => {
    const e = ENIGMES.find(q => q.id === id);
    if (id === 'phare') { await E.cine({ id: 'balayage' }); E.noter('mission', 'L’île en morceaux', '<p>L’orage a cassé l’île. Trois morceaux dérivent : le marché, la voilerie et les citernes. Le grappin du phare peut les ramener.</p>'); E.aller('archipel', true); return E.dire('Le marché, la voilerie, les citernes : ils sont tous là ! Touche celui que tu veux ramener en premier avec le grappin.'); }
    if (id === 'coeur') { await E.cine({ id: 'final' }); return E.gagner(); }
    if (e.m === 'coeur') { E.marquer('arrime-coeur'); await E.cine({ id: 'arrimage-coeur' }); E.aller('coeur', true); return E.dire(LIEU.coeur[1]()); }
    if (e.m) return choisir(e.m);
    const m = ILES.find(x => EPREUVES[x].includes(id)), n = reste(m).length; if (n) return E.dire(`${e.victoire} Encore ${n} réparation${s_(n)} ici.`);
    await E.cine({ id: 'reveil-' + m }); finir(m); E.dessiner(); E.ambiance(); const q = INDICE[m]();
    E.dire(`${q[0].replace('…', '')} : « ${{ marche: `Pendant la tempête, j’ai noté que le phare était à l’abscisse ${fr(D('prise-coeur').a)}.`, voilerie: `Le Cœur de vent est à ${fr(D('prise-coeur').e)} du phare.`, citernes: `Le Cœur est plus ${D('prise-coeur').s > 0 ? 'loin' : 'près'} de l’origine que le phare.` }[m]} » C’est noté dans le carnet. ${finis().length === 3 ? 'Nous avons les trois indices ! Retourne à la vue de l’île : il reste le Cœur à ramener.' : 'Retourne à la vue de l’île pour repêcher la suite.'}`);
  };
  const finir = m => { E.marquer('fini-' + m); E.noter('i-' + m, ...INDICE[m]()); };
  ENIGMES.forEach(e => { e.suite = () => suiteDe(e.id); });
  const vers = m => () => {
    if (m === 'phare') { E.aller('phare'); return; }
    if (m === 'coeur' && FAIT('prise-coeur') && !FAIT('arrime-coeur')) return suiteDe('prise-coeur');
    if (E.arrime(m)) return E.aller(m);
    if (FAIT('prise-' + m)) return choisir(m);
    const enCours = ILES.find(x => E.arrime(x) && !FAIT('fini-' + x)); if (enCours) { U.sound('bad'); return E.dire(`Le treuil ne tient qu’un morceau à la fois. Répare d’abord ${LE[enCours]} : il reste ${reste(enCours).length} réparation${s_(reste(enCours).length)}.`); }
    E.ouvrir('prise-' + m);
  };

  /* ---------- Les découvertes ---------- */
  const img = n => `<img src="${E.IMG[n]}" alt="">`, des = n => svg('0 0 200 150', E.DESSIN[n], ''), trio = () => svg('0 0 300 180', `<rect width="300" height="180" fill="#bfe3f7"/>` + [['ballon', 20, 6, 120, 167], ['mouton', 150, 84, 74, 77], ['canard', 216, 88, 50, 73], ['coq', 256, 92, 40, 62]].map(([n, x, y, w, k]) => `<image href="${E.IMG[n]}" x="${x}" y="${y}" width="${w}" height="${k}"/>`).join(''), 'Un ballon, un mouton, un canard et un coq');
  const FICHES = {
    ejiri: ['Le coup de vent à Ejiri', 'Katsushika Hokusai, vers 1830', img('ejiri'), 'Une rafale surprend des voyageurs japonais : un chapeau et des feuilles de papier s’envolent vers le mont Fuji.', 'Hokusai ne pouvait pas dessiner le vent, puisqu’il est invisible. Il a dessiné tout ce que le vent emporte !'],
    phono: ['La plus vieille chanson enregistrée', 'Édouard-Léon Scott de Martinville, 1860', img('phono'), 'Le 9 avril 1860, cet inventeur français enregistre « Au clair de la lune » avec son phonautographe, une machine qui trace les sons sur du papier noirci.', 'Il ne pouvait pas réécouter ! Le phonographe d’Edison, comme celui-ci, date de 1877. La chanson de 1860 n’a été réentendue qu’en 2008, grâce à un ordinateur.'],
    anemo: ['L’anémomètre à coupelles', 'John Thomas Romney Robinson, 1846', img('anemo'), 'Plus le vent est fort, plus les quatre coupelles tournent vite. En comptant les tours, on trouve la vitesse du vent.', 'Cet astronome irlandais pensait que le nombre de tours était proportionnel à la vitesse du vent. C’est presque vrai, et on s’en sert encore.'],
    verne: ['Jules Verne', '1828 – 1905', img('verne'), 'Son premier grand succès, en 1863, raconte un voyage dans les airs : « Cinq semaines en ballon ».', 'En 1895, il imagine « L’Île à hélice », une île artificielle qui se déplace sur l’océan grâce à ses moteurs. Une cousine de la nôtre !'],
    minerve: ['La Minerve', 'Étienne-Gaspard Robertson, 1804', img('minerve'), 'Ce ballon géant devait emmener soixante savants faire le tour du monde, avec une église, un théâtre et un observatoire.', 'Il n’a jamais été construit. Mais quel dessin !'],
    pourcent: ['D’où vient le signe % ?', 'Italie, quinzième siècle', des('pourcent'), 'Les marchands italiens écrivaient « per cento », c’est-à-dire « pour cent ». À force d’écrire vite, ils l’ont abrégé en « p c° ».', 'Au fil des siècles, l’abréviation est devenue deux petits ronds séparés par une barre.'],
    stevin: ['Simon Stevin', 'Bruges, 1548 – 1620', des('stevin'), 'En 1585, ce savant flamand publie « La Disme », un petit livre qui explique à tout le monde comment calculer avec des nombres décimaux.', 'Il a aussi construit un char à voiles pour un prince. Poussé par le vent, il roulait sur la plage plus vite que les chevaux.'],
    garcons: ['Le cerf-volant', 'Chine, il y a plus de 2 000 ans', img('garcons'), 'C’est aussi le nom d’un quadrilatère : il a deux paires de côtés consécutifs de même longueur, et ses diagonales sont perpendiculaires.', 'Ce n’est pas toujours un losange. Mais si ses quatre côtés sont égaux, il en devient un !'],
    citerne: ['La Citerne Basilique', 'Istanbul, vers 532', des('citerne'), 'Sous la ville, 336 colonnes soutiennent le plafond d’un immense réservoir construit pour l’empereur Justinien.', 'Il pouvait contenir environ 80 000 m³ d’eau. Un mètre cube, c’est 1 000 litres : cela fait 80 millions de litres !'],
    howard: ['Le nom des nuages', 'Luke Howard, 1803', des('howard'), 'Ce pharmacien anglais, passionné par le ciel, a donné aux nuages les noms latins que l’on utilise encore.', 'Cumulus veut dire « tas », stratus « couche » et cirrus « boucle de cheveux ».'],
    rubik: ['Le Rubik’s Cube', 'Ernő Rubik, 1974', img('rubik'), 'Ce professeur d’architecture hongrois cherchait à faire bouger les parties d’un objet sans qu’il se défasse.', 'On compte 3 × 3 × 3 = 27 petits cubes, mais il n’y en a que 26 : au centre se cache le mécanisme.'],
    laputa: ['Laputa, l’île volante', 'Jonathan Swift, 1726', img('ile'), 'Dans « Les Voyages de Gulliver », le héros découvre une île qui flotte dans le ciel, guidée par un énorme aimant.', 'Ses habitants ne pensent qu’aux mathématiques et à la musique. Même leur repas est découpé en triangles et en losanges !'],
    montgolfiere: ['Un mouton dans le ciel', 'Versailles, 19 septembre 1783', trio(), 'Les premiers passagers d’une montgolfière étaient un mouton, un canard et un coq. Leur vol a duré environ 8 minutes, sur à peu près 3,5 km.', 'On raconte que le mouton a été surnommé Montauciel. Depuis, toute ma famille porte ce nom !']
  };
  const nbF = () => Object.keys(FICHES).filter(f => FAIT('f-' + f)).length, NF = Object.keys(FICHES).length;
  const fiche = id => () => { const [n, d, im, a, b] = FICHES[id]; E.marquer('f-' + id); U.sound('pop'); E.fenetre(n, d, h('div', { class: 'corps fiche-savoir' }, div(im), h('div', {}, p(a), p(b), p(`Découvertes : ${nbF()} sur ${NF}`, 'etapes'))), 'e-fiche'); };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Repérage', 'Repérage sur une demi-droite graduée', ['phare', 'prise-voilerie', 'prise-citernes', 'prise-marche']], ['Proportionnalité', 'Proportionnalité et pourcentages', EPREUVES.marche], ['Quadrilatères', 'Quadrilatères', EPREUVES.voilerie], ['Volume', 'Pavé droit et volume', EPREUVES.citernes]];
  const cours = () => { let n = { marche: 1, voilerie: 2, citernes: 3 }[ici()] || 0; const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); v(); } }, t)), v = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); };
    v(); E.fenetre('Carnet de cours', '', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* ---------- Bandeau : l’altitude de l’île (elle perd 100 m par minute) et ses morceaux ---------- */
  let signe = '';
  const altitude = S => Math.max(0, Math.ceil(S.reste / 60) * 100);
  const bandeau = (el, S) => { const a = altitude(S), c = [a, ...ILES.map(m => FAIT('fini-' + m) ? 2 : E.arrime(m) ? 1 : 0), E.arrime('coeur')].join(); if (c === signe && el.firstChild) return; signe = c; el.className = 'pieces archi'; el.replaceChildren(h('span', { class: 'alti' + (a <= 500 ? ' bas' : ''), title: 'Altitude de l’île : elle perd 100 m par minute', html: svg('0 0 26 60', `<path d="M8 4v52" stroke="#fff3da" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<path d="M8 ${55 - i * 16.5}h7" stroke="#fff3da" stroke-width="3"/>`).join('')}<path d="M11 ${55 - a / 1000 * 16.5}l12-6v12z" fill="#ffc857"/>`, '') + `<b>${fr(a)} m</b>` }), h('span', { class: 'etat-ile', 'aria-label': `Morceaux réparés : ${finis().length} sur 3` }, ...ILES.concat('coeur').map(m => h('i', { class: FAIT('fini-' + m) ? 'on' : E.arrime(m) ? 'la' : '', title: E.NOMS[m] }, { marche: 'M', voilerie: 'V', citernes: 'C', coeur: '♥' }[m])))); };

  /* ---------- Les lieux ---------- */
  const NOMZ = { caisse: 'les fioles', carte: 'la carte', ballons: 'les ballons', voiles: 'le tri des voiles', mat: 'le grand mât', trace: 'la table à tracer', patron: 'la caisse en kit', cubes: 'les cubes de nuage', eau: 'le grand bassin' };
  const afaire = m => reste(m).map(z => NOMZ[z]).join(', '), LIEN = 'Touche le panneau « L’île » pour repartir.';
  const LIEU = {
    phare: ['Le phare', () => FAIT('phare') ? 'Le phare brille. Le canon à grappin, à droite, donne sur tout l’archipel.' : 'Bêêê ! Je suis Montauciel. L’orage a cassé notre île, et il fait tout noir ! Vite, rallume la lanterne du phare : touche-la.'],
    archipel: ['L’archipel', () => { const l = ILES.filter(m => !E.arrime(m)), c = ILES.find(m => E.arrime(m) && !FAIT('fini-' + m)); return FAIT('arrime-coeur') ? 'L’île est entière ! Monte au jardin du Cœur de vent, tout en haut.' : finis().length === 3 ? 'Regarde, tout là-haut : le Cœur de vent est sorti des nuages ! Lance le grappin.' : c ? `Il reste des réparations dans ${LE[c]} : ${afaire(c)}.` : `À la dérive : ${l.map(m => LE[m]).join(', ')}. Touche celui que tu veux ramener.`; }],
    marche: ['Le marché', () => reste('marche').length ? `Le marché des courants d’air ! On y vend du vent en bouteille. À réparer : ${afaire('marche')}.` : 'Le marché a rouvert. Ça sent la barbe à papa ! ' + LIEN],
    voilerie: ['La voilerie', () => reste('voilerie').length ? `La voilerie de Maître Queue-Plate. C’est elle qui pousse l’île. À réparer : ${afaire('voilerie')}.` : 'Toutes les voiles sont prêtes. ' + LIEN],
    citernes: ['Les citernes', () => reste('citernes').length ? `Les citernes gardent l’eau de pluie de toute l’île. À réparer : ${afaire('citernes')}.` : 'L’eau coule à nouveau. Quelle belle cascade ! ' + LIEN],
    coeur: ['Le Cœur de vent', () => 'Voilà le Cœur de vent. C’est lui qui fait flotter l’île… et il s’est arrêté ! Ranime-le, vite, avant de toucher l’orage !']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const joue = (z, f, oui, non) => () => { if (E.musique(z, `archipel/${f}.mp3`)) E.dire(oui); else E.dire(U.muted ? 'L’instrument marche, mais le son est coupé. Tu peux le remettre avec le bouton en haut.' : non); };
  const versIle = () => E.aller('archipel'), mouton = () => E.dire(LIEU[ici()][1]());
  const conseil = (nom, a, b, m) => dit(() => `${nom} : « ${reste(m).length ? a : b} »${reste(m).length ? ` Il reste : ${afaire(m)}.` : ''}`);
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/6e/ch${num}` });

  E.demarrer({
    id: '6e-p5', titre: 'L’Archipel décroché', sur: 'Escape game de maths · 6e, période 5', minutes: 30, depart: 'phare', retour: '../../index.html#/6e', pieces: [],
    mots: { equipe: 'Nom de ton île', exemple: 'Altaïa', numero: 'Numéro de vol', partie: 'Vol', commencer: 'Rallumer le phare', reprendre: 'Reprendre le vol', nouvelle: 'Nouveau vol', fin: 'réussi', jauge: 'Altitude', reserve: 'Temps avant l’orage', secours: 'Parachute', apres: 'l’île a fini sous parachute', carnet: 'Carnet', but: 'But', bientot: 'Plus que 500 m d’altitude ! L’orage gronde juste en dessous. Les rappels de cours sont gratuits.', vide: 'Nous touchons l’orage ! J’ouvre le grand parachute de secours. On continue, mais dépêche-toi !' },
    histoire: ['Tu habites sur une île qui flotte dans le ciel. Cette nuit, la foudre l’a cassée : le marché, la voilerie, les citernes et le Cœur de vent sont partis à la dérive.', 'Il te reste un phare, un grappin et un mouton. Repêche les morceaux, accroche-les où tu veux, et répare ton île. Sans son Cœur, elle perd 100 m par minute, et l’orage l’attend en bas !'],
    affiche: E.affiche, guide: { nom: 'Montauciel', img: E.IMG.mouton }, piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'L’île', f: () => FAIT('phare') ? ici() !== 'archipel' && E.aller('archipel') : E.dire('Il fait trop noir pour voir l’île. Rallume d’abord le phare.') }, { nom: 'Cours', f: cours }],
    fond: S => ({ phare: FAIT('phare') ? 'ciel' : 'orage', archipel: finis().length === 3 && !FAIT('arrime-coeur') ? 'orage' : 'ciel' })[S.lieu] || S.lieu,
    objectif: () => { const c = ILES.find(m => E.arrime(m) && !FAIT('fini-' + m)), l = ILES.filter(m => !E.arrime(m)); return (!FAIT('phare') ? 'Rallumer la lanterne du phare.' : c ? `Réparer ${LE[c]} : ${afaire(c)}.` : l.length ? `Ramener un morceau avec le grappin : ${l.map(m => LE[m]).join(', ')}.` : !FAIT('arrime-coeur') ? 'Ramener le Cœur de vent, grâce aux trois indices ci-dessous.' : 'Ranimer le Cœur de vent, dans le jardin du sommet.') + ` Découvertes : ${nbF()} sur ${NF}.`; },
    lignes: () => [['Découvertes', `${nbF()} sur ${NF}`]],
    parcours: `<p>L’élève rallume le phare (ch. 17), puis repêche trois morceaux dans l’ordre qu’il veut. Chaque lancer de grappin est une énigme du ch. 17, et chaque morceau demande ensuite trois réparations : le marché (ch. 18), la voilerie (ch. 19), les citernes (ch. 20). Il choisit aussi où accrocher chaque morceau : l’île n’a pas la même forme d’une équipe à l’autre, mais les énigmes sont les mêmes. Les trois indices reçus servent au dernier lancer, et le Cœur de vent mêle les quatre chapitres. Les ${NF} découvertes sont facultatives.</p>`,
    lieux: Object.fromEntries(Object.keys(LIEU).map(l => [l, { nom: LIEU[l][0], parole: () => { if (!FAIT('depart') && !FAIT('phare')) { E.marquer('depart'); setTimeout(async () => { await E.cine({ id: 'depart' }); if (ici() === 'phare') E.aller('phare', true); }, 80); } ILES.forEach(x => { if (!reste(x).length && !FAIT('fini-' + x)) finir(x); }); return LIEU[l][1](); }, decor: () => E.DECORS[l]() }])),
    zones: {
      phare: { phare: () => FAIT('phare') && !E.vu('archipel') ? suiteDe('phare') : E.ouvrir('phare'), grappin: () => FAIT('phare') ? versIle() : (U.sound('bad'), E.dire('Il fait trop noir pour viser ! Rallume d’abord la lanterne du phare.')), ile: versIle, mouton, coq: dit(() => FAIT('phare') ? 'Le coq : « Cocorico ! Enfin de la lumière. J’ai cru que le matin ne viendrait jamais. »' : 'Le coq : « Co… co… Il fait si noir que je ne sais plus quand chanter ! »'), phono: () => { E.marquer('f-phono'); joue('phono', 'clairdelune', '« Au clair de la lune », grésillant comme autrefois. C’est la première chanson jamais enregistrée, en 1860 ! Sa fiche est dans le carnet.', 'Le phonographe s’arrête. Touche-le encore pour réécouter.')(); E.noter('phono', FICHES.phono[0], `<p>${FICHES.phono[3]}</p><p>${FICHES.phono[4]}</p>`); }, 't-ejiri': fiche('ejiri'), 't-anemo': fiche('anemo'), 't-verne': fiche('verne') },
      archipel: Object.fromEntries(['phare', ...ILES, 'coeur'].map(m => ['va-' + m, vers(m)])),
      marche: { caisse: O('caisse'), carte: O('carte'), ballons: O('ballons'), ile: versIle, mouton, canard: conseil('Madame Cancan', 'Coin ! Vent du nord, brise de mer, petit courant d’air : tout est mélangé !', 'Tiens, une fiole de brise du matin. C’est cadeau !', 'marche'), orgue: joue('orgue', 'cancan', 'Le galop d’« Orphée aux Enfers », de Jacques Offenbach (1858). On l’appelle souvent le cancan. Madame Cancan danse !', 'L’orgue s’arrête. Touche-le encore pour réécouter.'), 't-minerve': fiche('minerve'), 't-pourcent': fiche('pourcent') },
      voilerie: { voiles: O('voiles'), mat: O('mat'), trace: O('trace'), ile: versIle, mouton, castor: conseil('Maître Queue-Plate', 'Une voile mal coupée, et l’île tourne en rond !', 'Avec ces voiles, on ira jusqu’à la Lune.', 'voilerie'), carillon: dit('Gling, gling… Le carillon à vent : plus un tube est long, plus sa note est grave.'), couture: dit('La machine à coudre. Un point tous les 2 mm : cela fait 5 points par centimètre, et 500 points par mètre !'), 't-stevin': fiche('stevin'), 't-garcons': fiche('garcons') },
      citernes: { patron: O('patron'), cubes: O('cubes'), eau: O('eau'), ile: versIle, mouton, grenouille: conseil('Rainette', 'Croâ ! Plus une goutte dans mon bassin. Ma peau est toute sèche !', 'Croââââ. Le bonheur, c’est un bassin plein.', 'citernes'), harpe: joue('harpe', 'harpe', 'Le vent joue tout seul sur les cordes ! C’est le Prélude en do majeur de Jean-Sébastien Bach (1722).', 'La harpe se tait. Touche-la encore pour réécouter.'), 't-citerne': fiche('citerne'), 't-howard': fiche('howard'), 't-rubik': fiche('rubik') },
      coeur: { coeur: () => FAIT('coeur') ? suiteDe('coeur') : E.ouvrir('coeur'), ile: versIle, mouton, chevre: dit('Dame Biquette : « Le Cœur a quatre anneaux, et chacun veut son réglage. Un seul oubli, et on dégringole ! »'), 't-laputa': fiche('laputa'), 't-montgolfiere': fiche('montgolfiere') }
    },
    chapitres: [ch(17, 'Repérage sur une demi-droite graduée'), ch(18, 'Proportionnalité et pourcentages'), ch(19, 'Quadrilatères'), ch(20, 'Pavé droit et volume')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Capitaine du ciel', mot: 'l’île est plus belle qu’avant, et le mouton te fait un salut militaire.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Architecte des nuages', mot: 'l’île est entière, et elle vole droit vers le soleil.' },
      { si: b => b.reste > 0, nom: 'Apprenti des airs', mot: 'un peu d’aide, beaucoup de vent, et une île sauvée.' },
      { si: () => true, nom: 'Héros au parachute', mot: 'l’atterrissage a été mouillé, mais l’île est repartie.' }
    ]
  });
})(window.MJ);
