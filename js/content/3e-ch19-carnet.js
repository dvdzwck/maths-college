/* Carnet de cours du chapitre 19 de 3e « Problèmes ouverts ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Démarche de résolution, II. Quel outil pour quel problème ?, III. Exemples rédigés.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch19'];
  const { frac } = MJ.U;
  const { ang, tri, enclos, ombre, poutre } = MJ.Vik;
  const duo = (dessin, texte) => `<div class="vk-duo">${dessin}<div>${texte}</div></div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Démarche de résolution', court: 'Démarche',
      blocs: [
        { t: 'ex', titre: 'Le détective', html:
          `<p>Un détective qui arrive sur une scène de crime ne se jette pas sur le premier suspect : il observe, note les indices, fait un plan des lieux, cherche la piste qui relie les indices au coupable, puis vérifie que son explication tient debout.</p>
           <p>Résoudre un problème ouvert, c’est pareil : il faut une <strong>démarche</strong> organisée. Aucune méthode n’est imposée, c’est à toi de la choisir et de la justifier.</p>` },
        { t: 'meth', titre: 'Les 5 étapes', html:
          `<p>1. <strong>Comprendre</strong> : relire l’énoncé, repérer la question, les données utiles (et inutiles).</p>
           <p>2. <strong>Schématiser</strong> : faire une figure à main levée codée, nommer les points, choisir une inconnue.</p>
           <p>3. <strong>Choisir un outil</strong> : quel théorème ou quelle méthode relie ce que je connais à ce que je cherche ?</p>
           <p>4. <strong>Calculer</strong> en rédigeant : on cite la propriété utilisée et on vérifie ses conditions.</p>
           <p>5. <strong>Contrôler et conclure</strong> : le résultat est-il vraisemblable ? On répond à la question par une phrase.</p>` },
        { t: 'ret', titre: 'au brevet', html: `<p>Toute trace de recherche, même incomplète, est prise en compte. Mieux vaut une démarche partielle et bien expliquée qu’une question laissée vide.</p>` },
        { t: 'ex', titre: 'Les trois premières étapes', html:
          duo(enclos({ L: '3x', l: 'x', centre: 'aire 48 m²', W: 220, H: 80 }), `<p>Un rectangle a une aire de 48 m² et sa longueur vaut le triple de sa largeur.</p><p><strong>Données utiles</strong> : l’aire, et le lien entre longueur et largeur. <strong>Figure</strong> : un rectangle. <strong>Inconnue</strong> : x, la largeur en mètres. La longueur est alors 3x.</p>`) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Quel outil pour quel problème ?', court: 'Outils',
      blocs: [
        { t: 'ex', titre: 'La boîte à outils', html: `<p>Un plombier ne sort pas son marteau pour serrer un écrou : il regarde le problème, puis choisit la bonne clé. Avant de calculer, on se demande : « Qu’est-ce que je sais ? Qu’est-ce que je cherche ? Quel outil relie les deux ? »</p>` },
        { t: 'prop', titre: 'Dans un triangle rectangle', html:
          duo(tri({ b: 3.5, h: 2.4, lab: { b: 'adjacent', h: 'opposé', c: 'hypoténuse', a: ' ' }, fs: 19 }),
            `<p>• Deux longueurs connues, on cherche la troisième : <strong>Pythagore</strong>.<br>BC² = AB² + AC²</p>
             <p>• Un angle aigu et une longueur connus, ou deux longueurs et on cherche un angle : <strong>trigonométrie</strong>.</p>
             <p>cos ${ang('B')} = ${frac('AB', 'BC')} &nbsp; sin ${ang('B')} = ${frac('AC', 'BC')} &nbsp; tan ${ang('B')} = ${frac('AC', 'AB')}</p>
             <p>• Pour prouver qu’un triangle est (ou n’est pas) rectangle : <strong>réciproque</strong> (ou contraposée) <strong>de Pythagore</strong>.</p>`) },
        { t: 'prop', titre: 'Avec deux droites parallèles', html:
          duo(MJ.Th.fig({ type: 'emb', n: { S: 'A', M: 'M', N: 'N', B: 'B', C: 'C' }, k: .45, rot: 0, sym: false, classe: 'vk-thal' }),
            `<p>Si les points A, M, B et A, N, C sont alignés et (MN) // (BC), alors, d’après le <strong>théorème de Thalès</strong> :</p>
             <p class="c-big">${frac('AM', 'AB')} = ${frac('AN', 'AC')} = ${frac('MN', 'BC')}</p>
             <p>Pour prouver que deux droites sont (ou ne sont pas) parallèles : <strong>réciproque</strong> (ou contraposée) <strong>de Thalès</strong>.</p>`) },
        { t: 'meth', titre: 'Quand on cherche une valeur inconnue', html:
          `<p>On <strong>choisit une inconnue</strong> x, on traduit l’énoncé par une <strong>équation</strong>, on la résout, puis on vérifie que la solution convient au problème : une longueur est positive, un nombre de personnes est entier…</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Exemples rédigés', court: 'Rédiger',
      blocs: [
        { t: 'ex', titre: 'La copie de brevet', html: `<p>Deux élèves trouvent le même résultat juste. L’un écrit seulement « 300 cm », l’autre explique sa démarche, cite l’outil et conclut par une phrase. Le correcteur donne beaucoup plus de points au second.</p>` },
        { t: 'ex', titre: 'La rampe d’accès', html:
          duo(tri({ b: 300, h: 15, forme: [5, 1.3], lien: 'planche', lab: { b: '?', h: '15 cm' }, fs: 19 }),
            `<p>Une rampe pour fauteuil roulant doit monter une marche de 15 cm. La norme impose une pente d’au plus 5 % (un angle d’environ 2,9°). Quelle longueur au sol faut-il prévoir ?</p>
             <p><strong>Démarche</strong> : une pente de 5 % signifie ${frac('hauteur', 'longueur au sol')} = 0,05. C’est la tangente de l’angle.</p>
             <p>Longueur au sol = ${frac(15, '0,05')} = 300 cm = 3 m.</p><p>Il faut au moins 3 m de rampe au sol : c’est beaucoup, ce qui explique les rampes en zigzag !</p><p><small>Schéma à main levée, pas à l’échelle.</small></p>`) },
        { t: 'ex', titre: 'Le rectangle mystère', html:
          duo(enclos({ L: 'x + 5', l: 'x', centre: 'périmètre 34 cm', W: 220, H: 120 }),
            `<p>Un rectangle a un périmètre de 34 cm et sa longueur mesure 5 cm de plus que sa largeur. Quelles sont ses dimensions ?</p>
             <p><strong>Démarche</strong> : on note x la largeur. La longueur est x + 5.</p>
             <p>2x + 2(x + 5) = 34<br>4x + 10 = 34<br>x = 6</p><p>Largeur 6 cm, longueur 11 cm. <strong>Vérification</strong> : 2 × 6 + 2 × 11 = 34.</p>`) },
        { t: 'ex', titre: 'La hauteur de l’arbre', html:
          duo(ombre({ dP: 1, hP: 1.5, dG: 4.5, labels: { hP: '1,2 m', dP: '0,8 m', dG: '6 m', hG: '?' } }),
            `<p>Au soleil, un bâton vertical de 1,2 m a une ombre de 0,8 m. L’ombre d’un arbre mesure 6 m. Le bâton et l’arbre sont parallèles : on utilise le <strong>théorème de Thalès</strong>.</p>
             <p>${frac('BC', '1,2')} = ${frac(6, '0,8')} = 7,5, donc BC = 1,2 × 7,5 = 9. L’arbre mesure 9 m.</p><p><small>Schéma à main levée, pas à l’échelle.</small></p>`) }
      ]
    }
  ];
})(window.MJ);
