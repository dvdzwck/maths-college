/* Exercices (type A) du chapitre 12 de 6e « Arrondi et valeur approchée d'un nombre ».
   Un exercice par grande partie de la leçon de David (I. Valeurs approchées, II. Arrondir, III. Quotients non décimaux),
   avec ses exemples et sa fiche d'exercices corrigée.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 10 = 10,0 ; 4,6 = 4,60 = 4.60 ; unités facultatives. */
(function (MJ) {
  const { rand, pick, shuffle, frac, normTexte } = MJ.U;
  const { ecr, num, mot, vraiFaux, droite } = MJ.Dec;
  const { A, RANG, defaut, exces, arrondi, suivant, avecZeros, pourquoi, tirer, retenue, milieu, quotient, arrQuotient, pourquoiQuotient, champ, champQuotient, champFraction } = MJ.Arr;
  const C = MJ.CONTENT['6e/ch12'];
  const nb = t => `<span class="rn-nb">${t}</span>`;

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const encadre = (m, p) => `${ecr(defaut(m, p))} &lt; ${ecr(m)} &lt; ${ecr(exces(m, p))}`;
  const bornes = (m, p) => [num(defaut(m, p), { [exces(m, p)]: 'À gauche, on écrit le plus petit.', [m]: 'C’est le nombre de départ.' }), num(exces(m, p), { [defaut(m, p)]: 'À droite, on écrit le plus grand.', [m]: 'C’est le nombre de départ.' })];

  /* ================= Partie I : valeurs approchées ================= */
  const P1 = [
    () => { // encadrer (leçon : 8,352)
      const p = pick([1000, 100, 10]), m = tirer(p, 12, p === 10 ? 1 : 2);
      return { consigne: `Encadre ${ecr(m)} ${A[p]}.`, html: nb(`{0} &lt; ${ecr(m)} &lt; {1}`), trous: bornes(m, p), pourquoi: `${encadre(m, p)}.`, taille: 6 };
    },
    () => { // par défaut, par excès (fiche, exercice 1)
      const p = pick([1000, 100, 10]), m = tirer(p, 25, p === 10 ? 1 : 2);
      return { consigne: `Valeurs approchées de ${ecr(m)}, ${A[p]}.`, html: `par défaut : {0}<br>par excès : {1}`, trous: [num(defaut(m, p), { [exces(m, p)]: 'Par défaut, c’est la plus petite des deux valeurs.' }), num(exces(m, p), { [defaut(m, p)]: 'Par excès, c’est la plus grande des deux valeurs.' })], pourquoi: `${encadre(m, p)} : par défaut le plus petit, par excès le plus grand.`, taille: 6 };
    },
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Quand on encadre un nombre, le plus petit des deux est la valeur approchée par {0} et le plus grand est la valeur approchée par {1}.',
      trous: [mot(['défaut']), mot(['excès'])], etiquettes: shuffle(['défaut', 'excès', 'arrondi']), pourquoi: 'Défaut : il en manque un peu. Excès : il y en a un peu trop.', taille: 8
    }),
    () => { // lecture sur une droite (fiche, exercice 2)
      const d = rand(12, 78) * 100, i = pick([2, 3, 4, 6, 7, 8]);
      return { consigne: 'Le randonneur A est sur le sentier.', html: `${droite({ debut: d, pas: 10, n: 10, points: [{ i, nom: 'A' }] })}Abscisse de A : {0}<br>Valeur approchée au dixième, par défaut : {1}, par excès : {2}`,
        trous: [num(d + i * 10, { [d + i * 100]: 'Un petit intervalle vaut 0,01.', [d + i]: 'Un petit intervalle vaut 0,01.' }), num(d), num(d + 100)], pourquoi: `Un petit intervalle vaut 0,01 : A est en ${ecr(d + i * 10)}, entre ${ecr(d)} et ${ecr(d + 100)}.`, taille: 5 };
    },
    () => { // défaut ou excès ?
      const p = pick([1000, 100, 10]), m = tirer(p, 9, p === 10 ? 1 : 2), ex = Math.random() < .5;
      return { consigne: 'Par défaut ou par excès ?', html: `${A[p].replace(/^./, c => c.toUpperCase())}, ${ecr(ex ? exces(m, p) : defaut(m, p))} est la valeur approchée de ${ecr(m)} par {0}.`, trous: [mot([ex ? 'excès' : 'défaut'])], etiquettes: ['défaut', 'excès'], pourquoi: `${encadre(m, p)}.`, taille: 8 };
    },
    () => { // à quelle précision ?
      const p = pick([1000, 100, 10]), m = tirer(10, 9, 1);
      return { consigne: 'À quelle précision ?', html: `${nb(encadre(m, p))}<br>C’est un encadrement {0}.`, trous: [mot([A[p]])], etiquettes: [1000, 100, 10].map(x => A[x]), pourquoi: `Les deux bornes se suivent ${p === 1000 ? 'de 1 en 1 : à l’unité' : p === 100 ? 'de 0,1 en 0,1 : au dixième' : 'de 0,01 en 0,01 : au centième'}.`, taille: 12 };
    },
    () => { // mesures
      const [t, u, p] = pick([['Le sac à dos de Siffle pèse', 'kg', 100], ['Le bâton de marche mesure', 'm', 10], ['L’étape du jour fait', 'km', 1000], ['La gourde pleine pèse', 'kg', 100]]), m = p === 10 ? 1000 + rand(11, 48) * 10 + rand(1, 9) : tirer(p, 9, 2);
      return { consigne: `Encadre ${A[p]}.`, html: `${t} ${ecr(m)} ${u} : c’est entre {0} ${u} et {1} ${u}.`, trous: bornes(m, p), pourquoi: `${encadre(m, p)}.`, taille: 5 };
    },
    () => { // vrai ou faux
      const p = pick([100, 10]), m = tirer(p, 9, 1), v = Math.random() < .5, ex = Math.random() < .5, x = (ex === v) ? exces(m, p) : defaut(m, p);
      return { consigne: 'Vrai ou faux ?', html: `${ecr(x)} est la valeur approchée par ${ex ? 'excès' : 'défaut'} de ${ecr(m)}, ${A[p]}. {0}`, trous: [vraiFaux(v)], etiquettes: ['vrai', 'faux'], pourquoi: `${encadre(m, p)} : par défaut ${ecr(defaut(m, p))}, par excès ${ecr(exces(m, p))}.`, taille: 6 };
    }
  ];

  /* ================= Partie II : arrondir ================= */
  const P2 = [
    () => { // sur la droite graduée (leçon)
      const e = rand(2, 12), i = rand(1, 4), j = rand(6, 9), S = shuffle([i, j]);
      return { consigne: 'Le refuge le plus proche.', html: `${droite({ debut: e * 1000, pas: 100, n: 10, labels: [0, 5, 10], points: [{ i: S[0], nom: 'A' }, { i: S[1], nom: 'B' }] })}Arrondi à l’unité de l’abscisse de A : {0}, de B : {1}`,
        trous: S.map(x => champ(e * 1000 + x * 100, 1000)), pourquoi: `A est en ${ecr(e * 1000 + S[0] * 100)}, plus proche de ${S[0] < 5 ? e : e + 1}. B est en ${ecr(e * 1000 + S[1] * 100)}, plus proche de ${S[1] < 5 ? e : e + 1}.`, taille: 4 };
    },
    () => { // à l'unité (fiche, exercice 3)
      const L = shuffle([tirer(1000, 20, 1), tirer(1000, 9, 2), rand(1, 9) * 1000 + pick([499, 495, 448]), rand(1, 12) * 1000 + 500, rand(2, 9) * 10000 - 300, rand(100, 140) * 1000 + 90]).slice(0, 3);
      return { consigne: 'Arrondis à l’unité.', html: L.map((m, i) => nb(`${ecr(m)} → {${i}}`)).join('<br>'), trous: L.map(m => champ(m, 1000)), pourquoi: `Regarde le chiffre des dixièmes : ${L.map(m => `${ecr(m)} → ${ecr(arrondi(m, 1000))}`).join(' ; ')}.`, taille: 5 };
    },
    () => { // au dixième, au centième (fiche, exercice 4)
      const m = tirer(10, 20, 1);
      return { consigne: `Arrondis ${ecr(m)}.`, html: 'au dixième : {0}<br>au centième : {1}', trous: [champ(m, 100), champ(m, 10)], pourquoi: `Pour le dixième, on regarde ${suivant(m, 100)} : ${avecZeros(arrondi(m, 100), 100)}. Pour le centième, on regarde ${suivant(m, 10)} : ${avecZeros(arrondi(m, 10), 10)}.`, taille: 6 };
    },
    () => ({ // la méthode
      consigne: 'Complète la méthode.', html: 'Si le chiffre suivant vaut 0, 1, 2, 3 ou 4, je garde la valeur par {0}. S’il vaut 5, 6, 7, 8 ou 9, je prends la valeur par {1}.',
      trous: [mot(['défaut']), mot(['excès'])], etiquettes: shuffle(['défaut', 'excès']), pourquoi: 'Avant 5, on est plus proche de la valeur par défaut. À partir de 5, on prend la valeur par excès.', taille: 8
    }),
    () => { // le chiffre qui décide (leçon : 25,638)
      const m = 1000 * rand(11, 39) + pick([274, 638, 482, 716, 359, 825, 941, 563]), p = pick([1000, 100, 10]);
      return { consigne: `Arrondis ${ecr(m)} ${A[p]}.`, html: `Le chiffre que je regarde est {0}.<br>L’arrondi est {1}.`, trous: [num(suivant(m, p) * 1000, { [Math.floor(m / p) % 10 * 1000]: `C’est le chiffre des ${RANG[p]}. Regarde celui juste à sa droite.` }), champ(m, p)], pourquoi: pourquoi(m, p), taille: 5 };
    },
    () => { // entiers (leçon : 3 846)
      const n = rand(1100, 9899), [p, q] = pick([[10000, 100000], [100000, 1000000], [10000, 1000000]]), m = n * 1000;
      if (n % 10 === 0 || n % 100 === 0) return P2[5]();
      return { consigne: `Arrondis ${ecr(m)}.`, html: `${A[p]} : {0}<br>${A[q]} : {1}`, trous: [champ(m, p), champ(m, q)], pourquoi: `On regarde le chiffre suivant (${suivant(m, p)}, puis ${suivant(m, q)}) et on remplace par des zéros : ${ecr(arrondi(m, p))} et ${ecr(arrondi(m, q))}.`, taille: 6 };
    },
    () => { // grands nombres de la leçon et de la fiche
      const [t, n, p, u] = pick([['48 762 spectateurs ont assisté au match.', 48762, 1000, 'spectateurs'], ['La Tour Eiffel mesure 330 m.', 330, 100, 'm'], ['Lyon compte 522 250 habitants.', 522250, 1000, 'habitants'], ['La Lune est à 384 400 km de la Terre.', 384400, 1000, 'km'], ['Le parc a reçu 12 674 randonneurs cet été.', 12674, 100, 'randonneurs'], ['Le mont Blanc mesure 4 806 m.', 4806, 100, 'm']]);
      return { consigne: `Arrondis ${A[p * 1000]}.`, html: `${t}<br>C’est environ {0} ${u}.`, trous: [champ(n * 1000, p * 1000)], pourquoi: pourquoi(n * 1000, p * 1000), taille: 8 };
    },
    () => { // au centime (leçon : le prix à la pompe)
      const m = 1000 + rand(60, 98) * 10 + rand(1, 9);
      return { consigne: 'Le prix à la pompe.', html: `Le litre de carburant coûte ${ecr(m, 3)} €. Pour un litre, on paie {0} € (au centime près).`, trous: [champ(m, 10)], pourquoi: `Un centime, c’est un centième d’euro. ${pourquoi(m, 10)}`, taille: 6 };
    },
    () => { // les retenues
      const [m, p] = retenue();
      return { consigne: 'Attention aux retenues !', html: `L’arrondi ${A[p]} de ${ecr(m)} est {0}.`, trous: [champ(m, p)], pourquoi: pourquoi(m, p), taille: 6 };
    },
    () => { // exactement au milieu
      const p = pick([1000, 100]), m = p === 1000 ? rand(1, 19) * 1000 + 500 : milieu(100);
      return { consigne: 'Exactement au milieu.', html: `${ecr(m)} est exactement au milieu de ${ecr(defaut(m, p))} et ${ecr(exces(m, p))}. Par convention, son arrondi ${A[p]} est {0}.`, trous: [champ(m, p)], pourquoi: `Au milieu, on choisit la valeur par excès : ${avecZeros(arrondi(m, p), p)}.`, taille: 5 };
    },
    () => pick([ // vrai ou faux (fiche, exercice 7)
      { consigne: 'Vrai ou faux ?', html: 'L’arrondi au dixième de 2,96 est 2,10. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Faux : c’est 3 (ou 3,0). Quand on ajoute un dixième à 2,9, on obtient 3,0.', taille: 6 },
      { consigne: 'Vrai ou faux ?', html: 'L’arrondi à l’unité de 12,5 est 13. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'Vrai : au milieu, on prend la valeur par excès.', taille: 6 },
      { consigne: 'Vrai ou faux ?', html: '4,47 s’arrondit à 4,5 au dixième, donc à 5 à l’unité. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Faux : le chiffre des dixièmes de 4,47 est 4, donc son arrondi à l’unité est 4. On n’arrondit pas deux fois !', taille: 6 }
    ]),
    () => { // qui suis-je ? (fiche, exercice 6)
      const e = rand(2, 9), d = pick([1, 2, 3, 4, 6, 7, 8, 9]), m = (d < 5 ? e * 1000 : (e - 1) * 1000) + d * 100;
      return { consigne: 'Qui suis-je ?', html: `J’ai un seul chiffre après la virgule. Mon arrondi à l’unité est ${e} et mon chiffre des dixièmes est ${d}. Je suis {0}.`, trous: [num(m, { [m + (d < 5 ? -1000 : 1000)]: `Son arrondi à l’unité serait ${d < 5 ? e - 1 : e + 1}.` })], pourquoi: `${ecr(m)} : ${d} ${d < 5 ? '&lt; 5, par défaut' : '≥ 5, par excès'}, on trouve bien ${e}.`, taille: 5 };
    }
  ];

  /* ================= Partie III : quotients non décimaux ================= */
  const signeEnv = env => ({
    rep: env ? '≈' : '=',
    check: s => {
      const t = String(s).trim(), n = normTexte(s), x = t === '≈' || t === '~' || /environ/.test(n) ? '≈' : t === '=' || /^egal/.test(n) ? '=' : null;
      if (!x) return { ok: false, msg: 'Réponds avec = ou ≈.' };
      return x === (env ? '≈' : '=') ? { ok: true } : { ok: false, msg: env ? 'La division ne s’arrête jamais : ce n’est pas la valeur exacte.' : 'Ici la division s’arrête : la valeur est exacte.' };
    }
  });
  const P3 = [
    () => { // le partage (leçon : la pizza ; fiche : l'addition)
      const [a, b, q] = pick([[10, 3, 'une pizza'], [20, 3, 'un pique-nique'], [50, 3, 'une nuit au refuge'], [25, 6, 'des sandwichs'], [10, 6, 'une tarte'], [100, 7, 'une addition'], [40, 9, 'des goûters']]);
      return { consigne: 'Arrondis au centime.', html: `${b} amis partagent ${q} à ${a} €.<br>${nb(`${a} ÷ ${b} = ${quotient(a, b).t}`)}<br>Chacun paie environ {0} €.`, trous: [champQuotient(a, b, 10)], pourquoi: pourquoiQuotient(a, b, 10), taille: 6 };
    },
    () => { // fractions et arrondis (fiche, exercice 9)
      const [a, b] = pick([[1, 3], [2, 3], [5, 6], [22, 7], [50, 9], [20, 7], [4, 3], [7, 9]]), p = pick([10, 10, 100]);
      return { consigne: `Donne l’arrondi ${A[p]}.`, html: `${frac(a, b)} = ${quotient(a, b).t}<br>${frac(a, b)} ≈ {0}`, trous: [champQuotient(a, b, p)], pourquoi: pourquoiQuotient(a, b, p), taille: 6 };
    },
    () => { // = ou ≈ ?
      const [[a, b], [c, d]] = [pick([[1, 3], [2, 3], [10, 3], [5, 6]]), pick([[1, 2], [3, 4], [7, 2], [1, 4], [9, 5]])], L = shuffle([[a, b, arrQuotient(a, b, 10), true], [c, d, c * 1000 / d, false]]);
      return { consigne: 'Valeur exacte ou arrondie ? Place = ou ≈.', html: L.map(([x, y, m], i) => nb(`${frac(x, y)} {${i}} ${ecr(m)}`)).join('<br>'), trous: L.map(x => signeEnv(x[3])), etiquettes: ['=', '≈'], pourquoi: `${c} ÷ ${d} = ${ecr(c * 1000 / d)} tombe juste. ${a} ÷ ${b} = ${quotient(a, b).t} ne s’arrête jamais.`, taille: 3 };
    },
    () => ({ // la propriété
      consigne: 'Complète la propriété.', html: 'Certains quotients ne sont pas des nombres {0} : leur division ne s’arrête jamais. On les écrit avec une {1}, et on utilise leur valeur {2} pour calculer.',
      trous: [mot(['décimaux', 'décimal']), mot(['fraction']), mot(['arrondie', 'arrondi', 'approchée'])], etiquettes: shuffle(['décimaux', 'fraction', 'arrondie', 'entiers']), pourquoi: 'Par exemple 10/3 = 3,333… ≈ 3,33.', taille: 10
    }),
    () => { // décimal ou pas ?
      const [a, b] = pick([[10, 3], [10, 4], [7, 2], [2, 3], [5, 6], [9, 5], [6, 4], [4, 9]]), q = quotient(a, b);
      return { consigne: 'Est-ce un nombre décimal ?', html: `${nb(`${a} ÷ ${b} = ${q.t}`)}<br>Le quotient de ${a} par ${b} est-il un nombre décimal ? {0}`, trous: [{ ...vraiFaux(q.fini), rep: q.fini ? 'oui' : 'non' }], etiquettes: ['oui', 'non'], pourquoi: q.fini ? `Oui : la division s’arrête, ${a} ÷ ${b} = ${q.t}.` : 'Non : la division ne s’arrête jamais.', taille: 5 };
    },
    () => { // π
      const p = pick([10, 100, 1000]);
      return { consigne: 'Le nombre π.', html: `π = 3,14159…<br>Arrondi ${A[p]} : π ≈ {0}`, trous: [champ(3141, p)], pourquoi: `Le chiffre des ${RANG[p / 10]} est ${suivant(3141, p)} : π ≈ ${ecr(arrondi(3141, p))}.`, taille: 5 };
    },
    () => { // le ruban (fiche, exercice 10)
      const [a, b] = pick([[2, 3], [4, 3], [5, 3], [5, 6], [8, 3]]);
      return { consigne: 'Valeur exacte et valeur arrondie.', html: `On coupe une corde de ${a} m en ${b} morceaux identiques.<br>Longueur exacte d’un morceau : {0} m (une fraction)<br>${nb(`${a} ÷ ${b} = ${quotient(a, b).t}`)}, donc environ {1} m, au centimètre près.`, trous: [champFraction(a, b), champQuotient(a, b, 10)], pourquoi: `La valeur exacte est ${a}/${b}. Un centimètre, c’est un centième de mètre : ${ecr(arrQuotient(a, b, 10))} m.`, taille: 6 };
    },
    () => { // le reste qui revient
      const [a, b] = pick([[10, 3], [1, 3], [2, 3], [4, 9], [20, 3]]), d = quotient(a, b).t.slice(-2, -1);
      return { consigne: 'Une division sans fin.', html: `${nb(`${a} ÷ ${b} = ${quotient(a, b, 3).t}`)}<br>Le chiffre {0} se répète à l’infini.`, trous: [num(d * 1000)], pourquoi: `Le même reste revient toujours, donc le même chiffre aussi : ${quotient(a, b, 6).t}`, taille: 3 };
    },
    () => ({ consigne: 'Lire le symbole ≈.', html: 'Dans 1/3 ≈ 0,33, le symbole ≈ se lit « {0} à ».', trous: [mot(['environ égal', 'environ égale'])], etiquettes: ['égal', 'environ égal', 'inférieur'], pourquoi: '0,33 n’est pas la valeur exacte de 1/3 : on lit « environ égal à ».', taille: 13 })
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 10), p3: () => serie(P3, 8) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre, avec une virgule si besoin (4,6 ou 4,60).';
})(window.MJ);
