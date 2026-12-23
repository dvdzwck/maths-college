/* Carnet de cours du chapitre 12 de 6e « Arrondi et valeur approchée d'un nombre ».
   Source : la leçon de David « [cours]Arrondi et valeur approchee d'un nombre.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Valeurs approchées, II. Arrondir un nombre décimal, III. Valeur arrondie d'un nombre non décimal.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch12'];
  const { droite } = MJ.Dec, { frac } = MJ.U;
  const fl = t => `<p class="rn-note">→ ${t}</p>`;
  /* La division posée 10 ÷ 3 : à gauche les restes, à droite le quotient */
  const division = `<table class="rn-div" aria-label="Division posée de 10 par 3"><tr><td>10</td><td class="rn-dr">3</td></tr><tr><td>1<i>0</i></td><td class="rn-dr rn-haut">3,333…</td></tr><tr><td>1<i>0</i></td><td class="rn-dr"></td></tr><tr><td>1<i>0</i></td><td class="rn-dr"></td></tr><tr><td>1…</td><td class="rn-dr"></td></tr></table>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Valeurs approchées', court: 'Valeurs approchées',
      blocs: [
        { t: 'ex', titre: 'La taille de Léa', html:
          `<p>Léa mesure 1,476 m. Sur sa fiche d’inscription, on lui demande sa taille en centimètres, sans virgule.</p>
           ${droite({ debut: 1470, pas: 1, n: 10, points: [{ i: 6, nom: 'L' }] })}
           ${fl('1,47 &lt; 1,476 &lt; 1,48 : Léa mesure entre 147 cm et 148 cm, et elle est plus proche de 148 cm.')}` },
        { t: 'def', html:
          `<p>Si on encadre un nombre par deux nombres consécutifs à une précision donnée :</p>
           <ul>
             <li>le plus petit est la <strong>valeur approchée par défaut</strong> ;</li>
             <li>le plus grand est la <strong>valeur approchée par excès</strong>.</li>
           </ul>
           <p>1,47 &lt; 1,476 &lt; 1,48 : au centième, 1,47 est la valeur approchée par défaut de 1,476, et 1,48 sa valeur approchée par excès.</p>` },
        { t: 'ex', titre: 'Exemples avec 25,638', html:
          `<table class="rn-tab"><tr><th>25,638</th><th>par défaut</th><th>par excès</th><th>encadrement</th></tr>
             <tr><th>à l’unité</th><td>25</td><td>26</td><td>25 &lt; 25,638 &lt; 26</td></tr>
             <tr><th>au dixième</th><td>25,6</td><td>25,7</td><td>25,6 &lt; 25,638 &lt; 25,7</td></tr>
             <tr><th>au centième</th><td>25,63</td><td>25,64</td><td>25,63 &lt; 25,638 &lt; 25,64</td></tr></table>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Arrondir un nombre décimal', court: 'Arrondir',
      blocs: [
        { t: 'ex', titre: 'Le prix à la pompe', html:
          `<p>Le carburant coûte 1,879 € le litre. Pour un litre, on ne peut pas payer 1,879 € : on paie au centime près. On choisit le nombre le plus proche entre 1,87 € et 1,88 € : c’est 1,88 €.</p>` },
        { t: 'def', titre: 'Arrondi', html:
          `<p>L’<strong>arrondi</strong> d’un nombre (à l’unité, au dixième, au centième…) est la valeur approchée, par défaut ou par excès, <strong>la plus proche</strong> de ce nombre.</p>
           <p>Si le nombre est exactement au milieu, on choisit par convention la valeur par excès.</p>` },
        { t: 'ex', titre: 'Sur une droite graduée', html:
          `${droite({ debut: 7000, pas: 100, n: 10, labels: [0, 5, 10], points: [{ i: 3, nom: 'A' }, { i: 8, nom: 'B' }] })}
           <p>A a pour abscisse 7,3 : il est plus proche de 7. L’arrondi à l’unité de 7,3 est 7.</p>
           <p>B a pour abscisse 7,8 : il est plus proche de 8. L’arrondi à l’unité de 7,8 est 8.</p>
           <p>7,5 est exactement au milieu : son arrondi à l’unité est 8.</p>` },
        { t: 'meth', titre: 'La règle du chiffre suivant', html:
          `<ol>
             <li>Je repère le chiffre du rang auquel j’arrondis (unités, dixièmes, centièmes…).</li>
             <li>Je regarde le <strong>chiffre suivant</strong>, juste à sa droite :
               <ul><li>s’il vaut 0, 1, 2, 3 ou 4, je garde la valeur par <strong>défaut</strong> ;</li>
               <li>s’il vaut 5, 6, 7, 8 ou 9, je prends la valeur par <strong>excès</strong>.</li></ul></li>
           </ol>` },
        { t: 'ex', titre: 'Exemples avec 25,638', html:
          `<p>À l’unité : le chiffre suivant est 6 (≥ 5), donc 26.</p>
           <p>Au dixième : le chiffre suivant est 3 (&lt; 5), donc 25,6.</p>
           <p>Au centième : le chiffre suivant est 8 (≥ 5), donc 25,64.</p>` },
        { t: 'att', titre: 'Les retenues', html:
          `<p>9,97 arrondi au dixième : 10,0 (on écrit 10).</p><p>4,596 arrondi au centième : 4,60.</p>` },
        { t: 'att', titre: 'On n’arrondit pas deux fois', html:
          `<p>4,47 arrondi à l’unité donne <strong>4</strong>, car le chiffre des dixièmes est 4. Si on passe d’abord par 4,5, on trouve 5 : c’est faux !</p>` },
        { t: 'prop', titre: 'Arrondir à la dizaine, à la centaine, au millier…', html:
          `<p>On arrondit un entier avec la même règle du chiffre suivant, en remplaçant les chiffres suivants par des zéros.</p>
           <p>3 846 arrondi à la dizaine : 3 850 ; à la centaine : 3 800 ; au millier : 4 000.</p>
           ${fl('48 762 spectateurs ont assisté au match. Le journaliste annonce « environ 49 000 spectateurs » : il a arrondi au millier.')}` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Valeur arrondie d’un nombre non décimal', court: 'Quotients',
      blocs: [
        { t: 'ex', titre: 'Le partage de la pizza', html:
          `<p>Trois amis partagent une pizza à 10 €. Chacun doit payer 10 ÷ 3 €. La division ne s’arrête jamais :</p>
           ${division}
           ${fl(`10 ÷ 3 = 3,3333… Le chiffre 3 se répète à l’infini : ce nombre n’est pas un nombre décimal. On écrit le quotient ${frac(10, 3)}. Pour payer, chacun donne environ 3,33 €.`)}` },
        { t: 'prop', html:
          `<p>Certains quotients ne sont pas des nombres décimaux : leur division ne s’arrête jamais. On les écrit sous forme de fraction (${frac(10, 3)}, ${frac(2, 7)}…), et on utilise leur <strong>valeur arrondie</strong> pour calculer.</p>
           <p>On écrit par exemple : ${frac(10, 3)} ≈ 3,33 (au centième). Le symbole ≈ se lit « environ égal à ».</p>` },
        { t: 'ret', titre: 'Exemples à connaître', html:
          `<p>${frac(1, 3)} = 0,333… ≈ 0,33</p><p>${frac(2, 3)} = 0,666… ≈ 0,67</p><p>π = 3,14159… ≈ 3,14 (longueur d’un cercle de diamètre 1)</p>` }
      ]
    }
  ];
})(window.MJ);
