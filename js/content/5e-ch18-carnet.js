/* Carnet de cours du chapitre 18 de 5e « S'initier aux probabilités ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Le vocabulaire du hasard, II. L'échelle des probabilités, III. Calculer une probabilité, IV. Fréquence et probabilité. */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch18'];
  const { frac } = MJ.U;
  const { roue, echelle, courbe, nid } = MJ.Oeufs;
  const duo = (dessin, texte) => `<div class="ov-duo">${dessin}<div>${texte}</div></div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Le vocabulaire du hasard', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'Le lancer de dé', html: `<p>Avant de lancer un dé à 6 faces, on sait quels résultats sont possibles (1, 2, 3, 4, 5 ou 6), mais on ne peut pas prévoir lequel on va obtenir.</p>` },
        { t: 'def', titre: 'Expérience aléatoire et issues', html:
          `<p>• Une <strong>expérience aléatoire</strong> est une expérience dont on connaît tous les résultats possibles, mais dont on ne peut pas prévoir le résultat.</p>
           <p>• Les résultats possibles s’appellent les <strong>issues</strong>.</p>` },
        { t: 'ex', titre: '', html:
          `<p>• Lancer une pièce : 2 issues, « pile » et « face ».</p><p>• Tirer une carte dans un jeu de 32 cartes : 32 issues.</p><p>• Choisir un élève au hasard dans une classe de 27 élèves : 27 issues.</p>
           <p>• Mesurer la longueur d’une table n’est <strong>pas</strong> une expérience aléatoire : le résultat est prévisible.</p>` },
        { t: 'def', titre: 'Événements', html:
          `<p>• Un <strong>événement</strong> est une condition qui peut être réalisée ou non par les issues de l’expérience.</p>
           <p>• Les issues qui réalisent l’événement sont les issues <strong>favorables</strong>.</p>
           <p>• Un événement <strong>certain</strong> est réalisé par toutes les issues ; un événement <strong>impossible</strong> n’est réalisé par aucune.</p>` },
        { t: 'ex', titre: 'On lance un dé à 6 faces', html:
          `<p>• « Obtenir un nombre pair » est réalisé par 2, 4 et 6 : 3 issues favorables.</p><p>• « Obtenir un nombre inférieur à 10 » est un événement <strong>certain</strong>.</p><p>• « Obtenir 7 » est un événement <strong>impossible</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'L’échelle des probabilités', court: 'L’échelle',
      blocs: [
        { t: 'ex', titre: 'La météo', html: `<p>La présentatrice annonce : « il y a 80 % de chances qu’il pleuve demain ». La pluie est donc très probable, mais pas certaine.</p>` },
        { t: 'def', titre: 'La probabilité', html:
          `<p>La <strong>probabilité</strong> d’un événement est un nombre qui mesure ses chances de se réaliser.</p>
           <p>• Une probabilité est toujours comprise entre 0 et 1.</p>
           <p>• La probabilité d’un événement impossible est 0 ; celle d’un événement certain est 1.</p>
           <p>• Une probabilité peut s’écrire sous forme de fraction, de nombre décimal ou de pourcentage : ${frac(1, 2)} = 0,5 = 50 %.</p>` },
        { t: 'ex', titre: 'De l’impossible au certain', html: echelle({ points: [[.05, 'neige en août à Nice'], [.5, '« pile »'], [.8, 'pluie demain (0,8)']] }) }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Calculer une probabilité', court: 'Calculer',
      blocs: [
        { t: 'ex', titre: 'La roue de la fête foraine', html: duo(roue(['r', 'r', 'r', 'b', 'b', 'b', 'b', 'j']),
          `<p>Une roue est partagée en 8 secteurs identiques : 3 rouges, 4 bleus et 1 jaune. La flèche a autant de chances de s’arrêter sur chaque secteur.</p>`) },
        { t: 'prop', titre: 'Équiprobabilité', html:
          `<p>Quand toutes les issues ont la <strong>même probabilité</strong> (elles sont <strong>équiprobables</strong>), la probabilité d’un événement A est :</p>
           <p class="c-big">P(A) = ${frac('nombre d’issues favorables à A', 'nombre total d’issues')}</p>` },
        { t: 'ex', titre: '', html:
          `<p>Avec la roue : P(rouge) = ${frac(3, 8)} ; P(bleu) = ${frac(4, 8)} = ${frac(1, 2)} ; P(jaune) = ${frac(1, 8)}.</p>
           <p>Avec un dé à 6 faces : P(nombre pair) = ${frac(3, 6)} = ${frac(1, 2)} ; P(multiple de 3) = ${frac(2, 6)} = ${frac(1, 3)}.</p>
           <p>On remarque que ${frac(3, 8)} + ${frac(4, 8)} + ${frac(1, 8)} = 1 : la somme des probabilités de toutes les issues vaut 1.</p>` },
        { t: 'prop', titre: 'Événement contraire', html: `<p>L’événement <strong>contraire</strong> de A (noté « non A ») est réalisé quand A ne l’est pas.</p><p class="c-big">P(non A) = 1 − P(A)</p>` },
        { t: 'ex', titre: '', html: `<p>P(rouge) = ${frac(3, 8)}, donc P(pas rouge) = 1 − ${frac(3, 8)} = ${frac(5, 8)}.</p>` },
        { t: 'ex', titre: 'Dans un nid', html: duo(nid({ v: 5, b: 3, r: 2 }), `<p>On prend un œuf au hasard parmi 10 : P(vert) = ${frac(5, 10)} = 0,5 ; P(bleu) = ${frac(3, 10)} = 0,3 ; P(rouge) = ${frac(2, 10)} = 0,2.</p><p>P(pas bleu) = 1 − 0,3 = 0,7.</p>`) }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Fréquence et probabilité', court: 'Fréquence',
      blocs: [
        { t: 'ex', titre: 'La pièce lancée 1 000 fois', html: `<p>Lina lance une pièce 10 fois : elle obtient 7 fois « pile ». La classe entière lance la pièce 1 000 fois : on obtient 508 fois « pile ».</p>` },
        { t: 'def', titre: 'Fréquence d’une issue', html: `<p class="c-big">fréquence = ${frac('nombre de fois où l’issue est obtenue', 'nombre total d’expériences')}</p>` },
        { t: 'prop', titre: '', html: `<p>Quand on répète <strong>un grand nombre de fois</strong> une expérience aléatoire, la fréquence d’une issue se rapproche de sa probabilité.</p>` },
        { t: 'ex', titre: 'Fréquence de « pile »', html: duo(courbe([[10, .7], [20, .4], [50, .58], [70, .45], [100, .53], [200, .48], [500, .514], [700, .495], [1000, .508]], { droites: [[.5, '0,5', '#1f7d4c']], max: 1500, quoi: 'de lancers' }),
          `<p>• Sur 10 lancers : ${frac(7, 10)} = 0,7.</p><p>• Sur 1 000 lancers : ${frac(508, '1 000')} = 0,508, très proche de la probabilité 0,5.</p>`) },
        { t: 'att', titre: '', html: `<p>Sur quelques lancers seulement, la fréquence peut être très différente de la probabilité : c’est le hasard, et cela ne prouve pas que la pièce est truquée.</p>` }
      ]
    }
  ];
})(window.MJ);
