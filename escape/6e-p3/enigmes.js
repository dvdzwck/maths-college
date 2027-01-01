/* Le Trésor de la capitaine Corail · 6e, période 3 (chapitres 9 à 12).
   Une chasse au trésor sur une carte presque vierge : on relève des angles pour situer les lieux, on voyage en touchant la carte, trois indices donnent trois rochers,
   et deux médiatrices tracées au compas donnent l’endroit du trésor. Pendant ce temps, la marée monte.
   Angles = ch. 9, opérations avec les décimaux = ch. 10, médiatrice = ch. 11, arrondis = ch. 12.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, C = E.COUL, K = E.CARTE, fr = E.fr;
  const div = (html, cl = '') => h('div', { class: cl, html }), V = s => `<i class="var">${s}</i>`, s_ = n => n > 1 ? 's' : '';
  const r2 = x => Math.round(x * 1000) / 1000, egal = (s, v) => E.egal(String(s).replace(/(km|cm|écus?|ecus?|pièces?|pieces?|€)\s*$/i, ''), v);
  const ang = s => `<span class="ang">${V(s)}<svg viewBox="0 0 20 6" preserveAspectRatio="none" aria-hidden="true"><path d="M1 5L10 1 19 5" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg></span>`, seg_ = s => `[${V(s)}]`, dd = s => `[${V(s)})`;
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`, it = 'font-style="italic"';
  const seg = (a, b, c = '#7fd4f0', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const pt = (p, c, r = 7) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" stroke="#06202b" stroke-width="3"/>`;
  const pol = (O, r, a) => [+(O[0] + r * Math.cos(a * Math.PI / 180)).toFixed(1), +(O[1] - r * Math.sin(a * Math.PI / 180)).toFixed(1)];
  const arc = (O, r, a, b, c, w = 5, plus = '') => `<path d="M${pol(O, r, a)}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 0 : 1} ${pol(O, r, b)}" fill="none" stroke="${c}" stroke-width="${w}" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 3, ...o });
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);
  const petit = () => matchMedia('(max-width: 760px)').matches;
  const mvt = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Lignes de choix : [intitulé, options, bonne réponse] ; un nouveau choix remplace l’ancien */
  const choix = ({ etat, garder, non }, zone, lignes, bt, fin, aide, cle = 'c') => {
    const c = etat[cle] = etat[cle] || {}, g = h('div', { class: 'choix-lignes' });
    const L = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { c[i] = o; U.sound('pop'); garder(); peindre(); } })); g.append(h('div', {}, h('span', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => L.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(c[i] === lignes[i][1][j])); })); peindre();
    const go = bouton(bt, () => { if (lignes.some((_, i) => !c[i])) return E.dire('Il reste une ligne sans réponse.'); const f = lignes.map((l, i) => c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) { go.remove(); g.querySelectorAll('button').forEach(b => { b.disabled = true; }); return fin(); } f.forEach(i => { const k = lignes[i][1].indexOf(c[i]); L[i][k].classList.add('faux'); L[i][k].setAttribute('aria-pressed', 'false'); delete c[i]; }); garder(); non(`${f.length} réponse${s_(f.length)} à revoir. ${typeof aide === 'function' ? aide(f) : aide}`); });
    zone.append(g, go);
  };
  /* Rapporteur : échelle bleue (le 0 est à droite) et échelle orange (le 0 est à gauche) */
  const BL = '#7fd4f0', OR = '#ffb35c';
  const rapporteur = (O, R) => { let g = `<path d="M${O[0] - R - 8} ${O[1] + 12}V${O[1]}A${R + 8} ${R + 8} 0 0 1 ${O[0] + R + 8} ${O[1]}V${O[1] + 12}Z" fill="#e9fbff" opacity=".13" stroke="#e9fbff" stroke-width="3"/><path d="M${O[0] - R * .56} ${O[1]}A${R * .56} ${R * .56} 0 0 1 ${O[0] + R * .56} ${O[1]}" fill="none" stroke="#e9fbff" stroke-width="1.5" opacity=".5"/>`; for (let a = 0; a <= 180; a++) { const l = a % 10 ? a % 5 ? 7 : 13 : 19; g += seg(pol(O, R + 6, a), pol(O, R + 6 - l, a), '#e9fbff', a % 10 ? 1 : 2.4, 'opacity=".85"'); if (a % 10 === 0) { const p = pol(O, R - 27, a), q = pol(O, R - 52, a), t = `text-anchor="middle" dominant-baseline="central"`; g += `<text x="${p[0]}" y="${p[1] - (a % 180 ? 0 : 9)}" ${t} font-size="19" fill="${BL}">${a}</text><text x="${q[0]}" y="${q[1] - (a % 180 ? 0 : 9)}" ${t} font-size="17" fill="${OR}">${180 - a}</text>`; } } return g; };
  const TYPE = a => a < 90 ? 'aigu' : a === 90 ? 'droit' : 'obtus';
  const ROC = (d, k) => K.rochers[d.t[k]][0], LET = ['A', 'B', 'C'];
  const indice = k => { const d = E.donnees('tresor'), n = ROC(d, k); E.noter('i' + k, `Indice ${k + 1}`, `<p>Un des trois gardiens est <b>${n}</b>. Sur la carte, c’est le point ${V(LET[k])}.</p>`); return n; };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) / K.km, km = x => Math.round(x * 10) / 10;

  const ENIGMES = [
    /* ================= La plage ================= */
    {
      id: 'longuevue', ch: 9, titre: 'La longue-vue', partie: 'Mesurer un angle',
      besoin: () => FAIT('bouteille') ? null : 'Une longue-vue… Mais que chercher ? Il y a quelque chose qui flotte, juste à côté.',
      tirage: R => ({ c: R.melange([['l’épave', 15, 'epave'], ['le comptoir', 150, 'comptoir'], ['le phare', 120, 'phare']]), b: [R.ent(0, 1), R.ent(0, 1), R.ent(0, 1)] }),
      consigne: 'La capitaine a fixé un rapporteur sous sa longue-vue. Vise chaque lieu et lis l’angle pour le placer sur la carte. Attention à l’échelle : elle part du 0 du côté [Ox).',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; const O = [330, 292], W = 660; let type = '';
        const peindre = () => {
          const i = etat.i, [nom, a, pic] = d.c[i], g = d.b[i], m = g ? 180 - a : a, r = 205; type = '';
          const fig = svg(petit() ? `26 0 608 346` : `0 0 ${W} 346`, `<rect width="${W}" height="346" rx="16" fill="#0a2e3b"/>` + rapporteur(O, r) + seg(O, [g ? 24 : W - 24, O[1]], C.or, 6) + seg(O, pol(O, r + 46, a), '#ff8a78', 6) + arc(O, 62, g ? 180 : 0, a, '#fff', 6) + pt(O, '#fff') + tx(O[0], O[1] + 36, 'O', 27, '#fff', 'middle', it) + tx(g ? 40 : W - 40, O[1] + 36, 'x', 29, C.or, 'middle', it) + `<g transform="translate(${pol(O, r + 66, a)})"><circle r="27" fill="#f6e7c4" stroke="#ff8a78" stroke-width="4"/>${K.pic[pic]}</g>` + tx(pol(O, r + 22, a)[0] + (a > 90 ? -26 : 26), pol(O, r + 22, a)[1] - 4, 'y', 29, '#ff8a78', 'middle', it), `Rapporteur : le côté Ox part vers ${g ? 'la gauche' : 'la droite'}, le côté Oy vise ${nom}`);
          const c = nb('Mesure de l’angle', { unite: '°' }), t = ['aigu', 'droit', 'obtus'].map(x => h('button', { class: 'tuile', type: 'button', 'aria-pressed': 'false', onclick: () => { type = x; U.sound('pop'); t.forEach(b => { b.classList.remove('faux'); b.setAttribute('aria-pressed', String(b.textContent === x)); }); } }, x));
          const bas = h('div', { class: 'zone' }, h('p', { class: 'etapes' }, `Lieu ${i + 1} sur 3 : ${nom}`), h('div', { class: 'ligne' }, h('span', { class: 'champ-bloc', html: ang('xOy') + ' =' }), c.el, 'C’est un angle', ...t));
          zone.replaceChildren(div(fig, 'figure'), bas); E.typo(bas);
          const v = () => { if (!c.v.trim() || !type) return E.dire('Il faut la mesure et le type de l’angle.'); const o1 = egal(c.v, m), o2 = type === TYPE(m); c.marque(o1); t.forEach(b => b.classList.toggle('faux', b.textContent === type && !o2)); if (!o1) return non(egal(c.v, 180 - m) ? `C’est la mauvaise échelle : le côté [Ox) est du côté du 0 ${g ? 'orange' : 'bleu'}.` : 'Regarde la graduation traversée par [Oy). Entre deux nombres, la graduation moyenne vaut 5°.'); if (!o2) return non(`${m}° : compare avec un angle droit, qui mesure 90°.`);
            if (i === 2) return ok('Les trois lieux sont placés. La carte se dessine !'); etat.i++; garder(); bien(`${m}°, angle ${type} : ${nom} apparaît sur la carte.`); peindre(); };
          bas.append(bouton('Noter sur la carte', v)); E.entree(bas, v);
        }; peindre();
      },
      rappel: `<p>Je place le centre du rapporteur sur le <b>sommet</b> et le 0 sur un <b>côté</b>. Je lis l’autre côté sur l’échelle <b>qui part de ce 0</b>.</p><p>Un angle <b>aigu</b> mesure moins de 90°, un angle <b>droit</b> 90°, un angle <b>obtus</b> entre 90° et 180°. Un angle plat mesure 180°.</p>`,
      pouce: d => `<p>${d.c.map(([n, a], i) => `Vers ${n} : le 0 est à ${d.b[i] ? 'gauche, lis l’échelle orange' : 'droite, lis l’échelle bleue'}. L’angle est ${TYPE(d.b[i] ? 180 - a : a)}.`).join('<br>')}</p>`,
      solution: d => `<p>${d.c.map(([n, a], i) => { const m = d.b[i] ? 180 - a : a; return `Vers ${n} : <b>${m}°</b>, angle <b>${TYPE(m)}</b>`; }).join('<br>')}</p>`,
      victoire: 'La carte se remplit ! Touche « Carte » pour choisir où aller. Le comptoir de Mango est tout près.', apres: 'La longue-vue a donné tout ce qu’elle pouvait. Regarde la carte.'
    },
    {
      id: 'canot', ch: 10, titre: 'Le canot percé', partie: 'Additionner et soustraire des décimaux',
      besoin: () => FAIT('longuevue') ? null : 'Un canot percé. On le réparera quand on saura où aller. Commence par la bouteille et la longue-vue.',
      tirage: R => { for (;;) { const [a, b, c] = distincts(R, 3, 4, 9), x = R.ent(1, a - 2) + R.ent(2, 8) / 10, y = R.ent(1, b - 2) + R.ent(2, 8) / 10, z = R.ent(1, c - 2) + R.un([.25, .75, .35, .65]), P = [x, a - x, y, b - y, z, c - z, a - x + 1].map(r2), T = [a, b, c]; let n = 0; P.forEach((p, i) => P.forEach((q, j) => { if (j > i && T.includes(r2(p + q))) n++; })); if (n === 3 && new Set(P).size === 7) { const m = R.ent(5, 9), k = R.ent(1, 3) + R.ent(2, 8) / 10; return { T, P, o: R.melange([0, 1, 2, 3, 4, 5, 6]), m, k }; } } },
      consigne: 'Chaque trou se bouche avec deux planches mises bout à bout. Leur longueur totale doit être exacte. Touche une planche, puis un trou.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.s = etat.s || [[], [], []]; let main = null; const g = h('div', { class: 'coque' }), t = h('div', { class: 'ligne' }), bas = h('div', { class: 'zone' }); let suiteFaite = false;
        const plein = i => etat.s[i].length === 2, peindre = () => {
          const pris = etat.s.flat();
          t.replaceChildren(...d.o.map(j => h('button', { class: 'planche' + (pris.includes(j) ? ' prise' : ''), type: 'button', 'aria-pressed': String(main === j), disabled: pris.includes(j) ? '' : null, onclick: () => { main = main === j ? null : j; U.sound('pop'); peindre(); } }, fr(d.P[j]) + ' m')));
          g.replaceChildren(...d.T.map((T, i) => h('div', { class: 'trou' + (plein(i) ? ' plein' : main != null ? ' vise' : ''), role: 'button', tabindex: plein(i) ? '-1' : '0', 'aria-label': `Trou de ${T} mètres`, onclick: () => poser(i), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poser(i); } } }, h('b', {}, `${T} m`), h('div', {}, ...[0, 1].map(k => { const j = etat.s[i][k]; return h('i', { class: j == null ? 'vide' : '' }, j == null ? '?' : fr(d.P[j])); })))));
          t.querySelectorAll('[disabled=""]').forEach(b => { b.disabled = true; }); E.typo(g); E.typo(t);
          if (etat.s.every(x => x.length === 2) && !suiteFaite) { suiteFaite = true; t.remove(); const c = nb('Longueur restante', { unite: 'm' }); bas.append(h('p', { class: 'etapes' }, `La coque est bouchée ! Pour la rame, on scie ${fr(d.k)} m dans une perche de ${d.m} m. Combien reste-t-il ?`), h('div', { class: 'ligne' }, `${d.m} − ${fr(d.k)} =`, c.el)); valider(bas, [c], [r2(d.m - d.k)], 'Mettre à l’eau', () => ok('Le canot flotte !'), () => non(`Va de ${fr(d.k)} jusqu’à l’entier suivant, puis jusqu’à ${d.m}.`)); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); }
        };
        const poser = i => { if (plein(i)) return; if (main == null) { if (etat.s[i].length) { etat.s[i].pop(); garder(); peindre(); } return E.dire('Choisis d’abord une planche.'); } etat.s[i].push(main); main = null; U.sound('pop'); if (plein(i)) { const s = r2(d.P[etat.s[i][0]] + d.P[etat.s[i][1]]); if (s === d.T[i]) bien(`${fr(d.P[etat.s[i][0]])} + ${fr(d.P[etat.s[i][1]])} = ${d.T[i]} : trou bouché !`); else { const [p, q] = etat.s[i]; etat.s[i] = []; non(`${fr(d.P[p])} + ${fr(d.P[q])} = ${fr(s)} m. Il faut ${d.T[i]} m.`); } } garder(); peindre(); };
        zone.append(g, t, bas); peindre();
      },
      rappel: `<p>On ajoute les dixièmes avec les dixièmes, les unités avec les unités.</p><p>Astuce : chercher le <b>complément à l’unité</b>. 4,7 + 0,3 = 5, donc 4,7 + 2,3 = 7. Et 7 − 4,7 = 2,3.</p>`,
      pouce: d => `<p>Pour ${d.T[0]} m, prends ${fr(d.P[0])} m et cherche ce qui manque. Pour ${d.T[2]} m, prends ${fr(d.P[4])} m.</p>`,
      solution: d => `<p>${[0, 1, 2].map(i => `${d.T[i]} m = <b>${fr(d.P[2 * i])} + ${fr(d.P[2 * i + 1])}</b>`).join('<br>')}<br>${d.m} − ${fr(d.k)} = <b>${fr(r2(d.m - d.k))} m</b></p>`,
      victoire: 'Un vrai petit navire ! Nous pouvons ramer jusqu’au phare et jusqu’à l’épave.', apres: 'Le canot est prêt. Choisis une destination sur la carte.'
    },
    /* ================= Le comptoir ================= */
    {
      id: 'prix', ch: 10, titre: 'L’ardoise effacée', partie: 'Multiplier et diviser par 10, 100, 1 000',
      tirage: R => ({ a: R.ent(2, 9) / 10 + .05, b: R.ent(1, 4) + R.ent(1, 9) / 10, c: R.ent(21, 98), e: R.ent(12, 68), f: R.ent(1, 9) + R.un([.25, .75, .45]) }),
      consigne: 'La pluie a effacé l’ardoise de Mango. Retrouve les prix, en écus. Il te paiera en bon or !',
      rendu({ d, zone, ok, non }) {
        const L = lignesPrix(d), c = L.map(l => nb(l[0])); zone.append(h('table', { class: 'tarifs' }, ...L.map((l, i) => h('tr', {}, h('td', { html: l[0] }), h('td', {}, c[i].el, ' écus')))));
        valider(zone, c, L.map(l => l[1]), 'Écrire à la craie', () => ok('Mango : « Parfait ! Voilà ta bourse. »'), r => non(L[r.indexOf(false)][2]));
      },
      rappel: `<p><b>Multiplier</b> par 10, 100 ou 1 000 : chaque chiffre prend une valeur 10, 100 ou 1 000 fois plus grande. 3,25 × 10 = 32,5.</p><p><b>Diviser</b> par 10, 100 ou 1 000 : chaque chiffre prend une valeur 10, 100 ou 1 000 fois plus petite. 52 ÷ 100 = 0,52.</p><p>Multiplier par 0,1, c’est diviser par 10.</p>`,
      pouce: d => `<p>${lignesPrix(d).map(l => l[3]).join('<br>')}</p>`, solution: d => `<p>${lignesPrix(d).map(l => `${l[3]} = <b>${fr(l[1])}</b>`).join('<br>')}</p>`,
      victoire: 'Mango est ravi, et nous sommes riches ! Regarde ce qu’il vend sur son étal.', apres: 'L’ardoise est à jour.'
    },
    {
      id: 'achats', ch: 12, titre: 'Assez d’or ?', partie: 'Arrondir à l’unité et ordre de grandeur',
      besoin: () => FAIT('prix') ? null : 'Mango : « Une corde, une lanterne, une pelle ! Pas d’or ? Alors aide-moi d’abord avec l’ardoise. »',
      tirage: R => { const n = distincts(R, 3, 2, 8), e = R.un([[-.05, .1, -.02], [-.05, .02, -.01], [.05, -.1, .02], [.1, -.03, -.05], [-.02, .1, -.04], [.01, -.05, -.02]]), v = R.melange(e), p = n.map((x, i) => r2(x + v[i])), N = n[0] + n[1] + n[2], q = r2(v[0] + v[1] + v[2]); return { n, v, p, N, q }; },
      consigne: d => `Ta bourse contient ${d.N} écus. Estime d’abord le total en arrondissant chaque prix à l’unité.`,
      rendu(ctx) {
        const { d, zone, etat, ok, non, bien, garder } = ctx, NO = ['La corde', 'La lanterne', 'La pelle'], c = d.p.map((_, i) => nb('Arrondi : ' + NO[i], { large: 2 })), t = nb('Total arrondi', { large: 2 }), bas = h('div', { class: 'zone' });
        zone.append(h('table', {}, h('tr', {}, h('th', {}, ''), ...NO.map(x => h('th', {}, x)), h('th', {}, 'Total')), h('tr', {}, h('th', {}, 'Prix'), ...d.p.map(p => h('td', {}, fr(p))), h('td', {}, '?')), h('tr', {}, h('th', {}, 'Arrondi'), ...c.map(x => h('td', {}, x.el)), h('td', {}, t.el))));
        const suite = () => { const k = nb('Écart en écus', { unite: 'écu' }); let s = ''; const b = ['assez d’or', 'pas assez d’or'].map(x => h('button', { class: 'tuile', type: 'button', 'aria-pressed': 'false', onclick: () => { s = x; U.sound('pop'); b.forEach(y => { y.classList.remove('faux'); y.setAttribute('aria-pressed', String(y.textContent === x)); }); } }, x));
          bas.append(h('p', { class: 'etapes' }, `Environ ${d.N} écus : c’est trop juste pour décider. Fais le calcul exact : compare chaque prix à son arrondi.`), h('div', { class: 'ligne' }, 'J’ai', ...b, 'L’écart est de', k.el));
          const v = () => { if (!s || !k.v.trim()) return E.dire('Il faut les deux réponses.'); const o1 = (s === 'assez d’or') === d.q < 0, o2 = egal(k.v, Math.abs(d.q)); k.marque(o2); b.forEach(y => y.classList.toggle('faux', y.textContent === s && !o1)); if (o1 && o2) return ok(d.q > 0 ? 'Mango : « Il manque trois fois rien. Entre amis, on s’arrange ! »' : 'Mango : « Marché conclu ! »'); non(!o2 ? `Par exemple, ${fr(d.p[0])} c’est ${d.n[0]} ${d.v[0] > 0 ? 'et ' + fr(d.v[0]) + ' de plus' : 'moins ' + fr(-d.v[0])}. Fais de même pour les autres.` : `Le total exact est-il plus grand ou plus petit que ${d.N} ?`); }; bas.append(bouton('Acheter', v)); E.entree(bas, v); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        if (etat.ok) { c.forEach((x, i) => { x.i.value = d.n[i]; x.marque(true); }); t.i.value = d.N; t.marque(true); suite(); } else { zone.append(bas); const b = valider(zone, [...c, t], [...d.n, d.N], 'Vérifier l’estimation', () => { b.remove(); etat.ok = true; garder(); bien('Bonne estimation !'); suite(); }, r => non(r.slice(0, 3).includes(false) ? 'Regarde le chiffre des dixièmes : 5 ou plus, on prend l’entier au-dessus.' : 'Ajoute les trois arrondis.')); }
        zone.append(bas);
      },
      rappel: `<p>L’<b>arrondi à l’unité</b> est l’entier le plus proche. Je regarde le chiffre des dixièmes : 0, 1, 2, 3, 4, je garde ; 5, 6, 7, 8, 9, je prends l’entier au-dessus.</p><p>Un <b>ordre de grandeur</b> est un résultat approché, facile à calculer : 2,95 + 7,1 ≈ 3 + 7 = 10.</p>`,
      pouce: d => `<p>${d.p.map((p, i) => `${fr(p)} = ${d.n[i]} ${d.v[i] > 0 ? '+' : '−'} ${fr(Math.abs(d.v[i]))}`).join('<br>')}</p>`,
      solution: d => `<p>Arrondis : <b>${d.n.join(' ; ')}</b>, total <b>${d.N}</b>. Total exact : ${fr(r2(d.N + d.q))}. On a <b>${d.q < 0 ? 'assez' : 'pas assez'}</b> d’or, écart : <b>${fr(Math.abs(d.q))} écu</b>.</p>`,
      gain: () => ['corde', 'lanterne', 'pelle'].forEach(E.prendre), victoire: 'Une corde pour le pont, une lanterne pour l’épave, une pelle pour le trésor. Tout est dans ton sac !', apres: 'Tu as déjà tout acheté.'
    },
    /* ================= La jungle ================= */
    {
      id: 'pont', ch: 10, titre: 'Le pont de lianes', partie: 'Multiplier des décimaux',
      besoin: () => FAIT('encorde') ? null : E.a('corde') ? 'Le pont se balance trop. Prends la corde dans ton sac, puis touche le pont.' : 'Ce pont se balance beaucoup trop. Avec une bonne corde, on pourrait l’attacher.',
      tirage: R => { const a = R.ent(3, 9) / 10, n = R.ent(3, 8), b = R.ent(6, 20) * 2, p = R.ent(2, 4), q = R.ent(2, 4), [u, w] = R.un([[2.5, 4], [1.5, 6], [1.2, 5], [3.5, 2], [2.5, 8]]), x = R.ent(4, 9) + R.ent(1, 9) / 10, k = R.un([.8, .9, 1.2, 1.5]); const S = [[`${fr(a)} × ${n}`, r2(a * n), [r2(a * n * 10), r2(a * n / 10)]], [`${b} × 0,5`, b / 2, [b * 5, r2(b / 20)]], [`0,${p} × 0,${q}`, r2(p * q / 100), [r2(p * q / 10), p * q]], [`${fr(u)} × ${w}`, u * w, [r2(u * w / 10), u * w * 10]]]; return { S: S.map(([t, r, f]) => [t, fr(r), R.melange([r, ...f]).map(fr)]).concat([[`${fr(x)} × ${fr(k)} est…`, `${k < 1 ? 'plus petit' : 'plus grand'} que ${fr(x)}`, [`plus petit que ${fr(x)}`, `égal à ${fr(x)}`, `plus grand que ${fr(x)}`]]]) }; },
      consigne: 'À chaque pas, une seule planche tient : celle qui porte la bonne réponse. Les autres sont pourries !',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; const g = h('div', { class: 'pontons' }), col = d.S.map(([t, r, o], i) => { const c = h('div', {}, h('b', {}, t), ...o.map(x => h('button', { class: 'planche', type: 'button', onclick: e => pas(i, x, e.currentTarget) }, x))); return c; });
        const peindre = () => col.forEach((c, i) => { c.className = i === etat.i ? 'ici' : i < etat.i ? 'fait' : ''; c.querySelectorAll('button').forEach(b => { b.disabled = i !== etat.i || b.classList.contains('tombe'); if (i < etat.i) { b.style.visibility = b.textContent === d.S[i][1] ? '' : 'hidden'; b.classList.toggle('tenue', b.textContent === d.S[i][1]); } }); });
        const pas = (i, x, b) => { if (x !== d.S[i][1]) { b.classList.add('tombe'); b.disabled = true; E.bruitage('plouf'); return non(i === 4 ? 'Crac ! Multiplier par un nombre plus petit que 1 donne un résultat plus petit.' : 'Crac ! Calcule sans les virgules, puis compte les chiffres après la virgule.'); } etat.i++; garder(); if (etat.i === 5) { peindre(); return ok('Tu es de l’autre côté !'); } bien('La planche tient. Pas suivant !'); peindre(); };
        g.append(...col); zone.append(g); peindre();
      },
      rappel: `<p>Je multiplie <b>sans les virgules</b>, puis je compte les chiffres après la virgule dans les deux facteurs : le résultat en a autant. 0,6 × 0,2 : 6 × 2 = 12, deux chiffres après la virgule, donc 0,12.</p><p>Multiplier par 0,5, c’est prendre la moitié. Multiplier par un nombre <b>plus petit que 1</b> donne un résultat plus petit.</p>`,
      pouce: d => `<p>${d.S[2][0]} : il y a deux chiffres après la virgule en tout. ${d.S[1][0]} : c’est la moitié.</p>`,
      solution: d => `<p>${d.S.map(s => `${s[0].replace(' est…', '')} : <b>${s[1]}</b>`).join('<br>')}</p>`,
      victoire: 'Ouf ! Derrière le pont, une rivière… et deux gros dormeurs.', apres: 'Le pont est solide, maintenant.'
    },
    {
      id: 'gardiens', ch: 11, titre: 'Entre deux crocodiles', partie: 'La propriété d’équidistance',
      besoin: () => FAIT('pont') ? null : 'La rivière est de l’autre côté du pont de lianes. Il faut d’abord traverser.',
      tirage: R => ({ s: R.un([-1, 1]), t: [0, 1, 2, 3, 4].map(() => R.un([1.3, 1.5, -1.3, -1.5])), z: [0, 1, 2, 3, 4].map(() => R.ent(0, 1)) }),
      consigne: `Deux crocodiles dorment en ${V('A')} et en ${V('B')}. Pour ne réveiller personne, reste toujours à égale distance des deux. Traverse pierre par pierre.`,
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; const u = 62, M = [340, 236], th = d.s * 9 * Math.PI / 180, at = (x, y) => [M[0] + u * (x * Math.cos(th) - y * Math.sin(th)), M[1] + u * (x * Math.sin(th) + y * Math.cos(th))], A = at(0, -3), B = at(0, 3), X = [-4, -2.25, 0, 2.25, 4], fig = div('', 'figure'), bas = h('div', { class: 'zone' });
        const lab = (x, t, i) => { const a = Math.hypot(x, t + 3), b = Math.hypot(x, t - 3); if (!t) { const e = [5, 3.75, 3, 3.75, 5][i], z = fr(e) + (e % 1 ? '0' : ',0'); return d.z[i] ? [z, fr(e)] : [fr(e), z]; } return [fr(Math.round(a * 10) / 10), fr(Math.round(b * 10) / 10)]; };
        const pierres = i => [0, d.t[i], d.t[i] > 0 ? -1.4 : 1.4].sort((a, b) => a - b);
        const peindre = () => { fig.innerHTML = svg('0 0 680 472', `<rect width="680" height="472" rx="16" fill="#12707f"/><image href="${E.IMG.vagues}" width="680" height="472" preserveAspectRatio="xMidYMid slice" opacity=".22"/><path d="M0 0H680V26Q340 60 0 26ZM0 472H680V446Q340 412 0 446Z" fill="#3f7a35"/>` + (etat.i > 1 ? seg(at(X[0], 0), at(X[etat.i - 1], 0), C.or, 5, 'stroke-dasharray="12 9"') : '') + seg(A, B, '#fff', 2, 'stroke-dasharray="5 8" opacity=".5"') + [[A, 'A', -1], [B, 'B', 1]].map(([p, n, k]) => `<image href="${E.IMG.croco}" x="${p[0] - 62}" y="${p[1] - 50 + k * 14}" width="124" height="97"/>` + pt(p, '#ff8a78') + tx(p[0] + 82, p[1] + 10, n, 32, '#fff', 'middle', it)).join('')
          + X.map((x, i) => pierres(i).map((t, j) => { const p = at(x, t), l = lab(x, t, i), fait = i < etat.i, bon = fait && !t; return `<g class="pierre ${i === etat.i ? '' : 'morte'}" ${i === etat.i ? `data-j="${t}" role="button" tabindex="0" aria-label="Pierre à ${l[0]} mètres de A et ${l[1]} mètres de B"` : ''} opacity="${i === etat.i || bon ? 1 : .45}"><ellipse cx="${p[0]}" cy="${p[1] + 6}" rx="56" ry="33" fill="#0a3a44"/><ellipse class="pp" cx="${p[0]}" cy="${p[1]}" rx="56" ry="33" fill="${bon ? '#7be3a0' : '#d5cfb8'}" stroke="${i === etat.i ? C.or : '#5a5648'}" stroke-width="5"/>${tx(p[0], p[1] - 4, `<tspan font-style="italic">A</tspan> : ${l[0]} m`, 19, '#1b120d')}${tx(p[0], p[1] + 18, `<tspan font-style="italic">B</tspan> : ${l[1]} m`, 19, '#1b120d')}</g>`; }).join('')).join(''), ''); if (petit()) fig.scrollLeft = (at(X[Math.min(4, etat.i)], 0)[0] / 680) * fig.scrollWidth - fig.clientWidth / 2; };
        const pas = t => { if (t) { E.bruitage('grogne'); return non('Un crocodile a ouvert un œil ! Compare bien les deux distances de la pierre.'); } etat.i++; garder(); peindre(); if (etat.i === 5) return suite(); bien('Ils dorment toujours. Pierre suivante !'); };
        const suite = () => { bien('Traversé ! Regarde ton chemin en pointillés.'); bas.append(h('p', { class: 'etapes', html: `Toutes les pierres à égale distance de ${V('A')} et de ${V('B')} sont sur…` })); const ch = ['le milieu de ' + seg_('AB'), 'la médiatrice de ' + seg_('AB'), 'la bissectrice de ' + seg_('AB')]; bas.append(h('div', { class: 'ligne' }, ...ch.map((c, i) => h('button', { class: 'tuile', type: 'button', html: c, onclick: () => i === 1 ? ok('Exactement : c’est la médiatrice !') : non(i ? 'Une bissectrice partage un angle, pas un segment.' : 'Le milieu n’est qu’un seul point. Ici, tu as suivi toute une droite.') })))); bas.scrollIntoView({ block: 'nearest' }); };
        const act = e => { const g = e.target.closest('[data-j]'); if (g) pas(Number(g.dataset.j)); }; fig.addEventListener('click', act); fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(e); } });
        zone.append(fig, bas); peindre(); requestAnimationFrame(peindre); if (etat.i === 5) suite();
      },
      rappel: `<p>Si un point est sur la <b>médiatrice</b> d’un segment, alors il est <b>à égale distance</b> des extrémités de ce segment.</p><p>Si un point est à égale distance des extrémités d’un segment, alors il est sur sa médiatrice.</p><p>Rappel : 4,8 = 4,80.</p>`,
      pouce: () => '<p>Cherche les deux nombres égaux, même s’ils ne sont pas écrits pareil : 5 et 5,0 par exemple. La réponse finale est une droite perpendiculaire au segment, qui passe par son milieu.</p>',
      solution: () => `<p>Dans l’ordre, les pierres à <b>5 m ; 3,75 m ; 3 m ; 3,75 m ; 5 m</b> des deux crocodiles. Elles sont sur la <b>médiatrice</b> de ${seg_('AB')}.</p>`,
      victoire: 'Ils ronflent toujours ! Un sentier mène à un vieux temple. Je l’ajoute sur la carte.', apres: 'Chut… Ils dorment.'
    },
    /* ================= Le temple ================= */
    {
      id: 'dalles', ch: 11, titre: 'La porte gravée', partie: 'Reconnaître une médiatrice',
      tirage: R => ({ o: R.melange(['med', 'mes', 'equi', 'perp', 'mil', 'faux']), a: Array.from({ length: 6 }, () => R.un([-24, -12, 8, 18, 28, -32])), m: R.ent(2, 4) }),
      consigne: `Sur certaines dalles, la droite rouge est la médiatrice du segment ${seg_('AB')}. Appuie sur toutes ces dalles, et seulement sur elles.`,
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.p = etat.p || []; const B = d.o.map((t, i) => h('button', { class: 'gravure', type: 'button', 'aria-label': `Dalle ${i + 1} : ${DIT[t](d.m)}`, html: gravure(t, d.a[i], d.m), onclick: () => { etat.p = etat.p.includes(i) ? etat.p.filter(x => x !== i) : [...etat.p, i]; U.sound('pop'); garder(); peindre(); } })), peindre = () => B.forEach((b, i) => { b.classList.remove('faux'); b.setAttribute('aria-pressed', String(etat.p.includes(i))); });
        zone.append(h('div', { class: 'gravures' }, ...B), bouton('Pousser la porte', () => { if (!etat.p.length) return E.dire('Appuie sur au moins une dalle.'); const V_ = ['med', 'mes', 'equi'], f = etat.p.filter(i => !V_.includes(d.o[i])); if (!f.length && etat.p.length === 3) return ok('Les dalles s’enfoncent. La porte s’ouvre !'); f.forEach(i => B[i].classList.add('faux')); non(f.length ? { perp: 'Une dalle en trop : la droite est perpendiculaire, mais ne passe pas par le milieu.', mil: 'Une dalle en trop : la droite passe par le milieu, mais n’est pas perpendiculaire.', faux: 'Une dalle en trop : un point de la médiatrice est à la même distance de A et de B.' }[d.o[f[0]]] : `Il manque ${3 - etat.p.length} dalle${s_(3 - etat.p.length)}. Regarde les codages et les longueurs.`); })); peindre();
      },
      rappel: `<p>La <b>médiatrice</b> d’un segment est la droite <b>perpendiculaire</b> à ce segment qui passe par son <b>milieu</b>. Il faut les deux conditions.</p><p>Deux points à égale distance de ${V('A')} et de ${V('B')} suffisent aussi pour la tracer.</p>`,
      pouce: () => '<p>Il y a trois bonnes dalles. L’une d’elles n’a pas d’angle droit marqué, mais deux points de sa droite sont à égale distance de A et de B.</p>',
      solution: d => `<p>${d.o.map((t, i) => `Dalle ${i + 1} : ${['med', 'mes', 'equi'].includes(t) ? '<b>médiatrice</b>' : 'non'} (${DIT[t](d.m)})`).join('<br>')}</p>`,
      victoire: 'Ouverte ! À droite, des miroirs attendent le soleil.', apres: 'La porte du temple est ouverte.'
    },
    {
      id: 'miroir', ch: 9, titre: 'Les miroirs du soleil', partie: 'La bissectrice d’un angle',
      besoin: () => FAIT('dalles') ? null : 'Les miroirs sont bloqués par le mécanisme de la porte. Ouvre-la d’abord.',
      tirage: R => { const a = distincts(R, 3, 3, 16).map(x => x * 10); if (!a.includes(90)) a[R.ent(0, 2)] = 90; return { a, r: a.map(x => R.ent(1, Math.floor((175 - x) / 5)) * 5), q: R.ent(4, 14) * 5 }; },
      consigne: `Un rayon arrive par ${dd('Ox')} et doit repartir par ${dd('Oy')}. Pour cela, l’axe du miroir ${dd('Oz')} doit être la bissectrice de ${ang('xOy')}.`,
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; if (etat.z == null) etat.z = 10; const fig = div('', 'figure'), lu = h('div', { class: 'lecture' }), no = h('p', { class: 'etapes' }), cur = h('input', { type: 'range', class: 'glisse', min: 0, max: 180, step: 5, 'aria-label': 'Angle xOz' }), bas = h('div', { class: 'zone' });
        const peindre = () => { const i = etat.i, a = d.a[i], r = d.r[i], O = [310, 268]; etat.z = Math.min(a, etat.z); cur.max = a; cur.value = etat.z; no.textContent = `Miroir ${i + 1} sur 3`;
          fig.innerHTML = svg('0 0 620 306', `<rect width="620" height="306" rx="16" fill="#0a2e3b"/>` + seg(O, pol(O, 222, r), C.or, 8) + seg(O, pol(O, 222, r + a), BL, 8) + arc(O, 92, r, r + a, '#fff', 4, 'opacity=".7"') + tx(...pol(O, 122, r + a * (Math.abs(etat.z - a / 2) < 12 ? .5 + 14 / a : .5)), a + '°', 28) + seg(O, pol(O, 200, r + etat.z), '#ff8a78', 6, 'stroke-dasharray="14 10"') + `<g transform="rotate(${-(r + etat.z)} ${O})"><rect x="${O[0] - 12}" y="${O[1] - 48}" width="14" height="96" rx="6" fill="#d5f3ff" stroke="#b98231" stroke-width="4"/></g>` + pt(O, '#fff') + [[r, 'x', C.or], [r + a, 'y', BL], [r + etat.z, 'z', '#ff8a78']].map(([t, n, c]) => { const p = pol(O, n === 'z' ? 222 : 244, t); return tx(p[0], p[1] + 8, n, 30, c, 'middle', it); }).join('') + tx(O[0] - 30, O[1] + 30, 'O', 26, '#fff', 'middle', it), `Angle xOy de ${a} degrés`); lu.innerHTML = `${ang('xOz')} = ${etat.z}°`; };
        const bouge = v => { etat.z = Math.max(0, Math.min(d.a[etat.i], v)); garder(); peindre(); }; cur.addEventListener('input', () => bouge(Number(cur.value)));
        const suite = () => { rg.remove(); bt.remove(); lu.remove(); no.remove(); const c = nb('Mesure de l’angle', { unite: '°' }); bas.append(h('p', { class: 'etapes', html: `Dernier réglage : une bissectrice partage un angle en deux angles de ${d.q}°. Combien mesure l’angle entier ?` }), c.el); valider(bas, [c], [2 * d.q], 'Laisser entrer le soleil', () => ok('Le rayon rebondit de miroir en miroir et frappe une pierre gravée !'), () => non('Deux angles égaux, mis côte à côte.')); E.typo(bas); };
        const bt = bouton('Bloquer le miroir', () => { const a = d.a[etat.i]; if (etat.z !== a / 2) return non(`La bissectrice partage ${a}° en deux angles égaux. Ici, tu as ${etat.z}° et ${a - etat.z}°.`); bien(`${a} ÷ 2 = ${fr(a / 2)} : le miroir est bien réglé.`); etat.i++; if (etat.i === 3) { etat.i = 2; etat.ok = true; garder(); return suite(); } etat.z = 10; garder(); peindre(); }), rg = h('div', { class: 'reglage' }, bouton('−5°', () => bouge(etat.z - 5), 'clair'), cur, bouton('+5°', () => bouge(etat.z + 5), 'clair'));
        zone.append(no, fig, lu, rg, bt, bas); peindre(); if (etat.ok) suite();
      },
      rappel: `<p>La <b>bissectrice</b> d’un angle est la demi-droite qui le partage en <b>deux angles de même mesure</b>.</p><p>Angle de 70° : 70 ÷ 2 = 35°. La bissectrice d’un angle droit donne deux angles de 45°.</p>`,
      pouce: d => `<p>Il faut la moitié de ${d.a.join('°, puis de ')}°. Pour finir, calcule le double de ${d.q}.</p>`, solution: d => `<p>${d.a.map(a => `${a} ÷ 2 = <b>${fr(a / 2)}°</b>`).join('<br>')}<br>Angle entier : 2 × ${d.q} = <b>${2 * d.q}°</b></p>`,
      gain: () => indice(2), victoire: () => `Le soleil éclaire un dessin : ${ROC(E.donnees('tresor'), 2)} ! C’est un des trois gardiens.`, apres: 'Le soleil éclaire toujours la pierre gravée.'
    },
    /* ================= L’épave ================= */
    {
      id: 'journal', ch: 12, titre: 'Le coffret à cadrans', partie: 'Valeurs approchées et encadrement',
      besoin: () => FAIT('lueur') ? null : 'Il fait trop sombre pour lire quoi que ce soit.',
      tirage: R => { const c = () => R.un([1, 2, 3, 4, 6, 7, 8]); return { n: [R.ent(12, 48) + c() / 10 + R.ent(1, 9) / 100, R.ent(2, 9) + c() / 10 + R.un([2, 3, 4, 6, 7, 8]) / 100, R.ent(1, 9) + c() / 10 + c() / 100 + R.un([2, 3, 4, 6, 7, 8]) / 1000].map(r2) }; },
      consigne: 'Chaque cadran demande un encadrement, puis l’arrondi : la valeur la plus proche. Regarde où tombe l’aiguille.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; const peindre = () => { const i = etat.i, [nom, p] = RANGS[i], n = d.n[i], [lo, hi, ar] = bornes(n, p), x = k => 60 + k * 50, pos = x((n - lo) / p * 10);
          const fig = svg('0 0 620 140', `<rect width="620" height="140" rx="16" fill="#f6ead0"/>` + seg([30, 92], [590, 92], '#3a1c0c', 4) + Array.from({ length: 11 }, (_, k) => seg([x(k), k % 10 ? k === 5 ? 76 : 82 : 68], [x(k), k % 10 ? 102 : 116], '#3a1c0c', k % 10 ? 2.5 : 5)).join('') + tx(x(0), 134, '?', 27, '#a5301a') + tx(x(10), 134, '?', 27, '#a5301a') + `<path d="M${pos} 88l-11-26h22z" fill="#d9573f" stroke="#3a1c0c" stroke-width="2.5"/>` + tx(Math.max(70, Math.min(550, pos)), 52, fr(n), 32, '#1b120d'), `Droite graduée avec le nombre ${fr(n)}`), a = nb('Valeur approchée par défaut', { large: 4 }), b = nb('Valeur approchée par excès', { large: 4 }), c = nb('Arrondi', { large: 4 }), bas = h('div', { class: 'zone' });
          bas.append(h('p', { class: 'etapes' }, `Cadran ${i + 1} sur 3 : ${nom}`), h('div', { class: 'encadre' }, a.el, '<', fr(n), '<', b.el), h('div', { class: 'encadre' }, `Arrondi ${nom} :`, c.el)); zone.replaceChildren(div(fig, 'figure'), bas);
          valider(bas, [a, b, c], [lo, hi, ar], 'Tourner le cadran', () => { if (i === 2) return ok('Clic, clac. Le coffret s’ouvre !'); etat.i++; garder(); bien(`${fr(n)} ≈ ${fr(ar)} ${nom}. Cadran suivant !`); peindre(); }, r => non(!r[0] || !r[1] ? `Il faut deux nombres qui se suivent, ${nom} : l’un juste en dessous, l’autre juste au-dessus.` : 'L’arrondi est la plus proche des deux valeurs. Regarde l’aiguille.')); E.typo(bas); }; peindre();
      },
      rappel: `<p>25,638 au dixième : 25,6 < 25,638 < 25,7. <b>25,6</b> est la valeur approchée <b>par défaut</b>, <b>25,7</b> la valeur approchée <b>par excès</b>.</p><p>L’<b>arrondi</b> est la plus proche des deux : ici 25,6.</p>`,
      pouce: d => `<p>${d.n.map((n, i) => `${fr(n)} ${RANGS[i][0]} : par défaut, ${fr(bornes(n, RANGS[i][1])[0])}.`).join('<br>')}</p>`, solution: d => `<p>${d.n.map((n, i) => { const [a, b, c] = bornes(n, RANGS[i][1]); return `${RANGS[i][0]} : <b>${fr(a)}</b> < ${fr(n)} < <b>${fr(b)}</b>, arrondi <b>${fr(c)}</b>`; }).join('<br>')}</p>`,
      gain: () => indice(0), victoire: () => `Un mot de la capitaine : « Le premier gardien est ${ROC(E.donnees('tresor'), 0)}. »`, apres: 'Le coffret est ouvert. Il ne contenait que ce petit mot.'
    },
    /* ================= Le phare ================= */
    {
      id: 'escalier', ch: 12, titre: 'Les poids du phare', partie: 'Arrondir à un rang donné',
      tirage: R => { const a = R.ent(21, 78), b = R.un([120, 340, 620, 760, 890]), m = a * 1000 + b + R.ent(1, 9), c = R.ent(2, 8) * 1000 + R.ent(1, 8) * 100 + R.un([32, 47, 63, 78]), e = R.ent(11, 48) + R.ent(1, 8) / 10 + R.un([.03, .04, .06, .07]), g = R.ent(3, 8), k = g + .4 + R.un([.06, .07, .08]), q = R.ent(3, 8), w = q + .9 + R.un([.06, .07, .08]), G = x => String(x).replace(/\B(?=(\d{3})+$)/g, ' '), ar = (x, p) => r2(Math.round(r2(x / p)) * p), e2 = r2(e), L = [[`${G(m)} au millier`, G(ar(m, 1000)), [G(b > 500 ? a * 1000 : (a + 1) * 1000), G(ar(m, 100))]], [`${G(c)} à la centaine`, G(ar(c, 100)), [G(Math.floor(c / 100) * 100 === ar(c, 100) ? ar(c, 100) + 100 : ar(c, 100) - 100), G(ar(c, 1000))]], [`${fr(e2)} au dixième`, fr(ar(e2, .1)), [fr(r2(Math.floor(e2 * 10 + 1e-9) / 10 === ar(e2, .1) ? ar(e2, .1) + .1 : ar(e2, .1) - .1)), fr(Math.round(e2))]], [`${fr(r2(k))} à l’unité`, fr(g), [fr(g + 1), fr(g + .5)]], [`${fr(r2(w))} au dixième`, fr(q + 1), [fr(q + .9), fr(q + .1)]]]; return { L: L.map(([t, r, f]) => [t, R.melange([...new Set([r, ...f])]), r]) }; },
      consigne: 'Cinq poids font tourner la lampe. Chacun doit être réglé sur l’arrondi demandé.',
      rendu(ctx) { const { d, zone, ok } = ctx; choix(ctx, zone, d.L, 'Remonter les poids', () => ok('Les rouages tournent. La lampe a de l’énergie !'), f => f.includes(3) ? 'Attention, on n’arrondit pas deux fois : pour l’unité, seul le chiffre des dixièmes décide.' : 'Regarde seulement le chiffre juste à droite du rang demandé.'); },
      rappel: `<p>Je repère le rang demandé, puis je regarde le <b>chiffre suivant</b>, juste à droite. 0, 1, 2, 3, 4 : je garde. 5, 6, 7, 8, 9 : j’ajoute 1 au rang.</p><p>3 846 à la centaine : 3 800. Au millier : 4 000. Et 9,97 au dixième : 10.</p><p>4,47 à l’unité donne 4, pas 5 : on n’arrondit pas deux fois.</p>`,
      pouce: d => `<p>${d.L[3][0]} : le chiffre des dixièmes est 4. ${d.L[4][0]} : 9 dixièmes et 1 dixième de plus font une unité.</p>`, solution: d => `<p>${d.L.map(l => `${l[0]} : <b>${l[2]}</b>`).join('<br>')}</p>`,
      victoire: 'Le mécanisme ronronne. Il reste à pointer la grande lentille.', apres: 'Les cinq poids sont bien réglés.'
    },
    {
      id: 'faisceau', ch: 9, titre: 'Pointer la lumière', partie: 'Construire un angle de mesure donnée',
      besoin: () => FAIT('escalier') ? null : 'La lentille est magnifique, mais le mécanisme est arrêté. Il faut régler ses poids, à droite.',
      tirage: R => { const a = R.ent(4, 15) * 5, b = R.ent(20, 32) * 5, c = R.ent(2, 14) * 5; return { q: [[a, 0, `${ang('xOy')} = ${a}°`], [b, 1, `${ang('xOy')} = ${b}°`], [90 + c, R.ent(0, 1), `${ang('xOy')} mesure ${c}° de plus qu’un angle droit`]] }; },
      consigne: `Tourne le rayon ${dd('Oy')} pour construire chaque angle demandé. ${dd('Ox')} change de côté : choisis la bonne échelle !`,
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; if (etat.y == null) etat.y = 90; const O = [330, 284], r = 205, fig = div('', 'figure'), q = h('div', { class: 'lecture' }), cur = h('input', { type: 'range', class: 'glisse', min: 0, max: 180, step: 5, 'aria-label': 'Tourner le rayon' });
        const peindre = () => { const [, g, t] = d.q[etat.i], y = etat.y; cur.value = 180 - y; q.innerHTML = `${etat.i + 1}. ${t}`; E.typo(q); fig.innerHTML = svg(petit() ? '26 0 608 336' : '0 0 660 336', `<rect width="660" height="336" rx="16" fill="#0a2e3b"/><path d="M${O}L${pol(O, 262, y + 5)}L${pol(O, 262, y - 5)}Z" fill="#fff3b0" opacity=".5"/>` + rapporteur(O, r) + seg(O, [g ? 24 : 636, O[1]], C.or, 6) + seg(O, pol(O, 244, y), '#fff3b0', 6) + arc(O, 58, g ? 180 : 0, y, '#fff', 6) + pt(O, '#fff') + tx(O[0], O[1] + 38, 'O', 27, '#fff', 'middle', it) + tx(g ? 40 : 620, O[1] + 38, 'x', 29, C.or, 'middle', it) + tx(pol(O, 264, y)[0], pol(O, 264, y)[1] + 10, 'y', 29, '#fff3b0', 'middle', it), 'Rapporteur avec le rayon mobile Oy'); };
        const bouge = y => { etat.y = Math.max(0, Math.min(180, y)); garder(); peindre(); }; cur.addEventListener('input', () => bouge(180 - Number(cur.value)));
        zone.append(q, fig, h('div', { class: 'reglage' }, bouton('↺ 5°', () => bouge(etat.y + 5), 'clair'), cur, bouton('↻ 5°', () => bouge(etat.y - 5), 'clair')), bouton('Allumer', () => { const [m, g] = d.q[etat.i], v = g ? 180 - etat.y : etat.y; if (v !== m) return non(v === 180 - m ? `Tu as lu l’autre échelle. Ici, le 0 est du côté de [Ox), à ${g ? 'gauche' : 'droite'}.` : m > 90 === v > 90 ? 'Presque : vérifie la graduation.' : `Il faut un angle ${TYPE(m)}. Vérifie à l’œil avec l’angle droit.`); if (etat.i === 2) return ok('La lumière balaie toute l’île !'); etat.i++; etat.y = 90; garder(); bien(`Bien pointé : ${m}°.`); peindre(); })); peindre();
      },
      rappel: `<p>Pour construire un angle de 35° : le centre du rapporteur sur ${V('O')}, le 0 sur ${dd('Ox')}, puis je repère 35 <b>sur l’échelle qui part de ce 0</b>.</p><p>Je vérifie à l’œil : 35° est aigu, 145° est obtus.</p>`,
      pouce: d => `<p>${d.q.map(([m, g], i) => `Angle ${i + 1} : ${i === 2 ? `90 + ${m - 90} = ${m}°, ` : ''}échelle ${g ? 'orange (le 0 est à gauche)' : 'bleue (le 0 est à droite)'}.`).join('<br>')}</p>`, solution: d => `<p>${d.q.map(([m, g], i) => `Angle ${i + 1} : <b>${m}°</b> sur l’échelle ${g ? 'orange' : 'bleue'}`).join('<br>')}</p>`,
      gain: () => indice(1), victoire: () => `Le rayon s’arrête sur un rocher : ${ROC(E.donnees('tresor'), 1)} ! Encore un gardien.`, apres: 'Le phare éclaire l’île entière.'
    },
    /* ================= La carte ================= */
    {
      id: 'tresor', ch: 11, titre: 'Les deux médiatrices', partie: 'Construire au compas',
      tirage: R => { const [t, O] = R.un(K.trios); return { t: R.melange(t), O }; },
      consigne: `Le trésor est à égale distance des trois gardiens ${V('A')}, ${V('B')} et ${V('C')}. Trace deux médiatrices au compas, puis touche l’endroit où creuser.`,
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.e = etat.e || 0; etat.r = etat.r || 1; const P = d.t.map(i => K.rochers[i].slice(1)), PA = [[0, 1], [1, 2]], fig = div('', 'carte-defile'), bas = h('div', { class: 'zone' }), OA = km(dist(d.O, P[0])); let croix = null, sens = [500, 330];
        const inter = (a, b, r) => { const D = Math.hypot(b[0] - a[0], b[1] - a[1]), q = r * r - D * D / 4, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (q <= 1) return null; const k = Math.sqrt(q) / D; return [[m[0] - k * (b[1] - a[1]), m[1] + k * (b[0] - a[0])], [m[0] + k * (b[1] - a[1]), m[1] - k * (b[0] - a[0])]]; };
        const droite = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], D = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [-(b[1] - a[1]) / D, (b[0] - a[0]) / D], v = [(b[0] - a[0]) / D, (b[1] - a[1]) / D], q = (x, y) => [m[0] + u[0] * x + v[0] * y, m[1] + u[1] * x + v[1] * y]; return seg(q(-900, 0), q(900, 0), '#b23a22', 5) + `<path d="M${q(15, 0)}L${q(15, 15)}L${q(0, 15)}" fill="none" stroke="#b23a22" stroke-width="3"/>` + [-1, 1].map(s => seg(q(-9, s * D / 4 - 3), q(9, s * D / 4 + 3), '#b23a22', 3.5)).join(''); };
        const peindre = () => { let g = '<clipPath id="k-bord"><path d="M14 20H986V622H14Z"/></clipPath><g clip-path="url(#k-bord)">'; PA.forEach(([i, j], n) => { if (n > etat.e) return; g += seg(P[i], P[j], '#1d5a6b', 4); if (n < etat.e) g += droite(P[i], P[j]); });
          if (etat.e < 2) { const [i, j] = PA[etat.e], r = etat.r * K.km, I = inter(P[i], P[j], r); g += [P[i], P[j]].map((p, k) => { const o = [P[j], P[i]][k], a = Math.atan2(-(o[1] - p[1]), o[0] - p[0]) * 180 / Math.PI, D = Math.hypot(o[0] - p[0], o[1] - p[1]), e = I ? Math.min(150, Math.acos(Math.min(1, D / 2 / r)) * 180 / Math.PI + 16) : 62; return arc(p, r, a - e, a + e, k ? '#7a3a9a' : '#1f7a4c', 4); }).join('') + (I ? I.map(p => pt(p, C.or, 8)).join('') : ''); }
          g += '</g>'; fig.innerHTML = K.svg(g + d.t.map((i, k) => K.rocher(i, { lettre: LET[k] })).join('') + (croix ? `<g transform="translate(${croix})"><path d="M-16-16L16 16M16-16L-16 16" stroke="#fff3d6" stroke-width="15" stroke-linecap="round"/><path d="M-16-16L16 16M16-16L-16 16" stroke="#b23a22" stroke-width="8" stroke-linecap="round"/></g>` : ''), 'Carte avec les trois gardiens A, B et C', etat.e === 2 ? 'tabindex="0"' : ''); };
        const panneau = () => { bas.replaceChildren(); if (etat.e < 2) { const [i, j] = PA[etat.e], n = LET[i] + LET[j], D = dist(P[i], P[j]), lu = h('div', { class: 'lecture' }), cur = h('input', { type: 'range', class: 'glisse', min: 1, max: 6, step: .5, value: etat.r, 'aria-label': 'Écartement du compas' }), dit = () => { lu.innerHTML = `${V(n)} = ${fr(km(D))} km · compas ouvert à ${fr(etat.r)} km`; E.typo(lu); }; cur.addEventListener('input', () => { etat.r = Number(cur.value); garder(); dit(); peindre(); }); dit();
            bas.append(h('p', { class: 'etapes', html: `Étape ${etat.e + 1} : la médiatrice de ${seg_(n)}. Ouvre le compas pour que les arcs se coupent.` }), lu, h('div', { class: 'reglage' }, cur, bouton('Tracer', () => { if (!inter(P[i], P[j], etat.r * K.km)) return non(`Les arcs ne se coupent pas. L’écartement doit dépasser la moitié de ${n}, c’est-à-dire ${fr(Math.round(D * 50) / 100)} km.`); etat.e++; etat.r = 1; garder(); bien('Les arcs se coupent en deux points : la droite qui les joint est la médiatrice.'); peindre(); panneau(); cadrer(); }))); }
          else if (etat.e === 2) bas.append(h('p', { class: 'etapes' }, 'Étape 3 : touche l’endroit à égale distance de A, de B et de C. (Au clavier : flèches, puis Entrée.)'));
          else { const c = [nb('Distance OB', { unite: 'km' }), nb('Distance OC', { unite: 'km' })]; croix = d.O; peindre(); bas.append(h('p', { class: 'etapes', html: `${V('O')} est le centre du cercle qui passe par ${V('A')}, ${V('B')} et ${V('C')}. On mesure ${V('OA')} = ${fr(OA)} km. Sans mesurer :` }), h('div', { class: 'ligne' }, h('span', { html: V('OB') + ' =' }), c[0].el, h('span', { html: V('OC') + ' =' }), c[1].el)); valider(bas, c, [OA, OA], 'Creuser ici', () => ok('Le point est trouvé. À nous le trésor !'), () => non('O est sur les deux médiatrices : il est à la même distance des trois points.')); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); } };
        const viser = p => { croix = p; if (Math.hypot(p[0] - d.O[0], p[1] - d.O[1]) < 20) { croix = d.O; etat.e = 3; garder(); bien('C’est le point d’intersection des médiatrices : O.'); return panneau(); } peindre(); non(`Ici, A est à ${fr(km(dist(p, P[0])))} km, B à ${fr(km(dist(p, P[1])))} km et C à ${fr(km(dist(p, P[2])))} km. Il faut trois distances égales.`); };
        fig.addEventListener('click', e => { if (etat.e !== 2) return; const s = fig.querySelector('svg'), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); viser([q.x, q.y]); });
        fig.addEventListener('keydown', e => { if (etat.e !== 2) return; const D = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (D) { e.preventDefault(); sens = [sens[0] + D[0], sens[1] + D[1]]; croix = sens; peindre(); fig.querySelector('svg').focus(); } else if (e.key === 'Enter' && croix) viser(croix); });
        const cadrer = () => { if (!petit()) return; const c = etat.e < 2 ? PA[etat.e].map(i => P[i][0]) : P.map(p => p[0]); fig.scrollLeft = c.reduce((a, b) => a + b) / c.length / 1000 * fig.scrollWidth - fig.clientWidth / 2; };
        zone.append(fig, bas); peindre(); panneau(); requestAnimationFrame(cadrer);
      },
      rappel: `<p>Médiatrice de ${seg_('AB')} au compas : j’ouvre le compas <b>plus grand que la moitié</b> de ${V('AB')}. Je trace des arcs de centre ${V('A')}, puis de centre ${V('B')}, avec le même écartement. Je relie les deux points où ils se coupent.</p><p>Les médiatrices d’un triangle se coupent en un point <b>à égale distance des trois sommets</b> : le centre du cercle circonscrit.</p>`,
      pouce: d => `<p>La moitié de ${V('AB')} mesure environ ${fr(km(dist(...[0, 1].map(k => K.rochers[d.t[k]].slice(1))) / 2))} km : ouvre davantage. Ensuite, le trésor est au croisement des deux droites rouges.</p>`,
      solution: d => `<p>Compas ouvert à 6 km pour les deux segments. Le point ${V('O')} est au <b>croisement des deux médiatrices</b>. ${V('OB')} = ${V('OC')} = <b>${fr(km(dist(d.O, K.rochers[d.t[0]].slice(1))))} km</b>. Gardiens : ${d.t.map(i => K.rochers[i][0]).join(', ')}.</p>`,
      victoire: 'Le trésor est juste dessous !', apres: 'L’endroit est marqué d’une croix sur la carte.'
    },
    /* ================= La grotte ================= */
    {
      id: 'coffre', ch: 0, titre: 'Le grand coffre', partie: 'Les quatre secrets de Corail',
      tirage: R => { const q = R.un([[20, 3], [10, 3], [2, 3], [5, 3], [10, 6], [40, 6]]), x = q[0] / q[1], n = R.ent(8, 15) * 3 + R.ent(1, 2); return { a: R.ent(3, 8) * 20, b: [R.ent(3, 9) / 10, R.ent(6, 9)], o: R.ent(3, 8) + R.ent(1, 9) / 10, q, x, n }; },
      consigne: 'Quatre serrures, quatre secrets appris sur l’île. Vite, l’eau monte !',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const c = [nb('Angle', { unite: '°' }), nb('Produit'), nb('Distance', { unite: 'cm' }), nb('Arrondi')], bas = h('div', { class: 'zone' }), v = solCoffre(d), S = [['Soleil', h('span', { html: `La bissectrice d’un angle de ${d.a}° forme deux angles de` }), c[0].el], ['Pont', `${fr(d.b[0])} × ${d.b[1]} =`, c[1].el], ['Gardiens', h('span', { html: `${V('O')} est sur la médiatrice de ${seg_('AB')} et ${V('OA')} = ${fr(d.o)} cm. Donc ${V('OB')} =` }), c[2].el], ['Cadrans', `${d.q[0]} ÷ ${d.q[1]} = ${String(Math.floor(d.x * 1e5) / 1e5).replace('.', ',')}… Arrondi au centième :`, c[3].el]];
        const suite = () => { const e = [nb('Part de chacun', { unite: 'pièces' }), nb('Reste', { unite: 'pièce(s)' })]; bas.append(h('p', { class: 'etapes' }, `Le coffre s’entrouvre ! Dessus, ${d.n} pièces d’or à partager en trois parts égales : toi, Mango et moi.`), h('div', { class: 'ligne' }, 'Chacun reçoit', e[0].el, 'et il reste', e[1].el)); valider(bas, e, [Math.floor(d.n / 3), d.n % 3], 'Partager', () => ok('Juste et équitable. Le coffre s’ouvre en grand !'), r => non(r[0] ? 'Le reste est ce qui manque pour arriver au total.' : `Cherche combien de fois 3 dans ${d.n}.`)); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        zone.append(h('div', { class: 'serrures' }, ...S.map(([t, a, b]) => h('div', { class: 'serrure' }, h('b', {}, t), h('div', {}, a), b))));
        if (etat.ok) { c.forEach((x, i) => { x.i.value = fr(v[i]); x.marque(true); }); zone.append(bas); suite(); } else { const b = valider(zone, c, v, 'Tourner les clés', () => { b.remove(); etat.ok = true; garder(); bien('Quatre déclics !'); suite(); }, r => non(`${r.filter(x => !x).length} serrure${s_(r.filter(x => !x).length)} résiste${r.filter(x => !x).length > 1 ? 'nt' : ''}. ${['La bissectrice partage en deux angles égaux.', 'Calcule sans la virgule, puis place-la.', 'Un point de la médiatrice est à égale distance des extrémités.', 'Pour le centième, regarde le troisième chiffre après la virgule.'][r.indexOf(false)]}`)); zone.append(bas); }
      },
      rappel: `<p>Bissectrice : deux angles de même mesure. Médiatrice : tous ses points sont à égale distance des extrémités.</p><p>0,6 × 4 : 6 × 4 = 24, puis un chiffre après la virgule, 2,4. 7 ÷ 3 = 2,333… ≈ 2,33 au centième.</p><p>Division euclidienne : 47 = 3 × 15 + 2, quotient 15 et reste 2.</p>`,
      pouce: d => `<p>${d.a} ÷ 2 ; ${Math.round(d.b[0] * 10)} × ${d.b[1]} puis un chiffre après la virgule ; pour le partage, ${d.n} = 3 × … + reste.</p>`, solution: d => `<p>Soleil : <b>${d.a / 2}°</b>. Pont : <b>${fr(solCoffre(d)[1])}</b>. Gardiens : <b>${fr(d.o)} cm</b>. Cadrans : <b>${fr(solCoffre(d)[3])}</b>. Partage : <b>${Math.floor(d.n / 3)}</b> pièces chacun, reste <b>${d.n % 3}</b>.</p>`,
      victoire: 'Le trésor de Corail ! Vite, au canot : l’eau arrive !', apres: 'Vite, au canot !'
    }
  ];
  function lignesPrix(d) { return [[`1 banane coûte ${fr(d.a)} écu. Alors 10 bananes coûtent`, r2(d.a * 10), 'Pour 10 bananes, multiplie par 10 : les chiffres prennent une valeur 10 fois plus grande.', `${fr(d.a)} × 10`], [`1 ananas coûte ${fr(d.b)} écus. Alors 100 ananas coûtent`, r2(d.b * 100), 'Pour 100 ananas, multiplie par 100. Ajoute des zéros si besoin.', `${fr(d.b)} × 100`], [`100 coquillages coûtent ${d.c} écus. Alors 1 coquillage coûte`, r2(d.c / 100), 'Un seul coquillage coûte 100 fois moins : divise par 100.', `${d.c} ÷ 100`], [`Remise de Mango : 0,1 × ${d.e} écus, c’est`, r2(d.e / 10), 'Multiplier par 0,1, c’est prendre un dixième : divise par 10.', `${d.e} × 0,1`], [`1 perle coûte ${fr(d.f)} écus. Alors 1 000 perles coûtent`, r2(d.f * 1000), 'Pour 1 000 perles, les unités deviennent des milliers.', `${fr(d.f)} × 1 000`]]; }
  const RANGS = [['à l’unité', 1], ['au dixième', .1], ['au centième', .01]];
  function bornes(n, p) { const lo = r2(Math.floor(r2(n / p) + 1e-9) * p), hi = r2(lo + p); return [lo, hi, n - lo < hi - n - 1e-9 ? lo : hi]; }
  function solCoffre(d) { return [d.a / 2, r2(d.b[0] * d.b[1]), d.o, Math.round(d.x * 100) / 100]; }
  /* Dalles du temple : trois vraies médiatrices, trois fausses */
  const DIT = { med: () => 'angle droit, et milieu codé', mes: m => `angle droit, ${m} cm de chaque côté`, equi: m => `deux points à égale distance de A et de B : ${m + 2} et ${m + 2}, ${m + 1} et ${m + 1}`, perp: m => `angle droit, mais ${m} cm et ${fr(m + .5)} cm`, mil: () => 'milieu codé, mais pas d’angle droit', faux: m => `un point à ${m + 1} cm de A et ${fr(m + 1.5)} cm de B` };
  function gravure(t, a, m) {
    const M = [130, 92], br = '#3a1c0c', R = '#b23a22', th = a * Math.PI / 180, q = (x, y) => [+(M[0] + x * Math.cos(th) - y * Math.sin(th)).toFixed(1), +(M[1] + x * Math.sin(th) + y * Math.cos(th)).toFixed(1)], A = q(-74, 0), B = q(74, 0), dx = t === 'perp' ? 14 : 0, pen = t === 'mil' ? 24 : 0;
    const tt = (p, s, c = br, z = 19) => tx(p[0], p[1] + 6, s, z, c, 'middle', 'stroke="#e0c797" stroke-width="5" paint-order="stroke"'), d = (x, y) => q(dx + x + y * Math.tan(pen * Math.PI / 180), y);
    let g = seg(A, B, br, 5) + seg(d(0, -84), d(0, 84), R, 5) + pt(A, br, 5) + pt(B, br, 5) + tx(q(-90, 0)[0], q(-90, 0)[1] + 7, 'A', 22, br, 'middle', it) + tx(q(90, 0)[0], q(90, 0)[1] + 7, 'B', 22, br, 'middle', it);
    const droit = () => `<path d="M${q(dx + 13, 0)}L${q(dx + 13, -13)}L${q(dx, -13)}" fill="none" stroke="${br}" stroke-width="3"/>`, code = () => [-1, 1].map(s => seg(q(s * 37 - 3, -8), q(s * 37 + 3, 8), br, 3.5)).join('');
    if (t === 'med') g += droit() + code(); if (t === 'mil') g += code(); if (t === 'mes') g += droit() + tt(q(-40, 20), m + ' cm') + tt(q(40, 20), m + ' cm'); if (t === 'perp') g += droit() + tt(q(-34, 20), fr(m + .5) + ' cm') + tt(q(48, 20), m + ' cm');
    if (t === 'equi') [[-62, m + 2], [50, m + 1]].forEach(([y, v]) => { const p = q(0, y); g += seg(A, p, br, 2.5, 'stroke-dasharray="6 5"') + seg(B, p, br, 2.5, 'stroke-dasharray="6 5"') + pt(p, R, 5) + tt(q(-44, y * .58 + Math.sign(y) * 8), v + ' cm', br, 17) + tt(q(44, y * .58 + Math.sign(y) * 8), v + ' cm', br, 17); });
    if (t === 'faux') { const p = q(0, -60); g += seg(A, p, br, 2.5, 'stroke-dasharray="6 5"') + seg(B, p, br, 2.5, 'stroke-dasharray="6 5"') + pt(p, R, 5) + tt(q(-46, -42), m + 1 + ' cm', br, 17) + tt(q(46, -42), fr(m + 1.5) + ' cm', br, 17); }
    return E.typo(div(svg('0 0 260 184', g, ''))).innerHTML;
  }

  /* ---------- Musique de fond, clics et bruitages : tout est propre à l’île (outil sons-corail.py) ---------- */
  const SON = 'corail/'; // dossier '../../sons/corail/' (forme lue par l’outil qui fabrique l’aperçu)
  E.bruits(Object.fromEntries(['alerte', 'bouteille', 'pas', 'rames', 'longuevue', 'canot', 'bourse', 'pont', 'plouf', 'grogne', 'riviere', 'pierre', 'miroir', 'coffret', 'rouages', 'phare', 'compas', 'creuser', 'tresor', 'depart', 'tortue', 'lanterne', 'corde', 'carte'].map(n => [n, SON + n + '.mp3'])));
  E.familles({ bambou: SON + 'f-bambou.mp3', corde: SON + 'f-corde.mp3', pirate: SON + 'f-pirate.mp3' });
  E.fonds({ plage: [SON + 'fond-plage.mp3', 38.4, .5], comptoir: [SON + 'fond-comptoir.mp3', 32, .42], jungle: [SON + 'fond-jungle.mp3', 38.4, .5], mystere: [SON + 'fond-mystere.mp3', 48, .5], epave: [SON + 'fond-epave.mp3', 40, .5], phare: [SON + 'fond-phare.mp3', 40, .48], tension: [SON + 'fond-tension.mp3', 32, .5], grotte: [SON + 'fond-grotte.mp3', 55.385, .55] });
  const MUS = { accordeon: '« Drunken Sailor », un chant de marins des années 1830. On le chantait pour tirer les cordages tous ensemble.', violon: '« Greensleeves », un air anglais publié vers 1580. La capitaine devait le jouer les soirs de calme.', musique: 'Christian Petzold, « Menuet en sol », vers 1725. Longtemps, on a cru que Bach l’avait écrit.' };
  const jouer = id => () => E.dire(E.musique(id, `${SON}${id}.mp3`) ? MUS[id] + ' Touche encore pour arrêter.' : U.muted ? 'Le son est coupé : remets-le avec le bouton en haut à droite.' : 'La musique s’arrête.');

  /* ---------- Fiches ---------- */
  const br = '#5a2f16', DISME = `<svg viewBox="0 0 260 300" role="img" aria-label="Une page avec le nombre 8,937 écrit 8 zéro 9 un 3 deux 7 trois">${tx(130, 44, 'LA DISME', 30, br)}${tx(130, 66, '1585', 18, br)}${tx(130, 118, '8,937', 44, '#a5301a')}${tx(130, 150, 's’écrivait', 19, br, 'middle', it)}${[['8', 0], ['9', 1], ['3', 2], ['7', 3]].map(([a, b], i) => tx(36 + i * 56, 208, a, 42, br) + `<circle cx="${62 + i * 56}" cy="194" r="12" fill="none" stroke="#a5301a" stroke-width="2.5"/>` + tx(62 + i * 56, 200, b, 17, '#a5301a')).join('')}<path d="M30 236H230M30 252H200M30 268H220" stroke="${br}" stroke-width="2" opacity=".45"/></svg>`;
  const FICHES = {
    boussole: ['La boussole', 'Chine, XIe siècle', 'boussole', 'Une aiguille aimantée montre toujours le nord. Les marins chinois l’utilisent vers l’an 1100, puis les marins d’Europe un siècle plus tard. Le cadran est gradué de 0 à 360 degrés : un cap, c’est un angle.', 'Une invention et les angles'],
    stevin: ['Le petit livre des décimaux', 'Simon Stevin, 1585', DISME, 'Ingénieur flamand, Stevin veut simplifier les calculs des marchands et des arpenteurs. Dans « La Disme », il montre qu’on peut calculer avec les dixièmes et les centièmes comme avec des entiers. La virgule n’existait pas encore : il entourait le rang de chaque chiffre !', 'Nombres décimaux'],
    nautile: ['La coquille du nautile', 'Un animal vieux comme les dinosaures', 'f-nautile', 'Le nautile agrandit sa coquille sans jamais changer sa forme. Sa spirale a un secret : elle coupe tous les rayons partis du centre avec le même angle. Les mathématiciens l’appellent une spirale logarithmique.', 'La nature et les angles'],
    pont: ['Le pont de corde des Incas', 'Q’eswachaka, Pérou', ['jungle', '236 300 680 330'], 'Ce pont d’herbe tressée, long d’environ 28 m, existe depuis plus de 500 ans. Son secret : chaque année, en juin, quatre villages le détruisent et le retissent entièrement, en quelques jours.', 'Un ouvrage et les mesures'],
    moai: ['Les moaï de l’île de Pâques', 'Rapa Nui, du XIIIe au XVIIe siècle', 'moai', 'Environ 900 statues géantes, hautes de 4 m en moyenne. « Environ », « en moyenne » : les archéologues donnent des valeurs approchées, car certaines sont encore à moitié enterrées ! Comment les a-t-on déplacées ? Sans doute debout, en les balançant avec des cordes.', 'Un monument et les valeurs approchées'],
    hypatie: ['Hypatie d’Alexandrie', 'Vers 360 – 415 · mathématicienne et astronome', 'f-hypatie', 'Elle enseignait les mathématiques à Alexandrie, en Égypte, et des élèves venaient de loin pour l’écouter. Elle savait construire un astrolabe, l’instrument posé sur le bureau. Ce portrait est imaginé : personne ne connaît son vrai visage.', 'Géométrie et astronomie'],
    kidd: ['William Kidd', 'Vers 1655 – 1701 · capitaine écossais', 'f-kidd', 'Il a vraiment enterré un trésor, en 1699, sur une île près de New York. C’est presque le seul pirate à l’avoir fait ! La carte marquée d’une croix vient plutôt d’un roman : « L’Île au trésor », de Robert Louis Stevenson, en 1883.', 'Histoire et cartes'],
    mappemonde: ['La mappemonde et les angles', 'Gérard Mercator, 1569', 'f-mappemonde', 'La Terre est ronde, une carte est plate : il faut tricher. Mercator choisit de garder les angles, pour que les marins tracent leur cap à la règle. Le prix à payer : le Groenland paraît aussi grand que l’Afrique, qui est pourtant 14 fois plus vaste.', 'Cartes et angles'],
    astrolabe: ['L’astrolabe de marine', 'Utilisé du XVe au XVIIe siècle', 'f-astrolabe', 'On suspend l’anneau, on vise l’étoile Polaire et on lit un angle. Dans l’hémisphère Nord, l’angle entre l’horizon et l’étoile Polaire donne presque exactement la latitude. Un angle suffit pour savoir où l’on est !', 'Une invention et la mesure des angles'],
    sablier: ['Le sablier de bord', 'Sur les navires, du XIVe au XVIIIe siècle', 'sablier', 'Pas d’horloge fiable en mer : un mousse retournait le sablier toutes les demi-heures, puis sonnait la cloche. En tricher un peu pour finir plus tôt son tour de garde s’appelait « manger le sable » !', 'Une invention et les durées'],
    phare: ['Le phare d’Alexandrie', 'Égypte, vers 280 avant J.-C.', 'f-phare', 'Une des sept merveilles du monde antique. Il mesurait plus de 100 m de haut et son feu se voyait à des dizaines de kilomètres. Il était sur l’île de Pharos : c’est de là que vient le mot « phare ».', 'Un bâtiment'],
    archimede: ['Le levier d’Archimède', 'Archimède, vers 287 – 212 avant J.-C.', 'f-archimede', '« Donnez-moi un point d’appui, et je soulèverai le monde. » Archimède a aussi encadré le nombre π avec des polygones : il a prouvé que 3,1408 < π < 3,1429. Une valeur par défaut, une valeur par excès, il y a 2 200 ans !', 'Encadrement et valeurs approchées'],
    fresnel: ['La lentille à échelons', 'Augustin Fresnel, 1823', 'f-fresnel', 'Une grosse lentille de phare serait trop lourde. Fresnel la découpe en anneaux de verre, chacun taillé avec son propre angle, pour que toute la lumière parte dans la même direction. La première a été installée au phare de Cordouan, près de Bordeaux.', 'Une invention et les angles']
  };
  const TOTF = Object.keys(FICHES).length, nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length, nbT = () => E.etat().objets.filter(o => /^tortue-/.test(o)).length;
  const fiche = id => () => {
    const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.etat().objets.includes('f-' + id)) E.etat().objets.push('f-' + id);
    const vue = im === DISME ? DISME : typeof im === 'string' ? `<img src="${E.IMG[im]}" alt="${nom}">` : E.DECORS[im[0]]().replace('viewBox="0 0 1600 900" role="group"', `viewBox="${im[1]}" preserveAspectRatio="xMidYMid slice" role="img"`).replace(/ (data-z|tabindex)="[^"]*"| role="button"/g, '');
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbF()} sur ${TOTF}.`);
  };
  const DT = ['Une petite tortue perdue ! Allez, hop, vers la mer.', 'Encore une ! Elle file vers l’eau.', 'Et de trois ! Leur maman va être contente.', 'Quatre ! Elle te fait un clin d’œil.', 'Cinq ! Il n’en manque plus qu’une.', 'Six ! Toute la famille est réunie. Bravo !'];
  const tortue = () => { const g = document.querySelector('.scene [data-z="tortue"]'), fin = () => { E.etat().objets.push('tortue-' + ici()); U.sound('good'); E.dessiner(); E.dire(`${DT[nbT() - 1]} Tortues sauvées : ${nbT()} sur 6.`); }; E.bruitage('tortue'); if (!g || !mvt()) return fin(); g.style.pointerEvents = 'none'; g.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(-60px,-8px)', offset: .3 }, { transform: 'translate(-260px,30px)', opacity: 0 }], { duration: 1100, easing: 'ease-in', fill: 'forwards' }).onfinish = fin; };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Angles', 'Les angles', ['longuevue', 'faisceau', 'miroir']], ['Décimaux', 'Opérations avec les nombres décimaux', ['canot', 'prix', 'pont', 'coffre']], ['Médiatrice', 'La médiatrice d’un segment', ['dalles', 'gardiens', 'tresor']], ['Arrondis', 'Arrondi et valeur approchée', ['journal', 'escalier', 'achats']]];
  const cours = () => { let n = 0; const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, id === 'coffre' ? 'Division euclidienne' : e.partie), h('div', { html: id === 'coffre' ? '<p>47 = 3 × 15 + 2 : le quotient est 15 et le reste est 2. Le reste est toujours plus petit que le diviseur.</p>' : e.rappel })); })); E.typo(page); page.scrollTop = 0; }; p(); E.fenetre('Carnet de cours', 'Gratuit, à relire quand tu veux', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* ---------- La carte et les déplacements ---------- */
  const ici = () => E.etat().lieu, CLES = ['journal', 'faisceau', 'miroir'], nbI = () => CLES.filter(FAIT).length;
  const point = l => l === 'grotte' ? E.donnees('tresor').O : K.lieux[l];
  const connu = l => l === 'plage' || (l === 'temple' ? FAIT('gardiens') : l === 'grotte' ? FAIT('tresor') : FAIT('longuevue'));
  const ferme = l => ['phare', 'epave'].includes(l) && !FAIT('canot') ? `Pour aller ${l === 'phare' ? 'au phare' : 'à l’épave'}, il faut passer par la mer. Le canot de la plage est à réparer.` : l === 'grotte' && !E.a('pelle') && !FAIT('creuse') ? 'Il faut une pelle pour creuser. Mango en vend une, au comptoir.' : null;
  const carte = () => {
    if (!FAIT('bouteille')) return E.dire('Tu n’as pas encore de carte. Regarde ce que les vagues apportent…');
    const l0 = ici(), L = Object.keys(K.noms).filter(connu), dit = h('p', {}, FAIT('longuevue') ? 'Touche un lieu pour y aller.' : 'La carte est presque vide. Avec la longue-vue, tu pourras placer les autres lieux.'), bas = h('div', { class: 'carte-bas' }, dit); let parti = false;
    const g = CLES.map((c, k) => FAIT(c) ? E.donnees('tresor').t[k] : -1), corps = K.rochers.map((_, i) => K.rocher(i, g.includes(i) ? { lettre: LET[g.indexOf(i)] } : {})).join('') + `<g id="k-route"></g>` + L.map(l => `<g class="lieu ${ferme(l) ? 'ferme' : ''}" data-l="${l}" role="button" tabindex="0" aria-label="${K.noms[l]}${l === l0 ? ', tu es ici' : ''}">${K.lieu(l, point(l), l === l0)}</g>`).join('') + `<image id="k-moi" href="${E.IMG.compas}" x="${point(l0)[0] - 74}" y="${point(l0)[1] - 62}" width="56" height="59"/>`;
    const fig = div(K.svg(corps, 'Carte de l’île'), 'carte-defile');
    const va = async l => {
      if (parti) return; if (l === l0) return E.fermer(); const f = ferme(l); if (f) { U.sound('bad'); dit.textContent = f; return; }
      parti = true; const mer = [l, l0].some(x => ['phare', 'epave'].includes(x)); E.bruitage(mer ? 'rames' : 'pas'); const a = point(l0), b = point(l), m = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * .18, (a[1] + b[1]) / 2 - (b[0] - a[0]) * .18]; dit.textContent = mer ? 'On rame…' : 'En route…';
      if (mvt()) { const R = fig.querySelector('#k-route'); R.innerHTML = `<path d="M${a}Q${m} ${b}" fill="none" stroke="#b23a22" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 15"/>`; const p = R.firstChild, n = p.getTotalLength(), moi = fig.querySelector('#k-moi'), t0 = performance.now(); p.style.clipPath = 'none'; await new Promise(k => { const pas = t => { const q = Math.min(1, (t - t0) / 1300), c = p.getPointAtLength(n * q); moi.setAttribute('x', c.x - 74 * (1 - q) - 28 * q); moi.setAttribute('y', c.y - 62 - Math.abs(Math.sin(q * 22)) * 7); q < 1 && moi.isConnected ? requestAnimationFrame(pas) : k(); }; requestAnimationFrame(pas); setTimeout(k, 2500); }); }
      if (ici() !== l0 || !fig.isConnected) return; E.fermer(); E.silence();
      if (l === 'grotte' && !FAIT('creuse')) { await E.cine({ id: 'creuser' }); E.marquer('creuse'); E.jeter('pelle'); }
      E.aller(l, true); E.dire(LIEUX[l][1]());
    };
    fig.addEventListener('click', e => { const q = e.target.closest('[data-l]'); if (q) va(q.dataset.l); }); fig.addEventListener('keydown', e => { const q = e.target.closest('[data-l]'); if (q && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); va(q.dataset.l); } });
    if (nbI() === 3 && !FAIT('tresor')) { dit.textContent = 'Tu connais les trois gardiens A, B et C. C’est le moment de sortir le compas !'; bas.append(bouton('Chercher le trésor', () => { E.fermer(); E.ouvrir('tresor'); })); }
    E.fenetre('La carte de Corail', `${nbI()} indice${s_(nbI())} sur 3`, h('div', { class: 'corps carte' }, fig, bas), 'e-carte'); E.bruitage('carte');
    if (matchMedia('(max-width: 760px)').matches) fig.scrollLeft = point(l0)[0] * .72 - fig.clientWidth / 2;
  };
  const bandeau = el => { const g = CLES.map((c, k) => FAIT(c) ? E.donnees('tresor').t[k] : -1), sig = g.join(); let b = el.parentNode.querySelector('.indices'); if (b && b.dataset.s === sig) return; const n = h('div', { class: 'indices', 'data-s': sig, title: 'Les trois gardiens de pierre' }, 'Gardiens', ...g.map(i => h('span', { class: i < 0 ? '' : 'eu', 'aria-label': i < 0 ? 'gardien inconnu' : K.rochers[i][0], html: i < 0 ? '?' : `<svg viewBox="-26 -26 52 48">${E.dessinRocher(i)}</svg>` }))); b ? b.replaceWith(n) : el.before(n); };

  /* ---------- La bouteille ---------- */
  const bouteille = async () => {
    if (!FAIT('bouteille')) { E.bruitage('bouteille'); E.noter('lettre', 'La lettre de Corail', '<p>Trois gardiens de pierre : un nom dans ma cabine, un nom sous la lumière du phare, un nom au fond du temple. Le trésor est à la même distance des trois.</p>'); }
    const fin = () => { const neuf = !FAIT('bouteille'); E.fermer(); if (!neuf) return; E.marquer('bouteille'); E.dessiner(); E.dire('Une carte ! Elle est presque vide. La longue-vue a un rapporteur : mesurons les angles pour placer les lieux.'); };
    E.fenetre('La bouteille à la mer', 'Une lettre et une carte', h('div', { class: 'corps' }, div(`<p>À toi qui as trouvé cette bouteille,</p><p>mon trésor dort <b>sous</b> cette île, dans une grotte que la grande marée remplit une fois par siècle. Si tu lis ces mots, l’eau monte déjà !</p><p>Trois <b>gardiens de pierre</b> le surveillent. J’ai caché leurs noms : un dans <b>ma cabine</b>, un sous la lumière du <b>phare</b>, un au fond du <b>temple</b>.</p><p>Mon trésor est <b>à la même distance des trois</b>. Ma carte est incomplète : à toi de la finir.</p><p class="signe">Capitaine Corail</p>`, 'lettre'), bouton('Prendre la carte', fin)), 'e-lettre');
  };

  /* ---------- Les lieux ---------- */
  const conseil = () => {
    const l = ici(), A = E.a; if (!FAIT('bouteille')) return 'Regarde, au bord de l’eau : une bouteille ! On dirait qu’il y a un message.'; if (!FAIT('longuevue')) return 'La longue-vue, là ! Mesurons les angles pour compléter la carte.';
    const L = { plage: !FAIT('canot') && 'Le canot est percé. Une fois réparé, il nous mènera au phare et à l’épave.', comptoir: !FAIT('prix') ? 'Aide Mango avec son ardoise, il paie bien.' : !FAIT('achats') && 'Corde, lanterne, pelle : il nous faut tout l’étal !', jungle: !FAIT('encorde') ? (A('corde') ? 'Touche la corde dans ton sac, puis le pont.' : 'Il faudrait une corde pour attacher ce pont. Mango en vend, au comptoir.') : !FAIT('pont') ? 'Le pont est attaché. Traverse planche par planche.' : !FAIT('gardiens') && 'Les crocodiles… Reste bien au milieu, à égale distance !', temple: !FAIT('dalles') ? 'Seules les vraies médiatrices ouvrent la porte.' : !FAIT('miroir') && 'Les miroirs, à droite : chacun doit être sur une bissectrice.', epave: !FAIT('lueur') ? (A('lanterne') ? 'Touche la lanterne dans ton sac, puis l’obscurité.' : 'On n’y voit rien. Mango vend une lanterne, au comptoir.') : !FAIT('journal') && 'Ce coffret à cadrans est à la capitaine. Ouvrons-le !', phare: !FAIT('escalier') ? 'Le mécanisme est arrêté. Règle ses cinq poids.' : !FAIT('faisceau') && 'Pointe la grande lentille, et regarde ce qu’elle éclaire.', grotte: 'Le coffre ! Vite, l’eau monte !' };
    if (L[l]) return L[l]; if (FAIT('tresor')) return 'Le trésor est marqué sur la carte. Allons creuser !'; if (nbI() === 3) return 'Nous avons les trois gardiens ! Ouvre la carte et sors le compas.';
    if (!FAIT('achats')) return 'Allons au comptoir de Mango. Il vend tout ce qu’il nous faut.'; if (!FAIT('canot')) return 'Il reste le canot à réparer, sur la plage.';
    return 'Rien de plus ici. Il reste à fouiller : ' + [!FAIT('journal') && 'l’épave', !FAIT('faisceau') && 'le phare', !FAIT('gardiens') ? 'la jungle' : !FAIT('miroir') && 'le temple'].filter(Boolean).join(', ') + '.';
  };
  const LIEUX = {
    plage: ['La plage', () => FAIT('bouteille') ? 'La plage. L’eau a encore monté !' : 'Aïe, quelle tempête ! Je suis Compas, perroquet de bord. Notre bateau est parti sans nous… Mais regarde ce qui flotte, là !'],
    comptoir: ['Le comptoir de Mango', () => FAIT('achats') ? 'Mango : « Re-bonjour, moussaillon ! »' : 'Mango : « Bienvenue chez Mango ! Tout se vend, tout s’achète. Sauf mes bananes préférées. »'],
    jungle: ['La jungle', () => FAIT('gardiens') ? 'La jungle. Marchons doucement, ils dorment encore.' : 'La jungle ! Tu entends la cascade ? Et ces ronflements…'],
    temple: ['Le temple', () => FAIT('miroir') ? 'Le temple, tout illuminé.' : 'Un temple oublié. Regarde ces dalles : la capitaine aimait la géométrie.'],
    epave: ['L’épave', () => FAIT('lueur') ? 'La cabine de la capitaine Corail. Elle a laissé son violon.' : 'L’épave craque de partout. Et on n’y voit rien du tout !'],
    phare: ['Le phare', () => FAIT('faisceau') ? 'Quelle vue, et quelle lumière !' : 'Cent marches… Heureusement que j’ai des ailes. La lampe est éteinte depuis longtemps.'],
    grotte: ['La grotte', () => 'La grotte au trésor ! La mer entre déjà. Ouvrons ce coffre, vite !']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const Z = o => ({ compas: dit(conseil), carte, tortue, ...o });
  const SAC = Object.fromEntries([['corde', 'la corde'], ['lanterne', 'la lanterne'], ['pelle', 'la pelle']].map(([k, nom]) => [k, { nom, img: `<img src="${E.IMG[k]}" alt="">` }]));
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/6e/ch${String(num).padStart(2, '0')}` });
  ENIGMES.find(e => e.id === 'tresor').suite = () => carte();
  ENIGMES.find(e => e.id === 'coffre').suite = () => { E.finMusique(); E.cine({ id: 'depart' }).then(E.gagner); };
  ENIGMES.forEach(e => { if (/</.test(e.consigne) && typeof e.consigne === 'string') { const t = e.consigne; e.consigne = () => h('span', { html: t }); } });
  // les phrases de victoire qui dépendent du tirage
  ENIGMES.forEach(e => { if (typeof e.victoire === 'function') { const f = e.victoire; Object.defineProperty(e, 'victoire', { get: f }); } });

  E.demarrer({
    id: '6e-p3', titre: 'Le Trésor de la capitaine Corail', sur: 'Escape game de maths · 6e, période 3', minutes: 30, depart: 'plage', retour: '../../index.html#/6e',
    mots: { equipe: 'Nom d’équipage', exemple: 'Les Moussaillons', numero: 'Numéro de carte', partie: 'Carte', commencer: 'Débarquer sur l’île', reprendre: 'Reprendre la chasse', nouvelle: 'Nouvelle chasse', fin: 'terminée', jauge: 'Marée', reserve: 'Temps avant la marée haute', secours: 'Pieds dans l’eau', apres: 'marée haute', carnet: 'Carnet', but: 'But', bientot: 'La mer gronde : plus que 5 minutes avant la marée haute ! Les rappels de cours sont gratuits.', vide: 'Marée haute ! On a les pieds dans l’eau, mais on continue. Dépêche-toi !' },
    histoire: ['Une tempête t’a laissé sur une île inconnue, avec un perroquet bavard. Dans les vagues flotte une bouteille…', 'Complète la carte de la capitaine Corail, trouve les trois gardiens de pierre et atteins son trésor avant la grande marée.'],
    affiche: E.affiche, guide: { nom: 'Compas', img: E.IMG.compas }, pieces: [], sac: SAC, piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Carte', f: carte }, { nom: 'Cours', f: cours }],
    fond: p => p.lieu === 'grotte' ? 'grotte' : p.reste < 300 ? 'tension' : { plage: 'plage', comptoir: 'comptoir', jungle: 'jungle', temple: 'mystere', epave: 'epave', phare: 'phare' }[p.lieu],
    passages: z => z === 'carte',
    utiliser: (l, z, o) => {
      if (l === 'jungle' && z === 'pont' && o === 'corde') { E.jeter('corde'); E.marquer('encorde'); E.bruitage('corde'); E.dessiner(); E.dire('Bien attaché ! Le pont ne se balance plus. Touche-le pour traverser.'); return true; }
      if (l === 'epave' && z === 'noir' && o === 'lanterne') { E.jeter('lanterne'); E.marquer('lueur'); E.bruitage('lanterne'); E.dessiner(); E.dire('La lumière ! Voici la cabine de la capitaine Corail. Fouillons.'); return true; }
      return false;
    },
    objectif: () => `Trouver les trois gardiens de pierre (cabine de l’épave, phare, temple), puis le point à égale distance des trois. Indices : ${nbI()} sur 3. Tu es ici : ${LIEUX[ici()][0].toLowerCase()}. Fiches : ${nbF()} sur ${TOTF}. Tortues sauvées : ${nbT()} sur 6.`,
    lignes: () => [['Fiches trouvées', `${nbF()} sur ${TOTF}`], ['Tortues sauvées', `${nbT()} sur 6`]],
    parcours: `<p>Ordre conseillé : sur la plage, la bouteille, la longue-vue puis le canot ; au comptoir, l’ardoise puis l’étal (corde, lanterne, pelle) ; ensuite, dans l’ordre que l’on veut, l’épave (lanterne, coffret), le phare (poids, lentille), la jungle (corde, pont, crocodiles) puis le temple (dalles, miroirs). Avec les trois indices : carte, « Chercher le trésor », puis la grotte. ${TOTF} fiches, trois instruments et six tortues sont facultatifs.</p>`,
    lieux: Object.fromEntries(Object.keys(LIEUX).map(l => [l, { nom: LIEUX[l][0], parole: LIEUX[l][1], decor: () => { setTimeout(() => { const p = document.querySelector('.hud .pieces'); if (p) bandeau(p); }, 0); return E.DECORS[l](); } }])),
    zones: {
      plage: Z({ bouteille, longuevue: O('longuevue'), canot: O('canot'), crabe: dit(() => ['Le crabe marche de travers. Son cap ? Toujours à 90° de son nez !', 'Le crabe te salue d’une pince. Ou alors il compte jusqu’à deux.'][E.etat().joue % 2]), 't-boussole': fiche('boussole') }),
      comptoir: Z({ prix: O('prix'), achats: O('achats'), mango: dit(() => !FAIT('prix') ? 'Mango : « La pluie a effacé mon ardoise. Moi, les virgules, je les mange. Tu m’aides ? »' : !FAIT('achats') ? 'Mango : « Corde, lanterne, pelle : le lot du parfait chasseur de trésor ! »' : 'Mango : « Si tu trouves le trésor, pense à ton ami Mango ! »'), accordeon: jouer('accordeon'), pelican: dit('Le pélican garde la bouche fermée. Son bec peut contenir plus de 10 litres d’eau !'), 't-stevin': fiche('stevin'), 't-nautile': fiche('nautile') }),
      jungle: Z({ pont: O('pont'), gardiens: O('gardiens'), toucan: dit('Le toucan : « Crrr ! » Son bec est immense, mais très léger : il est presque creux.'), 't-pont': fiche('pont') }),
      temple: Z({ dalles: O('dalles'), miroir: O('miroir'), 't-moai': fiche('moai') }),
      epave: Z({ noir: () => { U.sound('bad'); E.dire(E.a('lanterne') ? 'Il fait noir. Prends la lanterne dans ton sac, puis touche ici.' : 'Il fait trop sombre. Mango vend une lanterne, au comptoir.'); }, journal: O('journal'), violon: jouer('violon'), 't-hypatie': fiche('hypatie'), 't-kidd': fiche('kidd'), 't-mappemonde': fiche('mappemonde'), 't-astrolabe': fiche('astrolabe'), 't-sablier': fiche('sablier') }),
      phare: Z({ escalier: O('escalier'), faisceau: O('faisceau'), musique: jouer('musique'), 't-phare': fiche('phare'), 't-archimede': fiche('archimede'), 't-fresnel': fiche('fresnel') }),
      grotte: Z({ coffre: O('coffre') })
    },
    chapitres: [ch(9, 'Les angles'), ch(10, 'Opérations avec les décimaux'), ch(11, 'La médiatrice d’un segment'), ch(12, 'Arrondi et valeur approchée')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Capitaines de légende', mot: 'Corail vous aurait pris dans son équipage.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Chasseurs de trésor', mot: 'le coffre est à bord, et l’équipage est au sec.' },
      { si: b => b.reste > 0, nom: 'Moussaillons courageux', mot: 'le trésor est trouvé, avec un peu d’aide.' },
      { si: () => true, nom: 'Nageurs au trésor', mot: 'la marée était haute, mais vous n’avez rien lâché.' }
    ]
  });
})(window.MJ);
