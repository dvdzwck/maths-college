/* CE1 · chapitre 13 « Ajouter et soustraire de tête » : carnet de cours et applications directes.
   Reprend le cours « [cours]Ajouter et soustraire de tete.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick } = MJ.U;
  const { U, D, C, materiel, sauts, sautsNeuf } = J, L = J.lireHtml;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Ajouter ou retirer des dizaines et des centaines', court: 'Dizaines, centaines', blocs: [
      { t: 'ex', titre: 'Les pièces d’or', html: `${L}<p>Le trésor contient 234 pièces. Zoé en ajoute 60. Combien y en a-t-il ?</p><p>${materiel(2, 3, 4)} <strong data-dire="">+</strong> ${materiel(0, 6, 0)}</p><p>${D('3 dizaines')} + ${D('6 dizaines')} = ${D('9 dizaines')}.</p><p>234 + 60 = <strong>294</strong>.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Quand j’ajoute ou je retire des ${D('dizaines')}, les ${U('unités')} ne bougent pas.</p><p>541 − 20 = 521</p><p>Quand j’ajoute ou je retire des ${C('centaines')}, seul le chiffre des ${C('centaines')} change.</p><p>354 + 500 = 854</p><p>765 − 200 = 565</p>` },
      { t: 'ex', titre: 'Quand on dépasse la centaine', html: `${L}<p>Pour 746 + 80, je pense au nombre de dizaines.</p><p>Dans 746, il y a ${D('74 dizaines')}. ${D('74')} + ${D('8')} = ${D('82')} dizaines.</p><p>746 + 80 = <strong>826</strong>.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Ajouter 9, 19 ou 29, soustraire 9', court: 'Ajouter 9, retirer 9', blocs: [
      { t: 'ex', titre: 'Les marches du donjon', html: `${L}<p>Malo est sur la marche 37. Il monte encore 9 marches.</p>${sautsNeuf(37, 9, false)}<p>9, c’est 10 − 1. J’ajoute 10, puis je retire 1.</p><p>37 + 10 = 47, puis 47 − 1 = <strong>46</strong>.</p>` },
      { t: 'meth', titre: 'Ajouter 9, 19 ou 29', html: `${L}<p>Pour ajouter <strong>9</strong>, j’ajoute 10, puis je retire 1.</p><p>Pour ajouter <strong>19</strong>, j’ajoute 20, puis je retire 1.</p><p>Pour ajouter <strong>29</strong>, j’ajoute 30, puis je retire 1.</p><p>Astuce : si le nombre se termine par 0 ou par 1, je calcule directement. 60 + 29 = 89.</p>` },
      { t: 'meth', titre: 'Soustraire 9', html: `${L}${sautsNeuf(64, -9, false)}<p>Je retire 10. J’ai retiré 1 de trop, alors j’ajoute 1.</p><p>64 − 10 = 54, puis 54 + 1 = <strong>55</strong>.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Soustraire en passant par la dizaine', court: 'Passer par la dizaine', blocs: [
      { t: 'ex', titre: 'Le dragon mange des pommes', html: `${L}<p>Il y a 52 pommes. Le dragon Filou en mange 7. Combien en reste-t-il ?</p>${sauts([[10, 52], [7, 50], [0, 45]], ['− 2', '− 5'])}<p>Je retire d’abord 2 pour arriver à 50.</p><p>Il faut encore retirer 5, car 7 = 2 + 5.</p><p>52 − 7 = <strong>45</strong>.</p>` },
      { t: 'meth', titre: 'Retirer un petit nombre', html: `${L}<ol><li>Je regarde les ${U('unités')}. S’il y en a assez, je calcule directement : 157 − 5 = 152.</li><li>Sinon, je retire d’abord ce qu’il faut pour arriver à la ${D('dizaine')}.</li><li>Je retire ensuite le reste.</li></ol>` }] }
  ];

  const un = (a, op, b, consigne, indice, pourquoi) => ({ consigne, html: `${a} ${op} ${b} = {0}`, rep: [op === '+' ? a + b : a - b], indice, pourquoi: pourquoi || `${a} ${op} ${b} = ${op === '+' ? a + b : a - b}.` });
  const pas = (n, op) => `${n} ${op > 0 ? '+' : '−'} ${Math.abs(op) + 1} = ${n + op + Math.sign(op)}, puis ${n + op + Math.sign(op)} ${op > 0 ? '− 1' : '+ 1'} = ${n + op}.`;
  J.pasNeuf = pas;
  const exos = {
    p1() {
      const c = rand(2, 7), u = rand(1, 9), d1 = rand(1, 4), d2 = rand(2, 5), e1 = rand(6, 9), e2 = rand(2, 5), f = rand(6, 9), g = rand(4, 9), n = 100 * c + 10 * f + rand(0, 9), k = rand(1, 3), m = 100 * rand(5, 9) + 10 * rand(1, 9) + u, q = rand(2, 4), x = 100 * rand(1, 4) + 10 * rand(1, 4) + rand(1, 9), w = rand(3, 5), dix = pick([true, false]);
      return [
        un(100 * c + 10 * d1 + u, '+', 10 * d2, 'Ajoute des dizaines.', 'Les unités ne bougent pas.', `${d1} dizaines + ${d2} dizaines = ${d1 + d2} dizaines.`.replace(/^1 dizaines/, '1 dizaine')),
        un(100 * c + 10 * e1 + u, '−', 10 * e2, 'Retire des dizaines.', 'Les unités ne bougent pas.', `${e1} dizaines − ${e2} dizaines = ${e1 - e2} dizaine${J.s(e1 - e2)}.`),
        un(100 * k + 10 * d1 + u, '+', 100 * w, 'Ajoute des centaines.', 'Seul le chiffre des centaines change.'),
        un(m, '−', 100 * q, 'Retire des centaines.', 'Seul le chiffre des centaines change.'),
        un(n, '+', 10 * g, 'On dépasse la centaine.', `Dans ${n}, il y a ${Math.floor(n / 10)} dizaines. Ajoute ${g} dizaines.`, `${Math.floor(n / 10)} dizaines + ${g} dizaines = ${Math.floor(n / 10) + g} dizaines.`),
        { consigne: 'Dizaines ou centaines ?', html: `${x} + {0} = ${x + (dix ? 10 : 100) * w}`, rep: [(dix ? 10 : 100) * w], indice: 'Quel chiffre a changé ?', pourquoi: `On a ajouté ${w} ${dix ? 'dizaines' : 'centaines'}.` }
      ];
    },
    p2() {
      const a = 10 * rand(2, 7) + rand(2, 8), b = 10 * rand(2, 5) + rand(2, 9), c = 10 * rand(4, 8) + rand(2, 8), d = 100 * rand(1, 4) + 10 * rand(1, 7) + rand(2, 8), e = 10 * rand(2, 6) + rand(2, 7), f = 100 * rand(1, 4) + 10 * rand(2, 8) + rand(2, 7);
      const etape = (n, op) => ({ consigne: `Calcule ${n} ${op > 0 ? '+' : '−'} ${Math.abs(op)}, étape par étape.`, html: sautsNeuf(n, op), rep: [n + op + Math.sign(op), n + op], indice: op > 0 ? `Ajoute ${op + 1}, puis retire 1.` : 'Retire 10, puis ajoute 1.', pourquoi: pas(n, op) });
      const direct = (n, op) => un(n, op > 0 ? '+' : '−', Math.abs(op), 'Calcule de tête.', op > 0 ? `Ajoute ${op + 1}, puis retire 1.` : 'Retire 10, puis ajoute 1.', pas(n, op));
      return [etape(a, 9), etape(b, 19), direct(e, 29), etape(c, -9), direct(d, pick([9, 19])), direct(f, -9)];
    },
    p3() {
      const passe = (n, k) => { const u = n % 10; return { consigne: `Calcule ${n} − ${k}, étape par étape.`, html: `${n} − {0} − {1} = {2}`, rep: [u, k - u, n - k], indice: `Retire d’abord ${u}, pour arriver à ${n - u}.`, pourquoi: `${n} − ${u} = ${n - u}, puis ${n - u} − ${k - u} = ${n - k}.` }; };
      const direct = (n, k) => { const u = n % 10; return un(n, '−', k, 'Calcule de tête.', u >= k ? 'Il y a assez d’unités. Calcule directement.' : `Retire d’abord ${u}, pour arriver à ${n - u}.`, u >= k ? '' : `${n} − ${u} = ${n - u}, puis ${n - u} − ${k - u} = ${n - k}.`); };
      const t = (d, u) => 10 * d + u, u1 = rand(1, 3), u2 = rand(2, 4), u3 = rand(1, 4), u4 = rand(1, 4), a = 100 * rand(1, 3) + 50 + rand(1, 4), b = rand(6, 9);
      return [
        direct(t(rand(3, 9), rand(6, 9)), rand(3, 5)), passe(t(rand(3, 8), u1), rand(u1 + 3, 9)), direct(t(rand(4, 9), u2), rand(u2 + 2, 9)),
        passe(100 * rand(1, 5) + t(rand(2, 8), u3), rand(u3 + 2, 9)), direct(100 * rand(1, 5) + t(rand(2, 8), u4), rand(u4 + 2, 9)),
        { consigne: 'Les flèches de l’archer.', html: `Un archer a ${a} flèches. Il en tire ${b}. Il en reste {0}.`, gauche: true, rep: [a - b], indice: `Retire d’abord ${a % 10}, pour arriver à ${a - a % 10}.`, pourquoi: `${a} − ${b} = ${a - b}. Il reste ${a - b} flèches.` }
      ];
    }
  };
  J.CONTENU('ce1/ch13', { carnet, exos });
})(window.MJ);
