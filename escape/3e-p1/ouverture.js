/* Ouverture de l’Express de nuit : le diamant brille, la lumière saute, il a disparu. Cinq suspects sur six seront innocentés. */
(function (MJ) {
  const E = MJ.Escape, O = E.O, { g, im, T } = O, ids = Object.values(E.HOTE), X = i => 190 + i * 244;
  E.BUT = { sur: 'Ton enquête', titre: 'Trouve qui a volé le diamant avant l’arrivée du train en gare.', bouton: 'Mener l’enquête',
    etapes: [['lampe', 'Visite les six wagons et interroge les six voyageurs.'], ['billet', 'Trouve cinq preuves : chacune innocente quelqu’un.'], ['mallette', 'Accuse le dernier suspect et récupère le diamant.']] };
  E.ouverture({ ms: 11800, sons: [[0, 'depart'], [4700, 'lampe'], [5300, 'vitrine'], [6700, 'accuse'], [9100, 'preuve']],
    dire: [[0, 'L’Express de nuit file dans la montagne. À bord, un trésor : l’Étoile des Neiges.'], [4900, 'Oh ! Plus de lumière… Quel est ce bruit ?'], [6700, 'Le diamant ! On a volé le diamant ! Le voleur est encore dans le train.'], [8600, 'Six voyageurs. Cinq innocents. Un coupable.']],
    decor: () => O.plan(E.affiche()) + g('salon', O.plan(E.DECORS.salon()) + '<rect width="1600" height="900" fill="#12040c" opacity=".5"/>'
        + '<circle cx="800" cy="470" r="330" fill="url(#xLampe)"/><path d="M640 620h320l40 280H600z" fill="url(#xRouge)" stroke="#12101a" stroke-width="6"/><rect x="610" y="596" width="380" height="34" rx="8" fill="url(#xOrH)" stroke="#12101a" stroke-width="5"/>')
      + g('diamant', im('diamant', 680, 420, 240, 176)) + g('eclat', '<path d="M0-60L12-12 60 0 12 12 0 60-12 12-60 0-12-12Z" transform="translate(880 440)" fill="#fff"/>')
      + g('cloche-v', '<path d="M655 596V450Q655 330 800 330T945 450V596Z" fill="#cfeaff" fill-opacity=".16" stroke="#eaf6ff" stroke-width="6"/>')
      + g('bris', Array.from({ length: 14 }, (_, i) => `<path d="M${640 + i * 24} ${590 + i % 3 * 12}l16-26 12 30z" fill="#dff2ff" opacity=".85"/>`).join(''))
      + g('nuit', '<rect width="1600" height="900" fill="#05020a"/>') + g('yeux', '<ellipse cx="760" cy="380" rx="26" ry="32" fill="#fff"/><ellipse cx="840" cy="380" rx="26" ry="32" fill="#fff"/><circle cx="770" cy="392" r="12"/><circle cx="850" cy="392" r="12"/>')
      + g('fond-s', '<rect width="1600" height="900" fill="#1c0d22"/><path d="M0 800H1600V900H0z" fill="#3a1c2c"/>')
      + ids.map((id, i) => g('s' + i, E.voyageur(id, X(i) - 112, 830, 225)) + g('b' + i, `<path d="M${X(i) - 42} 330l30 34 58-72" fill="none" stroke="#12101a" stroke-width="30" stroke-linecap="round"/><path d="M${X(i) - 42} 330l30 34 58-72" fill="none" stroke="#6fe3b4" stroke-width="16" stroke-linecap="round"/>`)).join('')
      + g('qui', T(800, 180, 'Qui est le voleur ?', 96, '#ffcf5a')),
    film: [O.cam(0, 2600, [0, 0, 1600], [500, 250, 1000]), O.vient('.salon', 2300), O.vient('.diamant', 2300), O.vient('.cloche-v', 2300), O.cam(2600, 2000, [500, 250, 1000], [450, 200, 1100]), O.surgit('.eclat', 3000), O.part('.eclat', 3600), O.surgit('.eclat', 4000), O.part('.eclat', 4500, 200),
      O.vient('.nuit', 4700, 80), O.vient('.yeux', 5100, 100), ['.yeux', 5500, 250, [{ transform: 'none' }, { transform: 'scaleY(.05)' }, { transform: 'none' }]], O.part('.yeux', 6150, 80), O.part('.diamant', 5000, 10), O.part('.cloche-v', 5000, 10), O.vient('.bris', 5000, 10), O.part('.nuit', 6600, 120), O.tremble('.salon', 6600, 500),
      O.cam(8200, 100, [450, 200, 1100], [0, 0, 1600]), O.vient('.fond-s', 8200, 200), ...ids.map((_, i) => O.surgit('.s' + i, 8300 + i * 110, 400)), O.surgit('.qui', 8500),
      ...ids.slice(0, 5).map((_, i) => O.surgit('.b' + [1, 4, 0, 5, 2][i], 9500 + i * 260, 300))] });
})(window.MJ);
