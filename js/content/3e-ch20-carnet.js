/* Carnet de cours du chapitre 20 de 3e « Algorithmique : sujets DNB Scratch ».
   Source : la leçon de David « [cours]Algorithmique sujets DNB Scratch.tex » (Drive, Mes cours de collège, 3e, chapitre 20).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Rappels : les briques de base, II. Se déplacer et dessiner, III. Les blocs personnalisés, IV. Le hasard.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch20'];
  const S = MJ.Scr, K = MJ.Cond, D = MJ.Dnb;
  const { script, fr } = S;
  const { v, inf, sup, eg, et } = K;
  const { av, g, d, met, aj, rp, dire, app, DEF, DRAP, rep } = D;
  const col = (a, b) => `<div class="ro-2col"><div class="ar-defile">${a}</div><div>${b}</div></div>`;
  const it = n => `<i class="ro-var">${n}</i>`;
  const tab = (tete, ...lignes) => `<div class="ar-defile"><table class="ro-tab"><tr>${tete.map(x => `<th>${x}</th>`).join('')}</tr>${lignes.map(l => `<tr>${l.map((x, i) => (i ? `<td>${x}</td>` : `<th>${x}</th>`)).join('')}</tr>`).join('')}</table></div>`;
  const scene = (blocs, de, pas, o = {}) => { const E = S.executer(blocs, { stylo: false }); return S.scene({ de, pas, traits: E.traits, lutin: { x: E.x, y: E.y, d: E.d }, dessinLutin: D.LUTIN, classe: 'ro-scene-carnet', ...o }); };

  const base = p => [met('n', 0), { op: 'jusqua', c: sup(v('n'), 10), corps: [aj('n', p)] }, { op: 'sinon', c: eg(v('n'), 12), corps: [dire('Gagné')], autre: [dire('Perdu')] }];
  const frise = [DRAP, { op: 'effacer' }, { op: 'aller', x: -200, y: 0 }, { op: 'orienter', d: 90 }, met('taille', 20), rp(4, app('carré', v('taille')), av(v('taille')), aj('taille', 20))];
  const tri3 = [DRAP, met('L', 30), rp(3, app('triangle', v('L')), av(v('L')), aj('L', 30))];
  const triangle = [{ op: 'aller', x: -100, y: 0 }, { op: 'orienter', d: 90 }, { op: 'stylo' }, rp(3, av(80), g(120))];
  const pair = [{ op: 'demander', q: 'Un nombre ?' }, { op: 'sinon', c: eg({ mod: [rep, 2] }, 0), corps: [dire('pair')], autre: [dire('impair')] }];
  const calcul = [DRAP, { op: 'demander', q: 'Choisis un nombre' }, met('a', { plus: [rep, 2] }), met('b', { fois: [v('a'), v('a')] }), met('c', { moins: [v('b'), 9] }), dire(v('c'))];
  const de = [DRAP, met('six', 0), rp(10000, met('dé', { hasard: [1, 6] }), { op: 'si', c: eg(v('dé'), 6), corps: [aj('six', 1)] }), dire(v('six'))];

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Rappels : les briques de base', court: 'Les briques',
      blocs: [
        { t: 'ex', titre: 'Le lutin dessinateur', html:
          `<p>Au brevet, presque chaque année, un exercice montre un programme Scratch qui dessine une figure ou qui fait un calcul. On te demande de <strong>lire</strong> ce qu’il fait, de le <strong>modifier</strong>, ou de trouver une <strong>erreur</strong>.</p>
           <p class="ro-q">→ La clé : exécuter le programme pas à pas, avec un crayon et un tableau de suivi des variables.</p>` },
        { t: 'def', titre: 'Variables, boucles, conditions', html: col(script(base(3)),
          `<ul>
             <li>Une <strong>variable</strong> est une case mémoire qui porte un nom et contient une valeur qui peut changer.</li>
             <li>Une <strong>boucle</strong> répète des instructions : un nombre fixé de fois, jusqu’à ce qu’une condition soit vraie, ou indéfiniment.</li>
             <li>Une <strong>instruction conditionnelle</strong> (« si… alors… sinon ») exécute des instructions seulement si une condition est vraie.</li>
           </ul>`) },
        { t: 'ex', titre: 'Le tableau de suivi', html:
          `<p>Pour le programme ci-dessus :</p>${tab(['Passage', 0, 1, 2, 3, 4], [it('n'), 0, 3, 6, 9, 12])}
           <p>Comme 12 &gt; 10, la boucle s’arrête. Puis ${it('n')} = 12 : le lutin dit « <strong>Gagné</strong> ».</p>` },
        { t: 'ex', titre: 'À toi de jouer : on ajoute 4 au lieu de 3', html:
          `${tab(['Passage', 0, 1, 2, 3], [it('n'), 0, 4, 8, 12])}<p>12 &gt; 10 : la boucle s’arrête, et ${it('n')} = 12. Le lutin dit encore « <strong>Gagné</strong> ».</p>` },
        { t: 'meth', titre: 'Traduire un programme de calcul', html: col(script(calcul),
          `<p>On note ${it('x')} la réponse et on suit chaque variable :</p>
           <ul><li>${it('a')} = ${it('x')} + 2</li><li>${it('b')} = (${it('x')} + 2)²</li><li>${it('c')} = (${it('x')} + 2)² − 9</li></ul>
           <p>Avec 4 : ${it('a')} = 6, ${it('b')} = 36, le lutin dit <strong>27</strong>.</p>
           <p>Pour qu’il dise 0 : ${it('x')} + 2 = 3 ou ${it('x')} + 2 = −3, donc ${it('x')} = 1 ou ${it('x')} = −5.</p>`) },
        { t: 'att', titre: '« mettre » ou « ajouter » ?', html:
          `<p>« mettre ${it('n')} à 3 » <strong>remplace</strong> l’ancienne valeur. « ajouter 3 à ${it('n')} » <strong>augmente</strong> l’ancienne valeur de 3.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Se déplacer et dessiner', court: 'Dessiner',
      blocs: [
        { t: 'def', titre: 'Le repère de la scène', html:
          `<div class="ro-2col"><div>${S.scene({ de: [-240, 240, -180, 180], pas: 60, grad: true, lutin: { x: 0, y: 0, d: 90 }, dessinLutin: D.LUTIN, classe: 'ro-scene-carnet' })}</div>
           <ul>
             <li>${it('x')} va de −240 à 240, ${it('y')} de −180 à 180. Le centre est (0 ; 0).</li>
             <li>L’<strong>orientation</strong> : 90 vers la droite, 0 vers le haut, −90 vers la gauche, 180 vers le bas.</li>
             <li>« avancer de 50 » déplace le lutin dans la direction où il regarde.</li>
             <li>Avec le stylo en position d’écriture, le lutin trace son chemin.</li>
           </ul></div>` },
        { t: 'prop', titre: 'L’angle de rotation', html:
          `<p>Pour tracer un polygone régulier à ${it('n')} côtés, le lutin tourne à chaque sommet de <strong>360 ÷ ${it('n')}</strong> degrés : c’est l’angle <strong>extérieur</strong>.</p>
           ${tab(['Polygone', 'triangle équilatéral', 'carré', 'pentagone', 'hexagone', 'octogone'], ['Angle', '120°', '90°', '72°', '60°', '45°'])}` },
        { t: 'att', titre: 'Angle extérieur, angle intérieur', html:
          `<p>Pour le pentagone, l’angle intérieur vaut 108°, mais le lutin tourne de 180 − 108 = <strong>72°</strong>. Vérification : 5 × 72 = 360, un tour complet.</p>` },
        { t: 'ex', titre: 'À toi de jouer : un triangle équilatéral de côté 80', html: col(script([DRAP, ...triangle]), scene(triangle, [-120, 20, -20, 100], 20)) },
        { t: 'meth', titre: 'Trouver la position finale', html:
          `<p>Pour un escalier de 5 marches de largeur 40 et de hauteur 30 qui part de (−150 ; −100) :</p>
           <ul><li>${it('x')} = −150 + 5 × 40 = 50</li><li>${it('y')} = −100 + 5 × 30 = 50</li></ul>
           <p>Le lutin finit en <strong>(50 ; 50)</strong>.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Les blocs personnalisés', court: 'Mes blocs',
      blocs: [
        { t: 'ex', titre: 'Le mot magique', html:
          `<p>Dans un jeu, « sauter » lance toute une série d’actions : s’accroupir, monter, redescendre… Le programmeur les regroupe sous un seul nom, et il suffit d’appeler ce nom.</p>` },
        { t: 'def', titre: 'Le bloc personnalisé', html:
          `<p>Un <strong>bloc personnalisé</strong> (dans « Mes blocs ») regroupe une suite d’instructions sous un nom. On peut lui donner un <strong>paramètre</strong> : une valeur d’entrée.</p>
           <p>Cela évite de répéter le même code et rend le programme plus lisible.</p>` },
        { t: 'ex', titre: 'Une frise de carrés', html:
          `<div class="ro-2col"><div class="ar-defile">${script([DEF.carre])}</div><div class="ar-defile">${script(frise)}</div></div>
           ${scene([DEF.carre, ...frise], [-220, 40, -20, 100], 20)}
           <p>Le programme trace 4 carrés accolés, de côtés 20, 40, 60 et 80. Le lutin finit à l’abscisse −200 + 20 + 40 + 60 + 80 = <strong>0</strong>.</p>` },
        { t: 'ex', titre: 'À toi de jouer : trois triangles côte à côte', html:
          `<div class="ro-2col"><div class="ar-defile">${script([DEF.triangle])}</div><div class="ar-defile">${script(tri3)}</div></div>
           ${scene([DEF.triangle, ...tri3], [-20, 200, -20, 100], 20)}
           <p>Les côtés mesurent 30, 60 et 90. Longueur tracée : 3 × (30 + 60 + 90) = <strong>540 pas</strong>.</p>` },
        { t: 'att', titre: 'Où est le lutin après le bloc ?', html:
          `<p>Après « carré » ou « triangle », le lutin est <strong>revenu à son point de départ</strong>. Pour placer la figure suivante, il faut le faire avancer.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Le hasard', court: 'Le hasard',
      blocs: [
        { t: 'ex', titre: 'Le jeu de société sans dé', html:
          `<p>On a perdu le dé des petits chevaux ! Un programme peut le remplacer : à chaque clic, il affiche un nombre au hasard entre 1 et 6.</p>
           <p class="ro-q">→ Scratch peut <strong>simuler</strong> le hasard.</p>` },
        { t: 'def', titre: 'Le nombre aléatoire', html:
          `<div class="ro-ligne"><span class="sb-script">${S.ovale({ hasard: [1, 6] })}</span></div>
           <p>Ce bloc donne un entier de 1 à 6, tous <strong>équiprobables</strong> : on simule un dé.</p>
           <p>Sur un grand nombre d’essais, la fréquence de chaque résultat est proche de sa probabilité, 1/6.</p>` },
        { t: 'ex', titre: '10 000 lancers de dé', html: col(script(de),
          `<p>À la fin, « six » contient le nombre de 6 obtenus.</p>
           <p>Un élève obtient 1 742 : la fréquence est 1 742 ÷ 10 000 = <strong>0,1742</strong>, proche de 1/6 ≈ 0,167. C’est cohérent.</p>`) },
        { t: 'ex', titre: 'À toi de jouer : pair ou impair ?', html: col(script(pair),
          `<p>« modulo » donne le <strong>reste</strong> de la division euclidienne. Un nombre est pair quand son reste dans la division par 2 est 0.</p>
           <p>De même, « divisible par 4 » se teste avec « modulo 4 = 0 ».</p>`) }
      ]
    }
  ];
  C.carnet.forEach(p => p.blocs.forEach(b => { b.titre = K.typo(b.titre); b.html = K.typo(b.html); }));
})(window.MJ);
