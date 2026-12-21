/* Carnet de cours du chapitre 6 de 3e « Trigonométrie ».
   Source : la leçon de David « [cours]Trigonometrie.tex » (Drive, Mes cours de collège, 3e, chapitre 6).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Vocabulaire du triangle rectangle, II. Cosinus, sinus et tangente, III. Calculer une longueur, IV. Calculer un angle.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch06'];
  const { frac } = MJ.U;
  const { v, ang, seg, rap, fig } = MJ.Trigo;
  const T = (D, E, F) => ({ D, E, F });
  const ABC = T('A', 'B', 'C');

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vocabulaire du triangle rectangle', court: 'Vocabulaire',
      blocs: [
        { t: 'ex', titre: 'La pente de la route', html:
          `<p>Un panneau routier indique une pente de 10 % : la route monte de 10 m pour 100 m parcourus à l’horizontale. Quel angle fait-elle avec l’horizontale ? Et une piste de ski noire qui descend de 60 m sur 100 m ?</p>
           <p class="tr-q">→ Pythagore relie trois <strong>longueurs</strong> ; il ne parle pas d’<strong>angles</strong>. La trigonométrie (du grec « mesure du triangle ») fait le lien entre les angles et les longueurs d’un triangle rectangle.</p>` },
        { t: 'ex', titre: 'L’échelle contre le mur', html:
          `<p>Une échelle est posée contre un mur vertical. Le mur, le sol et l’échelle forment un triangle rectangle. Si l’on regarde l’angle au pied de l’échelle, le sol est « à côté » de cet angle, le mur est « en face », et l’échelle est le plus grand côté.</p>
           <p class="tr-q">→ Pour parler des angles d’un triangle rectangle, il faut d’abord nommer ses côtés par rapport à l’angle regardé.</p>` },
        { t: 'def', titre: 'Côtés relatifs à un angle aigu', html:
          `<div class="tr-cote-a-cote">${fig({ t: ABC, a: 4, b: 3, rot: 0, flip: true, angle: 'B', cotes: { e: 'adjacent', f: 'opposé', h: 'hypoténuse' }, couleurs: { e: '#2a9d8f', f: '#e76f51', h: '#1d3557' }, classe: 'tr-fig-carnet' })}
           <div><p>Dans un triangle ${v('ABC')} rectangle en ${v('A')}, pour l’angle aigu ${ang('ABC')} :</p>
           <ul>
             <li>l’<strong>hypoténuse</strong> est le côté opposé à l’angle droit : ${seg('BC')} ;</li>
             <li>le <strong>côté adjacent</strong> à ${ang('ABC')} est le côté de l’angle qui n’est pas l’hypoténuse : ${seg('AB')} ;</li>
             <li>le <strong>côté opposé</strong> à ${ang('ABC')} est le côté qui ne touche pas le sommet ${v('B')} : ${seg('AC')}.</li>
           </ul></div></div>` },
        { t: 'att', titre: 'Ça dépend de l’angle !', html:
          `<p>Les côtés « adjacent » et « opposé » <strong>dépendent de l’angle choisi</strong> : pour l’angle ${ang('ACB')}, le côté adjacent est ${seg('AC')} et le côté opposé est ${seg('AB')}. L’hypoténuse, elle, ne change pas.</p>` },
        { t: 'ex', titre: 'Exercice', html:
          `<p>${v('EFG')} est un triangle rectangle en ${v('F')}. Pour l’angle ${ang('FEG')} : hypoténuse ${seg('EG')}, côté adjacent ${seg('EF')}, côté opposé ${seg('FG')}.</p>
           <p>Pour l’angle ${ang('FGE')} : hypoténuse ${seg('EG')}, côté adjacent ${seg('FG')}, côté opposé ${seg('EF')}.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Cosinus, sinus et tangente', court: 'cos, sin, tan',
      blocs: [
        { t: 'ex', titre: 'Trois échelles, un même angle', html:
          `<p>Trois échelles de 2 m, 4 m et 5 m sont posées contre un mur en faisant toutes le même angle avec le sol. Leurs pieds sont à 0,6 m, 1,2 m et 1,5 m du mur.</p>
           <p class="c-big">${frac('0,6', 2)} = 0,3 &nbsp; ${frac('1,2', 4)} = 0,3 &nbsp; ${frac('1,5', 5)} = 0,3</p>
           <p class="tr-q">→ Le quotient ${frac('côté adjacent', 'hypoténuse')} ne dépend pas de la taille de l’échelle mais seulement de l’angle : on lui donne un nom, le <strong>cosinus</strong> de l’angle.</p>` },
        { t: 'def', titre: 'Définitions', html:
          `<p>Dans un triangle rectangle, pour un angle aigu ${ang('B')} :</p>
           <p class="c-big tr-formules">cos ${ang('B')} = ${frac('côté adjacent', 'hypoténuse')} &nbsp;&nbsp; sin ${ang('B')} = ${frac('côté opposé', 'hypoténuse')} &nbsp;&nbsp; tan ${ang('B')} = ${frac('côté opposé', 'côté adjacent')}</p>` },
        { t: 'ret', titre: 'Moyen mnémotechnique : CAH – SOH – TOA', html:
          `<p class="c-big"><strong>C</strong>os = <strong>A</strong>dj / <strong>H</strong>yp ; <strong>S</strong>in = <strong>O</strong>pp / <strong>H</strong>yp ; <strong>T</strong>an = <strong>O</strong>pp / <strong>A</strong>dj</p>` },
        { t: 'ex', titre: 'Dans le triangle ABC rectangle en A', html:
          `<div class="tr-cote-a-cote">${fig({ t: ABC, a: 4, b: 3, rot: 0, flip: true, angle: 'B', classe: 'tr-fig-carnet tr-fig-petite' })}
           <p class="c-big">cos ${ang('ABC')} = ${rap('AB', 'BC')} &nbsp; sin ${ang('ABC')} = ${rap('AC', 'BC')} &nbsp; tan ${ang('ABC')} = ${rap('AC', 'AB')} &nbsp; et &nbsp; cos ${ang('ACB')} = ${rap('AC', 'BC')}</p></div>` },
        { t: 'prop', titre: 'Propriétés', html:
          `<ul>
             <li>L’hypoténuse étant le plus grand côté, le cosinus et le sinus d’un angle aigu sont <strong>compris entre 0 et 1</strong>.</li>
             <li>La tangente est un nombre positif qui <strong>peut être supérieur à 1</strong>.</li>
             <li>Ces nombres ne dépendent que de l’angle, pas de la taille du triangle (les triangles sont des agrandissements les uns des autres).</li>
           </ul>` },
        { t: 'att', titre: 'Attention à la calculatrice !', html:
          `<p>La calculatrice doit être en mode <strong>degrés</strong> (symbole D ou DEG à l’écran). Vérification : cos(60) = 0,5.</p>
           <p>Valeurs à connaître : cos 60° = 0,5 ; sin 30° = 0,5 ; tan 45° = 1.</p>` },
        { t: 'ex', titre: 'Exercice', html:
          `<p>${v('RST')} est un triangle rectangle en ${v('S')} avec ${v('RS')} = 8, ${v('ST')} = 6 et ${v('RT')} = 10.</p>
           <p class="c-big">cos ${ang('SRT')} = ${frac(8, 10)} = 0,8 &nbsp; sin ${ang('SRT')} = ${frac(6, 10)} = 0,6 &nbsp; tan ${ang('SRT')} = ${frac(6, 8)} = 0,75</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Calculer une longueur', court: 'Une longueur',
      blocs: [
        { t: 'ex', titre: 'La hauteur du cerf-volant', html:
          `<p>Le fil d’un cerf-volant mesure 40 m et fait un angle de 35° avec le sol. À quelle hauteur vole le cerf-volant ? On connaît un angle et une longueur du triangle rectangle : la trigonométrie va donner la longueur manquante.</p>
           <p class="c-big">sin 35° = ${frac(v('h'), 40)} &nbsp; donc &nbsp; ${v('h')} = 40 × sin 35° ≈ 22,9 m</p>` },
        { t: 'meth', titre: 'Méthode', html:
          `<ol>
             <li>Repérer le triangle rectangle, l’angle connu, le côté connu et le côté cherché.</li>
             <li>Choisir la formule (cos, sin ou tan) qui relie ces deux côtés à l’angle.</li>
             <li>Remplacer et calculer avec le produit en croix.</li>
           </ol>` },
        { t: 'ex', titre: 'Le côté cherché est au numérateur', html:
          `<div class="tr-cote-a-cote">${fig({ t: T('F', 'E', 'G'), a: 6.6, b: 4.6, rot: 0, angle: 'E', angleTxt: '35°', cotes: { h: '8 cm', e: '?' }, couleurs: { e: '#e63946' }, classe: 'tr-fig-carnet tr-fig-petite' })}
           <div><p>${v('EFG')} est rectangle en ${v('F')}, ${v('EG')} = 8 cm et ${ang('FEG')} = 35°. Calculer ${v('EF')}.</p>
           <p>Pour l’angle ${ang('E')} : ${seg('EF')} est adjacent, ${seg('EG')} est l’hypoténuse. On utilise le cosinus :</p>
           <p class="c-big">cos ${ang('FEG')} = ${rap('EF', 'EG')} &nbsp; soit &nbsp; cos 35° = ${frac(v('EF'), 8)} &nbsp; donc &nbsp; ${v('EF')} = 8 × cos 35° ≈ 6,6 cm</p></div></div>` },
        { t: 'ex', titre: 'Le côté cherché est au dénominateur', html:
          `<p>${v('RST')} est rectangle en ${v('S')}, ${v('RS')} = 5 cm et ${ang('SRT')} = 40°. Calculer ${v('RT')}.</p>
           <p>${seg('RS')} est adjacent à ${ang('R')} et ${seg('RT')} est l’hypoténuse :</p>
           <p class="c-big">cos 40° = ${frac(5, v('RT'))} &nbsp; donc &nbsp; ${v('RT')} = ${frac(5, 'cos 40°')} ≈ 6,5 cm</p>
           <p class="tr-q">→ Vérification : l’hypoténuse est bien le plus grand côté.</p>` },
        { t: 'ret', titre: 'Calcul de tête', html:
          `<p>Avec cos 60° = 0,5 : si l’hypoténuse mesure 10, le côté adjacent mesure 10 × 0,5 = 5.</p>
           <p>Si le côté adjacent mesure 6 et cos ${ang('B')} = 0,4, l’hypoténuse mesure 6 ÷ 0,4 = 15.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Calculer un angle', court: 'Un angle',
      blocs: [
        { t: 'ex', titre: 'Le toboggan', html:
          `<p>Un toboggan descend de 2 m de haut sur une longueur de glisse de 4 m. Pour qu’il soit sûr, son inclinaison ne doit pas dépasser 40°. On connaît deux longueurs : il faut retrouver l’angle.</p>
           <p class="c-big">sin α = ${frac(2, 4)} = 0,5 &nbsp; donc &nbsp; α = 30° : le toboggan est sûr.</p>` },
        { t: 'meth', titre: 'Méthode', html:
          `<p>On calcule le cosinus (ou le sinus, ou la tangente) de l’angle avec deux longueurs connues, puis on utilise les touches <strong>Arccos</strong> (cos⁻¹), <strong>Arcsin</strong> (sin⁻¹) ou <strong>Arctan</strong> (tan⁻¹) de la calculatrice.</p>` },
        { t: 'ex', titre: 'La rampe d’accès', html:
          `<p>Une rampe pour fauteuil roulant monte de 0,5 m sur une distance horizontale de 6 m. La réglementation impose une pente inférieure à 5°. Est-elle conforme ?</p>
           <p class="c-big">tan α = ${frac('opposé', 'adjacent')} = ${frac('0,5', 6)} &nbsp; donc &nbsp; α = arctan(${frac('0,5', 6)}) ≈ 4,8°</p>
           <p class="tr-q">→ 4,8° &lt; 5° : la rampe est conforme.</p>` },
        { t: 'ex', titre: 'La pente de la route', html:
          `<p>Une route de pente 10 % monte de 10 m pour 100 m à l’horizontale : tan α = ${frac(10, 100)} = 0,1, donc α ≈ 6°.</p>
           <p>La piste noire de pente 60 % : tan α = ${frac(60, 100)} = 0,6, donc α ≈ 31°.</p>` },
        { t: 'ret', titre: 'Les valeurs remarquables', html:
          `<p class="c-big">cos α = 0,5 → α = 60° &nbsp; · &nbsp; sin α = 0,5 → α = 30° &nbsp; · &nbsp; tan α = 1 → α = 45°</p>` }
      ]
    }
  ];
})(window.MJ);
