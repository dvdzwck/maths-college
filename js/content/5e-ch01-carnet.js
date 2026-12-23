/* Carnet de cours du chapitre 1 de 5e « Utiliser les nombres décimaux ».
   Source : la leçon de David « [cours]Utiliser les nombres decimaux.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Écrire un nombre décimal, II. Comparer et ranger, III. Droite graduée, IV. Se repérer dans le plan.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch01'];
  const { frac } = MJ.U, { droite } = MJ.Dec, { plan, cpl } = MJ.Vet;
  const v = l => `<i class="m-var">${l}</i>`;   // lettre en italique (x ≠ ×)
  const note = t => `<em class="vet-note">(${t})</em>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Écrire un nombre décimal', court: 'Écrire',
      blocs: [
        { t: 'ex', titre: 'Le chronomètre', html:
          `<p>Au 100 m, le chronomètre affiche <strong>12,47</strong> s. Le nombre 12 compte les secondes entières ; les chiffres après la virgule comptent les morceaux de seconde : 4 dixièmes et 7 centièmes de seconde.</p>` },
        { t: 'def', html:
          `<p>Un <strong>nombre décimal</strong> peut s’écrire avec une virgule. Il est formé d’une <strong>partie entière</strong> (à gauche de la virgule) et d’une <strong>partie décimale</strong> (à droite de la virgule). Chaque chiffre a une valeur qui dépend de son <strong>rang</strong>.</p>
           <table class="vet-tab"><tr><th>centaines</th><th>dizaines</th><th>unités</th><th>,</th><th>dixièmes</th><th>centièmes</th><th>millièmes</th></tr><tr><td>3</td><td>0</td><td>5</td><td>,</td><td>2</td><td>0</td><td>8</td></tr></table>
           <p>305,208 : la partie entière est <strong>305</strong>, la partie décimale est <strong>0,208</strong>.</p>` },
        { t: 'ex', titre: 'Chiffre ou nombre ?', html:
          `<ul>
             <li>Dans 47,365, le <strong>chiffre</strong> des dixièmes est 3 ; le chiffre des millièmes est 5.</li>
             <li>Le <strong>nombre</strong> de dixièmes de 47,365 est 473 ${note('on lit tout ce qui est à gauche du chiffre des dixièmes, lui compris')}</li>
             <li>8 = 8,0 = 8,00 : un nombre entier est aussi un nombre décimal ${note('les zéros à la fin de la partie décimale sont inutiles')}</li>
           </ul>` },
        { t: 'prop', titre: 'Fractions décimales', html:
          `<p class="c-big">1 dixième = 0,1 = ${frac(1, 10)}</p><p class="c-big">1 centième = 0,01 = ${frac(1, 100)}</p><p class="c-big">1 millième = 0,001 = ${frac(1, '1 000')}</p>
           <p>Un nombre décimal peut s’écrire sous forme de <strong>fraction décimale</strong> (son dénominateur est 10, 100, 1 000…) et sous forme de <strong>décomposition</strong>.</p>` },
        { t: 'ex', html:
          `<p>6,47 = ${frac(647, 100)} = 6 + ${frac(4, 10)} + ${frac(7, 100)}</p><p>0,039 = ${frac(39, '1 000')}</p><p>${frac('2 305', 100)} = 23,05</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Comparer et ranger des nombres décimaux', court: 'Comparer',
      blocs: [
        { t: 'ex', titre: 'Le plein d’essence', html:
          `<p>Deux stations affichent le litre de gazole à 1,789 € et à 1,8 €. Laquelle est la moins chère ?</p>
           <p>Attention : « 789 plus grand que 8 » ne veut rien dire ici ! Écrivons 1,8 = 1,800 : <strong>1,789 &lt; 1,800</strong>. La première station est la moins chère.</p>` },
        { t: 'meth', titre: 'Comparer deux nombres décimaux', html:
          `<ol>
             <li>On compare les <strong>parties entières</strong> : le plus grand nombre est celui qui a la plus grande partie entière.</li>
             <li>Si les parties entières sont égales, on compare les chiffres des <strong>dixièmes</strong>, puis ceux des <strong>centièmes</strong>, puis des <strong>millièmes</strong>…</li>
           </ol>
           <p>&lt; se lit « est inférieur à » et &gt; se lit « est supérieur à ». ${note('La pointe est toujours du côté du plus petit nombre.')}</p>` },
        { t: 'ex', html:
          `<ul>
             <li>14,2 &gt; 9,87 ${note('car 14 &gt; 9')}</li>
             <li>6,407 &lt; 6,41 ${note('même partie entière, mêmes dixièmes, mais 0 &lt; 1 au rang des centièmes')}</li>
             <li>0,5 = 0,50 ${note('c’est le même nombre')}</li>
           </ul>` },
        { t: 'def', titre: 'Ranger, encadrer, intercaler', html:
          `<ul>
             <li>Ranger dans l’ordre <strong>croissant</strong>, c’est ranger du plus petit au plus grand ; dans l’ordre <strong>décroissant</strong>, du plus grand au plus petit.</li>
             <li><strong>Encadrer</strong> un nombre, c’est trouver un nombre plus petit et un nombre plus grand que lui : 7 &lt; 7,38 &lt; 8 (à l’unité) ; 7,3 &lt; 7,38 &lt; 7,4 (au dixième).</li>
             <li><strong>Intercaler</strong> un nombre entre deux autres, c’est en trouver un compris entre les deux.</li>
           </ul>` },
        { t: 'ret', titre: 'Il y a toujours de la place', html:
          `<p>Entre deux nombres décimaux différents, on peut toujours en intercaler un autre. Entre 2,4 et 2,5, on écrit 2,40 et 2,50, puis par exemple <strong>2,45</strong>. Il y a aussi 2,41, 2,401, 2,4001… Il y en a une infinité !</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Repérer sur une droite graduée', court: 'Droite graduée',
      blocs: [
        { t: 'ex', titre: 'Le thermomètre de la piscine', html:
          `<p>Un thermomètre est une droite graduée verticale : chaque position correspond à une température. Pour lire la température, il faut savoir ce que représente <strong>une</strong> graduation.</p>` },
        { t: 'def', html:
          `<p>Une <strong>droite graduée</strong> est une droite sur laquelle on a choisi une <strong>origine</strong> O (abscisse 0), une unité de longueur reportée régulièrement, et un sens.</p>
           <p>Chaque point est repéré par un nombre appelé son <strong>abscisse</strong>. On note A(2,5) : « le point A a pour abscisse 2,5 ».</p>` },
        { t: 'meth', titre: 'Lire une abscisse', html:
          `<ol>
             <li>On repère deux graduations dont on connaît l’abscisse et on calcule l’<strong>écart</strong> entre elles.</li>
             <li>On compte le nombre de petits intervalles entre elles et on <strong>divise</strong> : on obtient la valeur d’<strong>une</strong> graduation.</li>
           </ol>` },
        { t: 'ex', html:
          `${droite({ debut: 0, pas: 200, n: 12, labels: [0, 5, 10], largeur: 520, points: [{ i: 3, nom: 'A' }, { i: 7, nom: 'B' }, { i: 11.5, nom: 'C' }] })}
           <p>Entre 0 et 1, il y a 5 intervalles : une graduation vaut 1 ÷ 5 = <strong>0,2</strong>.</p>
           <p>A(0,6) ; B(1,4) ; C est au milieu entre 2,2 et 2,4, donc C(2,3).</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Se repérer dans le plan', court: 'Le plan',
      blocs: [
        { t: 'ex', titre: 'La bataille navale', html:
          `<p>Pour viser un bateau, on annonce une colonne puis une ligne, par exemple « C4 ». En mathématiques, on fait pareil avec deux nombres : c’est un <strong>repère</strong>.</p>` },
        { t: 'def', html:
          `<p>Un <strong>repère orthogonal</strong> du plan est formé de deux droites graduées perpendiculaires de même origine O :</p>
           <ul><li>l’axe horizontal est l’<strong>axe des abscisses</strong> ;</li><li>l’axe vertical est l’<strong>axe des ordonnées</strong>.</li></ul>
           ${plan({ xmax: 6, ymax: 4, axes: true, pointilles: { x: 4, y: 2 }, points: [{ x: 4, y: 2, nom: 'M', couleur: '#c2342b' }] })}
           <p>Tout point M du plan est repéré par un couple de nombres (${v('x')} ; ${v('y')}), ses <strong>coordonnées</strong>. Sur la figure : <strong>M${cpl(4, 2)}</strong>.</p>` },
        { t: 'ret', titre: 'Dans quel ordre ?', html: `<p class="c-big">toujours d’abord l’abscisse ${v('x')}, puis l’ordonnée ${v('y')}</p>` },
        { t: 'ex', html:
          `${plan({ xmax: 6, ymax: 4, points: [{ x: 1, y: 3, nom: 'A' }, { x: 3, y: 1, nom: 'B' }, { x: 4.5, y: 0, nom: 'C' }] })}
           <ul>
             <li>On lit : A${cpl(1, 3)}, B${cpl(3, 1)} et C${cpl(4.5, 0)}.</li>
             <li>A et B sont deux points différents : l’ordre des coordonnées compte !</li>
             <li>C est sur l’axe des abscisses : son ordonnée est 0.</li>
             <li>L’origine a pour coordonnées O${cpl(0, 0)}.</li>
           </ul>` }
      ]
    }
  ];
})(window.MJ);
