/* Mini-jeu « Le duel des archers » (3e · statistiques, partie IV : étendue et comparaison de séries).
   Deux archers tirent plusieurs volées. On demande l'étendue d'une série, l'archer le plus régulier
   (la plus petite étendue), la meilleure moyenne ou la meilleure médiane. Souvent, les deux archers ont la même
   moyenne : c'est l'étendue qui les départage, comme Léo et Maya dans la leçon. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const NOMS = [['Léo', 'Maya'], ['Inès', 'Hugo'], ['Jade', 'Nolan'], ['Lina', 'Sacha'], ['Chloé', 'Adam']];

  /* Série de n scores (sur 30) de moyenne m : régulière (écart faible) ou dispersée */
  function serieScores(n, m, ecart) {
    for (let t = 0; t < 400; t++) {
      const s = Array.from({ length: n - 1 }, () => Math.max(0, Math.min(30, m + rand(-ecart, ecart))));
      const der = n * m - s.reduce((a, b) => a + b, 0);
      if (der >= 0 && der <= 30 && Math.abs(der - m) <= ecart) return shuffle([...s, der]);
    }
    return Array(n).fill(m);
  }

  function mount(root, { art, scoreId, backHref }) {
    const { fr, moyenne, mediane, etendue } = MJ.Stat;
    return MJ.Foire.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fo-duel', titre: 'Le duel des archers', bouton: '🏹 En position !',
      consigne: 'Compare les deux archers : étendue, régularité, moyenne ou médiane.', seuils: [5, 9], unite: ['duel arbitré', 'duels arbitrés'],
      regles: ['Étendue = <strong>plus grand score − plus petit score</strong>. Plus elle est petite, plus l’archer est <strong>régulier</strong>.',
        'Moyenne et médiane disent qui a le meilleur niveau ; l’étendue dit qui est le plus régulier.'],
      tour(api) {
        const [A, B] = shuffle(pick(NOMS)), n = pick([5, 6, 7]), m = rand(18, 25);
        const memeMoy = Math.random() < .6;
        const sA = serieScores(n, m, rand(1, 3)), sB = serieScores(n, memeMoy ? m : m + pick([-3, -2, 2, 3]), rand(6, 9));
        const series = shuffle([[A, sA], [B, sB]]);
        const eA = etendue(sA), eB = etendue(sB);
        if (eA === eB) return this.tour(api);
        const carte = ([nom, s]) => h('div', { class: 'fo-archer' },
          h('img', { src: art.img.archer, alt: '' }),
          h('strong', {}, nom),
          h('div', { class: 'fo-scores' }, (type === 'mediane' ? s.slice().sort((x, y) => x - y) : s).map(x => h('span', { class: 'fo-score' }, x))));
        const types = ['etendue', 'regulier', 'regulier'];
        if (!memeMoy) types.push('moyenne');
        if (mediane(sA) !== mediane(sB)) types.push('mediane');
        const type = pick(types);
        const panneau = h('div', { class: 'fo-panneau-q' }, h('small', {}, `${n} volées, scores sur 30`));
        let rep, msg;
        if (type === 'etendue') {
          const [nom, s] = pick(series), e = etendue(s);
          panneau.append(h('strong', {}, `Étendue des scores de ${nom} ?`));
          rep = [{ html: String(e), bon: true }, ...[Math.max(...s), s[s.length - 1] - s[0], e + 1, e - 1, Math.max(...s) + Math.min(...s)].filter(x => x > 0 && x !== e).map(x => ({ html: String(Math.abs(x)), bon: false }))];
          rep = [rep[0], ...shuffle(rep.slice(1)).slice(0, 3)];
          msg = `${Math.max(...s)} − ${Math.min(...s)} = ${e}.`;
        } else if (type === 'regulier') {
          const reg = eA < eB ? A : B;
          panneau.append(h('strong', {}, 'Qui est le plus régulier ?'));
          rep = [{ html: reg, bon: true }, { html: reg === A ? B : A, bon: false }];
          msg = `Étendues : ${A} ${Math.max(...sA)} − ${Math.min(...sA)} = ${eA} ; ${B} ${Math.max(...sB)} − ${Math.min(...sB)} = ${eB}. ${reg} a la plus petite étendue${memeMoy ? ', à moyenne égale (' + fr(m) + ')' : ''}.`;
        } else if (type === 'moyenne') {
          const mA = moyenne(sA), mB = moyenne(sB), best = mA > mB ? A : B;
          panneau.append(h('strong', {}, 'Qui a la meilleure moyenne ?'));
          rep = [{ html: best, bon: true }, { html: best === A ? B : A, bon: false }];
          msg = `Moyennes : ${A} ${fr(mA)} ; ${B} ${fr(mB)}.`;
        } else {
          const mA = mediane(sA), mB = mediane(sB), best = mA > mB ? A : B;
          panneau.append(h('strong', {}, 'Qui a la meilleure médiane ?'));
          panneau.firstChild.textContent += ' · rangés dans l’ordre croissant';
          rep = [{ html: best, bon: true }, { html: best === A ? B : A, bon: false }];
          msg = `Scores rangés : médianes ${A} ${fr(mA)} ; ${B} ${fr(mB)}.`;
        }
        const zone = MJ.Foire.choix(rep, bon => {
          if (api.fini()) return;
          bon ? api.bon(msg) : api.faux(msg);
          api.plus(bon ? 1400 : 3000, () => this.tour(api));
        }, type === 'etendue' ? '' : 'fo-noms');
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'fo-pas-de-tir' }, ...series.map(carte), h('img', { class: 'fo-cible', src: art.img.cible, alt: '' })), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.duel = mount;
})(window.MJ);
