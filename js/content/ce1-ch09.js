/* CE1 · chapitre 9 « Doubles, moitiés, pairs et impairs » : carnet de cours et applications directes.
   Reprend le cours « [cours]Doubles, moities, pairs et impairs.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, paquets, fmt } = J, L = J.lireHtml;
  const doubles = l => `<div class="jg-sommes" data-dire="">${l.map(n => `<span>${n} → ${fmt(2 * n)}</span>`).join('')}</div>`;

  /* Des bottes rangées par paires ; la botte seule est entourée de rouge */
  J.bottes = n => `<span class="nl-paquets" data-dire="">${`<span class="nl-paquet" style="--n:1">${`<img src="${J.noel('botte')}" alt="">`.repeat(2)}</span>`.repeat(Math.floor(n / 2))}${n % 2 ? `<span class="nl-paquet seul" style="--n:1"><img src="${J.noel('botte')}" alt=""></span>` : ''}</span>`;
  /* L'arbre de la moitié : 46 → 40 et 6 → 20 et 3 → 23 */
  J.arbre = (n, a, b, r) => { const d = n - n % 10; return `<div class="nl-arbre" data-dire=""><b>${n}</b><div><span>${D(d)}<i>↓ moitié</i>${D(a)}</span><span>${U(n % 10)}<i>↓ moitié</i>${U(b)}</span></div><b>${r}</b></div>`; };

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Les doubles et les moitiés à connaître', court: 'Doubles et moitiés', blocs: [
      { t: 'ex', titre: 'Autant pour chacun', html: `${L}<p>Nino donne 6 bonbons à Zoé et 6 bonbons à Malo. Combien de bonbons donne-t-il ?</p><p>${paquets(2, 6, 'bonbon')}</p><p>6 + 6 = 2 × 6 = <strong>12</strong>. Le double de 6 est 12.</p>` },
      { t: 'ret', titre: 'Le double', html: `${L}<p>Le <strong>double</strong> d’un nombre, c’est 2 fois ce nombre.</p>${doubles([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])}<hr>${doubles([20, 25, 30, 35, 40, 45, 50])}<hr>${doubles([100, 150, 200, 250, 300, 500])}` },
      { t: 'ex', titre: 'Le partage des chocolats', html: `${L}<p>Zoé et Malo partagent 14 chocolats. Ils en veulent autant l’un que l’autre.</p><p>${paquets(2, 7, 'chocolat')}</p><p>14 = 7 + 7. La moitié de 14 est <strong>7</strong>.</p>` },
      { t: 'ret', titre: 'La moitié', html: `${L}<p>Prendre la <strong>moitié</strong>, c’est partager en <strong>2 parts égales</strong>.</p><p>Pour trouver la moitié de 60, je me demande : quel nombre a pour double 60 ? C’est 30.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Nombres pairs et impairs', court: 'Pair ou impair', blocs: [
      { t: 'ex', titre: 'Les bottes par paires', html: `${L}<p>${J.bottes(8)}</p><p>8 bottes : tout va par deux. <strong>8 est pair</strong>.</p><p>${J.bottes(9)}</p><p>9 bottes : il en reste une seule ! <strong>9 est impair</strong>.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Un nombre est <strong>pair</strong> si on peut le partager en deux parts égales, sans reste. Il se termine par 0, 2, 4, 6 ou 8.</p><p>Sinon, il est <strong>impair</strong>. Il se termine par 1, 3, 5, 7 ou 9.</p>` },
      { t: 'meth', titre: 'Astuce', html: `${L}<p>Je regarde seulement le chiffre des ${U('unités')}.</p><p>358 est pair. 823 est impair.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Calculer la moitié en décomposant', court: 'Calculer une moitié', blocs: [
      { t: 'ex', titre: 'Partager 46 perles', html: `${L}${J.arbre(46, 20, 3, 23)}<p>Je décompose : 46 = ${D(40)} + ${U(6)}.</p><p>La moitié de 40 est ${D(20)}. La moitié de 6 est ${U(3)}.</p><p>J’ajoute : 20 + 3 = <strong>23</strong>.</p><p>Je vérifie : 23 + 23 = 46.</p>` },
      { t: 'meth', titre: 'Calculer une moitié', html: `${L}<p>Je décompose le nombre en ${D('dizaines')} et ${U('unités')}.</p><p>Je prends la moitié des dizaines, puis la moitié des unités.</p><p>J’ajoute les deux moitiés.</p>` },
      { t: 'ex', titre: 'Quand le nombre de dizaines est impair', html: `${L}<p>La moitié de 74 ? 74 = ${D(70)} + ${U(4)}.</p><p>La moitié de 70 est ${D(35)}. La moitié de 4 est ${U(2)}.</p><p>35 + 2 = 37. La moitié de 74 est <strong>37</strong>.</p>` }] }
  ];

  const exos = {
    p1() {
      const a = rand(6, 9), b = rand(11, 15), c = pick([20, 25, 30, 35, 40, 45, 50]), d = rand(6, 15), e = pick([20, 25, 30, 35, 40, 45, 50].filter(x => x !== c)), f = pick([100, 150, 200, 250, 300]);
      return [
        { consigne: 'Calcule le double.', fig: paquets(2, a, 'bonbon'), html: `Le double de ${a} est {0}.`, rep: [2 * a], indice: `Calcule ${a} + ${a}.`, pourquoi: `${a} + ${a} = ${2 * a}.` },
        { consigne: 'Calcule le double.', html: `Le double de ${b} est {0}.`, rep: [2 * b], indice: `Le double de 10 est 20. Ajoute le double de ${b - 10}.`, pourquoi: `${b} + ${b} = ${2 * b}.` },
        { consigne: 'Calcule la moitié.', html: `La moitié de ${2 * d} est {0}.`, rep: [d], indice: `Quel nombre a pour double ${2 * d} ?`, pourquoi: `${d} + ${d} = ${2 * d}.` },
        { consigne: 'Calcule le double.', html: `Le double de ${c} est {0}.`, rep: [2 * c], indice: `Calcule ${c} + ${c}.`, pourquoi: `${c} + ${c} = ${2 * c}.` },
        { consigne: 'Calcule la moitié.', html: `La moitié de ${2 * e} est {0}.`, rep: [e], indice: `Quel nombre a pour double ${2 * e} ?`, pourquoi: `${e} + ${e} = ${2 * e}.` },
        { consigne: 'Le double et la moitié vont ensemble.', html: `Le double de ${f} est {0}.<br>La moitié de ${2 * f} est {1}.`, rep: [2 * f, f], indice: `Calcule ${f} + ${f}.`, pourquoi: `${f} + ${f} = ${2 * f}.` }
      ];
    },
    p2() {
      const a = rand(5, 9), quest = n => ({ consigne: 'Pair ou impair ?', html: String(n), choix: ['pair', 'impair'], bon: n % 2, indice: 'Regarde le chiffre des unités.', pourquoi: `${n} se termine par ${n % 10}, donc il est ${n % 2 ? 'impair' : 'pair'}.` });
      const p = 2 * rand(12, 45), q = 2 * rand(40, 60) - 1, b = rand(21, 48), l = shuffle([10 * rand(10, 90) + 2 * rand(0, 4), 200 * rand(1, 4) + 21, 100 * rand(1, 9) + 47]);
      return [
        { ...quest(a), fig: J.bottes(a), html: `${a} bottes`, consigne: 'Est-ce que ce nombre est pair ou impair ?', indice: 'Est-ce que toutes les bottes vont par deux ?', pourquoi: a % 2 ? `Il reste une botte seule, donc ${a} est impair.` : `Toutes les bottes vont par deux, donc ${a} est pair.` },
        quest(10 * rand(12, 98) + pick([1, 3, 5, 7, 9])),
        { consigne: 'Continue avec des nombres pairs.', html: `${p} ; ${p + 2} ; {0} ; {1}`, rep: [p + 4, p + 6], indice: 'Avance de 2 en 2.', pourquoi: `Après ${p + 2}, le nombre pair suivant est ${p + 4}.` },
        { consigne: 'Touche le nombre pair.', html: '', choix: l.map(String), bon: l.findIndex(x => x % 2 === 0), indice: 'Regarde le chiffre des unités.', pourquoi: `${l.find(x => x % 2 === 0)} est pair.` },
        { consigne: 'Continue avec des nombres impairs.', html: `${q} ; ${q + 2} ; {0} ; {1}`, rep: [q + 4, q + 6], indice: 'Avance de 2 en 2.', pourquoi: `Après ${q + 2}, le nombre impair suivant est ${q + 4}.` },
        { consigne: 'Peut-on partager ?', html: `Zoé et Malo ont ${b} biscuits. Peuvent-ils en avoir autant l’un que l’autre, sans rien couper ?`, gauche: true, choix: ['oui', 'non'], bon: b % 2, indice: 'Est-ce que ce nombre est pair ?', pourquoi: b % 2 ? `Non, ${b} est impair.` : `Oui, ${b} est pair.` }
      ];
    },
    p3() {
      const etapes = (d, u) => ({ consigne: 'Calcule étape par étape.', html: `${10 * d + u} = ${10 * d} + ${u}<br>La moitié de ${10 * d} est {0}.<br>La moitié de ${u} est {1}.<br>La moitié de ${10 * d + u} est {2}.`, gauche: true, rep: [5 * d, u / 2, 5 * d + u / 2], indice: 'Ajoute les deux moitiés à la fin.', pourquoi: `${5 * d} + ${u / 2} = ${5 * d + u / 2}.` });
      const direct = (n, html) => ({ consigne: 'Calcule la moitié.', html: html || `La moitié de ${n} est {0}.`, gauche: !!html, rep: [n / 2], indice: `Décompose : ${n} = ${n - n % 10} + ${n % 10}.`, pourquoi: `${(n - n % 10) / 2} + ${n % 10 / 2} = ${n / 2}.` });
      const p = () => 2 * rand(1, 4), g = 10 * pick([3, 5, 7]) + p(), c = 100 * pick([2, 4, 6]) + 20 * rand(1, 4);
      return [
        etapes(pick([4, 6, 8]), p()), direct(10 * pick([2, 4, 6, 8]) + p()), etapes(pick([5, 7, 9]), p()), direct(10 * pick([3, 5, 7]) + p()),
        { consigne: 'Calcule la moitié.', html: `La moitié de ${c} est {0}.`, rep: [c / 2], indice: `Décompose : ${c} = ${c - c % 100} + ${c % 100}.`, pourquoi: `${(c - c % 100) / 2} + ${c % 100 / 2} = ${c / 2}.` },
        direct(g, `Un nounours coûte ${g} euros. Aujourd’hui, on paie la moitié du prix. Il coûte {0} euros.`)
      ];
    }
  };
  J.CONTENU('ce1/ch09', { carnet, exos });
})(window.MJ);
