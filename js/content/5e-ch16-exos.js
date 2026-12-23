/* Exercices (type A) du chapitre 16 de 5e « Additionner et soustraire les nombres relatifs ».
   Un exercice par grande partie de la leçon de David (I. Addition, II. Soustraction, III. Sommes algébriques, IV. Distance),
   avec ses exemples, sa fiche d'exercices corrigée et ses questions flash. Les calculs se font de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : −2,5 = -2.5 = « moins 2,5 » ; +3 = 3 = (+3) ; unités facultatives. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { droite } = MJ.Dec;
  const { ecr, plus, par, add, sou, nw, somme, simple, longue, termes, pourquoiAdd, pourquoiSou, pourquoiSomme, pourquoiDist, nb, sgn, ecriture, mot, rangees } = MJ.Som;
  const C = MJ.CONTENT['5e/ch16'], K = 1000;

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const nz = (a, z) => { let x; do { x = rand(a, z); } while (!x); return x; };
  const contraires = (max = 12) => { const g = pick([-1, 1]), a = rand(2, max); let c; do { c = rand(1, max); } while (c === a); return shuffle([g * a * K, -g * c * K]); };
  const memes = () => { const g = pick([-1, -1, 1]); return [g * rand(2, 12) * K, g * rand(2, 9) * K]; };
  const vf = (x, msg) => mot(x ? ['vrai', 'oui'] : ['faux', 'non'], { [x ? 'faux' : 'vrai']: msg || '' });
  const SOU = 'Transforme d’abord en addition : on ajoute l’opposé.';
  const lignes = L => L.map((t, i) => `${t} = {${i}}`).join('<br>');

  /* ================= Partie I : additionner ================= */
  const P1 = [
    () => { const L = [memes(), memes()]; return { consigne: 'Deux nombres de même signe.', html: lignes(L.map(p => add(...p))), trous: L.map(([a, b]) => nb(a + b, { [Math.abs(a - b)]: 'Même signe : on additionne les distances à zéro.', [-Math.abs(a - b)]: 'Même signe : on additionne les distances à zéro.' })), pourquoi: L.map(p => pourquoiAdd(...p)).join('<br>') }; },
    () => { const L = [contraires(), contraires()]; return { consigne: 'Deux nombres de signes contraires.', html: lignes(L.map(p => add(...p))), trous: L.map(([a, b]) => nb(a + b, { [Math.abs(a) + Math.abs(b)]: 'Signes contraires : on soustrait les distances à zéro.', [-(Math.abs(a) + Math.abs(b))]: 'Signes contraires : on soustrait les distances à zéro.' })), pourquoi: L.map(p => pourquoiAdd(...p)).join('<br>') }; },
    () => { // étape par étape
      const [a, b] = contraires(), s = a + b;
      return { consigne: 'Étape par étape.', html: `${add(a, b)}<br>La plus grande distance à zéro est {0}, donc le signe du résultat est {1}. Le résultat est {2}.`, trous: [nb(Math.max(Math.abs(a), Math.abs(b)), { [Math.abs(a) > Math.abs(b) ? a : b]: 'Une distance à zéro n’est jamais négative.' }), sgn(s), nb(s)], pourquoi: pourquoiAdd(a, b), taille: 4 };
    },
    () => ({ consigne: 'Complète la règle : même signe.', html: 'On garde le {0} commun et on {1} les distances à zéro.', trous: [mot(['signe']), mot(['additionne'])], etiquettes: shuffle(['signe', 'additionne', 'soustrait', 'nombre']), pourquoi: `${add(-6 * K, -9 * K)} = −15.`, taille: 11 }),
    () => ({ consigne: 'Complète la règle : signes contraires.', html: 'On prend le signe du nombre qui a la plus {0} distance à zéro et on {1} les distances à zéro.', trous: [mot(['grande']), mot(['soustrait'])], etiquettes: shuffle(['grande', 'petite', 'additionne', 'soustrait']), pourquoi: `${add(3 * K, -8 * K)} = −5 : 8 &gt; 3, signe − ; 8 − 3 = 5.`, taille: 11 }),
    () => { // jetons
      const g = pick([-1, 1]), a = rand(2, 7); let b; do { b = rand(1, 7); } while (b === a);
      return { consigne: 'Un jeton + et un jeton − s’annulent.', html: `${rangees(g * a, -g * b)}${add(g * a * K, -g * b * K)} = {0}`, trous: [nb(g * (a - b) * K)], pourquoi: `${Math.min(a, b)} paire${Math.min(a, b) > 1 ? 's' : ''} s’annule${Math.min(a, b) > 1 ? 'nt' : ''}. ${pourquoiAdd(g * a * K, -g * b * K)}` };
    },
    () => { const x = pick([rand(2, 15) * K, rand(1, 9) * K + 500]) * pick([-1, 1]); return { consigne: 'Des nombres opposés.', html: `${add(x, -x)} = {0}<br>${par(-x)} + {1} = 0`, trous: [nb(0), nb(x)], pourquoi: 'Deux nombres opposés ont une somme nulle.', taille: 5 }; },
    () => { // décimaux simples
      const g = pick([-1, 1]), a = rand(1, 6) * K + 500, b = rand(1, 4) * K + 500, c = rand(1, 3) * 100, d = rand(4, 6) * 100;
      return { consigne: 'Avec des nombres décimaux.', html: lignes([add(-a, -b), add(g * d, -g * c)]), trous: [nb(-a - b), nb(g * (d - c))], pourquoi: `${pourquoiAdd(-a, -b)}<br>${pourquoiAdd(g * d, -g * c)}` };
    },
    () => { // trou dans l'addition (fiche, exercice 7)
      const x = nz(-9, 9); let r; do { r = rand(-9, 9); } while (r === x);
      return { consigne: 'Trouve le nombre manquant.', html: `${par(x * K)} + {0} = ${plus(r * K)}`, trous: [nb((r - x) * K)], pourquoi: `${par(x * K)} + ${par((r - x) * K)} = ${plus(r * K)}.` };
    },
    () => pick([
      () => { const a = rand(2, 8) * 5, b = rand(1, 6) * 5; return { consigne: 'Le compte en banque.', html: `Le compte de Léo est à ${ecr(-a * K)} €. Il paie encore ${b} €. Son compte est à {0} €.`, trous: [nb(-(a + b) * K)], pourquoi: `Les dettes s’additionnent. ${pourquoiAdd(-a * K, -b * K)}` }; },
      () => { const a = rand(2, 9), b = rand(2, 15); return { consigne: 'La température.', html: `Il fait ${ecr(-a * K)} °C. La température monte de ${b} degrés. Il fait maintenant {0} °C.`, trous: [nb((b - a) * K)], pourquoi: pourquoiAdd(-a * K, b * K) }; },
      () => { const a = rand(2, 8) * 10, b = rand(1, 12) * 10; return { consigne: 'Le score de Cubo.', html: `Le score de Cubo est ${ecr(a * K)}. Il perd ${b} points. Son score est maintenant {0}.`, trous: [nb((a - b) * K)], pourquoi: pourquoiAdd(a * K, -b * K) }; }
    ])()
  ];

  /* ================= Partie II : soustraire ================= */
  const deuxR = () => [nz(-9, 9) * K, nz(-9, 9) * K];
  const P2 = [
    () => { const [a, b] = deuxR(); return { consigne: 'Transforme en addition, puis calcule.', html: `${sou(a, b)} = ${par(a)} + {0} = {1}`, trous: [nb(-b, { [b]: 'Il faut l’opposé du second nombre.' }), nb(a - b)], pourquoi: pourquoiSou(a, b) }; },
    () => { const L = [deuxR(), deuxR()]; return { consigne: 'Calcule.', html: lignes(L.map(p => sou(...p))), trous: L.map(([a, b]) => nb(a - b, a + b === a - b ? {} : { [a + b]: SOU })), pourquoi: L.map(p => pourquoiSou(...p)).join('<br>') }; },
    () => ({ consigne: 'Complète la règle.', html: 'Soustraire un nombre relatif revient à {0} son {1}.', trous: [mot(['ajouter', 'additionner']), mot(['opposé'])], etiquettes: shuffle(['ajouter', 'opposé', 'enlever', 'signe']), pourquoi: '5 − (−3) = 5 + 3 = 8.', taille: 9 }),
    () => { const a = rand(1, 9), b = rand(1, 9); return { consigne: 'Soustraire un nombre négatif.', html: `${a} − (−${b}) = ${a} {0} ${b} = {1}`, trous: [sgn(1), nb((a + b) * K, { [(a - b) * K]: 'Soustraire un négatif, c’est ajouter.' })], pourquoi: `Soustraire −${b}, c’est ajouter ${b}.`, taille: 3 }; },
    () => { // écarts de température (fiche, exercice 6)
      const V = shuffle([['Oslo', -8, -1], ['Montréal', -17, -6], ['Dubaï', 19, 27], ['Ushuaïa', -3, 5]]).slice(0, 3);
      return { consigne: 'L’écart de température : maximum − minimum.', html: `<table class="jt-tab"><tr><th>Ville</th>${V.map(x => `<th>${x[0]}</th>`).join('')}</tr><tr><th>Min. (°C)</th>${V.map(x => `<td>${ecr(x[1] * K)}</td>`).join('')}</tr><tr><th>Max. (°C)</th>${V.map(x => `<td>${ecr(x[2] * K)}</td>`).join('')}</tr><tr><th>Écart</th>${V.map((_, i) => `<td>{${i}}</td>`).join('')}</tr></table>`, trous: V.map(x => nb((x[2] - x[1]) * K)), pourquoi: V.map(x => `${x[0]} : ${pourquoiDist(x[1] * K, x[2] * K).split(' : ')[1]}`).join('<br>'), taille: 3 };
    },
    () => { // trou (fiche, exercice 7)
      const [a, b] = deuxR();
      return Math.random() < .5
        ? { consigne: 'Trouve le nombre manquant.', html: `${par(a)} − {0} = ${plus(a - b)}`, trous: [nb(b)], pourquoi: `${sou(a, b)} = ${plus(a - b)}.` }
        : { consigne: 'Trouve le nombre manquant.', html: `{0} − ${par(b)} = ${plus(a - b)}`, trous: [nb(a)], pourquoi: `${sou(a, b)} = ${plus(a - b)}.` };
    },
    () => { const a = rand(1, 6) * K + 500, b = rand(1, 5) * K + 500, L = pick([[[a, -b], [-a, a + K]], [[-a, -b], [a, a + 2 * K]]]); return { consigne: 'Avec des nombres décimaux.', html: lignes(L.map(p => sou(...p))), trous: L.map(([x, y]) => nb(x - y, x + y === x - y ? {} : { [x + y]: SOU })), pourquoi: L.map(p => pourquoiSou(...p)).join('<br>') }; },
    () => { // vrai ou faux
      const a = rand(2, 9), b = rand(2, 9), [t, x, w] = pick([
        [`${sou(-a * K, -b * K)} = ${add(-a * K, b * K)}`, true, 'On ajoute l’opposé du second nombre ; le premier ne change pas.'],
        [`${sou(a * K, b * K)} = ${add(-a * K, b * K)}`, false, `Le premier nombre ne change pas : ${add(a * K, -b * K)}.`],
        [`${sou(-a * K, b * K)} = ${add(-a * K, -b * K)}`, true, 'On ajoute l’opposé du second nombre.'],
        [`${sou(a * K, -b * K)} = ${add(a * K, -b * K)}`, false, `Il faut l’opposé du second nombre : ${add(a * K, b * K)}.`]
      ]);
      return { consigne: 'Vrai ou faux ?', html: `${t}<br>{0}`, trous: [vf(x)], etiquettes: ['vrai', 'faux'], pourquoi: w, taille: 5 };
    },
    () => { const a = nz(-9, 9) * K; return { consigne: 'Un nombre moins lui-même, un nombre moins son opposé.', html: `${sou(a, a)} = {0}<br>${sou(a, -a)} = {1}`, trous: [nb(0), nb(2 * a)], pourquoi: `${add(a, -a)} = 0 et ${add(a, a)} = ${plus(2 * a)}.` }; }
  ];

  /* ================= Partie III : sommes algébriques ================= */
  const trois = (max = 9) => { let L; do { L = [nz(-max, max), nz(-max, max), nz(-max, max)].map(x => x * K); } while (!L.some(x => x < 0) || !L.some(x => x > 0)); return L; };
  const quatre = () => { let L; do { L = shuffle([rand(1, 9), rand(1, 9), -rand(1, 9), -rand(1, 9)]).map(x => x * K); } while (Math.abs(somme(L)) > 12 * K); return L; };
  const opsDe = L => { let o; do { o = L.map((_, i) => (i ? pick(['+', '−']) : '')); } while (!o.includes('−')); return o; };
  const P3 = [
    () => { const L = trois(), o = opsDe(L); return { consigne: 'Écris sans parenthèses, sans calculer.', html: `${longue(L, o)}<br>= {0}`, trous: [ecriture(L)], pourquoi: `${longue(L, o)} = ${nw(simple(L))}.`, taille: 13 }; },
    () => { const L = trois(), o = opsDe(L); return { consigne: 'Écris sans parenthèses, puis calcule.', html: `A = ${longue(L, o)}<br>A = {0}<br>A = {1}`, trous: [ecriture(L), nb(somme(L))], pourquoi: `A = ${nw(simple(L))} = ${ecr(somme(L))}. ${pourquoiSomme(L)}`, taille: 13 }; },
    () => { const L = trois(), o = opsDe(L); if (L[0] === 0) L[0] = K; return { consigne: 'Choisis les bons signes.', html: `${longue(L, o)}<br>= ${ecr(L[0])} {0} ${ecr(Math.abs(L[1]))} {1} ${ecr(Math.abs(L[2]))}`, trous: [sgn(L[1]), sgn(L[2])], etiquettes: ['+', '−'], pourquoi: `${longue(L, o)} = ${nw(simple(L))}.`, taille: 2 }; },
    () => { const L = quatre(), { pos, neg } = termes(L); return { consigne: 'Regroupe les termes positifs et les termes négatifs.', html: `B = ${simple(L)}<br>B = {0} − {1}<br>B = {2}`, trous: [nb(somme(pos), { [-somme(neg)]: 'Commence par la somme des termes positifs.' }), nb(-somme(neg), { [somme(neg)]: 'Le signe − est déjà écrit devant la case.' }), nb(somme(L))], pourquoi: pourquoiSomme(L), taille: 4 }; },
    () => { const L = [trois(), trois()]; return { consigne: 'Calcule.', html: L.map((l, i) => `${simple(l)} = {${i}}`).join('<br>'), trous: L.map(l => nb(somme(l))), pourquoi: L.map(pourquoiSomme).join('<br>') }; },
    () => { // l'ascenseur (leçon)
      const d = rand(0, 4), a = rand(2, 6), b = rand(3, 9), c = rand(1, 5), L = [d * K, a * K, -b * K, c * K];
      return { consigne: 'L’ascenseur.', html: `Un ascenseur part de l’étage ${d}, monte de ${a}, descend de ${b}, puis monte de ${c}. Il arrive à l’étage {0}.`, trous: [nb(somme(L))], pourquoi: `${simple(L)} = ${ecr(somme(L))}.` };
    },
    () => { // le compte de Malik (fiche, exercice 10)
      const a = rand(3, 9) * 5, b = a + rand(1, 5) * 5, c = rand(1, 5) * 5, L = [a * K, -b * K, c * K];
      return { consigne: 'Le compte de Malik.', html: `Malik a ${a} €. Il achète un jeu à ${b} €, puis reçoit ${c} €. Son compte est à {0} €.`, trous: [nb(somme(L))], pourquoi: `${simple(L)} = ${ecr(somme(L))}.` };
    },
    () => { // calculer astucieusement (fiche, exercice 9)
      const a = rand(2, 9), c = rand(2, 9), z = nz(-9, 9), L = shuffle([a * K, -a * K, c * K, z * K]);
      return { consigne: 'Calcule astucieusement : repère les termes opposés.', html: `${simple(L)} = {0}`, trous: [nb(somme(L))], pourquoi: `${a} et −${a} s’annulent. Il reste ${simple([c * K, z * K])} = ${ecr((c + z) * K)}.` };
    },
    () => pick([
      { consigne: 'Complète la méthode.', html: 'Pour simplifier l’écriture, on transforme les soustractions en {0}, puis on supprime les {1}.', trous: [mot(['additions', 'addition']), mot(['parenthèses', 'parenthèse'])], etiquettes: shuffle(['additions', 'parenthèses', 'signes']), pourquoi: `${longue([3 * K, -5 * K, 2 * K], ['', '+', '−'])} = 3 − 5 + 2.`, taille: 12 },
      { consigne: 'Complète la méthode.', html: 'Pour calculer une somme algébrique, on peut regrouper les termes {0} et les termes {1}.', trous: [mot(['positifs', 'négatifs']), mot(['négatifs', 'positifs'])], etiquettes: shuffle(['positifs', 'négatifs', 'opposés']),
        verifier: x => { const V = x.map(s => MJ.U.normTexte(s)), ok = V.map(s => /^(positif|negatif)s?$/.test(s)); if (ok[1] && V[0].slice(0, 3) === V[1].slice(0, 3)) ok[1] = false; return ok.map(o => ({ ok: o, msg: '' })); }, pourquoi: '7 − 12 + 5 − 3 + 1 = (7 + 5 + 1) − (12 + 3) = 13 − 15 = −2.', taille: 10 }
    ])
  ];

  /* ================= Partie IV : distance entre deux points ================= */
  const L4 = 460;   // largeur des droites : les nombres restent lisibles sur un téléphone
  const NEG = d => ({ [-d]: 'Une distance n’est jamais négative.' });
  const P4 = [
    () => { const a = -rand(1, 5), b = rand(1, 5); return { consigne: 'Calcule la distance AB.', html: `${droite({ debut: -6000, pas: 1000, n: 12, labels: [...new Set([a + 6, 6, b + 6])], largeur: L4, points: [{ i: a + 6, nom: 'A' }, { i: b + 6, nom: 'B' }] })}AB = {0}`, trous: [nb((b - a) * K, NEG((b - a) * K))], pourquoi: pourquoiDist(a * K, b * K) }; },
    () => { let a, b; do { a = -rand(2, 11); b = -rand(1, 9); } while (b - a < 2); return { consigne: 'Deux abscisses négatives.', html: `${droite({ debut: -12000, pas: 1000, n: 13, labels: [a + 12, b + 12, 12], largeur: L4, points: [{ i: a + 12, nom: 'C' }, { i: b + 12, nom: 'D' }] })}CD = {0}`, trous: [nb((b - a) * K, { ...NEG((b - a) * K), [-(a + b) * K]: 'C et D sont du même côté de zéro.' })], pourquoi: pourquoiDist(a * K, b * K) }; },
    () => { const a = -rand(1, 9) * K, b = rand(1, 9) * K, [x, y] = shuffle([a, b]); return { consigne: 'Écris le calcul, puis la distance.', html: `E(${ecr(x)}) et F(${ecr(y)})<br>EF = {0} − ({1}) = {2}`, trous: [nb(b, { [a]: 'Commence par la plus grande abscisse.' }), nb(a, { [b]: 'On soustrait la plus petite abscisse.' }), nb(b - a)], pourquoi: pourquoiDist(a, b), taille: 4 }; },
    () => { const a = -(rand(1, 7) * K + 500), b = pick([-1, rand(1, 6)]) * K, c = b + (b < 0 ? 0 : 500), p = Math.min(a, c), g = Math.max(a, c); return { consigne: 'Avec des nombres décimaux.', html: `G(${ecr(a)}) et H(${ecr(c)})<br>GH = {0}`, trous: [nb(g - p, NEG(g - p))], pourquoi: pourquoiDist(a, c) }; },
    () => ({ consigne: 'Complète la propriété.', html: 'La distance entre deux points est égale à la plus {0} abscisse moins la plus {1}.', trous: [mot(['grande']), mot(['petite'])], etiquettes: shuffle(['grande', 'petite']), pourquoi: 'A(−4) et B(3) : AB = 3 − (−4) = 7.', taille: 8 }),
    () => { // âges (leçon et fiche, exercice 11)
      const [q, n, m] = pick([['Archimède', -287, -212], ['Jules César', -100, -44], ['Cicéron', -106, -43]]);
      return { consigne: 'La frise historique.', html: `${q} est né en ${ecr(n * K)} et mort en ${ecr(m * K)}. Il a vécu environ {0} ans.`, trous: [nb((m - n) * K, NEG((m - n) * K))], pourquoi: `${ecr(m * K)} − (${ecr(n * K)}) = ${ecr(m * K)} + ${ecr(-n * K)} = ${m - n}.` };
    },
    () => { // plongeur et goéland (fiche, exercice 12)
      const p = rand(3, 19), g = rand(4, 25);
      return { consigne: 'Le plongeur et le goéland.', html: `Un plongeur est à l’altitude ${ecr(-p * K)} m. Un goéland vole à ${g} m au-dessus de la mer. La distance verticale qui les sépare est {0} m.`, trous: [nb((p + g) * K, NEG((p + g) * K))], pourquoi: pourquoiDist(-p * K, g * K) };
    },
    () => { // les deux points à une distance donnée
      const a = nz(-4, 4), d = rand(2, 6);
      return { consigne: 'Deux points à la même distance.', html: `M(${ecr(a * K)}). Deux points sont à la distance ${d} de M. À gauche, celui d’abscisse {0} ; à droite, celui d’abscisse {1}.`, trous: [nb((a - d) * K, { [(a + d) * K]: 'À gauche, on soustrait.' }), nb((a + d) * K, { [(a - d) * K]: 'À droite, on ajoute.' })], pourquoi: `${ecr(a * K)} − ${d} = ${ecr((a - d) * K)} et ${ecr(a * K)} + ${d} = ${ecr((a + d) * K)}.`, taille: 4 };
    },
    () => { // quelle distance est la plus grande ?
      const a = rand(5, 9), b = a - rand(2, 4), c = rand(1, 4), d1 = a - b, d2 = c + b;
      return { consigne: 'Compare deux distances.', html: `R(${ecr(-a * K)}), S(${ecr(-b * K)}) et T(${c})<br>RS = {0} et ST = {1}`, trous: [nb(d1 * K, NEG(d1 * K)), nb(d2 * K, NEG(d2 * K))], pourquoi: `RS : ${ecr(-b * K)} − (${ecr(-a * K)}) = ${d1}. ST : ${c} − (${ecr(-b * K)}) = ${d2}.`, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.gens = { P1, P2, P3, P4 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse, avec le signe − si le nombre est négatif : −2,5 ou -2.5.';
})(window.MJ);
