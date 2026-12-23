/* Mini-jeu « Les papiers découpés » (6e · symétrie axiale, partie I).
   Une feuille est pliée en deux puis découpée : à quoi ressemble-t-elle une fois dépliée ? Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const INDICE = {
    glisse: 'Ici, les découpes ont glissé. En dépliant, elles se retournent.', tete: 'Ici, les découpes de gauche sont à l’envers. Le haut reste en haut quand on déplie.', unseul: 'Il manque une découpe : le ciseau a traversé les deux épaisseurs.'
  };

  function mount(root, { scoreId, backHref }) {
    const { tirerPapier, papier } = MJ.Carn;
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ca-stage', titre: 'Les papiers découpés', bouton: '✂️ Prendre les ciseaux', titreFin: 'La rue est décorée !', unite: ['décoration devinée', 'décorations devinées'],
      consigne: 'La feuille est pliée en deux, puis découpée. Que voit-on quand on la déplie ?',
      regles: ['On plie une feuille en deux, on la découpe, puis on la déplie. Le <strong>pli</strong> violet est l’<strong>axe de symétrie</strong>.', 'Imagine chaque découpe et son symétrique de l’autre côté du pli.'],
      tour(api) {
        const E = tirerPapier(), L = shuffle(['ok', 'glisse', 'tete', 'unseul']);
        const zone = h('div', { class: 'ca-zone ca-feuille', html: papier(E, 'plie') });
        const R = MJ.Explo.essais(api, L.map(q => ({ html: papier(E, q), bon: q === 'ok', indice: INDICE[q] })), {
          classe: 'ca-papiers', pourquoi: 'Chaque découpe a son symétrique par rapport au pli.', fin: deplier
        });
        R.el.querySelectorAll('.fo-rep').forEach((b, i) => { b.dataset.q = L[i]; b.setAttribute('aria-label', `feuille dépliée ${i + 1}`); });
        /* on voit la feuille s'ouvrir */
        function deplier() {
          const t0 = performance.now(), D = calme ? 1 : 1100;
          (function pas(t) {
            const x = Math.min(1, Math.max(0, (t - t0) / D));
            zone.innerHTML = papier(E, 'ouvre', { k: Math.cos(Math.PI * x) });
            if (x < 1 && zone.isConnected) requestAnimationFrame(pas);
          })(t0);
        }
        api.stage.replaceChildren(zone, R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ca-papier'] = mount;
})(window.MJ);
