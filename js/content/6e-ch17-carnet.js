/* Carnet de cours du chapitre 17 de 6e « Repérage sur une demi-droite graduée ».
   Source : la leçon de David « [cours]Reperage sur une demi-droite graduee.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan et ses exemples : I. Vocabulaire, II. Lire une abscisse, III. Placer un point,
   IV. Zoomer pour intercaler, V. Distance entre deux points.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch17'];
  const { q, axe, loupe, systeme } = MJ.Grad, { frac } = MJ.U;
  const fl = t => `<p class="et-note">→ ${t}</p>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vocabulaire', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'La règle graduée', html:
          `<p>Une règle est une demi-droite graduée : le 0 est le point de départ, et chaque centimètre est partagé en 10 millimètres.</p>
           ${fl('Pour repérer un point, on indique sa distance à l’origine dans l’unité choisie.')}` },
        { t: 'def', titre: 'Demi-droite graduée', html:
          `<p>Une <strong>demi-droite graduée</strong> est une demi-droite sur laquelle on a choisi :</p>
           <ul><li>une <strong>origine</strong> O, le point d’abscisse 0 ;</li><li>une <strong>unité de longueur</strong>, reportée régulièrement à partir de l’origine.</li></ul>
           <p>Chaque point est repéré par un nombre, son <strong>abscisse</strong>. On écrit A(3) pour « le point A d’abscisse 3 ».</p>
           ${axe({ ...systeme(q(0), q(1), 5, 1), points: [{ i: 0, nom: 'O' }, { i: 3, nom: 'A' }], bonds: [{ de: 0, a: 1, texte: 'unité' }] })}` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Lire une abscisse', court: 'Lire',
      blocs: [
        { t: 'meth', html:
          `<ol><li>On cherche deux graduations dont on connaît les abscisses.</li>
           <li>On compte le nombre d’intervalles entre elles, et on en déduit la valeur d’<strong>un intervalle</strong> (le « pas »).</li>
           <li>On compte les intervalles jusqu’au point.</li></ol>` },
        { t: 'ex', titre: 'Avec des entiers', html:
          `${axe({ ...systeme(q(0), q(2), 10, 5), points: [{ i: 3, nom: 'A' }, { i: 8, nom: 'B' }] })}
           <p>Entre 0 et 10, il y a 5 intervalles : un intervalle vaut 10 ÷ 5 = 2. Donc A(6) et B(16).</p>` },
        { t: 'ex', titre: 'Avec des décimaux', html:
          `${axe({ ...systeme(q(3), q(1, 10), 10, 10), points: [{ i: 2, nom: 'C' }, { i: 7, nom: 'D' }] })}
           <p>Entre 3 et 4, il y a 10 intervalles : un intervalle vaut 0,1. Donc C(3,2) et D(3,7).</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Placer un point', court: 'Placer',
      blocs: [
        { t: 'ex', titre: 'Placer M(1,5), N(2,25) et P(0,75)', html:
          `${axe({ ...systeme(q(0), q(1, 4), 12, 4), points: [{ i: 6, nom: 'M' }, { i: 9, nom: 'N' }, { i: 3, nom: 'P' }] })}
           <p>L’unité est partagée en 4 : un intervalle vaut 0,25. M est à 6 intervalles de O, N à 9, P à 3.</p>` },
        { t: 'meth', titre: 'Placer une fraction', html:
          `<p>Pour placer ${frac('<i>a</i>', '<i>b</i>')}, on partage l’unité en <i>b</i> parts égales et on compte <i>a</i> parts à partir de l’origine.</p>` },
        { t: 'ex', titre: 'Deux tiers et sept tiers', html:
          `${axe({ ...systeme(q(0), q(1, 3), 9, 3), points: [{ i: 2, nom: 'Q' }, { i: 7, nom: 'R' }] })}
           <p>Q a pour abscisse ${frac(2, 3)} et R a pour abscisse ${frac(7, 3)}.</p>
           <p>${frac(7, 3)} = 2 + ${frac(1, 3)} : R est à un tiers d’unité après la graduation 2.</p>` },
        { t: 'ret', titre: 'Choisir une graduation', html:
          `<p>Pour placer plusieurs nombres, on choisit une unité (et un partage de l’unité) qui permet de tous les placer précisément, et qui tient sur la feuille.</p>` },
        { t: 'ex', titre: 'Un demi, un tiers et cinq sixièmes', html:
          `<p>Pour placer ${frac(1, 2)}, ${frac(1, 3)} et ${frac(5, 6)}, on partage l’unité en 6, car ${frac(1, 2)} = ${frac(3, 6)} et ${frac(1, 3)} = ${frac(2, 6)}.</p>
           <p>Avec 1 unité = 6 cm, chaque sixième mesure 1 cm.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Zoomer pour intercaler', court: 'Zoomer',
      blocs: [
        { t: 'ex', titre: 'Le chronométrage', html:
          `<p>Au 50 m nage libre, Léa a nagé en 32,4 s et Inès en 32,5 s. Où placer Zoé, qui a nagé en 32,46 s ?</p>
           ${fl('Il faut « zoomer » entre 32,4 et 32,5 en partageant cet intervalle en 10.')}` },
        { t: 'prop', html:
          `<p>Entre deux nombres décimaux, on peut toujours en intercaler d’autres. On « zoome » en partageant un intervalle en 10 : on passe des unités aux dixièmes, puis des dixièmes aux centièmes…</p>` },
        { t: 'ex', titre: 'La loupe', html:
          `${loupe(systeme(q(32), q(1, 10), 10, 10), 4, { ...systeme(q(324, 10), q(1, 100), 10, 10), points: [{ i: 6, nom: 'Z' }] })}
           <p>Z a pour abscisse 32,46 : on a 32,4 &lt; 32,46 &lt; 32,5.</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Distance entre deux points', court: 'Distance',
      blocs: [
        { t: 'prop', html:
          `<p>Sur une demi-droite graduée, la distance entre deux points est la <strong>différence</strong> entre la plus grande et la plus petite abscisse.</p>` },
        { t: 'ex', titre: 'La randonnée', html:
          `${axe({ ...systeme(q(0), q(1), 10, 2), points: [{ i: 3, nom: 'A' }, { i: 8.5, nom: 'B' }], bonds: [{ de: 3, a: 8.5, texte: '8,5 − 3 = 5,5' }] })}
           <p>Le refuge A est au km 3 et le lac B au km 8,5. Distance AB = 8,5 − 3 = 5,5 km.</p>` }
      ]
    }
  ];
})(window.MJ);
