/* Carnet de cours du chapitre 17 de 3e « Grandeurs composées : vitesses et débits ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Grandeurs produits et quotients, II. Vitesse moyenne, III. Débit, IV. Conversions d'unités composées.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch17'];
  const { frac } = MJ.U;
  const { V, route, cuve, chaine } = MJ.Vit;
  const duo = (dessin, texte) => `<div class="sh-duo">${dessin}<div>${texte}</div></div>`;
  const trio = (a, b, c, op) => `<p class="c-big">${V(a)} = ${frac(V(b), V(c))} &nbsp; d’où &nbsp; ${V(b)} = ${V(a)} × ${V(c)} &nbsp; et &nbsp; ${V(c)} = ${frac(V(b), V(a))}</p>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Grandeurs produits et grandeurs quotients', court: 'Produit, quotient',
      blocs: [
        { t: 'ex', titre: 'Au marché et à la maison', html:
          `<p>Au marché, les pommes coûtent 2,40 euros <strong>par</strong> kilo. Sur la facture d’électricité, on paie des <strong>kilowattheures</strong>. L’unité mélange deux grandeurs : des euros <strong>divisés</strong> par des kilos, des kilowatts <strong>multipliés</strong> par des heures. Ce sont des <strong>grandeurs composées</strong>.</p>` },
        { t: 'def', titre: 'Produit ou quotient', html:
          `<p>• Une <strong>grandeur produit</strong> est obtenue en multipliant deux grandeurs. Exemples : une aire (m × m = m²), une énergie électrique (kW × h = kWh), un travail en « personnes-jours ».</p>
           <p>• Une <strong>grandeur quotient</strong> est obtenue en divisant deux grandeurs. Exemples : une vitesse (km/h, m/s), un débit (L/min, m³/h), une masse volumique (g/cm³), un prix au kilo (€/kg), une densité de population (hab/km²).</p>` },
        { t: 'ex', titre: 'La facture d’électricité', html:
          `<p>Un radiateur de puissance 1,5 kW fonctionne pendant 4 h. L’énergie consommée est :</p>
           <p class="c-big">${V('E')} = 1,5 kW × 4 h = 6 kWh</p><p>À 0,25 € le kWh, cela coûte 6 × 0,25 = 1,50 €.</p>` },
        { t: 'ret', titre: '', html: `<p>L’unité donne le calcul : « / » veut dire qu’on <strong>divise</strong> ; deux unités collées (kWh) veulent dire qu’on <strong>multiplie</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Vitesse moyenne', court: 'Vitesse',
      blocs: [
        { t: 'ex', titre: 'Le trajet en voiture', html:
          `<p>Une famille fait Lyon–Marseille (315 km) en 3 h 30 min, avec des bouchons et des pauses. À quelle vitesse constante faudrait-il rouler pour faire le même trajet dans le même temps ?</p>
           ${duo(route({ d: '315 km', t: '3 h 30 min', img: 'police' }), '<p>315 ÷ 3,5 = 90 km/h : c’est la <strong>vitesse moyenne</strong>.</p>')}` },
        { t: 'prop', titre: 'Formule', html:
          `<p>Si un mobile parcourt une distance ${V('d')} pendant une durée ${V('t')}, sa vitesse moyenne ${V('v')} est :</p>${trio('v', 'd', 't')}
           <p>Les unités doivent être cohérentes : ${V('d')} en km et ${V('t')} en h donnent ${V('v')} en km/h ; ${V('d')} en m et ${V('t')} en s donnent ${V('v')} en m/s.</p>` },
        { t: 'ex', titre: 'Calculer une vitesse', html: `<p>Un TGV parcourt 465 km en 1 h 30 min. 1 h 30 min = 1,5 h, donc ${V('v')} = ${frac(465, '1,5')} = 310 km/h.</p>` },
        { t: 'ex', titre: 'Calculer une durée', html: `<p>Un cycliste roule à 24 km/h. Pour 18 km : ${V('t')} = ${frac(18, 24)} = 0,75 h = 45 min, car 0,75 × 60 = 45.</p>` },
        { t: 'att', titre: 'aux durées !', html:
          `<p>Les durées ne sont pas décimales : 1 h = 60 min et 1 min = 60 s.</p>
           <p>2 h 15 min = 2,25 h, car 15 min = ${frac(15, 60)} h = 0,25 h. Mais 1,2 h = 1 h 12 min, car 0,2 × 60 = 12.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Débit', court: 'Débit',
      blocs: [
        { t: 'ex', titre: 'La baignoire qui déborde', html:
          duo(cuve({ V: '180 L', D: '15 L/min' }), '<p>Le robinet laisse couler 15 litres chaque minute. La baignoire contient 180 litres : elle est pleine en 180 ÷ 15 = 12 minutes.</p><p>Le volume écoulé par unité de temps (15 L/min) s’appelle le <strong>débit</strong>.</p>') },
        { t: 'prop', titre: 'Formule', html:
          `<p>Si un volume ${V('V')} s’écoule pendant une durée ${V('t')}, le débit ${V('D')} est :</p>${trio('D', 'V', 't')}
           <p>Unités courantes : L/min, L/s, m³/h. On parle aussi de débit de données (Mo/s).</p>` },
        { t: 'ex', titre: 'Remplir une piscine', html: `<p>Une piscine gonflable de 6 m³ est remplie avec un tuyau de débit 20 L/min.</p><p>6 m³ = 6 000 L, donc ${V('t')} = ${frac('6 000', 20)} = 300 min = 5 h.</p>` },
        { t: 'ret', titre: '', html: `<p>1 m³ = 1 000 L. Avant de calculer, mets le volume dans l’unité du débit.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Conversions d’unités composées', court: 'Conversions',
      blocs: [
        { t: 'ex', titre: 'Le guépard contre la voiture', html:
          `<p>Un guépard court à 30 m/s, une voiture roule à 110 km/h. Lequel est le plus rapide ? En 1 h = 3 600 s, le guépard parcourrait 30 × 3 600 = 108 000 m = 108 km : il court à 108 km/h, presque aussi vite que la voiture !</p>` },
        { t: 'meth', titre: 'Convertir une vitesse', html:
          `<p>On remplace chaque unité par son équivalent, puis on calcule.</p><p class="c-big">1 km/h = ${frac('1 000 m', '3 600 s')} = ${frac(1, '3,6')} m/s</p>
           <p>• Des km/h aux m/s, on <strong>divise par 3,6</strong>.</p><p>• Des m/s aux km/h, on <strong>multiplie par 3,6</strong>.</p>` },
        { t: 'ex', titre: '90 km/h en m/s', html: `${chaine(['90 km en 1 h', '90 000 m en 3 600 s', '25 m en 1 s'])}<p>90 km/h = ${frac(90, '3,6')} m/s = 25 m/s.</p><p>Usain Bolt : 10,4 m/s = 10,4 × 3,6 ≈ 37,4 km/h.</p>` },
        { t: 'ex', titre: '12 L/min en m³/h', html: `${chaine(['12 L en 1 min', '720 L en 60 min', '0,72 m³ en 1 h'])}<p>12 L/min = 720 L/h = 0,72 m³/h.</p>` }
      ]
    }
  ];
})(window.MJ);
