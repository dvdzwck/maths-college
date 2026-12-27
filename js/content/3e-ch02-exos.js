/* Exercices (type A) du chapitre 2 de 3e « Théorème de Thalès ».
   Un exercice par grande partie de la leçon de David (I. Les configurations, II. Le théorème, III. Résoudre des problèmes),
   avec ses situations, ses exemples et ses exercices. Le grand triangle est 2, 3, 4 ou 5 fois plus grand que le petit
   (10 fois pour la pyramide) : les calculs se font de tête, et chaque calcul est guidé étape par étape.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 7,5 = 7.5 = 15/2 = 7,5 cm ; AM = MA = [AM] ; 2/5 = 0,4 = 4/10 ;
   majuscules et accents ignorés dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fmt, rap, egalite, noms, seg, rapports, casSimple, casToit, fig, ombre, charpente, nomSeg, verifierRapports, nb, mot, vraiFaux } = MJ.Th;
  const C = MJ.CONTENT['3e/ch02'];
  const L = 'L';

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };

  /* ================= Partie I : les configurations ================= */
  const TYPES = { emb: ['emboîtée', 'emboitee'], pap: ['papillon'], non: ['aucune', 'non', 'pas de thales', 'aucune configuration', 'ce n est pas une configuration de thales'] };
  const P1 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Deux triangles AMN et ABC forment une configuration de Thalès lorsque les droites (BM) et (CN) sont {0} en A et les droites (MN) et (BC) sont {1}.',
      trous: [mot(['sécantes', 'secantes'], { 'parallèles': 'Les droites (BM) et (CN) se coupent en A.' }), mot(['parallèles', 'paralleles'], { 'perpendiculaires': 'Pas perpendiculaires : parallèles.', 'sécantes': 'Si (MN) et (BC) se coupaient, ce ne serait pas une configuration de Thalès.' })],
      etiquettes: ['sécantes', 'parallèles', 'perpendiculaires', 'égales'], pourquoi: '(BM) et (CN) se coupent en A, et (MN) // (BC).', taille: 13
    }),
    () => { // reconnaître sur une figure
      const t = pick(['emb', 'emb', 'pap', 'pap', 'non', 'nonpap']), n = noms();
      const nom = t === 'emb' ? 'emboîtée' : t === 'pap' ? 'papillon' : 'aucune';
      return { consigne: 'Quelle configuration ?', html: `${fig({ type: t, n, k: t.includes('pap') ? .7 : .5 })}<p class="eg-leg">${MJ.Th.legende(n, t)}</p>Configuration de Thalès : {0}`,
        trous: [mot(TYPES[t === 'nonpap' ? 'non' : t], t.startsWith('non') ? { 'emboîtée': `(${seg(n, 'MN')}) et (${seg(n, 'BC')}) ne sont pas parallèles.`, 'papillon': `(${seg(n, 'MN')}) et (${seg(n, 'BC')}) ne sont pas parallèles.` } : { 'aucune': `On sait que (${seg(n, 'MN')}) // (${seg(n, 'BC')}) : c’est bien une configuration de Thalès.` })],
        etiquettes: ['emboîtée', 'papillon', 'aucune'],
        pourquoi: t === 'emb' ? 'Le petit triangle est dans le grand : configuration emboîtée.' : t === 'pap' ? 'Les deux triangles sont de part et d’autre du sommet commun : configuration papillon.' : 'Sans droites parallèles, pas de configuration de Thalès.', taille: 9 };
    },
    () => { // sommet commun
      const t = pick(['emb', 'pap']), n = noms();
      return { consigne: 'Le sommet commun.', html: `${fig({ type: t, n, k: t === 'pap' ? .7 : .5 })}<p class="eg-leg">${MJ.Th.legende(n, t)}</p>Les triangles ${seg(n, 'SMN')} et ${seg(n, 'SBC')} ont pour sommet commun le point {0}.`,
        trous: [{ rep: n.S, check: s => (s.trim().toUpperCase().replace(/[^A-Z]/g, '') === n.S ? { ok: true } : { ok: false, msg: 'Cherche le point où se coupent les deux droites.' }) }], pourquoi: `Les droites (${seg(n, 'BM')}) et (${seg(n, 'CN')}) se coupent en ${n.S}.`, taille: 3 };
    },
    () => { // les droites parallèles
      const t = pick(['emb', 'pap']), n = noms();
      return { consigne: 'Les droites parallèles.', html: `${fig({ type: t, n, k: t === 'pap' ? .7 : .5, couleurs: false })}<p class="eg-leg">${seg(n, 'SMN')} et ${seg(n, 'SBC')} forment une configuration de Thalès de sommet ${n.S}.</p>Les droites parallèles sont ({0}) et ({1}).`,
        verifier: ([a, b]) => {
          const ok = x => nomSeg(seg(n, 'MN')).check(x).ok || nomSeg(seg(n, 'BC')).check(x).ok;
          const meme = nomSeg(seg(n, 'MN')).check(a).ok === nomSeg(seg(n, 'MN')).check(b).ok;
          return [a, b].map(x => (ok(x) && !meme ? { ok: true } : { ok: false, msg: 'Les côtés parallèles sont ceux qui ne passent pas par le sommet commun.' }));
        },
        trous: [nomSeg(seg(n, 'MN')), nomSeg(seg(n, 'BC'))], pourquoi: `(${seg(n, 'MN')}) // (${seg(n, 'BC')}) : les côtés opposés au sommet ${n.S}.`, taille: 4 };
    },
    () => { // exercice du cours : description en mots, avec sa figure (n : sommet, petit côté, grand côté)
      const E = pick([
        { txt: 'A, M, B sont alignés, ainsi que A, N, C, avec M ∈ [AB], N ∈ [AC] et (MN) // (BC).', t: 'emb', n: 'AMNBC' },
        { txt: 'Les droites (EF) et (GH) se coupent en O, avec O entre E et F, et (EG) // (FH).', t: 'pap', n: 'OEGFH' },
        { txt: 'A, M, B sont alignés, ainsi que A, N, C, mais (MN) et (BC) se coupent.', t: 'non', n: 'AMNBC' },
        { txt: 'Les droites (RS) et (TU) se coupent en K, avec K entre R et S et entre T et U, et (RT) // (SU).', t: 'pap', n: 'KRTSU' },
        { txt: 'D ∈ [OE] et F ∈ [OG], et (DF) // (EG).', t: 'emb', n: 'ODFEG' },
        { txt: 'Les points O, P, Q sont alignés, ainsi que O, R, S, mais (PR) n’est pas parallèle à (QS).', t: 'non', n: 'OPRQS' }
      ]);
      const [S, M, N, B, C2] = E.n;
      return { consigne: 'Configuration de Thalès ?', html: `${fig({ type: E.t, n: { S, M, N, B, C: C2 }, k: E.t === 'pap' ? .7 : .5, couleurs: false })}${E.txt}<br>Configuration : {0}`, trous: [mot(TYPES[E.t])], etiquettes: ['emboîtée', 'papillon', 'aucune'],
        pourquoi: E.t === 'emb' ? 'Les points sont sur les côtés du grand triangle : emboîtée.' : E.t === 'pap' ? 'Le point d’intersection est entre les points : les triangles sont de part et d’autre, configuration papillon.' : 'Les droites ne sont pas parallèles : pas de configuration de Thalès.', taille: 9 };
    },
    () => { // vrai / faux
      const E = pick([
        ['Dans une configuration de Thalès, les deux triangles ont un sommet commun.', true, ''],
        ['Dans une configuration papillon, le sommet commun est entre M et B.', true, ''],
        ['Dans une configuration emboîtée, M est toujours le milieu de [AB].', false, 'M est sur [AB], mais pas forcément au milieu.'],
        ['Pour avoir une configuration de Thalès, il faut deux droites perpendiculaires.', false, 'Il faut deux droites parallèles.'],
        ['Si (MN) et (BC) se coupent, ce n’est pas une configuration de Thalès.', true, ''],
        ['Une configuration de Thalès peut être emboîtée ou papillon.', true, '']
      ]);
      return { consigne: 'Vrai ou faux ?', html: `${E[0]}<br>Réponse : {0}`, trous: [vraiFaux(E[1], E[2])], etiquettes: ['vrai', 'faux'], pourquoi: E[2] || 'C’est bien ce que dit le cours.', taille: 6 };
    },
    () => ({ // ordre des points
      consigne: 'Complète.', html: 'Dans les deux configurations, le point A est toujours le {0} aux deux triangles. Les points A, M, B sont {1}.',
      trous: [mot(['sommet commun']), mot(['alignés', 'alignes'], { 'parallèles': 'Des points sont alignés ; des droites sont parallèles.' })], etiquettes: ['sommet commun', 'milieu', 'alignés', 'parallèles'], pourquoi: 'A est le sommet commun, et M est sur la droite (AB).', taille: 14
    }),
    () => ({ // la charpente
      consigne: 'La charpente du toit.', html: charpente() + 'Voici un toit vu de face : A est son sommet, [AB] et [AC] sont ses deux pentes. La poutre et le plancher sont horizontaux, donc ({0}) // ({1}). Les triangles AMN et ABC forment une configuration {2}.',
      trous: [nomSeg('MN'), nomSeg('BC'), mot(TYPES.emb)], etiquettes: ['MN', 'BC', 'AB', 'emboîtée', 'papillon'], pourquoi: 'Deux horizontales sont parallèles, et le petit triangle AMN est dans le grand : emboîtée.', taille: 9,
      verifier: ([a, b, c]) => { const x = nomSeg('MN').check(a).ok, y = nomSeg('BC').check(b).ok, x2 = nomSeg('BC').check(a).ok, y2 = nomSeg('MN').check(b).ok; const ok = (x && y) || (x2 && y2); return [{ ok }, { ok }, mot(TYPES.emb).check(c)]; }
    })
  ];

  /* ================= Calcul guidé =================
     Trois étapes, comme sur une copie : l'égalité des rapports, les valeurs, puis le produit en croix et son résultat. */
  /* Étape « égalité des trois rapports » : trois cases à compléter avec des étiquettes */
  const etapeRapports = n => {
    const R = rapports(n);
    return { titre: 'Écris l’égalité des trois rapports.', html: `${rap('{0}', R[0][1])} = ${rap(R[1][0], '{1}')} = ${rap('{2}', R[2][1])}`, taille: 4,
      trous: [nomSeg(R[0][0]), nomSeg(R[1][1], { [seg(n, 'NC')]: `On part du sommet ${n.S} : ${R[1][1]}, pas ${seg(n, 'NC')}.` }), nomSeg(R[2][0])],
      etiquettes: shuffle([R[0][0], R[1][1], R[2][0], seg(n, 'NC')]), pourquoi: `${R.map(([x, y]) => x + '/' + y).join(' = ')} : petit triangle en haut, grand en bas.` };
  };
  /* Étape « valeurs » : a/b = c/d, où l'inconnue garde son nom. cases = [a, b, c, d], nombre ou texte ; avant : rappel affiché devant */
  const etapeValeurs = (avant, cases, titre = 'Remplace par les longueurs connues.') => {
    let k = 0; const trous = [];
    const t = cases.map(x => { if (typeof x !== 'number') return x; trous.push(nb(x)); return `{${k++}}`; });
    return { titre, html: `${avant ? `${avant}<br>` : ''}${rap(t[0], t[1])} = ${rap(t[2], t[3])}`, trous, taille: 3, aide: 'Écris un nombre dans chaque case.',
      pourquoi: `On remplace chaque longueur connue : ${cases.slice(0, 2).map(x => (typeof x === 'number' ? fmt(x) : x)).join('/')} = ${cases.slice(2).map(x => (typeof x === 'number' ? fmt(x) : x)).join('/')}.` };
  };
  /* Étape « produit en croix » : nom = (a × b) ÷ c = résultat. a et b dans n'importe quel ordre */
  const etapeCroix = (nom, a, b, c, u = 'cm', msgs = {}) => ({
    titre: 'Écris le produit en croix, puis calcule.', html: `${nom} = ${rap('{0} × {1}', '{2}')} = {3} ${u}`, taille: 3, aide: 'Écris un nombre dans chaque case.',
    trous: [nb(a), nb(b), nb(c), nb(a * b / c, msgs, { genre: L })],
    verifier: v => {
      const est = (x, y) => nb(y).check(x).ok, M = 'On multiplie les deux nombres en diagonale, puis on divise par le troisième.';
      const ordre = est(v[0], b) && !est(v[0], a) ? [b, a] : [a, b];
      return [...ordre.map((x, i) => (est(v[i], x) ? { ok: true } : { ok: false, msg: M })), est(v[2], c) ? { ok: true } : { ok: false, msg: M }, nb(a * b / c, msgs, { genre: L }).check(v[3])];
    },
    corrigerTout: true, pourquoi: `${nom} = ${fmt(a)} × ${fmt(b)} ÷ ${fmt(c)} = ${fmt(a * b / c)} ${u}.`
  });
  const PLUS = 'Thalès, c’est de la proportionnalité : on multiplie et on divise, on n’ajoute pas.';

  /* ================= Partie II : le théorème ================= */
  const P2cours = [
    () => ({ // énoncé
      consigne: 'Complète le théorème.', html: 'Si les droites (BM) et (CN) sont sécantes en A et si les droites (MN) et (BC) sont {0}, alors les longueurs des côtés des triangles AMN et ABC sont {1}.',
      trous: [mot(['parallèles', 'paralleles']), mot(['proportionnelles'], { 'égales': 'Les longueurs ne sont pas égales : le petit triangle est une réduction du grand.' })],
      etiquettes: ['parallèles', 'perpendiculaires', 'proportionnelles', 'égales'], pourquoi: 'Ce sont les hypothèses et la conclusion du théorème de Thalès.', taille: 15
    }),
    () => { // la démonstration à remettre dans l'ordre
      const c = casSimple(), n = noms(true), R = rapports(n), l = c.L;
      const phrases = [
        `Les droites (${seg(n, 'BM')}) et (${seg(n, 'CN')}) sont sécantes en ${n.S}, et (${seg(n, 'MN')}) // (${seg(n, 'BC')}).`,
        `D’après le théorème de Thalès : ${egalite(R)}`,
        `On remplace par les longueurs connues : ${rap(l.SM, l.SB)} = ${rap(R[2][0], l.BC)}`,
        `Avec le produit en croix : ${R[2][0]} = ${rap(`${l.SM} × ${l.BC}`, l.SB)}`,
        `Donc ${R[2][0]} = ${l.MN} cm.`
      ];
      return { consigne: `Remets dans l’ordre la démonstration qui calcule ${R[2][0]}.`, html: '', phrases: shuffle(phrases),
        trous: phrases.map(p => ({ rep: p, check: s => ({ ok: s === p, msg: 'Pense à l’ordre : ce que l’on sait, le théorème, les valeurs, le calcul, la conclusion.' }) })),
        pourquoi: 'Ce que l’on sait, le théorème, les valeurs, le produit en croix, puis la conclusion avec l’unité.' };
    }
  ];
  const P2rapports = [
    () => { // écrire les rapports avec des étiquettes
      const n = noms(), t = pick(['emb', 'pap']), R = rapports(n);
      const etiq = shuffle([...new Set([R[0][0], R[0][1], R[1][1], R[2][0], seg(n, 'MB'), seg(n, 'NC')])]);
      return { consigne: 'Complète l’égalité des trois rapports.', html: `${fig({ type: t, n, k: t === 'pap' ? .7 : .5 })}<p class="eg-leg">(${seg(n, 'MN')}) // (${seg(n, 'BC')})</p><p class="c-big">${rap('{0}', '{1}')} = ${rap(R[1][0], '{2}')} = ${rap('{3}', R[2][1])}</p>`,
        trous: [nomSeg(R[0][0]), nomSeg(R[0][1], { [seg(n, 'MB')]: `On part toujours du sommet commun ${n.S} : ${R[0][1]}, pas ${seg(n, 'MB')}.` }), nomSeg(R[1][1], { [seg(n, 'NC')]: `On part du sommet ${n.S} : ${R[1][1]}.` }), nomSeg(R[2][0])],
        etiquettes: etiq, pourquoi: `${R.map(([a, b]) => a + '/' + b).join(' = ')} : petit triangle en haut, grand en bas.`, taille: 4 };
    },
    () => { // écrire l'égalité en entier (exercice du cours) : six cases en écriture fractionnaire
      const n = pick([{ S: 'O', M: 'R', N: 'T', B: 'S', C: 'U' }, noms()]), t = pick(['emb', 'pap']), R = rapports(n);
      return { consigne: 'Écris l’égalité des trois rapports.', html: `${fig({ type: t, n, k: t === 'pap' ? .75 : .5 })}<p class="eg-leg">Les droites (${seg(n, 'MB')}) et (${seg(n, 'NC')}) sont sécantes en ${n.S} et (${seg(n, 'MN')}) // (${seg(n, 'BC')}).</p>${rap('{0}', '{1}')} = ${rap('{2}', '{3}')} = ${rap('{4}', '{5}')}`,
        trous: R.flat().map(x => nomSeg(x)), verifier: verifierRapports(n), corrigerTout: true, taille: 3, aide: 'Écris le nom d’un segment dans chaque case (deux lettres).',
        pourquoi: `${R.map(([a, b]) => a + '/' + b).join(' = ')} (les rapports inverses ${R.map(([a, b]) => b + '/' + a).join(' = ')} sont aussi justes).` };
    }
  ];
  const parall = n => `(${seg(n, 'MN')}) // (${seg(n, 'BC')}), longueurs en cm.`;
  const P2calculs = [
    () => { // un côté du grand triangle (emboîtée)
      const c = casSimple(), n = noms(true), l = c.L;
      return { consigne: `Calcule ${seg(n, 'SC')}.`, html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: l.SM, SN: l.SN, SB: l.SB, SC: '?' } })}<p class="eg-leg">${parall(n)}</p>`,
        etapes: [etapeRapports(n), etapeValeurs(`${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'SN'), seg(n, 'SC'))} &nbsp;donc`, [l.SM, l.SB, l.SN, seg(n, 'SC')]), etapeCroix(seg(n, 'SC'), l.SB, l.SN, l.SM, 'cm', { [l.SN + l.SB - l.SM]: PLUS })] };
    },
    () => { // MN (emboîtée)
      const c = casSimple(), n = noms(true), l = c.L;
      return { consigne: `Calcule ${seg(n, 'MN')}.`, html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: l.SM, SB: l.SB, BC: l.BC, MN: '?' } })}<p class="eg-leg">${parall(n)}</p>`,
        etapes: [etapeRapports(n), etapeValeurs(`${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'MN'), seg(n, 'BC'))} &nbsp;donc`, [l.SM, l.SB, seg(n, 'MN'), l.BC]), etapeCroix(seg(n, 'MN'), l.SM, l.BC, l.SB, 'cm', { [l.BC - (l.SB - l.SM)]: PLUS })] };
    },
    () => { // papillon
      const c = casSimple(), n = noms(), l = c.L, quoi = pick(['BC', 'MN']), autre = quoi === 'BC' ? 'MN' : 'BC';
      return { consigne: `Configuration papillon : calcule ${seg(n, quoi)}.`, html: `${fig({ type: 'pap', n, k: c.k, cotes: { SM: l.SM, SB: l.SB, [autre]: l[autre], [quoi]: '?' } })}<p class="eg-leg">${parall(n)}</p>`,
        etapes: [etapeRapports(n), etapeValeurs(`${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'MN'), seg(n, 'BC'))} &nbsp;donc`, quoi === 'BC' ? [l.SM, l.SB, l.MN, seg(n, 'BC')] : [l.SM, l.SB, seg(n, 'MN'), l.BC]),
          quoi === 'BC' ? etapeCroix(seg(n, 'BC'), l.SB, l.MN, l.SM) : etapeCroix(seg(n, 'MN'), l.SM, l.BC, l.SB)] };
    },
    () => { // exercice du cours : en déduire EC = AC − AE
      const c = casSimple(), n = { S: 'A', M: 'D', N: 'E', B: 'B', C: 'C' }, l = c.L;
      return { consigne: 'Calcule AC, puis EC.', html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: l.SM, SB: l.SB, SN: l.SN, SC: '?' } })}<p class="eg-leg">${parall(n)}</p>`,
        etapes: [etapeValeurs(`${rap('AD', 'AB')} = ${rap('AE', 'AC')} &nbsp;donc`, [l.SM, l.SB, l.SN, 'AC']), etapeCroix('AC', l.SB, l.SN, l.SM),
          { titre: 'Déduis-en EC.', html: 'EC = AC − AE = {0} − {1} = {2} cm', taille: 3, aide: 'Écris un nombre dans chaque case.', trous: [nb(l.SC), nb(l.SN), nb(l.NC, {}, { genre: L })], pourquoi: `EC = ${l.SC} − ${l.SN} = ${l.NC} cm.` }] };
    },
    () => { // le piège : M sur [AB], AB = AM + MB
      const c = casSimple(), n = noms(true), l = c.L;
      return { consigne: `Attention au piège : calcule ${seg(n, 'BC')}.`, html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: l.SM, MB: l.MB, MN: l.MN, BC: '?' } })}<p class="eg-leg">${parall(n)}</p>`,
        etapes: [{ titre: 'Le rapport part du sommet commun.', html: `${seg(n, 'SB')} = ${seg(n, 'SM')} + ${seg(n, 'MB')} = {0} cm`, taille: 3, aide: 'Écris un nombre.', trous: [nb(l.SB, { [l.MB]: `Ajoute ${seg(n, 'SM')} et ${seg(n, 'MB')}.` }, { genre: L })], pourquoi: `${seg(n, 'SB')} = ${l.SM} + ${l.MB} = ${l.SB} cm.` },
          etapeValeurs(`${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'MN'), seg(n, 'BC'))} &nbsp;donc`, [l.SM, l.SB, l.MN, seg(n, 'BC')]), etapeCroix(seg(n, 'BC'), l.SB, l.MN, l.SM)] };
    }
  ];

  /* ================= Partie III : problèmes =================
     Les ombres et les hauteurs sont proportionnelles : petit objet en haut, grand objet en bas. */
  const m = x => fmt(x) + '\u00a0m';
  const AIDE_OMBRE = 'Petit objet en haut, grand objet en bas : les distances au sol à gauche, les hauteurs à droite.';
  /* Hauteur H du grand objet : dP/dG = hP/H */
  const guideHauteur = (dP, dG, hP, nom = 'H') => [etapeValeurs('', [dP, dG, hP, nom], AIDE_OMBRE), etapeCroix(nom, dG, hP, dP, 'm', { [hP + dG - dP]: 'Ce n’est pas une addition : utilise les rapports.' })];
  const P3 = [
    () => { // l'arbre et l'ombre
      const [h, d, k] = pick([[1.5, 2, 4], [1.5, 3, 2], [1.5, 1, 4], [1.5, 3, 4]]);
      return { consigne: 'La hauteur de l’arbre.', html: `${ombre({ grand: 'arbre', petit: 'perso', dP: d, dG: d * k, hP: h, labels: { hP: m(h), dP: m(d), dG: m(d * k), hG: 'H = ?' } })}Lina mesure ${m(h)}, son ombre ${m(d)} et l’ombre de l’arbre ${m(d * k)}. Quelle est la hauteur H de l’arbre ?`, etapes: guideHauteur(d, d * k, h) };
    },
    () => { // la pyramide de Thalès
      const [h, s, S] = pick([[2, 3, 30], [3, 4, 40], [2, 5, 50], [3, 5, 50], [2, 4, 40]]);
      return { consigne: 'Comme Thalès !', html: `${ombre({ grand: 'pyramide', petit: 'baton', dP: s, dG: S, hP: h, labels: { hP: m(h), dP: m(s), dG: m(S), hG: 'H = ?' } })}Un bâton de ${m(h)} a une ombre de ${m(s)}. Au même instant, l’ombre de la pyramide (mesurée depuis son centre) est de ${m(S)}. Quelle est la hauteur H de la pyramide ?`, etapes: guideHauteur(s, S, h) };
    },
    () => { // pourquoi parallèles
      return { consigne: 'Faire apparaître la configuration.', html: ombre({ grand: 'pyramide', petit: 'baton', dP: 3, dG: 12, hP: 1.2 }) + 'Le bâton et la hauteur de la pyramide (en pointillés) sont tous les deux {0}, donc ils sont {1}.', trous: [mot(['verticaux']), mot(['parallèles', 'paralleles'])], etiquettes: ['verticaux', 'horizontaux', 'parallèles', 'perpendiculaires'], pourquoi: 'Deux verticales sont parallèles : c’est la paire de droites parallèles de Thalès.', taille: 13 };
    },
    () => ({ // méthode face à un problème
      consigne: 'Complète la méthode.', html: 'Face à un problème concret : faire un {0}, repérer le sommet commun et les deux droites {1}, puis convertir toutes les longueurs dans la même {2}.',
      trous: [mot(['schéma', 'schema', 'dessin', 'croquis']), mot(['parallèles', 'paralleles']), mot(['unité', 'unite'])], etiquettes: ['schéma', 'parallèles', 'unité', 'perpendiculaires'], pourquoi: 'Schéma, sommet commun et parallèles, même unité.', taille: 13
    }),
    () => { // basket : unités
      const [plot, dp, k] = pick([[50, 2, 4], [40, 2, 5], [60, 1, 5], [80, 3, 5], [50, 3, 4]]), h = plot / 100;
      return { consigne: 'Le panneau de basket.', html: `${ombre({ grand: 'panneau', petit: 'plot', dP: dp, dG: dp * k, hP: h, visee: true, labels: { hP: plot + ' cm', dP: m(dp), dG: m(dp * k), hG: 'H = ?' } })}Depuis le ballon au sol, le haut d’un plot de ${plot} cm (à ${m(dp)}) est aligné avec le haut du panneau (à ${m(dp * k)}). Quelle est la hauteur H du panneau ?`,
        etapes: [{ titre: 'Mets tout dans la même unité.', html: `${plot} cm = {0} m`, taille: 4, aide: 'Écris un nombre.', trous: [nb(h, { [plot / 10]: '1 m = 100 cm.' })], pourquoi: `${plot} cm = ${m(h)}.` }, ...guideHauteur(dp, dp * k, h)] };
    },
    () => { // retrouver une ombre
      const [h, s, k] = pick([[2, 3, 4], [2, 3, 5], [3, 2, 3], [2, 1, 4], [3, 4, 2], [2, 5, 3]]);
      return { consigne: 'La longueur de l’ombre.', html: `${ombre({ grand: 'obelisque', petit: 'baton', dP: s, dG: s * k, hP: h, labels: { hP: m(h), dP: m(s), hG: m(h * k), dG: 'd = ?' } })}Un bâton de ${m(h)} a une ombre de ${m(s)}. Au même instant, quelle est la longueur d de l’ombre d’un obélisque de ${m(h * k)} ?`,
        etapes: [etapeValeurs('', [h, h * k, s, 'd'], 'Petit objet en haut, grand objet en bas : les hauteurs à gauche, les ombres à droite.'), etapeCroix('d', h * k, s, h, 'm')] };
    },
    () => { // charpente : la poutre
      const c = casToit(), l = c.L;
      return { consigne: 'La charpente.', html: `${charpente({ c, cotes: { SM: m(l.SM), SB: m(l.SB), BC: m(l.BC), MN: '?' } })}Voici un toit vu de face. La poutre et le plancher sont horizontaux. Quelle est la longueur de la poutre ?`,
        etapes: [etapeValeurs(`${rap('AM', 'AB')} = ${rap('MN', 'BC')} &nbsp;donc`, [l.SM, l.SB, 'MN', l.BC]), etapeCroix('MN', l.SM, l.BC, l.SB, 'm')] };
    },
    () => { // rampe du chantier : hauteur d'un support
      const [d1, h1, k] = pick([[4, 1, 3], [5, 2, 2], [3, 2, 3], [2, 1, 4], [4, 2, 2], [3, 1, 5]]);
      return { consigne: 'La rampe de la pyramide.', html: `${ombre({ grand: 'poteau', petit: 'poteau', dP: d1, dG: d1 * k, hP: h1, labels: { hP: m(h1), dP: m(d1), dG: m(d1 * k), hG: 'H = ?' } })}Une rampe droite part du sol. À ${m(d1)} du départ, un poteau vertical de ${m(h1)} la soutient. Quelle est la hauteur H du poteau placé à ${m(d1 * k)} du départ ?`, etapes: guideHauteur(d1, d1 * k, h1) };
    }
  ];

  C.exos = {
    p1: () => serie(P1, 8),
    p2: () => [P2cours[0](), ...shuffle(P2rapports).map(f => f()), P2cours[1](), ...serie(P2calculs, 3)],
    p3: () => serie(P3, 6)
  };
  C.gens = { P1, P2cours, P2rapports, P2calculs, P3 };   // pour les vérifications
  C.aideSaisie = 'Tape un nom de segment (AM ou MA), un nombre ou un mot. L’unité est facultative.';
})(window.MJ);
