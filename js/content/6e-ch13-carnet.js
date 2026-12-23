/* Carnet de cours du chapitre 13 de 6e « Unités de longueur, de masse et de contenance ».
   Source : la leçon de David « [cours]Unites de longueur, de masse et de contenance » (Drive, Mes cours de collège, 6e).
   Le carnet suit son plan, ses situations et ses exemples : I. Les longueurs, II. Les masses, III. Les contenances,
   IV. Choisir une unité, estimer un ordre de grandeur. */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch13'];
  const { tableau } = MJ.Uni;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Les longueurs', court: 'Longueurs',
      blocs: [
        { t: 'ex', titre: 'La course d’orientation', html: '<p>Lors d’une course d’orientation, le parcours mesure 2,4 km. Sur la carte, la distance entre deux balises est de 8 cm, et la boussole a une aiguille de 35 mm.</p><p class="zo-q">→ On choisit l’unité <strong>adaptée</strong> à ce qu’on mesure.</p>' },
        { t: 'def', titre: 'Les unités de longueur', html:
          `<p>L’unité principale de longueur est le <strong>mètre</strong> (m). Chaque unité vaut <strong>10 fois</strong> l’unité située juste à sa droite dans le tableau :</p>${tableau('L', [])}
           <p class="c-big">1 km = 1 000 m<br>1 m = 10 dm = 100 cm = 1 000 mm<br>1 cm = 10 mm</p>` },
        { t: 'meth', titre: 'Le tableau de conversion', html:
          '<ul><li>On place le chiffre des <strong>unités</strong> du nombre dans la colonne de l’unité de départ, un chiffre par colonne.</li><li>On place la virgule juste après la colonne de l’unité d’<strong>arrivée</strong>, en complétant par des 0 si besoin.</li></ul>' },
        { t: 'ex', titre: 'Convertir 2,4 km en m, 35 mm en cm et 8 cm en m', html:
          `${tableau('L', [[2400, 'km', 'm'], [35000, 'mm', 'cm'], [8000, 'cm', 'm']], false)}<p>2,4 km = 2 400 m &nbsp; ; &nbsp; 35 mm = 3,5 cm &nbsp; ; &nbsp; 8 cm = 0,08 m</p>` },
        { t: 'prop', titre: 'Multiplier ou diviser ?', html:
          `<ul><li>Pour passer à une unité <strong>plus petite</strong>, on <strong>multiplie</strong> par 10, 100, 1 000…</li><li>Pour passer à une unité <strong>plus grande</strong>, on <strong>divise</strong> par 10, 100, 1 000…</li></ul>
           <p>4,7 m = 4,7 × 100 cm = 470 cm &nbsp; ; &nbsp; 1 250 m = 1 250 ÷ 1 000 km = 1,25 km</p>` },
        { t: 'ex', titre: 'Le saut en longueur', html: '<p>Zoé a sauté 3,2 m et Malik 315 cm. Qui a sauté le plus loin ?</p><p class="zo-q">→ 3,2 m = 320 cm. Comme 320 &gt; 315, c’est Zoé.</p>' },
        { t: 'prop', titre: 'Comparer et calculer', html: '<p>Pour <strong>comparer</strong>, <strong>additionner</strong> ou <strong>soustraire</strong> des longueurs, on les exprime d’abord dans la <strong>même unité</strong>.</p><p>1,5 km + 650 m = 1 500 m + 650 m = 2 150 m</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les masses', court: 'Masses',
      blocs: [
        { t: 'ex', titre: 'La balance de la cantine', html: '<p>Le cuisinier reçoit un sac de pommes de terre de 25 kg. Il pèse ensuite une pomme de 180 g. Le médecin scolaire, lui, prescrit un comprimé de 500 mg.</p><p class="zo-q">→ Pour les masses aussi, on adapte l’unité à l’objet mesuré.</p>' },
        { t: 'def', titre: 'Les unités de masse', html:
          `<p>L’unité principale de masse est le <strong>gramme</strong> (g). Le tableau fonctionne comme celui des longueurs :</p>${tableau('M', [])}
           <p class="c-big">1 kg = 1 000 g &nbsp; ; &nbsp; 1 g = 1 000 mg</p><p>Pour les grandes masses : 1 <strong>tonne</strong> (t) = 1 000 kg.</p>` },
        { t: 'ex', titre: 'Convertir 180 g en kg et 500 mg en g', html:
          `${tableau('M', [[180000, 'g', 'kg'], [500000, 'mg', 'g']], false)}<p>180 g = 0,18 kg &nbsp; ; &nbsp; 500 mg = 0,5 g &nbsp; ; &nbsp; 3,2 t = 3 200 kg</p>` },
        { t: 'att', titre: 'Plumes ou plomb ?', html: '<p>1 kg de plumes et 1 000 g de plomb ont la <strong>même masse</strong>, car 1 kg = 1 000 g !</p>' }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Les contenances', court: 'Contenances',
      blocs: [
        { t: 'ex', titre: 'Le goûter', html: '<p>Une bouteille de jus d’orange contient 1,5 L, une canette 33 cL, et une cuillère à café de sirop 5 mL.</p><p class="zo-q">→ La <strong>contenance</strong> d’un récipient est la quantité de liquide qu’il peut contenir.</p>' },
        { t: 'def', titre: 'Les unités de contenance', html:
          `<p>L’unité principale de contenance est le <strong>litre</strong> (L).</p>${tableau('C', [])}
           <p class="c-big">1 L = 10 dL = 100 cL = 1 000 mL<br>1 hL = 100 L</p>` },
        { t: 'ex', titre: 'Convertir 1,5 L en cL et 33 cL en L', html:
          `${tableau('C', [[1500, 'L', 'cL'], [33000, 'cL', 'L']], false)}<p>1,5 L = 150 cL &nbsp; ; &nbsp; 33 cL = 0,33 L</p>` },
        { t: 'ret', titre: 'Combien de canettes ?', html: '<p>Combien de canettes de 33 cL pour remplir la bouteille de 1,5 L ? On écrit tout en cL : 150 ÷ 33 ≈ 4,5. Il en faut un peu moins de 5.</p>' }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Choisir une unité, estimer un ordre de grandeur', court: 'Quelle unité ?',
      blocs: [
        { t: 'ex', titre: 'Vrai ou absurde ?', html: '<p>« Un éléphant pèse 5 kg », « La porte de la classe mesure 2 km », « Un verre contient 20 L ».</p><p class="zo-q">→ Ces phrases sont absurdes : il faut avoir en tête quelques mesures de référence.</p>' },
        { t: 'ret', titre: 'Repères à connaître', html:
          `<div class="zo-reperes"><div><h4>📏 Longueurs</h4><ul><li>épaisseur d’une pièce : 2 mm</li><li>largeur d’un doigt : 1 cm</li><li>hauteur d’une porte : 2 m</li><li>1 km : environ 12 min à pied</li></ul></div>
           <div><h4>⚖️ Masses</h4><ul><li>un trombone : 1 g</li><li>une plaquette de beurre : 250 g</li><li>un litre d’eau : 1 kg</li><li>une voiture : 1 t</li></ul></div>
           <div><h4>💧 Contenances</h4><ul><li>une cuillère à café : 5 mL</li><li>un verre : 20 cL</li><li>un seau : 10 L</li><li>une baignoire : 200 L</li></ul></div></div>` }
      ]
    }
  ];
})(window.MJ);
