/* CE1 · chapitre 17 « Les prix à virgule » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les prix a virgule.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { euro, prix, bourse, total, rendre } = J, L = J.lireHtml;
  const etiquette = (nom, c) => `<div><img class="ab-im" src="${J.chevaliers(nom)}" alt=""><p><strong class="ab-etiq">${euro(c)}</strong></p></div>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Lire et écrire un prix à virgule', court: 'Lire, écrire', blocs: [
      { t: 'ex', titre: 'La tarte et la pomme', html: `${L}<p>Au marché, Zoé voit deux étiquettes.</p><div class="nl-duo-fig">${etiquette('tarte', 250)}${etiquette('pomme', 205)}</div><p>La virgule sépare les <strong>euros</strong> et les <strong>centimes</strong>. Les deux prix ne sont pas les mêmes !</p>` },
      { t: 'ret', titre: 'Un prix à virgule', html: `${L}<ul><li><strong>Avant</strong> la virgule, je lis les ${J.C('euros')}.</li><li><strong>Après</strong> la virgule, je lis les ${J.U('centimes')}, toujours avec <strong>deux chiffres</strong>.</li></ul><table class="ab-tab" data-dire=""><tr><th class="jg-c">euros</th><th class="jg-u" colspan="2">centimes</th><th>prix</th></tr>${[345, 205, 85, 1700].map(c => `<tr><td>${Math.floor(c / 100)}</td><td>${Math.floor(c / 10) % 10}</td><td>${c % 10}</td><td><b>${J.virgule(c)} €</b></td></tr>`).join('')}</table>` },
      { t: 'att', titre: '', html: `${L}<p>Pour écrire 5 centimes, je mets un <strong>zéro</strong> devant le 5<span data-dire=""> : 2,0<strong>5</strong> €</span>.</p><p>S’il n’y a pas d’euro, j’écris 0 avant la virgule<span data-dire=""> : <strong>0</strong>,85 €</span>.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Comparer des prix', court: 'Comparer', blocs: [
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>Filou dit : « ${euro(195)}, c’est plus cher que ${euro(210)}, parce que 95 est plus grand que 10. » A-t-il raison ?</p><p>Non ! Je regarde d’abord les <strong>euros</strong>. 1 euro, c’est moins que 2 euros.</p><p class="nl-signe">${euro(195)} &lt; ${euro(210)}</p>` },
      { t: 'meth', titre: 'Comparer deux prix', html: `${L}<ol><li>Je compare d’abord les <strong>euros</strong>.</li><li>S’il y a autant d’euros, je compare les <strong>centimes</strong>.</li></ol><p class="nl-signe">${euro(420)} &lt; ${euro(605)}</p><p class="nl-signe">${euro(340)} &gt; ${euro(308)}</p>` }] },
    { id: 'p3', num: 'III', titre: 'Payer et rendre la monnaie', court: 'La monnaie', blocs: [
      { t: 'ex', titre: 'La monnaie du marchand', html: `${L}<p>Malo achète un pain à ${euro(340)}. Il donne un billet de 5 €. Le marchand rend la monnaie en avançant depuis le prix.</p>${J.sauts([[0, '3,40 €'], [4, '4 €'], [10, '5 €']], ['+ 60 c', '+ 1 €'])}<p>60 centimes et 1 € : le marchand rend <strong>${euro(160)}</strong>.</p>` },
      { t: 'meth', titre: 'Rendre la monnaie', html: `${L}<ol><li>Je pars du <strong>prix</strong>.</li><li>J’ajoute des <strong>centimes</strong> pour arriver aux euros entiers.</li><li>J’ajoute des <strong>euros</strong> pour arriver à la somme donnée.</li><li>Tout ce que j’ai ajouté, c’est la monnaie à rendre.</li></ol>` }] }
  ];

  const signe = (a, b, ga = euro(a), gb = euro(b)) => ({ consigne: 'Choisis le bon signe.', html: `${ga} <span data-dire="et">…</span> ${gb}`, choix: ['&lt;', '=', '&gt;'], bon: a < b ? 0 : a > b ? 2 : 1, indice: 'Compare d’abord les euros, puis les centimes.', pourquoi: a === b ? 'C’est le même prix.' : `Le plus cher, c’est ${euro(Math.max(a, b))}.` });
  const exos = {
    p1() {
      const e = rand(2, 9), c = pick([20, 45, 60, 75, 99]), f = rand(2, 9), p = rand(1, 9), g = rand(5, 15), k = pick([35, 50, 65, 80]);
      const choisir = (v, faux, pq) => { const l = shuffle([[v, 1], ...faux.map(x => [x, 0])]); return { consigne: 'Quelle est la bonne écriture ?', html: prix(v), choix: l.map(x => `<span data-dire="">${typeof x[0] === 'string' ? x[0] : J.virgule(x[0])} €</span>`), bon: l.findIndex(x => x[1]), indice: 'Après la virgule, il y a toujours deux chiffres.', pourquoi: pq }; };
      const lire = v => ({ consigne: 'Lis le prix.', html: `<span data-dire="">${J.virgule(v)} € = {0} € et {1} centimes</span>`, gauche: true, rep: [Math.floor(v / 100), v % 100], indice: 'Avant la virgule : les euros. Après la virgule : les centimes.', pourquoi: `C’est ${prix(v)}.` });
      const l = rendre(rand(2, 6) * 100 + pick([5, 25, 40, 70]));
      return [
        lire(100 * e + c), choisir(100 * f + p, [100 * f + 10 * p, 100 * p + f], `${p} centime${J.s(p)}, c’est zéro ${p} après la virgule.`), lire(100 * g + p),
        { consigne: 'Combien d’argent y a-t-il ?', fig: bourse(l), html: `<span data-dire="">{0} € et {1} centimes</span>`, rep: [Math.floor(total(l) / 100), total(l) % 100], indice: 'Compte d’abord les euros, puis les centimes.', pourquoi: `Il y a ${prix(total(l))}.` },
        choisir(k, [`${k},00`, `0,0${Math.floor(k / 10)}`], 'Il n’y a pas d’euro. On écrit 0 avant la virgule.'), lire(k)
      ];
    },
    p2() {
      const a = rand(2, 8), b = rand(1, 6), c = rand(1, 7), d = rand(2, 9), [x, y] = pick([[80, 8], [50, 5], [70, 7]]), [u, v] = shuffle([35, 30, 60]).slice(0, 2);
      const l = shuffle([[100 * b + 95, 0], [100 * b + 210, 0], [90, 1]]), m = 10 * rand(11, 19);
      return [
        signe(100 * a + 60, 100 * a + 150), signe(100 * b + 95, 100 * b + 110), signe(100 * c + x, 100 * c + y),
        { consigne: 'Touche le prix le moins cher.', html: '', choix: l.map(z => (z[0] < 100 ? '90 centimes' : euro(z[0]))), bon: l.findIndex(z => z[1]), indice: 'Est-ce que tous les prix ont des euros ?', pourquoi: '90 centimes, c’est moins que 1 €.' },
        signe(100 * d + u, 100 * d + v), signe(m, m, `${m} centimes`, euro(m))
      ];
    },
    p3() {
      const a = rand(1, 8), ca = 10 * rand(2, 8), b = rand(1, 6), cb = pick([95, 85, 75]), p = rand(3, 8), q = pick([20, 50, 80]), r = rand(5, 8), x = rand(3, 6), y = rand(1, 3);
      const suivant = (e, c) => ({ consigne: 'Va jusqu’à l’euro suivant.', html: `${euro(100 * e + c)} + {0} centimes = ${e + 1} €`, gauche: true, rep: [100 - c], indice: `De ${c} centimes à 100 centimes, combien y a-t-il ?`, pourquoi: `${c} + ${100 - c} = 100.` });
      const rend = (P, D, dit) => { const R = D - P, rc = R % 100, re = Math.floor(R / 100); return { consigne: 'Combien faut-il rendre ?', html: `Le prix est ${euro(P)}. Le client donne ${dit}. Je rends {0} €${rc ? ' et {1} centimes' : ''}.`, gauche: true, rep: rc ? [re, rc] : [re], indice: 'Pars du prix. Va à l’euro suivant, puis à la somme donnée.', pourquoi: `On rend ${prix(R)}.` }; };
      return [
        suivant(a, ca), rend(100 * p, 1000, 'un billet de 10 €'), suivant(b, cb), rend(300 + q, 500, 'un billet de 5 €'), rend(100 * r + q, 1000, 'un billet de 10 €'),
        { consigne: 'Les achats de Zoé.', html: `Zoé achète une tarte à ${x} € et un jus à ${y} €. Elle donne un billet de 10 €. On lui rend {0} €.`, gauche: true, rep: [10 - x - y], indice: 'Ajoute d’abord les deux prix.', pourquoi: `${x} + ${y} = ${x + y}, puis 10 − ${x + y} = ${10 - x - y}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch17', { carnet, exos });
})(window.MJ);
