/* Carnet de cours du chapitre 15 de 6e « Nombres en écriture fractionnaire ».
   Source : la leçon de David « [cours]Nombres en ecriture fractionnaire » (Drive, Mes cours de collège, 6e).
   Le carnet suit son plan, ses situations et ses exemples : I. Fractions et partage, II. La fraction, un quotient, III. Demi-droite graduée,
   IV. Égalités, V. Comparer, VI. Calculer, VII. Fraction d'une quantité. */
(function (MJ) {
  const F = MJ.U.frac, P = MJ.Pota, C = MJ.CONTENT['6e/ch15'];
  const v = l => `<span class="pg-var">${l}</span>`;
  const a = v('a'), b = v('b'), c = v('c'), k = v('k'), n = v('n');
  const fig = (svg, w = 300) => `<div class="pg-fig" style="max-width:${w}px">${svg}</div>`;
  const q = t => `<p class="pg-q">→ ${t}</p>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Fractions et partage', court: 'Partage',
      blocs: [
        { t: 'ex', titre: 'La tablette de chocolat', html: `<p>Une tablette a 8 carreaux identiques. Maël en mange 3.</p>${fig(P.planche(8, 3, { coul: '#ffd84d', nu: true, nom: 'Une tablette' }))}${q(`Il a mangé ${F(3, 8)} de la tablette : elle est partagée en 8 parts égales et on en prend 3.`)}` },
        { t: 'def', titre: 'Vocabulaire', html: `<p>Dans la fraction ${F(3, 8)} (lire « trois huitièmes »), 3 est le <strong>numérateur</strong> et 8 est le <strong>dénominateur</strong>.</p><ul><li>Le dénominateur indique en combien de parts égales on partage l’unité.</li><li>Le numérateur indique combien de parts on prend.</li></ul>` },
        { t: 'ex', titre: 'Une fraction plus grande que 1', html: `<p>${F(7, 4)}, c’est 7 quarts. Or 4 quarts font une unité.</p>${fig(P.planche(4, 7), 420)}<p class="c-big">${F(7, 4)} = ${F(4, 4)} + ${F(3, 4)} = 1 + ${F(3, 4)}</p>${q(`Donc 1 &lt; ${F(7, 4)} &lt; 2.`)}` },
        { t: 'prop', titre: 'Fractions supérieures à 1', html: '<p>Une fraction dont le numérateur est <strong>plus grand</strong> que le dénominateur est <strong>supérieure à 1</strong>. On peut l’écrire comme la somme d’un entier et d’une fraction inférieure à 1, et l’encadrer entre deux entiers consécutifs.</p>' },
        { t: 'ex', titre: 'Encadrer', html: `<p>Dans 17, il y a 3 fois 5 et il reste 2.</p><p class="c-big">${F(17, 5)} = 3 + ${F(2, 5)} &nbsp; et &nbsp; 3 &lt; ${F(17, 5)} &lt; 4</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La fraction, un quotient', court: 'Quotient',
      blocs: [
        { t: 'ex', titre: 'Le partage des pizzas', html: `<p>3 pizzas partagées entre 4 amis : chacun reçoit 3 ÷ 4 = 0,75 pizza, c’est-à-dire ${F(3, 4)} de pizza.</p>${q(`${F(3, 4)}, ce sont trois quarts d’une unité, mais aussi le quart de 3.`)}` },
        { t: 'def', titre: 'Quotient', html: `<p>${a} et ${b} sont deux nombres entiers, ${b} non nul. Le <strong>quotient</strong> de ${a} par ${b} est le nombre qui, multiplié par ${b}, donne ${a}. On le note ${F(a, b)} (ou ${a} ÷ ${b}).</p><p class="c-big">${b} × ${F(a, b)} = ${a}</p>` },
        { t: 'ex', titre: 'Exemples', html: `<ul><li>5 × ${F(12, 5)} = 12.</li><li>7 × … = 3 : le nombre manquant est ${F(3, 7)}.</li></ul>` },
        { t: 'ex', titre: 'Entier, décimal ou ni l’un ni l’autre ?', html: `<ul><li>${F(12, 4)} = 3 : un entier.</li><li>${F(3, 4)} = 0,75 : un décimal.</li><li>${F(1, 3)} = 0,333… : ni entier, ni décimal. On ne peut pas l’écrire exactement avec une virgule.</li></ul>` },
        { t: 'ret', titre: 'À connaître par cœur', html: `<div class="pg-coeur">${[[1, 2, '0,5'], [1, 4, '0,25'], [3, 4, '0,75'], [3, 2, '1,5'], [4, 2, '2'], [5, 2, '2,5'], [1, 10, '0,1'], [1, 100, '0,01']].map(([x, y, z]) => `<span>${F(x, y)} = ${z}</span>`).join('')}</div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Fractions sur une demi-droite graduée', court: 'Droite',
      blocs: [
        { t: 'ex', titre: 'La course de relais', html: `<p>Une piste de 1 km est partagée en 4 relais de même longueur. Où se trouve la fin du 3<sup>e</sup> relais ?</p>${q(`À ${F(3, 4)} km du départ. On peut repérer ce point sur une demi-droite graduée.`)}` },
        { t: 'meth', titre: 'Placer une fraction', html: `<p>Pour placer ${F(a, b)} sur une demi-droite graduée :</p><ul><li>on partage chaque unité en ${b} parts égales ;</li><li>on compte ${a} parts à partir de 0.</li></ul>` },
        { t: 'ex', titre: 'Placer des quarts', html: `<p>A(${F(3, 4)}), B(${F(7, 4)}) et C(${F(10, 4)}) :</p>${fig(P.cordeau(4, 3, { points: [[3, 'A'], [7, 'B'], [10, 'C']] }), 640)}<p>L’unité est partagée en 4 : chaque petite graduation vaut ${F(1, 4)}.</p>${q(`Remarque : ${F(10, 4)} = 2 + ${F(2, 4)} = 2,5.`)}` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Égalités de fractions', court: 'Égalités',
      blocs: [
        { t: 'ex', titre: 'La même part de gâteau', html: `<p>Emma mange ${F(1, 2)} du gâteau, Nathan ${F(2, 4)} d’un gâteau identique, et Lou ${F(4, 8)}.</p><div class="pg-trio">${P.tartes(2, 1)}${P.tartes(4, 2)}${P.tartes(8, 4)}</div>${q('Ils ont mangé exactement la même quantité !')}` },
        { t: 'prop', titre: 'Fractions égales', html: `<p>Une fraction ne change pas quand on <strong>multiplie</strong> (ou qu’on <strong>divise</strong>) son numérateur et son dénominateur par un même nombre non nul.</p><p class="c-big">${F(a, b)} = ${F(`${a} × ${k}`, `${b} × ${k}`)}</p>` },
        { t: 'def', titre: 'Simplifier', html: '<p><strong>Simplifier</strong> une fraction, c’est l’écrire avec des nombres plus petits, en divisant le numérateur et le dénominateur par un même nombre.</p>' },
        { t: 'ex', titre: 'Exemples', html: `<p class="c-big">${F(3, 5)} = ${F('3 × 4', '5 × 4')} = ${F(12, 20)}</p><p class="c-big">${F(18, 24)} = ${F('18 ÷ 6', '24 ÷ 6')} = ${F(3, 4)}</p><p class="c-big">${F(7, 25)} = ${F(28, 100)} = 0,28</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Comparer des fractions', court: 'Comparer',
      blocs: [
        { t: 'ex', titre: 'Qui a le plus lu ?', html: `<p>Malik a lu ${F(5, 8)} de son livre, et Chloé ${F(3, 4)} du même livre.</p><div class="pg-pile">${P.planche(8, 5, { nu: true, nom: 'Le livre de Malik' })}${P.planche(8, 6, { coul: '#f2b632', nu: true, nom: 'Le livre de Chloé' })}</div>${q(`${F(3, 4)} = ${F(6, 8)}, et 6 huitièmes, c’est plus que 5 huitièmes : c’est Chloé qui a lu le plus.`)}` },
        { t: 'prop', titre: 'Trois règles', html: '<ul><li>Si deux fractions ont le <strong>même dénominateur</strong>, la plus grande est celle qui a le plus grand numérateur.</li><li>Sinon, on les écrit d’abord avec le même dénominateur, grâce aux égalités de fractions.</li><li>Une fraction est inférieure à 1 si son numérateur est plus petit que son dénominateur, et supérieure à 1 s’il est plus grand.</li></ul>' },
        { t: 'ex', titre: 'Exemples', html: `<ul><li>${F(7, 9)} &lt; ${F(8, 9)}</li><li>${F(2, 3)} = ${F(8, 12)} et ${F(8, 12)} &gt; ${F(7, 12)}, donc ${F(2, 3)} &gt; ${F(7, 12)}</li><li>${F(9, 10)} &lt; 1 &lt; ${F(11, 10)}</li></ul>` }
      ]
    },
    {
      id: 'p6', num: 'VI', titre: 'Calculer avec des fractions', court: 'Calculer',
      blocs: [
        { t: 'ex', titre: 'La pâte à crêpes', html: `<p>On verse ${F(1, 4)} L de lait, puis encore ${F(2, 4)} L. Au total : 1 quart + 2 quarts = 3 quarts.</p>${q(`Il y a ${F(3, 4)} L de lait.`)}` },
        { t: 'prop', titre: 'Additionner et soustraire', html: `<p>Si les fractions ont le <strong>même dénominateur</strong>, on additionne (ou on soustrait) les numérateurs et on garde le dénominateur.</p><p class="c-big">${F(a, c)} + ${F(b, c)} = ${F(`${a} + ${b}`, c)} &nbsp;&nbsp; ${F(a, c)} − ${F(b, c)} = ${F(`${a} − ${b}`, c)}</p><p>Si les dénominateurs sont différents, on se ramène d’abord au même dénominateur.</p>` },
        { t: 'ex', titre: 'Exemples', html: `<ul class="pg-aere"><li>${F(2, 7)} + ${F(3, 7)} = ${F(5, 7)}</li><li>${F(9, 5)} − ${F(4, 5)} = ${F(5, 5)} = 1</li><li>${F(1, 2)} + ${F(1, 4)} = ${F(2, 4)} + ${F(1, 4)} = ${F(3, 4)}</li><li>1 − ${F(3, 8)} = ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}</li></ul>` },
        { t: 'att', titre: 'On n’additionne pas les dénominateurs', html: `<p>${F(1, 4)} + ${F(2, 4)}, ce sont des quarts : le résultat est en quarts, pas en huitièmes !</p>` },
        { t: 'prop', titre: 'Multiplier une fraction par un entier', html: `<p>On multiplie le numérateur par cet entier.</p><p class="c-big">${n} × ${F(a, b)} = ${F(`${n} × ${a}`, b)}</p>` },
        { t: 'ex', titre: 'Exemples', html: `<ul class="pg-aere"><li>3 × ${F(2, 7)} = ${F(2, 7)} + ${F(2, 7)} + ${F(2, 7)} = ${F(6, 7)}</li><li>${F(5, 4)} × 8 = ${F(40, 4)} = 10</li></ul>` }
      ]
    },
    {
      id: 'p7', num: 'VII', titre: 'Fraction d’une quantité, d’un nombre', court: 'Quantité',
      blocs: [
        { t: 'ex', titre: 'La boîte d’œufs', html: `<p>Une boîte contient 12 œufs. On en utilise les ${F(2, 3)} pour un gâteau.</p>${q('Le tiers de 12, c’est 12 ÷ 3 = 4. Les deux tiers, c’est 2 × 4 = 8 œufs.')}` },
        { t: 'prop', titre: 'Prendre une fraction d’un nombre', html: `<p>Prendre ${F(a, b)} d’un nombre, c’est <strong>multiplier</strong> ce nombre par ${F(a, b)}.</p><p class="c-big">${F(a, b)} de ${n} = ${F(a, b)} × ${n}</p>` },
        { t: 'meth', titre: 'Deux façons de calculer', html: `<p class="c-big">${F(2, 3)} × 12 = (12 ÷ 3) × 2 = 8</p><p class="c-big">${F(2, 3)} × 12 = (2 × 12) ÷ 3 = 8</p>` },
        { t: 'ex', titre: 'Exemples', html: `<ul class="pg-aere"><li>${F(3, 4)} de 10 m = 10 ÷ 4 × 3 = 2,5 × 3 = 7,5 m</li><li>${F(1, 5)} de 35 élèves = 7 élèves</li><li>${F(3, 100)} × 400 = 12</li></ul>` }
      ]
    }
  ];
})(window.MJ);
