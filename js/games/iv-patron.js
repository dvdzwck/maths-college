/* Mini-jeu « Les tentes de la plage » (4e · Pyramides, cônes et volumes, partie I).
   Quatre patrons sur le sable : un seul se replie en la tente demandée (pyramide ou cône). Pièges : un triangle oublié, des triangles trop courts,
   des rectangles, un disque trop grand ou trop petit pour l'arc. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const LONG = 'La longueur de l’arc doit être égale au périmètre du disque : ici, le disque ne ferme pas la tente.';
  function epreuve(genre) {
    const I = MJ.Ile, c = { classe: 'iv-fig-patron' };
    if (genre === 'cone') {
      const [r, g] = pick([[22, 66], [26, 52], [20, 80], [24, 60]]);
      const faux = shuffle([
        { html: I.patronCone(r, g, { ...c, rd: r * 1.75 }), indice: `Ce disque est trop grand. ${LONG}` },
        { html: I.patronCone(r, g, { ...c, rd: r * .5 }), indice: `Ce disque est trop petit. ${LONG}` },
        { html: I.patronCone(r, g, { ...c, faux: 'triangle' }), indice: 'Un triangle est plat à sa base : il faut une portion de disque, avec un arc.' },
        { html: I.patronCone(r * .62, g * .8, { ...c, faux: 'rect' }), indice: 'Un rectangle et deux disques : c’est le patron d’un cylindre.' }
      ]).slice(0, 3);
      return { nom: 'cette tente en cône', fig: I.cone({ r, h: Math.sqrt(g * g - r * r), sansHauteur: true }), why: 'Une portion de disque et un disque dont le périmètre est égal à la longueur de l’arc.', rep: shuffle([{ html: I.patronCone(r, g, c), bon: true }, ...faux]) };
    }
    const n = pick([3, 4, 4, 5, 6]), w = 44, l = n === 6 ? 66 : 58, autre = n === 3 ? 4 : n - 1, type = n < 6 && Math.random() < .4 ? 'eventail' : 'etoile', P = o => I.patronPyr(n, n === 6 ? 34 : w, l, { ...c, ...o });
    const faux = shuffle([
      { html: P({ faux: 'moins', type }), indice: `Compte les triangles : il en faut ${n}, un par côté de la base.` },
      { html: P({ faux: 'court' }), indice: 'Ces triangles sont trop courts : une fois repliés, ils ne se rejoignent pas.' },
      { html: P({ faux: 'rect' }), indice: 'Les faces latérales d’une pyramide sont des triangles, pas des rectangles.' },
      { html: I.patronPyr(autre, w, l, c), indice: `La base de la tente a ${n} côtés. Compte ceux de ce patron.` }
    ]).slice(0, 3);
    return { nom: `cette tente à base ${I.ADJ[n]}`, fig: I.pyramide(n === 4 ? { a: 1, b: 1, sansHauteur: true, px: 110 } : { n, sansHauteur: true }), why: `Une base à ${n} côtés et ${n} triangles assez longs pour se rejoindre au sommet${type === 'eventail' ? ' : les triangles peuvent aussi être côte à côte' : ''}.`, rep: shuffle([{ html: P({ type }), bon: true }, ...faux]) };
  }
  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'iv-stage', titre: 'Les tentes de la plage', bouton: '⛺ Monter le camp', titreFin: 'Le campement est prêt !', unite: ['tente montée', 'tentes montées'],
      regles: ['Chaque toile est posée à plat sur le sable. Une seule se replie <strong>exactement</strong> en la tente demandée.', 'Imagine le pliage : tout doit se rejoindre, sans trou !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['cone', 'cone', 'cone', 'pyr', 'pyr', 'pyr', 'pyr', 'pyr']);
        const E = epreuve(sac.pop()), z = MJ.Explo.essais(api, E.rep, { classe: 'iv-patrons', indice: r => r.indice, pourquoi: E.why });
        api.info.innerHTML = 'Observe la base et les faces, puis choisis une toile.';
        api.stage.replaceChildren(h('div', { class: 'iv-question iv-modele' }, h('div', { html: E.fig }), h('span', { html: `Quel patron donne <strong>${E.nom}</strong> ?` })), z.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['iv-patron'] = mount;
  MJ.GAMES['iv-patron'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
