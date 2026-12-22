/* Carnet de cours du chapitre 11 de 5e « Étudier des situations de proportionnalité ».
   Source : la leçon de David « [cours]Etudier des situations de proportionnalite.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Reconnaître, II. Quatrième proportionnelle, III. Pourcentages, IV. Échelles, V. Graphiques.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch11'];
  const { tableau, graphe, ech } = MJ.GP;
  const { frac } = MJ.U;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Reconnaître une situation de proportionnalité', court: 'Reconnaître',
      blocs: [
        { t: 'ex', titre: 'Les croissants', html:
          `<p>À la boulangerie, un croissant coûte 1,20 €. Pour 2 croissants, on paie 2,40 € ; pour 5 croissants, 6 €. On passe toujours du nombre de croissants au prix en multipliant par 1,20.</p>` },
        { t: 'def', html:
          `<p>Deux grandeurs sont <strong>proportionnelles</strong> si l’on obtient les valeurs de l’une en multipliant les valeurs de l’autre par un <strong>même nombre</strong>, appelé <strong>coefficient de proportionnalité</strong>.</p>` },
        { t: 'ex', titre: 'Tableau de proportionnalité', html:
          `${tableau(['Nombre de croissants', 1, 2, 5, 10], ['Prix (€)', '1,20', '2,40', 6, 12], { coef: '1,2' })}
           <p>Ce tableau est un tableau de proportionnalité de coefficient 1,2.</p>` },
        { t: 'meth', titre: 'Reconnaître un tableau de proportionnalité', html:
          `<p>On calcule les quotients ${frac('valeur du bas', 'valeur du haut')} pour chaque colonne. S’ils sont <strong>tous égaux</strong>, le tableau est un tableau de proportionnalité ; sinon, il ne l’est pas.</p>` },
        { t: 'ex', titre: 'Les places de cinéma', html:
          `${tableau(['Places', 2, 3, 7], ['Prix (€)', 17, '25,5', '59,5'])}
           <p>17 ÷ 2 = 8,5 ; 25,5 ÷ 3 = 8,5 ; 59,5 ÷ 7 = 8,5. <strong class="gp-oui">Proportionnel</strong> (coefficient 8,5).</p>` },
        { t: 'ex', titre: 'La taille d’un enfant', html:
          `${tableau(['Âge (ans)', 1, 5, 10], ['Taille (cm)', 75, 110, 140])}
           <p>75 ÷ 1 = 75 mais 110 ÷ 5 = 22. <strong class="gp-non">Pas proportionnel.</strong></p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer une quatrième proportionnelle', court: '4e proportionnelle',
      blocs: [
        { t: 'ex', titre: 'Le jus d’orange', html:
          `<p>Avec 6 oranges, on obtient 45 cL de jus. Quelle quantité de jus obtient-on avec 9 oranges ? avec 12 oranges ? avec 1 orange ?</p>` },
        { t: 'meth', titre: 'Trouver une valeur manquante', html:
          `<p>Dans une situation de proportionnalité, on peut :</p>
           <ol>
             <li><strong>multiplier une colonne</strong> par un nombre (si on double l’une, on double l’autre) ;</li>
             <li><strong>additionner (ou soustraire) deux colonnes</strong> ;</li>
             <li><strong>passer par l’unité</strong> : on calcule la valeur pour 1, puis on multiplie ;</li>
             <li><strong>utiliser le coefficient de proportionnalité</strong>.</li>
           </ol>` },
        { t: 'ex', titre: 'Les quatre calculs', html:
          `${tableau(['Oranges', 6, 12, 3, 9, 1], ['Jus (cL)', 45, 90, '22,5', '67,5', '7,5'])}
           <ul>
             <li>12 = 6 × 2 donc 45 × 2 = 90 cL <em class="gp-note">multiplier une colonne</em></li>
             <li>3 = 6 ÷ 2 donc 45 ÷ 2 = 22,5 cL <em class="gp-note">diviser une colonne</em></li>
             <li>9 = 6 + 3 donc 45 + 22,5 = 67,5 cL <em class="gp-note">additionner deux colonnes</em></li>
             <li>1 = 6 ÷ 6 donc 45 ÷ 6 = 7,5 cL : c’est aussi le coefficient <em class="gp-note">passer par l’unité</em></li>
           </ul>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Appliquer un pourcentage', court: 'Pourcentages',
      blocs: [
        { t: 'ex', titre: 'Les soldes', html:
          `<p>Un sweat coûte 40 €. Il est soldé à −25 % : on retire 25 € pour 100 €, donc 10 € pour 40 €. Il coûte <strong>30 €</strong>.</p>` },
        { t: 'def', titre: 'et propriété', html:
          `<p>Un <strong>pourcentage</strong> traduit une situation de proportionnalité où la quantité de référence est <strong>100</strong>.</p>
           <p>Prendre 25 % d’une quantité, c’est la multiplier par ${frac(25, 100)}. Prendre 8 %, c’est multiplier par ${frac(8, 100)}.</p>
           <p class="c-big">pourcentage d’une quantité = ${frac('pourcentage', 100)} × quantité</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul>
             <li>25 % de 40 € = ${frac(25, 100)} × 40 = 0,25 × 40 = <strong>10 €</strong>.</li>
             <li>15 % de 260 élèves = 0,15 × 260 = <strong>39 élèves</strong>.</li>
           </ul>` },
        { t: 'ret', titre: 'Pour aller vite', html:
          `<p class="c-big">50 % = ${frac(1, 2)} &nbsp; 25 % = ${frac(1, 4)} &nbsp; 10 % = ${frac(1, 10)} &nbsp; 75 % = ${frac(3, 4)}</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Utiliser une échelle', court: 'Échelles',
      blocs: [
        { t: 'ex', titre: 'La carte de randonnée', html:
          `<p>Sur une carte au ${ech(25000)}, 1 cm représente 25 000 cm en réalité, soit 250 m. Un sentier qui mesure 6 cm sur la carte mesure donc 6 × 250 = 1 500 m = <strong>1,5 km</strong>.</p>` },
        { t: 'def', html:
          `<p>Sur un plan ou une carte, les longueurs représentées sont <strong>proportionnelles</strong> aux longueurs réelles. L’<strong>échelle</strong> est le coefficient de proportionnalité :</p>
           <p class="c-big">échelle = ${frac('longueur sur le plan', 'longueur réelle')}</p>
           <p>Les deux longueurs sont <strong>dans la même unité</strong>.</p>` },
        { t: 'ex', titre: 'Le plan de la chambre', html:
          `<p>Sur un plan à l’échelle ${ech(200)}, une chambre mesure 2,5 cm de large.</p>
           ${tableau(['Longueur sur le plan (cm)', 1, '2,5'], ['Longueur réelle (cm)', 200, 500])}
           <p>La chambre mesure 500 cm = <strong>5 m</strong> de large.</p>` },
        { t: 'att', titre: 'Les conversions', html:
          `<p>1 m = 100 cm et 1 km = 1 000 m = <strong>100 000 cm</strong>. Au ${ech(100000)}, 1 cm sur la carte représente donc 1 km.</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Proportionnalité et graphique', court: 'Graphiques',
      blocs: [
        { t: 'ex', titre: 'Le plein d’essence', html:
          `<p>Le carburant coûte 1,80 € le litre. On représente le prix payé en fonction du nombre de litres : les points sont <strong>alignés avec l’origine</strong> du repère.</p>` },
        { t: 'prop', html:
          `<ul>
             <li>Si deux grandeurs sont proportionnelles, alors leur représentation graphique est formée de points <strong>alignés avec l’origine</strong> du repère.</li>
             <li>Réciproquement, si les points sont alignés avec l’origine, les grandeurs sont proportionnelles.</li>
           </ul>` },
        { t: 'ex', titre: 'Deux graphiques', html:
          `<div class="gp-deux">
             <div>${graphe({ nx: 8, ny: 8, px: 5, py: 9, lx: 'litres', ly: 'prix (€)', ligne: [[0, 0], [8, 8]], points: [[2, 2], [4, 4], [6, 6]], couleur: '#1d5fbf' })}
               <p><strong class="gp-oui">Proportionnel</strong> : droite passant par l’origine.</p></div>
             <div>${graphe({ nx: 8, ny: 8, px: 1, py: 10, lx: 'mois', ly: 'taille (cm)', ligne: [[0, 5], [2, 5.8], [4, 6.4], [6, 6.8], [8, 7.1]], points: [[0, 5], [2, 5.8], [4, 6.4], [6, 6.8], [8, 7.1]] })}
               <p><strong class="gp-non">Pas proportionnel</strong> : taille d’un bébé, les points ne sont pas alignés avec l’origine.</p></div>
           </div>` },
        { t: 'meth', titre: 'Lire sur le graphique', html:
          `<p>Pour lire le prix de 20 L : on part de 20 sur l’axe des litres, on monte jusqu’à la droite, puis on lit la valeur sur l’axe des prix : <strong>36 €</strong>. On vérifie : 20 × 1,80 = 36.</p>` }
      ]
    }
  ];
})(window.MJ);
