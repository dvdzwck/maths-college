/* CE1 · chapitre 11 « Les euros et les centimes » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les euros et les centimes.tex » (Drive, dossier CE1). Pas d'écriture à virgule : elle arrive au chapitre 17. */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { C, bourse, sou, prix, total, compter } = J, L = J.lireHtml;
  const ligne = (l, t) => `<p class="nl-monnaie-ligne">${l.map(sou).join('')} <span>${t}</span></p>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Pièces et billets', court: 'Pièces et billets', blocs: [
      { t: 'ex', titre: 'La bourse de Zoé', html: `${L}<p>Zoé ouvre son porte-monnaie au marché de Noël. Combien d’argent a-t-elle ?</p>${bourse([2000, 1000, 500, 200, 100])}<p>20 + 10 + 5 + 2 + 1 = <strong>38</strong>. Zoé a 38 euros.</p><p data-dire="">On écrit 38 €.</p>` },
      { t: 'ret', titre: 'La monnaie', html: `${L}<p>Il y a des <strong>billets</strong>.</p>${bourse([500, 1000, 2000, 5000, 10000])}<p>Il y a des <strong>pièces en euros</strong>.</p>${bourse([100, 200])}<p>Il y a des <strong>pièces en centimes</strong>.</p>${bourse([1, 2, 5, 10, 20, 50])}` },
      { t: 'att', titre: '', html: `${L}<p>Ce n’est pas le <strong>nombre</strong> de pièces qui compte, c’est leur <strong>valeur</strong>.</p><p>Je commence par compter les plus grands billets.</p>` }] },
    { id: 'p2', num: 'II', titre: '1 euro, c’est 100 centimes', court: '1 € = 100 centimes', blocs: [
      { t: 'ex', titre: 'La sucette à 1 euro', html: `${L}<p>Malo n’a que des pièces de 10 centimes. Combien en donne-t-il pour payer 1 € ?</p>${bourse(Array(10).fill(10))}<p>10 fois 10 centimes, c’est 100 centimes. Il donne <strong>10 pièces</strong>.</p>` },
      { t: 'ret', titre: 'Fabriquer 1 euro', html: `${L}<p><strong>1 € = 100 centimes</strong></p><div data-dire="">${ligne([50, 50], '50 + 50 = 100')}${ligne([20, 20, 20, 20, 20], '5 × 20 = 100')}${ligne([50, 20, 20, 10], '50 + 20 + 20 + 10 = 100')}</div>` },
      { t: 'meth', titre: 'Passer des centimes aux euros', html: `${L}<p>Dans 245 centimes, il y a ${C('2 centaines')} de centimes : ce sont <strong>2 euros</strong>.</p><p>Il reste <strong>45 centimes</strong>.</p><p>245 centimes, c’est 2 € et 45 centimes.</p><p>Dans l’autre sens : 3 € et 20 centimes, c’est 300 + 20 = 320 centimes.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Compter et comparer des sommes', court: 'Compter, comparer', blocs: [
      { t: 'ex', titre: 'Le chocolat chaud', html: `${L}<p>Voici l’argent de Nino. A-t-il assez pour un chocolat à 3 € ?</p>${bourse([200, 100, 20, 20, 10, 5])}<p>Les euros : 2 + 1 = 3.</p><p>Les centimes : 20 + 20 + 10 + 5 = 55.</p><p>Nino a <strong>3 € et 55 centimes</strong>. Il a assez d’argent.</p>` },
      { t: 'meth', titre: 'Compter une somme', html: `${L}<ol><li>Je compte d’abord les <strong>euros</strong>, en commençant par le plus grand billet.</li><li>Je compte ensuite les <strong>centimes</strong>.</li><li>Si j’ai 100 centimes ou plus, j’échange 100 centimes contre 1 €.</li></ol>` },
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>Zoé a 3 pièces. Malo a 7 pièces.</p>${bourse([200, 200, 200])}${bourse([50, 50, 20, 20, 20, 10, 10])}<p>Zoé a 6 €. Malo a seulement 1 € et 80 centimes.</p><p>Je compare d’abord les euros. S’il y a autant d’euros, je compare les centimes.</p>` }] }
  ];

  const trie = l => l.sort((a, b) => b - a);
  const exos = {
    p1() {
      const l1 = trie([1000, pick([1000, 500]), 200, pick([200, 100])]), l2 = trie([pick([5000, 2000]), 500, 200, 100]), l3 = trie([2000, 2000, pick([1000, 500]), pick([200, 100])]);
      const compte = l => ({ consigne: 'Combien d’euros y a-t-il ?', fig: bourse(l), html: '{0} €', rep: [total(l) / 100], indice: 'Commence par le plus grand billet.', pourquoi: compter(l) });
      const p = pick([15, 25, 30, 12]), faux = shuffle([total(J.rendre(p * 100)) + 500, total(J.rendre(p * 100)) + 1000]), l = shuffle([[J.rendre(p * 100), 1], ...faux.map(x => [J.rendre(x), 0])]);
      const g = pick([[[2000], [500, 500, 200]], [[5000], [1000, 1000, 1000, 500]], [[1000], [200, 200, 200, 100]]]), h = shuffle([[g[0], 1], [g[1], 0]]);
      const m = pick([18, 35, 27, 72]), r = J.rendre(m * 100);
      return [
        compte(l1), compte(l2),
        { consigne: `Touche la somme de ${p} €.`, html: '', choix: l.map(x => bourse(x[0])), bon: l.findIndex(x => x[1]), indice: 'Compte l’argent de chaque bourse.', pourquoi: `${J.rendre(p * 100).map(x => x / 100).join(' + ')} = ${p}.` },
        compte(l3),
        { consigne: 'Où y a-t-il le plus d’argent ?', html: '', choix: h.map(x => bourse(x[0])), bon: h.findIndex(x => x[1]), indice: 'Regarde la valeur, pas le nombre de pièces.', pourquoi: `${prix(total(g[0]))}, c’est plus que ${prix(total(g[1]))}.` },
        { consigne: 'Qu’est-ce qu’il manque ?', fig: bourse(r.slice(0, -1)), html: `Pour avoir ${m} €, il manque {0} €.`, gauche: true, rep: [r[r.length - 1] / 100], indice: 'Compte d’abord l’argent de la bourse.', pourquoi: `Il y a ${(total(r) - r[r.length - 1]) / 100} €. Il manque ${r[r.length - 1] / 100} €.` }
      ];
    },
    p2() {
      const [f, ok] = pick([[[50, 20, 20], 0], [[50, 20, 10, 10, 10], 1], [[20, 20, 20, 20, 10, 10], 1], [[50, 20, 10, 10], 0]]), a = 10 * rand(2, 8), b = 5 * pick([5, 7, 9, 11, 13, 15, 17]), e = rand(2, 9), x = rand(1, 5) * 100 + pick([20, 35, 45, 60, 75, 80]), y = rand(2, 5), z = pick([5, 8]);
      return [
        { consigne: 'Est-ce que cela fait 1 € ?', fig: bourse(f), html: '', choix: ['oui', 'non'], bon: ok ? 0 : 1, indice: 'Il faut 100 centimes en tout.', pourquoi: `${compter(f)}` },
        { consigne: 'Complète pour faire 1 €.', html: `${a} centimes + {0} centimes = 1 €`, gauche: true, rep: [100 - a], indice: '1 €, c’est 100 centimes.', pourquoi: `${a} + ${100 - a} = 100.` },
        { consigne: 'Échange les euros.', html: `${e} € = {0} centimes`, rep: [100 * e], indice: '1 €, c’est 100 centimes.', pourquoi: `${e} €, c’est ${100 * e} centimes.` },
        { consigne: 'Échange les centimes.', html: `${x} centimes = {0} € et {1} centimes`, gauche: true, rep: [Math.floor(x / 100), x % 100], indice: 'Combien y a-t-il de centaines ? Ce sont les euros.', pourquoi: `${x} centimes, c’est ${prix(x)}.` },
        { consigne: 'Complète pour faire 1 €.', html: `${b} centimes + {0} centimes = 1 €`, gauche: true, rep: [100 - b], indice: '1 €, c’est 100 centimes.', pourquoi: `${b} + ${100 - b} = 100.` },
        { consigne: 'Échange tout en centimes.', html: `${prix(100 * y + z)} = {0} centimes`, gauche: true, rep: [100 * y + z], indice: `${y} €, c’est ${100 * y} centimes. Ajoute le reste.`, pourquoi: `${100 * y} + ${z} = ${100 * y + z}.` }
      ];
    },
    p3() {
      const l1 = trie([500, pick([200, 100]), 50, 10, pick([10, 20])]), l2 = trie([1000, 200, pick([200, 100]), 20, pick([20, 10]), 5]), l3 = trie([200, pick([200, 100]), 50, 50, pick([20, 10])]);
      const compte = (l, i) => ({ consigne: 'Combien d’argent y a-t-il ?', fig: bourse(l), html: '{0} € et {1} centimes', rep: [Math.floor(total(l) / 100), total(l) % 100], indice: i || 'Compte d’abord les euros, puis les centimes.', pourquoi: `Il y a ${prix(total(l))}.` });
      const signe = (a, b, ga = prix(a), gb = prix(b)) => ({ consigne: 'Choisis le bon signe.', html: `${ga} <span data-dire="et">…</span> ${gb}`, choix: ['&lt;', '=', '&gt;'], bon: a < b ? 0 : a > b ? 2 : 1, indice: 'Compare d’abord les euros. Rappelle-toi : 1 €, c’est 100 centimes.', pourquoi: a === b ? 'C’est la même somme.' : `La plus grande somme, c’est ${a > b ? ga : gb}.` });
      const e = rand(3, 9), c = rand(2, 6), k = pick([[25, 60], [70, 35], [5, 50]]), q = rand(2, 4), p1 = rand(12, 16), p2 = rand(3, 8);
      return [
        compte(l1), signe(100 * e, 10 * e, `${e} €`, `${10 * e} centimes`), compte(l2), signe(100 * c + k[0], 100 * c + k[1]),
        compte(l3, 'Échange 100 centimes contre 1 €.'),
        pick([signe(100 * q + 50, 100 * q, `${100 * q + 50} centimes`, `${q} €`), { consigne: 'Les achats de Zoé.', html: `Un nounours coûte ${p1} €. Une bougie coûte ${p2} €. Zoé achète les deux. Elle paie {0} €.`, gauche: true, rep: [p1 + p2], indice: 'Ajoute les deux prix.', pourquoi: `${p1} + ${p2} = ${p1 + p2}.` }])
      ];
    }
  };
  J.CONTENU('ce1/ch11', { carnet, exos });
})(window.MJ);
