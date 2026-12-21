/* Carnet de cours du chapitre 4 de 3e « Algorithmique : Scratch, déplacements et boucles ».
   Source : la leçon de David « [cours]Scratch deplacements et boucles.tex » (Drive, Mes cours de collège, 3e, chapitre 4).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Se repérer sur la scène, II. Les instructions de base, III. Répéter des instructions : la boucle, IV. Utiliser une variable.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch04'];
  const S = MJ.Scr;
  const { script, scene, executer, figure, poly, xi, yi } = S;
  const col = (g, d) => `<div class="ro-2col"><div>${g}</div><div>${d}</div></div>`;

  /* Le tracé d'un script sur un morceau de scène */
  const trace = (blocs, de, o = {}) => { const E = executer(blocs, o.init); return scene({ de, pas: o.pas || 50, traits: E.traits, lutin: { x: E.x, y: E.y, d: E.d }, depart: o.init || { x: 0, y: 0 }, classe: 'ro-scene-carnet', gradX: o.gradX, gradY: o.gradY, label: o.label }); };

  const exempleL = [{ op: 'drapeau' }, { op: 'effacer' }, { op: 'aller', x: 0, y: 0 }, { op: 'orienter', d: 90 }, { op: 'stylo' }, { op: 'avancer', n: 100 }, { op: 'gauche', a: 90 }, { op: 'avancer', n: 50 }];
  const spirale = [{ op: 'drapeau' }, { op: 'mettre', v: 'côté', n: 10 }, { op: 'stylo' }, { op: 'repeter', n: 12, corps: [{ op: 'avancer', n: { v: 'côté' } }, { op: 'gauche', a: 90 }, { op: 'ajouter', v: 'côté', n: 10 }] }];
  const rosace = [{ op: 'repeter', n: 6, corps: [{ op: 'repeter', n: 6, corps: [{ op: 'avancer', n: 40 }, { op: 'droite', a: 60 }] }, { op: 'droite', a: 60 }] }];
  const question = [{ op: 'drapeau' }, { op: 'demander', q: 'Combien de côtés ?' }, { op: 'repeter', n: { rep: true }, corps: [{ op: 'avancer', n: 50 }, { op: 'droite', a: { div: [360, { rep: true }] } }] }];

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Se repérer sur la scène', court: 'La scène',
      blocs: [
        { t: 'ex', titre: 'Le robot aspirateur', html:
          `<p>Un robot aspirateur ne « voit » pas la pièce : il exécute une suite d’instructions très simples (avancer, tourner, recommencer). Pour nettoyer une pièce carrée, inutile d’écrire 100 fois « avancer » : on lui demande de <strong>répéter</strong>.</p>
           <p class="ro-q">→ Un <strong>algorithme</strong> est une suite finie d’instructions permettant de résoudre un problème. Un <strong>programme</strong> est un algorithme écrit dans un langage que comprend la machine, ici Scratch.</p>` },
        { t: 'ex', titre: 'Placer le personnage du jeu', html:
          `<p>Dans un jeu vidéo, Léa veut que son personnage démarre exactement au centre de l’écran, puis qu’un trésor apparaisse en haut à droite. Comment dire à l’ordinateur « où » placer chaque objet ?</p>
           <p class="ro-q">→ Comme en mathématiques, on utilise un <strong>repère</strong> : chaque position est donnée par deux coordonnées (${xi} ; ${yi}).</p>` },
        { t: 'ret', titre: 'La scène de Scratch', html: col(
          `<ul>
             <li>La scène est un rectangle de <strong>480 pas</strong> de large et <strong>360 pas</strong> de haut, muni d’un <strong>repère</strong> d’origine le centre.</li>
             <li>L’abscisse ${xi} va de <strong>−240 à 240</strong> ; l’ordonnée ${yi} va de <strong>−180 à 180</strong>.</li>
             <li>L’<strong>orientation</strong> du lutin est donnée en degrés : <strong>0</strong> vers le haut, <strong>90</strong> vers la droite, <strong>180</strong> vers le bas, <strong>−90</strong> vers la gauche.</li>
           </ul>`,
          `${scene({ de: [-240, 240, -180, 180], pas: 60, grad: true, lutin: { x: 0, y: 0, d: 90 }, classe: 'ro-scene-carnet', label: 'La scène : x de −240 à 240, y de −180 à 180, origine au centre' })}
           <div class="ro-rose" aria-label="Les quatre orientations"><span>0 ↑</span><span>−90 ←</span><span>→ 90</span><span>↓ 180</span></div>`) },
        { t: 'ex', titre: 'À toi de jouer', html:
          `<p>1. Coin en haut à droite de la scène : <strong>(240 ; 180)</strong> ; coin en bas à gauche : <strong>(−240 ; −180)</strong>.</p>
           <p>2. Orienté à 90, le lutin regarde <strong>vers la droite</strong> ; à −90, il regarde <strong>vers la gauche</strong>.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les instructions de base', court: 'Instructions',
      blocs: [
        { t: 'ex', titre: 'Guider un camarade les yeux bandés', html:
          `<p>Pour guider un camarade les yeux bandés jusqu’à la porte, on lui donne des ordres simples : « avance de 3 pas », « tourne à droite », « avance de 5 pas »… Chaque ordre doit être précis et exécuté dans l’ordre.</p>
           <p class="ro-q">→ Le lutin de Scratch fonctionne de la même façon, avec des <strong>blocs d’instructions</strong>.</p>` },
        { t: 'ret', titre: 'Blocs de mouvement et de stylo', html: col(
          script([{ op: 'aller', x: -100, y: 50 }, { op: 'orienter', d: 90 }, { op: 'avancer', n: 80 }, { op: 'droite', a: 90 }, { op: 'ajx', n: 20 }]),
          `<ul>
             <li>« aller à » place le lutin à un point précis ;</li>
             <li>« s’orienter à » fixe la direction ;</li>
             <li>« avancer » déplace le lutin <strong>dans sa direction</strong> ;</li>
             <li>« tourner » change la direction <strong>sans</strong> déplacer le lutin ;</li>
             <li>« ajouter … à ${xi} » change seulement l’abscisse.</li>
           </ul>`) +
          `<div class="ro-ligne">${script([{ op: 'stylo' }])}${script([{ op: 'lever' }])}${script([{ op: 'effacer' }])}</div>
           <p>Le lutin ne trace que lorsque le stylo est <strong>en position d’écriture</strong>.</p>` },
        { t: 'ex', titre: 'Que dessine ce script ?', html: col(script(exempleL),
          `${trace(exempleL.slice(2), [-50, 200, -50, 100], { gradX: [100], gradY: [50], label: 'Un segment horizontal de 100 pas puis un segment vertical de 50 pas' })}
           <p class="ro-q">Le lutin trace un segment horizontal de 100 pas, tourne à gauche (vers le haut), puis trace 50 pas. Il finit en (100 ; 50), orienté vers le haut (0).</p>`) },
        { t: 'ex', titre: 'À toi de jouer', html:
          `<p>Le lutin part de (0 ; 0), orienté à 90, stylo en position d’écriture. Il exécute : avancer de 60 ; tourner ↻ de 90 degrés ; avancer de 40.</p>
           ${col(trace([{ op: 'avancer', n: 60 }, { op: 'droite', a: 90 }, { op: 'avancer', n: 40 }], [-40, 120, -80, 40], { pas: 20, gradX: [60], gradY: [-40] }),
             '<p class="ro-q">Il va vers la droite de 60 pas, tourne vers le bas, puis descend de 40 pas : il finit en <strong>(60 ; −40)</strong>, orienté à 180.</p>')}` },
        { t: 'att', titre: 'Avancer, ce n’est pas toujours vers la droite', html:
          `<p>« avancer » suit l’orientation du lutin. Orienté à 180, « avancer de 100 » fait <strong>descendre</strong> le lutin : son ordonnée diminue de 100.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Répéter des instructions : la boucle', court: 'Boucles',
      blocs: [
        { t: 'ex', titre: 'Le carré du robot', html:
          `<p>Pour tracer un carré, on peut écrire : avancer de 80, tourner de 90, avancer de 80, tourner de 90, avancer de 80, tourner de 90, avancer de 80, tourner de 90. C’est long, et on répète <strong>quatre fois</strong> exactement les deux mêmes instructions.</p>
           <p class="ro-q">→ Une <strong>boucle</strong> permet d’écrire ces deux instructions une seule fois et de demander de les répéter.</p>` },
        { t: 'def', titre: 'La boucle « répéter … fois »', html: col(script(poly(4, 80)),
          `<p>Les instructions placées <strong>à l’intérieur</strong> de la boucle sont exécutées le nombre de fois indiqué, dans l’ordre.</p>
           <p>Ici, le lutin trace un <strong>carré</strong> de côté 80 pas.</p>${figure(poly(4, 80), { classe: 'ro-fig-carnet', label: 'Un carré' })}`) },
        { t: 'prop', titre: 'Tracer un polygone régulier à n côtés', html:
          `<p>À chaque sommet, le lutin tourne d’un angle égal à <strong>360 ÷ <i class="ro-var">n</i></strong> degrés (c’est l’angle <strong>extérieur</strong>).<br>
           En effet, après avoir tracé les <i class="ro-var">n</i> côtés, il a fait exactement un tour complet sur lui-même (360°).</p>
           <table class="ro-tab"><tr><th>Polygone</th><td>triangle équilatéral</td><td>carré</td><td>pentagone</td><td>hexagone</td><td>octogone</td></tr>
             <tr><th>Nombre de côtés <i class="ro-var">n</i></th><td>3</td><td>4</td><td>5</td><td>6</td><td>8</td></tr>
             <tr><th>Angle tourné 360 ÷ <i class="ro-var">n</i></th><td>120°</td><td>90°</td><td>72°</td><td>60°</td><td>45°</td></tr>
             <tr><th>Figure</th>${[3, 4, 5, 6, 8].map(n => `<td>${figure(poly(n, 40), { classe: 'ro-fig-mini', label: S.nomCourt(n) })}</td>`).join('')}</tr></table>` },
        { t: 'att', titre: 'Le triangle équilatéral', html:
          `<p>Pour tracer un triangle équilatéral, le lutin tourne de <strong>120°</strong> et <strong>pas</strong> de 60° : l’angle intérieur du triangle mesure 60°, mais le lutin tourne de l’angle extérieur 180 − 60 = 120°.</p>
           ${col(`<p>Avec « tourner de 60 », on obtient la moitié d’un hexagone : la figure ne se referme pas.</p>`, figure(poly(3, 60).map(b => ({ ...b, corps: [b.corps[0], { op: 'droite', a: 60 }] })), { classe: 'ro-fig-carnet', couleur: '#e03131', label: 'Trois côtés qui ne se referment pas' }))}` },
        { t: 'ex', titre: 'Une rosace avec deux boucles imbriquées', html: col(script(rosace),
          `${figure(rosace, { classe: 'ro-fig-carnet', label: 'Six hexagones qui forment une rosace', depart: false })}
           <p class="ro-q">La boucle intérieure trace un hexagone ; la boucle extérieure le reproduit 6 fois en tournant.</p>`) },
        { t: 'ex', titre: 'À toi de jouer : le pentagone', html: col(script(poly(5, 60)),
          `<p>Pour un pentagone régulier de côté 60 pas, le lutin tourne <strong>5 fois</strong>, de 360 ÷ 5 = <strong>72°</strong> à chaque fois, soit <strong>360°</strong> au total.</p>`) }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Utiliser une variable', court: 'Variables',
      blocs: [
        { t: 'ex', titre: 'Le score du jeu', html:
          `<p>Dans un jeu, le score commence à 0, augmente de 10 à chaque pièce ramassée et s’affiche en haut de l’écran. Le programme doit « retenir » ce nombre qui change pendant la partie.</p>
           <p class="ro-q">→ On range ce nombre dans une <strong>variable</strong> appelée « score ».</p>` },
        { t: 'def', titre: 'Variable', html:
          `<p>Une <strong>variable</strong> est une « boîte » qui porte un nom et contient une valeur pouvant changer pendant l’exécution du programme.</p>
           <div class="ro-ligne">${script([{ op: 'mettre', v: 'côté', n: 10 }])}<span>donne la valeur 10 à la variable ;</span></div>
           <div class="ro-ligne">${script([{ op: 'ajouter', v: 'côté', n: 5 }])}<span>augmente sa valeur de 5.</span></div>` },
        { t: 'ex', titre: 'La spirale carrée', html: col(script(spirale),
          `${figure(spirale.slice(1), { classe: 'ro-fig-carnet', label: 'Une spirale carrée' })}
           <p class="ro-q">À chaque tour, le côté augmente de 10 pas : 10, 20, 30, …, 120.</p>`) },
        { t: 'ex', titre: 'Interagir avec l’utilisateur', html: col(script(question),
          `<p class="ro-q">Ce script trace le polygone régulier dont le nombre de côtés est choisi par l’utilisateur. Si l’on répond 8, on obtient un octogone (comme un panneau STOP).</p>
           ${figure(poly(8, 40), { classe: 'ro-fig-carnet', label: 'Un octogone' })}`) },
        { t: 'ex', titre: 'À toi de jouer : prévoir sans exécuter', html:
          `<p>Avec « répéter 5 fois » dans la spirale carrée : la variable « côté » vaut 10, puis 20, 30, 40, 50 et enfin <strong>60</strong> à la fin.</p>
           <p>Longueur tracée : 10 + 20 + 30 + 40 + 50 = <strong>150 pas</strong> (la variable vaut 60 après le dernier tour, mais ce côté-là n’est pas tracé).</p>` }
      ]
    }
  ];
})(window.MJ);
