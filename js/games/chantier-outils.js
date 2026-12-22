/* Outils communs aux mini-jeux du chantier (3e · réciproque et contraposée de Thalès).
   MJ.Cht.jeu(root, options) : le déroulement d'une partie est celui de MJ.Egy.jeu (js/games/egypte-outils.js),
   60 s et 3 vies pour un jeu de réflexes, ou « serie: 8 » pour une série de questions sans chrono, avec les textes du chantier.
   MJ.Cht.choix : rangée de boutons-réponses. MJ.Cht.zoneFig(html) : figure sur sa feuille de plan. */
(function (MJ) {
  const { h } = MJ.U;
  const jeu = (root, o) => MJ.Egy.jeu(root, Object.assign({ titreFin: 'Fin du chantier !' }, o, { classe: 'ct-stage ' + (o.classe || '') }));
  const zoneFig = html => h('div', { class: 'eg-figzone', html });
  MJ.Cht = { jeu, zoneFig, choix: (...a) => MJ.Foire.choix(...a) };
})(window.MJ);
