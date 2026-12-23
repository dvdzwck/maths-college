/* Carnet de cours du chapitre 3 de 5e « Calculer avec les nombres décimaux ».
   Source : la leçon de David « [cours]Calculer avec les nombres decimaux.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Vocabulaire et priorités, II. Traduire par une expression,
   III. Distributivité simple, IV. Diviser par un nombre décimal, V. Carrés et cubes. */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch03'];
  const { frac: f } = MJ.U;
  const { v, rectangle } = MJ.Aero;
  const k = v('k'), a = v('a'), b = v('b');
  const calcul = (...L) => `<div class="av-calcul">${L.map(l => `<span>${l}</span>`).join('')}</div>`;
  const carre = (n, c) => `<svg class="av-carreaux" viewBox="0 0 ${n * 14 + 4} ${n * 14 + 4}" role="img" aria-label="Carré de ${n} carreaux de côté">${Array.from({ length: n * n }, (_, i) => `<rect x="${2 + (i % n) * 14}" y="${2 + Math.floor(i / n) * 14}" width="14" height="14" fill="${c}" stroke="#14324f" stroke-width="1.5"/>`).join('')}</svg>`;
  const cube = n => {   // cube en perspective, n × n × n
    const c = 14, d = 7, S = n * c, D = n * d;
    let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      s += `<rect x="${i * c}" y="${D + j * c}" width="${c}" height="${c}" fill="#ffd23f"/>`;
      s += `<path d="M${i * c + j * d} ${D - j * d} h${c} l${d} ${-d} h${-c} z" fill="#ffe99a"/>`;
      s += `<path d="M${S + i * d} ${D - i * d + j * c} l${d} ${-d} v${c} l${-d} ${d} z" fill="#e0a800"/>`;
    }
    return `<svg class="av-carreaux" viewBox="-2 -2 ${S + D + 4} ${S + D + 4}" role="img" aria-label="Cube de ${n} petits cubes d’arête"><g stroke="#14324f" stroke-width="1.5" stroke-linejoin="round">${s}</g></svg>`;
  };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Vocabulaire et priorités opératoires', court: 'Priorités',
      blocs: [
        { t: 'def', titre: 'Nommer un calcul', html:
          `<div class="av-table-wrap"><table class="av-table"><tbody>
            <tr><th>Addition</th><td>12 + 3,5 = 15,5</td><td>15,5 est la <strong>somme</strong> des <strong>termes</strong> 12 et 3,5.</td></tr>
            <tr><th>Soustraction</th><td>12 − 3,5 = 8,5</td><td>8,5 est la <strong>différence</strong> des <strong>termes</strong> 12 et 3,5.</td></tr>
            <tr><th>Multiplication</th><td>12 × 3,5 = 42</td><td>42 est le <strong>produit</strong> des <strong>facteurs</strong> 12 et 3,5.</td></tr>
            <tr><th>Division</th><td>12 ÷ 3 = 4</td><td>4 est le <strong>quotient</strong> de 12 (dividende) par 3 (diviseur).</td></tr></tbody></table></div>
           <p>Un calcul porte le nom de la <strong>dernière opération</strong> à effectuer : 5 + 2 × 3 est une <strong>somme</strong> ; (5 + 2) × 3 est un <strong>produit</strong>.</p>` },
        { t: 'ex', titre: 'Au cinéma', html:
          `<p>Une famille achète 2 places adulte à 9,50 € et 3 places enfant à 6 €. Le prix total s’écrit 2 × 9,5 + 3 × 6 : on calcule d’abord chaque produit, puis on les additionne.</p>` },
        { t: 'prop', titre: 'Règles de priorité', html:
          `<ol><li>On effectue d’abord les calculs entre <strong>parenthèses</strong> (en commençant par les plus intérieures).</li>
           <li>Puis les <strong>multiplications et divisions</strong>, de gauche à droite.</li>
           <li>Enfin les <strong>additions et soustractions</strong>, de gauche à droite.</li></ol>` },
        { t: 'ex', titre: 'Exemples', html:
          `<div class="av-exemples">${calcul('A = 2 × 9,5 + 3 × 6', 'A = 19 + 18', 'A = 37')}${calcul('B = 20 − 12 ÷ 4 + 1', 'B = 20 − 3 + 1', 'B = 17 + 1 = 18')}${calcul('C = 3 × [10 − (2 + 5)]', 'C = 3 × [10 − 7]', 'C = 3 × 3 = 9')}</div>
           <p class="av-q">Pour B : 20 − 3 + 1 se calcule de gauche à droite, ce n’est pas 20 − 4 !</p>` },
        { t: 'att', titre: 'Le trait de fraction', html:
          `<p>Une fraction est un quotient : ${f('8 + 4', 3)} = (8 + 4) ÷ 3 = 4. Le trait de fraction joue le rôle de parenthèses.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Traduire un problème par une expression', court: 'Expressions',
      blocs: [
        { t: 'ex', titre: 'La sortie au zoo', html:
          `<p>Une classe de 24 élèves va au zoo. Le car coûte 180 € et l’entrée 7,50 € par élève. On partage la dépense totale entre les élèves. Combien paie chacun ?</p>` },
        { t: 'meth', titre: 'Écrire une seule expression', html:
          `<ol><li>On repère les étapes et leur ordre.</li>
           <li>On écrit l’expression en ajoutant des <strong>parenthèses</strong> quand un calcul doit être fait avant une multiplication ou une division.</li>
           <li>On calcule en respectant les priorités, et on vérifie que le résultat est vraisemblable.</li></ol>` },
        { t: 'ex', titre: 'Solution pour le zoo', html:
          `<p>Dépense totale : 180 + 24 × 7,5. Prix par élève :</p>${calcul('(180 + 24 × 7,5) ÷ 24', '= (180 + 180) ÷ 24', '= 360 ÷ 24 = 15 €')}` },
        { t: 'ex', titre: 'Un programme de calcul', html:
          `<p>« Choisir 4,5 ; ajouter 1,5 ; multiplier par 3 ; soustraire 2. »</p>${calcul('(4,5 + 1,5) × 3 − 2', '= 6 × 3 − 2', '= 18 − 2 = 16')}
           <p class="av-q">Sans parenthèses, 4,5 + 1,5 × 3 − 2 donnerait 7 : faux !</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'La distributivité simple', court: 'Distributivité',
      blocs: [
        { t: 'ex', titre: 'Le calcul mental du caissier', html:
          `<p>Un caissier doit encaisser 6 articles à 19,99 €. Il pense : « 6 fois 20 €, moins 6 fois 1 centime » :</p>
           <p class="c-big">6 × 20 − 6 × 0,01 = 120 − 0,06 = 119,94 €</p>` },
        { t: 'prop', titre: 'Développer et factoriser', html:
          `<p>Pour tous nombres ${k}, ${a} et ${b} :</p>
           <p class="c-big">${k} × (${a} + ${b}) = ${k} × ${a} + ${k} × ${b}<br>${k} × (${a} − ${b}) = ${k} × ${a} − ${k} × ${b}</p>
           <p>Dans le sens « → », on <strong>développe</strong> ; dans le sens « ← », on <strong>factorise</strong>.</p>
           <div class="av-fig">${rectangle({ k: '<tspan class="m-var">k</tspan>', a: '<tspan class="m-var">a</tspan>', b: '<tspan class="m-var">b</tspan>', dansA: '<tspan class="m-var">k</tspan> × <tspan class="m-var">a</tspan>', dansB: '<tspan class="m-var">k</tspan> × <tspan class="m-var">b</tspan>' }).replace(/aria-label="[^"]*"/, 'aria-label="Un rectangle de hauteur k partagé en deux rectangles de largeurs a et b"')}</div>
           <p>L’aire du grand rectangle, ${k} × (${a} + ${b}), est la somme des aires des deux petits.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="av-liste"><li>Développer : 7 × 102 = 7 × (100 + 2) = 700 + 14 = 714</li>
           <li>Développer : 8 × 9,9 = 8 × (10 − 0,1) = 80 − 0,8 = 79,2</li>
           <li>Factoriser : 4,7 × 13 + 4,7 × 87 = 4,7 × (13 + 87) = 4,7 × 100 = 470</li></ul>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Diviser par un nombre décimal', court: 'Division',
      blocs: [
        { t: 'ex', titre: 'Les bouteilles de jus', html:
          `<p>Combien de bouteilles de 0,75 L peut-on remplir avec 6 L de jus ? On cherche 6 ÷ 0,75.</p>
           <p>6 L = 600 cL et 0,75 L = 75 cL : 600 ÷ 75 = <strong>8 bouteilles</strong>.</p>` },
        { t: 'prop', titre: 'Un quotient qui ne change pas', html:
          `<p>Un quotient ne change pas si l’on multiplie le <strong>dividende et le diviseur par un même nombre</strong> (10, 100, 1 000…).</p>
           <p>Pour diviser par un nombre décimal, on multiplie les deux nombres par 10, 100… pour que le <strong>diviseur devienne un entier</strong>, puis on pose la division.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="av-liste"><li>6 ÷ 0,75 = 600 ÷ 75 = 8</li><li>4,59 ÷ 1,7 = 45,9 ÷ 17 = 2,7</li><li>3 ÷ 0,2 = 30 ÷ 2 = 15</li></ul>` },
        { t: 'att', titre: 'Plus grand ou plus petit ?', html:
          `<p>Diviser par un nombre <strong>plus petit que 1</strong> donne un résultat <strong>plus grand</strong> que le nombre de départ : 3 ÷ 0,2 = 15.</p>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Carrés et cubes', court: 'Carrés et cubes',
      blocs: [
        { t: 'ex', titre: 'Le carrelage', html:
          `<div class="c-fig">${carre(7, '#a9dcff')}<p>Une terrasse carrée a 7 carreaux de côté : il faut 7 × 7 = <strong>49</strong> carreaux.</p></div>
           <div class="c-fig">${cube(5)}<p>Une caisse cubique contient 5 couches de 5 × 5 cubes : 5 × 5 × 5 = <strong>125</strong> cubes.</p></div>` },
        { t: 'def', titre: 'Carré et cube d’un nombre', html:
          `<p>Pour tout nombre ${a} :</p>
           <ul><li>${a}² = ${a} × ${a} se lit « ${a} au carré » : c’est l’aire d’un carré de côté ${a} ;</li>
           <li>${a}³ = ${a} × ${a} × ${a} se lit « ${a} au cube » : c’est le volume d’un cube d’arête ${a}.</li></ul>
           <p>Dans un calcul, les puissances sont <strong>prioritaires</strong> sur les multiplications.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="av-liste"><li>6² = 6 × 6 = 36 <span class="av-q">(et non 6 × 2 = 12 !)</span></li><li>1,5² = 1,5 × 1,5 = 2,25</li><li>10³ = 1 000</li>
           <li>3 × 4² = 3 × 16 = 48</li><li>(3 × 4)² = 12² = 144</li><li>2³ + 1 = 8 + 1 = 9</li></ul>` },
        { t: 'ret', titre: 'Les carrés à connaître par cœur', html:
          `<div class="av-carres">${Array.from({ length: 13 }, (_, n) => `<div><span>${n}²</span><b>${n * n}</b></div>`).join('')}</div>` }
      ]
    }
  ];
})(window.MJ);
