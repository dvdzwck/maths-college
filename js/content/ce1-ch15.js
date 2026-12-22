/* CE1 · chapitre 15 « Fractions : prendre plusieurs parts » : carnet de cours et applications directes.
   Reprend le cours « [cours]Fractions - prendre plusieurs parts.tex » (Drive, dossier CE1). Numérateur en orange, dénominateur en bleu. */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, disque, bande, grille, frac, nomFr, parts, premiers, auHasard } = J, L = J.lireHtml;
  const TOUS = [3, 4, 5, 6, 8, 10], maj = t => t[0].toUpperCase() + t.slice(1);
  const lu = t => `<span data-dire="">${t}</span>`; // écrit, mais pas lu
  const somme = (n, d) => Array(n).fill(frac(1, d)).join(' + ');

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Numérateur et dénominateur', court: 'Haut et bas', blocs: [
      { t: 'ex', titre: 'La tarte du banquet', html: `${L}<p>Le cuisinier coupe une tarte en 8 parts égales. Les chevaliers mangent 3 parts.</p><p>${disque(8, premiers(3))}</p><p>Une part, c’est un huitième. Trois parts, c’est <strong>trois huitièmes</strong>. ${lu(frac(3, 8))}</p>` },
      { t: 'ret', titre: 'Le haut et le bas', html: `${L}<div class="nl-lecture"><span class="nl-fr" data-dire=""><b class="jg-d">3</b><b class="jg-u">8</b></span><div><p>En haut, le ${D('numérateur')} : le nombre de parts que je prends.</p><p>En bas, le ${U('dénominateur')} : le nombre total de parts égales.</p></div></div>` },
      { t: 'ret', titre: 'Lire une fraction', html: `${L}<div class="nl-noms">${[[2, 3], [3, 4], [4, 5], [7, 10]].map(([n, d]) => `<div>${lu(frac(n, d))} <strong>${nomFr(n, d)}.</strong> ${bande(d, premiers(n), null, 200)}</div>`).join('')}</div>` },
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>${bande(3, [0, 1], [0, .16, .38, 1], 300)}</p><p>Il y a 3 parts, mais elles ne sont pas <strong>égales</strong>. Ce n’est pas deux tiers.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Une fraction, c’est plusieurs fois la même part', court: 'Plusieurs fois', blocs: [
      { t: 'ex', titre: 'La bannière de Zoé', html: `${L}<p>Zoé coud une bannière en 8 parts égales. Elle colorie une part, puis une autre, puis encore une autre.</p><p>${bande(8, [0, 1, 2], null, 400)}</p><p>${lu(`${somme(3, 8)} = ${frac(3, 8)}`)}</p><p>Trois huitièmes, c’est <strong>3 fois un huitième</strong>.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Le ${D('numérateur')} dit <strong>combien de fois</strong> je prends la part.</p><p>${lu(`${frac(2, 3)} = ${somme(2, 3)}`)}</p><p>${lu(`${frac(4, 5)} = ${somme(4, 5)}`)}</p>` }] },
    { id: 'p3', num: 'III', titre: 'Quand la fraction vaut 1', court: 'La fraction 1', blocs: [
      { t: 'ex', titre: 'Toute la galette', html: `${L}<p>Une galette est coupée en 5 parts égales. Malo et ses amis mangent les 5 parts.</p><div class="cf-suite">${[1, 2, 3, 4, 5].map(n => `<div>${disque(5, premiers(n))}<br>${lu(`${frac(n, 5)}${n === 5 ? ' = 1' : ''}`)}</div>`).join('')}</div><p>Il ne reste rien. Cinq cinquièmes, c’est <strong>le tout</strong>.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Quand le numérateur est <strong>égal</strong> au dénominateur, j’ai pris toutes les parts. La fraction vaut <strong>1</strong>.</p><p>${lu(`${frac(2, 2)} = ${frac(4, 4)} = ${frac(8, 8)} = 1`)}</p><p>Quand le numérateur est plus petit que le dénominateur, la fraction est plus petite que 1.</p>` }] }
  ];

  const tire = (sauf = []) => { const d = pick(TOUS.filter(x => !sauf.includes(x))); return [rand(2, Math.min(d - 1, 7)), d]; };
  const dessin = (n, d) => (d === 6 && rand(0, 1) ? grille(2, 3, auHasard(n, d), 44) : d === 8 && rand(0, 1) ? grille(2, 4, auHasard(n, d), 44) : pick([disque(d, premiers(n)), bande(d, premiers(n), null, 260)]));
  J.dessinFr = dessin;
  const ecrit = ([n, d]) => ({ consigne: 'Quelle fraction est coloriée ?', fig: dessin(n, d), html: J.trouFr(), rep: [n, d], indice: 'En haut, les parts coloriées. En bas, toutes les parts.', pourquoi: `${n} parts sur ${d}, c’est ${nomFr(n, d)}.` });
  const exos = {
    p1() {
      const a = tire(), b = tire([a[1]]), c = tire([a[1], b[1]]), e = tire(), f = tire([e[1]]), g = tire([f[1], e[1]]);
      const trois = ([n, d]) => shuffle([[n, d, 1], [d > n + 1 ? n + 1 : n - 1 || 1, d], [n, TOUS.find(x => x !== d && x > n) || 10]]);
      const l = trois(c), m = trois(e), num = pick([true, false]);
      return [
        ecrit(a), ecrit(b),
        { consigne: 'Comment lit-on cette fraction ?', html: lu(frac(c[0], c[1])), choix: l.map(([n, d]) => nomFr(n, d)), bon: l.findIndex(x => x[2]), indice: 'Lis le nombre du haut, puis le nom des parts.', pourquoi: `On lit ${nomFr(...c)}.` },
        { consigne: 'Trouve la bonne écriture.', html: nomFr(...e), choix: m.map(([n, d]) => frac(n, d)), bon: m.findIndex(x => x[2]), indice: 'Le nom des parts donne le nombre du bas.', pourquoi: `${maj(parts(e[1], 1))} : le nombre du bas est ${e[1]}.` },
        { consigne: num ? 'Quel est le numérateur ?' : 'Quel est le dénominateur ?', html: `${lu(frac(...f))}<br>{0}`, rep: [num ? f[0] : f[1]], indice: 'Le numérateur est en haut, le dénominateur est en bas.', pourquoi: num ? 'Le numérateur est en haut : c’est le nombre de parts que l’on prend.' : 'Le dénominateur est en bas : c’est le nombre total de parts égales.' },
        { consigne: 'La brioche du château.', html: `<span>Une brioche est coupée en ${g[1]} parts égales. Malo mange ${g[0]} parts. Quelle fraction de la brioche a-t-il mangée ?</span><br>${J.trouFr()}`, gauche: true, rep: g, indice: 'En haut, les parts de Malo. En bas, toutes les parts.', pourquoi: `${g[0]} parts sur ${g[1]}, c’est ${nomFr(...g)}.` }
      ];
    },
    p2() {
      const petit = (sauf = []) => { const d = pick(TOUS.filter(x => !sauf.includes(x))); return [rand(2, Math.min(d - 1, 5)), d]; };
      const a = petit(), b = petit([a[1]]), c = petit([a[1], b[1]]), e = petit([c[1]]), f = petit([e[1]]), g = petit([f[1]]);
      const fois = ([n, d]) => ({ consigne: 'Combien de fois prend-on la part ?', fig: bande(d, premiers(n), null, 280), html: `${lu(`${frac(n, d)} =`)} {0} fois ${lu(frac(1, d))}`, rep: [n], indice: 'Regarde le numérateur.', pourquoi: `${maj(nomFr(n, d))}, c’est ${n} fois ${nomFr(1, d)}.` });
      const add = ([n, d]) => ({ consigne: 'Écris le résultat.', html: `<span class="cf-somme">${lu(`${somme(n, d)} =`)} ${J.trouFr()}</span>`, rep: [n, d], indice: 'Compte combien de fois on prend la part. Le nombre du bas ne change pas.', pourquoi: `${n} fois ${nomFr(1, d)}, c’est ${nomFr(n, d)}.` });
      const l = shuffle([[somme(e[0], e[1]), 1], [somme(e[0] === 2 ? 3 : e[0] - 1, e[1]), 0]]);
      return [fois(a), add(b), fois(c), { consigne: `Touche l’addition qui fait ${nomFr(...e)}.`, html: '', choix: l.map(x => x[0]), bon: l.findIndex(x => x[1]), indice: 'Compte les parts.', pourquoi: `Il faut ${e[0]} fois ${nomFr(1, e[1])}.` }, add(f),
        { consigne: 'Écris la fraction.', html: `${g[0]} fois ${nomFr(1, g[1])}, c’est ${J.trouFr()}`, gauche: true, rep: g, indice: 'Le nombre de fois va en haut.', pourquoi: `${g[0]} fois ${nomFr(1, g[1])}, c’est ${nomFr(...g)}.` }];
    },
    p3() {
      const D1 = [2, ...TOUS], comp = (n, d) => ({ consigne: 'Compare la fraction avec 1.', html: lu(`${frac(n, d)} … 1`), choix: ['est plus petite que 1', 'est égale à 1'], bon: n === d ? 1 : 0, indice: 'Est-ce qu’on a pris toutes les parts ?', pourquoi: n === d ? `On a pris les ${d} parts : la fraction est égale à 1.` : `Il manque ${d - n} part${J.s(d - n)} : la fraction est plus petite que 1.` });
      const [a, b, c, e] = shuffle(D1), v = pick([true, false]), f = pick(TOUS), k = rand(1, f - 1), h = pick([5, 6, 8]), z = rand(1, 2), m = rand(1, 2);
      return [
        comp(v ? a : rand(1, a - 1), a), comp(v ? rand(1, b - 1) : b, b),
        { consigne: 'Complète.', html: `1 tarte entière, c’est {0} ${parts(c)}.`, gauche: true, rep: [c], indice: `Pour avoir des ${parts(c)}, on coupe en combien de parts ?`, pourquoi: `Il faut ${c} parts pour faire le tout.` },
        { consigne: 'Combien de parts manque-t-il pour faire 1 ?', fig: disque(f, premiers(k)), html: `Il manque {0} part${J.s(f - k)}.`, gauche: true, rep: [f - k], indice: 'Compte les parts blanches.', pourquoi: `${k} + ${f - k} = ${f}.` },
        { consigne: 'Complète pour que la fraction soit égale à 1.', html: `<span data-dire=""><span class="nl-fr nl-fr-trou"><b>{0}</b><b>${e}</b></span> = 1</span>`, rep: [e], indice: 'Il faut prendre toutes les parts.', pourquoi: `${maj(nomFr(e, e))}, c’est égal à 1.` },
        { consigne: 'Au goûter du château.', html: `Une galette est coupée en ${h} parts égales. Zoé mange ${z} part${J.s(z)} et Malo mange ${m} part${J.s(m)}. Il reste {0} parts.`, gauche: true, rep: [h - z - m], indice: 'Compte d’abord les parts mangées.', pourquoi: `${z} + ${m} = ${z + m}, puis ${h} − ${z + m} = ${h - z - m}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch15', { carnet, exos });
})(window.MJ);
