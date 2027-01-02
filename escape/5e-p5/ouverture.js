/* L’ouverture de ce jeu est le sortilège de la roue truquée ; l’objectif s’affiche juste après. */
(function (MJ) {
  const E = MJ.Escape;
  E.BUT = { sur: 'Avant l’aube', titre: 'Libère les visiteurs changés en bois et bats le Grand Truqueur à sa propre roue.', bouton: 'Prendre le petit train', cache: () => !E.fait('roue-truquee'),
    etapes: [['jeton', 'Calcule tes trajets en petit train pour aller à la tour, au palais et aux stands.'], ['cochon', 'Démonte les tours du Truqueur et libère les visiteurs.'], ['croc', 'Fouille sa roulotte, puis reviens le battre à la roue.']] };
})(window.MJ);
