/* Carnet de cours du chapitre 1 de 4e « Nombres relatifs ».
   Source : la leçon de David « [cours]Nombres relatifs.pdf » (Drive, 4e, chapitre 1).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Additionner et soustraire (rappels), II. Multiplier, III. Diviser, IV. Enchaîner les opérations. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch01'];
  const { v, rangees } = MJ.Som, { frac } = MJ.U;
  const moins = l => `−${v(l)}`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Rappels : additionner et soustraire', court: 'Rappels',
      blocs: [
        { t: 'ex', titre: 'Le jeu des jetons', html:
          `<p>Un jeton + fait gagner 1 point, un jeton − fait perdre 1 point. Avec 3 jetons − puis encore 5 jetons −, on a perdu 8 points : (−3) + (−5) = <strong>−8</strong>.</p>
           <p>Avec 7 jetons + et 10 jetons −, les jetons s’annulent deux à deux et il reste 3 jetons − : 7 + (−10) = <strong>−3</strong>.</p>${rangees(7, -10, { barre: true })}` },
        { t: 'prop', titre: 'Somme de deux nombres relatifs', html:
          `<ul><li><strong>Même signe</strong> : on garde le signe commun et on <strong>ajoute</strong> les distances à zéro.</li>
           <li><strong>Signes contraires</strong> : on prend le signe de celui qui a la plus grande distance à zéro et on <strong>soustrait</strong> les distances à zéro.</li></ul>` },
        { t: 'ex', titre: 'Une dette effacée', html:
          `<p>Lou a 12 € sur son compte. La banque <strong>retire</strong> une dépense de 5 € comptée par erreur : 12 − (−5). Son compte passe à <strong>17 €</strong>, comme si on avait ajouté 5 €.</p>` },
        { t: 'prop', titre: 'Différence de deux nombres relatifs', html:
          `<p><strong>Soustraire</strong> un nombre relatif, c’est <strong>ajouter son opposé</strong> : ${v('a')} − ${v('b')} = ${v('a')} + (${moins('b')}).</p>` },
        { t: 'ex', html: `<ul><li>(−6) + (−2,5) = −8,5</li><li>4 + (−9) = −5</li><li>3 − (−7) = 3 + 7 = 10</li><li>−5 − 8 = −5 + (−8) = −13</li></ul>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Multiplier des nombres relatifs', court: 'Multiplier',
      blocs: [
        { t: 'ex', titre: 'Le sous-marin', html:
          `<p>Un sous-marin est à la surface (altitude 0 m). Il descend de 15 m chaque minute.</p>
           <p><strong>Dans 4 minutes</strong> : 4 × (−15) = (−15) + (−15) + (−15) + (−15) = <strong>−60</strong>.</p>
           <p><strong>Il y a 4 minutes</strong> : (−4) × (−15). Observons :</p>
           <table class="aby-tab"><tr><td>2 × (−15)</td><td>1 × (−15)</td><td>0 × (−15)</td><td>(−1) × (−15)</td><td>(−2) × (−15)</td></tr><tr><td>−30</td><td>−15</td><td>0</td><td>15</td><td>30</td></tr></table>
           <p>Le résultat augmente de 15 à chaque fois, donc (−4) × (−15) = <strong>60</strong> : il était à 60 m <strong>au-dessus</strong> de l’eau. Ce n’est plus un sous-marin, c’est un avion qui plonge !</p>` },
        { t: 'prop', titre: 'Règle des signes', html:
          `<p>On multiplie les distances à zéro, puis :</p><ul><li>le produit de deux nombres <strong>de même signe</strong> est <strong>positif</strong> ;</li><li>le produit de deux nombres <strong>de signes contraires</strong> est <strong>négatif</strong>.</li></ul>` },
        { t: 'ex', html: `<ul><li>(−7) × 3 = −21</li><li>(−2,5) × (−4) = 10</li><li>2,4 × (−0,5) = −1,2</li><li>(−1) × 8,3 = −8,3 : multiplier par −1, c’est prendre l’<strong>opposé</strong>.</li></ul>` },
        { t: 'ex', titre: 'Pourquoi moins par moins donne plus ?', html:
          `<p>On calcule (−3) × (5 + (−5)) de deux façons.</p><p>D’une part, 5 + (−5) = 0, donc le résultat est 0. D’autre part, en distribuant : (−3) × 5 + (−3) × (−5) = −15 + (−3) × (−5).</p><p>Donc (−3) × (−5) est l’opposé de −15 : c’est <strong>15</strong>.</p>` },
        { t: 'prop', titre: 'Produit de plusieurs facteurs non nuls', html:
          `<p>Chaque facteur négatif agit comme un interrupteur : il change le signe.</p><ul><li>Nombre de facteurs négatifs <strong>pair</strong> : produit <strong>positif</strong>.</li><li>Nombre de facteurs négatifs <strong>impair</strong> : produit <strong>négatif</strong>.</li></ul>` },
        { t: 'meth', titre: 'D’abord le signe, ensuite le calcul', html:
          `<p>A = (−2) × 5 × (−3) × (−0,1) contient 3 facteurs négatifs : 3 est impair, donc A est négatif.</p><p>A = −(2 × 5 × 3 × 0,1) = <strong>−3</strong>. On regroupe astucieusement : 2 × 5 = 10, puis 10 × 0,1 = 1.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Diviser des nombres relatifs', court: 'Diviser',
      blocs: [
        { t: 'ex', titre: 'La dette partagée', html:
          `<p>Quatre amis ont ensemble une dette de 34 €, notée −34. Ils la partagent équitablement : (−34) ÷ 4 = <strong>−8,5</strong>, car 4 × (−8,5) = −34. Chacun doit 8,50 €.</p><p>Diviser, c’est chercher un <strong>facteur manquant</strong> : la règle des signes est la même que pour la multiplication.</p>` },
        { t: 'prop', titre: 'Quotient de deux nombres relatifs', html:
          `<p>On divise les distances à zéro (le diviseur n’est pas nul), puis :</p><ul><li>le quotient de deux nombres <strong>de même signe</strong> est <strong>positif</strong> ;</li><li>le quotient de deux nombres <strong>de signes contraires</strong> est <strong>négatif</strong>.</li></ul>
           <p>En écriture fractionnaire, avec ${v('b')} ≠ 0 :</p><p>${frac(moins('a'), v('b'))} = ${frac(v('a'), moins('b'))} = −${frac(v('a'), v('b'))} &nbsp; et &nbsp; ${frac(moins('a'), moins('b'))} = ${frac(v('a'), v('b'))}</p>` },
        { t: 'ex', html: `<ul><li>${frac('−12,8', '2')} = −6,4</li><li>${frac('−63', '−0,7')} = ${frac('630', '7')} = 90</li><li>7,2 ÷ (−5) = −1,44</li><li>${frac('5', '−3')} = −${frac('5', '3')} ≈ −1,67</li></ul>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Enchaîner les opérations', court: 'Enchaîner',
      blocs: [
        { t: 'ex', titre: 'Le jeu télévisé', html:
          `<p>Une candidate a 50 points. Elle perd 4 fois 20 points, puis son score est divisé par 2 :</p><p>(50 + 4 × (−20)) ÷ 2 = (50 + (−80)) ÷ 2 = (−30) ÷ 2 = <strong>−15</strong>.</p>` },
        { t: 'meth', titre: 'Les priorités', html:
          `<ol><li>Les <strong>parenthèses</strong>, en commençant par les plus intérieures (un trait de fraction joue le rôle de parenthèses).</li><li>Les <strong>multiplications</strong> et les <strong>divisions</strong>, de gauche à droite.</li><li>Les <strong>additions</strong> et les <strong>soustractions</strong>, de gauche à droite.</li></ol>` },
        { t: 'ex', html:
          `<p>C = 7 − 3 × (−4)<br>C = 7 − (−12)<br>C = 7 + 12 = <strong>19</strong></p>
           <p>D = ${frac('−5 + 2 × (−3,5)', '4 − 10')} = ${frac('−5 − 7', '−6')} = ${frac('−12', '−6')} = <strong>2</strong></p>` },
        { t: 'att', titre: 'aux carrés !', html: `<p>(−3)² = (−3) × (−3) = <strong>9</strong>, mais −3² = −(3 × 3) = <strong>−9</strong>.</p>` }
      ]
    }
  ];
})(window.MJ);
