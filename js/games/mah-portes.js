/* Mini-jeu « Les portes mystères » (4e · probabilités, partie II : comparer deux probabilités).
   C'est l'activité d'accroche de la leçon : derrière chaque porte, des bonbons et des araignées. Il faut choisir la porte qui donne
   la plus grande PROBABILITÉ d'avoir un bonbon, pas celle qui en cache le plus. La porte s'ouvre ensuite sur un vrai tirage au hasard :
   on peut faire le bon choix et tomber quand même sur une araignée. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac, reduce } = MJ.U;
  /* [bonbons, cases en tout] : des probabilités qui se comparent de tête */
  const PORTES = [[1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 10], [6, 10], [7, 10], [9, 10], [4, 20], [8, 20], [10, 20], [12, 20], [14, 20], [2, 10], [5, 10], [5, 20]];

  /* { L: [{ k, n, html }], i : indice de la bonne porte, why } */
  function epreuve(num = 0) {
    const { nb } = MJ.Proba, { pc } = MJ.Manoir, n = num < 3 ? 2 : 3;
    for (;;) {
      const S = shuffle(PORTES).slice(0, n), P = S.map(([a, b]) => a / b), max = Math.max(...P), i = P.indexOf(max);
      if (P.some((x, k) => k !== i && max - x < .099)) continue;
      if (num % 2 === 0 && !S.some((s, k) => k !== i && s[0] > S[i][0])) continue;   // une fois sur deux, un piège : plus de bonbons, mais moins de chances
      const L = S.map(([a, b]) => ({ k: a, n: b, forme: num > 3 && rand(0, 2) === 0 ? pick([nb(a / b), pc(a, b), frac(...reduce(a, b))]) : null }));
      return { L, i, why: L.map((p, k) => `${'ABC'[k]} : ${p.forme ? '' : `${p.k} sur ${p.n} = `}${nb(p.k / p.n)}`).join(' ; ') + '.' };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'mah-stage', titre: 'Les portes mystères', bouton: '🚪 Toc, toc, toc !', titreTemps: 'Minuit : les portes se ferment !', unite: ['bon choix', 'bons choix'], seuils: [6, 11],
      consigne: 'Quelle porte donne le plus de chances d’avoir un bonbon ?',
      regles: ['Derrière chaque porte, un fantôme tire au hasard : un <strong>bonbon</strong> ou une <strong>araignée</strong>. Touche la porte où tu as <strong>le plus de chances</strong> d’avoir un bonbon.', 'La porte qui cache le plus de bonbons n’est pas toujours la meilleure : pense au <strong>total</strong> !'],
      tour(api) {
        const E = epreuve(num++); let fait = false;
        const bts = E.L.map((p, k) => {
          const gagne = Math.random() < p.k / p.n, vue = h('div', { class: 'mah-vue', html: art.porte(art.COULPORTES[k], 'ABC'[k], gagne ? 'bonbon' : 'araignee') });
          return h('button', { class: 'mah-choix-porte', type: 'button', onclick: () => {
            if (fait || api.fini()) return;
            fait = true; const ok = k === E.i;
            bts.forEach(b => { b.disabled = true; }); bts[E.i].classList.add('mah-ok'); if (!ok) bts[k].classList.add('mah-ko');
            bts[k].classList.add('mah-ouverte');
            const suite = ok && !gagne ? ' Tu tombes sur une araignée, mais c’était le bon choix !' : !ok && gagne ? ' Tu as eu de la chance, mais ce n’était pas le bon choix.' : '';
            if (ok) { api.bon(E.why + suite); api.suivant(gagne ? 1200 : 2200); } else { api.faux(E.why + suite); api.suivant(3400); }
          } }, vue, h('span', { class: 'mah-dedans', html: p.forme ? `<b>P(bonbon) = ${p.forme}</b>` : `<b><img src="${art.img.bonbon}" alt="bonbons"> ${p.k}</b><b><img src="${art.img.araignee}" alt="araignées"> ${p.n - p.k}</b>` }));
        });
        api.stage.replaceChildren(h('div', { class: 'mah-portes' }, bts), MJ.Manoir.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mah-portes'] = mount;
  Object.assign(mount, { epreuve });   // pour les vérifications
})(window.MJ);
