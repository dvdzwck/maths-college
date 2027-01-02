/* Ouverture de l’hôtel Vertigo : la valise sort par la porte tambour… et revient dans le hall. Une fenêtre s’allume, sans numéro. */
(function (MJ) {
  const E = MJ.Escape, O = E.O, { g, im, T } = O;
  E.BUT = { sur: 'Sortir de l’hôtel', titre: 'Trouve la chambre secrète d’Octave Vertigo : lui seul peut débloquer la porte tambour.', bouton: 'Appeler l’ascenseur',
    etapes: [['sonnette', 'Aide les six clients de l’hôtel.'], [`<svg viewBox="0 0 120 120">${E.medaille(60, 60, 50, 7)}</svg>`, 'Réunis les sept médailles : elles donnent l’adresse de la chambre.'], ['cle', 'Ramène Octave dans le hall et sors enfin !']] };
  const V = 'scale(.25) translateY(-420px)';
  E.ouverture({ ms: 11600, sons: [[300, 'porte'], [1100, 'tambour'], [4300, 'tambour'], [7400, 'neons'], [9300, 'etoile']],
    dire: [[0, 'Tu prends ta valise, tu pousses la porte tambour… au revoir, l’hôtel !'], [2500, 'Tiens ? Te revoilà dans le hall.'], [4200, 'Tu réessaies ? Vas-y, je regarde.'], [6900, 'Un seul homme sait débloquer cette porte : Octave Vertigo. Il dort dans une chambre qui n’est sur aucun plan.']],
    decor: () => O.plan(E.DECORS.hall()) + g('valise', im('valise', 720, 690, 160, 150), true) + g('oh', T(800, 480, 'Encore ?!', 90, '#ffcf5a'))
      + g('facade', O.plan(E.affiche())) + g('secrete', '<circle cx="574" cy="345" r="110" fill="#ffd98a" opacity=".35"/><rect x="546" y="318" width="56" height="58" rx="5" fill="#fff6c8" stroke="#f0bf5a" stroke-width="7"/>' + T(574, 364, '?', 50, '#c8334e')),
    film: [O.cam(0, 1200, [0, 0, 1600], [250, 270, 1050]), ['.valise', 300, 1100, [{ transform: 'none' }, { transform: 'translate(0,-60px) rotate(-12deg) scale(.8)', offset: .4 }, { transform: V, opacity: 1, offset: .95 }, { transform: V, opacity: 0 }]],
      ['.valise', 2300, 800, [{ transform: V, opacity: 1 }, { transform: 'translate(-90px,-140px) scale(1) rotate(200deg)', offset: .6 }, { transform: 'translate(-120px,0) rotate(360deg)', opacity: 1 }]],
      ['.valise', 3700, 800, [{ transform: 'translate(-120px,0)', opacity: 1 }, { transform: V, opacity: 1, offset: .95 }, { transform: V, opacity: 0 }]], ['.valise', 5300, 900, [{ transform: V, opacity: 1 }, { transform: 'translate(120px,-200px) rotate(-300deg) scale(1.1)', offset: .6 }, { transform: 'translate(150px,0) rotate(-360deg)', opacity: 1 }]], O.surgit('.oh', 5900),
      O.part('.valise', 6900, 300), O.part('.oh', 6800, 200), O.vient('.facade', 6900, 400), O.cam(7000, 300, [250, 270, 1050], [0, 0, 1600]), O.surgit('.secrete', 8000), O.cam(8600, 2200, [0, 0, 1600], [274, 170, 600]), ['.secrete', 9300, 1800, [{ opacity: 1 }, { opacity: .35 }, { opacity: 1 }, { opacity: .35 }, { opacity: 1 }]]] });
})(window.MJ);
