/* Carnet de cours du chapitre 3 de 6e « Notion de multiple et de diviseur ».
   Source : la leçon de David « [cours]Notion de multiple et de diviseur » (Drive, Mes cours de collège, 6e).
   Le carnet suit son plan, ses situations et ses exemples : I. Division euclidienne, II. Multiples et diviseurs,
   III. Critères de divisibilité, IV. Diviseurs communs et multiples communs. */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch03'];
  const { v, diviseurs } = MJ.Arith;
  const a = v('a'), b = v('b'), q = v('q'), r = v('r'), k = v('k');
  const gras = (l, dans) => l.map(x => (dans.includes(x) ? `<strong class="dg-com">${x}</strong>` : x)).join(' ; ');

  /* 42 œufs dans des boîtes de 6 : 7 boîtes pleines */
  const boites = () => {
    let s = '';
    for (let i = 0; i < 7; i++) {
      const x = 4 + (i % 4) * 62, y = 4 + Math.floor(i / 4) * 44;
      s += `<rect x="${x}" y="${y}" width="54" height="38" rx="6" fill="#c08a4a" stroke="#3a2440" stroke-width="2.5"/>`;
      for (let j = 0; j < 6; j++) s += `<ellipse cx="${x + 12 + (j % 3) * 15}" cy="${y + 11 + Math.floor(j / 3) * 16}" rx="5" ry="6.5" fill="#fff3dc" stroke="#3a2440" stroke-width="1.6"/>`;
    }
    return `<svg class="dg-boites" viewBox="0 0 252 90" role="img" aria-label="7 boîtes pleines de 6 œufs">${s}</svg>`;
  };
  const pose = `<table class="dg-pose" aria-label="157 divisé par 6 : quotient 26, reste 1"><tbody>
    <tr><td>157</td><td>6</td></tr><tr><td><u>− 12<i>7</i></u></td><td>26</td></tr><tr><td>37</td><td></td></tr><tr><td><u>− 36</u></td><td></td></tr><tr><td><b>1</b></td><td></td></tr></tbody></table>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'La division euclidienne', court: 'Division',
      blocs: [
        { t: 'ex', titre: 'Les cartes à jouer', html:
          `<p>Inès distribue 52 cartes à 5 joueurs. Chacun reçoit 10 cartes, et il en reste 2 sur la table.</p>
           <p class="dg-q">→ On a fait des parts égales, le plus grandes possible, et il y a un reste : 52 = 5 × 10 + 2.</p>` },
        { t: 'def', titre: 'Division euclidienne', html:
          `<p>Effectuer la <strong>division euclidienne</strong> d’un nombre entier ${a} (le <strong>dividende</strong>) par un nombre entier ${b} non nul (le <strong>diviseur</strong>), c’est trouver deux nombres entiers ${q} (le <strong>quotient</strong>) et ${r} (le <strong>reste</strong>) tels que :</p>
           <p class="c-big">${a} = ${b} × ${q} + ${r} &nbsp; avec &nbsp; ${r} &lt; ${b}</p>
           <p class="c-big">dividende = diviseur × quotient + reste</p>` },
        { t: 'att', titre: 'Le reste est toujours plus petit que le diviseur', html: '<p>Le reste est <strong>strictement inférieur</strong> au diviseur. Sinon, on pourrait encore faire une part de plus !</p>' },
        { t: 'ex', titre: 'Poser 157 ÷ 6', html:
          `<div class="dg-cote">${pose}<div><p>Dans 15 dizaines, combien de fois 6 ? 2 fois (12), il reste 3 dizaines.</p><p>On abaisse le 7 : dans 37, combien de fois 6 ? 6 fois (36), il reste 1.</p>
           <p class="c-big">157 = 6 × 26 + 1 &nbsp; et &nbsp; 1 &lt; 6</p></div></div><p class="dg-q">→ Vérification : 6 × 26 = 156 et 156 + 1 = 157.</p>` },
        { t: 'meth', titre: 'Résoudre un problème de partage', html:
          `<ul><li>On repère le nombre à partager (dividende) et la taille ou le nombre de parts (diviseur).</li><li>On fait la division euclidienne et on écrit l’égalité.</li><li>On interprète le quotient <strong>et</strong> le reste pour répondre par une phrase.</li></ul>` },
        { t: 'ex', titre: 'La sortie au parc', html:
          `<p>130 élèves partent en minibus de 15 places. 130 = 15 × 8 + 10 : 8 minibus sont pleins, mais il reste 10 élèves.</p>
           <p class="dg-q">→ Il faut donc 9 minibus. Le contexte dit s’il faut garder le quotient ou ajouter 1.</p>` },
        { t: 'ex', titre: 'Les heures', html: '<p>Un film dure 135 minutes. 135 = 60 × 2 + 15 : il dure 2 h 15 min.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Multiples et diviseurs', court: 'Multiples',
      blocs: [
        { t: 'ex', titre: 'Les boîtes d’œufs', html:
          `<p>On range 42 œufs dans des boîtes de 6 : 42 = 6 × 7, on remplit exactement 7 boîtes.</p>${boites()}
           <p>Avec des boîtes de 10 : 42 = 10 × 4 + 2, il reste 2 œufs.</p><p class="dg-q">→ Quand le reste est nul, le partage « tombe juste ».</p>` },
        { t: 'def', titre: 'Multiple, divisible, diviseur', html:
          `<p>Si le reste de la division euclidienne de ${a} par ${b} est <strong>nul</strong>, c’est-à-dire s’il existe un entier ${k} tel que ${a} = ${b} × ${k}, alors :</p>
           <ul><li>${a} est un <strong>multiple</strong> de ${b} ;</li><li>${a} est <strong>divisible</strong> par ${b} ;</li><li>${b} est un <strong>diviseur</strong> de ${a} (on dit aussi : ${b} divise ${a}).</li></ul>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>42 = 6 × 7 : 42 est un multiple de 6 (et de 7) ; 6 est un diviseur de 42 ; 42 est divisible par 7.</li>
           <li>42 = 10 × 4 + 2 : le reste n’est pas nul, donc 42 n’est pas un multiple de 10.</li>
           <li>Les multiples de 7 sont 0 ; 7 ; 14 ; 21 ; 28 ; … C’est la table de 7, qui ne s’arrête jamais.</li></ul>` },
        { t: 'ret', titre: '', html: '<p><strong>1 est un diviseur de tous les nombres.</strong> Tout nombre non nul est un diviseur de lui-même.</p>' },
        { t: 'meth', titre: 'Trouver tous les diviseurs, par paires', html:
          `<p>Un jardinier plante 30 plants de tomates en rangées complètes : il cherche tous les diviseurs de 30. On teste 1, 2, 3… et on s’arrête quand on retombe sur un diviseur déjà trouvé.</p>
           <p class="c-big">30 = 1 × 30 &nbsp; 30 = 2 × 15<br>30 = 3 × 10 &nbsp; 30 = 5 × 6</p><p>(4 ne divise pas 30.) Après 5 × 6, on retrouverait 6 × 5 : c’est fini.</p>
           <p class="dg-q">→ Les diviseurs de 30 sont ${diviseurs(30).join(' ; ')}.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Critères de divisibilité', court: 'Critères',
      blocs: [
        { t: 'ex', titre: 'Les numéros de maillots', html:
          `<p>Les joueurs dont le numéro est dans la table de 5 forment une équipe : 5, 10, 15, 20, 25, 30… Tous ces numéros se terminent par 0 ou 5.</p>
           <p class="dg-q">→ Pour savoir si un nombre est divisible par 2, 5 ou 10, on regarde seulement son dernier chiffre.</p>` },
        { t: 'prop', titre: 'On regarde le chiffre des unités', html:
          `<table class="dg-crit"><thead><tr><th>Divisible par</th><th>si le chiffre des unités est</th><th>Exemples</th></tr></thead><tbody>
             <tr><td>2</td><td>0, 2, 4, 6 ou 8 (le nombre est <strong>pair</strong>)</td><td>358 ; 1 070</td></tr>
             <tr><td>5</td><td>0 ou 5</td><td>435 ; 2 020</td></tr>
             <tr><td>10</td><td>0</td><td>780 ; 9 000</td></tr></tbody></table>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>4 375 se termine par 5 : il est divisible par 5. Il est impair : pas divisible par 2. Il ne se termine pas par 0 : pas divisible par 10.</li>
           <li>6 290 se termine par 0 : il est divisible par 2, par 5 et par 10.</li></ul>` },
        { t: 'ret', titre: '', html: '<p>Un nombre divisible par 10 est toujours divisible par 2 <strong>et</strong> par 5.</p>' }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Diviseurs communs et multiples communs', court: 'Communs',
      blocs: [
        { t: 'ex', titre: 'Les sachets de bonbons', html:
          `<p>Un confiseur a 18 sucettes et 24 caramels. Il veut faire des sachets tous identiques, en utilisant tous les bonbons.</p>
           <p class="dg-q">→ Le nombre de sachets doit diviser 18 <strong>et</strong> 24.</p>` },
        { t: 'def', titre: 'Diviseur commun', html: '<p>Un <strong>diviseur commun</strong> à deux nombres est un nombre qui divise chacun des deux.</p><p>Méthode : on écrit la liste des diviseurs de chaque nombre, puis on repère ceux qui sont dans les deux listes.</p>' },
        { t: 'ex', titre: '18 et 24', html:
          `<p>Diviseurs de 18 : ${gras(diviseurs(18), [1, 2, 3, 6])}</p><p>Diviseurs de 24 : ${gras(diviseurs(24), [1, 2, 3, 6])}</p>
           <p class="dg-q">→ Diviseurs communs : 1 ; 2 ; 3 ; 6. Le confiseur peut faire au plus 6 sachets, avec 3 sucettes et 4 caramels chacun.</p>` },
        { t: 'ex', titre: 'Les deux bus', html:
          `<p>Un bus part toutes les 6 minutes, un autre toutes les 8 minutes. Ils partent ensemble à 8 h. Quand repartiront-ils ensemble ?</p>
           <p class="dg-q">→ Il faut un nombre de minutes multiple de 6 <strong>et</strong> de 8.</p>` },
        { t: 'def', titre: 'Multiple commun', html: '<p>Un <strong>multiple commun</strong> à deux nombres est un nombre qui est multiple de chacun des deux.</p><p>Méthode : on écrit les premiers multiples de chaque nombre et on repère ceux qui sont communs.</p>' },
        { t: 'ex', titre: '6 et 8', html:
          `<p>Multiples de 6 : ${gras([6, 12, 18, 24, 30, 36, 42, 48], [24, 48])} ; …</p><p>Multiples de 8 : ${gras([8, 16, 24, 32, 40, 48], [24, 48])} ; …</p>
           <p class="dg-q">→ Les bus repartent ensemble à 8 h 24.</p>` }
      ]
    }
  ];
})(window.MJ);
