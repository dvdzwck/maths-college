/* L’ouverture de ce jeu est la panne générale, après le bon de commande ; l’objectif s’affiche juste après. */
(function (MJ) {
  const E = MJ.Escape;
  E.BUT = { sur: 'Panique à l’usine', titre: 'Termine ton chocolat et fais taire l’orgue fou avant que l’usine ne soit noyée.', bouton: 'Au travail !', cache: () => !E.fait('commande'),
    etapes: [['hamster', 'Répare les trois machines de chaque atelier.'], ['tablette', 'Ton chocolat avance : fèves, mélanges, moules, finitions.'], ['piano', 'Au bout de la chaîne, répare l’orgue mécanique.']] };
})(window.MJ);
