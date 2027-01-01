/* La Nuit des trois vagues · 3e, période 4 (chapitres 14 à 17).
   Déroulement : quatre lieux à remettre en état, dans l’ordre que l’on veut, chacun visité une seule fois (deux épreuves à la suite, un chapitre par lieu),
   puis la crue au pupitre, en direct (vagues.js). Une seule question à la fois ; un contour lumineux montre toujours ce qu’il faut toucher.
   Crête = identités remarquables (ch. 14), machines = probabilités (ch. 15), galerie = sections et agrandissements (ch. 16), vallée = débits et durées (ch. 17).
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, serie } = E, FAIT = E.fait, frac = U.frac, C = E.COUL;
  /* Tous les sons sont faits pour ce jeu (outil sons-barrage.py) */
  E.bruits(Object.fromEntries(['courant', 'blindage', 'scanner', 'affluents', 'bouchon', 'turbine', 'convois', 'clapet', 'sirene', 'vanne', 'ferme', 'palier', 'gagnee', 'deborde', 'aube', 'porte', 'ascenseur', 'telephone', 'alerte'].map(n => [n, `barrage/${n}.mp3`])));
  E.familles({ eau: 'barrage/f-eau.mp3', acier: 'barrage/f-acier.mp3', vigie: 'barrage/f-vigie.mp3', bois: 'barrage/f-bois.mp3' }, () => ({ crete: ['acier', 'vigie'], salle: ['vigie', 'bois'], galerie: ['eau', 'acier'], machines: ['acier', 'bois'], vallee: ['bois', 'eau'] })[E.etat() ? E.etat().lieu : 'crete']);
  const LB = 32 * 60 / 66;
  E.fonds({ crete: ['barrage/fond-crete.mp3', LB, 1], salle: ['barrage/fond-salle.mp3', LB, 1], galerie: ['barrage/fond-galerie.mp3', LB, 1], machines: ['barrage/fond-machines.mp3', LB, 1], vallee: ['barrage/fond-vallee.mp3', LB, 1], urgence: ['barrage/fond-urgence.mp3', LB, 1], vague1: ['barrage/fond-vague1.mp3', LB, 1.7], vague2: ['barrage/fond-vague2.mp3', LB, 1.8], vague3: ['barrage/fond-vague3.mp3', LB, 1.9] });
  const fond = S => E.enVague ? 'vague' + E.enVague : E.pret() || (S.reste <= 300 && S.reste > 0) ? 'urgence' : S.lieu;
  const MORCEAUX = { accordeon: 'barrage/moldau.mp3', harmonica: 'barrage/joie.mp3', eglise: 'barrage/carillon.mp3' };

  const div = (html, cl = '') => h('div', { class: cl, html });
  const V = s => `<i class="var">${s}</i>`, x = V('x'), s_ = n => n > 1 ? 's' : '', fr = E.fr, mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const ital = (a, b, t, s = 30, c = '#fff', an = 'middle') => tx(a, b, t, s, c, an, 'style="font-family:\'STIX Two Text\',Cambria,Georgia,serif;font-style:italic"');
  const rc = (a, b, w, k, f, plus = '') => `<rect x="${a}" y="${b}" width="${w}" height="${k}" fill="${f}" ${plus}/>`;
  const tr = (w = 3, c = '#0b1118') => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;
  const nb = (label, o = {}) => champ({ label, large: 3, ...o });
  const ligne = (...p) => h('div', { class: 'ligne grand' }, ...p.filter(q => q != null).map(q => typeof q === 'string' ? h('span', { html: q }) : q.el || q));
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => typeof vs[i] === 'function' ? vs[i](c.v) : E.egal(String(c.v).replace(/\s*(m³\/s|dm³|dm²|m³|L|km|m|π)\s*$/i, ''), vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? (b.remove(), oui()) : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); setTimeout(() => { if (zone.isConnected && cs[0] && matchMedia('(pointer:fine)').matches) cs[0].i.focus({ preventScroll: true }); }, 30); return b; };
  /* Une ligne de tuiles où un nouveau choix remplace le dernier */
  const tuiles = (opts, f, { html = true, cl = '' } = {}) => { let c = null; const b = opts.map((o, i) => h('button', { class: 'tuile ' + cl, type: 'button', 'aria-pressed': 'false', ...(html ? { html: o } : {}), onclick: () => { c = i; U.sound('pop'); b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(j === i)); }); if (f) f(i); } })); return { el: h('div', { class: 'barre-choix' }, ...b), b, get v() { return c; }, faux() { if (c != null) { b[c].classList.add('faux'); b[c].setAttribute('aria-pressed', 'false'); } c = null; }, fige() { b.forEach((e, j) => { e.disabled = true; if (j === c) e.classList.add('ok'); }); } }; };
  /* Une question à la fois : la suivante remplace la précédente, dont il ne reste qu’une ligne verte. La partie reprend à la bonne question. */
  const etapes = (ctx, L) => { const { etat, zone, garder } = ctx; etat.e = etat.e || 0; const acquis = h('p', { class: 'acquis' }), suite = () => { zone.querySelectorAll(':scope > .etape').forEach(e => e.remove()); const z = h('div', { class: 'zone etape' }); zone.append(z); L[etat.e](z, t => { etat.e++; garder(); if (etat.e < L.length) { U.sound('good'); ctx.info(''); acquis.textContent = t; if (!acquis.isConnected) zone.append(acquis); suite(); } else z.querySelectorAll('input,button').forEach(b => { b.disabled = true; }); }); E.typo(zone); }; return suite; };
  const question = t => h('p', { class: 'question', html: t });
  const pc = v => s => { const n = E.lire(s); return n != null && (Math.abs(n - v) < 1e-9 || (/%/.test(s) && Math.abs(n - v * 100) < 1e-9)); }; // 3/4 ; 0,75 ; 75 %

  /* ---------- Figures ---------- */
  /* Cube découpé en k × k × k */
  const cube = (k, a = 190) => { const o = [70, 120], p = a * .42, F = (q, c) => `<path d="M${q.map(v => v.map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="${c}" ${tr(k > 5 ? 1.2 : 2.4)}/>`; let g = ''; const u = a / k, v = p / k;
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) g += F([[o[0] + i * u, o[1] + j * u], [o[0] + (i + 1) * u, o[1] + j * u], [o[0] + (i + 1) * u, o[1] + (j + 1) * u], [o[0] + i * u, o[1] + (j + 1) * u]], '#4f93b8') + F([[o[0] + i * u + j * v, o[1] - j * v], [o[0] + (i + 1) * u + j * v, o[1] - j * v], [o[0] + (i + 1) * u + (j + 1) * v, o[1] - (j + 1) * v], [o[0] + i * u + (j + 1) * v, o[1] - (j + 1) * v]], '#8fd0ee') + F([[o[0] + a + i * v, o[1] + j * u - i * v], [o[0] + a + (i + 1) * v, o[1] + j * u - (i + 1) * v], [o[0] + a + (i + 1) * v, o[1] + (j + 1) * u - (i + 1) * v], [o[0] + a + i * v, o[1] + (j + 1) * u - i * v]], '#2a6285'); return g; };
  const fus = (bon, a, b, k = 1) => `<g transform="translate(${a} ${b}) scale(${k})"><rect width="22" height="54" rx="5" fill="${bon ? '#eef6fa' : '#4a3a34'}" ${tr(2)}/><rect width="22" height="12" rx="4" fill="#9fb0bd" ${tr(2)}/><rect y="42" width="22" height="12" rx="4" fill="#9fb0bd" ${tr(2)}/>${bon ? '<path d="M11 12q-5 8 0 15t0 15" fill="none" stroke="#e0872a" stroke-width="2.5"/>' : '<path d="M11 12l-3 8M11 42l4-9" stroke="#111" stroke-width="2.5"/><path d="M5 22l12 11M17 22L5 33" stroke="#ff8674" stroke-width="3"/>'}</g>`;

  const SOLIDES = { boule: ['une boule', s => ['d', Math.sqrt(Math.max(0, 1 - (2 * s - 1) ** 2))], 'un disque qui grandit, puis qui rétrécit'], cone: ['un cône', s => ['d', s], 'un disque de plus en plus grand'], cylindre: ['un cylindre', () => ['d', .8], 'un disque toujours pareil'], pyramide: ['une pyramide', s => ['c', s], 'un carré de plus en plus grand'], pave: ['un pavé droit', () => ['r', .8], 'un rectangle toujours pareil'] };
  const MEME = { meme: ['le même numéro', (i, j) => i === j], voisins: ['deux numéros qui se suivent (1 et 2, 3 et 2…)', (i, j) => Math.abs(i - j) === 1], un: ['au moins un 1', (i, j) => i === 1 || j === 1] };
  const cases = t => { let n = 0; for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) if (MEME[t][1](i, j)) n++; return n; };
  /* Une heure de trajet, partagée en parts égales : on lit la durée d’une part */
  const heure = (v, d, img, trouve) => { const n = v / d, u = 560 / n; return svg('0 0 640 200', tx(320, 30, '60 min', 26, '#cfe0ea') + `<path d="M40 44H600M40 36v16M600 36v16" stroke="#cfe0ea" stroke-width="3"/>` + serie(n, i => rc(40 + i * u, 62, u, 54, i ? '#24404f' : '#c98a2e', tr(4))) + tx(40 + u / 2, 98, trouve ? trouve + ' min' : '? min', 26) + E.im(img, 40 + u - 34, 118, 64, 46) + `<path d="M40 176H600M40 168v16M600 168v16M${40 + u} 168v16" stroke="#8fd4ff" stroke-width="3"/>` + tx(40 + u / 2, 166, '', 20) + tx(600, 160, `${v} km`, 26, '#8fd4ff', 'end') + tx(36 + u / 2 - 14, 160, `${d} km`, 24, '#8fd4ff'), `Une barre de 60 minutes et ${v} kilomètres partagée en ${n} parts de ${d} kilomètres`); };

  const ENIGMES = [
    /* ================= La crête : identités remarquables ================= */
    {
      id: 'bouclier', ch: 14, titre: 'La vanne de crête', partie: 'Le carré d’une somme',
      tirage: R => ({ b: R.ent(3, 5) }),
      consigne: d => h('span', { html: `La vanne est un carré de côté ${x} + ${d.b}. Recouvre-la avec quatre plaques.` }),
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx, b = d.b, X = 210, B = 96, o = 54, Q = [[0, 0, X, X, 0], [X, 0, B, X, 1], [0, X, X, B, 1], [X, X, B, B, 2]], NOM = [`${x}²`, `${b}${x}`, `${b * b}`]; etat.q = etat.q || [0, 0, 0, 0];
        const fig = div('', 'figure carre'), droite = h('div', { class: 'zone' });
        const peindre = () => { fig.innerHTML = svg(`0 0 ${o + X + B + 14} ${o + X + B + 14}`, Q.map(([a, c, w, k, t], i) => `<g class="case" data-i="${i}" role="button" tabindex="0" aria-label="Emplacement ${i + 1}">${rc(o + a, o + c, w, k, etat.q[i] ? ['#5f93ac', '#7f99a8', '#c98a2e'][t] : '#12202c', `${tr(4, etat.q[i] ? '#0b1118' : '#6f8ba0')} ${etat.q[i] ? '' : 'stroke-dasharray="10 7"'}`)}${etat.q[i] ? (t === 0 ? ital(o + a + w / 2, o + c + k / 2 + 12, 'x²', 42) : t === 1 ? `<text x="${o + a + w / 2}" y="${o + c + k / 2 + 11}" text-anchor="middle" font-size="34" fill="#fff">${b}<tspan style="font-family:'STIX Two Text',Cambria,Georgia,serif;font-style:italic">x</tspan></text>` : tx(o + a + w / 2, o + c + k / 2 + 11, b * b, 34)) : tx(o + a + w / 2, o + c + k / 2 + 12, '?', 34, '#8fa9ba')}</g>`).join('') + ital(o + X / 2, 38, 'x', 36, C.jaune) + tx(o + X + B / 2, 38, b, 32, C.jaune) + ital(28, o + X / 2 + 10, 'x', 36, C.jaune) + tx(28, o + X + B / 2 + 10, b, 32, C.jaune), 'Carré découpé en quatre emplacements'); };
        let pose = () => {}; zone.append(h('div', { class: 'deux large' }, fig, droite)); peindre();
        fig.addEventListener('click', e => { const g = e.target.closest('.case'); if (g) pose(+g.dataset.i); }); fig.addEventListener('keydown', e => { const g = e.target.closest('.case'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pose(+g.dataset.i); } });
        etapes({ ...ctx, zone: droite }, [(z, suite) => {
          const p = tuiles(NOM); z.append(question('Choisis une plaque, puis touche son emplacement.'), p.el);
          const fini = () => etat.q.every(Boolean) && suite('La vanne est recouverte.');
          pose = i => { if (etat.e || etat.q[i]) return; if (p.v == null) return E.dire('Choisis d’abord une plaque.'); if (p.v !== Q[i][4]) return non('Aire d’un rectangle : largeur × hauteur. Lis-les en jaune, au bord de la figure.'); etat.q[i] = 1; garder(); E.bruitage('vanne'); peindre(); fini(); };
        }, (z, suite) => {
          const c = [nb('Coefficient de x'), nb('Nombre seul')]; z.append(question('Additionne les quatre plaques :'), ligne(`(${x} + ${b})² =`), ligne(`${x}² +`, c[0], `${x} +`, c[1]));
          valider(z, c, [2 * b, b * b], 'Fixer les plaques', () => { suite(); ok('Les quatre plaques tiennent : la vanne est comme neuve.'); }, r => non(!r[0] ? `Sur la figure, il y a deux plaques ${b}x.` : `La petite plaque est un carré de côté ${b}.`));
        }])();
      },
      rappel: `<p>(${V('a')} + ${V('b')})² = ${V('a')}² + 2${V('ab')} + ${V('b')}²</p><p>Exemple : (${x} + 6)² = ${x}² + 2 × ${x} × 6 + 6² = ${x}² + 12${x} + 36. N’oublie pas le double produit !</p>`,
      pouce: d => `<p>Chaque emplacement est un rectangle : ${x} × ${x}, ${x} × ${d.b}, ${d.b} × ${x} et ${d.b} × ${d.b}.</p>`,
      solution: d => `<p>Plaques : ${x}², <b>${d.b}${x}</b> deux fois, et <b>${d.b * d.b}</b> dans le coin. (${x} + ${d.b})² = ${x}² + <b>${2 * d.b}</b>${x} + <b>${d.b * d.b}</b>.</p>`,
      victoire: 'Bièvre : « Et d’une ! À gauche, la tôle de l’évacuateur est déchirée. »', apres: 'La vanne de crête est réparée.'
    },
    {
      id: 'clapet', ch: 14, titre: 'La tôle de l’évacuateur', partie: 'Différence de deux carrés',
      tirage: R => ({ b: R.ent(2, 5) }),
      consigne: d => h('span', { html: `La crue a arraché un coin de ${d.b} sur ${d.b} dans cette tôle carrée de côté ${x}. Il reste <span style="white-space:nowrap">${x}² − ${d.b * d.b}.</span>` }),
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, X = 210, B = 70;
        const fig = div('', 'figure'), g = h('input', { type: 'range', min: 0, max: 100, value: ctx.etat.e ? 100 : 0, class: 'glisse', 'aria-label': 'Déplacer le morceau découpé' }); let passe = () => {};
        const peindre = () => { const t = g.value / 100, o = [70, 44], x0 = o[0] + (X - B) / 2, y0 = o[1] + B / 2, x1 = o[0] + X + B / 2, y1 = o[1] + B + (X - B) / 2, cx = x0 + (x1 - x0) * t, cy = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 46, S = (a, b, w, k) => rc(a, b, w, k, '#5f7f92', tr(4));
          fig.innerHTML = svg('0 0 420 300', rc(o[0], o[1], X, X, 'none', `${tr(2, '#6f8ba0')} stroke-dasharray="8 6" opacity="${1 - t}"`) + S(o[0], o[1] + B, X, X - B) + `<g transform="translate(${cx} ${cy}) rotate(${90 * t})">${rc(-(X - B) / 2, -B / 2, X - B, B, '#c98a2e', tr(4))}</g>` + (t < .05 ? ital(o[0] - 22, o[1] + X / 2 + 10, 'x', 36, C.jaune) + ital(o[0] + X / 2, o[1] + X + 36, 'x', 36, C.jaune) + tx(o[0] + X - B / 2, o[1] + B / 2 + 10, d.b + ' × ' + d.b, 20, '#8fa9ba') : t > .97 ? ital(o[0] + X / 2, o[1] + X + 34, 'x', 34, C.jaune) + tx(o[0] + X + B / 2, o[1] + X + 34, d.b, 30, C.jaune) + `<path d="M${o[0]} ${o[1] + B - 14}H${o[0] + X + B}" stroke="#8fd4ff" stroke-width="3"/>` + tx(o[0] + (X + B) / 2, o[1] + B - 24, 'longueur ?', 25, '#8fd4ff') + `<path d="M${o[0] - 14} ${o[1] + B}V${o[1] + X}" stroke="#8fd4ff" stroke-width="3"/><text transform="translate(${o[0] - 26} ${o[1] + (X + B) / 2}) rotate(-90)" text-anchor="middle" font-size="25" fill="#8fd4ff">largeur ?</text>` : ''), 'Tôle découpée puis recollée en rectangle'); if (t > .97) passe(); };
        g.addEventListener('input', peindre); zone.append(fig, g); peindre();
        const choix = (q, opts, aide, mot) => (z, suite) => { const t = tuiles(opts), b = bouton('Valider', () => { if (t.v == null) return E.dire('Choisis une réponse.'); if (t.v !== 0) { t.faux(); return non(aide); } t.fige(); b.remove(); suite(mot); }); ordre(t); z.append(question(q), t.el, b); };
        const ordre = t => { const k = E.hasard(d.b + 3).melange([0, 1, 2]); k.forEach(i => t.el.append(t.b[i])); };
        etapes(ctx, [(z, suite) => { z.append(question('Fais glisser le curseur : le morceau orange se recolle sur le côté.')); passe = () => { passe = () => {}; suite('La tôle est devenue un rectangle.'); }; },
          choix('Quelle est sa longueur ?', [`${x} + ${d.b}`, `${x}`, `${x} − ${d.b}`], `Lis le bas de la figure : x, puis ${d.b} de plus.`, 'Longueur trouvée.'),
          choix('Et sa largeur ?', [`${x} − ${d.b}`, `${x}`, `${x} + ${d.b}`], `On a enlevé une bande de ${d.b} en haut du carré de côté x.`, ''),
        ].map((f, i) => i < 2 ? f : (z, suite) => f(z, () => { suite(); g.disabled = true; ok(`x² − ${d.b * d.b} = (x + ${d.b})(x − ${d.b}). La tôle est soudée !`); })))();
      },
      rappel: `<p>${V('a')}² − ${V('b')}² = (${V('a')} + ${V('b')})(${V('a')} − ${V('b')})</p><p>Exemple : ${x}² − 36 = (${x} + 6)(${x} − 6).</p>`,
      pouce: d => `<p>Le morceau recollé a pour largeur ${d.b}. En haut, on a enlevé une bande de ${d.b}.</p>`,
      solution: d => `<p>Longueur <b>${x} + ${d.b}</b>, largeur <b>${x} − ${d.b}</b> : ${x}² − ${d.b * d.b} = (${x} + ${d.b})(${x} − ${d.b}).</p>`,
      victoire: 'Bièvre : « Les deux vannes de la crête sont réparées. »', apres: 'L’évacuateur est réparé.'
    },
    /* ================= La galerie : sections, agrandissements ================= */
    {
      id: 'scanner', ch: 16, titre: 'Qui bouche la conduite ?', partie: 'Sections de solides',
      tirage: R => ({ o: [R.un(['cone', 'pyramide']), R.un(['cylindre', 'pave']), 'boule'] }),
      consigne: 'Trois objets bouchent la conduite. L’écran vert montre la section de l’objet au niveau du rayon rouge.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, K = Object.keys(SOLIDES);
        const objet = (k, n) => (z, suite) => {
          const vue = div('', 'figure'), g = h('input', { type: 'range', min: 0, max: 100, value: 12, class: 'glisse', 'aria-label': 'Position du rayon' }), t = tuiles(K.map(q => SOLIDES[q][0]));
          const peindre = () => { const s = g.value / 100, [f, r] = SOLIDES[k][1](s), lx = 60 + s * 280, R = r * 72; vue.innerHTML = svg('0 0 640 230', `<rect x="10" y="40" width="380" height="150" rx="16" fill="#7c8e9c" ${tr(5)}/><rect x="30" y="58" width="340" height="114" rx="10" fill="#1b2a24" ${tr(3)}/><path d="M60 150q20-60 70-56t90-14 80 24 40 46-50 16-130 4-100-20z" fill="#3a4a34"/>${tx(200, 134, '?', 54, '#dfe8d0')}<path d="M${lx} 46V184" stroke="#ff5b4a" stroke-width="5"/><path d="M${lx} 46V184" stroke="#ff5b4a" stroke-width="16" opacity=".3"/><rect x="420" y="16" width="206" height="198" rx="14" fill="#0b1822" ${tr(5, '#8fa0b0')}/>${f === 'd' ? `<circle cx="523" cy="115" r="${Math.max(2, R)}" fill="#5fe0a0"/>` : f === 'c' ? rc(523 - R * .95, 115 - R * .95, Math.max(3, R * 1.9), Math.max(3, R * 1.9), '#5fe0a0') : rc(523 - 76, 115 - 40, 152, 80, '#5fe0a0')}`, 'Rayon dans la conduite, et section sur l’écran'); };
          g.addEventListener('input', peindre);
          const b = bouton('C’est ce solide', () => { if (t.v == null) return E.dire('Choisis un solide.'); if (K[t.v] !== k) { t.faux(); return non('Déplace le rayon d’un bout à l’autre. La section est-elle ronde ? Change-t-elle de taille ?'); } t.fige(); b.remove(); suite(`Objet ${n} : ${SOLIDES[k][0]}, ${SOLIDES[k][2]}.`); if (n === 3) ok('C’était une bouée ! La conduite est débouchée.'); });
          z.append(question(`Objet ${n} sur 3 : déplace le rayon. Quel solide est-ce ?`), vue, g, t.el, b); peindre();
        };
        etapes(ctx, d.o.map((k, i) => objet(k, i + 1)))();
      },
      rappel: `<p>Couper un solide par un plan donne une <b>section</b>.</p><p>Plan parallèle à la base : un disque pour le cylindre et le cône, un carré pour une pyramide à base carrée. Dans un cône ou une pyramide, la section est une <b>réduction</b> de la base. La section d’une boule est toujours un disque.</p>`,
      pouce: () => '<p>Section ronde : boule, cône ou cylindre. Elle ne change pas pour un cylindre, elle grandit pour un cône, elle grandit puis rétrécit pour une boule.</p>',
      solution: d => `<p>${d.o.map((k, i) => `Objet ${i + 1} : <b>${SOLIDES[k][0]}</b> (${SOLIDES[k][2]})`).join('<br>')}</p>`,
      victoire: 'Ondine : « Ça coule ! Mais il y a aussi une fuite dans le mur, à droite. »', apres: 'La conduite de vidange est libre.'
    },
    {
      id: 'bouchon', ch: 16, titre: 'Le bouchon géant', partie: 'Agrandissement : longueurs, aires, volumes',
      tirage: R => { const k = R.un([2, 3, 4]); return { k, a: R.un([2, 3, 5]), A: k === 2 ? 3 : 2 }; },
      consigne: 'Ondine a un petit bouchon en forme de cube. Il faut le même, en plus grand, pour boucher la fuite.',
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx; etat.k = etat.k || 1;
        const fig = div('', 'figure'), droite = h('div', { class: 'zone' }); zone.append(h('div', { class: 'deux' }, fig, droite));
        const peindre = () => { fig.innerHTML = svg('0 30 350 300', cube(etat.k), `Cube de ${etat.k} petits cubes de côté`); }; peindre();
        const pas = (s, maj) => h('button', { class: 'tuile', type: 'button', 'aria-label': s < 0 ? 'Diminuer' : 'Augmenter', onclick: () => { etat.k = Math.max(1, Math.min(5, etat.k + s)); U.sound('pop'); garder(); peindre(); maj(); } }, s < 0 ? '−' : '+');
        etapes({ ...ctx, zone: droite }, [(z, suite) => {
          const val = h('output', { class: 'val' }), txt = h('p', { class: 'etapes' }), maj = () => { val.textContent = '× ' + etat.k; txt.innerHTML = `Largeur : ${etat.k} × ${d.a} cm = <b>${etat.k * d.a} cm</b>`; }; maj();
          const b = bouton('C’est la bonne taille', () => { if (etat.k !== d.k) return non(`Le bouchon mesure ${etat.k * d.a} cm et le trou ${d.k * d.a} cm.`); b.remove(); suite(`Le bouchon est agrandi ${d.k} fois.`); });
          z.append(question(`Le trou mesure ${d.k * d.a} cm. Agrandis le bouchon.`), h('div', { class: 'pas' }, pas(-1, maj), val, pas(1, maj)), txt, b);
        }, (z, suite) => {
          const c = nb('Colle pour une grande face', { unite: 'g' }); z.append(question(`Pour coller une petite face, il faut ${d.A} g de colle. Et pour une grande face ?`), ligne(c));
          valider(z, [c], [d.A * d.k ** 2], 'Coller', () => suite(`Aire multipliée par ${d.k}² = ${d.k ** 2}.`), () => non(`Regarde la face avant du cube : combien de petits carrés ? Il faut ${d.A} g pour chacun.`));
        }, (z, suite) => {
          const c = nb('Masse du grand bouchon', { unite: 'kg' }); z.append(question('Le petit bouchon pèse 1 kg. Combien pèse le grand ?'), ligne(c));
          valider(z, [c], [d.k ** 3], 'Poser le bouchon', () => { suite(); ok(`Volume multiplié par ${d.k}³ = ${d.k ** 3}. Plus une goutte !`); }, () => non(`Compte les petits cubes : ${d.k} étages de ${d.k} × ${d.k} cubes.`));
        }])();
      },
      rappel: `<p>Dans un agrandissement ou une réduction de rapport ${V('k')} :</p><p>les longueurs sont multipliées par ${V('k')}, les aires par ${V('k')}², les volumes par ${V('k')}³.</p><p>Exemple avec ${V('k')} = 10 : les aires sont × 100 et les volumes × 1 000.</p>`,
      pouce: d => `<p>Une grande face contient ${d.k} × ${d.k} petits carrés. Le grand cube contient ${d.k} × ${d.k} × ${d.k} petits cubes.</p>`,
      solution: d => `<p>Agrandissement : <b>× ${d.k}</b>. Colle : ${d.A} × ${d.k ** 2} = <b>${d.A * d.k ** 2} g</b>. Masse : ${d.k}³ = <b>${d.k ** 3} kg</b>.</p>`,
      victoire: 'Ondine : « La galerie est réparée. Merci ! »', apres: 'Le bouchon tient.'
    },
    /* ================= Les machines : probabilités ================= */
    {
      id: 'fusibles', ch: 15, titre: 'Le fusible grillé', partie: 'Calculer une probabilité',
      tirage: R => ({ b: R.melange(R.un([[[3, 4], [6, 10]], [[4, 5], [7, 10]], [[1, 2], [6, 10]]])), g: R.ent(1, 999) }),
      consigne: 'La turbine n’a plus de courant. Gaspard va piocher un fusible dans le noir : dans quelle boîte a-t-il le plus de chances d’en tirer un bon ?',
      rendu(ctx) {
        const { d, zone, ok, non, info } = ctx, val = d.b.map(([b, n]) => b / n), best = val.indexOf(Math.max(...val)), N = ['Boîte A', 'Boîte B'];
        const B = d.b.map(([b, n], i) => { const o = E.hasard(d.g + i).melange(Array.from({ length: n }, (_, k) => k < b)), W = 5 * 32 + 24, lig = Math.ceil(n / 5), x0 = (W - Math.min(5, n) * 32) / 2 + 5, bas = h('div', { class: 'zone' }); return { o, bas, el: h('div', { class: 'plaque boite' }, h('h3', {}, N[i]), div(svg(`0 0 ${W} 148`, `<rect x="2" y="2" width="${W - 4}" height="144" rx="10" fill="#6a4a2a" ${tr(4)}/>` + o.map((v, k) => fus(v, x0 + k % 5 * 32, (lig === 1 ? 47 : 15) + (k / 5 | 0) * 64)).join(''), `${b} bons fusibles et ${n - b} grillés`)), bas) }; });
        zone.append(h('div', { class: 'boites deux-boites' }, ...B.map(q => q.el)));
        const montrer = i => { const k = h('i', { style: 'width:0' }); B[i].bas.replaceChildren(ligne(`${frac(d.b[i][0], d.b[i][1])} = ${val[i] * 100} %`), h('div', { class: 'taux' }, k)); setTimeout(() => { k.style.width = val[i] * 100 + '%'; }, 60); };
        const proba = i => (z, suite) => { const c = nb(`Probabilité pour la ${N[i]}`, { large: 4 }); z.append(question(`${N[i]} : quelle est la probabilité de tirer un bon fusible ?`), ligne('P(bon) =', c), h('p', { class: 'petit' }, 'Une fraction suffit, par exemple 2/3.')); valider(z, [c], [pc(val[i])], 'Valider', () => { montrer(i); suite(''); }, () => non('Nombre de bons fusibles, sur le nombre total de fusibles.')); };
        if (ctx.etat.e > 0) montrer(0); if (ctx.etat.e > 1) montrer(1);
        etapes(ctx, [proba(0), proba(1), (z, suite) => {
          const t = tuiles(N), res = h('div', { class: 'pioche' }), b = bouton('Piocher', () => { if (t.v == null) return E.dire('Choisis d’abord une boîte.'); if (t.v !== best) { t.faux(); return non('Compare les deux barres vertes.'); } const bon = U.pick(B[best].o); res.innerHTML = svg('0 0 60 70', fus(bon, 19, 8), bon ? 'Bon fusible' : 'Fusible grillé'); E.bruitage('vanne'); if (bon) { b.remove(); t.fige(); suite(); ok('Un bon fusible ! Le courant revient.'); } else info('Grillé ! Même avec de bonnes chances, rien n’est certain. Repose-le et pioche encore.'); });
          z.append(question('Dans quelle boîte pioche-t-il ?'), t.el, res, b);
        }])();
      },
      rappel: `<p>Quand toutes les issues ont la même chance de se produire : P(A) = ${frac('issues favorables', 'issues possibles')}.</p><p>Une probabilité est comprise entre 0 et 1. Exemple : 6 bonnes billes sur 8, P = ${frac(6, 8)} = ${frac(3, 4)} = 0,75 = 75 %.</p>`,
      pouce: d => `<p>${d.b.map(([b, n], i) => `Boîte ${'AB'[i]} : ${b} bons sur ${n}`).join('<br>')}</p>`,
      solution: d => { const m = Math.max(...d.b.map(([b, n]) => b / n)); return `<p>${d.b.map(([b, n], i) => `Boîte ${'AB'[i]} : <b>${b}/${n}</b> = ${fr(b / n * 100)} %${b / n === m ? ' (<b>la meilleure</b>)' : ''}`).join('<br>')}</p>`; },
      victoire: 'Gaspard : « Le courant est là. Maintenant, démarre la turbine ! »', apres: 'Le courant est revenu.'
    },
    {
      id: 'turbine', ch: 15, titre: 'Le démarrage de la turbine', partie: 'Expérience à deux épreuves',
      tirage: R => ({ t: R.un(['meme', 'voisins', 'un']) }),
      consigne: d => h('span', { html: `Deux disques tournent, puis s’arrêtent chacun au hasard sur 1, 2, 3 ou 4. La turbine démarre s’ils montrent <b>${MEME[d.t][0]}</b>.` }),
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx, n = cases(d.t), I = [1, 2, 3, 4]; etat.c = etat.c || {};
        const B = I.map(i => I.map(j => { const k = i + '' + j, b = h('button', { class: 'case-radio', type: 'button', 'aria-pressed': String(!!etat.c[k]), 'aria-label': `Disque 1 sur ${i}, disque 2 sur ${j}`, onclick: () => { if (etat.e) return; etat.c[k] = !etat.c[k]; b.classList.remove('faux'); b.setAttribute('aria-pressed', String(etat.c[k])); U.sound('pop'); garder(); } }, `${i} ; ${j}`); return b; }));
        zone.append(h('div', { class: 'defile' }, h('table', { class: 'double' }, h('tr', {}, h('th', {}, 'Disques'), ...I.map(j => h('th', {}, '2ᵉ : ' + j))), ...I.map((i, a) => h('tr', {}, h('th', {}, '1ᵉʳ : ' + i), ...B[a].map(b => h('td', {}, b)))))));
        etapes(ctx, [(z, suite) => {
          const go = bouton('Vérifier', () => { let trop = 0, manque = 0; I.forEach((i, a) => I.forEach((j, c) => { const v = MEME[d.t][1](i, j), m = !!etat.c[i + '' + j]; if (m && !v) { trop++; B[a][c].classList.add('faux'); } if (v && !m) manque++; })); if (!trop && !manque) { go.remove(); return suite('Toutes les bonnes cases sont allumées.'); } non(trop ? 'Dans les cases rouges, la turbine ne démarre pas.' : `Il manque encore ${manque} case${s_(manque)}.`); }); z.append(question('Touche toutes les cases où la turbine démarre.'), go);
        }, (z, suite) => {
          const c = nb('Probabilité de démarrer', { large: 4 }); z.append(question('Les 16 cases ont la même chance. Quelle est la probabilité que la turbine démarre ?'), ligne('P(démarre) =', c));
          valider(z, [c], [pc(n / 16)], 'Lancer les disques', () => { suite(); let k = 0, i, j; do { k++; i = U.rand(1, 4); j = U.rand(1, 4); } while (!MEME[d.t][1](i, j)); ok(`Les disques montrent ${i} et ${j}, ${k === 1 ? 'du premier coup' : `au bout de ${k} essais`}. La turbine démarre !`); }, () => non('Compte les cases jaunes, sur 16 cases en tout.'));
        }])();
      },
      rappel: `<p>Pour deux épreuves, on range toutes les issues dans un <b>tableau à double entrée</b>, puis on compte les cases favorables.</p><p>Exemple : avec 3 cases favorables sur 16, P = ${frac(3, 16)}.</p>`,
      pouce: () => '<p>Cherche ligne par ligne. Si le premier disque montre 1, que doit montrer le deuxième ?</p>',
      solution: d => `<p>Cases où la turbine démarre : ${I4(d.t)}. P(démarre) = <b>${cases(d.t)}/16</b>.</p>`,
      victoire: 'Gaspard : « Écoute ce ronron ! Ici, tout est réparé. »', apres: 'La turbine tourne rond.'
    },
    /* ================= La vallée : débits et durées ================= */
    {
      id: 'debits', ch: 17, titre: 'Trois torrents', partie: 'Convertir un débit',
      tirage: R => R.un([{ a: 20, b: 30, c: 10 }, { a: 10, b: 30, c: 20 }, { a: 15, b: 10, c: 20 }, { a: 15, b: 20, c: 10 }]),
      consigne: 'Trois torrents font monter la rivière, mais leurs capteurs n’utilisent pas la même unité. Lequel est le plus fort ?',
      rendu(ctx) {
        const { d, zone, ok, non, etat } = ctx, N = ['La Louve', 'Le Grondeur', 'La Vive'], M = [d.a, d.b, d.c], E0 = [`${d.a} m³/s`, `${mil(d.b * 1000)} L/s`, `${mil(d.c * 60)} m³/min`];
        const P = N.map((n, i) => { const v = h('b', { class: 'debit' }, E0[i]); return { v, el: h('div', { class: 'plaque torrent' }, div(svg('0 0 200 90', `<path d="M0 90L50 20 90 60 140 10 200 90Z" fill="#1c3040"/><path d="M140 16q-20 30-10 44t-16 30h40q-6-16 8-30t-2-44z" fill="#6cc5ff" class="coule"/>`, '')), h('h3', {}, n), v) }; }), maj = () => { [0, 1].forEach(i => { if (etat.e > i) P[i + 1].v.textContent = M[i + 1] + ' m³/s'; }); };
        zone.append(h('div', { class: 'boites' }, ...P.map(p => p.el))); maj();
        const conv = (i, q, aide) => (z, suite) => { const c = nb(`Débit : ${N[i]}`, { unite: 'm³/s' }); z.append(question(q), ligne(`${E0[i]} =`, c)); valider(z, [c], [M[i]], 'Convertir', () => { etat.e++; maj(); etat.e--; suite(''); }, () => non(aide)); };
        etapes(ctx, [conv(1, 'Le Grondeur : 1 000 L, c’est 1 m³.', `Combien de paquets de 1 000 L dans ${mil(d.b * 1000)} L ?`), conv(2, 'La Vive : 1 min, c’est 60 s.', `En 60 s, il passe ${mil(d.c * 60)} m³. En 1 s, 60 fois moins.`), (z, suite) => {
          const t = tuiles(N), b = bouton('Surveiller ce torrent', () => { if (t.v == null) return E.dire('Choisis un torrent.'); if (t.v !== M.indexOf(Math.max(...M))) { t.faux(); return non('Ils sont tous en m³/s maintenant : compare les nombres.'); } t.fige(); b.remove(); suite(); ok('C’est lui qu’il faut surveiller !'); }); z.append(question('Quel torrent apporte le plus d’eau ?'), t.el, b);
        }])();
      },
      rappel: `<p>Un débit est un volume d’eau par unité de temps : ${V('D')} = ${frac(V('V'), V('t'))}.</p><p>1 m³ = 1 000 L. Exemple : 50 000 L/s = 50 m³/s. Et 120 m³/min = 2 m³/s, car 120 ÷ 60 = 2.</p>`,
      pouce: d => `<p>${mil(d.b * 1000)} ÷ 1 000, puis ${mil(d.c * 60)} ÷ 60.</p>`,
      solution: d => `<p>La Louve : ${d.a} m³/s. Le Grondeur : <b>${d.b} m³/s</b>. La Vive : <b>${d.c} m³/s</b>. Le plus fort : <b>${['la Louve', 'le Grondeur', 'la Vive'][[d.a, d.b, d.c].indexOf(Math.max(d.a, d.b, d.c))]}</b>.</p>`,
      victoire: 'Honorine : « L’eau va monter. Mettons le village à l’abri : le bus est à droite. »', apres: 'Les torrents sont surveillés.'
    },
    {
      id: 'convois', ch: 17, titre: 'Le village à l’abri', partie: 'Calculer une durée',
      tirage: R => ({ e: R.un([[20, 10], [30, 15]]), b: R.un([[30, 10], [40, 10]]), m: R.un([[5, 1], [6, 1]]) }),
      consigne: 'Le bus et les marcheurs doivent arriver au refuge avant l’eau. La barre montre ce que chacun parcourt en une heure.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, T = ([v, k]) => 60 * k / v, duree = (q, [v, k], img, mot, fin) => (z, suite) => { const f = div(heure(v, k, img), 'figure'), c = nb('Durée', { unite: 'min' }); z.append(question(q), f, ligne('Durée :', c)); valider(z, [c], [T([v, k])], 'Valider', () => { suite(mot); if (fin) ok(fin); }, () => non(`60 min partagées en ${v / k} parts égales : combien de minutes dans une part ?`)); };
        etapes(ctx, [duree(`L’eau avance à ${d.e[0]} km/h. Le village est à ${d.e[1]} km. Quand arrive-t-elle ?`, d.e, 'bouee', `L’eau sera là dans ${T(d.e)} min.`),
          duree(`Le bus roule à ${d.b[0]} km/h. Le refuge est à ${d.b[1]} km.`, d.b, 'car', `L’eau : ${T(d.e)} min. Le bus : ${T(d.b)} min.`),
          duree(`Les marcheurs avancent à ${d.m[0]} km/h. Par le sentier, le refuge est à ${d.m[1]} km.`, d.m, 'marmotte', '', `Le bus mettra ${T(d.b)} min et les marcheurs ${T(d.m)} min : tous arriveront avant l’eau.`)])();
      },
      rappel: `<p>${V('v')} = ${frac(V('d'), V('t'))} et ${V('t')} = ${frac(V('d'), V('v'))}.</p><p>Exemple : 5 km à 20 km/h. En 60 min, on fait 20 km ; 5 km, c’est 4 fois moins, donc 60 ÷ 4 = 15 min.</p>`,
      pouce: () => '<p>Compte les parts de la barre, puis partage 60 min en autant de parts.</p>',
      solution: d => `<p>${[['L’eau', d.e], ['Le bus', d.b], ['Les marcheurs', d.m]].map(([n, [v, k]]) => `${n} : ${k} km à ${v} km/h, 60 ÷ ${v / k} = <b>${60 * k / v} min</b>`).join('<br>')}</p>`,
      victoire: 'Honorine : « Tout le village est à l’abri ! »', apres: 'Tout le monde est au refuge.'
    }
  ];
  function I4(t) { const L = []; for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) if (MEME[t][1](i, j)) L.push(`(${i} ; ${j})`); return L.join(', '); }

  /* ---------- Le déroulement : quatre lieux, une visite chacun, puis la crue ---------- */
  const LIEUX = { crete: ['bouclier', 'clapet'], galerie: ['scanner', 'bouchon'], machines: ['fusibles', 'turbine'], vallee: ['debits', 'convois'] };
  const NOMS = { salle: 'la salle de commande', crete: 'la crête', galerie: 'la galerie', machines: 'la salle des machines', vallee: 'la vallée' }, COURT = { salle: 'Commande', crete: 'Crête', galerie: 'Galerie', machines: 'Machines', vallee: 'Vallée' };
  const PANNE = { crete: ['castor', 'Deux vannes abîmées'], galerie: ['loutre', 'Une conduite bouchée, une fuite'], machines: ['bouquetin', 'La turbine est à l’arrêt'], vallee: ['marmotte', 'Un village à mettre à l’abri'] };
  const ph = E.phase, ici = () => E.etat().lieu, reste = l => (LIEUX[l] || []).filter(i => !FAIT(i)), aFaire = () => Object.keys(LIEUX).filter(l => reste(l).length);
  E.alerte = l => reste(l).length;
  E.pret = () => !!E.etat() && ph() < 4 && !aFaire().length;
  E.cible = () => !E.etat() || ph() === 4 ? null : ici() === 'salle' ? (E.pret() ? 'pupitre' : null) : reste(ici())[0] || null;
  const QUOI = { bouclier: 'Bièvre : « La vanne de crête a perdu ses plaques. Touche-la, sous le portique jaune. »', clapet: 'Bièvre : « À gauche, la tôle de l’évacuateur est déchirée. »', scanner: 'Ondine : « La conduite est bouchée, à gauche. Viens voir ! »', bouchon: 'Ondine : « Il reste la fuite, à droite. »', fusibles: 'Gaspard : « Plus de courant ! Ouvre le coffret à fusibles, derrière moi. »', turbine: 'Gaspard : « Il y a du courant. Démarre la turbine ! »', debits: 'Honorine : « La rivière monte ! Regarde l’échelle de crue, au bord de l’eau. »', convois: 'Honorine : « Le bus est prêt à partir, à droite. »' };
  const conseil = () => ph() === 4 ? 'La crue est passée !' : ici() === 'salle' ? (E.pret() ? 'Bièvre : « Tout est réparé. Au pupitre, la crue arrive ! »' : 'Bièvre : « Choisis un lieu sur les écrans. Peu importe l’ordre ! »') : reste(ici()).length ? QUOI[reste(ici())[0]] : 'Ici, tout est réparé. Choisis un autre lieu, en haut de l’écran.';
  const PAROLE = Object.fromEntries(Object.keys(NOMS).map(l => [l, () => l === 'salle' && E.etat().joue < 5 ? 'Bièvre : « Je suis le chef du barrage. La crue arrive ! Quatre lieux sont en panne : touche un écran pour commencer. »' : conseil()]));
  const va = l => () => { if (l === ici()) return; E.aller(l, true); E.bruitage(['galerie', 'machines'].includes(l) ? 'ascenseur' : 'porte'); E.dire(PAROLE[l]()); };
  const OBJ = id => () => { const avant = LIEUX[ici()].find(i => !FAIT(i)); if (!FAIT(id) && avant !== id) { U.sound('pop'); return E.dire(QUOI[avant]); } E.ouvrir(id); };
  /* Un lieu est fini : on choisit tout de suite le suivant, sans repasser par la salle de commande */
  const choisir = () => { const L = aFaire(), fini = NOMS[ici()]; E.dire(conseil());
    if (!L.length) { E.bruitage('sirene'); return E.fenetre('Le barrage est prêt', 'Les quatre lieux sont réparés', h('div', { class: 'corps' }, question('La crue arrive ! Bièvre t’attend au pupitre des vannes.'), h('div', { class: 'ligne' }, h('button', { class: 'btn brillant', type: 'button', onclick: () => { E.fermer(); va('salle')(); pupitre(); } }, 'Aller au pupitre')))); }
    E.fenetre('Où vas-tu maintenant ?', `C’est réparé : ${fini}`, h('div', { class: 'corps' }, h('div', { class: 'choix-lieu' }, ...L.map(l => h('button', { class: 'brillant', type: 'button', onclick: () => { E.fermer(); va(l)(); } }, h('img', { src: E.IMG[PANNE[l][0]], alt: '' }), h('b', {}, COURT[l]), h('span', {}, PANNE[l][1])))))); };
  ENIGMES.forEach(e => { e.suite = () => { if (!reste(ici()).length) choisir(); else E.dire(conseil()); }; });
  const pupitre = () => { if (ph() === 4) return; if (!E.pret()) { U.sound('pop'); return E.dire('Bièvre : « Pas encore ! Il faut d’abord réparer les quatre lieux. »'); } E.vague(() => { E.marquer('vague'); E.dessiner(); E.noter('vague', 'La crue', '<p>Les trois vagues ont été absorbées avec les quatre vannes : 10, 20, 40 et 80 m³/s.</p>'); E.dire('Écoutez… La pluie s’arrête. Le barrage a tenu toute la nuit !'); E.cine({ id: 'aube' }).then(E.gagner); }); };

  /* ---------- Bandeau : les lieux, avec une coche quand ils sont réparés ---------- */
  let signe = '';
  const bandeau = (el, S) => { const s = [S.lieu, ph(), ...Object.keys(LIEUX).map(l => E.alerte(l))].join(); if (el.firstChild && signe === s) return; signe = s; el.className = 'pieces postes'; const libre = ph() < 4 && S.lieu !== 'salle' && !reste(S.lieu).length;
    el.replaceChildren(...Object.keys(NOMS).map(l => { const fini = LIEUX[l] && !reste(l).length; return h('button', { class: `poste${fini ? ' fini' : ''}${libre && l !== S.lieu && (E.pret() ? l === 'salle' : LIEUX[l] && !fini) ? ' brillant' : ''}`, type: 'button', 'aria-current': String(l === S.lieu), onclick: () => { if (!E.occupe()) va(l)(); } }, COURT[l], fini ? h('i', { class: 'fait', title: 'réparé' }, '✓') : null); })); };

  /* ---------- Musique et curiosités ---------- */
  const MUS = { accordeon: 'Bièvre joue « La Moldau » de Smetana (1874) : toute l’histoire d’une rivière, de sa source à la grande ville.', harmonica: 'Gaspard joue l’« Hymne à la joie » de Beethoven (1824).', eglise: 'Le carillon de l’église sonne la mélodie de Westminster, créée en 1793.' };
  const jouer = id => () => { if (U.muted) return E.dire('Le son est coupé : remets-le avec le bouton du haut-parleur pour écouter.'); const oui = E.musique(id, MORCEAUX[id]); E.dessiner(); E.dire(oui ? MUS[id] + ' Touche encore pour arrêter.' : 'Le silence revient. Enfin, presque : il pleut.'); };
  const FICHES = {
    pascal: ['Blaise Pascal', '1623 – 1662 · mathématicien et physicien français', 'pascal', 'En 1654, il échange des lettres avec Pierre de Fermat sur un jeu de hasard interrompu : comment partager l’argent ? C’est le début du calcul des probabilités. Il étudie aussi la pression des liquides : le vérin de la salle des machines fonctionne grâce à son principe.', 'Probabilités et pression de l’eau'],
    vague: ['La Grande Vague de Kanagawa', 'Katsushika Hokusai, Japon, vers 1831', 'grande', 'Cette estampe a été imprimée à des milliers d’exemplaires. Regarde bien l’écume : chaque griffe ressemble à une petite vague. Et le triangle au fond, c’est le mont Fuji, 3 776 m, réduit par la distance.', 'Une image célèbre et les réductions'],
    gard: ['Le pont du Gard', 'Construit par les Romains au Iᵉʳ siècle · photo d’Édouard Baldus, vers 1861', 'gard', 'Haut de 49 m, il portait l’eau d’une source jusqu’à Nîmes, sur environ 50 km. Le canal ne descend en moyenne que de 25 cm par kilomètre ! Cette pente est un quotient, comme une vitesse : trop faible, l’eau stagne ; trop forte, elle abîme le canal.', 'Un ouvrage et les grandeurs quotients'],
    levier: ['Archimède', 'Vers 287 – 212 avant J.-C. · savant grec', 'levier', '« Donnez-moi un point d’appui, et je soulèverai le monde. » Il a aussi démontré que le volume d’une boule est égal aux deux tiers de celui du cylindre qui l’entoure. Il en était si fier qu’il voulait ce dessin sur sa tombe. (Gravure imaginée bien plus tard.)', 'Volume d’une boule'],
    roue: ['De la roue à la turbine', 'Roue à augets · turbine de Benoît Fourneyron, 1827', 'roue', 'Pendant des siècles, des roues comme celle-ci ont fait tourner les moulins. En 1827, l’ingénieur français Benoît Fourneyron met au point une turbine, plus petite et bien plus rapide. Ses descendantes produisent l’électricité des barrages.', 'Une invention et les débits'],
    avignon: ['Les inondations de 1856', 'Avignon, juin 1856 · photo d’Édouard Baldus', 'avignon', 'Le Rhône a débordé de Lyon jusqu’à la mer. Le gouvernement envoie le photographe Édouard Baldus montrer les dégâts : c’est l’une des premières catastrophes racontées par la photo. Aujourd’hui, on calcule la probabilité d’une crue. Une crue « centennale » a 1 chance sur 100 de se produire chaque année.', 'Une photo et les probabilités'],
    eclair: ['Le paratonnerre', 'Invention de Benjamin Franklin, vers 1752', ['crete', '470 20 260 300'], 'Une tige de métal attire la foudre et la conduit jusqu’au sol. La lumière de l’éclair fait 300 000 km en une seconde, le son seulement 340 m : d’où le retard du tonnerre, et la règle des 3 secondes par kilomètre.', 'Une invention et les vitesses']
  };
  const TF = Object.keys(FICHES).length, nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length;
  const fiche = id => () => { const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.etat().objets.includes('f-' + id)) E.etat().objets.push('f-' + id);
    const vue = typeof im === 'string' ? `<img src="${E.IMG[im]}" alt="${nom}">` : `<svg viewBox="0 0 260 300" role="img" aria-label="Un éclair">${E.defs}<rect width="260" height="300" fill="#0e1f2e"/><path d="M0 300L70 210 130 250 200 180 260 240V300Z" fill="#1c3040"/><path d="M128 300V150" stroke="#c9d6e0" stroke-width="7"/><circle cx="128" cy="146" r="7" fill="#ffc247"/>${E.eclair(150, 10, .5, '')}</svg>`;
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbF()} sur ${TF}.`); };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Identités', 'Identités remarquables', ['bouclier', 'clapet'], [['Résoudre une équation', `<p>Un produit est nul si l’un de ses facteurs est nul. Exemple : ${x}² − 81 = 0 s’écrit (${x} + 9)(${x} − 9) = 0, donc ${x} = −9 ou ${x} = 9.</p>`]]], ['Probabilités', 'Probabilités', ['fusibles', 'turbine'], [['Événement contraire', `<p>P(contraire de A) = 1 − P(A). Exemple : si P(A) = ${frac(3, 16)}, alors P(contraire de A) = ${frac(13, 16)}.</p>`]]], ['Solides', 'Sections, agrandissements et réductions', ['scanner', 'bouchon'], [['Volume d’une boule', `<p>${V('V')} = ${frac(4, 3)} × π × ${V('r')}³</p>`]]], ['Vitesses, débits', 'Grandeurs composées', ['debits', 'convois'], []]];
  const cours = () => { let n = Math.max(0, ['crete', 'machines', 'galerie', 'vallee'].indexOf(ici())); const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), bloc = (t, c) => h('div', { class: 'bloc' }, h('b', {}, t), h('div', { html: c })), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return bloc(e.partie, e.rappel); }), ...COURS[n][3].map(q => bloc(...q))); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', '', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  const dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  let appel = 0; const APPELS = ['« Allô, le barrage ? Ici la météo. Encore de la pluie. Désolé. »', '« Allô ? C’est le barrage d’en haut. On vous envoie un peu d’eau. Bon courage ! »', '« Bonjour, avez-vous pensé à changer de fournisseur d’électricité ? » Bièvre raccroche.'];
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch${num}` });

  E.demarrer({
    id: '3e-p4-v2', titre: 'La Nuit des trois vagues', sur: 'Escape game de maths · 3e, période 4', minutes: 30, depart: 'salle', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Castors', numero: 'Numéro de nuit', partie: 'Nuit', commencer: 'Prendre la garde', reprendre: 'Reprendre la garde', nouvelle: 'Nouvelle nuit', fin: 'terminée', jauge: 'Crue', reserve: 'Temps avant la crue', secours: 'Sacs de sable', apres: 'tenu avec des sacs de sable', carnet: 'Journal', but: 'But', bientot: 'Plus que 5 minutes avant la crue ! Le carnet de cours peut t’aider.', vide: 'La crue est là ! On empile des sacs de sable sur la crête pour gagner du temps. Continue !' },
    histoire: ['Cette nuit, une crue va frapper le barrage de la Louve. En bas, tout un village dort.', 'Répare les quatre lieux du barrage, dans l’ordre que tu veux. Puis prends les commandes et ouvre les vannes pour absorber les trois vagues.'],
    affiche: E.affiche, guide: { nom: 'Bièvre', img: E.IMG.castor }, pieces: [], piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }], fond,
    objectif: () => `${ph() === 4 ? 'La crue est passée !' : E.pret() ? 'Tout est réparé : va au pupitre, dans la salle de commande.' : `À réparer : ${aFaire().map(l => NOMS[l]).join(', ')}. Ensuite, la crue au pupitre.`} Fiches : ${nbF()} sur ${TF}.`,
    lignes: () => [['Fiches trouvées', `${nbF()} sur ${TF}`], ['Vagues absorbées', '3 sur 3']],
    parcours: `<p>Quatre lieux à réparer, dans l’ordre que l’on veut, chacun en une seule visite (deux épreuves à la suite) : la crête (identités remarquables), la galerie (sections et agrandissements), les machines (probabilités), la vallée (débits et durées).</p><p>Ensuite, la crue : au pupitre, les vannes valent 10, 20, 40 et 80 m³/s, et il faut ouvrir celles dont la somme est égale au débit qui entre. 30 = 10 + 20 ; 50 = 10 + 40 ; 60 = 20 + 40 ; 70 = 10 + 20 + 40 ; 90 = 80 + 10 ; 100 = 80 + 20 ; 120 = 80 + 40 ; 150 = les quatre. Un débordement coûte 20 s, sans bloquer la partie.</p>`,
    lieux: Object.fromEntries(Object.keys(NOMS).map(l => [l, { nom: NOMS[l], parole: PAROLE[l], decor: () => { const p = document.querySelector('.hud .pieces'); if (p && E.etat()) bandeau(p, E.etat()); return E.DECORS[l](); } }])),
    zones: {
      crete: { bouclier: OBJ('bouclier'), clapet: OBJ('clapet'), orage: dit('Le tonnerre met 3 s pour parcourir 1 km. Compte les secondes après l’éclair !'), radio: dit('L’antenne relie le barrage au village.'), salle: va('salle'), bievre: dit(conseil), 't-eclair': fiche('eclair'), sirene: () => { E.bruitage('sirene'); E.dire('La sirène du barrage ! On l’entend à 5 km. Ne recommence pas, les marmottes dorment.'); } },
      salle: { pupitre, crete: va('crete'), galerie: va('galerie'), machines: va('machines'), vallee: va('vallee'), bievre: dit(conseil), 't-pascal': fiche('pascal'), 't-vague': fiche('vague'), accordeon: jouer('accordeon'), fusibles: dit('L’armoire électrique. Ici, tout fonctionne.'), affluents: dit('La carte des torrents qui remplissent le lac : la Louve, le Grondeur et la Vive.'), nuits: dit('L’ordinateur annonce trois vagues, chacune plus haute que la précédente.'), baie: dit(() => ph() < 4 ? 'D’ici, on voit le lac monter. Il vaut mieux ne pas trop regarder.' : 'Quel calme !'), telephone: () => { E.bruitage('telephone'); E.dire(APPELS[appel++ % 3]); } },
      galerie: { scanner: OBJ('scanner'), bouchon: OBJ('bouchon'), salle: va('salle'), ondine: dit(conseil), mano: dit('Les manomètres mesurent la pression. Elle augmente de 1 bar tous les 10 m de profondeur.'), 't-gard': fiche('gard'), 't-levier': fiche('levier'), 't-ecluse': dit('40 m sous la surface : l’eau appuie ici avec une force de 40 tonnes sur chaque mètre carré !') },
      machines: { fusibles: OBJ('fusibles'), turbine: OBJ('turbine'), salle: va('salle'), gaspard: dit(conseil), verin: dit('La cuve d’huile du vérin. Elle est pleine, pas besoin d’y toucher.'), harmonica: jouer('harmonica'), 't-roue': fiche('roue') },
      vallee: { debits: OBJ('debits'), convois: OBJ('convois'), salle: va('salle'), honorine: dit(conseil), eglise: jouer('eglise'), 't-avignon': fiche('avignon'), refuge: dit(() => FAIT('convois') ? 'Le refuge est plein de monde, et la soupe est chaude.' : 'Le refuge, bien en hauteur. L’eau ne montera jamais jusque-là.'), talkie: dit('« Ici Honorine ! Tout le monde est arrivé. Il reste même de la soupe. Terminé. »') }
    },
    chapitres: [ch(14, 'Identités remarquables'), ch(15, 'Probabilités'), ch(16, 'Sections, agrandissements et réductions'), ch(17, 'Vitesses et débits')],
    rangs: [
      { si: b => b.reste > 420 && b.err <= 6 && !b.sol, nom: 'Maîtres des eaux', mot: 'pas une goutte n’est passée par-dessus.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Gardiens du barrage', mot: 'le village se réveille au sec.' },
      { si: b => b.reste > 0, nom: 'Veilleurs de nuit', mot: 'les trois vagues sont passées, avec un peu d’aide.' },
      { si: () => true, nom: 'Héros des sacs de sable', mot: 'c’était juste, mais le barrage a tenu.' }
    ]
  });
})(window.MJ);
