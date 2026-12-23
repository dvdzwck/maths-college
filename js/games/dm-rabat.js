/* Mini-jeu « Le rabat manquant » (6e · chapitre 20, partie I) : compléter un patron.
   Une fois sur deux, un patron de cube à qui il manque un carré : où le coller pour que le carton se ferme ?
   Sinon, un patron de pavé droit à qui il manque un rectangle : lequel faut-il coller sur le trait rouge ?
   Le carton se plie vraiment, même quand la réponse est fausse. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const DIMS = [[5, 3, 2], [4, 3, 2], [5, 4, 2], [5, 4, 3], [6, 4, 2], [6, 3, 2]];

  function mount(root, { art, scoreId, backHref }) {
    const { deCarres, superposees, hexaminos, animer, aplat, patronPave } = MJ.Bati, { INK } = MJ.Dem, K = ['#f6d3a0', '#ffd34d', '#f08a7c'];
    const VOIS = [[1, 0], [-1, 0], [0, 1], [0, -1]], dans = (l, c) => l.some(p => p[0] === c[0] && p[1] === c[1]);
    const connexe = l => { const vu = [l[0]]; for (let i = 0; i < vu.length; i++) VOIS.forEach(([a, b]) => { const c = [vu[i][0] + a, vu[i][1] + b]; if (dans(l, c) && !dans(vu, c)) vu.push(c); }); return vu.length === l.length; };
    const ferme = l => !superposees(deCarres(l));
    /* 5 carrés, une bonne place et trois mauvaises */
    function tireCube() {
      for (;;) {
        const six = pick(hexaminos().bons).map(p => p.slice()), t = pick([([x, y]) => [x, y], ([x, y]) => [-y, x], ([x, y]) => [x, -y], ([x, y]) => [y, x]]), L = six.map(t), i = Math.floor(Math.random() * 6), cinq = L.filter((_, k) => k !== i);
        if (!connexe(cinq)) continue;
        const places = []; cinq.forEach(([x, y]) => VOIS.forEach(([a, b]) => { const c = [x + a, y + b]; if (!dans(cinq, c) && !dans(places, c)) places.push(c); }));
        const faux = places.filter(c => !ferme([...cinq, c]));
        if (faux.length >= 3) return { cinq, bon: L[i], places: shuffle([L[i], ...shuffle(faux).slice(0, 3)]) };
      }
    }
    const zonePli = () => h('div', { class: 'dm-pli' });
    const attendre = (api, fn) => api.plus(1500, fn);

    function cube(api) {
      const q = tireCube(), E = 46, tous = [...q.cinq, ...q.places], x0 = Math.min(...tous.map(p => p[0])), y1 = Math.max(...tous.map(p => p[1])), nx = Math.max(...tous.map(p => p[0])) - x0 + 1, ny = y1 - Math.min(...tous.map(p => p[1])) + 1;
      const carre = ([x, y], f, plus = '') => `<path d="M${(x - x0) * E} ${(y1 - y) * E} h${E} v${E} h${-E} Z" fill="${f}" stroke="${INK}" stroke-width="3" ${plus}/>`;
      const zone = zonePli(), dessine = () => {
        zone.innerHTML = `<svg class="dm-fig" viewBox="-4 -4 ${nx * E + 8} ${ny * E + 8}" style="--w:${Math.round((nx * E + 8) * 1.1)}px" role="group" aria-label="Patron de cube auquel il manque un carré">${q.places.map((p, i) => `<g class="dm-place${rates.includes(i) ? ' dm-rate' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="Place ${i + 1}">${carre(p, '#fff', 'stroke-dasharray="7 5"')}<text x="${(p[0] - x0 + .5) * E}" y="${(y1 - p[1] + .5) * E + 8}" text-anchor="middle" class="dm-lab" font-size="24" fill="#b8401c">${i + 1}</text></g>`).join('')}${q.cinq.map(p => carre(p, K[0])).join('')}</svg>`;
        zone.querySelectorAll('.dm-place').forEach(g => { const f = () => jouer(+g.dataset.i); g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
      };
      const rates = []; let occupe = false;
      function plier(p, fin) {
        const N = deCarres([...q.cinq, p]), D = superposees(N);
        animer(zone, N, { px: 330, couleur: i => (D && D.includes(i) ? K[2] : N[i].cell[0] === p[0] && N[i].cell[1] === p[1] ? K[1] : K[0]) }, 1000, fin);
      }
      function jouer(i) {
        if (occupe || api.fini() || rates.includes(i)) return;
        occupe = true;
        const p = q.places[i], ok = p === q.bon, why = `À la place ${q.places.indexOf(q.bon) + 1}, les 6 carrés se replient sur les 6 faces.`;
        if (ok) { plier(p); api.bon(why); return api.continuer(); }
        plier(p); rates.push(i);
        if (rates.length === 1) { api.essai('Deux faces se superposent (en rouge), et il reste un trou.'); return attendre(api, () => { occupe = false; dessine(); }); }
        api.faux(why); attendre(api, () => { plier(q.bon); api.continuer(); });
      }
      dessine();
      api.stage.dataset.rep = q.places.indexOf(q.bon); api.stage.dataset.genre = 'cube';
      return { t: 'Où coller le <strong>6<sup>e</sup> carré</strong> pour fermer ce cube ? Touche un numéro.', zone, bas: null };
    }

    function pave(api) {
      const [a, b, c] = pick(DIMS), N = patronPave(a, b, c), i = pick([2, 3, 4, 5]), M = N.filter((_, k) => k !== i), f = N[i];
      const lab = (x, y) => [Math.max(x, y), Math.min(x, y)], bonne = f.base ? lab(a, b) : f.lat % 2 ? lab(b, c) : lab(a, c), t = x => `${x[0]} cm sur ${x[1]} cm`;
      const e = Math.min(370 / (2 * a + 2 * b), 215 / (c + a)), px = 2 * e * (a + b);
      const T = M.flatMap(g => g.P), X0 = Math.min(...T.map(p => p[0])), X1 = Math.max(...T.map(p => p[0])), Y0 = Math.min(...T.map(p => p[1])), Y1 = Math.max(...T.map(p => p[1])), z = p => [(p[0] - X0) * e, (Y1 - p[1]) * e];
      const [r1, r2] = [z(f.a), z(f.b)], haut = N.find((g, k) => g.base && k !== i), hx = Math.max(...haut.P.map(p => p[0])), cote = (p, s, dx, dy, anc = 'middle') => { const q = z(p); return `<text x="${q[0] + dx}" y="${q[1] + dy}" text-anchor="${anc}" class="dm-lab" font-size="17" fill="#0f5f96">${s} cm</text>`; };
      /* cotes : la largeur b sur le rabat du haut ou du bas, sa longueur a, et la hauteur c au bord de la bande */
      const yB = haut.P.some(p => p[1] > c + .01), yBord = yB ? c + a : -a, xL = Math.min(...M.filter(g => !g.base).flatMap(g => g.P.map(p => p[0])));
      const s = M.map(g => `<path d="M${g.P.map(z).map(p => p.join(' ')).join(' L')} Z" fill="${K[0]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('') + `<path d="M${r1.join(' ')} L${r2.join(' ')}" stroke="#d4281a" stroke-width="8" stroke-linecap="round"/>`
        + cote([(hx + hx - b) / 2, yBord], b, 0, yB ? 22 : -8) + cote([hx, yB ? c + a / 2 : -a / 2], a, 8, 6, 'start') + cote([xL, c / 2], c, -8, 6, 'end');
      const zone = zonePli(); zone.innerHTML = `<svg class="dm-fig" viewBox="${-60} ${-14} ${(X1 - X0) * e + 116} ${(Y1 - Y0) * e + 28}" style="--w:${Math.round((X1 - X0) * e + 116)}px" role="img" aria-label="Patron d’un carton de ${a} cm sur ${b} cm sur ${c} cm, sans un de ses rectangles">${s}</svg>`;
      const rect = ([x, y]) => { const k = 12; return `<svg viewBox="-3 -3 ${x * k + 6} ${y * k + 6}" width="${x * k + 6}" height="${y * k + 6}" aria-hidden="true"><rect width="${x * k}" height="${y * k}" fill="${K[1]}" stroke="${INK}" stroke-width="3"/></svg><span>${t([x, y])}</span>`; };
      const rouge = Math.round(Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]));
      const rep = shuffle([lab(a, b), lab(a, c), lab(b, c)]).map(x => ({ html: rect(x), bon: x.join() === bonne.join(), indice: x.includes(rouge) ? `Le trait rouge mesure bien ${rouge} cm, mais regarde quelle face est déjà en double.` : `Le trait rouge mesure ${rouge} cm : il faut un rectangle avec un côté de ${rouge} cm.` }));
      const E = MJ.Explo.essais(api, rep, { classe: 'dm-rabats', pourquoi: `Les faces opposées sont identiques : il manque la deuxième face de ${t(bonne)}.`, fin: () => animer(zone, N, { px: Math.min(px, 340), couleur: k => (k === i ? K[1] : K[0]) }, 1100) });
      api.stage.dataset.rep = rep.findIndex(r => r.bon); api.stage.dataset.genre = 'pave';
      return { t: 'Quel <strong>rectangle</strong> coller sur le <strong>trait rouge</strong> pour fermer ce carton ?', zone, bas: E.el };
    }
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dm-stage', serie: 8, titre: 'Le rabat manquant', bouton: '📦 Plier les cartons', titreFin: 'Tous les cartons sont pliés !', unite: ['carton bien fermé', 'cartons bien fermés'],
      regles: ['Les cartons arrivent à plat, mais il leur manque un morceau ! Plie-les dans ta tête pour trouver <strong>où le coller</strong>, ou <strong>quel rectangle</strong> choisir.', 'Après ta réponse, le carton se plie : tu vois s’il se ferme bien.'],
      tour(api) {
        const { t, zone, bas } = (num++ % 2 ? pave : cube)(api);
        api.stage.replaceChildren(h('div', { class: 'dm-ordre', html: t }), h('div', { class: 'dm-ligne' }, h('div', { class: 'dm-dessin' }, zone)), ...(bas ? [bas] : []));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dm-rabat'] = mount;
})(window.MJ);
