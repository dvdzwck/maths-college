/* CE1 · chapitre 10 « Fractions : partager en parts égales » : carnet de cours et applications directes.
   Reprend le cours « [cours]Fractions - partager en parts egales.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { disque, bande, grille, fr, NOMS } = J, L = J.lireHtml;
  const MOTS = { 2: 'la moitié', 3: 'un tiers', 4: 'un quart' }, egal = c => c[0].toUpperCase() + c.slice(1);
  /* Une part mal coupée : les bornes ne partagent pas le tout également */
  J.INEGAL = { 2: [0, .3, 1], 3: [0, .18, .6, 1], 4: [0, .4, .6, .8, 1], 5: [0, .34, .5, .66, .82, 1], 6: [0, .3, .44, .58, .72, .86, 1] };
  const duo = (a, b) => `<div class="nl-duo-fig">${a.map((x, i) => `<div>${x}<p>${b[i]}</p></div>`).join('')}</div>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Moitié, tiers, quart', court: 'Moitié, tiers, quart', blocs: [
      { t: 'ex', titre: 'Le partage de la tarte', html: `${L}<p>Zoé et Malo partagent une tarte. Quel partage est juste ?</p>${duo([disque(2, [], [0, .3, 1]), disque(2, [])], ['Les parts ne sont pas égales.', 'Les 2 parts sont égales.'])}<p>Pour partager de façon juste, il faut des <strong>parts égales</strong>.</p>` },
      { t: 'ret', titre: 'Les mots du partage', html: `${L}${duo([disque(2), disque(3), disque(4)], ['2 parts égales : une part, c’est <strong>la moitié</strong>, ou <strong>un demi</strong>.', '3 parts égales : une part, c’est <strong>un tiers</strong>.', '4 parts égales : une part, c’est <strong>un quart</strong>.'])}<p>Le gâteau entier, c’est <strong>le tout</strong>.</p>` },
      { t: 'ex', titre: 'Une même part, plusieurs dessins', html: `${L}${duo([grille(2, 4, [0, 1, 4, 5]), grille(2, 4, [0, 1, 2, 3]), grille(2, 4, [0, 2, 5, 7])], ['', '', ''])}<p>Les dessins sont différents, mais chaque fois, on a colorié <strong>la moitié</strong>.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Écrire et lire une fraction', court: 'Écrire une fraction', blocs: [
      { t: 'ex', titre: 'Le ruban de Zoé', html: `${L}<p>Zoé plie un ruban en 6 parts égales. Elle colorie 1 part.</p><p>${bande(6, [0], null, 300)}</p><p>Elle a colorié <strong>un sixième</strong> du ruban.<span data-dire=""> On écrit ${fr(6)}.</span></p>` },
      { t: 'ret', titre: 'Lire une fraction', html: `${L}<div class="nl-lecture"><span data-dire="">${fr(6)}</span><div><p>En haut : je prends <strong>1 part</strong>.</p><p>En bas : le tout est partagé en <strong>6 parts égales</strong>.</p></div></div>` },
      { t: 'ret', titre: 'Les noms des fractions', html: `${L}<div class="nl-noms">${[2, 3, 4, 5, 6, 8, 10].map(d => `<div><span data-dire="">${fr(d)}</span> <strong>${NOMS[d]}.</strong> ${bande(d, [0], null, 200)}</div>`).join('')}</div>` },
      { t: 'meth', titre: 'Reconnaître une fraction', html: `${L}<p>Je vérifie que toutes les parts sont <strong>égales</strong>.</p><p>Je compte <strong>toutes</strong> les parts, même celle qui est coloriée.</p><p>J’écris ce nombre sous le trait.</p>` }] }
  ];

  const fig = (d, r = [0]) => pick([disque(d, r), bande(d, r)]);
  const exos = {
    p1() {
      const a = pick([2, 3, 4]), b = pick([2, 3, 4]), c = pick([2, 3, 4]), sain = pick([true, false]), n = pick([3, 4]);
      const mots = [2, 3, 4], bonnes = shuffle([[bande(b, []), 1], [bande(b, [], J.INEGAL[b]), 0], [bande(b, [], J.INEGAL[b].map(x => 1 - x).reverse()), 0]]);
      const part = d => ({ consigne: 'Quelle part est coloriée ?', fig: fig(d, [rand(0, d - 1)]), html: '', choix: mots.map(m => NOMS[m]), bon: mots.indexOf(d), indice: 'Compte toutes les parts égales.', pourquoi: `Il y a ${d} parts égales. Une part, c’est ${NOMS[d]}.` });
      const [l, k, t] = pick([[2, 4, 2], [2, 4, 4], [2, 3, 3], [2, 3, 2]]), q = l * k / t;
      return [
        { consigne: 'Est-ce que les parts sont égales ?', fig: sain ? disque(n, []) : disque(n, [], J.INEGAL[n]), html: '', choix: ['oui', 'non'], bon: sain ? 0 : 1, indice: 'Compare la taille des parts.', pourquoi: sain ? 'Oui, toutes les parts ont la même taille.' : 'Non, il y a une part plus grande que les autres.' },
        part(a),
        { consigne: 'Touche le ruban partagé en parts égales.', html: '', choix: bonnes.map(x => x[0]), bon: bonnes.findIndex(x => x[1]), indice: 'Toutes les parts doivent avoir la même taille.', pourquoi: 'Toutes les parts ont la même taille.' },
        { consigne: 'Complète la phrase.', fig: disque(c, []), html: 'Le tout est partagé en {0} parts égales.', gauche: true, rep: [c], indice: 'Compte toutes les parts.', pourquoi: `Il y a ${c} parts égales. Une part, c’est ${NOMS[c]}.` },
        part(a === 4 ? 3 : a + 1),
        { consigne: 'Combien de carreaux faut-il colorier ?', fig: grille(l, k, []), html: `Pour colorier ${MOTS[t]}, il faut {0} carreaux.`, gauche: true, rep: [q], indice: `Partage les carreaux en ${t} parts égales.`, pourquoi: `Il y a ${l * k} carreaux. ${egal(MOTS[t])}, c’est ${q} carreaux.` }
      ];
    },
    p2() {
      const [a, b, c, d, e] = shuffle([2, 3, 4, 5, 6, 8, 10]), TOUS = [2, 3, 4, 5, 6, 8, 10];
      const ecrit = (n, dessin) => ({ consigne: 'Quelle fraction est coloriée ?', fig: dessin, html: J.trouFr(), rep: [1, n], indice: 'En haut, la part coloriée. En bas, toutes les parts.', pourquoi: `1 part sur ${n} parts égales, c’est ${NOMS[n]}.` });
      const trois = n => shuffle([n, ...shuffle(TOUS.filter(x => x !== n)).slice(0, 2)]), o1 = trois(c), o2 = trois(d), n = pick([3, 4]);
      const pieges = shuffle([[bande(n), 1], [bande(n, [0], J.INEGAL[n]), 0], [bande(n + 1), 0]]);
      return [
        ecrit(a, disque(a, [rand(0, a - 1)])), ecrit(b, bande(b, [rand(0, b - 1)], null, 260)),
        { consigne: 'Comment lit-on cette fraction ?', html: `<span data-dire="">${fr(c)}</span>`, choix: o1.map(x => NOMS[x]), bon: o1.indexOf(c), indice: 'Lis le nombre du bas.', pourquoi: `On lit ${NOMS[c]}.` },
        { consigne: 'Trouve la bonne écriture.', html: `${NOMS[d]}`, choix: o2.map(fr), bon: o2.indexOf(d), indice: 'Le nom te dit combien il y a de parts.', pourquoi: `${egal(NOMS[d])} : le tout est partagé en ${d} parts égales.` },
        { consigne: `Où a-t-on colorié ${NOMS[n]} ?`, html: '', choix: pieges.map(x => x[0]), bon: pieges.findIndex(x => x[1]), indice: 'Vérifie que les parts sont égales, puis compte-les toutes.', pourquoi: `Il faut ${n} parts égales.` },
        { consigne: 'À la boulangerie du marché.', html: `<span>Une brioche est coupée en ${e} parts égales. Zoé mange une part. Elle mange quelle fraction de la brioche ?</span><br>${J.trouFr()}`, gauche: true, rep: [1, e], indice: 'En haut, la part de Zoé. En bas, toutes les parts.', pourquoi: `1 part sur ${e} parts égales, c’est ${NOMS[e]}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch10', { carnet, exos });
})(window.MJ);
