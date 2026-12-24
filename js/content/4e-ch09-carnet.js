/* Carnet de cours du chapitre 9 de 4e « Statistiques ».
   Source : la leçon de David « [cours]Statistiques.pdf » (Drive, Mes cours de collège). Le carnet suit son plan, ses situations et ses exemples :
   I. Effectifs et fréquences, II. Diagrammes circulaires, III. Résumer une série par un seul nombre.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch09'];
  const { frac } = MJ.U, { tab, disque } = MJ.Foot;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Effectifs et fréquences', court: 'Fréquences',
      blocs: [
        { t: 'ex', titre: 'L’enquête sur les trajets', html:
          `<p>On demande à 40 élèves comment ils viennent au collège. 18 répondent « en bus », 12 « à pied », 6 « en voiture » et 4 « à vélo ».</p>
           <p>18 élèves sur 40 viennent en bus : ${frac(18, 40)} = 0,45 = <strong>45 %</strong>.</p>` },
        { t: 'def', titre: 'Effectif, fréquence', html:
          `<ul>
             <li>L’<strong>effectif</strong> d’une valeur est le nombre de fois où elle apparaît. L’<strong>effectif total</strong> est la somme des effectifs.</li>
             <li>La <strong>fréquence</strong> d’une valeur est le quotient :</li>
           </ul>
           <p class="c-big">fréquence = ${frac('effectif de la valeur', 'effectif total')}</p>
           <p>Elle peut s’écrire sous forme de <strong>fraction</strong>, de nombre <strong>décimal</strong> ou de <strong>pourcentage</strong>.</p>` },
        { t: 'prop', html: '<p>La somme de toutes les fréquences est égale à <strong>1</strong> (ou 100 %).</p>' },
        { t: 'ex', html: tab([['Transport', 'Bus', 'À pied', 'Voiture', 'Vélo', 'Total'], ['Effectif', 18, 12, 6, 4, 40], ['Fréquence', '0,45', '0,30', '0,15', '0,10', 1], ['Fréquence (%)', 45, 30, 15, 10, 100]]) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Diagrammes circulaires', court: 'Diagrammes',
      blocs: [
        { t: 'ex', titre: 'Lire : la poubelle d’une famille', html:
          `<p>Ce diagramme montre les <strong>600 kg</strong> de déchets produits en un an.</p>
           ${disque([{ nom: 'aliments', val: 108 }, { nom: 'verre', val: 54 }, { nom: 'papier', val: 90 }, { nom: 'autres', val: 108 }], { angles: true })}
           <ul><li>Aliments : 108° sur 360°, soit ${frac(108, 360)} = 30 % des déchets, donc 180 kg.</li><li>Verre : ${frac(54, 360)} = 15 %, donc 90 kg.</li></ul>
           <p>Plus l’effectif est grand, plus l’angle est grand.</p>` },
        { t: 'prop', titre: 'Angles et effectifs', html:
          `<p>La mesure de l’angle de chaque secteur est <strong>proportionnelle</strong> à l’effectif qu’il représente. L’effectif total correspond à <strong>360°</strong>.</p>
           <p class="c-big">angle = ${frac('effectif', 'effectif total')} × 360° = fréquence × 360°</p>` },
        { t: 'meth', titre: 'Construire', html:
          `<p>40 élèves correspondent à 360°, donc un élève correspond à 360 ÷ 40 = <strong>9°</strong>.</p>
           ${tab([['Transport', 'Bus', 'À pied', 'Voiture', 'Vélo', 'Total'], ['Effectif', 18, 12, 6, 4, 40], ['Angle', '162°', '108°', '54°', '36°', '360°']])}
           <p>On trace un cercle, un rayon, puis chaque secteur au rapporteur. On termine par un titre et une légende.</p>
           ${disque([{ nom: 'bus', val: 18 }, { nom: 'à pied', val: 12 }, { nom: 'voiture', val: 6 }, { nom: 'vélo', val: 4 }], { angles: true })}` },
        { t: 'att', html: '<p>Pour un angle de 200°, plus grand que le rapporteur, on trace un angle de 360 − 200 = <strong>160°</strong> de l’autre côté.</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Moyenne et médiane', court: 'Moyenne, médiane',
      blocs: [
        { t: 'def', titre: 'Moyenne pondérée', html:
          `<p>La <strong>moyenne</strong> d’une série est la somme de toutes les valeurs divisée par l’effectif total.</p>
           <p>Quand les valeurs sont données avec leurs effectifs, on <strong>multiplie chaque valeur par son effectif</strong>, on additionne les produits, puis on divise par l’effectif total.</p>` },
        { t: 'ex', titre: 'Les buts de la saison', html:
          `<p>Nora a joué 20 matchs de handball.</p>
           ${tab([['Buts dans le match', 2, 3, 4, 5, 8], ['Nombre de matchs', 3, 5, 6, 4, 2]])}
           <p>2 × 3 + 3 × 5 + 4 × 6 + 5 × 4 + 8 × 2 = 81 buts, puis 81 ÷ 20 = <strong>4,05</strong> buts par match.</p>` },
        { t: 'att', titre: 'Deux erreurs classiques', html:
          `<ul><li>On ne fait pas (2 + 3 + 4 + 5 + 8) ÷ 5 : on oublierait les effectifs.</li><li>On ne divise pas par 5 (le nombre de colonnes), mais par 20 (le nombre de matchs).</li></ul>` },
        { t: 'def', titre: 'Médiane', html:
          `<p>La <strong>médiane</strong> d’une série rangée dans l’ordre croissant est un nombre qui la partage en <strong>deux groupes de même effectif</strong> :</p>
           <ul><li>au moins la moitié des valeurs sont inférieures ou égales à la médiane ;</li><li>au moins la moitié des valeurs sont supérieures ou égales à la médiane.</li></ul>` },
        { t: 'meth', titre: 'Déterminer la médiane', html:
          `<ol><li>Ranger les valeurs dans l’ordre croissant et compter l’effectif total N.</li><li>Si N est <strong>impair</strong>, la médiane est la valeur centrale.</li><li>Si N est <strong>pair</strong>, on prend la moyenne des deux valeurs centrales.</li></ol>` },
        { t: 'ex', html:
          `<p><strong>Effectif pair.</strong> 148 ; 151 ; 155 ; <strong>158 ; 163</strong> ; 164 ; 170 ; 172 : la médiane est ${frac('158 + 163', 2)} = 160,5 cm.</p>
           <p><strong>Avec un tableau.</strong> Pour les 20 matchs de Nora, la médiane est entre la 10<sup>e</sup> et la 11<sup>e</sup> valeur. On cumule : 3, puis 3 + 5 = 8, puis 8 + 6 = 14. Ces deux valeurs sont 4 et 4 : la médiane est <strong>4 buts</strong>.</p>` },
        { t: 'ret', titre: 'Qui dit la vérité ? Les deux !', html:
          `<p>Cinq salaires : 1 600 € ; 1 650 € ; 1 700 € ; 1 750 € ; 8 300 €.</p>
           <ul><li>Moyenne : <strong>3 000 €</strong>, tirée vers le haut par un seul salaire.</li><li>Médiane : <strong>1 700 €</strong>, le salaire « du milieu ».</li></ul>
           <p>La médiane n’est pas influencée par les valeurs extrêmes.</p>` },
        { t: 'meth', titre: 'Avec un tableur', html: '<p>Données dans les cellules A1 à A20 : <strong>=MOYENNE(A1:A20)</strong> et <strong>=MEDIANE(A1:A20)</strong>.</p>' }
      ]
    }
  ];
})(window.MJ);
