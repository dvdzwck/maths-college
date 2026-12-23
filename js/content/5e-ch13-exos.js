/* Exercices (type A) du chapitre 13 de 5e « Découvrir les nombres décimaux relatifs ».
   Un exercice par grande partie de la leçon de David (I. Nombres relatifs, II. Droite graduée, III. Comparer, IV. Plan),
   avec ses exemples et sa fiche d'exercices corrigée.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : −2,5 = -2.5 = −2,50 = « moins 2,5 » ; +3 = 3 ; unités facultatives. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { droite } = MJ.Dec;
  const { ecr, plus, co, cpl, nb, comp, entre, sgn, mot, pourquoiComp, plan } = MJ.Rel;
  const C = MJ.CONTENT['5e/ch13'];

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const nz = (a, z) => { let v; do { v = rand(a, z); } while (!v); return v; };
  const deci = () => pick([rand(1, 15) * 1000, rand(1, 9) * 1000 + rand(1, 9) * 100, rand(1, 9) * 100, rand(1, 9) * 1000 + rand(1, 9) * 10]);   // positif
  const vf = (v, msg) => mot(v ? ['vrai', 'oui'] : ['faux', 'non'], { [v ? 'faux' : 'vrai']: msg || '' });
  const OPP = 'Même distance à zéro, signes contraires.';

  /* ================= Partie I : les nombres relatifs ================= */
  const P1 = [
    () => { // fiche, exercice 1
      const [[a, m], [c, n]] = shuffle(C.SITU).slice(0, 2).map(g => g());
      return { consigne: 'Traduis par un nombre relatif.', html: `${a} {0}<br>${c} {1}`, trous: [nb(m), nb(n)], pourquoi: `Sous zéro, sous la mer, avant J.-C. ou découvert : négatif. On écrit ${ecr(m)} et ${ecr(n)}.`, taille: 6 };
    },
    () => { // fiche, exercice 2
      const m = deci() * pick([-1, -1, 1]);
      return { consigne: 'La carte d’identité du nombre.', html: `Pour ${plus(m)} :<br>signe : {0}<br>distance à zéro : {1}<br>opposé : {2}`, trous: [sgn(m), nb(Math.abs(m), { [-Math.abs(m)]: 'Une distance n’est jamais négative.' }), nb(-m)], pourquoi: `${plus(m)} a pour signe ${m < 0 ? '−' : '+'}, pour distance à zéro ${ecr(Math.abs(m))} et pour opposé ${ecr(-m)}.`, taille: 5 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'Un nombre relatif est formé d’un {0} (+ ou −) et d’une {1}.', trous: [mot(['signe']), mot(['distance à zéro'])], etiquettes: shuffle(['signe', 'distance à zéro', 'virgule']), pourquoi: '−7,5 : son signe est − et sa distance à zéro est 7,5.', taille: 14 }),
    () => ({ consigne: 'Complète la définition.', html: 'Deux nombres relatifs sont opposés s’ils ont la même {0} et des {1} contraires.', trous: [mot(['distance à zéro']), mot(['signes', 'signe'])], etiquettes: shuffle(['signes', 'distance à zéro', 'nombres']), pourquoi: '5 et −5 sont à la même distance de zéro, mais de part et d’autre.', taille: 14 }),
    () => { // positif ou négatif
      const [a, c] = shuffle([-deci(), deci()]), w = m => (m < 0 ? ['négatif', 'negatif'] : ['positif']);
      return { consigne: 'Positif ou négatif ?', html: `${ecr(a)} est un nombre {0}.<br>${ecr(c)} est un nombre {1}.`, trous: [mot(w(a)), mot(w(c))], etiquettes: ['positif', 'négatif'], pourquoi: 'Avec le signe −, le nombre est négatif. Sans signe, il est positif : on a omis le +.', taille: 9 };
    },
    () => { // trois opposés
      const L = shuffle([deci(), -deci(), pick([0, -deci()])]);
      return { consigne: 'Donne les opposés.', html: L.map((m, i) => `L’opposé de ${ecr(m)} est {${i}}.`).join('<br>'), trous: L.map(m => nb(-m, m ? { [m]: 'C’est le même nombre : change son signe.' } : {})), pourquoi: `${OPP}${L.includes(0) ? ' L’opposé de 0 est 0.' : ''}`, taille: 6 };
    },
    () => { // retrouver le nombre
      const m = deci(), n = Math.random() < .7;
      return { consigne: 'Qui suis-je ?', html: `Mon signe est ${n ? '−' : '+'} et ma distance à zéro est ${ecr(m)}. Je suis {0} et mon opposé est {1}.`, trous: [nb(n ? -m : m), nb(n ? m : -m)], pourquoi: `Le signe, puis la distance à zéro : ${ecr(n ? -m : m)}. Son opposé est ${ecr(n ? m : -m)}.`, taille: 6 };
    },
    () => { // vrai ou faux
      const k = rand(2, 9), [t, v, w] = pick([
        [`+${k} et ${k} sont le même nombre.`, true, 'On peut omettre le signe +.'], [`La distance à zéro de −${k} est −${k}.`, false, `Une distance n’est jamais négative : c’est ${k}.`],
        ['0 est à la fois positif et négatif.', true, 'Et 0 n’a pas de signe.'], [`−${k} et ${k} ont la même distance à zéro.`, true, 'Ce sont deux nombres opposés.'],
        [`L’opposé de −${k} est un nombre négatif.`, false, `L’opposé de −${k} est ${k}, un nombre positif.`]
      ]);
      return { consigne: 'Vrai ou faux ?', html: `${t} {0}`, trous: [vf(v)], etiquettes: ['vrai', 'faux'], pourquoi: w, taille: 5 };
    },
    () => { // deux nombres pour une distance
      const m = deci();
      return { consigne: 'Deux réponses !', html: `Deux nombres ont pour distance à zéro ${ecr(m)}. Le négatif est {0} et le positif est {1}.`, trous: [nb(-m), nb(m)], pourquoi: `${ecr(-m)} et ${ecr(m)} sont opposés : un de chaque côté de zéro.`, taille: 6 };
    },
    () => { // l'iceberg
      const h = rand(2, 9), p = rand(11, 40);
      return { consigne: 'L’iceberg de Flocon.', html: `Le sommet de l’iceberg est à ${h} m au-dessus de la mer : altitude {0} m.<br>Sa pointe est à ${p} m sous la mer : altitude {1} m.`, trous: [nb(h * 1000), nb(-p * 1000)], pourquoi: `Le niveau de la mer est l’altitude 0. Au-dessus : ${h}. Au-dessous : −${p}.`, taille: 5 };
    }
  ];

  /* ================= Partie II : droite graduée ================= */
  const L2 = 460;   // largeur des droites : les nombres restent lisibles sur un téléphone
  const deuxI = (n, z, k = 1) => { let a, c; do { a = rand(0, z - 1); c = rand(z + 1, n); } while (a === z - k || c === z + k); return [a, c]; };
  const P2 = [
    () => { // graduation de 1 en 1
      const [i, j] = deuxI(12, 6);
      return { consigne: 'Lis les abscisses.', html: `${droite({ debut: -6000, pas: 1000, n: 12, labels: [6, 7], largeur: L2, points: [{ i, nom: 'A' }, { i: j, nom: 'B' }] })}A({0}) &emsp; B({1})`, trous: [nb((i - 6) * 1000), nb((j - 6) * 1000)], pourquoi: `Une graduation vaut 1. À gauche de 0, c’est négatif : A(${co(i - 6)}). À droite, c’est positif : B(${co(j - 6)}).`, taille: 4 };
    },
    () => { // demi-unités (fiche, exercice 3)
      const [i, j] = deuxI(12, 6, 2);
      return { consigne: 'Deux graduations pour une unité.', html: `${droite({ debut: -3000, pas: 500, n: 12, labels: [6, 8], largeur: L2, points: [{ i, nom: 'C' }, { i: j, nom: 'D' }] })}C({0}) &emsp; D({1})`, trous: [nb((i - 6) * 500, { [(i - 6) * 1000]: 'Une graduation ne vaut pas 1 ici.' }), nb((j - 6) * 500, { [(j - 6) * 1000]: 'Une graduation ne vaut pas 1 ici.' })], pourquoi: `1 ÷ 2 = 0,5 : une graduation vaut 0,5. C(${ecr((i - 6) * 500)}) et D(${ecr((j - 6) * 500)}).`, taille: 5 };
    },
    () => { // graduation plus fine (fiche, exercice 4)
      const n5 = pick([[200, 5], [250, 4]]), [p, k] = n5; let i; do { i = rand(0, 5); } while (i === 6 - k);
      return { consigne: 'Une graduation plus fine.', html: `${droite({ debut: -6 * p, pas: p, n: 12, labels: [6 - k, 6], largeur: L2, points: [{ i, nom: 'F' }] })}Une graduation vaut {0}, donc F({1}).`, trous: [nb(p), nb((i - 6) * p)], pourquoi: `Entre −1 et 0, il y a ${k} intervalles : 1 ÷ ${k} = ${ecr(p)}. F est à gauche de 0 : ${ecr((i - 6) * p)}.`, taille: 5 };
    },
    () => { // entre deux négatifs
      const e = rand(1, 7), i = rand(1, 9), m = -(e + 1) * 1000 + i * 100;
      return { consigne: 'Le zoom, sans le zéro.', html: `${droite({ debut: -(e + 1) * 1000, pas: 100, n: 10, labels: [0, 10], largeur: L2, points: [{ i, nom: 'G' }] })}Une graduation vaut {0}, donc G({1}).`, trous: [nb(100), nb(m, { [-(e * 1000 + i * 100)]: 'Vers la droite, les nombres augmentent : ils se rapprochent de zéro.', [-((e + 1) * 1000 + i * 100)]: `G est entre −${e + 1} et −${e}.` })], pourquoi: `10 intervalles pour 1 unité : 0,1. En partant de −${e} vers la gauche, on compte ${10 - i} graduation${10 - i > 1 ? 's' : ''} : G(${ecr(m)}).`, taille: 5 };
    },
    () => { // points d'abscisses opposées (leçon)
      const a = rand(2, 5), c = pick([1, 2, 3, 4, 5].filter(x => x !== a)), P = shuffle([-a, a, -c]), N = ['E', 'F', 'G'], k = P.indexOf(-a), l = P.indexOf(a);
      const deuxNoms = { check: s => ({ ok: [N[k], N[l]].includes(String(s).trim().toUpperCase()) }) };
      return { consigne: 'Les points opposés.', html: `${droite({ debut: -6000, pas: 1000, n: 12, labels: [6, 7], largeur: L2, points: P.map((x, i) => ({ i: x + 6, nom: N[i] })) })}Les points dont les abscisses sont opposées sont {0} et {1}.`,
        trous: [{ rep: N[k], ...deuxNoms }, { rep: N[l], ...deuxNoms }], etiquettes: N,
        verifier: v => { const V = v.map(s => String(s).trim().toUpperCase()), ok = V.map(s => [N[k], N[l]].includes(s)); if (V[0] === V[1]) ok[1] = false; return ok.map(o => ({ ok: o, msg: o ? '' : 'Cherche deux points à la même distance de zéro, un de chaque côté.' })); },
        pourquoi: `${N[k]}(−${a}) et ${N[l]}(${a}) sont à la même distance de zéro.`, taille: 3 };
    },
    () => { // vocabulaire
      return pick([
        { consigne: 'Complète.', html: 'Le nombre qui repère un point sur une droite graduée est son {0}.', trous: [mot(['abscisse'])], etiquettes: ['abscisse', 'origine', 'opposé'], pourquoi: 'On note A(−4,5) : l’abscisse de A est −4,5.', taille: 10 },
        { consigne: 'Complète.', html: 'Les nombres positifs sont à {0} de l’origine, les nombres négatifs sont à {1}.', trous: [mot(['droite']), mot(['gauche'])], etiquettes: ['gauche', 'droite'], pourquoi: 'De gauche à droite, les nombres augmentent.', taille: 8 },
        { consigne: 'Complète.', html: 'Le point d’abscisse 0 est l’{0} de la droite graduée.', trous: [mot(['origine'])], etiquettes: ['origine', 'abscisse', 'opposé'], pourquoi: 'On compte à partir de l’origine, vers la gauche ou vers la droite.', taille: 10 }
      ]);
    },
    () => { // la frise (leçon)
      const p = pick([100, 500]); const i = rand(0, 4);
      return { consigne: 'La frise chronologique.', html: `${droite({ debut: -6 * p * 1000, pas: p * 1000, n: 12, labels: [6, 8], largeur: L2, points: [{ i, nom: 'H' }] })}Une graduation vaut {0} ans. L’événement H est repéré par {1}.`, trous: [nb(p * 1000), nb((i - 6) * p * 1000)], pourquoi: `${ecr(2 * p * 1000)} ÷ 2 = ${p}. H est ${6 - i} graduations avant l’an 0 : ${ecr((i - 6) * p * 1000)}.`, taille: 6 };
    },
    () => { // quel point ?
      const I = shuffle([-5, -4, -3, -2, -1]).slice(0, 2), P = shuffle([I[0], -I[0], I[1]]), N = ['K', 'L', 'M'], x = pick(P), k = P.indexOf(x);
      return { consigne: 'Quel point ?', html: `${droite({ debut: -3000, pas: 500, n: 12, labels: [6, 8], largeur: L2, points: P.map((y, i) => ({ i: y + 6, nom: N[i] })) })}Le point d’abscisse ${ecr(x * 500)} est le point {0}.`, trous: [mot([N[k]], { [N[P.indexOf(-x)] || '']: 'Regarde de quel côté de zéro il se trouve.' })], etiquettes: N, pourquoi: `Une graduation vaut 0,5 : on compte ${Math.abs(x)} graduation${Math.abs(x) > 1 ? 's' : ''} à ${x < 0 ? 'gauche' : 'droite'} de 0.`, taille: 3 };
    }
  ];

  /* ================= Partie III : comparer ================= */
  const paire = t => {
    const a = rand(1, 9), d = rand(1, 8);
    return [
      [-a * 1000, rand(0, 9) * 1000 + 1000],                                   // −4 et 3
      [-(a + d) * 1000, -a * 1000],                                           // −7 et −2
      [0, -a * 100],                                                          // 0 et −0,1
      [-a * 1000 - d * 100, -a * 1000 - (d + 1) * 100],                       // −3,2 et −3,5
      [-a * 1000 - d * 100, -a * 1000 - d * 10],                              // −2,3 et −2,03
      [a * 1000 + d * 100, a * 1000 + d * 10]                                 // 4,2 et 4,02
    ][t];
  };
  const P3 = [
    () => { // trois comparaisons (fiche, exercice 6)
      const L = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3).map(t => (Math.random() < .5 ? paire(t) : paire(t).reverse()));
      return { consigne: 'Complète par < ou >.', html: L.map(([a, b], i) => `<span class="bq-nb">${ecr(a)} {${i}} ${ecr(b)}</span>`).join(' &emsp; '), trous: L.map(([a, b]) => comp(a, b)), etiquettes: ['<', '>'], pourquoi: L.map(([a, b]) => pourquoiComp(a, b)).join('<br>'), taille: 2 };
    },
    () => { // deux négatifs
      const [a, b] = shuffle(paire(pick([1, 3, 4])));
      return { consigne: 'Deux nombres négatifs.', html: `La plus grande distance à zéro est celle de {0}.<br>Donc le plus petit des deux nombres ${ecr(a)} et ${ecr(b)} est {1}.`, trous: [nb(Math.min(a, b)), nb(Math.min(a, b))], etiquettes: [ecr(a), ecr(b)], pourquoi: pourquoiComp(a, b), taille: 6 };
    },
    () => pick([ // propriétés
      { consigne: 'Complète la propriété.', html: 'Un nombre négatif est toujours plus {0} qu’un nombre positif.', trous: [mot(['petit'])], etiquettes: ['petit', 'grand'], pourquoi: 'Il est à gauche sur la droite graduée.', taille: 7 },
      { consigne: 'Complète la propriété.', html: 'Si deux nombres sont négatifs, le plus petit est celui qui a la plus {0} distance à zéro.', trous: [mot(['grande', 'grand'])], etiquettes: ['petite', 'grande'], pourquoi: '−15 &lt; −8 : −15 est plus loin de zéro.', taille: 8 },
      { consigne: 'Complète la propriété.', html: 'Si deux nombres sont positifs, le plus petit est celui qui a la plus {0} distance à zéro.', trous: [mot(['petite', 'petit'])], etiquettes: ['petite', 'grande'], pourquoi: '4,05 &lt; 4,2 : 4,05 est plus près de zéro.', taille: 8 },
      { consigne: 'Complète la propriété.', html: 'Sur une droite graduée, de gauche à droite, les nombres sont rangés dans l’ordre {0}.', trous: [mot(['croissant'])], etiquettes: ['croissant', 'décroissant'], pourquoi: 'Vers la droite, les nombres augmentent.', taille: 11 }
    ]),
    () => { // ranger (fiche, exercice 8)
      const a = rand(2, 6), L = shuffle([-a * 1000, -a * 1000 - 500, (a + 1) * 1000, 0, -500, 1500, -(a + 4) * 1000]).slice(0, 5), cr = Math.random() < .6, S = L.slice().sort((x, y) => (cr ? x - y : y - x));
      return { consigne: `Range dans l’ordre ${cr ? 'croissant' : 'décroissant'}.`, html: S.map((_, i) => `{${i}}`).join(cr ? ' &lt; ' : ' &gt; '), trous: S.map(m => nb(m)), etiquettes: shuffle(S).map(m => ecr(m)), pourquoi: `${S.map(m => ecr(m)).join(cr ? ' &lt; ' : ' &gt; ')}. ${cr ? 'Du plus petit au plus grand.' : 'Du plus grand au plus petit.'}`, taille: 5 };
    },
    () => { // records de froid (fiche, exercice 7)
      const V = shuffle([['Paris', -23900], ['Moscou', -42100], ['Antarctique', -89200], ['Montréal', -37800], ['Marseille', -16800], ['Sibérie', -67800]]).slice(0, 4), S = V.slice().sort((x, y) => x[1] - y[1]);
      return { consigne: 'Les records de froid.', html: `<table class="bq-tab"><tr>${V.map(v => `<th>${v[0]}</th>`).join('')}</tr><tr>${V.map(v => `<td>${ecr(v[1])} °C</td>`).join('')}</tr></table>Le lieu le plus froid : {0}. Le moins froid : {1}.`, trous: [mot([S[0][0]]), mot([S[3][0]])], etiquettes: V.map(v => v[0]), pourquoi: `${S.map(v => ecr(v[1])).join(' &lt; ')}.`, taille: 11 };
    },
    () => { // qui suis-je ? (fiche, exercice 9)
      const a = rand(2, 8), [t, m, w] = pick([
        [`Je suis un entier négatif compris entre −${a + 1},5 et −${a},2.`, -(a + 1), `−${a + 1},5 &lt; −${a + 1} &lt; −${a},2.`],
        [`Je suis le plus grand entier strictement inférieur à −${a},3.`, -(a + 1), `−${a + 1} &lt; −${a},3 &lt; −${a} : plus petit, c’est plus à gauche.`],
        [`Ma distance à zéro est ${a} et je suis inférieur à 1.`, -a, `${a} ou −${a} ; seul −${a} est inférieur à 1.`],
        [`Je suis le plus petit entier dont la distance à zéro est inférieure à ${a + 1}.`, -a, `Distances possibles : de 0 à ${a}. Le plus petit est le plus à gauche : −${a}.`]
      ]);
      return { consigne: 'Qui suis-je ?', html: `${t} Je suis {0}.`, trous: [nb(m * 1000)], pourquoi: w, taille: 4 };
    },
    () => { // encadrer
      const e = rand(1, 9), m = -(e * 1000 + rand(1, 9) * 100);
      return { consigne: 'Encadre par deux entiers qui se suivent.', html: `{0} &lt; ${ecr(m)} &lt; {1}`, trous: [nb(-(e + 1) * 1000, { [-e * 1000]: 'Le plus petit s’écrit à gauche.' }), nb(-e * 1000, { [-(e + 1) * 1000]: 'Le plus grand s’écrit à droite.' })], pourquoi: `−${e + 1} &lt; ${ecr(m)} &lt; −${e} : −${e + 1} est plus loin de zéro, donc plus petit.`, taille: 4 };
    },
    () => { // intercaler
      const e = rand(0, 8), [a, b] = pick([[-(e + 1) * 1000, -e * 1000], [-(e + 2) * 1000, -e * 1000], [-1000, 1000]]);
      return { consigne: 'Intercale un nombre, n’importe lequel qui convient.', html: `${ecr(a)} &lt; {0} &lt; ${ecr(b)}`, trous: [entre(a, b)], pourquoi: `Par exemple ${ecr((a + b) / 2)}.`, taille: 5 };
    },
    () => { // températures (leçon : Oslo et Moscou)
      const a = rand(2, 12), b = a + rand(2, 8), [x, y] = shuffle([['Oslo', -a], ['Moscou', -b]]);
      return { consigne: 'Le froid polaire.', html: `Il fait ${co(x[1])} °C à ${x[0]} et ${co(y[1])} °C à ${y[0]}. Il fait le plus froid à {0}, car {1} &lt; {2}.`, trous: [mot(['Moscou']), nb(-b * 1000), nb(-a * 1000)], etiquettes: ['Oslo', 'Moscou', co(-a), co(-b)], pourquoi: `−${b} &lt; −${a}. Pourtant ${b} &gt; ${a} !`, taille: 8 };
    }
  ];

  /* ================= Partie IV : repérage dans le plan ================= */
  const INV = 'L’abscisse se lit sur l’axe horizontal et s’écrit toujours en premier.';
  const T2 = (x, y) => [nb(x * 1000, x === y ? {} : { [y * 1000]: INV }), nb(y * 1000, x === y ? {} : { [x * 1000]: INV })];
  const pt = () => { let x, y; do { x = nz(-4, 4); y = nz(-3, 3); } while (Math.abs(x) === Math.abs(y)); return [x, y]; };
  const REP = { x: [-5, 5], y: [-4, 4] };
  const sens = (x, y) => `${Math.abs(x)} vers la ${x < 0 ? 'gauche' : 'droite'}, puis ${Math.abs(y)} vers le ${y < 0 ? 'bas' : 'haut'}`;
  const P4 = [
    () => { const [x, y] = pt(); return { consigne: 'Lis les coordonnées.', html: `${plan({ ...REP, points: [{ x, y, nom: 'A' }] })}A({0} ; {1})`, trous: T2(x, y), pourquoi: `Depuis O : ${sens(x, y)}. A${cpl(x, y)}.`, taille: 3 }; },
    () => { let [x, y] = pt(), [u, v] = pt(); while (u === x && v === y) [u, v] = pt(); return { consigne: 'Deux points à lire.', html: `${plan({ ...REP, points: [{ x, y, nom: 'B' }, { x: u, y: v, nom: 'C', couleur: '#1d5fbf' }] })}B({0} ; {1}) &emsp; C({2} ; {3})`, trous: [...T2(x, y), ...T2(u, v)], pourquoi: `B${cpl(x, y)} et C${cpl(u, v)}.`, taille: 3 }; },
    () => { const k = nz(-3, 3), hor = Math.random() < .5, x = hor ? k : 0, y = hor ? 0 : k; return { consigne: 'Un point sur un axe.', html: `${plan({ ...REP, points: [{ x, y, nom: 'E' }] })}E({0} ; {1})`, trous: T2(x, y), pourquoi: hor ? `E est sur l’axe des abscisses : son ordonnée est 0. E${cpl(x, y)}.` : `E est sur l’axe des ordonnées : son abscisse est 0. E${cpl(x, y)}.`, taille: 3 }; },
    () => { // quel point ?
      let x, y; do { x = nz(-4, 4); y = nz(-4, 4); } while (Math.abs(x) === Math.abs(y));
      const P = shuffle([[x, y], [y, x], [-x, y]]), N = ['F', 'G', 'H'], k = P.findIndex(([a, b]) => a === x && b === y), inv = P.findIndex(([a, b]) => a === y && b === x);
      return { consigne: 'Quel point ?', html: `${plan({ ...REP, points: P.map(([a, b], i) => ({ x: a, y: b, nom: N[i] })) })}Le point de coordonnées ${cpl(x, y)} est {0}.`, trous: [mot([N[k]], { [N[inv]]: INV })], etiquettes: N, pourquoi: `Depuis O : ${sens(x, y)}.`, taille: 3 };
    },
    () => { const [x, y] = pt(); return pick([
      { consigne: 'Complète.', html: 'L’axe horizontal est l’axe des {0}. L’axe vertical est l’axe des {1}.', trous: [mot(['abscisses', 'abscisse']), mot(['ordonnées', 'ordonnée'])], etiquettes: ['ordonnées', 'abscisses'], pourquoi: 'Abscisses : à l’horizontale. Ordonnées : à la verticale.', taille: 11 },
      { consigne: 'Complète.', html: `Pour M${cpl(x, y)}, l’abscisse est {0} et l’ordonnée est {1}.`, trous: T2(x, y), pourquoi: 'On donne toujours l’abscisse en premier.', taille: 3 },
      { consigne: 'Complète.', html: 'Les coordonnées de l’origine O du repère sont ({0} ; {1}).', trous: [nb(0), nb(0)], pourquoi: 'Les deux axes ont la même origine : O(0 ; 0).', taille: 3 }
    ]); },
    () => { // signes des coordonnées
      const [x, y] = pt(), w = v => (v < 0 ? ['négative', 'négatif'] : ['positive', 'positif']);
      return { consigne: 'Sans quadrillage !', html: `Un point est à ${x < 0 ? 'gauche' : 'droite'} de l’axe vertical et ${y < 0 ? 'au-dessous' : 'au-dessus'} de l’axe horizontal. Son abscisse est {0} et son ordonnée est {1}.`, trous: [mot(w(x)), mot(w(y))], etiquettes: ['positive', 'négative'], pourquoi: 'À gauche : abscisse négative. En bas : ordonnée négative.', taille: 9 };
    },
    () => { // la chasse au trésor (fiche, exercice 12)
      const a = rand(2, 4), c = rand(1, 3);
      return { consigne: 'Le poisson caché.', html: `Le poisson est au point P. Son abscisse est l’opposé de −${a}. Son ordonnée est négative et sa distance à zéro est ${c}. P({0} ; {1})`, trous: [nb(a * 1000), nb(-c * 1000)], pourquoi: `L’opposé de −${a} est ${a}. L’ordonnée est −${c}. P${cpl(a, -c)}.`, taille: 3 };
    },
    () => { // le trajet (fiche, exercice 12)
      let x, y, u, v; do { [x, y] = pt(); [u, v] = pt(); } while (u === x || v === y);
      const t = d => `${Math.abs(d)} pas`;
      return { consigne: 'Le trajet du manchot.', html: `${plan({ ...REP, points: [{ x, y, nom: 'M' }] })}Flocon part de M. Il fait ${t(u - x)} vers la ${u < x ? 'gauche' : 'droite'}, puis ${t(v - y)} vers le ${v < y ? 'bas' : 'haut'}. Il arrive en ({0} ; {1}).`, trous: T2(u, v), pourquoi: `Il part de ${cpl(x, y)} et arrive en ${cpl(u, v)}.`, taille: 3 };
    },
    () => { // le rectangle
      const a = -rand(1, 4), c = rand(1, 4), d = -rand(1, 3), e = rand(1, 3);
      return { consigne: 'Le sommet manquant.', html: `${plan({ ...REP, relier: [[a, d], [c, d], [c, e]], points: [{ x: a, y: d, nom: 'A', g: true }, { x: c, y: d, nom: 'B' }, { x: c, y: e, nom: 'C' }] })}ABCD est un rectangle : D({0} ; {1}).`, trous: T2(a, e), pourquoi: `D a la même abscisse que A et la même ordonnée que C : D${cpl(a, e)}.`, taille: 3 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.gens = { P1, P2, P3, P4 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse, avec le signe − si le nombre est négatif : −2,5 ou -2.5.';
})(window.MJ);
