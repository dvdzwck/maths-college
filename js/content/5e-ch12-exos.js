/* Exercices (type A) du chapitre 12 de 5e « Utiliser la divisibilité et les nombres premiers » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices et ses questions flash. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 1170 = 1 170 ; listes dans n'importe quel ordre ; produits dans n'importe quel ordre,
   avec ou sans puissances ; 3/5 = 3 ÷ 5 ; oui/non ou vrai/faux ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { estPremier, diviseurs, facteurs, fmt, frac, ent, unNombre, liste, fracIrr, ouiNon } = MJ.Arith;
  const { critere, pourquoiPremier, somme, chiffres, dev, produit, rectangle } = MJ.Enq;
  const { mot, vraiFaux } = MJ.Dec;
  const C = MJ.CONTENT['5e/ch12'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const AIDE_LISTE = 'Tape les nombres séparés par des points-virgules (1 ; 2 ; 3), dans l’ordre que tu veux.';
  const AIDE_PRODUIT = 'Tape un produit, par exemple 2 × 2 × 3 ou 2*2*3 (dans l’ordre que tu veux).';
  const paires = n => diviseurs(n).filter(k => k * k <= n).map(k => `${k} × ${n / k}`).join(' ; ');

  /* ================= Partie I : multiples et diviseurs ================= */
  const P1 = [
    () => { // quotient et reste
      const d = rand(4, 9), q = rand(5, 12), r = rand(1, d - 1), n = d * q + r;
      return { consigne: 'Division euclidienne.', html: `${n} = ${d} × {0} + {1} &nbsp; avec un reste plus petit que ${d}`,
        trous: [ent(q, { [q - 1]: 'Tu peux encore remplir un paquet de plus.', [q + 1]: `${d} × ${q + 1} dépasse ${n}.` }), ent(r, { [r + d]: `Le reste doit être plus petit que ${d}.` })],
        pourquoi: `${d} × ${q} = ${d * q} et ${n} − ${d * q} = ${r}, avec ${r} &lt; ${d}.`, taille: 3 };
    },
    () => { // les boîtes (situation de la leçon)
      const [d, quoi, dans] = pick([[6, 'œufs', 'boîtes'], [8, 'perles', 'écrins'], [5, 'indices', 'enveloppes'], [10, 'photos', 'albums']]), q = rand(4, 9), r = rand(1, d - 1), n = d * q + r;
      return { consigne: 'On range !', html: `On range ${n} ${quoi} dans des ${dans} de ${d}.<br>On remplit {0} ${dans} et il reste {1} ${quoi}.`, trous: [ent(q), ent(r)],
        pourquoi: `${n} = ${d} × ${q} + ${r}.`, taille: 3 };
    },
    () => { // le voyage : arrondir au-dessus (exercice 2)
      const [d, qui, quoi, q] = pick([[50, 'élèves partent en voyage. Un car a', 'places. Combien de cars faut-il réserver', rand(2, 4)], [4, 'élèves s’installent à des tables de', 'places. Combien de tables faut-il', rand(5, 10)], [5, 'policiers prennent des voitures de', 'places. Combien de voitures faut-il', rand(4, 9)]]);
      const r = rand(1, d === 50 ? 9 : d - 1), n = d * q + r;
      return { consigne: 'Il faut de la place pour tout le monde.', html: `${n} ${qui} ${d} ${quoi} ? {0}`, trous: [ent(q + 1, { [q]: `Avec ${q}, il reste encore ${r} personne${r > 1 ? 's' : ''} sans place.` })],
        pourquoi: `${n} = ${d} × ${q} + ${r} : ${q} ne suffisent pas, il en faut ${q + 1}.`, taille: 3 };
    },
    () => { // vocabulaire
      const [x, y] = pick([[7, 9], [8, 7], [6, 9], [9, 8], [7, 6], [12, 5]]), n = x * y;
      return { consigne: 'Multiple ou diviseur ?', html: `${n} = ${x} × ${y}, donc ${n} est un {0} de ${x}, et ${x} est un {1} de ${n}.`,
        trous: [mot(['multiple'], { diviseur: 'Le plus grand nombre est le multiple.' }), mot(['diviseur'], { multiple: 'Le plus petit nombre est le diviseur.' })], etiquettes: ['multiple', 'diviseur'],
        pourquoi: `On dit aussi que ${n} est divisible par ${x}.`, taille: 9 };
    },
    () => { // les mots de la division
      const { d, q, r, n } = (() => { const d = rand(4, 9), q = rand(10, 15), r = rand(1, d - 1); return { d, q, r, n: d * q + r }; })();
      const [val, nom] = pick([[n, 'dividende'], [d, 'diviseur'], [q, 'quotient'], [r, 'reste']]);
      return { consigne: 'Les mots de la division.', html: `Voici la division euclidienne de ${n} par ${d} :<br>${n} = ${d} × ${q} + ${r}<br>Le {0} est ${val}.`, trous: [mot([nom])], etiquettes: ['dividende', 'diviseur', 'quotient', 'reste'],
        pourquoi: `Dividende ${n}, diviseur ${d}, quotient ${q}, reste ${r}.`, taille: 9 };
    },
    () => { // vrai ou faux (exercice 4)
      const [t, ok, why] = pick([['56 est un multiple de 8', true, '56 = 8 × 7.'], ['9 est un diviseur de 72', true, '72 = 9 × 8.'], ['45 est divisible par 6', false, '45 = 6 × 7 + 3 : le reste n’est pas nul.'], ['4 est un multiple de 20', false, 'C’est 20 qui est un multiple de 4 : 20 = 4 × 5.'],
        ['1 est un diviseur de tous les nombres', true, 'Tout nombre s’écrit 1 × lui-même.'], ['0 est un multiple de 7', true, '0 = 7 × 0.'], ['63 est divisible par 7', true, '63 = 7 × 9.'], ['50 est divisible par 7', false, '50 = 7 × 7 + 1.']]);
      return { consigne: 'Vrai ou faux ?', html: `${t} : {0}`, trous: [vraiFaux(ok)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // tous les diviseurs
      const n = pick([12, 14, 15, 16, 18, 20, 24, 28, 30]);
      return { consigne: 'La liste complète.', html: `Tous les diviseurs de ${n} : {0}`, trous: [liste(diviseurs(n), { aide: 'Cherche-les par paires : 1 × …, 2 × …, 3 × …', trop: t => `${t.join(' ; ')} : pas un diviseur de ${n}.` })], aide: AIDE_LISTE,
        pourquoi: `Par paires : ${paires(n)}. Donc ${diviseurs(n).join(' ; ')}.`, taille: 22 };
    },
    () => { // multiple entre deux nombres (questions flash)
      const k = pick([6, 7, 8, 9]), m = k * rand(4, 8), a = m - rand(1, k - 1);
      return { consigne: 'Cherche le multiple.', html: `Le multiple de ${k} compris entre ${a} et ${a + k} est {0}.`, trous: [unNombre(x => x % k === 0 && x > a && x < a + k, m, x => (x % k ? `${x} n’est pas un multiple de ${k}.` : `${x} n’est pas entre ${a} et ${a + k}.`))],
        pourquoi: `${m} = ${k} × ${m / k}.`, taille: 4 };
    },
    () => { // quel jour ? (exercice 3)
      const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], j = rand(0, 6), n = pick([15, 16, 22, 23, 30, 36, 50]);
      return { consigne: 'Quel jour ?', html: `Le vol a eu lieu un ${J[j]}. ${n} jours plus tard, c’est un {0}.`, trous: [mot([J[(j + n) % 7]], { [J[j]]: `${n} n’est pas un multiple de 7.` })], etiquettes: J,
        pourquoi: `${n} = 7 × ${Math.floor(n / 7)} + ${n % 7} : on avance de ${n % 7} jour${n % 7 > 1 ? 's' : ''} après ${J[j]}.`, taille: 9 };
    }
  ];

  /* ================= Partie II : critères de divisibilité ================= */
  const P2 = [
    () => { // compléter un critère
      const [txt, trou, etq, why] = pick([
        ['Un nombre est divisible par 3 si la {0} de ses chiffres est divisible par 3.', mot(['somme']), ['somme', 'différence', 'moitié'], '5 421 : 5 + 4 + 2 + 1 = 12, divisible par 3.'],
        ['Un nombre est divisible par 9 si la somme de ses chiffres est divisible par {0}.', ent(9, { 3: 'Pour 9, la somme doit être divisible par 9.' }), ['3', '9', '10'], '2 025 : 2 + 0 + 2 + 5 = 9.'],
        ['Un nombre est divisible par 2 si son chiffre des {0} est 0, 2, 4, 6 ou 8.', mot(['unités', 'unité']), ['unités', 'dizaines', 'centaines'], 'On dit que le nombre est pair.']]);
      return { consigne: 'Complète le critère.', html: txt, trous: [trou], etiquettes: etq, pourquoi: why, taille: 10 };
    },
    () => ({ consigne: 'Complète le critère.', html: 'Un nombre est divisible par 5 si son chiffre des unités est {0} ou {1}.', verifier: vals => {
      const n = vals.map(x => (/^\d+$/.test(x) ? Number(x) : -1)), ok = [0, 5].includes(n[0]) && [0, 5].includes(n[1]) && n[1] !== n[0];
      return [{ ok }, { ok }];
    }, trous: [ent(0), ent(5)], pourquoi: '135 et 1 080 sont divisibles par 5.', taille: 3 }),
    ...[0, 1].map(() => () => { // oui ou non
      const [n, d] = pick([[135, 5], [242, 3], [1080, 9], [4717, 2], [3465, 9], [255, 3], [84, 9], [4321, 3], [7047, 9], [1170, 10], [2025, 9], [1234, 3], [2025, 5], [3465, 10], [711, 9], [508, 2]]);
      return { consigne: 'Sans poser de division.', html: `${fmt(n)} est-il divisible par ${d} ? {0}`, trous: [ouiNon(n % d === 0)], etiquettes: ['oui', 'non'], pourquoi: critere(n, d), taille: 5 };
    }),
    () => { // somme des chiffres puis conclusion
      const n = pick([5421, 1080, 3465, 4717, 7047, 2412, 813, 1236, 5004]), s = somme(n);
      return { consigne: 'La méthode de la somme.', html: `La somme des chiffres de ${fmt(n)} est {0}.<br>Divisible par 3 ? {1} &nbsp; Divisible par 9 ? {2}`, trous: [ent(s), ouiNon(s % 3 === 0), ouiNon(s % 9 === 0, 'C’est la somme qui doit être divisible par 9.')],
        aide: 'Tape la somme, puis oui ou non.', pourquoi: `${chiffres(n).join(' + ')} = ${s}. ${s % 9 === 0 ? 'Divisible par 9, donc aussi par 3.' : s % 3 === 0 ? 'Divisible par 3 mais pas par 9.' : 'Ni par 3, ni par 9.'}`, taille: 4 };
    },
    () => { // tous les critères
      const n = pick([84, 255, 1170, 135, 242, 1080, 3465, 450, 126]), ok = [2, 3, 5, 9, 10].filter(d => n % d === 0);
      return { consigne: 'Le tableau à cocher.', html: `Parmi 2 ; 3 ; 5 ; 9 ; 10, le nombre ${fmt(n)} est divisible par : {0}`, trous: [liste(ok, { trop: t => critere(n, t.find(x => n % x) || 2) })], aide: AIDE_LISTE,
        pourquoi: `Chiffre des unités : ${n % 10}. Somme des chiffres : ${somme(n)}. Donc divisible par ${ok.join(' ; ')}.`, taille: 14 };
    },
    () => { // le chiffre manquant (exercice 8)
      const [a, c, d] = pick([[5, 2, 3], [4, 6, 9], [7, 1, 9], [2, 4, 3], [6, 5, 9], [8, 3, 3]]), sols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => (a + x + c) % d === 0);
      return { consigne: 'Le chiffre effacé.', html: `Le nombre ${a}<span class="dt-trou">?</span>${c} est divisible par ${d}. Toutes les valeurs possibles du chiffre effacé : {0}`, trous: [liste(sols, { trop: t => `Avec ${t[0]} : ${a} + ${t[0]} + ${c} = ${a + t[0] + c}, pas divisible par ${d}.` })], aide: AIDE_LISTE,
        pourquoi: `${a} + ${c} = ${a + c}. Il faut compléter pour obtenir une somme divisible par ${d} : ${sols.map(x => `${x} (somme ${a + x + c})`).join(' ; ')}.`, taille: 10 };
    },
    () => { // le code du cadenas (exercice 9)
      const [cent, code] = pick([[7, 765], [5, 585], [4, 495], [6, 675], [8, 855]]);
      return { consigne: 'Le code du cadenas.', html: `Le code a 3 chiffres. Il commence par ${cent}, il est impair, divisible par 5 et par 9.<br>Le code est {0}.`,
        trous: [ent(code, {})], pourquoi: `Impair et divisible par 5 : il finit par 5. ${cent} + ${Math.floor(code / 10) % 10} + 5 = ${somme(code)}, divisible par 9. Le code est ${code}.`, taille: 5 };
    },
    () => { // le partage
      const n = pick([5421, 1235, 2412, 370, 4005]), ok = [2, 3, 5, 9].filter(d => n % d === 0);
      return { consigne: 'Le partage du butin.', html: `On retrouve ${fmt(n)} pièces d’or. Parmi 2 ; 3 ; 5 ; 9, on peut les partager équitablement en : {0}`, trous: [liste(ok, { trop: t => critere(n, t.find(x => n % x) || 2) })], aide: AIDE_LISTE,
        pourquoi: `Chiffre des unités : ${n % 10}. Somme des chiffres : ${somme(n)}. Donc ${ok.join(' ; ')}.`, taille: 12 };
    },
    () => { // défi (questions flash)
      const [t, x, why] = pick([['Le plus petit nombre de 3 chiffres divisible par 9 est {0}.', 108, '100 → 1, 101 → 2… la somme vaut 9 pour 108.'], ['Le plus petit nombre non nul divisible à la fois par 2, 3 et 5 est {0}.', 30, '30 = 2 × 3 × 5.'], ['Le plus grand nombre de 2 chiffres divisible par 9 est {0}.', 99, '9 + 9 = 18.'], ['Le plus petit nombre de 3 chiffres divisible par 3 est {0}.', 102, '1 + 0 + 2 = 3.']]);
      return { consigne: 'Petit défi.', html: t, trous: [ent(x)], pourquoi: why, taille: 5 };
    }
  ];

  /* ================= Partie III : nombres premiers ================= */
  const P3 = [
    () => ({ consigne: 'Complète la définition.', html: 'Un nombre premier est un nombre entier qui a exactement {0} diviseurs : 1 et {1}.',
      trous: [ent(2, { 1: 'Il en a deux : 1 et lui-même.' }), mot(['lui-même', 'lui meme', 'lui'])], etiquettes: ['2', '3', 'lui-même', '0'], pourquoi: '7 n’a que deux diviseurs, 1 et 7.', taille: 9 }),
    () => { // les rectangles (situation de la leçon)
      const n = pick([6, 8, 10, 14, 15, 16, 12, 18]), l = diviseurs(n).filter(k => k > 1 && k * k <= n), k0 = l[0];
      return { consigne: 'Les rectangles de carreaux.', html: `<div class="dt-rects">${rectangle(1, n, { t: 16 })}</div>Avec ces ${n} carreaux, on peut faire un autre rectangle, avec plusieurs rangées : ${n} = {0} × {1}`,
        verifier: vals => { const x = vals.map(s => (/^\d+$/.test(s) ? Number(s) : 0)), ok = x[0] * x[1] === n && x[0] > 1 && x[1] > 1; const msg = x.includes(1) ? 'C’est encore le rectangle d’une seule rangée.' : `${x[0]} × ${x[1]} = ${x[0] * x[1]}.`; return [{ ok, msg }, { ok, msg }]; },
        trous: [ent(k0), ent(n / k0)], pourquoi: `${paires(n)} : ${n} a plus de deux diviseurs, il n’est pas premier.`, taille: 3 };
    },
    () => { // 1 et 2
      const [t, trou, etq, why] = pick([['1 est-il un nombre premier ? {0}', ouiNon(false, '1 n’a qu’un seul diviseur.'), ['oui', 'non'], '1 n’a qu’un seul diviseur : lui-même.'], ['Le seul nombre premier pair est {0}.', ent(2), null, 'Tous les autres nombres pairs sont divisibles par 2.']]);
      return { consigne: 'Attention !', html: t, trous: [trou], etiquettes: etq || undefined, pourquoi: why, taille: 5 };
    },
    () => { // premier ou pas ?
      const n = pick([21, 27, 33, 39, 51, 57, 87, 93, 29, 31, 37, 41, 43, 53]);
      return { consigne: 'Premier ou pas ?', html: `${n} est-il un nombre premier ? {0}`, trous: [ouiNon(estPremier(n), estPremier(n) ? 'Cherche bien : 2, 3, 5, 7 ne le divisent pas.' : 'Additionne ses chiffres : quel critère peux-tu utiliser ?')], etiquettes: ['oui', 'non'], pourquoi: estPremier(n) || n % 2 === 0 ? pourquoiPremier(n) : `${critere(n, facteurs(n)[0])} ${pourquoiPremier(n)}`, taille: 5 };
    },
    () => { // repérer les premiers dans une liste
      const ps = shuffle([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]).slice(0, 2), l = shuffle([...ps, ...shuffle([1, 9, 15, 21, 25, 27, 12, 14]).slice(0, 3)]);
      return { consigne: 'Démasque les nombres premiers.', html: `Dans la liste ${l.join(' ; ')}, les nombres premiers sont : {0}`, trous: [liste(ps, { trop: t => pourquoiPremier(t[0]) })], aide: AIDE_LISTE,
        pourquoi: l.filter(x => !ps.includes(x)).map(pourquoiPremier).join(' '), taille: 10 };
    },
    () => { // devinette
      const [t, x] = pick([['entre 90 et 100', 97], ['entre 20 et 28', 23], ['entre 48 et 58', 53], ['entre 32 et 40', 37]]);
      return { consigne: 'Qui suis-je ?', html: `Je suis un nombre premier compris ${t}. Je suis {0}.`, trous: [ent(x, Object.fromEntries(Array.from({ length: 11 }, (_, i) => x - 5 + i).filter(n => n > 1 && !estPremier(n)).map(n => [n, pourquoiPremier(n)])))], pourquoi: `${x} n’a que deux diviseurs, 1 et ${x}.`, taille: 4 };
    },
    ...[0, 1].map(() => () => { // décomposer
      const n = pick([12, 18, 20, 28, 30, 35, 36, 42, 45, 50, 60, 70]);
      return { consigne: 'Décompose en produit de facteurs premiers.', html: `${n} = {0}`, trous: [produit(n)], aide: AIDE_PRODUIT, pourquoi: `${n} = ${dev(n)}.`, taille: 16 };
    }),
    () => { // divisions successives
      const n = pick([24, 36, 40, 60, 90, 100]), f = facteurs(n), q1 = n / f[0], q2 = q1 / f[1];
      return { consigne: 'On divise par les plus petits nombres premiers.', html: `${n} = ${f[0]} × {0}<br>${n} = ${f[0]} × ${f[1]} × {1}`, trous: [ent(q1), ent(q2)], pourquoi: `On continue jusqu’au bout : ${n} = ${dev(n)}.`, taille: 4 };
    },
    () => { // retrouver le nombre
      const n = pick([90, 60, 42, 70, 36, 100, 66]);
      return { consigne: 'Retrouve le nombre.', html: `${dev(n)} = {0}`, trous: [ent(n)], pourquoi: `${dev(n)} = ${n}.`, taille: 5 };
    },
    () => { // simplifier (exercice 13)
      const [x, y] = pick([[42, 70], [30, 42], [12, 30], [20, 30], [18, 30], [28, 42]]);
      return { consigne: 'Simplifie grâce aux facteurs premiers.', html: `${frac(x, y)} = ${frac(dev(x), dev(y))} = {0}`, trous: [fracIrr(x, y)], aide: 'Barre les facteurs communs, puis tape la fraction simplifiée, par exemple 3/5.',
        pourquoi: `On barre les facteurs communs : ${frac(x, y)} = ${frac(fracIrr(x, y).rep.split('/')[0], fracIrr(x, y).rep.split('/')[1])}.`, taille: 5 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre, avec ou sans espace (1 170 ou 1170).';
})(window.MJ);
