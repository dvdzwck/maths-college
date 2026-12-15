/* Carnet de cours du chapitre 9 de 3e « Fonctions affines et linéaires ».
   Un onglet par grande partie, sur le plan du cours de David ([cours]Fonctions affines et lineaires.tex) :
   I. Fonctions linéaires, II. Fonctions affines, III. Modéliser et comparer.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const { Repere } = MJ;
  const { nb } = MJ.Aff;
  const C = MJ.CONTENT['3e/ch09'];
  const G = (R, contenu) => `<div class="c-graph">${R.svg(contenu)}</div>`;
  const tab = (l1, l2, v1, v2) => `<table class="e-tab c-tab"><tr><th>${l1}</th>${v1.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>${l2}</th>${v2.map(v => `<td>${v}</td>`).join('')}</tr></table>`;

  /* Graphiques du cours */
  const gClem = (() => {
    const R = Repere({ xmin: 0, xmax: 4.5, ymin: 0, ymax: 11, ux: 44, uy: 15, sy: 2, gy: 1, gx: .5, xlabel: 'masse (kg)', ylabel: 'prix (€)', classe: 'c-geo-svg' });
    return G(R, R.droite(2.4, 0, { col: '#e5484d', x1: 0, x2: 4.4 }) + [[0, 0], [1, 2.4], [2, 4.8], [2.5, 6], [4, 9.6]].map(([x, y]) => R.point(x, y, { col: '#1d6fa3' })).join(''));
  })();
  const gLin = (() => {
    const R = Repere({ xmin: -3, xmax: 3, ymin: -4, ymax: 4, ux: 24, classe: 'c-geo-svg' });
    return G(R, R.droite(2, 0, { col: '#e5484d', nom: 'f(x) = 2x' }) + R.droite(-0.5, 0, { col: '#1d6fa3', nom: 'g(x) = −0,5x' }) + R.lecture(1, 2, '#e5484d') + R.point(1, 2, { col: '#e5484d', nom: '(1 ; 2)' }) + R.point(2, -1, { col: '#1d6fa3', nom: '(2 ; −1)', dy: 16 }));
  })();
  const gVelo = (() => {
    const R = Repere({ xmin: 0, xmax: 6.5, ymin: 0, ymax: 13, ux: 32, uy: 13, sy: 3, gx: 1, gy: 1, xlabel: 'durée (h)', ylabel: 'prix (€)', classe: 'c-geo-svg' });
    return G(R, R.droite(1.5, 3, { col: '#e5484d', x1: 0, x2: 6.4 }) + [[0, 3], [1, 4.5], [2, 6], [4, 9], [6, 12]].map(([x, y]) => R.point(x, y, { col: '#1d6fa3' })).join(''));
  })();
  const gAff1 = (() => {
    const R = Repere({ xmin: -1, xmax: 4, ymin: -2, ymax: 5, ux: 26, classe: 'c-geo-svg' });
    return G(R, R.droite(2, -1, { col: '#e5484d', nom: 'f(x) = 2x − 1' }) + R.escalier(1, 2, -1, '#1d6fa3') + R.point(0, -1, { col: '#2f9a5a', nom: 'b = −1', dx: 6, dy: 14 }));
  })();
  const gAff2 = (() => {
    const R = Repere({ xmin: -1, xmax: 4, ymin: -2, ymax: 5, ux: 26, classe: 'c-geo-svg' });
    return G(R, R.droite(-1, 3, { col: '#1d6fa3', nom: 'g(x) = −x + 3' }) + R.escalier(1, -1, 3, '#e5484d') + R.point(0, 3, { col: '#2f9a5a', nom: 'b = 3', dx: 6, dy: -6 }));
  })();
  const gStream = (() => {
    const R = Repere({ xmin: 0, xmax: 25, ymin: 0, ymax: 13, ux: 9.6, uy: 13, sx: 5, sy: 2, gx: 5, gy: 2, xlabel: 'films', ylabel: 'prix (€)', classe: 'c-geo-svg' });
    const xi = 40 / 3;
    return G(R, R.droite(0.5, 0, { col: '#e5484d', nom: 'A' }) + R.droite(0.2, 4, { col: '#1d6fa3', nom: 'B' }) + R.lecture(xi, 0.5 * xi, '#7048e8') + R.point(xi, 0.5 * xi, { col: '#7048e8' }));
  })();

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Fonctions linéaires', court: 'Linéaires',
      blocs: [
        { t: 'ex', titre: 'Situation : les clémentines du marché', html:
          `<p>Les clémentines sont vendues 2,40 € le kilogramme. On note x la masse achetée (en kg) et p(x) le prix payé (en €).</p>
           ${tab('Masse x (kg)', 'Prix p(x) (€)', ['1', '2', '2,5', '4', 'x'], ['2,40', '4,80', '6', '9,60', '2,4 × x'])}
           <p>On passe toujours de la masse au prix en <strong>multipliant par 2,4</strong> : c’est un tableau de <strong>proportionnalité</strong>.
           Le prix est donné par <strong>p(x) = 2,4x</strong> : p est une <strong>fonction linéaire</strong>.</p>` },
        { t: 'def', titre: 'Fonction linéaire', html:
          `<p>Soit a un nombre. La fonction f définie par <strong>f(x) = ax</strong> est une <strong>fonction linéaire</strong> de coefficient a.</p>
           <p>Une fonction linéaire modélise une situation de <strong>proportionnalité</strong> : a est le coefficient de proportionnalité.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>f(x) = 3x est linéaire de coefficient 3 ; g(x) = −0,5x est linéaire de coefficient −0,5 ; h(x) = <span class="frac"><span>x</span><span>4</span></span> est linéaire de coefficient <span class="frac"><span>1</span><span>4</span></span>.<br>
           k(x) = 2x + 1 et m(x) = x² ne sont <strong>pas</strong> linéaires.<br>
           Augmenter un prix de 20 % revient à le multiplier par 1,2 (le <strong>coefficient multiplicateur</strong>) : x ↦ 1,2x. Une baisse de 15 % correspond à x ↦ 0,85x.<br>
           Image de −4 par f : f(−4) = 3 × (−4) = −12. Antécédent de 21 par f : 3x = 21, donc x = 7.</p>` },
        { t: 'prop', titre: 'Représentation graphique', html:
          `<div class="c-fig">${gClem}
           <p>Les points du tableau des clémentines sont <strong>alignés</strong> sur une droite qui passe par l’<strong>origine</strong> (pour 0 kg, on paie 0 €).</p></div>
           <p>La représentation graphique d’une fonction linéaire x ↦ ax est une <strong>droite qui passe par l’origine</strong> du repère.
           Le nombre a est le <strong>coefficient directeur</strong> : quand x augmente de 1, f(x) augmente de a.</p>` },
        { t: 'ex', titre: 'Exemples graphiques', html:
          `<div class="c-fig">${gLin}
           <p>f(x) = 2x : a = 2 &gt; 0, la droite <strong>monte</strong> ; elle passe par O et par (1 ; 2).<br>
           g(x) = −0,5x : a = −0,5 &lt; 0, la droite <strong>descend</strong> ; elle passe par O et par (2 ; −1).<br>
           Pour tracer la droite, il suffit de l’origine et d’un autre point, par exemple (1 ; a).</p></div>` },
        { t: 'meth', titre: 'Déterminer une fonction linéaire', html:
          `<p>f est linéaire et f(4) = 10. Alors f(x) = ax avec 4a = 10, donc a = <span class="frac"><span>10</span><span>4</span></span> = 2,5 : <strong>f(x) = 2,5x</strong>.<br>
           Antécédent de −7,5 : on résout 2,5x = −7,5, donc x = −3.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Fonctions affines', court: 'Affines',
      blocs: [
        { t: 'ex', titre: 'Situation : la location de vélo', html:
          `<p>Un loueur demande 3 € de frais fixes, puis 1,50 € par heure. On note x le nombre d’heures et p(x) le prix (en €).</p>
           ${tab('Durée x (h)', 'Prix p(x) (€)', ['1', '2', '4', '6', 'x'], ['4,50', '6', '9', '12', '1,5 × x + 3'])}
           <p>Ce n’est <strong>pas</strong> un tableau de proportionnalité : 4 h ne coûtent pas le double de 2 h (9 ≠ 2 × 6).
           Le prix a une <strong>partie variable</strong> (1,5x) et une <strong>partie fixe</strong> (3 €) : <strong>p(x) = 1,5x + 3</strong> est une <strong>fonction affine</strong>.</p>` },
        { t: 'def', titre: 'Fonction affine', html:
          `<p>Soient a et b deux nombres. La fonction f définie par <strong>f(x) = ax + b</strong> est une <strong>fonction affine</strong>.</p>
           <p>Si b = 0, f(x) = ax : une fonction linéaire est une fonction affine particulière.<br>
           Si a = 0, f(x) = b : la fonction est <strong>constante</strong>.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>f(x) = 3x − 5 (a = 3, b = −5) ; g(x) = 7 − 2x (a = −2, b = 7) ; h(x) = 4 (a = 0, b = 4).<br>
           k(x) = <span class="frac"><span>3</span><span>x</span></span> + 1 et m(x) = x² − 1 ne sont <strong>pas</strong> affines.<br>
           Image de −2 par f : f(−2) = 3 × (−2) − 5 = −11. Antécédent de 10 : 3x − 5 = 10, donc 3x = 15 et x = 5.</p>` },
        { t: 'prop', titre: 'Représentation graphique', html:
          `<div class="c-fig">${gVelo}
           <p>Les points du loueur sont encore <strong>alignés</strong>, mais la droite <strong>ne passe pas par l’origine</strong> : elle coupe l’axe des ordonnées à 3, le prix fixe.</p></div>
           <p>La représentation graphique de x ↦ ax + b est une <strong>droite</strong>.<br>
           <strong>b</strong> est l’<strong>ordonnée à l’origine</strong> : la droite coupe l’axe des ordonnées au point (0 ; b).<br>
           <strong>a</strong> est le <strong>coefficient directeur</strong> : quand x augmente de 1, y varie de a.<br>
           Si a &gt; 0 la droite monte, si a &lt; 0 elle descend, si a = 0 elle est horizontale.</p>` },
        { t: 'meth', titre: 'Lire graphiquement a et b', html:
          `<div class="c-fig c-fig2">${gAff1}${gAff2}</div>
           <p>1. On lit <strong>b</strong> là où la droite coupe l’axe des ordonnées.<br>
           2. On part d’un point de la droite, on avance de <strong>1</strong> vers la droite, et on compte de combien il faut monter (ou descendre) pour retrouver la droite : c’est <strong>a</strong>.</p>` },
        { t: 'prop', titre: 'Proportionnalité des accroissements', html:
          `<p>Si f(x) = ax + b, alors pour deux nombres distincts x₁ et x₂ :</p>
           <p class="c-big">a = <span class="frac"><span>f(x₂) − f(x₁)</span><span>x₂ − x₁</span></span></p>
           <p>Puis on trouve b en remplaçant x par x₁ dans f(x₁) = ax₁ + b.</p>` },
        { t: 'ex', titre: 'Déterminer une fonction affine à partir de deux points', html:
          `<p>f est affine, f(2) = 7 et f(5) = 16.<br>
           Coefficient directeur : a = <span class="frac"><span>16 − 7</span><span>5 − 2</span></span> = <span class="frac"><span>9</span><span>3</span></span> = 3.<br>
           Ordonnée à l’origine : 3 × 2 + b = 7, donc b = 1. Conclusion : <strong>f(x) = 3x + 1</strong>.<br>
           Vérification : f(5) = 3 × 5 + 1 = 16 ✔</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Modéliser et comparer', court: 'Comparer',
      blocs: [
        { t: 'ex', titre: 'Situation : deux offres de streaming', html:
          `<div class="c-fig">${gStream}
           <p><strong>Offre A :</strong> 0,50 € par film : A(x) = 0,5x (linéaire).<br>
           <strong>Offre B :</strong> 4 € par mois, puis 0,20 € par film : B(x) = 0,2x + 4 (affine).</p></div>
           <p>Les droites se coupent quand 0,5x = 0,2x + 4, soit 0,3x = 4 et x ≈ 13,3.<br>
           Jusqu’à 13 films, l’offre A est moins chère ; à partir de 14 films, l’offre B est moins chère.</p>` },
        { t: 'meth', titre: 'Modéliser une situation', html:
          `<p>1. On repère la <strong>partie fixe</strong> (abonnement, prise en charge, frais d’inscription) : c’est <strong>b</strong>.<br>
           2. On repère ce qu’on paie <strong>pour chaque unité</strong> (par film, par km, par séance) : c’est <strong>a</strong>.<br>
           3. On écrit p(x) = ax + b. S’il n’y a pas de partie fixe, la fonction est linéaire : p(x) = ax.</p>
           <p>Exemple : un taxi facture 2,80 € de prise en charge puis 1,60 € par km : p(x) = 1,6x + 2,8.</p>` },
        { t: 'meth', titre: 'Comparer deux offres', html:
          `<p><strong>Par le calcul :</strong> on calcule le prix de chaque offre pour la quantité voulue, ou on résout A(x) = B(x) pour trouver où elles coûtent pareil.<br>
           <strong>Par le graphique :</strong> l’offre la moins chère est celle dont la droite est <strong>en dessous</strong> de l’autre. Le point d’intersection marque le changement.</p>` },
        { t: 'ret', titre: 'L’essentiel du chapitre', html:
          `<p><strong>Linéaire</strong> : f(x) = ax, proportionnalité, droite passant par l’origine.<br>
           <strong>Affine</strong> : f(x) = ax + b, droite qui coupe l’axe des ordonnées en b.<br>
           <strong>a</strong> (coefficient directeur) : quand x augmente de 1, f(x) varie de a ; a = <span class="frac"><span>f(x₂) − f(x₁)</span><span>x₂ − x₁</span></span>.<br>
           <strong>b</strong> (ordonnée à l’origine) : b = f(0).</p>` }
      ]
    }
  ];
})(window.MJ);
