/* La Nuit des trois vagues · 3e, période 4 (chapitres 14 à 17).
   Déroulement : tenir un siège. Quatre réparations, puis une vague de crue à absorber en direct au pupitre (vagues.js), et cela trois fois. Chaque vague change
   les lieux et donne de nouvelles pannes ; chaque réparation ouvre une vanne de plus.
   Identités remarquables = ch. 14, probabilités = ch. 15, sections, agrandissements et réductions = ch. 16, vitesses et débits = ch. 17.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, serie } = E, FAIT = E.fait, frac = U.frac, C = E.COUL;
  /* Tous les sons sont faits pour ce jeu (outil sons-barrage.py) */
  E.bruits(Object.fromEntries(['tonnerre', 'courant', 'blindage', 'scanner', 'affluents', 'bouchon', 'radio', 'turbine', 'convois', 'verin', 'clapet', 'nuits', 'sirene', 'vanne', 'ferme', 'palier', 'gagnee', 'deborde', 'aube', 'porte', 'ascenseur', 'telephone', 'alerte'].map(n => [n, `barrage/${n}.mp3`])));
  E.familles({ eau: 'barrage/f-eau.mp3', acier: 'barrage/f-acier.mp3', vigie: 'barrage/f-vigie.mp3', bois: 'barrage/f-bois.mp3' }, () => ({ crete: ['acier', 'vigie'], salle: ['vigie', 'bois'], galerie: ['eau', 'acier'], machines: ['acier', 'bois'], vallee: ['bois', 'eau'] })[E.etat() ? E.etat().lieu : 'crete']);
  const LB = 32 * 60 / 66, LV = 32 * 60 / 132;
  E.fonds({ crete: ['barrage/fond-crete.mp3', LB, 1], salle: ['barrage/fond-salle.mp3', LB, 1], galerie: ['barrage/fond-galerie.mp3', LB, 1], machines: ['barrage/fond-machines.mp3', LB, 1], vallee: ['barrage/fond-vallee.mp3', LB, 1], urgence: ['barrage/fond-urgence.mp3', LB, 1], vague1: ['barrage/fond-vague1.mp3', LV * 2, 1.7], vague2: ['barrage/fond-vague2.mp3', LV * 2, 1.8], vague3: ['barrage/fond-vague3.mp3', LV * 2, 1.9] });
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
  /* Étapes successives : chaque étape s’ajoute sous la précédente et la partie reprend à la bonne étape */
  const etapes = (ctx, L) => { const { etat, zone, garder } = ctx; etat.e = etat.e || 0; const suite = () => { const z = h('div', { class: 'zone etape' }); zone.append(z); L[etat.e](z, t => { z.querySelectorAll('input,button').forEach(b => { b.disabled = true; }); etat.e++; garder(); if (t) ctx.bien(t); if (etat.e < L.length) suite(); }); E.typo(z); if (etat.e) z.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; return suite; };
  const pc = v => s => { const n = E.lire(s); return n != null && (Math.abs(n - v) < 1e-9 || (/%/.test(s) && Math.abs(n - v * 100) < 1e-9)); }; // 3/4 ; 0,75 ; 75 %

  /* ---------- Figures ---------- */
  /* Cube découpé en k × k × k */
  const cube = (k, a = 190) => { const o = [70, 120], p = a * .42, F = (q, c) => `<path d="M${q.map(v => v.map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="${c}" ${tr(k > 5 ? 1.2 : 2.4)}/>`; let g = ''; const u = a / k, v = p / k;
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) g += F([[o[0] + i * u, o[1] + j * u], [o[0] + (i + 1) * u, o[1] + j * u], [o[0] + (i + 1) * u, o[1] + (j + 1) * u], [o[0] + i * u, o[1] + (j + 1) * u]], '#4f93b8') + F([[o[0] + i * u + j * v, o[1] - j * v], [o[0] + (i + 1) * u + j * v, o[1] - j * v], [o[0] + (i + 1) * u + (j + 1) * v, o[1] - (j + 1) * v], [o[0] + i * u + (j + 1) * v, o[1] - (j + 1) * v]], '#8fd0ee') + F([[o[0] + a + i * v, o[1] + j * u - i * v], [o[0] + a + (i + 1) * v, o[1] + j * u - (i + 1) * v], [o[0] + a + (i + 1) * v, o[1] + (j + 1) * u - (i + 1) * v], [o[0] + a + i * v, o[1] + (j + 1) * u - i * v]], '#2a6285'); return g; };
  const fus = (bon, a, b, k = 1) => `<g transform="translate(${a} ${b}) scale(${k})"><rect width="22" height="54" rx="5" fill="${bon ? '#eef6fa' : '#4a3a34'}" ${tr(2)}/><rect width="22" height="12" rx="4" fill="#9fb0bd" ${tr(2)}/><rect y="42" width="22" height="12" rx="4" fill="#9fb0bd" ${tr(2)}/>${bon ? '<path d="M11 12q-5 8 0 15t0 15" fill="none" stroke="#e0872a" stroke-width="2.5"/>' : '<path d="M11 12l-3 8M11 42l4-9" stroke="#111" stroke-width="2.5"/><path d="M5 22l12 11M17 22L5 33" stroke="#ff8674" stroke-width="3"/>'}</g>`;

  const SOLIDES = { boule: ['une boule', s => ['d', Math.sqrt(Math.max(0, 1 - (2 * s - 1) ** 2))], 'un disque qui grandit, puis qui rétrécit'], cone: ['un cône', s => ['d', s], 'un disque de plus en plus grand'], cylindre: ['un cylindre', () => ['d', .8], 'un disque toujours pareil'], pyramide: ['une pyramide', s => ['c', s], 'un carré de plus en plus grand'], pave: ['un pavé droit', () => ['r', .8], 'un rectangle toujours pareil'] };
  const EQ = [
    d => ({ t: `${x}² − ${d.a * d.a} = 0`, f: [`(${x} + ${d.a})(${x} − ${d.a})`, `(${x} − ${d.a})²`, 'impossible à factoriser'], s: [-d.a, d.a], oui: `Une différence de deux carrés : ${d.a}² = ${d.a * d.a}.` }),
    d => ({ t: `${x}² + ${2 * d.b}${x} + ${d.b * d.b} = 0`, f: [`(${x} + ${d.b})²`, `(${x} − ${d.b})²`, `(${x} + ${d.b})(${x} − ${d.b})`], s: [-d.b], oui: 'Le carré d’une somme.' }),
    d => ({ t: `${x}² + ${d.c * d.c} = 0`, f: ['impossible à factoriser', `(${x} + ${d.c})²`, `(${x} + ${d.c})(${x} − ${d.c})`], s: [], oui: 'Une somme de deux carrés ne se factorise pas.' })
  ];
  const MEME = { meme: ['le même canal', (i, j) => i === j], voisins: ['deux canaux voisins (1 et 2, 2 et 3, 3 et 4)', (i, j) => Math.abs(i - j) === 1], un: ['au moins un canal 1', (i, j) => i === 1 || j === 1] };
  const cases = t => { let n = 0; for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) if (MEME[t][1](i, j)) n++; return n; };

  const ENIGMES = [
    /* ================= Avant la première vague ================= */
    {
      id: 'orage', ch: 17, titre: 'L’orage approche', partie: 'Vitesse, distance et durée',
      tirage: R => { const [a, b] = R.un([[3, 2], [3, 1], [2, 1]]), m = R.un(a - b === 2 ? [10, 20] : [10, 15, 20]); return { a, b, m }; },
      consigne: 'On voit l’éclair tout de suite, mais le tonnerre voyage moins vite : il parcourt 1 km en 3 s. Écoute deux fois l’orage pour savoir quand il sera sur nous.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, v = (d.a - d.b) * 60 / d.m, reste = d.m * d.b / (d.a - d.b);
        const ecoute = (D, n, heure) => (z, suite) => {
          const s = D * 3, aff = h('div', { class: 'chrono', 'aria-live': 'polite' }, '0,0 s'), fig = div(svg('0 0 640 210', `<rect width="640" height="210" fill="#0e1f2e"/><path d="M0 210L90 120 190 180 300 90 420 180 540 110 640 170V210Z" fill="#1c3040"/><g class="foudre" opacity="0">${E.eclair(300, 6, .55, '')}</g><path d="M440 210v-40h150v40z" fill="#5b6a73" ${tr()}/>${E.im('castor', 480, 104, 56, 68)}`, 'Un orage au-dessus des montagnes'), 'figure'), c = nb('Distance de l’orage', { unite: 'km' });
          const b = bouton(`Guetter l’éclair de ${heure}`, () => { b.disabled = true; const f = fig.querySelector('.foudre'); f.animate([{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }, { opacity: 0 }], { duration: 620 }); const t0 = performance.now(); let fin = false;
            const t = () => { if (!z.isConnected) return; const k = (performance.now() - t0) / 1000; aff.textContent = fr(Math.min(s, Math.floor(k * 10) / 10)) + (Number.isInteger(Math.min(s, Math.floor(k * 10) / 10)) ? ',0' : '') + ' s'; if (k >= s && !fin) { fin = true; E.bruitage('tonnerre'); aff.textContent = `Tonnerre ! ${s} s`; aff.classList.add('boum'); b.remove(); z.append(ligne(`${s} s à raison de 3 s par km : l’orage est à`, c)); E.typo(z); valider(z, [c], [D], 'Noter la distance', () => suite(n === 1 ? 'Noté. On attend un peu, puis on recommence.' : 'Il se rapproche !'), () => non(`Le son met 3 s pour faire 1 km. Combien de kilomètres en ${s} s ?`)); return; } requestAnimationFrame(t); }; t(); });
          z.append(h('div', { class: 'deux' }, fig, h('div', { class: 'zone' }, aff, b)));
        };
        etapes(ctx, [ecoute(d.a, 1, '22 h 00'), ecoute(d.b, 2, `22 h ${d.m}`), (z, suite) => {
          const c = nb('Vitesse de l’orage', { unite: 'km/h' }), e = nb('Durée avant l’arrivée', { unite: 'min' });
          z.append(h('p', { class: 'etapes' }, `En ${d.m} min, l’orage est passé de ${d.a} km à ${d.b} km.`), ligne(`Il avance de ${d.a - d.b} km en ${d.m} min, donc sa vitesse est`, c), ligne(`Il lui reste ${d.b} km : il sera sur nous dans`, e));
          valider(z, [c, e], [v, reste], 'Prévenir l’équipe', () => { suite(); ok(`L’orage sera là dans ${reste} min. Tout le monde à l’intérieur !`); }, r => non(!r[0] ? `Dans 1 h, il y a ${60 / d.m} fois ${d.m} min : multiplie la distance par ${60 / d.m}.` : `Il fait ${d.a - d.b} km en ${d.m} min. Combien pour ${d.b} km ?`));
        }])();
      },
      rappel: `<p>${V('v')} = ${frac(V('d'), V('t'))} : une vitesse est un quotient. « km/h » veut dire « kilomètres en une heure ».</p><p>Exemple : 2 km en 10 min. Dans 1 h, il y a 6 fois 10 min, donc 6 × 2 = 12 km : la vitesse est 12 km/h.</p>`,
      pouce: d => `<p>Distances : ${d.a * 3} ÷ 3 et ${d.b * 3} ÷ 3. Vitesse : ${60 / d.m} × ${d.a - d.b} km en 1 h.</p>`,
      solution: d => `<p>L’orage est à <b>${d.a} km</b>, puis à <b>${d.b} km</b>. Il avance de ${d.a - d.b} km en ${d.m} min, soit <b>${(d.a - d.b) * 60 / d.m} km/h</b>. Il arrive dans <b>${d.m * d.b / (d.a - d.b)} min</b>.</p>`,
      victoire: 'Le courant vient de sauter ! Entre dans la salle de commande, à droite, et répare l’armoire électrique.', apres: 'L’orage est au-dessus de nous. Plus besoin de compter !'
    },
    {
      id: 'fusibles', ch: 15, titre: 'L’armoire électrique', partie: 'Calculer une probabilité',
      tirage: R => ({ b: R.melange(R.un([[[3, 4], [6, 10], [4, 8]], [[4, 5], [7, 10], [6, 12]], [[3, 4], [7, 10], [6, 12]]])), g: R.ent(1, 999) }),
      consigne: 'Il fait noir : tu vas piocher un fusible sans le voir. Dans chaque boîte, calcule la probabilité d’en tirer un bon. Choisis ensuite la meilleure boîte.',
      rendu({ d, zone, ok, non, info, bien, etat, garder }) {
        const cs = d.b.map((q, i) => nb(`Probabilité pour la boîte ${'ABC'[i]}`, { large: 4 })), val = d.b.map(([b, n]) => b / n), best = val.indexOf(Math.max(...val));
        const B = d.b.map(([b, n], i) => { const o = E.hasard(d.g + i).melange(Array.from({ length: n }, (_, k) => k < b)), col = n > 6 ? Math.ceil(n / 2) : n, W = col * 32 + 24, lig = Math.ceil(n / col); return { o, el: h('div', { class: 'plaque boite' }, h('h3', {}, `Boîte ${'ABC'[i]}`), div(svg(`0 0 ${W} ${lig * 64 + 20}`, `<rect x="2" y="2" width="${W - 4}" height="${lig * 64 + 16}" rx="10" fill="#6a4a2a" ${tr(4)}/>` + o.map((v, k) => fus(v, 17 + k % col * 32, 15 + (k / col | 0) * 64)).join(''), `${b} bons fusibles et ${n - b} grillés`)), h('div', { class: 'ligne' }, h('span', { html: `P(bon) =` }), cs[i].el)) }; });
        const piocher = () => { etat.p = true; garder(); const t = tuiles(['Boîte A', 'Boîte B', 'Boîte C']), res = h('div', { class: 'pioche' }); zone.append(h('p', { class: 'etapes' }, 'Dans quelle boîte as-tu le plus de chances ? Pioche !'), t.el, res);
          const b = bouton('Piocher sans regarder', () => { if (t.v == null) return E.dire('Choisis d’abord une boîte.'); if (t.v !== best) { t.faux(); return non('Compare les probabilités, pas le nombre de bons fusibles : mets-les en pourcentage.'); } const bon = U.pick(B[best].o); res.innerHTML = svg('0 0 60 70', fus(bon, 19, 8), bon ? 'Bon fusible' : 'Fusible grillé'); E.bruitage('vanne'); if (bon) { b.remove(); t.fige(); ok('Un bon fusible ! La lumière revient.'); } else info('Grillé ! Une probabilité élevée n’est pas une certitude. Repose-le et pioche encore.'); }); zone.append(b); E.typo(zone); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
        zone.append(h('div', { class: 'boites' }, ...B.map(q => q.el)));
        if (etat.p) { cs.forEach((c, i) => { c.i.value = `${d.b[i][0]}/${d.b[i][1]}`; c.marque(true); }); return piocher(); }
        zone.append(h('p', { class: 'petit' }, 'Tu peux écrire une fraction (3/4), un décimal ou un pourcentage.')); valider(zone, cs, val.map(pc), 'Comparer les boîtes', () => { bien('Les trois probabilités sont justes.'); piocher(); }, () => non('Nombre de bons fusibles divisé par le nombre total de fusibles.'));
      },
      rappel: `<p>Quand toutes les issues ont la même chance de se produire : P(A) = ${frac('issues favorables', 'issues possibles')}.</p><p>Une probabilité est comprise entre 0 et 1. Exemple : 6 bonnes billes sur 8, P = ${frac(6, 8)} = ${frac(3, 4)} = 0,75 = 75 %.</p>`,
      pouce: d => `<p>${d.b.map(([b, n], i) => `Boîte ${'ABC'[i]} : ${b} bons sur ${n}`).join('<br>')}</p>`,
      solution: d => { const m = Math.max(...d.b.map(([b, n]) => b / n)); return `<p>${d.b.map(([b, n], i) => `Boîte ${'ABC'[i]} : <b>${b}/${n}</b> = ${fr(b / n * 100)} %${b / n === m ? ' (<b>la meilleure</b>)' : ''}`).join('<br>')}</p>`; },
      victoire: 'Les écrans se rallument ! Un point rouge clignote : il y a une panne. Touche un écran pour y aller.', apres: 'Le courant est revenu.'
    },
    {
      id: 'bouclier', ch: 14, titre: 'Le bouclier de la vanne', partie: 'Le carré d’une somme',
      tirage: R => ({ b: R.ent(3, 5) }),
      consigne: d => h('span', { html: `La vanne est un carré de côté ${x} + ${d.b} (en dm). Prends une plaque, puis touche l’endroit où la boulonner.` }),
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx, b = d.b, X = 210, B = 96, o = 54, Q = [[0, 0, X, X, 0], [X, 0, B, X, 1], [0, X, X, B, 1], [X, X, B, B, 2]], NOM = [`${x}²`, `${b}${x}`, `${b * b}`, `${2 * b}`]; etat.q = etat.q || [0, 0, 0, 0];
        etapes(ctx, [(z, suite) => {
          const fig = div('', 'figure carre'), peindre = () => { fig.innerHTML = svg(`0 0 ${o + X + B + 14} ${o + X + B + 14}`, Q.map(([a, c, w, k, t], i) => `<g class="case" data-i="${i}" role="button" tabindex="0" aria-label="Emplacement ${i + 1}">${rc(o + a, o + c, w, k, etat.q[i] ? ['#5f93ac', '#7f99a8', '#c98a2e'][t] : '#12202c', `${tr(4, etat.q[i] ? '#0b1118' : '#6f8ba0')} ${etat.q[i] ? '' : 'stroke-dasharray="10 7"'}`)}${etat.q[i] ? [[10, 10], [w - 10, 10], [10, k - 10], [w - 10, k - 10]].map(p => `<circle cx="${o + a + p[0]}" cy="${o + c + p[1]}" r="4.5" fill="#dfe8ee" ${tr(1.5)}/>`).join('') + (t === 0 ? ital(o + a + w / 2, o + c + k / 2 + 12, 'x²', 42) : t === 1 ? `<text x="${o + a + w / 2}" y="${o + c + k / 2 + 11}" text-anchor="middle" font-size="34" fill="#fff">${b}<tspan style="font-family:'STIX Two Text',Cambria,Georgia,serif;font-style:italic">x</tspan></text>` : tx(o + a + w / 2, o + c + k / 2 + 11, b * b, 34)) : tx(o + a + w / 2, o + c + k / 2 + 12, '?', 34, '#8fa9ba')}</g>`).join('') + ital(o + X / 2, 38, 'x', 36, C.jaune) + tx(o + X + B / 2, 38, b, 32, C.jaune) + ital(28, o + X / 2 + 10, 'x', 36, C.jaune) + tx(28, o + X + B / 2 + 10, b, 32, C.jaune), 'Carré découpé en quatre emplacements'); };
          const p = tuiles(NOM), pose = i => { if (etat.q[i]) return; if (p.v == null) return E.dire('Choisis d’abord une plaque.'); if (p.v !== Q[i][4]) return non('Cette plaque n’a pas la bonne aire. Lis la largeur et la hauteur de l’emplacement, puis multiplie-les.'); etat.q[i] = 1; garder(); E.bruitage('vanne'); peindre(); if (etat.q.every(Boolean)) { p.fige(); suite('Les quatre plaques recouvrent toute la vanne.'); } };
          fig.addEventListener('click', e => { const g = e.target.closest('.case'); if (g) pose(+g.dataset.i); }); fig.addEventListener('keydown', e => { const g = e.target.closest('.case'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pose(+g.dataset.i); } });
          z.append(h('div', { class: 'deux large' }, fig, h('div', { class: 'zone' }, h('p', { class: 'etapes' }, 'Aires des plaques, en dm² :'), p.el))); peindre(); if (etat.q.every(Boolean)) suite();
        }, (z, suite) => {
          const c = [nb('Coefficient de x'), nb('Nombre seul')]; z.append(ligne(`(${x} + ${b})² = ${x}² +`, c[0], `${x} +`, c[1])); valider(z, c, [2 * b, b * b], 'Graver la formule', () => suite('Exact : a² + 2ab + b².'), r => non(!r[0] ? `Combien de plaques ${b}x as-tu posées ? Additionne-les.` : `La petite plaque est un carré de côté ${b}.`));
        }, (z, suite) => {
          const c = nb('Aire totale', { unite: 'dm²', large: 4 }); z.append(ligne(`Pour ${x} = 10 : ${10 + b}² = 100 + ${20 * b} + ${b * b} =`, c)); valider(z, [c], [(10 + b) ** 2], 'Descendre la vanne', () => { suite(); ok('Le bouclier est complet. La vanne de crête est prête !'); }, () => non(`Additionne : 100 + ${20 * b}, puis + ${b * b}.`));
        }])();
      },
      rappel: `<p>(${V('a')} + ${V('b')})² = ${V('a')}² + 2${V('ab')} + ${V('b')}²</p><p>Exemple : (${x} + 6)² = ${x}² + 2 × ${x} × 6 + 6² = ${x}² + 12${x} + 36. N’oublie pas le double produit !</p>`,
      pouce: d => `<p>Chaque emplacement est un rectangle : ${x} × ${x}, ${x} × ${d.b}, ${d.b} × ${x} et ${d.b} × ${d.b}.</p>`,
      solution: d => `<p>Plaques : ${x}² en haut à gauche, <b>${d.b}${x}</b> deux fois, <b>${d.b * d.b}</b> dans le coin. (${x} + ${d.b})² = ${x}² + <b>${2 * d.b}</b>${x} + <b>${d.b * d.b}</b>. ${10 + d.b}² = <b>${(10 + d.b) ** 2}</b>.</p>`,
      victoire: 'La vanne de crête est réparée : 10 m³/s de plus !', apres: 'Le bouclier tient bon. La vanne de crête est prête.'
    },
    {
      id: 'scanner', ch: 16, titre: 'Qui bouche la conduite ?', partie: 'Sections de solides et volume d’une boule',
      tirage: R => { const o = R.melange(['cone', 'cylindre', 'pyramide', 'pave']).slice(0, 2); return { o: [o[0], 'boule', o[1]] }; },
      consigne: 'Trois objets sont coincés dans la vase. Fais glisser le rayon du scanner : l’écran montre la section de l’objet par un plan. Quel est ce solide ?',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, K = Object.keys(SOLIDES);
        const objet = (k, n) => (z, suite) => {
          const vue = div('', 'figure'), g = h('input', { type: 'range', min: 0, max: 100, value: 12, class: 'glisse', 'aria-label': 'Position du rayon' }), t = tuiles(K.map(q => SOLIDES[q][0]));
          const peindre = () => { const s = g.value / 100, [f, r] = SOLIDES[k][1](s), lx = 60 + s * 280, R = r * 72; vue.innerHTML = svg('0 0 640 230', `<rect x="10" y="40" width="380" height="150" rx="16" fill="url(#g-acier)" ${tr(5)}/><rect x="30" y="58" width="340" height="114" rx="10" fill="#1b2a24" ${tr(3)}/><path d="M60 150q20-60 70-56t90-14 80 24 40 46-50 16-130 4-100-20z" fill="#3a4a34"/><path d="M90 130q40-30 80-10t90-16" stroke="#54683f" stroke-width="9" fill="none" stroke-linecap="round"/>${tx(200, 126, '?', 54, '#dfe8d0')}<path d="M${lx} 46V184" stroke="#ff5b4a" stroke-width="5"/><path d="M${lx} 46V184" stroke="#ff5b4a" stroke-width="16" opacity=".3"/><rect x="420" y="16" width="206" height="198" rx="14" fill="#0b1822" ${tr(5, '#8fa0b0')}/>${serie(8, i => `<path d="M428 ${34 + i * 23}H618" stroke="#1f6b57" stroke-width="1"/>`)}${f === 'd' ? `<circle cx="523" cy="115" r="${Math.max(2, R)}" fill="#5fe0a0" opacity=".85"/>` : f === 'c' ? rc(523 - R * .95, 115 - R * .95, Math.max(3, R * 1.9), Math.max(3, R * 1.9), '#5fe0a0', 'opacity=".85"') : rc(523 - 76, 115 - 40, 152, 80, '#5fe0a0', 'opacity=".85"')}`, 'Rayon dans la conduite, et section sur l’écran'); };
          g.addEventListener('input', peindre);
          const b = bouton('C’est ce solide', () => { if (t.v == null) return E.dire('Choisis un solide.'); if (K[t.v] !== k) { t.faux(); return non('Fais glisser le rayon d’un bout à l’autre. La forme change-t-elle de taille ? Est-elle ronde ?'); } t.fige(); b.remove(); suite(`Oui, ${SOLIDES[k][0]} : ${SOLIDES[k][2]}.`); });
          z.append(h('p', { class: 'etapes' }, `Objet ${n} sur 3`), vue, g, t.el, b); peindre();
        };
        etapes(ctx, [...d.o.map((k, i) => objet(k, i + 1)), (z, suite) => {
          const c = [nb('3 au cube'), nb('Coefficient de π')]; z.append(h('p', { class: 'etapes' }, 'La boule est une bouée de rayon 3 dm. Quel volume d’eau va-t-elle libérer ?'), ligne('3³ =', c[0]), ligne(`${V('V')} = ${frac(4, 3)} × π × 3³ =`, c[1], 'π dm³')); valider(z, c, [27, 36], 'Tirer la bouée', () => { suite(); ok('Plop ! La conduite de vidange est libre.'); }, r => non(!r[0] ? '3³ = 3 × 3 × 3.' : 'Prends le tiers de 27, puis multiplie par 4.'));
        }])();
      },
      rappel: `<p>Couper un solide par un plan donne une <b>section</b>.</p><p>Plan parallèle à la base : un disque pour le cylindre et le cône, un carré pour une pyramide à base carrée. Dans un cône ou une pyramide, la section est une <b>réduction</b> de la base. La section d’une boule est toujours un disque.</p><p>Volume d’une boule : ${V('V')} = ${frac(4, 3)} × π × ${V('r')}³.</p>`,
      pouce: () => '<p>Une section ronde : boule, cône ou cylindre. Ensuite, regarde sa taille. Elle ne change pas pour un cylindre, elle augmente pour un cône, elle augmente puis diminue pour une boule.</p>',
      solution: d => `<p>${d.o.map((k, i) => `Objet ${i + 1} : <b>${SOLIDES[k][0]}</b> (${SOLIDES[k][2]})`).join('<br>')}<br>3³ = <b>27</b> et ${frac(4, 3)} × 27 = <b>36</b> : le volume est 36π dm³.</p>`,
      victoire: 'La vidange coule à nouveau : 20 m³/s de plus !', apres: 'La conduite de vidange est libre.'
    },
    /* ================= Avant la deuxième vague ================= */
    {
      id: 'affluents', ch: 17, titre: 'La table des torrents', partie: 'Convertir un débit',
      tirage: R => R.un([{ a: 20, b: 30, c: 10 }, { a: 30, b: 10, c: 20 }, { a: 10, b: 20, c: 30 }, { a: 10, b: 30, c: 20 }, { a: 30, b: 20, c: 10 }]),
      consigne: 'Trois torrents remplissent le lac, et chaque capteur a son unité. Mets tout en m³/s pour prévoir la deuxième vague.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, T = d.a + d.b + d.c;
        etapes(ctx, [(z, suite) => {
          const c = [nb('Torrent B', { unite: 'm³/s' }), nb('Torrent C', { unite: 'm³/s' })], carte = (n, nom, v, e, aide) => h('div', { class: 'plaque torrent' }, div(svg('0 0 200 90', `<path d="M0 90L50 20 90 60 140 10 200 90Z" fill="#1c3040"/><path d="M140 16q-20 30-10 44t-16 30h${18 + n * 6}q-6-16 8-30t-2-44z" fill="#6cc5ff" class="coule"/>`, '')), h('h3', {}, `${'ABC'[n]} · ${nom}`), h('b', { class: 'debit' }, v), e, h('small', {}, aide));
          z.append(h('div', { class: 'boites' }, carte(0, 'la Louve', `${d.a} m³/s`, h('span', { class: 'etapes' }, 'déjà en m³/s'), ''), carte(1, 'le Grondeur', `${mil(d.b * 1000)} L/s`, c[0].el, '1 m³ = 1 000 L'), carte(2, 'la Vive', `${mil(d.c * 60)} m³/min`, c[1].el, '1 min = 60 s')));
          valider(z, c, [d.b, d.c], 'Convertir', () => suite('Les trois capteurs parlent enfin la même langue.'), r => non(!r[0] ? 'Des litres aux mètres cubes : on divise par 1 000.' : `En 1 min, il passe ${d.c * 60} m³. En 1 s, 60 fois moins.`));
        }, (z, suite) => {
          const c = nb('Débit total', { unite: 'm³/s' }); z.append(ligne(`Débit total : ${d.a} + ${d.b} + ${d.c} =`, c)); valider(z, [c], [T], 'Additionner', () => suite(`Il entre ${T} m³ d’eau chaque seconde !`), () => non('Additionne les trois débits en m³/s.'));
        }, (z, suite) => {
          const c = [nb('Durée en secondes', { unite: 's', large: 4 }), nb('Durée en minutes', { unite: 'min' })]; z.append(h('p', { class: 'etapes' }, `Il reste ${mil(T * 600)} m³ de place dans le lac. Combien de temps avant qu’il soit plein ?`), ligne(`${V('t')} = ${frac(V('V'), V('D'))} = ${frac(mil(T * 600), T)} =`, c[0], '=', c[1])); valider(z, c, [600, 10], 'Régler l’alerte', () => { suite(); ok('L’heure de la vague est calculée. On sera prêts !'); }, r => non(!r[0] ? `${T * 6} ÷ ${T} = 6, donc ${mil(T * 600)} ÷ ${T} = …` : 'Divise les secondes par 60.'));
        }])();
      },
      rappel: `<p>Débit : ${V('D')} = ${frac(V('V'), V('t'))}, donc ${V('t')} = ${frac(V('V'), V('D'))}.</p><p>1 m³ = 1 000 L. Exemple : 50 000 L/s = 50 m³/s. Et 120 m³/min = 2 m³/s, car 120 ÷ 60 = 2.</p>`,
      pouce: d => `<p>${mil(d.b * 1000)} ÷ 1 000 et ${mil(d.c * 60)} ÷ 60. Pour la durée, on divise le volume par le débit.</p>`,
      solution: d => `<p>B : <b>${d.b} m³/s</b>. C : <b>${d.c} m³/s</b>. Total : <b>${d.a + d.b + d.c} m³/s</b>. Durée : <b>600 s</b> = <b>10 min</b>.</p>`,
      victoire: 'On sait maintenant ce qui arrive. Occupe-toi des autres pannes.', apres: 'Les torrents sont surveillés.'
    },
    {
      id: 'bouchon', ch: 16, titre: 'Le bouchon géant', partie: 'Agrandissement : longueurs, aires, volumes',
      tirage: R => { const k = R.un([2, 3, 4, 5]), a = R.un([2, 3, 4, 5]), W = R.un([1, 2]), A = R.un([2, 3].filter(n => n !== W * k)); return { k, a, A, W }; },
      consigne: d => `Ondine a un petit bouchon d’essai de ${d.a} cm de large. Le trou mesure ${d.k * d.a} cm. Agrandis le bouchon sans le déformer, puis prépare la bonne quantité de matière.`,
      rendu(ctx) {
        const { d, zone, ok, non, bien, etat, garder } = ctx; etat.k = etat.k || 1;
        const fig = div('', 'figure'), val = h('output', { class: 'val' }), txt = h('p', { class: 'etapes' }); let fige = false;
        const peindre = () => { const k = etat.k; fig.innerHTML = svg('0 30 350 300', cube(k), `Cube de ${k} petits cubes de côté`); val.textContent = '× ' + k; txt.innerHTML = `Largeur : ${d.a} × ${k} = <b>${d.a * k} cm</b><br>Une face : ${k} × ${k} carrés<br>Tout le cube : ${k} × ${k} × ${k} petits cubes`; E.typo(txt); };
        const pas = s => h('button', { class: 'tuile', type: 'button', 'aria-label': s < 0 ? 'Diminuer' : 'Augmenter', onclick: () => { if (fige) return; etat.k = Math.max(1, Math.min(6, etat.k + s)); U.sound('pop'); garder(); peindre(); } }, s < 0 ? '−' : '+');
        zone.append(h('div', { class: 'deux' }, fig, h('div', { class: 'zone' }, h('p', {}, 'Coefficient d’agrandissement'), h('div', { class: 'pas' }, pas(-1), val, pas(1)), txt))); peindre();
        etapes(ctx, [(z, suite) => { const b = bouton('Le bouchon a la bonne largeur', () => { if (etat.k !== d.k) return non(`Le trou mesure ${d.k * d.a} cm. Par combien faut-il multiplier ${d.a} ?`); fige = true; b.remove(); suite(`Coefficient ${d.k}. Regarde bien le cube : il t’aide pour la suite.`); }); z.append(b); }, (z, suite) => {
          fige = true; const c = [nb('Aire du joint', { unite: 'dm²' }), nb('Volume de caoutchouc', { unite: 'dm³', large: 4 })];
          z.append(h('div', { class: 'defile' }, h('table', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Petit bouchon'), h('th', {}, 'Grand bouchon')), h('tr', {}, h('th', {}, 'Surface à coller'), h('td', {}, `${d.A} dm²`), h('td', {}, c[0].el)), h('tr', {}, h('th', {}, 'Caoutchouc'), h('td', {}, `${d.W} dm³`), h('td', {}, c[1].el)))));
          valider(z, c, [d.A * d.k ** 2, d.W * d.k ** 3], 'Mouler le bouchon', () => { suite(); ok('Le bouchon entre pile dans le trou. Plus une goutte !'); }, r => non(!r[0] ? `Une face du grand cube contient ${d.k} × ${d.k} carrés : l’aire est multipliée par ${d.k}².` : `Le grand cube contient ${d.k} × ${d.k} × ${d.k} petits cubes : le volume est multiplié par ${d.k}³.`));
        }])();
      },
      rappel: `<p>Dans un agrandissement ou une réduction de rapport ${V('k')} :</p><p>les longueurs sont multipliées par ${V('k')}, les aires par ${V('k')}², les volumes par ${V('k')}³.</p><p>Exemple avec ${V('k')} = 10 : les aires sont × 100 et les volumes × 1 000.</p>`,
      pouce: d => `<p>${V('k')} = ${d.k * d.a} ÷ ${d.a}. Ensuite, compte les carrés d’une face du grand cube, puis tous les petits cubes.</p>`,
      solution: d => `<p>${V('k')} = <b>${d.k}</b>. Surface : ${d.A} × ${d.k ** 2} = <b>${d.A * d.k ** 2} dm²</b>. Caoutchouc : ${d.W} × ${d.k ** 3} = <b>${d.W * d.k ** 3} dm³</b>.</p>`,
      victoire: 'La galerie ne fuit plus. Ondine t’applaudit !', apres: 'Le bouchon tient.'
    },
    {
      id: 'radio', ch: 15, titre: 'La radio brouillée', partie: 'Expérience à deux épreuves',
      tirage: R => ({ t: R.un(['meme', 'voisins', 'un']) }),
      consigne: d => `La foudre a déréglé les deux radios : chacune choisit un canal au hasard, de 1 à 4. Le message est brouillé avec ${MEME[d.t][0]}. Touche toutes les cases brouillées.`,
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx, n = cases(d.t), I = [1, 2, 3, 4]; etat.c = etat.c || {};
        etapes(ctx, [(z, suite) => {
          const B = I.map(i => I.map(j => { const k = i + '' + j, b = h('button', { class: 'case-radio', type: 'button', 'aria-pressed': String(!!etat.c[k]), 'aria-label': `Barrage canal ${i}, village canal ${j}`, onclick: () => { etat.c[k] = !etat.c[k]; b.classList.remove('faux'); b.setAttribute('aria-pressed', String(etat.c[k])); U.sound('pop'); garder(); } }, `${i} ; ${j}`); return b; }));
          z.append(h('div', { class: 'defile' }, h('table', { class: 'double' }, h('tr', {}, h('th', {}, 'Barrage \\ Village'), ...I.map(j => h('th', {}, 'canal ' + j))), ...I.map((i, a) => h('tr', {}, h('th', {}, 'canal ' + i), ...B[a].map(b => h('td', {}, b)))))));
          const go = bouton('Vérifier le tableau', () => { let trop = 0, manque = 0; I.forEach((i, a) => I.forEach((j, c) => { const v = MEME[d.t][1](i, j), m = !!etat.c[i + '' + j]; if (m && !v) { trop++; B[a][c].classList.add('faux'); } if (v && !m) manque++; })); if (!trop && !manque) { go.remove(); return suite(`${n} cases brouillées sur 16.`); } non(trop ? 'Les cases rouges ne sont pas brouillées.' : `Il manque encore ${manque} case${s_(manque)}.`); }); z.append(go);
        }, (z, suite) => {
          const c = [nb('Probabilité d’être brouillé', { large: 4 }), nb('Probabilité d’être clair', { large: 4 })]; z.append(ligne('P(brouillé) =', c[0]), ligne('P(clair) = 1 − P(brouillé) =', c[1]));
          valider(z, c, [pc(n / 16), pc(1 - n / 16)], 'Envoyer le message', () => { suite(); let k = 0, i, j; do { k++; i = U.rand(1, 4); j = U.rand(1, 4); } while (MEME[d.t][1](i, j)); ok(k === 1 ? `Canaux ${i} et ${j} : message reçu du premier coup !` : `Message reçu au bout de ${k} essais, avec les canaux ${i} et ${j} !`); }, r => non(!r[0] ? `Il y a 16 cases, toutes aussi probables, et ${n} sont brouillées.` : 'L’événement contraire : 1 moins la probabilité précédente, ou compte les cases claires.'));
        }])();
      },
      rappel: `<p>Pour deux épreuves, on range toutes les issues dans un <b>tableau à double entrée</b>, puis on compte les cases favorables.</p><p>P(événement contraire) = 1 − P(événement). Exemple : si P(A) = ${frac(3, 16)}, alors P(contraire de A) = ${frac(13, 16)}.</p>`,
      pouce: d => `<p>Il y a 4 × 4 = 16 cases. Cherche ligne par ligne : avec le canal 1 au barrage, quels canaux du village brouillent le message ?</p>`,
      solution: d => { const n = cases(d.t); return `<p>Cases brouillées : ${I4(d.t)}. P(brouillé) = <b>${n}/16</b> et P(clair) = <b>${16 - n}/16</b>.</p>`; },
      victoire: 'Honorine, la maire, a reçu l’alerte. Elle prépare le village.', apres: 'La liaison avec le village est bonne.'
    },
    {
      id: 'resonance', ch: 14, titre: 'Les vitesses interdites', partie: 'Factoriser pour résoudre une équation',
      tirage: R => { const [a, b, c] = R.melange([2, 3, 4, 5, 6, 7]); return { a, b, c }; },
      consigne: 'À certaines vitesses, la turbine se met à trembler : ce sont les solutions de trois équations. Factorise, puis pose une butée rouge sur chaque solution.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx;
        etapes(ctx, EQ.map((q, n) => (z, suite) => {
          const e = q(d), ordre = E.hasard(d.a * 7 + n).melange([0, 1, 2]), t = tuiles(ordre.map(i => e.f[i])), titre = h('p', { class: 'equation', html: `<small>Équation ${n + 1} sur 3</small><span>${e.t}</span>` }); z.append(titre, t.el);
          const axe = () => { const P = new Set(), b = Array.from({ length: 17 }, (_, i) => i - 8).map(v => h('button', { class: 'butee' + (v ? '' : ' zero'), type: 'button', 'aria-pressed': 'false', 'aria-label': `Butée sur ${v}`, onclick: () => { P.has(v) ? P.delete(v) : P.add(v); rien.setAttribute('aria-pressed', 'false'); b.forEach((y, i) => y.setAttribute('aria-pressed', String(P.has(i - 8)))); U.sound('pop'); } }, String(v).replace('-', '−')));
            const rien = h('button', { class: 'tuile', type: 'button', 'aria-pressed': 'false', onclick: () => { P.clear(); b.forEach(y => y.setAttribute('aria-pressed', 'false')); rien.setAttribute('aria-pressed', 'true'); U.sound('pop'); } }, 'Aucune solution');
            const go2 = bouton('Bloquer ces vitesses', () => { const r = rien.getAttribute('aria-pressed') === 'true'; if (!P.size && !r) return E.dire('Pose une butée, ou choisis « Aucune solution ».'); if (P.size === e.s.length && e.s.every(v => P.has(v))) { go2.remove(); return n < 2 ? suite(e.s.length > 1 ? 'Deux solutions, deux butées.' : 'Une seule solution : les deux facteurs sont égaux.') : (suite(), ok('Un carré n’est jamais négatif : aucune vitesse à bloquer. La turbine ronronne !')); } non(!e.s.length ? 'Un carré est toujours positif. Un carré plus un nombre positif peut-il valoir 0 ?' : e.s.some(v => P.has(v)) && P.size < e.s.length ? 'Il manque une solution : pense aux deux facteurs.' : 'Un produit est nul quand l’un de ses facteurs est nul. Attention au signe !'); });
            z.append(h('div', { class: 'defile' }, h('div', { class: 'axe-butees' }, ...b)), rien, go2); E.typo(z); go2.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
          const go = bouton('Factoriser', () => { if (t.v == null) return E.dire('Choisis une écriture.'); if (ordre[t.v] !== 0) { t.faux(); return non('Développe ta réponse dans ta tête : retrouves-tu l’équation ?'); } t.fige(); go.remove(); ctx.info(e.oui); axe(); }); z.append(go);
        }))();
      },
      rappel: `<p>${V('a')}² − ${V('b')}² = (${V('a')} + ${V('b')})(${V('a')} − ${V('b')})</p><p>Un produit est nul si l’un de ses facteurs est nul. Exemple : ${x}² − 81 = 0 s’écrit (${x} + 9)(${x} − 9) = 0, donc ${x} = −9 ou ${x} = 9.</p><p>${x}² = ${V('k')} n’a aucune solution si ${V('k')} est négatif, car un carré est toujours positif.</p>`,
      pouce: d => `<p>Équation 1 : ${d.a * d.a} = ${d.a}². Équation 2 : ${2 * d.b}${x} = 2 × ${x} × ${d.b} et ${d.b * d.b} = ${d.b}². Équation 3 : essaie de trouver un carré égal à −${d.c * d.c}.</p>`,
      solution: d => `<p>1. (${x} + ${d.a})(${x} − ${d.a}) = 0 : <b>−${d.a} et ${d.a}</b>.<br>2. (${x} + ${d.b})² = 0 : <b>−${d.b}</b>.<br>3. ${x}² = −${d.c * d.c} : <b>aucune solution</b>.</p>`,
      victoire: 'La turbine tourne sans trembler : 40 m³/s de plus, et du courant pour toute la vallée !', apres: 'Le groupe 1 tourne rond.'
    },
    /* ================= Avant la grande vague ================= */
    {
      id: 'convois', ch: 17, titre: 'Le village à l’abri', partie: 'Calculer une durée',
      tirage: R => R.un([{ m: 5, k: 18, D: 9, T: 30, c: [[30, 10, 20], [12, 5, 25], [4, 1, 15]] }, { m: 10, k: 36, D: 18, T: 30, c: [[40, 10, 15], [20, 6, 18], [5, 2, 24]] }, { m: 5, k: 18, D: 9, T: 30, c: [[40, 10, 15], [20, 6, 18], [5, 2, 24]] }, { m: 10, k: 36, D: 18, T: 30, c: [[30, 10, 20], [12, 5, 25], [4, 1, 15]] }]),
      consigne: d => `Pour absorber la grande vague, il faudra lâcher beaucoup d’eau. Elle descendra la vallée à ${d.m} m/s. Le village aura-t-il le temps de partir ?`,
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, N = [['Le bus de l’école', 'car'], ['Le tracteur', 'tracteur'], ['Les marcheurs', 'marmotte']];
        etapes(ctx, [(z, suite) => {
          const c = [nb('Vitesse en km/h', { unite: 'km/h' }), nb('Durée de la vague', { unite: 'min' })]; z.append(h('p', { class: 'etapes' }, `1 h = 3 600 s. En 1 h, l’eau parcourt ${mil(d.m * 3600)} m.`), ligne(`Vitesse de l’eau : ${d.m} m/s =`, c[0]), ligne(`Le village est à ${d.D} km : l’eau y sera en`, c[1]));
          valider(z, c, [d.k, d.T], 'Calculer le délai', () => suite(`L’eau mettra ${d.T} min. Chaque convoi doit faire mieux.`), r => non(!r[0] ? `Convertis ${mil(d.m * 3600)} m en kilomètres.` : `L’eau fait ${d.k} km en 1 h. ${d.D} km, c’est la moitié.`));
        }, (z, suite) => {
          const c = N.map(([n]) => nb('Durée : ' + n, { unite: 'min' })); z.append(h('div', { class: 'boites' }, ...N.map(([n, i], k) => h('div', { class: 'plaque convoi' }, h('img', { src: E.IMG[i], alt: '' }), h('h3', {}, n), h('span', {}, `${d.c[k][1]} km à ${d.c[k][0]} km/h`), c[k].el))));
          valider(z, c, d.c.map(q => q[2]), 'Vérifier les durées', () => suite('Tous les convois arriveront avant l’eau.'), r => { const k = r.findIndex(v => !v); non(`${N[k][0]} : ${d.c[k][0]} km en 60 min. Combien de minutes pour ${d.c[k][1]} km ?`); });
        }, (z, suite) => {
          const t = tuiles(N.map(q => q[0])), lent = d.c.map(q => q[2]).indexOf(Math.max(...d.c.map(q => q[2]))), b = bouton('Donner le départ', () => { if (t.v == null) return E.dire('Choisis un convoi.'); if (t.v !== lent) { t.faux(); return non('Compare les durées, pas les vitesses : lequel mettra le plus de temps ?'); } t.fige(); b.remove(); suite(); ok('En route ! Tout le monde sera au refuge à temps.'); }); z.append(h('p', { class: 'etapes' }, 'La route est étroite : le convoi le plus long à arriver part en premier. Lequel ?'), t.el, b);
        }])();
      },
      rappel: `<p>${V('t')} = ${frac(V('d'), V('v'))}. Exemple : 5 km à 20 km/h. En 60 min, on fait 20 km ; 5 km, c’est 4 fois moins, donc 60 ÷ 4 = 15 min.</p><p>1 m/s = 3,6 km/h, car en 1 h (3 600 s) on parcourt 3 600 m = 3,6 km.</p>`,
      pouce: d => `<p>${mil(d.m * 3600)} m = ${d.k} km. ${d.c.map(([v, k], i) => `Convoi ${i + 1} : ${v} km en 60 min, donc 1 km en ${60 / v} min`.replace('.', ',')).join('. ')}.</p>`,
      solution: d => `<p>${d.m} m/s = <b>${d.k} km/h</b>, et l’eau arrive en <b>${d.T} min</b>.<br>Bus : <b>${d.c[0][2]} min</b>. Tracteur : <b>${d.c[1][2]} min</b>. Marcheurs : <b>${d.c[2][2]} min</b>.<br>Part en premier : <b>${['le bus', 'le tracteur', 'les marcheurs'][d.c.map(q => q[2]).indexOf(Math.max(...d.c.map(q => q[2])))]}</b>.</p>`,
      victoire: 'Le village est vide. On peut ouvrir en grand sans danger pour personne.', apres: 'Tout le monde est au refuge.'
    },
    {
      id: 'verin', ch: 16, titre: 'La cuve conique', partie: 'Réduction d’un cône',
      tirage: R => { const H = R.un([12, 16, 20]), v = R.un([10, 20, 50, 100]); return { H, v, R: H / 2 }; },
      consigne: d => `Pour soulever le clapet, le vérin demande exactement ${d.v} L d’huile. La cuve est un cône de ${d.H} dm de haut, qui contient ${d.v * 8} L quand elle est pleine. Jusqu’à quelle hauteur la remplir ?`,
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx; etat.h = etat.h == null ? d.H - 2 : etat.h; const Y = 280, k = v => v / d.H;
        etapes(ctx, [(z, suite) => {
          const fig = div('', 'figure'), g = h('input', { type: 'range', min: 1, max: d.H, step: 1, value: etat.h, class: 'glisse', 'aria-label': 'Hauteur d’huile en dm' }), txt = h('p', { class: 'etapes' });
          const peindre = (plein = 0) => { const H = etat.h, q = k(H), y = 30 + Y * (1 - q); fig.innerHTML = svg('0 0 520 340', `<path d="M110 30H350L230 310Z" fill="#12202c" ${tr(6, '#8fa0b0')}/><path d="M${230 - 120 * q} ${y}H${230 + 120 * q}L230 310Z" fill="${plein ? '#ffcf5c' : '#8a6a20'}" opacity="${plein ? 1 : .75}"/><ellipse cx="230" cy="${y}" rx="${120 * q}" ry="${14 * q}" fill="#ffe08a" ${tr(2)}/><ellipse cx="230" cy="30" rx="120" ry="14" fill="none" ${tr(5, '#8fa0b0')}/><path d="M396 30V310M386 30h20M386 310h20" stroke="#cfe0ea" stroke-width="3"/>${tx(412, 176, d.H + ' dm', 25, '#cfe0ea', 'start')}<path d="M70 ${y}V310M60 ${y}h20M60 310h20" stroke="${C.jaune}" stroke-width="3"/>${tx(56, (y + 310) / 2 + 8, H + ' dm', 25, C.jaune, 'end')}`, `Cône rempli jusqu’à ${H} dm sur ${d.H}`); txt.innerHTML = `L’huile forme un petit cône : une réduction de rapport ${frac(H, d.H)}`; E.typo(txt); };
          g.addEventListener('input', () => { etat.h = +g.value; garder(); peindre(); });
          const b = bouton('Verser l’huile', () => { const r = k(etat.h), L = Math.round(d.v * 8 * r ** 3 * 10) / 10; E.bruitage('verin'); peindre(1); if (etat.h === d.H / 2) { b.remove(); g.disabled = true; return suite(`Exactement ${d.v} L ! La moitié de la hauteur, mais seulement un huitième du volume.`); } non(`Il y a ${fr(L)} L : ${L > d.v ? 'trop' : 'pas assez'}. Il faut un huitième de la cuve. Quelle fraction donne 1/8 dans k × k × k ?`); });
          z.append(h('div', { class: 'deux' }, fig, h('div', { class: 'zone' }, h('p', {}, 'Règle la hauteur d’huile'), g, txt, b))); peindre();
        }, (z, suite) => {
          const c = [nb('Rayon de la surface', { unite: 'dm' }), nb('Huile à ajouter', { unite: 'L', large: 4 })]; z.append(ligne(`La cuve a un rayon de ${d.R} dm en haut. Rayon de la surface d’huile :`, c[0]), ligne('Pour remplir toute la cuve, il faudrait encore', c[1]));
          valider(z, c, [d.R / 2, d.v * 7], 'Mettre sous pression', () => { suite(); ok('Le vérin pousse de toutes ses forces !'); }, r => non(!r[0] ? 'Les longueurs sont multipliées par 1/2.' : `La cuve pleine contient ${d.v * 8} L, et il y a déjà ${d.v} L.`));
        }])();
      },
      rappel: `<p>Une section parallèle à la base d’un cône donne un petit cône, qui est une <b>réduction</b> du grand. Son rapport est ${V('k')} = ${frac('petite hauteur', 'grande hauteur')}.</p><p>Les volumes sont multipliés par ${V('k')}³. Exemple : ${V('k')} = ${frac(1, 3)}, alors le volume est multiplié par ${frac(1, 3)} × ${frac(1, 3)} × ${frac(1, 3)} = ${frac(1, 27)}.</p>`,
      pouce: d => `<p>${d.v} sur ${d.v * 8}, c’est ${frac(1, 8)} de la cuve. Et ${frac(1, 2)} × ${frac(1, 2)} × ${frac(1, 2)} = ${frac(1, 8)}.</p>`,
      solution: d => `<p>${V('k')}³ = ${frac(1, 8)}, donc ${V('k')} = ${frac(1, 2)} : hauteur <b>${d.H / 2} dm</b>. Rayon : <b>${fr(d.R / 2)} dm</b>. À ajouter : ${d.v * 8} − ${d.v} = <b>${d.v * 7} L</b>.</p>`,
      victoire: 'Le vérin est sous pression. Le clapet pourra se lever, là-haut, sur la crête.', apres: 'Le vérin est prêt.'
    },
    {
      id: 'clapet', ch: 14, titre: 'La tôle déchirée', partie: 'Différence de deux carrés',
      tirage: R => { const b = R.ent(1, 4), [B, n] = R.un([[50, 2500], [20, 400], [30, 900], [100, 10000]]); return { b, B, n }; },
      consigne: d => h('span', { html: `La crue a arraché un carré de côté ${d.b} dans la plaque carrée de côté ${x}. Il reste ${x}² − ${d.b * d.b}. Transforme-la en un rectangle bien solide.` }),
      rendu(ctx) {
        const { d, zone, ok, non, etat } = ctx, X = 210, B = 70;
        etapes(ctx, [(z, suite) => {
          const fig = div('', 'figure'), g = h('input', { type: 'range', min: 0, max: 100, value: 0, class: 'glisse', 'aria-label': 'Déplacer le morceau découpé' }); let passe = false;
          const c = [`${x}`, `${x} + ${d.b}`, `${x} − ${d.b}`], t1 = tuiles([c[1], c[0], `${x} + ${2 * d.b}`]), t2 = tuiles([c[0], c[2], `${d.b}`]), bas = h('div', { class: 'zone' });
          const peindre = () => { const t = g.value / 100, o = [70, 44], x0 = o[0] + (X - B) / 2, y0 = o[1] + B / 2, x1 = o[0] + X + B / 2, y1 = o[1] + B + (X - B) / 2, cx = x0 + (x1 - x0) * t, cy = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 46; const S = (a, b, w, k) => rc(a, b, w, k, '#5f7f92', tr(4)) + `<path d="M${a + 8} ${b + 16}h${w - 16}M${a + 8} ${b + k - 16}h${w - 16}" stroke="#a7c0cf" stroke-width="2" opacity=".5"/>`;
            fig.innerHTML = svg('0 0 420 300', rc(o[0], o[1], X, X, 'none', `${tr(2, '#6f8ba0')} stroke-dasharray="8 6" opacity="${1 - t}"`) + S(o[0], o[1] + B, X, X - B) + `<g transform="translate(${cx} ${cy}) rotate(${90 * t})">${rc(-(X - B) / 2, -B / 2, X - B, B, '#c98a2e', tr(4))}</g>` + (t < .05 ? `<path d="M${o[0]} ${o[1] + B}h${X}" stroke="#ff6b57" stroke-width="4" stroke-dasharray="10 7"/>` + ital(o[0] - 22, o[1] + X / 2 + 10, 'x', 36, C.jaune) + ital(o[0] + X / 2, o[1] + X + 36, 'x', 36, C.jaune) + tx(o[0] + X - B / 2, o[1] + B / 2 + 10, d.b + ' × ' + d.b, 20, '#8fa9ba') : t > .97 ? tx(o[0] + (X + B) / 2, o[1] + X + 36, 'longueur ?', 25, C.jaune) + tx(o[0] + X / 2, o[1] + B - 12, 'largeur ?', 25, C.jaune) + `<path d="M${o[0] + X} ${o[1] + B}v${X - B}" stroke="#0b1118" stroke-width="3"/>` : ''), 'Plaque découpée puis recollée en rectangle'); if (t > .97 && !passe) { passe = true; U.sound('pop'); z.append(bas); bas.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
          g.addEventListener('input', peindre); bas.append(h('p', { class: 'etapes' }, 'Quelles sont les dimensions du rectangle ?'), h('div', { class: 'ligne' }, 'Longueur :', t1.el), h('div', { class: 'ligne' }, 'Largeur :', t2.el));
          const b = bouton('Souder le rectangle', () => { if (t1.v == null || t2.v == null) return E.dire('Choisis la longueur et la largeur.'); const r = [t1.v === 0, t2.v === 1]; if (r.every(Boolean)) { t1.fige(); t2.fige(); b.remove(); g.disabled = true; return suite(`x² − ${d.b * d.b} = (x + ${d.b})(x − ${d.b}).`); } if (!r[0]) t1.faux(); if (!r[1]) t2.faux(); non(!r[0] ? `En longueur, on a collé un morceau de largeur ${d.b} au bout de x.` : `En largeur, on a coupé une bande de ${d.b}.`); }); bas.append(b);
          z.append(h('p', { class: 'etapes' }, 'Fais glisser le curseur : on coupe la bande du haut, puis on la recolle sur le côté.'), fig, g); peindre();
        }, (z, suite) => {
          const c = nb('Aire du rectangle', { unite: 'dm²', large: 5 }); z.append(h('p', { class: 'etapes', html: `Pour ${x} = ${d.B} : au lieu de poser ${d.B + d.b} × ${d.B - d.b}, utilise les carrés !` }), ligne(`${d.B + d.b} × ${d.B - d.b} = ${d.B}² − ${d.b}² = ${mil(d.n)} − ${d.b * d.b} =`, c));
          valider(z, [c], [d.n - d.b * d.b], 'Poser la plaque', () => { suite(); ok('Le clapet est comme neuf. Et tout ça de tête !'); }, () => non(`Retire ${d.b * d.b} de ${mil(d.n)}.`));
        }])();
      },
      rappel: `<p>${V('a')}² − ${V('b')}² = (${V('a')} + ${V('b')})(${V('a')} − ${V('b')})</p><p>Exemple : ${x}² − 36 = (${x} + 6)(${x} − 6).</p><p>De tête : 102 × 98 = (100 + 2)(100 − 2) = 100² − 2² = 10 000 − 4 = 9 996.</p>`,
      pouce: d => `<p>Le morceau recollé a pour largeur ${d.b}. La longueur est donc ${x} + ${d.b}, et il ne reste que ${x} − ${d.b} en largeur.</p>`,
      solution: d => `<p>Longueur <b>${x} + ${d.b}</b>, largeur <b>${x} − ${d.b}</b>. ${d.B + d.b} × ${d.B - d.b} = ${mil(d.n)} − ${d.b * d.b} = <b>${mil(d.n - d.b * d.b)}</b>.</p>`,
      victoire: 'Le clapet de l’évacuateur est réparé.', apres: 'Le clapet est solide.'
    },
    {
      id: 'nuits', ch: 15, titre: 'Les vingt nuits simulées', partie: 'Fréquences, somme de probabilités et risque',
      tirage: R => { const L = R.un([[[2, 1], [1, 1], [3, 2]], [[1, 2], [0, 1], [2, 2]], [[3, 1], [1, 2], [0, 2]], [[1, 1], [2, 2], [0, 1]]]); return { p: R.melange(L), g: R.ent(1, 999) }; },
      consigne: 'L’ordinateur a simulé 20 nuits pour chacun de nos trois plans. D : le barrage déborde. V : le village est inondé. Quel plan est le plus sûr ?',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, bon = d.p.map(([a, b]) => (20 - a - b) / 20), best = bon.indexOf(Math.max(...bon));
        etapes(ctx, [(z, suite) => {
          const c = d.p.map((_, i) => nb(`Probabilité que tout aille bien, plan ${i + 1}`, { large: 4 }));
          z.append(h('div', { class: 'boites' }, ...d.p.map(([a, b], i) => { const o = E.hasard(d.g + i * 7).melange(Array.from({ length: 20 }, (_, k) => k < a ? 'D' : k < a + b ? 'V' : '')); return h('div', { class: 'plaque' }, h('h3', {}, `Plan ${i + 1}`), h('div', { class: 'nuits', role: 'img', 'aria-label': `${a} nuits D, ${b} nuits V, ${20 - a - b} nuits calmes` }, ...o.map(v => h('i', { class: v ? 'n' + v : '' }, v || '·'))), h('div', { class: 'ligne' }, h('span', {}, 'P(calme) ='), c[i].el)); })), h('p', { class: 'petit' }, '20 nuits = 100 %, donc une nuit = 5 %. Fraction, décimal ou pourcentage : tout est accepté.'));
          valider(z, c, bon.map(pc), 'Comparer les plans', () => suite('Les trois risques sont calculés.'), () => non('D et V n’arrivent jamais ensemble : additionne leurs probabilités, puis retire le total de 1. Ou compte les nuits calmes.'));
        }, (z, suite) => {
          const t = tuiles(['Plan 1', 'Plan 2', 'Plan 3']), c = nb('Probabilité d’un problème', { large: 4 }), b = bouton('Adopter ce plan', () => { if (t.v == null) return E.dire('Choisis un plan.'); if (t.v !== best) { t.faux(); return non('Prends le plan où P(calme) est la plus grande.'); } const r = verifier([c], [pc(1 - bon[best])]); if (!r) return; if (!r[0]) return non('C’est l’événement contraire de « calme » : 1 moins P(calme).'); t.fige(); b.remove(); suite(); ok('Plan adopté ! Le risque n’est jamais nul, mais c’est le plus petit possible.'); });
          z.append(h('p', { class: 'etapes' }, 'Choisis le plan le plus sûr, puis calcule le risque qui reste.'), t.el, ligne('P(problème) = 1 − P(calme) =', c), b); E.entree(z, () => b.click());
        }])();
      },
      rappel: `<p>Quand on répète l’expérience un grand nombre de fois, la <b>fréquence</b> se rapproche de la probabilité : on peut l’estimer par une simulation.</p><p>Si deux événements sont <b>incompatibles</b>, leurs probabilités s’additionnent. La somme des probabilités de toutes les issues vaut 1.</p><p>Exemple : ${frac(3, 20)} = ${frac(15, 100)} = 15 %.</p>`,
      pouce: d => `<p>${d.p.map(([a, b], i) => `Plan ${i + 1} : ${a} D + ${b} V = ${a + b} nuits à problème sur 20`).join('<br>')}</p>`,
      solution: d => { const b = d.p.map(([a, c]) => 20 - a - c), m = b.indexOf(Math.max(...b)); return `<p>${b.map((n, i) => `Plan ${i + 1} : <b>${n}/20</b> = ${n * 5} %`).join('<br>')}<br>Le plus sûr : <b>plan ${m + 1}</b>, avec un risque de <b>${100 - b[m] * 5} %</b>.</p>`; },
      victoire: 'Le plan est affiché au-dessus du pupitre.', apres: 'Le plan est choisi. On s’y tient !'
    }
  ];
  function I4(t) { const L = []; for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) if (MEME[t][1](i, j)) L.push(`(${i} ; ${j})`); return L.join(', '); }

  /* ---------- Le déroulement : quatre réparations, une vague, trois fois ---------- */
  const PHASES = { 1: ['orage', 'fusibles', 'bouclier', 'scanner'], 2: ['affluents', 'bouchon', 'radio', 'resonance'], 3: ['convois', 'verin', 'clapet', 'nuits'], 4: [] };
  const OU = { orage: 'crete', fusibles: 'salle', bouclier: 'crete', scanner: 'galerie', affluents: 'salle', bouchon: 'galerie', radio: 'crete', resonance: 'machines', convois: 'vallee', verin: 'machines', clapet: 'crete', nuits: 'salle' };
  const NOMS = { crete: 'la crête', salle: 'la salle de commande', galerie: 'la galerie', machines: 'la salle des machines', vallee: 'la vallée' }, COURT = { crete: 'Crête', salle: 'Commande', galerie: 'Galerie', machines: 'Machines', vallee: 'Vallée' };
  const ph = E.phase, ici = () => E.etat().lieu;
  const dispo = () => !E.etat() ? [] : PHASES[ph()].filter(i => !FAIT(i) && (i === 'orage' || FAIT('orage')) && (FAIT('fusibles') || i === 'orage' || i === 'fusibles'));
  E.alerte = l => dispo().filter(i => OU[i] === l).length;
  E.pret = () => !!E.etat() && ph() < 4 && PHASES[ph()].every(FAIT);
  const debit = () => (FAIT('bouclier') ? 10 : 0) + (FAIT('scanner') ? 20 : 0) + (FAIT('resonance') ? 40 : 0) + (FAIT('verin') && FAIT('clapet') ? 80 : 0), CRUE = { 1: 30, 2: 70, 3: 150, 4: 0 };
  const QUOI = { orage: 'Écoute l’orage : touche le ciel, au-dessus du lac. Il faut savoir quand il arrive.', fusibles: 'Plus de courant ! L’armoire électrique est dans la salle de commande, au fond à droite.', bouclier: 'La vanne de crête a perdu ses plaques, sous le portique jaune.', scanner: 'Quelque chose bouche la conduite de vidange, à gauche.', affluents: 'La table des torrents clignote, à gauche du pupitre.', bouchon: 'Ça gicle, à droite ! Il faut un bouchon à la bonne taille.', radio: 'L’antenne est brouillée, sur le toit de la cabine.', resonance: 'La turbine tremble. Gaspard ne sait pas à quelle vitesse la régler.', convois: 'Le bus et le tracteur attendent le signal du départ.', verin: 'Le vérin a besoin d’huile, dans la grande cuve en cône.', clapet: 'La tôle du clapet est déchirée, à gauche.', nuits: 'L’ordinateur a fini ses simulations, à droite du pupitre.' };
  const conseil = () => { if (ph() === 4) return 'La crue est passée !'; if (E.pret()) return ici() === 'salle' ? 'Tout est prêt ! Touche le grand pupitre, la vague arrive.' : 'Tout est prêt ! Retourne au pupitre, dans la salle de commande.'; const L = dispo(), la = L.find(i => OU[i] === ici()); return la ? QUOI[la] : `Ici, tout va bien. On a besoin de toi dans ${NOMS[OU[L[0]]]}.`.replace('dans la crête', 'sur la crête'); };
  const PAROLE = {
    crete: () => E.etat().joue < 5 && !FAIT('orage') ? 'Bièvre, chef du barrage. Mauvaise nuit ! Trois vagues de crue descendent de la montagne. Touche le ciel : on va mesurer l’orage.' : FAIT('fusibles') ? (ph() === 2 ? 'La crête est trempée, et l’antenne crache des étincelles.' : ph() === 3 ? 'La deuxième vague a tordu le clapet. Attention aux embruns !' : 'La crête, à 90 m au-dessus de la vallée.') : 'Tout est éteint. Entre dans la cabine !',
    salle: () => !FAIT('fusibles') ? 'On n’y voit rien ! Seul le voyant de l’armoire électrique clignote.' : E.pret() ? 'Tout est prêt. Au pupitre, vite !' : ph() === 1 ? 'La salle de commande. Chaque écran montre un endroit du barrage.' : `Encore ${dispo().length} panne${s_(dispo().length)} avant la prochaine vague.`,
    galerie: () => ph() >= 2 && !FAIT('bouchon') ? 'Ondine : « La pression a percé le mur ! J’ai déjà les pattes dans l’eau. »' : 'Ondine : « Bienvenue au cœur du béton, 40 m sous la surface du lac. »',
    machines: () => FAIT('resonance') ? 'Gaspard : « Écoute-moi ce ronron. Une vraie musique ! »' : 'Gaspard : « Bienvenue chez moi. D’habitude, c’est plus bruyant. »',
    vallee: () => FAIT('convois') && ph() < 4 ? 'Le village est vide. Honorine t’a laissé son talkie-walkie.' : 'Honorine, la maire : « D’ici, le barrage a l’air tout petit. On compte sur vous ! »'
  };
  const OBJ = id => () => { const p = Object.keys(PHASES).find(n => PHASES[n].includes(id)); if (!FAIT(id) && +p > ph()) { U.sound('pop'); return E.dire(ATTENTE[id]); } if (!FAIT('orage') && id !== 'orage') return E.dire('D’abord, l’orage : touche le ciel, au-dessus du lac.'); if (id !== 'orage' && id !== 'fusibles' && !FAIT('fusibles')) return E.dire('Sans courant, on ne peut rien faire ici. Entre dans la salle de commande.'); E.ouvrir(id); };
  const ATTENTE = { affluents: 'La carte des trois torrents : la Louve, le Grondeur et la Vive. Pour l’instant, ils sont calmes.', radio: 'L’antenne relie le barrage au village. Elle fonctionne.', resonance: 'La turbine est à l’arrêt. On la démarrera après la première vague.', convois: 'Le bus de l’école et le tracteur sont prêts, au cas où.', verin: 'La cuve d’huile du vérin. Elle servira pour l’évacuateur de crue.', clapet: 'L’évacuateur : la plus grosse sortie d’eau du barrage. On le garde pour la grande vague.', nuits: 'L’ordinateur de prévision calcule. Il lui faut encore du temps.' };
  const va = l => () => { if (l === ici()) return; if (!FAIT('fusibles') && l !== 'salle' && l !== 'crete') { U.sound('bad'); return E.dire('L’écran est noir. Répare d’abord l’armoire électrique.'); } E.aller(l, true); E.bruitage(['galerie', 'machines'].includes(l) ? 'ascenseur' : 'porte'); E.dire(PAROLE[l]()); };
  const apresVague = n => () => { E.marquer('vague' + n); E.dessiner(); E.noter('v' + n, ['', 'Première vague', 'Deuxième vague', 'Troisième vague'][n], `<p>${['', 'Absorbée avec la vanne de crête (10) et la vidange (20).', 'Absorbée avec les turbines en plus (40).', 'Absorbée avec les quatre vannes : 10 + 20 + 40 + 80 = 150 m³/s.'][n]}</p>`); if (n === 3) { E.dire('Écoutez… La pluie s’arrête. Le barrage a tenu toute la nuit !'); return E.cine({ id: 'aube' }).then(E.gagner); } E.bruitage('alerte'); E.dire(n === 1 ? 'La vague est passée, mais elle a fait des dégâts : fuite, radio, turbine… Regarde les écrans. La prochaine sera deux fois plus haute !' : 'Bien joué. La dernière sera énorme : 150 m³/s ! Il nous faut l’évacuateur, et un village à l’abri.'); };
  const pupitre = () => { if (!FAIT('fusibles')) return E.dire('Le pupitre est éteint. Il faut du courant.'); if (ph() === 4) return; if (E.pret()) return E.vague(ph(), apresVague(ph())); U.sound('bad'); const L = dispo(); E.dire(`La vague n’est pas encore là. Il reste ${L.length} réparation${s_(L.length)} : ${[...new Set(L.map(i => COURT[OU[i]].toLowerCase()))].join(', ')}.`); };
  ENIGMES.forEach(e => { e.suite = () => { if (E.pret()) { E.bruitage('sirene'); E.dire(`${e.victoire.split(/[.!]/)[0]}. Tout est prêt : la ${['', 'première', 'deuxième', 'troisième'][ph()]} vague arrive ! Au pupitre !`); } }; });

  /* ---------- Bandeau : les postes et le lac ---------- */
  let signe = '';
  const bandeau = (el, S) => {
    const s = [S.lieu, ph(), debit(), ...Object.keys(NOMS).map(l => E.alerte(l)), E.pret(), FAIT('fusibles')].join(); if (el.firstChild && signe === s) return; signe = s; el.className = 'pieces postes';
    const n = ph() === 4 ? 1 : Math.min(1, debit() / CRUE[ph()]), P = Object.keys(NOMS).filter(l => FAIT('fusibles') || l === 'crete' || l === 'salle');
    el.replaceChildren(...P.map(l => { const a = E.alerte(l) + (l === 'salle' && E.pret() ? 1 : 0); return h('button', { class: 'poste', type: 'button', 'aria-current': String(l === S.lieu), onclick: () => { if (!E.occupe()) va(l)(); } }, COURT[l], a ? h('i', { title: 'à réparer' }, '!') : null); }),
      h('div', { class: 'lac', title: 'Débit de la prochaine vague et débit que tes vannes peuvent laisser sortir' }, div(`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#0b1822" stroke="#45647a" stroke-width="3"/><clipPath id="c-lac"><circle cx="20" cy="20" r="16"/></clipPath><path clip-path="url(#c-lac)" d="M0 ${36 - 30 * n}q10-5 20 0t20 0V40H0z" fill="${n === 1 ? '#5fe0a0' : '#4fb3e8'}"/></svg>`), h('span', {}, 'Vague', h('b', {}, ph() === 4 ? 'passée' : CRUE[ph()] + ' m³/s'), 'Vannes', h('b', {}, debit() + ' m³/s'))));
  };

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
  const COURS = [['Identités', 'Identités remarquables', ['bouclier', 'clapet', 'resonance']], ['Probabilités', 'Probabilités', ['fusibles', 'radio', 'nuits']], ['Solides', 'Sections, agrandissements et réductions', ['scanner', 'bouchon', 'verin']], ['Vitesses, débits', 'Grandeurs composées', ['orage', 'convois', 'affluents']]];
  const cours = () => { let n = 0; const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', 'Gratuit, à relire quand tu veux', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  const dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const APPELS = ['« Allô, le barrage ? Ici la météo. Encore de la pluie. Désolé. »', '« Allô ? C’est le barrage d’en haut. On vous envoie un peu d’eau. Bon courage ! »', '« Bonjour, avez-vous pensé à changer de fournisseur d’électricité ? » Bièvre raccroche.'];
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch${num}` });

  E.demarrer({
    id: '3e-p4', titre: 'La Nuit des trois vagues', sur: 'Escape game de maths · 3e, période 4', minutes: 30, depart: 'crete', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Castors', numero: 'Numéro de nuit', partie: 'Nuit', commencer: 'Prendre la garde', reprendre: 'Reprendre la garde', nouvelle: 'Nouvelle nuit', fin: 'terminée', jauge: 'Crue', reserve: 'Temps avant la grande vague', secours: 'Sacs de sable', apres: 'tenu avec des sacs de sable', carnet: 'Journal', but: 'But', bientot: 'Plus que 5 minutes avant le pic de la crue ! Les rappels de cours sont gratuits.', vide: 'Le pic de la crue est là ! On empile des sacs de sable sur la crête pour gagner du temps. Continue !' },
    histoire: ['Un orage énorme se lève sur la montagne. Trois vagues de crue vont frapper le barrage de la Louve, chacune plus haute que la précédente. En bas, tout un village dort.', 'Avant chaque vague, répare ce qui est cassé. Puis prends le pupitre, et ouvre les vannes en direct pour que le lac ne déborde pas.'],
    affiche: E.affiche, guide: { nom: 'Bièvre', img: E.IMG.castor }, pieces: [], piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }], fond,
    objectif: () => `Tenir trois vagues de crue. ${ph() === 4 ? 'C’est fait !' : `Prochaine vague : ${CRUE[ph()]} m³/s. Tes vannes laissent passer ${debit()} m³/s. Réparations restantes : ${PHASES[ph()].filter(i => !FAIT(i)).length}.`} Fiches : ${nbF()} sur ${TF}.`,
    lignes: () => [['Fiches trouvées', `${nbF()} sur ${TF}`], ['Vagues absorbées', '3 sur 3']],
    parcours: `<p>Trois fois le même rythme : quatre réparations (dans l’ordre que l’on veut, sauf l’orage et l’armoire électrique, qui viennent en premier), puis une vague à absorber au pupitre de la salle de commande.</p><p>Vague 1 : l’orage et la vanne de crête (crête), l’armoire (commande), la conduite (galerie). Vague 2 : les torrents (commande), la fuite (galerie), la radio (crête), la turbine (machines). Vague 3 : les convois (vallée), la cuve (machines), le clapet (crête), les simulations (commande).</p><p>Au pupitre, les vannes valent 10, 20, 40 et 80 m³/s : il faut ouvrir celles dont la somme est égale au débit qui entre. 30 = 10 + 20 ; 50 = 10 + 40 ; 60 = 20 + 40 ; 70 = 10 + 20 + 40 ; 90 = 80 + 10 ; 100 = 80 + 20 ; 110 = 80 + 20 + 10 ; 120 = 80 + 40 ; 130 = 80 + 40 + 10 ; 150 = les quatre. Un débordement coûte 20 s, sans bloquer la partie.</p>`,
    lieux: Object.fromEntries(Object.keys(NOMS).map(l => [l, { nom: NOMS[l], parole: PAROLE[l], decor: () => { const p = document.querySelector('.hud .pieces'); if (p && E.etat()) bandeau(p, E.etat()); return E.DECORS[l](); } }])),
    zones: {
      crete: { orage: OBJ('orage'), bouclier: OBJ('bouclier'), radio: OBJ('radio'), clapet: OBJ('clapet'), salle: va('salle'), bievre: dit(conseil), 't-eclair': fiche('eclair'), sirene: () => { E.bruitage('sirene'); E.dire('La sirène du barrage ! On l’entend à 5 km. Ne recommence pas, les marmottes dorment.'); } },
      salle: { fusibles: OBJ('fusibles'), affluents: OBJ('affluents'), nuits: OBJ('nuits'), pupitre, crete: va('crete'), galerie: va('galerie'), machines: va('machines'), vallee: va('vallee'), bievre: dit(conseil), 't-pascal': fiche('pascal'), 't-vague': fiche('vague'), accordeon: jouer('accordeon'), baie: dit(() => ph() < 4 ? 'D’ici, on voit le lac monter. Il vaut mieux ne pas trop regarder.' : 'Quel calme !'), telephone: () => { E.bruitage('telephone'); E.dire(APPELS[ph() % 3]); } },
      galerie: { scanner: OBJ('scanner'), bouchon: OBJ('bouchon'), salle: va('salle'), ondine: dit(() => !FAIT('scanner') ? 'Ondine : « J’ai plongé, mais avec toute cette vase, je ne vois rien. Sers-toi du scanner ! »' : ph() >= 2 && !FAIT('bouchon') ? 'Ondine : « Le petit bouchon d’essai est trop petit. Il faut le même, en grand ! »' : 'Ondine : « Ici, tout va bien. Et l’eau est délicieuse. »'), mano: dit('Les manomètres mesurent la pression. Elle augmente de 1 bar tous les 10 m de profondeur.'), 't-gard': fiche('gard'), 't-levier': fiche('levier'), 't-ecluse': dit('40 m sous la surface : l’eau appuie ici avec une force de 40 tonnes sur chaque mètre carré !') },
      machines: { resonance: OBJ('resonance'), verin: OBJ('verin'), salle: va('salle'), gaspard: dit(() => ph() >= 2 && !FAIT('resonance') ? 'Gaspard : « À certaines vitesses, elle tremble comme une feuille. Trouve-les, et je pose des butées. »' : ph() === 3 && !FAIT('verin') ? 'Gaspard : « Juste la bonne dose d’huile, hein ! Et méfie-toi : dans un cône, la moitié de la hauteur, ce n’est pas la moitié du volume. »' : 'Gaspard : « Si tu cherches une clé, je les ai toutes. »'), harmonica: jouer('harmonica'), 't-roue': fiche('roue') },
      vallee: { convois: OBJ('convois'), salle: va('salle'), honorine: dit(() => ph() === 3 && !FAIT('convois') ? 'Honorine : « Mes marcheurs, mon bus et mon tracteur sont prêts. Qui part en premier ? »' : 'Honorine : « J’ai déjà préparé de la soupe au refuge. Au cas où. »'), eglise: jouer('eglise'), 't-avignon': fiche('avignon'), echelle: dit('L’échelle de crue : elle indique la hauteur de la rivière. Le rouge, c’est l’alerte.'), refuge: dit(() => FAIT('convois') ? 'Le refuge est plein de monde, et la soupe est chaude.' : 'Le refuge, bien en hauteur. L’eau ne montera jamais jusque-là.'), talkie: dit('« Ici Honorine ! Tout le monde est arrivé. Il reste même de la soupe. Terminé. »') }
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
