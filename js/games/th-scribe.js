/* Mini-jeu « Le scribe des rapports » (3e · théorème de Thalès, partie II). Jeu de réflexion : 8 questions sans chrono.
   Le scribe a écrit deux rapports égaux, mais un côté manque : lequel ? Une seule égalité à lire et quatre petites réponses.
   Les pièges : le segment MB à la place de SB, un côté de l'autre triangle ou d'une autre direction. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { noms, seg, rapports, fig, rap, legende } = MJ.Th;

    return MJ.Egy.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'eg-scribe', titre: 'Le scribe des rapports', bouton: '📜 Prendre le calame',
      consigne: 'Quel côté manque dans l’égalité ?', unite: ['papyrus complété', 'papyrus complétés'],
      regles: ['Le scribe a oublié un côté dans son égalité de Thalès. Touche celui qui manque.',
        'Un rapport compare un côté du <strong>petit</strong> triangle au côté <strong>correspondant</strong> du grand, en partant du <strong>sommet commun</strong>.'],
      tour(api) {
        const n = noms(), t = pick(['emb', 'pap']), R = rapports(n);
        const [i, j] = pick([[0, 1], [1, 0], [0, 2], [1, 2]]);   // le premier rapport est complet, le second a un trou
        const enBas = Math.random() < .6, bon = R[j][enBas ? 1 : 0];
        const piege = j === 0 ? seg(n, 'MB') : seg(n, 'NC');
        const faux = shuffle([piege, R[j][enBas ? 0 : 1], ...R.filter((_, k) => k !== j && k !== i).flat()].filter(x => x !== bon));
        const trou = '<span class="eg-manque">?</span>';
        const egal = v => `${rap(...R[i])} = ${enBas ? rap(R[j][0], v) : rap(v, R[j][1])}`;
        const why = `${rap(...R[i])} = ${rap(...R[j])} : petit triangle ${seg(n, 'SMN')} en haut, grand triangle ${seg(n, 'SBC')} en bas.`;
        const papyrus = h('div', { class: 'eg-egalite', html: egal(trou) });
        const haut = h('div', { class: 'eg-scribe-haut' },
          h('img', { src: art.img.scribe, alt: '', class: 'eg-scribe-img' }),
          h('div', { class: 'eg-figzone', html: fig({ type: t, n, k: t === 'pap' ? .75 : .5, fs: 20 }) + `<p class="eg-leg">${legende(n, t)}</p>` }));
        const zone = MJ.Egy.choix([{ html: bon, bon: true }, ...faux.slice(0, 3).map(x => ({ html: x, bon: false }))], ok => {
          if (api.fini()) return;
          papyrus.innerHTML = egal(`<span class="eg-manque eg-trouve">${bon}</span>`);
          if (ok) { api.bon(why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(why); api.plus(3200, () => this.tour(api)); }
        }, 'eg-papyrus');
        api.stage.innerHTML = '';
        api.stage.append(haut, papyrus, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thscribe = mount;
})(window.MJ);
