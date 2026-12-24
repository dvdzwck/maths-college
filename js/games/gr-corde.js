/* Mini-jeu « La corde des bâtisseurs » (4e · Pythagore, partie III : la réciproque).
   Une corde fermée porte des nœuds réguliers. Un côté du triangle est fixé : on fait glisser le nœud du sommet
   pour partager le reste de la corde et obtenir un angle droit. Série de 8 cordes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 340, INK = '#1f2f56';

  /* corde : N intervalles, base d fixée ; il reste x + y = N − d à partager */
  function tirer(t, i = pick([0, 1, 2])) {
    const N = t[0] + t[1] + t[2], d = t[i], reste = N - d, bons = t.filter((_, j) => j !== i).sort((p, q) => p - q);
    /* x assez loin des extrêmes : le triangle existe et ne s'aplatit pas */
    const poss = []; for (let x = 1; x < reste; x++) if (Math.abs(2 * x - reste) < d) poss.push(x);
    return { N, d, reste, bons, poss, hyp: Math.max(...t), depart: pick(poss.filter(x => !bons.includes(x)).length ? poss.filter(x => !bons.includes(x)) : poss) };
  }
  const hauteur = (d, x, y) => { const u = (d * d + x * x - y * y) / (2 * d); return [u, Math.sqrt(Math.max(0, x * x - u * u))]; };

  function dessin(art, E, x, fini) {
    const y = E.reste - x, hm = Math.max(...E.poss.map(p => hauteur(E.d, p, E.reste - p)[1])), us = E.poss.map(p => hauteur(E.d, p, E.reste - p)[0]), g = Math.min(0, ...us), D = Math.max(E.d, ...us);
    const petit = innerWidth < 620, fs = petit ? 34 : 24, k = Math.min((W - 170) / (D - g), (H - 118) / hm), x0 = (W - 76 - (D - g) * k) / 2 - g * k, y0 = H - 62, [u, v] = hauteur(E.d, x, y), f = z => z.toFixed(1);
    const A = [x0, y0], B = [x0 + E.d * k, y0], C = [x0 + u * k, y0 - v * k], cote = [[A, B, E.d], [B, C, y], [C, A, x]], P = [A, B, C], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    let n = ''; cote.forEach(([p, q, m]) => { for (let j = 1; j < m; j++) n += `<circle cx="${f(p[0] + (q[0] - p[0]) * j / m)}" cy="${f(p[1] + (q[1] - p[1]) * j / m)}" r="${E.N > 24 ? 4 : 6}"/>`; });
    const txt = (p, q, s, c) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let w = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L]; if (w[0] * (m[0] - G[0]) + w[1] * (m[1] - G[1]) < 0) w = w.map(z => -z); return `<text x="${f(m[0] + w[0] * (fs * .75 + 12))}" y="${f(m[1] + w[1] * (fs * .75 + 10) + fs * .34)}" text-anchor="middle" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="6" class="ob-mes">${s}</text>`; };
    let droit = '';
    if (fini) { const i = [y, x, E.d].indexOf(E.hyp); droit = MJ.Med.angleDroit(P[i], P[(i + 1) % 3], P[(i + 2) % 3], '#2b8a3e', 22).replace('stroke-width="2.4"', 'stroke-width="5"'); }
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Corde à ${E.N} intervalles : côtés ${E.d}, ${x} et ${y}"><rect width="${W}" height="${H}" fill="#e3f3ff"/><path d="M0 ${y0} H${W} V${H} H0 Z" fill="#dccb92"/>${fini ? `<image href="${art.img.laurier}" x="16" y="14" width="92" height="88"/>` : ''}<image href="${art.img.hypo}" x="${W - 84}" y="${H - 104}" width="76" height="90"/>
      <path d="M${P.map(p => p.map(f).join(' ')).join(' L')} Z" fill="${fini ? '#d3f9d8' : '#fff6da'}" stroke="#8a5a2b" stroke-width="7" stroke-linejoin="round"/>${droit}<g fill="#8a5a2b" stroke="#fff" stroke-width="1.5">${n}</g>${P.map((p, i) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${i === 2 ? 13 : 10}" fill="${i === 2 ? '#f6c445' : '#c8553d'}" stroke="${INK}" stroke-width="4"/>`).join('')}${txt(A, B, E.d, '#c2361d')}${txt(B, C, y, INK)}${txt(C, A, x, INK)}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    const calc = (E, x) => { const [p, q, r] = [E.d, x, E.reste - x].sort((i, j) => i - j); return { p, q, r, s: p * p + q * q, c: r * r }; };
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'gr-stage', titre: 'La corde des bâtisseurs', bouton: '🪢 Tendre la corde', titreFin: 'Tous les angles sont droits !', unite: ['angle droit', 'angles droits'],
      regles: ['Pas d’équerre sur le chantier ! Avec une corde à nœuds, les bâtisseurs tracent des <strong>angles droits</strong>.', 'Le côté rouge est fixé. Fais glisser le <strong>nœud jaune</strong> pour partager le reste de la corde, jusqu’à ce que le carré du plus grand côté soit égal à la somme des deux autres carrés.'],
      tour(api) {
        if (!sac.length) sac = [...shuffle([[5, 12, 13], [9, 12, 15], [5, 12, 13]]), ...shuffle([[6, 8, 10], [6, 8, 10], [6, 8, 10]]).map((t, i) => [t, i]), ...shuffle([1, 2]).map(i => [[3, 4, 5], i])];
        const S = sac.pop(), E = Array.isArray(S[0]) ? tirer(S[0], S[1]) : tirer(S), zone = h('div', { class: 'gr-zone' });
        let x = E.depart, essais = 0, fait = false;
        const curseur = h('input', { type: 'range', min: Math.min(...E.poss), max: Math.max(...E.poss), step: 1, value: x, class: 'gr-curseur', 'aria-label': 'Position du nœud jaune', oninput: () => bouger(+curseur.value) });
        const pas = s => h('button', { type: 'button', class: 'gr-pas', 'aria-label': s < 0 ? 'Un nœud de moins' : 'Un nœud de plus', onclick: () => bouger(x + s) }, s < 0 ? '−' : '+');
        const bouger = v => { if (fait || !E.poss.includes(v)) return; x = v; curseur.value = v; zone.innerHTML = dessin(art, E, x); };
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const R = calc(E, x), ok = R.s === R.c;
          if (!ok && !essais++) return api.essai(`${R.p}² + ${R.q}² = ${R.s}, mais ${R.r}² = ${R.c}.`);
          fait = true; if (!ok) x = E.bons[0];
          const V = calc(E, x), why = `${V.p}² + ${V.q}² = ${V.p * V.p} + ${V.q * V.q} = ${V.c} = ${V.r}² : d’après la réciproque, l’angle est droit.`;
          zone.innerHTML = dessin(art, E, x, true); reglage.remove(); valider.remove();
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        } }, '📐 Vérifier l’angle droit');
        const reglage = h('div', { class: 'gr-reglage' }, pas(-1), curseur, pas(1));
        api.info.innerHTML = 'Cherche les carrés : 3² = 9, 4² = 16, 5² = 25, 6² = 36…';
        zone.innerHTML = dessin(art, E, x);
        api.stage.replaceChildren(h('div', { class: 'gr-question' }, `Corde de ${E.N} intervalles : un côté en prend ${E.d}, partage les ${E.reste} autres.`), zone, reglage, valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gr-corde'] = mount;
  MJ.GAMES['gr-corde'].tirer = tirer;   // pour les vérifications
})(window.MJ);
