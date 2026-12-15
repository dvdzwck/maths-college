/* Carnet de cours du chapitre 6 de 6e « Notion de proportionnalité ».
   Pas de cours rédigé dans le Drive : le carnet suit le plan de la séquence 6 du cahier de leçon 6e
   (« Reconnaître une situation de proportionnalité », « Tableau de proportionnalité ») et reprend les exemples
   du contrôle, des interrogations 1 (reconnaître et calculer) et 2 (retour à l'unité et tableaux) et des questions flash.
   Trois onglets : I. Reconnaître, II. Calculer avec la linéarité, III. Retour à l'unité et tableaux.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch06'];
  const { tableau, prix } = MJ.Prop;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Reconnaître une situation de proportionnalité', court: 'Reconnaître',
      blocs: [
        { t: 'ex', titre: 'À la boulangerie', html:
          `<p>Une baguette coûte 1,10 €. On note le prix à payer selon le nombre de baguettes :</p>
           ${tableau(['Nombre de baguettes', 1, 2, 3, 5], ['Prix (€)', '1,10', '2,20', '3,30', '5,50'], { coef: '1,10' })}
           <p>Pour trouver le prix, on multiplie <strong>toujours</strong> le nombre de baguettes par le <strong>même nombre</strong> : 1,10.<br>
           Pour 2 fois plus de baguettes, on paie 2 fois plus ; pour 3 fois plus de baguettes, 3 fois plus.</p>` },
        { t: 'def', titre: 'Deux grandeurs proportionnelles', html:
          `<p>Deux grandeurs sont <strong>proportionnelles</strong> quand on peut calculer les valeurs de l’une en <strong>multipliant</strong> les valeurs de l’autre par un <strong>même nombre</strong>, toujours le même.</p>
           <p>On dit aussi que c’est une <strong>situation de proportionnalité</strong>.</p>` },
        { t: 'meth', titre: 'Comment reconnaître une situation de proportionnalité ?', html:
          `<p>On se pose la question : « si je prends <strong>2 fois plus</strong> (ou 3 fois plus, 10 fois plus…) de la première grandeur, est-ce que j’obtiens <strong>2 fois plus</strong> (3 fois plus, 10 fois plus…) de la deuxième ? »</p>
           <p>Si c’est toujours vrai, c’est proportionnel. S’il existe <strong>un seul cas</strong> où c’est faux, ce n’est pas proportionnel.</p>` },
        { t: 'ex', titre: 'Proportionnel ou non ?', html:
          `<div class="pt-deux">
             <div><p><strong class="pt-oui">Proportionnel</strong></p><ul>
               <li>Le prix et le nombre de baguettes (× 1,10).</li>
               <li>Le périmètre d’un carré et son côté (× 4).</li>
               <li>Le prix de l’essence et le nombre de litres.</li>
               <li>La distance et la durée, à vitesse constante : 90 km en 1 h, 270 km en 3 h.</li></ul></div>
             <div><p><strong class="pt-non">Pas proportionnel</strong></p><ul>
               <li>La taille et l’âge d’une personne.</li>
               <li>La pointure et l’âge.</li>
               <li>Le score d’un match de basket et sa durée.</li>
               <li>Un taxi avec une prise en charge.</li></ul></div>
           </div>` },
        { t: 'att', titre: 'Un prix fixe casse la proportionnalité', html:
          `<p>Location de vélo : 5 € fixes, puis 2 € par heure.</p>
           ${tableau(['Durée (h)', 1, 2, 3], ['Prix (€)', 7, 9, 11])}
           <p>2 h ne coûtent pas 2 × 7 = 14 € mais 9 € : le prix <strong>n’est pas proportionnel</strong> à la durée.<br>
           Abonnement, prise en charge, carte payée une fois : dès qu’il y a une partie fixe, ce n’est plus proportionnel.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer avec la proportionnalité', court: 'Linéarité',
      blocs: [
        { t: 'prop', titre: 'Multiplier ou diviser', html:
          `<p>Dans une situation de proportionnalité, si on <strong>multiplie</strong> (ou <strong>divise</strong>) une grandeur par un nombre, l’autre grandeur est multipliée (ou divisée) <strong>par le même nombre</strong>.</p>` },
        { t: 'ex', titre: 'Les cookies', html:
          `<p>Pour 12 cookies, il faut 180 g de farine et 2 œufs.</p>
           <div class="pt-calculs">
             <p>36 cookies, c’est <strong>3 fois plus</strong> : 3 × 180 = <strong>540 g</strong> de farine et 3 × 2 = <strong>6 œufs</strong>.</p>
             <p>6 cookies, c’est <strong>2 fois moins</strong> : 180 ÷ 2 = <strong>90 g</strong> de farine et 2 ÷ 2 = <strong>1 œuf</strong>.</p>
           </div>
           ${tableau(['Cookies', 6, 12, 36], ['Farine (g)', 90, 180, 540], { classe: 'pt-tab-ops' })}
           <p class="pt-legende">De 12 à 36 : × 3 sur les deux lignes. De 12 à 6 : ÷ 2 sur les deux lignes.</p>` },
        { t: 'prop', titre: 'Ajouter', html:
          `<p>On peut aussi <strong>ajouter</strong> : le prix de 5 objets est égal au prix de 3 objets <strong>plus</strong> le prix de 2 objets.</p>
           <p class="c-big">3 places : 21 € &nbsp;et&nbsp; 2 places : 14 € &nbsp;⟹&nbsp; 5 places : 21 + 14 = <strong>35 €</strong></p>` },
        { t: 'ex', titre: 'Le smoothie', html:
          `<p>Pour 4 verres de smoothie : 300 g de fraises, 2 bananes et 40 cL de lait.</p>
           <ul>
             <li><strong>6 verres</strong> = 4 verres + 2 verres (2 verres, c’est la moitié de 4) : 300 + 150 = <strong>450 g</strong> de fraises, 2 + 1 = <strong>3 bananes</strong>, 40 + 20 = <strong>60 cL</strong> de lait.</li>
             <li><strong>10 verres</strong> = 4 verres + 6 verres : 300 + 450 = <strong>750 g</strong> de fraises, <strong>5 bananes</strong>, <strong>100 cL</strong> (1 L) de lait.</li>
           </ul>` },
        { t: 'att', titre: 'On n’ajoute pas le même nombre aux deux !', html:
          `<p>4 verres → 300 g de fraises. Pour 6 verres (2 verres de plus), il ne faut <strong>pas</strong> 300 + 2 = 302 g !<br>
           On ajoute la quantité qui correspond à 2 verres : 150 g.</p>` },
        { t: 'ret', titre: 'Calculs rapides utiles', html:
          `<div class="c-table">${[['le double de 3,5', '7'], ['le triple de 15', '45'], ['la moitié de 45', '22,5'], ['le tiers de 45', '15'], ['5 fois moins que 60', '12'], ['le quart de 100', '25']]
            .map(([a, b]) => `<span>${a}<b>${b}</b></span>`).join('')}</div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Retour à l’unité et tableaux de proportionnalité', court: 'Unité et tableaux',
      blocs: [
        { t: 'meth', titre: 'Le retour à l’unité', html:
          `<p>On calcule d’abord la valeur pour <strong>1</strong> (1 objet, 1 L, 1 kg, 1 h…), puis on multiplie.</p>
           <p>7 L de jus de pomme coûtent 10,50 €.</p>
           <ul>
             <li>Prix de <strong>1 L</strong> : 10,50 ÷ 7 = <strong>${prix(1.5)}</strong>.</li>
             <li>Prix de 4 L : 4 × 1,50 = <strong>${prix(6)}</strong> ; prix de 11 L : 11 × 1,50 = <strong>${prix(16.5)}</strong>.</li>
           </ul>` },
        { t: 'ret', titre: '« 2 € le kilo »', html:
          `<p>« 2 € le kilo » veut dire que <strong>1 kg coûte 2 €</strong> : c’est le prix à l’unité.<br>
           De même, « 90 km en 1 h », « 4 L par minute » sont des valeurs pour 1.</p>` },
        { t: 'def', titre: 'Tableau de proportionnalité', html:
          `<p>Un <strong>tableau de proportionnalité</strong> est un tableau dans lequel on passe de la première ligne à la deuxième en <strong>multipliant toujours par le même nombre</strong>.</p>
           <p>Le prix du raisin est proportionnel à sa masse :</p>
           ${tableau(['Masse (kg)', 1, 2, 3, 5, 10], ['Prix (€)', '3,50', 7, '10,50', '17,50', 35], { coef: '3,5' })}
           <p>Le nombre 3,5 est le prix d’un kilo. On l’appelle le <strong>coefficient de proportionnalité</strong>.</p>` },
        { t: 'meth', titre: 'Compléter un tableau', html:
          `<p>Toutes les méthodes sont bonnes : multiplier ou diviser une colonne, ajouter deux colonnes, revenir à l’unité ou multiplier par le coefficient.</p>
           ${tableau(['Masse (kg)', 2, 3, 5, 10], ['Prix (€)', 7, '<b class="pt-trou-c">?</b>', '<b class="pt-trou-c">?</b>', '<b class="pt-trou-c">?</b>'])}
           <p>3 kg : 1 kg coûte 7 ÷ 2 = 3,50 €, donc 3 × 3,50 = <strong>10,50 €</strong>.<br>
           5 kg = 2 kg + 3 kg : 7 + 10,50 = <strong>17,50 €</strong>. 10 kg = 2 × 5 kg : 2 × 17,50 = <strong>35 €</strong>.</p>` },
        { t: 'meth', titre: 'Reconnaître un tableau de proportionnalité', html:
          `<p>On divise chaque nombre de la 2<sup>e</sup> ligne par le nombre au-dessus. Si on trouve <strong>toujours le même quotient</strong>, c’est un tableau de proportionnalité.</p>
           <div class="pt-deux">
             <div>${tableau(['Distance (km)', 50, 120, 200], ['Essence (L)', 3, '7,2', 12])}
               <p>3 ÷ 50 = 0,06 ; 7,2 ÷ 120 = 0,06 ; 12 ÷ 200 = 0,06.<br><strong class="pt-oui">Oui</strong> : 0,06 L par km.</p></div>
             <div>${tableau(['Durée d’appel (min)', 1, 2, 5], ['Prix (€)', '0,50', '0,90', 2])}
               <p>2 min devraient coûter 2 × 0,50 = 1 €, pas 0,90 €.<br><strong class="pt-non">Non</strong> : pas proportionnel.</p></div>
           </div>` }
      ]
    }
  ];
})(window.MJ);
