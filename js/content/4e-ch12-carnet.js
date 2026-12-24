/* Carnet de cours du chapitre 12 de 4e « Puissances ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Puissances d'un nombre, II. Puissances de 10, III. Notation scientifique.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir).
   Les titres des blocs sont du texte brut (pas de HTML). */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch12'];
  const { H, v, P, deci } = MJ.Puis, { frac } = MJ.U;
  const [a, n] = ['a', 'n'].map(v);
  const p = (x, e) => `<span class="fm-pw">${x}<sup>${e}</sup></span>`;   // puissance écrite avec des lettres

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Puissances d’un nombre', court: 'Puissances',
      blocs: [
        { t: 'ex', titre: 'Les monstres se multiplient', html: H(
          `<p>Chaque nuit, un petit monstre se divise en deux. En partant d’un seul monstre, on en a 2, puis 4, puis 8, puis 16…</p>
           <div class="mn-nuits">${[0, 1, 2, 3, 4].map(k => `<figure>${MJ.Monst.essaim(2 ** k)}<figcaption>nuit ${k} : ${2 ** k}</figcaption></figure>`).join('')}</div>
           <p>Après 6 nuits, il y en a 2 × 2 × 2 × 2 × 2 × 2 = 64. On écrit plus simplement <strong>2^6</strong>.</p>`) },
        { t: 'def', titre: '', html:
          `<p>${a} est un nombre relatif et ${n} un entier supérieur ou égal à 2.</p>
           <p class="c-big">${p(a, n)} = ${a} × ${a} × … × ${a} &nbsp;(${n} facteurs)</p>
           <p>${p(a, n)} se lit « ${a} exposant ${n} ». Le nombre ${n} est l’<strong>exposant</strong>. ${p(a, 2)} se lit « ${a} au carré » et ${p(a, 3)} « ${a} au cube ».</p>
           <p class="c-big">${p(a, 1)} = ${a} &nbsp; et &nbsp; ${p(a, 0)} = 1 &nbsp;(si ${a} n’est pas nul)</p>` },
        { t: 'ex', titre: '', html: H(
          `<p>3^4 = 3 × 3 × 3 × 3 = <strong>81</strong></p>
           <p>(−2)^3 = (−2) × (−2) × (−2) = <strong>−8</strong></p>
           <p>${p(`(${frac(2, 5)})`, 2)} = ${frac(2, 5)} × ${frac(2, 5)} = <strong>${frac(4, 25)}</strong> &nbsp; ; &nbsp; 0,1^3 = <strong>0,001</strong></p>`) },
        { t: 'att', titre: 'Deux pièges', html: H(
          `<p>3^4 = 81, mais 3 × 4 = 12.</p>
           <p>(−5)^2 = (−5) × (−5) = <strong>25</strong>, mais −5^2 = −(5 × 5) = <strong>−25</strong> : sans parenthèses, seul 5 est au carré.</p>`) },
        { t: 'prop', titre: 'Priorités', html:
          `<p>Dans un calcul sans parenthèses, on effectue les <strong>puissances avant</strong> les multiplications, les divisions, les additions et les soustractions.</p>` },
        { t: 'ex', titre: '', html: H(
          `<p>7 + 2 × 3^2 = 7 + 2 × 9 = 7 + 18 = <strong>25</strong></p>
           <p>(7 − 9)^4 − 10 = (−2)^4 − 10 = 16 − 10 = <strong>6</strong></p>`) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Puissances de 10', court: 'Puissances de 10',
      blocs: [
        { t: 'ex', titre: 'Le tableau de numération', html:
          `<p>D’une colonne à la suivante, on divise par 10 et l’exposant diminue de 1. On continue après les unités :</p>
           <div class="mn-rangs">${[3, 2, 1, 0, -1, -2, -3].map(e => `<div${e < 0 ? ' class="mn-moins"' : ''}><b>${deci(1, e)}</b><span>${H(P(10, e))}</span></div>`).join('')}</div>` },
        { t: 'def', titre: 'Puissances de 10', html:
          `<p>${n} est un entier positif non nul.</p>
           <p class="c-big">${p(10, n)} = 10…0 &nbsp;(${n} zéros)</p>
           <p class="c-big">${p(10, `−${n}`)} = ${frac(1, p(10, n))} = 0,0…01 &nbsp;(${n} zéros, celui des unités compris)</p>` },
        { t: 'att', titre: 'Exposant négatif, nombre positif', html: H(
          `<p>10^−3 = 0,001 est un nombre <strong>positif</strong>, proche de 0. Ce n’est pas −1 000 !</p>`) },
        { t: 'meth', titre: 'Multiplier par une puissance de 10', html: H(
          `<p>• Multiplier par 10^4 : chaque chiffre prend une valeur 10^4 fois plus grande. La virgule se place 4 rangs plus à <strong>droite</strong>.</p>
           <p>• Multiplier par 10^−3, c’est diviser par 10^3. La virgule se place 3 rangs plus à <strong>gauche</strong>.</p>
           <p>3,45 × 10^4 = <strong>34 500</strong> &nbsp; ; &nbsp; 27 × 10^−3 = <strong>0,027</strong> &nbsp; ; &nbsp; 0,006 × 10^2 = <strong>0,6</strong></p>`) },
        { t: 'meth', titre: 'Calculer avec des puissances de 10', html: H(
          `<p>Pas de formule à apprendre : on revient au sens de l’écriture.</p>
           <p>10^2 × 10^3 = 100 × 1 000 = 100 000 = <strong>10^5</strong> &nbsp;(2 facteurs 10, puis 3 facteurs 10)</p>
           <p>${frac('10^6', '10^2')} = ${frac('1 000 000', '100')} = 10 000 = <strong>10^4</strong></p>
           <p>10^4 × 10^−1 = 10 000 × 0,1 = 1 000 = <strong>10^3</strong></p>`) },
        { t: 'ret', titre: 'Les préfixes, du nano au giga', html:
          `<div class="mn-prefixes">${MJ.Puis.PREFIXES.map(([t, s, e]) => `<div><b>${t} (${s})</b><span>${H(P(10, e))}</span></div>`).join('')}</div>
           ${H('<p>64 Go = 64 × 10^9 octets &nbsp; ; &nbsp; 2 µm = 2 × 10^−6 m = 0,000 002 m</p>')}` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Notation scientifique', court: 'Notation scientifique',
      blocs: [
        { t: 'ex', titre: 'La calculatrice', html: H(
          `<p>On tape 450 000 × 6 000 000. L’écran affiche <code class="fm-ecran">2.7E12</code>, c’est-à-dire <strong>2,7 × 10^12</strong> : le nombre a trop de chiffres, l’exposant donne tout de suite sa taille.</p>`) },
        { t: 'def', titre: '', html:
          `<p>Tout nombre décimal positif non nul s’écrit d’une seule façon sous la forme</p>
           <p class="c-big">${a} × ${p(10, n)}</p>
           <p>• ${a} est un nombre décimal avec <strong>un seul chiffre non nul avant la virgule</strong> (1 ≤ ${a} &lt; 10) ;<br>• ${n} est un nombre entier relatif.</p>` },
        { t: 'ex', titre: '', html: H(
          `<p>384 000 = <strong>3,84 × 10^5</strong> &nbsp; ; &nbsp; 0,000 72 = <strong>7,2 × 10^−4</strong></p>
           <p>56 × 10^3 = 56 000 = <strong>5,6 × 10^4</strong> (et non 56 × 10^3)</p>`) },
        { t: 'meth', titre: 'Comparer deux nombres positifs', html: H(
          `<p>On compare d’abord les <strong>exposants</strong>. S’ils sont égaux, on compare les nombres devant.</p>
           <p>Terre-Soleil : 1,5 × 10^8 km. Terre-Lune : 3,84 × 10^5 km. Comme 8 &gt; 5, c’est le Soleil le plus loin.</p>`) },
        { t: 'meth', titre: 'Donner un ordre de grandeur', html: H(
          `<p>On arrondit le nombre devant : 3,84 × 10^5 est proche de <strong>4 × 10^5</strong>.</p>
           <p>Une bactérie mesure environ 10^−6 m et un atome 10^−10 m : la bactérie est environ 10 000 fois plus grande.</p>`) }
      ]
    }
  ];
})(window.MJ);
