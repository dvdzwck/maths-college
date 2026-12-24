/* Carnet de cours du chapitre 6 de 4e « Proportionnalité et fonctions ».
   Source : la leçon de David « [cours]Proportionnalite et fonctions.pdf » (Drive, Mes cours de collège / 4e). Le carnet suit son plan, ses situations et ses exemples :
   I. Calculer dans une situation de proportionnalité, II. Proportionnalité et graphiques, III. Exprimer une grandeur en fonction d'une autre. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch06'];
  const { frac: F } = MJ.U;
  const { f, tab, graphe } = MJ.Montg;
  const v = l => f(l);

  const cerises = (courbe, classe) => graphe({ nx: 4, ny: 6, py: 4, u: 44, v: 30, lx: 'masse (kg)', ly: 'prix (€)', courbes: [{ pts: courbe, col: classe }], points: courbe.slice(1, -1), colPoints: classe, classe: 'mtg-petit' });
  /* Le four de la leçon : 20 °C au départ, 110 °C à 4 min, 130 °C à 5 min, 160 °C à 7 min, 180 °C à partir de 10 min */
  C.FOUR = [[0, 20], [1, 45], [2, 70], [3, 92], [4, 110], [5, 130], [6, 147], [7, 160], [8, 170], [9, 177], [10, 180], [12, 180]];
  C.four = (o = {}) => graphe({ nx: 12, ny: 10, py: 20, u: 32, v: 26, lx: 'temps (min)', ly: 'température (°C)', courbes: [{ pts: C.FOUR, lisse: true }], ...o });
  const boite = () => `<svg class="mtg-boite" viewBox="0 0 250 176" role="img" aria-label="Feuille rectangulaire de 20 cm sur 13 cm avec un carré de côté x découpé à chaque coin"><rect x="34" y="28" width="200" height="130" fill="#ffe3a3" stroke="#1f3354" stroke-width="3.5"/>${[[34, 28], [204, 28], [34, 128], [204, 128]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="30" fill="#fff" stroke="#d0342c" stroke-width="3" stroke-dasharray="6 4"/>`).join('')}<g class="mtg-grad" text-anchor="middle"><text x="134" y="19">20 cm</text><text x="16" y="98" transform="rotate(-90 16 98)">13 cm</text><text x="74" y="49" class="mtg-svgx">x</text></g></svg>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Calculer dans une situation de proportionnalité', court: 'Calculer',
      blocs: [
        { t: 'ex', titre: 'La bonne affaire ?', html:
          `<p>Chez Ali, 1 kg de cerises coûte 6 € et 3 kg coûtent 18 € : on multiplie toujours la masse par 6. Chez Béa, 1 kg coûte 6,50 € mais 3 kg coûtent 16,50 € : 6,50 ÷ 1 = 6,5 et 16,50 ÷ 3 = 5,5. Le prix au kilogramme change.</p>` },
        { t: 'def', titre: 'Grandeurs proportionnelles', html:
          `<p>Deux grandeurs sont <strong>proportionnelles</strong> si on passe des valeurs de l’une aux valeurs de l’autre en <strong>multipliant toujours par un même nombre</strong>. Ce nombre est le <strong>coefficient de proportionnalité</strong>.</p>
           ${tab(['Masse (kg)', 0.5, 2, 3.5], ['Prix (€)', '2,90', '11,60', '20,30'], { coef: '5,8' })}<p>2,90 ÷ 0,5 = 11,60 ÷ 2 = 20,30 ÷ 3,5 = 5,8 : les quotients sont égaux.</p>` },
        { t: 'meth', titre: 'Quatrième proportionnelle', html:
          `<p>8 briques identiques pèsent 13,6 kg. Combien pèsent 6 briques ?</p>
           <ul><li><strong>Passer par l’unité</strong> : 13,6 ÷ 8 = 1,7 kg, puis 6 × 1,7 = 10,2 kg.</li><li><strong>Additionner</strong> : 4 briques pèsent 6,8 kg, 2 briques pèsent 3,4 kg, et 6,8 + 3,4 = 10,2 kg.</li><li><strong>Produit en croix</strong> : ${F('6 × 13,6', '8')} = 10,2 kg.</li></ul>` },
        { t: 'prop', titre: 'Égalité des produits en croix', html:
          `${tab([v('a'), v('c')], [v('b'), v('d')], { classe: 'mtg-croix' })}<p>${f('a')}, ${f('b')}, ${f('c')} et ${f('d')} sont non nuls. C’est un tableau de proportionnalité <strong>si et seulement si</strong> ${f('a × d = b × c')}. On a alors, par exemple, ${f('d')} = ${F(f('b × c'), f('a'))}.</p>` },
        { t: 'prop', titre: 'Pourcentages et échelles', html:
          `<ul class="mtg-liste"><li>Prendre ${f('t')} % d’une quantité, c’est la multiplier par ${F(f('t'), 100)}.</li><li>Calculer un pourcentage, c’est ramener une proportion à 100.</li><li>À l’échelle ${F(1, f('n'))}, 1 cm sur le plan représente ${f('n')} cm en réalité.</li></ul>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="mtg-liste"><li>84 élèves sur 105 ont réussi : ${F(84, 105)} × 100 = 80, soit 80 %.</li><li>Un vélo à 280 € est soldé à −35 %. Remise : 280 × ${F(35, 100)} = 98 €. Nouveau prix : 280 − 98 = 182 €.</li><li>Sur une carte au 1/25 000, un sentier mesure 14 cm. En réalité : 14 × 25 000 = 350 000 cm = 3,5 km.</li></ul>` },
        { t: 'att', titre: 'Deux remises à la suite', html:
          `<p>−30 % puis −20 %, ce n’est pas −50 % ! 100 € devient 70 €, puis 70 − 14 = 56 €. La seconde remise s’applique au prix <strong>déjà réduit</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Proportionnalité et graphiques', court: 'Graphiques',
      blocs: [
        { t: 'ex', titre: 'Les prix d’Ali et de Béa', html:
          `<div class="c-fig mtg-duo"><figure>${cerises([[0, 0], [1, 6], [2, 12], [3, 18], [4, 24]], '#2f8f4e')}<figcaption>Chez Ali</figcaption></figure><figure>${cerises([[0, 1.5], [1, 6.5], [2, 11.5], [3, 16.5], [4, 21.5]], '#d0342c')}<figcaption>Chez Béa</figcaption></figure></div>
           <p>Chez Béa, on paie 1,50 € pour le panier, puis 5 € par kilogramme. Dans les deux cas les points sont alignés, mais seule la droite d’Ali <strong>passe par l’origine</strong> du repère.</p>` },
        { t: 'prop', titre: 'Reconnaître la proportionnalité sur un graphique', html:
          `<ul><li>Si deux grandeurs sont proportionnelles, alors les points sont <strong>alignés avec l’origine</strong> du repère.</li><li>Si les points sont alignés avec l’origine du repère, alors les deux grandeurs sont proportionnelles.</li></ul>` },
        { t: 'meth', titre: 'Trouver le coefficient', html:
          `<p>On lit un point de la droite et on divise l’ordonnée par l’abscisse. Si l’image de 3 est 4,5, le coefficient est 4,5 ÷ 3 = 1,5.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Exprimer une grandeur en fonction d’une autre', court: 'En fonction de',
      blocs: [
        { t: 'ex', titre: 'La boîte sans couvercle', html:
          `<div class="c-fig mtg-fig">${boite()}<div><p>Dans une feuille de 20 cm sur 13 cm, on découpe un carré de côté ${v('x')} cm à chaque coin. Quelle aire reste-t-il ?</p><p>Pour ${f('x = 2')} : 260 − 4 × 2² = 244 cm².<br>Pour ${f('x = 3')} : 260 − 4 × 3² = 224 cm².</p></div></div><p class="c-big">${f('A = 260 − 4x²')}</p>` },
        { t: 'def', titre: 'En fonction de', html:
          `<p>Quand la valeur d’une grandeur <strong>dépend</strong> de la valeur d’une autre grandeur, on dit que la première est <strong>fonction</strong> de la seconde. On peut décrire cette dépendance par une <strong>formule</strong>, un <strong>tableau de valeurs</strong> ou un <strong>graphique</strong>.</p>` },
        { t: 'ex', titre: 'Exemples de formules', html:
          `<ul><li>Longueur d’un cercle : ${f('L = π × d')} (proportionnalité, coefficient π).</li><li>Prix d’un taxi : ${f('P = 2,60 + 1,20 × d')} (pas de proportionnalité).</li><li>Aire d’un carré : ${f('A = c²')} (pas de proportionnalité).</li></ul>` },
        { t: 'ex', titre: 'Le four qui chauffe', html:
          `${C.four({ repere: [7, 160] })}<ul><li><strong>Température au bout de 7 min ?</strong> On part de 7 sur l’axe des abscisses, on rejoint la courbe, puis on lit sur l’axe des ordonnées : 160 °C.</li><li><strong>Quand le four atteint-il 110 °C ?</strong> On part de 110 sur l’axe des ordonnées et on lit sur l’axe des abscisses : au bout de 4 min.</li></ul>` },
        { t: 'meth', titre: 'Construire un graphique', html:
          `<ol><li>Calculer un <strong>tableau de valeurs</strong> avec la formule.</li><li>Tracer un repère : la grandeur dont on part en <strong>abscisse</strong> (axe horizontal), celle qui en dépend en <strong>ordonnée</strong> (axe vertical). Écrire le nom des grandeurs et les unités.</li><li><strong>Placer les points</strong> et les relier.</li></ol>` }
      ]
    }
  ];
})(window.MJ);
