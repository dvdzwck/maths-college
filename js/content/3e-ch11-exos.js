/* Exercices (type A) du chapitre 11 de 3e « Réciproque et contraposée du théorème de Thalès ».
   Un exercice par grande partie de la leçon de David (I. Rappel, II. La réciproque, III. La contraposée), avec ses situations
   (lampadaire, étagère, toboggan, cadre de vélo, pont) et ses questions flash. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Écritures acceptées : 0,4 = 2/5 = 4/10 ; AM = MA = [AM] ; unité facultative ; majuscules et accents ignorés. */
(function (MJ) {
  const { pick, shuffle } = MJ.U;
  const { fmt, rap, fr, noms, seg, cas, ombre, nomSeg, nb, mot, vraiFaux } = MJ.Th;
  const { mesures, croix, donnees, d1, d2, position, fig, figLeg, preuve } = MJ.Rec;
  const C = MJ.CONTENT['3e/ch11'];
  const LG = { genre: 'L' };

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const PARA = msg => mot(['parallèles', 'sont parallèles'], { 'non parallèles': msg || '' });
  const NON = msg => mot(['non parallèles', 'pas parallèles', 'ne sont pas parallèles'], { 'parallèles': msg || '' });
  const EGAUX = msg => mot(['égaux', 'égales', 'égal'], { 'différents': msg || '' });
  const DIFF = msg => mot(['différents', 'pas égaux', 'non égaux', 'ne sont pas égaux'], { 'égaux': msg || '' });
  const RECI = mot(['réciproque', 'réciproque du théorème de Thalès', 'réciproque de Thalès'], { 'contraposée': 'La contraposée sert quand les rapports sont différents.', 'théorème': 'Le théorème sert quand on sait déjà que les droites sont parallèles.' });
  const CONTRA = mot(['contraposée', 'contraposée du théorème de Thalès', 'contraposée de Thalès'], { 'réciproque': 'La réciproque sert quand les rapports sont égaux.', 'théorème': 'Le théorème sert quand on sait déjà que les droites sont parallèles.' });
  const THEO = mot(['théorème', 'théorème de Thalès', 'Thalès'], { 'réciproque': 'La réciproque sert à prouver que des droites sont parallèles.', 'contraposée': 'La contraposée sert à prouver que des droites ne sont pas parallèles.' });
  const vf = liste => () => { const E = pick(liste); return { consigne: 'Vrai ou faux ?', html: `${E[0]}<br>Réponse : {0}`, trous: [vraiFaux(E[1], E[2])], etiquettes: ['vrai', 'faux'], pourquoi: E[2] || 'C’est bien ce que dit le cours.', taille: 6 }; };

  /* ================= Partie I : rappel ================= */
  const P1 = [
    () => ({ // énoncé
      consigne: 'Complète le théorème de Thalès.', html: 'Les droites (BM) et (CN) sont {0} en A. Si les droites (MN) et (BC) sont {1}, alors AM/AB = AN/AC = MN/BC.',
      trous: [mot(['sécantes'], { 'parallèles': 'Les droites (BM) et (CN) se coupent en A.' }), PARA()], etiquettes: ['sécantes', 'parallèles', 'perpendiculaires'], pourquoi: 'Deux sécantes en A et deux parallèles : on peut écrire l’égalité des trois rapports.', taille: 14
    }),
    () => ({ // à quoi ça sert
      consigne: 'À quoi sert le théorème ?', html: 'Quand on {0} que deux droites sont parallèles, le théorème de Thalès permet de calculer une {1}.',
      trous: [mot(['sait'], { 'cherche': 'Pour le théorème, les parallèles sont une donnée.' }), mot(['longueur'])], etiquettes: ['sait', 'cherche', 'longueur', 'vitesse'], pourquoi: 'Parallèles connues → on calcule une longueur.', taille: 11
    }),
    () => { // troisième rapport
      const n = noms(), t = pick(['emb', 'pap']);
      return { consigne: 'Complète l’égalité des rapports.', html: `${fig({ type: t, n, k: t === 'pap' ? .7 : .5 })}<p class="eg-leg">${d1(n)} // ${d2(n)}</p>${rap(seg(n, 'SM'), '{0}')} = ${rap(seg(n, 'SN'), '{1}')} = ${rap(seg(n, 'MN'), seg(n, 'BC'))}`,
        trous: [nomSeg(seg(n, 'SB'), { [seg(n, 'MB')]: `On part toujours du sommet commun ${n.S}.` }), nomSeg(seg(n, 'SC'), { [seg(n, 'NC')]: `On part toujours du sommet commun ${n.S}.` })],
        pourquoi: `Triangle ${seg(n, 'SMN')} en haut, triangle ${seg(n, 'SBC')} en bas, en partant de ${n.S}.`, taille: 4 };
    },
    () => { // calculer MN
      const c = cas(), n = noms(true);
      return { consigne: 'Calcule la longueur.', html: `${fig({ type: 'emb', n, k: c.k, cotes: { SM: fmt(c.L.SM), SB: fmt(c.L.SB), BC: fmt(c.L.BC), MN: '?' } })}<p class="eg-leg">${d1(n)} // ${d2(n)}, longueurs en cm.</p>${seg(n, 'MN')} = {0} cm`,
        trous: [nb(c.L.MN, { [c.L.BC / c.k]: 'Le petit côté est plus court que le grand.', [c.L.BC - c.L.SB + c.L.SM]: 'On ne soustrait pas : on utilise le rapport.' }, LG)],
        pourquoi: `${rap(fmt(c.L.SM), fmt(c.L.SB))} = ${rap(seg(n, 'MN'), fmt(c.L.BC))}, donc ${seg(n, 'MN')} = ${fmt(c.L.MN)} cm.` };
    },
    () => { // papillon, calculer SC
      const c = cas(), n = noms();
      return { consigne: 'Configuration papillon : calcule la longueur.', html: `${fig({ type: 'pap', n, k: c.k, cotes: { SM: fmt(c.L.SM), SB: fmt(c.L.SB), SN: fmt(c.L.SN), SC: '?' } })}<p class="eg-leg">${d1(n)} // ${d2(n)}, longueurs en cm.</p>${seg(n, 'SC')} = {0} cm`,
        trous: [nb(c.L.SC, { [c.L.SN * c.k]: 'Le rapport est à l’envers.' }, LG)], pourquoi: `${rap(fmt(c.L.SM), fmt(c.L.SB))} = ${rap(fmt(c.L.SN), seg(n, 'SC'))}, donc ${seg(n, 'SC')} = ${fmt(c.L.SC)} cm.` };
    },
    () => { // le lampadaire
      const [h, o, k] = pick([[1.2, 2, 2.5], [1.5, 2, 3], [1.6, 2, 2.5], [1.5, 1, 4], [1.2, 1, 5], [1.4, 2, 3]]);
      return { consigne: 'L’ombre du lampadaire.', html: `${ombre({ grand: 'poteau', petit: 'perso', dP: o, dG: o * k, hP: h, labels: { hP: fmt(h) + ' m', dP: fmt(o) + ' m', dG: fmt(o * k) + ' m', hG: '?' }, aria: 'Un enfant et un lampadaire verticaux, et le rayon de la lampe' })}Un enfant de ${fmt(h)} m a une ombre de ${fmt(o)} m. Le bout de l’ombre est à ${fmt(o * k)} m du lampadaire. Le lampadaire mesure {0} m.`,
        trous: [nb(h * k, { [h + o * k - o]: 'Ce n’est pas une addition : utilise le rapport.' }, LG)], pourquoi: `${rap(fmt(o), fmt(o * k))} = ${rap(fmt(h), 'h')} : h = ${fmt(h)} × ${fmt(k)} = ${fmt(h * k)} m.` };
    },
    vf([
      ['Pour utiliser le théorème de Thalès, il faut savoir que deux droites sont parallèles.', true, ''],
      ['Le théorème de Thalès sert à prouver que deux droites sont parallèles.', false, 'C’est la réciproque qui prouve le parallélisme. Le théorème calcule des longueurs.'],
      ['Dans AM/AB = AN/AC = MN/BC, les numérateurs sont les côtés d’un même triangle.', true, ''],
      ['On peut appliquer le théorème de Thalès à deux droites perpendiculaires (MN) et (BC).', false, '(MN) et (BC) doivent être parallèles.']
    ]),
    () => { const [p, q] = pick([[1, 2], [2, 5], [3, 5], [3, 4], [4, 5], [1, 4]]), k = pick([2, 3, 4]); return { // rapport
      consigne: 'Calcule le rapport (fraction ou décimal).', html: `AM = ${p * k} cm et AB = ${q * k} cm.<br>${rap('AM', 'AB')} = {0}`, trous: [nb(p / q, { [q / p]: 'Le rapport est à l’envers : AM en haut.' })].map(t => ({ ...t, rep: fr(p, q) })), pourquoi: `${rap(p * k, q * k)} = ${rap(p, q)} = ${fmt(p / q)}.` }; }
  ];

  /* ================= Partie II : la réciproque ================= */
  /* a/b et c/d : égaux ou pas ? */
  const QUOT = [[3, 4, 6, 8], [5, 8, 7.5, 12], [3, 5, 4.2, 7], [2, 3, .66, 1], [1, 3, 3.3, 10], [2.4, 3, 3.2, 4], [2, 5, 3, 7.5], [3, 6, 4, 7.5], [1.5, 2, 6, 8], [4, 10, 5, 12], [6, 9, 8, 12], [2, 7, 3, 10]];
  const comparer = () => {
    const [a, b, c, d] = pick(QUOT), x = Math.round(a * d * 1e6) / 1e6, y = Math.round(b * c * 1e6) / 1e6, eg = x === y;
    return { consigne: 'Égaux ou différents ? Compare sans arrondir.', html: `${rap(fmt(a), fmt(b))} et ${rap(fmt(c), fmt(d))}<br>Produits en croix : ${fmt(a)} × ${fmt(d)} = {0} et ${fmt(b)} × ${fmt(c)} = {1}. Les quotients sont {2}.`,
      trous: [nb(x), nb(y), eg ? EGAUX('Les produits en croix sont égaux.') : DIFF('Les produits en croix sont différents.')], aide: 'Tape les deux produits, puis « égaux » ou « différents ».', taille: 7,
      pourquoi: `${fmt(x)} ${eg ? '=' : '≠'} ${fmt(y)} : les quotients sont ${eg ? 'égaux' : 'différents'}.` };
  };
  const P2 = [
    () => ({ // énoncé
      consigne: 'Complète la réciproque.', html: 'Si AM/AB et AN/AC sont {0} et si les points A, M, B et A, N, C sont dans le même {1}, alors les droites (BC) et (MN) sont {2}.',
      trous: [EGAUX(), mot(['ordre'], { 'sens': 'Le mot du cours est « ordre ».' }), PARA('Rapports égaux et même ordre : les droites sont parallèles.')], etiquettes: ['égaux', 'différents', 'ordre', 'parallèles', 'non parallèles'], pourquoi: 'Deux conditions (rapports égaux, même ordre) et une conclusion : les droites sont parallèles.', taille: 14
    }),
    comparer,
    () => { // démontrer (emboîtée) : rapports puis conclusion
      const n = noms(), m = mesures({ type: 'emb', egal: true, demi: true });
      return { consigne: 'Calcule les deux rapports, puis conclus.', html: `${figLeg(n, m)}<p class="ct-don">${position(n, m)}</p>${rap(seg(n, 'SM'), seg(n, 'SB'))} = {0} &nbsp; ${rap(seg(n, 'SN'), seg(n, 'SC'))} = {1}<br>${d1(n)} et ${d2(n)} sont {2}.`,
        trous: [...[0, 1].map(() => ({ ...nb(m.p / m.q, { [m.q / m.p]: 'Le rapport est à l’envers : le petit côté en haut.' }), rep: fr(m.p, m.q) })), PARA('Les rapports sont égaux et les points sont dans le même ordre.')],
        aide: 'Tape une fraction (2/5) ou un décimal exact (0,4), puis « parallèles » ou « non parallèles ».', pourquoi: preuve(n, m), taille: 8 };
    },
    () => { // papillon : le nom de la propriété
      const n = noms(), m = mesures({ type: 'pap', egal: true });
      return { consigne: 'Configuration papillon : rédige la fin.', html: `${figLeg(n, m)}Même ordre et rapports égaux : ${rap(fmt(m.SM), fmt(m.SB))} = ${rap(fmt(m.SN), fmt(m.SC))}. D’après la {0} du théorème de Thalès, ${d1(n)} et ${d2(n)} sont {1}.`,
        trous: [RECI, PARA()], etiquettes: ['réciproque', 'contraposée', 'parallèles', 'non parallèles'], pourquoi: preuve(n, m), taille: 14 };
    },
    () => { // le piège de l'ordre
      const n = noms(), m = mesures({ type: 'ordre' });
      return { consigne: 'Attention à l’ordre des points !', html: `${figLeg(n, m)}<p class="ct-don">${position(n, m)}</p>Les rapports ${rap(fmt(m.SM), fmt(m.SB))} et ${rap(fmt(m.SN), fmt(m.SC))} sont {0}, mais ${d1(n)} et ${d2(n)} sont {1}.`,
        trous: [EGAUX('Vérifie avec les produits en croix.'), NON(`${n.M} et ${n.B} sont du même côté de ${n.S}, mais pas ${n.N} et ${n.C}.`)], etiquettes: ['égaux', 'différents', 'parallèles', 'non parallèles'], pourquoi: preuve(n, m), taille: 14 };
    },
    () => { // où fixer N ?
      const n = noms(true), m = mesures({ type: 'emb', egal: true });
      return { consigne: 'Le menuisier fixe son étagère.', html: `${MJ.Rec.figure(n, m, { exact: true, cotes: { SM: fmt(m.SM), SB: fmt(m.SB), SC: fmt(m.SC), SN: '?' }, fig: { rot: 0 } })}<p class="eg-leg ct-leg">Longueurs en dm.</p>Pour que l’étagère [${seg(n, 'MN')}] soit parallèle à [${seg(n, 'BC')}], il faut ${seg(n, 'SN')} = {0} dm.`,
        trous: [nb(m.SN, { [m.SC - m.SB + m.SM]: 'On ne soustrait pas : il faut des rapports égaux.' }, LG)], pourquoi: `Il faut ${rap(fmt(m.SM), fmt(m.SB))} = ${rap(seg(n, 'SN'), fmt(m.SC))} : ${seg(n, 'SN')} = ${fmt(m.SN)} dm.` };
    },
    () => { // toboggan (exercice 7 du cours, avec des nombres simples)
      const m = pick([{ SM: .9, SB: 1.8, SN: 1.6, SC: 3.2 }, { SM: .8, SB: 2.4, SN: 1.1, SC: 3.3 }, { SM: .5, SB: 2, SN: .8, SC: 3.2 }]), n = { S: 'S', M: 'M', N: 'N', B: 'A', C: 'B' }, k = Math.round(m.SB / m.SM);
      return { consigne: 'Le toboggan.', html: `${fig({ type: 'emb', n, k: 1 / k, rot: 0, sym: false, g1: -.35, g2: 1.1, couleurs: '#d9480f', cotes: { SM: fmt(m.SM), SB: fmt(m.SB), SN: fmt(m.SN), SC: fmt(m.SC) } })}<p class="eg-leg ct-leg">Longueurs en m.</p>La barre [MN] doit être parallèle au sol (AB).<br>${rap('SM', 'SA')} = ${rap(1, '{0}')} &nbsp; ${rap('SN', 'SB')} = ${rap(1, '{1}')}<br>La notice est-elle respectée ? {2}`,
        trous: [nb(k), nb(k), mot(['oui', 'vrai'], { non: 'Les rapports sont égaux et les points sont dans le même ordre.' })], pourquoi: `Les deux rapports valent ${fr(1, k)} et les points sont dans le même ordre : (MN) // (AB), d’après la réciproque.`, taille: 4, aide: 'Tape les deux nombres, puis oui ou non.' };
    },
    vf([
      ['Si deux rapports sont égaux, les droites sont toujours parallèles.', false, 'Il faut aussi que les points soient dans le même ordre.'],
      ['On peut arrondir les quotients pour les comparer.', false, 'Jamais ! 2/3 et 0,66 sont différents. On utilise des valeurs exactes ou les produits en croix.'],
      ['Si M ∈ [AB] et N ∈ [AC], alors A, M, B et A, N, C sont dans le même ordre.', true, ''],
      ['La réciproque sert à prouver que deux droites sont parallèles.', true, ''],
      ['Dans une configuration papillon, on ne peut pas utiliser la réciproque.', false, 'On peut : il suffit que M, A, B et N, A, C soient dans le même ordre.']
    ])
  ];

  /* ================= Partie III : la contraposée ================= */
  const P3 = [
    () => ({ // énoncé
      consigne: 'Complète la contraposée.', html: 'Si les rapports AM/AB et AN/AC sont {0}, alors les droites (BC) et (MN) sont {1}.',
      trous: [DIFF('Des rapports égaux, c’est pour la réciproque.'), NON('Des rapports différents : les droites ne peuvent pas être parallèles.')], etiquettes: ['égaux', 'différents', 'parallèles', 'non parallèles'], pourquoi: 'Si les droites étaient parallèles, les rapports seraient égaux.', taille: 14
    }),
    () => { // produits en croix puis conclusion
      const n = noms(), m = mesures({ egal: false }), [x, y] = croix(m);
      return { consigne: 'Compare les produits en croix, puis conclus.', html: `${figLeg(n, m)}<p class="ct-don">${position(n, m)}</p>${seg(n, 'SM')} × ${seg(n, 'SC')} = {0}<br>${seg(n, 'SN')} × ${seg(n, 'SB')} = {1}<br>${d1(n)} et ${d2(n)} sont {2}.`,
        trous: [nb(x), nb(y), NON('Les produits en croix sont différents.')], aide: 'Tape les deux produits, puis « parallèles » ou « non parallèles ».', pourquoi: preuve(n, m), taille: 13 };
    },
    () => { // tableau « quel outil ? »
      const E = pick([
        ['Je sais que les droites sont parallèles et je cherche une longueur.', THEO, 'Parallèles connues, longueur cherchée : le théorème.'],
        ['Je connais les longueurs et les rapports sont égaux (même ordre).', RECI, 'Rapports égaux : la réciproque prouve que les droites sont parallèles.'],
        ['Je connais les longueurs et les rapports sont différents.', CONTRA, 'Rapports différents : la contraposée prouve que les droites ne sont pas parallèles.'],
        ['Je veux prouver que deux droites ne sont pas parallèles.', CONTRA, 'C’est le rôle de la contraposée.'],
        ['Je veux prouver que deux droites sont parallèles.', RECI, 'C’est le rôle de la réciproque.']
      ]);
      return { consigne: 'Quel outil choisir ?', html: `${E[0]}<br>J’utilise : {0}`, trous: [E[1]], etiquettes: ['théorème', 'réciproque', 'contraposée'], pourquoi: E[2], taille: 13 };
    },
    () => { // parallèles ou pas ? choix de la propriété
      const n = noms(), m = mesures({}), prop = m.egal ? RECI : CONTRA;
      return { consigne: 'Parallèles ou pas ?', html: `${figLeg(n, m)}<p class="ct-don">${position(n, m)}</p>D’après la {0}, ${d1(n)} et ${d2(n)} sont {1}.`,
        trous: [prop, m.egal ? PARA('Les produits en croix sont égaux.') : NON('Les produits en croix sont différents.')], etiquettes: ['réciproque', 'contraposée', 'parallèles', 'non parallèles'], pourquoi: preuve(n, m), taille: 14 };
    },
    () => { // le cadre de vélo
      const [a, b] = pick([['0,6', '0,58'], ['0,75', '0,74'], ['0,5', '0,52'], ['0,4', '0,41']]);
      return { consigne: 'Le cadre de vélo.', html: `La barre du haut doit être parallèle au sol. L’ingénieur trouve deux rapports exacts : ${a} et ${b}.<br>Les rapports sont {0}, donc la barre et le sol sont {1}.`,
        trous: [DIFF('Même proches, ces nombres ne sont pas égaux.'), NON('Des rapports différents : pas de parallèles.')], etiquettes: ['égaux', 'différents', 'parallèles', 'non parallèles'], pourquoi: `${a} ≠ ${b} : d’après la contraposée, le cadre est à refaire.`, taille: 14 };
    },
    () => { // le pont (papillon)
      const n = { S: 'O', M: 'A', N: 'B', B: 'D', C: 'E' }, m = pick([{ SM: 6, SB: 9, SN: 4, SC: 7 }, { SM: 4, SB: 8, SN: 3, SC: 7 }, { SM: 5, SB: 10, SN: 4, SC: 9 }, { SM: 3, SB: 9, SN: 2, SC: 5 }]);
      Object.assign(m, { type: 'pap', egal: false, u: 'm' }); const [x, y] = croix(m);
      return { consigne: 'Le pont est-il bien construit ?', html: `${figLeg(n, m)}OA × OE = {0} et OB × OD = {1}.<br>(AB) et (DE) sont {2}.`, trous: [nb(x), nb(y), NON('Compare bien les deux produits.')], pourquoi: preuve(n, m), taille: 13, aide: 'Tape les deux produits, puis « parallèles » ou « non parallèles ».' };
    },
    comparer,
    vf([
      ['Si les rapports sont différents, les droites ne sont pas parallèles.', true, ''],
      ['La contraposée sert à calculer une longueur.', false, 'Pour calculer une longueur, c’est le théorème.'],
      ['0,33 = 1/3, donc on peut remplacer 1/3 par 0,33 pour comparer.', false, '0,33 est un arrondi de 1/3 : 3 × 0,33 = 0,99, pas 1.'],
      ['Si l’on trouve 0,5 et 0,53, les droites sont presque parallèles, donc parallèles.', false, 'Différents, même de peu : les droites ne sont pas parallèles.'],
      ['Les produits en croix permettent de comparer sans arrondir.', true, '']
    ])
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.aideSaisie = 'Tape un nombre (0,4 ou 2/5), un nom de segment (AM ou MA) ou un mot. L’unité est facultative.';
})(window.MJ);
