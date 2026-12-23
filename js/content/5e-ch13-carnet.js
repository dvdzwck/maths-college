/* Carnet de cours du chapitre 13 de 5e « Découvrir les nombres décimaux relatifs ».
   Source : la leçon de David « [cours]Decouvrir les nombres decimaux relatifs.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Les nombres relatifs, II. Droite graduée, III. Comparer des nombres relatifs, IV. Repérage dans le plan.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch13'];
  const { droite } = MJ.Dec, { plan, cpl } = MJ.Rel;
  const v = l => `<i class="m-var">${l}</i>`;   // lettre en italique (x ≠ ×)
  const note = t => `<em class="bq-note">(${t})</em>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Les nombres relatifs', court: 'Relatifs',
      blocs: [
        { t: 'ex', titre: 'Sous la mer', html:
          `<p>La Mer Morte est à 430 m <strong>sous</strong> le niveau de la mer : on note son altitude <strong>−430 m</strong>. Le mont Blanc est à 4 806 m <strong>au-dessus</strong> : on note <strong>+4 806 m</strong> ou simplement 4 806 m.</p>` },
        { t: 'def', html:
          `<ul>
             <li>Un <strong>nombre relatif</strong> est formé d’un <strong>signe</strong> (+ ou −) et d’une <strong>distance à zéro</strong>.</li>
             <li>Les nombres précédés du signe − sont <strong>négatifs</strong> ; ceux précédés du signe + sont <strong>positifs</strong>. On peut omettre le signe +.</li>
             <li>0 est à la fois positif et négatif ; il n’a pas de signe.</li>
           </ul>` },
        { t: 'ex', html:
          `<ul>
             <li>−7,5 est un nombre négatif ; sa distance à zéro est 7,5.</li>
             <li>+3 = 3 est un nombre positif ; sa distance à zéro est 3.</li>
           </ul>` },
        { t: 'def', titre: 'Nombres opposés', html:
          `<p>Deux nombres relatifs sont <strong>opposés</strong> s’ils ont la <strong>même distance à zéro</strong> et des <strong>signes contraires</strong>.</p>` },
        { t: 'ex', html:
          `${droite({ debut: -6000, pas: 1000, n: 12, labels: [1, 6, 11], largeur: 520, points: [{ i: 1, nom: '−5' }, { i: 11, nom: '5' }] })}
           <ul><li>L’opposé de 5 est −5.</li><li>L’opposé de −2,8 est 2,8.</li><li>L’opposé de 0 est 0.</li></ul>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Droite graduée', court: 'Droite graduée',
      blocs: [
        { t: 'ex', titre: 'La frise chronologique', html:
          `<p>Sur une frise, l’an 0 sert d’origine. Jules César est mort en 44 av. J.-C. : on peut le repérer par <strong>−44</strong>. La prise de la Bastille a eu lieu en 1789 : on la repère par <strong>1 789</strong>.</p>` },
        { t: 'def', html:
          `<p>Sur une droite graduée d’origine O, chaque point est repéré par un nombre relatif appelé son <strong>abscisse</strong>.</p>
           <p>Les nombres <strong>positifs</strong> sont à <strong>droite</strong> de l’origine, les nombres <strong>négatifs</strong> à <strong>gauche</strong>.</p>` },
        { t: 'ex', html:
          `${droite({ debut: -6000, pas: 500, n: 24, labels: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], largeur: 500, points: [{ i: 3, nom: 'A' }, { i: 8, nom: 'B' }, { i: 15, nom: 'C' }, { i: 20, nom: 'D' }] })}
           <p>L’abscisse de A est −4,5 ; on note <strong>A(−4,5)</strong>. De même B(−2), C(1,5) et D(4).</p>
           <p>La distance à zéro de −2 est 2 ; celle de 4 est 4.</p>` },
        { t: 'meth', titre: 'Lire une abscisse', html:
          `<ol><li>On cherche la valeur d’<strong>une</strong> graduation avec deux nombres déjà écrits.</li><li>On compte les graduations à partir de 0.</li><li>À gauche de 0, on écrit le signe <strong>−</strong>.</li></ol>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Comparer des nombres relatifs', court: 'Comparer',
      blocs: [
        { t: 'ex', titre: 'Le froid polaire', html:
          `<p>Il fait −8 °C à Oslo et −15 °C à Moscou. Où fait-il le plus froid ? À Moscou : <strong>−15 &lt; −8</strong>. Pourtant 15 &gt; 8 !</p>` },
        { t: 'prop', titre: 'Dans quel ordre ?', html:
          `<ul>
             <li>Sur une droite graduée, les nombres sont rangés dans l’ordre <strong>croissant</strong> de la gauche vers la droite.</li>
             <li>Un nombre négatif est toujours <strong>plus petit</strong> qu’un nombre positif.</li>
             <li>Si deux nombres sont <strong>positifs</strong>, le plus petit est celui qui a la <strong>plus petite</strong> distance à zéro.</li>
             <li>Si deux nombres sont <strong>négatifs</strong>, le plus petit est celui qui a la <strong>plus grande</strong> distance à zéro.</li>
           </ul>` },
        { t: 'ex', html:
          `<ul>
             <li>−3 &lt; 2 ${note('négatif &lt; positif')}</li>
             <li>4,2 &gt; 4,05 ${note('deux positifs')}</li>
             <li>−7 &lt; −2,5 ${note('deux négatifs : 7 &gt; 2,5')}</li>
           </ul>` },
        { t: 'ret', titre: 'Ranger', html: `<p>Ordre croissant, du plus petit au plus grand :</p><p class="c-big">−7 &lt; −2,5 &lt; −1 &lt; 0 &lt; 1,2 &lt; 3</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Repérage dans le plan', court: 'Le plan',
      blocs: [
        { t: 'ex', titre: 'La bataille navale', html:
          `<p>Au jeu de la bataille navale, on repère une case par une lettre et un chiffre. Dans le plan, on repère un point par <strong>deux nombres relatifs</strong>.</p>` },
        { t: 'def', html:
          `<p>Un <strong>repère du plan</strong> est formé de deux droites graduées perpendiculaires de même origine O :</p>
           <ul><li>l’<strong>axe des abscisses</strong>, horizontal ;</li><li>l’<strong>axe des ordonnées</strong>, vertical.</li></ul>
           <p>Chaque point M est repéré par un couple de nombres relatifs (${v('x')} ; ${v('y')}), ses <strong>coordonnées</strong> : ${v('x')} est l’<strong>abscisse</strong>, ${v('y')} est l’<strong>ordonnée</strong>. On note M(${v('x')} ; ${v('y')}).</p>` },
        { t: 'ex', html:
          `${plan({ x: [-5, 5], y: [-4, 4], axes: true, pointilles: { x: 3, y: 2 }, points: [{ x: 3, y: 2, nom: 'A' }, { x: -4, y: 1, nom: 'B', couleur: '#1d5fbf' }, { x: -2, y: -3, nom: 'C', couleur: '#1b7a42' }, { x: 2, y: -1, nom: 'D', couleur: '#a34a00' }, { x: 0, y: 3, nom: 'E', couleur: '#7438a8' }] })}
           <p>A${cpl(3, 2)} : on avance de 3 vers la droite, puis on monte de 2.</p>
           <p>B${cpl(-4, 1)} ; C${cpl(-2, -3)} ; D${cpl(2, -1)} ; E${cpl(0, 3)}.</p>` },
        { t: 'ret', titre: 'Toujours dans cet ordre', html: `<p class="c-big">On donne toujours l’abscisse en premier !</p>` }
      ]
    }
  ];
})(window.MJ);
