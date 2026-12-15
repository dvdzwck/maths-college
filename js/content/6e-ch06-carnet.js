/* Carnet de cours du chapitre 6 de 6e « Notion de proportionnalité ».
   Source : la leçon de David « [cours]Notion de proportionnalite.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan et ses exemples, partie par partie :
   I. Deux grandeurs proportionnelles (définition, reconnaître),
   II. Résoudre un problème de proportionnalité (linéarité multiplicative, additive, retour à l'unité),
   III. Représenter une situation de proportionnalité (tableau).
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch06'];
  const { tableau } = MJ.Prop;
  const fl = '<span class="pt-fl">→</span>';
  // Deux lignes « a → b » reliées par la même opération (schéma de linéarité de la leçon).
  const lin = (g, d, op) =>
    `<div class="pt-lin"><span>${g}</span><span class="pt-lin-op">${op}</span><span>${d}</span></div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Deux grandeurs proportionnelles', court: 'Deux grandeurs',
      blocs: [
        { t: 'ex', titre: 'La photocopieuse', html:
          `<p>Une photocopieuse imprime 90 pages en 2 minutes. Julie écrit :</p>
           <ul class="pt-fleches">
             <li>90 pages ${fl} 2 minutes</li>
             <li>45 pages ${fl} 1 minute</li>
             <li>45 × 3 = 135 pages ${fl} 3 minutes</li>
           </ul>
           <p>La photocopieuse imprime toujours <strong>45 pages par minute</strong>, c’est-à-dire 45 pages <strong>pour 1</strong> minute. Le nombre de pages est proportionnel à la durée.</p>` },
        { t: 'def', titre: 'Définition', html:
          `<p>Deux grandeurs sont <strong>proportionnelles</strong> si, en multipliant les mesures de l’une par un <strong>même nombre non nul</strong>, on obtient les mesures de l’autre.</p>
           <p>Ce nombre a souvent un sens dans la vie courante : <strong>prix au kilo</strong> (prix pour 1 kg), <strong>vitesse</strong> (distance en 1 h), nombre de <strong>pages par minute</strong> (pages en 1 min)…</p>` },
        { t: 'ex', titre: 'La recette de crêpes', html:
          `<p>« Il faut 40 cL de lait pour faire 10 crêpes » : cela fait <strong>4 cL de lait par crêpe</strong>.</p>
           <p>Pour obtenir la quantité de lait, on multiplie toujours le nombre de crêpes par 4 :</p>
           ${tableau(['Nombre de crêpes', 10, 15, 25], ['Lait (cL)', 40, 60, 100], { coef: '4' })}` },
        { t: 'ex', titre: 'Vrai ou faux ?', html:
          `<p>« Léo mesure 1,40 m à 10 ans. À 20 ans, il mesurera 2,80 m. »</p>
           <p><strong class="pt-non">Évidemment faux !</strong> La taille n’est pas proportionnelle à l’âge. Il faut toujours se demander si la situation relève du « modèle » de la proportionnalité.</p>` },
        { t: 'meth', titre: 'Reconnaître une situation de proportionnalité', html:
          `<p>Pour savoir si deux grandeurs sont proportionnelles, on se demande :</p>
           <ul>
             <li>si la première est multipliée par 2 (ou par 3…), la seconde l’est-elle aussi ?</li>
             <li>la quantité « pour 1 » (prix pour 1 article, distance en 1 heure…) reste-t-elle toujours la même ?</li>
           </ul>
           <p>Si la réponse est <strong>non, même une seule fois</strong>, les grandeurs ne sont pas proportionnelles.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<table class="pt-tab pt-tab-liste">
             <tr><td>Le prix payé et le nombre de baguettes achetées (1,20 € la baguette).</td><td class="pt-oui">proportionnel</td></tr>
             <tr><td>Le prix d’une course en taxi : 4 € de prise en charge, puis 2 € par km.</td><td class="pt-non">non : 1 km coûte 6 €, 2 km coûtent 8 €</td></tr>
             <tr><td>La masse et l’âge d’un chat.</td><td class="pt-non">non</td></tr>
             <tr><td>Le nombre de tours de piste et la distance parcourue (piste de 400 m).</td><td class="pt-oui">proportionnel</td></tr>
           </table>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Résoudre un problème de proportionnalité', court: 'Résoudre',
      blocs: [
        { t: 'ex', titre: 'Les croissants', html:
          `<p>4 croissants coûtent 5 €. Combien coûtent 12 croissants ?</p>
           <p>12 croissants, c’est <strong>3 fois plus</strong> que 4 croissants, donc on paie 3 fois plus : 3 × 5 = <strong>15 €</strong>.</p>` },
        { t: 'prop', titre: 'Linéarité pour la multiplication', html:
          `<p>Si deux grandeurs sont proportionnelles, quand on <strong>multiplie</strong> (ou <strong>divise</strong>) une mesure de l’une par un nombre, la mesure correspondante de l’autre est multipliée (ou divisée) <strong>par ce même nombre</strong>.</p>
           ${lin('4 croissants', '12 croissants', '× 3')}
           ${lin('5 €', '15 €', '× 3')}` },
        { t: 'ex', titre: 'Le jus d’orange', html:
          `<p>Avec 3 kg d’oranges, on obtient 1,2 L de jus ; avec 5 kg, on obtient 2 L. Combien de jus avec 8 kg ?</p>` },
        { t: 'prop', titre: 'Linéarité pour l’addition', html:
          `<p>Si deux grandeurs sont proportionnelles, à la <strong>somme</strong> de deux mesures de l’une correspond la <strong>somme</strong> des mesures de l’autre.</p>
           <p class="c-big">8 kg = 3 kg + 5 kg &nbsp;donc&nbsp; 1,2 L + 2 L = <strong>3,2 L</strong> de jus</p>` },
        { t: 'ex', titre: 'Le robinet qui fuit', html:
          `<p>Un robinet perd 15 L d’eau en 4 heures. Combien en perd-il en 7 heures ?</p>
           <p>On ne passe pas facilement de 4 à 7 par une multiplication simple : on cherche d’abord ce qui se passe <strong>en 1 heure</strong>.</p>` },
        { t: 'meth', titre: 'Le retour à l’unité', html:
          `<p>On calcule la valeur pour <strong>une</strong> unité, puis on multiplie.</p>
           <ul class="pt-fleches">
             <li>4 h ${fl} 15 L</li>
             <li>donc 1 h ${fl} 15 ÷ 4 = <strong>3,75 L</strong></li>
             <li>donc 7 h ${fl} 7 × 3,75 = <strong>26,25 L</strong></li>
           </ul>
           <p>Le robinet perd 3,75 L par heure, soit 26,25 L en 7 heures.</p>` },
        { t: 'ret', titre: 'Choisir la procédure la plus adaptée', html:
          `<p>5 stylos coûtent 4 €.</p>
           <ul>
             <li>Pour <strong>10 stylos</strong> : × 2 (linéarité), donc 8 €.</li>
             <li>Pour <strong>15 stylos</strong> : 10 + 5 (addition), 8 + 4 = 12 €, ou bien × 3.</li>
             <li>Pour <strong>7 stylos</strong> : retour à l’unité. 1 stylo coûte 4 ÷ 5 = 0,80 €, donc 7 × 0,80 = <strong>5,60 €</strong>.</li>
           </ul>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Représenter une situation de proportionnalité', court: 'Représenter',
      blocs: [
        { t: 'ex', titre: 'Le marché', html:
          `<p>Au marché, les tomates sont à 2,50 € le kilo. Le marchand affiche un tableau pour aller plus vite.</p>` },
        { t: 'def', titre: 'Le tableau de proportionnalité', html:
          `<p>On écrit dans la première colonne le <strong>nom de chaque grandeur avec son unité</strong>.</p>
           ${tableau(['Masse de tomates (kg)', 1, 2, 4, 6, '0,5'], ['Prix (€)', '2,50', 5, 10, 15, '1,25'], { coef: '2,50' })}
           <p>Chaque prix s’obtient en multipliant la masse par 2,50 (le prix au kilo).<br>
           Entre les colonnes, on retrouve la linéarité : 4 kg, c’est 2 fois 2 kg, donc 10 € = 2 × 5 €.</p>` },
        { t: 'att', titre: 'Un tableau qui n’est pas de proportionnalité', html:
          `${tableau(['Nombre de séances de piscine', 1, 5, 10], ['Prix payé (€)', 4, 18, 30])}
           <p>5 fois plus de séances, mais 18 € au lieu de 5 × 4 = 20 € : le prix <strong>n’est pas proportionnel</strong> au nombre de séances (il y a une réduction).</p>` },
        { t: 'ret', titre: 'À retenir', html:
          `<ul>
             <li>Deux grandeurs sont proportionnelles si on passe des mesures de l’une à celles de l’autre en multipliant <strong>toujours par le même nombre</strong> (le prix pour 1, la quantité pour 1…).</li>
             <li>Pour résoudre : <strong>linéarité</strong> (« 3 fois plus de…, donc 3 fois plus de… »), <strong>addition</strong> de deux colonnes, ou <strong>retour à l’unité</strong>.</li>
             <li>Dans un tableau, on écrit le nom des grandeurs et leurs unités.</li>
             <li>Toujours vérifier que la situation est bien une situation de proportionnalité !</li>
           </ul>` }
      ]
    }
  ];
})(window.MJ);
