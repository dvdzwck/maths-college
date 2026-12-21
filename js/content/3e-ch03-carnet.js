/* Carnet de cours du chapitre 3 de 3e « Fonctions : image et antécédent ».
   Source : la leçon de David « [cours]Fonctions image et antecedent.tex » (Drive, Mes cours de collège, 3e, chapitre 3).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Notion de fonction, II. Image et antécédent, III. Les trois représentations d’une fonction, IV. Fonctions et situations concrètes.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch03'];
  const { v, X, fde, tableau, graphe, grapheTemperature, H_LECON } = MJ.Fn;
  const f = v('f');
  /* Schéma « antécédent → fonction → image » */
  const machine = (a, b, nom = 'fonction ' + f) => `<div class="in-schema"><span class="in-schema-boite">${a}</span><span class="in-schema-fleche">${nom}</span><span class="in-schema-boite">${b}</span></div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Notion de fonction', court: 'Fonction',
      blocs: [
        { t: 'ex', titre: 'Situation : la courbe de température', html:
          `<p>Un randonneur a relevé la température extérieure toutes les deux heures pendant une journée en montagne.</p>
           ${grapheTemperature({ lectures: [{ x: 14, y: 12 }], horiz: 2 })}
           <p class="in-q">→ À chaque heure de la journée correspond <strong>une seule</strong> température : la température est une <strong>fonction</strong> de l’heure. À 14 h, il faisait 12 °C. En revanche, il faisait 2 °C à <strong>deux</strong> moments : à 8 h et à 22 h.</p>` },
        { t: 'def', titre: 'Fonction', html:
          `<p>Une <strong>fonction</strong> est un processus qui, à un nombre ${X}, associe <strong>un unique</strong> nombre, noté ${fde()}.</p>
           <ul>
             <li>on note ${f} : ${X} ⟼ ${fde()} (on lit « ${f} est la fonction qui à ${X} associe ${fde()} ») ;</li>
             <li>${X} est la <strong>variable</strong> ; ${fde()} se lit « ${f} de ${X} ».</li>
           </ul>
           ${machine(X, fde(), 'fonction ' + f)}` },
        { t: 'ex', titre: 'Un programme de calcul est une fonction', html:
          `<p>« Choisir un nombre, le multiplier par lui-même, puis soustraire 3. »</p>
           <p>Ce programme définit une fonction ${f} : &nbsp; ${f} : ${X} ⟼ ${X}² − 3 &nbsp; ou encore &nbsp; ${fde()} = ${X}² − 3.</p>
           <p class="c-big">Pour ${X} = 4 : ${fde('f', 4)} = 4² − 3 = 13</p>
           <p class="in-q">→ Le programme transforme 4 en 13.</p>` },
        { t: 'ex', titre: 'À toi de jouer', html:
          `<p>Programme : « Choisir un nombre, lui ajouter 5, puis multiplier le résultat par 2. »</p>
           <p class="in-q">En partant de 3 : (3 + 5) × 2 = 16. En partant de −7 : (−7 + 5) × 2 = −4.<br>
           Avec la fonction ${v('g')} associée : ${fde('g')} = 2(${X} + 5), ou encore ${fde('g')} = 2${X} + 10.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Image et antécédent', court: 'Image, antécédent',
      blocs: [
        { t: 'ex', titre: 'Situation : deux entrées, une même sortie', html:
          `<p>Avec le programme « élever au carré, puis soustraire 3 », Emma part de 2 et obtient 1. Hugo part de −2 et obtient… 1 aussi !<br>
           En revanche, en partant de 2, on obtient toujours 1, jamais un autre nombre.</p>
           <p class="in-q">→ On dit que 1 est <strong>l’image</strong> de 2, et que 2 et −2 sont <strong>des antécédents</strong> de 1.</p>` },
        { t: 'def', titre: 'Image, antécédent', html:
          `<p>Soit ${f} une fonction, ${v('a')} et ${v('b')} deux nombres tels que ${f}(${v('a')}) = ${v('b')}. On dit que :</p>
           <ul>
             <li>${v('b')} est <strong>l’image</strong> de ${v('a')} par la fonction ${f} ;</li>
             <li>${v('a')} est <strong>un antécédent</strong> de ${v('b')} par la fonction ${f}.</li>
           </ul>
           ${machine('antécédent ' + v('a'), 'image ' + v('b') + ' = ' + f + '(' + v('a') + ')')}` },
        { t: 'att', titre: 'Une image, des antécédents', html:
          `<ul>
             <li>Un nombre a <strong>une seule image</strong> : on dit « <strong>l’</strong>image ».</li>
             <li>Un nombre peut avoir <strong>zéro, un ou plusieurs antécédents</strong> : on dit « <strong>un</strong> antécédent ».</li>
           </ul>` },
        { t: 'ex', titre: `Avec ${fde()} = ${X}² − 3`, html:
          `<ul>
             <li>${fde('f', 2)} = 2² − 3 = 1 : l’image de 2 est 1, et 2 est un antécédent de 1.</li>
             <li>${fde('f', -2)} = (−2)² − 3 = 1 : −2 est <strong>aussi</strong> un antécédent de 1. <span class="in-q">→ 1 a deux antécédents : 2 et −2.</span></li>
             <li>−5 n’a aucun antécédent, car ${X}² − 3 est toujours supérieur ou égal à −3.</li>
           </ul>` },
        { t: 'ex', titre: 'À toi de jouer', html:
          `<p>Soit ${fde()} = 3${X} − 4.</p>
           <p class="in-q">Image de 5 : ${fde('f', 5)} = 3 × 5 − 4 = 11. Image de −2 : ${fde('f', -2)} = 3 × (−2) − 4 = −10.<br>
           ${fde('f', 5)} = 11, donc 5 est un antécédent de 11.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Les trois représentations d’une fonction', court: 'Tableau, courbe, formule',
      blocs: [
        { t: 'ex', titre: '1) Le tableau de valeurs : la croissance du tournesol', html:
          `<p>Une classe mesure chaque semaine la hauteur d’un tournesol. À chaque semaine correspond une seule hauteur : la hauteur est une fonction du temps.</p>
           ${tableau([0, 2, 4, 6], [5, 20, 60, 110], { tete1: 'semaine', tete2: 'hauteur (cm)' })}
           <p class="in-q">→ On ne connaît que les valeurs mesurées : la hauteur à la semaine 3 n’y figure pas.</p>` },
        { t: 'meth', titre: 'Lire un tableau de valeurs', html:
          `<p>La première ligne contient des valeurs de ${X} (antécédents), la deuxième leurs images ${fde()}.</p>
           <ul>
             <li>pour l’<strong>image</strong> : on part de la <strong>1<sup>re</sup> ligne</strong> et on lit en dessous ;</li>
             <li>pour les <strong>antécédents</strong> : on part de la <strong>2<sup>e</sup> ligne</strong> et on lit au-dessus.</li>
           </ul>
           ${tableau([-3, -1, 0, 1.5, 2, 4, 7], [5, 0, -2, 5, 3, 0, -6], { nom: 'g' })}
           <p>L’image de 2 par ${v('g')} est 3 : ${fde('g', 2)} = 3. Les antécédents de 5 (dans ce tableau) sont −3 et 1,5.</p>
           <p class="in-q">→ On ne connaît que les valeurs du tableau : on ne sait pas, par exemple, ce que vaut ${fde('g', 3)}.</p>` },
        { t: 'def', titre: '2) Courbe représentative', html:
          `<p>Dans un repère, la <strong>représentation graphique</strong> de la fonction ${f} est l’ensemble des points de coordonnées (${X} ; ${fde()}).</p>
           <p><strong>Dire que le point M(${v('a')} ; ${v('b')}) est sur la courbe de ${f} revient à dire que ${f}(${v('a')}) = ${v('b')}.</strong></p>
           <p class="in-q">Avec la courbe du tournesol, on peut lire des valeurs <strong>entre</strong> les mesures : à la semaine 3, il mesurait environ 40 cm.</p>` },
        { t: 'meth', titre: 'Lire une image ou des antécédents sur un graphique', html:
          `<ul>
             <li><strong>Image de ${v('a')}</strong> : on part de ${v('a')} sur l’axe des <strong>abscisses</strong>, on rejoint la courbe verticalement, puis on lit l’ordonnée.</li>
             <li><strong>Antécédents de ${v('b')}</strong> : on part de ${v('b')} sur l’axe des <strong>ordonnées</strong>, on trace l’horizontale, on repère <strong>tous</strong> les points d’intersection et on lit leurs abscisses.</li>
           </ul>
           ${graphe({ P: H_LECON, nom: 'C<tspan font-size="12" baseline-shift="sub">h</tspan>', rep: { xmin: -3, xmax: 5, ymin: -2, ymax: 5, ux: 34 }, lectures: [{ x: 3, y: 1 }, { x: -2, y: 3.5, col: '#2f9a5a' }, { x: 4, y: 3.5, col: '#2f9a5a' }], horiz: 3.5 })}
           <p><span style="color:#d64933;font-weight:800">Image de 3 :</span> on lit ${fde('h', 3)} = 1.<br>
           <span style="color:#2f9a5a;font-weight:800">Antécédents de 3,5 :</span> la droite horizontale coupe la courbe en deux points d’abscisses −2 et 4.<br>
           <strong>Antécédents de −2 :</strong> la droite horizontale ne coupe pas la courbe : −2 n’a <strong>aucun</strong> antécédent.</p>` },
        { t: 'meth', titre: '3) Calculer une image avec une formule', html:
          `<p>L’aire d’un carré de côté ${X} cm est ${fde('A')} = ${X}². La formule donne toutes les images de façon exacte : ${fde('A', 7)} = 49 cm².</p>
           <p>On <strong>remplace</strong> ${X} par la valeur donnée (en ajoutant les signes × et des parenthèses si le nombre est négatif), puis on calcule en respectant les priorités.</p>
           <p class="c-big">${fde('k')} = 2${X}² − 5${X} + 1 : &nbsp; ${fde('k', 3)} = 2 × 3² − 5 × 3 + 1 = 18 − 15 + 1 = 4</p>
           <p class="c-big">${fde('k', -1)} = 2 × (−1)² − 5 × (−1) + 1 = 2 + 5 + 1 = 8</p>` },
        { t: 'ret', titre: 'Le grand récapitulatif', html:
          `<p>Avec ${fde()} = 10 − ${X}² : ${fde('f', 0)} = 10 ; ${fde('f', 3)} = 10 − 9 = 1 ; ${fde('f', -4)} = 10 − 16 = −6.</p>
           <p>L’image de 3 est 1, donc 3 est un antécédent de 1. Le point A(2 ; 6) est sur la courbe de ${f}, car ${fde('f', 2)} = 10 − 4 = 6.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Fonctions et situations concrètes', court: 'Situations',
      blocs: [
        { t: 'ex', titre: 'Situation : le forfait de taxi', html:
          `<p>Un taxi facture 4 € de prise en charge plus 1,50 € par kilomètre. Le prix (en €) pour ${X} km est ${fde('p')} = 4 + 1,5${X}.</p>
           <p>${fde('p', 10)} = 4 + 1,5 × 10 = 19 : <span class="in-q">une course de 10 km coûte 19 €.</span></p>
           <p>Avec 31 €, on cherche l’antécédent de 31 : 4 + 1,5${X} = 31 donne 1,5${X} = 27, soit ${X} = 18. <span class="in-q">On peut parcourir 18 km.</span></p>` },
        { t: 'ret', titre: 'Image ou antécédent ?', html:
          `<ul>
             <li>On connaît la valeur de départ (les km) et on cherche le résultat (le prix) : on calcule une <strong>image</strong>.</li>
             <li>On connaît le résultat (le prix payé) et on cherche la valeur de départ : on cherche un <strong>antécédent</strong>.</li>
           </ul>` },
        { t: 'ex', titre: 'À toi de jouer : le saut à l’élastique', html:
          `<p>La hauteur (en m) d’un sauteur à l’élastique après ${v('t')} secondes est donnée par le tableau :</p>
           ${tableau([0, 1, 2, 3, 4, 5, 6], [50, 45, 30, 12, 20, 30, 25], { nom: 'h', var: 't', tete1: `${v('t')} (s)`, tete2: `${fde('h', 't')} (m)` })}
           <p class="in-q">${fde('h', 3)} = 12 : au bout de 3 secondes, le sauteur est à 12 m du sol.<br>
           Les antécédents de 30 dans ce tableau sont 2 et 5 : il est passé à 30 m au bout de 2 s (en descendant) et de 5 s (en remontant).</p>` }
      ]
    }
  ];
})(window.MJ);
