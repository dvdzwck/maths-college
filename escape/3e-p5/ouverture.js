/* L’ouverture de ce jeu est la réduction (bouton rouge du labo) ; l’objectif s’affiche juste après. */
(function (MJ) {
  const E = MJ.Escape, l = c => `<svg viewBox="-60 -60 120 120">${E.lentille(c, 0, 0, 44)}</svg>`;
  E.BUT = { sur: 'Retrouver ta taille', titre: 'Tu mesures 1 millimètre ! Retrouve les trois lentilles de la machine pour redevenir grand.', bouton: 'En route, Hector !', cache: () => E.etat().lieu === 'labo',
    etapes: [[l('rouge'), 'La rouge est tombée chez les fourmis, dans la mousse.'], [l('verte'), 'La verte est encore plus petite : au fond d’une cellule.'], [l('bleue'), 'La bleue est au cœur de l’ADN. Ensuite, à toi de revenir à 1 mètre !']] };
})(window.MJ);
