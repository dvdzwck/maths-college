/* Carnet de cours du chapitre 13 de 3e « Algorithmique : instructions conditionnelles ».
   Source : la leçon de David « [cours]Scratch instructions conditionnelles.tex » (Drive, Mes cours de collège, 3e, chapitre 13).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Conditions, II. Les instructions conditionnelles, III. Capteurs et boucles conditionnelles.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch13'];
  const S = MJ.Scr, K = MJ.Cond;
  const { script, condition } = S;
  const { v, inf, sup, eg, et, ou, non } = K;
  const col = (g, d) => `<div class="ro-2col"><div class="ar-defile">${g}</div><div>${d}</div></div>`;
  const cd = c => `<span class="ar-cond">${condition(c)}</span>`;
  const dire = n => ({ op: 'dire', n });
  const rep = { rep: true }, VIDE = { vide: true };
  const ROUGE = { couleur: '#e03131', nom: 'rouge' };

  const radar = [{ op: 'sinon', c: sup(v('vitesse'), 50), corps: [dire('Ralentissez !')], autre: [dire('Merci !')] }];
  const cinema = [{ op: 'drapeau' }, { op: 'demander', q: 'Quel âge as-tu ?' }, { op: 'sinon', c: inf(rep, 14), corps: [{ op: 'mettre', v: 'prix', n: 4.5 }], autre: [{ op: 'mettre', v: 'prix', n: 9 }] }, dire(v('prix'))];
  const eau = [{ op: 'sinon', c: inf(v('température'), 0), corps: [dire('Glace')], autre: [{ op: 'sinon', c: inf(v('température'), 100), corps: [dire('Liquide')], autre: [dire('Vapeur')] }] }];
  const eauExo = [{ op: 'demander', q: 'Température ?' }, { op: 'sinon', c: inf(rep, 0), corps: [dire('glace')], autre: [{ op: 'sinon', c: sup(rep, 100), corps: [dire('vapeur')], autre: [dire('liquide')] }] }];
  const course = [{ op: 'drapeau' }, { op: 'aller', x: -200, y: 0 }, { op: 'jusqua', c: ROUGE, corps: [{ op: 'si', c: { touche: 'flèche droite' }, corps: [{ op: 'ajx', n: 5 }] }] }, { op: 'dire', n: 'Arrivé !', s: 2 }];
  const pair = [{ op: 'demander', q: 'Un nombre ?' }, { op: 'sinon', c: eg({ mod: [rep, 2] }, 0), corps: [dire('pair')], autre: [dire('impair')] }];

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Conditions', court: 'Conditions',
      blocs: [
        { t: 'ex', titre: 'Le radar pédagogique', html: col(script(radar),
          `<p>À l’entrée d’un village, un radar affiche un smiley. Si la vitesse est inférieure ou égale à 50 km/h, il affiche « Merci », sinon « Ralentissez ».</p>
           <p class="ro-q">→ Le radar <strong>teste une condition</strong> puis choisit entre deux actions. C’est exactement ce qu’on va apprendre à programmer !</p>`) },
        { t: 'ex', titre: 'Le portique du parc d’attractions', html:
          `<p>À l’entrée d’un grand huit, un panneau indique : « Taille minimum : 1,40 m ». Pour chaque enfant, l’agent ne se pose qu’une question. La réponse est <strong>oui</strong> ou <strong>non</strong>, jamais « un peu ».</p>
           <p class="ro-q">→ Une affirmation qui est soit vraie, soit fausse, s’appelle une <strong>condition</strong>.</p>` },
        { t: 'def', titre: 'Qu’est-ce qu’une condition ?', html:
          `<p>Une <strong>condition</strong> est une affirmation qui est soit <strong>vraie</strong>, soit <strong>fausse</strong>. Dans Scratch, elle a une forme <strong>hexagonale</strong>.</p>
           <p>Opérateurs de comparaison :</p>
           <div class="ro-ligne">${cd(inf('&nbsp;', '&nbsp;'))}${cd(eg('&nbsp;', '&nbsp;'))}${cd(sup('&nbsp;', '&nbsp;'))}</div>
           <div class="ro-ligne">${cd(sup(7, 3))}<span>est <strong>vraie</strong> ;</span>${cd(eg(2, 5))}<span>est <strong>fausse</strong>.</span></div>` },
        { t: 'def', titre: 'Combiner des conditions', html:
          `<div class="ro-ligne">${cd(et(VIDE, VIDE))}<span>est vraie si <strong>les deux</strong> conditions sont vraies ;</span></div>
           <div class="ro-ligne">${cd(ou(VIDE, VIDE))}<span>est vraie si <strong>au moins une</strong> des deux est vraie ;</span></div>
           <div class="ro-ligne">${cd(non(VIDE))}<span>est vraie si la condition est <strong>fausse</strong>.</span></div>` },
        { t: 'ex', titre: 'La note est-elle entre 10 et 20 ?', html:
          `<div class="ar-defile">${cd(et(sup(v('note'), 9), inf(v('note'), 21)))}</div>
           <p>Cette condition est vraie pour une note entière de 10 à 20.</p>` },
        { t: 'att', titre: 'Pas de bloc ⩾ dans Scratch', html:
          `<p>Pour un nombre <strong>entier</strong>, « note ⩾ 10 » s’écrit :</p>
           <div class="ro-ligne">${cd(sup(v('note'), 9))}<span>ou bien</span>${cd(non(inf(v('note'), 10)))}</div>` },
        { t: 'ex', titre: 'À toi de jouer', html:
          `<p>« âge » vaut 14 et « taille » vaut 1,52.</p>
           <ul>
             <li>âge &gt; 12 : <strong>vraie</strong> ; taille &lt; 1,4 : <strong>fausse</strong> ;</li>
             <li>(âge &gt; 12) et (taille &lt; 1,4) : <strong>fausse</strong>, car la deuxième est fausse ;</li>
             <li>(âge &gt; 12) ou (taille &lt; 1,4) : <strong>vraie</strong>, car la première est vraie ;</li>
             <li>non (âge = 14) : <strong>fausse</strong>, car âge = 14 est vraie.</li>
           </ul>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les instructions conditionnelles', court: 'Si… alors… sinon',
      blocs: [
        { t: 'ex', titre: 'Le distributeur de boissons', html:
          `<p>Un distributeur rend la monnaie : <strong>si</strong> la somme insérée est supérieure au prix, <strong>alors</strong> il rend la différence, <strong>sinon</strong> il affiche « Crédit insuffisant ».</p>
           <p class="ro-q">→ C’est une <strong>instruction conditionnelle</strong> : le programme choisit son chemin en fonction d’une condition.</p>` },
        { t: 'def', titre: 'Si… alors', html: col(script([{ op: 'si', c: VIDE, corps: [] }]),
          `<p>Si la condition est <strong>vraie</strong>, les blocs à l’intérieur sont exécutés. Sinon, le programme passe directement à la suite.</p>`) },
        { t: 'def', titre: 'Si… alors… sinon', html: col(script([{ op: 'sinon', c: VIDE, corps: [], autre: [] }]),
          `<p>Si la condition est <strong>vraie</strong>, on exécute le premier groupe de blocs ; si elle est <strong>fausse</strong>, on exécute le second.</p>
           <p><strong>Un seul</strong> des deux groupes est exécuté.</p>`) },
        { t: 'ex', titre: 'Le prix du cinéma', html: col(script(cinema),
          `<ul>
             <li>Si on répond 12 : 12 &lt; 14 est vraie, le lutin dit <strong>4,5</strong>.</li>
             <li>Si on répond 14 : 14 &lt; 14 est fausse, le lutin dit <strong>9</strong>.</li>
           </ul>`) },
        { t: 'ex', titre: 'Conditions imbriquées : trois cas', html: col(script(eau),
          `<p>On met un « si… sinon » à l’intérieur d’un autre pour traiter <strong>plus de deux cas</strong> (ici, l’état de l’eau à pression normale).</p>`) },
        { t: 'att', titre: 'La valeur limite', html:
          `<p>Teste toujours le nombre écrit dans la condition. Avec « réponse &lt; 14 », la valeur 14 va dans le <strong>sinon</strong>, car 14 &lt; 14 est fausse.</p>` },
        { t: 'ex', titre: 'À toi de jouer : glace, liquide ou vapeur ?', html: col(script(eauExo),
          `<p>« glace » si la température est inférieure à 0, « vapeur » si elle est supérieure à 100, « liquide » dans tous les autres cas.</p>`) }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Capteurs et boucles conditionnelles', court: 'Répéter jusqu’à',
      blocs: [
        { t: 'ex', titre: 'La porte automatique', html:
          `<p>La porte d’un supermarché répète « je reste fermée » <strong>jusqu’à ce que</strong> son capteur détecte quelqu’un, puis elle s’ouvre.</p>
           <p class="ro-q">→ Dans un jeu Scratch, les lutins font pareil : ils utilisent des <strong>capteurs</strong> et répètent une action jusqu’à ce qu’une condition devienne vraie.</p>` },
        { t: 'def', titre: 'Les capteurs', html:
          `<p>Les blocs « Capteurs » donnent des conditions liées à ce qui se passe dans le jeu :</p>
           <div class="ro-ligne">${cd({ touche: 'espace' })}${cd({ lutin: 'Lutin 2' })}${cd(ROUGE)}</div>` },
        { t: 'def', titre: 'Répéter jusqu’à', html: col(script([{ op: 'jusqua', c: VIDE, corps: [] }]),
          `<p>Les blocs sont répétés <strong>tant que la condition est fausse</strong>. Dès qu’elle devient <strong>vraie</strong>, on sort de la boucle.</p>`) },
        { t: 'ex', titre: 'Un mini-jeu', html: col(script(course),
          `<p>Le lutin avance quand on appuie sur la flèche droite, jusqu’à toucher la ligne d’arrivée rouge.</p>`) },
        { t: 'ex', titre: 'À toi de jouer : pair ou impair ?', html: col(script(pair),
          `<p>Le bloc « modulo » donne le <strong>reste</strong> de la division euclidienne.</p>
           <p>14 modulo 2 = 0 : 14 est <strong>pair</strong>. 7 modulo 2 = 1 : 7 est <strong>impair</strong>.</p>`) }
      ]
    }
  ];
  C.carnet.forEach(p => p.blocs.forEach(b => { b.titre = K.typo(b.titre); b.html = K.typo(b.html); }));
})(window.MJ);
