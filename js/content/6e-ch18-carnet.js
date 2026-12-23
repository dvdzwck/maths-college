/* Carnet de cours du chapitre 18 de 6e « Proportionnalité et pourcentages ».
   Source : la leçon de David « [cours]Proportionnalite et pourcentages.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Le coefficient de proportionnalité, II. Plans et cartes : l'échelle, III. Les pourcentages.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch18'];
  const { tableau, tapis, regle } = MJ.Epi, { frac } = MJ.U;
  const fl = t => `<p class="ep-note">→ ${t}</p>`;
  const vignette = (p, f, mot) => `<figure>${tapis(p)}<figcaption>${p} % = ${f}<br>${mot}</figcaption></figure>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Le coefficient de proportionnalité', court: 'Coefficient',
      blocs: [
        { t: 'ret', titre: 'Rappels du chapitre 6', html:
          `<p>Deux grandeurs sont <strong>proportionnelles</strong> lorsque, si l’une est multipliée (ou divisée) par un nombre, l’autre est multipliée (ou divisée) par ce même nombre. Pour résoudre un problème, on peut :</p>
           <ul><li>multiplier ou diviser une colonne ;</li><li>additionner deux colonnes ;</li><li>passer par l’unité.</li></ul>` },
        { t: 'ex', titre: 'Le jus d’orange', html:
          `<p>4 verres de jus demandent 6 oranges.</p>${tableau(['Verres', 4, 12, 2, 6], ['Oranges', 6, 18, 3, 9])}
           <p>12 = 4 × 3 donc 6 × 3 = 18 ; 2 = 4 ÷ 2 donc 6 ÷ 2 = 3 ; 6 = 4 + 2 donc 6 + 3 = 9.</p>` },
        { t: 'def', titre: 'Coefficient de proportionnalité', html:
          `<p>Lorsque deux grandeurs sont proportionnelles, on passe des valeurs de l’une aux valeurs de l’autre en multipliant toujours par un même nombre, appelé <strong>coefficient de proportionnalité</strong>.</p>
           <p>Dans un tableau, il est égal au quotient d’une valeur de la deuxième ligne par la valeur correspondante de la première ligne.</p>` },
        { t: 'ex', titre: 'Les croissants', html:
          `<p>Un croissant coûte 1,10 €.</p>${tableau(['Croissants', 1, 2, 5, 10], ['Prix (€)', '1,10', '2,20', '5,50', 11], { coef: '1,10' })}
           <p>Les quotients 2,20 ÷ 2, 5,50 ÷ 5 et 11 ÷ 10 sont tous égaux à 1,10 : c’est le coefficient de proportionnalité.</p>` },
        { t: 'prop', html:
          `<p>Un tableau est un tableau de proportionnalité lorsque <strong>tous les quotients</strong> « deuxième ligne ÷ première ligne » sont <strong>égaux</strong>. Si deux quotients sont différents, le tableau n’est pas de proportionnalité.</p>` },
        { t: 'ex', titre: 'La vitesse du vélo', html:
          `<p>Un cycliste roule à vitesse constante : il parcourt 18 km en 1 h. Le coefficient est 18.</p>${tableau(['Durée (h)', 1, 2, 0.5, 4], ['Distance (km)', 18, 36, 9, 72], { coef: '18', retour: true })}
           ${fl('Pour aller de la première ligne à la deuxième, on multiplie par 18 ; pour remonter, on divise par 18. Pour 72 km : 72 ÷ 18 = 4 h.')}` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Plans et cartes : l’échelle', court: 'Échelle',
      blocs: [
        { t: 'ex', titre: 'Le plan du collège', html:
          `<p>Sur le plan du collège, il est écrit : « 1 cm sur le plan représente 5 m en réalité ». La cour mesure 8 cm sur le plan : en réalité, elle mesure 8 × 5 = 40 m.</p>` },
        { t: 'prop', html:
          `<p>Sur un plan ou une carte <strong>à l’échelle</strong>, les longueurs sur le plan sont <strong>proportionnelles</strong> aux longueurs réelles. L’échelle indique à quelle longueur réelle correspond 1 cm sur le plan.</p>` },
        { t: 'ex', titre: 'La carte de randonnée', html:
          `<p>Sur une carte, 1 cm représente 500 m.</p>${tableau(['Sur la carte (cm)', 1, 4, 6.5, 10], ['En réalité (m)', 500, 2000, 3250, 5000], { coef: '500', retour: true })}
           ${regle({ trait: [0, 4], reperes: [{ x: 0, nom: 'refuge' }, { x: 4, nom: 'lac' }], alt: 'Le refuge et le lac sont à 4 cm sur la carte' })}
           ${fl('Le refuge et le lac sont à 4 cm sur la carte, donc à 4 × 500 = 2 000 m = 2 km en réalité.')}` },
        { t: 'meth', titre: 'Dans les deux sens', html:
          `<ul><li>Du plan à la réalité : je <strong>multiplie</strong> par la longueur que représente 1 cm.</li><li>De la réalité au plan : je <strong>divise</strong> par cette longueur.</li></ul>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Les pourcentages', court: 'Pourcentages',
      blocs: [
        { t: 'ex', titre: 'L’étiquette du jus de fruits', html:
          `<p>Sur une brique de jus, on lit « 30 % de jus de pomme ». Dans 100 mL de boisson, il y a 30 mL de jus de pomme ; dans 200 mL, il y en a 60 mL…</p>` },
        { t: 'def', titre: 'Pourcentage', html:
          `<p>Un <strong>pourcentage</strong> exprime une proportion <strong>sur 100</strong>. « 30 % » se lit « 30 pour cent » et signifie 30 sur 100 : 30 % = ${frac(30, 100)}.</p>` },
        { t: 'ret', titre: 'Exemples à connaître', html:
          `<div class="ep-vignettes">${vignette(50, frac(1, 2), 'la moitié')}${vignette(25, frac(1, 4), 'le quart')}${vignette(10, frac(1, 10), 'le dixième')}${vignette(75, frac(3, 4), 'les trois quarts')}</div><p>100 % représente le tout.</p>` },
        { t: 'meth', titre: 'Exprimer une proportion en pourcentage', html:
          `<p>On cherche combien cela ferait <strong>sur 100</strong>, en utilisant la proportionnalité.</p>` },
        { t: 'ex', titre: 'La classe de 6e B', html:
          `<p>Dans une classe de 25 élèves, 8 viennent au collège à vélo.</p>${tableau(['Effectif total', 25, 100], ['Élèves à vélo', 8, 32])}
           ${fl('100 = 25 × 4, donc 8 × 4 = 32 : 32 % des élèves viennent à vélo.')}` },
        { t: 'prop', titre: 'Appliquer un pourcentage', html:
          `<p>Pour calculer 30 % d’une quantité, on multiplie cette quantité par ${frac(30, 100)} : on <strong>divise par 100</strong>, puis on <strong>multiplie par 30</strong>.</p>` },
        { t: 'ex', titre: 'Les soldes', html:
          `<ul><li>50 % de 36 € : c’est la moitié, soit 18 €.</li><li>10 % de 240 € : c’est le dixième, soit 24 €.</li><li>25 % de 60 € : c’est le quart, soit 15 €.</li>
           <li>30 % de 80 € : 80 ÷ 100 × 30 = 0,8 × 30 = 24 € (ou 3 fois 10 % : 3 × 8 = 24).</li></ul>
           ${fl('Une paire de baskets à 80 € soldée à −30 % coûte donc 80 − 24 = 56 €.')}` },
        { t: 'att', html: `<p>24 €, c’est la <strong>réduction</strong>. Le prix à payer, c’est ce qui <strong>reste</strong> : 80 − 24 = 56 €.</p>` }
      ]
    }
  ];
})(window.MJ);
