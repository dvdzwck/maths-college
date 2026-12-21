/* Mini-jeu « Le scribe des rapports » (3e · théorème de Thalès, partie II). Jeu de réflexion : 8 questions sans chrono.
   Le scribe doit recopier sur son papyrus l'égalité des trois rapports de la configuration : laquelle est juste ?
   Les pièges : un rapport inversé, le segment MB à la place de SB, des côtés qui ne se correspondent pas. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { noms, seg, rapports, fig, egalite, legende } = MJ.Th;

    return MJ.Egy.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'eg-scribe', titre: 'Le scribe des rapports', bouton: '📜 Prendre le calame',
      consigne: 'Choisis le papyrus qui porte la bonne égalité des trois rapports.', unite: ['papyrus juste', 'papyrus justes'],
      regles: ['Le scribe recopie le théorème de Thalès pour chaque figure. Un seul papyrus est juste !',
        'En haut, les côtés du <strong>petit</strong> triangle ; en bas, les côtés <strong>correspondants</strong> du grand, en partant du <strong>sommet commun</strong>.'],
      tour(api) {
        const n = noms(), t = pick(['emb', 'pap']), R = rapports(n);
        const inv = ([a, b]) => [b, a];
        const faux = shuffle([
          [R[0], inv(R[1]), R[2]],
          [[seg(n, 'SM'), seg(n, 'MB')], [seg(n, 'SN'), seg(n, 'NC')], R[2]],
          [R[0], R[1], inv(R[2])],
          [[seg(n, 'SM'), seg(n, 'SN')], [seg(n, 'SB'), seg(n, 'SC')], [seg(n, 'MN'), seg(n, 'BC')]],
          [[seg(n, 'SM'), seg(n, 'SC')], [seg(n, 'SN'), seg(n, 'SB')], R[2]]
        ]).slice(0, 3);
        const bon = Math.random() < .25 ? R.map(inv) : R;
        const reponses = [{ html: egalite(bon), bon: true }, ...faux.map(f => ({ html: egalite(f), bon: false }))];
        const why = `${R.map(([a, b]) => a + '/' + b).join(' = ')} : triangle ${seg(n, 'SMN')} en haut, triangle ${seg(n, 'SBC')} en bas.`;
        const haut = h('div', { class: 'eg-scribe-haut' },
          h('img', { src: art.img.scribe, alt: '', class: 'eg-scribe-img' }),
          h('div', { class: 'eg-figzone', html: fig({ type: t, n, k: t === 'pap' ? .75 : .5, fs: 20 }) + `<p class="eg-leg">${legende(n, t)}</p>` }));
        const zone = MJ.Egy.choix(reponses, ok => {
          if (api.fini()) return;
          if (ok) { api.bon(why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(why); api.plus(3200, () => this.tour(api)); }
        }, 'eg-papyrus');
        api.stage.innerHTML = '';
        api.stage.append(haut, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thscribe = mount;
})(window.MJ);
