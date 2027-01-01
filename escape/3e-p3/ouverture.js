/* Ouverture de l’Observatoire : l’horloge s’emballe, s’arrête, et ses trois pièces partent dans trois époques. */
(function (MJ) {
  const E = MJ.Escape, O = E.O, { g, T } = O, P = [['rouage', 330, 430, '1889'], ['quartz', 800, 790, '2027'], ['cristal', 1270, 430, '2189']], ic = n => `<svg viewBox="0 0 100 100">${E.objet(n, 0, 0, 100)}</svg>`;
  E.BUT = { sur: 'Avant minuit', titre: 'Retrouve les trois pièces de la grande horloge et remets le temps en marche.', bouton: 'Prendre la montre',
    etapes: [[ic('rouage'), 'Le rouage est perdu en 1889.'], [ic('quartz'), 'Le quartz est caché en 2027.'], [ic('cristal'), 'Le cristal t’attend en 2189.']] };
  E.ouverture({ ms: 10800, sons: [[0, 'montre'], [3300, 'paradoxe'], [5600, 'saut'], [8300, 'etoiles']],
    dire: [[0, 'Dans la tour, la grande horloge donne l’heure à toute la ville. Mais ce soir…'], [2600, 'Elle s’emballe ! Elle va se briser !'], [5400, 'Ses trois pièces partent dans trois époques !'], [8300, '1889, 2027, 2189 : sans elles, le temps reste bloqué.']],
    decor: () => `<g class="fond-h">${O.plan(E.affiche())}</g>` + g('eclair', '<rect width="1600" height="900" fill="#fff8dc"/>') + g('fente', '<path d="M735 330l42 66-34 48 66 34-24 70 52 52" fill="none" stroke="#12101a" stroke-width="11" stroke-linejoin="round"/><path d="M810 478l74-52 30 22" fill="none" stroke="#12101a" stroke-width="8"/>')
      + P.map(([n, x, y, t], i) => g('p' + i, `<circle cx="${x}" cy="${y}" r="105" fill="#fff3c4" opacity=".45"/>` + E.objet(n, x - 70, y - 70, 140)) + g('a' + i, T(x, y + (i === 1 ? -95 : 150), t, 76, '#ffe08a'))).join(''),
    film: [O.cam(0, 2400, [0, 0, 1600], [480, 270, 640]), ['.aig-m', 1200, 3000, [{ transform: 'none' }, { transform: 'rotate(360deg)', offset: .45 }, { transform: 'rotate(2160deg)' }], { easing: 'ease-in' }], ['.aig-h', 1200, 3000, [{ transform: 'none' }, { transform: 'rotate(720deg)' }], { easing: 'ease-in' }], O.tremble('.fond-h', 2800, 1500, 7),
      ['.eclair', 4200, 700, [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 0 }]], O.vient('.fente', 4300, 50), O.cam(4700, 900, [480, 270, 640], [0, 0, 1600]),
      ...P.flatMap(([, x, y], i) => [['.p' + i, 5300 + i * 500, 1500, [{ opacity: 1, transform: `translate(${800 - x}px,${450 - y}px) scale(.3)` }, { transform: `translate(${(800 - x) * .4}px,${(450 - y) * .4 - 130}px) scale(1.2) rotate(300deg)`, offset: .6 }, { opacity: 1, transform: 'rotate(360deg)' }], { easing: 'ease-out' }], O.surgit('.a' + i, 6700 + i * 500)])] });
})(window.MJ);
