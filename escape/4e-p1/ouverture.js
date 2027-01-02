/* Ouverture de Deux lampes : l’éboulement sépare Zoé et Otto, puis la Terre en coupe montre leurs deux chemins jusqu’au centre. */
(function (MJ) {
  const E = MJ.Escape, O = E.O, { g, im, T } = O, cx = 800, cy = 480, r = 390;
  /* l’éboulis, du sol au plafond : [x, y, taille, angle] */
  const ROCS = [0, 1, 2, 3, 4, 5, 6].flatMap(l => [0, 1, 2].map(c => [650 + c * 150 + (l % 2 ? 40 : -20) + l * 47 % 30, 850 - l * 132 + c * 53 % 40, 1 + (l * 3 + c * 5) % 4 * .12, (l * 67 + c * 131) % 50 - 25]));
  const chemin = (s, c) => `<path class="trajet" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="M${cx + s * 120} ${cy - r + 20}q${s * 90} 70 ${-s * 20} 130t${s * 10} 110 ${-s * 20} 60T${cx + s * 6} ${cy - 20}" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/>`;
  E.BUT = { sur: 'L’expédition', titre: 'Aide Zoé et Otto à se retrouver au centre de la Terre, puis ramène-les à la surface.', bouton: 'Allumer la lampe',
    etapes: [['lampe', 'Passe la lampe de l’un à l’autre : chacun voit ce qui manque à son ami.'], ['pioche', 'Fais-les descendre ensemble, étage après étage.'], ['volcan', 'Au centre, trouvez la sortie par le volcan.']] };
  E.ouverture({ ms: 12200, sons: [[1700, 'pierres'], [4300, 'double-porte'], [6400, 'descente'], [10000, 'lucioles']],
    dire: [[0, 'Otto : « La trace d’Arne Saknussemm continue par là. On reste bien ensemble, Zoé ? »'], [1800, 'Zoé : « Attention, le plafond ! »'], [4200, 'Zoé : « Otto ? OTTO ! » Otto : « Je suis de l’autre côté ! »'], [6300, 'On ne peut plus remonter. Mais les deux galeries descendent vers le même endroit…'], [9900, 'Le centre de la Terre ! C’est là qu’ils se retrouveront.']],
    decor: () => `<g class="grotte">${im('fond-a1', 0, 0, 800, 900, 'preserveAspectRatio="xMidYMid slice"')}${im('fond-b1', 800, 0, 800, 900, 'preserveAspectRatio="xMidYMid slice"')}<rect width="1600" height="900" fill="#0a0508" opacity=".3"/></g>`
      + g('z', E.zoe(600, 690, 230, 0), true) + g('o', E.otto(990, 790, 290, false), true)
      + ROCS.map(([x, y, t, a], i) => g('roc' + i, `<g transform="translate(${x} ${y}) rotate(${a}) scale(${t})"><path d="M-92 40L-104-22-58-76 18-88 84-50 104 18 62 74-30 84Z" fill="${['#6b5140', '#59412f', '#7a5f4a', '#66503c'][i % 4]}" stroke="#1a100a" stroke-width="7" stroke-linejoin="round"/><path d="M-104-22L-58-76 18-88 84-50 30-28-40-18Z" fill="#a88a6c" opacity=".55"/><path d="M-40-18L-30 84M30-28l74 46" stroke="#1a100a" stroke-width="4" opacity=".5"/></g>`)).join('')
      + g('pous', '<ellipse cx="800" cy="720" rx="520" ry="190" fill="#bda38a" opacity=".75"/>')
      + g('terre', `<rect width="1600" height="900" fill="#0b0a1c"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${i * 271 % 1600}" cy="${i * 137 % 900}" r="${1 + i % 3}" fill="#fff"/>`).join('')}${E.outilsD.coupe(cx, cy, r)}${chemin(-1, '#9be85a')}${chemin(1, '#5fd0ff')}`)
      + g('dz', E.zoe(cx - 250, cy - r - 10, 110, 0)) + g('do', E.otto(cx + 190, cy - r + 50, 120, false)) + g('coeur', `<circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="#fff" stroke-width="10"/>` + T(cx, cy + 130, 'Rendez-vous ici', 54, '#fff3b0')),
    film: [O.cam(0, 1700, [250, 300, 1000], [200, 200, 1200]), O.va('.z', 0, 1500, 'translateX(-90px)', 'translateX(-20px) rotate(4deg)', 'translateX(-60px)'), O.tremble('.grotte', 1500, 3000, 12),
      ...ROCS.map((_, i) => ['.roc' + i, 1900 + i * 95, 480, [{ opacity: 1, transform: 'translateY(-900px) rotate(-90deg)' }, { opacity: 1, transform: 'none', offset: .85 }, { opacity: 1, transform: 'translateY(-12px)', offset: .92 }, { opacity: 1, transform: 'none' }], { easing: 'ease-in' }]),
      O.va('.z', 1800, 500, 'translateX(-60px)', 'translateX(-290px)'), O.va('.o', 1800, 500, 'none', 'translateX(190px)'), ['.pous', 2600, 2200, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, offset: .3 }, { opacity: 0, transform: 'scale(1.5) translateY(-90px)' }]], O.cam(3800, 900, [200, 200, 1200], [0, 0, 1600]),
      O.vient('.terre', 6200), O.surgit('.dz', 6600), O.surgit('.do', 6800), ['.trajet', 7300, 2500, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { easing: 'ease-in-out' }], O.surgit('.coeur', 9800)] });
})(window.MJ);
