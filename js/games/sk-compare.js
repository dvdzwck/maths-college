/* Mini-jeu « Le duel des rampes » (6e · angles, partie I : comparer des angles).
   Deux ou trois angles faits de planches plus ou moins longues : lequel est le plus grand (ou le plus petit) ?
   Le piège de la leçon : les longues planches ne font pas les grands angles. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  function tirer(n) {
    for (;;) {
      const A = Array.from({ length: n }, () => rand(4, 32) * 5).sort((a, b) => a - b);
      if (A.some((a, i) => i && a - A[i - 1] < (a > 90 ? 25 : 18))) continue;
      const sens = pick(['grand', 'grand', 'petit']), L = shuffle([60, 84, 108].slice(0, n === 2 ? 3 : n)).slice(0, n);
      /* trois fois sur quatre, le plus grand angle a les planches les plus courtes */
      if (Math.random() < .75) L.sort((a, b) => b - a);
      const cartes = shuffle(A.map((a, i) => ({ a, L: L[i], rot: pick([0, 0, rand(0, 23) * 15]) })));
      const bon = sens === 'grand' ? A[n - 1] : A[0];
      return { sens, cartes, bon };
    }
  }

  function mount(root, { scoreId, backHref }) {
    let tours = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'sk-stage', titre: 'Le duel des rampes', bouton: '🛹 C’est parti !', titreTemps: 'Fin du duel !', unite: ['duel gagné', 'duels gagnés'], seuils: [10, 18],
      consigne: 'Regarde l’ouverture, pas la longueur des planches.',
      regles: ['Chaque angle est fait de deux planches. Touche vite l’angle demandé : le plus <strong>grand</strong> ou le plus <strong>petit</strong>.', 'Attention au piège : seule l’<strong>ouverture</strong> compte, pas la longueur des planches !'],
      tour(api) {
        const E = tirer(tours++ % 5 < 3 ? 2 : 3), S = MJ.Skate;
        let fait = false;
        const bts = E.cartes.map((c, i) => h('button', { class: 'fo-rep sk-duel', type: 'button', 'aria-label': `angle ${i + 1}`, html: S.planches({ a: c.a, L: c.L, rot: c.rot }), onclick: () => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = c.a === E.bon;
          bts.forEach((b, k) => { const d = E.cartes[k]; b.disabled = true; b.innerHTML = S.planches({ a: d.a, L: d.L, rot: d.rot, txt: `${d.a}°` }); if (d.a === E.bon) b.classList.add('fo-bon'); });
          if (!ok) bts[i].classList.add('fo-mauvais');
          const why = `Le plus ${E.sens} angle mesure ${E.bon}°.`;
          ok ? api.bon(why) : api.faux(`${why} La longueur des planches ne compte pas.`);
          api.suivant(ok ? 900 : 2800);
        } }));
        api.stage.replaceChildren(h('div', { class: 'sk-question', html: `Touche le plus <strong class="sk-${E.sens}">${E.sens}</strong> angle` }), h('div', { class: `sk-cartes sk-n${E.cartes.length}` }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sk-compare'] = mount;
  MJ.GAMES['sk-compare'].tirer = tirer;   // pour les vérifications
})(window.MJ);
