/* Panique à la chocolaterie · 6e, période 2 (chapitres 5 à 8).
   Une chaîne de fabrication : l’élève choisit son chocolat, puis le voit avancer d’atelier en atelier. Trois machines à réparer par atelier, dans l’ordre
   que l’on veut ; quand les trois tournent, le chocolat passe à l’étape suivante et la porte s’ouvre. Dernier arrêt : l’orgue mécanique qui commande l’usine.
   Heures et durées = ch. 5 (fèves), proportionnalité = ch. 6 (mélanges), distance, cercle et triangles = ch. 7 (moules), nombres décimaux = ch. 8 (finitions).
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, frac = U.frac, fr = E.fr, C = E.COUL, { ATELIERS } = E;
  /* Tous les sons sont faits pour ce jeu (outil sons-chocolaterie.py) ; la musique de fond est dans orchestre.js */
  E.bruits(Object.fromEntries(['panne', 'porte', 'pointeuse', 'sacs', 'torrefacteur', 'doseur', 'pompe', 'leviers', 'bras', 'moules', 'plateau', 'balance', 'triage', 'glacage', 'orgue', 'etape1', 'etape2', 'etape3', 'etape4', 'souris', 'sifflet', 'bonbons', 'cloche', 'ruban', 'fete'].map(n => [n, `choco/${n}.mp3`]).concat([['alerte', 'choco/sifflet.mp3']])));
  E.familles({ tasses: 'choco/f-tasses.mp3', chocolat: 'choco/f-chocolat.mp3', bastringue: 'choco/f-bastringue.mp3' });

  /* ---------- Petits outils ---------- */
  const div = (html, cl = '') => h('div', { class: cl, html }), p = (html, cl = '') => h('p', { class: cl, html });
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#8fd9c4', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const pt = (q, c = '#fff', r = 7) => `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="${c}" stroke="#2a120c" stroke-width="2.5"/>`;
  const pol = (x, y, r, a) => [+(x + r * Math.cos(a * Math.PI / 180)).toFixed(1), +(y - r * Math.sin(a * Math.PI / 180)).toFixed(1)];
  const nb = (label, o = {}) => champ({ label, large: 2, ...o }), s_ = n => n > 1 ? 's' : '', hm = m => `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`, dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
  const hmin = label => [nb(label + ', heures', { unite: 'h' }), nb(label + ', minutes', { unite: 'min' })];
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  const ligne = (...a) => h('div', { class: 'ligne' }, ...a.map(q => typeof q === 'string' ? h('span', { html: q }) : q));
  const table = (L, cl = '') => h('div', { class: 'defile' }, h('table', { class: cl }, ...L.map(l => h('tr', {}, ...l.map((c, i) => i ? h('td', {}, ...[].concat(c).map(q => q && q.el ? q.el : String(q))) : h('th', { html: c }))))));
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);
  const plusMoins = (nom, f) => [-1, 1].map(s => h('button', { class: 'tuile', type: 'button', 'aria-label': (s < 0 ? 'Diminuer : ' : 'Augmenter : ') + nom, onclick: () => f(s) }, s < 0 ? '−' : '+'));
  /* Une suite qui s’ouvre sous l’étape réussie, et se retrouve ouverte si l’on revient */
  const montrer = el => { E.typo(el); setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); };
  /* Des lignes de choix : [intitulé, options, bonne réponse] */
  const choix = ({ zone, etat, garder, non }, lignes, bt, fin, aide, cle = 'c') => {
    etat[cle] = etat[cle] || {}; const c = etat[cle], gr = h('div', { class: 'choix-lignes' });
    const Lb = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { c[i] = o; U.sound('pop'); garder(); peindre(); } })); gr.append(h('div', {}, h('div', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => Lb.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(c[i] === lignes[i][1][j])); })); peindre();
    const fige = () => { go.remove(); gr.querySelectorAll('button').forEach(b => { b.disabled = true; }); };
    const go = bouton(bt, () => { if (lignes.some((_, i) => !c[i])) return E.dire('Il reste une ligne sans réponse.'); const f = lignes.map((l, i) => c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) { fige(); return fin(); } f.forEach(i => { const k = lignes[i][1].indexOf(c[i]); Lb[i][k].classList.add('faux'); Lb[i][k].setAttribute('aria-pressed', 'false'); delete c[i]; }); garder(); non(`${f.length} réponse${s_(f.length)} à revoir. ${aide}`); });
    zone.append(gr, go); return fige;
  };

  const DUREES = [['1,5 h', '1 h 30 min', '1 h 50 min', 90], ['0,25 h', '15 min', '25 min', 15], ['2,5 h', '2 h 30 min', '2 h 50 min', 150], ['0,75 h', '45 min', '75 min', 45], ['1,25 h', '1 h 15 min', '1 h 25 min', 75], ['0,1 h', '6 min', '10 min', 6]];
  const DUREES2 = [['90 s', '1 min 30 s', 1.5], ['180 s', '3 min', 3], ['200 s', '3 min 20 s', 3.33], ['100 min', '1 h 40 min', 100], ['2 jours', '48 h', 2880], ['130 min', '2 h 10 min', 130], ['75 s', '1 min 15 s', 1.25], ['3 h', '180 min', 180]];

  const ENIGMES = [
    /* ================= La salle des fèves : ch. 5 ================= */
    {
      id: 'pointeuse', ch: 5, titre: 'L’horloge pointeuse', partie: 'Lire l’heure et calculer un horaire',
      tirage: R => ({ H: R.ent(14, 19), M: 5 * R.ent(1, 4), a: 5 * R.ent(5, 8) }),
      consigne: d => h('span', { html: `C’est l’après-midi. L’horloge s’est emballée : elle avance de <b>${d.a} minutes</b>. Lis l’heure qu’elle affiche, puis règle-la à l’heure exacte.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const fig = div('', 'figure horloge'), c = hmin('Heure affichée'), droite = h('div', { class: 'zone' }), T0 = d.H * 60 + d.M; if (etat.t == null) etat.t = T0;
        const peindre = () => { fig.innerHTML = svg('0 0 300 300', E.cadran(150, 150, 140, Math.floor(etat.t / 60), etat.t % 60), 'Horloge à aiguilles'); }; peindre();
        const suite = () => {
          droite.replaceChildren(p(`Elle affiche <b>${hm(T0)}</b>, mais elle avance de ${d.a} min. Tourne les aiguilles jusqu’à l’heure exacte.`, 'etapes'), h('div', { class: 'reglage' }, ...[['Petite aiguille', 60, '1 h'], ['Grande aiguille', 5, '5 min']].map(([n, k, u]) => { const [m, q] = plusMoins(n, s => { etat.t = (etat.t + s * k + 1440) % 1440; U.sound('pop'); garder(); peindre(); }); m.textContent = '− ' + u; q.textContent = '+ ' + u; return h('div', {}, h('b', {}, n), h('div', { class: 'ligne' }, m, q)); })),
            bouton('Remettre à l’heure', () => (T0 - d.a - etat.t) % 720 === 0 ? ok(`Exact : il est ${hm(T0 - d.a)}. L’horloge se calme.`) : non(etat.t > T0 ? 'L’horloge avance : l’heure exacte est plus tôt que celle affichée.' : `Recule de ${d.M} min pour arriver à l’heure ronde, puis encore de ${d.a - d.M} min.`))); E.typo(droite);
        };
        zone.append(h('div', { class: 'deux large' }, fig, droite));
        if (etat.lu) suite(); else { droite.append(p('Quelle heure affiche-t-elle ?', 'etapes'), ligne(c[0].el, c[1].el)); valider(droite, c, [d.H, d.M], 'Valider', () => { etat.lu = true; bien('Bien lu !'); suite(); }, r => non(!r[0] && E.egal(c[0].v, d.H - 12) ? 'C’est l’après-midi : ajoute 12 heures.' : !r[0] ? 'La petite aiguille, rouge, donne les heures. Et c’est l’après-midi !' : 'La grande aiguille avance de 5 minutes d’un nombre à l’autre.')); }
      },
      rappel: '<p>La petite aiguille indique les heures, la grande les minutes : d’un nombre au suivant, la grande avance de 5 minutes. L’après-midi, on ajoute 12 : 3 h de l’après-midi, c’est 15 h.</p><p>Pour reculer de 35 min depuis 15 h 10 : 10 min jusqu’à 15 h, puis encore 25 min. On arrive à 14 h 35.</p>',
      pouce: d => `<p>La petite aiguille vient de dépasser le ${d.H - 12} : il est ${d.H} h passées. Ensuite, ${d.a} min = ${d.M} min + ${d.a - d.M} min.</p>`,
      solution: d => `<p>L’horloge affiche <b>${hm(d.H * 60 + d.M)}</b>. Il est en réalité ${hm(d.H * 60 + d.M)} − ${d.a} min = <b>${hm(d.H * 60 + d.M - d.a)}</b>.</p>`,
      victoire: 'Tic, tac, tic, tac. Quelle douce musique !', apres: 'L’horloge est à l’heure, à la minute près.'
    },
    {
      id: 'sacs', ch: 5, titre: 'Les étiquettes des sacs', partie: 'Convertir des durées',
      tirage: R => { const A = R.melange(DUREES).slice(0, 2), vus = A.map(a => a[3]), B = R.melange(DUREES2).filter(b => !vus.includes(b[2])).slice(0, 2), G = R.melange([...A.map(a => [a[0], a[1]]), ...B.map(b => [b[0], b[1]])]), T = A.map(a => a[2]).filter(t => !G.some(g => g[1] === t)); return { G, D: R.melange([...G.map(g => g[1]), ...T]), T }; },
      consigne: 'Chaque sac de fèves a son temps de torréfaction, mais les étiquettes sont tombées. Touche un sac, puis l’étiquette de la même durée. Deux étiquettes ne servent à rien.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.l = etat.l || {}; let pris = null; const CO = ['#ff9ac8', '#ffc456', '#8fd9c4', '#9fdcff'], cadre = h('div', { class: 'tuyaux etiquettes' }), trait = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const g = d.G.map((a, i) => h('button', { class: 'tuile sac', type: 'button', onclick: () => { pris = pris === i ? null : i; U.sound('pop'); peindre(); } }, a[0]));
        const r = d.D.map((t, j) => h('button', { class: 'tuile etiquette', type: 'button', onclick: () => { if (pris == null) { E.dire('Touche d’abord un sac, à gauche.'); return; } Object.keys(etat.l).forEach(k => { if (etat.l[k] === j) delete etat.l[k]; }); etat.l[pris] = j; pris = null; U.sound('pop'); garder(); peindre(); } }, t));
        const peindre = () => { g.forEach((b, i) => { b.setAttribute('aria-pressed', String(pris === i)); b.classList.remove('faux'); b.style.boxShadow = etat.l[i] != null ? `inset 0 0 0 4px ${CO[i]}` : ''; }); r.forEach((b, j) => { const i = Object.keys(etat.l).find(k => etat.l[k] === j); b.style.boxShadow = i != null ? `inset 0 0 0 4px ${CO[i]}` : ''; }); tracer(); };
        const tracer = () => { const z = cadre.getBoundingClientRect(); trait.setAttribute('viewBox', `0 0 ${z.width || 1} ${z.height || 1}`); trait.innerHTML = Object.entries(etat.l).map(([i, j]) => { const a = g[i].getBoundingClientRect(), b = r[j].getBoundingClientRect(), x = a.right - z.left, y = a.top + a.height / 2 - z.top, u = b.left - z.left, v = b.top + b.height / 2 - z.top, m = (x + u) / 2; return `<path d="M${x} ${y}C${m} ${y} ${m} ${v} ${u} ${v}" fill="none" stroke="${CO[i]}" stroke-width="6" stroke-linecap="round"/>`; }).join(''); };
        cadre.append(trait, h('div', {}, ...g), h('div', { class: 'droite' }, ...r)); new ResizeObserver(tracer).observe(cadre);
        zone.append(cadre, bouton('Recoller les étiquettes', () => { if (Object.keys(etat.l).length < 4) return E.dire('Il reste un sac sans étiquette.'); const f = d.G.map((a, i) => d.D[etat.l[i]] !== a[1] ? i : -1).filter(i => i >= 0); if (!f.length) return ok('Toutes les étiquettes sont à leur place.'); f.forEach(i => { delete etat.l[i]; }); garder(); peindre(); f.forEach(i => g[i].classList.add('faux')); non(`${f.length} sac${s_(f.length)} à revoir. Attention : 0,5 h, c’est la moitié d’une heure, donc 30 min.`); })); peindre();
      },
      rappel: '<p>1 h = 60 min et 1 min = 60 s. 1 jour = 24 h.</p><p>137 min = 60 × 2 + 17, donc 137 min = 2 h 17 min.</p><p>0,5 h = 30 min ; 0,25 h = 15 min ; 0,75 h = 45 min. Donc 1,25 h = 1 h 15 min, et pas 1 h 25 min.</p>',
      pouce: d => `<p>Les étiquettes « ${d.T.join(' » et « ')} » sont des pièges.</p>`,
      solution: d => `<p>${d.G.map(a => `${a[0]} = <b>${a[1]}</b>`).join('<br>')}</p>`,
      victoire: 'Les sacs sont prêts à passer au four.', apres: 'Chaque sac a retrouvé sa bonne durée.'
    },
    {
      id: 'four', ch: 5, titre: 'Le programme du torréfacteur', partie: 'Calculer avec des horaires et des durées',
      tirage: R => { const f = () => { const h0 = R.ent(8, 16), m = 5 * R.ent(7, 10), u = 5 * R.ent(5, 9); return [h0 * 60 + m, u]; }, [a, u] = f(), [b, v] = f(), [c, w] = f(); return { L: [[a, u, a + u], [b, v + 60, b + v + 60], [c, w, c + w]] }; },
      consigne: 'Trois fournées de fèves sont prévues, mais le programme a des trous. Remplis les cases pour que le tambour tourne juste ce qu’il faut.',
      rendu({ d, zone, ok, non }) {
        const fin = hmin('Fin de la fournée 1'), du = hmin('Durée de la fournée 2'), de = hmin('Début de la fournée 3'), [A, B, D] = d.L;
        zone.append(table([['', 'Début', 'Durée', 'Fin'], ['Fournée 1', hm(A[0]), dur(A[1]), fin], ['Fournée 2', hm(B[0]), du, hm(B[2])], ['Fournée 3', de, dur(D[1]), hm(D[2])]], 'programme'));
        const cs = [...fin, ...du, ...de]; valider(zone, cs, [Math.floor(A[2] / 60), A[2] % 60, Math.floor(B[1] / 60), B[1] % 60, Math.floor(D[0] / 60), D[0] % 60], 'Lancer la torréfaction', () => ok('Le tambour tourne rond, et ça sent déjà bon !'), r => non(!(r[0] && r[1]) ? 'Fournée 1 : va d’abord jusqu’à l’heure ronde, puis ajoute le reste.' : !(r[2] && r[3]) ? 'Fournée 2 : compte d’abord les minutes jusqu’à l’heure ronde.' : 'Fournée 3 : pars de la fin et recule.'));
      },
      rappel: '<p>Fin = début + durée. Durée = fin − début. Début = fin − durée.</p><p>On s’arrête à l’heure ronde : 16 h 50 + 35 min, c’est 16 h 50 + 10 min (17 h) + 25 min = 17 h 25.</p>',
      pouce: d => { const [A, B, D] = d.L; return `<p>Fournée 1 : ${60 - A[0] % 60} min jusqu’à ${Math.floor(A[0] / 60) + 1} h.<br>Fournée 2 : ${60 - B[0] % 60} min jusqu’à ${Math.floor(B[0] / 60) + 1} h.<br>Fournée 3 : recule de ${D[2] % 60} min pour arriver à ${Math.floor(D[2] / 60)} h.</p>`; },
      solution: d => `<p>Fournée 1, fin : <b>${hm(d.L[0][2])}</b>. Fournée 2, durée : <b>${dur(d.L[1][1])}</b>. Fournée 3, début : <b>${hm(d.L[2][0])}</b>.</p>`,
      victoire: 'Mmm… L’odeur des fèves grillées envahit l’atelier.', apres: 'Le torréfacteur ronronne comme un gros chat.'
    },
    /* ================= La salle des mélanges : ch. 6 ================= */
    {
      id: 'doseur', ch: 6, titre: 'Le doseur de recettes', partie: 'Proportionnalité : multiplier et ajouter',
      tirage: R => { const n = R.un([2, 4, 5]), k = R.ent(3, 6), [a, b, c] = distincts(R, 3, 2, 8); return { n, k, q: [a, b, c] }; },
      consigne: d => h('span', { html: `Pour <b>${d.n} tablettes</b>, il faut ${d.q[0]} tasses de lait, ${d.q[1]} cuillères de sucre et ${d.q[2]} louches de cacao. Règle les silos pour <b>${d.n * d.k} tablettes</b>, puis pour <b>${d.n * d.k + d.n} tablettes</b>.` }),
      rendu({ d, zone, ok, non }) {
        const N = ['Lait (tasses)', 'Sucre (cuillères)', 'Cacao (louches)'], CO = ['#fffdf5', '#f9c6da', '#8a4f28'], a = N.map(n => nb(`${n} pour ${d.n * d.k} tablettes`)), b = nb(`Lait pour ${d.n * d.k + d.n} tablettes`), fig = div('', 'figure silos');
        const peindre = () => { fig.innerHTML = svg('0 0 560 190', N.map((n, i) => { const v = E.lire(a[i].v), f = v == null ? 0 : Math.max(0, Math.min(1, v / 50)), x = 60 + i * 170; return `<rect x="${x}" y="10" width="100" height="140" rx="16" fill="#3a170d"/><rect x="${x + 5}" y="${145 - 130 * f}" width="90" height="${130 * f}" rx="8" fill="${CO[i]}"/><rect x="${x}" y="10" width="100" height="140" rx="16" fill="none" stroke="#d9824a" stroke-width="6"/>${[0, 1, 2, 3].map(j => seg([x + 78, 36 + j * 28], [x + 92, 36 + j * 28], '#d9824a', 3)).join('')}${tx(x + 50, 180, n.split(' ')[0], 24)}`; }).join(''), 'Trois silos qui se remplissent'); }; peindre();
        a.forEach(c => c.i.addEventListener('input', peindre));
        zone.append(fig, table([['Tablettes', d.n, d.n * d.k, d.n * d.k + d.n], ...N.map((n, i) => [n, d.q[i], a[i], i ? '' : b])]));
        valider(zone, [...a, b], [...d.q.map(q => q * d.k), d.q[0] * (d.k + 1)], 'Verser', () => ok('Le mélange est parfait : ni trop sucré, ni trop amer.'), r => non(!r.slice(0, 3).every(Boolean) ? `${d.n * d.k} tablettes, c’est combien de fois ${d.n} tablettes ?` : `${d.n * d.k + d.n} tablettes, c’est ${d.n * d.k} tablettes plus ${d.n} tablettes : ajoute les deux quantités de lait.`));
      },
      rappel: '<p>Si deux grandeurs sont proportionnelles, quand l’une est multipliée par un nombre, l’autre aussi. 4 croissants coûtent 5 €, donc 12 croissants coûtent 3 × 5 = 15 €.</p><p>On peut aussi ajouter : pour 16 croissants (12 + 4), on paie 15 + 5 = 20 €.</p>',
      pouce: d => `<p>${d.n * d.k} = ${d.k} × ${d.n} : toutes les quantités sont multipliées par ${d.k}.</p>`,
      solution: d => `<p>Pour ${d.n * d.k} tablettes : lait <b>${d.q[0] * d.k}</b>, sucre <b>${d.q[1] * d.k}</b>, cacao <b>${d.q[2] * d.k}</b>. Pour ${d.n * d.k + d.n} tablettes : lait ${d.q[0] * d.k} + ${d.q[0]} = <b>${d.q[0] * (d.k + 1)}</b>.</p>`,
      victoire: 'Caramel goûte, ferme les yeux, et sourit.', apres: 'Le doseur verse pile ce qu’il faut.'
    },
    {
      id: 'pompe', ch: 6, titre: 'La grande pompe', partie: 'Proportionnalité : le retour à l’unité',
      tirage: R => { const v = R.ent(3, 9), t = R.ent(3, 5), b = R.un([7, 8, 9]), c = R.un([6, 10, 11].filter(x => x % t)); return { v, t, b, c }; },
      consigne: d => h('span', { html: `Bien réglée, la pompe fait couler toujours la même quantité de chocolat par minute : <b>${d.v * d.t} litres en ${d.t} minutes</b>. Complète la fiche de réglage.` }),
      rendu({ d, zone, ok, non }) {
        const c = [nb('Litres en 1 minute', { unite: 'L' }), nb(`Litres en ${d.b} minutes`, { unite: 'L' }), nb('Minutes', { unite: 'min' })];
        zone.append(div(svg('0 0 600 150', `<rect x="20" y="20" width="560" height="76" rx="20" fill="#3a170d" stroke="#d9824a" stroke-width="6"/>` + Array.from({ length: d.t }, (_, i) => `<rect x="${28 + i * 544 / d.t}" y="28" width="${544 / d.t - 6}" height="60" rx="10" fill="#8a4f28"/>` + tx(28 + (i + .5) * 544 / d.t - 3, 68, i ? '…' : '? L', 28, '#ffe7b0') + tx(28 + (i + .5) * 544 / d.t - 3, 128, '1 min', 20, '#e8c9a8')).join(''), `${d.v * d.t} litres partagés en ${d.t} minutes`), 'figure'), p(`${d.v * d.t} L partagés en ${d.t} minutes`, 'etapes'),
          table([['Durée (min)', d.t, 1, d.b, c[2]], ['Chocolat (L)', d.v * d.t, c[0], c[1], d.v * d.c]]));
        valider(zone, c, [d.v, d.v * d.b, d.c], 'Ouvrir la vanne', () => ok('Glou, glou, glou. Le chocolat coule, bien régulier.'), r => non(!r[0] ? `En 1 minute, il coule ${d.t} fois moins de chocolat qu’en ${d.t} minutes.` : !r[1] ? `Il coule ${d.v} L par minute. Et en ${d.b} minutes ?` : `Combien de fois ${d.v} L dans ${d.v * d.c} L ?`));
      },
      rappel: '<p>Le retour à l’unité : on cherche d’abord la valeur pour 1, puis on multiplie.</p><p>Un robinet perd 12 L en 4 h. En 1 h, il perd 12 ÷ 4 = 3 L. En 7 h, il perd 7 × 3 = 21 L.</p>',
      pouce: d => `<p>En 1 minute : ${d.v * d.t} ÷ ${d.t} litres. Ensuite, multiplie par ${d.b}.</p>`,
      solution: d => `<p>1 min : ${d.v * d.t} ÷ ${d.t} = <b>${d.v} L</b>. ${d.b} min : ${d.b} × ${d.v} = <b>${d.v * d.b} L</b>. ${d.v * d.c} L : ${d.v * d.c} ÷ ${d.v} = <b>${d.c} min</b>.</p>`,
      victoire: 'La pompe a retrouvé son souffle.', apres: 'La pompe bat comme un cœur en chocolat.'
    },
    {
      id: 'pupitre', ch: 6, titre: 'Le pupitre de contrôle', partie: 'Reconnaître une situation de proportionnalité',
      tirage: R => { const a = R.ent(2, 4), b = R.ent(3, 6), t = (L, M, u) => ({ h: `<table class="mini"><tr><th>Boîtes</th>${L.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>${u}</th>${M.map(x => `<td>${x}</td>`).join('')}</tr></table>` });
        const oui = R.melange([[`Une roue emballe ${a + 1} chocolats à chaque tour. Le nombre de chocolats et le nombre de tours.`, `À chaque tour, toujours ${a + 1} chocolats.`], [`Le cacao coûte ${b} € le kilo. Le prix et la masse de cacao.`, `Toujours ${b} € pour 1 kg.`], ['Une machine fait toujours 20 tablettes par minute. Le nombre de tablettes et la durée.', 'Toujours 20 tablettes pour 1 min.']]), non = R.melange([['La taille de Noisette, la cheffe, et son âge.', 'On ne double pas sa taille quand on double son âge !'], [`Visite de l’usine : ${b} € l’entrée, puis ${a} € par dégustation. Le prix et le nombre de dégustations.`, `1 dégustation coûte ${b + a} €, et 2 coûtent ${b + 2 * a} €, pas le double.`], ['La température du chocolat et le temps passé dans le four.', 'Le chocolat n’est pas deux fois plus chaud après deux fois plus de temps.']]);
        const L = [[t([2, 5, 10], [2 * b, 5 * b, 10 * b], 'Prix (€)').h, 1, `On multiplie toujours par ${b}.`], [t([1, 5, 10], [b, 5 * b - 2, 10 * b - 10], 'Prix (€)').h, 0, `5 boîtes devraient coûter 5 × ${b} = ${5 * b} €.`], [...oui[0]].toSpliced(1, 0, 1), [...non[0]].toSpliced(1, 0, 0)]; return { L: R.melange(L) }; },
      consigne: 'Une manette ne doit monter que si les deux grandeurs sont proportionnelles. Règle les quatre.',
      rendu(ctx) { const { d, ok } = ctx, o = ['proportionnel', 'non proportionnel']; choix(ctx, d.L.map(l => [l[0], o, l[1] ? o[0] : o[1]]), 'Abaisser les manettes', () => ok('Quatre voyants verts. Le pupitre obéit de nouveau !'), 'Demande-toi : si je double l’un, est-ce que l’autre double aussi ?'); },
      rappel: '<p>Deux grandeurs sont proportionnelles si l’on passe de l’une à l’autre en multipliant <b>toujours par le même nombre</b>.</p><p>4 L de peinture pour 20 m² et 8 L pour 40 m² : on multiplie toujours par 5, c’est proportionnel.</p><p>Une seule exception suffit pour dire non.</p>',
      pouce: d => `<p>Il y a deux « proportionnel » et deux « non proportionnel ». Regarde le prix pour 1 boîte dans chaque tableau.</p>`,
      solution: d => `<p>${d.L.map((l, i) => `Manette ${i + 1} : <b>${l[1] ? 'proportionnel' : 'non proportionnel'}</b>. ${l[2]}`).join('<br>')}</p>`,
      victoire: 'Plus aucune manette ne bouge toute seule.', apres: 'Le pupitre est sage comme une image.'
    },
    /* ================= L’atelier des moules : ch. 7 ================= */
    {
      id: 'bras', ch: 7, titre: 'Le bras verseur', partie: 'Distance entre deux points et cercles',
      tirage: R => { const [a, b] = R.un([[3, 4], [4, 3], [5, 3], [3, 5], [4, 5], [5, 4]]); return { a, b, s: R.ent(1, 97) }; },
      consigne: d => h('span', { html: `La buse doit se placer à <b>${d.a} dm du robinet A</b> et à <b>${d.b} dm du robinet B</b>. Ouvre les deux compas au bon rayon, puis touche <b>tous</b> les points qui conviennent.` }),
      rendu({ d, zone, etat, ok, non, garder }) {
        const u = 34, A = [198, 190], B = [A[0] + 6 * u, 190], inter = (r, q) => { const x = (36 + r * r - q * q) / 12, y = Math.sqrt(Math.max(0, r * r - x * x)); return [[A[0] + x * u, A[1] - y * u], [A[0] + x * u, A[1] + y * u]]; }, [M, N] = inter(d.a, d.b), [I, J] = inter(d.b, d.a), al = E.hasard(d.s);
        const P = al.melange([[M, 1], [N, 1], [I, 0], [J, 0], [pol(...A, d.a * u, 168), 0], [pol(...B, d.b * u, 20), 0]]), nom = i => 'CDEFGH'[i]; etat.r = etat.r || [1, 1]; etat.p = etat.p || [];
        const fig = div('', 'figure compas'), val = [0, 1].map(() => h('output', { class: 'val' }));
        const peindre = () => { fig.innerHTML = svg('0 0 600 380', `<rect x="4" y="4" width="592" height="372" rx="20" fill="#f6e3bd"/>` + [[A, 0, '#b3262a'], [B, 1, '#1f6f8f']].map(([c, i, k]) => `<circle cx="${c[0]}" cy="${c[1]}" r="${etat.r[i] * u}" fill="${k}" fill-opacity=".1" stroke="${k}" stroke-width="4"/>`).join('') + seg(A, B, '#8a5a34', 3, 'stroke-dasharray="4 8"') + P.map(([q], i) => `<g class="point" data-p="${i}" role="button" tabindex="0" aria-pressed="${etat.p.includes(i)}" aria-label="Point ${nom(i)}"><circle cx="${q[0]}" cy="${q[1]}" r="19" fill="transparent"/>${etat.p.includes(i) ? `<circle cx="${q[0]}" cy="${q[1]}" r="16" fill="#ffc456" stroke="#3a170d" stroke-width="4"/>` : ''}<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#3a170d"/>${tx(q[0] + (q[0] < 300 ? -32 : 32), q[1] + 9, nom(i), 26, '#3a170d')}</g>`).join('') + pt(A, '#b3262a', 10) + tx(A[0] - 24, A[1] + 32, 'A', 30, '#b3262a') + pt(B, '#1f6f8f', 10) + tx(B[0] + 24, B[1] + 32, 'B', 30, '#1f6f8f'), 'Plateau avec les robinets A et B, deux cercles et six points'); val.forEach((v, i) => { v.textContent = `${etat.r[i]} dm`; }); };
        const clic = e => { const g = e.target.closest('.point'); if (!g || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); const i = +g.dataset.p; etat.p = etat.p.includes(i) ? etat.p.filter(x => x !== i) : [...etat.p, i]; U.sound('pop'); garder(); peindre(); const n = fig.querySelector(`[data-p="${i}"]`); if (e.type === 'keydown') n.focus(); };
        fig.addEventListener('click', clic); fig.addEventListener('keydown', clic);
        const regle = i => { const [m, q] = plusMoins(`rayon du compas ${'AB'[i]}`, s => { etat.r[i] = Math.max(1, Math.min(6, etat.r[i] + s)); U.sound('pop'); garder(); peindre(); }); return h('div', { class: 'pas p' + 'AB'[i] }, h('b', {}, `Compas en ${'AB'[i]}`), m, val[i], q); };
        zone.append(h('div', { class: 'deux large' }, fig, h('div', { class: 'zone' }, regle(0), regle(1), bouton('Verser le chocolat', () => { if (etat.r[0] !== d.a || etat.r[1] !== d.b) return non(`Le compas piqué en ${etat.r[0] !== d.a ? 'A' : 'B'} n’a pas le bon rayon.`); const bon = P.map((q, i) => q[1] ? i : -1).filter(i => i >= 0); if (!etat.p.length) return E.dire('Les cercles sont prêts. Touche maintenant les points qui conviennent.'); if (etat.p.some(i => !bon.includes(i))) return non('Un point qui convient est sur les deux cercles à la fois.'); if (etat.p.length < 2) return non('Ce point est bon, mais ce n’est pas le seul. Où les deux cercles se coupent-ils ?'); ok('Les deux points sont trouvés. Le bras vise juste !'); })))); peindre();
      },
      rappel: '<p>Tous les points situés à 3 cm de A sont sur le cercle de centre A et de rayon 3 cm.</p><p>Pour trouver les points à 3 cm de A <b>et</b> à 2 cm de B, on trace les deux cercles : les points cherchés sont à leurs intersections. Il y en a souvent deux.</p>',
      pouce: d => `<p>Ouvre le compas de ${d.a} dm en A et de ${d.b} dm en B. Les deux cercles se coupent en deux points.</p>`,
      solution(d) { const P = E.hasard(d.s).melange([1, 1, 0, 0, 0, 0]); return `<p>Compas en A : <b>${d.a} dm</b>. Compas en B : <b>${d.b} dm</b>. Points : <b>${P.map((q, i) => q ? 'CDEFGH'[i] : '').filter(Boolean).join(' et ')}</b>, là où les cercles se coupent.</p>`; },
      victoire: 'Pas une goutte à côté !', apres: 'Le bras verse sans trembler.'
    },
    {
      id: 'presse', ch: 7, titre: 'La presse à triangles', partie: 'Construire et reconnaître des triangles',
      tirage: R => { const ok1 = () => { const a = R.ent(4, 7), b = R.ent(3, 6), c = R.ent(Math.max(a, b), a + b - 1); return [a, b, c]; }, ko = () => { const a = R.ent(2, 4), b = R.ent(2, 5); return [a, b, a + b + R.ent(1, 3)]; }; return { L: R.melange([[ok1(), 1], [ko(), 0], R.ent(0, 1) ? [ok1(), 1] : [ko(), 0]]).map(([t, v]) => [R.melange(t), v]), T: R.melange(['isocèle', 'équilatéral', 'rectangle']) }; },
      consigne: 'La presse fabrique des moules avec trois baguettes de métal. Trie d’abord les lots de baguettes, puis donne un nom aux moules.',
      rendu(ctx) {
        const { d, zone, ok, bien, etat, garder } = ctx, o = ['possible', 'impossible'], bas = h('div', { class: 'zone' });
        const baguettes = t => `<svg viewBox="0 0 250 74" class="baguettes" role="img" aria-label="Baguettes de ${t.join(', ')} centimètres">${t.map((x, i) => `<rect x="58" y="${6 + i * 23}" width="${x * 15}" height="15" rx="7" fill="${['#d9824a', '#8fd9c4', '#f58fb0'][i]}" stroke="#2a120c" stroke-width="2"/>${tx(50, 19 + i * 23, x + ' cm', 17, '#fff6e6', 'end')}`).join('')}</svg>`;
        const mil = (a, b, k = 9) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k]; return seg([x - n[0], y - n[1]], [x + n[0], y + n[1]], '#ff9ac8', 4); };
        const tri = { 'isocèle': [[100, 14], [64, 124], [136, 124]], 'équilatéral': [[100, 16], [37, 125], [163, 125]], rectangle: [[46, 22], [46, 124], [168, 124]] };
        const moule = n => { const [A, B, D] = tri[n]; return `<svg viewBox="0 0 200 140" class="moule-t" role="img" aria-label="Triangle codé">${`<path d="M${A}L${B}L${D}Z" fill="#8a4f28" stroke="#ffe7b0" stroke-width="5" stroke-linejoin="round"/>`}${n === 'rectangle' ? `<path d="M46 104h20v20" fill="none" stroke="#ff9ac8" stroke-width="4"/>` : mil(A, B) + mil(A, D) + (n === 'équilatéral' ? mil(B, D) : '')}</svg>`; };
        const suite = () => { bas.append(p('Maintenant, regarde le codage de chaque moule et donne son nom.', 'etapes')); choix({ ...ctx, zone: bas }, d.T.map(n => [moule(n), ['isocèle', 'équilatéral', 'rectangle'], n]), 'Presser !', () => ok('Clac ! Trois moules tout neufs.'), 'Les petits traits marquent des côtés de même longueur, le carré marque un angle droit.', 'n'); montrer(bas); };
        const fige = choix(ctx, d.L.map(([t, v]) => [baguettes(t), o, o[v ? 0 : 1]]), 'Trier les baguettes', () => { etat.ok = true; garder(); bien('Bien trié !'); suite(); }, 'Compare la plus grande baguette à la somme des deux autres.'); zone.append(bas); if (etat.ok) { fige(); suite(); }
      },
      rappel: '<p>On peut construire un triangle si la plus grande longueur est plus petite que la somme des deux autres. 3 cm, 4 cm, 6 cm : 6 &lt; 3 + 4, c’est possible. 2 cm, 3 cm, 7 cm : 7 &gt; 2 + 3, c’est impossible.</p><p><b>Isocèle</b> : deux côtés de même longueur. <b>Équilatéral</b> : trois. <b>Rectangle</b> : un angle droit.</p>',
      pouce: d => `<p>${d.L.map(([t], i) => { const s = [...t].sort((a, b) => a - b); return `Lot ${i + 1} : compare ${s[2]} et ${s[0]} + ${s[1]}.`; }).join('<br>')}</p>`,
      solution: d => `<p>${d.L.map(([t, v], i) => { const s = [...t].sort((a, b) => a - b); return `Lot ${i + 1} (${t.join(', ')}) : ${s[2]} ${v ? '&lt;' : '&gt;'} ${s[0]} + ${s[1]}, <b>${v ? 'possible' : 'impossible'}</b>.`; }).join('<br>')}<br>Moules, dans l’ordre : <b>${d.T.join(', ')}</b>.</p>`,
      victoire: 'Givre range déjà les moules au frais.', apres: 'La presse monte et descend, sans rien écraser d’autre.'
    },
    {
      id: 'plateau', ch: 7, titre: 'Le plateau tournant', partie: 'Cercle, disque, rayon et diamètre',
      tirage: R => { const r = R.un([4, 6, 8, 10, 12]); return { r, q: r + R.un([-1, 1]), N: R.melange([0, 1, 2]) }; },
      consigne: d => h('span', { html: `Le plateau est un disque de centre O. Le segment [EF] mesure <b>${2 * d.r} dm</b>, et I est le milieu de [OA]. Complète la fiche du plateau.` }),
      rendu({ d, zone, etat, ok, non, garder }) {
        const O = [180, 165], r = 128, A = pol(...O, r, 62), Ef = pol(...O, r, 172), Ff = pol(...O, r, -8), Cc = pol(...O, r, 215), Dd = pol(...O, r, 300), I = [(O[0] + A[0]) / 2, (O[1] + A[1]) / 2], et = (q, n, a) => { const [x, y] = pol(...O, r + 20, a); return tx(x, y + 8, n, 26); };
        zone.append(h('div', { class: 'deux large' }, div(svg('0 0 360 330', `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="#f6e3bd" stroke="#d9824a" stroke-width="7"/>` + seg(Ef, Ff, '#1f6f8f', 5) + seg(O, A, '#b3262a', 5) + seg(Cc, Dd, '#7a3a9a', 5) + [O, A, Ef, Ff, Cc, Dd, I].map(q => pt(q, '#3a170d', 6)).join('') + tx(O[0] + 8, O[1] + 32, 'O', 26, '#3a170d') + tx(I[0] - 18, I[1] + 2, 'I', 26, '#3a170d') + et(A, 'A', 62) + et(Ef, 'E', 172) + et(Ff, 'F', -8) + et(Cc, 'C', 215) + et(Dd, 'D', 300), 'Disque de centre O, avec les segments [OA], [EF] et [CD]'), 'figure'), h('div', { class: 'zone', id: 'pl' })));
        const z = zone.querySelector('#pl'), V = [['[OA]', 'un rayon'], ['[EF]', 'un diamètre'], ['[CD]', 'une corde']], c = [nb('Longueur OA', { unite: 'dm' }), nb('Longueur OI', { unite: 'dm' })], bas = h('div', { class: 'zone' });
        const suite = () => { bas.append(ligne('OA =', c[0].el, 'et OI =', c[1].el)); valider(bas, c, [d.r, d.r / 2], 'Faire tourner le plateau', () => ok('Le plateau tourne rond !'), r => non(!r[0] ? '[OA] est un rayon : c’est la moitié du diamètre.' : 'I est le milieu de [OA] : OI est la moitié de OA.')); montrer(bas); };
        const fige = choix({ zone: z, etat, garder, non }, [...d.N.map(i => [V[i][0], V.map(v => v[1]), V[i][1]]), [`Un chocolat posé à ${d.q} dm de O`, ['sur le plateau', 'en dehors'], d.q <= d.r ? 'sur le plateau' : 'en dehors']], 'Vérifier', () => { etat.ok = true; garder(); suite(); }, 'Un diamètre passe par le centre. Un rayon part du centre.'); zone.append(bas); if (etat.ok) { fige(); suite(); }
      },
      rappel: '<p>Un <b>rayon</b> joint le centre à un point du cercle. Une <b>corde</b> joint deux points du cercle. Un <b>diamètre</b> est une corde qui passe par le centre : diamètre = 2 × rayon.</p><p>Le <b>disque</b> contient tous les points dont la distance au centre est inférieure ou égale au rayon.</p><p>Le <b>milieu</b> d’un segment le partage en deux longueurs égales.</p>',
      pouce: d => `<p>Le rayon est la moitié de ${2 * d.r} dm. Compare-le avec ${d.q} dm.</p>`,
      solution: d => `<p>[OA] : <b>un rayon</b>. [EF] : <b>un diamètre</b>. [CD] : <b>une corde</b>. À ${d.q} dm de O, le chocolat est <b>${d.q <= d.r ? 'sur le plateau' : 'en dehors'}</b>, car le rayon mesure ${d.r} dm. OA = <b>${d.r} dm</b> et OI = <b>${d.r / 2} dm</b>.</p>`,
      victoire: 'Les chocolats ne volent plus dans tous les sens.', apres: 'Le plateau tourne en douceur.'
    },
    /* ================= L’atelier des finitions : ch. 8 ================= */
    {
      id: 'balance', ch: 8, titre: 'La grande balance', partie: 'Fractions décimales et écriture à virgule',
      tirage: R => { const [u, v, w] = distincts(R, 3, 1, 8); return { a: [u, v, w], b: R.ent(12, 98), c: [R.ent(1, 9), R.ent(1, 9)] }; },
      consigne: d => h('span', { html: `Une tablette géante pèse ${frac(d.a[0] * 100 + d.a[1] * 10 + d.a[2], 100)} kg. Pose les bons poids sur l’autre plateau pour équilibrer la balance.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.w = etat.w || [0, 0, 0]; const but = d.a[0] * 100 + d.a[1] * 10 + d.a[2], V = [100, 10, 1], som = () => etat.w.reduce((a, x, i) => a + x * V[i], 0), fig = div('', 'figure balance'), val = V.map(() => h('output', { class: 'val' })); let fini = false;
        const peindre = () => { const e = som() - but, a = e === 0 ? 0 : Math.sign(e) * Math.min(9, 3 + Math.abs(e) / 40), k = Math.sin(a * Math.PI / 180) * 210, G = [90, 78 - k], D = [510, 78 + k]; const plat = ([x, y]) => seg([x, y], [x - 56, y + 84], '#e0ac44', 3) + seg([x, y], [x + 56, y + 84], '#e0ac44', 3) + `<path d="M${x - 70} ${y + 84}h140q-16 34-70 34t-70-34z" fill="#d9824a" stroke="#2a120c" stroke-width="4"/>`; let px = 0; const poids = etat.w.flatMap((n, i) => Array.from({ length: n }, () => i)).map((i, j) => { const w = [22, 15, 9][i], hh = [34, 24, 15][i], c = j % 14, l = Math.floor(j / 14); if (c === 0) px = 0; const q = `<rect x="${D[0] - 64 + px}" y="${D[1] + 82 - hh - l * 30}" width="${w - 1}" height="${hh}" rx="3" fill="${['#c3d0da', '#ffc456', '#ff9ac8'][i]}" stroke="#2a120c" stroke-width="2"/>`; px += w * .62; return q; }).join('');
          fig.innerHTML = svg('0 0 600 250', `<path d="M262 240L288 90h24l26 150z" fill="#e0ac44" stroke="#2a120c" stroke-width="4"/>` + seg(G, D, '#2a120c', 18) + seg(G, D, '#e0ac44', 11) + pt([300, 78], '#fff1d6', 14) + `<rect x="${G[0] - 46}" y="${G[1] + 34}" width="92" height="48" rx="6" fill="#7a4220" stroke="#2a120c" stroke-width="4"/>${[1, 2, 3].map(i => seg([G[0] - 46 + i * 23, G[1] + 36], [G[0] - 46 + i * 23, G[1] + 80], '#2a120c', 2)).join('')}` + plat(G) + poids + plat(D), e === 0 ? 'La balance est en équilibre' : 'La balance penche'); val.forEach((v, i) => { v.textContent = etat.w[i]; }); };
        const regle = i => { const [m, q] = plusMoins(['poids de 1 kg', 'poids d’un dixième', 'poids d’un centième'][i], s => { if (fini) return; etat.w[i] = Math.max(0, Math.min(9, etat.w[i] + s)); U.sound('pop'); garder(); peindre(); }); return h('div', { class: 'pas k' + i }, h('span', { html: ['<b>1 kg</b>', `<b>${frac(1, 10)} kg</b>`, `<b>${frac(1, 100)} kg</b>`][i] }), m, val[i], q); };
        const bas = h('div', { class: 'zone' }), suite = () => { fini = true; bt.remove(); const c = [nb('Masse de la tablette', { large: 4, unite: 'kg' }), nb('Deuxième écriture', { large: 4 }), nb('Troisième écriture', { large: 4 })]; bas.append(p('Équilibre ! Écris maintenant ces nombres avec une virgule, pour l’écran de la balance.', 'etapes'), h('div', { class: 'ligne grand' }, h('span', { html: `${frac(but, 100)} =` }), c[0].el, h('span', { html: `${frac(d.b, 10)} =` }), c[1].el, h('span', { html: `${d.c[0]} + ${frac(d.c[1], 100)} =` }), c[2].el)); valider(bas, c, [but / 100, d.b / 10, d.c[0] + d.c[1] / 100], 'Afficher', () => ok('L’écran s’allume : tout est juste !'), r => non(!r[0] ? 'Compte tes poids : les unités avant la virgule, puis les dixièmes, puis les centièmes.' : !r[1] ? 'Un zéro au dénominateur : un chiffre après la virgule.' : `${d.c[1]} centièmes, et aucun dixième : il faut un zéro juste après la virgule.`)); montrer(bas); };
        const bt = bouton('Vérifier l’équilibre', () => { if (som() === but) { etat.ok = true; garder(); bien('La balance est en équilibre.'); suite(); } else non(som() > but ? 'C’est trop lourd.' : `Ce n’est pas assez. Dans ${but} centièmes, combien y a-t-il de fois 100 centièmes ?`); });
        zone.append(fig, h('div', { class: 'trois' }, regle(0), regle(1), regle(2)), bt, bas); peindre(); if (etat.ok) suite();
      },
      rappel: `<p>1 unité = 10 dixièmes = 100 centièmes.</p><p>${frac(235, 100)} = 2 + ${frac(3, 10)} + ${frac(5, 100)} = 2,35.</p><p>Le nombre de chiffres après la virgule est égal au nombre de zéros du dénominateur : ${frac(37, 10)} = 3,7 et 3 + ${frac(7, 100)} = 3,07.</p>`,
      pouce: d => `<p>${d.a.join('')} centièmes = ${d.a[0]} unités + ${d.a[1]} dixièmes + … centièmes.</p>`,
      solution: d => `<p>Poids : <b>${d.a[0]}</b> de 1 kg, <b>${d.a[1]}</b> d’un dixième, <b>${d.a[2]}</b> d’un centième. Écritures : <b>${fr((d.a[0] * 100 + d.a[1] * 10 + d.a[2]) / 100)}</b> ; <b>${fr(d.b / 10)}</b> ; <b>${fr(d.c[0] + d.c[1] / 100)}</b>.</p>`,
      victoire: 'Au centième près ! Réglisse est impressionné.', apres: 'La balance est d’une précision redoutable.'
    },
    {
      id: 'triage', ch: 8, titre: 'Le tapis fou', partie: 'Comparer des nombres décimaux',
      tirage: R => { const a = R.ent(1, 7), b = R.ent(3, 6), L = (a * 10 + b) * 100; return { L, V: R.melange([L - 1, L - 50, a * 1000 + b * 10, L - 200 + 90, L - 300, L + 10, L + 100, L + 5, L + 250, (a + 1) * 1000 + 20]) }; },
      consigne: d => h('span', { html: `Chaque boîte doit peser <b>${fr(d.L / 1000)} kg</b>. Trie les dix boîtes qui passent : trop légère ou trop lourde ?` }),
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.f = etat.f || []; const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, piste = h('div', { class: 'piste' }), compte = p('', 'etapes'); let file = d.V.map((_, i) => i).filter(i => !etat.f.includes(i)), boite = null, anim = null;
        const dire = () => { compte.textContent = `Boîtes triées : ${etat.f.length} sur 10`; };
        const passer = () => { dire(); if (!file.length) return; const i = file[0]; boite = h('div', { class: 'colis c' + i % 4 }, `${fr(d.V[i] / 1000)} kg`); piste.replaceChildren(boite); anim = null; if (!calme) { anim = boite.animate([{ left: '-130px' }, { left: '100%' }], { duration: 11000, easing: 'linear' }); anim.onfinish = () => { if (!boite.isConnected) return; file.push(file.shift()); passer(); }; } else boite.style.left = 'calc(50% - 60px)'; };
        const tri = g => { if (!file.length || !boite || boite.dataset.ok) return; const i = file[0], bon = d.V[i] < d.L === (g === 0); if (!bon) return non(`${fr(d.V[i] / 1000)} ou ${fr(d.L / 1000)} ? Compare d’abord les unités, puis les dixièmes, puis les centièmes.`); boite.dataset.ok = 1; if (anim) { anim.onfinish = null; anim.pause(); } etat.f.push(i); file.shift(); garder(); U.sound('good'); dire(); const b = boite, fin = () => file.length ? passer() : ok('Dix boîtes bien triées. Le tapis ralentit enfin !'); if (calme) return fin(); b.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${g ? 70 : -70}px,120px) rotate(${g ? 40 : -40}deg) scale(.5)`, opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' }).onfinish = fin; };
        zone.append(compte, piste, h('div', { class: 'bacs' }, h('button', { class: 'tuile bac0', type: 'button', onclick: () => tri(0) }, h('b', {}, '<'), ` moins de ${fr(d.L / 1000)} kg`), h('button', { class: 'tuile bac1', type: 'button', onclick: () => tri(1) }, h('b', {}, '>'), ` plus de ${fr(d.L / 1000)} kg`))); passer();
      },
      rappel: '<p>On compare d’abord les parties entières. Si elles sont égales, on compare les dixièmes, puis les centièmes, puis les millièmes.</p><p>5,46 &lt; 5,6 car 5,46 &lt; 5,60. Un nombre avec plus de chiffres n’est pas forcément plus grand !</p>',
      pouce: d => `<p>Écris la limite avec trois chiffres après la virgule : ${fr(d.L / 1000)} = ${Math.floor(d.L / 1000)},${String(d.L % 1000).padStart(3, '0')}.</p>`,
      solution: d => `<p>Moins de ${fr(d.L / 1000)} kg : <b>${d.V.filter(v => v < d.L).sort((a, b) => a - b).map(v => fr(v / 1000)).join(' ; ')}</b>.<br>Plus de ${fr(d.L / 1000)} kg : <b>${d.V.filter(v => v > d.L).sort((a, b) => a - b).map(v => fr(v / 1000)).join(' ; ')}</b>.</p>`,
      victoire: 'Ouf ! Le tapis a retrouvé un rythme raisonnable.', apres: 'Les boîtes défilent une par une, bien sagement.'
    },
    {
      id: 'glaceuse', ch: 8, titre: 'La glaceuse de précision', partie: 'Droite graduée et encadrement',
      tirage: R => { const a = R.ent(1, 8), [x, y] = distincts(R, 2, 2, 8), c = R.un([2, 3, 4, 6, 7, 8]), e = R.ent(2, 9), f = R.ent(1, 8), g = R.ent(1, 9); return { a, x, y, c, e: [e, f, g] }; },
      consigne: 'La buse glisse le long de la règle. Place-la exactement au-dessus de chaque repère demandé.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; const BUT = [[d.a * 100, 10, d.a * 100 + d.x * 10], [d.a * 100 + d.y * 10, 1, d.a * 100 + d.y * 10 + d.c]], fig = div('', 'figure'), cur = h('input', { type: 'range', min: 0, max: 10, step: 1, value: 0, class: 'glisse', 'aria-label': 'Position de la buse' }), t = p('', 'etapes grand');
        const peindre = () => { const [o, k] = BUT[etat.n], i = +cur.value, X = j => 50 + j * 50; fig.innerHTML = svg('0 0 600 190', `<rect x="16" y="96" width="568" height="66" rx="8" fill="#fff8e6" stroke="#d9824a" stroke-width="5"/>` + Array.from({ length: 11 }, (_, j) => seg([X(j), 98], [X(j), j % 10 ? j === 5 ? 120 : 114 : 126], '#3a170d', j % 10 ? 3 : 5)).join('') + tx(X(0), 152, fr(o / 100), 26, '#7a2a1a') + tx(X(10), 152, fr((o + 10 * k) / 100), 26, '#7a2a1a') + `<g><rect x="${X(i) - 26}" y="6" width="52" height="42" rx="8" fill="#a9b7c2" stroke="#2a120c" stroke-width="4"/><path d="M${X(i) - 20} 48h40l-13 32h-14z" fill="#f58fb0" stroke="#2a120c" stroke-width="4"/><path d="M${X(i)} 82v12" stroke="#ff6b9d" stroke-width="6" stroke-linecap="round"/></g>`, `Règle graduée de ${fr(o / 100)} à ${fr((o + 10 * k) / 100)}`); t.innerHTML = `Repère ${etat.n + 1} sur 2 : place la buse sur <b>${fr(BUT[etat.n][2] / 100)}</b>.`; };
        const bas = h('div', { class: 'zone' }), suite = () => { fig.remove(); cur.remove(); t.remove(); bt.remove(); const [e, f, g] = d.e, c = [nb('Plus petit, au dixième', { large: 3 }), nb('Plus grand, au dixième', { large: 3 })]; bas.append(p('Dernier réglage : encadre ce nombre par les deux dixièmes les plus proches.', 'etapes'), h('div', { class: 'ligne grand' }, c[0].el, h('b', {}, `< ${fr((e * 100 + f * 10 + g) / 100)} <`), c[1].el)); valider(bas, c, [(e * 10 + f) / 10, (e * 10 + f + 1) / 10], 'Glacer', () => ok('Un glaçage d’une précision parfaite !'), () => non('Un seul chiffre après la virgule de chaque côté, et un dixième d’écart entre les deux.')); montrer(bas); };
        cur.addEventListener('input', () => { U.sound('pop'); peindre(); });
        const bt = bouton('Poser le glaçage', () => { const [o, k, b] = BUT[etat.n]; if (o + cur.value * k !== b) return non(etat.n ? `Entre ${fr(o / 100)} et ${fr((o + 10) / 100)}, chaque petit intervalle vaut 0,01.` : `Entre ${d.a} et ${d.a + 1}, chaque petit intervalle vaut 0,1.`); etat.n++; garder(); if (etat.n < 2) { bien('Parfait. On zoome !'); cur.value = 0; peindre(); } else { bien('Quelle précision !'); suite(); } });
        zone.append(t, fig, cur, bt, bas); if (etat.n < 2) peindre(); else suite();
      },
      rappel: '<p>Entre 2 et 3, si l’unité est partagée en 10, chaque petit intervalle vaut 0,1. Entre 2,3 et 2,4, chaque petit intervalle vaut 0,01.</p><p><b>Encadrer</b> 4,38 au dixième : 4,3 &lt; 4,38 &lt; 4,4.</p>',
      pouce: d => `<p>Premier repère : ${d.x} petits intervalles après ${d.a}. Deuxième : ${d.c} petits intervalles après ${fr(d.a + d.y / 10)}.</p>`,
      solution: d => `<p>Repère 1 : <b>${fr(d.a + d.x / 10)}</b>, à la ${d.x}ᵉ graduation après ${d.a}. Repère 2 : <b>${fr((d.a * 100 + d.y * 10 + d.c) / 100)}</b>, à la ${d.c}ᵉ graduation. Encadrement : <b>${fr((d.e[0] * 10 + d.e[1]) / 10)}</b> &lt; ${fr((d.e[0] * 100 + d.e[1] * 10 + d.e[2]) / 100)} &lt; <b>${fr((d.e[0] * 10 + d.e[1] + 1) / 10)}</b>.</p>`,
      victoire: 'Du grand art. On dirait de la dentelle.', apres: 'La glaceuse dessine des arabesques.'
    },
    /* ================= L’orgue ================= */
    {
      id: 'orgue', ch: 8, titre: 'Le grand orgue mécanique', partie: 'Les quatre chapitres réunis',
      tirage: R => { const H = R.ent(15, 19), m = 5 * R.ent(7, 10), u = 5 * R.ent(5, 9), v = R.ent(2, 6), t = R.ent(2, 4), n = R.ent(5, 9), r = R.ent(3, 9) * 5, k = R.ent(2, 8); return { H, m, u, v, t, n, r, O: R.melange([k * 10, k * 100, k * 100 + 50, k * 100 + 5]) }; },
      consigne: 'Gratin la souris a grignoté les cartons perforés qui donnent le rythme à l’usine. Recalcule les trois réglages, puis remets les cartons dans l’ordre.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const c = [nb('Durée du morceau', { unite: 'min' }), nb('Nombre de notes', { unite: 'notes' }), nb('Diamètre', { unite: 'cm', large: 3 })], bas = h('div', { class: 'zone' }), F = d.H * 60 + d.m, q = ['#d9433f', '#8fd9c4', '#b48be8'];
        const L = [`Le concert va de <b>${hm(F)}</b> à <b>${hm(F + d.u)}</b>. Il dure`, `L’orgue joue <b>${d.v * d.t} notes en ${d.t} secondes</b>, toujours à la même vitesse. En <b>${d.n} secondes</b>, il joue`, `Le tambour est un cylindre : sa base est un disque de <b>${d.r} cm de rayon</b>. Son diamètre est`];
        const suite = () => { etat.o = []; const o = h('div', { class: 'cartons' }), b = d.O.map((v, i) => h('button', { class: 'carton-p', type: 'button', 'aria-label': `Carton ${fr(v / 1000)}`, onclick: () => { if (etat.o.includes(i)) etat.o = etat.o.filter(x => x !== i); else etat.o.push(i); U.sound('pop'); peindre(); } })), peindre = () => b.forEach((e, i) => { const n = etat.o.indexOf(i); e.setAttribute('aria-pressed', String(n >= 0)); e.innerHTML = `<span>${fr(d.O[i] / 1000)}</span><i>${n >= 0 ? n + 1 : ''}</i>`; }); o.append(...b); peindre();
          bas.append(p('Glisse les cartons dans l’orgue, du plus petit nombre au plus grand : touche-les dans l’ordre croissant.', 'etapes'), o, bouton('Actionner l’orgue', () => { if (etat.o.length < 4) return E.dire('Il reste un carton à placer.'); if (etat.o.every((x, i) => !i || d.O[etat.o[i - 1]] < d.O[x])) return ok('Les soufflets se gonflent… L’orgue se réveille !'); etat.o = []; peindre(); non('Ajoute des zéros à la fin pour avoir trois chiffres après la virgule partout, puis compare.'); })); montrer(bas); };
        zone.append(h('div', { class: 'reglages' }, ...L.map((t, i) => h('div', { style: `--c:${q[i]}` }, h('span', { html: t }), c[i].el))));
        const bt = valider(zone, c, [d.u, d.v * d.n, 2 * d.r], 'Régler l’orgue', () => { etat.ok = true; garder(); bt.remove(); bien('Les trois réglages sont bons !'); suite(); }, r => non(!r[0] ? 'Le concert : compte les minutes jusqu’à l’heure ronde, puis la suite.' : !r[1] ? 'Les notes : combien en 1 seconde ?' : 'Le diamètre est le double du rayon.'));
        zone.append(bas); if (etat.ok) { [d.u, d.v * d.n, 2 * d.r].forEach((v, i) => { c[i].i.value = fr(v); c[i].marque(true); }); bt.remove(); suite(); }
      },
      rappel: '<p>Durée = fin − début, en passant par l’heure ronde.</p><p>Proportionnalité : on peut revenir à 1, puis multiplier.</p><p>Diamètre = 2 × rayon.</p><p>Pour ranger des nombres décimaux, on compare les unités, puis les dixièmes, puis les centièmes, puis les millièmes.</p>',
      pouce: d => `<p>Concert : ${60 - d.m} min jusqu’à ${d.H + 1} h. Notes : ${d.v * d.t} ÷ ${d.t} en 1 seconde. Cartons : ${d.O.map(v => `0,${String(v).padStart(3, '0')}`).join(' ; ')}.</p>`,
      solution: d => `<p>Durée : <b>${d.u} min</b>. Notes : <b>${d.v * d.n}</b>. Diamètre : <b>${2 * d.r} cm</b>. Ordre : <b>${[...d.O].sort((a, b) => a - b).map(v => fr(v / 1000)).join(' &lt; ')}</b>.</p>`,
      victoire: 'Écoute ! Toute l’usine joue ensemble.', apres: 'L’orgue joue à pleins tuyaux.'
    }
  ];

  /* ---------- Le bon de commande : l’élève choisit son chocolat ---------- */
  const LIEUX = ['feves', 'melanges', 'moules', 'finitions', 'orgue'], ici = () => E.etat().lieu, reste = l => (ATELIERS[l] || []).filter(z => !FAIT(z));
  const bon = () => {
    if (FAIT('commande')) { const c = E.etat().detail.choix; return E.dire(`Ta commande : un chocolat ${E.PARFUMS[c.parfum][0].toLowerCase()}, en forme de ${E.FORMES[c.forme][0].toLowerCase()}, avec ${{ noisettes: 'des noisettes', fraises: 'des fraises', dragees: 'des dragées', or: 'des étoiles en or' }[c.deco]}.`); }
    const c = { forme: 'coeur', parfum: 'lait', deco: 'noisettes' }, vue = div('', 'apercu'), peindre = () => { vue.innerHTML = svg('-80 -80 160 160', E.choco(4, c, 0, -4, 1.35), 'Ton chocolat'); gr.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(c[b.dataset.k] === b.dataset.v))); };
    const rang = (k, titre, O) => h('div', { class: 'rang' }, h('b', {}, titre), h('div', { class: 'barre' }, ...Object.entries(O).map(([v, n]) => h('button', { class: 'tuile', type: 'button', 'data-k': k, 'data-v': v, onclick: () => { c[k] = v; U.sound('pop'); peindre(); } }, Array.isArray(n) ? n[0] : n))));
    const gr = h('div', { class: 'rangs' }, rang('forme', 'La forme', E.FORMES), rang('parfum', 'Le chocolat', E.PARFUMS), rang('deco', 'Le décor', E.DECOS));
    const corps = h('div', { class: 'corps commande' }, p('Bienvenue à la chocolaterie Tourneboule ! Chaque apprenti fabrique son propre chocolat. À quoi ressemblera le tien ?', 'consigne'), h('div', { class: 'deux large' }, vue, gr), bouton('Lancer la fabrication', async () => { E.etat().detail.choix = c; E.fermer(); E.dessiner(); E.dire('C’est parti ! Oh… Vous entendez ? L’orgue de l’usine joue n’importe quoi !'); await E.cine({ id: 'alarme' }); E.marquer('commande'); E.dessiner(); E.ambiance && E.ambiance(); E.noter('chaine', 'La chaîne de fabrication', '<p>Ton chocolat traverse quatre ateliers : fèves, mélanges, moules, finitions. Répare les trois machines d’un atelier, dans l’ordre que tu veux, pour ouvrir la porte du suivant. L’orgue mécanique, au bout, commande toute l’usine.</p>'); E.dire('Panne générale ! Les machines suivent la musique de l’orgue, et l’orgue est devenu fou. Le chocolat déborde ! Répare d’abord les trois machines de cet atelier : l’horloge, les sacs et le torréfacteur.'); }));
    E.fenetre('Bon de commande', 'Chocolaterie Tourneboule', corps, 'e-commande'); peindre(); vue.scrollIntoView({ block: 'nearest' });
  };

  /* ---------- Suite d’une réparation : quand l’atelier est complet, le chocolat avance ---------- */
  const SUITES = {
    feves: 'Les fèves sont grillées à point, et elles tombent dans ton moule. Écoute : le tuba et les cordes sont revenus ! La porte des mélanges est ouverte, à droite.',
    melanges: 'Ton chocolat coule dans le moule. La clarinette et l’accordéon jouent de nouveau ! Direction l’atelier des moules.',
    moules: 'Démoulé, et sans une fissure ! Les clochettes tintent. Il ne reste plus qu’à le décorer : en route pour les finitions.',
    finitions: 'Ton chocolat est magnifique ! La flûte a repris sa mélodie. Mais l’orgue peut encore tout dérégler : va le réparer, à droite.'
  };
  const avancer = async id => { const l = LIEUX.find(a => (ATELIERS[a] || []).includes(id)); if (!l) return; const n = reste(l).length; if (n || FAIT('fini-' + l)) { const e = ENIGMES.find(q => q.id === id); return E.dire(`${e.victoire} Encore ${n} machine${s_(n)} à réparer ici.`); } E.marquer('fini-' + l); E.dessiner(); await E.cine({ id: 'etape-' + l }); E.dire(SUITES[l]); };
  ENIGMES.forEach(e => { e.besoin = () => FAIT('commande') ? null : 'Tout marche bien ! Remplis d’abord ton bon de commande, accroché au mur.'; e.suite = () => e.id === 'orgue' ? E.cine({ id: 'fete' }).then(E.gagner) : avancer(e.id); });

  /* ---------- Les découvertes ---------- */
  const img = n => `<img src="${E.IMG[n]}" alt="">`, FICHES = {
    galilee: ['Galilée', '1564 – 1642', img('galilee'), 'Ce savant italien a étudié le pendule : chaque aller-retour dure presque le même temps.', 'En 1656, le Néerlandais Christiaan Huygens s’en est servi pour construire la première horloge à pendule. Regarde celle de l’atelier !'],
    bigben: ['Big Ben', 'Londres, 1859', img('bigben'), 'Big Ben est le surnom de la grande cloche de cette tour. On l’utilise aussi pour parler de la tour et de son horloge.', 'Chaque cadran mesure environ 7 m de diamètre. La grande aiguille fait le tour en 60 minutes, comme sur une montre !'],
    cacao: ['Le cacaoyer', 'Amérique tropicale', img('cacao'), 'Ses gros fruits, les cabosses, contiennent quelques dizaines de fèves. C’est avec elles que l’on fait le chocolat.', 'Chez les Aztèques, les fèves de cacao servaient aussi de monnaie.'],
    tablette: ['La première tablette', 'Bristol, 1847', img('tablette'), 'Pendant des siècles, le chocolat se buvait. En 1847, l’entreprise anglaise Fry vend la première tablette à croquer.', 'Combien de carrés sur celle-ci ? Compte une rangée, puis multiplie.'],
    fondu: ['Pourquoi ça fond ?', 'Température', img('fondu'), 'Le beurre de cacao fond vers 34 °C. Or, l’intérieur du corps est à environ 37 °C.', 'Voilà pourquoi le chocolat fond dans la bouche, mais pas sur la table !'],
    stonehenge: ['Stonehenge', 'Angleterre, il y a environ 4 500 ans', img('stonehenge'), 'Ces énormes pierres ont été dressées en cercle, sur une trentaine de mètres de diamètre.', 'Pour tracer un si grand cercle, une corde et un piquet suffisent : la corde, c’est le rayon.'],
    soleil: ['La Pierre du Soleil', 'Mexico, vers 1500', img('soleil'), 'Ce disque sculpté par les Aztèques mesure environ 3,60 m de diamètre et pèse plus de 20 tonnes.', 'Les anneaux qui l’entourent sont des cercles de même centre.'],
    compas: ['Le compas', 'Antiquité', img('compas'), 'Le compas garde toujours le même écartement : tous les points qu’il trace sont à la même distance du centre.', 'Le mathématicien grec Euclide construisait ses figures avec seulement une règle et un compas.'],
    maestlin: ['Michael Mästlin', '1550 – 1631', img('maestlin'), 'Astronome allemand, il a été le professeur de Johannes Kepler.', 'En 1597, il a écrit à Kepler une valeur à virgule liée au nombre d’or : environ 0,6180340. C’est l’un des premiers calculs connus de ce nombre.'],
    disme: ['La Disme', 'Simon Stevin, 1585', svg('0 0 92 72', E.dessinDisme, 'Page de La Disme'), 'Dans ce petit livre, Simon Stevin, né à Bruges, explique comment calculer avec les nombres décimaux.', 'La virgule n’existait pas encore : pour 3,75, il écrivait 3⓪7①5②. Le 7 est au rang 1, les dixièmes, et le 5 au rang 2, les centièmes.'],
    tchaikovski: ['Piotr Ilitch Tchaïkovski', '1840 – 1893', img('tchaikovski'), 'Ce compositeur russe a écrit la musique du ballet Casse-Noisette, créé en 1892.', 'Au royaume des friandises, l’une des danses s’appelle « Le Chocolat » !']
  };
  const nbF = () => Object.keys(FICHES).filter(f => FAIT('f-' + f)).length, NF = Object.keys(FICHES).length, nbS = () => [1, 2, 3, 4, 5].filter(i => FAIT('sucre' + i)).length;
  const fiche = id => () => { const [n, d, im, a, b] = FICHES[id]; E.marquer('f-' + id); U.sound('pop'); E.fenetre(n, d, h('div', { class: 'corps fiche-savoir' }, div(im), h('div', {}, p(a), p(b), p(`Découvertes : ${nbF()} sur ${NF}`, 'etapes'))), 'e-fiche'); };
  const sucre = n => () => { E.bruitage('souris'); const g = document.querySelector(`.scene [data-z="sucre${n}"]`), fin = () => { E.marquer('sucre' + n); E.dessiner(); E.dire(`Attrapée ! Souris en sucre : ${nbS()} sur 5.${nbS() === 5 ? ' Toute la famille est réunie !' : ''}`); }; if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return fin(); g.style.pointerEvents = 'none'; g.animate([{ transform: 'none' }, { transform: 'translate(30px,-50px)', offset: .25 }, { transform: 'translate(70px,0)', offset: .5 }, { transform: 'translate(130px,-60px)', offset: .75 }, { transform: 'translate(190px,0)', opacity: 0 }], { duration: 800, fill: 'forwards' }).onfinish = fin; };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Heures', 'Heures et durées', ATELIERS.feves], ['Proportionnalité', 'Notion de proportionnalité', ATELIERS.melanges], ['Cercle, triangles', 'Distance, cercle et triangles', ATELIERS.moules], ['Décimaux', 'Fractions décimales et nombres décimaux', ATELIERS.finitions]];
  const cours = () => { let n = Math.max(0, Math.min(3, LIEUX.indexOf(ici()))); const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); v(); } }, t)), v = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); page.scrollTop = 0; };
    v(); E.fenetre('Carnet de cours', 'Gratuit, à relire quand tu veux', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* ---------- Bandeau : le chocolat qui se fabrique et les voyants de l’atelier ---------- */
  let signe = '';
  const bandeau = (el, S) => {
    const c = S.detail.choix, st = Math.max(0, Math.min(4, E.stade() - 1)), L = ATELIERS[S.lieu] || ['orgue'], cle = JSON.stringify([c, st, L.map(FAIT), S.lieu, FAIT('commande')]); if (cle === signe && el.firstChild) return; signe = cle; el.className = 'pieces chaine';
    el.replaceChildren(h('button', { class: 'mon-choco', type: 'button', title: 'Ton chocolat', 'aria-label': `Ton chocolat, étape ${st} sur 4`, html: svg('-62 -62 124 124', c ? E.choco(st, c, 0, -2, 1) : tx(0, 22, '?', 70), ''), onclick: bon }), h('span', { class: 'voyants', role: 'img', 'aria-label': `Machines réparées ici : ${L.filter(FAIT).length} sur ${L.length}` }, ...L.map(z => h('i', { class: FAIT(z) || !FAIT('commande') ? 'on' : '' }))));
  };

  /* ---------- Les lieux ---------- */
  const NOM = { pointeuse: 'l’horloge pointeuse', sacs: 'les étiquettes des sacs', four: 'le torréfacteur', doseur: 'le doseur', pompe: 'la pompe', pupitre: 'le pupitre', bras: 'le bras verseur', presse: 'la presse à triangles', plateau: 'le plateau tournant', balance: 'la balance', triage: 'le trieur', glaceuse: 'la glaceuse' };
  const LIEU = {
    feves: ['La salle des fèves', () => !FAIT('commande') ? 'Bonjour, je suis Toco ! Bienvenue à la chocolaterie Tourneboule. Remplis ton bon de commande, accroché au mur, et on y va.' : reste('feves').length ? 'La salle des fèves. Ici, tout est une question de minutes.' : 'La salle des fèves tourne à merveille.'],
    melanges: ['La salle des mélanges', () => reste('melanges').length ? 'La salle des mélanges ! Lait, sucre, cacao : chaque recette a ses proportions.' : 'Les mélanges sont onctueux. Tout va bien ici.'],
    moules: ['L’atelier des moules', () => reste('moules').length ? 'L’atelier des moules. Sors ton compas : ici, tout est affaire de cercles et de triangles.' : 'Les moules sont parfaits. Rien ne déborde.'],
    finitions: ['L’atelier des finitions', () => reste('finitions').length ? 'Les finitions ! Ici, on travaille au centième près.' : 'Les finitions sont impeccables.'],
    orgue: ['La salle de l’orgue', () => 'Voilà l’orgue mécanique, le cerveau de l’usine. Et voilà Gratin, la bouche pleine de carton…']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  let enVoyage = false;
  const va = (l, s) => () => { const i = LIEUX.indexOf(l); if (s > 0 && !FAIT('fini-' + ici())) { U.sound('bad'); const r = reste(ici()); return E.dire(FAIT('commande') ? `La porte est bloquée. Il reste à réparer : ${r.map(z => NOM[z]).join(', ')}.` : 'Patience ! Remplis d’abord ton bon de commande.'); } if (enVoyage) return; const m = document.querySelector('.scene .moule'), premier = !E.vu(LIEUX[i]); E.bruitage('porte'); const fin = () => { enVoyage = false; E.aller(l, true); E.dire(LIEU[l][1]()); }; if (!m || matchMedia('(prefers-reduced-motion: reduce)').matches || !premier) return fin(); enVoyage = true; m.animate([{ transform: 'none' }, { transform: `translateX(${s * 620}px)` }], { duration: 850, easing: 'ease-in', fill: 'forwards' }).onfinish = fin; };
  const jouer = (z, f, t) => () => { if (E.musique(z, f)) { E.marquer('m-' + z); E.dire(t); } else E.dire(U.muted ? 'Le son est coupé : remets-le avec le bouton en haut.' : 'Silence… Touche-le encore pour réécouter.'); };
  const conseil = a => dit(() => { const r = reste(ici()); return !FAIT('commande') ? a[0] : r.length ? `${a[1]} Il reste à réparer : ${r.map(z => NOM[z]).join(', ')}.` : a[2]; });
  const jouet = (b, t) => () => { E.bruitage(b); E.dire(t); };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/6e/ch${String(num).padStart(2, '0')}` });
  let propose = 0;

  E.demarrer({
    id: '6e-p2', titre: 'Panique à la chocolaterie', sur: 'Escape game de maths · 6e, période 2', minutes: 30, depart: 'feves', retour: '../../index.html#/6e', pieces: [],
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Pralinés', numero: 'Numéro de commande', partie: 'Commande', commencer: 'Entrer dans l’usine', reprendre: 'Reprendre la fabrication', nouvelle: 'Nouvelle commande', fin: 'livrée', jauge: 'Débordement', reserve: 'Temps avant le débordement', secours: 'Ça déborde', apres: 'l’usine a débordé', carnet: 'Carnet', but: 'But', bientot: 'Le chocolat monte ! Plus que 5 minutes avant le débordement. Les rappels de cours sont gratuits.', vide: 'Ça déborde ! Nous avons du chocolat jusqu’aux genoux. Continue, on peut encore sauver l’usine !' },
    histoire: ['Ton premier jour à la chocolaterie Tourneboule commence bien : tu vas fabriquer le chocolat de tes rêves.', 'Mais l’orgue mécanique qui commande les machines devient fou, et le chocolat déborde ! Répare chaque atelier pour faire avancer ton chocolat, avant que l’usine ne soit noyée.'],
    affiche: E.affiche, guide: { nom: 'Toco', img: E.IMG.toucan }, piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }], fond: () => 'usine',
    objectif: () => `Fabriquer ton chocolat : répare les trois machines de chaque atelier (fèves, mélanges, moules, finitions), puis l’orgue. Tu es ici : ${LIEU[ici()][0]}. Découvertes : ${nbF()} sur ${NF}. Souris en sucre attrapées : ${nbS()} sur 5.`,
    lignes: () => [['Découvertes', `${nbF()} sur ${NF}`], ['Souris en sucre', `${nbS()} sur 5`]],
    parcours: `<p>L’élève choisit d’abord son chocolat (bon de commande), puis avance d’atelier en atelier : fèves (ch. 5), mélanges (ch. 6), moules (ch. 7), finitions (ch. 8), et enfin l’orgue. Dans un atelier, les trois machines se réparent dans n’importe quel ordre. ${NF} découvertes et 5 souris en sucre sont facultatives.</p>`,
    lieux: Object.fromEntries(LIEUX.map(l => [l, { nom: LIEU[l][0], parole: LIEU[l][1], decor: () => { if (!FAIT('commande') && !propose) { propose = 1; setTimeout(() => { propose = 0; if (!FAIT('commande') && document.body.classList.contains('jeu') && !document.querySelector('.voile, .passer')) bon(); }, 1600); } return E.DECORS[l](); } }])),
    zones: {
      feves: { pointeuse: O('pointeuse'), sacs: O('sacs'), four: O('four'), bon, sifflet: jouet('sifflet', 'Tuuut tuuut ! C’est l’heure de la pause. Ah non, pas encore.'), droite: va('melanges', 1), hamster: conseil(['Noisette : « Bienvenue, apprenti ! Ta fiche de commande est accrochée au mur. »', 'Noisette : « Mes pauvres fèves ! »', 'Noisette : « Mes fèves sont sauvées ! File aux mélanges, la porte est à droite. »']), 't-galilee': fiche('galilee'), 't-bigben': fiche('bigben'), 't-cacao': fiche('cacao'), sucre1: sucre(1) },
      melanges: { doseur: O('doseur'), pompe: O('pompe'), pupitre: O('pupitre'), piano: jouer('piano', 'choco/piano.mp3', 'Un piano mécanique : il lit les notes dans un rouleau de papier troué. Il joue le Maple Leaf Rag, de Scott Joplin (1899).'), gauche: va('feves', -1), droite: va('moules', 1), chat: conseil(['', 'Caramel : « Ma recette ! Il y en a jusque dans mes moustaches. »', 'Caramel : « Un délice. Ton chocolat attend son moule, à droite. »']), 't-tablette': fiche('tablette'), 't-fondu': fiche('fondu'), sucre2: sucre(2) },
      moules: { bras: O('bras'), presse: O('presse'), plateau: O('plateau'), boite: jouer('boite', 'choco/boite.mp3', 'La boîte à musique joue « Ah ! vous dirai-je, maman ». Mozart en a écrit douze variations vers 1781.'), gauche: va('melanges', -1), droite: va('finitions', 1), givre: conseil(['', 'Givre : « Brrr ! Enfin, non : il fait trop chaud, tout fond ! »', 'Givre : « Démoulé, tout beau, tout froid. Aux finitions ! »']), 't-stonehenge': fiche('stonehenge'), 't-soleil': fiche('soleil'), 't-compas': fiche('compas'), sucre3: sucre(3) },
      finitions: { balance: O('balance'), triage: O('triage'), glaceuse: O('glaceuse'), bonbons: jouet('bonbons', 'Cling, cling, cling ! Un bonbon rouge. Garde-le pour la fin.'), gauche: va('moules', -1), droite: va('orgue', 1), mouton: conseil(['', 'Réglisse : « Rien ne sort d’ici sans mon accord. »', 'Réglisse : « Contrôle qualité réussi. Va calmer cet orgue, maintenant. »']), 't-maestlin': fiche('maestlin'), 't-disme': fiche('disme'), sucre4: sucre(4) },
      orgue: { orgue: O('orgue'), gratin: dit('Gratin : « Je croyais que c’était du gruyère, avec tous ces trous ! Pardon… Je te rends les cartons. » Touche l’orgue pour le réparer.'), panda: dit('Pipo : « Chaque machine que tu as réparée a rendu son instrument à l’orchestre. Il ne manque plus que l’orgue ! »'), casse: dit('Un casse-noisette au garde-à-vous. Il ne sert à rien, mais il a beaucoup d’allure.'), cloche: jouet('cloche', 'Ding ! La cloche d’or sonne quand un chocolat est terminé.'), gauche: va('finitions', -1), 't-tchaikovski': fiche('tchaikovski'), sucre5: sucre(5) }
    },
    chapitres: [ch(5, 'Heures et durées'), ch(6, 'Notion de proportionnalité'), ch(7, 'Distance, cercle et triangles'), ch(8, 'Fractions décimales et nombres décimaux')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Maîtres chocolatiers', mot: 'votre chocolat est un chef-d’œuvre, et l’usine brille.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Chocolatiers confirmés', mot: 'l’usine est sauvée, et votre chocolat est superbe.' },
      { si: b => b.reste > 0, nom: 'Apprentis chocolatiers', mot: 'le chocolat est réussi, avec un peu d’aide.' },
      { si: () => true, nom: 'Sauveteurs en chocolat', mot: 'du chocolat jusqu’aux genoux, mais l’usine est sauvée.' }
    ]
  });
})(window.MJ);
