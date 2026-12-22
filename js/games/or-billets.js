/* Mini-jeu « La billetterie du concert » (5e · calculer avec des fractions, partie III : résoudre des problèmes).
   Deux parts du total sont connues : quelle part reste-t-il (1 − la somme), et combien cela fait-il ? Chaque problème a son schéma en barre.
   Jeu de réflexion : 8 problèmes en deux étapes. */
(function (MJ) {
  const { h, frac: f, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { ppcm, simple, suite, clavier } = MJ.Mus;
    const PROBLEMES = [
      { im: 'violoncelliste', q: (a, b, Q) => `La salle de concert a ${Q} places. ${a} des places sont pour les abonnés, ${b} pour les familles et les autres pour les élèves.`, e: ['abonnés', 'familles', 'élèves ?'], r: 'des places sont pour les élèves', n: 'Combien de places pour les élèves ?', u: 'places' },
      { im: 'violon', q: (a, b, Q) => `L’orchestre compte ${Q} musiciens : ${a} jouent des cordes, ${b} jouent des vents, les autres des percussions.`, e: ['cordes', 'vents', 'percu. ?'], r: 'des musiciens sont aux percussions', n: 'Combien de musiciens aux percussions ?', u: 'musiciens' },
      { im: 'chef3', q: (a, b, Q) => `La répétition dure ${Q} minutes : ${a} du temps pour s’accorder, ${b} pour le premier morceau et le reste pour la symphonie.`, e: ['accord', 'morceau', 'symph. ?'], r: 'du temps est pour la symphonie', n: 'Combien de minutes pour la symphonie ?', u: 'min' },
      { im: 'piano', q: (a, b, Q) => `L’école de musique a ${Q} € : elle dépense ${a} pour louer un piano, ${b} pour des pupitres et garde le reste.`, e: ['piano', 'pupitres', 'reste ?'], r: 'du budget reste', n: 'Combien d’euros reste-t-il ?', u: '€' },
      { im: 'trompette', q: (a, b, Q) => `${Q} élèves choisissent un instrument : ${a} prennent la guitare, ${b} la flûte et les autres la trompette.`, e: ['guitare', 'flûte', 'tromp. ?'], r: 'des élèves choisissent la trompette', n: 'Combien d’élèves choisissent la trompette ?', u: 'élèves' }
    ];
    /* n/d, m/e et des totaux qui se calculent de tête */
    const PARTS = [[1, 2, 1, 4, [40, 80, 100, 120]], [1, 3, 1, 2, [60, 120, 180]], [1, 4, 1, 3, [60, 120, 240]], [2, 5, 1, 4, [40, 60, 100, 200]], [2, 5, 1, 3, [30, 60, 150]],
      [1, 2, 1, 5, [50, 100, 200]], [1, 2, 2, 5, [50, 60, 100]], [3, 8, 1, 4, [40, 80, 160]], [1, 6, 1, 2, [60, 90, 120]], [3, 10, 1, 2, [50, 100, 200]], [1, 3, 1, 6, [60, 90, 120]]];
    const insec = t => t.replace(/ ([:;?!€])/g, '\u00a0$1');              // pas de « ? » ou de « : » seul en début de ligne
    let sacP = [], sacQ = [];
    const tirer = (sac, liste) => { if (!sac.length) sac.push(...shuffle(liste)); return sac.pop(); };
    const uniques = (bon, liste) => { const out = []; liste.forEach(([n, d]) => { if (n > 0 && n * bon[1] !== bon[0] * d && !out.some(o => o[0] * d === n * o[1])) out.push([n, d]); }); return out; };

    return MJ.Orch.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'or-billets', titre: 'La billetterie du concert', bouton: '🎟️ J’ouvre le guichet !',
      consigne: 'Trouve d’abord la part qui reste, puis la quantité.', unite: ['problème réussi', 'problèmes réussis'],
      regles: [`Le tout, c’est <strong>1</strong>. Additionne les deux parts connues, puis soustrais-les de 1 pour trouver la part qui reste.`,
        'Ensuite, prends cette fraction du total pour trouver combien cela fait.'],
      tour(api) {
        const S = tirer(sacQ, PROBLEMES), [n, d, m, e, totaux] = tirer(sacP, PARTS), Q = pick(totaux);
        const D = ppcm(d, e), x = n * D / d, y = m * D / e, z = D - x - y, bon = Q / D * z;
        const schema = h('div', { class: 'or-schema', html: `<svg class="or-barre" viewBox="-4 -4 408 82" role="img" aria-label="Schéma : ${S.e.join(', ')}">
          ${[[0, x, '#e5484d', S.e[0], `${n}/${d}`], [x, y, '#f2b632', S.e[1], `${m}/${e}`], [x + y, z, '#fff', S.e[2], '?']].map(([a, l, c, t, q]) => `<rect x="${a * 400 / D}" y="0" width="${l * 400 / D}" height="48" fill="${c}" stroke="#2a1633" stroke-width="4"/><text x="${(a + l / 2) * 400 / D}" y="33" text-anchor="middle" class="or-svg-txt" font-size="24">${q}</text><text x="${(a + l / 2) * 400 / D}" y="70" text-anchor="middle" class="or-svg-txt" font-size="15">${t}</text>`).join('')}</svg>` });
        const bas = h('div', { class: 'or-bas' });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'or-probleme' }, h('img', { src: art.img[S.im], alt: '' }), h('p', { html: insec(S.q(f(n, d), f(m, e), Q)) })), schema, bas);

        const why1 = `${f(n, d)} + ${f(m, e)} = ${f(x, D)} + ${f(y, D)} = ${suite(x + y, D)}, et 1 − ${f(x + y, D)} = ${suite(z, D)}`;
        const why2 = `${Q} ÷ ${D} = ${Q / D}${z > 1 ? ` et ${Q / D} × ${z} = ${bon}` : ''} ${S.u}`;
        let rate = false;
        const fractions = [[z, D], ...uniques([z, D], [[x + y, D], ...shuffle([[z + 1, D], [z + 2, D], [Math.abs(d + e - n - m), d + e], [z, 2 * D]])]).slice(0, 3)];
        bas.append(h('p', { class: 'or-question' }, insec(`Étape 1 : quelle fraction ${S.r} ?`)),
          MJ.Orch.choix(fractions.map(([a, b], i) => ({ html: simple(a, b), bon: i === 0 })), ok => {
            schema.innerHTML = clavier(D, [[x], [y], [z, '#8fd0f5']], { classe: 'or-clavier-large', taille: 7.5, H: 30, etiquettes: S.e.map(t => t.replace(' ?', '')) });
            if (ok) { MJ.U.sound('pop'); api.info.innerHTML = `<strong>Oui !</strong> ${why1}.`; }
            else { rate = true; api.essai(); api.info.innerHTML = `<strong>Raté !</strong> ${why1}. Continue avec cette part.`; }
            api.plus(ok ? 900 : 1600, etape2);
          }));
        function etape2() {
          const u = Q / D, faux = shuffle([...new Set([Q - bon, u, bon + u, bon + 10, bon - u, 2 * bon])].filter(q => q > 0 && q !== bon)).slice(0, 3);
          bas.innerHTML = '';
          bas.append(h('p', { class: 'or-question', html: insec(`Étape 2 : ${S.n}`) + ` <small>(${simple(z, D)} de ${Q})</small>` }),
            MJ.Orch.choix([{ html: `${bon} ${S.u}`, bon: true }, ...faux.map(q => ({ html: `${q} ${S.u}`, bon: false }))], ok => {
              if (ok) { api.bon(`${why2}.${rate ? ' (Demi-points : la première étape était ratée.)' : ''}`); api.suivant(2200); }
              else { api.faux(`${simple(z, D)} de ${Q} : ${why2}.`); api.continuer(); }
            }));
        }
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['or-billets'] = mount;
})(window.MJ);
