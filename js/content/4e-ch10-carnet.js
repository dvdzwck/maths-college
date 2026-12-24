/* Carnet de cours du chapitre 10 de 4e « Équations du premier degré ».
   Source : la leçon de David « [cours]Equations du premier degre.pdf » (Drive, 4e, chapitre 10).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Équation et solution, II. Résoudre une équation, III. Mettre un problème en équation. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch10'];
  const { frac } = MJ.U, { eq, balance } = MJ.Cara;
  /* Résolution en lignes : [équation, ce qu'on fait] */
  const suite = L => `<ul class="sah-suite">${L.map(([t, n]) => `<li>${eq(t)}${n ? ` <small>${n}</small>` : ''}</li>`).join('')}</ul>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Équation et solution', court: 'Tester',
      blocs: [
        { t: 'ex', titre: 'La balance mystérieuse', html:
          `<p>À gauche : 3 boîtes identiques et un poids de 2 kg. À droite : 1 boîte et un poids de 10 kg. La balance est en équilibre.</p>${balance({ x: 3, n: 2 }, { x: 1, n: 10 })}
           <p>On note x la masse d’une boîte, en kg. L’équilibre se traduit par ${eq('3x + 2 = x + 10')}.</p>` },
        { t: 'def', titre: 'Équation', html:
          `<ul><li>Une <strong>équation</strong> est une égalité dans laquelle un nombre est inconnu. Ce nombre, noté par une lettre, est l’<strong>inconnue</strong>.</li>
           <li>Une <strong>solution</strong> est une valeur de l’inconnue pour laquelle l’égalité est vraie.</li>
           <li><strong>Résoudre</strong> une équation, c’est trouver <strong>toutes</strong> ses solutions.</li></ul>` },
        { t: 'meth', titre: 'Tester si un nombre est solution', html: '<p>On calcule <strong>séparément</strong> les deux membres de l’égalité pour cette valeur, puis on <strong>compare</strong> les résultats.</p>' },
        { t: 'ex', titre: '3x + 2 = x + 10', html:
          `<p><strong>Tester 2.</strong> À gauche : 3 × 2 + 2 = 8. À droite : 2 + 10 = 12. 8 ≠ 12 : 2 n’est pas solution.</p>
           <p><strong>Tester 4.</strong> À gauche : 3 × 4 + 2 = 14. À droite : 4 + 10 = 14. Les membres sont égaux : <strong>4 est solution</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Résoudre une équation', court: 'Résoudre',
      blocs: [
        { t: 'ex', titre: 'Retour à la balance', html:
          `<p>On enlève une boîte de chaque côté : 2x + 2 = 10.</p>${balance({ x: 2, n: 2 }, { x: 0, n: 10 })}
           <p>On enlève 2 kg de chaque côté : 2x = 8. On partage chaque plateau en deux : <strong>x = 4</strong>. Une boîte pèse 4 kg.</p>
           <p>À chaque étape, on a fait <strong>la même chose des deux côtés</strong>.</p>` },
        { t: 'prop', titre: 'Égalités et opérations', html:
          `<p>Une égalité reste vraie :</p><ul><li>si on <strong>ajoute</strong> ou si on <strong>soustrait</strong> un même nombre à ses deux membres ;</li>
           <li>si on <strong>multiplie</strong> ou si on <strong>divise</strong> ses deux membres par un même nombre <strong>non nul</strong>.</li></ul>` },
        { t: 'ex', titre: 'L’inconnue dans un seul membre', html:
          `<div class="sah-colonnes">${suite([['5x − 7 = 3'], ['5x = 10', 'on ajoute 7'], ['x = 2', 'on divise par 5']])}${suite([['4x + 2 = 0'], ['4x = −2', 'on retire 2'], ['x = −0,5', 'on divise par 4']])}${suite([[`${frac('x', 3)} = −5`], ['x = −15', 'on multiplie par 3']])}</div>` },
        { t: 'meth', titre: 'L’inconnue dans les deux membres', html:
          `<ol><li>Si besoin, <strong>développer</strong> et <strong>réduire</strong> chaque membre.</li><li><strong>Regrouper</strong> les termes en x dans un membre et les nombres dans l’autre.</li>
           <li><strong>Diviser</strong> par le nombre qui multiplie x.</li><li><strong>Vérifier</strong> dans l’équation de départ, puis conclure.</li></ol>` },
        { t: 'ex', titre: '2x + 5 = −x − 4', html:
          `${suite([['2x + 5 = −x − 4'], ['3x + 5 = −4', 'on ajoute x'], ['3x = −9', 'on retire 5'], ['x = −3', 'on divise par 3']])}
           <p>Vérification : 2 × (−3) + 5 = −1 et 3 − 4 = −1. La solution est <strong>−3</strong>.</p>` },
        { t: 'ex', titre: '4(x − 1) = 7x + 3', html:
          `${suite([['4x − 4 = 7x + 3', 'on développe'], ['−3x − 4 = 3', 'on retire 7x'], ['−3x = 7', 'on ajoute 4'], [`x = −${frac(7, 3)}`, 'on divise par −3']])}<p>On garde la <strong>valeur exacte</strong>.</p>` },
        { t: 'att', titre: 'Cherche l’erreur', html: '<p>Yanis écrit : 3x + 3 = −9, donc 3x = −6. Il a <strong>ajouté</strong> 3 à droite au lieu de le <strong>soustraire</strong> : 3x = −9 − 3 = −12, donc x = −4.</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Mettre un problème en équation', court: 'Problèmes',
      blocs: [
        { t: 'ex', titre: 'La sortie à la patinoire', html: '<p>Une classe paie 171 € pour une sortie : 96 € de bus et une entrée à 3 € par élève. Quel est le nombre d’élèves ?</p>' },
        { t: 'meth', titre: 'Les quatre étapes', html:
          `<ol><li><strong>Choisir</strong> l’inconnue et l’annoncer par une phrase.</li><li><strong>Traduire</strong> l’énoncé par une équation.</li><li><strong>Résoudre</strong> l’équation.</li>
           <li><strong>Vérifier</strong> que le résultat a un sens, puis conclure par une phrase.</li></ol>` },
        { t: 'ex', titre: 'Exemple rédigé', html:
          `<ol><li>Soit x le nombre d’élèves.</li><li>Le prix total est 96 + 3x, donc ${eq('96 + 3x = 171')}.</li><li>3x = 171 − 96 = 75, donc x = 75 ÷ 3 = 25.</li>
           <li>96 + 3 × 25 = 96 + 75 = 171 : c’est juste, et 25 est bien un nombre entier.</li></ol><p><strong>Il y a 25 élèves.</strong></p>` },
        { t: 'ex', titre: 'Choisir son abonnement', html:
          `<p>Formule A : 9 € la séance. Formule B : une carte à 35 €, puis 5,50 € la séance. Pour x séances, on paie 9x ou 35 + 5,5x.</p>
           <p>Même prix : ${eq('9x = 35 + 5,5x')}, donc 3,5x = 35 et <strong>x = 10</strong>. Au-delà de 10 séances, la formule B est plus intéressante.</p>` }
      ]
    }
  ];
})(window.MJ);
