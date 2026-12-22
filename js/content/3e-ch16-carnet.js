/* Carnet de cours du chapitre 16 de 3e « Agrandissements, réductions et sections de solides ».
   Source : la leçon de David « [cours]Agrandissements reductions et sections de solides.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Sections planes, II. Volume d'une boule, III. Agrandissements et réductions.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch16'];
  const { frac } = MJ.U;
  const { v, K, cone, pyramide, pave, cube, cylindre, sphere, boule, cornet, dinos } = MJ.Sol;
  const deux = (...f) => `<div class="dn-deux">${f.map(([s, l]) => `<figure>${s}<figcaption>${l}</figcaption></figure>`).join('')}</div>`;
  const r = v('r'), R = v('R'), d = v('d');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Sections planes de solides', court: 'Sections',
      blocs: [
        { t: 'ex', titre: 'Au rayon charcuterie', html:
          `<p>Le boucher coupe un saucisson (un cylindre) : bien droit, il obtient des rondelles (disques) ; dans le sens de la longueur, de longues tranches (rectangles). Une tranche de pain de mie (un pavé) donne un rectangle, une tranche de melon (une boule) un disque.</p>
           <p class="dn-q">→ La forme obtenue dépend du solide <strong>et</strong> de la position du plan.</p>` },
        { t: 'def', titre: 'Section', html: `<p>La figure obtenue en coupant un solide par un plan s’appelle une <strong>section</strong>.</p>` },
        { t: 'prop', titre: 'Pavé droit et cube', html:
          `${deux([pave({ L: 9, P: 5, H: 6, coupe: 'cote' }), 'plan parallèle à la face BCGF'], [pave({ L: 9, P: 6, H: 6, coupe: 'arete' }), 'plan parallèle à l’arête [BF]'])}
           <ul><li>Plan <strong>parallèle à une face</strong> : la section est un <strong>rectangle</strong> de mêmes dimensions que cette face.</li>
           <li>Plan <strong>parallèle à une arête</strong> : la section est un <strong>rectangle</strong>.</li></ul>
           <p>Pour un cube, la section parallèle à une face est un <strong>carré</strong> identique à la face.</p>` },
        { t: 'prop', titre: 'Cylindre', html:
          `${deux([cylindre({ R: 4, H: 8, coupe: 'perp' }), 'plan perpendiculaire à l’axe'], [cylindre({ R: 4, H: 8, coupe: 'axe' }), 'plan parallèle à l’axe'])}
           <ul><li>Plan <strong>perpendiculaire à l’axe</strong> : un <strong>disque</strong> de même rayon que la base.</li>
           <li>Plan <strong>parallèle à l’axe</strong> : un <strong>rectangle</strong>.</li></ul>` },
        { t: 'prop', titre: 'Pyramide et cône', html:
          `${deux([pyramide({ H: 9, c: 8, h: 4.5 }), 'pyramide : un polygone de même forme que la base'], [cone({ H: 9, R: 4.5, h: 4.5 }), 'cône : un disque'])}
           <p>Plan <strong>parallèle à la base</strong> : la section est une <strong>réduction</strong> de la base.</p>
           <p>Le petit solide obtenu au sommet est une réduction du grand, de rapport ${K} = ${frac('SO′', 'SO')} (rapport des hauteurs).</p>` },
        { t: 'prop', titre: 'Sphère et boule', html:
          `${sphere({ R: 5, d: 3, lab: { R: 'R', d: 'd', r: 'r' } })}
           <p>La section d’une <strong>sphère</strong> par un plan est un <strong>cercle</strong> ; celle d’une <strong>boule</strong> est un <strong>disque</strong>.</p>
           <p>Si ${d} est la distance du centre O au plan, le triangle OHM est rectangle en H. D’après Pythagore :</p>
           <p class="c-big">${r}² = ${R}² − ${d}²</p>
           <p>Si ${d} = 0, la section est un <strong>grand cercle</strong>, de rayon ${R}.</p>` },
        { t: 'ex', titre: 'La tranche d’orange', html:
          `${sphere({ R: 5, d: 3, lab: { R: '5 cm', d: '3 cm', r: '?' } })}
           <p>Une orange sphérique a un rayon de 5 cm. On la coupe à 3 cm du centre :</p>
           <p>${r}² = 5² − 3² = 25 − 9 = 16, donc ${r} = 4 cm. La section est un disque de rayon 4 cm.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Volume d’une boule', court: 'Volume d’une boule',
      blocs: [
        { t: 'ex', titre: 'Combien d’air dans un ballon ?', html:
          `${boule({ r: 'r', tube: true })}
           <p>On ne peut pas « déplier » une boule comme un pavé : il faut une formule. Archimède l’a trouvée il y a plus de 2 000 ans : une boule occupe exactement les ${frac(2, 3)} du cylindre dans lequel elle est enfermée.</p>
           <p class="dn-q">→ Ballon de basket de rayon 12 cm : V = ${frac(4, 3)} × π × 12³ = 2 304π ≈ 7 238 cm³, soit environ 7,2 L d’air.</p>` },
        { t: 'prop', titre: 'Formule', html:
          `<p>Le volume d’une boule de rayon ${r} est :</p><p class="c-big">V = ${frac(4, 3)} × π × ${r}³</p>` },
        { t: 'att', titre: '', html: `<p>On utilise le <strong>rayon</strong>, pas le diamètre. Le résultat est dans l’unité de longueur au cube (cm³, m³…).</p>` },
        { t: 'ex', titre: 'La boule de glace', html:
          `${boule({ d: '5 cm' })}
           <p>Le diamètre est 5 cm, donc le rayon est 2,5 cm.</p>
           <p>V = ${frac(4, 3)} × π × 2,5³ = ${frac(4, 3)} × π × 15,625 ≈ 65,4 cm³.</p>` },
        { t: 'meth', titre: 'Calculer de tête', html:
          `<ol><li>Trouver le <strong>rayon</strong> (diamètre ÷ 2).</li><li>Calculer ${r}³ = ${r} × ${r} × ${r}.</li><li>Diviser par 3, puis multiplier par 4 : c’est le nombre de π.</li></ol>
           <p>Rayon 3 cm : 3³ = 27, puis 27 ÷ 3 = 9 et 9 × 4 = 36. Volume : <strong>36π cm³</strong> ≈ 113,1 cm³.</p>` },
        { t: 'ex', titre: 'Le cornet de glace', html:
          `${cornet({ R: 3, H: 10 })}
           <p>Cône : ${frac(1, 3)} × π × 3² × 10 = 30π cm³.</p>
           <p>Demi-boule : la moitié de 36π, soit 18π cm³.</p>
           <p>Total : 30π + 18π = <strong>48π</strong> ≈ 151 cm³.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Agrandissements et réductions', court: 'Agrandissements',
      blocs: [
        { t: 'ex', titre: 'La maquette de la tour', html:
          `<p>Une maquette divise toutes les longueurs par 10. Faut-il 10 fois moins de peinture ? 10 fois moins de sable pour la remplir ?</p>
           <p>Un carré de 10 cm de côté réduit à 1 cm passe de 100 cm² à 1 cm² : aire divisée par 100. Un cube de 10 cm d’arête réduit à 1 cm passe de 1 000 cm³ à 1 cm³ : volume divisé par 1 000.</p>
           <p class="dn-q">→ Les longueurs, les aires et les volumes ne sont pas multipliés par le même nombre.</p>` },
        { t: 'prop', titre: 'Effet sur les longueurs, les aires et les volumes', html:
          `<p>Dans un agrandissement ou une réduction de rapport ${K} :</p>
           <table class="dn-tab"><tr><th>les <strong>longueurs</strong> sont multipliées par</th><td>${K}</td></tr><tr><th>les <strong>aires</strong> sont multipliées par</th><td>${K}²</td></tr><tr><th>les <strong>volumes</strong> sont multipliés par</th><td>${K}³</td></tr></table>
           <p>Si ${K} &gt; 1, c’est un agrandissement ; si 0 &lt; ${K} &lt; 1, c’est une réduction.</p>` },
        { t: 'ex', titre: 'Le bébé et l’adulte', html:
          `${dinos({ h: 2, t: '2 m' }, { h: 6, t: '6 m' })}
           <p>L’adulte a la même forme que le bébé, avec ${K} = 6 ÷ 2 = 3.</p>
           <p>Ses griffes sont 3 fois plus longues, l’aire de ses empreintes est 3² = 9 fois plus grande, et sa masse (comme son volume) est 3³ = 27 fois plus grande !</p>` },
        { t: 'ex', titre: 'Le cône de glace', html:
          `${cone({ H: 12, R: 5, h: 3, lab: { H: '12 cm', h: '3 cm' } })}
           <p>Un cône de hauteur SO = 12 cm a un volume de 96π cm³. On le coupe parallèlement à sa base à SO′ = 3 cm du sommet.</p>
           <p>Rapport de réduction : ${K} = ${frac(3, 12)} = ${frac(1, 4)}.</p>
           <p>Volume du petit cône : 96π × (${frac(1, 4)})³ = 96π × ${frac(1, 64)} = 1,5π ≈ 4,7 cm³.</p>` },
        { t: 'meth', titre: 'Le solide tronqué', html:
          `${pyramide({ H: 6, c: 6, h: 3, lab: { H: '6 cm', h: '3 cm', R: '6 cm' } })}
           <ol><li>Volume du grand solide : 6 × 6 × 6 ÷ 3 = 72 cm³.</li><li>Rapport : ${K} = 3 ÷ 6 = ${frac(1, 2)}. Petit solide : 72 × ${frac(1, 8)} = 9 cm³.</li><li>Tronc (ce qui reste) : on <strong>soustrait</strong>, 72 − 9 = 63 cm³.</li></ol>` },
        { t: 'ex', titre: 'Le verre rempli à mi-hauteur', html:
          `${cone({ H: 10, R: 5, h: 5, bas: true, plein: '#9fd3f2', lab: { H: '10 cm', h: '5 cm' } })}
           <p>Le liquide forme un petit cône de rapport ${K} = 0,5. Son volume est multiplié par 0,5³ = ${frac(1, 8)} : rempli à mi-hauteur, le verre ne contient qu’<strong>un huitième</strong> de son volume !</p>` },
        { t: 'meth', titre: 'Retrouver le rapport', html:
          `<p>Aires multipliées par 9 : ${K}² = 9, donc ${K} = 3.</p><p>Volumes multipliés par 8 : ${K}³ = 8, donc ${K} = 2.</p>` }
      ]
    }
  ];
})(window.MJ);
