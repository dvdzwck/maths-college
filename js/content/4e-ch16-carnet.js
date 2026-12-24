/* Carnet de cours du chapitre 16 de 4e « Vitesses, débits et grandeurs composées ».
   Source : la leçon de David « [cours]Vitesses et grandeurs composees.pdf » (Drive, 4e, chapitre 16).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Vitesse moyenne, II. Convertir des vitesses, III. Autres grandeurs composées. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch16'];
  const { frac } = MJ.U, { V, chaine } = MJ.Vit, { route, citerne, col } = MJ.Velo;
  const duo = (dessin, texte) => `<div class="vl-duo">${dessin}<div>${texte}</div></div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vitesse moyenne', court: 'Vitesse',
      blocs: [
        { t: 'ex', titre: 'Le trajet en vélo', html: duo(route({ d: '45 km', t: '3 h' }),
          `<p>Zoé parcourt 45 km en 3 h. Elle a peut-être accéléré dans les descentes et ralenti dans les montées.</p><p>En roulant toujours à la même allure, elle aurait parcouru 45 ÷ 3 = <strong>15 km à chaque heure</strong>. Sa vitesse moyenne est de <strong>15 km/h</strong>.</p>`) },
        { t: 'def', titre: 'Vitesse moyenne', html:
          `<p>La <strong>vitesse moyenne</strong> ${V('v')} d’un mobile qui parcourt une distance ${V('d')} pendant une durée ${V('t')} est le quotient :</p>
           <p class="c-big">${V('v')} = ${frac(V('d'), V('t'))} &nbsp; d’où &nbsp; ${V('d')} = ${V('v')} × ${V('t')} &nbsp; et &nbsp; ${V('t')} = ${frac(V('d'), V('v'))}</p>
           <ul><li>Si ${V('d')} est en km et ${V('t')} en h, ${V('v')} est en <strong>km/h</strong>.</li><li>Si ${V('d')} est en m et ${V('t')} en s, ${V('v')} est en <strong>m/s</strong>.</li></ul>` },
        { t: 'meth', titre: 'Convertir une durée', html:
          `<p>1 h = 60 min = 3 600 s. Pour passer des minutes aux heures, on <strong>divise par 60</strong> :</p>
           <ul><li>15 min = ${frac(15, 60)} h = 0,25 h</li><li>1 h 30 min = 1,5 h</li><li>2 h 12 min = 2 + ${frac(12, 60)} = 2,2 h</li></ul>` },
        { t: 'ex', titre: 'Trois calculs', html:
          `<ul><li><strong>Vitesse.</strong> Un train parcourt 330 km en 2 h 12 min : ${V('v')} = 330 ÷ 2,2 = 150 km/h.</li>
           <li><strong>Distance.</strong> Une voiture roule 45 min à 80 km/h : ${V('d')} = 80 × 0,75 = 60 km.</li>
           <li><strong>Durée.</strong> Un marcheur fait 7 km à 5 km/h : ${V('t')} = 7 ÷ 5 = 1,4 h. Or 0,4 × 60 = 24, donc 1 h 24 min.</li></ul>` },
        { t: 'att', titre: 'Piège classique', html: '<p><strong>1,4 h n’est pas 1 h 40 min !</strong> C’est 1 h et 0,4 × 60 = 24 min.</p>' },
        { t: 'att', titre: 'La moyenne piège', html:
          `${col({ d: '12 km', v1: '12 km/h', v2: '36 km/h' })}<p>Montée : 12 ÷ 12 = 1 h. Descente : 12 ÷ 36 = ${frac(1, 3)} h = 20 min. Le cycliste fait 24 km en 1 h 20 min : 24 ÷ ${frac(4, 3)} = <strong>18 km/h</strong>, et non 24 km/h.</p>
           <p>La vitesse moyenne n’est <strong>pas</strong> la moyenne des vitesses : il passe plus de temps dans la montée.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Convertir des vitesses', court: 'Conversions',
      blocs: [
        { t: 'ex', titre: 'Le guépard', html: duo('<img class="vl-img" src="img/velo/guepard.png" alt="Un guépard">',
          `<p>Le guépard court 300 m en 10 s, soit 30 m/s. En une heure (3 600 s), il parcourrait 30 × 3 600 = 108 000 m, soit 108 km. Sa vitesse est donc <strong>108 km/h</strong>.</p>
           <p>Il bat l’autruche (70 km/h) et le lièvre (1 km en 1 min, soit 60 km/h).</p>`) },
        { t: 'meth', titre: 'Passer des km/h aux m/s', html:
          `<p>On convertit la distance <strong>et</strong> la durée.</p>${chaine(['90 km en 1 h', '90 000 m en 3 600 s', '25 m en 1 s'])}<p>90 km/h = 25 m/s : on a <strong>divisé par 3,6</strong>.</p>
           ${chaine(['12 m en 1 s', '43 200 m en 3 600 s', '43,2 km en 1 h'])}<p>12 m/s = 43,2 km/h : on a <strong>multiplié par 3,6</strong>.</p>` },
        { t: 'ret', titre: '', html: '<p>Pour comparer des vitesses, il faut <strong>la même unité</strong>. Un repère facile : <strong>10 m/s = 36 km/h</strong>.</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Autres grandeurs composées', court: 'Débits et autres',
      blocs: [
        { t: 'ex', titre: 'Le robinet qui fuit', html: duo(citerne({ V: '6 L', D: '1,5 L/h', t: '4 h' }),
          '<p>Un robinet qui fuit remplit un seau de 6 L en 4 h. Il perd donc 6 ÷ 4 = <strong>1,5 L par heure</strong>.</p><p>En une année (8 760 h), cela fait 1,5 × 8 760 = 13 140 L, plus de 80 baignoires !</p>') },
        { t: 'def', titre: 'Grandeur quotient', html:
          `<p>Une <strong>grandeur quotient</strong> s’obtient en <strong>divisant</strong> deux grandeurs. Son unité se lit avec le mot « par ».</p>
           <ul><li>Vitesse = distance ÷ durée (km/h, m/s)</li><li>Débit = volume ÷ durée (L/min, m³/s)</li><li>Masse volumique = masse ÷ volume (kg/m³, g/cm³)</li></ul>` },
        { t: 'ex', titre: 'Convertir un débit', html:
          `<p>Rappel : 1 m³ = 1 000 L. Une rivière a un débit de 2 m³/s.</p>${chaine(['2 m³ en 1 s', '2 000 L en 1 s', '120 000 L en 1 min'])}<p>Le débit est 120 000 L/min.</p>` },
        { t: 'ex', titre: 'Est-ce de l’or ?', html: '<p>La masse volumique de l’or est 19,3 g/cm³. Un lingot de 50 cm³ pèse 965 g : 965 ÷ 50 = 19,3 g/cm³. Il peut bien être en or.</p>' },
        { t: 'ret', titre: 'Flotte ou coule ?', html: '<p>Un objet <strong>flotte</strong> sur l’eau si sa masse volumique est <strong>inférieure</strong> à celle de l’eau : 1 g/cm³.</p>' },
        { t: 'def', titre: 'Grandeur produit', html:
          `<p>Une <strong>grandeur produit</strong> s’obtient en <strong>multipliant</strong> deux grandeurs.</p>
           <ul><li>Une aire (cm²) est le produit de deux longueurs.</li><li>L’énergie est le produit de la puissance par la durée : ${V('E')} = ${V('P')} × ${V('t')}. Avec ${V('P')} en kW et ${V('t')} en h, ${V('E')} est en <strong>kWh</strong>.</li></ul>` },
        { t: 'ex', titre: 'Le four', html: '<p>Un four de 2 500 W = 2,5 kW fonctionne 1 h 12 min = 1,2 h : 2,5 × 1,2 = 3 kWh. Si le kWh coûte 0,20 €, la cuisson coûte 3 × 0,20 = 0,60 €.</p>' }
      ]
    }
  ];
})(window.MJ);
