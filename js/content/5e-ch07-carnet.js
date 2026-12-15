/* Carnet de cours du chapitre 7 de 5e « Utiliser les fractions ».
   Un onglet par grande partie du cours (I à IV), recopié du cours de David.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const { frac: F, disque } = MJ.U;
  const C = MJ.CONTENT['5e/ch07'];

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Une fraction, c’est un quotient', court: 'Quotient',
      blocs: [
        { t: 'def', titre: 'Fraction et vocabulaire (rappel de 6e)', html:
          `<p><em>a</em> et <em>b</em> désignent deux nombres entiers, avec <em>b</em> ≠ 0.
           La fraction ${F('<em>a</em>', '<em>b</em>')} est obtenue en partageant l’unité en <em>b</em> parts égales et en prenant <em>a</em> parts.</p>
           <p><strong>Numérateur</strong> (en haut) : le nombre de parts que l’on prend.<br>
           <strong>Dénominateur</strong> (en bas) : le nombre de parts égales dans l’unité.</p>` },
        { t: 'ex', titre: 'Exemple', html: `<div class="c-fig">${disque(8, 3)}<p>${F(3, 8)} de la pizza a été mangé.</p></div>` },
        { t: 'def', titre: 'Quotient', html:
          `<p>Le quotient de <em>a</em> par <em>b</em> (<em>b</em> ≠ 0) est le nombre qui, <strong>multiplié par <em>b</em></strong>, donne <em>a</em>.
           On le note ${F('<em>a</em>', '<em>b</em>')} ou <em>a</em> ÷ <em>b</em>.</p>
           <p class="c-big"><em>b</em> × ${F('<em>a</em>', '<em>b</em>')} = <em>a</em></p>
           <p>Quand <em>a</em> et <em>b</em> sont des entiers, ce quotient s’appelle une fraction.</p>` },
        { t: 'ex', titre: 'Multiplications à trou', html:
          `<p>4 × … = 20 : le nombre manquant est ${F(20, 4)} = 5.<br>
           4 × … = 3 : le nombre manquant est ${F(3, 4)} = 0,75.<br>
           3 × … = 7 : le nombre manquant est ${F(7, 3)}. Comme 7 ÷ 3 = 2,333… ne s’arrête jamais, on garde ${F(7, 3)} : c’est la valeur exacte.<br>
           7 × ${F(5, 7)} = 5 : aucun calcul, c’est la définition du quotient.</p>` },
        { t: 'ret', titre: 'Écritures décimales des fractions usuelles', html:
          `<div class="c-table">${[[1, 2, '0,5'], [1, 4, '0,25'], [3, 4, '0,75'], [3, 2, '1,5'], [5, 2, '2,5'], [1, 5, '0,2'], [1, 10, '0,1'], [4, 2, '2'], [100, 100, '1']]
            .map(([n, d, v]) => `<span>${F(n, d)}<b>${v}</b></span>`).join('')}</div>` },
        { t: 'meth', titre: 'Placer une fraction sur une droite graduée', html:
          `<p>1. On partage chaque unité en <em>b</em> parts égales (le dénominateur).<br>
           2. On compte <em>a</em> parts (le numérateur) à partir de 0.</p>
           <p>${F(7, 3)} : chaque unité est partagée en 3 et on compte 7 tiers. ${F(7, 3)} = ${F(6, 3)} + ${F(1, 3)} = 2 + ${F(1, 3)}.</p>` },
        { t: 'prop', titre: 'Décomposer une fraction plus grande que 1', html:
          `<p>Toute fraction s’écrit comme la somme d’un entier et d’une fraction plus petite que 1 : on fait la division euclidienne du numérateur par le dénominateur.</p>
           <p>17 = 3 × 5 + 2, donc ${F(17, 5)} = 3 + ${F(2, 5)}. ${F(17, 5)} est compris entre 3 et 4.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Des fractions égales', court: 'Fractions égales',
      blocs: [
        { t: 'prop', titre: 'Propriété fondamentale', html:
          `<p>Un quotient ne change pas si l’on <strong>multiplie</strong> ou si l’on <strong>divise</strong> son numérateur et son dénominateur par un même nombre non nul.</p>
           <p class="c-big">${F('<em>a</em>', '<em>b</em>')} = ${F('<em>a</em> × <em>k</em>', '<em>b</em> × <em>k</em>')} &nbsp; et &nbsp; ${F('<em>a</em>', '<em>b</em>')} = ${F('<em>a</em> ÷ <em>k</em>', '<em>b</em> ÷ <em>k</em>')}</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>${F(3, 4)} = ${F(6, 8)} = ${F(9, 12)} : on a coupé chaque part en 2, puis en 3.<br>
           ${F(2, 3)} = ${F('…', 15)} : de 3 à 15 on multiplie par 5, donc ${F(2, 3)} = ${F(10, 15)}.<br>
           ${F(28, 35)} = ${F(4, '…')} : de 28 à 4 on divise par 7, donc ${F(28, 35)} = ${F(4, 5)}.<br>
           ${F('2,5', 4)} = ${F(25, 40)} : on multiplie par 10 pour enlever la virgule.</p>` },
        { t: 'att', titre: 'On n’ajoute jamais !', html:
          `<p>On n’<strong>ajoute</strong> jamais le même nombre au numérateur et au dénominateur : ${F(1, 2)} ≠ ${F('1 + 1', '2 + 1')} = ${F(2, 3)}. La moitié n’est pas les deux tiers !</p>` },
        { t: 'meth', titre: 'Simplifier une fraction', html:
          `<p>On divise le numérateur et le dénominateur par un même nombre : on cherche une table de multiplication commune, ou on utilise les critères de divisibilité par 2, 3, 5, 9 et 10.</p>
           <p>${F(18, 24)} = ${F('6 × 3', '6 × 4')} = ${F(3, 4)} &nbsp;·&nbsp; ${F(40, 100)} = ${F(4, 10)} = ${F(2, 5)} &nbsp;·&nbsp; ${F(45, 60)} = ${F(9, 12)} = ${F(3, 4)}</p>` },
        { t: 'ret', titre: 'Un même nombre, plusieurs écritures', html:
          `<p class="c-big">1,2 = ${F(12, 10)} = ${F(6, 5)} = 1 + ${F(1, 5)} = ${F(120, 100)} = 120 %</p>
           <p class="c-big">0,75 = ${F(75, 100)} = ${F(3, 4)} = 75 %</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Comparer des fractions', court: 'Comparer',
      blocs: [
        { t: 'prop', titre: 'Comparer une fraction à 1', html:
          `<p>Numérateur <strong>plus petit</strong> que le dénominateur : la fraction est <strong>inférieure à 1</strong>.<br>
           Numérateur <strong>égal</strong> au dénominateur : la fraction est <strong>égale à 1</strong>.<br>
           Numérateur <strong>plus grand</strong> que le dénominateur : la fraction est <strong>supérieure à 1</strong>.</p>
           <p>${F(6, 7)} &lt; 1 &lt; ${F(8, 3)}, donc ${F(6, 7)} &lt; ${F(8, 3)} : le nombre 1 sert d’arbitre !</p>` },
        { t: 'prop', titre: 'Même dénominateur', html:
          `<p>La plus grande fraction est celle qui a le <strong>plus grand numérateur</strong>.</p><p>${F(2, 7)} &lt; ${F(5, 7)} car 2 &lt; 5 : 5 septièmes, c’est plus que 2 septièmes.</p>` },
        { t: 'prop', titre: 'Même numérateur', html:
          `<p>La plus grande fraction est celle qui a le <strong>plus petit dénominateur</strong>.</p><p>${F(8, 12)} &gt; ${F(8, 21)} car 12 &lt; 21 : une pizza coupée en 12 donne des parts plus grosses qu’une pizza coupée en 21.</p>` },
        { t: 'meth', titre: 'Dénominateurs différents', html:
          `<p>1. On écrit les deux fractions avec le même dénominateur.<br>2. On compare les numérateurs.</p>
           <p>${F(3, 4)} = ${F(9, 12)} et ${F(9, 12)} &gt; ${F(7, 12)}, donc ${F(3, 4)} &gt; ${F(7, 12)}.<br>
           ${F(2, 3)} = ${F(8, 12)} et ${F(3, 4)} = ${F(9, 12)}, donc ${F(2, 3)} &lt; ${F(3, 4)}.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Prendre une fraction d’une quantité', court: 'Fraction d’une quantité',
      blocs: [
        { t: 'prop', titre: 'Fraction d’une quantité', html:
          `<p>Prendre les ${F('<em>a</em>', '<em>b</em>')} d’une quantité <em>Q</em>, c’est <strong>multiplier</strong> cette quantité par ${F('<em>a</em>', '<em>b</em>')} :</p>
           <p class="c-big">${F('<em>a</em>', '<em>b</em>')} × <em>Q</em> = (<em>Q</em> ÷ <em>b</em>) × <em>a</em> = (<em>a</em> × <em>Q</em>) ÷ <em>b</em> = (<em>a</em> ÷ <em>b</em>) × <em>Q</em></p>
           <p>On choisit le calcul le plus simple selon les nombres.</p>` },
        { t: 'ex', titre: 'Trois façons de calculer', html:
          `<p>Les ${F(3, 4)} d’une heure : (60 ÷ 4) × 3 = 15 × 3 = 45 min.<br>
           Les ${F(2, 3)} de 5,4 kg : (5,4 ÷ 3) × 2 = 1,8 × 2 = 3,6 kg.<br>
           Les ${F(7, 10)} de 35 € : 0,7 × 35 = 24,5 €.<br>
           Les ${F(2, 7)} de 10 L : ${F('2 × 10', 7)} = ${F(20, 7)} L, la valeur exacte (environ 2,86 L).</p>` },
        { t: 'ex', titre: 'Un problème du quotidien', html:
          `<p>Une batterie de 4 500 mAh est chargée aux ${F(3, 5)} : (4 500 ÷ 5) × 3 = 2 700 mAh. Et ${F(3, 5)} = ${F(60, 100)} = 60 %.</p>` }
      ]
    }
  ];
})(window.MJ);
