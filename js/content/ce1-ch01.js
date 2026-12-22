/* CE1 · chapitre 1 « Centaines, dizaines et unités » : carnet de cours et applications directes.
   Reprend le cours « [cours]Centaines, dizaines et unites.tex » (Drive, dossier CE1), partie par partie. */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, C, enU, enD, enC, materiel, dec } = J;
  const L = J.lireHtml;
  const bananes = (n, bord) => `<span class="jg-groupe" style="border-color:${bord}">${`<img src="${J.src('banane')}" alt="">`.repeat(n)}</span>`;
  const tableau = N => { const [c, d, u] = dec(N); return `<table class="jg-cdu" data-dire=""><tr><th>${C('centaines')}</th><th>${D('dizaines')}</th><th>${U('unités')}</th></tr><tr><td>${C(c)}</td><td>${D(d)}</td><td>${U(u)}</td></tr></table>`; };

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Grouper par 10 et par 100', court: 'Grouper', blocs: [
      { t: 'ex', titre: 'Les bananes de Malo', html: `${L}<p>Malo fait des paquets de 10 pour compter sans se tromper.</p><p>${bananes(10, '#cf4a10')}${bananes(10, '#cf4a10')}${bananes(10, '#cf4a10')}${bananes(4, 'transparent')}</p><p>Il y a ${D('3 paquets de 10')} et ${U('4 bananes seules')} : <strong>34</strong> bananes.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Un objet tout seul, c’est une ${U('unité')}.</p><p>Un paquet de 10, c’est une ${D('dizaine')} : ${D('1 dizaine')} = ${U('10 unités')}.</p><p>Un paquet de 100, c’est une ${C('centaine')} : ${C('1 centaine')} = ${D('10 dizaines')} = ${U('100 unités')}.</p>` },
      { t: 'ex', titre: 'Plaques, barres et cubes', html: `${L}<p>${materiel(2, 3, 5)}</p><p>${C('2 centaines')}, ${D('3 dizaines')} et ${U('5 unités')} : c’est <strong>235</strong>.</p>${tableau(235)}` },
      { t: 'att', titre: 'Le zéro', html: `${L}<p>Dans <strong>207</strong>, il n’y a pas de dizaine seule : on écrit ${D('0')} à la place des dizaines. Sans ce zéro, on lirait 27.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Échanger', court: 'Échanger', blocs: [
      { t: 'ex', titre: '10 unités contre 1 dizaine', html: `${L}<p>Malo a ${D('2 barres')} et ${U('13 cubes')}. Il échange 10 cubes contre 1 barre.</p><p>${materiel(0, 2, 13)} <span class="jg-fleche" data-dire="">→</span> ${materiel(0, 3, 3)}</p><p>Maintenant, il a ${D('3 barres')} et ${U('3 cubes')} : <strong>33</strong>.</p>` },
      { t: 'ex', titre: '10 dizaines contre 1 centaine', html: `${L}<p>Zoé a ${C('1 plaque')}, ${D('12 barres')} et ${U('4 cubes')}. Elle échange 10 barres contre 1 plaque.</p><p>${materiel(1, 12, 4)} <span class="jg-fleche" data-dire="">→</span> ${materiel(2, 2, 4)}</p><p>C’est <strong>224</strong>.</p>` },
      { t: 'meth', titre: '', html: `${L}<p>Quand j’ai <strong>10 unités ou plus</strong>, j’échange ${U('10 unités')} contre ${D('1 dizaine')}.</p><p>Quand j’ai <strong>10 dizaines ou plus</strong>, j’échange ${D('10 dizaines')} contre ${C('1 centaine')}.</p><p>Je commence par les unités.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Construire une collection', court: 'Construire', blocs: [
      { t: 'ex', titre: '124 noix de coco', html: `${L}<p>On les vend par caisses de 100, par filets de 10 ou à l’unité. On peut prendre :</p><ul><li>${C('1 caisse')}, ${D('2 filets')} et ${U('4 noix')}</li><li>${D('12 filets')} et ${U('4 noix')}</li><li>${C('1 caisse')}, ${D('1 filet')} et ${U('14 noix')}</li></ul><p>Il y a toujours 124 noix de coco.</p>` },
      { t: 'meth', titre: '', html: `${L}<p>Je lis le nombre : 124, c’est ${C('1 centaine')}, ${D('2 dizaines')} et ${U('4 unités')}.</p><p>Je prends les paquets de 100, puis les paquets de 10, puis les unités.</p><p>Je peux faire des échanges : le nombre d’objets <strong>ne change pas</strong>.</p>` }] }
  ];

  const sansZero = () => rand(1, 4) * 100 + rand(1, 7) * 10 + rand(1, 9);
  const ouiNon = (html, vrai, pourquoi, indice) => ({ consigne: 'Vrai ou faux ?', html, choix: ['Vrai', 'Faux'], bon: vrai ? 0 : 1, pourquoi, indice });

  const exos = {
    p1() {
      const n1 = rand(2, 5) * 10 + rand(1, 9), n2 = sansZero(), n3 = rand(1, 4) * 100 + rand(1, 9), n4 = sansZero(), n5 = rand(2, 9) * 10 + rand(1, 9), n6 = rand(1, 5) * 100 + rand(2, 9) * 10;
      const q = (N, consigne = 'Combien de cubes en tout ?') => { const [c, d, u] = dec(N); return { consigne, fig: materiel(c, d, u), html: 'Il y a {0} cubes.', rep: [N], indice: `Compte les plaques ${C('de 100')}, les barres ${D('de 10')}, puis les cubes ${U('seuls')}.`, pourquoi: `${c ? enC(c) + ', ' : ''}${enD(d)} et ${enU(u)} : c’est ${N}.` }; };
      const [c4, d4, u4] = dec(n4);
      return [
        q(n1),
        { consigne: 'Complète.', html: `${n5} = {0} dizaine${J.s(Math.floor(n5 / 10))} et {1} unité${J.s(n5 % 10)}`, rep: [Math.floor(n5 / 10), n5 % 10], indice: 'Le chiffre de droite, ce sont les unités.', pourquoi: `Dans ${n5}, il y a ${enD(Math.floor(n5 / 10))} et ${enU(n5 % 10)}.` },
        q(n2),
        q(n3, 'Attention, regarde bien ce qui manque.'),
        { consigne: 'Écris le nombre.', html: `${enC(c4)}, ${enD(d4)} et ${enU(u4)}<br>= {0}`, rep: [n4], indice: 'Écris les centaines, puis les dizaines, puis les unités.', pourquoi: `On écrit ${C(c4)}, puis ${D(d4)}, puis ${U(u4)} : ${n4}.` },
        { consigne: 'Complète.', html: `${n6} = {0} centaine${J.s(dec(n6)[0])}, {1} dizaines et {2} unité`, rep: dec(n6), indice: 'Lis les chiffres de gauche à droite.', pourquoi: `Dans ${n6}, il y a ${enC(dec(n6)[0])}, ${enD(dec(n6)[1])} et ${U('0 unité')}.` }
      ];
    },
    p2() {
      const a = rand(2, 7), b = rand(11, 18), c = rand(1, 3), d = rand(11, 16), e = rand(1, 9), f = rand(11, 19), g = rand(1, 3), k = rand(12, 28);
      return [
        { consigne: 'Échange 10 cubes contre 1 barre.', fig: materiel(0, a, b), html: 'Il y a {0} cubes en tout.', rep: [a * 10 + b], indice: `${enD(a)} et ${enU(b)}. Échange ${U('10 unités')} contre ${D('1 dizaine')}.`, pourquoi: `${enD(a)} et ${enU(b)} = ${enD(a + 1)} et ${enU(b - 10)} = ${a * 10 + b}.` },
        { consigne: 'Échange, puis complète.', html: `${enD(a)} et ${enU(b)}<br>= {0} dizaines et {1} unité${J.s(b - 10)}`, rep: [a + 1, b - 10], indice: `Dans ${U(b)}, il y a une dizaine et ${b - 10}.`, pourquoi: `${U(b + ' unités')}, c’est ${D('1 dizaine')} et ${enU(b - 10)}. Il y a donc ${enD(a + 1)}.` },
        { consigne: 'Écris le nombre.', html: `${enC(c)}, ${enD(d)} et ${enU(e)}<br>= {0}`, rep: [c * 100 + d * 10 + e], indice: `${D('10 dizaines')}, c’est ${C('1 centaine')} de plus.`, pourquoi: `${enC(c)} et ${enD(d)} = ${enC(c + 1)} et ${enD(d - 10)}. Le nombre est ${c * 100 + d * 10 + e}.` },
        { consigne: 'Écris le nombre.', html: `${enD(f)} = {0}`, rep: [f * 10], indice: `${D('10 dizaines')}, c’est 100.`, pourquoi: `${enD(f)}, c’est ${C('1 centaine')} et ${enD(f - 10)} : ${f * 10}.` },
        pick([
          () => ouiNon(`1 centaine, c’est la même chose que 100 dizaines.`, false, `${C('1 centaine')} = ${D('10 dizaines')}.`, 'Combien de barres faut-il pour faire une plaque ?'),
          () => ouiNon(`1 centaine, c’est la même chose que 100 unités.`, true, `${C('1 centaine')} = ${U('100 unités')}.`, 'Combien de petits cubes y a-t-il dans une plaque ?'),
          () => ouiNon(`${k} dizaines, c’est la même chose que ${k * 10} unités.`, true, `Chaque dizaine, c’est 10 unités : ${k} dizaines = ${k * 10} unités.`, '1 dizaine, c’est 10 unités.')])(),
        { consigne: 'Attention, deux échanges à la suite !', html: `${enC(g)}, ${D('9 dizaines')} et ${enU(b)}<br>= {0}`, rep: [g * 100 + 90 + b], indice: `Commence par les unités : ${enU(b)}, c’est ${D('1 dizaine')} et ${enU(b - 10)}.`, pourquoi: `Avec la nouvelle dizaine, on a ${D('10 dizaines')}, donc ${C('1 centaine')} de plus : ${g * 100 + 90 + b}.` }
      ];
    },
    p3() {
      const B100 = '<span class="jg-billet c">100 €</span>', B10 = '<span class="jg-billet d">10 €</span>', P1 = '<span class="jg-piece">1 €</span>';
      const argent = (c, d, u) => `<span class="jg-argent" data-dire="">${B100.repeat(c)}${B10.repeat(d)}${P1.repeat(u)}</span>`;
      const somme = (c, d, u) => ({ consigne: 'Combien d’argent y a-t-il ?', fig: argent(c, d, u), html: 'Il y a {0} €.', rep: [c * 100 + d * 10 + u], indice: 'Compte les billets de 100, puis ceux de 10, puis les pièces de 1.', pourquoi: `${c ? c + ' × 100, ' : ''}${d ? d + ' × 10, ' : ''}${u} × 1 : cela fait ${c * 100 + d * 10 + u} €.`.replace(/(\d+) × (\d+)/g, (_, x, y) => `${x} fois ${y}`) });
      const N = sansZero(), [c, d, u] = dec(N), M = 100 + rand(1, 8) * 10 + rand(1, 9), R = 100 + rand(2, 8) * 10 + rand(1, 8), [, dr, ur] = dec(R);
      const ch = shuffle([[`${enD(10 + dr)} et ${enU(ur)}`, true], [`${enD(dr)} et ${enU(ur)}`, false], [`${enC(1)} et ${enU(ur)}`, false]]);
      return [
        { consigne: 'Zoé prépare des noix de coco.', html: `Pour avoir ${N} noix :<br>{0} caisse${J.s(c)} de 100, {1} filet${J.s(d)} de 10 et {2} noix`, rep: [c, d, u], indice: `Lis le nombre : ${N}, c’est combien de centaines ?`, pourquoi: `${N} = ${enC(c)}, ${enD(d)} et ${enU(u)}.` },
        somme(rand(1, 3), rand(1, 4), rand(1, 5)),
        { consigne: 'Il n’y a plus de caisse de 100 !', html: `Pour avoir ${M} noix :<br>{0} filets de 10 et ${M % 10} noix`, rep: [Math.floor(M / 10)], indice: `${C('1 centaine')}, c’est ${D('10 dizaines')}.`, pourquoi: `${C('1 centaine')} et ${enD(dec(M)[1])} = ${enD(Math.floor(M / 10))}.` },
        somme(rand(1, 4), 0, rand(3, 8)),
        { consigne: `Touche ce qui fait ${R}.`, html: `${R}`, choix: ch.map(x => x[0]), bon: ch.findIndex(x => x[1]), indice: `Dans ${R}, il y a ${C('1 centaine')}, donc ${D('10 dizaines')}, et encore ${enD(dr)}.`, pourquoi: `${enD(10 + dr)}, c’est ${100 + dr * 10}. Avec ${enU(ur)}, cela fait ${R}.` },
        somme(0, rand(11, 13), rand(1, 4))
      ];
    }
  };
  J.CONTENU('ce1/ch01', { carnet, exos });
})(window.MJ);
