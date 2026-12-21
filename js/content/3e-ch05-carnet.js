/* Carnet de cours du chapitre 5 de 3e « Calcul littéral : distributivité simple et double ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Réduire, II. Opposé et parenthèses, III. Simple distributivité, IV. Double distributivité, V. Prouver.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch05'];
  const { aire } = MJ.Dist;
  const v = l => `<em>${l}</em>`;
  const [a, b, c, d, k, x, n] = ['a', 'b', 'c', 'd', 'k', 'x', 'n'].map(v);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Réduire une expression', court: 'Réduire',
      blocs: [
        { t: 'ex', titre: 'Le panier de fruits', html:
          `<p>Dans un panier il y a 5 pommes et 3 bananes, puis on ajoute 2 pommes et 4 bananes. Personne ne dirait qu’il y a « 14 pommes-bananes » : on compte 7 pommes et 7 bananes.</p>
           <p>En notant ${v('p')} une pomme et ${b} une banane : 5${v('p')} + 3${b} + 2${v('p')} + 4${b} = <strong>7${v('p')} + 7${b}</strong>. On ne regroupe que les objets de même nature : c’est exactement ce qu’on fait en calcul littéral.</p>` },
        { t: 'ret', titre: 'Conventions d’écriture', html:
          `<p>• On peut supprimer le signe × devant une lettre ou une parenthèse : 3 × ${x} = 3${x} ; ${a} × ${b} = ${a}${b} ; 5 × (${x} + 1) = 5(${x} + 1).</p>
           <p>• ${x} × ${x} = ${x}² et ${x} × ${x} × ${x} = ${x}³.</p>` },
        { t: 'def', titre: 'Réduire', html:
          `<p><strong>Réduire</strong> une expression, c’est regrouper les termes « de même famille » : les ${x}² ensemble, les ${x} ensemble, les nombres ensemble.</p>` },
        { t: 'ex', titre: 'Réduire une somme ou un produit', html:
          `<p>A = 5${x} + 3 − 2${x} + 7 = <strong>3${x} + 10</strong></p>
           <p>B = 4${x}² + 3${x} − ${x}² + 5${x} − 1 = <strong>3${x}² + 8${x} − 1</strong></p>
           <p>C = 3${x} × 4${x} = <strong>12${x}²</strong> &nbsp;&nbsp; D = 2,5${a} × 4 = <strong>10${a}</strong></p>` },
        { t: 'att', titre: '', html: `<p>On ne peut pas ajouter 3${x}² et 8${x} : ce ne sont pas des termes de même famille. De même, ${x} + ${x} = 2${x} mais ${x} × ${x} = ${x}².</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Opposé d’une expression et suppression de parenthèses', court: 'Opposé, parenthèses',
      blocs: [
        { t: 'ex', titre: 'Le ticket de caisse', html:
          `<p>Léa a 50 €. Elle paie un article à 12 € sur lequel on lui fait une remise de 3 €. Il lui reste 50 − (12 − 3) = 50 − 9 = 41 €.</p>
           <p>On peut aussi dire : elle enlève 12 € puis on lui <strong>rend</strong> 3 € : 50 − 12 + 3 = 41 €.</p>
           <p>Enlever (12 − 3), c’est enlever 12 et ajouter 3 : le signe − devant la parenthèse <strong>change les signes</strong> à l’intérieur.</p>` },
        { t: 'prop', titre: 'Supprimer des parenthèses', html:
          `<p>• Parenthèses précédées d’un signe <strong>+</strong> : on les supprime <strong>sans changer</strong> les signes.</p>
           <p class="c-big">+(${a} − ${b} + ${c}) = ${a} − ${b} + ${c}</p>
           <p>• Parenthèses précédées d’un signe <strong>−</strong> : on les supprime en <strong>changeant tous les signes</strong> à l’intérieur.</p>
           <p class="c-big">−(${a} − ${b} + ${c}) = −${a} + ${b} − ${c}</p>` },
        { t: 'def', titre: 'Opposé d’une expression', html:
          `<p>−(${a} − ${b} + ${c}) est l’<strong>opposé</strong> de l’expression ${a} − ${b} + ${c} : leur somme est égale à 0.</p>` },
        { t: 'ex', titre: 'Supprimer les parenthèses puis réduire', html:
          `<p>E = 7 + (2${x} − 5) = 7 + 2${x} − 5 = <strong>2${x} + 2</strong></p>
           <p>F = 4${x} − (3${x} − 7) = 4${x} − 3${x} + 7 = <strong>${x} + 7</strong></p>
           <p>L’opposé de 3${x} − 7 est <strong>−3${x} + 7</strong>.</p>` },
        { t: 'att', titre: '', html: `<p>Avec un signe − devant la parenthèse, on change <strong>tous</strong> les signes, pas seulement le premier : 4${x} − (3${x} − 7) ≠ 4${x} − 3${x} − 7.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'La simple distributivité', court: 'Simple distributivité',
      blocs: [
        { t: 'ex', titre: 'La sortie au cinéma', html:
          `<p>4 amis vont au cinéma. Chacun paie une place à 9 € et un pop-corn à 5 €.</p>
           <p>Calcul 1 : 4 × (9 + 5) = 4 × 14 = 56 €. &nbsp; Calcul 2 : 4 × 9 + 4 × 5 = 36 + 20 = 56 €.</p>
           <p>Si la place coûte ${x} euros : 4(${x} + 5) = 4${x} + 20. Le facteur 4 se « distribue » sur chaque terme de la parenthèse.</p>` },
        { t: 'prop', titre: 'Simple distributivité', html:
          `<p>Pour tous nombres ${k}, ${a} et ${b} :</p>
           <p class="c-big">${k}(${a} + ${b}) = ${k}${a} + ${k}${b} &nbsp;&nbsp;&nbsp; ${k}(${a} − ${b}) = ${k}${a} − ${k}${b}</p>
           <p><strong>Développer</strong> un produit, c’est le transformer en somme (ou en différence).</p>` },
        { t: 'ret', titre: 'Interprétation avec des aires', html:
          `<div class="oc-cote">${aire({ haut: [a, b], gauche: [k], cases: [[`${k} × ${a}`, `${k} × ${b}`]], classe: 'oc-aire oc-aire-carnet' })}
           <div><p>L’aire du grand rectangle vaut ${k}(${a} + ${b}).</p><p>C’est aussi la somme des aires des deux petits rectangles : ${k}${a} + ${k}${b}.</p><p>Donc <strong>${k}(${a} + ${b}) = ${k}${a} + ${k}${b}</strong>.</p></div></div>` },
        { t: 'ex', titre: 'Développer et réduire', html:
          `<p>G = 3(2${x} + 5) = 3 × 2${x} + 3 × 5 = <strong>6${x} + 15</strong></p>
           <p>H = −4${x}(6 − 3${x}) = −4${x} × 6 − 4${x} × (−3${x}) = −24${x} + 12${x}² = <strong>12${x}² − 24${x}</strong></p>
           <p>I = 3(2${x} + 1) − (6 − ${x}) = 6${x} + 3 − 6 + ${x} = <strong>7${x} − 3</strong></p>` },
        { t: 'att', titre: '', html: `<p>Le facteur multiplie <strong>chaque</strong> terme de la parenthèse : 3(${x} + 5) ≠ 3${x} + 5. Et attention aux signes : −4 × (−3) = +12.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'La double distributivité', court: 'Double distributivité',
      blocs: [
        { t: 'ex', titre: 'Agrandir un potager', html:
          `<p>Un potager rectangulaire mesure ${x} m sur 5 m. On l’agrandit de 2 m en longueur et de 3 m en largeur : il mesure maintenant (${x} + 2) m sur (5 + 3) m.</p>
           <p>En découpant le nouveau potager en 4 rectangles : (${x} + 2)(5 + 3) = 5${x} + 3${x} + 10 + 6 = <strong>8${x} + 16</strong>.</p>
           <p>Chaque terme de la première parenthèse multiplie chaque terme de la seconde : 2 × 2 = 4 produits.</p>` },
        { t: 'prop', titre: 'Double distributivité', html:
          `<p>Pour tous nombres ${a}, ${b}, ${c} et ${d} :</p>
           <p class="c-big">(${a} + ${b})(${c} + ${d}) = ${a}${c} + ${a}${d} + ${b}${c} + ${b}${d}</p>
           <p>On multiplie <strong>chaque terme</strong> de la première parenthèse par <strong>chaque terme</strong> de la seconde : on obtient 2 × 2 = 4 produits.</p>` },
        { t: 'ret', titre: 'Interprétation avec des aires', html:
          `<div class="oc-cote">${aire({ haut: [c, d], gauche: [a, b], cases: [[`${a}${c}`, `${a}${d}`], [`${b}${c}`, `${b}${d}`]], classe: 'oc-aire oc-aire-carnet' })}
           <div><p>Le grand rectangle a pour dimensions (${a} + ${b}) et (${c} + ${d}) : son aire est (${a} + ${b})(${c} + ${d}).</p><p>Elle est aussi égale à la somme des quatre aires : ${a}${c} + ${a}${d} + ${b}${c} + ${b}${d}.</p></div></div>` },
        { t: 'meth', titre: 'Développer pas à pas', html:
          `<p>1. On écrit les 4 produits avec leurs signes (on peut tracer des « flèches »).<br>2. On calcule chaque produit.<br>3. On réduit l’expression obtenue.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>M = (${x} + 3)(${x} + 5) = ${x} × ${x} + ${x} × 5 + 3 × ${x} + 3 × 5 = ${x}² + 5${x} + 3${x} + 15 = <strong>${x}² + 8${x} + 15</strong></p>
           <p>N = (2${x} + 1)(3${x} + 4) = 6${x}² + 8${x} + 3${x} + 4 = <strong>6${x}² + 11${x} + 4</strong></p>
           <p>P = (2${x} − 3)(5${x} + 7) = 10${x}² + 14${x} − 15${x} − 21 = <strong>10${x}² − ${x} − 21</strong></p>` },
        { t: 'att', titre: '', html: `<p>Attention aux signes : (−3) × 7 = −21. Et (${x} + 3)(${x} + 5) ≠ ${x}² + 15 : il ne faut oublier aucun des 4 produits.</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Prouver avec le calcul littéral', court: 'Prouver',
      blocs: [
        { t: 'ex', titre: 'Le tour de magie', html:
          `<p>« Pense à un nombre. Ajoute 3. Multiplie par 2. Enlève 6. Divise par 2. » Le magicien annonce : « Tu retrouves ton nombre de départ ! »</p>
           <p>Avec ${x} : [2(${x} + 3) − 6] ÷ 2 = (2${x} + 6 − 6) ÷ 2 = 2${x} ÷ 2 = <strong>${x}</strong>.</p>
           <p>Le calcul littéral permet de <strong>prouver</strong> que le tour marche pour <strong>tous</strong> les nombres, et pas seulement pour ceux qu’on a testés.</p>` },
        { t: 'ex', titre: 'Une conjecture sur les nombres', html:
          `<p>Tom remarque : 3 × 5 = 15 = 4² − 1 ; 6 × 8 = 48 = 7² − 1 ; 9 × 11 = 99 = 10² − 1.</p>
           <p>Il conjecture : « le produit de deux nombres qui encadrent ${n} à 1 près vaut ${n}² − 1 ». Des exemples ne suffisent pas : il faut le prouver pour <strong>tous</strong> les nombres.</p>
           <p>(${n} − 1)(${n} + 1) = ${n}² + ${n} − ${n} − 1 = <strong>${n}² − 1</strong>. La propriété est démontrée.</p>` },
        { t: 'meth', titre: 'Démontrer avec le calcul littéral', html:
          `<p>1. On choisit une lettre (${n}, ${x}…) pour représenter un nombre quelconque.<br>
           2. On traduit l’énoncé par une expression littérale.<br>
           3. On développe, on réduit, on factorise si besoin pour obtenir la forme attendue.</p>` },
        { t: 'att', titre: 'Exemple ou preuve ?', html:
          `<p>Un exemple peut montrer qu’une affirmation est <strong>fausse</strong> (c’est un <strong>contre-exemple</strong>) ; seul un calcul littéral prouve qu’elle est <strong>toujours vraie</strong>.</p>` },
        { t: 'ex', titre: 'Le produit de deux nombres qui se suivent', html:
          `<p>Je choisis un entier, je le multiplie par son suivant, puis j’ajoute le suivant. Je trouve toujours un carré parfait ! Pourquoi ?</p>
           <p>Soit ${n} l’entier choisi : ${n}(${n} + 1) + (${n} + 1) = ${n}² + ${n} + ${n} + 1 = ${n}² + 2${n} + 1.</p>
           <p>Or (${n} + 1)(${n} + 1) = ${n}² + ${n} + ${n} + 1 = ${n}² + 2${n} + 1. Le résultat est toujours <strong>(${n} + 1)²</strong> : c’est le carré du suivant.</p>` }
      ]
    }
  ];
})(window.MJ);
