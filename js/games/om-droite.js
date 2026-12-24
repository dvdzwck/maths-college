/* Mini-jeu « La tringle penchée » (4e · Thalès, partie II).
   Une tringle [MN] doit être parallèle à la scène [BC]. La figure est à main levée : on compare deux quotients de tête et on décide vite.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const K = [[1, 2], [1, 2], [1, 3], [1, 4], [2, 3], [1, 5]];

  function tirer(egal) {
    for (;;) {
      const [p, q] = pick(K), [a, b] = MJ.U.shuffle([1, 2, 3, 4, 5]).slice(0, 2), L = { SM: p * a, SB: q * a, SN: p * b, SC: q * b };
      if (!egal) L.SC += pick([1, -1, 2]);
      if (L.SB > 15 || L.SC > 20 || L.SC <= L.SN || (!egal && L.SM * L.SC === L.SN * L.SB)) continue;
      return { p, q, k: p / q, egal, L };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    const O = MJ.Omb;
    let suite = 0, dernier = null;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'om-stage', titre: 'La tringle penchée', bouton: '🎭 En scène !', titreTemps: 'Le rideau se lève !', unite: ['tringle vérifiée', 'tringles vérifiées'], seuils: [7, 12],
      consigne: 'Compare les deux quotients, pas le dessin !',
      regles: ['La tringle bleue doit être <strong>parallèle</strong> à la scène. La figure est à main levée : ton œil peut se tromper.', 'Compare vite les deux quotients : <strong>égaux</strong>, c’est parallèle ; <strong>différents</strong>, ça penche !'],
      tour(api) {
        let egal = Math.random() < .5;
        suite = egal === dernier ? suite + 1 : 1; if (suite > 3) { egal = !egal; suite = 1; } dernier = egal;
        const m = tirer(egal), n = O.noms('AMNBC'), L = m.L, zone = h('div', { class: 'om-zone om-tringle' });
        const dessin = (dN, col) => { zone.innerHTML = O.fig({ n, k: m.k, dN, sens: 'haut', droit: true, fs: 22, cotes: Object.fromEntries(['SM', 'SB', 'SN', 'SC'].map(c => [c, L[c]])), teintes: { MN: col || O.BLEU } }); };
        const q = [['SM', 'SB'], ['SN', 'SC']].map(([a, b]) => O.val(L[a], L[b]));
        const rep = v => {
          if (bts[0].disabled || api.fini()) return;
          bts.forEach((b, i) => { b.disabled = true; b.classList.add((i === 0) === egal ? 'fo-bon' : 'fo-mauvais'); });
          /* la tringle montre sa vraie position, en exagérant un peu si elle penche */
          dessin(egal ? 0 : L.SN / L.SC > L.SM / L.SB ? .13 : -.13, egal ? O.VERT : '#e03131');
          const why = O.comparer(n, m), ok = v === egal;
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1500 : 3200);
        };
        const bts = [[true, '∥ Parallèle'], [false, '⟋ Ça penche !']].map(([v, t]) => h('button', { class: 'fo-rep', type: 'button', onclick: () => rep(v) }, t));
        dessin(pick([-.03, 0, .03]));
        api.stage.replaceChildren(h('div', { class: 'om-question om-duel', html: `${q[0]} <span>et</span> ${q[1]}` }), h('div', { class: 'om-rang' }, h('img', { class: 'om-chauve', src: art.img.chauve, alt: '' }), zone), h('div', { class: 'fo-choix om-deux' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['om-droite'] = mount;
  MJ.GAMES['om-droite'].tirer = tirer;   // pour les vérifications
})(window.MJ);
