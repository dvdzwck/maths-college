/* Mini-jeux du chapitre 20 de CE1 « Les figures planes et le cercle » :
   ab-jardin (reconnaître), ab-parterres (terminer une figure), ab-danse (tracer et lire un cercle), ab-portrait (devinettes). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U, G = MJ.GAMES;
  const { forme, angleDroit, compas, premiers, Geo } = J, { svg, croix, trait } = Geo, L = 640, H = 330;
  const COUL = ['#ffd84a', '#ffb3a7', '#b9dcff', '#c4ebb4', '#e3c4f5'];

  /* Le jardin des figures : toucher toutes les figures demandées. */
  G['ab-jardin'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'ab-jardin',
    regles: ['Lili vole au-dessus des parterres de fleurs.', 'Touche toutes les figures demandées. Il y en a plusieurs.'],
    tour(api) {
      const n = api.n, k = ['triangle', 'carre', 'rectangle', 'trect', 'carre', 'rectangle', 'trect'][n - 1], nb = 3;
      const BONS = { triangle: ['triangle', 'triangle2', 'trect'], carre: ['carre'], rectangle: ['rectangle', 'fin'], trect: ['trect', 'trect2'] }[k], AUTRES = { triangle: ['carre', 'trapeze', 'losange', 'cercle', 'penta'], carre: ['rectangle', 'losange', 'fin', 'triangle', 'cercle'], rectangle: ['para', 'trapeze', 'triangle', 'cercle', 'hexa'], trect: ['triangle', 'triangle2', 'triangle', 'para', 'carre'] }[k];
      const noms = { triangle: 'triangles', carre: 'carrés', rectangle: 'rectangles', trect: 'triangles rectangles' }[k], explique = { triangle: 'Un triangle a 3 côtés.', carre: 'Un carré a 4 angles droits et 4 côtés de même longueur.', rectangle: 'Un rectangle a 4 angles droits.', trect: 'Un triangle rectangle a 3 côtés et un angle droit.' }[k];
      const aide = `Regarde bien. ${explique}`;
      J.prevoir(aide, explique);
      api.consigne(`Touche les ${nb} ${noms}.`);
      const l = shuffle([...premiers(nb).map(i => BONS[i % BONS.length]), ...AUTRES]), tourne = n < 3 ? 0 : n < 5 ? 2 : 5;
      const vue = h('div', { class: 'cv-tableau ab-pre', html: svg(L, H, l.map((t, i) => { const c = [80 + 160 * (i % 4), 84 + 160 * Math.floor(i / 4)]; return `<g class="cv-point" data-i="${i}"><rect class="cv-halo" x="${c[0] - 76}" y="${c[1] - 78}" width="152" height="156" rx="18"/>${forme(t, c, 58, rand(-tourne, tourne) * 9, { fond: COUL[rand(0, 4)], code: true })}</g>`; }).join('')) });
      let fini = false; const vus = new Set(), finir = () => { fini = true; vue.classList.add('fini', 'mesure'); };
      J.toucher(vue, '.cv-point', g => {
        const i = +g.dataset.i; if (fini || vus.has(i) || g.classList.contains('ko')) return;
        if (BONS.includes(l[i])) { vus.add(i); g.classList.add('ok'); sound('pop'); if (vus.size === nb) { api.essai(true, { explique }); finir(); } return; }
        g.classList.add('ko'); vue.classList.add('mesure');
        if (api.essai(false, { indice: aide, explique }) !== 'encore') { vue.querySelectorAll('.cv-point').forEach((e, j) => { if (BONS.includes(l[j])) e.classList.add('ok'); }); finir(); }
      });
      api.stage.append(vue);
    }
  });

  /* Les parterres : placer le dernier sommet sur le quadrillage. */
  G['ab-parterres'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'ab-parterres',
    regles: ['Zoé trace des parterres de fleurs avec des cordes.', 'Touche le point où il faut planter le dernier piquet.'],
    tour(api) {
      const n = api.n, P = 64, HP = 350, nd = ([a, b]) => [32 + a * P, 15 + b * P], t = ['carre', 'rectangle', 'trect', 'rectangle', 'carre', 'trect', 'rectangle'][n - 1];
      const [S, u, v] = [
        [[rand(1, 5), 1], [3, 0], [0, 3]], [[rand(1, 3), 1], [5, 0], [0, 2]], [[rand(1, 4), 4], [4, 0], [0, -3]], [[rand(4, 6), 0], [0, 4], [2, 0]],
        [[rand(3, 5), 1], [2, 1], [-1, 2]], [[rand(3, 5), 4], [2, -1], [-1, -2]], [[rand(3, 4), 0], [4, 2], [-1, 2]]
      ][n - 1], plus = (p, ...q) => q.reduce(([a, b], [x, y]) => [a + x, b + y], p);
      const A = plus(S, u), B = plus(S, v), D = plus(S, u, v), tri = t === 'trect';
      const juste = ([a, b]) => (tri ? (a - S[0]) * u[0] + (b - S[1]) * u[1] === 0 && (a !== S[0] || b !== S[1]) : a === D[0] && b === D[1]);
      const aide = { carre: 'Les 4 côtés du carré ont la même longueur. Compte les carreaux.', rectangle: 'Les côtés l’un en face de l’autre ont la même longueur. Compte les carreaux.', trect: 'Il faut un angle droit au point S. Imagine le coin de l’équerre.' }[t], explique = { carre: 'Le carré a 4 angles droits et 4 côtés de même longueur.', rectangle: 'Le rectangle a 4 angles droits.', trect: 'L’angle droit est au point S. C’est un triangle rectangle.' }[t];
      J.prevoir(aide, explique);
      api.consigne({ carre: 'Touche le quatrième sommet du carré.', rectangle: 'Touche le quatrième sommet du rectangle.', trect: 'Touche un point pour faire un triangle rectangle. L’angle droit est en S.' }[t]);
      const piquet = p => { const [x, y] = nd(p); return `<circle cx="${x}" cy="${y}" r="9" fill="#7a4a2a" stroke="#2b2a33" stroke-width="3"/>`; }, noeuds = [];
      for (let b = 0; b < 6; b++) for (let a = 0; a < 10; a++) if (![S, A, ...(tri ? [] : [B])].some(p => p[0] === a && p[1] === b)) noeuds.push([a, b]);
      const vue = h('div', { class: 'cv-tableau ab-pre', html: svg(L, HP, `<path d="${premiers(10).map(i => `M${32 + i * P} 0V${HP}`).join('')}${premiers(6).map(i => `M0 ${15 + i * P}H${L}`).join('')}" stroke="#8fb886" stroke-width="2"/><g class="ab-dessin">${trait(nd(S), nd(A), '#c62f2f', 6)}${tri ? '' : trait(nd(S), nd(B), '#c62f2f', 6)}</g>${[S, A, ...(tri ? [] : [B])].map(piquet).join('')}${tri ? `<text x="${nd(S)[0] - 22}" y="${nd(S)[1] + (S[1] > 3 ? 34 : -14)}" font-family="Andika" font-weight="700" font-size="28">S</text>` : ''}${noeuds.map((p, i) => { const [x, y] = nd(p); return `<g class="cv-point" data-i="${i}" aria-label="Colonne ${p[0] + 1}, ligne ${p[1] + 1}"><circle class="cv-halo" cx="${x}" cy="${y}" r="27"/><circle cx="${x}" cy="${y}" r="4" fill="#3c6b35"/></g>`; }).join('')}`) });
      let fini = false; const dessin = vue.querySelector('.ab-dessin');
      const tracer = p => { const l = (tri ? [S, A, p] : [S, A, p, B]).map(nd), m = l.length; dessin.innerHTML = `<path d="M${l.map(q => q.join(' ')).join('L')}Z" fill="#ffd84a" fill-opacity=".6" stroke="#c62f2f" stroke-width="6" stroke-linejoin="round"/>${(tri ? [0] : premiers(4)).map(i => angleDroit(l[i], l[(i + 1) % m], l[(i + m - 1) % m], 17)).join('')}`; };
      J.toucher(vue, '.cv-point', g => {
        if (fini || g.classList.contains('ko')) return;
        const p = noeuds[+g.dataset.i], ok = juste(p), st = api.essai(ok, { indice: aide, explique });
        if (st === 'encore') { g.classList.add('ko'); return; }
        fini = true; const bon = ok ? p : tri ? B : D; if (!ok) g.classList.add('ko');
        tracer(bon); vue.querySelectorAll('.cv-point')[noeuds.findIndex(q => q[0] === bon[0] && q[1] === bon[1])].classList.add('ok'); vue.classList.add('fini');
      });
      api.stage.append(vue);
    }
  });

  /* La danse de Lili : tracer un cercle au compas, trouver le centre ou un point du cercle. */
  G['ab-danse'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'ab-danse',
    regles: ['Lili danse en rond autour des fleurs.', 'Pour tracer un cercle, touche d’abord le centre, puis un point du cercle.'],
    tour(api) {
      const n = api.n, quoi = ['tracer', 'centre', 'tracer', 'sur', 'tracer', 'sur', 'tracer'][n - 1], [o, a, b, c, d] = shuffle('ABCDEFGHKMOP'.split('')).slice(0, 5), K = [rand(260, 380), 176], R = rand(88, 128), g0 = rand(0, 11) * 30;
      const l = [{ nom: o, p: K }, { nom: a, p: Geo.bout(K, g0, R) }, { nom: b, p: Geo.bout(K, g0 + 100, R * .52) }, { nom: c, p: [K[0] > 320 ? 60 : 580, rand(60, 130)] }, { nom: d, p: [K[0] > 320 ? 80 : 560, rand(220, 285)] }];
      const dehors = 'Un point du cercle est juste sur la ligne.', aides = { centre: 'Le centre est au milieu, à la même distance de toute la ligne.', sur: dehors, pointe: `La pointe du compas se pique sur le centre, le point ${o}.`, mine: `Le cercle doit passer par le point ${a}.` };
      const explique = { tracer: `La pointe est sur ${o}, et la mine passe par ${a}.`, centre: `Le centre du cercle est le point ${o}.`, sur: `Le point ${a} est sur la ligne du cercle.` }[quoi];
      J.prevoir(...(quoi === 'tracer' ? [aides.pointe, aides.mine] : [aides[quoi]]), explique);
      api.consigne({ tracer: `Trace le cercle de centre ${o} qui passe par ${a}.`, centre: 'Touche le centre du cercle.', sur: 'Touche le point qui est sur le cercle.' }[quoi]);
      const cercle = (p, q, col) => `<circle cx="${p[0]}" cy="${p[1]}" r="${Math.hypot(p[0] - q[0], p[1] - q[1])}" fill="none" stroke="${col}" stroke-width="6"/>`;
      const vue = h('div', { class: 'cv-tableau cv-plan', html: svg(L, H, `<g class="ab-dessin">${quoi === 'tracer' ? '' : cercle(K, l[1].p, '#1969be')}</g>${l.map((x, i) => `<g class="cv-point" data-i="${i}"><circle class="cv-halo" cx="${x.p[0]}" cy="${x.p[1]}" r="30"/>${croix(x.p, x.nom, [20, -14])}</g>`).join('')}<g class="ab-outil"></g>`) });
      const dessin = vue.querySelector('.ab-dessin'), outil = vue.querySelector('.ab-outil'), pts = vue.querySelectorAll('.cv-point');
      let fini = false, pointe = -1;
      const montrer = (i, j, ok) => { dessin.innerHTML = cercle(l[i].p, l[j].p, ok ? '#1969be' : '#c62f2f'); outil.innerHTML = compas(l[i].p, l[j].p); };
      J.toucher(vue, '.cv-point', e => {
        if (fini || e.classList.contains('ko')) return;
        const i = +e.dataset.i;
        if (quoi !== 'tracer') {
          const bon = quoi === 'centre' ? 0 : 1, st = api.essai(i === bon, { indice: aides[quoi], explique });
          if (st === 'encore') { e.classList.add('ko'); return; }
          fini = true; if (st === 'fini') e.classList.add('ko'); pts[bon].classList.add('ok'); vue.classList.add('fini'); return;
        }
        if (pointe < 0) { pointe = i; dessin.innerHTML = ''; e.classList.add('pris'); outil.innerHTML = compas(l[i].p, [l[i].p[0] + 40, l[i].p[1]]); sound('pop'); return; }
        if (pointe === i) { pointe = -1; e.classList.remove('pris'); outil.innerHTML = ''; return; }
        const ok = pointe === 0 && i === 1, st = api.essai(ok, { indice: pointe !== 0 ? aides.pointe : aides.mine, explique });
        montrer(pointe, i, ok); pts.forEach(x => x.classList.remove('pris'));
        if (st === 'encore') { pointe = -1; api.plus(1500, () => { if (pointe < 0 && !fini) { dessin.innerHTML = ''; outil.innerHTML = ''; } }); return; }
        fini = true; if (!ok) montrer(0, 1, true); pts[0].classList.add('ok'); pts[1].classList.add('ok'); vue.classList.add('fini');
      });
      api.stage.append(vue);
    }
  });

  /* Qui suis-je ? : une figure se décrit, il faut la trouver. */
  const PORTRAITS = [
    [['J’ai 3 côtés et aucun angle droit.', 'triangle', ['carre', 'rectangle', 'trect']], ['J’ai 5 côtés et 5 sommets.', 'penta', ['carre', 'triangle', 'hexa']]],
    [['J’ai 4 angles droits et 4 côtés de même longueur.', 'carre', ['rectangle', 'losange', 'trapeze']], ['J’ai 3 côtés et un angle droit.', 'trect', ['triangle', 'carre', 'rectangle']]],
    [['Je n’ai pas de sommet. Tous mes points sont à la même distance du centre.', 'cercle', ['hexa', 'carre', 'penta']], ['J’ai 6 côtés, comme les alvéoles de la ruche.', 'hexa', ['penta', 'carre', 'trapeze']]],
    [['J’ai 4 angles droits, mais mes côtés n’ont pas tous la même longueur.', 'rectangle', ['carre', 'para', 'losange']]],
    [['J’ai 4 côtés de même longueur, mais aucun angle droit.', 'losange', ['carre', 'rectangle', 'trapeze']], ['J’ai 3 sommets, et l’un de mes angles est droit.', 'trect2', ['triangle', 'triangle2', 'fin']]],
    [['J’ai 4 côtés, mais je n’ai aucun angle droit. Mes côtés n’ont pas tous la même longueur.', 'trapeze', ['carre', 'fin', 'triangle2']], ['Je suis une ligne ronde, et je ne suis pas coloriée à l’intérieur.', 'cercle', ['disque', 'hexa', 'losange']]],
    [['J’ai autant de côtés que le carré et 4 angles droits, mais je ne suis pas un carré.', 'fin', ['carre', 'para', 'losange']], ['J’ai un côté de moins que le carré, et un angle droit.', 'trect', ['triangle', 'rectangle', 'triangle2']]]
  ];
  const QUI = { triangle: 'un triangle', triangle2: 'un triangle', penta: 'une figure à 5 côtés', carre: 'un carré', trect: 'un triangle rectangle', trect2: 'un triangle rectangle', cercle: 'un cercle', hexa: 'une figure à 6 côtés', rectangle: 'un rectangle', fin: 'un rectangle', losange: 'une figure à 4 côtés sans angle droit', trapeze: 'une figure à 4 côtés sans angle droit' };
  G['ab-portrait'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'ab-portrait',
    regles: ['Une figure se cache dans la ruche.', 'Lis ses indices, puis touche la bonne figure.'],
    tour(api) {
      const n = api.n, [txt, t, faux] = pick(PORTRAITS[n - 1]), aide = 'Compte les côtés, puis cherche les petits carrés rouges des angles droits.', explique = `C’est ${QUI[t]}.`;
      J.prevoir(aide, explique);
      api.consigne(`${txt} Qui suis-je ?`);
      api.stage.append(J.choix(shuffle([t, ...faux]).map((x, i) => ({ html: J.formeSeule(x, n < 3 ? 0 : rand(-3, 3) * 8, { fond: COUL[i], code: true }), ok: x === t })), op => api.essai(op.ok, { indice: aide, explique }), 'ab-figures'));
    }
  });
})(window.MJ);
