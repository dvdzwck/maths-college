/* Carnet de cours du chapitre 7 de 4e « Calcul littéral ».
   Source : la leçon de David « [cours]Calcul litteral.pdf » (Drive, Mes cours de collège / 4e). Le carnet suit son plan, ses situations et ses exemples :
   I. Sommes et produits, II. Développer, III. Factoriser, IV. Démontrer avec le calcul littéral. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch07'];
  const { aire } = MJ.Dist;
  const v = l => `<em>${l}</em>`;
  const [a, b, k, x] = ['a', 'b', 'k', 'x'].map(v);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Sommes et produits', court: 'Sommes, produits',
      blocs: [
        { t: 'ex', titre: 'Deux façons de compter les carreaux', html:
          `<div class="nj-cote-a-cote">${aire({ haut: ['3', x], gauche: ['3'], cases: [['9', `3${x}`]], classe: 'oc-aire oc-aire-carnet', larg: [90, 130] })}
           <div><p>Une salle est formée d’un carré de 3 m sur 3 m, prolongé par une partie de 3 m sur ${x} m.</p>
           <p>Lou ajoute deux aires : 3 × 3 + 3 × ${x} = <strong>9 + 3${x}</strong>. C’est une <strong>somme</strong>.</p>
           <p>Tim voit un seul rectangle : <strong>3 × (3 + ${x})</strong>. C’est un <strong>produit</strong>. Les deux expressions sont égales.</p></div></div>` },
        { t: 'meth', titre: 'Somme ou produit ?', html:
          `<p>La nature d’une expression est donnée par la <strong>dernière opération à effectuer</strong> selon les priorités.</p>
           <p>• Une addition (ou une soustraction) : c’est une <strong>somme</strong> (ou une différence) de <strong>termes</strong>.<br>
           • Une multiplication : c’est un <strong>produit</strong> de <strong>facteurs</strong>.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>3${x} + 12 est la <strong>somme</strong> des termes 3${x} et 12.<br>3(${x} + 4) est le <strong>produit</strong> des facteurs 3 et ${x} + 4.<br>
           5${x}(2 − ${x}) est un produit. &nbsp; 5${x} × 2 − ${x} est une différence.</p>` },
        { t: 'meth', titre: 'Réduire', html:
          `<p>• Dans une <strong>somme</strong>, on regroupe les termes en ${x}², les termes en ${x} et les nombres.<br>
           • Dans un <strong>produit</strong>, on multiplie les nombres entre eux et les lettres entre elles. Rappel : ${x} × ${x} = ${x}².</p>` },
        { t: 'ex', titre: 'Réduire', html:
          `<p>A = 5${x}² − 3${x} + 4 − 2${x}² + 8${x} − 9 = <strong>3${x}² + 5${x} − 5</strong><br>
           B = 4${x} × (−3${x}) = <strong>−12${x}²</strong><br>C = 7${x} − ${x} = <strong>6${x}</strong></p>` },
        { t: 'att', titre: '', html: `<p>3${x}² + 5${x} ne se réduit pas : ${x}² et ${x} ne sont pas de même nature, comme des pommes et des poires.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Développer', court: 'Développer',
      blocs: [
        { t: 'ex', titre: 'Le menu du centre aéré', html:
          `<p>Chaque enfant reçoit un sandwich à 3 € et une boisson à ${x} €. Pour 12 enfants :</p>
           <p>• 12 menus : 12 × (3 + ${x}) ;<br>• tous les sandwichs, puis toutes les boissons : 12 × 3 + 12 × ${x}.</p>
           <p>12(3 + ${x}) = <strong>36 + 12${x}</strong> : le facteur 12 se « distribue » à chaque terme.</p>` },
        { t: 'prop', titre: 'Distributivité', html:
          `<p>Quels que soient les nombres relatifs ${k}, ${a} et ${b} :</p>
           <p class="c-big">${k} × (${a} + ${b}) = ${k} × ${a} + ${k} × ${b}</p><p class="c-big">${k} × (${a} − ${b}) = ${k} × ${a} − ${k} × ${b}</p>` },
        { t: 'def', titre: 'Développer', html: `<p><strong>Développer</strong>, c’est transformer un <strong>produit</strong> en une <strong>somme</strong> (ou une différence).</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<p>D = 3(4${x} − 2) = 3 × 4${x} − 3 × 2 = <strong>12${x} − 6</strong><br>
           E = 3${x}(4 + 8${x}) = <strong>12${x} + 24${x}²</strong><br>F = −5(${x} − 7) = <strong>−5${x} + 35</strong><br>
           G = 17${x} + 4${x}(5 − ${x}) = 17${x} + 20${x} − 4${x}² = <strong>−4${x}² + 37${x}</strong></p>` },
        { t: 'att', titre: 'Un signe − devant une parenthèse', html:
          `<p>Il revient à multiplier par −1 : on change le signe de <strong>tous</strong> les termes de la parenthèse.</p>
           <p class="c-big">8 − (3${x} − 5) = 8 − 3${x} + 5 = 13 − 3${x}</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Factoriser', court: 'Factoriser',
      blocs: [
        { t: 'ex', titre: 'Le calcul éclair', html:
          `<p>Comment calculer de tête 37 × 13 + 37 × 87 ? On a 13 fois 37, plus 87 fois 37, donc 100 fois 37 :</p>
           <p class="c-big">37 × 13 + 37 × 87 = 37 × (13 + 87) = 3 700</p><p>On a utilisé la distributivité à l’envers.</p>` },
        { t: 'prop', titre: 'Distributivité, dans l’autre sens', html:
          `<p>Quels que soient les nombres relatifs ${k}, ${a} et ${b} :</p>
           <p class="c-big">${k} × ${a} + ${k} × ${b} = ${k} × (${a} + ${b})</p><p class="c-big">${k} × ${a} − ${k} × ${b} = ${k} × (${a} − ${b})</p>` },
        { t: 'def', titre: 'Factoriser', html:
          `<p><strong>Factoriser</strong>, c’est transformer une <strong>somme</strong> (ou une différence) en un <strong>produit</strong>. Le nombre ${k}, présent dans chaque terme, s’appelle le <strong>facteur commun</strong>.</p>` },
        { t: 'ex', titre: 'Faire apparaître le facteur commun', html:
          `<p>H = 12${x} − 30 = 6 × 2${x} − 6 × 5 = <strong>6(2${x} − 5)</strong><br>
           I = 15${x}² + 18${x} = 3${x} × 5${x} + 3${x} × 6 = <strong>3${x}(5${x} + 6)</strong><br>
           J = 27${x}² + 3 = 3 × 9${x}² + 3 × 1 = <strong>3(9${x}² + 1)</strong></p>` },
        { t: 'att', titre: '', html: `<p>Ne pas oublier le 1 ! On vérifie toujours en redéveloppant.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Démontrer avec le calcul littéral', court: 'Démontrer',
      blocs: [
        { t: 'ex', titre: 'Le tour de magie', html:
          `<p>« Pense à un nombre. Ajoute 5. Multiplie le résultat par 2. Enlève 4. Divise par 2. Enlève le nombre du départ. Tu obtiens… 3 ! »</p>
           <p>On note ${x} le nombre pensé : ${x} → ${x} + 5 → 2(${x} + 5) → 2(${x} + 5) − 4 = 2${x} + 6 → ${x} + 3 → <strong>3</strong>.</p>
           <p>Le résultat est 3 <strong>quel que soit</strong> le nombre choisi au départ. C’est démontré !</p>` },
        { t: 'att', titre: '', html: `<p>Des exemples, même nombreux, ne prouvent rien : il y a une infinité de nombres.</p>` },
        { t: 'meth', titre: 'Prouver ou réfuter', html:
          `<p>• Pour prouver que deux expressions sont <strong>toujours égales</strong>, on les transforme (développer, réduire) jusqu’à obtenir la même écriture.<br>
           • Pour prouver qu’elles ne sont <strong>pas toujours égales</strong>, un seul <strong>contre-exemple</strong> suffit.</p>` },
        { t: 'ex', titre: 'Comparer deux programmes', html:
          `<p>Programme A : choisir un nombre, le tripler, puis ajouter 15.<br>Programme B : choisir un nombre, lui ajouter 5, puis multiplier par 3.</p>
           <p>Avec le nombre ${x} : A donne 3${x} + 15 et B donne 3(${x} + 5) = 3${x} + 15. Les deux programmes sont <strong>équivalents</strong>.</p>` },
        { t: 'ex', titre: 'Un contre-exemple', html:
          `<p>(${x} + 3)² et ${x}² + 9 ne sont pas toujours égales : pour ${x} = 1, on trouve 16 et 10.</p>` }
      ]
    }
  ];
})(window.MJ);
