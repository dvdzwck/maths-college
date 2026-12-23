/* Mini-jeu « Le croquis du scalde » (3e · problèmes ouverts, étape « je fais une figure »).
   Une courte histoire, trois croquis : lequel la traduit ? Les croquis faux ont les mêmes nombres, mal placés. Rien à calculer.
   Série de 8 histoires, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  /* Chaque histoire : { t: texte, c: [croquis juste, croquis faux, croquis faux], why } */
  const HISTOIRES = [
    () => { const [b, H, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), f = lab => MJ.Vik.tri({ b, h: H, forme: [3, 4.4], decor: 'tour', lien: 'echelle', lab }); return {
      t: `Une échelle de ${c} m est posée contre la tour. Son pied est à ${b} m de la tour. À quelle hauteur arrive-t-elle ?`,
      c: [f({ c: `${c} m`, b: `${b} m`, h: '?' }), f({ c: '?', b: `${b} m`, h: `${c} m` }), f({ c: `${b} m`, b: `${c} m`, h: '?' })], why: `L’échelle (${c} m) est penchée, son pied est au sol à ${b} m de la tour, et on cherche la hauteur.` }; },
    () => { const [b, H] = pick([[6, 8], [5, 12], [9, 12]]), f = lab => MJ.Vik.tri({ b, h: H, forme: [3, 4.2], decor: 'mat', lien: 'corde', lab }); return {
      t: `Un mât vertical mesure ${H} m. Une corde va de son sommet à un anneau du pont, à ${b} m du pied du mât. Quelle est la longueur de la corde ?`,
      c: [f({ h: `${H} m`, b: `${b} m`, c: '?' }), f({ h: `${H} m`, c: `${b} m`, b: '?' }), f({ h: '?', b: `${b} m`, c: `${H} m` })], why: 'La corde relie le sommet du mât à l’anneau : c’est le côté penché, l’hypoténuse.' }; },
    () => { const a = pick([31, 35, 40]), b = pick([20, 50, 100]), f = lab => MJ.Vik.tri({ b: 10, h: 7, decor: 'falaise', lien: 'vue', lab }); return {
      t: `Une barque est à ${b} m d’une falaise. Runa voit le sommet sous un angle de ${a}° avec la mer. Quelle est la hauteur de la falaise ?`,
      c: [f({ b: `${b} m`, a: `${a}°`, h: '?' }), f({ c: `${b} m`, a: `${a}°`, h: '?' }), f({ h: `${b} m`, a: `${a}°`, b: '?' })], why: `Les ${b} m se mesurent sur l’eau, de la barque à la falaise. La hauteur est verticale.` }; },
    () => { const a = pick([37, 53, 60]), c = pick([10, 20, 30]), f = lab => MJ.Vik.tri({ b: 7, h: 8, decor: 'tour', lien: 'corde', lab }); return {
      t: `Une corde tendue de ${c} m relie le haut de la tour à un piquet planté au sol. Elle fait un angle de ${a}° avec le sol. Quelle est la hauteur de la tour ?`,
      c: [f({ c: `${c} m`, a: `${a}°`, h: '?' }), f({ b: `${c} m`, a: `${a}°`, h: '?' }), f({ h: `${c} m`, a: `${a}°`, c: '?' })], why: `Les ${c} m sont la longueur de la corde, donc du côté penché.` }; },
    () => { const [p, q, G] = pick([[1, 2, 14], [2, 3, 15], [2, 1, 6]]), f = l => MJ.Vik.ombre({ dP: 1, hP: .55, dG: 3.4, noms: {}, labels: l }); return {
      t: `Un bâton de ${p} m a une ombre de ${q} m. Au même moment, l’ombre d’un sapin mesure ${G} m. Quelle est la hauteur du sapin ?`,
      c: [f({ hP: `${p} m`, dP: `${q} m`, dG: `${G} m`, hG: '?' }), f({ hP: `${G} m`, dP: `${q} m`, dG: `${p} m`, hG: '?' }), f({ hP: `${q} m`, dP: `${p} m`, dG: `${G} m`, hG: '?' })], why: `Les ombres (${q} m et ${G} m) sont au sol, le bâton (${p} m) et le sapin sont verticaux.` }; },
    () => { const a = rand(2, 8), f = o => MJ.Vik.enclos({ W: 210, H: 100, ...o }); return {
      t: `La longueur d’un enclos rectangulaire fait ${a} m de plus que sa largeur. On note x la largeur.`,
      c: [f({ l: 'x', L: `x + ${a}` }), f({ l: `x + ${a}`, L: 'x' }), f({ l: 'x', L: `${a}x` })], why: `La largeur est x. « ${a} m de plus » s’écrit x + ${a}, sur le grand côté.` }; },
    () => { const k = pick([2, 3]), B = n => ['Freya', Array.from({ length: n }, () => ['x', 3])], f = (l, r) => MJ.Vik.barres([['Leif', l], r]); return {
      t: `Freya a ${k === 2 ? 'le double' : 'le triple'} de l’âge de son frère Leif. On note x l’âge de Leif.`,
      c: [f([['x', 3]], B(k)), f([['x', 3]], ['Freya', [['x', 3], [`${k}`, 1.4]]]), f(Array.from({ length: k }, () => ['x', 3]), B(1))], why: `${k === 2 ? 'Le double' : 'Le triple'} de x, c’est ${k} barres x pour Freya et une seule pour Leif.` }; },
    () => { const a = rand(3, 9), f = o => MJ.Vik.barres([['Sven', [['x', 3]]], ['Olaf', o]]); return {
      t: `Olaf reçoit ${a} pièces de plus que Sven. On note x le nombre de pièces de Sven.`,
      c: [f([['x', 3], [`${a}`, 1.6]]), f([['x', 3], ['x', 3]]), f([[`${a}`, 1.6]])], why: `Olaf a autant que Sven (x), plus ${a} pièces.` }; }
  ];

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Le croquis du scalde', bouton: '📜 Écouter les histoires', titreFin: 'La saga est illustrée !', unite: ['croquis trouvé', 'croquis trouvés'],
      consigne: 'Touche le croquis qui traduit l’histoire.',
      regles: ['Le scalde, le conteur du village, raconte une histoire. Trois croquis, mais <strong>un seul</strong> la traduit bien.', 'Regarde où sont placés les nombres et le « ? ». Il n’y a rien à calculer.'],
      tour(api) {
        if (!sac.length) sac = shuffle(HISTOIRES);
        const H = sac.pop()();
        const R = MJ.Explo.essais(api, shuffle(H.c.map((html, i) => ({ html, bon: !i }))), { classe: 'rj-cartes', indice: 'Relis l’histoire : que mesure chaque nombre sur la figure ?', pourquoi: H.why });
        api.stage.replaceChildren(h('div', { class: 'rj-histoire', html: H.t }), R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vk-croquis'] = mount;
})(window.MJ);
