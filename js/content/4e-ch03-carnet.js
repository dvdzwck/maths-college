/* Carnet de cours du chapitre 3 de 4e « Racine carrée ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Carrés parfaits, II. La racine carrée d'un nombre positif, III. Racine carrée et géométrie. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch03'];
  const { frac } = MJ.U;
  const { R, v, PARFAITS, carre, disque, mosaique, axe, socrate, ecran, duo } = MJ.Rac;
  const a = v('a'), r = v('r'), A = v('A');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Carrés parfaits', court: 'Carrés parfaits',
      blocs: [
        { t: 'ex', titre: 'La mosaïque', html: duo(mosaique(5),
          `<p>Pour un carré de 5 carreaux de côté, il faut 5 × 5 = 5² = <strong>25</strong> carreaux.</p><p>Avec 27 carreaux, impossible de faire un carré sans en laisser de côté.</p>`) },
        { t: 'def', titre: 'Carré d’un nombre, carré parfait', html:
          `<p>• Le <strong>carré</strong> d’un nombre ${a} est ${a}² = ${a} × ${a}.</p><p>• Un <strong>carré parfait</strong> est le carré d’un nombre entier.</p>` },
        { t: 'ret', titre: 'À connaître par cœur', html:
          `<div class="rm-table">${PARFAITS.map((p, i) => `<span><small>${i + 1}²</small><b>${p}</b></span>`).join('')}</div>` },
        { t: 'att', titre: 'Les pièges', html:
          `<p>• 6² = 6 × 6 = 36, et non 6 × 2 = 12.</p><p>• 0,3² = 0,3 × 0,3 = 0,09.</p><p>• (−7)² = (−7) × (−7) = 49 : le carré d’un nombre est toujours <strong>positif</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La racine carrée d’un nombre positif', court: 'Racine carrée',
      blocs: [
        { t: 'ex', titre: 'Doubler un carré', html: duo(socrate(),
          `<p>Le carré violet est formé de 4 demi-carrés de 1 m de côté : son aire est 2 m². Combien mesure son côté ?</p><p>Aucun nombre décimal ne convient. On invente une nouvelle écriture : ${R(2)}.</p>`) },
        { t: 'def', titre: 'Racine carrée', html:
          `<p>${a} est un nombre <strong>positif</strong>. La <strong>racine carrée</strong> de ${a}, notée ${R(a)}, est <strong>le nombre positif dont le carré est</strong> ${a}.</p>
           <p class="c-big">${R(a)} ⩾ 0 &nbsp; et &nbsp; (${R(a)})<sup>2</sup> = ${R(a)} × ${R(a)} = ${a}</p>` },
        { t: 'ex', titre: '', html:
          `<p>• ${R(81)} = 9 car 9 > 0 et 9² = 81.</p><p>• ${R(144)} = 12 ; ${R(0)} = 0 ; ${R(1)} = 1.</p><p>• ${R('0,25')} = 0,5 car 0,5² = 0,25.</p>
           <p>• ${R('7<sup>2</sup>')} = 7 ; ${R('(−5)<sup>2</sup>')} = ${R(25)} = 5.</p>` },
        { t: 'att', titre: '', html: `<p>${R('−16')} n’existe pas : aucun nombre n’a un carré négatif.</p>` },
        { t: 'meth', titre: 'Encadrer une racine carrée entre deux entiers consécutifs', html:
          `<p>1. On encadre ${a} entre deux carrés parfaits qui se suivent.</p><p>2. Des nombres positifs sont rangés dans le même ordre que leurs racines carrées : on conclut.</p>
           <p>25 < 30 < 36, donc ${R(25)} < ${R(30)} < ${R(36)}, c’est-à-dire <strong>5 < ${R(30)} < 6</strong>.</p>${axe(4, 7, [[Math.sqrt(30), 30]], true)}` },
        { t: 'ex', titre: '', html: `<p>• 4 < 7 < 9, donc 2 < ${R(7)} < 3.</p><p>• 100 < 110 < 121, donc 10 < ${R(110)} < 11.</p>` },
        { t: 'ret', titre: 'Valeur exacte ou valeur approchée ?', html:
          `${ecran(R(7), Math.sqrt(7))}<p>• ${R(7)} est la <strong>valeur exacte</strong> : on utilise le signe =.</p><p>• 2,65 est une <strong>valeur approchée</strong> au centième près : on utilise le signe ≈. On écrit ${R(7)} ≈ 2,65.</p>` },
        { t: 'att', titre: 'On arrondit seulement à la fin', html:
          `<p>Un carré d’aire 15 cm² a pour périmètre exact 4 × ${R(15)} cm, soit environ 15,5 cm.</p><p>Si on arrondit trop tôt : 4 × 3,9 = 15,6. Le résultat est faux au dixième près.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Racine carrée et géométrie', court: 'Géométrie',
      blocs: [
        { t: 'ex', titre: 'Agrandir une affiche carrée', html:
          `<p>Une affiche carrée a une aire de 1 m². On veut une aire 3 fois plus grande. Faut-il tripler le côté ? Non : le nouveau côté est ${R(3)} ≈ 1,73 m.</p><p>Pour multiplier l’aire par 3, il faut multiplier les longueurs par ${R(3)}.</p>` },
        { t: 'prop', titre: 'Le côté d’un carré', html: duo(carre({ aire: 'A', rac: 'A' }), `<p>Un carré d’aire ${A} a pour côté ${R(A)}.</p><p>Un terrain carré de 900 m² a pour côté ${R(900)} = 30 m. Sa clôture mesure 4 × 30 = 120 m.</p>`) },
        { t: 'prop', titre: 'Le rayon d’un disque', html: duo(disque({ aire: 'A', r: 'r' }), `<p>Un disque d’aire ${A} et de rayon ${r} vérifie ${A} = π × ${r}², donc ${r}² = ${frac(A, 'π')} et ${r} = ${R(frac(A, 'π'))}.</p>`) },
        { t: 'ex', titre: 'La piste de danse', html:
          `<p>On veut une piste de danse ronde de 50 m². Son rayon vérifie ${r}² = ${frac(50, 'π')}, donc ${r} = ${R(frac(50, 'π'))} ≈ 3,99 m.</p><p>Contrôle : 3 × 4² = 48, c’est cohérent.</p>` }
      ]
    }
  ];
})(window.MJ);
