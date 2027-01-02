/* De l’atome aux étoiles · 3e, période 5 (progression de David : chapitres 18 à 20).
   Une machine réduit l’élève : 10⁻³ m, puis 10⁻⁶, puis 10⁻⁹. Au retour elle s’emballe et le fait passer à 10²¹ m ; il redescend à 10⁷, puis à 1 m.
   Chaque monde est caché dans un détail du précédent (fonction voyage). Puissances et écriture scientifique = ch. 18,
   problèmes ouverts (trigonométrie, Thalès, Pythagore, équations, calcul littéral) = ch. 19, sujets DNB Scratch = ch. 20.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, frac = U.frac, C = E.COUL, { script, condition, executer } = MJ.Scr;
  /* Tous les sons sont faits pour ce jeu (outil sons-echelles.py) : un seul thème, aigu quand on est petit, grave quand on est grand */
  const SONS = ['reduction', 'retrecir', 'grandir', 'porte', 'reveil', 'crayon', 'pont', 'fourmis', 'bacteries', 'noyau', 'helice', 'ribosome', 'inversion', 'etoiles', 'descente', 'eclipse', 'signal', 'lentille', 'perdu', 'alerte', 'final'];
  E.bruits(Object.fromEntries(SONS.map(s => [s, `echelles/${s}.mp3`])));
  const FAM = { labo: 'bois', paillasse: 'bois', mousse: 'sousbois', cellule: 'bulle', adn: 'cristal', galaxie: 'cosmos', orbite: 'cosmos' };
  E.familles({ bois: 'echelles/f-bois.mp3', sousbois: 'echelles/f-sousbois.mp3', bulle: 'echelles/f-bulle.mp3', cristal: 'echelles/f-cristal.mp3', cosmos: 'echelles/f-cosmos.mp3' }, () => [FAM[E.etat() ? E.etat().lieu : 'paillasse']]);
  const bcl = bpm => 64 * 60 / bpm;
  E.fonds({ labo: ['echelles/fond-labo.mp3', bcl(72), .9], paillasse: ['echelles/fond-paillasse.mp3', bcl(92), .9], mousse: ['echelles/fond-mousse.mp3', bcl(84), .9], cellule: ['echelles/fond-cellule.mp3', bcl(66), 1], adn: ['echelles/fond-adn.mp3', bcl(80), .9], galaxie: ['echelles/fond-galaxie.mp3', bcl(54), 1], orbite: ['echelles/fond-orbite.mp3', bcl(72), 1], tension: ['echelles/fond-tension.mp3', bcl(132), .85] });
  const fond = S => S.reste <= 300 && S.reste > 0 ? 'tension' : S.lieu;
  const MORCEAUX = { boite: 'echelles/mozart.mp3', grillon: 'echelles/vivaldi.mp3', poste: 'echelles/holst.mp3' };

  const div = (html, cl = '') => h('div', { class: cl, html }), V = s => `<i class="var">${s}</i>`, x = V('x'), fr = E.fr, s_ = n => n > 1 ? 's' : '';
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }, ex = n => [...String(n)].map(c => SUP[c]).join(''), neg = n => String(n).replace('-', '−');
  const p10 = (n, b = 10) => `<span class="pw">${b}<sup>${neg(n)}</sup></span>`, u = (v, un) => `${fr(v)}\u00a0${un}`, mille = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const deci = n => n >= 0 ? mille('1' + '0'.repeat(n)) : '0,' + ('0'.repeat(-n - 1) + '1').replace(/(\d{3})(?=\d)/g, '$1\u00a0');
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#7cc6ff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const pt = (p, c, r = 8) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" stroke="#0b0e20" stroke-width="3"/>`;
  const nb = (label, o = {}) => champ({ label, large: 2, ...o });
  const expo = (base, c) => h('span', { class: 'pw' }, String(base), h('span', { class: 'expo' }, c.el));   // 10 puissance [case]
  const calc = (...p) => h('div', { class: 'calc' }, ...p.map(q => typeof q === 'string' ? h('span', { html: q }) : q.el || q));
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);

  /* Une épreuve en étapes. Étape à cases : { t, corps(cs), cases, vs, bt, non(r) } ; étape à choix : { t, choix, bon, non(c) }.
     « fait » est la ligne qui reste affichée une fois l’étape réussie ; « bravo » est le message ; « apres » sert à redessiner. */
  const etapes = (ctx, L, fin) => {
    const { zone, etat, garder, bien, non } = ctx; etat.n = etat.n || 0; const places = h('div', { class: 'zone' }); zone.append(places);
    const faite = e => { const f = div(`<p>${e.fait}</p>`, 'etape faite'); E.typo(f); return f; };
    const suite = (e, b) => { etat.n++; garder(); if (e.apres) e.apres(); if (etat.n === L.length) return fin(); bien(e.bravo || 'C’est juste.'); b.replaceWith(faite(e)); montre(); };
    const montre = () => { const e = L[etat.n], b = h('div', { class: 'etape' }, h('p', { html: e.t }));
      if (e.choix) { const B = e.choix.map((c, i) => h('button', { class: 'tuile', type: 'button', html: c, onclick: () => { if (i === e.bon) { B.forEach(t => { t.disabled = true; }); B[i].classList.add('ok'); suite(e, b); } else { B[i].classList.add('faux'); setTimeout(() => B[i].classList.remove('faux'), 1200); non(typeof e.non === 'function' ? e.non(i) : e.non); } } })); b.append(h('div', { class: e.cl || 'outils-choix' }, ...B)); }
      else { const cs = e.cases.map(o => nb(...o)), v = () => { const r = verifier(cs, e.vs); if (e.voir) e.voir(cs); if (r) r.every(Boolean) ? suite(e, b) : non(typeof e.non === 'function' ? e.non(r, cs) : e.non); }; b.append(...[].concat(e.corps(cs)), bouton(e.bt || 'Vérifier', v)); E.entree(b, v); }
      places.append(b); E.typo(b); if (etat.n) b.scrollIntoView({ block: 'nearest' }); };
    if (etat.n >= L.length) etat.n = L.length - 1; L.slice(0, etat.n).forEach(e => { places.append(faite(e)); if (e.apres) e.apres(); }); montre();
  };

  /* ---------- Données ---------- */
  const PREF = { milli: ['un millimètre', '1\u00a0mm', -3, 'un millième de mètre'], micro: ['un micromètre', '1\u00a0µm', -6, 'un millionième de mètre'], nano: ['un nanomètre', '1\u00a0nm', -9, 'un milliardième de mètre'], kilo: ['un kilomètre', '1\u00a0km', 3, 'mille mètres'] };
  const ANG = { 30: ['0,5', '0,87', '0,58'], 37: ['0,6', '0,8', '0,75'], 53: ['0,8', '0,6', '1,33'] };
  const TAILLES = [[['un virus', '0,000\u00a0000\u00a01', 1, -7], ['un globule rouge', '0,000\u00a0007', 7, -6]], [['un cheveu (épaisseur)', '0,000\u00a008', 8, -5], ['un grain de pollen', '0,000\u00a003', 3, -5]], [['une fourmi', '0,005', 5, -3], ['une puce', '0,002', 2, -3]], [['la tour Eiffel', '330', 3.3, 2], ['le mont Blanc', '4\u00a0800', 4.8, 3]]];
  const PLAN = [['Mars', 3, 11], ['Jupiter', 6, 11], ['Uranus', 3, 12], ['Pluton', 6, 12]], POLY = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier' };
  const OUT = ['Pythagore', 'Thalès', 'Trigonométrie', 'Équation'];

  /* Triangle rectangle du crayon : angle au sol, hauteur cherchée */
  const figCrayon = d => { const t = d.a * Math.PI / 180, k = Math.min(430 / Math.cos(t), 250 / Math.sin(t)), A = [60, 290], B = [60 + k * Math.cos(t), 290], K = [B[0], 290 - k * Math.sin(t)], r = 62, m = (d.a / 2) * Math.PI / 180;
    return svg('0 0 640 340', `<rect x="${B[0]}" y="${K[1]}" width="96" height="${290 - K[1]}" fill="#7a2231" stroke="#0b0e20" stroke-width="5"/><path d="M${B[0]} ${(290 + K[1]) / 2}h96" stroke="#0b0e20" stroke-width="5"/>` + seg([10, 290], [630, 290], '#c9a46a', 6) + seg(A, K, '#0b0e20', 20) + seg(A, K, '#ffc857', 13) + `<path d="M${A[0] + r} 290A${r} ${r} 0 0 0 ${A[0] + r * Math.cos(t)} ${290 - r * Math.sin(t)}" stroke="#ff9a8a" stroke-width="5" fill="none"/>` + tx(A[0] + (r + 34) * Math.cos(m), 298 - (r + 34) * Math.sin(m), d.a + '°', 27, '#ffb0a4') + `<path d="M${B[0] - 20} 290v-20h20" stroke="#fff" stroke-width="4" fill="none"/>` + tx((A[0] + K[0]) / 2 - 24 * Math.sin(t) - 8, (A[1] + K[1]) / 2 - 24 * Math.cos(t), d.L + ' cm', 29, '#ffc857', 'end') + seg([B[0], 290], K, '#6cc5ff', 7) + tx(B[0] + 48, (290 + K[1]) / 2 - 12, 'h ?', 32, '#bfe6ff') + tx(A[0] - 8, 322, 'A', 26) + tx(B[0], 322, 'B', 26) + tx(K[0], K[1] - 14, 'C', 26), `Triangle ABC rectangle en B : AC mesure ${d.L} cm, l’angle en A mesure ${d.a}°, on cherche BC`); };
  /* Deux tiges et Hector, avec leurs ombres découpées en parts égales à l’ombre d’Hector */
  const figOmbre = (d, j) => { const k = d.k[j], px = Math.min(52, 430 / k), H = 2 * 130 / (2 * 5), y = 250, x0 = 150, hh = Math.min(200, 36 * k), h1 = hh / k, L = k * px; let g = seg([10, y], [630, y], '#8a6540', 6);
    g += seg([x0, y], [x0, y - hh], '#c9733a', 10) + `<ellipse cx="${x0}" cy="${y - hh + 8}" rx="13" ry="22" fill="#c9733a" stroke="#0b0e20" stroke-width="4"/>` + seg([x0, y - hh], [x0 + L, y], '#ffe27a', 3, 'stroke-dasharray="9 7"');
    for (let i = 0; i < k; i++) g += seg([x0 + i * px + 3, y + 9], [x0 + (i + 1) * px - 3, y + 9], i % 2 ? '#6cc5ff' : '#a9d8ff', 9);
    const hx = x0 + (k - 1) * px; g += `<image href="${E.IMG.hector}" x="${hx - h1 * .5}" y="${y - h1}" width="${h1}" height="${h1}"/>` + tx(x0 + L / 2, y + 48, `ombre de la tige : ${fr(d.s * k)} mm`, 24, '#bfe6ff') + tx(x0 - 24, y - hh / 2, 'h ?', 30, '#ffc9a0', 'end') + tx(Math.min(560, hx + px + 16), y - h1 - 12, `Hector : 2 mm`, 22, '#cfe3c9') + tx(x0, y - hh - 24, j ? 'B' : 'A', 32, '#ffc857'); return svg('0 0 640 306', g, `Tige ${j ? 'B' : 'A'} : son ombre contient ${k} fois l’ombre d’Hector`); };
  const figFourmi = (n, c, rep, ang) => { const E1 = executer([{ op: 'stylo' }, { op: 'repeter', n: rep, corps: [{ op: 'avancer', n: c }, { op: 'gauche', a: ang }] }], { x: 0, y: 0, d: 90 }), P = [[0, 0], ...E1.traits.map(t => [t[2], t[3]])], X = P.map(p => p[0]), Y = P.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), e = Math.min(...Y), f = Math.max(...Y), w = Math.max(b - a, (f - e) * 1.5, c * 1.5), k = 300 / w, Q = p => [(200 + (p[0] - (a + b) / 2) * k).toFixed(1), (130 - (p[1] - (e + f) / 2) * k).toFixed(1)];
    return svg('0 0 400 260', `<rect width="400" height="260" rx="14" fill="#3a2412"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${i * i * 37 % 397}" cy="${i * i * i * 13 % 257}" r="${2 + i % 3}" fill="#6b4a2c"/>`).join('')}<path d="M${P.map(p => Q(p).join(' ')).join('L')}" fill="none" stroke="#ffc857" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="100" class="trace"/>${P.map(p => pt(Q(p), '#fff', 5)).join('')}<image href="${E.IMG.fourmi}" x="${Q(P.at(-1))[0] - 34}" y="${Q(P.at(-1))[1] - 24}" width="68" height="30"/>`, 'Tracé de la fourmi'); };
  const figBact = n => { const N = 2 ** n, c = Math.ceil(Math.sqrt(N * 2)), w = 600 / c, r = Math.ceil(N / c); return svg(`0 0 600 ${Math.max(150, r * w * .8 + 10)}`, Array.from({ length: N }, (_, i) => E.bacterie(w / 2 + i % c * w, w * .45 + Math.floor(i / c) * w * .8, Math.min(1, w / 130), (i * 37 % 40) - 20)).join(''), `${N} bactéries`); };
  /* Œil, Lune et Soleil alignés ; om : distance de l’œil à la Lune */
  const figEclipse = (d, om) => { const O = [40, 170], k = 520 / d.OS, S = 130, xs = O[0] + 520, R = S, xm = O[0] + om * k, rm = S * d.M / d.S, cone = a => (a - O[0]) / 520 * S, cache = Math.abs(om * d.r - d.OS) < 1e-6;
    return svg('0 0 660 340', `<path d="M${O}L${xs} ${170 - S}V${170 + S}Z" fill="#ffe27a" opacity="${cache ? .12 : .3}"/>` + seg(O, [xs, 170 - S], '#ffe27a', 3) + seg(O, [xs, 170 + S], '#ffe27a', 3) + `<path d="M${xs} ${170 - S}A${S * .35} ${S} 0 0 1 ${xs} ${170 + S}Z" fill="#ffd24f"/>` + seg([xs, 170 - S], [xs, 170 + S], '#ff9d1c', 8) + seg(O, [xs, 170], '#fff', 2, 'stroke-dasharray="6 7"') + seg([xm, 170 - rm], [xm, 170 + rm], '#cfd6e6', 11) + `<ellipse cx="${O[0] - 14}" cy="170" rx="20" ry="14" fill="#fff"/><circle cx="${O[0] - 6}" cy="170" r="8" fill="#12101a"/>` + tx(xm, 170 - rm - 14, 'Lune : ' + d.M + ' cm', 22, '#e6ebf7', 'middle', 'stroke="#1a2045" stroke-width="7" paint-order="stroke"') + tx(xs - 12, 24, 'Soleil : ' + d.S + ' cm', 23, '#ffe27a', 'end') + seg([O[0], 322], [xs, 322], '#8ec9ff', 3) + seg([O[0], 312], [O[0], 332], '#8ec9ff', 3) + seg([xs, 312], [xs, 332], '#8ec9ff', 3) + `<rect x="${O[0] + 205}" y="302" width="110" height="38" fill="#0b0e20"/>` + tx(O[0] + 260, 331, d.OS + ' cm', 25, '#bfe6ff') + tx(O[0] - 14, 206, 'O', 24), 'L’œil en O, la Lune et le Soleil alignés'); };

  /* ---------- Les trois problèmes de la carte du ciel ---------- */
  const PB = {
    0: d => ['Le triangle est rectangle. On connaît deux côtés, on cherche le troisième.', svg('0 0 260 190', `<path d="M40 160V30L220 160Z" fill="#1c3a6a" stroke="#7ff0ff" stroke-width="4"/><path d="M40 142h18v18" stroke="#fff" stroke-width="3" fill="none"/>` + tx(22, 102, 3 * d.k, 24) + tx(130, 184, 4 * d.k, 24) + tx(146, 82, '?', 32, '#ffc857') + [[40, 30], [40, 160], [220, 160]].map(p => pt(p, '#fff', 7)).join(''), 'Triangle rectangle, deux côtés connus')],
    1: () => ['Les deux droites bleues sont parallèles. On connaît trois longueurs, on cherche la quatrième.', svg('0 0 260 190', `<path d="M130 20L30 170M130 20L230 170" stroke="#fff" stroke-width="4"/><path d="M90 80H170M43 150H217" stroke="#6cc5ff" stroke-width="6"/>` + tx(130, 72, 2, 24) + tx(130, 142, '?', 32, '#ffc857') + tx(94, 54, 3, 24) + tx(36, 104, 9, 24) + [[130, 20], [90, 80], [170, 80], [43, 150], [217, 150]].map(p => pt(p, '#fff', 7)).join(''), 'Deux droites parallèles coupées par deux sécantes')],
    2: () => ['Le triangle est rectangle. On connaît un angle et un côté, on cherche un autre côté.', svg('0 0 260 190', `<path d="M40 160H220V40Z" fill="#1c3a6a" stroke="#7ff0ff" stroke-width="4"/><path d="M202 160v-18h18" stroke="#fff" stroke-width="3" fill="none"/><path d="M84 160a44 44 0 0 0-8-26" stroke="#ff9a8a" stroke-width="4" fill="none"/>` + tx(112, 150, '35°', 22, '#ffb0a4') + tx(118, 88, 20, 24) + tx(240, 108, '?', 32, '#ffc857') + [[40, 160], [220, 160], [220, 40]].map(p => pt(p, '#fff', 7)).join(''), 'Triangle rectangle, un angle et un côté connus')],
    3: () => ['Deux étoiles ont 80 planètes à elles deux. La grande en a 3 fois plus que la petite.', svg('0 0 260 190', `<rect x="30" y="40" width="50" height="40" fill="#ffc857"/>${[0, 1, 2].map(i => `<rect x="${30 + i * 52}" y="110" width="50" height="40" fill="#8ec9ff"/>`).join('')}` + tx(55, 69, '?', 28, '#12101a') + tx(214, 105, '80', 28) + '<path d="M192 40q12 0 12 26t8 29q-8 3-8 29t-12 26" stroke="#fff" stroke-width="3" fill="none"/>', 'Une barre et trois barres égales : 80 en tout')]
  };
  const paires = (R) => { const [a, b, c, e, f] = distincts(R, 5, 2, 6), L = R.melange([[`${a}(${x} + ${b})`, `${a}${x} + ${a * b}`], [`(${x} + ${c})(${x} − ${c})`, `${x}² − ${c * c}`], [`(${x} + ${e})²`, `${x}² + ${2 * e}${x} + ${e * e}`], [`${x}(${x} + ${f})`, `${x}² + ${f}${x}`], [`${a}${x} + ${b}${x}`, `${a + b}${x}`]]); return { g: L.map(p => p[0]), b: L.map(p => p[1]), ordre: R.melange([0, 1, 2, 3, 4, 5]), intrus: `${x}² + ${e * e}` }; };
  const v = n => ({ v: n }), prog = (b, cl = '') => div(script([{ op: 'drapeau' }, ...b]), 'prog ' + cl);
  const ribo = d => [{ op: 'demander', q: 'Quel nombre ?' }, { op: 'mettre', v: 'a', n: { plus: [{ rep: true }, d.p] } }, { op: 'mettre', v: 'b', n: { moins: [{ rep: true }, d.q] } }, { op: 'dire', n: { fois: [v('a'), v('b')] } }];
  const atter = d => { let n = 7; const L = [7]; while (n !== 0 && L.length < 12) { n -= n > d.S ? d.a : 1; L.push(n); } return L; };

  const ENIGMES = [
    /* ================= 10⁻³ m : la paillasse ================= */
    {
      id: 'reveil', ch: 18, titre: 'Le réveil du scaphandre', partie: 'Puissances de 10 et préfixes',
      tirage: R => ({ o: R.melange(['milli', 'micro', 'nano', 'kilo']) }),
      consigne: 'L’écran du scaphandre a perdu ses réglages. Trouve l’exposant de chaque unité avec les boutons, puis vérifie.',
      rendu(ctx) {
        const { d, zone, etat, garder, bien, non, ok } = ctx; etat.e = etat.e || d.o.map(() => 0);
        const fin = () => { const b = h('div', { class: 'zone' }); zone.append(b); etapes({ ...ctx, zone: b, etat: etat.s = etat.s || {} }, [{ t: 'Tu mesurais environ 1 m. La machine a divisé ta taille par 1 000. Combien mesures-tu ?', cases: [['Exposant de ta taille']], vs: [-3], corps: c => calc(expo(10, c[0]), 'm'), bt: 'Allumer l’écran', non: '1 000 = 10³. Diviser 1 par 10³, c’est multiplier par 10 avec un exposant négatif.' }], () => ok('Écran allumé. Tu mesures 10⁻³ m : un millimètre tout rond.')); };
        const L = d.o.map((k, i) => { const [nom, s, , mot] = PREF[k], o = h('output'), de = h('span', { class: 'deci' }), B = [-1, 1].map(q => h('button', { class: 'tuile', type: 'button', 'aria-label': `${nom} : exposant ${q < 0 ? 'moins' : 'plus'} un`, onclick: () => { etat.e[i] = Math.max(-9, Math.min(9, etat.e[i] + q)); U.sound('pop'); garder(); p(); } }, q < 0 ? '−' : '+')), el = h('div', { class: 'prefixe' }, h('span', { html: `${s}<small>${nom}, ${mot}</small>` }), h('span', { class: 'pas' }, B[0], o, B[1]), de); const p = () => { o.innerHTML = p10(etat.e[i]); de.textContent = deci(etat.e[i]) + ' m'; el.classList.remove('faux', 'juste'); }; p(); return { el, B, k }; });
        zone.append(h('div', { class: 'prefixes' }, ...L.map(l => l.el)));
        if (etat.ok) { L.forEach(l => l.B.forEach(b => { b.disabled = true; })); return fin(); }
        const b = bouton('Vérifier', () => { const f = L.filter((l, i) => { const j = etat.e[i] === PREF[l.k][2]; l.el.classList.toggle('juste', j); l.el.classList.toggle('faux', !j); return !j; }); if (f.length) return non(`${f.length} ligne${s_(f.length)} à revoir. Compare l’écriture décimale, à droite, avec les mots de gauche.`); etat.ok = true; garder(); b.remove(); L.forEach(l => l.B.forEach(q => { q.disabled = true; })); bien('Les quatre unités sont réglées.'); fin(); }); zone.append(b);
      },
      rappel: `<p>${p10(3)} = 1 000 : le 1 est suivi de 3 zéros. ${p10(-3)} = ${frac(1, '10<sup>3</sup>')} = 0,001 : le 1 est au 3<sup>e</sup> rang après la virgule.</p><p>kilo : ${p10(3)} · milli : ${p10(-3)} · micro : ${p10(-6)} · nano : ${p10(-9)}.</p>`,
      pouce: () => '<p>Un millième : 1 000 a 3 zéros, donc l’exposant est −3. Fais pareil avec un millionième (6 zéros) et un milliardième (9 zéros).</p>',
      solution: () => `<p>1 mm = <b>${p10(-3)} m</b>, 1 µm = <b>${p10(-6)} m</b>, 1 nm = <b>${p10(-9)} m</b>, 1 km = <b>${p10(3)} m</b>. Ta taille : 1 ÷ ${p10(3)} = <b>${p10(-3)} m</b>.</p>`,
      victoire: 'Ton écran marche ! Maintenant, il faut monter. Ce crayon, appuyé contre les livres, ferait une belle rampe.', apres: 'Ton scaphandre est réglé. Il affiche ta taille en haut de l’écran.'
    },
    {
      id: 'crayon', ch: 19, titre: 'La rampe du crayon', partie: 'Problème ouvert : choisir l’outil, puis calculer',
      besoin: () => FAIT('reveil') ? null : 'Ton scaphandre ne répond pas encore. Touche-le d’abord pour régler son écran.',
      tirage: R => { const [a, L] = R.un([[30, 10], [30, 12], [30, 16], [37, 10], [37, 20], [53, 10], [53, 20]]); return { a, L, h: L * { 30: .5, 37: .6, 53: .8 }[a] }; },
      consigne: d => `Le crayon mesure ${u(d.L, 'cm')} de long et 7\u00a0mm d’épaisseur. Il fait un angle de ${d.a}° avec la table. Quelle hauteur h atteint-il ?`,
      rendu(ctx) { const { d, zone, ok } = ctx, [s, c, t] = ANG[d.a]; zone.append(div(figCrayon(d), 'figure'));
        etapes(ctx, [
          { t: 'Quel outil choisis-tu ?', choix: ['Pythagore', 'Thalès', 'Trigonométrie'], bon: 2, non: i => i ? 'Thalès demande deux droites parallèles. Ici, il n’y en a pas.' : 'Pythagore demande deux côtés connus. Ici, on connaît un côté et un angle.', bravo: 'Oui : triangle rectangle, un angle et un côté connus.', fait: 'Outil : <b>trigonométrie</b>, car on connaît un angle et un côté.' },
          { t: 'Par rapport à l’angle A, h est le côté opposé et le crayon est l’hypoténuse. Quelle formule ?', choix: [`cos A = ${frac('adjacent', 'hypoténuse')}`, `sin A = ${frac('opposé', 'hypoténuse')}`, `tan A = ${frac('opposé', 'adjacent')}`], bon: 1, non: 'Il faut la formule qui contient le côté opposé et l’hypoténuse.', fait: `sin ${d.a}° = ${frac('h', d.L)}, donc h = ${d.L} × sin ${d.a}°` },
          { t: `sin ${d.a}° ≈ ${s} · cos ${d.a}° ≈ ${c} · tan ${d.a}° ≈ ${t}`, cases: [['Valeur du sinus', { large: 3 }], ['Hauteur', { unite: 'cm' }]], vs: [Number(s.replace(',', '.')), d.h], corps: q => calc(`h = ${d.L} ×`, q[0], '=', q[1]), bt: 'Grimper', non: r => r[0] ? `Le sinus est bon. Calcule ${d.L} × ${s}.` : 'Lis la valeur du sinus dans la ligne du dessus.' }
        ], () => ok(`h = ${fr(d.h)} cm. Le haut du crayon dépasse le bord du terrarium !`)); },
      rappel: `<p>Pour un problème ouvert : je dessine, je note ce que je connais, je choisis l’outil.</p><p>Triangle rectangle et deux côtés connus : <b>Pythagore</b>. Triangle rectangle et un angle : <b>trigonométrie</b>. Droites parallèles : <b>Thalès</b>.</p><p>cos = ${frac('adjacent', 'hypoténuse')}, sin = ${frac('opposé', 'hypoténuse')}, tan = ${frac('opposé', 'adjacent')}.</p>`,
      pouce: d => `<p>h est en face de l’angle de ${d.a}° : c’est le côté opposé. Le crayon est l’hypoténuse. L’épaisseur du crayon ne sert à rien.</p>`,
      solution: d => `<p>Trigonométrie : sin ${d.a}° = ${frac('h', d.L)}, donc h = ${d.L} × ${ANG[d.a][0]} = <b>${fr(d.h)} cm</b>.</p>`,
      victoire: 'Quelle escalade ! De là-haut, on peut sauter dans le terrarium. Touche le bocal de mousse.', apres: 'Le crayon sert de rampe jusqu’au terrarium.'
    },
    /* ================= 10⁻³ m : la mousse ================= */
    {
      id: 'ombre', ch: 19, titre: 'Un pont au-dessus du ravin', partie: 'Problème ouvert : théorème de Thalès et ombres',
      tirage: R => { const a = R.ent(4, 6), b = R.ent(2, 3); return { s: R.ent(3, 5), k: [a, b], w: 2 * a - 1 }; },
      consigne: d => `Le ravin mesure ${u(d.w, 'mm')} de large. Quelle tige est assez haute pour servir de pont ? Hector mesure 2\u00a0mm et son ombre ${u(d.s, 'mm')}. Les rayons du soleil sont parallèles.`,
      rendu(ctx) { const { d, zone, ok } = ctx, fig = div('', 'figure'); zone.append(fig); const voir = j => { fig.innerHTML = figOmbre(d, j); E.typo(fig); }; voir(0);
        const un = j => ({ t: `Tige ${'AB'[j]} : combien de fois l’ombre d’Hector tient-elle dans l’ombre de la tige ?`, cases: [['Nombre de fois'], ['Hauteur', { unite: 'mm' }]], vs: [d.k[j], 2 * d.k[j]], corps: c => [calc(`${d.s * d.k[j]} ÷ ${d.s} =`, c[0]), calc('hauteur = 2 × ce nombre =', c[1])], non: r => r[0] ? 'La tige est agrandie autant de fois que son ombre. Multiplie les 2 mm d’Hector par ce nombre.' : 'Compte les parts bleues sous la tige : chacune est une ombre d’Hector.', fait: `Tige ${'AB'[j]} : ${d.k[j]} fois plus haute qu’Hector, donc <b>${u(2 * d.k[j], 'mm')}</b>.`, apres: () => voir(1) });
        etapes(ctx, [un(0), un(1), { t: `Le ravin mesure ${u(d.w, 'mm')}. Quelle tige fais-tu tomber ?`, choix: ['La tige A', 'La tige B'], bon: 0, non: 'Cette tige est plus courte que le ravin : elle tomberait à l’eau.' }], () => ok(`${2 * d.k[0]} mm, c’est plus que ${d.w} mm. La tige A suffit !`)); },
      rappel: `<p>Les rayons du soleil sont parallèles : les deux triangles sont donc en situation de <b>Thalès</b>.</p><p>${frac('hauteur de la tige', 'hauteur d’Hector')} = ${frac('ombre de la tige', 'ombre d’Hector')}</p><p>Si l’ombre est 3 fois plus longue, l’objet est 3 fois plus haut.</p>`,
      pouce: d => `<p>Tige A : ${d.s * d.k[0]} ÷ ${d.s} = ${d.k[0]}. Elle est donc ${d.k[0]} fois plus haute qu’Hector, qui mesure 2 mm.</p>`,
      solution: d => `<p>Tige A : ${d.s * d.k[0]} ÷ ${d.s} = <b>${d.k[0]}</b>, donc 2 × ${d.k[0]} = <b>${2 * d.k[0]} mm</b>.<br>Tige B : ${d.s * d.k[1]} ÷ ${d.s} = <b>${d.k[1]}</b>, donc 2 × ${d.k[1]} = <b>${2 * d.k[1]} mm</b>.<br>Ravin de ${d.w} mm : c’est la <b>tige A</b>.</p>`,
      victoire: 'Timber ! La tige est tombée pile en travers du ravin. La goutte d’eau est à portée de pattes.', apres: 'Le pont tient bon. Ne regarde pas en bas.'
    },
    {
      id: 'fourmi', ch: 20, titre: 'Le convoi des fourmis', partie: 'Scratch : compléter une boucle',
      tirage: R => ({ n: R.un([3, 4, 5, 6, 8]), c: R.un([10, 20, 30]) }),
      consigne: d => `Les fourmis ont trouvé une lentille rouge. Pour la soulever, leur cheffe doit tracer autour d’elle ${POLY[d.n]} de côté ${u(d.c, 'mm')}. Complète son programme.`,
      rendu({ d, zone, etat, garder, bien, non, ok }) {
        const cs = [nb('Nombre de répétitions'), nb('Angle en degrés')], p = prog([{ op: 'stylo' }, { op: 'repeter', n: '<span data-t="0"></span>', corps: [{ op: 'avancer', n: d.c }, { op: 'gauche', a: '<span data-t="1"></span>' }] }]), fig = div(figFourmi(d.n, d.c, 1, 90), 'figure'), bas = h('div', { class: 'zone' });
        cs.forEach((c, i) => p.querySelector(`[data-t="${i}"]`).append(c.i)); zone.append(h('div', { class: 'deux large blocs' }, p, fig), bas);
        const suite = () => { const c = nb('Périmètre', { unite: 'mm', large: 3 }), b = h('div', { class: 'etape' }, h('p', {}, 'Quelle distance la fourmi a-t-elle parcourue en tout ?'), calc(`${d.n} × ${d.c} =`, c)), go = () => { const r = verifier([c], [d.n * d.c]); if (r) r[0] ? ok('Le convoi démarre. Une, deux ! Une, deux !') : non('À chaque tour de boucle, elle avance une fois. Multiplie.'); }; b.append(bouton('Lancer le convoi', go)); E.entree(b, go); bas.replaceChildren(b); E.typo(b); b.scrollIntoView({ block: 'nearest' }); };
        const pret = () => { fig.innerHTML = figFourmi(d.n, d.c, d.n, 360 / d.n); cs.forEach((c, i) => { c.i.value = [d.n, 360 / d.n][i]; c.marque(true); }); suite(); };
        if (etat.ok) return pret();
        const go = () => { const r = verifier(cs, [d.n, 360 / d.n]); if (!r) return; const R1 = E.lire(cs[0].v), A = E.lire(cs[1].v); if (R1 > 0 && R1 <= 20 && Number.isInteger(R1) && A != null && Math.abs(A) <= 360) fig.innerHTML = figFourmi(d.n, d.c, R1, A); if (r.every(Boolean)) { etat.ok = true; garder(); bien('Le tracé se referme parfaitement.'); return suite(); } non(!r[0] ? `Combien de côtés a ${POLY[d.n]} ? C’est le nombre de répétitions.` : `La fourmi fait un tour complet, 360°, en ${d.n} virages égaux. Regarde son tracé.`); };
        bas.append(bouton('Tester le programme', go)); E.entree(p, go);
      },
      rappel: '<p>« Répéter 4 fois » exécute 4 fois les blocs qui sont à l’intérieur.</p><p>Pour tracer un polygone régulier, on répète autant de fois qu’il y a de côtés. Le lutin fait un tour complet, donc il tourne de <b>360° ÷ nombre de côtés</b> à chaque virage.</p><p>Exemple : pour un polygone à 10 côtés, on tourne de 36°.</p>',
      pouce: d => `<p>Il y a ${d.n} côtés, donc ${d.n} répétitions. L’angle : 360 ÷ ${d.n}.</p>`,
      solution: d => `<p>Répéter <b>${d.n}</b> fois, tourner de 360 ÷ ${d.n} = <b>${360 / d.n}°</b>. Distance : ${d.n} × ${d.c} = <b>${d.n * d.c} mm</b>.</p>`,
      gain: () => E.prendre('rouge'), victoire: 'Première lentille ! La machine en a perdu trois en explosant. Avec les trois, on pourra s’agrandir.', apres: 'Les fourmis marchent au pas. Elles sont très fières.'
    },
    {
      id: 'plongee', ch: 18, titre: 'La plongée dans la goutte', partie: 'Quotient de puissances de 10',
      tirage: R => ({ m: R.ent(2, 5) }),
      consigne: d => h('span', { html: `La deuxième lentille est tombée dans une cellule de mousse, large de ${d.m} × ${p10(-5)} m. Pour y entrer, tu dois mesurer ${p10(-6)} m.` }),
      rendu(ctx) { const { d, ok } = ctx; etapes(ctx, [
        { t: `Tu mesures ${p10(-3)} m. Par quelle puissance de 10 dois-tu diviser ta taille ?`, cases: [['Exposant du diviseur']], vs: [3], corps: c => calc(`${p10(-3)} ÷`, expo(10, c[0]), `= ${p10(-6)}`), non: 'On soustrait les exposants : −3 moins quel nombre donne −6 ?', bravo: 'Réglage prêt.', fait: `${p10(-3)} ÷ ${p10(3)} = ${p10(-6)}` },
        { t: `Écris la largeur de la cellule avec ${p10(-6)} : elle sera combien de fois plus grande que toi ?`, cases: [['Nombre de fois']], vs: [10 * d.m], corps: c => calc(`${d.m} × ${p10(-5)} =`, c[0], `× ${p10(-6)}`), bt: 'Plonger', non: `${'10⁻⁵'} est 10 fois plus grand que ${'10⁻⁶'}. Multiplie ${d.m} par 10.` }
      ], () => ok(`La cellule sera ${10 * d.m} fois plus large que toi. Prends ta respiration !`)); },
      rappel: `<p>${p10('n')} × ${p10('m')} = ${p10('n+m')} : on additionne les exposants.</p><p>${frac(p10('n'), p10('m'))} = ${p10('n−m')} : on soustrait les exposants.</p><p>Exemple : ${p10(-2)} ÷ ${p10(4)} = ${p10(-6)}.</p>`,
      pouce: () => `<p>−3 − 3 = −6. Et ${p10(-5)} = 10 × ${p10(-6)}.</p>`,
      solution: d => `<p>${p10(-3)} ÷ <b>${p10(3)}</b> = ${p10(-6)}. Puis ${d.m} × ${p10(-5)} = <b>${10 * d.m}</b> × ${p10(-6)}.</p>`,
      victoire: 'Accroche-toi, on rétrécit !', apres: 'La goutte est ouverte.'
    },
    /* ================= 10⁻⁶ m : la cellule ================= */
    {
      id: 'division', ch: 18, titre: 'Une armée de bactéries', partie: 'Puissances de 2 et produit de puissances',
      tirage: R => ({ k: R.ent(5, 7), j: R.ent(2, 4) }),
      consigne: d => `La lentille verte est derrière une paroi épaisse. Il faut ${2 ** d.k} bactéries pour la percer, et il n’y en a qu’une. À chaque division, leur nombre double.`,
      rendu(ctx) { const { d, zone, ok } = ctx, fig = div(figBact(0), 'figure bact'); zone.append(fig);
        etapes(ctx, [
          { t: `Après combien de divisions y aura-t-il ${2 ** d.k} bactéries ?`, cases: [['Nombre de divisions']], vs: [d.k], corps: c => calc(`${2 ** d.k} =`, expo(2, c[0])), bt: 'Lancer les divisions', voir: c => { const n = E.lire(c[0].v); if (Number.isInteger(n) && n >= 0 && n <= 8) fig.innerHTML = figBact(n); }, non: (r, c) => { const n = E.lire(c[0].v); return Number.isInteger(n) && n >= 0 && n <= 8 ? `Après ${n} division${s_(n)}, il y en a ${2 ** n}. Il en faut ${2 ** d.k}.` : 'Compte combien de fois on double en partant de 1.'; }, bravo: `${2 ** d.k} bactéries, prêtes à attaquer !`, fait: `${Array(d.k).fill(2).join(' × ')} = ${p10(d.k, 2)} = <b>${2 ** d.k}</b>`, apres: () => { fig.innerHTML = figBact(d.k); } },
          { t: `Et si elles se divisent encore ${d.j} fois ? Écris leur nombre avec une seule puissance.`, cases: [['Exposant']], vs: [d.k + d.j], corps: c => calc(`${p10(d.k, 2)} × ${p10(d.j, 2)} =`, expo(2, c[0])), bt: 'À l’attaque', non: 'Compte tous les facteurs 2 : on additionne les exposants, on ne les multiplie pas.' }
        ], () => ok('La paroi cède !')); },
      rappel: `<p>${p10(4, 2)} = 2 × 2 × 2 × 2 = 16. L’exposant dit combien il y a de facteurs.</p><p>${p10(3, 2)} × ${p10(2, 2)} = ${p10(5, 2)} : on <b>additionne</b> les exposants quand on multiplie deux puissances du même nombre.</p>`,
      pouce: d => `<p>Double en comptant : 2, 4, 8, 16, 32… Puis additionne les exposants : ${d.k} + ${d.j}.</p>`,
      solution: d => `<p>${2 ** d.k} = <b>${p10(d.k, 2)}</b>, donc ${d.k} divisions. ${p10(d.k, 2)} × ${p10(d.j, 2)} = <b>${p10(d.k + d.j, 2)}</b>.</p>`,
      gain: () => E.prendre('verte'), victoire: 'Deuxième lentille ! Merci, les bactéries. Évitez juste de me suivre.', apres: 'La paroi est percée. Les bactéries font la fête.'
    },
    {
      id: 'noyau', ch: 18, titre: 'Le pore du noyau', partie: 'Écriture scientifique et ordre de grandeur',
      tirage: R => ({ L: R.melange(TAILLES.map(t => R.un(t))) }),
      consigne: 'Le pore du noyau s’ouvre à ceux qui savent comparer. Écris chaque taille en écriture scientifique, puis range-les.',
      rendu({ d, zone, etat, garder, bien, non, ok }) {
        const T = d.L.map(([nom, t, m, e]) => ({ nom, t, m, e, c: [nb('Nombre devant, ' + nom, { large: 3 }), nb('Exposant, ' + nom)] })), L = h('div', { class: 'nombres' }, ...T.map(t => h('div', { class: 'nombre' }, h('span', {}, t.nom[0].toUpperCase() + t.nom.slice(1)), h('b', {}, t.t + '\u00a0m'), calc('=', t.c[0], '×', expo(10, t.c[1]))))); zone.append(L);
        const ordre = () => { etat.r = etat.r || []; const bon = [...T].sort((a, b) => a.e - b.e), B = T.map((t, i) => h('button', { class: 'tuile', type: 'button', html: `${fr(t.m)} × ${p10(t.e)}<small>${t.nom}</small>`, onclick: () => { if (etat.r.includes(i)) return; if (bon[etat.r.length] !== t) { B[i].classList.add('faux'); setTimeout(() => B[i].classList.remove('faux'), 1200); return non('Compare d’abord les exposants : le plus petit exposant donne le plus petit nombre. Attention aux négatifs.'); } etat.r.push(i); garder(); U.sound('pop'); p(); if (etat.r.length === T.length) ok('Le pore s’ouvre comme une fleur.'); } })), p = () => B.forEach((b, i) => { const k = etat.r.indexOf(i); b.classList.toggle('ok', k >= 0); b.disabled = k >= 0; }), e = h('div', { class: 'etape' }, h('p', {}, 'Touche-les de la plus petite à la plus grande.'), h('div', { class: 'ordre' }, ...B)); zone.append(e); p(); e.scrollIntoView({ block: 'nearest' }); };
        if (etat.ok) { T.forEach(t => t.c.forEach((c, i) => { c.i.value = fr([t.m, t.e][i]); c.marque(true); })); return ordre(); }
        const go = () => { const cs = T.flatMap(t => t.c), r = verifier(cs, T.flatMap(t => [t.m, t.e])); if (!r) return; if (r.every(Boolean)) { etat.ok = true; garder(); b.remove(); bien('Quatre écritures justes.'); return ordre(); } const k = T.findIndex((t, i) => !r[2 * i] || !r[2 * i + 1]), t = T[k]; non(!r[2 * k] ? `Pour ${t.nom}, il faut un seul chiffre non nul avant la virgule.` : t.e < 0 ? `Pour ${t.nom}, compte le rang du premier chiffre non nul après la virgule.` : `Pour ${t.nom}, compte de combien de rangs la virgule s’est déplacée.`); }, b = bouton('Vérifier', go); zone.append(b); E.entree(L, go);
      },
      rappel: `<p>L’<b>écriture scientifique</b> : un nombre avec un seul chiffre non nul avant la virgule, multiplié par une puissance de 10.</p><p>0,000 4 = 4 × ${p10(-4)} : le 4 est au 4<sup>e</sup> rang après la virgule. 5 200 = 5,2 × ${p10(3)}.</p><p>Pour comparer, on regarde d’abord l’exposant : ${p10(-7)} est plus petit que ${p10(-3)}.</p>`,
      pouce: d => `<p>${d.L[0][1]} = ${fr(d.L[0][2])} × ${p10(d.L[0][3])}. Pour un nombre plus petit que 1, l’exposant est négatif.</p>`,
      solution: d => `<p>${d.L.map(t => `${t[1]} = <b>${fr(t[2])} × ${p10(t[3])}</b>`).join('<br>')}<br>Ordre : ${[...d.L].sort((a, b) => a[3] - b[3]).map(t => t[0]).join(', ')}.</p>`,
      victoire: 'Le noyau est ouvert. La dernière lentille est quelque part là-dedans, au milieu de l’ADN.', apres: 'Le pore du noyau est grand ouvert.'
    },
    /* ================= 10⁻⁹ m : l’ADN ================= */
    {
      id: 'brins', ch: 19, titre: 'Les barreaux de l’ADN', partie: 'Calcul littéral : développer, factoriser, réduire',
      tirage: R => paires(R),
      consigne: 'Un barreau d’ADN se ferme quand ses deux moitiés sont égales. Touche une expression à gauche, puis celle qui lui est toujours égale à droite. Il y a un intrus.',
      rendu({ d, zone, etat, garder, bien, non, ok }) {
        etat.p = etat.p || {}; let g = null; const D1 = d.ordre, dr = i => i === 5 ? d.intrus : d.b[i], ligne = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const G = d.g.map((t, i) => h('button', { class: 'tuile', type: 'button', html: t, 'aria-pressed': 'false', onclick: () => { if (etat.p[i] != null) return; g = i; U.sound('pop'); p(); } })), Dt = D1.map(i => h('button', { class: 'tuile', type: 'button', html: dr(i), onclick: () => { if (Object.values(etat.p).includes(i)) return; if (g == null) return E.dire('Touche d’abord une expression à gauche.'); if (i !== g) { const b = Dt[D1.indexOf(i)]; b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 1200); return non('Ces deux expressions ne sont pas toujours égales. Développe celle de gauche, ou teste avec _x_ = 1.'); } etat.p[g] = i; g = null; garder(); p(); const n = Object.keys(etat.p).length; n === 5 ? ok('Les cinq barreaux sont refermés.') : bien(`Barreau fermé : ${n} sur 5.`); } }));
        const t = h('div', { class: 'tuyaux' }, h('div', {}, ...G), h('div', { class: 'droite' }, ...Dt), ligne);
        const p = () => { G.forEach((b, i) => { b.setAttribute('aria-pressed', String(g === i)); b.classList.toggle('ok', etat.p[i] != null); }); Dt.forEach((b, k) => b.classList.toggle('ok', Object.values(etat.p).includes(D1[k]))); const r = t.getBoundingClientRect(); ligne.innerHTML = Object.entries(etat.p).map(([a, b], n) => { const A = G[a].getBoundingClientRect(), B = Dt[D1.indexOf(b)].getBoundingClientRect(), y1 = A.top + A.height / 2 - r.top, y2 = B.top + B.height / 2 - r.top, x1 = A.right - r.left, x2 = B.left - r.left; return `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${['#ff6b8a', '#5fe3a1', '#ffd24f', '#b98cf0', '#6cc5ff'][a]}" stroke-width="9" stroke-linecap="round"/>`; }).join(''); };
        zone.append(t); requestAnimationFrame(p);
      },
      rappel: `<p><b>Développer</b> : 3(${x} + 5) = 3${x} + 15. <b>Factoriser</b> : ${x}² + 4${x} = ${x}(${x} + 4).</p><p>(${V('a')} + ${V('b')})² = ${V('a')}² + 2${V('ab')} + ${V('b')}²<br>(${V('a')} + ${V('b')})(${V('a')} − ${V('b')}) = ${V('a')}² − ${V('b')}²</p>`,
      pouce: d => `<p>${d.g[0]} = ${d.b[0]}. L’intrus est ${d.intrus} : il manque le double produit.</p>`,
      solution: d => `<p>${d.g.map((t, i) => `${t} = <b>${d.b[i]}</b>`).join('<br>')}<br>Intrus : ${d.intrus}.</p>`,
      victoire: 'L’ADN est réparé. Le ribosome, à droite, peut de nouveau lire le message.', apres: 'La double hélice est impeccable.'
    },
    {
      id: 'ribosome', ch: 20, titre: 'Le programme du ribosome', partie: 'Scratch : programme de calcul type brevet',
      besoin: () => FAIT('brins') ? null : 'Le ribosome est à l’arrêt : il ne peut pas lire un ADN cassé. Répare d’abord la double hélice.',
      tirage: R => { const q = R.ent(3, 7), p = R.un([2, 3, 4, 5, 6].filter(t => t !== q)); return { p, q, n: q + R.ent(1, 2) }; },
      consigne: 'Le ribosome fabrique une molécule à partir d’un nombre. Il lâchera la lentille bleue quand son programme affichera 0.',
      rendu(ctx) { const { d, zone, ok } = ctx, bas = h('div', { class: 'zone' }); zone.append(h('div', { class: 'deux large blocs' }, prog(ribo(d)), bas));
        etapes({ ...ctx, zone: bas }, [
          { t: `On répond ${d.n}. Que dit le programme ?`, cases: [['Valeur de a'], ['Valeur de b'], ['Résultat', { large: 3 }]], vs: [d.n + d.p, d.n - d.q, (d.n + d.p) * (d.n - d.q)], corps: c => [calc(`${V('a')} =`, c[0], `${V('b')} =`, c[1]), calc(`${V('a')} × ${V('b')} =`, c[2])], non: r => r[0] && r[1] ? 'Multiplie les valeurs de a et de b.' : `Remplace « réponse » par ${d.n} dans les blocs orange.`, bravo: 'Le ribosome ronronne.', fait: `Avec ${d.n} : ${d.n + d.p} × ${d.n - d.q} = <b>${(d.n + d.p) * (d.n - d.q)}</b>` },
          { t: `Avec ${x} au départ, il dit (${x} + ${d.p})(${x} − ${d.q}). Quels sont les deux nombres qui donnent 0 ?`, cases: [['Solution négative'], ['Solution positive']], vs: [-d.p, d.q], corps: c => [calc(`${x} + ${d.p} = 0, donc ${x} =`, c[0]), calc(`${x} − ${d.q} = 0, donc ${x} =`, c[1])], bt: 'Afficher 0', non: r => r[0] ? `Quel nombre, moins ${d.q}, donne 0 ?` : `Quel nombre, plus ${d.p}, donne 0 ? Il est négatif.` }
        ], () => ok('0 ! Le ribosome ouvre ses pinces.')); },
      rappel: `<p>On suit le programme ligne par ligne, en notant la valeur de chaque variable.</p><p><b>Produit nul</b> : si ${V('A')} × ${V('B')} = 0, alors ${V('A')} = 0 ou ${V('B')} = 0. Exemple : (${x} + 1)(${x} − 8) = 0 a deux solutions, −1 et 8.</p>`,
      pouce: d => `<p>${V('a')} = ${d.n} + ${d.p} et ${V('b')} = ${d.n} − ${d.q}. Pour obtenir 0, il suffit que ${V('a')} ou ${V('b')} soit égal à 0.</p>`,
      solution: d => `<p>Avec ${d.n} : ${V('a')} = <b>${d.n + d.p}</b>, ${V('b')} = <b>${d.n - d.q}</b>, produit <b>${(d.n + d.p) * (d.n - d.q)}</b>.<br>Produit nul : ${x} = <b>−${d.p}</b> ou ${x} = <b>${d.q}</b>.</p>`,
      gain: () => E.prendre('bleue'), victoire: 'La troisième lentille ! On les a toutes. Touche le scaphandre : on rentre à la maison.', apres: 'Le ribosome assemble ses molécules, tranquille.'
    },
    {
      id: 'inversion', ch: 18, titre: 'Retour à la normale', partie: 'Produit et puissance de puissance',
      besoin: () => ['rouge', 'verte', 'bleue'].every(c => E.a(c)) ? null : `Il faut les trois lentilles pour s’agrandir. Il en manque encore ${['rouge', 'verte', 'bleue'].filter(c => !E.a(c)).length}.`,
      tirage: () => ({}),
      consigne: d => h('span', { html: `Tu mesures ${p10(-9)} m. Chaque lentille multiplie ta taille par ${p10(3)}. Vérifie que les trois ensemble te rendent ta vraie taille.` }),
      rendu(ctx) { etapes(ctx, [
        { t: 'Les trois lentilles, l’une après l’autre :', cases: [['Exposant']], vs: [9], corps: c => calc(`${p10(3)} × ${p10(3)} × ${p10(3)} = (${p10(3)})<sup>3</sup> =`, expo(10, c[0])), non: '3 + 3 + 3, ou 3 × 3 : combien de facteurs 10 en tout ?', bravo: 'Les lentilles s’alignent.', fait: `(${p10(3)})<sup>3</sup> = <b>${p10(9)}</b>` },
        { t: 'Ta taille après l’agrandissement :', cases: [['Exposant'], ['Taille', { unite: 'm' }]], vs: [0, 1], corps: c => calc(`${p10(-9)} × ${p10(9)} =`, expo(10, c[0]), 'm =', c[1]), bt: 'Agrandir !', non: r => r[0] ? 'Un nombre non nul à la puissance 0 vaut toujours la même chose : lequel ?' : 'Additionne les exposants : −9 + 9.' }
      ], () => ctx.ok('Le calcul est parfait : 10⁰ = 1, donc 1 m. Attention au départ !')); },
      rappel: `<p>${p10('n')} × ${p10('m')} = ${p10('n+m')} et (${p10('n')})<sup>${V('m')}</sup> = ${p10('n×m')}.</p><p>${p10(0)} = 1, comme tout nombre non nul à la puissance 0.</p>`,
      pouce: () => '<p>3 × 3 = 9. Puis −9 + 9 = 0.</p>', solution: () => `<p>(${p10(3)})<sup>3</sup> = <b>${p10(9)}</b>. ${p10(-9)} × ${p10(9)} = <b>${p10(0)} = 1 m</b>.</p>`,
      victoire: 'C’est parti… Attends. Pourquoi est-ce qu’on accélère ?', apres: 'Les lentilles ont grillé.'
    },
    /* ================= 10²¹ m : les galaxies ================= */
    {
      id: 'outils', ch: 19, titre: 'La carte du ciel', partie: 'Quel outil pour quel problème ?',
      tirage: R => ({ k: R.ent(1, 3), o: R.melange([0, ...distincts(R, 2, 1, 3)]) }),
      consigne: 'Pour se repérer, trois problèmes à trier. Choisis le bon outil pour chacun, puis résous celui du triangle rectangle à deux côtés connus.',
      rendu(ctx) { const { d, zone, etat, garder, non, bien, ok } = ctx; etat.c = etat.c || {};
        const L = d.o.map((t, i) => { const [txt, f] = PB[t](d), B = OUT.map((o, j) => h('button', { class: 'tuile', type: 'button', onclick: () => { etat.c[i] = j; U.sound('pop'); garder(); p(); } }, o)), p = () => B.forEach((b, j) => { b.classList.remove('faux'); b.setAttribute('aria-pressed', String(etat.c[i] === j)); }); p(); return { el: h('div', { class: 'pb' }, div(f, 'figure'), h('p', {}, txt), h('div', { class: 'barre' }, ...B)), B, t }; });
        zone.append(h('div', { class: 'fiches-pb' }, ...L.map(l => l.el)));
        const suite = () => { L.forEach(l => l.B.forEach((b, j) => { b.disabled = true; b.classList.toggle('ok', j === l.t); })); const b = h('div', { class: 'zone' }), a = 3 * d.k, c = 4 * d.k; zone.append(b); etapes({ ...ctx, zone: b, etat: etat.s = etat.s || {} }, [{ t: `Le triangle rectangle a des côtés de ${a} et ${c} années-lumière. Calcule l’hypoténuse.`, cases: [['Somme des carrés', { large: 3 }], ['Hypoténuse']], vs: [a * a + c * c, 5 * d.k], corps: q => [calc(`${a}² + ${c}² = ${a * a} + ${c * c} =`, q[0]), calc('hypoténuse =', q[1], 'années-lumière')], bt: 'Se repérer', non: r => r[0] ? `Cherche le nombre positif dont le carré est ${a * a + c * c}.` : `Additionne ${a * a} et ${c * c}.` }], () => ok('Position trouvée. Le Soleil est dans un bras de la Voie lactée, loin du centre.')); };
        if (etat.ok) return suite();
        const b = bouton('Vérifier les outils', () => { if (L.some((_, i) => etat.c[i] == null)) return E.dire('Choisis un outil pour chaque problème.'); const f = L.map((l, i) => etat.c[i] === l.t ? -1 : i).filter(i => i >= 0); if (f.length) { f.forEach(i => { const q = L[i].B[etat.c[i]]; q.setAttribute('aria-pressed', 'false'); q.classList.add('faux'); delete etat.c[i]; }); garder(); return non(`${f.length} outil${s_(f.length)} à revoir. Cherche l’indice : angle droit ? droites parallèles ? angle connu ?`); } etat.ok = true; garder(); b.remove(); bien('Les trois outils sont bien choisis.'); suite(); }); zone.append(b); },
      rappel: '<p><b>Pythagore</b> : triangle rectangle, deux côtés connus.<br><b>Trigonométrie</b> : triangle rectangle, un angle aigu connu ou cherché.<br><b>Thalès</b> : deux droites parallèles coupées par deux sécantes.<br><b>Équation</b> : un nombre inconnu, relié aux autres par l’énoncé.</p><p>Pythagore : hypoténuse² = somme des carrés des deux autres côtés.</p>',
      pouce: d => `<p>${d.o.map((t, i) => `Problème ${i + 1} : ${['deux côtés et un angle droit', 'des droites parallèles', 'un angle marqué', 'pas de figure, juste un nombre inconnu'][t]}`).join('. ')}.</p>`,
      solution: d => `<p>Dans l’ordre : <b>${d.o.map(t => OUT[t]).join(', ')}</b>.<br>${3 * d.k}² + ${4 * d.k}² = <b>${25 * d.k * d.k}</b>, donc l’hypoténuse mesure <b>${5 * d.k}</b> années-lumière.</p>`,
      victoire: 'On sait où on est ! Touche la Voie lactée, et prépare la descente.', apres: 'La carte du ciel est complète.'
    },
    {
      id: 'descente', ch: 20, titre: 'La grande descente', partie: 'Scratch : boucle et variable',
      besoin: () => FAIT('outils') ? null : 'Tu ne sais pas encore où viser : il y a des centaines de milliards d’étoiles. Complète d’abord la carte du ciel.',
      tirage: () => ({}),
      consigne: () => h('span', { html: `Ta taille est ${p10(V('n'))} mètres, avec ${V('n')} = 21. Complète le programme pour arriver à ${V('n')} = 7. Le scaphandre ne supporte pas plus de −5 par passage.` }),
      rendu({ d, zone, non, ok }) { const cs = [nb('Nombre de répétitions'), nb('Nombre ajouté à n')], p = prog([{ op: 'mettre', v: 'n', n: 21 }, { op: 'repeter', n: '<span data-t="0"></span>', corps: [{ op: 'ajouter', v: 'n', n: '<span data-t="1"></span>' }] }, { op: 'dire', n: v('n') }]), fig = div('', 'figure'); cs.forEach((c, i) => p.querySelector(`[data-t="${i}"]`).append(c.i));
        const trace = L => { const X = n => 30 + (21 - n) / 30 * 360, W = L.filter(n => n >= -9 && n <= 21); fig.innerHTML = svg('0 0 420 180', seg([X(21), 120], [X(-9), 120], '#8ec9ff', 5) + [21, 14, 7, 0, -9].map(n => seg([X(n), 110], [X(n), 130], '#8ec9ff', 4) + tx(X(n), 162, neg(n), 24, n === 7 ? C.vert : '#cfd6f0')).join('') + tx(X(7), 30, 'Terre', 24, C.vert) + seg([X(7), 40], [X(7), 100], C.vert, 3, 'stroke-dasharray="6 6"') + W.slice(1).map((n, i) => `<path d="M${X(W[i])} 116Q${(X(W[i]) + X(n)) / 2} ${116 - Math.min(60, 20 + Math.abs(X(n) - X(W[i])) * .6)} ${X(n)} 116" fill="none" stroke="#ffc857" stroke-width="4"/>`).join('') + pt([X(W.at(-1)), 120], W.at(-1) === 7 ? C.vert : '#ffc857', 11), `Axe des exposants : ${L.map(neg).join(', ')}`); };
        trace([21]); zone.append(h('div', { class: 'deux large blocs' }, p, h('div', { class: 'zone' }, fig)));
        const go = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il reste une case vide.'); const r = E.lire(cs[0].v), a = E.lire(cs[1].v); if (!Number.isInteger(r) || r < 1 || r > 30 || !Number.isInteger(a)) return non('Il faut deux nombres entiers, et au moins une répétition.'); if (a >= 0) return non('Pour descendre, n doit diminuer : il faut ajouter un nombre négatif.'); if (a < -5) return non('Trop brutal pour le scaphandre ! Pas plus de −5 à chaque passage.'); trace(Array.from({ length: r + 1 }, (_, i) => 21 + i * a)); const f = 21 + r * a; cs.forEach(c => c.marque(f === 7)); f === 7 ? ok(`${r} × (${neg(a)}) = −14, et 21 − 14 = 7. Trajectoire parfaite !`) : non(`Tu arrives à n = ${neg(f)}. Il faut perdre 14 en tout : ${r} passages à ${neg(a)} font ${neg(r * a)}.`); };
        zone.append(bouton('Lancer la descente', go)); E.entree(zone, go); },
      rappel: '<p>Une <b>variable</b> garde un nombre en mémoire. « Ajouter −3 à n » enlève 3 à n.</p><p>Dans une boucle, l’ajout se fait à chaque passage : avec « répéter 4 fois », on enlève 4 × 3 = 12.</p>',
      pouce: () => '<p>De 21 à 7, il faut perdre 14. Écris 14 comme un produit, avec un facteur plus petit que 5.</p>',
      solution: () => '<p>21 − 7 = 14 = 7 × 2. Répéter <b>7</b> fois, ajouter <b>−2</b>. (Répéter 14 fois et ajouter −1 marche aussi.)</p>',
      victoire: 'Cramponne-toi, on redescend !', apres: 'La descente est programmée.'
    },
    /* ================= 10⁷ m : la Terre ================= */
    {
      id: 'eclipse', ch: 19, titre: 'L’éclipse sur mesure', partie: 'Problème ouvert : théorème de Thalès',
      tirage: R => { const r = R.un([3, 4, 5, 10]), M = R.ent(2, 3), OM = R.un([6, 8, 10, 12]); return { r, M, S: r * M, OS: r * OM }; },
      consigne: d => `Le Soleil aveugle tes capteurs. Place la Lune pour qu’elle le cache exactement. Sur la maquette de ton écran, la Lune mesure ${u(d.M, 'cm')}, le Soleil ${u(d.S, 'cm')}, à ${u(d.OS, 'cm')} de ton œil O.`,
      rendu(ctx) { const { d, zone, ok } = ctx, OM = d.OS / d.r, fig = div('', 'figure'); zone.append(fig); const voir = o => { fig.innerHTML = figEclipse(d, o); E.typo(fig); }; voir(OM * (d.r > 4 ? 2.6 : 1.7));
        etapes(ctx, [
          { t: 'La Lune et le Soleil sont parallèles. Combien de fois le Soleil est-il plus grand que la Lune ?', cases: [['Nombre de fois']], vs: [d.r], corps: c => calc(`${d.S} ÷ ${d.M} =`, c[0]), non: `Combien de fois ${d.M} tient-il dans ${d.S} ?`, fait: `Le Soleil est <b>${d.r} fois</b> plus grand que la Lune. Il doit donc être ${d.r} fois plus loin.` },
          { t: 'À quelle distance de ton œil faut-il placer la Lune ?', cases: [['Distance', { unite: 'cm' }]], vs: [OM], corps: c => calc(`${d.OS} ÷ ${d.r} =`, c[0]), bt: 'Placer la Lune', voir: c => { const o = E.lire(c[0].v); if (o > 0 && o < d.OS) voir(o); }, non: (r, c) => E.lire(c[0].v) > OM ? 'Trop loin : le Soleil dépasse autour de la Lune. Partage la distance du Soleil.' : 'Trop près : la Lune cache bien plus que le Soleil. Il faut qu’elle le cache exactement.' }
        ], () => ok('Éclipse totale !')); },
      rappel: `<p>Si (MN) et (ST) sont parallèles, le théorème de <b>Thalès</b> donne ${frac('OM', 'OS')} = ${frac('MN', 'ST')}.</p><p>Si l’objet du fond est 5 fois plus grand et paraît de la même taille, c’est qu’il est 5 fois plus loin.</p>`,
      pouce: d => `<p>${d.S} ÷ ${d.M} = ${d.r}. La Lune doit être ${d.r} fois plus près que le Soleil.</p>`,
      solution: d => `<p>${d.S} ÷ ${d.M} = <b>${d.r}</b>, donc ${d.OS} ÷ ${d.r} = <b>${d.OS / d.r} cm</b>.</p>`,
      victoire: 'Une éclipse totale, rien que pour nous. En vrai, le Soleil est 400 fois plus grand que la Lune, et environ 400 fois plus loin !', apres: 'L’éclipse continue. Ne la regarde jamais sans protection, sauf si tu es un tardigrade.'
    },
    {
      id: 'lumiere', ch: 18, titre: 'Le signal du laboratoire', partie: 'Calculer avec l’écriture scientifique',
      tirage: R => { const [n, a, e] = R.un(PLAN); return { n, a, e }; },
      consigne: d => h('span', { html: `Le labo t’envoie un signal. Il a rebondi sur ${d.n} et parcouru ${d.a} × ${p10(d.e)} m, à la vitesse de la lumière : 3 × ${p10(8)} m/s. Combien de secondes a-t-il mis ?` }),
      rendu(ctx) { const { d, ok } = ctx, m = d.a / 3, e = d.e - 8; etapes(ctx, [
        { t: 'Quel calcul donne la durée ?', choix: ['distance × vitesse', 'distance ÷ vitesse', 'vitesse ÷ distance'], bon: 1, non: 'Exemple : 100 km à 50 km/h, cela prend 2 heures. Quel calcul donne 2 ?', fait: 'durée = <b>distance ÷ vitesse</b>' },
        { t: 'Calcule séparément les nombres et les puissances de 10.', cases: [['Quotient des nombres'], ['Exposant']], vs: [m, e], corps: c => calc(`${frac(`${d.a} × ${p10(d.e)}`, `3 × ${p10(8)}`)} =`, c[0], '×', expo(10, c[1])), non: r => r[0] ? `Soustrais les exposants : ${d.e} − 8.` : `Commence par ${d.a} ÷ 3.`, fait: `durée = <b>${m} × ${p10(e)}</b> s` },
        { t: 'Écris cette durée en écriture décimale.', cases: [['Durée', { unite: 's', large: 6 }]], vs: [m * 10 ** e], corps: c => calc(`${m} × ${p10(e)} =`, c[0]), bt: 'Capter le signal', non: `${'10' + ex(e)}, c’est un 1 suivi de ${e} zéros.` }
      ], () => ok(`${mille(m * 10 ** e)} secondes. Signal capté !`)); },
      rappel: `<p>durée = distance ÷ vitesse.</p><p>On regroupe : ${frac(`8 × ${p10(9)}`, `2 × ${p10(4)}`)} = ${frac(8, 2)} × ${frac(p10(9), p10(4))} = 4 × ${p10(5)}.</p>`,
      pouce: d => `<p>${d.a} ÷ 3 = ${d.a / 3} et ${d.e} − 8 = ${d.e - 8}.</p>`,
      solution: d => `<p>${frac(`${d.a} × ${p10(d.e)}`, `3 × ${p10(8)}`)} = <b>${d.a / 3} × ${p10(d.e - 8)}</b> = <b>${mille(d.a / 3 * 10 ** (d.e - 8))} s</b>.</p>`,
      victoire: 'Le labo nous entend ! Le message dit : « Où es-tu ? Je te cherche partout avec ma loupe. Iota. »', apres: 'Le signal est clair. Le labo nous attend.'
    },
    {
      id: 'atterrissage', ch: 20, titre: 'L’atterrissage', partie: 'Scratch : sujet type brevet',
      besoin: () => !FAIT('eclipse') ? 'Impossible de viser : le Soleil aveugle les capteurs. Cache-le d’abord.' : !FAIT('lumiere') ? 'La Terre est grande. Il faut le signal du labo pour savoir où atterrir. Touche l’antenne.' : null,
      tirage: R => { const [S, a] = R.un([[3, 2], [3, 3], [2, 2], [4, 3]]); return { S, a }; },
      consigne: () => h('span', { html: `Dernier programme ! Ta taille est ${p10(V('n'))} mètres. Il faut s’arrêter exactement à 1 mètre. La variable ${V('t')} compte les passages.` }),
      rendu(ctx) { const { d, zone, ok } = ctx, L = atter(d), T = L.length - 1, cible = h('div', { class: 'zone' }), bas = h('div', { class: 'zone' });
        const P1 = c => prog([{ op: 'mettre', v: 'n', n: 7 }, { op: 'mettre', v: 't', n: 0 }, { op: 'jusqua', c, corps: [{ op: 'sinon', c: { cmp: [v('n'), '>', d.S] }, corps: [{ op: 'ajouter', v: 'n', n: -d.a }], autre: [{ op: 'ajouter', v: 'n', n: -1 }] }, { op: 'ajouter', v: 't', n: 1 }] }, { op: 'dire', n: v('t') }]), H1 = [{ cmp: [v('n'), '=', 1] }, { cmp: [v('n'), '=', 0] }, { cmp: [v('n'), '>', 0] }];
        cible.append(P1('?')); zone.append(h('div', { class: 'deux large blocs' }, cible, bas));
        etapes({ ...ctx, zone: bas }, [
          { t: 'Quelle condition arrête la descente à 1 mètre ?', choix: H1.map(condition), cl: 'hexas', bon: 1, non: i => i ? 'Avec cette condition, le programme s’arrête avant d’avoir commencé : 7 > 0 est déjà vrai.' : 'Si n = 1, ta taille est 10¹ = 10 mètres. Encore un peu grand !', bravo: '10⁰ = 1 : c’est la bonne condition.', fait: `On s’arrête quand ${V('n')} = 0, car ${p10(0)} = 1.`, apres: () => cible.replaceChildren(P1(H1[1])) },
          { t: `Fais tourner le programme. Combien vaut ${V('n')} après chacun des trois premiers passages ?`, cases: [1, 2, 3].map(i => [`n après le passage ${i}`]), vs: [1, 2, 3].map(i => L[i]), corps: c => h('div', { class: 'defile' }, h('table', {}, h('tr', {}, h('th', {}, 'passage'), h('td', {}, 'départ'), ...c.map((_, i) => h('td', {}, String(i + 1)))), h('tr', {}, h('th', { html: V('n') }), h('td', {}, '7'), ...c.map(q => h('td', {}, q.el))))), non: r => { const i = r.indexOf(false); return `Passage ${i + 1} : n vaut ${L[i]}. Est-ce plus grand que ${d.S} ? ${L[i] > d.S ? `Oui, donc on ajoute −${d.a}.` : 'Non, donc on ajoute −1.'}`; }, fait: `${V('n')} : ${L.slice(0, 4).join(' → ')}…` },
          { t: 'Continue jusqu’au bout. Que dit le programme à la fin ?', cases: [['Nombre de passages']], vs: [T], corps: c => calc(`${V('t')} =`, c[0]), bt: 'Atterrir', non: 'Continue la liste jusqu’à n = 0, puis compte les passages.' }
        ], () => ok(`${L.join(', ')} : ${T} passages. Trajectoire verrouillée sur le labo !`)); },
      rappel: '<p>« Répéter jusqu’à » recommence tant que la condition est fausse. Elle est testée <b>avant</b> chaque passage.</p><p>« Si… alors… sinon » : on fait une seule des deux branches, selon la valeur du moment.</p><p>Le plus sûr est de noter les valeurs dans un tableau.</p>',
      pouce: d => `<p>Départ : n = 7. Comme 7 > ${d.S}, on ajoute −${d.a} : n = ${7 - d.a}. Recommence avec ${7 - d.a}.</p>`,
      solution: d => { const L = atter(d); return `<p>Condition : <b>n = 0</b>. Valeurs de n : <b>${L.join(', ')}</b>. Le programme dit <b>${L.length - 1}</b>.</p>`; },
      victoire: 'Maison en vue !', apres: 'C’est parti !'
    }
  ];

  /* ---------- Les échelles et les voyages ---------- */
  const ECH = { labo: 0, paillasse: -3, mousse: -3, cellule: -6, adn: -9, galaxie: 21, orbite: 7 }, CRANS = [[-9, 6, 'adn'], [-6, 21, 'cellule'], [-3, 36, 'mousse'], [0, 51], [7, 72, 'orbite'], [21, 93, 'galaxie']];
  const NOMT = { '-3': '1 millimètre', '-6': '1 micromètre', '-9': '1 nanomètre', 0: 'ta vraie taille', 21: '100 000 années-lumière', 7: '10 000 kilomètres' };
  const ici = () => E.etat().lieu, calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ouvert = l => l && E.vu(l) && (FAIT('inversion') ? ECH[l] > 0 : ECH[l] < 0);
  const bandeau = el => { const S = E.etat(), n = ECH[S.lieu]; document.body.dataset.ech = n; const sig = [S.lieu, S.objets.filter(o => LENTI.includes(o)).join(), CRANS.map(c => ouvert(c[2]) ? 1 : 0).join('')].join('|'); if (el.dataset.sig === sig) return; el.dataset.sig = sig; el.className = 'pieces regle';
    el.replaceChildren(h('span', { class: 'taille', html: `<span>${n ? p10(n) : 1}\u00a0m</span><small>${NOMT[n]}</small>` }), h('div', { class: 'crans', role: 'group', 'aria-label': 'Changer d’échelle' }, div(svg('0 0 400 50', '<path d="M8 42H392" stroke="#8ea8ff" stroke-width="3" opacity=".6"/>' + CRANS.map(c => `<path d="M${c[1] * 4} 34v15" stroke="#8ea8ff" stroke-width="3"/>`).join(''), '').replace('class="fig ', 'preserveAspectRatio="none" class="')), ...CRANS.map(([e, p, l]) => h('button', { type: 'button', class: 'cran', style: `left:${p}%`, disabled: !ouvert(l), 'aria-current': e === n ? 'true' : null, 'aria-label': `Échelle 10 puissance ${e}`, onclick: () => { if (e === ECH[ici()]) return E.dire(`Tu es déjà à cette échelle : ${NOMT[e]}.`); voyage(l); } }, neg(e)))), h('div', { class: 'lentilles' }, ...LENTI.map(c => h('span', { class: S.objets.includes(c) ? 'eue' : '', title: `Lentille ${c}`, html: E.icone(c) })))); };
  const LENTI = ['rouge', 'verte', 'bleue'];
  /* Zoom continu : on plonge dans le détail (x ; y) du décor, et le monde suivant en sort. À l’envers, le décor rapetisse jusqu’à ce détail. */
  const PORTE = { 'mousse>cellule': [1250, 520], 'cellule>adn': [1260, 380], 'galaxie>orbite': [962, 530] };
  const voyage = (l, son = true) => { const de = ici(), a = ECH[de], b = ECH[l]; if (E.occupe() || document.querySelector('.plongee')) return; const dit = () => E.dire(LIEUX[l][1]()); if (son) E.bruitage(a === b ? 'porte' : b < a ? 'retrecir' : 'grandir');
    if (calme()) { E.aller(l, true); E.changerFamille(); return dit(); }
    const sc = document.querySelector('.scene'), r = sc.getBoundingClientRect(), vieux = sc.querySelector('svg').cloneNode(true), cadre = h('div', { class: 'plongee', style: `top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px;position:fixed` }, vieux), cpt = h('div', { class: 'compteur', html: p10(a) });
    vieux.removeAttribute('role'); vieux.querySelectorAll('[tabindex]').forEach(e => e.removeAttribute('tabindex')); const dedans = b < a, c = PORTE[`${de}>${l}`] || PORTE[`${l}>${de}`] || [800, 450], o = `${c[0] / 16}% ${c[1] / 9}%`; if (a !== b) cadre.append(cpt); document.querySelector('#escape').append(cadre);
    E.aller(l, true); sc.classList.remove('entree'); E.changerFamille(); const neuf = sc.querySelector('svg'), D = a === b ? 700 : 1700, op = { duration: D, easing: 'ease-in-out', fill: 'both' };
    vieux.style.transformOrigin = o; neuf.style.transformOrigin = dedans ? '50% 50%' : o;
    if (a === b) vieux.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.25)', opacity: 0 }], op);
    else if (dedans) { vieux.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .6 }, { transform: 'scale(13)', opacity: 0 }], op); neuf.animate([{ transform: 'scale(.35)' }, { transform: 'scale(.35)', offset: .4 }, { transform: 'none' }], { ...op, fill: 'none' }); }
    else { vieux.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .55 }, { transform: 'scale(.08)', opacity: 0 }], op); neuf.animate([{ transform: 'scale(7)' }, { transform: 'none' }], { ...op, fill: 'none' }); }
    const pas = Math.sign(b - a), n = Math.abs(b - a); for (let i = 1; i <= n; i++) setTimeout(() => { cpt.innerHTML = p10(a + pas * i); }, D * .75 * i / n);
    setTimeout(() => { cadre.remove(); dit(); }, D); };

  /* ---------- Les instruments : ils jouent vraiment ---------- */
  const MUS = { boite: 'Mozart, « Ah ! vous dirai-je, maman », vers 1781. Un air très connu, surtout depuis qu’on y chante une petite étoile.', grillon: 'Antonio Vivaldi, « Le Printemps », 1725. Un vrai grillon frotte ses ailes, pas un violon. Celui-ci est un artiste.', poste: 'Gustav Holst, « Jupiter », extrait des « Planètes », 1916. La radio capte vraiment tout, ici.' };
  const jouer = id => () => { if (U.muted) return E.dire('Le son est coupé : remets-le avec le bouton du haut-parleur pour écouter.'); const oui = E.musique(id, MORCEAUX[id]); E.dessiner(); E.dire(oui ? MUS[id] + ' Touche encore pour arrêter.' : 'Le silence revient.'); };
  let joue = null; const finNotes = () => { if (joue !== E.joue) { joue = E.joue; if (!E.occupe() && !document.querySelector('.plongee')) E.dessiner(); } };

  /* ---------- Fiches : savants, œuvres et inventions ---------- */
  const art = (corps, vb = '0 0 200 200') => `<svg viewBox="${vb}" role="img" aria-hidden="true">${E.defs}${corps}</svg>`;
  const FICHES = {
    curie: ['Marie Curie', '1867 – 1934 · physicienne et chimiste', 'curie', 'Elle invente le mot « radioactivité » et reçoit deux prix Nobel, en 1903 et en 1911. Un gramme de radium émet environ 3,7 × 10¹⁰ rayonnements par seconde. C’est grâce à de tels nombres qu’on a compris que l’atome n’est pas une petite bille toute simple.', 'Atomes et puissances de 10'],
    haeckel: ['Les « Formes artistiques de la nature »', 'Ernst Haeckel, 1899 – 1904', 'haeckel', 'Ce savant allemand a dessiné des centaines d’êtres microscopiques. Ceux-ci sont des radiolaires : des cellules qui vivent en mer et se fabriquent un squelette de verre, presque parfaitement symétrique. La plupart mesurent moins d’un millimètre.', 'Art, symétries et infiniment petit'],
    archimede: ['Archimède et les grains de sable', 'Vers 287 – 212 avant J.-C. · savant grec', 'archimede', 'Ici, il soulève le monde avec un levier. Dans « L’Arénaire », il se demande combien de grains de sable rempliraient l’Univers. Il invente une façon d’écrire des nombres géants et trouve moins de 10⁶³ grains, sans notre écriture des puissances.', 'Très grands nombres'],
    leeuwenhoek: ['Le microscope de Leeuwenhoek', 'Delft, Pays-Bas, vers 1670', art(E.microA(38, 0, .9)), 'Antoni van Leeuwenhoek vendait du tissu. Avec une minuscule bille de verre coincée dans une plaque de métal, il grossissait plus de 200 fois. Il fut le premier à voir des bactéries, qu’il appelait « petits animaux ».', 'Une invention'],
    puce: ['La puce de Robert Hooke', '« Micrographia », Londres, 1665', 'puce', 'Dans ce livre, Hooke dessine ce qu’il voit au microscope. Sa puce, longue de 2 mm, occupe une planche dépliante de près de 45 cm : plus de 200 fois sa taille ! En observant du liège, il invente aussi le mot « cellule ». (Le dessin montré ici est une gravure ancienne, pas celle du livre.)', 'Agrandissement'],
    turing: ['Alan Turing', '1912 – 1954 · mathématicien anglais', 'turing', 'Père de l’informatique, il s’est aussi demandé d’où viennent les taches et les rayures des animaux. En 1952, il propose une explication avec des équations : deux substances se répandent dans la peau et se freinent l’une l’autre.', 'Programmes et équations'],
    phage: ['Le bactériophage', 'Virus découvert vers 1915', art(E.phage(100, 118, .95)), 'Ce virus ne s’attaque qu’aux bactéries. Sa tête est un solide à facettes, cousin de l’icosaèdre, qui a 20 faces triangulaires. Il mesure environ 2 × 10⁻⁷ m. On en compte peut-être 10³¹ sur Terre.', 'Solides et écriture scientifique'],
    franklin: ['Rosalind Franklin', '1920 – 1958 · chimiste anglaise', 'franklin', 'En mai 1952, son équipe obtient le « cliché 51 », une image de l’ADN aux rayons X. Avec des angles et des distances mesurés sur cette image, on a pu calculer la forme de la molécule : une double hélice large de 2 nanomètres.', 'Trigonométrie et ADN'],
    stm: ['Le microscope à effet tunnel', 'Gerd Binnig et Heinrich Rohrer, Zurich, 1981', `<svg viewBox="0 0 200 200">${E.defs}${E.ATOMES}</svg>`, 'Une pointe très fine glisse au-dessus d’une surface et « sent » les atomes un par un. Elle peut même les déplacer : en 1989, des chercheurs ont écrit le nom de leur entreprise avec 35 atomes. Un atome mesure environ 10⁻¹⁰ m.', 'Une invention'],
    kepler: ['Johannes Kepler', '1571 – 1630 · astronome allemand', 'kepler', 'Il découvre une règle qui relie des puissances : le carré de la durée d’une année est proportionnel au cube de la distance au Soleil. Une planète 4 fois plus loin que la Terre mettrait 8 ans à faire le tour, car 4³ = 8².', 'Puissances'],
    disque: ['Le disque d’or de Voyager', 'NASA, 1977', 'disque', 'Deux sondes emportent ce message pour d’éventuels extraterrestres : des salutations en 55 langues, du Bach, du rock, le cri d’une baleine. Les dessins expliquent comment le lire. Voyager 1 est aujourd’hui à plus de 2,4 × 10¹³ m de nous.', 'Écriture scientifique'],
    eames: ['« Puissances de dix »', 'Film de Charles et Ray Eames, 1977', art(E.EAMES), 'Un pique-nique à Chicago. Toutes les dix secondes, la caméra s’éloigne dix fois plus, jusqu’à 10²⁴ m. Puis elle revient et plonge dans une main, jusqu’au cœur d’un atome. Ce film de neuf minutes a inspiré ton voyage.', 'Cinéma et puissances de 10'],
    johnson: ['Katherine Johnson', '1918 – 2020 · mathématicienne américaine', 'johnson', 'Elle calcule à la main les trajectoires des premiers vols spatiaux de la NASA. En 1962, avant de partir, l’astronaute John Glenn demande qu’elle vérifie elle-même les résultats de l’ordinateur. Longtemps, presque personne n’a connu son nom.', 'Trigonométrie et trajectoires'],
    webb: ['Le télescope spatial James Webb', 'Lancé le 25 décembre 2021', 'webb', 'Son miroir de 6,5 m est fait de 18 hexagones, car ils s’assemblent sans laisser de trou. Il se trouve à 1,5 × 10⁹ m de la Terre et observe des galaxies dont la lumière a voyagé plus de 13 milliards d’années.', 'Une invention et les polygones'],
    metre: ['La mesure du mètre', 'Delambre et Méchain, 1792 – 1799', art(E.METRE), 'Pendant la Révolution, on décide que le mètre sera la dix-millionième partie du quart du tour de la Terre. Deux savants mesurent la distance de Dunkerque à Barcelone avec une chaîne de triangles. Voilà pourquoi la Terre a un tour d’environ 4 × 10⁷ m !', 'Triangles et trigonométrie']
  };
  const nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length, TOTF = Object.keys(FICHES).length;
  const fiche = id => () => { const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.etat().objets.includes('f-' + id)) E.etat().objets.push('f-' + id);
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: im[0] === '<' ? im : `<img src="${E.IMG[im]}" alt="${nom}" ${im === 'puce' ? 'style="background:#f3e6c8"' : ''}>` }), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbF()} sur ${TOTF}.`); };

  /* ---------- Objets perdus, rétrécis ou agrandis par la machine (facultatif) ---------- */
  const PERDUS = { ecouteur: 'Un écouteur sans fil ! Voilà donc où ils finissent tous.', brique: 'Une brique de jeu de construction. À cette taille, plus personne ne marche dessus.', trombone: 'Un trombone ! La machine a dû aspirer tout le bureau de la professeure.', chaussette: 'La deuxième chaussette ! Le grand mystère des machines à laver est enfin résolu.', capuchon: 'Un capuchon de stylo, au milieu des galaxies. Il était donc « juste là ».', ballon: 'Le ballon que quelqu’un a tiré trop fort à la récré. Il en a fait, du chemin.' };
  const nbP = () => E.etat().objets.filter(o => /^p-/.test(o)).length, TOTP = Object.keys(PERDUS).length;
  const perdu = id => () => { E.bruitage('perdu'); const g = document.querySelector(`.scene [data-z="p-${id}"]`), fin = () => { if (!E.a('p-' + id)) { E.etat().objets.push('p-' + id); } E.dessiner(); E.dire(`${PERDUS[id]} Objets perdus retrouvés : ${nbP()} sur ${TOTP}.`); }; if (!g || calme()) return fin(); g.style.cssText = 'pointer-events:none;transform-box:fill-box;transform-origin:center'; g.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.3) rotate(-20deg)', offset: .3 }, { transform: 'scale(0) rotate(360deg)', opacity: 0 }], { duration: 800, easing: 'ease-in', fill: 'forwards' }).onfinish = fin; };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Puissances', 'Puissances et écriture scientifique', ['reveil', 'plongee', 'division', 'noyau', 'inversion', 'lumiere']], ['Problèmes ouverts', 'Trigonométrie, Thalès et calcul littéral', ['outils', 'crayon', 'ombre', 'brins']], ['Scratch', 'Sujets de brevet', ['fourmi', 'ribosome', 'descente', 'atterrissage']]];
  const cours = () => { let n = 0; const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', '', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* ---------- Les lieux ---------- */
  const QUOI = {
    paillasse: () => !FAIT('reveil') ? 'L’écran de ton scaphandre clignote. Touche-le pour le régler.' : !FAIT('crayon') ? 'Il faut prendre de la hauteur. Le crayon appuyé contre les livres serait parfait.' : 'Saute dans le terrarium, à droite. J’habite là, tu vas adorer.',
    mousse: () => FAIT('plongee') ? 'La goutte est ouverte. Touche-la pour plonger.' : FAIT('ombre') && E.a('rouge') ? 'Tout est prêt pour plonger dans la goutte d’eau, de l’autre côté.' : [FAIT('ombre') ? '' : 'Le ravin nous barre la route : une des deux tiges pourrait faire un pont.', E.a('rouge') ? '' : 'Les fourmis transportent quelque chose de rouge et de brillant…'].filter(Boolean).join(' '),
    cellule: () => FAIT('noyau') && E.a('verte') ? 'Le noyau est ouvert, à droite. On descend encore ?' : [E.a('verte') ? '' : 'Je vois une lentille verte dans la bulle de gauche, derrière sa paroi.', FAIT('noyau') ? '' : 'Le noyau, à droite, est fermé par un pore.'].filter(Boolean).join(' '),
    adn: () => !FAIT('brins') ? 'L’ADN est cassé au milieu. Il faut refermer ses barreaux.' : !E.a('bleue') ? 'Le ribosome, à droite, s’est remis en marche.' : 'On a les trois lentilles ! Touche ton scaphandre.',
    galaxie: () => FAIT('descente') ? 'La descente est prête : touche la Voie lactée.' : FAIT('outils') ? 'On sait où est la maison. Touche la Voie lactée.' : 'D’abord, savoir où on est. Regarde la carte d’étoiles, à gauche.',
    orbite: () => FAIT('eclipse') && FAIT('lumiere') ? 'Le labo est repéré. Touche la Terre pour atterrir !' : [FAIT('eclipse') ? '' : 'Ce Soleil m’éblouit. Et si on le cachait avec la Lune ?', FAIT('lumiere') ? '' : 'L’antenne reçoit un drôle de signal.'].filter(Boolean).join(' ')
  };
  const LIEUX = {
    labo: ['Le labo de la professeure Iota', () => 'Psst ! Ici, en bas, sur la paillasse. Non, tu ne peux pas me voir. Un conseil : ne touche pas à ce gros bouton rouge. N’y pense même pas.'],
    paillasse: ['La paillasse du labo', () => !FAIT('reveil') ? 'Je t’avais prévenu ! Moi, c’est Hector, tardigrade. Toi, tu mesurais un mètre et quelques il y a dix secondes. Maintenant, tu fais ma taille. Touche ton scaphandre.' : 'Retour sur la paillasse. Ce gros œil nous cherche toujours.'],
    mousse: ['La forêt de mousse', () => E.etat().vus.cellule ? 'Ah, l’air pur de la mousse.' : 'Bienvenue chez moi ! Un tapis de mousse, pour toi. Une forêt, pour nous.'],
    cellule: ['La cellule', () => E.etat().vus.adn ? 'De retour dans la cellule.' : 'On est dans une cellule. Les gros machins verts fabriquent du sucre avec la lumière. Ne touche à rien. Enfin, si.'],
    adn: ['L’ADN', () => 'Le mode d’emploi complet de la mousse, écrit avec des atomes. Et le sol est une feuille de carbone d’un seul atome d’épaisseur.'],
    galaxie: ['Parmi les galaxies', () => E.etat().vus.orbite ? 'Encore un petit coup d’œil aux galaxies ?' : 'Ton calcul était juste. C’est la machine qui ne sait pas s’arrêter ! Tu es maintenant aussi grand qu’une galaxie. Et moi, je respire très bien dans le vide, merci.'],
    orbite: ['Au-dessus de la Terre', () => 'La Terre ! Tu pourrais la prendre dans tes bras. Évite.']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); }, refus = t => { U.sound('bad'); E.dire(t); };
  const Z = o => ({ hector: dit(() => QUOI[ici()]()), ...o });
  const fi = (...L) => Object.fromEntries(L.map(id => ['t-' + id, fiche(id)])), pe = id => ({ ['p-' + id]: perdu(id) });
  const el = id => ENIGMES.find(e => e.id === id), ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch${num}` });
  ['fourmi', 'division', 'ribosome'].forEach(id => { el(id).suite = () => { E.bruitage('lentille'); E.dire(el(id).victoire); }; });
  el('plongee').suite = () => voyage('cellule', false); el('descente').suite = () => voyage('orbite', false);
  el('inversion').suite = () => { E.aller('galaxie', true); E.changerFamille(); E.dire(LIEUX.galaxie[1]()); };
  el('atterrissage').suite = () => { E.cine({ id: 'final' }).then(E.gagner); };
  el('reveil').suite = () => E.noter('taille', 'Ta taille', `<p>La règle, en haut de l’écran, donne l’exposant de ta taille : −3 pour ${p10(-3)} m. Touche un nombre pour revenir à une échelle déjà visitée.</p>`);

  E.demarrer({
    id: '3e-p5', titre: 'De l’atome aux étoiles', sur: 'Escape game de maths · 3e, période 5', minutes: 30, depart: 'labo', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Nanos', numero: 'Numéro d’expérience', partie: 'Expérience', commencer: 'Entrer dans le labo', reprendre: 'Reprendre la partie', nouvelle: 'Nouvelle expérience', fin: 'réussie', jauge: 'Air', reserve: 'Air restant', secours: 'Réserve', apres: 'bouteille de secours', carnet: 'Carnet', but: 'But', bientot: 'Plus que 5 minutes d’air ! Les rappels de cours sont gratuits.', vide: 'Bouteille vide ! J’ouvre la réserve de secours. Continue, mais respire moins fort.' },
    histoire: ['Dans le labo de la professeure Iota, il y a une machine, et un gros bouton rouge. À côté, un mot : « Ne pas toucher. »', 'La professeure est sortie cinq minutes. Tu enfiles un scaphandre, juste pour essayer. Que pourrait-il bien arriver ?'],
    affiche: E.affiche, guide: { nom: 'Hector', img: E.IMG.hector }, pieces: [], piste: el => { bandeau(el); finNotes(); }, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }], fond,
    objectif: () => ici() === 'labo' ? 'Ne surtout pas toucher au bouton rouge. Vraiment.' : `${FAIT('inversion') ? 'Revenir à ta vraie taille, 1 mètre, et atterrir dans le laboratoire.' : 'Trouver les trois lentilles (rouge, verte, bleue) pour retrouver ta taille.'} Tu es ici : ${LIEUX[ici()][0]}. Fiches : ${nbF()} sur ${TOTF}. Objets perdus : ${nbP()} sur ${TOTP}.`,
    lignes: () => [['Fiches trouvées', `${nbF()} sur ${TOTF}`], ['Objets perdus retrouvés', `${nbP()} sur ${TOTP}`]],
    parcours: `<p>Au début, un seul élément réagit dans le labo : le bouton rouge. Il lance la réduction, et le chronomètre part à ce moment-là.</p><p>Ordre : paillasse (scaphandre, crayon, puis bocal) ; mousse (tiges et fourmis dans l’ordre que l’on veut, puis la goutte) ; cellule (bulle de gauche et noyau dans l’ordre que l’on veut, puis entrer dans le noyau) ; ADN (double hélice, ribosome, scaphandre) ; galaxies (carte d’étoiles, puis Voie lactée) ; Terre (Soleil et antenne, puis la Terre). ${TOTF} fiches, trois morceaux de musique et ${TOTP} objets perdus sont facultatifs.</p>`,
    lieux: Object.fromEntries(Object.keys(LIEUX).map(l => [l, { nom: LIEUX[l][0], parole: LIEUX[l][1], decor: E.DECORS[l] }])),
    zones: {
      labo: { bouton: () => { const S = E.etat(); S.reste = 1800; S.joue = 0; E.dire('Oh non. Tu l’as touché.'); E.cine({ id: 'reduction' }).then(() => { E.aller('paillasse', true); E.montrerBut().then(() => E.dire(LIEUX.paillasse[1]())); }); } },
      paillasse: Z({ reveil: O('reveil'), crayon: O('crayon'), mousse: () => FAIT('crayon') ? voyage('mousse') : refus('Les parois de verre sont trop lisses et trop hautes. Il faut sauter dedans depuis un point élevé.'), oeil: dit('Un œil énorme ! Il regarde partout, sauf où il faut. Je me demande à qui il est…'), boite: jouer('boite'), ...fi('curie', 'haeckel', 'archimede', 'leeuwenhoek'), ...pe('ecouteur') }),
      mousse: Z({ ombre: O('ombre'), fourmi: O('fourmi'), goutte: () => FAIT('plongee') ? voyage('cellule') : !FAIT('ombre') ? refus('La goutte est de l’autre côté du ravin. Il nous faut un pont.') : !E.a('rouge') ? refus('Attends ! Les fourmis ont une lentille. On en aura besoin pour revenir.') : E.ouvrir('plongee'), grillon: jouer('grillon'), paillasse: () => voyage('paillasse'), ...fi('turing', 'puce'), ...pe('brique') }),
      cellule: Z({ division: O('division'), noyau: () => !FAIT('noyau') ? E.ouvrir('noyau') : E.a('verte') ? voyage('adn') : refus('Le noyau est ouvert, mais on ne part pas sans la lentille verte.'), mousse: () => voyage('mousse'), ...fi('phage'), ...pe('trombone') }),
      adn: Z({ brins: O('brins'), ribosome: O('ribosome'), inversion: O('inversion'), cellule: () => voyage('cellule'), ...fi('franklin', 'stm'), ...pe('chaussette') }),
      galaxie: Z({ outils: O('outils'), descente: () => FAIT('descente') ? voyage('orbite') : E.ouvrir('descente'), ...fi('kepler', 'eames', 'disque'), ...pe('capuchon') }),
      orbite: Z({ eclipse: O('eclipse'), lumiere: O('lumiere'), atterrissage: O('atterrissage'), poste: jouer('poste'), ...fi('webb', 'johnson', 'metre'), ...pe('ballon') })
    },
    chapitres: [ch(18, 'Puissances et écriture scientifique'), ch(19, 'Problèmes ouverts'), ch(20, 'Sujets DNB Scratch')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Maîtres des échelles', mot: 'du nanomètre à la galaxie, rien ne vous échappe.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Explorateurs de l’infini', mot: 'retour à 1 mètre, pile à l’heure. La professeure Iota peut ranger sa loupe.' },
      { si: b => b.reste > 0, nom: 'Voyageurs des puissances', mot: 'vous êtes rentrés à la bonne taille, avec un peu d’aide.' },
      { si: () => true, nom: 'Rescapés du bouton rouge', mot: 'plus d’air, mais la bonne taille. La professeure Iota vous offre un grand verre d’eau.' }
    ]
  });
})(window.MJ);
