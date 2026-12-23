/* Carnet de cours du chapitre 16 de 5e « Additionner et soustraire les nombres relatifs ».
   Source : la leçon de David « [cours]Additionner et soustraire les nombres relatifs.tex » (Drive, 5e, chapitre 16).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Additionner deux nombres relatifs, II. Soustraire, III. Sommes algébriques, IV. Distance entre deux points.
   Les rangées de jetons + et − sont un ajout de l'univers, pour voir les paires qui s'annulent. */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch16'];
  const { droite } = MJ.Dec, { par, v, rangees, fleches } = MJ.Som;
  const n = x => par(x * 1000);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Additionner deux nombres relatifs', court: 'Addition',
      blocs: [
        { t: 'ex', titre: 'Le compte en banque', html:
          `<p>Le compte de Léo est à −20 € (découvert). Il paie encore 15 € : son compte est à ${n(-20)} + ${n(-15)} = <strong>−35 €</strong>. Les dettes s’additionnent !</p>` },
        { t: 'prop', titre: 'Deux nombres de même signe', html:
          `<ul><li>On <strong>garde le signe</strong> commun ;</li><li>on <strong>additionne</strong> les distances à zéro.</li></ul>` },
        { t: 'ex', html:
          `<ul><li>${n(4)} + ${n(7)} = +11</li><li>${n(-6)} + ${n(-9)} = −15</li><li>${n(-2.5)} + ${n(-1.3)} = −3,8</li></ul>
           ${fleches(-6, [-9], { lo: -16, hi: 1 })}` },
        { t: 'ex', titre: 'La température', html:
          `<p>Le matin, il fait −4 °C. La température monte de 10 degrés : ${n(-4)} + ${n(10)} = <strong>+6 °C</strong>. Elle remonte de 4 degrés jusqu’à 0, puis encore de 6.</p>
           ${fleches(-4, [10], { lo: -6, hi: 7 })}` },
        { t: 'prop', titre: 'Deux nombres de signes contraires', html:
          `<ul><li>On prend le <strong>signe</strong> du nombre qui a la <strong>plus grande distance à zéro</strong> ;</li><li>on <strong>soustrait</strong> la plus petite distance à zéro de la plus grande.</li></ul>
           <p>Deux nombres <strong>opposés</strong> ont une somme nulle : ${v('a')} + (−${v('a')}) = 0.</p>` },
        { t: 'ex', html:
          `<ul><li>${n(-4)} + ${n(10)} = +6 : 10 &gt; 4, signe + ; 10 − 4 = 6.</li><li>${n(3)} + ${n(-8)} = −5 : 8 &gt; 3, signe − ; 8 − 3 = 5.</li></ul>
           <p>Avec les jetons de l’arcade : un jeton + et un jeton − s’annulent. Pour ${n(3)} + ${n(-8)}, il reste 5 jetons −.</p>
           ${rangees(3, -8, { barre: true })}` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Soustraire un nombre relatif', court: 'Soustraction',
      blocs: [
        { t: 'ex', titre: 'L’écart de température', html:
          `<p>À midi il fait 5 °C, à minuit −3 °C. L’écart est de 8 degrés : 5 − (−3) = 5 + 3 = <strong>8</strong>.</p><p>Soustraire −3, c’est ajouter 3.</p>` },
        { t: 'prop', html:
          `<p>Soustraire un nombre relatif revient à <strong>ajouter son opposé</strong> :</p><p>${v('a')} − ${v('b')} = ${v('a')} + (opposé de ${v('b')}).</p>` },
        { t: 'ex', html:
          `<ul>
             <li>${n(3)} − ${n(7)} = ${n(3)} + ${n(-7)} = −4</li>
             <li>${n(-5)} − ${n(-8)} = ${n(-5)} + ${n(8)} = +3</li>
             <li>${n(-2)} − ${n(6)} = ${n(-2)} + ${n(-6)} = −8</li>
             <li>${n(4.5)} − ${n(-1.5)} = ${n(4.5)} + ${n(1.5)} = +6</li>
           </ul>` },
        { t: 'att', html:
          `<p>Le <strong>premier</strong> nombre ne change pas. Seuls changent l’opération (− devient +) et le signe du <strong>second</strong> nombre.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Sommes algébriques', court: 'Sommes',
      blocs: [
        { t: 'ex', titre: 'L’ascenseur', html:
          `<p>Un ascenseur part de l’étage 2, monte de 5, descend de 9, puis monte de 3. Où arrive-t-il ?</p><p>2 + 5 − 9 + 3 = <strong>1</strong> : à l’étage 1.</p>` },
        { t: 'meth', titre: 'Écriture simplifiée', html:
          `<ol><li>On transforme les soustractions en additions.</li><li>On supprime les parenthèses et le signe + des nombres positifs : on écrit uniquement les signes.</li></ol>
           <p>${n(3)} + ${n(-5)} − ${n(-2)} = 3 − 5 + 2</p>` },
        { t: 'meth', titre: 'Regrouper', html:
          `<p>Pour calculer une somme algébrique, on peut regrouper les termes <strong>positifs</strong> et les termes <strong>négatifs</strong>.</p>` },
        { t: 'ex', html:
          `<p>A = 7 − 12 + 5 − 3 + 1<br>A = (7 + 5 + 1) − (12 + 3)<br>A = 13 − 15 = <strong>−2</strong></p>
           <p>B = ${n(-4)} − ${n(6)} + ${n(-2)} − ${n(-9)}<br>B = −4 − 6 − 2 + 9<br>B = −12 + 9 = <strong>−3</strong></p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Distance entre deux points d’une droite graduée', court: 'Distance',
      blocs: [
        { t: 'ex', titre: 'La frise historique', html:
          `<p>Archimède est né en −287 et mort en −212. Il a vécu (−212) − (−287) = −212 + 287 = <strong>75 ans</strong>.</p>` },
        { t: 'prop', html:
          `<p>Sur une droite graduée, la distance entre deux points d’abscisses ${v('a')} et ${v('b')} (avec ${v('b')} le plus grand) est égale à <strong>${v('b')} − ${v('a')}</strong>.</p>` },
        { t: 'ex', html:
          `${droite({ debut: -5000, pas: 1000, n: 9, labels: [1, 5, 6, 8], largeur: 480, points: [{ i: 1, nom: 'A' }, { i: 8, nom: 'B' }] })}
           <p>A(−4) et B(3) : AB = 3 − (−4) = 3 + 4 = <strong>7</strong>.</p>` },
        { t: 'att', html: `<p>Une distance n’est <strong>jamais négative</strong>. On calcule toujours « le plus grand moins le plus petit ».</p>` }
      ]
    }
  ];
})(window.MJ);
