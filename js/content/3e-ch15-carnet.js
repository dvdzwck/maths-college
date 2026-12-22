/* Carnet de cours du chapitre 15 de 3e « Probabilités ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Vocabulaire, II. Calculer une probabilité, III. Expériences à deux épreuves, IV. Fréquence et probabilité.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch15'];
  const { frac } = MJ.U;
  const { contraire, roue, tableau, EXP } = MJ.Proba;
  const nonA = contraire('A');
  const deuxDes = EXP.somme6(), piece = EXP.piece(), sans = EXP.sans31();

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vocabulaire', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'La roue de la loterie', html:
          `<div class="hz-duo">${roue([1, 2, 3, 4, 5, 6, 7, 8])}<div><p>Une roue est partagée en 8 secteurs identiques, numérotés de 1 à 8. Avant de la lancer, on sait que l’aiguille s’arrêtera sur un des 8 numéros, mais on ne peut pas dire lequel.</p>
           <p>Léo gagne si le numéro est supérieur à 5 : les numéros 6, 7 et 8 le font gagner.</p></div></div>` },
        { t: 'def', titre: 'Les mots du hasard', html:
          `<p>• Une <strong>expérience aléatoire</strong> est une expérience dont on connaît tous les résultats possibles, mais dont on ne peut pas prévoir le résultat.</p>
           <p>• Chaque résultat possible s’appelle une <strong>issue</strong>.</p>
           <p>• Un <strong>événement</strong> est un ensemble d’issues. Une issue qui le réalise est dite <strong>favorable</strong>.</p>
           <p>• L’<strong>événement contraire</strong> de A, noté ${nonA} ou « non A », est réalisé quand A ne l’est pas.</p>
           <p>• Deux événements sont <strong>incompatibles</strong> s’ils ne peuvent pas se réaliser en même temps.</p>` },
        { t: 'ex', titre: 'Le dé à six faces', html:
          `<p>On lance un dé équilibré. Les issues sont 1, 2, 3, 4, 5 et 6.</p>
           <p>L’événement A : « obtenir un nombre pair » est réalisé par les issues 2, 4 et 6. ${nonA} : « obtenir un nombre impair ».</p>
           <p>« Obtenir 7 » est <strong>impossible</strong> ; « obtenir moins de 10 » est <strong>certain</strong>.</p>` },
        { t: 'att', titre: '', html: `<p>Avec les lettres de MATHEMATIQUES, « tirer un M » et « tirer une consonne » ne sont <strong>pas</strong> incompatibles : M est une consonne, les deux se réalisent en même temps.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Calculer une probabilité', court: 'Calculer',
      blocs: [
        { t: 'ex', titre: 'Le choix du bonbon', html:
          `<p>Dans un paquet de 20 bonbons, 12 sont à la fraise et 8 au citron. Les yeux fermés, on en prend un. On a 12 « chances » sur 20 de tomber sur la fraise : la probabilité est ${frac(12, 20)} = 0,6.</p>` },
        { t: 'prop', titre: 'Propriétés', html:
          `<p>• La probabilité d’un événement est comprise entre 0 et 1 : 0 ≤ P(A) ≤ 1.</p>
           <p>• Un événement impossible a une probabilité de 0 ; un événement certain, de 1.</p>
           <p>• La somme des probabilités de toutes les issues est égale à 1.</p>
           <p>• P(${nonA}) = 1 − P(A).</p>
           <p>• Si A et B sont incompatibles : P(A ou B) = P(A) + P(B).</p>` },
        { t: 'prop', titre: 'Équiprobabilité', html:
          `<p>Quand toutes les issues ont la même probabilité (elles sont <strong>équiprobables</strong>) :</p>
           <p class="c-big">P(A) = ${frac('nombre d’issues favorables à A', 'nombre total d’issues')}</p>` },
        { t: 'ex', titre: 'Le sac de billes', html:
          `<p>Un sac contient 5 billes rouges, 3 bleues et 2 vertes, indiscernables au toucher. On tire une bille au hasard.</p>
           <p>P(rouge) = ${frac(5, 10)} = ${frac(1, 2)} ; &nbsp; P(bleue) = ${frac(3, 10)} = 0,3 ; &nbsp; P(verte) = ${frac(2, 10)} = 20 %.</p>
           <p>P(pas rouge) = 1 − ${frac(1, 2)} = ${frac(1, 2)}. &nbsp; P(bleue ou verte) = 0,3 + 0,2 = 0,5 (événements incompatibles).</p>` },
        { t: 'ret', titre: '', html: `<p>Une probabilité peut s’écrire sous forme de fraction, de décimal ou de pourcentage.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Expériences à deux épreuves', court: 'Deux épreuves',
      blocs: [
        { t: 'ex', titre: 'Pile ou face, deux fois', html:
          `<p>Deux frères lancent deux fois une pièce : « si on a deux fois le même côté, c’est Hugo qui fait la vaisselle, sinon c’est Tom ». Il y a 4 issues : PP, PF, FP, FF. Chacun a 2 chances sur 4 : le jeu est <strong>équitable</strong>.</p>` },
        { t: 'meth', titre: 'Tableau à double entrée', html:
          `<p>On représente toutes les issues dans un <strong>tableau à double entrée</strong> : la première épreuve en ligne, la seconde en colonne. Chaque case est une issue. Si les issues sont équiprobables, on compte les cases.</p>` },
        { t: 'ex', titre: 'Deux lancers d’une pièce', html:
          `<div class="hz-duo">${tableau(piece)}<div><p>P(deux fois pile) = ${frac(1, 4)}</p><p>P(un pile et un face) = ${frac(2, 4)} = ${frac(1, 2)}</p><p>P(au moins un pile) = 1 − P(FF) = ${frac(3, 4)}</p></div></div>` },
        { t: 'ex', titre: 'Somme de deux dés', html:
          `<div class="hz-duo">${tableau(deuxDes, { f: (i, j) => i + j === 5 || i + j === 10 })}<div><p>Il y a 6 × 6 = 36 issues équiprobables.</p><p>P(somme = 7) = ${frac(6, 36)} = ${frac(1, 6)}</p><p>P(somme = 12) = ${frac(1, 36)}</p><p>La somme 7 est six fois plus probable que la somme 12.</p></div></div>` },
        { t: 'att', titre: 'Tirage sans remise', html:
          `<p>Si on tire deux objets <strong>sans remise</strong>, on numérote les objets et on barre les cases où l’on reprendrait le même.</p>
           <div class="hz-duo">${tableau(sans)}<div><p>3 mangues (M1, M2, M3) et 1 banane (B) : 16 − 4 = 12 issues.</p><p>P(deux mangues) = ${frac(6, 12)} = ${frac(1, 2)}</p></div></div>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Fréquence et probabilité', court: 'Fréquence',
      blocs: [
        { t: 'ex', titre: 'Le dé truqué ?', html:
          `<p>Un joueur soupçonne son dé d’être truqué : les faces ne sont peut-être pas équiprobables. Il lance le dé 3 000 fois et obtient 750 fois le 6.</p>
           <p>Fréquence : 750 ÷ 3 000 = 0,25, bien loin de ${frac(1, 6)} ≈ 0,17. Le dé est sans doute truqué.</p>` },
        { t: 'prop', titre: 'Loi des grands nombres', html:
          `<p>Quand on répète un grand nombre de fois une expérience aléatoire, la <strong>fréquence</strong> de réalisation d’un événement se rapproche de sa <strong>probabilité</strong>.</p>
           <p>On peut donc <strong>estimer</strong> une probabilité inconnue par une fréquence observée sur un grand nombre d’essais.</p>` },
        { t: 'ex', titre: 'La punaise', html:
          `<p>On lance 1 000 fois une punaise : elle tombe 620 fois pointe en l’air. On estime la probabilité de « pointe en l’air » à environ ${frac(620, '1 000')} = 0,62.</p>` },
        { t: 'att', titre: '', html: `<p>Sur 10 lancers seulement, la fréquence peut être très différente de la probabilité : c’est le hasard ! Et une pièce n’a pas de mémoire : après cinq fois pile, la probabilité d’avoir face est toujours ${frac(1, 2)}.</p>` }
      ]
    }
  ];
})(window.MJ);
