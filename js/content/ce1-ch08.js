/* CE1 · chapitre 8 « Le sens de la multiplication » : carnet de cours et applications directes.
   Reprend le cours « [cours]Le sens de la multiplication.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, paquets, plaque } = J, L = J.lireHtml;
  const somme = (p, n) => Array(p).fill(n).join(' + ');
  J.somme = somme;
  const table = t => `<div class="jg-sommes" data-dire="">${Array.from({ length: 11 }, (_, i) => `<span>${i} × ${t} = ${i * t}</span>`).join('')}</div>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'De l’addition répétée au signe ×', court: 'Le signe ×', blocs: [
      { t: 'ex', titre: 'Les sachets de biscuits', html: `${L}<p>Zoé prépare 4 sachets de 5 biscuits. Combien de biscuits lui faut-il ?</p><p>${paquets(4, 5, 'biscuit')}</p><p>On ajoute 5 biscuits, 4 fois : 5 + 5 + 5 + 5 = 20.</p><p>C’est 4 fois 5 biscuits. <span data-dire="">On écrit plus vite : <strong>4 × 5</strong>.</span></p><p>4 × 5 = <strong>20</strong></p>` },
      { t: 'ret', titre: 'La multiplication', html: `${L}<p>Quand j’ajoute plusieurs fois <strong>le même nombre</strong>, je peux écrire une <strong>multiplication</strong>.</p><p class="nl-signe" data-dire="">5 + 5 + 5 + 5 = ${D(4)} × ${U(5)}</p><p>${D('4 paquets')} de ${U('5 objets')}.</p><p><span data-dire="">Le signe × se lit « fois ».</span></p>` },
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>6 + 6 + 6 = 3 × 6</p><p>Mais 6 + 6 + 5 n’est pas une multiplication.</p><p>Tous les paquets doivent contenir <strong>le même nombre</strong> d’objets.</p>` }] },
    { id: 'p2', num: 'II', titre: 'On peut changer l’ordre', court: 'Changer l’ordre', blocs: [
      { t: 'ex', titre: 'La plaque de biscuits', html: `${L}<p>${plaque(4, 8)}</p><p>Zoé voit ${D('4 rangées de 8')} : 4 × 8 = 32.</p><p>Malo voit ${U('8 colonnes de 4')} : 8 × 4 = 32.</p><p>C’est la même plaque, donc c’est le même nombre de biscuits.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Dans une multiplication, je peux <strong>changer l’ordre</strong> des nombres. Le résultat reste le même.</p><p class="nl-signe">8 × 4 = 4 × 8</p>` },
      { t: 'meth', titre: 'Astuce', html: `${L}<p>Pour calculer 9 × 2, je peux penser à 2 × 9, c’est 9 + 9 = 18.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Les tables de 2, de 5 et de 10', court: 'Tables de 2, 5 et 10', blocs: [
      { t: 'ret', titre: 'La table de 2', html: `${L}${table(2)}<p>C’est toujours un <strong>double</strong> : 6 × 2 = 6 + 6 = 12.</p>` },
      { t: 'ret', titre: 'La table de 5', html: `${L}${table(5)}<p>Le résultat se termine toujours par 0 ou par 5.</p>` },
      { t: 'ret', titre: 'La table de 10', html: `${L}${table(10)}<p>Le nombre de paquets devient un nombre de <strong>dizaines</strong>.</p><p>7 × 10, c’est 7 dizaines, donc 70.</p>` }] }
  ];

  const exos = {
    p1() {
      const a = rand(2, 5), b = pick([2, 3, 4, 5].filter(x => x !== a)), c = rand(3, 6), d = pick([2, 5, 10]), e = rand(6, 9), p = rand(2, 4), q = rand(3, 6), f = rand(3, 5), g = pick([3, 4, 6, 7, 8]);
      const sens = [`3 × ${e}`, `${e} + 3`, `${e} × ${e}`], o = shuffle(sens), vrai = pick([true, false]);
      return [
        { consigne: 'Regarde les paquets.', fig: paquets(a, b, 'etoile'), html: '{0} paquets de {1} étoiles', rep: [a, b], indice: 'Compte les paquets. Puis compte les étoiles dans un paquet.', pourquoi: `Il y a ${a} paquets de ${b} étoiles, donc ${a} × ${b}.` },
        { consigne: 'Écris la multiplication.', html: `${somme(c, d)}<br>= {0} × ${d}`, rep: [c], indice: 'Combien de fois ajoute-t-on ce nombre ?', pourquoi: `On ajoute ${d}, ${c} fois. C’est ${c} × ${d}.` },
        { consigne: 'Quelle écriture va avec cette addition ?', html: somme(3, e), choix: o, bon: o.indexOf(sens[0]), indice: 'On ajoute 3 fois le même nombre.', pourquoi: `${somme(3, e)} = 3 × ${e}.` },
        { consigne: 'Peut-on écrire une multiplication ?', html: vrai ? somme(3, g) : `${g} + ${g} + ${g - 1}`, choix: ['oui', 'non'], bon: vrai ? 0 : 1, indice: 'Est-ce que tous les nombres sont pareils ?', pourquoi: vrai ? `Oui, on ajoute 3 fois ${g}.` : 'Non, les nombres ne sont pas tous pareils.' },
        { consigne: 'Combien de cloches en tout ?', fig: paquets(p, q, 'cloche'), html: `${p} × ${q} = {0}`, rep: [p * q], indice: `Calcule ${somme(p, q)}.`, pourquoi: `${p} × ${q} = ${p * q}.` },
        { consigne: 'Dessine dans ta tête, puis calcule.', html: `Malo achète ${f} boîtes de 10 bougies. Il a {0} bougies.`, gauche: true, rep: [10 * f], indice: `C’est ${f} fois 10.`, pourquoi: `${f} × 10 = ${10 * f}.` }
      ];
    },
    p2() {
      const a = rand(2, 4), b = rand(5, 7), c = rand(3, 8), d = c === 6 ? 7 : 6, [x, y, r] = pick([[4, 8, 32], [3, 7, 21], [4, 6, 24], [3, 9, 27], [6, 7, 42], [4, 7, 28]]), e = rand(6, 9), p = rand(2, 5), q = pick([3, 4, 6].filter(v => v !== p));
      const o = shuffle([`${b} × ${a}`, `${b} + ${a}`, `${b} × ${a + 1}`]);
      return [
        { consigne: 'Compte les rangées, puis les colonnes.', fig: plaque(a, b), html: `{0} rangées de {1}<br>{2} colonnes de {3}`, rep: [a, b, b, a], indice: 'Une rangée est couchée. Une colonne est debout.', pourquoi: `Il y a ${a} rangées de ${b}, ou ${b} colonnes de ${a}.` },
        { consigne: 'Change l’ordre.', html: `${c} × ${d} = ${d} × {0}`, rep: [c], indice: 'Ce sont les deux mêmes nombres.', pourquoi: `${c} × ${d} = ${d} × ${c}.` },
        { consigne: 'Sers-toi du premier calcul.', html: `${x} × ${y} = ${r}<br>donc ${y} × ${x} = {0}`, rep: [r], indice: 'Changer l’ordre ne change pas le résultat.', pourquoi: `${y} × ${x} = ${x} × ${y} = ${r}.` },
        { consigne: 'Change l’ordre pour calculer vite.', html: `${e} × 2 = 2 × ${e} = {0}`, rep: [2 * e], indice: `C’est ${e} + ${e}.`, pourquoi: `${e} + ${e} = ${2 * e}.` },
        { consigne: 'Quelle multiplication va aussi avec cette plaque ?', fig: plaque(a, b), html: `${a} × ${b}`, choix: o, bon: o.indexOf(`${b} × ${a}`), indice: 'Regarde les colonnes.', pourquoi: `${a} × ${b} = ${b} × ${a}.` },
        { consigne: 'Combien de biscuits en tout ?', fig: plaque(p, q), html: `${p} × ${q} = {0}`, rep: [p * q], indice: `Calcule ${somme(p, q)}.`, pourquoi: `${p} × ${q} = ${p * q}.` }
      ];
    },
    p3() {
      const a = rand(3, 10), b = rand(3, 9), c = rand(3, 10), d = pick([2, 5, 10]), e = rand(3, 9), f = rand(3, 9), g = rand(4, 9), t = pick([2, 5]);
      return [
        { consigne: 'La table de 2, c’est le double.', html: `${a} × 2 = {0}`, rep: [2 * a], indice: `Calcule ${a} + ${a}.`, pourquoi: `${a} × 2 = ${2 * a}.` },
        { consigne: 'La table de 5.', html: `${b} × 5 = {0}`, rep: [5 * b], indice: 'Compte de 5 en 5 : 5, 10, 15, 20.', pourquoi: `${b} × 5 = ${5 * b}.` },
        { consigne: 'La table de 10.', html: `${c} × 10 = {0}`, rep: [10 * c], indice: `C’est ${c} dizaines.`, pourquoi: `${c} × 10 = ${10 * c}.` },
        { consigne: 'Trouve le nombre caché.', html: `{0} × ${d} = ${e * d}`, rep: [e], indice: `Récite la table de ${d}.`, pourquoi: `${e} × ${d} = ${e * d}.` },
        { consigne: 'Pense à changer l’ordre.', html: `${t} × ${f} = {0}`, rep: [t * f], indice: `C’est pareil que ${f} × ${t}.`, pourquoi: `${t} × ${f} = ${t * f}.` },
        pick([{ consigne: 'Au marché.', html: `Un sucre d’orge coûte 2 euros. ${g} sucres d’orge coûtent {0} euros.`, gauche: true, rep: [2 * g], indice: `Calcule ${g} × 2.`, pourquoi: `${g} × 2 = ${2 * g}.` },
          { consigne: 'Au marché.', html: `Nino range 5 nounours sur chaque étagère. Il y a ${g} étagères. Il range {0} nounours.`, gauche: true, rep: [5 * g], indice: `Calcule ${g} × 5.`, pourquoi: `${g} × 5 = ${5 * g}.` }])
      ];
    }
  };
  J.CONTENU('ce1/ch08', { carnet, exos });
})(window.MJ);
