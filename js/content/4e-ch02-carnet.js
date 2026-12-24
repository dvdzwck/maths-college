/* Carnet de cours du chapitre 2 de 4e « Arithmétique et nombres premiers ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Multiples et diviseurs, II. Nombres premiers, III. Décomposer en produit de facteurs premiers, IV. Utiliser les décompositions. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch02'];
  const { frac } = MJ.U;
  const { tablette, arbre, colonne, crible } = MJ.Bonb;
  const duo = (dessin, texte) => `<div class="bb-duo">${dessin}<div>${texte}</div></div>`;
  const b = n => `<s>${n}</s>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Multiples et diviseurs', court: 'Diviseurs',
      blocs: [
        { t: 'ex', titre: 'Ranger des chaises', html: `<p>On veut disposer 24 chaises en rangées complètes de même longueur.</p><p>• 4 rangées de 6 : c’est possible, car 24 = 4 × 6.</p><p>• 5 rangées : c’est impossible, car 24 = 5 × 4 + 4. Il reste 4 chaises.</p>` },
        { t: 'def', titre: 'Multiple, diviseur', html:
          `<p>Quand la division euclidienne de 24 par 4 a pour <strong>reste 0</strong>, c’est-à-dire quand 24 = 4 × 6, on dit que :</p>
           <p>• 24 est un <strong>multiple</strong> de 4 ; 24 est <strong>divisible</strong> par 4 ;</p><p>• 4 est un <strong>diviseur</strong> de 24.</p>` },
        { t: 'meth', titre: 'Trouver tous les diviseurs de 60', html:
          `<p>On cherche tous les produits égaux à 60 :</p><p class="c-big">1 × 60 ; 2 × 30 ; 3 × 20 ; 4 × 15 ; 5 × 12 ; 6 × 10</p>
           <p>On s’arrête quand les facteurs se rejoignent : 7, 8 et 9 ne divisent pas 60, et on a déjà 10.</p>
           <p>Les diviseurs de 60 sont : 1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 10 ; 12 ; 15 ; 20 ; 30 ; 60.</p>` },
        { t: 'prop', titre: 'Critères de divisibilité', html:
          `<p>Un nombre entier est divisible :</p>
           <p>• par <strong>2</strong> si son chiffre des unités est 0, 2, 4, 6 ou 8 ;</p><p>• par <strong>5</strong> si son chiffre des unités est 0 ou 5 ;</p><p>• par <strong>10</strong> si son chiffre des unités est 0 ;</p>
           <p>• par <strong>3</strong> si la somme de ses chiffres est divisible par 3 ;</p><p>• par <strong>9</strong> si la somme de ses chiffres est divisible par 9.</p>` },
        { t: 'ex', titre: 'Partager 4 071 € entre trois associés', html: `<p>4 + 0 + 7 + 1 = 12, et 12 est un multiple de 3. Le partage tombe juste : chacun reçoit 1 357 €.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Nombres premiers', court: 'Premiers',
      blocs: [
        { t: 'ex', titre: 'Les tablettes de chocolat', html:
          `<p>Avec 12 carrés, on peut former plusieurs tablettes : 1 × 12, 2 × 6 ou 3 × 4. Avec 7 carrés, on ne peut former qu’une seule barre : 1 × 7.</p>
           <div class="bb-tabs"><figure>${tablette(3, 4)}<figcaption>3 × 4</figcaption></figure><figure>${tablette(2, 6)}<figcaption>2 × 6</figcaption></figure><figure>${tablette(1, 7)}<figcaption>1 × 7 : la seule possibilité</figcaption></figure></div>` },
        { t: 'def', titre: 'Nombre premier', html: `<p>Un <strong>nombre premier</strong> est un nombre entier positif qui possède <strong>exactement deux diviseurs</strong> : 1 et lui-même.</p>` },
        { t: 'ex', titre: '', html:
          `<p>• 13 est premier : ses seuls diviseurs sont 1 et 13.</p><p>• 51 n’est pas premier : 5 + 1 = 6, donc 3 divise 51 (51 = 3 × 17).</p>` },
        { t: 'att', titre: '', html: `<p>• <strong>1 n’est pas premier</strong> : il n’a qu’un seul diviseur.</p><p>• <strong>2 est le seul nombre premier pair.</strong></p>` },
        { t: 'meth', titre: 'Le crible d’Ératosthène', html:
          `<p>On barre 1. On entoure 2 et on barre ses autres multiples, puis on recommence avec 3, 5 et 7. Les nombres qui restent sont premiers.</p>${crible()}` },
        { t: 'ret', titre: 'Les 25 nombres premiers inférieurs à 100', html: `<p>2 ; 3 ; 5 ; 7 ; 11 ; 13 ; 17 ; 19 ; 23 ; 29 ; 31 ; 37 ; 41 ; 43 ; 47 ; 53 ; 59 ; 61 ; 67 ; 71 ; 73 ; 79 ; 83 ; 89 ; 97.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Décomposer en produit de facteurs premiers', court: 'Décomposer',
      blocs: [
        { t: 'ex', titre: 'Les briques des nombres', html:
          `<p>Cassons 60 de deux façons différentes :</p><div class="bb-tabs">${arbre([60, [6, 2, 3], [10, 2, 5]])}${arbre([60, [4, 2, 2], [15, 3, 5]])}</div>
           <p>On obtient les mêmes briques : 60 = 2 × 2 × 3 × 5.</p>` },
        { t: 'prop', titre: 'Décomposition en produit de facteurs premiers', html:
          `<p>Tout nombre entier supérieur ou égal à 2 se décompose en un <strong>produit de facteurs premiers</strong>.</p><p>Cette décomposition est <strong>unique</strong>, à l’ordre des facteurs près.</p>` },
        { t: 'meth', titre: 'Décomposer 780 par divisions successives', html: duo(colonne(780),
          `<p>On essaie les nombres premiers dans l’ordre : 2, puis 3, puis 5… On divise tant que c’est possible, jusqu’à obtenir 1.</p>
           <p><strong>780 = 2 × 2 × 3 × 5 × 13 = 2² × 3 × 5 × 13</strong></p><p>On vérifie : 4 × 3 = 12, 12 × 5 = 60, 60 × 13 = 780.</p>`) },
        { t: 'ex', titre: 'Lire une décomposition', html:
          `<p>A = 2³ × 3 × 7. Sans calculer A :</p><p>• 14 = 2 × 7 : ces facteurs sont dans A, donc A est divisible par 14.</p><p>• 9 = 3 × 3 : il n’y a qu’un seul facteur 3 dans A, donc A n’est pas divisible par 9.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Utiliser les décompositions', court: 'Utiliser',
      blocs: [
        { t: 'ex', titre: 'Un score au basket', html:
          `<p>Une joueuse a réussi 84 lancers sur 140.</p><p class="c-big">${frac(84, 140)} = ${frac(`${b(2)} × ${b(2)} × 3 × ${b(7)}`, `${b(2)} × ${b(2)} × 5 × ${b(7)}`)} = ${frac(3, 5)}</p><p>Elle réussit 3 lancers sur 5.</p>` },
        { t: 'meth', titre: 'Rendre une fraction irréductible', html:
          `<p>Une fraction est <strong>irréductible</strong> si son numérateur et son dénominateur n’ont que 1 comme diviseur commun.</p>
           <p>Pour l’obtenir, on décompose le numérateur et le dénominateur en produits de facteurs premiers, puis on simplifie par tous les facteurs communs.</p>` },
        { t: 'ex', titre: 'Le fleuriste', html:
          `<p>Un fleuriste a 434 roses et 620 tulipes. Il veut faire des bouquets tous identiques en utilisant toutes les fleurs.</p>
           <p>434 = <strong>2</strong> × 7 × <strong>31</strong> et 620 = <strong>2</strong> × 2 × 5 × <strong>31</strong>.</p>
           <p>Les facteurs communs sont 2 et 31. Il peut faire au maximum 2 × 31 = <strong>62 bouquets</strong>, avec 7 roses et 10 tulipes chacun.</p>` },
        { t: 'meth', titre: 'Chercher les diviseurs communs', html:
          `<p>1. Décomposer les deux nombres en produits de facteurs premiers.</p><p>2. Repérer les facteurs communs : leur produit est le <strong>plus grand diviseur commun</strong>.</p><p>3. Conclure en revenant à la situation.</p>` }
      ]
    }
  ];
})(window.MJ);
