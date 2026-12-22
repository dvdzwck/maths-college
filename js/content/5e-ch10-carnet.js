/* Carnet de cours du chapitre 10 de 5e « Calculer avec des fractions ».
   Source : la leçon de David « [cours]Calculer avec des fractions.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Même dénominateur, II. Dénominateurs différents, III. Résoudre des problèmes. */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch10'];
  const { frac: f, disque } = MJ.U;
  const { v, clavier, note } = MJ.Mus;
  const a = v('a'), b = v('b'), d = v('d');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Fractions de même dénominateur', court: 'Même dénominateur',
      blocs: [
        { t: 'ex', titre: 'La pizza', html:
          `<div class="c-fig">${disque(8, 5)}<div><p>Une pizza est coupée en 8 parts égales. Léo en mange 3 et Mia 2 : ils ont mangé ${f(3, 8)} + ${f(2, 8)} = ${f(5, 8)} de la pizza.</p>
           <p>On compte des <strong>huitièmes</strong> : 3 huitièmes + 2 huitièmes = 5 huitièmes.</p></div></div>` },
        { t: 'prop', titre: 'Additionner ou soustraire', html:
          `<p>Pour additionner (ou soustraire) deux fractions de <strong>même dénominateur</strong>, on additionne (ou soustrait) les <strong>numérateurs</strong> et on <strong>garde le dénominateur</strong> :</p>
           <p class="c-big">${f(a, d)} + ${f(b, d)} = ${f(`${a} + ${b}`, d)} &nbsp; et &nbsp; ${f(a, d)} − ${f(b, d)} = ${f(`${a} − ${b}`, d)}</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="or-liste"><li>${f(4, 9)} + ${f(2, 9)} = ${f(6, 9)} = ${f(2, 3)}</li><li>${f(11, 7)} − ${f(5, 7)} = ${f(6, 7)}</li><li>${f(3, 10)} + ${f(9, 10)} = ${f(12, 10)} = ${f(6, 5)}</li></ul>
           <p class="or-q">On simplifie le résultat quand c’est possible.</p>` },
        { t: 'att', titre: 'Le piège', html:
          `<p>On <strong>n’additionne jamais les dénominateurs</strong> : ${f(1, 5)} + ${f(2, 5)} = ${f(3, 5)}, et pas ${f(3, 10)}.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Fractions de dénominateurs différents', court: 'Dénominateurs différents',
      blocs: [
        { t: 'ex', titre: 'La course à pied', html:
          `<p>Sam court ${f(1, 2)} km puis ${f(3, 4)} km. On ne peut pas ajouter des demis et des quarts directement : on transforme ${f(1, 2)} = ${f(2, 4)}.</p>
           <div class="or-fig">${clavier(4, [[2], [3]])}</div>
           <p class="or-q">Il a couru ${f(2, 4)} + ${f(3, 4)} = ${f(5, 4)} km.</p>` },
        { t: 'meth', titre: 'Un dénominateur multiple de l’autre', html:
          `<p>Si un dénominateur est un <strong>multiple</strong> de l’autre, on transforme la fraction qui a le <strong>plus petit dénominateur</strong> pour obtenir le même dénominateur que l’autre, puis on applique la règle précédente.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="or-liste"><li>${f(2, 3)} + ${f(5, 12)} = ${f('2 × 4', '3 × 4')} + ${f(5, 12)} = ${f(8, 12)} + ${f(5, 12)} = ${f(13, 12)}</li>
           <li>${f(7, 10)} − ${f(1, 5)} = ${f(7, 10)} − ${f(2, 10)} = ${f(5, 10)} = ${f(1, 2)}</li>
           <li>2 − ${f(5, 7)} = ${f(14, 7)} − ${f(5, 7)} = ${f(9, 7)} <span class="or-q">(penser à 2 = ${f(14, 7)})</span></li></ul>` },
        { t: 'ex', titre: 'Le jus de fruits', html:
          `<p>Dans une carafe, on verse ${f(1, 4)} L de jus d’orange et ${f(1, 3)} L de jus de pomme. 4 n’est pas un multiple de 3 : on cherche un multiple commun à 4 et 3, par exemple 12.</p>
           <div class="or-fig">${clavier(12, [[3], [4]])}</div>
           <p class="c-big">${f(1, 4)} + ${f(1, 3)} = ${f(3, 12)} + ${f(4, 12)} = ${f(7, 12)} L</p>` },
        { t: 'meth', titre: 'Dénominateurs quelconques', html:
          `<ol><li>On cherche un <strong>dénominateur commun</strong> : un multiple commun aux deux dénominateurs (le plus petit possible, ou à défaut leur produit).</li>
           <li>On écrit chaque fraction avec ce dénominateur.</li>
           <li>On additionne (ou soustrait) les numérateurs, puis on simplifie.</li></ol>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="or-liste"><li>${f(5, 6)} + ${f(3, 4)} = ${f(10, 12)} + ${f(9, 12)} = ${f(19, 12)}</li><li>${f(4, 5)} − ${f(2, 3)} = ${f(12, 15)} − ${f(10, 15)} = ${f(2, 15)}</li></ul>
           <p class="or-q">Pour 6 et 4 : multiples de 6 : 6, <strong>12</strong>, 18… ; 12 est aussi un multiple de 4.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Résoudre des problèmes', court: 'Problèmes',
      blocs: [
        { t: 'ex', titre: 'Le budget de Léna', html:
          `<p>Léna dépense ${f(2, 5)} de son argent de poche en livres et ${f(1, 4)} en sorties. Quelle part lui reste-t-il ?</p>` },
        { t: 'meth', titre: 'Trouver la part restante', html:
          `<ul><li>Le <strong>tout</strong> (la totalité) correspond à la fraction <strong>1</strong>, que l’on peut écrire ${f(d, d)}.</li>
           <li>On <strong>additionne</strong> les parts connues, puis on <strong>soustrait</strong> le résultat de 1 pour obtenir la part restante.</li>
           <li>Pour trouver une quantité, on prend la fraction de la quantité totale.</li></ul>` },
        { t: 'ex', titre: 'Solution', html:
          `<div class="or-fig">${clavier(20, [[8], [5], [7, '#fff']], { etiquettes: ['livres', 'sorties', 'reste ?'] })}</div>
           <p>Parts dépensées : ${f(2, 5)} + ${f(1, 4)} = ${f(8, 20)} + ${f(5, 20)} = ${f(13, 20)}.</p>
           <p>Part restante : 1 − ${f(13, 20)} = ${f(20, 20)} − ${f(13, 20)} = ${f(7, 20)}.</p>
           <p>Si Léna a 40 € : il lui reste ${f(7, 20)} × 40 = 7 × 2 = <strong>14 €</strong>.</p>` },
        { t: 'ex', titre: 'La partition de musique', html:
          `<p>En musique, on écrit la durée d’une note en fraction de ronde :</p>
           <div class="or-valeurs"><span>${note('ronde')} ronde <b>1</b></span><span>${note('blanche')} blanche <b>${f(1, 2)}</b></span><span>${note('noire')} noire <b>${f(1, 4)}</b></span><span>${note('croche')} croche <b>${f(1, 8)}</b></span><span>${note('double')} double-croche <b>${f(1, 16)}</b></span></div>
           <p>Blanche, noire, croche, double-croche : ${f(1, 2)} + ${f(1, 4)} + ${f(1, 8)} + ${f(1, 16)} = ${f('8 + 4 + 2 + 1', 16)} = ${f(15, 16)}. Pour faire une ronde, il manque ${f(1, 16)} : une double-croche.</p>` }
      ]
    }
  ];
})(window.MJ);
