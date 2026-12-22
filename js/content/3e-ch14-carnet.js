/* Carnet de cours du chapitre 14 de 3e « Identités remarquables ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Les trois identités remarquables, II. Développer, III. Factoriser, IV. Résoudre une équation.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir).
   Les titres des blocs sont du texte brut (pas de HTML). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch14'];
  const { v, carre } = MJ.Idr;
  const [a, b, k, x] = ['a', 'b', 'k', 'x'].map(v);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Les trois identités remarquables', court: 'Les trois identités',
      blocs: [
        { t: 'ex', titre: 'Le jardin agrandi', html:
          `<div class="oc-cote">${carre('a', 'b', [['a²', 'ab'], ['ab', 'b²']])}
           <div><p>Un jardin carré de côté ${a} mètres est agrandi de ${b} mètres dans les deux sens. Sa nouvelle aire est (${a} + ${b})².</p>
           <p>En le découpant, on voit le jardin de départ ${a}², deux bandes de ${a}${b} et un petit carré ${b}².</p>
           <p>Donc (${a} + ${b})² = ${a}² + 2${a}${b} + ${b}².</p></div></div>` },
        { t: 'prop', titre: 'Les identités remarquables', html:
          `<p>Pour tous nombres ${a} et ${b} :</p>
           <p class="c-big">(${a} + ${b})² = ${a}² + 2${a}${b} + ${b}²</p>
           <p class="c-big">(${a} − ${b})² = ${a}² − 2${a}${b} + ${b}²</p>
           <p class="c-big">(${a} + ${b})(${a} − ${b}) = ${a}² − ${b}²</p>
           <p>La troisième est <strong>à connaître par cœur</strong> : elle sert à factoriser et à résoudre des équations. Les deux premières se retrouvent avec la double distributivité.</p>` },
        { t: 'ex', titre: 'Démonstration avec la double distributivité', html:
          `<p>(${a} + ${b})² = (${a} + ${b})(${a} + ${b}) = ${a}² + ${a}${b} + ${b}${a} + ${b}² = <strong>${a}² + 2${a}${b} + ${b}²</strong></p>
           <p>(${a} + ${b})(${a} − ${b}) = ${a}² − ${a}${b} + ${b}${a} − ${b}² = <strong>${a}² − ${b}²</strong> : les termes du milieu s’annulent !</p>` },
        { t: 'att', titre: 'L’erreur classique', html:
          `<p>(${a} + ${b})² ≠ ${a}² + ${b}². Par exemple (3 + 4)² = 7² = 49, alors que 3² + 4² = 9 + 16 = 25.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Développer', court: 'Développer',
      blocs: [
        { t: 'meth', titre: 'Repérer a et b, puis appliquer l’identité', html:
          `<p>• (${x} + 5)² : ${a} = ${x} et ${b} = 5.<br>(${x} + 5)² = ${x}² + 2 × ${x} × 5 + 5² = <strong>${x}² + 10${x} + 25</strong></p>
           <p>• (3${x} − 2)² : ${a} = 3${x} et ${b} = 2.<br>(3${x} − 2)² = (3${x})² − 2 × 3${x} × 2 + 2² = <strong>9${x}² − 12${x} + 4</strong></p>
           <p>• (2${x} + 7)(2${x} − 7) : ${a} = 2${x} et ${b} = 7.<br>(2${x} + 7)(2${x} − 7) = (2${x})² − 7² = <strong>4${x}² − 49</strong></p>` },
        { t: 'att', titre: 'Les parenthèses autour de 3x', html:
          `<p>On met 3${x} entre parenthèses avant de l’élever au carré : (3${x})² = 3${x} × 3${x} = <strong>9${x}²</strong>, et pas 3${x}².</p>` },
        { t: 'ex', titre: 'Calculer de tête', html:
          `<p>98² = (100 − 2)² = 10 000 − 400 + 4 = <strong>9 604</strong></p>
           <p>103 × 97 = (100 + 3)(100 − 3) = 10 000 − 9 = <strong>9 991</strong></p>` },
        { t: 'ret', titre: '', html:
          `<p>Les identités remarquables sont des raccourcis de la double distributivité. Tout l’art est de bien repérer ${a} et ${b}.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Factoriser', court: 'Factoriser',
      blocs: [
        { t: 'ex', titre: 'Retrouver les dimensions', html:
          `<p>Un rectangle a une aire de ${x}² − 9 cm². On reconnaît ${x}² − 3², et (${x} + 3)(${x} − 3) = ${x}² − 9.</p>
           <p>Le rectangle peut mesurer (${x} + 3) cm sur (${x} − 3) cm. Transformer une somme en produit, c’est <strong>factoriser</strong> : on lit l’identité « à l’envers ».</p>` },
        { t: 'prop', titre: 'Factoriser une différence de deux carrés', html:
          `<p class="c-big">${a}² − ${b}² = (${a} + ${b})(${a} − ${b})</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>${x}² − 36 = ${x}² − 6² = <strong>(${x} + 6)(${x} − 6)</strong></p>
           <p>25${x}² − 9 = (5${x})² − 3² = <strong>(5${x} + 3)(5${x} − 3)</strong></p>
           <p>(${x} + 1)² − 16 = (${x} + 1)² − 4² = (${x} + 1 + 4)(${x} + 1 − 4) = <strong>(${x} + 5)(${x} − 3)</strong></p>
           <p>Pour aller plus loin : ${x}² + 6${x} + 9 = ${x}² + 2 × ${x} × 3 + 3² = <strong>(${x} + 3)²</strong></p>` },
        { t: 'meth', titre: 'Reconnaître une identité', html:
          `<p>• Deux termes, un signe −, deux carrés : c’est ${a}² − ${b}².</p>
           <p>• Pour aller plus loin : trois termes dont deux carrés positifs. On vérifie si le troisième vaut 2${a}${b} ou −2${a}${b}.</p>` },
        { t: 'att', titre: '', html: `<p>${a}² + ${b}² <strong>ne se factorise pas</strong> avec les identités remarquables.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Résoudre une équation', court: 'Résoudre une équation',
      blocs: [
        { t: 'ex', titre: 'Le potager carré', html:
          `<p>Un jardinier veut un potager carré de 49 m². Il cherche le côté ${x} tel que ${x}² = 49, soit ${x}² − 49 = 0.</p>
           <p>En factorisant : (${x} + 7)(${x} − 7) = 0. C’est un produit nul !</p>
           <p>Le côté mesure 7 m. La solution −7 ne convient pas pour une longueur.</p>` },
        { t: 'meth', titre: 'Factoriser pour obtenir un produit nul', html:
          `<p>Un produit est nul si l’un de ses facteurs est nul.</p>
           <p>• ${x}² − 49 = 0 s’écrit (${x} + 7)(${x} − 7) = 0, donc <strong>${x} = −7 ou ${x} = 7</strong>.</p>
           <p>• 4${x}² − 25 = 0 s’écrit (2${x} + 5)(2${x} − 5) = 0, donc <strong>${x} = −2,5 ou ${x} = 2,5</strong>.</p>` },
        { t: 'prop', titre: 'L’équation x² = k', html:
          `<p>• Si ${k} &gt; 0 : <strong>deux solutions</strong>, √${k} et −√${k}.</p>
           <p>• Si ${k} = 0 : <strong>une seule solution</strong>, 0.</p>
           <p>• Si ${k} &lt; 0 : <strong>aucune solution</strong>, car un carré est toujours positif.</p>` },
        { t: 'att', titre: '', html: `<p>Ne pas oublier la solution négative : (−7)² = (−7) × (−7) = 49.</p>` }
      ]
    }
  ];
})(window.MJ);
