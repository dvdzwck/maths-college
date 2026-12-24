/* Mini-jeu « Les plaques de glace » (4e · Translations, partie IV : pavages, d'après l'exercice « À la manière d'Escher »).
   Quatre plaques ont le même bord gauche : une seule a été recollée par translation et peut paver la patinoire.
   La plaque choisie se répète aussitôt : on voit les trous et les superpositions. Série de 6 pavages sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  /* niveau 0 : seuls les bords gauche et droit sont découpés ; niveau 1 : les quatre bords */
  function tirer(niveau) {
    const X = MJ.Glace, k = niveau ? .6 : 1, taille = B => B.map(([d, t]) => [d * k, t]), pareil = (A, B) => JSON.stringify(A) === JSON.stringify(B);
    let g = taille(pick(X.BORDS)), b = niveau ? taille(pick([X.BORDS[0], X.BORDS[2]])) : X.DROIT;
    if (Math.random() < .5) g = X.miroir(g);
    const autres = B => shuffle([X.miroir(B), X.renverse(B), X.miroir(X.renverse(B)), X.DROIT].filter(z => !pareil(z, B)));
    const bon = { g, d: g, b, h: b, bon: true }, faux = niveau ? [...autres(g).slice(0, 2).map(d => ({ g, d, b, h: b })), { g, d: g, b, h: autres(b)[0] }] : autres(g).slice(0, 3).map(d => ({ g, d, b, h: b }));
    return shuffle([bon, ...faux]);
  }

  function mount(root, { scoreId, backHref }) {
    const X = MJ.Glace;
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'pat-stage', titre: 'Les plaques de glace', bouton: '🧊 Poser la première', titreFin: 'La patinoire est pavée !', unite: ['pavage réussi', 'pavages réussis'],
      regles: ['Pour recouvrir la patinoire, on répète une seule plaque par des <strong>translations</strong>, sans trou ni superposition.', 'Une seule plaque convient : ce qu’on a découpé d’un côté a été recollé <strong>par translation</strong> de l’autre côté.'],
      tour(api) {
        const petit = innerWidth < 620, L = tirer(n++ % 6 < 3 ? 0 : 1), sol = h('div', { class: 'pat-sol' }, h('span', { class: 'pat-attente' }, 'La plaque choisie se répétera ici.'));
        const poser = i => { sol.innerHTML = X.pavage(L[i], petit ? 4 : 6, petit ? 3 : 2, { k: 14, w: 2.2, fond: '#1b2a4e' }); };
        const R = MJ.Explo.essais(api, L.map((P, i) => ({ html: X.pavage(P, 1, 1, { k: 18 }) + `<span class="pat-cache">Plaque ${i + 1}</span>`, bon: !!P.bon })), {
          classe: 'pat-cartes', rate: poser, indice: 'Regarde les trous sombres et les superpositions : les bords ne s’emboîtent pas.',
          pourquoi: 'Les bords opposés se superposent par une translation : ni trou, ni superposition.', fin: () => poser(L.findIndex(P => P.bon))
        });
        api.info.innerHTML = 'Compare les bords opposés de chaque plaque.';
        api.stage.replaceChildren(h('div', { class: 'pat-question' }, 'Quelle plaque peut paver toute la patinoire ?'), R.el, sol);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pat-plaques'] = mount;
  MJ.GAMES['pat-plaques'].tirer = tirer;   // pour les vérifications
})(window.MJ);
