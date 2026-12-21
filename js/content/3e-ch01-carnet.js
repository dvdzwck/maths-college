/* Carnet de cours du chapitre 1 de 3e « Arithmétique et nombres premiers ».
   Source : la leçon de David « [cours]Arithmetique et nombres premiers » (Drive, Mes cours de collège, 3e).
   Le carnet suit son plan, ses situations et ses exemples :
   I. Multiples, diviseurs et divisibilité, II. Les nombres premiers, III. Décomposition en produit de facteurs premiers, IV. Applications.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch01'];
  const { v, frac, estPremier } = MJ.Arith;
  const a = v('a'), b = v('b'), q = v('q'), r = v('r'), k = v('k');
  const barre = x => `<span class="ag-barre">${x}</span>`;

  /* Le crible d'Ératosthène de 1 à 100 : les nombres premiers sont en couleur */
  const crible = () => `<div class="ag-crible" role="img" aria-label="Tableau des nombres de 1 à 100, les nombres premiers sont surlignés">${
    Array.from({ length: 100 }, (_, i) => `<span class="${estPremier(i + 1) ? 'ag-p' : ''}">${i + 1}</span>`).join('')}</div>`;

  /* Tableau des divisions successives : 360 | 2, 180 | 2… */
  const tabDiv = (n, ps) => {
    let m = n, lignes = '';
    ps.forEach(p => { lignes += `<tr><td>${m}</td><td>${p}</td></tr>`; m /= p; });
    return `<table class="ag-tabdiv"><tbody>${lignes}<tr><td>1</td><td></td></tr></tbody></table>`;
  };
  /* Arbre de 360 en SVG */
  const arbre = () => {
    const n = (x, y, t, prem) => `<g><circle cx="${x}" cy="${y}" r="17" fill="${prem ? '#ffd166' : '#fff'}" stroke="#1d2440" stroke-width="2.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${String(t).length > 2 ? 13 : 16}" fill="#1d2440">${t}</text></g>`;
    const l = (x1, y1, x2, y2) => `<path d="M${x1} ${y1 + 16} L${x2} ${y2 - 16}" stroke="#1d2440" stroke-width="2.5"/>`;
    return `<svg class="ag-arbre" viewBox="0 0 300 200" role="img" aria-label="Arbre de décomposition de 360 : 360 = 10 × 36, 10 = 2 × 5, 36 = 4 × 9, 4 = 2 × 2, 9 = 3 × 3">
      ${l(150, 24, 80, 74)}${l(150, 24, 220, 74)}${l(80, 74, 45, 124)}${l(80, 74, 115, 124)}${l(220, 74, 180, 124)}${l(220, 74, 260, 124)}
      ${l(180, 124, 160, 174)}${l(180, 124, 200, 174)}${l(260, 124, 240, 174)}${l(260, 124, 280, 174)}
      ${n(150, 24, 360)}${n(80, 74, 10)}${n(220, 74, 36)}${n(45, 124, 2, 1)}${n(115, 124, 5, 1)}${n(180, 124, 4)}${n(260, 124, 9)}
      ${n(160, 174, 2, 1)}${n(200, 174, 2, 1)}${n(240, 174, 3, 1)}${n(280, 174, 3, 1)}
    </svg>`;
  };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Multiples, diviseurs et divisibilité', court: 'Diviseurs',
      blocs: [
        { t: 'ex', titre: 'Les œufs en boîtes', html:
          `<p>Un éleveur ramasse 287 œufs et les range dans des boîtes de 12. On pose la division : <strong>287 = 12 × 23 + 11</strong> et 11 &lt; 12.</p>
           <p class="ag-q">→ Il remplit 23 boîtes et il reste 11 œufs. Le reste est toujours plus petit que 12, sinon on pourrait remplir une boîte de plus.</p>` },
        { t: 'def', titre: 'Division euclidienne', html:
          `<p>Effectuer la division euclidienne d’un entier ${a} (le <strong>dividende</strong>) par un entier ${b} non nul (le <strong>diviseur</strong>), c’est trouver deux entiers ${q} (le <strong>quotient</strong>) et ${r} (le <strong>reste</strong>) tels que :</p>
           <p class="c-big">${a} = ${b} × ${q} + ${r} &nbsp; avec &nbsp; 0 ≤ ${r} &lt; ${b}</p>` },
        { t: 'ex', titre: 'Exemple', html:
          `<p>Division euclidienne de 1 000 par 7 : <strong>1 000 = 7 × 142 + 6</strong> avec 6 &lt; 7. Le quotient est 142, le reste est 6.</p>` },
        { t: 'att', titre: 'Le reste doit être plus petit que le diviseur', html:
          `<p>1 000 = 7 × 140 + 20 est une égalité vraie, mais ce n’est <strong>pas</strong> la division euclidienne, car 20 &gt; 7.</p>` },
        { t: 'def', titre: 'Multiple, diviseur', html:
          `<p>Pour la photo de classe, on peut placer 24 élèves en rangs complets de 4 (24 = 4 × 6), mais pas de 5 : la division ne tombe pas juste.</p>
           <p>Soient ${a} et ${b} deux entiers avec ${b} ≠ 0. Si la division euclidienne de ${a} par ${b} a un <strong>reste égal à 0</strong>, c’est-à-dire s’il existe un entier ${k} tel que ${a} = ${b} × ${k}, on dit que :</p>
           <ul><li>${a} est un <strong>multiple</strong> de ${b} ;</li><li>${b} est un <strong>diviseur</strong> de ${a} ;</li><li>${a} est <strong>divisible</strong> par ${b}.</li></ul>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul>
             <li>91 = 7 × 13 : 91 est un multiple de 7 et de 13 ; 7 et 13 sont des diviseurs de 91.</li>
             <li>100 = 7 × 14 + 2 : le reste n’est pas nul, donc 7 n’est pas un diviseur de 100.</li>
           </ul>
           <p>Les diviseurs de 36, cherchés <strong>par paires</strong> : 36 = 1 × 36 = 2 × 18 = 3 × 12 = 4 × 9 = 6 × 6.</p>
           <p class="ag-q">→ 1 ; 2 ; 3 ; 4 ; 6 ; 9 ; 12 ; 18 ; 36. On s’arrête dès que les paires se répètent.</p>` },
        { t: 'ret', titre: 'Critères de divisibilité', html:
          `<table class="ag-crit"><thead><tr><th>Un entier est divisible par…</th><th>si et seulement si…</th></tr></thead><tbody>
             <tr><td>2</td><td>son chiffre des unités est 0, 2, 4, 6 ou 8 (il est pair)</td></tr>
             <tr><td>5</td><td>son chiffre des unités est 0 ou 5</td></tr>
             <tr><td>10</td><td>son chiffre des unités est 0</td></tr>
             <tr><td>3</td><td>la somme de ses chiffres est un multiple de 3</td></tr>
             <tr><td>9</td><td>la somme de ses chiffres est un multiple de 9</td></tr>
             <tr><td>4</td><td>le nombre formé par ses deux derniers chiffres est un multiple de 4</td></tr>
           </tbody></table>` },
        { t: 'ex', titre: 'Le nombre 2 340', html:
          `<ul>
             <li>Chiffre des unités 0 : divisible par 2, par 5 et par 10.</li>
             <li>Somme des chiffres : 2 + 3 + 4 + 0 = 9 : divisible par 3 et par 9.</li>
             <li>Deux derniers chiffres : 40 = 4 × 10 : divisible par 4.</li>
           </ul>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Les nombres premiers', court: 'Premiers',
      blocs: [
        { t: 'ex', titre: 'Les tablettes de chocolat', html:
          `<p>Avec 12 carrés de chocolat, on peut faire une tablette 2 × 6, 3 × 4 ou 1 × 12. Avec 7 carrés, on ne peut faire qu’une seule barre 1 × 7.</p>
           <p class="ag-q">→ 7 n’a que deux diviseurs : 1 et 7. On dit que 7 est un nombre premier.</p>` },
        { t: 'def', titre: 'Nombre premier', html:
          `<p>Un <strong>nombre premier</strong> est un nombre entier qui admet <strong>exactement deux diviseurs</strong> distincts : 1 et lui-même.</p>` },
        { t: 'att', titre: 'Attention !', html:
          `<ul><li><strong>1 n’est pas premier</strong> : il n’a qu’un seul diviseur.</li><li><strong>2 est le seul nombre premier pair.</strong></li></ul>` },
        { t: 'ret', titre: 'Le crible d’Ératosthène', html:
          `<p>On barre 1, puis tous les multiples de 2 (sauf 2), de 3 (sauf 3), de 5 (sauf 5) et de 7 (sauf 7). Les nombres restants sont premiers :</p>
           ${crible()}
           <p class="ag-q">→ Il y a 25 nombres premiers inférieurs à 100. Euclide a démontré, il y a plus de 2 000 ans, qu’il en existe une infinité.</p>` },
        { t: 'meth', titre: 'Savoir si un nombre est premier', html:
          `<p>On teste la division du nombre par les nombres premiers successifs 2 ; 3 ; 5 ; 7 ; 11…</p>
           <ul><li>si l’une des divisions tombe juste, le nombre <strong>n’est pas premier</strong> ;</li>
           <li>on peut s’arrêter dès que le <strong>carré</strong> du nombre premier testé dépasse le nombre : s’il n’y a eu aucune division exacte, le nombre <strong>est premier</strong>.</li></ul>` },
        { t: 'ex', titre: 'Le code de la carte bancaire : 221 et 223', html:
          `<p>Les codes secrets d’Internet utilisent des produits de deux grands nombres premiers : multiplier est facile, retrouver les deux facteurs est très difficile.</p>
           <ul><li>221 : non divisible par 2, 3, 5, 7, 11 ; mais <strong>221 = 13 × 17</strong>. 221 n’est pas premier.</li>
           <li>223 : non divisible par 2, 3, 5, 7, 11, 13 ; et 17² = 289 &gt; 223. <strong>223 est premier.</strong></li></ul>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Décomposition en produit de facteurs premiers', court: 'Décomposer',
      blocs: [
        { t: 'ex', titre: 'Le jeu des briques', html:
          `<p>Léo écrit 60 = 6 × 10, puis 6 = 2 × 3 et 10 = 2 × 5 : il obtient 60 = 2 × 3 × 2 × 5. Sa voisine part de 60 = 4 × 15 = 2 × 2 × 3 × 5.</p>
           <p class="ag-q">→ Même résultat, dans un autre ordre ! Les nombres premiers sont les « briques » de tous les entiers.</p>` },
        { t: 'prop', titre: 'Décomposition (admise)', html:
          `<p>Tout nombre entier supérieur ou égal à 2 peut s’écrire comme un <strong>produit de nombres premiers</strong>. Cette écriture est <strong>unique</strong>, à l’ordre des facteurs près.</p>
           <p>On l’appelle la <strong>décomposition en produit de facteurs premiers</strong>.</p>` },
        { t: 'meth', titre: 'Décomposer un entier', html:
          `<p>On divise le nombre par le <strong>plus petit nombre premier possible</strong>, puis on recommence avec le quotient obtenu, jusqu’à obtenir 1. On regroupe ensuite les facteurs égaux à l’aide de <strong>puissances</strong>.</p>` },
        { t: 'ex', titre: 'Décomposer 360', html:
          `<div class="ag-cote">${tabDiv(360, [2, 2, 2, 3, 3, 5])}${arbre()}</div>
           <p class="c-big">360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5</p>
           <p class="ag-q">→ Avec le tableau ou avec l’arbre, on obtient toujours la même décomposition.</p>` },
        { t: 'ex', titre: 'Décomposer 2 220', html:
          `<div class="ag-cote">${tabDiv(2220, [2, 2, 3, 5, 37])}<div><p class="c-big">2 220 = 2² × 3 × 5 × 37</p><p>37 est premier : on s’arrête.</p></div></div>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Applications', court: 'Applications',
      blocs: [
        { t: 'ex', titre: 'La part de pizza', html:
          `<p>Tom a mangé ${frac(3, 4)} d’une pizza et Inès ${frac(9, 12)} d’une pizza identique. Qui a mangé le plus ?</p>
           <p>${frac(9, 12)} = ${frac('3 × 3', '4 × 3')} = ${frac(3, 4)}. <span class="ag-q">→ Ils ont mangé la même quantité. ${frac(3, 4)} ne peut plus se simplifier : c’est une fraction irréductible.</span></p>` },
        { t: 'def', titre: 'Fraction irréductible', html:
          `<p>Une fraction est <strong>irréductible</strong> lorsque son numérateur et son dénominateur n’ont <strong>pas d’autre diviseur commun que 1</strong> : on ne peut plus la simplifier.</p>
           <p><strong>Méthode :</strong> on décompose le numérateur et le dénominateur en produits de facteurs premiers, puis on simplifie par les facteurs communs.</p>` },
        { t: 'ex', titre: 'Rendre 340/140 irréductible', html:
          `<p>340 = 2² × 5 × 17 et 140 = 2² × 5 × 7.</p>
           <p class="c-big">${frac(340, 140)} = ${frac(`${barre('2 × 2')} × ${barre('5')} × 17`, `${barre('2 × 2')} × ${barre('5')} × 7`)} = ${frac(17, 7)}</p>
           <p class="ag-q">→ 17 et 7 sont premiers et différents : ${frac(17, 7)} est irréductible.</p>` },
        { t: 'meth', titre: 'Diviseurs communs ou multiples communs ?', html:
          `<ul>
             <li><strong>Partager</strong> des objets en paquets identiques, sans reste ⇒ on cherche un <strong>diviseur commun</strong> (souvent le plus grand).</li>
             <li>Deux <strong>phénomènes périodiques</strong> qui se reproduisent ensemble ⇒ on cherche un <strong>multiple commun</strong> (souvent le plus petit).</li>
           </ul>
           <p class="ag-q">→ Avant tout calcul, il faut reconnaître le type de problème.</p>` },
        { t: 'ex', titre: 'Les paniers garnis', html:
          `<p>Un traiteur a 84 macarons et 126 chocolats. Il veut faire le plus grand nombre possible de paniers identiques en utilisant tout.</p>
           <p>84 = 2² × 3 × 7 et 126 = 2 × 3² × 7. Facteurs communs : 2, 3 et 7. Le plus grand diviseur commun est 2 × 3 × 7 = <strong>42</strong>.</p>
           <p class="ag-q">→ 42 paniers contenant chacun 84 ÷ 42 = 2 macarons et 126 ÷ 42 = 3 chocolats.</p>` },
        { t: 'ex', titre: 'Les deux phares', html:
          `<p>Deux ampoules clignotent, l’une toutes les 153 s, l’autre toutes les 187 s. Elles s’allument ensemble à minuit.</p>
           <p>153 = 3² × 17 et 187 = 11 × 17. Le plus petit multiple commun contient tous les facteurs : 3² × 11 × 17 = <strong>1 683</strong>.</p>
           <p class="ag-q">→ 1 683 s = 28 min 3 s : elles se rallumeront ensemble à 0 h 28 min 3 s.</p>` }
      ]
    }
  ];
})(window.MJ);
