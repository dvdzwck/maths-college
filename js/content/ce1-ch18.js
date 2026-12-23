/* CE1 · chapitre 18 « Les tables de multiplication » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les tables de multiplication.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { table, astuce, rayons, alveole } = J, L = J.lireHtml;
  const tables = (a, b, c) => `<div class="ab-tables" data-dire="">${table(a, '#1969be')}${table(b, '#cf4a10')}${table(c, '#14823c')}</div>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Les tables de 3, de 4 et de 6', court: 'Tables de 3, 4, 6', blocs: [
      { t: 'ex', titre: 'Les alvéoles de la ruche', html: `${L}<p>Lili l’abeille construit des alvéoles séparées. Chaque alvéole a 6 côtés. Combien de côtés y a-t-il pour 4 alvéoles ?</p><div class="ab-ligne">${alveole(6).repeat(4)}</div><p>4 × 6 = 6 + 6 + 6 + 6 = <strong>24</strong>. Il y a 24 côtés.</p>` },
      { t: 'ret', titre: 'Trois tables à savoir par cœur', html: tables(3, 4, 6) },
      { t: 'meth', titre: 'Astuces', html: `${L}<ul><li>Multiplier par 4, c’est prendre le <strong>double du double</strong>. 7 × 2 = 14, puis 14 × 2 = 28.</li><li>Multiplier par 6, c’est prendre le double de la table de 3. 7 × 3 = 21, donc 7 × 6 = 42.</li></ul>` }] },
    { id: 'p2', num: 'II', titre: 'Les tables de 7, de 8 et de 9', court: 'Tables de 7, 8, 9', blocs: [
      { t: 'ret', titre: 'Les grandes tables', html: tables(7, 8, 9) },
      { t: 'ex', titre: 'Tu en connais déjà beaucoup !', html: `${L}<p>Je peux <strong>changer l’ordre</strong>. 3 × 8, c’est pareil que 8 × 3.</p><p>Il reste seulement six résultats nouveaux à apprendre.</p><ul class="ab-six"><li>7 × 7 = <strong>49</strong></li><li>7 × 8 = <strong>56</strong></li><li>7 × 9 = <strong>63</strong></li><li>8 × 8 = <strong>64</strong></li><li>8 × 9 = <strong>72</strong></li><li>9 × 9 = <strong>81</strong></li></ul>` },
      { t: 'meth', titre: 'Astuce pour la table de 9', html: `${L}<p>9 fois un nombre, c’est 10 fois ce nombre, moins une fois ce nombre.</p><p>9 × 6 = 60 − 6 = <strong>54</strong></p><p>9 × 8 = 80 − 8 = <strong>72</strong></p>` }] },
    { id: 'p3', num: 'III', titre: 'Égalités à trou et multiples de 25', court: 'Nombre caché, 25', blocs: [
      { t: 'ex', titre: 'Les pots de miel', html: `${L}<p>Malo range 24 pots de miel. Il en met 4 sur chaque étagère. Combien d’étagères faut-il ?</p>${rayons(6, 4)}<p>Je récite la table de 4 jusqu’à 24. Cela fait 6 fois.</p><p>6 × 4 = 24. Il faut <strong>6 étagères</strong>.</p>` },
      { t: 'ret', titre: 'Compter de 25 en 25', html: `${L}<p>1 × 25 = <strong>25</strong></p><p>2 × 25 = <strong>50</strong></p><p>3 × 25 = <strong>75</strong></p><p>4 × 25 = <strong>100</strong></p>` }] }
  ];

  const produit = (a, t, inverse) => ({ consigne: 'Calcule.', html: inverse ? `${t} × ${a} = {0}` : `${a} × ${t} = {0}`, rep: [a * t], indice: astuce(a, t), pourquoi: `${inverse ? `${t} × ${a}` : `${a} × ${t}`} = ${a * t}.` });
  const trou = (a, b, cote) => ({ consigne: 'Trouve le nombre caché.', html: cote ? `${b} × {0} = ${a * b}` : `{0} × ${b} = ${a * b}`, rep: [a], indice: `Récite la table de ${b} jusqu’à ${a * b}.`, pourquoi: `${a} × ${b} = ${a * b}.` });
  const melange = l => shuffle(l);
  const exos = {
    p1() {
      const l = melange([3, 4, 6]), [a, b, c] = melange([5, 6, 7, 8, 9]), d = rand(6, 9), e = rand(6, 9), f = rand(5, 9);
      return [
        produit(a, l[0]), produit(b, l[1]),
        { consigne: 'Le double du double.', html: `${d} × 2 = ${2 * d}, donc ${d} × 4 = {0}`, gauche: true, rep: [4 * d], indice: `Prends le double de ${2 * d}.`, pourquoi: `${2 * d} + ${2 * d} = ${4 * d}.` },
        produit(c, l[2], true),
        { consigne: 'Aide-toi de la table de 3.', html: `${e} × 3 = ${3 * e}, donc ${e} × 6 = {0}`, gauche: true, rep: [6 * e], indice: `Prends le double de ${3 * e}.`, pourquoi: `${3 * e} + ${3 * e} = ${6 * e}.` },
        { consigne: 'Le jardin de la ruche.', html: `Il y a ${f} fleurs. Trois abeilles se posent sur chaque fleur. En tout, il y a {0} abeilles.`, gauche: true, rep: [3 * f], indice: `C’est ${f} fois 3.`, pourquoi: `${f} × 3 = ${3 * f}.` }
      ];
    },
    p2() {
      const nv = melange([[7, 7], [7, 8], [7, 9], [8, 8], [8, 9], [9, 9]]), a = rand(3, 6), b = rand(3, 6), c = rand(4, 8), d = pick([[8, 6], [6, 9], [6, 7]]);
      return [
        produit(a, 7), produit(b, 8),
        { consigne: 'Utilise l’astuce du 9.', html: `9 × ${c} = ${10 * c} − ${c} = {0}`, gauche: true, rep: [9 * c], indice: `Enlève ${c} à ${10 * c}.`, pourquoi: `${10 * c} − ${c} = ${9 * c}.` },
        produit(...nv[0]), produit(nv[1][0], nv[1][1], true), produit(...(d[1] === 6 ? [8, 6] : d))
      ];
    },
    p3() {
      const a = rand(3, 6), b = pick([3, 4]), c = rand(4, 8), d = pick([6, 7]), e = rand(3, 7), f = pick([8, 9]), g = rand(2, 4), k = rand(3, 7), m = pick([4, 5, 6]);
      return [
        trou(a, b), trou(c, d, true),
        { consigne: 'Compte de 25 en 25.', html: `Lili range 25 gouttes de miel dans chaque boîte. Dans ${g} boîtes, il y a {0} gouttes.`, gauche: true, rep: [25 * g], indice: 'Récite : 25, 50, 75, 100.', pourquoi: `${g} × 25 = ${25 * g}.` },
        trou(e, f),
        { consigne: 'Les pots de miel.', html: `Malo doit ranger ${k * m} pots. Il en met ${m} sur chaque étagère. Il faut {0} étagères.`, gauche: true, rep: [k], indice: `Récite la table de ${m} jusqu’à ${k * m}.`, pourquoi: `${k} × ${m} = ${k * m}.` },
        { consigne: 'Trouve le nombre caché.', html: g === 4 ? '{0} × 25 = 100' : `{0} × 25 = ${25 * g}`, rep: [g], indice: 'Compte de 25 en 25.', pourquoi: `${g} × 25 = ${25 * g}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch18', { carnet, exos });
})(window.MJ);
