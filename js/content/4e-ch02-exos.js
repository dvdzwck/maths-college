/* Exercices (type A) du chapitre 2 de 4e « Arithmétique et nombres premiers » : un par grande partie de la leçon de David,
   avec ses situations et ses exercices, sur des nombres simples. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, verifier?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 1035 = 1 035 ; listes et produits dans n'importe quel ordre, avec ou sans puissances ;
   3/5 = 3 ÷ 5 ; oui/non ou vrai/faux ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, gcd } = MJ.U;
  const { estPremier, diviseurs, facteurs, fmt, frac, ecrDecomp, ent, unNombre, liste, produit, fracIrr, ouiNon, ppcm } = MJ.Arith;
  const { critere, pourquoiPremier, somme, chiffres, dev } = MJ.Enq;
  const { deux, rangee, tablette, nougat, lireDecomp } = MJ.Bonb;
  const { mot, vraiFaux } = MJ.Dec;
  const C = MJ.CONTENT['4e/ch02'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const AIDE_LISTE = 'Tape les nombres séparés par des points-virgules (1 ; 2 ; 3), dans l’ordre que tu veux.';
  const AIDE_PRODUIT = 'Tape un produit, par exemple 2 × 2 × 3, 2² × 3 ou 2^2*3 (dans l’ordre que tu veux).';
  const paires = n => diviseurs(n).filter(k => k * k <= n).map(k => `${k} × ${n / k}`).join(' ; ');
  const touches = [{ texte: '×', ajoute: ' × ' }, { texte: '²', ajoute: '²' }, { texte: '³', ajoute: '³' }];

  /* ================= Partie I : multiples et diviseurs ================= */
  const P1 = [
    () => { // ranger en rangées complètes (situation de la leçon)
      const n = pick([24, 30, 36, 40]), k = pick([4, 5, 6, 7, 8]), r = n % k;
      return { consigne: 'Des rangées complètes.', html: `On range ${n} bonbons en rangées de même longueur. Peut-on faire ${k} rangées sans qu’il en reste ? {0}`, trous: [ouiNon(!r, r ? `Calcule le reste de ${n} ÷ ${k}.` : `${n} est dans la table de ${k}.`)], etiquettes: ['oui', 'non'],
        pourquoi: r ? `${n} = ${k} × ${Math.floor(n / k)} + ${r} : il reste ${r} bonbon${r > 1 ? 's' : ''}.` : `${n} = ${k} × ${n / k}.`, taille: 5 };
    },
    () => { // vocabulaire
      const [x, y] = pick([[4, 6], [7, 8], [6, 9], [9, 8], [12, 5], [15, 4]]), n = x * y;
      return { consigne: 'Multiple ou diviseur ?', html: `${n} = ${x} × ${y}, donc ${x} est un {0} de ${n}, et ${n} est un {1} de ${x}.`,
        trous: [mot(['diviseur'], { multiple: 'Le plus petit nombre est le diviseur.' }), mot(['multiple'], { diviseur: 'Le plus grand nombre est le multiple.' })], etiquettes: ['multiple', 'diviseur'],
        pourquoi: `On dit aussi que ${n} est divisible par ${x}.`, taille: 9 };
    },
    () => { // produits égaux à n
      const n = pick([24, 30, 36, 40, 42, 45, 60]), ks = shuffle(diviseurs(n).filter(k => k > 1 && k * k <= n)).slice(0, 2).sort((a, b) => a - b);
      return { consigne: 'Les produits qui donnent le même nombre.', html: `${n} = ${ks.map((k, i) => `${k} × {${i}}`).join(' = ')}`, trous: ks.map(k => ent(n / k)), pourquoi: `Tous les produits égaux à ${n} : ${paires(n)}.`, taille: 4 };
    },
    () => { // tous les diviseurs
      const n = pick([18, 20, 24, 28, 30, 36, 42, 45]);
      return { consigne: 'La liste complète.', html: `Tous les diviseurs de ${n} : {0}`, trous: [liste(diviseurs(n), { aide: 'Cherche-les par paires : 1 × …, 2 × …, 3 × …', trop: t => `${t.join(' ; ')} : pas un diviseur de ${n}.` })], aide: AIDE_LISTE,
        pourquoi: `Par paires : ${paires(n)}. Donc ${diviseurs(n).join(' ; ')}.`, taille: 22 };
    },
    () => { // critères à compléter
      const [txt, trou, etq, why] = pick([
        ['Un nombre est divisible par 9 si la {0} de ses chiffres est divisible par 9.', mot(['somme']), ['somme', 'différence', 'moitié'], '1 845 : 1 + 8 + 4 + 5 = 18, divisible par 9.'],
        ['Un nombre est divisible par 3 si la somme de ses chiffres est divisible par {0}.', ent(3), ['3', '9', '10'], '4 071 : 4 + 0 + 7 + 1 = 12, divisible par 3.'],
        ['Un nombre est divisible par 10 si son chiffre des {0} est 0.', mot(['unités', 'unité']), ['unités', 'dizaines', 'centaines'], '7 110 est divisible par 10.']]);
      return { consigne: 'Complète le critère.', html: txt, trous: [trou], etiquettes: etq, pourquoi: why, taille: 10 };
    },
    () => { // tableau de critères (exercice 1)
      const n = pick([264, 1035, 7110, 2730, 1845, 450, 126, 315]), ok = [2, 3, 5, 9, 10].filter(d => n % d === 0);
      return { consigne: 'Tous les critères.', html: `Parmi 2 ; 3 ; 5 ; 9 ; 10, le nombre ${fmt(n)} est divisible par : {0}`, trous: [liste(ok, { trop: t => critere(n, t.find(x => n % x) || 2) })], aide: AIDE_LISTE,
        pourquoi: `Chiffre des unités : ${n % 10}. Somme des chiffres : ${somme(n)}. Donc divisible par ${ok.join(' ; ')}.`, taille: 14 };
    },
    () => { // somme des chiffres
      const n = pick([4071, 1845, 2730, 5112, 4001, 702, 1236]), s = somme(n);
      return { consigne: 'Le partage sans calculatrice.', html: `La somme des chiffres de ${fmt(n)} est {0}.<br>Divisible par 3 ? {1} &nbsp; Divisible par 9 ? {2}`, trous: [ent(s), ouiNon(s % 3 === 0), ouiNon(s % 9 === 0, 'C’est la somme qui doit être divisible par 9.')],
        aide: 'Tape la somme, puis oui ou non.', pourquoi: `${chiffres(n).join(' + ')} = ${s}. ${s % 9 === 0 ? 'Divisible par 9, donc aussi par 3.' : s % 3 === 0 ? 'Divisible par 3 mais pas par 9.' : 'Ni par 3, ni par 9.'}`, taille: 4 };
    },
    () => { // vrai ou faux (exercice 4)
      const [t, ok, why] = pick([['Si un nombre est divisible par 9, alors il est divisible par 3', true, '9 × k = 3 × (3 × k).'], ['Si un nombre est divisible par 3, alors il est divisible par 9', false, '12 est divisible par 3 mais pas par 9.'],
        ['Si un nombre est divisible par 10, alors il est divisible par 5', true, 'Il se termine par 0.'], ['Si un nombre est divisible par 5, alors il est divisible par 10', false, '15 est divisible par 5 mais pas par 10.']]);
      return { consigne: 'Vrai ou faux ?', html: `« ${t}. » {0}`, trous: [vraiFaux(ok, ok ? '' : 'Cherche un contre-exemple.')], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // le code du coffre (exercice 11)
      const [cent, code] = pick([[2, 225], [3, 315], [1, 135], [4, 405], [6, 675]]);
      return { consigne: 'Le code du coffre à bonbons.', html: `Le code a 3 chiffres et commence par ${cent}. Il est divisible par 5 et par 9, mais pas par 2.<br>Le code est {0}.`, trous: [ent(code)],
        pourquoi: `Divisible par 5 mais pas par 2 : il finit par 5. ${cent} + ${Math.floor(code / 10) % 10} + 5 = ${somme(code)}, divisible par 9.`, taille: 5 };
    }
  ];

  /* ================= Partie II : nombres premiers ================= */
  const P2 = [
    () => ({ consigne: 'Complète la définition.', html: 'Un nombre premier possède exactement {0} diviseurs : 1 et {1}.',
      trous: [ent(2, { 1: 'Il en a deux : 1 et lui-même.' }), mot(['lui-même', 'lui meme', 'lui'])], etiquettes: ['1', '2', '3', 'lui-même', 'zéro'], pourquoi: '13 est premier : ses seuls diviseurs sont 1 et 13.', taille: 9 }),
    () => { // la tablette (situation de la leçon)
      const n = pick([10, 14, 15, 16, 18, 8, 9]), l = diviseurs(n).filter(k => k > 1 && k * k <= n)[0];
      return { consigne: 'Les tablettes de chocolat.', html: `<div class="bb-tabs">${tablette(1, n, 0, { t: 18 })}</div>Avec ces ${n} carrés, on peut aussi faire une tablette de plusieurs rangées : ${n} = {0} × {1}`,
        verifier: vals => { const x = vals.map(s => (/^\d+$/.test(s) ? Number(s) : 0)), ok = x[0] * x[1] === n && x[0] > 1 && x[1] > 1, msg = x.includes(1) ? 'C’est encore la barre d’une seule rangée.' : `${x[0]} × ${x[1]} = ${x[0] * x[1]}.`; return [{ ok, msg }, { ok, msg }]; },
        trous: [ent(l), ent(n / l)], pourquoi: `${paires(n)} : ${n} a plus de deux diviseurs, il n’est pas premier.`, taille: 3 };
    },
    () => { // 1 et 2
      const [t, trou, etq, why] = pick([['1 est-il un nombre premier ? {0}', ouiNon(false, '1 n’a qu’un seul diviseur.'), ['oui', 'non'], '1 n’a qu’un seul diviseur : lui-même.'], ['Le seul nombre premier pair est {0}.', ent(2), null, 'Tous les autres nombres pairs sont divisibles par 2.']]);
      return { consigne: 'Attention !', html: t, trous: [trou], etiquettes: etq || undefined, pourquoi: why, taille: 5 };
    },
    ...[0, 1].map(k => () => { // premier ou pas ? (exercice de la leçon)
      const n = pick(k ? [39, 87, 93, 51, 57, 33] : [53, 29, 37, 41, 59, 1235, 372]);
      return { consigne: 'Premier ou pas ?', html: `${fmt(n)} est-il un nombre premier ? {0}`, trous: [ouiNon(estPremier(n), estPremier(n) ? 'Cherche bien : 2, 3, 5 et 7 ne le divisent pas.' : 'Utilise les critères : regarde le chiffre des unités, puis additionne les chiffres.')], etiquettes: ['oui', 'non'],
        pourquoi: n > 100 ? `${critere(n, facteurs(n)[0])} Il est divisible par ${facteurs(n)[0]}, donc il n’est pas premier.` : estPremier(n) || n % 2 === 0 ? pourquoiPremier(n) : `${critere(n, facteurs(n)[0])} ${pourquoiPremier(n)}`, taille: 5 };
    }),
    () => { // citer les premiers d'un intervalle (exercice 3)
      const [a, z] = pick([[50, 60], [10, 20], [20, 32], [40, 50], [60, 72], [30, 42]]), ps = []; for (let i = a; i <= z; i++) if (estPremier(i)) ps.push(i);
      return { consigne: 'La chasse aux premiers.', html: `Les nombres premiers compris entre ${a} et ${z} sont : {0}`, trous: [liste(ps, { trop: t => (t[0] < a || t[0] > z ? `${t[0]} n’est pas entre ${a} et ${z}.` : pourquoiPremier(t[0])) })], aide: AIDE_LISTE, pourquoi: `Entre ${a} et ${z} : ${ps.join(' ; ')}.`, taille: 14 };
    },
    () => { // jumeaux (exercice 3)
      const [p, q] = pick([[11, 13], [17, 19], [29, 31], [41, 43], [5, 7]]);
      return { consigne: 'Les nombres premiers jumeaux.', html: `Deux nombres premiers sont jumeaux si leur différence vaut 2, comme 3 et 5.<br>${p} a un jumeau plus grand que lui : {0}`, trous: [ent(q, { [p + 1]: 'Leur différence doit être 2.' })], pourquoi: `${q} − ${p} = 2, et ${p} et ${q} sont premiers.`, taille: 4 };
    },
    () => { // Goldbach (exercice 12)
      const n = pick([12, 16, 18, 20, 24, 30]), sols = []; for (let i = 2; i <= n / 2; i++) if (estPremier(i) && estPremier(n - i)) sols.push([i, n - i]);
      return { consigne: 'La conjecture de Goldbach.', html: `Écris ${n} comme la somme de deux nombres premiers : ${n} = {0} + {1}`,
        verifier: vals => { const x = vals.map(s => (/^\d+$/.test(s) ? Number(s) : 0)), s = x[0] + x[1] === n, m = x.find(k => !estPremier(k)); return x.map(k => ({ ok: s && estPremier(k), msg: !s ? `${x[0]} + ${x[1]} = ${x[0] + x[1]}.` : `${m} n’est pas premier.` })); },
        trous: [ent(sols[0][0]), ent(sols[0][1])], pourquoi: `${n} = ${sols.map(s => s.join(' + ')).join(' = ')}.`, taille: 3 };
    },
    () => { // vrai ou faux (exercice 4)
      const [t, ok, why] = pick([['Tous les nombres premiers sont impairs', false, '2 est premier et pair.'], ['La somme de deux nombres premiers est toujours un nombre pair', false, '2 + 3 = 5, qui est impair.'], ['Tous les nombres impairs sont premiers', false, '9 est impair et 9 = 3 × 3.'], ['17 a exactement deux diviseurs', true, 'Ce sont 1 et 17 : 17 est premier.']]);
      return { consigne: 'Vrai ou faux ?', html: `« ${t}. » {0}`, trous: [vraiFaux(ok, ok ? '' : 'Cherche un contre-exemple.')], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    }
  ];

  /* ================= Partie III : décomposer ================= */
  const P3 = [
    ...[[12, 18, 20, 28, 30, 42, 45], [54, 60, 80, 90, 100, 70]].map(L => () => { // décomposer
      const n = pick(L);
      return { consigne: 'Décompose en produit de facteurs premiers.', html: `${n} = {0}`, trous: [produit(n)], aide: AIDE_PRODUIT, touches, pourquoi: `${n} = ${deux(n)}.`, taille: 16 };
    }),
    () => { // casser en deux fois (les briques)
      const [n, a, c] = pick([[60, 6, 10], [60, 4, 15], [84, 4, 21], [36, 4, 9], [90, 9, 10], [40, 4, 10], [100, 10, 10]]), fa = facteurs(a), fc = facteurs(c);
      return { consigne: 'Casse les briques.', html: `${n} = ${a} × ${c}<br>${a} = ${fa[0]} × {0} &nbsp;et&nbsp; ${c} = ${fc[0]} × {1}`, trous: [ent(fa[1]), ent(fc[1])], pourquoi: `Donc ${n} = ${deux(n)}.`, taille: 3 };
    },
    () => { // divisions successives
      const n = pick([36, 40, 60, 84, 90, 100]), f = facteurs(n), q1 = n / f[0], q2 = q1 / f[1];
      return { consigne: 'Divisions successives : on commence par les plus petits nombres premiers.', html: `${n} ÷ ${f[0]} = {0}<br>puis on divise le résultat par ${f[1]} : {1}`, trous: [ent(q1), ent(q2)], pourquoi: `On continue jusqu’à 1 : ${n} = ${deux(n)}.`, taille: 4 };
    },
    () => { // compléter les exposants
      const n = pick([12, 18, 20, 24, 40, 45, 50]), [[p, i], [q, j]] = MJ.Arith.decomp(n);
      return { consigne: 'Écris avec des puissances.', html: `${dev(n)} = ${i > 1 ? `${p}<sup>{0}</sup> × ${q}` : `${p} × ${q}<sup>{0}</sup>`}`, trous: [ent(i > 1 ? i : j)], pourquoi: `${n} = ${deux(n)}. L’exposant compte les facteurs égaux.`, taille: 2 };
    },
    () => { // retrouver le nombre
      const n = pick([60, 42, 70, 36, 50, 84, 90, 100]);
      return { consigne: 'Retrouve le nombre.', html: `${ecrDecomp(n)} = {0}`, trous: [ent(n)], pourquoi: `${deux(n)} = ${n}.`, taille: 5 };
    },
    () => { // décomposition ou pas ?
      const [n, t, ok, why] = pick([[60, '4 × 15', false, '4 et 15 ne sont pas premiers : 60 = 2 × 2 × 3 × 5.'], [36, '2² × 9', false, '9 n’est pas premier : 36 = 2² × 3².'], [42, '2 × 3 × 7', true, '2, 3 et 7 sont premiers et leur produit est 42.'], [50, '2 × 5²', true, '2 et 5 sont premiers et 2 × 25 = 50.'], [30, '1 × 2 × 3 × 5', false, '1 n’est pas premier : 30 = 2 × 3 × 5.']]);
      return { consigne: 'Bien décomposé ?', html: `${n} = ${t}<br>Est-ce la décomposition de ${n} en produit de facteurs premiers ? {0}`, trous: [ouiNon(ok, ok ? '' : 'Regarde chaque facteur : est-il premier ?')], etiquettes: ['oui', 'non'], pourquoi: why, taille: 5 };
    },
    () => { // lire une décomposition (exercice 6)
      const A = pick([168, 84, 60, 90]), d = pick([6, 14, 9, 15, 12, 10, 21]);
      return { consigne: 'Sans calculer A.', html: `A = ${ecrDecomp(A)}<br>A est-il divisible par ${d} ? {0}`, trous: [ouiNon(A % d === 0, `Décompose d’abord ${d}.`)], etiquettes: ['oui', 'non'], pourquoi: lireDecomp(A, d), taille: 5 };
    },
    () => { // multiplier par 2, 3, 5 ou 10 (exercice 6)
      const A = pick([12, 18, 42, 20, 30]), k = pick([2, 3, 5, 10]);
      return { consigne: 'Sans calculer A.', html: `A = ${ecrDecomp(A)}<br>Décomposition de ${k} × A : {0}`, trous: [produit(A * k)], aide: AIDE_PRODUIT, touches, pourquoi: `${k === 10 ? '10 = 2 × 5 : on ajoute un facteur 2 et un facteur 5' : `On ajoute un facteur ${k}`}. ${k} × A = ${ecrDecomp(A * k)}.`, taille: 16 };
    },
    () => ({ consigne: 'Complète la propriété.', html: 'Tout nombre entier supérieur ou égal à 2 se décompose en un {0} de facteurs {1}, de façon unique.', trous: [mot(['produit'], { somme: 'On multiplie les facteurs.' }), mot(['premiers', 'premier'])], etiquettes: ['somme', 'produit', 'premiers', 'pairs'], pourquoi: '60 = 2 × 2 × 3 × 5, à l’ordre des facteurs près.', taille: 9 })
  ];

  /* ================= Partie IV : utiliser les décompositions ================= */
  const FRACS = [[12, 18], [12, 30], [20, 30], [18, 30], [28, 42], [14, 35], [45, 60], [30, 42], [20, 50], [42, 70]];
  const irr = (a, c) => frac(a / gcd(a, c), c / gcd(a, c));
  const P4 = [
    () => { // avec les facteurs déjà écrits
      const [a, c] = pick(FRACS);
      return { consigne: 'Simplifie par tous les facteurs communs.', html: `${frac(a, c)} = ${frac(dev(a), dev(c))} = {0}`, trous: [fracIrr(a, c)], aide: 'Tape une fraction, par exemple 3/5.', pourquoi: `Facteurs communs : ${facteurs(gcd(a, c)).join(' et ')}. Il reste ${irr(a, c)}.`, taille: 5 };
    },
    () => { // rendre irréductible
      const [a, c] = pick([[6, 9], [15, 25], [10, 15], [14, 21], [8, 12], [18, 24], [30, 40], [9, 15], [21, 28]]);
      return { consigne: 'Rends la fraction irréductible.', html: `${frac(a, c)} = {0}`, trous: [fracIrr(a, c)], aide: 'Tape une fraction, par exemple 3/5.', pourquoi: `${a} = ${dev(a)} et ${c} = ${dev(c)} : ${frac(a, c)} = ${irr(a, c)}.`, taille: 5 };
    },
    () => { // irréductible ?
      const [a, c] = pick([[3, 5], [8, 15], [9, 14], [21, 35], [15, 27], [10, 21], [14, 35], [33, 44]]), g = gcd(a, c);
      return { consigne: 'Irréductible ou pas ?', html: `La fraction ${frac(a, c)} est-elle irréductible ? {0}`, trous: [ouiNon(g === 1, g === 1 ? 'Cherche un diviseur commun.' : 'Il y a un facteur commun en haut et en bas.')], etiquettes: ['oui', 'non'], pourquoi: g === 1 ? `${a} et ${c} n’ont que 1 comme diviseur commun.` : `${a} et ${c} sont divisibles par ${g} : ${frac(a, c)} = ${irr(a, c)}.`, taille: 5 };
    },
    () => { // basket (situation de la leçon)
      const [a, c] = pick([[12, 20], [18, 30], [15, 20], [14, 20], [16, 24], [20, 35]]);
      return { consigne: 'Un score au basket.', html: `Une joueuse a réussi ${a} lancers sur ${c}.<br>La fraction de lancers réussis, la plus simple possible, est {0}.`, trous: [fracIrr(a, c)], aide: 'Tape une fraction, par exemple 3/5.', pourquoi: `${frac(a, c)} = ${frac(dev(a), dev(c))} = ${irr(a, c)}.`, taille: 5 };
    },
    () => { // facteurs communs → plus grand diviseur commun
      const [a, c] = pick([[12, 18], [20, 30], [28, 42], [18, 45], [30, 42], [20, 28]]), g = gcd(a, c);
      return { consigne: 'Le plus grand diviseur commun.', html: `<div class="bb-lignes"><span>${a} = ${rangee(facteurs(a))}</span><span>${c} = ${rangee(facteurs(c))}</span></div>Le plus grand diviseur commun est {0}.`, trous: [ent(g, Object.fromEntries(diviseurs(g).filter(x => x < g).map(x => [x, 'C’est un diviseur commun, mais il y en a un plus grand.'])))],
        pourquoi: `Facteurs communs : ${facteurs(g).join(' et ')}. Leur produit est ${dev(g)}${estPremier(g) ? '' : ` = ${g}`}.`, taille: 4 };
    },
    () => { // les sachets (exercice de la leçon)
      const [a, c] = pick([[12, 18], [20, 30], [18, 24], [24, 40], [15, 25], [16, 24]]), g = gcd(a, c);
      return { consigne: 'Les sachets identiques.', html: `Avec ${a} bonbons et ${c} autocollants, on prépare le plus grand nombre possible de sachets identiques, sans reste.<br>On fait {0} sachets, avec {1} bonbons et {2} autocollants chacun.`, trous: [ent(g), ent(a / g), ent(c / g)],
        pourquoi: `Le plus grand diviseur commun de ${a} et ${c} est ${g} : ${a} ÷ ${g} = ${a / g} et ${c} ÷ ${g} = ${c / g}.`, taille: 3 };
    },
    () => { // le carrelage (exercice 8), en nougat
      const [a, c] = pick([[12, 8], [18, 12], [20, 15], [15, 9], [24, 16]]), g = gcd(a, c);
      return { consigne: 'Le nougat sans chute.', html: `<div class="bb-tabs">${nougat(a, c)}</div>On découpe toute la plaque en carrés identiques, les plus grands possibles, sans chute. Le côté d’un carré mesure {0} cm.`, trous: [ent(g, Object.fromEntries(diviseurs(g).filter(x => x < g).map(x => [x, 'Ça marche, mais on peut faire des carrés plus grands.'])))],
        pourquoi: `Le plus grand diviseur commun de ${a} et ${c} est ${g}. On obtient ${a / g} × ${c / g} = ${a / g * c / g} carrés.`, taille: 4 };
    },
    () => { // les phares (exercice 9)
      const [a, c] = pick([[12, 15], [4, 6], [6, 9], [10, 15], [8, 12], [6, 10]]), m = ppcm(a, c);
      return { consigne: 'Les deux phares.', html: `Le phare A s’allume toutes les ${a} secondes, le phare B toutes les ${c} secondes. Ils viennent de s’allumer ensemble.<br>Ils s’allumeront de nouveau ensemble dans {0} secondes.`, trous: [ent(m, { [a * c]: `${a * c} est un multiple commun, mais il y en a un plus petit.` })],
        pourquoi: `Multiples de ${a} : ${Array.from({ length: m / a }, (_, i) => a * (i + 1)).join(' ; ')}. Multiples de ${c} : ${Array.from({ length: m / c }, (_, i) => c * (i + 1)).join(' ; ')}.`, taille: 4 };
    },
    () => { // peut-on former k équipes ? (exercice 10)
      const [a, c, k] = pick([[24, 36, 8], [24, 36, 12], [30, 45, 15], [30, 45, 10], [40, 60, 20], [18, 27, 6]]), ok = a % k === 0 && c % k === 0;
      return { consigne: 'Les équipes du cross.', html: `${a} élèves de 4e et ${c} élèves de 3e forment des équipes toutes pareilles. Peut-on faire ${k} équipes ? {0}`, trous: [ouiNon(ok, `${k} doit diviser ${a} et ${c}.`)], etiquettes: ['oui', 'non'],
        pourquoi: ok ? `${k} divise ${a} et ${c} : ${a / k} élèves de 4e et ${c / k} élèves de 3e par équipe.` : `${critere(a % k ? a : c, k)} Donc ${k} ne divise pas ${a % k ? a : c}.`, taille: 5 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3, p4: P4 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre, avec ou sans espace (1 035 ou 1035).';
})(window.MJ);
