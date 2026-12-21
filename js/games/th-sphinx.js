/* Mini-jeu « L’énigme du sphinx » (3e · théorème de Thalès, parties I et II). Jeu de réflexes : 60 s, 3 vies.
   Le sphinx montre une configuration et affirme quelque chose : une égalité de deux rapports, ou le type de configuration.
   Vrai ou faux ? Les pièges : le rapport qui part de M au lieu du sommet commun, les rapports inversés d'un seul côté,
   emboîtée et papillon confondues. */
(function (MJ) {
  const { h, pick } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { noms, seg, rapports, fig, rap, legende } = MJ.Th;

    function enigme() {
      const n = noms(), t = pick(['emb', 'emb', 'pap', 'pap']), R = rapports(n);
      const inv = ([a, b]) => [b, a];
      const vrais = [
        () => [R[0], R[1]], () => [R[0], R[2]], () => [R[1], R[2]], () => [inv(R[0]), inv(R[2])], () => [inv(R[1]), inv(R[0])]
      ];
      const faux = [
        () => [[seg(n, 'SM'), seg(n, 'MB')], R[2]],   // M B au lieu de S B
        () => [R[0], [seg(n, 'SN'), seg(n, 'NC')]],
        () => [R[0], inv(R[1])],                       // un seul rapport inversé
        () => [inv(R[2]), R[1]],
        () => [[seg(n, 'SM'), seg(n, 'SB')], [seg(n, 'MN'), seg(n, 'SC')]]
      ];
      const r = Math.random();
      if (r < .2) {   // type de configuration
        const dit = Math.random() < .5 ? t : (t === 'emb' ? 'pap' : 'emb');
        return { n, t, html: `C’est une configuration <strong>${dit === 'emb' ? 'emboîtée' : 'papillon'}</strong>.`, vrai: dit === t,
          why: t === 'emb' ? 'Le petit triangle est dans le grand : emboîtée.' : 'Les triangles sont de part et d’autre du sommet : papillon.' };
      }
      const ok = r < .6;
      const [a, b] = (ok ? pick(vrais) : pick(faux))();
      return { n, t, html: `<span class="c-big">${rap(a[0], a[1])} = ${rap(b[0], b[1])}</span>`, vrai: ok,
        why: ok ? `Oui : ${R.map(([x, y]) => x + '/' + y).join(' = ')}.` : `Non : les bons rapports sont ${R.map(([x, y]) => x + '/' + y).join(' = ')} (on part du sommet ${n.S}, petit triangle en haut).` };
    }

    return MJ.Egy.jeu(root, {
      scoreId, backHref, classe: 'eg-sphinx', titre: 'L’énigme du sphinx', bouton: '🦁 Relever le défi',
      consigne: 'Le sphinx dit-il vrai ? Réponds vite !', seuils: [8, 14], unite: ['énigme résolue', 'énigmes résolues'],
      regles: ['Le sphinx montre une configuration de Thalès et affirme une égalité de rapports, ou le type de configuration.',
        'Touche <strong>Vrai</strong> ou <strong>Faux</strong>. Rappel : on part toujours du <strong>sommet commun</strong>, petit triangle en haut, grand triangle en bas (ou l’inverse, mais partout).'],
      tour(api) {
        const E = enigme();
        const tete = h('div', { class: 'eg-sphinx-tete' },
          h('img', { src: art.img.pharaon, alt: '', class: 'eg-pharaon' }),
          h('div', { class: 'eg-bulle', html: E.html }));
        const figure = h('div', { class: 'eg-figzone', html: fig({ type: E.t, n: E.n, k: E.t === 'pap' ? .75 : .5, fs: 20 }) + `<p class="eg-leg">${legende(E.n, E.t)}</p>` });
        const zone = MJ.Egy.choix([{ html: '✓ Vrai', bon: E.vrai }, { html: '✗ Faux', bon: !E.vrai }], bon => {
          if (api.fini()) return;
          if (bon) { api.bon(E.why); api.plus(900, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(2200, () => this.tour(api)); }
        }, 'eg-vf');
        api.stage.innerHTML = '';
        api.stage.append(tete, figure, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thsphinx = mount;
})(window.MJ);
