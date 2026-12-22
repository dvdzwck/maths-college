/* CE1 · chapitre 6 « Les nombres jusqu'à 1 000 » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les nombres jusqu'a 1 000.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, C, materiel, fmt, mots, dec, enU, enD, enC } = J, L = J.lireHtml, MILLE = '1&nbsp;000';
  const sans0 = (a, b) => { let n; do n = rand(a, b); while (n % 10 === 0 || Math.floor(n / 10) % 10 === 0); return n; };

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Lire et écrire en chiffres et en lettres', court: 'Chiffres et lettres', blocs: [
      { t: 'ex', titre: 'L’atelier du lutin', html: `${L}<p>Combien de cubes a le lutin Nino ?</p><p>${materiel(3, 4, 6)}</p><p>Il y a ${enC(3)}, ${enD(4)} et ${enU(6)}.</p><p><span data-dire="">J’écris <strong>346</strong>.</span> Je lis <strong>trois-cent-quarante-six</strong>.</p>` },
      { t: 'meth', titre: 'Lire un nombre à trois chiffres', html: `${L}<p>Je lis d’abord les ${C('centaines')}<span data-dire=""> : ${C('3')}46, ${C('trois-cent')}…</span></p><p>Je lis ensuite le nombre qui reste<span data-dire=""> : 3<strong>46</strong>, …<strong>quarante-six</strong></span>.</p>` },
      { t: 'ret', titre: 'Écrire en lettres', html: `${L}<div class="jg-sommes" data-dire="">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => `<span>${fmt(100 * c)} : ${mots(100 * c)}</span>`).join('')}</div><p>Je mets un <strong>tiret</strong> entre tous les mots.</p><p><strong>Cent</strong> prend un s dans <span data-dire="deux cents">deux-cent<strong>s</strong></span>, mais pas dans deux-cent-trois.</p><p><strong>Mille</strong> ne prend jamais de s.</p>` },
      { t: 'att', titre: 'De 60 à 99', html: `${L}<p><span data-dire="">3<strong>72</strong> : </span>trois-cent-<strong>soixante-douze</strong></p><p><span data-dire="">5<strong>84</strong> : </span>cinq-cent-<strong>quatre-vingt-quatre</strong></p><p><span data-dire="">2<strong>95</strong> : </span>deux-cent-<strong>quatre-vingt-quinze</strong></p>` },
      { t: 'ret', titre: 'Après 999', html: `${L}<p>999 + 1 = <strong>${MILLE}</strong>. On lit <strong>mille</strong>.</p><p>${C('10 centaines')} = ${MILLE}</p><p>Quand le chiffre des unités est ${U(9)}, le nombre suivant change de dizaine : 239, puis 240.</p><p>Après 299, on change de centaine : 300.</p>` }] },
    { id: 'p2', num: 'II', titre: 'La valeur de chaque chiffre', court: 'La valeur des chiffres', blocs: [
      { t: 'ex', titre: 'Le même chiffre, trois valeurs', html: `${L}<p class="nl-gros" data-dire="555.">${C(5)}${D(5)}${U(5)}</p><p>Le premier 5 vaut ${enC(5)}, c’est ${C(500)}.</p><p>Le deuxième 5 vaut ${enD(5)}, c’est ${D(50)}.</p><p>Le troisième 5 vaut ${enU(5)}.</p><p>La valeur d’un chiffre dépend de sa place.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>En partant de la droite : ${U('unités')}, ${D('dizaines')}, ${C('centaines')}.</p><p>Le <strong>zéro</strong> garde la place : dans 6${D(0)}4, il n’y a pas de dizaine seule.</p>` },
      { t: 'ex', titre: 'Les sachets de bonbons', html: `${L}<p>Nino a 243 bonbons. Il fait des sachets de 10. Combien de sachets peut-il remplir ?</p><p>${materiel(2, 4, 3)}</p><p>Dans ${enC(2)}, il y a ${enD(20)}. Avec les ${enD(4)} seules, cela fait <strong>24 dizaines</strong>.</p><p>Il remplit 24 sachets et il reste 3 bonbons.</p>` },
      { t: 'att', titre: 'Ne confonds pas !', html: `${L}<p>Dans 243, le <strong>chiffre</strong> des dizaines est ${D(4)}.</p><p>Mais le <strong>nombre</strong> de dizaines en tout est ${D(24)}. Je cache le chiffre des unités.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Décomposer un nombre', court: 'Décomposer', blocs: [
      { t: 'ex', titre: 'Les cartons de l’atelier', html: `${L}<p>Pour écrire 635, Zoé superpose trois cartons.</p><p class="nl-cartes" data-dire="">${C(600)} + ${D(30)} + ${U(5)}</p><p>635 = 600 + 30 + 5. On a <strong>décomposé</strong> le nombre 635.</p>` },
      { t: 'ret', titre: 'Plusieurs façons d’écrire 635', html: `${L}<p>${enC(6)}, ${enD(3)}, ${enU(5)}.</p><p>${C(600)} + ${D(30)} + ${U(5)}</p><p>${enD(63)} et ${enU(5)}.</p><p>L’ordre ne change rien : 5 + 600 + 30, c’est aussi 635.</p>` }] }
  ];

  const exos = {
    p1() {
      const a = sans0(121, 969), b = 100 * rand(1, 9) + pick([72, 75, 78, 83, 86, 91, 94, 97]), c = 100 * rand(2, 9) + rand(1, 9), k = 100 * rand(1, 8) + 10 * rand(1, 8) + 8, e = 100 * rand(2, 9);
      const faux = shuffle([Math.floor(c / 100) * 100 + 10 * (c % 100), Math.floor(c / 100) * 100 + 10 * (c % 100) + 1]), choix = shuffle([c, ...faux]);
      return [
        { consigne: 'Écris ce nombre en chiffres.', html: `${mots(a)}<br>{0}`, rep: [a], indice: 'Écris d’abord les centaines, puis le nombre qui reste.', pourquoi: `<span data-dire="">${a} : </span>${mots(a)}.` },
        { consigne: 'Comment lit-on ce nombre ?', html: `<span data-dire="">${c}</span>`, choix: choix.map(mots), bon: choix.indexOf(c), indice: 'Il n’y a pas de dizaine seule.', pourquoi: `On lit ${mots(c)}.` },
        { consigne: 'Attention à la fin du nombre !', html: `${mots(b)}<br>{0}`, rep: [b], indice: 'Pense aux nombres de 60 à 99 : soixante-dix, quatre-vingts, quatre-vingt-dix.', pourquoi: `<span data-dire="">${b} : </span>${mots(b)}.` },
        { consigne: 'Continue la suite des nombres.', html: `${k} ; ${k + 1} ; {0} ; {1}`, rep: [k + 2, k + 3], indice: 'Après 9 unités, on change de dizaine.', pourquoi: `Après ${k + 1}, il y a ${k + 2}.` },
        { consigne: 'Juste avant et juste après.', html: `{0} ; ${e} ; {1}`, rep: [e - 1, e + 1], indice: 'Juste avant, c’est 1 de moins. Juste après, c’est 1 de plus.', pourquoi: `Juste avant ${e}, il y a ${e - 1}. Juste après, il y a ${e + 1}.` },
        pick([{ consigne: 'Un très grand nombre !', html: '999 + 1 = {0}', rep: [1000], max: 4, indice: 'C’est 10 centaines.', pourquoi: `999 + 1 = ${MILLE}. On lit mille.` },
          { consigne: 'Un très grand nombre !', html: '10 centaines = {0}', rep: [1000], max: 4, indice: 'On lit mille.', pourquoi: `10 centaines, c’est ${MILLE}. On lit mille.` }])
      ];
    },
    p2() {
      const k = rand(2, 9), pos = rand(0, 2), t = [0, 1, 2].map(i => (i === pos ? k : pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== k)))), n = +t.join('');
      const a = sans0(121, 989), b = sans0(121, 989), c = 100 * rand(2, 9) + 10 * rand(0, 1) * rand(1, 9) + rand(1, 9), [x, y, z] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), s = sans0(121, 489), o = 100 * rand(2, 9) + rand(1, 9);
      return [
        { consigne: `Que vaut le chiffre ${k} ?`, html: `<span class="nl-gros">${t.map((v, i) => (i === pos ? `<strong class="nl-vise">${v}</strong>` : v)).join('')}</span>`, choix: [k, 10 * k, 100 * k].map(String), bon: 2 - pos, indice: 'Regarde sa place : unités, dizaines ou centaines ?', pourquoi: `C’est le chiffre des ${['centaines', 'dizaines', 'unités'][pos]}. Il vaut ${k * 10 ** (2 - pos)}.` },
        { consigne: 'Trouve le chiffre des dizaines.', html: `Dans ${a}, le <strong>chiffre</strong> des dizaines est {0}.`, gauche: true, rep: [dec(a)[1]], indice: 'C’est le deuxième chiffre en partant de la droite.', pourquoi: `Dans ${a}, le chiffre des dizaines est ${dec(a)[1]}.` },
        { consigne: 'Compte toutes les dizaines.', html: `Dans ${b}, il y a {0} dizaines en tout.`, gauche: true, rep: [Math.floor(b / 10)], indice: 'Cache le chiffre des unités.', pourquoi: `Dans ${b}, il y a ${Math.floor(b / 10)} dizaines en tout.` },
        { consigne: 'Trouve le nombre de Nino.', html: `Mon chiffre des unités est ${z}. Mon chiffre des centaines est ${x}. Mon chiffre des dizaines est ${y}. Je suis {0}.`, gauche: true, rep: [100 * x + 10 * y + z], indice: 'Écris d’abord les centaines, puis les dizaines, puis les unités.', pourquoi: `C’est le nombre ${100 * x + 10 * y + z}.` },
        { consigne: 'Nino fait des sachets de 10 bonbons.', html: `Il a ${s} bonbons. Il remplit {0} sachets. Il reste {1} bonbon${J.s(s % 10)}.`, gauche: true, rep: [Math.floor(s / 10), s % 10], indice: 'Un sachet, c’est une dizaine. Cherche toutes les dizaines.', pourquoi: `${s}, c’est ${Math.floor(s / 10)} dizaines et ${s % 10} unité${J.s(s % 10)}.` },
        { consigne: 'Attention, une place est vide.', html: `${enC(dec(o)[0])} et ${enU(o % 10)} : {0}`, rep: [o], indice: 'Il n’y a pas de dizaine seule. Écris un zéro à sa place.', pourquoi: `C’est ${o}. Le zéro garde la place des dizaines.` }
      ];
    },
    p3() {
      const a = sans0(121, 989), [ac, ad, au] = dec(a), b = sans0(121, 989), [bc, bd, bu] = dec(b), c = 100 * rand(2, 9) + rand(1, 9), d = 100 * rand(2, 9) + 10 * rand(1, 9), e = sans0(121, 989), f = sans0(121, 989), [fc, fd, fu] = dec(f), dd = fd === fu ? (fu % 9) + 1 : fu, g = 100 * fc + 10 * fd + dd;
      const opts = shuffle([[`${100 * fc} + ${10 * fd} + ${dd}`, 1], [`${100 * fc} + ${10 * dd} + ${fd}`, 0], [`${10 * fc} + ${10 * fd} + ${dd}`, 0]]);
      return [
        { consigne: 'Décompose le nombre.', html: `${a} = ${100 * ac} + {0} + {1}`, rep: [10 * ad, au], indice: 'Combien vaut le chiffre des dizaines ? Et le chiffre des unités ?', pourquoi: `${a} = ${100 * ac} + ${10 * ad} + ${au}.` },
        { consigne: 'Recompose le nombre.', html: `${100 * bc} + ${10 * bd} + ${bu} = {0}`, rep: [b], indice: 'Superpose les trois cartons.', pourquoi: `${100 * bc} + ${10 * bd} + ${bu} = ${b}.` },
        { consigne: 'Les cartons sont mélangés !', html: `${c % 100} + ${c - c % 100} = {0}`, rep: [c], indice: 'Commence par les centaines. Il n’y a pas de dizaine.', pourquoi: `${c - c % 100} + ${c % 100} = ${c}.` },
        { consigne: 'Décompose le nombre.', html: `${d} = {0} + {1}`, rep: [d - d % 100, d % 100], indice: 'Écris d’abord les centaines, puis les dizaines.', pourquoi: `${d} = ${d - d % 100} + ${d % 100}.` },
        { consigne: 'Écris le nombre.', html: `${enD(Math.floor(e / 10))} et ${enU(e % 10)} : {0}`, rep: [e], indice: '10 dizaines, c’est une centaine.', pourquoi: `C’est ${e}.` },
        { consigne: `Quelle écriture vaut ${g} ?`, html: '', choix: opts.map(x => x[0]), bon: opts.findIndex(x => x[1]), indice: 'Regarde la valeur de chaque chiffre.', pourquoi: `${g} = ${100 * fc} + ${10 * fd} + ${dd}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch06', { carnet, exos });
})(window.MJ);
