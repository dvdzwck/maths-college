/* Deux lampes au centre de la Terre · 4e, période 1 (chapitres 1 à 4).
   Déroulement : deux explorateurs séparés par un mur de roche descendent côte à côte. L’élève passe la lampe de l’un à l’autre : ce que l’un répare ou découvre
   débloque l’autre, et les portes demandent un indice lu de chaque côté. Au centre de la Terre, le mur disparaît et ils se retrouvent.
   Nombres relatifs = ch. 1, nombres premiers = ch. 2, racine carrée = ch. 3, Pythagore = ch. 4.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, serie } = E, FAIT = E.fait, C = E.COUL, fr = E.fr;
  /* Tous les sons sont faits pour ce jeu (outil sons-terre.py) */
  E.bruits(Object.fromEntries(['lampes', 'treuil', 'pierres', 'cristal-casse', 'double-porte', 'dalles', 'lucioles', 'racines', 'hauban', 'echelle', 'gouvernail', 'soupapes', 'gerbe', 'descente', 'chute-eau', 'sortie', 'passer', 'indice', 'porte', 'alerte', 'nessie'].map(n => [n, `terre/${n}.mp3`])));
  E.familles({ cristal: 'terre/f-cristal.mp3', pierre: 'terre/f-pierre.mp3', bois: 'terre/f-bois.mp3', eau: 'terre/f-eau.mp3' }, () => [['bois', 'pierre'], ['cristal', 'pierre'], ['bois', 'eau'], ['eau', 'pierre'], ['cristal', 'pierre']][(E.etat() ? niv() : 1) - 1]);
  const LB = 32 * 60 / 72;
  E.fonds(Object.fromEntries(['a1', 'b1', 'a2', 'b2', 'a3', 'b3', 'a4', 'b4', 'centre', 'urgence'].map(n => [n, [`terre/fond-${n}.mp3`, LB, 1]])));
  const fond = S => S.reste <= 300 && S.reste > 0 && S.lieu !== 'centre' ? 'urgence' : S.lieu;
  const MORCEAUX = { litho: 'terre/maman.mp3', conque: 'terre/largo.mp3', orgue: 'terre/bach.mp3' };

  /* ---------- Petits outils ---------- */
  const div = (html, cl = '') => h('div', { class: cl, html }), pp = (html, cl = 'etapes') => h('p', { class: cl, html });
  const V = s => `<i class="var">${s}</i>`, s_ = n => n > 1 ? 's' : '', mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const rc = a => `<span class="rac">√<span>${a}</span></span>`, par = n => n < 0 ? `(${fr(n)})` : fr(n), prod = L => L.map((n, i) => i || n < 0 ? par(n) : fr(n)).join(' × ');
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#fff', w = 4, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const rect = (a, b, w, k, f, plus = '') => `<rect x="${a}" y="${b}" width="${w}" height="${k}" fill="${f}" ${plus}/>`;
  const poly = (L, f, c = '#120d14', w = 3, plus = '') => `<path d="M${L.map(q => q.map(z => +z.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 3, ...o });
  /* Case pour un nombre relatif : le bouton ± change le signe (utile sur tablette) */
  const rel = (label, o = {}) => { const c = nb(label, o); c.el.prepend(h('button', { class: 'signe-pm', type: 'button', title: 'Changer de signe', 'aria-label': 'Changer de signe : ' + label, onclick: () => { if (c.i.readOnly) return; const v = c.i.value.trim(); c.i.value = /^[-−–]/.test(v) ? v.slice(1) : '−' + v.replace(/^\+/, ''); c.i.classList.remove('faux'); U.sound('pop'); c.i.focus(); } }, '±')); return c; };
  const ligne = (...p) => h('div', { class: 'ligne grand' }, ...p.filter(q => q != null).map(q => typeof q === 'string' ? h('span', { html: q }) : q.el || q));
  const net = t => String(t).replace(/^\s*\+/, '').replace(/\s*(m²|m2|min|minutes?|m)\s*$/i, '');
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.replace(/[-−]/, '').trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(net(c.v), vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? (b.remove(), oui()) : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); setTimeout(() => { if (zone.isConnected && cs[0] && matchMedia('(pointer:fine)').matches) cs[0].i.focus({ preventScroll: true }); }, 30); return b; };
  /* Une ligne de tuiles où un nouveau choix remplace le dernier */
  const tuiles = (opts, f, { cl = '' } = {}) => { let c = null; const b = opts.map((o, i) => h('button', { class: 'tuile ' + cl, type: 'button', 'aria-pressed': 'false', html: o, onclick: () => { c = i; U.sound('pop'); b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(j === i)); }); if (f) f(i); } })); return { el: h('div', { class: 'barre-choix' }, ...b), b, get v() { return c; }, faux() { if (c != null) { b[c].classList.add('faux'); b[c].setAttribute('aria-pressed', 'false'); } c = null; }, fige() { b.forEach((e, j) => { e.disabled = true; if (j === c) e.classList.add('ok'); }); } }; };
  /* Étapes successives : chaque étape s’ajoute sous la précédente et la partie reprend à la bonne étape */
  const etapes = (ctx, L) => { const { etat, zone, garder } = ctx; etat.e = etat.e || 0; const suite = () => { const z = h('div', { class: 'zone etape' }); zone.append(z); L[etat.e](z, t => { z.querySelectorAll('input,button').forEach(b => { b.disabled = true; }); etat.e++; garder(); if (t) ctx.bien(t); if (etat.e < L.length) suite(); }); E.typo(z); if (etat.e) z.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; return suite; };
  const deux = (a, b) => h('div', { class: 'deux large' }, a, b);
  const vu = id => FAIT('i-' + id);
  /* Ce que chaque explorateur voit : deux cartouches, une par côté du mur */
  const voit = (a, b) => h('div', { class: 'voit' }, h('div', { class: 'cote zoe' }, h('b', {}, 'Zoé voit'), div(a)), h('div', { class: 'cote otto' }, h('b', {}, 'Otto voit'), div(b)));

  /* ---------- Nombres premiers ---------- */
  const PREM = n => n > 1 && ![2, 3, 5, 7].some(p => p < n && n % p === 0), plusPetit = n => [2, 3, 5, 7, 11, 13].find(p => n % p === 0);
  const facteurs = n => { const L = []; for (let p = 2; n > 1; p++) while (n % p === 0) { L.push(p); n /= p; } return L; };
  const puiss = n => { const F = facteurs(n); return [...new Set(F)].map(p => { const e = F.filter(q => q === p).length; return e > 1 ? `${p}<sup>${e}</sup>` : p; }).join(' × '); };

  /* ---------- Triangle rectangle avec ses carrés ; t = [bas, hauteur, oblique] ---------- */
  const triangle = (b, k, { txt = [], carres = [], coul = ['#7cc8ff', '#a6d84a', '#ffce5c'], clic = false, max = 150, plus = '' } = {}) => {
    const u = max / Math.max(b, k), B = b * u, H = k * u, A = [0, 0], Q = [B, 0], S = [0, -H], n = [H, -B];
    const c1 = [[0, 0], [B, 0], [B, B], [0, B]], c2 = [[0, 0], [0, -H], [-H, -H], [-H, 0]], c3 = [S, Q, [Q[0] + n[0], Q[1] + n[1]], [S[0] + n[0], S[1] + n[1]]], tout = [...c1, ...c2, ...c3], x0 = Math.min(...tout.map(q => q[0])) - 14, y0 = Math.min(...tout.map(q => q[1])) - 14, W = Math.max(...tout.map(q => q[0])) + 14 - x0, K = Math.max(...tout.map(q => q[1])) + 14 - y0, mi = L => [L.reduce((t, q) => t + q[0], 0) / 4, L.reduce((t, q) => t + q[1], 0) / 4];
    const car = (L, i) => poly(L, coul[i] + '33', coul[i], 3) + (carres[i] ? tx(mi(L)[0], mi(L)[1] + 9, carres[i], 25, coul[i]) : '');
    const cote = (P1, P2, i, dx, dy) => `<g ${clic ? `data-cote="${i}" role="button" tabindex="0" aria-label="Côté ${txt[i]}"` : ''}>${seg(P1, P2, coul[i], 9)}${clic ? seg(P1, P2, 'transparent', 44) : ''}${txt[i] ? tx((P1[0] + P2[0]) / 2 + dx, (P1[1] + P2[1]) / 2 + dy, txt[i], 24, '#fff', 'middle', 'stroke="#120d14" stroke-width="6" paint-order="stroke"') : ''}</g>`;
    return svg(`${x0.toFixed(1)} ${y0.toFixed(1)} ${W.toFixed(1)} ${K.toFixed(1)}`, car(c1, 0) + car(c2, 1) + car(c3, 2) + poly([A, Q, S], '#fff2d6', '#120d14', 3) + `<path d="M0 -18H18V0" fill="none" stroke="#120d14" stroke-width="3"/>` + cote(A, Q, 0, 0, -10) + cote(A, S, 1, 34, 8) + cote(S, Q, 2, n[0] * .2, n[1] * .2 + 8) + plus, `Triangle rectangle ; côtés : ${txt.join(', ')}`, 'tri'); };
  const TRIP = [[6, 8, 10], [8, 6, 10], [12, 5, 13], [5, 12, 13], [3, 4, 5], [4, 3, 5]];

  const ENIGMES = [
    /* ================= Niveau 1 : nombres relatifs ================= */
    {
      id: 'signaux', ch: 1, cote: 'a', titre: 'Le tableau des lampes', partie: 'Signe d’un produit',
      tirage: R => { const B = [[2, 5, 3], [2, 3, 4], [5, 2, 7], [3, 2, 2, 5], [4, 5, 2], [1, 10, 6], [3, 3, 2], [2, 2, 2, 5]], L = R.melange(B).slice(0, 4), K = R.melange([1, 2, 3, R.un([2, 3])]); return { P: L.map((f, i) => { const k = Math.min(K[i], f.length), o = R.melange(f.map((_, j) => j)).slice(0, k); return f.map((v, j) => o.includes(j) ? -v : v); }), q: R.ent(0, 3) }; },
      consigne: 'Chaque lampe est reliée à un produit. Chaque facteur négatif agit comme un interrupteur : il change le signe. Trouve le signe de chaque produit, sans le calculer.',
      rendu(ctx) {
        const { d, non, ok, garder, etat } = ctx, sg = L => L.reduce((a, b) => a * b, 1) > 0 ? 0 : 1;
        etapes(ctx, [(z, suite) => {
          etat.c = etat.c || {};
          const T = d.P.map((L, i) => { const t = tuiles(['+', '−'], k => { etat.c[i] = k; garder(); }, { cl: 'sig' }); if (etat.c[i] != null) t.b[etat.c[i]].click(); return t; });
          z.append(h('div', { class: 'produits' }, ...d.P.map((L, i) => h('div', { class: 'produit' }, div(L.map((n, j) => `<span class="${n < 0 ? 'neg' : ''}">${j || n < 0 ? par(n) : fr(n)}</span>`).join(' × '), 'facteurs'), T[i].el))));
          z.append(bouton('Basculer les interrupteurs', () => { if (T.some(t => t.v == null)) return E.dire('Donne un signe à chaque lampe.'); const f = T.map((t, i) => t.v === sg(d.P[i]) ? -1 : i).filter(i => i >= 0); if (!f.length) return suite('Les quatre signes sont justes. Encore un réglage !'); const k = d.P[f[0]].filter(n => n < 0).length; f.forEach(i => { T[i].faux(); delete etat.c[i]; }); garder(); non(`${f.length} signe${s_(f.length)} à revoir. Exemple : ${prod(d.P[f[0]])} contient ${k} facteur${s_(k)} négatif${s_(k)}, c’est un nombre ${k % 2 ? 'impair' : 'pair'}.`); }));
        }, (z, suite) => {
          const L = d.P[d.q], v = L.reduce((a, b) => a * b, 1), c = rel('Valeur du produit');
          z.append(pp('Le cadran principal demande la valeur exacte de ce produit :'), ligne(prod(L) + ' =', c)); valider(z, [c], [v], 'Allumer', () => { suite(); ok('Clac ! Toutes les lampes des deux galeries s’allument.'); }, () => non(E.egal(net(c.v), -v) ? 'La valeur est bonne, mais pas le signe.' : 'D’abord le signe, puis multiplie les nombres sans leurs signes. Regroupe ceux qui font 10.'));
        }])();
      },
      rappel: '<p>Pour multiplier des nombres relatifs, on trouve d’abord le <b>signe</b>, puis on multiplie les distances à zéro.</p><p>Nombre <b>pair</b> de facteurs négatifs : produit <b>positif</b>. Nombre <b>impair</b> : produit <b>négatif</b>.</p><p>(−2) × 5 × (−3) : deux facteurs négatifs, donc c’est positif : 30.</p>',
      pouce: d => `<p>${d.P.map((L, i) => `Lampe ${i + 1} : ${L.filter(n => n < 0).length} facteur(s) négatif(s)`).join('<br>')}</p>`,
      solution: d => `<p>${d.P.map(L => `${prod(L)} est <b>${L.reduce((a, b) => a * b, 1) > 0 ? 'positif (+)' : 'négatif (−)'}</b>`).join('<br>')}<br>${prod(d.P[d.q])} = <b>${fr(d.P[d.q].reduce((a, b) => a * b, 1))}</b></p>`,
      victoire: 'Otto : « De la lumière ! Il y en a aussi de mon côté. Merci Zoé ! »', apres: 'Le tableau électrique alimente les deux galeries.'
    },
    {
      id: 'treuil', ch: 1, cote: 'b', titre: 'Le treuil de la cabine n° 2', partie: 'Multiplier et diviser des nombres relatifs',
      tirage: R => { const v = R.un([10, 20, 30]); return { v, a: R.ent(3, 5), p: R.ent(2, 4), m: R.un([6, 8, 9]) }; },
      besoin: () => !FAIT('signaux') ? 'Le moteur du treuil n’a pas de courant. Les fils passent à travers le mur : c’est du côté de Zoé qu’il faut chercher.' : !vu('plaque') ? 'À quelle vitesse descend ce treuil ? Otto n’a rien pour le lire ici. Passe la lampe à Zoé : il y a une plaque de son côté.' : null,
      consigne: d => h('span', { html: `Zoé a lu la plaque : <b>${fr(-d.v)} m par minute</b>. Le signe moins veut dire que la cabine descend. En ce moment, elle est à l’altitude 0, notre point de départ.` }),
      rendu(ctx) {
        const { d, non, ok, etat } = ctx, fig = div('', 'figure gaine'), droite = h('div', { class: 'zone' }); ctx.zone.append(deux(fig, droite));
        const Y = t => 150 + t * 34, dess = (t, L = []) => { fig.innerHTML = svg('0 0 420 500', rect(0, 0, 420, 500, '#171019', 'rx="16"') + rect(196, 10, 78, 480, '#2a1f28') + seg([0, 150], [420, 150], '#ffce5c', 3, 'stroke-dasharray="10 8"') + tx(120, 143, '0 m : départ', 25, '#ffce5c') + Array.from({ length: 14 }, (_, i) => i - 4).map(i => seg([188, Y(i)], [204, Y(i)], '#cdbfae', 3)).join('') + L.map(([m, a]) => tx(182, Y(m) + 7, a, 27, '#fff', 'end') + seg([196, Y(m)], [274, Y(m)], '#fff', 2, 'opacity=".5"') + tx(284, Y(m) + 7, m === 0 ? 'maintenant' : m > 0 ? `dans ${m} min` : `il y a ${-m} min`, 25, '#cdbfae', 'start')).join('') + `<g style="transform:translateY(${Y(t) - 150}px)" class="cab">${rect(206, 128, 58, 44, '#ff9a5c', 'rx="6" stroke="#120d14" stroke-width="4"')}${rect(216, 136, 38, 18, '#fff3c0', 'rx="3"')}</g>` + seg([235, 10], [235, Y(t) - 22], '#cdb88e', 3), 'Le puits, gradué en minutes'); };
        const faits = () => [[0, ''], ...(etat.e > 0 ? [[d.a, fr(-d.a * d.v) + ' m']] : []), ...(etat.e > 1 ? [[-d.p, '+' + d.p * d.v + ' m']] : [])];
        const pas = (txt, avant, apres, v, t, aide, bravo) => (z, suite) => { dess(0, faits()); const c = rel(txt); z.append(pp(txt), ligne(avant, c, apres)); valider(z, [c], [v], 'Vérifier', () => { suite(bravo); dess(t, faits()); }, () => non(E.egal(net(c.v), -v) ? 'Attention au signe ! ' + aide : aide)); };
        etapes({ ...ctx, zone: droite }, [
          pas(`Où sera la cabine <b>dans ${d.a} minutes</b> ?`, `${d.a} × (${fr(-d.v)}) =`, 'm', -d.a * d.v, d.a, 'Deux nombres de signes contraires : le produit est négatif. Elle descend, donc elle sera plus bas.', 'Oui, elle sera plus bas.'),
          pas(`Où était-elle <b>il y a ${d.p} minutes</b> ?`, `(${fr(-d.p)}) × (${fr(-d.v)}) =`, 'm', d.p * d.v, -d.p, 'Deux nombres négatifs : le produit est positif. Avant, elle était plus haut !', 'Moins par moins donne plus : avant, elle était plus haut.'),
          (z, suite) => { dess(0, faits()); const c = rel('Nombre de minutes'); z.append(pp(`Le fond du puits est à <b>${fr(-d.m * d.v)} m</b>. Combien de minutes de descente ?`), ligne(`(${fr(-d.m * d.v)}) ÷ (${fr(-d.v)}) =`, c, 'min')); valider(z, [c], [d.m], 'Lancer le treuil', () => { suite(); dess(d.m, [...faits(), [d.m, fr(-d.m * d.v) + ' m']]); ok('Le treuil démarre. Au fond du puits, direction le centre de la Terre !'); }, () => non(E.egal(net(c.v), -d.m) ? 'Moins divisé par moins donne plus : une durée de descente est positive.' : `Combien de fois ${d.v} dans ${d.m * d.v} ?`)); }
        ])();
      },
      rappel: '<p><b>Même signe</b> : le produit (ou le quotient) est positif. <b>Signes contraires</b> : il est négatif.</p><p>4 × (−15) = −60. (−4) × (−15) = 60. (−60) ÷ (−15) = 4.</p>',
      pouce: d => `<p>Sans les signes : ${d.a} × ${d.v} = ${d.a * d.v} ; ${d.p} × ${d.v} = ${d.p * d.v} ; ${d.m * d.v} ÷ ${d.v} = ${d.m}. Il reste à trouver chaque signe.</p>`,
      solution: d => `<p>Dans ${d.a} min : <b>${fr(-d.a * d.v)} m</b>. Il y a ${d.p} min : <b>${d.p * d.v} m</b>. Durée : <b>${d.m} min</b>.</p>`,
      victoire: 'Otto : « Accroche-toi ! Chacun dans sa cabine, et on descend ensemble ! »', apres: 'Le treuil a fait son travail.'
    },
    /* ================= Niveau 2 : arithmétique ================= */
    {
      id: 'premiers', ch: 2, cote: 'b', titre: 'Les pierres suspendues', partie: 'Reconnaître un nombre premier',
      tirage: R => { const P = R.melange([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61]).slice(0, 5), N = R.melange([9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 63, 77]); N.splice(R.ent(0, 9), 0, 1); return { c: [...P, 2].map((p, i) => R.melange([p, i === 5 ? 45 : N[2 * i], i === 5 ? 1 : N[2 * i + 1] === 1 ? 55 : N[2 * i + 1]])) }; },
      consigne: 'Otto doit traverser le vide. Seules les pierres qui portent un nombre premier tiennent bon. Avance de gauche à droite, une colonne à la fois.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; etat.k = etat.k || []; const B = [], g = h('div', { class: 'pierres' }, ...d.c.map((col, i) => h('div', { class: 'colonne' }, ...col.map(n => { const b = h('button', { class: 'pierre', type: 'button', 'aria-label': `Colonne ${i + 1}, pierre ${n}`, onclick: () => {
          if (i !== etat.n) return E.dire(`Otto peut seulement sauter sur la colonne ${etat.n + 1}.`);
          if (PREM(n)) { etat.n++; garder(); U.sound('pop'); maj(); if (etat.n === d.c.length) ok('Otto est de l’autre côté ! Et il a trouvé une pioche.'); else if (n === 2) bien('2 est premier : c’est même le seul nombre premier pair.'); }
          else { etat.k.push(i + ',' + n); garder(); maj(); non(n === 1 ? '1 n’est pas premier : il n’a qu’un seul diviseur.' : `${n} = ${plusPetit(n)} × ${n / plusPetit(n)} : il n’est pas premier. La pierre s’effrite !`); } } }, String(n)); B.push([b, i, n]); return b; }))));
        const maj = () => B.forEach(([b, i, n]) => { const casse = etat.k.includes(i + ',' + n); b.classList.toggle('cassee', casse); b.classList.toggle('sur', i < etat.n && PREM(n)); b.classList.toggle('ici', i === etat.n && !casse); b.disabled = casse || i < etat.n; });
        maj(); zone.append(g, pp('Un nombre de ce tableau qui n’est pas premier est divisible par 2, 3, 5 ou 7 (sauf 1).', 'petit'));
      },
      rappel: '<p>Un <b>nombre premier</b> a exactement deux diviseurs : 1 et lui-même. 1 n’est pas premier. 2 est le seul nombre premier pair.</p><p>Par 3 : la somme des chiffres est un multiple de 3. 51 → 5 + 1 = 6, donc 51 = 3 × 17.</p><p>Par 5 : le nombre finit par 0 ou 5. Par 7 : pense à la table, 49 = 7 × 7 et 77 = 7 × 11.</p>',
      pouce: d => `<p>À éviter, car multiples de 3 : ${[...new Set(d.c.flat().filter(n => n % 3 === 0))].sort((a, b) => a - b).join(', ')}.</p>`,
      solution: d => `<p>Le chemin : <b>${d.c.map(c => c.find(PREM)).join(', ')}</b></p>`,
      victoire: 'Otto : « J’ai trouvé une pioche ! Je te la passe par la fente. Attention la tête ! »', apres: 'Le chemin des nombres premiers brille encore.'
    },
    {
      id: 'facteurs', ch: 2, cote: 'a', titre: 'Le grand cristal', partie: 'Décomposer en facteurs premiers',
      tirage: R => { const n = R.un([60, 84, 90, 140, 150, 180, 210]), F = facteurs(n), oui = R.un([6, 10, 14, 15, 21, 30, 35, 12].filter(q => n % q === 0)), nonL = R.melange([8, 16, 22, 26, 27, 33, 25, 49].filter(q => n % q)).slice(0, 2); return { n, oui, t: R.melange([oui, ...nonL]), F }; },
      besoin: () => FAIT('premiers') ? null : 'Zoé frappe du poing : rien. Il lui faudrait une pioche. Otto en voit une, de l’autre côté du vide…',
      consigne: d => `Un cristal ne se brise que par ses facteurs premiers. Frappe avec le bon numéro : ${d.n} sera divisé à chaque coup, jusqu’à 1.`,
      rendu(ctx) {
        const { d, non, ok, etat, garder, bien } = ctx;
        etapes(ctx, [(z, suite) => {
          etat.f = etat.f || []; const col = div('', 'colonne-div'), val = () => etat.f.reduce((a, p) => a / p, d.n), gros = div('', 'gros-cristal');
          const maj = () => { let n = d.n; const L = etat.f.map(p => { const t = `<tr><td>${n}</td><th>${p}</th></tr>`; n /= p; return t; }); col.innerHTML = `<table>${L.join('')}<tr><td class="reste">${n}</td><th>${n === 1 ? '' : '?'}</th></tr></table>`; gros.innerHTML = svg('0 0 240 260', E.cristal(70, 250, 120 + n / d.n * 60, 50, -14, 'v') + E.cristal(170, 250, 110 + n / d.n * 60, 50, 15, 'v') + E.cristal(120, 252, 130 + n / d.n * 110, 90, 0, 'b') + tx(118, 190, n, 46, '#fff', 'middle', 'stroke="#2a1460" stroke-width="9" paint-order="stroke"'), `Cristal ${n}`); };
          const cps = h('div', { class: 'barre-choix' }, ...[2, 3, 5, 7].map(p => h('button', { class: 'tuile coup', type: 'button', 'aria-label': `Frapper avec ${p}`, html: `<img src="${E.IMG.pioche}" alt=""> ÷ ${p}`, onclick: () => { const n = val(); if (n % p) return non(p === 2 ? `${n} est impair : il n’est pas divisible par 2.` : p === 3 ? `La somme des chiffres de ${n} est ${String(n).split('').reduce((a, c) => a + +c, 0)} : ce n’est pas un multiple de 3.` : p === 5 ? `${n} ne finit ni par 0 ni par 5.` : `${n} n’est pas dans la table de 7.`); etat.f.push(p); garder(); U.sound('pop'); maj(); if (val() === 1) suite(`${d.n} = ${[...etat.f].sort((a, b) => a - b).join(' × ')}. Le cristal est fendu !`); else bien(`${n} ÷ ${p} = ${n / p}.`); } })));
          maj(); z.append(deux(gros, h('div', { class: 'zone' }, col, cps)));
        }, (z, suite) => {
          const t = tuiles(d.t.map(String)); z.append(pp(`Dernier coup ! Sans poser de division, trouve le nombre qui <b>divise</b> ${d.n}. Ses facteurs doivent tous être dans :`), ligne(`${d.n} = ${puiss(d.n)}`), t.el, bouton('Frapper', () => { if (t.v == null) return E.dire('Choisis un nombre.'); const q = d.t[t.v]; if (q === d.oui) { t.fige(); suite(); ok(`${q} = ${facteurs(q).join(' × ')} : tous ses facteurs y sont. Le cristal éclate !`); } else { t.faux(); non(`${q} = ${facteurs(q).join(' × ')} : il manque au moins un de ces facteurs dans ${d.n}.`); } }));
        }])();
      },
      rappel: '<p>Tout nombre entier à partir de 2 s’écrit comme un <b>produit de facteurs premiers</b>, d’une seule façon (à l’ordre près).</p><p>On divise par 2 tant que c’est possible, puis par 3, puis par 5, puis par 7… jusqu’à obtenir 1. 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.</p><p>Un nombre divise 60 si tous ses facteurs premiers sont dans cette liste : 15 = 3 × 5, oui ; 9 = 3 × 3, non.</p>',
      pouce: d => `<p>Commence par ÷ ${d.F[0]}. Il faut ${d.F.length} coups en tout.</p>`,
      solution: d => `<p>${d.n} = <b>${d.F.join(' × ')}</b>. Nombre qui divise ${d.n} : <b>${d.oui}</b>.</p>`,
      victoire: 'Zoé : « Le cristal s’est ouvert ! Il est rempli de petits cristaux bleus. »', apres: 'Le grand cristal est brisé. Des cristaux bleus brillent à l’intérieur.'
    },
    {
      id: 'lots', ch: 2, cote: 'ab', titre: 'La double porte', partie: 'Diviseurs communs et décompositions',
      tirage: R => { const [g, m, n] = R.un([[6, 5, 7], [14, 3, 5], [30, 3, 5], [15, 3, 7], [12, 3, 5], [21, 3, 5], [10, 3, 7], [20, 2, 3], [6, 7, 11], [10, 5, 7]]), i = R.ent(0, 1); return { g, a: g * (i ? m : n), b: g * (i ? n : m) }; },
      besoin: () => !FAIT('premiers') || !FAIT('facteurs') ? 'Deux plateaux, un de chaque côté du mur. Il faut des cristaux bleus chez Zoé et des cristaux rouges chez Otto.' : !vu('bleus') ? 'Il faut compter les cristaux bleus, dans le grand cristal brisé, du côté de Zoé.' : !vu('rouges') ? 'Il faut compter les cristaux rouges, au bout du chemin de pierres, du côté d’Otto.' : null,
      consigne: 'Range tous les cristaux dans des sacs identiques, sans en laisser un seul. La porte s’ouvre si le nombre de sacs est le plus grand possible.',
      rendu(ctx) {
        const { d, non, ok, etat, garder } = ctx, A = facteurs(d.a), B = facteurs(d.b); ctx.zone.append(voit(`<b class="n">${d.a}</b> cristaux bleus`, `<b class="n">${d.b}</b> cristaux rouges`));
        etapes(ctx, [(z, suite) => {
          etat.p = etat.p || []; let main = null; const mk = (L, c) => L.map((p, i) => h('button', { class: 'brique ' + c, type: 'button', 'aria-pressed': 'false', 'aria-label': `Facteur ${p}, ${c === 'bl' ? 'cristaux bleus' : 'cristaux rouges'}`, onclick: () => clic(c, i) }, String(p))), ba = mk(A, 'bl'), bb = mk(B, 'ro');
          const clic = (c, i) => { U.sound('pop'); if (!main || main[0] === c) main = [c, i]; else { const ia = c === 'bl' ? i : main[1], ib = c === 'bl' ? main[1] : i; main = null; if (A[ia] === B[ib]) { etat.p.push([ia, ib]); garder(); } else non(`${A[ia]} et ${B[ib]} sont différents. Associe deux facteurs égaux.`); } maj(); };
          const maj = () => { ba.forEach((b, i) => { const u = etat.p.some(q => q[0] === i); b.disabled = u; b.classList.toggle('uni', u); b.setAttribute('aria-pressed', String(!!main && main[0] === 'bl' && main[1] === i)); }); bb.forEach((b, i) => { const u = etat.p.some(q => q[1] === i); b.disabled = u; b.classList.toggle('uni', u); b.setAttribute('aria-pressed', String(!!main && main[0] === 'ro' && main[1] === i)); }); };
          const lg = (n, L) => h('div', { class: 'ligne grand' }, h('span', {}, `${n} =`), ...L.flatMap((b, i) => i ? [h('span', {}, '×'), b] : [b]));
          z.append(pp('Associe les facteurs premiers <b>communs</b> : touche un facteur de la première ligne, puis le même dans la seconde.'), lg(d.a, ba), lg(d.b, bb), bouton('J’ai tous les facteurs communs', () => { const v = etat.p.reduce((t, q) => t * A[q[0]], 1); if (v === d.g) return suite(`Facteurs communs : ${etat.p.map(q => A[q[0]]).sort((a, b) => a - b).join(' et ')}.`); non('Il reste au moins une paire de facteurs égaux à associer.'); })); maj();
        }, (z, suite) => {
          const c = [nb('Nombre de sacs'), nb('Cristaux bleus par sac'), nb('Cristaux rouges par sac')]; z.append(pp('Le nombre de sacs est le <b>produit des facteurs communs</b>. Ce qui reste donne le contenu de chaque sac.'), ligne('Sacs :', c[0]), ligne('Dans chaque sac :', c[1], 'bleus et', c[2], 'rouges'));
          valider(z, c, [d.g, d.a / d.g, d.b / d.g], 'Poser les sacs', () => { suite(); ok(`${d.g} sacs identiques. Les deux plateaux s’équilibrent, la porte tourne !`); }, r => non(!r[0] ? 'Multiplie entre eux les facteurs que tu as associés.' : `Divise ${!r[1] ? d.a : d.b} par ${d.g}, ou multiplie les facteurs qui n’ont pas été associés.`));
        }])();
      },
      rappel: '<p>Pour trouver le <b>plus grand diviseur commun</b> de deux nombres, on les décompose en facteurs premiers, puis on multiplie tous les facteurs <b>communs</b>.</p><p>60 = 2 × 2 × 3 × 5 et 84 = 2 × 2 × 3 × 7. Facteurs communs : 2, 2 et 3. Le plus grand diviseur commun est 2 × 2 × 3 = 12.</p>',
      pouce: d => `<p>Il y a ${facteurs(d.g).length} facteurs communs. L’un d’eux est ${facteurs(d.g).at(-1)}.</p>`,
      solution: d => `<p>${d.a} = ${facteurs(d.a).join(' × ')} et ${d.b} = ${facteurs(d.b).join(' × ')}.<br>Facteurs communs : ${facteurs(d.g).join(' × ')} = <b>${d.g} sacs</b>, avec <b>${d.a / d.g}</b> bleus et <b>${d.b / d.g}</b> rouges dans chacun.</p>`,
      victoire: 'Zoé : « Elle s’ouvre ! Derrière, chacun son toboggan. On se retrouve plus bas ! »', apres: 'La double porte est ouverte.'
    },
    /* ================= Niveau 3 : racine carrée ================= */
    {
      id: 'carres', ch: 3, cote: 'a', titre: 'Le bassin aux dalles', partie: 'Carrés parfaits et racines carrées',
      tirage: R => ({ L: R.melange([...R.melange([4, 5, 6, 7, 8, 9, 11, 12]).slice(0, 2).map(n => n * n), R.un([400, 900, 1600, 2500]), R.un([.25, .36, .49, .81])]) }),
      consigne: 'Chaque dalle est un carré, et son aire est gravée dessus. Pour passer, Zoé doit donner la longueur du côté de chaque dalle.',
      rendu({ d, zone, ok, non }) {
        const r = d.L.map(Math.sqrt).map(v => Math.round(v * 10) / 10), c = d.L.map((a, i) => nb(`Côté de la dalle d’aire ${fr(a)} m²`, { unite: 'm' }));
        zone.append(h('div', { class: 'dalles' }, ...d.L.map((a, i) => h('div', { class: 'dalle-b' }, div(svg('0 0 160 160', rect(12, 12, 136, 136, '#6f9a8c', 'rx="6" stroke="#dffbee" stroke-width="4"') + rect(20, 20, 120, 120, '#86b3a3', 'rx="4"') + tx(80, 76, fr(a).replace(/(\d)(\d{3})$/, '$1 $2'), 36, '#10302a') + tx(80, 108, 'm²', 24, '#10302a') + seg([12, 154], [148, 154], '#ffce5c', 6), `Carré d’aire ${fr(a)} m²`)), h('span', { class: 'rn', html: rc(fr(a).replace(/(\d)(\d{3})$/, '$1 $2')) + ' =' }), c[i].el))));
        valider(zone, c, r, 'Sauter de dalle en dalle', () => ok('Quatre bonds, et Zoé est de l’autre côté, les pattes au sec.'), q => { const i = q.indexOf(false), a = d.L[i], v = E.lire(net(c[i].v)); non(Math.abs(v - a / 2) < 1e-9 ? `La moitié de ${fr(a)}, ce n’est pas sa racine carrée. Quel nombre, multiplié par lui-même, donne ${fr(a)} ?` : a < 1 ? `Pense à ${fr(a * 100)} : 0,1 × 0,1 = 0,01.` : a > 200 ? `Pense à ${a / 100}, puis à 10 × 10 = 100.` : `Essaie : ${Number.isFinite(v) ? `${fr(v)} × ${fr(v)} = ${fr(Math.round(v * v * 100) / 100)}` : 'un nombre fois lui-même'}. On veut ${fr(a)}.`); });
      },
      rappel: `<p>Un carré d’aire ${V('A')} a pour côté ${rc(V('A'))} : c’est le nombre positif qui, multiplié par lui-même, donne ${V('A')}.</p><p>${rc(49)} = 7 car 7 × 7 = 49. ${rc(900)} = 30 car 30 × 30 = 900. ${rc('0,09')} = 0,3 car 0,3 × 0,3 = 0,09.</p>`,
      pouce: d => `<p>${d.L.map(a => a < 1 ? `Pour ${fr(a)}, pense à ${fr(a * 100)} = ${Math.sqrt(a * 100).toFixed(0)} × ${Math.sqrt(a * 100).toFixed(0)}` : a > 200 ? `Pour ${a}, pense à ${a / 100} = ${Math.sqrt(a / 100)} × ${Math.sqrt(a / 100)}` : '').filter(Boolean).join('<br>')}</p>`,
      solution: d => `<p>${d.L.map(a => `${rc(fr(a))} = <b>${fr(Math.round(Math.sqrt(a) * 10) / 10)}</b>`).join(' &nbsp; ')}</p>`,
      victoire: 'Zoé : « Derrière le bassin, il y a un symbole gravé : une lune, avec un nombre. »', apres: 'Les dalles brillent sous l’eau.'
    },
    {
      id: 'encadrer', ch: 3, cote: 'b', titre: 'L’essaim de lucioles', partie: 'Encadrer une racine carrée',
      tirage: R => ({ L: R.melange([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).map(k => R.un([k * k + 1, k * k + k, k * k + 2 * k])) }),
      consigne: 'Chaque luciole porte une racine carrée. Prends une luciole, puis pose-la entre les deux nombres entiers qui l’encadrent.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.o = etat.o || []; let m = null; const k = a => Math.floor(Math.sqrt(a));
        const B = d.L.map((a, i) => h('button', { class: 'luciole', type: 'button', html: `<img src="${E.IMG.luciole}" alt="">${rc(a)}`, 'aria-label': `Luciole racine de ${a}`, onclick: () => { m = m === i ? null : i; U.sound('pop'); maj(); } }));
        const I = Array.from({ length: 9 }, (_, j) => j + 1).map(n => h('button', { class: 'creneau', type: 'button', 'data-n': `${n} à ${n + 1}`, 'aria-label': `Entre ${n} et ${n + 1}`, onclick: () => { if (m == null) return E.dire('Prends d’abord une luciole.'); const a = d.L[m]; if (k(a) === n) { etat.o.push(m); m = null; garder(); maj(); if (etat.o.length === d.L.length) ok('Les lucioles sont rangées : elles éclairent toute la caverne !'); else bien(`${n * n} < ${a} < ${(n + 1) ** 2}, donc √${a} est entre ${n} et ${n + 1}.`); } else non(`${n}² = ${n * n} et ${n + 1}² = ${(n + 1) ** 2} : ${a} n’est pas entre les deux.`); } }));
        const maj = () => { B.forEach((b, i) => { b.hidden = etat.o.includes(i); b.setAttribute('aria-pressed', String(m === i)); }); I.forEach((b, j) => { const i = etat.o.find(q => k(d.L[q]) === j + 1); b.innerHTML = i != null ? `<img src="${E.IMG.luciole}" alt=""><small>${rc(d.L[i])}</small>` : ''; b.classList.toggle('plein', i != null); }); };
        zone.append(h('div', { class: 'barre-choix essaim' }, ...B), h('div', { class: 'axe-l' }, ...I.flatMap((b, j) => [h('b', {}, String(j + 1)), b]), h('b', {}, '10'))); maj();
      },
      rappel: `<p>Pour encadrer ${rc(30)}, on cherche les deux <b>carrés parfaits</b> qui entourent 30 : 25 &lt; 30 &lt; 36.</p><p>Or 25 = 5² et 36 = 6², donc 5 &lt; ${rc(30)} &lt; 6.</p><p>Les carrés parfaits : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.</p>`,
      pouce: d => `<p>${d.L.slice(0, 2).map(a => { const k = Math.floor(Math.sqrt(a)); return `${k * k} &lt; ${a} &lt; ${(k + 1) ** 2}`; }).join('<br>')}</p>`,
      solution: d => `<p>${d.L.map(a => { const k = Math.floor(Math.sqrt(a)); return `<b>${k}</b> &lt; ${rc(a)} &lt; <b>${k + 1}</b>`; }).join('<br>')}</p>`,
      victoire: 'Otto : « Avec cette lumière, je vois un symbole au mur : une étoile, avec un nombre. »', apres: 'Les lucioles sont alignées, du plus petit nombre au plus grand.'
    },
    {
      id: 'racines', ch: 3, cote: 'ab', titre: 'La porte de racines', partie: 'Calculer avec des racines carrées',
      tirage: R => { const [a, b] = R.un([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]]); return { a, b, c: Math.sqrt(a * a + b * b), p: R.un([5, 7, 11, 13, 17]), k: R.ent(2, 9) }; },
      besoin: () => !FAIT('carres') && !FAIT('encadrer') ? 'Des racines tressées bloquent la porte. Deux symboles y sont gravés : une lune et une étoile. Que valent-ils ?' : !vu('lune') ? 'Il manque la valeur de la lune. Elle est gravée au fond de la grotte de Zoé, derrière le bassin.' : !vu('etoile') ? 'Il manque la valeur de l’étoile. Elle est gravée dans la grotte d’Otto : il y fait noir sans les lucioles.' : null,
      consigne: 'Quatre nœuds à défaire. Calcule chaque valeur, avec ce que Zoé et Otto ont lu sur leurs murs.',
      rendu({ d, zone, ok, non }) {
        const A = d.a * d.a, B = d.b * d.b, L = [[`☾ + ★`, `${rc(A)} + ${rc(B)}`, d.a + d.b], [`☾ × ★`, `${rc(A)} × ${rc(B)}`, d.a * d.b], ['Racine d’une somme', rc(`${A} + ${B}`), d.c], ['Un carré', `(${rc(d.p)})<sup>2</sup>`, d.p]], c = L.map(q => nb(q[0]));
        zone.append(voit(`<span class="symb">☾</span> = ${rc(A)}`, `<span class="symb">★</span> = ${rc(B)}`), h('div', { class: 'noeuds' }, ...L.map((q, i) => h('div', { class: 'noeud' }, h('small', {}, q[0]), h('span', { html: q[1] + ' =' }), c[i].el))));
        valider(zone, c, L.map(q => q[2]), 'Tirer sur les nœuds', () => ok('Les racines se dénouent une à une. La porte est ouverte !'), r => non(!r[2] && E.egal(net(c[2].v), d.a + d.b) ? `Piège ! √(${A} + ${B}) n’est pas √${A} + √${B}. Calcule d’abord la somme sous la racine : ${A} + ${B} = ${A + B}.` : !r[3] ? `√${d.p} est le nombre dont le carré est ${d.p}. Alors, son carré…` : !r[2] ? `D’abord la somme sous la racine : ${A} + ${B} = ${A + B}.` : `√${A} = ${d.a} et √${B} = ${d.b}.`));
      },
      rappel: `<p>La racine carrée de ${V('a')} est le nombre positif dont le carré est ${V('a')} : (${rc(V('a'))})² = ${V('a')}.</p><p>La racine agit comme une parenthèse : on calcule d’abord ce qui est dessous.</p><p>${rc('36 + 64')} = ${rc(100)} = 10, alors que ${rc(36)} + ${rc(64)} = 6 + 8 = 14.</p>`,
      pouce: d => `<p>☾ = ${d.a} et ★ = ${d.b}. Sous la grande racine, il y a ${d.a ** 2 + d.b ** 2}.</p>`,
      solution: d => `<p>☾ + ★ = <b>${d.a + d.b}</b> ; ☾ × ★ = <b>${d.a * d.b}</b> ; ${rc(`${d.a ** 2} + ${d.b ** 2}`)} = <b>${d.c}</b> ; (${rc(d.p)})² = <b>${d.p}</b></p>`,
      victoire: 'Otto : « J’entends des vagues. Des vagues ! Sous la terre ! »', apres: 'Les racines se sont écartées.'
    },
    /* ================= Niveau 4 : Pythagore ================= */
    {
      id: 'hauban', ch: 4, cote: 'a', titre: 'Le hauban du mât', partie: 'Pythagore : calculer l’hypoténuse',
      tirage: R => { const [b, k, c] = R.un(TRIP); return { b, k, c }; },
      consigne: 'Le mât est bien droit sur le radeau. Quelle longueur de corde faut-il, du haut du mât jusqu’au bord ?',
      rendu(ctx) {
        const { d, non, ok } = ctx, fig = div('', 'figure'), droite = h('div', { class: 'zone' }); ctx.zone.append(deux(fig, droite));
        const dess = n => { fig.innerHTML = triangle(d.b, d.k, { txt: [`${d.b} m`, `${d.k} m`, n > 2 ? `${d.c} m` : 'corde ?'], carres: n ? [d.b ** 2, d.k ** 2, n > 1 ? d.c ** 2 : '?'] : [`${d.b}²`, `${d.k}²`, '?'] }); };
        etapes({ ...ctx, zone: droite }, [
          (z, suite) => { dess(0); const c = [nb('Carré du bas'), nb('Carré du mât')]; z.append(pp('Calcule l’aire des deux petits carrés.'), ligne(`<span class="c0">${d.b}²</span> =`, c[0]), ligne(`<span class="c1">${d.k}²</span> =`, c[1])); valider(z, c, [d.b ** 2, d.k ** 2], 'Vérifier', () => { suite('Les deux petits carrés sont prêts.'); }, r => non(`${!r[0] ? d.b : d.k}² veut dire ${!r[0] ? d.b : d.k} × ${!r[0] ? d.b : d.k}.`)); },
          (z, suite) => { dess(1); const c = nb('Grand carré'); z.append(pp('L’angle droit est au pied du mât : le grand carré a la même aire que <b>les deux petits réunis</b>.'), ligne(`<span class="c2">corde²</span> = ${d.b ** 2} + ${d.k ** 2} =`, c)); valider(z, [c], [d.c ** 2], 'Vérifier', () => suite('C’est l’aire du grand carré.'), () => non('Additionne les deux aires.')); },
          (z, suite) => { dess(2); const c = nb('Longueur de la corde', { unite: 'm' }); z.append(ligne(`corde = ${rc(d.c ** 2)} =`, c)); valider(z, [c], [d.c], 'Attacher la corde', () => { suite(); dess(3); ok(`${d.c} m de corde : le mât tient, la voile se gonfle !`); }, () => non(`Quel nombre, multiplié par lui-même, donne ${d.c ** 2} ?`)); }
        ])();
      },
      rappel: '<p>Dans un triangle <b>rectangle</b>, le carré de l’<b>hypoténuse</b> (le côté en face de l’angle droit, le plus long) est égal à la somme des carrés des deux autres côtés.</p><p>Côtés de 6 et 8 : 6² + 8² = 36 + 64 = 100, et √100 = 10. L’hypoténuse mesure 10.</p>',
      pouce: d => `<p>corde² = ${d.b}² + ${d.k}² = ${d.b ** 2} + ${d.k ** 2}</p>`,
      solution: d => `<p>${d.b ** 2} + ${d.k ** 2} = ${d.c ** 2}, et √${d.c ** 2} = <b>${d.c} m</b>.</p>`,
      victoire: 'Zoé : « Le mât tient ! Il nous manque juste un gouvernail. »', apres: 'Le hauban est bien tendu.'
    },
    {
      id: 'echelle', ch: 4, cote: 'b', titre: 'L’échelle contre la falaise', partie: 'Pythagore : calculer un côté de l’angle droit',
      tirage: R => { const [b, k, c] = R.un(TRIP.filter(t => t[1] >= t[0])); return { b, k, c }; },
      consigne: d => `L’échelle mesure ${d.c} m. Otto pose son pied à ${d.b} m de la falaise, pour qu’elle ne bascule pas. Jusqu’à quelle hauteur monte-t-elle ?`,
      rendu(ctx) {
        const { d, non, ok } = ctx, fig = div('', 'figure'), droite = h('div', { class: 'zone' }); ctx.zone.append(deux(fig, droite));
        const dess = (n, f) => { fig.innerHTML = triangle(d.b, d.k, { txt: [`${d.b} m`, n > 3 ? `${d.k} m` : '? m', `${d.c} m`], carres: n ? [n > 1 ? d.b ** 2 : `${d.b}²`, n > 2 ? d.k ** 2 : '?', n > 1 ? d.c ** 2 : `${d.c}²`] : [], clic: !n }); if (f) { fig.querySelectorAll('[data-cote]').forEach(g => { const v = () => f(+g.dataset.cote); g.addEventListener('click', v); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); v(); } }); }); } };
        etapes({ ...ctx, zone: droite }, [
          (z, suite) => { dess(0, i => { if (i === 2) { U.sound('pop'); suite('Oui : l’échelle est en face de l’angle droit, c’est l’hypoténuse.'); } else non('L’hypoténuse est en face de l’angle droit. Ce côté-là le touche.'); }); z.append(pp('La falaise et le sol forment un angle droit. <b>Touche l’hypoténuse</b> sur la figure.')); },
          (z, suite) => { dess(1); const c = [nb('Carré de l’échelle'), nb('Carré de la distance')]; z.append(pp('Calcule les deux carrés que l’on connaît.'), ligne(`<span class="c2">${d.c}²</span> =`, c[0]), ligne(`<span class="c0">${d.b}²</span> =`, c[1])); valider(z, c, [d.c ** 2, d.b ** 2], 'Vérifier', () => suite('Il manque le troisième carré.'), r => non(`${!r[0] ? d.c : d.b} × ${!r[0] ? d.c : d.b} = ?`)); },
          (z, suite) => { dess(2); const c = [nb('Carré de la hauteur'), nb('Hauteur', { unite: 'm' })]; z.append(pp('Le grand carré contient les deux petits : pour trouver celui qui manque, on <b>soustrait</b>.'), ligne(`<span class="c1">hauteur²</span> = ${d.c ** 2} − ${d.b ** 2} =`, c[0]), ligne('hauteur =', c[1])); valider(z, c, [d.k ** 2, d.k], 'Dresser l’échelle', () => { suite(); dess(4); ok(`L’échelle monte à ${d.k} m, juste en haut de la falaise !`); }, r => non(!r[0] ? (E.egal(net(c[0].v), d.c ** 2 + d.b ** 2) ? 'On cherche un petit côté : on soustrait, on n’additionne pas.' : `Calcule ${d.c ** 2} − ${d.b ** 2}.`) : `Quel nombre, multiplié par lui-même, donne ${d.k ** 2} ?`)); }
        ])();
      },
      rappel: '<p>Si on connaît l’hypoténuse et un côté de l’angle droit, on <b>soustrait</b> leurs carrés pour trouver le carré de l’autre côté.</p><p>Hypoténuse 13 et côté 5 : 13² − 5² = 169 − 25 = 144, et √144 = 12.</p><p>Vérifie : le côté trouvé doit être plus court que l’hypoténuse.</p>',
      pouce: d => `<p>hauteur² = ${d.c}² − ${d.b}² = ${d.c ** 2} − ${d.b ** 2}</p>`,
      solution: d => `<p>${d.c ** 2} − ${d.b ** 2} = ${d.k ** 2}, et √${d.k ** 2} = <b>${d.k} m</b>.</p>`,
      victoire: 'Otto : « Il y a des planches là-haut ! Je les regarde de plus près. »', apres: 'L’échelle est bien calée.'
    },
    {
      id: 'equerre', ch: 4, cote: 'ab', titre: 'Le gouvernail', partie: 'Réciproque de Pythagore',
      tirage: R => { const o = R.un([[6, 8, 10], [5, 12, 13], [3, 4, 5]]), f = R.melange([[4, 5, 7], [5, 6, 8], [7, 8, 11], [4, 7, 8], [6, 7, 9], [2, 3, 4], [5, 9, 10]]).slice(0, 2); return { T: R.melange([o, ...f]) }; },
      besoin: () => !FAIT('hauban') || !FAIT('echelle') ? 'Le gouvernail doit former un angle droit parfait. Mais avant, il faut un mât solide chez Zoé, et des planches chez Otto.' : !vu('longues') ? 'Il manque la longueur des grandes planches : elles sont sur la plage de Zoé, à gauche.' : !vu('courtes') ? 'Il manque la longueur des petites planches : elles sont en haut de la falaise d’Otto.' : null,
      consigne: 'Avec ces planches, on peut monter trois cadres triangulaires. Un seul a un angle droit : c’est lui, le gouvernail. Compare les carrés pour le trouver.',
      rendu(ctx) {
        const { d, non, ok } = ctx, bon = d.T.findIndex(([a, b, c]) => a * a + b * b === c * c);
        ctx.zone.append(voit(`Grand côté : ${d.T.map((t, i) => `<br>cadre ${i + 1} : <b>${t[2]} m</b>`).join('')}`, `Petits côtés : ${d.T.map((t, i) => `<br>cadre ${i + 1} : <b>${t[0]} m et ${t[1]} m</b>`).join('')}`));
        etapes(ctx, [(z, suite) => {
          const c = [], lg = d.T.map(([a, b, k], i) => { const g = nb(`Cadre ${i + 1}, carré du grand côté`), s = nb(`Cadre ${i + 1}, somme des deux carrés`); c.push(g, s); return h('div', { class: 'cadre3' }, h('h3', {}, `Cadre ${i + 1}`), ligne(`${k}² =`, g), ligne(`${a}² + ${b}² =`, s), h('small', {}, `${a * a} + ${b * b}`)); });
          z.append(h('div', { class: 'cadres3' }, ...lg)); valider(z, c, d.T.flatMap(([a, b, k]) => [k * k, a * a + b * b]), 'Comparer', () => suite('Maintenant, compare les deux nombres de chaque cadre.'), r => { const i = r.indexOf(false), t = d.T[i >> 1]; non(i % 2 ? `Cadre ${(i >> 1) + 1} : ${t[0] ** 2} + ${t[1] ** 2}.` : `Cadre ${(i >> 1) + 1} : ${t[2]} × ${t[2]}.`); });
        }, (z, suite) => { const t = tuiles(['Cadre 1', 'Cadre 2', 'Cadre 3']); z.append(pp('Quel cadre est un triangle rectangle ?'), t.el, bouton('Monter le gouvernail', () => { if (t.v == null) return E.dire('Choisis un cadre.'); const [a, b, c] = d.T[t.v]; if (t.v !== bon) { t.faux(); return non(`${c * c} et ${a * a + b * b} ne sont pas égaux : ce triangle n’est pas rectangle.`); } t.fige(); suite(); ok(`${c * c} = ${c * c} : d’après la réciproque de Pythagore, ce cadre a un angle droit !`); })); }])();
      },
      rappel: '<p><b>Réciproque</b> : si le carré du plus grand côté est <b>égal</b> à la somme des carrés des deux autres, alors le triangle est rectangle.</p><p>S’ils ne sont pas égaux, il n’est pas rectangle. 3, 4 et 5 : 5² = 25 et 3² + 4² = 9 + 16 = 25. C’est un triangle rectangle.</p>',
      pouce: d => `<p>Carrés des grands côtés : ${d.T.map(t => t[2] ** 2).join(', ')}. Il faut trouver la même somme.</p>`,
      solution: d => `<p>${d.T.map(([a, b, c], i) => `Cadre ${i + 1} : ${c * c} et ${a * a + b * b} ${c * c === a * a + b * b ? '→ <b>égaux, c’est le bon</b>' : '→ différents'}`).join('<br>')}</p>`,
      victoire: 'Zoé : « Le courant nous emporte ! Otto, accroche-toi à ton côté du radeau ! »', apres: 'Le gouvernail est d’équerre.'
    },
    /* ================= Le centre ================= */
    {
      id: 'balance', ch: 1, cote: 'c', titre: 'Les trois soupapes', partie: 'Enchaîner des opérations avec des relatifs',
      tirage: R => { const a = R.ent(2, 5), b = R.ent(2, 4), c = R.ent(3, 9), e = R.ent(2, 5), f = R.ent(6, 9), g = R.ent(2, 4), k = R.ent(2, 4), m = R.ent(2, 5);
        return { L: R.melange([{ t: [fr(-c), '+', a, '×', `(${fr(-b)})`], k: 3, i: -a * b, r: -c - a * b }, { t: [`(${fr(-e)})`, '×', `(${fr(-g)})`, '−', c + 2], k: 1, i: e * g, r: e * g - c - 2 }, { t: ['(', f - 5, '−', f, ')', '×', `(${fr(-k)})`], k: 2, i: -5, r: 5 * k }, { t: [m + 4, '−', 12, '÷', `(${fr(-3)})`], k: 3, i: -4, r: m + 8 }]).slice(0, 3) }; },
      consigne: 'La pression monte ! Pour chaque soupape, touche d’abord l’opération à faire en premier. Puis donne le résultat.',
      rendu(ctx) {
        const { d, non, ok, etat, garder } = ctx;
        etapes(ctx, d.L.map((q, j) => (z, suite) => {
          const o = h('div', { class: 'calcul' }), bas = h('div', { class: 'zone' }); z.append(h('small', { class: 'petit' }, `Soupape ${j + 1} sur 3`), o, bas);
          const fin = () => { const c = [rel('Première opération'), rel('Résultat')], t = q.t.slice(), par0 = t[0] === '(', g = par0 ? 1 : q.k - 1; bas.append(ligne(`${t.slice(g, g + 3).join(' ')} =`, c[0]), ligne('Résultat final :', c[1])); valider(bas, c, [q.i, q.r], 'Ouvrir la soupape', () => { delete etat.op; garder(); const der = j === d.L.length - 1; suite(der ? '' : 'Pschhh ! La pression baisse.'); if (der) ok('Les trois soupapes sont ouvertes. La cheminée est libre !'); }, r => non(!r[0] ? (E.egal(net(c[0].v), -q.i) ? 'Attention au signe de la première opération.' : 'Recalcule la première opération.') : `Remplace par ${fr(q.i)} dans le calcul, puis termine.`)); E.typo(bas); };
          const B = q.t.map((s, i) => /^[+−×÷]$/.test(s) ? h('button', { class: 'op', type: 'button', 'aria-label': `Opération ${s}`, onclick: () => { if (etat.op === j) return; if (i === q.k) { etat.op = j; garder(); U.sound('pop'); B[i].classList.add('fait'); fin(); } else non(q.t[0] === '(' ? 'Il y a des parenthèses : on commence par elles.' : 'La multiplication et la division passent avant l’addition et la soustraction.'); } }, s) : h('span', {}, String(s)));
          o.append(...B); if (etat.op === j) { B[q.k].classList.add('fait'); fin(); }
        }))();
      },
      rappel: '<p>Ordre des calculs : d’abord les <b>parenthèses</b>, puis les <b>multiplications et divisions</b>, enfin les additions et soustractions.</p><p>−6 + 2 × (−4) = −6 + (−8) = −14.</p><p>(3 − 8) × (−2) = (−5) × (−2) = 10.</p>',
      pouce: d => `<p>${d.L.map((q, i) => `Soupape ${i + 1} : la première opération donne ${fr(q.i)}`).join('<br>')}</p>`,
      solution: d => `<p>${d.L.map(q => `${q.t.join(' ').replace('( ', '(').replace(' )', ')')} = <b>${fr(q.r)}</b>`).join('<br>')}</p>`,
      victoire: 'Otto : « La voie est libre. Une cheminée de volcan monte tout droit vers la surface ! »', apres: 'Les soupapes sont grandes ouvertes.'
    },
    {
      id: 'cheminee', ch: 1, cote: 'c', titre: 'La grande remontée', partie: 'Produit et somme de deux nombres relatifs',
      tirage: R => { const a = R.melange([[2, 6], [3, 5], [2, 7], [3, 4], [2, 5]]), q = [[-a[0][0], a[0][1]], [-a[1][0], -a[1][1]], [a[2][0], -a[2][1]]]; return { L: q.map(p => R.melange(p)) }; },
      besoin: () => FAIT('balance') ? null : 'Trop de pression sous la coque ! Il faut d’abord ouvrir les trois soupapes, à droite.',
      consigne: 'Chacun sa manette ! Zoé et Otto choisissent chacun un nombre. Il faut la bonne somme et le bon produit, en même temps, pour lancer une gerbe de lave. Trois gerbes, et on est dehors.',
      rendu(ctx) {
        const { d, non, ok, etat, garder, bien } = ctx, fig = div('', 'figure remonte'), bas = h('div', { class: 'zone' }); etat.g = etat.g || 0; ctx.zone.append(deux(fig, bas));
        const dess = () => { const y = 430 - etat.g * 120; fig.innerHTML = svg('0 0 300 500', rect(0, 0, 300, 500, '#2a1214', 'rx="16"') + '<path d="M90 500V120L60 40H240L210 120V500Z" fill="#120607"/>' + `<g class="cab" style="transform:translateY(${y}px)"><rect x="92" y="20" width="116" height="520" fill="#ff8a2e"/><path d="M92 24q29 -16 58 0t58 0v26H92z" fill="#ffd45c"/><path d="M104 0q46 26 92 0l-8 26h-76z" fill="#8a6a9c" stroke="#120d14" stroke-width="4"/><circle cx="134" cy="-4" r="11" fill="#a6d84a" stroke="#120d14" stroke-width="3"/><circle cx="164" cy="-3" r="12" fill="#ffb28a" stroke="#120d14" stroke-width="3"/></g>` + ['la surface', '', '', 'le centre'].map((t, i) => t ? tx(150, 32 + i * 155, t, 22, '#ffe7c0', 'middle', 'stroke="#120607" stroke-width="6" paint-order="stroke"') : '').join(''), `La coque a reçu ${etat.g} gerbe${s_(etat.g)} de lave sur 3`); };
        const tour = () => {
          const [p, q] = d.L[etat.g], P = p * q, S = p + q; let a = 1, b = 1; const A = h('b', { class: 'val' }), B = h('b', { class: 'val' }), maj = () => { A.textContent = fr(a); B.textContent = fr(b); };
          const man = (nom, cl, el, f) => h('div', { class: 'cote ' + cl }, h('b', {}, nom), h('div', { class: 'pas' }, h('button', { class: 'tuile', type: 'button', 'aria-label': `${nom} : moins 1`, onclick: () => { f(-1); U.sound('pop'); maj(); } }, '−'), el, h('button', { class: 'tuile', type: 'button', 'aria-label': `${nom} : plus 1`, onclick: () => { f(1); U.sound('pop'); maj(); } }, '+')), h('button', { class: 'signe-pm', type: 'button', 'aria-label': `${nom} : changer de signe`, onclick: () => { f(0); U.sound('pop'); maj(); } }, '±'));
          const pas = (v, s) => s === 0 ? -v : Math.max(-9, Math.min(9, v + s));
          bas.replaceChildren(h('small', { class: 'petit' }, `Gerbe ${etat.g + 1} sur 3`), h('div', { class: 'cibles' }, h('div', {}, 'Produit', h('b', {}, fr(P))), h('div', {}, 'Somme', h('b', {}, fr(S)))), h('div', { class: 'voit' }, man('Zoé', 'zoe', A, s => { a = pas(a, s); }), man('Otto', 'otto', B, s => { b = pas(b, s); })),
            bouton('Tirer ensemble', () => { const pr = a * b, so = a + b; if (pr === P && so === S) { etat.g++; garder(); dess(); if (etat.g === 3) { bas.querySelectorAll('button').forEach(x => { x.disabled = true; }); return ok(`${par(a)} × ${par(b)} = ${fr(P)} et ${par(a)} + ${par(b)} = ${fr(S)}. C’est parti !`); } bien(`${par(a)} × ${par(b)} = ${fr(P)}. La coque monte !`); E.bruitage('gerbe'); tour(); } else non(`Vous avez ${par(a)} × ${par(b)} = ${fr(pr)} et ${par(a)} + ${par(b)} = ${fr(so)}. ${pr === P ? 'Le produit est bon, pas la somme.' : P < 0 ? 'Le produit est négatif : il faut deux signes contraires.' : 'Le produit est positif et la somme négative : il faut deux nombres négatifs.'}`); })); maj(); E.typo(bas); };
        dess(); tour();
      },
      rappel: '<p>Produit <b>négatif</b> : les deux nombres ont des signes contraires. Produit <b>positif</b> : ils ont le même signe, celui de la somme.</p><p>Exemple : produit −6 et somme 1. Les paires pour 6 : 1 et 6, ou 2 et 3. Avec des signes contraires, (−2) + 3 = 1. C’est −2 et 3 !</p>',
      pouce: d => `<p>${d.L.map(([a, b], i) => `Gerbe ${i + 1} : sans les signes, ce sont ${Math.min(Math.abs(a), Math.abs(b))} et ${Math.max(Math.abs(a), Math.abs(b))}`).join('<br>')}</p>`,
      solution: d => `<p>${d.L.map(([a, b], i) => `Gerbe ${i + 1} (produit ${fr(a * b)}, somme ${fr(a + b)}) : <b>${fr(a)} et ${fr(b)}</b>, dans l’ordre que tu veux`).join('<br>')}</p>`,
      victoire: 'Zoé et Otto : « On remonte ! »', apres: 'La coque est partie !'
    }
  ];

  /* ---------- Le déroulement : quatre niveaux à deux, puis le centre ---------- */
  const NIV = { 1: ['signaux', 'treuil'], 2: ['premiers', 'facteurs', 'lots'], 3: ['carres', 'encadrer', 'racines'], 4: ['hauban', 'echelle', 'equerre'], 5: ['balance', 'cheminee'] };
  const KM = { 1: 1, 2: 30, 3: 1500, 4: 4000, 5: 6371 }, LIEU = { 1: 'les galeries jumelles', 2: 'la grande géode', 3: 'la forêt de champignons', 4: 'la mer souterraine', 5: 'le centre de la Terre' };
  const niv = () => { const l = E.etat() ? E.etat().lieu : 'a1'; return l === 'centre' ? 5 : +l[1]; }, cote = () => { const l = E.etat().lieu; return l === 'centre' ? 'c' : l[0]; };
  const zoeIci = () => cote() !== 'b';
  /* Indices à lire : nom → [côté, condition, titre, texte] */
  const IND = {
    plaque: ['a', () => FAIT('signaux'), 'Plaque du treuil (côté Zoé)', () => `Vitesse : <b>${fr(-E.donnees('treuil').v)} m par minute</b>`],
    bleus: ['a', () => FAIT('facteurs'), 'Cristaux bleus (côté Zoé)', () => `Il y en a <b>${E.donnees('lots').a}</b>.`],
    rouges: ['b', () => FAIT('premiers'), 'Cristaux rouges (côté Otto)', () => `Il y en a <b>${E.donnees('lots').b}</b>.`],
    lune: ['a', () => FAIT('carres'), 'La lune (côté Zoé)', () => `☾ = ${rc(E.donnees('racines').a ** 2)}`],
    etoile: ['b', () => FAIT('encadrer'), 'L’étoile (côté Otto)', () => `★ = ${rc(E.donnees('racines').b ** 2)}`],
    longues: ['a', () => true, 'Longues planches (côté Zoé)', () => `Grands côtés des cadres 1, 2 et 3 : <b>${E.donnees('equerre').T.map(t => t[2] + ' m').join(', ')}</b>`],
    courtes: ['b', () => FAIT('echelle'), 'Petites planches (côté Otto)', () => `Petits côtés des cadres : ${E.donnees('equerre').T.map((t, i) => `cadre ${i + 1} : <b>${t[0]} m et ${t[1]} m</b>`).join(' ; ')}`]
  };
  const parNiv = { 1: ['plaque'], 2: ['bleus', 'rouges'], 3: ['lune', 'etoile'], 4: ['longues', 'courtes'], 5: [] };
  const indice = (id, avant, apres) => () => { const [, si, titre, t] = IND[id]; if (!si()) { U.sound('pop'); return E.dire(avant); } if (!vu(id)) { E.marquer('i-' + id); E.noter('i-' + id, titre, `<p>${t()}</p>`); E.bruitage('indice'); bandeau(document.querySelector('.hud .pieces'), E.etat()); } else U.sound('pop'); E.dire(apres()); };
  const dispo = () => { const e = E.etat(); if (!e) return []; const ok = { treuil: () => FAIT('signaux') && vu('plaque'), facteurs: () => FAIT('premiers'), lots: () => vu('bleus') && vu('rouges'), racines: () => vu('lune') && vu('etoile'), equerre: () => vu('longues') && vu('courtes') && FAIT('hauban') && FAIT('echelle'), cheminee: () => FAIT('balance') }; return NIV[niv()].filter(i => !FAIT(i) && (!ok[i] || ok[i]())); };
  /* Ce qu’il reste à faire de chaque côté */
  const aFaire = c => [...dispo().filter(i => ENIGMES.find(q => q.id === i).cote.includes(c)), ...parNiv[niv()].filter(i => IND[i][0] === c && !vu(i) && IND[i][1]())];
  const QUOI = {
    signaux: 'Le tableau des lampes clignote, à droite de la plaque. Il est relié aux deux galeries.', treuil: 'Le treuil a du courant, et on connaît sa vitesse. À toi, Otto !', premiers: 'Les pierres suspendues mènent de l’autre côté du vide.', facteurs: 'Avec la pioche, Zoé peut briser le grand cristal.', lots: 'On connaît le nombre de cristaux de chaque côté : touche la double porte.', carres: 'Le bassin : il y a des dalles sous l’eau.', encadrer: 'Les lucioles tournent en rond au-dessus du grand champignon.', racines: 'On connaît la lune et l’étoile : touche la porte de racines.', hauban: 'Le mât du radeau ne tient pas sans sa corde.', echelle: 'L’échelle est par terre, au pied de la falaise.', equerre: 'On a toutes les mesures : touche les cadres du gouvernail, près du mur.', balance: 'Les trois soupapes sont à droite.', cheminee: 'Tous dans la coque de cristal !',
    plaque: 'Maintenant qu’il y a de la lumière, lis la plaque dorée.', bleus: 'Compte les cristaux bleus, dans le grand cristal.', rouges: 'Compte les cristaux rouges, à droite du vide.', lune: 'Regarde le symbole de lune, à gauche.', etoile: 'Regarde le symbole d’étoile, à droite.', longues: 'Lis la longueur des planches, à gauche sur la plage.', courtes: 'Lis la longueur des planches, en haut de la falaise.' };
  const conseil = () => { const c = cote(), L = aFaire(c); if (L.length) return QUOI[L[0]]; const o = c === 'a' ? 'b' : 'a'; return c !== 'c' && aFaire(o).length ? `Rien de plus à faire ici. ${c === 'a' ? 'Otto' : 'Zoé'} a besoin de la lampe, de l’autre côté du mur.` : 'On a presque fini ici.'; };
  const PAROLE = {
    a1: () => !FAIT('signaux') && E.etat().joue < 5 ? 'Zoé : « Otto ? Tu m’entends ? Un éboulement nous a séparés ! Il reste une fente dans le mur. On va se passer la lampe. »' : FAIT('signaux') && !vu('plaque') ? 'Zoé : « On y voit clair, maintenant. »' : 'Zoé : « La galerie de gauche. Des étais, un vieux tableau électrique… »',
    b1: () => FAIT('signaux') ? 'Otto : « Un treuil ! Il suffit de savoir à quelle vitesse il descend. »' : 'Otto : « Je t’entends, Zoé ! De mon côté, il y a un puits et un treuil. Mais rien ne s’allume. »',
    a2: () => FAIT('facteurs') ? 'Zoé : « Tous ces cristaux… »' : 'Zoé : « Une géode géante ! Ce cristal sonne creux, il y a quelque chose dedans. »',
    b2: () => FAIT('premiers') ? 'Otto : « D’ici, je vois toute la géode. »' : 'Otto : « Un gouffre, des pierres qui flottent, et des nombres gravés dessus. »',
    a3: () => 'Zoé : « Des champignons plus hauts que des maisons ! Et un bassin me barre la route. »',
    b3: () => FAIT('encadrer') ? 'Otto : « Merci, les lucioles. »' : 'Otto : « Il fait sombre, ici. Seules quelques lucioles tournent en rond. »',
    a4: () => 'Zoé : « Une mer, sous la terre ! Quelqu’un a laissé un radeau. »',
    b4: () => 'Otto : « Je suis au pied d’une falaise. Et je crois que quelque chose m’observe, dans l’eau. »',
    centre: () => 'Zoé : « Otto ! » Otto : « Zoé ! Enfin ! Plus de mur ! » Le cœur de la Terre brille devant vous.'
  };
  /* Le portrait du bas suit celui qui parle */
  const dire0 = E.dire; E.dire = t => { dire0(t); const i = document.querySelector('.parole img'); if (!i || !E.etat()) return; const o = /^Otto/.test(t) ? true : /^Zoé/.test(t) ? false : !zoeIci(); i.src = E.IMG[o ? 'tatou' : 'gecko']; i.alt = o ? 'Otto' : 'Zoé'; };
  /* Sur téléphone, le décor glisse vers la grotte éclairée */
  const cadrer = () => { const s = document.querySelector('.scene'); if (s && cote() !== 'c') s.scrollLeft = cote() === 'a' ? 0 : s.scrollWidth; };
  const va = l => { E.aller(l, true); cadrer(); E.dire(PAROLE[l]()); };
  const passer = () => { if (E.occupe() || cote() === 'c') return; E.bruitage('passer'); va((cote() === 'a' ? 'b' : 'a') + niv()); };
  /* Les deux descendent dès que le niveau est fini */
  const descendre = async () => { const n = niv() + 1, l = n === 5 ? 'centre' : (n % 2 ? 'a' : 'b') + n; await E.cine({ id: 'descente' + n }); va(l); E.noter('n' + n, `À ${mil(KM[n])} km sous terre`, `<p>Arrivée dans ${LIEU[n]}.</p>`.replace('dans le centre', 'au centre')); };
  ENIGMES.forEach(e => { e.suite = () => { if (e.id === 'cheminee') return E.cine({ id: 'sortie' }).then(E.gagner); if (niv() < 5 && NIV[niv()].every(FAIT)) return descendre(); E.dire(e.victoire); }; });

  /* ---------- Bandeau : les deux explorateurs et la profondeur ---------- */
  let signe = '';
  const bandeau = (el, S) => { if (!el) return; const n = niv(), c = cote(), fa = c === 'c' ? 0 : aFaire('a').length, fb = c === 'c' ? 0 : aFaire('b').length, s = [S.lieu, fa, fb].join(); 
    document.body.classList.toggle('appel', c === 'a' ? !fa && !!fb : c === 'b' && !fb && !!fa); document.body.classList.toggle('prete', dispo().some(i => ['treuil', 'lots', 'racines', 'equerre'].includes(i)));
    if (el.firstChild && signe === s) return; signe = s; el.className = 'pieces duo';
    const b = (k, nom, img, f) => h('button', { class: 'qui ' + (k === 'a' ? 'zoe' : 'otto'), type: 'button', 'aria-current': String(c === k || c === 'c'), title: c === k ? `${nom} a la lampe` : `Passer la lampe à ${nom}`, onclick: () => { if (c !== 'c' && c !== k) passer(); } }, h('img', { src: E.IMG[img], alt: '' }), nom, f ? h('i', { title: 'quelque chose à faire ici' }, '!') : null);
    el.replaceChildren(b('a', 'Zoé', 'gecko', fa), b('b', 'Otto', 'tatou', fb), h('div', { class: 'profond', title: `Profondeur : ${KM[n]} km` }, div(`<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#5d4a3a"/><circle cx="22" cy="22" r="18.5" fill="#b5452a"/><circle cx="22" cy="22" r="11" fill="#ff9a2e"/><circle cx="22" cy="22" r="4" fill="#fff3b0"/><circle cx="22" cy="${2 + [0, 0, 3, 7, 13, 20][n]}" r="4" fill="#fff" stroke="#120d14" stroke-width="2"/></svg>`), h('span', {}, 'Profondeur', h('b', {}, `${mil(KM[n])} km`)))); };

  /* ---------- Musique et curiosités ---------- */
  const MUS = { litho: 'Zoé fait sonner les stalactites : « Ah ! vous dirai-je, maman », un air du XVIIIe siècle. Saint-Saëns l’a caché dans « Fossiles », du Carnaval des animaux (1886).', conque: 'Zoé souffle dans la conque : le « Largo » de la symphonie « Du Nouveau Monde » d’Antonín Dvořák (1893).', orgue: 'Otto joue « Jésus que ma joie demeure » de Jean-Sébastien Bach (1723). La caverne entière chante.' };
  const jouer = id => () => { if (U.muted) return E.dire('Le son est coupé : remets-le avec le bouton du haut-parleur pour écouter.'); const oui = E.musique(id, MORCEAUX[id]); E.dessiner(); cadrer(); E.dire(oui ? MUS[id] + ' Touche encore pour arrêter.' : 'Le silence revient sous la terre.'); };
  const O = E.outilsD, fig = (w, k, corps) => `<svg viewBox="0 0 ${w} ${k}" role="img" aria-hidden="true">${E.defs}${corps}</svg>`;
  const FICHES = {
    verne: ['Jules Verne', '1828 – 1905 · écrivain français', 'verne', 'En 1864, il publie « Voyage au centre de la Terre ». Ses héros descendent par un volcan d’Islande, sur les traces d’Arne Saknussemm, traversent une forêt de champignons géants et une mer souterraine, puis ressortent par le Stromboli, en Italie. Cela te rappelle quelque chose ?', 'Le roman qui a inspiré cette expédition'],
    samos: ['Le tunnel de Samos', 'Île de Samos, Grèce · VIᵉ siècle avant J.-C.', fig(158, 106, O.samos(0, 0, 158, 106)), 'L’ingénieur Eupalinos fait creuser ce tunnel d’environ 1 km des deux côtés de la montagne en même temps. Les deux équipes, sans se voir, se sont rejointes au milieu ! Tout le calcul reposait sur la géométrie et les angles droits. Pythagore, lui, est né sur cette même île.', 'Un ouvrage et le théorème de Pythagore'],
    kola: ['Le forage de Kola', 'Russie · commencé en 1970', fig(200, 220, '<rect width="200" height="220" fill="#f1e2c0"/><path d="M0 40H200V220H0Z" fill="#a9794a"/><path d="M0 96H200M0 150H200" stroke="#7d5632" stroke-width="3"/><path d="M84 40V24h32v16M100 24V8" stroke="#3a2a1c" stroke-width="6" fill="none"/><path d="M100 40V176" stroke="#120d14" stroke-width="5"/><text x="108" y="180" font-size="16" font-weight="700" fill="#fff">−12 262 m</text>'), 'C’est le trou le plus profond du monde : 12 262 m, mais à peine plus large qu’une assiette. Au fond, il faisait 180 °C, bien plus que prévu. Pourtant, à l’échelle de la Terre, ce n’est rien : même pas la moitié de la croûte, et 500 fois moins que la distance jusqu’au centre.', 'Une aventure scientifique et les nombres relatifs'],
    erato: ['Ératosthène', 'Vers 276 – 194 avant J.-C. · savant grec', fig(210, 210, `<rect width="210" height="210" fill="#f1e2c0"/>${serie(25, i => { const n = i + 1, p = PREM(n); return `<rect x="${7 + i % 5 * 40}" y="${7 + (i / 5 | 0) * 40}" width="36" height="36" rx="5" fill="${p ? '#cf952e' : '#d9c8a2'}"/><text x="${25 + i % 5 * 40}" y="${32 + (i / 5 | 0) * 40}" text-anchor="middle" font-size="19" font-weight="700" fill="${p ? '#241608' : '#a39270'}">${n}</text>`; })}`), 'Son « crible » sert à trouver les nombres premiers : on barre les multiples de 2, de 3, de 5… et il ne reste que les premiers. Il a aussi mesuré le tour de la Terre, avec l’ombre d’un bâton et la longueur d’une route. Son résultat était étonnamment proche des 40 000 km réels !', 'Nombres premiers et taille de la Terre'],
    naica: ['La grotte des cristaux', 'Naica, Mexique · découverte en 2000', fig(104, 88, O.naica(0, 0, 104, 88)), 'À 300 m sous terre, des mineurs ont découvert des cristaux de gypse longs de plus de 10 m : plus grands qu’un bus. Il y fait 58 °C et l’air est si humide qu’on ne peut y rester que quelques minutes sans combinaison refroidie. Ils ont grandi pendant des centaines de milliers d’années.', 'Une merveille naturelle'],
    germain: ['Sophie Germain', '1776 – 1831 · mathématicienne française', fig(220, 220, '<rect width="220" height="220" fill="#efe0bd"/><text x="110" y="42" text-anchor="middle" font-size="21" font-weight="700" fill="#5a2a1a">p premier</text><text x="110" y="68" text-anchor="middle" font-size="21" font-weight="700" fill="#5a2a1a">2 × p + 1 premier</text>' + [[2, 5], [3, 7], [5, 11], [11, 23]].map(([a, b], i) => `<text x="110" y="${106 + i * 30}" text-anchor="middle" font-size="24" font-weight="700" fill="#241608">${a} → ${b}</text>`).join('')), 'À son époque, les grandes écoles étaient interdites aux femmes. Elle a donc étudié seule et écrit aux plus grands savants sous un faux nom : « Monsieur Le Blanc ». Ses nombres premiers portent son nom : 5 en est un, car 2 × 5 + 1 = 11 est premier aussi.', 'Nombres premiers'],
    ybc: ['La tablette de la racine de 2', 'Babylone, vers 1800 avant J.-C.', fig(200, 200, '<rect width="200" height="200" fill="#2a1f18"/>' + O.ybc(100, 100, 84)), 'Il y a près de 4 000 ans, un élève babylonien a gravé un carré et ses diagonales dans l’argile. Il y a noté une valeur de √2 juste au millionième près : 1,414213. Sans calculatrice ! Cette tablette tient dans la main, et elle est conservée à l’université Yale.', 'Racine carrée et Pythagore, mille ans avant Pythagore'],
    brahma: ['Brahmagupta', '598 – vers 668 · mathématicien indien', fig(220, 190, '<rect width="220" height="190" fill="#e8d2a0"/>' + ['+ × + = +', '− × − = +', '+ × − = −', '− × + = −'].map((t, i) => `<text x="110" y="${46 + i * 38}" text-anchor="middle" font-size="30" font-weight="700" fill="${i % 2 ? '#8a2f1c' : '#4a2a12'}">${t}</text>`).join('')), 'En 628, il écrit les règles des nombres négatifs avec des mots de marchand : un nombre positif est une « fortune », un nombre négatif est une « dette ». « Le produit de deux dettes est une fortune » : voilà ta règle des signes ! En Europe, on s’en est méfié encore pendant mille ans.', 'Règle des signes'],
    chaussee: ['La Chaussée des Géants', 'Irlande du Nord · peinture du XIXᵉ siècle', 'chaussee', 'Environ 40 000 colonnes de basalte, presque toutes à six côtés, comme un pavage d’hexagones. Une coulée de lave s’est fendue en refroidissant, il y a 50 à 60 millions d’années. La légende raconte plutôt qu’un géant a construit un chemin pour traverser la mer.', 'Une géométrie naturelle'],
    lehmann: ['Inge Lehmann', '1888 – 1993 · sismologue danoise', fig(220, 220, `<rect width="220" height="220" fill="#2b1a1a"/>${O.coupe(110, 110, 98)}<path d="M110 12q70 50 26 92t18 96" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="9 7"/>`), 'Personne n’est jamais allé au centre de la Terre : il y fait plus de 5 000 °C, et il n’y a ni forêt ni mer. Alors, comment sait-on ce qui s’y trouve ? En 1936, en étudiant le trajet des tremblements de terre, Inge Lehmann comprend qu’au milieu du noyau liquide se cache une graine solide, d’environ 1 220 km de rayon.', 'La vraie structure de la Terre']
  };
  const TF = Object.keys(FICHES).length, nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length;
  const fiche = id => () => { const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.etat().objets.includes('f-' + id)) E.etat().objets.push('f-' + id);
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: im[0] === '<' ? im : `<img src="${E.IMG[im]}" alt="${nom}">` }), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbF()} sur ${TF}.`); };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Relatifs', 'Nombres relatifs', ['signaux', 'treuil', 'balance', 'cheminee']], ['Premiers', 'Arithmétique et nombres premiers', ['premiers', 'facteurs', 'lots']], ['Racine carrée', 'Racine carrée', ['carres', 'encadrer', 'racines']], ['Pythagore', 'Théorème de Pythagore', ['hauban', 'echelle', 'equerre']]];
  const cours = () => { let n = Math.min(3, niv() === 5 ? 0 : niv() - 1); const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', 'Gratuit, à relire quand tu veux', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  const dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); }, ouvre = id => () => E.ouvrir(id);
  const commun = { passer, fente: dit(() => `${zoeIci() ? 'Otto' : 'Zoé'}, à travers le mur : « ${conseil()} »`), zoe: dit(() => `Zoé : « ${conseil()} »`), otto: dit(() => `Otto : « ${conseil()} »`) };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/4e/ch${num}` });
  const NOMS = { a1: 'la galerie de Zoé', b1: 'la galerie d’Otto', a2: 'la géode violette', b2: 'la géode bleue', a3: 'la clairière au bassin', b3: 'la clairière sombre', a4: 'la plage au radeau', b4: 'la falaise', centre: 'le centre de la Terre' };

  E.demarrer({
    id: '4e-p1', titre: 'Deux lampes au centre de la Terre', sur: 'Escape game de maths · 4e, période 1', minutes: 30, depart: 'a1', retour: '../../index.html#/4e',
    mots: { equipe: 'Nom d’expédition', exemple: 'Les Spéléos', numero: 'Numéro d’expédition', partie: 'Expédition', commencer: 'Allumer la lampe', reprendre: 'Reprendre l’expédition', nouvelle: 'Nouvelle expédition', fin: 'terminée', jauge: 'Lampe', reserve: 'Lumière restante', secours: 'Lucioles', apres: 'terminé à la lumière des lucioles', carnet: 'Journal', but: 'But', bientot: 'Plus que 5 minutes de lumière ! Les rappels de cours sont gratuits.', vide: 'La lampe s’éteint… mais des lucioles arrivent et vous entourent. On continue à leur lumière !' },
    histoire: ['Zoé et Otto suivent la trace d’un explorateur disparu, tout droit vers le centre de la Terre. Mais un éboulement vient de les séparer : chacun est seul, d’un côté du mur.', 'Passe la lampe de l’un à l’autre. Ce que l’un découvre aide l’autre à avancer. C’est le seul moyen de descendre… et de se retrouver.'],
    affiche: E.affiche, guide: { nom: 'Zoé', img: E.IMG.gecko }, pieces: [], piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }], fond,
    objectif: () => `${niv() === 5 ? 'Remonter à la surface par la cheminée du volcan.' : `Descendre tous les deux sous ${LIEU[niv()]}.`.replace('sous les galeries', 'au fond des galeries').replace('sous la grande', 'hors de la grande').replace('sous la forêt', 'hors de la forêt').replace('sous la mer souterraine', 'traverser la mer souterraine').replace('Descendre tous les deux traverser', 'Traverser tous les deux')} Énigmes réussies : ${ENIGMES.filter(e => FAIT(e.id)).length} sur ${ENIGMES.length}. Fiches : ${nbF()} sur ${TF}.`,
    lignes: () => [['Fiches trouvées', `${nbF()} sur ${TF}`]],
    parcours: '<p>Deux grottes voisines, visibles en même temps. On passe la lampe d’un explorateur à l’autre en touchant la grotte sombre (ou son portrait, en haut). Un point d’exclamation signale ce qui reste à faire de chaque côté.</p><p>Niveau 1 : le tableau (Zoé), la plaque (Zoé), le treuil (Otto). Niveau 2 : les pierres (Otto), le cristal (Zoé), compter les cristaux des deux côtés, la double porte. Niveau 3 : le bassin (Zoé) et les lucioles (Otto) dans l’ordre que l’on veut, lire la lune et l’étoile, la porte de racines. Niveau 4 : le mât (Zoé) et l’échelle (Otto) dans l’ordre que l’on veut, lire les planches des deux côtés, le gouvernail. Centre : les soupapes, puis la remontée.</p><p>Le jeu se prête bien à un travail à deux : un élève par explorateur.</p>',
    lieux: Object.fromEntries(Object.keys(NOMS).map(l => [l, { nom: NOMS[l], parole: PAROLE[l], decor: () => { const p = document.querySelector('.hud .pieces'); if (p && E.etat()) bandeau(p, E.etat()); setTimeout(cadrer, 0); return E.DECORS[l](); } }])),
    zones: {
      a1: { ...commun, signaux: ouvre('signaux'), plaque: indice('plaque', 'Une plaque de métal. Il fait trop sombre pour la lire : il faudrait rallumer les lampes.', () => `La plaque dit : « Treuil : ${fr(-E.donnees('treuil').v)} m par minute ». Otto sera content de le savoir !`), 't-verne': fiche('verne'), marque: dit('« A. S. », avec une flèche vers le bas : Arne Saknussemm, l’explorateur du roman de Jules Verne. On est sur la bonne piste.'), caisse: dit('Du matériel d’expédition : des cordes, des biscuits, et trois paires de chaussettes. Zoé n’a pas de chaussettes à sa taille.') },
      b1: { ...commun, treuil: ouvre('treuil'), 't-samos': fiche('samos'), 't-kola': fiche('kola'), fossile: dit('Une ammonite, cousine des pieuvres. Elle a vécu dans la mer au temps des dinosaures, et la voilà dans un mur.') },
      a2: { ...commun, facteurs: () => FAIT('facteurs') ? indice('bleus', '', () => `Zoé compte les cristaux bleus : il y en a ${E.donnees('lots').a}.`)() : E.ouvrir('facteurs'), lots: ouvre('lots'), litho: jouer('litho'), 't-naica': fiche('naica') },
      b2: { ...commun, premiers: ouvre('premiers'), lots: ouvre('lots'), rouges: indice('rouges', 'Des cristaux rouges brillent, de l’autre côté du vide. Trop loin pour les compter.', () => `Otto compte les cristaux rouges : il y en a ${E.donnees('lots').b}.`), 't-erato': fiche('erato'), 't-germain': fiche('germain') },
      a3: { ...commun, carres: ouvre('carres'), racines: ouvre('racines'), symbole: indice('lune', 'Un symbole de lune, derrière le bassin. Impossible de lire ce qui est gravé dessous.', () => `Sous la lune, il est gravé √${E.donnees('racines').a ** 2}.`), 't-ybc': fiche('ybc') },
      b3: { ...commun, encadrer: ouvre('encadrer'), racines: ouvre('racines'), symbole: indice('etoile', 'Il y a quelque chose de gravé, mais Otto ne distingue rien dans le noir.', () => `Sous l’étoile, il est gravé √${E.donnees('racines').b ** 2}.`), 't-brahma': fiche('brahma') },
      a4: { ...commun, hauban: ouvre('hauban'), equerre: ouvre('equerre'), planches: indice('longues', '', () => `Trois longues planches : ${E.donnees('equerre').T.map(t => t[2] + ' m').join(', ')}.`), conque: jouer('conque'), 't-chaussee': fiche('chaussee') },
      b4: { ...commun, echelle: ouvre('echelle'), equerre: ouvre('equerre'), haut: dit('Il y a des planches, tout en haut de la falaise. Il faudrait y grimper.'), planches: indice('courtes', '', () => `Petites planches : ${E.donnees('equerre').T.map(t => `${t[0]} m et ${t[1]} m`).join(' ; ')}.`), nessie: () => { E.bruitage('nessie'); E.dire('Un plésiosaure ! Il mâchonne une algue et fait « glou ». Il a l’air plus curieux que méchant.'); }, trilobite: dit('Un trilobite : il a vécu il y a plus de 250 millions d’années, bien avant les dinosaures.') },
      centre: { ...commun, balance: ouvre('balance'), cheminee: ouvre('cheminee'), orgue: jouer('orgue'), 't-lehmann': fiche('lehmann'), 'coupe-a': dit('« A. S. » encore ! Et cette fois, pas de flèche. C’est ici que son voyage s’arrêtait. Le vôtre continue vers le haut.') }
    },
    chapitres: [ch(1, 'Nombres relatifs'), ch(2, 'Arithmétique et nombres premiers'), ch(3, 'Racine carrée'), ch(4, 'Théorème de Pythagore')],
    rangs: [
      { si: s => s.reste > 300 && s.err <= 3 && !s.sol, nom: 'Légendes des profondeurs', mot: 'Le centre de la Terre n’a plus de secret pour vous. Arne Saknussemm serait jaloux !' },
      { si: s => s.reste > 0, nom: 'Explorateurs confirmés', mot: 'Réunis et remontés à la surface avant la fin de la lampe. Quel duo !' },
      { si: () => true, nom: 'Amis des lucioles', mot: 'La lampe s’est éteinte, mais pas vous. Zoé et Otto sont dehors, et c’est l’essentiel.' }
    ]
  });
})(window.MJ);
