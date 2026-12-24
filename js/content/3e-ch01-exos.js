/* Exercices (type A) du chapitre 1 de 3e « Arithmétique et nombres premiers ».
   Un exercice par grande partie de la leçon de David (I. Multiples, diviseurs et divisibilité, II. Nombres premiers,
   III. Décomposition en produit de facteurs premiers, IV. Applications), avec ses exemples et sa fiche d'exercices.
   Tout se fait de tête, sans calculatrice à côté : divisions dans les tables de multiplication, nombres à décomposer
   petits (100 au plus) ou ronds (120, 150, 200).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 2340 = 2 340 ; listes dans n'importe quel ordre (1 ; 2 ; 3 ou 1, 2, 3) ;
   décompositions dans n'importe quel ordre, avec ou sans puissances (2³ × 3 = 2^3*3 = 2×2×2×3) ; 17/7 ;
   oui/non ou vrai/faux ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, gcd } = MJ.U;
  const { estPremier, diviseurs, decomp, facteurs, ppcm, fmt, ecrDecomp, v, frac, ent, unNombre, liste, produit, fracIrr, ouiNon } = MJ.Arith;
  const { mot } = MJ.Dec;
  const C = MJ.CONTENT['3e/ch01'];

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const sommeChiffres = n => String(n).split('').reduce((s, c) => s + Number(c), 0);
  const AIDE_LISTE = 'Tape les nombres séparés par des points-virgules (1 ; 2 ; 3), dans l’ordre que tu veux.';
  const AIDE_PRODUIT = 'Tape un produit : 2³ × 3, 2^3 × 3 ou 2 × 2 × 2 × 3 (dans l’ordre que tu veux).';

  /* ================= Partie I : multiples, diviseurs et divisibilité ================= */
  const P1 = [
    () => { // division euclidienne
      const d = rand(3, 10), q = rand(3, 10), r = rand(1, d - 1), a = d * q + r;
      return { consigne: 'Division euclidienne.', html: `Division euclidienne de ${a} par ${d} :<br>${a} = ${d} × {0} + {1}`,
        trous: [ent(q, { [q - 1]: `Avec ${q - 1}, le reste serait plus grand que ${d} : on peut remplir un paquet de plus.` }), unNombre(x => x === r, r, x => (x >= d ? `Le reste doit être plus petit que ${d}.` : ''))],
        pourquoi: `${d} × ${q} = ${d * q} et ${a} − ${d * q} = ${r}, avec ${r} &lt; ${d}.` };
    },
    () => { // les œufs en boîtes (situation de la leçon)
      const [boite, quoi] = pick([[6, 'œufs'], [10, 'œufs'], [8, 'gadgets'], [5, 'badges'], [4, 'piles']]), q = rand(3, 9), r = rand(1, boite - 1), n = boite * q + r;
      return { consigne: 'Les boîtes pleines.', html: `On range ${n} ${quoi} dans des boîtes de ${boite}.<br>On remplit {0} boîtes et il reste {1} ${quoi}.`,
        trous: [ent(q), ent(r)], pourquoi: `${n} = ${boite} × ${q} + ${r}, avec ${r} &lt; ${boite}.` };
    },
    () => { // est-ce la division euclidienne ?
      const d = rand(4, 9), q = rand(4, 10), r = rand(1, d - 1), a = d * q + r;
      const piege = Math.random() < .5;
      const [qq, rr] = piege ? [q - 1, r + d] : [q, r];
      return { consigne: 'Division euclidienne ou pas ?', html: `L’égalité ${a} = ${d} × ${qq} + ${rr} est-elle la division euclidienne de ${a} par ${d} ? {0}`,
        trous: [ouiNon(!piege, piege ? `Le reste ${rr} est plus grand que ${d}.` : '')], etiquettes: ['oui', 'non'],
        pourquoi: piege ? `Non : l’égalité est vraie, mais ${rr} &gt; ${d}. La division euclidienne est ${a} = ${d} × ${q} + ${r}.` : `Oui : l’égalité est vraie et ${r} &lt; ${d}.`, taille: 4 };
    },
    () => { // vocabulaire
      const [x, y] = pick([[7, 5], [6, 9], [8, 7], [9, 4], [3, 15], [12, 5]]), n = x * y;
      return { consigne: 'Multiple ou diviseur ?', html: `${n} = ${x} × ${y}, donc ${n} est un {0} de ${x}, et ${x} est un {1} de ${n}.`,
        trous: [mot(['multiple'], { diviseur: 'Le plus grand nombre est le multiple.' }), mot(['diviseur'], { multiple: 'Le plus petit nombre est le diviseur.' })], etiquettes: ['multiple', 'diviseur'],
        pourquoi: `${n} = ${x} × ${y} : ${n} est un multiple de ${x} et ${x} est un diviseur de ${n} (on dit aussi que ${n} est divisible par ${x}).`, taille: 9 };
    },
    () => { // liste des diviseurs (par paires)
      const n = pick([10, 12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30]);
      const ds = diviseurs(n), paires = ds.filter(k => k * k <= n).map(k => `${k} × ${n / k}`);
      return { consigne: 'Tous les diviseurs.', html: `La liste de tous les diviseurs de ${n} est : {0}`, trous: [liste(ds, { aide: 'Cherche-les par paires : 1 × …, 2 × …, 3 × …' })],
        aide: AIDE_LISTE, pourquoi: `Par paires : ${n} = ${paires.join(' = ')}. Les diviseurs : ${ds.join(' ; ')}.`, taille: 22 };
    },
    () => { // critères (compléter)
      const [txt, trou, etq, why] = pick([
        ['Un nombre est divisible par 3 si la {0} de ses chiffres est un multiple de 3.', mot(['somme']), ['somme', 'produit', 'chiffre des unités'], 'Par exemple 2 340 : 2 + 3 + 4 + 0 = 9.'],
        ['Un nombre est divisible par 9 si la somme de ses chiffres est un multiple de {0}.', ent(9, { 3: 'Pour 9, la somme doit être un multiple de 9.' }), ['3', '9', '4'], '4 725 : 4 + 7 + 2 + 5 = 18 = 2 × 9.'],
        ['Un nombre est divisible par 5 si son chiffre des unités est 0 ou {0}.', ent(5), ['2', '5', '10'], '135, 2 340, 8 505 sont divisibles par 5.'],
        ['Un nombre est divisible par 4 si le nombre formé par ses deux {0} chiffres est un multiple de 4.', mot(['derniers']), ['derniers', 'premiers'], '1 234 : 34 n’est pas un multiple de 4, donc 1 234 n’est pas divisible par 4.'],
        ['Un nombre est divisible par 2 s’il est {0}, c’est-à-dire si son chiffre des unités est 0, 2, 4, 6 ou 8.', mot(['pair']), ['pair', 'impair', 'premier'], 'Les nombres pairs sont les multiples de 2.']
      ]);
      return { consigne: 'Complète le critère de divisibilité.', html: txt, trous: [trou], etiquettes: etq, pourquoi: why, taille: 10 };
    },
    () => { // vrai ou faux (exercice de la leçon)
      const [n, dv] = pick([[48, 8], [135, 9], [234, 9], [214, 9], [123, 3], [251, 3], [402, 3], [124, 4], [340, 4], [130, 4], [250, 4], [60, 15], [63, 7], [50, 7], [612, 9]]);
      const vrai = n % dv === 0;
      const why = dv === 3 || dv === 9 ? `Somme des chiffres : ${String(n).split('').join(' + ')} = ${sommeChiffres(n)}${vrai ? '' : `, qui n’est pas un multiple de ${dv}`}.`
        : dv === 4 ? `Les deux derniers chiffres forment ${n % 100}${vrai ? ` = 4 × ${(n % 100) / 4}` : ', qui n’est pas un multiple de 4'}.`
          : vrai ? `${n} = ${dv} × ${n / dv}.` : `${n} = ${dv} × ${Math.floor(n / dv)} + ${n % dv} : le reste n’est pas nul.`;
      return { consigne: 'Vrai ou faux ?', html: `${fmt(n)} est divisible par ${dv} : {0}`, trous: [ouiNon(vrai)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // le chiffre manquant (exercice 4)
      const [debut, fin, dv, sols] = pick([['4', '7', 3, [1, 4, 7]], ['2', '5', 3, [2, 5, 8]], ['5', '1', 9, [3]], ['1', '4', 9, [4]], ['7', '0', 9, [2]], ['3', '8', 3, [1, 4, 7]]]);
      return { consigne: 'Le chiffre manquant.', html: `Dans le nombre ${debut}<span class="ag-trou">D</span>${fin}, D est un chiffre.<br>${debut}D${fin} est divisible par ${dv} pour D = {0} (donne une valeur qui convient).`,
        trous: [unNombre(x => sols.includes(x), sols[0], x => (x > 9 ? 'D est un seul chiffre.' : `La somme des chiffres ${debut} + ${x} + ${fin} = ${+debut + x + +fin} n’est pas un multiple de ${dv}.`))],
        pourquoi: `${debut} + D + ${fin} doit être un multiple de ${dv} : D = ${sols.join(' ou ')}.` };
    },
    () => { // un multiple entre deux nombres
      const k = pick([6, 7, 8, 9, 11, 12]), a = k * rand(2, 5) + rand(1, k - 1), m = Math.ceil(a / k) * k;
      return { consigne: 'Trouver un multiple.', html: `Donne un multiple de ${k} compris entre ${a} et ${a + k} : {0}`,
        trous: [unNombre(x => x % k === 0 && x > a && x < a + k, m, x => (x % k ? `${x} n’est pas un multiple de ${k}.` : `${x} n’est pas entre ${a} et ${a + k}.`))], pourquoi: `${m} = ${k} × ${m / k}.` };
    }
  ];

  /* ================= Partie II : nombres premiers ================= */
  /* Règle de David : un critère de divisibilité (3, 5 ou 9) suffit toujours à trouver un diviseur ; ni 49, ni 77, ni 91, ni 119. */
  const COMPOSES = [21, 27, 33, 35, 39, 45, 51, 55, 57, 63, 65, 69, 75, 81, 85, 87, 93, 95];
  const critere = n => (n % 5 === 0 ? `Le chiffre des unités de ${n} est ${n % 10} : ${n} est divisible par 5.`
    : `${String(n).split('').join(' + ')} = ${sommeChiffres(n)}, un multiple de ${n % 9 ? 3 : 9} : ${n} est divisible par ${n % 9 ? 3 : 9}.`);
  const P2 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Un nombre premier est un nombre entier qui admet exactement {0} diviseurs : 1 et {1}.',
      trous: [ent(2, { 1: 'Il en a deux : 1 et lui-même.' }), mot(['lui-même', 'lui meme', 'lui', 'lui même', 'lui-meme'], {})], etiquettes: ['2', '3', 'lui-même', '0'], pourquoi: 'Exemple : 7 n’a que deux diviseurs, 1 et 7.', taille: 9
    }),
    () => pick([ // attention
      { consigne: 'Attention !', html: '1 est-il un nombre premier ? {0}', trous: [ouiNon(false, '1 n’a qu’un seul diviseur.')], etiquettes: ['oui', 'non'], pourquoi: '1 n’a qu’un seul diviseur (lui-même) : il n’est pas premier.', taille: 4 },
      { consigne: 'Attention !', html: 'Le seul nombre premier pair est {0}.', trous: [ent(2)], pourquoi: 'Tout autre nombre pair est divisible par 2 : il a au moins trois diviseurs.' }
    ]),
    () => { // premier ou pas ? (et un diviseur)
      const n = pick(COMPOSES), p = n % 5 === 0 ? 5 : n % 9 === 0 ? 9 : 3;
      return { consigne: 'Premier ou pas ?', html: `${n} est-il premier ? {0}<br>Un diviseur de ${n} autre que 1 et ${n} : {1}`,
        trous: [ouiNon(false, 'Utilise les critères : regarde le chiffre des unités, puis additionne les chiffres.'), unNombre(x => x > 1 && x < n && n % x === 0, p, x => `${x} n’est pas un diviseur de ${n}.`)], etiquettes: ['oui', 'non'],
        pourquoi: `${critere(n)} ${n} = ${p} × ${n / p} : il n’est pas premier.`, taille: 4 };
    },
    () => { // lequel est premier ?
      const p = pick([29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
      const autres = shuffle(COMPOSES).slice(0, 3);
      return { consigne: 'Un seul est premier.', html: `Parmi ${shuffle([p, ...autres]).join(' ; ')}, le nombre premier est {0}.`,
        trous: [unNombre(x => x === p, p, x => (estPremier(x) ? '' : `${x} = ${decomp(x)[0][0]} × ${x / decomp(x)[0][0]}.`))], pourquoi: `${autres.map(x => `${x} = ${decomp(x)[0][0]} × ${x / decomp(x)[0][0]}`).join(' ; ')}. ${p} n’a que deux diviseurs.` };
    },
    () => { // liste des premiers dans un intervalle
      const a = pick([10, 20, 30, 40, 50, 60, 70, 80, 90]), bb = a + 10, ps = [];
      for (let k = a; k <= bb; k++) if (estPremier(k)) ps.push(k);
      return { consigne: 'Les nombres premiers.', html: `Les nombres premiers compris entre ${a} et ${bb} sont : {0}`, trous: [liste(ps, { trop: t => t.map(x => `${x} = ${decomp(x)[0][0]} × ${x / decomp(x)[0][0]}`).join(' ; ') + ' : pas premier.' })], aide: AIDE_LISTE, pourquoi: `Entre ${a} et ${bb} : ${ps.join(' ; ')}.`, taille: 14 };
    },
    () => { // méthode : s'arrêter quand p² dépasse n
      const [n, p] = pick([[23, 5], [31, 7], [37, 7], [43, 7], [47, 7], [101, 11], [97, 11], [53, 11], [89, 11], [61, 11]]);
      return { consigne: 'La méthode des carrés.', html: `Pour savoir si ${n} est premier, on teste 2 ; 3 ; 5 ; 7… On peut s’arrêter à ${p}, car ${p} × ${p} = {0}, qui dépasse ${n}.`,
        trous: [ent(p * p)], pourquoi: `${p}² = ${p * p} &gt; ${n} : si aucune division n’est tombée juste avant, ${n} est premier.` };
    },
    () => { // le code de l'accroche
      const [x, y] = pick([[7, 11], [3, 13], [5, 11], [5, 13], [3, 17], [3, 23], [5, 7]]);
      return { consigne: 'Le code secret.', html: `${x * y} est le produit de deux nombres premiers : ${x * y} = ${x} × {0}.`, trous: [ent(y)], pourquoi: `${x} × ${y} = ${x * y}, et ${y} est premier.` };
    },
    () => pick([ // combien de premiers ?
      { consigne: 'Le crible d’Ératosthène.', html: 'Il y a {0} nombres premiers inférieurs à 100.', trous: [ent(25)], pourquoi: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97 : il y en a 25.' },
      { consigne: 'Le crible d’Ératosthène.', html: 'Il y a {0} nombres premiers inférieurs à 20.', trous: [ent(8)], pourquoi: '2, 3, 5, 7, 11, 13, 17, 19 : il y en a 8.' }
    ]),
    () => { // nombres premiers jumeaux
      const [p, q] = pick([[11, 13], [17, 19], [29, 31], [41, 43], [59, 61], [71, 73]]);
      return { consigne: 'Les nombres premiers jumeaux.', html: `Deux nombres premiers sont « jumeaux » quand leur différence vaut 2.<br>Le jumeau de ${p}, plus grand que lui, est {0}.`,
        trous: [ent(q, { [p + 1]: `${p + 1} est pair : il n’est pas premier.` })], pourquoi: `${q} = ${p} + 2 est premier : (${p} ; ${q}) sont jumeaux.` };
    }
  ];

  /* ================= Partie III : décomposition en produit de facteurs premiers ================= */
  const A_DECOMPOSER = [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 50, 60, 63];
  const P3 = [
    () => { // décomposer
      const n = pick(A_DECOMPOSER);
      return { consigne: 'Décompose en produit de facteurs premiers.', html: `${n} = {0}`, trous: [produit(n)], aide: AIDE_PRODUIT,
        pourquoi: `${n} = ${ecrDecomp(n, { developpe: true })} = ${ecrDecomp(n)}.`, taille: 16 };
    },
    () => { // décomposer un nombre plus grand, mais rond
      const n = pick([70, 80, 90, 100, 120, 150, 200]);
      return { consigne: 'Décompose en produit de facteurs premiers.', html: `${fmt(n)} = {0}`, trous: [produit(n)], aide: AIDE_PRODUIT,
        pourquoi: `${fmt(n)} = ${ecrDecomp(n, { developpe: true })} = ${ecrDecomp(n)}.`, taille: 18 };
    },
    () => { // compléter les exposants
      const [n, p1, p2] = pick([[72, 2, 3], [24, 2, 3], [40, 2, 5], [18, 2, 3], [36, 2, 3], [45, 3, 5], [100, 2, 5], [20, 2, 5], [50, 2, 5]]);
      const d = Object.fromEntries(decomp(n));
      return { consigne: 'Les puissances.', html: `${n} = ${p1}<sup>{0}</sup> × ${p2}<sup>{1}</sup>`, trous: [ent(d[p1]), ent(d[p2])], pourquoi: `${n} = ${ecrDecomp(n, { developpe: true })} = ${ecrDecomp(n)}.`, taille: 2 };
    },
    () => { // retrouver le nombre (exercice 8)
      const n = pick([12, 18, 20, 24, 30, 36, 40, 45, 50, 60, 70, 90, 100]);
      return { consigne: 'Retrouve le nombre.', html: `${ecrDecomp(n)} = {0}`, trous: [ent(n)], pourquoi: `${ecrDecomp(n)} = ${ecrDecomp(n, { developpe: true })} = ${fmt(n)}.` };
    },
    () => { // divisions successives (méthode)
      const n = pick([24, 36, 40, 60, 90]), f = facteurs(n);
      let m = n; const etapes = f.slice(0, 3).map(p => (m /= p));
      return { consigne: 'Divisions successives.', html: `On divise par le plus petit nombre premier possible :<br>${n} = ${f[0]} × {0} = ${f[0]} × ${f[1]} × {1} = ${f[0]} × ${f[1]} × ${f[2]} × {2}`,
        trous: etapes.map(x => ent(x)), pourquoi: `${n} = ${ecrDecomp(n, { developpe: true })} = ${ecrDecomp(n)}.`, taille: 3 };
    },
    () => pick([ // le piège : facteurs non premiers
      { consigne: 'Décomposition ou pas ?', html: '60 = 4 × 15 est-elle la décomposition de 60 en produit de facteurs premiers ? {0}', trous: [ouiNon(false, '4 et 15 ne sont pas premiers.')], etiquettes: ['oui', 'non'], pourquoi: '4 = 2 × 2 et 15 = 3 × 5 ne sont pas premiers : 60 = 2² × 3 × 5.', taille: 4 },
      { consigne: 'Décomposition ou pas ?', html: '90 = 2 × 3² × 5 est-elle la décomposition de 90 en produit de facteurs premiers ? {0}', trous: [ouiNon(true)], etiquettes: ['oui', 'non'], pourquoi: '2, 3 et 5 sont premiers et 2 × 9 × 5 = 90.', taille: 4 },
      { consigne: 'Décomposition ou pas ?', html: '36 = 2 × 2 × 9 est-elle la décomposition de 36 en produit de facteurs premiers ? {0}', trous: [ouiNon(false, '9 n’est pas premier.')], etiquettes: ['oui', 'non'], pourquoi: '9 = 3 × 3 : 36 = 2² × 3².', taille: 4 }
    ]),
    () => ({ // la propriété
      consigne: 'Complète la propriété.', html: 'Tout entier supérieur ou égal à 2 s’écrit comme un produit de nombres {0}. Cette écriture est unique, à l’{1} des facteurs près.',
      trous: [mot(['premiers', 'premier']), mot(['ordre'])], etiquettes: ['premiers', 'pairs', 'ordre', 'unité'], pourquoi: '60 = 2 × 3 × 2 × 5 = 2 × 2 × 3 × 5 : même décomposition, dans un autre ordre.', taille: 9
    }),
    () => { // divisible sans calculer (exercice 8)
      const [dv, oui, why] = pick([[6, true, '6 = 2 × 3 : 2 et 3 apparaissent dans A.'], [14, true, '14 = 2 × 7 : 2 et 7 apparaissent dans A.'], [5, false, '5 n’apparaît pas dans A.'], [27, false, '27 = 3³, mais A ne contient que 3².'], [8, true, '8 = 2³ apparaît dans A.'], [21, true, '21 = 3 × 7 : 3 et 7 apparaissent dans A.'], [11, false, '11 n’apparaît pas dans A.']]);
      return { consigne: 'Sans calculer le produit.', html: `A = 2³ × 3² × 7. A est-il divisible par ${dv} ? {0}`, trous: [ouiNon(oui)], etiquettes: ['oui', 'non'], pourquoi: why, taille: 4 };
    }
  ];

  /* ================= Partie IV : applications ================= */
  const FRACS = [[12, 18], [24, 36], [30, 45], [14, 21], [20, 30], [18, 24], [15, 25], [35, 50], [16, 20], [10, 15], [27, 36], [45, 60], [28, 42]];
  const P4 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Une fraction est irréductible lorsque son numérateur et son dénominateur n’ont pas d’autre diviseur commun que {0}.',
      trous: [ent(1)], etiquettes: ['0', '1', '2'], pourquoi: 'Par exemple 17/7 : 17 et 7 n’ont que 1 comme diviseur commun.', taille: 3
    }),
    () => { // rendre irréductible
      const [n, d] = pick(FRACS);
      return { consigne: 'Rends la fraction irréductible.', html: `${frac(n, d)} = {0}`, trous: [fracIrr(n, d)], aide: 'Tape une fraction, par exemple 17/7.',
        pourquoi: `${n} = ${ecrDecomp(n)} et ${d} = ${ecrDecomp(d)} : on simplifie par ${gcd(n, d)}. ${frac(n, d)} = ${frac(n / gcd(n, d), d / gcd(n, d))}.`, taille: 6 };
    },
    () => { // avec les décompositions données
      const [n, d] = pick([[12, 18], [30, 42], [20, 50], [40, 60], [30, 70], [45, 60], [60, 90]]);
      return { consigne: 'Simplifie par les facteurs communs.', html: `${frac(n, d)} = ${frac(ecrDecomp(n), ecrDecomp(d))} = {0}`, trous: [fracIrr(n, d)], aide: 'Tape une fraction, par exemple 17/7.',
        pourquoi: `Les facteurs communs donnent ${gcd(n, d)} : ${frac(n, d)} = ${frac(n / gcd(n, d), d / gcd(n, d))}.`, taille: 6 };
    },
    () => { // irréductible ou pas ?
      const [n, d, oui] = pick([[15, 28, true], [21, 35, false], [9, 16, true], [14, 21, false], [25, 36, true], [12, 15, false], [17, 7, true], [10, 25, false]]);
      return { consigne: 'Irréductible ou pas ?', html: `La fraction ${frac(n, d)} est-elle irréductible ? {0}`, trous: [ouiNon(oui, oui ? '' : `${n} et ${d} ont un diviseur commun.`)], etiquettes: ['oui', 'non'],
        pourquoi: oui ? `${n} = ${ecrDecomp(n)} et ${d} = ${ecrDecomp(d)} : aucun facteur commun.` : `${n} et ${d} sont divisibles par ${gcd(n, d)}.`, taille: 4 };
    },
    () => ({ // type de problème
      consigne: 'Quel type de problème ?', html: 'Pour partager des objets en paquets identiques, on cherche un {0} commun. Pour deux phénomènes périodiques, on cherche un {1} commun.',
      trous: [mot(['diviseur'], { multiple: 'Partager sans reste : on divise.' }), mot(['multiple'], { diviseur: 'Les événements se répètent : on cherche des multiples.' })], etiquettes: ['diviseur', 'multiple'],
      pourquoi: 'Partage → diviseur commun (souvent le plus grand). Phénomènes qui se répètent → multiple commun (souvent le plus petit).', taille: 9
    }),
    () => { // problème de partage (le fleuriste, les paniers)
      const g = pick([3, 4, 5, 6, 7, 8, 9, 10]), [m, n] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]);
      const [o1, o2, cont] = pick([['roses', 'tulipes', 'bouquets'], ['macarons', 'chocolats', 'paniers'], ['badges', 'stylos-caméras', 'mallettes']]);
      return { consigne: 'Le partage.', html: `On a ${g * m} ${o1} et ${g * n} ${o2}. On fait le plus grand nombre possible de ${cont} identiques en utilisant tout.<br>On fait {0} ${cont}, contenant chacun {1} ${o1} et {2} ${o2}.`,
        trous: [ent(g, { [g * m * g * n]: 'On cherche un diviseur commun, pas un produit.' }), ent(m), ent(n)], pourquoi: `Le plus grand diviseur commun de ${g * m} et ${g * n} est ${g} : ${g * m} ÷ ${g} = ${m} et ${g * n} ÷ ${g} = ${n}.`, taille: 3 };
    },
    () => { // phénomènes périodiques
      const [a, b] = pick([[4, 6], [6, 8], [6, 9], [10, 15], [4, 10], [8, 12], [9, 12], [6, 10], [12, 18], [15, 20]]);
      const [quoi, u] = pick([['Deux phares clignotent', 's'], ['Deux balises émettent un signal', 'min'], ['Deux satellites passent au-dessus de l’agence', 'jours']]);
      return { consigne: 'Les rendez-vous.', html: `${quoi}, l’un toutes les ${a} ${u}, l’autre toutes les ${b} ${u}. Ils sont ensemble au départ.<br>Ils seront de nouveau ensemble dans {0} ${u}.`,
        trous: [ent(ppcm(a, b), { [a * b]: `${a * b} marche aussi, mais ce n’est pas le premier rendez-vous : cherche le plus petit multiple commun.` })], pourquoi: `Multiples de ${a} : ${[1, 2, 3, 4, 5].map(k => k * a).join(', ')}… ; multiples de ${b} : ${[1, 2, 3, 4].map(k => k * b).join(', ')}… Le plus petit multiple commun est ${ppcm(a, b)}.` };
    },
    () => { // diviseurs communs
      const [a, b] = pick([[12, 18], [20, 30], [16, 24], [18, 27], [8, 12], [15, 25], [14, 21]]);
      const dc = diviseurs(a).filter(k => b % k === 0);
      return { consigne: 'Les diviseurs communs.', html: `Les diviseurs communs de ${a} et ${b} sont : {0}`, trous: [liste(dc)], aide: AIDE_LISTE,
        pourquoi: `Diviseurs de ${a} : ${diviseurs(a).join(' ; ')}. Diviseurs de ${b} : ${diviseurs(b).join(' ; ')}. Communs : ${dc.join(' ; ')}.`, taille: 14 };
    },
    () => { // les engrenages (exercice 12)
      const [g, p] = pick([[12, 8], [18, 12], [20, 8], [6, 4], [15, 10], [12, 9]]);
      const m = ppcm(g, p);
      return { consigne: 'Les engrenages.', html: `Une grande roue de ${g} dents entraîne une petite roue de ${p} dents. Les marques sont en contact au départ.<br>Elles se retrouvent après {0} dents, soit {1} tours de la grande roue.`,
        trous: [ent(m), ent(m / g)], pourquoi: `Le plus petit multiple commun de ${g} et ${p} est ${m} : ${m} ÷ ${g} = ${m / g} tours (et ${m / p} tours de la petite roue).`, taille: 3 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.aideSaisie = 'Tape un nombre (2340 ou 2 340), une liste (1 ; 2 ; 3), un produit (2³ × 3 ou 2^3*3), une fraction (17/7) ou un mot (oui, non).';
})(window.MJ);
