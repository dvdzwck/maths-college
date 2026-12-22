/* CE1 · chapitre 2 « Les tables d'addition » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les tables d'addition.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, boite10 } = J, L = J.lireHtml;
  const F = '<span class="jg-fleche" data-dire="">→</span>';

  /* Bonds sur une ligne de nombres : [[de, à, étiquette], …] */
  J.bonds = (a, b, sauts, { caches = [] } = {}) => {
    const P = 44, x = n => (n - a) * P + 24;
    return `<svg viewBox="0 0 ${(b - a) * P + 48} 92" width="${(b - a) * P + 48}" aria-hidden="true"><path d="M6 60 H${(b - a) * P + 42}" stroke="#3b2a1a" stroke-width="3"/>${
      Array.from({ length: b - a + 1 }, (_, i) => `<path d="M${x(a + i)} 54 v12" stroke="#3b2a1a" stroke-width="3"/>${caches.includes(a + i) ? '' : `<text x="${x(a + i)}" y="86" text-anchor="middle" font-family="Andika" font-size="17" font-weight="700" fill="${a + i === 10 ? '#cf4a10' : '#33261a'}">${a + i}</text>`}`).join('')}${
      sauts.map(([p, q, t]) => `<path d="M${x(p)} 52 Q${(x(p) + x(q)) / 2} ${8} ${x(q)} 52" stroke="#1969be" stroke-width="4" fill="none"/><text x="${(x(p) + x(q)) / 2}" y="18" text-anchor="middle" font-family="Andika" font-size="18" font-weight="700" fill="#1969be" stroke="#fff" stroke-width="5" paint-order="stroke">${t}</text>`).join('')}</svg>`;
  };
  J.trio = (tout, a, b) => J.barre(tout, a, b);

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Les sommes à connaître par cœur', court: 'Par cœur', blocs: [
      { t: 'ret', titre: 'Les amis de 10', html: `${L}<p>${boite10(7, 3)}</p><p>${D(7)} + ${U(3)} = 10 : 7 et 3 sont des amis de 10.</p><div class="jg-sommes"><span>10 + 0</span><span>9 + 1</span><span>8 + 2</span><span>7 + 3</span><span>6 + 4</span><span>5 + 5</span></div>` },
      { t: 'ret', titre: 'Les doubles', html: `${L}<div class="jg-sommes">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<span>${n} + ${n} = ${2 * n}</span>`).join('')}</div>` },
      { t: 'ex', titre: 'Un presque-double', html: `${L}<p>Pour calculer 6 + 7, je pense au double de 6.</p><p>6 + 6 = 12, donc 6 + 7 = <strong>13</strong>.</p>` },
      { t: 'meth', titre: 'Passer par 10', html: `${L}<p>${boite10(8, 2)} ${boite10(0, 3)}</p><p>Pour calculer ${D(8)} + ${U(5)}, je remplis d’abord la boîte de 10.</p><p>${D(8)} + ${U(2)} = 10, puis 10 + ${U(3)} = <strong>13</strong>.</p>` },
      { t: 'prop', titre: 'Changer l’ordre', html: `${L}<p>Dans une addition, je peux changer l’ordre des nombres : 3 + 8 = 8 + 3 = <strong>11</strong>.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Trouver le nombre manquant', court: 'Le nombre manquant', blocs: [
      { t: 'ex', titre: 'La grenouille', html: `${L}<p>La grenouille est sur la pierre 4. Elle veut aller sur la pierre 12. De combien doit-elle avancer ?</p><p class="jg-defile">${J.bonds(2, 13, [[4, 10, '+ 6'], [10, 12, '+ 2']])}</p><p>De 4 à 10, il y a 6. De 10 à 12, il y a 2. 6 + 2 = 8, donc 4 + <strong>8</strong> = 12.</p>` },
      { t: 'meth', titre: '', html: `${L}<p>Pour trouver le nombre manquant dans 4 + … = 12, je me demande :</p><p><strong>Combien faut-il ajouter à 4 pour aller jusqu’à 12 ?</strong></p>` },
      { t: 'ret', titre: 'Les familles de trois nombres', html: `${L}${J.trio(12, 4, 8)}<div class="jg-sommes"><span>4 + 8 = 12</span><span>8 + 4 = 12</span><span>12 − 4 = 8</span><span>12 − 8 = 4</span></div><p>L’addition m’aide à calculer une soustraction.</p>` }] }
  ];

  const exos = {
    p1() {
      const a = rand(2, 8), d = rand(3, 8), k = rand(6, 9), b = rand(11 - k + 1, 9), x = rand(2, 4), y = rand(7, 9);
      return [
        { consigne: 'Remplis la boîte de 10.', fig: boite10(a), html: `${a} + {0} = 10`, rep: [10 - a], indice: 'Compte les cases vides.', pourquoi: `${a} et ${10 - a} sont des amis de 10.` },
        { consigne: 'Le double t’aide !', html: `${d} + ${d} = {0}<br>donc ${d} + ${d + 1} = {1}`, rep: [2 * d, 2 * d + 1], indice: `${d + 1}, c’est ${d} et encore 1.`, pourquoi: `Le double de ${d} est ${2 * d}. Avec 1 de plus : ${2 * d + 1}.` },
        { consigne: 'Passe par 10.', fig: boite10(k, 10 - k) + '&nbsp;' + boite10(0, b - 10 + k), html: `${k} + ${b} = {0}`, rep: [k + b], indice: `Remplis d’abord la boîte : ${k} + ${10 - k} = 10.`, pourquoi: `${k} + ${10 - k} = 10, puis 10 + ${b - 10 + k} = ${k + b}.` },
        { consigne: 'Passe par 10, étape par étape.', html: `9 + ${x + 2} = 9 + 1 + {0}<br>= 10 + {1} = {2}`, rep: [x + 1, x + 1, x + 11], indice: `${x + 2}, c’est 1 et ${x + 1}.`, pourquoi: `J’enlève 1 à ${x + 2} pour faire 10 : 10 + ${x + 1} = ${x + 11}.` },
        { consigne: 'Change l’ordre si ça t’aide.', html: `${x} + ${y} = {0}`, rep: [x + y], indice: `Pars du plus grand : ${y} + ${x}.`, pourquoi: `${x} + ${y} = ${y} + ${x} = ${x + y}.` },
        { consigne: 'Touche les deux amis de 10.', html: 'Quelle somme fait 10 ?', ...choixAmis() }
      ];
    },
    p2() {
      const a = rand(3, 8), t = rand(11, Math.min(a + 9, 16)), b = rand(3, 9), s = rand(b + 2, b + 9), p = rand(4, 9), q = rand(3, 9), m = p === q ? q + 1 : q, z = rand(2, 9), w = rand(4, 9);
      return [
        { consigne: 'De combien avance la grenouille ?', fig: J.bonds(a, t, [[a, t, '?']]), html: `${a} + {0} = ${t}`, rep: [t - a], indice: `Compte les bonds de ${a} jusqu’à ${t}.`, pourquoi: `De ${a} à ${t}, il y a ${t - a}.` },
        { consigne: 'Trouve le nombre caché.', html: `{0} + ${b} = ${s}`, rep: [s - b], indice: `Combien faut-il ajouter à ${b} pour aller jusqu’à ${s} ?`, pourquoi: `${s - b} + ${b} = ${s}.` },
        { consigne: 'Complète la famille.', fig: J.trio(p + m, p, '?'), html: `${p} + {0} = ${p + m}`, rep: [m], indice: 'Les deux parties du bas font le nombre du haut.', pourquoi: `${p} + ${m} = ${p + m}.` },
        { consigne: 'L’addition t’aide à soustraire.', html: `${p} + ${m} = ${p + m}<br>donc ${p + m} − ${p} = {0}`, rep: [m], indice: `Les trois nombres ${p}, ${m} et ${p + m} vont ensemble.`, pourquoi: `Dans la famille ${p}, ${m} et ${p + m} : ${p + m} − ${p} = ${m}.` },
        { consigne: 'Attention, le résultat est écrit en premier.', html: `${z + w} = ${z} + {0}`, rep: [w], indice: `${z} plus combien font ${z + w} ?`, pourquoi: `${z} + ${w} = ${z + w}.` },
        (() => { const n = rand(12, 17), r = rand(n - 9, 9); return { consigne: 'Calcule.', html: `${n} − ${r} = {0}`, rep: [n - r], indice: `Cherche ${r} + … = ${n}.`, pourquoi: `${r} + ${n - r} = ${n}, donc ${n} − ${r} = ${n - r}.` }; })()
      ];
    }
  };
  function choixAmis() {
    const a = pick([1, 2, 3, 4, 6, 7, 8, 9]), f1 = pick([[7, 4], [6, 5], [8, 3]]), f2 = pick([[5, 4], [6, 3], [7, 2]]);
    const l = shuffle([[a, 10 - a], f1, f2]);
    return { choix: l.map(([x, y]) => `${x} + ${y}`), bon: l.findIndex(([x, y]) => x + y === 10), indice: 'Pense à la boîte de 10 cases.', pourquoi: `${a} + ${10 - a} = 10.` };
  }
  J.CONTENU('ce1/ch02', { carnet, exos });
})(window.MJ);
