/* Exercices (type A) du chapitre 8 de 6e « Fractions décimales et nombres décimaux ».
   Un exercice par grande partie de la leçon de David (I. Fractions décimales, II. Nombres décimaux,
   III. Droite graduée, IV. Comparer, ranger, encadrer), avec ses exemples et ceux de sa fiche d'exercices corrigée.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 2,5 = 2,50 = 2.5 = 25/10 (sauf quand on demande l'écriture à virgule),
   1 000 = 1000 ; <, « inférieur » ; vrai = oui ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { ecr, ent, numSur, fd, denMin, chiffres, decomp, num, entier, entre, mot, vraiFaux, signe, droite, carre, RANGS, chiffreRang, tirer } = MJ.Dec;
  const C = MJ.CONTENT['6e/ch08'];
  const f = frac;
  const T = n => `{${n}}`;   // trou

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const NOM = { 1: 'unité', 10: 'dixième', 100: 'centième', 1000: 'millième' };
  const pl = (k, n) => `${ent(k)} ${NOM[n]}${k > 1 ? 's' : ''}`;

  /* ================= Partie I : les fractions décimales ================= */
  const P1 = [
    () => { // conversions express (fiche, exercice 2)
      const [k, a, b] = pick([
        [1, 1, 10], [1, 10, 100], [rand(2, 9), 1, 100], [rand(2, 9), 10, 1000], [rand(2, 9) * 10, 100, 10], [rand(2, 9) * 1000, 1000, 1], [rand(2, 9), 1, 1000], [rand(2, 9) * 10, 1000, 100]
      ]);
      const val = k * b / a;
      return { consigne: 'Conversions express.', html: `${pl(k, a)} = {0} ${NOM[b]}s`, trous: [entier(val)], pourquoi: `1 unité = 10 dixièmes = 100 centièmes = 1 000 millièmes. Donc ${pl(k, a)} = ${ent(val)} ${NOM[b]}s.` };
    },
    () => { // le carré-unité (fiche, exercice 1)
      const k = rand(101, 199);
      return { consigne: 'Le carré-unité.', html: `<div class="dc-carres">${carre(100, 90)}${carre(k - 100, 90)}</div>Chaque grand carré est une unité partagée en 100.<br>Il y a {0} centièmes coloriés, soit ${f(T(1), 100)} ou {2} en écriture décimale.`,
        trous: [entier(k), entier(k), num(k * 10, {}, { decimal: true })], pourquoi: `100 + ${k - 100} = ${k} centièmes : ${k}/100 = ${ecr(k * 10)}.` };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Une fraction décimale est une fraction dont le {0} est 10, 100, 1 000…',
      trous: [mot(['dénominateur'], { 'numérateur': 'Non : c’est le nombre du bas, le dénominateur.' })], etiquettes: ['numérateur', 'dénominateur'], pourquoi: `Par exemple ${f(7, 10)}, ${f(235, 100)}, ${f(48, '1 000')}.`, taille: 13
    }),
    () => { // fraction décimale ou non ?
      const [n, d, oui] = pick([[7, 10, true], [3, 4, false], [48, 1000, true], [235, 100, true], [5, 2, false], [9, 20, false], [3, 1000, true], [12, 25, false], [1, 100, true], [7, 50, false]]);
      return { consigne: 'Fraction décimale ?', html: `${f(n, ent(d))} est-elle écrite comme une fraction décimale ? {0}`, trous: [mot(oui ? ['oui', 'vrai'] : ['non', 'faux'])], etiquettes: ['oui', 'non'],
        pourquoi: oui ? `Son dénominateur est ${ent(d)} : c’est une fraction décimale.` : `Son dénominateur est ${d}, ni 10, ni 100, ni 1 000 : elle n’est pas écrite comme une fraction décimale.`, taille: 5 };
    },
    () => { // décomposer (fiche, exercice 3)
      const d = pick([10, 100, 1000]), m = tirer(15, String(d).length - 1), { e, d: di, c, mi } = chiffres(m), n = numSur(m, d);
      const parts = [T(0)], trous = [entier(e)];
      if (d >= 10) { parts.push(f(T(1), 10)); trous.push(entier(di)); }
      if (d >= 100) { parts.push(f(T(2), 100)); trous.push(entier(c)); }
      if (d >= 1000) { parts.push(f(T(3), '1 000')); trous.push(entier(mi)); }
      return { consigne: 'Décompose la fraction décimale.', html: `${f(ent(n), ent(d))} = ${parts.join(' + ')}`, trous, pourquoi: `${ent(n)}/${ent(d)} = ${decomp(m)}${di === 0 || (d >= 100 && c === 0) ? ' (un rang vaut zéro)' : ''}.`, taille: 3 };
    },
    () => { // recomposer (fiche, exercice 4)
      const m = tirer(12, rand(1, 3)), d = denMin(m), { d: di, c } = chiffres(m);
      const piege = Math.random() < .3 && Math.floor(m / 1000) === 0 && di > 0;
      const somme = piege && d === 100 ? `${f(c, 100)} + ${f(di, 10)}` : decomp(m);
      return { consigne: 'Recompose en une seule fraction, puis en écriture décimale.', html: `${somme} = ${f(T(0), ent(d))} = {1}`,
        trous: [entier(numSur(m, d)), num(m, {}, { decimal: true })], pourquoi: `${somme.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')} : ${ent(numSur(m, d))}/${ent(d)} = ${ecr(m)}. Attention à l’ordre : les dixièmes avant les centièmes.`, taille: 6 };
    },
    () => { // vie courante
      const [txt, d] = pick([['1 centime = 1/{0} d’euro', 100], ['1 mm = 1/{0} de m', 1000], ['1 mm = 1/{0} de cm', 10], ['1 g = 1/{0} de kg', 1000], ['1 cm = 1/{0} de m', 100]]);
      return { consigne: 'Dans la vie courante.', html: txt.replace('1/{0}', f(1, T(0))), trous: [entier(d)], pourquoi: `${txt.replace('{0}', ent(d))}.`, taille: 5 };
    },
    () => { // combien de centièmes ?
      const e = rand(1, 5), k = rand(11, 99);
      return { consigne: 'Les carrés coloriés.', html: `Léna colorie ${e} carrés-unités entiers et ${k} petits carrés (des centièmes).<br>Elle a colorié {0} centièmes, soit ${f(T(1), 100)} de l’unité.`,
        trous: [entier(e * 100 + k), entier(e * 100 + k)], pourquoi: `${e} unités = ${e * 100} centièmes ; ${e * 100} + ${k} = ${e * 100 + k} centièmes.` };
    }
  ];

  /* ================= Partie II : les nombres décimaux ================= */
  const P2 = [
    () => { // fraction → écriture décimale (leçon et fiche, exercice 5)
      const m = tirer(30), d = pick([10, 100, 1000].filter(x => x >= denMin(m)));
      return { consigne: 'Donne l’écriture décimale.', html: `${fd(m, d)} = {0}`, trous: [num(m, {}, { decimal: true })], pourquoi: `${ent(d)} a ${String(d).length - 1} zéro(s) : ${String(d).length - 1} chiffre(s) après la virgule. ${ent(numSur(m, d))}/${ent(d)} = ${ecr(m)}.` };
    },
    () => { // écriture décimale → fraction décimale
      const m = tirer(20), d = denMin(m);
      return { consigne: 'Écris sous forme d’une fraction décimale.', html: `${ecr(m)} = ${f(T(0), ent(d))}`, trous: [entier(numSur(m, d))], pourquoi: `${ecr(m)} a ${String(d).length - 1} chiffre(s) après la virgule : ${ent(numSur(m, d))}/${ent(d)}.`, taille: 6 };
    },
    () => { // le détective des chiffres (fiche, exercice 6)
      const m = 1000 * rand(1000, 9999) + rand(1, 999), r1 = rand(4, 6), r2 = rand(0, 3);
      return { consigne: 'Le détective des chiffres.', html: `Dans ${ecr(m, 3)} :<br>le chiffre des ${RANGS[r1]} est {0} ; le chiffre des ${RANGS[r2]} est {1} ; la partie entière est {2}.`,
        trous: [entier(chiffreRang(m, r1)), entier(chiffreRang(m, r2)), entier(Math.floor(m / 1000))], pourquoi: `Place ${ecr(m, 3)} dans le tableau de numération : ${RANGS[r1]} → ${chiffreRang(m, r1)}, ${RANGS[r2]} → ${chiffreRang(m, r2)}. La partie entière est à gauche de la virgule.`, taille: 6 };
    },
    () => { // nombre de dixièmes en tout
      const m = 1000 * rand(100, 9999) + rand(1, 9) * 100 + rand(0, 99);
      return { consigne: 'Chiffre ou nombre ?', html: `Dans ${ecr(m)}, le chiffre des dixièmes est {0}, mais le nombre de dixièmes en tout est {1}.`,
        trous: [entier(chiffreRang(m, 4)), entier(Math.floor(m / 100), { [chiffreRang(m, 4)]: 'Ça, c’est le chiffre des dixièmes. Combien de dixièmes en tout ?' })], pourquoi: `${ecr(m)} = ${ent(Math.floor(m / 100))} dixièmes et des poussières : on lit tout ce qui est à gauche du chiffre des dixièmes, lui compris.`, taille: 7 };
    },
    () => { // décomposition selon les rangs
      const m = 1000 * rand(1000, 9999) + rand(101, 999);
      const { d: di, c, mi } = chiffres(m), e = Math.floor(m / 1000);
      return { consigne: 'Complète la décomposition.', html: `${ecr(m)} = ${ent(e)} + ${f(T(0), 10)} + ${f(T(1), 100)} + ${f(T(2), '1 000')}`,
        trous: [entier(di), entier(c), entier(mi)], pourquoi: `${ecr(m)} = ${decomp(m)}.`, taille: 3 };
    },
    () => { // le chèque de Mamie (fiche, exercice 7)
      const [txt, m, piege] = pick([['quarante-deux euros et sept centimes', 42070, 42700], ['trois euros et cinquante centimes', 3500, 3050], ['cent un euros et un centime', 101010, 101100], ['douze euros et quarante-cinq centimes', 12450, 12045], ['huit euros et cinq centimes', 8050, 8500], ['vingt euros et neuf centimes', 20090, 20900]]);
      return { consigne: 'Le chèque.', html: `« ${txt[0].toUpperCase() + txt.slice(1)} » s’écrit en chiffres : {0} €`, trous: [num(m, { [piege]: 'Attention : les centimes sont des centièmes d’euro. 7 centimes = 0,07 €.' })], pourquoi: `Les centimes sont des centièmes d’euro : ${ecr(m, 2)} €.` };
    },
    () => { // lire un nombre
      const [n, lu, rep] = pick([['45,96', 'quarante-cinq unités et quatre-vingt-seize', 'centièmes'], ['3,7', 'trois unités et sept', 'dixièmes'], ['0,125', 'zéro unité et cent vingt-cinq', 'millièmes'], ['12,08', 'douze unités et huit', 'centièmes'], ['6,019', 'six unités et dix-neuf', 'millièmes'], ['50,5', 'cinquante unités et cinq', 'dixièmes']]);
      return { consigne: 'Lire un nombre décimal.', html: `${n} se lit : « ${lu} {0} ».`, trous: [mot([rep, rep.slice(0, -1)])], etiquettes: ['dixièmes', 'centièmes', 'millièmes'], pourquoi: `Le dernier chiffre de ${n} est au rang des ${rep}.`, taille: 10 };
    },
    () => { // qui suis-je ? (fiche, exercice 8)
      const e = rand(10, 99), c = rand(1, 4), d = 2 * c;
      return pick([
        { consigne: 'Qui suis-je ?', html: `Ma partie entière est ${e}. Mon chiffre des centièmes est ${c}, celui des dixièmes est le double de ${c}. Je suis {0}.`, trous: [num(e * 1000 + d * 100 + c * 10)], pourquoi: `${e} unités, ${d} dixièmes, ${c} centièmes : ${ecr(e * 1000 + d * 100 + c * 10)}.` },
        { consigne: 'Qui suis-je ?', html: `J’ai 3 chiffres après la virgule, tous égaux à ${c + 4}, et ma partie entière est zéro. Je suis {0}.`, trous: [num((c + 4) * 111)], pourquoi: `0,${c + 4}${c + 4}${c + 4}.` },
        { consigne: 'Qui suis-je ?', html: `Je m’écris ${f(T(0), '1 000')} et je suis égal à ${ecr(e * 100 + c * 100)}.`, trous: [entier(e * 100 + c * 100)], pourquoi: `${ecr(e * 100 + c * 100)} = ${ecr(e * 100 + c * 100, 3)} = ${ent(e * 100 + c * 100)}/1 000.`, taille: 6 }
      ]);
    },
    () => { // zéros inutiles
      const [a, bb, v] = pick([['2,50', '2,5', true], ['2,05', '2,5', false], ['7,0', '7', true], ['3,10', '3,1', true], ['0,08', '0,8', false], ['12,300', '12,3', true], ['4,07', '4,7', false]]);
      return { consigne: 'Vrai ou faux ?', html: `${a} = ${bb} : {0}`, trous: [vraiFaux(v)], etiquettes: ['vrai', 'faux'], pourquoi: v ? 'Les zéros à la fin de la partie décimale sont inutiles.' : 'Un zéro placé avant d’autres chiffres de la partie décimale change le rang des chiffres : il n’est pas inutile.', taille: 5 };
    }
  ];

  /* ================= Partie III : droite graduée ================= */
  const P3 = [
    () => { // lire des abscisses (fiche, exercice 9)
      const e = rand(0, 9), [i, j] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19]).slice(0, 2).sort((a, b) => a - b);
      return { consigne: 'Lis les abscisses.', html: `${droite({ debut: e * 1000, pas: 100, n: 20, labels: [0, 10, 20], points: [{ i, nom: 'A' }, { i: j, nom: 'B' }] })}Un petit intervalle vaut {0}. A : {1} &nbsp; B : {2}`,
        trous: [num(100), num(e * 1000 + i * 100), num(e * 1000 + j * 100)], pourquoi: `Entre ${e} et ${e + 1}, il y a 10 petits intervalles : 1 ÷ 10 = 0,1. A est à ${ecr(e * 1000 + i * 100)}, B à ${ecr(e * 1000 + j * 100)}.` };
    },
    () => { // zoom au centième (leçon, la règle du charpentier)
      const deb = 100 * rand(10, 59), i = rand(1, 9);
      return { consigne: 'Zoom au centième.', html: `${droite({ debut: deb, pas: 10, n: 10, points: [{ i, nom: 'P' }] })}Un petit intervalle vaut {0}. L’abscisse de P est {1}.`,
        trous: [num(10), num(deb + 10 * i, { [deb + 100 * i]: 'Ici, un petit intervalle vaut 0,01 et non 0,1 : il y a 10 intervalles entre deux dixièmes.' })], pourquoi: `Entre ${ecr(deb)} et ${ecr(deb + 100)}, 10 petits intervalles de 0,01. P est à ${i} centièmes de ${ecr(deb)} : ${ecr(deb + 10 * i)}.` };
    },
    () => ({ // vocabulaire
      consigne: 'Complète.', html: 'Sur une droite graduée, chaque point est repéré par un nombre : son {0}.',
      trous: [mot(['abscisse'])], etiquettes: ['abscisse', 'unité', 'origine', 'graduation'], pourquoi: 'L’abscisse est le nombre qui repère le point.', taille: 11
    }),
    () => { // graduation par 0,5 ou 0,2
      const [pas, n] = pick([[500, 6], [200, 10], [250, 8], [50, 10]]), e = rand(0, 5), i = rand(1, n - 1);
      const lbl = pas === 50 ? [0, n] : [0, 1000 / pas];
      return { consigne: 'Attention à la graduation !', html: `${droite({ debut: e * 1000, pas, n, labels: lbl, points: [{ i, nom: 'D' }] })}Un petit intervalle vaut {0}. L’abscisse de D est {1}.`,
        trous: [num(pas), num(e * 1000 + i * pas)], pourquoi: `On compte ${lbl[1]} petits intervalles entre ${ecr(e * 1000)} et ${ecr(e * 1000 + lbl[1] * pas)} : un intervalle vaut ${ecr(pas)}. D : ${ecr(e * 1000)} + ${i} × ${ecr(pas)} = ${ecr(e * 1000 + i * pas)}.` };
    },
    () => { // quel point ?
      const e = rand(0, 7), pts = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), noms = ['E', 'F', 'G'], k = rand(0, 2);
      return { consigne: 'Quel point ?', html: `${droite({ debut: e * 1000, pas: 100, n: 10, points: pts.map((i, j) => ({ i, nom: noms[j] })) })}Le point d’abscisse ${ecr(e * 1000 + pts[k] * 100)} est le point {0}.`,
        trous: [mot([noms[k]])], etiquettes: noms, pourquoi: `${ecr(e * 1000 + pts[k] * 100)} : ${pts[k]} dixièmes après ${e}, c’est le point ${noms[k]}.`, taille: 3 };
    },
    () => { // entre quelles graduations ? (fiche, exercice 10)
      const deb = 100 * rand(10, 49), i = rand(0, 9), m = deb + 10 * i + 5;
      return { consigne: 'La planche du charpentier.', html: `${droite({ debut: deb, pas: 10, n: 10 })}Le charpentier doit couper une planche de ${ecr(m)} m. Ce nombre est entre les graduations {0} et {1}.`,
        trous: [num(m - 5), num(m + 5)], pourquoi: `${ecr(m - 5)} = ${ecr(m - 5, 3)} < ${ecr(m)} < ${ecr(m + 5, 3)} : exactement au milieu.`, taille: 6 };
    },
    () => { // de 0 à 1, au centième
      const i = rand(1, 19) * 5;
      return { consigne: 'Une droite de 0 à 1.', html: `${droite({ debut: 0, pas: 50, n: 20, labels: [0, 10, 20], points: [{ i: i / 5, nom: 'F' }] })}L’unité est partagée en 20 : un petit intervalle vaut {0}. F a pour abscisse {1}.`,
        trous: [num(50), num(i * 10)], pourquoi: `1 ÷ 20 = 0,05. F est à ${i / 5} intervalles de 0 : ${i / 5} × 0,05 = ${ecr(i * 10)}.` };
    }
  ];

  /* ================= Partie IV : comparer, ranger, encadrer ================= */
  const paire = () => pick([
    () => { const e = rand(1, 20), a = e * 1000 + rand(1, 9) * 100; return [a, e * 1000 + rand(1, 99) * 10]; },  // 3,9 et 3,15
    () => { const e = rand(1, 20), a = e * 1000 + rand(1, 9) * 100; return [a, a + rand(1, 9)]; },              // 0,7 et 0,703
    () => { const a = tirer(15, 2); return [a, a * 1 + (Math.random() < .5 ? 0 : 1000)]; },                       // égaux ou parties entières
    () => { const e = rand(1, 9), d = rand(1, 9); return [e * 1000 + d * 10, e * 1000 + d * 100]; },             // 4,07 et 4,7
    () => { const a = rand(2, 15) * 1000 - rand(1, 99) * 10; return [a, Math.ceil(a / 1000) * 1000 + rand(1, 9) * 100]; }
  ])();
  const ecrZ = m => (Math.random() < .3 && m % 100 === 0 ? ecr(m, 2) : ecr(m));   // parfois 3,10 au lieu de 3,1
  const P4 = [
    () => {
      const L = [0, 1, 2].map(paire);
      return { consigne: 'Complète avec <, > ou =.', html: L.map(([a, b], i) => `${ecrZ(a)} {${i}} ${ecrZ(b)}`).join(' &nbsp;&nbsp; '), trous: L.map(([a, b]) => signe(a, b)), etiquettes: ['<', '>', '='],
        pourquoi: L.map(([a, b]) => `${ecr(a)} ${a < b ? '<' : a > b ? '>' : '='} ${ecr(b)}`).join(' ; ') + '. Compare les parties entières, puis les dixièmes, les centièmes…', taille: 2 };
    },
    () => { // ranger (exemples de la leçon et du karting)
      const e = rand(1, 50), v = shuffle([0, 2, 20, 22, 202, 200, 9, 90, 95, 305, 300, 3]).slice(0, 4).map(x => e * 1000 + x * (x < 10 ? 100 : x < 100 ? 10 : 1));
      const uniq = [...new Set(v)];
      if (uniq.length < 4) return P4[1]();
      const cr = Math.random() < .6, tri = uniq.slice().sort((a, b) => (cr ? a - b : b - a));
      return { consigne: `Range dans l’ordre ${cr ? 'croissant' : 'décroissant'}.`, html: tri.map((_, i) => `{${i}}`).join(cr ? ' &lt; ' : ' &gt; '), trous: tri.map(m => num(m)), etiquettes: shuffle(tri.map(m => ecr(m))),
        pourquoi: `${tri.map(m => ecr(m)).join(cr ? ' < ' : ' > ')}. Astuce : écris-les tous avec 3 chiffres après la virgule (${tri.map(m => ecr(m, 3)).join(' ; ')}).`, taille: 7 };
    },
    () => ({ // définition
      consigne: 'Complète.', html: 'Ranger dans l’ordre {0}, c’est écrire du plus petit au plus grand. Ranger dans l’ordre {1}, c’est écrire du plus grand au plus petit.',
      trous: [mot(['croissant']), mot(['décroissant'])], etiquettes: ['croissant', 'décroissant'], pourquoi: 'Croissant : ça grandit (avec <). Décroissant : ça diminue (avec >).', taille: 11
    }),
    () => { // encadrer (leçon et fiche, exercice 13)
      const m = tirer(30, 3), niv = pick([[1000, 'à l’unité'], [100, 'au dixième'], [10, 'au centième']]), inf = Math.floor(m / niv[0]) * niv[0];
      return { consigne: `Encadre ${niv[1]}.`, html: `{0} &lt; ${ecr(m)} &lt; {1}`, trous: [num(inf), num(inf + niv[0])], pourquoi: `${ecr(inf)} < ${ecr(m)} < ${ecr(inf + niv[0])} : deux nombres consécutifs ${niv[0] === 1000 ? 'entiers' : niv[0] === 100 ? 'à un chiffre après la virgule' : 'à deux chiffres après la virgule'}.`, taille: 6 };
    },
    () => { // intercaler (fiche, exercice 14)
      const [a, bb] = pick([() => { const e = rand(0, 20); return [e * 1000, e * 1000 + 1000]; }, () => { const x = tirer(10, 1); return [x, x + 100]; }, () => { const x = tirer(10, 2); return [x, x + 10]; }])();
      return { consigne: 'Intercale un nombre (n’importe lequel qui convient).', html: `${ecr(a)} &lt; {0} &lt; ${ecr(bb)}`, trous: [entre(a, bb)], pourquoi: `Par exemple ${ecr((a + bb) / 2 === Math.round((a + bb) / 2) ? (a + bb) / 2 : a + 1)}. Entre deux décimaux différents, on peut toujours en intercaler un autre.`, taille: 7 };
    },
    () => { // combien de nombres à deux chiffres après la virgule ?
      const x = tirer(20, 1);
      return { consigne: 'Toujours de la place ?', html: `Combien de nombres ayant deux chiffres après la virgule y a-t-il entre ${ecr(x)} et ${ecr(x + 100)} (exclus) ? {0}`, trous: [entier(9, { 10: 'Attention : ' + ecr(x) + ' et ' + ecr(x + 100) + ' sont exclus.', 11: 'Les deux bornes sont exclues.' })], pourquoi: `${ecr(x + 10)} ; ${ecr(x + 20)} ; … ; ${ecr(x + 90)} : 9 nombres.` };
    },
    () => { // Mia et Tom
      return pick([
        { consigne: 'Mia a-t-elle raison ?', html: 'Mia affirme : « Entre 1,99 et 2, il n’y a aucun nombre. » {0}<br>Un nombre entre 1,99 et 2 : {1}', trous: [vraiFaux(false), entre(1990, 2000)], etiquettes: ['vrai', 'faux'], pourquoi: 'Faux : par exemple 1,995 est entre 1,99 et 2.', taille: 6 },
        { consigne: 'Tom a-t-il raison ?', html: 'Lina a sauté 3,9 m et Tom 3,15 m. Tom dit : « J’ai gagné car 15 &gt; 9 ». {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: '3,9 = 3,90 et 90 centièmes > 15 centièmes : Lina a gagné.', taille: 5 }
      ]);
    },
    () => { // le Grand Prix de karting (fiche, exercice 12)
      const noms = shuffle(['Maëlys', 'Rayan', 'Zoé', 'Ilyes', 'Léon']), e = rand(45, 50);
      const t = shuffle([e * 1000 + 300, (e - 1) * 1000 + 950, e * 1000 + 30, e * 1000 + 305, (e - 1) * 1000 + 900]);
      const iMin = t.indexOf(Math.min(...t)), iMax = t.indexOf(Math.max(...t));
      return { consigne: 'Le Grand Prix de karting.', html: `<table class="dc-tab"><tr><th>Pilote</th>${noms.map(n => `<td>${n}</td>`).join('')}</tr><tr><th>Temps (s)</th>${t.map(x => `<td>${ecr(x)}</td>`).join('')}</tr></table>Le meilleur temps (pole position) est celui de {0}. Le dernier est {1}.`,
        trous: [mot([noms[iMin]]), mot([noms[iMax]])], etiquettes: noms, pourquoi: `Le meilleur temps est le plus petit : ${t.slice().sort((a, b) => a - b).map(x => ecr(x)).join(' < ')}.`, taille: 7 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 7), p4: () => serie(P4, 8) };
  C.aideSaisie = 'Tape un nombre (2,5 ou 2.5), un signe (<, >, =) ou un mot.';
})(window.MJ);
