/* Carnet de cours du chapitre 1 de 6e « Les nombres entiers ».
   Source : la leçon de David « [cours]Les nombres entiers.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Chiffres et nombres, II. Lire et écrire les grands nombres, III. Décomposer, IV. Comparer et ranger.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch01'];
  const { ecr, tableau } = MJ.Ent;
  const note = t => `<em class="mu-note">(${t})</em>`, fl = t => `<p class="mu-note">→ ${t}</p>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Chiffres et nombres', court: 'Chiffres et nombres',
      blocs: [
        { t: 'ex', titre: 'Le code du cadenas', html:
          `<p>Le cadenas de Malik a trois molettes. Le code <strong>715</strong> ouvre le cadenas, mais pas le code <strong>157</strong>, alors qu’on utilise les mêmes chiffres.</p>
           ${fl('Dans un nombre, la valeur d’un chiffre dépend de sa place. Dans 715, le 7 vaut 7 centaines ; dans 157, il ne vaut que 7 unités.')}` },
        { t: 'def', html:
          `<p>Pour écrire les nombres, on utilise dix <strong>chiffres</strong> : 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Un <strong>nombre</strong> s’écrit avec un ou plusieurs chiffres.</p>
           <p>Notre numération est <strong>décimale</strong> (on fait des groupements par dix) et <strong>de position</strong> (la valeur d’un chiffre dépend de son rang).</p>
           <p>Pour lire un grand nombre, on regroupe les chiffres par <strong>classes</strong> de trois, à partir de la droite :</p>
           ${tableau(2503040718)}
           <p class="mu-legende">c : centaines &emsp; d : dizaines &emsp; u : unités</p>` },
        { t: 'ex', titre: 'Lire un nombre avec le tableau', html:
          `<p class="c-big">${ecr(2503040718)}</p>
           <p>se lit « deux milliards cinq-cent-trois millions quarante-mille-sept-cent-dix-huit ».</p>
           ${fl('On lit chaque classe comme un nombre à trois chiffres, puis on dit le nom de la classe. On laisse un petit espace entre les classes.')}` },
        { t: 'ex', titre: 'Le distributeur de billets', html:
          `<p>Une association veut retirer ${ecr(4372)} € en billets de 100 € uniquement. Le chiffre des centaines est 3, mais on peut obtenir bien plus que 3 billets !</p>
           ${fl(`Dans ${ecr(4372)}, il y a 43 centaines, car ${ecr(4372)} = 43 × 100 + 72 : on peut retirer 43 billets.`)}` },
        { t: 'prop', titre: 'Chiffre des… ou nombre de… ?', html:
          `<ul>
             <li>Le <strong>chiffre des</strong> centaines est <strong>un seul chiffre</strong> : celui du rang des centaines.</li>
             <li>Le <strong>nombre de</strong> centaines s’obtient en lisant <strong>tous les chiffres</strong> à partir de la gauche jusqu’au rang des centaines.</li>
           </ul>` },
        { t: 'ex', titre: `Exemples avec ${ecr(258614)}`, html:
          `<table class="mu-tab"><tr><th>chiffre des dizaines</th><th>nombre de dizaines</th></tr><tr><td>1</td><td>${ecr(25861)}</td></tr><tr><th>chiffre des milliers</th><th>nombre de milliers</th></tr><tr><td>8</td><td>258</td></tr></table>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Lire et écrire les grands nombres', court: 'Lire et écrire',
      blocs: [
        { t: 'ex', titre: 'Combien sommes-nous ?', html:
          `<p>La France compte environ ${ecr(68000000)} d’habitants et la Terre environ ${ecr(8000000000)}. Avec autant de zéros, il est facile de se tromper !</p>
           ${fl('On écrit plutôt : 68 millions d’habitants et 8 milliards d’habitants.')}` },
        { t: 'ret', titre: 'Million et milliard', html:
          `<p>1 millier = ${ecr(1000)}</p><p>1 million = ${ecr(1e6)} = ${ecr(1000)} milliers</p><p>1 milliard = ${ecr(1e9)} = ${ecr(1000)} millions</p>` },
        { t: 'prop', titre: 'Écrire un nombre en lettres (orthographe de 1990)', html:
          `<ul>
             <li>On relie les mots-nombres par des <strong>traits d’union</strong> : vingt-et-un, deux-cent-trois.</li>
             <li><strong>Mille</strong> est invariable : trois-mille.</li>
             <li><strong>Vingt</strong> et <strong>cent</strong> prennent un s quand ils sont multipliés et terminent le nombre : quatre-vingts, trois-cents ; mais quatre-vingt-deux, trois-cent-un.</li>
             <li><strong>Million</strong> et <strong>milliard</strong> sont des noms : ils prennent un s au pluriel (deux millions).</li>
           </ul>` },
        { t: 'ex', html:
          `<p>${ecr(80200)} : quatre-vingt-mille-deux-cents</p><p>${ecr(3000400000)} : trois milliards quatre-cent-mille</p>
           ${fl(`Dans ${ecr(80200)}, « vingt » ne prend pas de s, car il est suivi de « mille ».`)}` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Décomposer un nombre entier', court: 'Décomposer',
      blocs: [
        { t: 'ex', titre: 'Les boîtes d’allumettes', html:
          `<p>Une usine range les allumettes par paquets de 10, les paquets par boîtes de 10 et les boîtes par cartons de 10. Un carton contient donc 10 × 10 × 10 = ${ecr(1000)} allumettes.</p>
           ${fl('C’est le principe de notre numération : 10 unités d’un rang font 1 unité du rang suivant.')}` },
        { t: 'prop', titre: 'Unités de numération', html:
          `<p>1 dizaine = 10 unités</p><p>1 centaine = 10 dizaines = 100 unités</p><p>1 millier = 10 centaines = ${ecr(1000)} unités</p>` },
        { t: 'meth', titre: 'Décomposer de plusieurs façons', html:
          `<p>${ecr(3507)} = 3 × ${ecr(1000)} + 5 × 100 + 7 × 1</p><p>${ecr(3507)} = 3 milliers 5 centaines 7 unités</p><p>${ecr(3507)} = 35 centaines 7 unités</p>` },
        { t: 'ex', html:
          `<p>${ecr(60040)} = 6 × ${ecr(10000)} + 4 × 10</p>
           <p>4 milliers 12 centaines = ${ecr(4000)} + ${ecr(1200)} = ${ecr(5200)} ${note('12 centaines, c’est 1 millier et 2 centaines')}</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Comparer et ranger des nombres entiers', court: 'Comparer, ranger',
      blocs: [
        { t: 'ex', titre: 'Le plus haut sommet', html:
          `<p>Le mont Blanc mesure ${ecr(4806)} m, le Kilimandjaro ${ecr(5895)} m et l’Everest ${ecr(8849)} m. Le puy de Dôme ne mesure que ${ecr(1465)} m.</p>
           ${fl('Pour comparer, on regarde d’abord le chiffre des milliers : 8 &gt; 5 &gt; 4 &gt; 1.')}` },
        { t: 'meth', titre: 'Comparer deux nombres entiers', html:
          `<ol>
             <li>Le nombre qui a <strong>le plus de chiffres</strong> est le plus grand ${note('on ne compte pas les zéros placés devant')}.</li>
             <li>S’ils ont le même nombre de chiffres, on compare les chiffres <strong>un par un en partant de la gauche</strong>, jusqu’à trouver deux chiffres différents.</li>
           </ol>
           <p>&lt; se lit « est inférieur à » et &gt; se lit « est supérieur à ».</p>` },
        { t: 'ex', html:
          `<p>${ecr(99999)} &lt; ${ecr(100000)} ${note('5 chiffres contre 6')}</p><p>${ecr(47815)} &gt; ${ecr(47792)} ${note('4 = 4, 7 = 7, puis 8 &gt; 7')}</p>` },
        { t: 'def', titre: 'Ranger', html:
          `<p>Ranger dans l’ordre <strong>croissant</strong>, c’est écrire les nombres du plus petit au plus grand.</p>
           <p>Ranger dans l’ordre <strong>décroissant</strong>, c’est les écrire du plus grand au plus petit.</p>
           <p class="mu-note">Les sommets dans l’ordre croissant : ${[1465, 4806, 5895, 8849].map(ecr).join(' &lt; ')}</p>` }
      ]
    }
  ];
})(window.MJ);
