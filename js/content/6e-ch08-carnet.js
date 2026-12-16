/* Carnet de cours du chapitre 8 de 6e « Fractions décimales et nombres décimaux ».
   Source : la leçon de David « [cours]Fractions decimales et nombres decimaux.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Les fractions décimales, II. Les nombres décimaux, III. Repérer sur une droite graduée, IV. Comparer, ranger, encadrer.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch08'];
  const { frac } = MJ.U;
  const { droite, carre, tabNum } = MJ.Dec;
  const f = frac;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Les fractions décimales', court: 'Fractions décimales',
      blocs: [
        { t: 'ex', titre: 'Le grand carré', html:
          `<div class="dc-cote">${carre(10, 130)}
             <div><p>On partage un carré-unité en 10 bandes identiques : chaque bande est <strong>un dixième</strong> de l’unité.</p>
             <p>On partage chaque bande en 10 petits carrés : le carré contient 100 petits carrés, chacun est <strong>un centième</strong> de l’unité.</p>
             <p class="dc-q">→ 1 unité = 10 dixièmes = 100 centièmes, et 1 dixième = 10 centièmes.</p></div></div>` },
        { t: 'def', titre: 'Dixièmes, centièmes, millièmes', html:
          `<ul>
             <li>L’unité partagée en <strong>10</strong> parts égales : chaque part est <strong>un dixième</strong> : ${f(1, 10)}.</li>
             <li>L’unité partagée en <strong>100</strong> parts égales : chaque part est <strong>un centième</strong> : ${f(1, 100)}.</li>
             <li>L’unité partagée en <strong>1 000</strong> parts égales : chaque part est <strong>un millième</strong> : ${f(1, '1 000')}.</li>
           </ul>
           <p class="c-big">1 = ${f(10, 10)} = ${f(100, 100)} = ${f('1 000', '1 000')} &nbsp;&nbsp; ${f(1, 10)} = ${f(10, 100)} = ${f(100, '1 000')} &nbsp;&nbsp; ${f(1, 100)} = ${f(10, '1 000')}</p>` },
        { t: 'ex', titre: 'Dans la vie courante', html:
          `<p>1 centime, c’est ${f(1, 100)} d’euro : il faut 100 centimes pour faire 1 euro.</p>
           <p>1 mm, c’est ${f(1, 10)} de cm et ${f(1, '1 000')} de m. &nbsp; 1 g, c’est ${f(1, '1 000')} de kg.</p>` },
        { t: 'def', titre: 'Fraction décimale', html:
          `<p>Une <strong>fraction décimale</strong> est une fraction dont le dénominateur est <strong>10, 100, 1 000…</strong></p>
           <p>Exemples : ${f(7, 10)} &nbsp; ${f(235, 100)} &nbsp; ${f(48, '1 000')} &nbsp; ${f('3 056', 100)}. &nbsp; Contre-exemple : ${f(3, 4)} n’est pas écrite comme une fraction décimale.</p>
           <p class="dc-q">Léna colorie 2 carrés-unités entiers et 35 petits carrés : 200 + 35 = 235 centièmes, soit ${f(235, 100)} de l’unité.</p>` },
        { t: 'prop', titre: 'Décomposer une fraction décimale', html:
          `<p>Une fraction décimale peut s’écrire comme la somme d’un nombre entier et de fractions décimales inférieures à 1.</p>
           <p class="c-big">${f(235, 100)} = ${f(200, 100)} + ${f(35, 100)} = 2 + ${f(35, 100)} = 2 + ${f(3, 10)} + ${f(5, 100)}</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>${f(47, 10)} = 4 + ${f(7, 10)} &nbsp;&nbsp; ${f('1 253', '1 000')} = 1 + ${f(2, 10)} + ${f(5, 100)} + ${f(3, '1 000')} &nbsp;&nbsp; ${f(508, 100)} = 5 + ${f(8, 100)} (zéro dixième)</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les nombres décimaux', court: 'Nombres décimaux',
      blocs: [
        { t: 'ex', titre: 'Le ticket de caisse', html:
          `<p>Un livre coûte 12 euros et 45 centimes. On écrit <strong>12,45 €</strong> : c’est 12 + ${f(45, 100)} euros, soit ${f('1 245', 100)} euros.</p>
           <p class="dc-q">→ La virgule sépare les euros (les unités) des centimes (les centièmes).</p>` },
        { t: 'def', titre: 'Nombre décimal', html:
          `<p>Un <strong>nombre décimal</strong> est un nombre qui peut s’écrire avec une fraction décimale. Il a aussi une <strong>écriture décimale</strong>, avec une virgule :</p>
           <p class="c-big">${f('1 245', 100)} = 12 + ${f(4, 10)} + ${f(5, 100)} = <span class="dc-pe">12</span>,<span class="dc-pd">45</span></p>
           <p>La <span class="dc-pe">partie entière</span> est à gauche de la virgule, la <span class="dc-pd">partie décimale</span> à droite.<br>
           Tout nombre entier est aussi un nombre décimal : 7 = ${f(70, 10)} = 7,0.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>${f(37, 10)} = 3,7 &nbsp; ${f(37, 100)} = 0,37 &nbsp; ${f(37, '1 000')} = 0,037 &nbsp; ${f('5 006', 100)} = 50,06 &nbsp; 8,3 = ${f(83, 10)} &nbsp; 0,125 = ${f(125, '1 000')}</p>
           <p><strong>Astuce :</strong> le nombre de chiffres après la virgule est égal au nombre de zéros du dénominateur.</p>` },
        { t: 'prop', titre: 'Valeur de chaque chiffre', html:
          `${tabNum(3052718)}
           <p>Dans un nombre décimal, chaque chiffre a une valeur qui dépend de son <strong>rang</strong> (sa position). Chaque rang vaut 10 fois le rang situé juste à sa droite.</p>
           <p class="c-big">3 052,718 = 3 000 + 50 + 2 + ${f(7, 10)} + ${f(1, 100)} + ${f(8, '1 000')}</p>` },
        { t: 'att', titre: 'Chiffre ou nombre ?', html:
          `<p>Dans 3 052,718, le <strong>chiffre</strong> des dixièmes est 7, mais le <strong>nombre</strong> de dixièmes est 30 527.</p>` },
        { t: 'ex', titre: 'Lire un nombre décimal', html:
          `<p>Dans 45,96 : le chiffre des dixièmes est 9 ; le chiffre des centièmes est 6 ; le chiffre des dizaines est 4.</p>
           <p>On lit 45,96 : « quarante-cinq unités et quatre-vingt-seize centièmes » (ou « quarante-cinq virgule quatre-vingt-seize »).</p>
           <p>Les zéros <strong>à la fin</strong> de la partie décimale sont inutiles : 2,50 = 2,5. Mais 2,05 ≠ 2,5 !</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Repérer un nombre décimal sur une droite graduée', court: 'Droite graduée',
      blocs: [
        { t: 'ex', titre: 'La course de lenteur', html:
          `<p>Sur cette piste graduée en mètres, l’unité est partagée en 10 : chaque petit intervalle vaut 0,1 m.</p>
           ${droite({ debut: 0, pas: 100, n: 20, labels: [0, 10, 20], points: [{ i: 4, nom: 'A' }, { i: 13, nom: 'B' }] })}
           <p class="dc-q">→ L’escargot A est à 0,4 m du départ ; l’escargot B est à 1,3 m.</p>` },
        { t: 'meth', titre: 'Lire une abscisse', html:
          `<p>Sur une droite graduée, chaque point est repéré par un nombre : son <strong>abscisse</strong>.</p>
           <ol>
             <li>Je repère deux nombres écrits sur la droite et je compte les petits intervalles entre eux.</li>
             <li>J’en déduis la valeur d’un petit intervalle (par exemple 1 ÷ 10 = 0,1).</li>
             <li>Je compte les intervalles depuis un nombre connu.</li>
           </ol>` },
        { t: 'ex', titre: 'Zoomer pour gagner en précision', html:
          `<p>Entre 2,3 et 2,4, on partage encore en 10 : chaque petit intervalle vaut 0,01.</p>
           ${droite({ debut: 2300, pas: 10, n: 10, points: [{ i: 6, nom: 'C' }] })}
           <p class="dc-q">→ L’abscisse du point C est 2,36.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Comparer, ranger, encadrer', court: 'Comparer, ranger',
      blocs: [
        { t: 'ex', titre: 'Le saut en longueur', html:
          `<p>Lina a sauté 3,9 m et Tom 3,15 m. Tom dit : « J’ai gagné car 15 &gt; 9 ».</p>
           <p class="dc-q">→ Faux ! 3,9 = 3,90 : Lina a sauté 90 centièmes au-delà de 3 m, Tom seulement 15 centièmes. Lina a gagné.</p>` },
        { t: 'meth', titre: 'Comparer deux nombres décimaux', html:
          `<ol>
             <li>Je compare les <strong>parties entières</strong> ; le plus grand nombre est celui qui a la plus grande partie entière.</li>
             <li>Si elles sont égales, je compare les chiffres des <strong>dixièmes</strong>, puis des <strong>centièmes</strong>, puis des <strong>millièmes</strong>…</li>
           </ol>
           <p>On peut ajouter des zéros à la fin de la partie décimale pour avoir autant de chiffres après la virgule.</p>
           <p>12,3 &gt; 9,87 car 12 &gt; 9. &nbsp; 5,46 &lt; 5,6 car 5,46 &lt; 5,60. &nbsp; 0,703 &gt; 0,7 car 0,703 &gt; 0,700.</p>` },
        { t: 'def', titre: 'Ranger', html:
          `<p>Ranger dans l’<strong>ordre croissant</strong>, c’est écrire du plus petit au plus grand (avec &lt;).<br>
           Ranger dans l’<strong>ordre décroissant</strong>, c’est écrire du plus grand au plus petit (avec &gt;).</p>
           <p class="dc-q">50 m nage libre : Inès 32,4 s ; Sami 31,85 s ; Jade 32,09 s. 31,85 &lt; 32,09 &lt; 32,4 : Sami est premier, Jade deuxième, Inès troisième.</p>` },
        { t: 'def', titre: 'Encadrer et intercaler', html:
          `<p><strong>Encadrer</strong> un nombre, c’est trouver un nombre plus petit et un nombre plus grand que lui.</p>
           <ul>
             <li>à l’<strong>unité</strong> : 4 &lt; 4,38 &lt; 5 ;</li>
             <li>au <strong>dixième</strong> : 4,3 &lt; 4,38 &lt; 4,4 ;</li>
             <li>au <strong>centième</strong> : 4,38 &lt; 4,385 &lt; 4,39.</li>
           </ul>
           <p><strong>Intercaler</strong> un nombre entre deux nombres, c’est trouver un nombre compris entre eux. Entre deux nombres décimaux différents, on peut toujours intercaler un autre nombre décimal : 5,2 &lt; 5,25 &lt; 5,3.</p>` },
        { t: 'ex', titre: 'Intercaler grâce au zoom', html:
          `${droite({ debut: 5200, pas: 10, n: 10, labels: [0, 5, 10] })}
           <p>Entre 5,2 et 5,3 on trouve 5,21 ; 5,22 ; … ; 5,29, et même 5,215 entre 5,21 et 5,22.</p>
           <p class="dc-q">Hugo mesure 1,47 m : entre 1 m et 2 m (à l’unité), entre 1,4 m et 1,5 m (au dixième).</p>` }
      ]
    }
  ];
})(window.MJ);
