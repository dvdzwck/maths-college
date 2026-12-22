/* Carnet de cours du chapitre 10 de 3e « Équations, équation produit nul et factorisation ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Vocabulaire, II. Équations du premier degré, III. Équations produit nul, IV. Équations x² = a, V. Mettre en équation.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch10'];
  const { frac } = MJ.U;
  const v = l => `<em>${l}</em>`;
  const [x, a, A, B, c] = ['x', 'a', 'A', 'B', 'c'].map(v);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vocabulaire', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'L’âge du capitaine', html:
          `<p>« Dans 12 ans, Lucas aura le triple de l’âge qu’il avait il y a 4 ans. Quel âge a-t-il ? »</p>
           <p>On essaie au hasard : 10 ans ? Dans 12 ans : 22 ; il y a 4 ans : 6, et 3 × 6 = 18 ≠ 22. Raté…</p>
           <p>Avec une lettre : si Lucas a ${x} ans, alors ${x} + 12 = 3(${x} − 4). <strong>Résoudre</strong> cette équation, c’est trouver directement la bonne valeur, sans tâtonner. (Réponse dans la partie V !)</p>` },
        { t: 'ex', titre: 'La balance de l’épicier', html:
          `<p>À gauche : 3 sacs de farine identiques et un poids de 2 kg. À droite : un poids de 14 kg. La balance est en équilibre.</p>
           <p>On traduit par une égalité : 3${x} + 2 = 14, où ${x} est la masse d’un sac. Essayons ${x} = 4 : 3 × 4 + 2 = 14. L’équilibre est respecté !</p>` },
        { t: 'def', titre: 'Équation, solution', html:
          `<p>• Une <strong>équation</strong> est une égalité dans laquelle figure un nombre inconnu, désigné par une lettre (souvent ${x}).</p>
           <p>• Une <strong>solution</strong> de l’équation est une valeur de l’inconnue pour laquelle l’égalité est vraie.</p>
           <p>• <strong>Résoudre</strong> une équation, c’est trouver <strong>toutes</strong> ses solutions.</p>` },
        { t: 'ex', titre: 'Tester une valeur', html:
          `<p>Le nombre 3 est-il solution de 5${x} − 4 = 2${x} + 5 ?</p>
           <p>D’une part 5 × 3 − 4 = 11 ; d’autre part 2 × 3 + 5 = 11. Les deux membres sont égaux : <strong>3 est solution</strong>.</p>
           <p>Le nombre 2 n’est pas solution : 5 × 2 − 4 = 6 mais 2 × 2 + 5 = 9.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Équations du premier degré', court: 'Premier degré',
      blocs: [
        { t: 'ex', titre: 'Garder l’équilibre', html:
          `<p>Reprenons la balance : 3${x} + 2 = 14.</p>
           <p>Si on retire 2 kg <strong>de chaque côté</strong>, elle reste en équilibre : 3${x} = 12. Si on garde le tiers de <strong>chaque plateau</strong>, elle reste encore en équilibre : ${x} = 4.</p>` },
        { t: 'prop', titre: 'Les règles de la balance', html:
          `<p>Une égalité reste vraie (on obtient une équation <strong>équivalente</strong>) si :</p>
           <p>• on <strong>ajoute</strong> ou on <strong>soustrait</strong> un même nombre aux deux membres ;</p>
           <p>• on <strong>multiplie</strong> ou on <strong>divise</strong> les deux membres par un même nombre <strong>non nul</strong>.</p>` },
        { t: 'meth', titre: 'Résoudre une équation du premier degré', html:
          `<p>1. Développer et réduire chaque membre si nécessaire.<br>2. Regrouper les termes en ${x} dans un membre et les nombres dans l’autre.<br>3. Diviser par le coefficient de ${x}.<br>4. Conclure (et vérifier).</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p><strong>a)</strong> 7${x} − 5 = 3${x} + 13<br>7${x} − 3${x} = 13 + 5 &nbsp; (on retire 3${x}, on ajoute 5)<br>4${x} = 18, donc ${x} = ${frac(18, 4)} = <strong>4,5</strong></p>
           <p><strong>b)</strong> 3(2${x} − 1) = 5 − (${x} + 1)<br>6${x} − 3 = 5 − ${x} − 1 = 4 − ${x}<br>6${x} + ${x} = 4 + 3, donc 7${x} = 7 et <strong>${x} = 1</strong></p>
           <p><strong>c)</strong> ${frac(2, 3)}${x} + 1 = ${frac(1, 2)} : ${frac(2, 3)}${x} = −${frac(1, 2)}, donc ${x} = −${frac(1, 2)} × ${frac(3, 2)} = <strong>−${frac(3, 4)}</strong><br>(diviser par ${frac(2, 3)}, c’est multiplier par ${frac(3, 2)})</p>` },
        { t: 'att', titre: 'Parfois, aucune solution', html: `<p>9${x} + 1 = 9${x} − 4 : en retirant 9${x} de chaque côté, on obtient 1 = −4. C’est impossible : l’équation n’a <strong>aucune</strong> solution.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Équations produit nul', court: 'Produit nul',
      blocs: [
        { t: 'ex', titre: 'Le nombre mystère', html:
          `<p>« Je pense à deux nombres. Leur produit vaut 0. » Avec 5 × 0 = 0 ou 0 × (−3) = 0, on remarque qu’il faut <strong>forcément</strong> qu’un des deux soit nul : sans 0, aucun produit ne vaut 0.</p>` },
        { t: 'prop', titre: 'Produit nul', html:
          `<p>Un produit de facteurs est nul si et seulement si <strong>au moins un</strong> de ses facteurs est nul.</p>
           <p class="c-big">${A} × ${B} = 0 &nbsp; équivaut à &nbsp; ${A} = 0 ou ${B} = 0</p>` },
        { t: 'ex', titre: 'Résoudre (2x − 6)(x + 5) = 0', html:
          `<p>C’est un produit nul : 2${x} − 6 = 0 &nbsp;ou&nbsp; ${x} + 5 = 0</p>
           <p>donc ${x} = 3 &nbsp;ou&nbsp; ${x} = −5. L’équation a <strong>deux</strong> solutions : <strong>3 et −5</strong>.</p>` },
        { t: 'att', titre: '', html: `<p>On ne développe surtout pas ! La forme factorisée est la bonne forme.</p>` },
        { t: 'ex', titre: 'Il faut parfois factoriser d’abord', html:
          `<p>${x}² − 7${x} = 0 s’écrit ${x}(${x} − 7) = 0, donc ${x} = 0 ou ${x} = 7. Les solutions sont <strong>0 et 7</strong>.</p>
           <p>(${x} + 1)(2${x} − 3) + (${x} + 1)(${x} + 6) = 0 : le facteur commun est (${x} + 1).<br>(${x} + 1)(2${x} − 3 + ${x} + 6) = (${x} + 1)(3${x} + 3) = 0 : la seule solution est <strong>−1</strong>.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Équations du type x² = a', court: 'Carrés',
      blocs: [
        { t: 'ex', titre: 'Le carrelage carré', html:
          `<p>Un carrelage carré a une aire de 36 m². On cherche ${c} tel que ${c}² = 36 : ${c} = 6 m. Mais en mathématiques, (−6)² = 36 aussi !</p>
           <p>L’équation ${x}² = 36 a <strong>deux</strong> solutions : 6 et −6. Dans le problème du carreleur, seule la solution positive convient.</p>` },
        { t: 'prop', titre: 'Nombre de solutions', html:
          `<p>• si ${a} &gt; 0, l’équation ${x}² = ${a} a <strong>deux</strong> solutions : √${a} et −√${a} ;</p>
           <p>• si ${a} = 0, elle a <strong>une</strong> solution : 0 ;</p>
           <p>• si ${a} &lt; 0, elle n’a <strong>aucune</strong> solution (un carré est toujours positif ou nul).</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>${x}² = 49 : solutions <strong>7 et −7</strong>.</p>
           <p>${x}² = 10 : solutions <strong>√10</strong> ≈ 3,16 et <strong>−√10</strong> ≈ −3,16.</p>
           <p>${x}² = −4 : <strong>pas de solution</strong>.</p>
           <p>2${x}² = 50 : ${x}² = 25, solutions <strong>5 et −5</strong>.</p>` },
        { t: 'ex', titre: 'Application', html: `<p>Un carré a une aire de 56,25 m². Son côté ${c} vérifie ${c}² = 56,25 et ${c} &gt; 0, donc ${c} = √56,25 = <strong>7,5 m</strong>.</p>` },
        { t: 'att', titre: '', html: `<p>${x}² = 49 ne se résout pas en divisant par 2 : ${x}² veut dire ${x} × ${x}, pas 2 × ${x}. Et n’oublie pas la solution négative !</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Mettre un problème en équation', court: 'Problèmes',
      blocs: [
        { t: 'ex', titre: 'La cagnotte', html:
          `<p>Paul donne 8 € de plus que Léa, et Inès donne le double de Léa. Ils réunissent 68 €. Combien a donné chacun ?</p>
           <p>En notant ${x} la somme donnée par Léa : ${x} + (${x} + 8) + 2${x} = 68, soit 4${x} + 8 = 68, 4${x} = 60, ${x} = 15.</p>
           <p><strong>Léa : 15 €, Paul : 23 €, Inès : 30 €.</strong> Vérification : 15 + 23 + 30 = 68.</p>` },
        { t: 'meth', titre: 'Les 4 étapes', html:
          `<p>1. <strong>Choisir l’inconnue</strong> : écrire clairement ce que représente ${x}.<br>
           2. <strong>Mettre en équation</strong> : traduire l’énoncé par une égalité.<br>
           3. <strong>Résoudre</strong> l’équation.<br>
           4. <strong>Vérifier et conclure</strong> par une phrase qui répond à la question.</p>` },
        { t: 'ex', titre: 'Retour sur l’âge de Lucas', html:
          `<p>Soit ${x} l’âge actuel de Lucas : ${x} + 12 = 3(${x} − 4), soit ${x} + 12 = 3${x} − 12, donc 24 = 2${x} et ${x} = 12.</p>
           <p>Vérification : dans 12 ans il aura 24 ans ; il y a 4 ans il avait 8 ans, et 3 × 8 = 24. <strong>Lucas a 12 ans.</strong></p>` },
        { t: 'att', titre: '', html: `<p>Relis la question avant de conclure : la solution de l’équation n’est pas toujours la réponse demandée, et une longueur ou un prix ne peut pas être négatif.</p>` }
      ]
    }
  ];
})(window.MJ);
