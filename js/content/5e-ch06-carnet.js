/* Carnet de cours du chapitre 6 de 5e « Utiliser le calcul littéral ».
   Un onglet par grande partie, sur le plan du cours de David (cours calcul littéral.tex) :
   I. Produire une expression littérale, II. Simplifier et réduire, III. Substituer et tester une égalité.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch06'];
  const { etapes } = MJ.Lit;
  const F = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  const fleche = op => `<span class="m-fleche"><small>${op}</small>⟶</span>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Produire une expression littérale', court: 'Produire',
      blocs: [
        { t: 'def', titre: 'Expression littérale', html:
          `<p>Une <strong>expression littérale</strong> est une expression mathématique dans laquelle un ou plusieurs nombres sont désignés par des <strong>lettres</strong>.</p>
           <p>Une même lettre désigne toujours le même nombre dans un calcul donné.</p>` },
        { t: 'ex', titre: 'Traduire un programme de calcul', html:
          `<p>« Choisir un nombre, lui ajouter 2, multiplier le résultat par 3, puis enlever 6. » En notant <em>x</em> le nombre choisi au départ :</p>
           <p class="c-big"><em>x</em> ${fleche('+ 2')} <em>x</em> + 2 ${fleche('× 3')} 3 × (<em>x</em> + 2) ${fleche('− 6')} 3 × (<em>x</em> + 2) − 6</p>
           <p>L’expression littérale associée au programme est <strong>3 × (<em>x</em> + 2) − 6</strong>. Les parenthèses montrent qu’on multiplie <em>tout</em> le résultat par 3.</p>` },
        { t: 'ex', titre: 'Un motif qui grandit', html:
          `${etapes('L', { cote: 16 })}
           <p>À l’étape 1, il y a 1 carré ; à l’étape 2, 3 carrés ; à l’étape 3, 5 carrés.</p>
           <p>À l’étape <em>n</em>, il y a 1 carré dans le coin et deux branches de (<em>n</em> − 1) carrés, soit <strong>2 × (<em>n</em> − 1) + 1</strong> carrés, ou encore <strong>2 × <em>n</em> − 1</strong>.</p>` },
        { t: 'ret', titre: 'Traduire un énoncé avec une lettre x', html:
          `<div class="c-table m-formules">${[
            ['le double de <em>x</em>', '2 × <em>x</em>'], ['le triple de <em>x</em>', '3 × <em>x</em>'],
            ['la moitié de <em>x</em>', `<em>x</em> ÷ 2 ou ${F('<em>x</em>', '2')}`], ['le carré de <em>x</em>', '<em>x</em> × <em>x</em>'],
            ['l’entier suivant (successeur)', '<em>x</em> + 1'], ['l’entier précédent (prédécesseur)', '<em>x</em> − 1'],
            ['un nombre pair', '2 × <em>x</em> (<em>x</em> entier)'], ['un nombre impair', '2 × <em>x</em> + 1 (<em>x</em> entier)']
          ].map(([a, b]) => `<span>${a}<b>${b}</b></span>`).join('')}</div>` },
        { t: 'ex', titre: 'Écrire une expression littérale', html:
          `<p>Un cahier coûte 2,50 € et un stylo 1,20 €. Le prix de <em>x</em> cahiers et <em>y</em> stylos est <strong>2,5 × <em>x</em> + 1,2 × <em>y</em></strong>.<br>
           Le quadruple de <em>x</em> : <strong>4 × <em>x</em></strong>. Un multiple de 3 : <strong>3 × <em>n</em></strong> (avec <em>n</em> entier).<br>
           « Choisir un nombre <em>x</em>, le multiplier par 5, puis soustraire 4 » : <strong>5 × <em>x</em> − 4</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Simplifier et réduire une expression littérale', court: 'Simplifier, réduire',
      blocs: [
        { t: 'ret', titre: 'Supprimer le signe ×', html:
          `<p>Pour alléger l’écriture, on peut <strong>supprimer le signe ×</strong> :</p>
           <p>• <strong>entre un nombre et une lettre</strong>, en plaçant toujours le nombre devant la lettre : 2 × <em>a</em> = <em>a</em> × 2 = 2<em>a</em> ;<br>
           • <strong>entre deux lettres</strong> : <em>a</em> × <em>b</em> = <em>ab</em> ;<br>
           • <strong>devant une parenthèse</strong> : 3 × (<em>x</em> + 2) = 3(<em>x</em> + 2).</p>
           <p><strong>Cas particuliers :</strong> 1 × <em>a</em> = <em>a</em> ; 0 × <em>a</em> = 0 ; <em>a</em> × <em>a</em> = <em>a</em>² (« <em>a</em> au carré ») ; <em>a</em> × <em>a</em> × <em>a</em> = <em>a</em>³ (« <em>a</em> au cube »).</p>` },
        { t: 'att', titre: '', html: `<p>On ne supprime <strong>jamais</strong> le signe × entre deux nombres écrits en chiffres : 3 × 5 ≠ 35 !</p>` },
        { t: 'ex', titre: 'Simplifier des écritures', html:
          `<p>5 × <em>a</em> + 3 × <em>b</em> = 5<em>a</em> + 3<em>b</em><br>
           2 × π × <em>r</em> = 2π<em>r</em> et π × <em>r</em> × <em>r</em> = π<em>r</em>²<br>
           3,2 × <em>x</em> × 3 × <em>x</em> = 3,2 × 3 × <em>x</em> × <em>x</em> = 9,6<em>x</em>² : on regroupe les nombres entre eux et les lettres entre elles.</p>` },
        { t: 'prop', titre: 'Réduire une somme (distributivité simple)', html:
          `<p><strong>Réduire</strong> une expression littérale, c’est l’écrire avec le moins de termes possible.</p>
           <p>Quels que soient les nombres décimaux <em>a</em>, <em>b</em> et <em>x</em> :</p>
           <p class="c-big"><em>ax</em> + <em>bx</em> = (<em>a</em> + <em>b</em>)<em>x</em> &nbsp;&nbsp; et &nbsp;&nbsp; <em>ax</em> − <em>bx</em> = (<em>a</em> − <em>b</em>)<em>x</em></p>` },
        { t: 'ex', titre: 'Regrouper les termes de même famille', html:
          `<p>5,2<em>x</em> + 3,4<em>x</em> = (5,2 + 3,4)<em>x</em> = 8,6<em>x</em><br>
           2,4<em>x</em> − 2,1<em>x</em> = (2,4 − 2,1)<em>x</em> = 0,3<em>x</em><br>
           4<em>x</em> + 7 + 3<em>x</em> − 2 = 4<em>x</em> + 3<em>x</em> + 7 − 2 = <strong>7<em>x</em> + 5</strong></p>` },
        { t: 'att', titre: '', html: `<p>On ne peut pas additionner 7<em>x</em> et 5 : ce ne sont pas des termes de la même famille. De même, <em>x</em> + <em>x</em> = 2<em>x</em> mais <em>x</em> × <em>x</em> = <em>x</em>².</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Substituer et tester une égalité', court: 'Substituer, tester',
      blocs: [
        { t: 'meth', titre: 'Substituer une valeur à une lettre', html:
          `<p>Pour calculer la valeur d’une expression littérale quand on donne une valeur à la lettre :</p>
           <p>1. on fait <strong>réapparaître les signes ×</strong> sous-entendus ;<br>
           2. on remplace chaque lettre par sa valeur numérique ;<br>
           3. on effectue le calcul en respectant les <strong>priorités opératoires</strong>.</p>` },
        { t: 'ex', titre: 'Calculer pour une valeur donnée', html:
          `<p>A = 3<em>x</em> + 5<em>y</em> pour <em>x</em> = 2 et <em>y</em> = 1 : A = 3 × 2 + 5 × 1 = 6 + 5 = <strong>11</strong>. On effectue les multiplications avant l’addition.</p>
           <p>B = 2<em>x</em>² + 3 pour <em>x</em> = 4 : B = 2 × 4² + 3 = 2 × 16 + 3 = 32 + 3 = <strong>35</strong>.</p>` },
        { t: 'att', titre: '', html: `<p>4² = 4 × 4 = 16, et non 4 × 2 = 8 !</p>` },
        { t: 'meth', titre: 'Tester si une égalité est vraie ou fausse', html:
          `<p>Une égalité est formée de deux <strong>membres</strong> séparés par le signe = : membre de gauche = membre de droite.</p>
           <p>1. On calcule <strong>séparément</strong> la valeur du membre de gauche et celle du membre de droite.<br>
           2. Si les deux résultats sont <strong>égaux</strong>, l’égalité est <strong>vraie</strong> pour cette valeur ; sinon, elle est <strong>fausse</strong>.</p>` },
        { t: 'ex', titre: 'Tester l’égalité 3x + 1 = 2x + 5', html:
          `<p><strong>Pour <em>x</em> = 2 :</strong> 3 × 2 + 1 = 7 et 2 × 2 + 5 = 9. Comme 7 ≠ 9, l’égalité est <strong>fausse</strong> pour <em>x</em> = 2.</p>
           <p><strong>Pour <em>x</em> = 4 :</strong> 3 × 4 + 1 = 13 et 2 × 4 + 5 = 13. Comme 13 = 13, l’égalité est <strong>vraie</strong> pour <em>x</em> = 4.</p>` },
        { t: 'ex', titre: 'Contre-exemple et démonstration', html:
          `<p><strong>Montrer que 4 + 3<em>x</em> et 7<em>x</em> ne sont pas égales :</strong> il suffit d’un <strong>contre-exemple</strong>.
           Pour <em>x</em> = 2 : 4 + 3 × 2 = 10 et 7 × 2 = 14. Comme 10 ≠ 14, les deux expressions ne sont pas toujours égales.</p>
           <p><strong>La somme de trois entiers consécutifs est un multiple de 3 :</strong> soit <em>n</em> le premier entier ; les suivants sont <em>n</em> + 1 et <em>n</em> + 2.
           <em>n</em> + (<em>n</em> + 1) + (<em>n</em> + 2) = 3<em>n</em> + 3 = 3 × (<em>n</em> + 1). Le résultat s’écrit 3 × un entier : c’est toujours un multiple de 3.</p>` },
        { t: 'att', titre: '', html: `<p>Un exemple où l’égalité est vraie ne prouve pas qu’elle est toujours vraie : pour <em>x</em> = 1, 4 + 3<em>x</em> = 7 et 7<em>x</em> = 7… et pourtant les deux expressions ne sont pas égales.</p>` }
      ]
    }
  ];
})(window.MJ);
