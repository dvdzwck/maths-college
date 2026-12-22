/* Carnet de cours du chapitre 18 de 3e « Puissances et écriture scientifique ».
   Un onglet par grande partie, sur le plan du cours de David :
   I. Puissances d'un nombre, II. Règles de calcul, III. Puissances de 10 et préfixes, IV. Écriture scientifique.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir).
   Les titres des blocs sont du texte brut (pas de HTML). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch18'];
  const { H, v } = MJ.Puis, { frac } = MJ.U;
  const [a, b, m, n] = ['a', 'b', 'm', 'n'].map(v);
  const p = (x, e) => `<span class="fm-pw">${x}<sup>${e}</sup></span>`;   // puissance écrite avec des lettres

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Puissances d’un nombre', court: 'Puissances',
      blocs: [
        { t: 'ex', titre: 'La rumeur du collège', html: H(
          `<p>Lundi, Emma raconte un secret à 3 amis. Mardi, chacun le répète à 3 nouveaux élèves, et ainsi de suite.</p>
           <p>Mardi, 3 × 3 = 9 élèves l’apprennent, mercredi 3 × 3 × 3 = 27. Le lundi suivant, ils sont 6 561 !</p>
           <p>Pour éviter d’écrire de longs produits, on note 3^8 : c’est une <strong>puissance</strong> de 3.</p>`) },
        { t: 'def', titre: '', html:
          `<p>${a} est un nombre et ${n} un entier positif non nul.</p>
           <p class="c-big">${p(a, n)} = ${a} × ${a} × … × ${a} &nbsp;(${n} facteurs)</p>
           <p>${p(a, n)} se lit « ${a} exposant ${n} ». Par convention, ${p(a, 1)} = ${a} et, si ${a} n’est pas nul, ${p(a, 0)} = 1.</p>
           <p class="c-big">${p(a, `−${n}`)} = ${frac(1, p(a, n))}</p>
           <p>${p(a, `−${n}`)} est l’<strong>inverse</strong> de ${p(a, n)} (avec ${a} non nul).</p>` },
        { t: 'ex', titre: '', html: H(
          `<p>2^5 = 2 × 2 × 2 × 2 × 2 = <strong>32</strong> &nbsp; ; &nbsp; 7^0 = <strong>1</strong></p>
           <p>5^−2 = ${frac(1, '5^2')} = ${frac(1, 25)} = <strong>0,04</strong></p>
           <p>${p(`(${frac(2, 3)})`, 3)} = ${frac(8, 27)}</p>`) },
        { t: 'prop', titre: 'Signe d’une puissance d’un nombre négatif', html: H(
          `<p>Elle est <strong>positive</strong> si l’exposant est <strong>pair</strong>, <strong>négative</strong> si l’exposant est <strong>impair</strong>.</p>
           <p>(−3)^2 = 9 &nbsp; ; &nbsp; (−2)^3 = −8</p>`) },
        { t: 'att', titre: 'Les parenthèses changent tout', html: H(
          `<p>(−3)^2 = 9, mais −3^2 = −9. Et 2^5 n’est pas égal à 2 × 5.</p>`) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Règles de calcul', court: 'Règles de calcul',
      blocs: [
        { t: 'ex', titre: 'Compter les facteurs', html: H(
          `<p>2^3 × 2^4 = (2 × 2 × 2) × (2 × 2 × 2 × 2) : il y a 3 + 4 = 7 facteurs, donc 2^3 × 2^4 = <strong>2^7</strong>.</p>
           <p>${frac('2^6', '2^2')} : on simplifie deux facteurs, il en reste 6 − 2 = 4, donc <strong>2^4</strong>.</p>`) },
        { t: 'ret', titre: 'Puissances d’un même nombre', html:
          `<div class="fm-regles">
             <div><b>Produit</b><span>${p(a, m)} × ${p(a, n)} = ${p(a, `${m} + ${n}`)}</span></div>
             <div><b>Quotient</b><span>${frac(p(a, m), p(a, n))} = ${p(a, `${m} − ${n}`)}</span></div>
             <div><b>Puissance de puissance</b><span>${p(`(${p(a, m)})`, n)} = ${p(a, `${m} × ${n}`)}</span></div>
           </div>
           <p>Et aussi : ${p(`(${a} × ${b})`, n)} = ${p(a, n)} × ${p(b, n)}.</p>
           <p>Pas besoin d’apprendre ces règles par cœur : en cas de doute, on revient à la définition et on <strong>compte les facteurs</strong>.</p>` },
        { t: 'ex', titre: '', html: H(
          `<p>3^4 × 3^2 = 3^6 &nbsp; ; &nbsp; ${frac('5^7', '5^3')} = 5^4 &nbsp; ; &nbsp; ${p('(2^3)', 2)} = 2^6 = 64</p>
           <p>10^−3 × 10^5 = 10^2 &nbsp; ; &nbsp; ${frac('10^2', '10^−4')} = 10^6</p>`) },
        { t: 'att', titre: 'Pas de règle pour une somme', html: H(
          `<p>2^3 + 2^2 = 8 + 4 = 12, alors que 2^5 = 32. Les règles concernent seulement les produits et les quotients de puissances <strong>d’un même nombre</strong>.</p>`) }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Puissances de 10 et préfixes', court: 'Puissances de 10',
      blocs: [
        { t: 'ex', titre: 'Du plus grand au plus petit', html:
          `<p>Une clé USB de 64 Go contient 64 000 000 000 octets. Une bactérie mesure 2 micromètres, soit 0,000 002 m. Les puissances de 10 et les préfixes évitent d’écrire tous ces zéros.</p>` },
        { t: 'prop', titre: 'Puissances de 10', html:
          `<p>Pour ${n} entier positif :</p>
           <p class="c-big">${p(10, n)} = 10…0 &nbsp;(${n} zéros)</p>
           <p class="c-big">${p(10, `−${n}`)} = 0,0…01 &nbsp;(${n} chiffres après la virgule)</p>` },
        { t: 'ret', titre: 'Les préfixes', html:
          `<div class="fm-prefixes">${[['giga', 'G', '9'], ['méga', 'M', '6'], ['kilo', 'k', '3'], ['unité', '', '0'], ['milli', 'm', '−3'], ['micro', 'µ', '−6'], ['nano', 'n', '−9']].map(([t, s, e]) => `<div><b>${t}${s ? ` (${s})` : ''}</b><span>${p(10, e)}</span></div>`).join('')}</div>` },
        { t: 'ex', titre: '', html: H(
          `<p>10^4 = 10 000 &nbsp; ; &nbsp; 10^−3 = 0,001</p>
           <p>Un disque de 2 To contient 2 × 10^12 octets.</p>
           <p>Un virus mesure environ 100 nm = 10^2 × 10^−9 m = 10^−7 m.</p>`) }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Écriture scientifique', court: 'Écriture scientifique',
      blocs: [
        { t: 'ex', titre: 'Les astronomes et les biologistes', html: H(
          `<p>597 × 10^22 kg, 0,597 × 10^25 kg… c’est la même masse, celle de la Terre ! Les scientifiques utilisent tous la même écriture : <strong>5,97 × 10^24 kg</strong>.</p>`) },
        { t: 'def', titre: '', html:
          `<p>L’<strong>écriture scientifique</strong> d’un nombre décimal positif est l’écriture</p>
           <p class="c-big">${a} × ${p(10, n)}</p>
           <p>• ${a} est un nombre décimal avec <strong>un seul chiffre non nul avant la virgule</strong> (1 ≤ ${a} &lt; 10) ;<br>• ${n} est un entier relatif.</p>
           <p>La puissance de 10 donne l’<strong>ordre de grandeur</strong> du nombre.</p>` },
        { t: 'ex', titre: '', html: H(
          `<p>Distance Terre-Soleil : 150 000 000 km = <strong>1,5 × 10^8 km</strong></p>
           <p>0,000 52 = <strong>5,2 × 10^−4</strong></p>
           <p>47 × 10^5 = 4,7 × 10^1 × 10^5 = <strong>4,7 × 10^6</strong></p>
           <p>0,3 × 10^−2 = <strong>3 × 10^−3</strong></p>`) },
        { t: 'meth', titre: 'Calculer', html: H(
          `<p>On regroupe les nombres d’un côté, les puissances de 10 de l’autre :</p>
           <p>(3 × 10^4) × (5 × 10^−7) = 15 × 10^−3 = <strong>1,5 × 10^−2</strong></p>`) },
        { t: 'meth', titre: 'Comparer', html: H(
          `<p>On compare d’abord les puissances de 10, puis les nombres ${a} si elles sont égales.</p>
           <p>3 × 10^−4 &gt; 9 × 10^−5, car −4 &gt; −5.</p>`) },
        { t: 'ret', titre: 'À la calculatrice', html: H(
          `<p>On utilise la touche <strong>× 10<sup>x</sup></strong> (ou EXP, ou EE). L’écran peut afficher 3.2E-5 : cela veut dire 3,2 × 10^−5.</p>`) }
      ]
    }
  ];
})(window.MJ);
