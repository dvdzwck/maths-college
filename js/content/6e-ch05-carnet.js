/* Carnet de cours du chapitre 5 de 6e « Heures et durées ».
   Source : la leçon de David « [cours]Heures et durees.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch05'];
  const { cadran, frise } = MJ.Tps, { frac } = MJ.U;
  const tab = L => `<table class="hd-tab">${L.map((r, i) => `<tr>${r.map(c => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`;
  const pose = L => `<table class="hd-pose">${L.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Horaires, durées et unités', court: 'Horaires et unités',
      blocs: [
        { t: 'ex', titre: 'Le réveil de Sacha', html:
          `<div class="hd-duo"><div><p>Le réveil de Sacha affiche <span class="hd-ecran">07:45</span>. L’horloge de la cuisine indique-t-elle la même heure ?</p>
           <p>La <strong>petite aiguille</strong> indique les <strong>heures</strong>, la <strong>grande aiguille</strong> les <strong>minutes</strong>. C’est bien la même heure !</p></div>
           <figure>${cadran(465, { label: 'Horloge à 7 h 45' })}<figcaption>7 h 45 ou 19 h 45</figcaption></figure></div>` },
        { t: 'ret', titre: 'Lire l’heure', html:
          `<ul>
             <li>La grande aiguille fait un tour en <strong>60 minutes</strong> ; la petite fait un tour en <strong>12 heures</strong>.</li>
             <li>Quand la grande aiguille avance, la petite aussi : à 7 h 45, la petite aiguille est presque sur le 8.</li>
             <li>Une journée dure <strong>24 h</strong> : 7 h 45 le soir s’écrit 19 h 45.</li>
           </ul>` },
        { t: 'def', titre: 'Horaire ou durée ?', html:
          `<ul>
             <li>Un <strong>horaire</strong> indique <strong>à quel moment</strong> se produit un événement : 15 h ; 8 h 20.</li>
             <li>Une <strong>durée</strong> mesure <strong>le temps écoulé</strong> entre deux instants : 1 h 30 min ; 45 s ; 3 jours.</li>
           </ul>${frise([900, 990], ['durée : 1 h 30 min'])}` },
        { t: 'ret', titre: 'Les unités de durée', html:
          `<ul>
             <li>1 min = 60 s &emsp; 1 h = 60 min = 3 600 s</li>
             <li>1 jour = 24 h &emsp; 1 semaine = 7 jours</li>
             <li>1 an = 365 jours (366 si l’année est bissextile)</li>
             <li>1 siècle = 100 ans &emsp; 1 millénaire = 1 000 ans</li>
           </ul>
           ${tab([['une demi-heure', 'un quart d’heure', 'trois quarts d’heure'], [`${frac(1, 2)} h = 30 min`, `${frac(1, 4)} h = 15 min`, `${frac(3, 4)} h = 45 min`]])}` },
        { t: 'att', html: `<p>Les durées ne se comptent pas par dix mais par <strong>soixante</strong> : après 59 minutes vient 1 heure.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Convertir des durées', court: 'Convertir',
      blocs: [
        { t: 'ex', titre: 'Le film', html: `<p>Un film dure 137 minutes. Est-ce plus ou moins de 2 h ? On cherche combien de <strong>paquets de 60 minutes</strong> il y a dans 137.</p>` },
        { t: 'meth', titre: 'Heures, minutes et secondes', html:
          `<ul>
             <li><strong>h et min → min</strong> : on multiplie les heures par 60 et on ajoute les minutes.<br>2 h 17 min = 2 × 60 + 17 = 137 min.</li>
             <li><strong>min → h et min</strong> : on divise par 60. Le quotient donne les heures, le reste les minutes.<br>137 = 60 × 2 + 17, donc 137 min = 2 h 17 min.</li>
           </ul><p>On fait de même entre minutes et secondes.</p>` },
        { t: 'ex', html:
          `<ul><li>4 min 35 s = 4 × 60 + 35 = 275 s.</li><li>200 = 60 × 3 + 20, donc 200 s = 3 min 20 s.</li></ul>` },
        { t: 'ex', titre: 'La course à pied', html: `<p>L’application de Nora indique : « durée de la course : 1,25 h ». Ce n’est pas 1 h 25 min ! 0,25 h, c’est un quart d’heure : <strong>1,25 h = 1 h 15 min</strong>.</p>` },
        { t: 'meth', titre: 'De l’écriture à virgule aux minutes', html:
          `<p>La partie décimale est une <strong>fraction d’heure</strong> : on la multiplie par 60.</p>
           ${tab([['0,1 h', '0,25 h', '0,5 h', '0,75 h', '1 h'], ['6 min', '15 min', '30 min', '45 min', '60 min']])}
           <p>2,5 h = 2 h 30 min &emsp; 3,75 h = 3 h 45 min &emsp; 0,2 h = 0,2 × 60 = 12 min.</p>` },
        { t: 'att', titre: 'Piège classique', html: `<p>30 min est la moitié d’une heure : 1 h 30 min = <strong>1,5 h</strong>, et pas 1,30 h.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Calculer avec des horaires et des durées', court: 'Calculer',
      blocs: [
        { t: 'ex', titre: 'Le gâteau au four', html: `<p>Le gâteau est mis au four à 16 h 50 pour 35 minutes. À quelle heure faut-il le sortir ?</p>` },
        { t: 'meth', titre: 'Horaire de fin = début + durée', html:
          `<p>On ajoute les heures entre elles et les minutes entre elles, puis on convertit si on dépasse 60 minutes.</p>
           ${pose([['', '16 h', '50 min'], ['+', '', '35 min'], ['', '16 h', '85 min']])}
           <p>85 min = 1 h 25 min, donc le gâteau sort à <strong>17 h 25</strong>. Ou en passant par l’heure ronde :</p>
           ${frise([1010, 1020, 1045], ['+10 min', '+25 min'])}` },
        { t: 'meth', titre: 'Durée = fin − début', html:
          `<p>Le train part de Lille à 8 h 47 et arrive à Marseille à 13 h 22. On avance jusqu’à l’<strong>heure ronde</strong>, puis jusqu’à l’heure de fin.</p>
           ${frise([527, 540, 780, 802], ['13 min', '4 h', '22 min'])}
           <p>13 min + 4 h + 22 min = <strong>4 h 35 min</strong>.</p>` },
        { t: 'ex', titre: 'Avec une soustraction posée', html:
          `<p>22 − 47 est impossible : on transforme 1 h en 60 min. 13 h 22 min = 12 h 82 min.</p>
           ${pose([['', '12 h', '82 min'], ['−', '8 h', '47 min'], ['', '4 h', '35 min']])}` },
        { t: 'meth', titre: 'Horaire de début = fin − durée', html:
          `<p>Le car part à 7 h 20 et il faut 25 min pour aller à l’arrêt. On recule de 20 min jusqu’à 7 h, puis encore de 5 min : Malo doit partir à <strong>6 h 55</strong> au plus tard.</p>` },
        { t: 'ret', html: `<p class="c-big">Fin = début + durée<br>Durée = fin − début</p>` }
      ]
    }
  ];
})(window.MJ);
