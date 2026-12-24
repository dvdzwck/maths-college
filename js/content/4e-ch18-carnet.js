/* Carnet de cours du chapitre 18 de 4e « Algorithmique et programmation ».
   Source : la leçon de David « [cours]Algorithmique et programmation.pdf » (Drive, 4e, chapitre 18).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Algorithme et programme, II. Les boucles, III. Les variables, IV. Les instructions conditionnelles. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch18'];
  const S = MJ.Scr, { script, xi, yi } = S, { v, inf, eg } = MJ.Cond;
  const { av, g, d, met, aj, rp, dire, rep, stylo, DRAP } = MJ.Dnb, { touche, ajx, dem, carte } = MJ.Mars;
  const def = b => `<div class="ar-defile">${script(b)}</div>`;
  const col = (a, b) => `<div class="ro-2col"><div>${a}</div><div>${b}</div></div>`;
  const it = n => `<i class="ro-var">${n}</i>`;
  const trace = (blocs, de, pas, label) => { const E = S.executer(blocs); return carte({ de, pas, traits: E.traits, depart: { x: 0, y: 0 }, lutin: { x: E.x, y: E.y, d: E.d }, classe: 'ro-scene-carnet', label }); };
  const tab = (tete, ...lignes) => `<div class="ar-defile"><table class="ro-tab"><tr>${tete.map(x => `<th>${x}</th>`).join('')}</tr>${lignes.map(l => `<tr>${l.map((x, i) => (i ? `<td>${x}</td>` : `<th>${x}</th>`)).join('')}</tr>`).join('')}</table></div>`;

  const A = [av(100), g(90), av(50)], B = [g(90), av(100), av(50)];
  const carre = [rp(4, av(100), d(90))], tri = [rp(3, av(100), g(120))];
  const calcul = [DRAP, dem('Choisis un nombre'), met('x', rep), met('x', { fois: [v('x'), 3] }), aj('x', -5), dire(v('x'))];
  const cine = [DRAP, dem('Quel âge as-tu ?'), { op: 'sinon', c: inf(rep, 14), corps: [dire('La place coûte 6 euros')], autre: [dire('La place coûte 9 euros')] }];
  const pair = [dem('Un entier ?'), { op: 'sinon', c: eg({ mod: [rep, 2] }, 0), corps: [dire('pair')], autre: [dire('impair')] }];

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Algorithme et programme', court: 'Programme',
      blocs: [
        { t: 'ex', titre: 'Le robot obéissant', html:
          `<p>Un robot ne comprend que deux ordres : « avancer de 1 pas » et « tourner d’un quart de tour à droite ». Pour parcourir un carré de 3 pas de côté, il faut 4 fois « avancer, avancer, avancer, tourner » : 16 ordres !</p>
           <p class="ro-q">→ On répète quatre fois la même chose : les boucles de la partie II servent à cela.</p>` },
        { t: 'def', titre: 'Algorithme, programme', html:
          `<ul><li>Un <strong>algorithme</strong> est une suite finie d’instructions à exécuter <strong>dans l’ordre</strong> pour obtenir un résultat.</li>
           <li>Un <strong>programme</strong> est un algorithme écrit dans un langage compris par une machine, par exemple Scratch.</li></ul>` },
        { t: 'ex', titre: 'L’ordre compte', html:
          `${col(def([DRAP, ...A]) + trace(A, [-50, 150, -50, 200], 50, 'Le rover avance de 100 pas, tourne, puis avance de 50 pas'), def([DRAP, ...B]) + trace(B, [-50, 150, -50, 200], 50, 'Le rover tourne d’abord, puis avance de 150 pas en tout'))}
           <p>Ces deux programmes contiennent les <strong>mêmes blocs</strong>, mais le lutin n’arrive pas au même endroit.</p>` },
        { t: 'def', titre: 'Événement', html:
          `<p>Un <strong>événement</strong> déclenche l’exécution d’un programme : un clic sur le drapeau vert, une touche pressée, un message reçu… Plusieurs programmes peuvent fonctionner en même temps.</p>` },
        { t: 'ex', titre: 'Piloter un lutin au clavier', html:
          `${col(def(touche('flèche droite', ajx(10))), def(touche('flèche gauche', ajx(-10))))}
           <p>Le lutin part de (0 ; 0). On appuie 7 fois sur → et 3 fois sur ← : son abscisse est 7 × 10 − 3 × 10 = <strong>40</strong>.</p>
           <p>Pour le faire monter : « quand la touche flèche haut est pressée, ajouter 10 à ${yi} ».</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les boucles', court: 'Boucles',
      blocs: [
        { t: 'ex', titre: 'Tracer un carré', html: col(def([DRAP, stylo, ...carre]),
          `${trace(carre, [-50, 150, -150, 50], 50, 'Le rover trace un carré de 100 pas de côté')}<p>Au lieu d’écrire quatre fois « avancer, tourner », on place ces deux instructions dans une boucle. Après quatre passages, le lutin est revenu à son point de départ.</p>`) },
        { t: 'def', titre: 'Boucle', html:
          `<p>Une <strong>boucle</strong> permet de répéter un bloc d’instructions :</p><ul><li>un <strong>nombre de fois</strong> fixé à l’avance (« répéter 10 fois ») ;</li><li>ou <strong>jusqu’à ce qu’une condition</strong> soit remplie (« répéter jusqu’à ce que »).</li></ul>` },
        { t: 'prop', titre: 'Tracer un polygone régulier', html:
          `<p>Pour tracer un polygone régulier à ${it('n')} côtés, on répète ${it('n')} fois : avancer, puis tourner de <strong>360 ÷ ${it('n')} degrés</strong>.</p>
           ${tab(['Côtés', '3', '4', '5', '6', '8'], ['Angle', '120°', '90°', '72°', '60°', '45°'])}` },
        { t: 'att', titre: 'Le triangle équilatéral', html: col(def([stylo, ...tri]) + trace(tri, [-50, 150, -50, 150], 50, 'Le rover trace un triangle équilatéral'),
          `<p>On répète 3 fois : avancer, puis tourner de 360 ÷ 3 = <strong>120°</strong>.</p><p>Le lutin tourne de 120°, et <strong>non de 60°</strong> ! L’angle du triangle mesure 60°, mais le lutin pivote de l’<strong>angle extérieur</strong> : 180 − 60 = 120°.</p>`) }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Les variables', court: 'Variables',
      blocs: [
        { t: 'ex', titre: 'La boîte étiquetée', html:
          `<p>Une variable ressemble à une boîte qui porte une étiquette. On peut <strong>regarder</strong> ce qu’elle contient, ou <strong>remplacer</strong> son contenu. Le score d’un jeu, par exemple, est une variable.</p>` },
        { t: 'def', titre: 'Variable', html:
          `<p>Une <strong>variable</strong> est un emplacement de la mémoire qui porte un <strong>nom</strong> et contient une <strong>valeur</strong>. Cette valeur peut changer pendant l’exécution du programme.</p>
           <div class="ro-ligne">${script([met('score', 0)])}<span><strong>remplace</strong> le contenu par 0.</span></div>
           <div class="ro-ligne">${script([aj('score', 5)])}<span><strong>augmente</strong> le contenu de 5.</span></div>` },
        { t: 'ex', titre: 'Un programme de calcul', html: `${col(def(calcul),
          `<p>Si l’utilisateur répond 4 :</p><ul><li>${xi} vaut 4,</li><li>puis 4 × 3 = 12,</li><li>puis 12 − 5 = 7.</li></ul><p>Le lutin dit <strong>7</strong>.</p>`)}
           <p>Avec un nombre ${xi} quelconque, le lutin dit <strong>3${xi} − 5</strong>.</p>` },
        { t: 'meth', titre: 'Suivre une variable dans une boucle', html: col(def([met('n', 1), rp(4, met('n', { fois: [v('n'), 3] })), dire(v('n'))]),
          `<p>On note la valeur après <strong>chaque passage</strong>.</p>${tab(['Passage', 'départ', '1', '2', '3', '4'], [it('n'), '1', '3', '9', '27', '81'])}<p>Le lutin dit <strong>81</strong>.</p>`) }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Les instructions conditionnelles', court: 'Conditions',
      blocs: [
        { t: 'ex', titre: 'Le videur du manège', html:
          `<p>« Si tu mesures plus de 120 cm, tu peux monter, sinon tu ne peux pas. » L’action dépend du résultat d’un <strong>test</strong>, dont la réponse est <strong>vrai</strong> ou <strong>faux</strong>.</p>` },
        { t: 'def', titre: 'Instruction conditionnelle', html:
          `<ul><li><strong>si… alors</strong> : les instructions sont exécutées seulement si la condition est vraie.</li><li><strong>si… alors… sinon</strong> : si la condition est fausse, d’autres instructions sont exécutées.</li></ul>` },
        { t: 'ex', titre: 'Le prix du cinéma', html:
          `${def(cine)}<ul><li>À 12 ans : 12 &lt; 14 est <strong>vrai</strong>, la place coûte 6 €.</li><li>À 14 ans : 14 &lt; 14 est <strong>faux</strong>, la place coûte 9 €.</li></ul>` },
        { t: 'att', titre: 'La valeur limite', html: '<p>On teste toujours la <strong>valeur limite</strong> : c’est là que se cachent les erreurs. Pour un âge entier, « 5 ans ou moins » s’écrit « réponse &lt; 6 ».</p>' },
        { t: 'meth', titre: 'Pair ou impair ?', html: `${def(pair)}<p>Le bloc « <strong>modulo</strong> » donne le reste de la division euclidienne : 17 modulo 5 vaut 2. Un nombre est <strong>pair</strong> si son reste dans la division par 2 est <strong>0</strong>.</p>` }
      ]
    }
  ];
  const typo = MJ.Cond.typo;
  C.carnet.forEach(p => p.blocs.forEach(b => { b.html = typo(b.html); b.titre = typo(b.titre); }));
})(window.MJ);
