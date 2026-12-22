/* Mini-jeu « Le choix du gorille » (3e · probabilités, partie II : comparer deux probabilités).
   Deux sacs de fruits : dans lequel le gorille a-t-il le plus de chances de piocher le fruit qu'il veut ?
   Piège : le sac qui contient le plus de mangues n'est pas toujours le meilleur. Jeu de réflexion : 8 choix, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle, frac } = MJ.U;
  const { sac, contenu, FRUITS, egal, compte } = MJ.Proba;

  /* [favorables, total] pour chaque sac ; piege : le sac le plus rempli en fruits voulus est le moins bon */
  const PIEGES = [[[3, 5], [5, 10]], [[2, 4], [4, 10]], [[1, 2], [4, 10]], [[3, 4], [6, 10]], [[4, 5], [7, 10]], [[2, 5], [3, 10]], [[2, 4], [3, 8]], [[3, 5], [4, 8]]];
  const EGAUX = [[[2, 5], [4, 10]], [[1, 2], [4, 8]], [[3, 4], [6, 8]], [[1, 5], [2, 10]], [[2, 4], [5, 10]], [[4, 5], [8, 10]]];
  const DIRECTS = [[[3, 5], [2, 5]], [[7, 10], [3, 5]], [[5, 8], [2, 4]], [[4, 5], [6, 10]], [[9, 10], [4, 5]]];

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'hz-sacs', titre: 'Le choix du gorille', bouton: '🦍 Aider le gorille', unite: ['bon choix', 'bons choix'],
      consigne: 'Dans quel sac a-t-il le plus de chances ? Compare les deux probabilités.',
      regles: ['Le gorille pioche un fruit sans regarder. Touche le sac qui lui donne <strong>le plus de chances</strong> d’avoir son fruit préféré.',
        'Le sac qui contient le plus de mangues n’est pas toujours le meilleur : calcule issues favorables ÷ total !'],
      tour(api) {
        if (!file.length) file = [pick(DIRECTS), ...shuffle([...shuffle(PIEGES).slice(0, 4), ...shuffle(EGAUX).slice(0, 2), pick(DIRECTS)])];
        const D = shuffle(file.shift()), [f, g] = shuffle(Object.keys(FRUITS)), v = D.map(([k, n]) => k / n);
        const S = D.map(([k, n]) => ({ [f]: k, [g]: n - k }));
        const bon = Math.abs(v[0] - v[1]) < 1e-9 ? 2 : v[0] > v[1] ? 0 : 1;
        let fait = false;
        const juger = (i, b) => {
          if (fait || api.fini()) return;
          fait = true;
          boutons.forEach((x, k) => { x.disabled = true; if (k === bon) x.classList.add('hz-ok'); });
          if (i !== bon) b.classList.add('hz-ko');
          const calc = D.map(([k, n], j) => `Sac ${'AB'[j]} : ${egal(k, n)}`).join(' ; '), fin = bon === 2 ? 'C’est la même probabilité.' : `Le sac ${'AB'[bon]} est le meilleur.`;
          (i === bon ? api.bon : api.faux)(`${calc}. ${fin}`);
          api.continuer();
        };
        const boutons = S.map((s, i) => { const b = h('button', { class: 'hz-choix-sac', type: 'button', html: `<b>Sac ${'AB'[i]}</b>${sac(s)}<small>${contenu(s)}</small>` }); b.addEventListener('click', () => juger(i, b)); return b; });
        const meme = h('button', { class: 'hz-rien', type: 'button' }, '⚖️ Mêmes chances'); meme.addEventListener('click', () => juger(2, meme)); boutons.push(meme);
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'hz-ligne' }, h('img', { class: 'hz-perso', src: art.img.gorille, alt: '' }), h('div', { class: 'hz-panneau' }, h('small', {}, 'Le gorille voudrait'), h('strong', {}, FRUITS[f].art), h('img', { class: 'hz-mini', src: `img/explorateurs/${FRUITS[f].img}.png`, alt: '' }))),
          h('div', { class: 'hz-deux-sacs' }, boutons[0], boutons[1]), meme);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hz-sacs'] = mount;
})(window.MJ);
