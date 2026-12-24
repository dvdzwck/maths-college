/* Exercices (type A) du chapitre 2 de 3e « Théorème de Thalès ».
   Un exercice par grande partie de la leçon de David (I. Les configurations, II. Le théorème, III. Résoudre des problèmes),
   avec ses situations, ses exemples et ses exercices. Les longueurs sont choisies pour que les calculs se fassent de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 7,5 = 7.5 = 15/2 = 7,5 cm ; AM = MA = [AM] ; 2/5 = 0,4 = 4/10 ;
   majuscules et accents ignorés dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fmt, rap, egalite, fr, noms, seg, rapports, cas, casToit, fig, ombre, charpente, nomSeg, nb, mot, vraiFaux } = MJ.Th;
  const C = MJ.CONTENT['3e/ch02'];
  const L = 'L';

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const donnees = (n, c, cles, u = 'cm') => cles.map(k => `${seg(n, k)} = ${fmt(c.L[k])} ${u}`).join(', ');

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
      consigne: 'La charpente du toit.', html: charpente() + 'Voici un toit vu de face : A est son sommet, [AB] et [AC] sont ses deux pentes. La poutre [MN] et le plancher [BC] sont horizontaux, donc ({0}) // ({1}). Les triangles AMN et ABC forment une configuration {2}.',
      trous: [nomSeg('MN'), nomSeg('BC'), mot(TYPES.emb)], etiquettes: ['MN', 'BC', 'AB', 'emboîtée', 'papillon'], pourquoi: 'Deux horizontales sont parallèles, et le petit triangle AMN est dans le grand : emboîtée.', taille: 9,
      verifier: ([a, b, c]) => { const x = nomSeg('MN').check(a).ok, y = nomSeg('BC').check(b).ok, x2 = nomSeg('BC').check(a).ok, y2 = nomSeg('MN').check(b).ok; const ok = (x && y) || (x2 && y2); return [{ ok }, { ok }, mot(TYPES.emb).check(c)]; }
    })
  ];

  /* ================= Partie II : le théorème ================= */
  const P2 = [
    () => ({ // énoncé
      consigne: 'Complète le théorème.', html: 'Si les droites (BM) et (CN) sont sécantes en A et si les droites (MN) et (BC) sont {0}, alors les longueurs des côtés des triangles AMN et ABC sont {1}.',
      trous: [mot(['parallèles', 'paralleles']), mot(['proportionnelles'], { 'égales': 'Les longueurs ne sont pas égales : le petit triangle est une réduction du grand.' })],
      etiquettes: ['parallèles', 'perpendiculaires', 'proportionnelles', 'égales'], pourquoi: 'Ce sont les hypothèses et la conclusion du théorème de Thalès.', taille: 15
    }),
    () => { // écrire les rapports avec des étiquettes
      const n = noms(), t = pick(['emb', 'pap']), R = rapports(n);
      const etiq = shuffle([...new Set([R[0][0], R[0][1], R[1][1], R[2][0], seg(n, 'MB'), seg(n, 'NC')])]);
      return { consigne: 'Écris l’égalité des trois rapports.', html: `${fig({ type: t, n, k: t === 'pap' ? .7 : .5 })}<p class="eg-leg">(${seg(n, 'MN')}) // (${seg(n, 'BC')})</p><p class="c-big">${rap('{0}', '{1}')} = ${rap(R[1][0], '{2}')} = ${rap('{3}', R[2][1])}</p>`,
        trous: [nomSeg(R[0][0]), nomSeg(R[0][1], { [seg(n, 'MB')]: `On part toujours du sommet commun ${n.S} : ${R[0][1]}, pas ${seg(n, 'MB')}.` }), nomSeg(R[1][1], { [seg(n, 'NC')]: `On part du sommet ${n.S} : ${R[1][1]}.` }), nomSeg(R[2][0])],
        etiquettes: etiq, pourquoi: `${R.map(([a, b]) => a + '/' + b).join(' = ')} : petit triangle en haut, grand en bas.`, taille: 4 };
    },
    () => { // écrire l'égalité en entier (exercice du cours)
      const n = { S: 'O', M: 'R', N: 'T', B: 'S', C: 'U' };
      return { consigne: 'Écris l’égalité des trois rapports.', html: `${fig({ type: 'pap', n, k: .75 })}<p class="eg-leg">Les droites (RS) et (TU) sont sécantes en O et (RT) // (SU).</p>{0}`,
        trous: [{ rep: 'OR/OS = OT/OU = RT/SU', check: s => { const r = MJ.Th.memeRapports(n, s); return r === null ? { ok: false, msg: 'Écris trois rapports séparés par « = », sur le modèle XY/XZ = …/… = …/…' } : r ? { ok: true } : { ok: false, msg: 'Petit triangle ORT en haut, grand triangle OSU en bas, dans le même ordre.' }; } }],
        pourquoi: 'OR/OS = OT/OU = RT/SU (les rapports inverses OS/OR = OU/OT = SU/RT sont aussi justes).', taille: 22, aide: 'Tape les trois rapports avec / et =, par exemple : XY/XZ = …/… = …/…' };
    },
    () => { // conjecturer : calculer les trois rapports
      const c = cas(), n = noms(true);
      return { consigne: 'Calcule les rapports (fractions simplifiées ou décimaux).', html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: fmt(c.L.SM), SB: fmt(c.L.SB), MN: fmt(c.L.MN), BC: fmt(c.L.BC) } })}${donnees(n, c, ['SM', 'SB', 'MN', 'BC'])}.<br>${rap(seg(n, 'SM'), seg(n, 'SB'))} = {0} &nbsp; et &nbsp; ${rap(seg(n, 'MN'), seg(n, 'BC'))} = {1}`,
        trous: [0, 1].map(() => ({ ...nb(c.k, { [1 / c.k]: 'Le petit côté en haut, le grand en bas.' }), rep: fr(c.p, c.q) })), pourquoi: `Les deux rapports valent ${fr(c.p, c.q)} : le petit triangle est une réduction du grand.`, taille: 5 };
    },
    () => { // calculer un côté du grand triangle (emboîtée)
      const c = cas(), n = noms(true);
      return { consigne: 'Calcule la longueur.', html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: fmt(c.L.SM), SN: fmt(c.L.SN), SB: fmt(c.L.SB) } })}<p class="eg-leg">(${seg(n, 'MN')}) // (${seg(n, 'BC')}), longueurs en cm.</p>${rap(fmt(c.L.SM), fmt(c.L.SB))} = ${rap(fmt(c.L.SN), seg(n, 'SC'))} &nbsp; donc &nbsp; ${seg(n, 'SC')} = {0} cm`,
        trous: [nb(c.L.SC, { [c.L.SN * c.k]: 'Le produit en croix : ' + seg(n, 'SC') + ' = ' + fmt(c.L.SN) + ' × ' + fmt(c.L.SB) + ' ÷ ' + fmt(c.L.SM) + '.', [c.L.SN + c.L.SB - c.L.SM]: 'Thalès, c’est de la proportionnalité : on multiplie, on n’ajoute pas.' }, { genre: L })],
        pourquoi: `${seg(n, 'SC')} = ${fmt(c.L.SN)} × ${fmt(c.L.SB)} ÷ ${fmt(c.L.SM)} = ${fmt(c.L.SC)} cm.` };
    },
    () => { // calculer MN (emboîtée)
      const c = cas({ demi: true }), n = noms(true);
      return { consigne: 'Calcule la longueur.', html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: fmt(c.L.SM), BC: fmt(c.L.BC), MN: '?' } })}<p class="eg-leg">(${seg(n, 'MN')}) // (${seg(n, 'BC')}), ${seg(n, 'SB')} = ${fmt(c.L.SB)} cm.</p>${seg(n, 'MN')} = {0} cm`,
        trous: [nb(c.L.MN, { [c.L.BC / c.k]: 'Le petit côté MN est plus court que BC.', [c.L.BC - (c.L.SB - c.L.SM)]: 'On ne soustrait pas : on utilise le rapport.' }, { genre: L })],
        pourquoi: `${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'MN'), seg(n, 'BC'))} : ${seg(n, 'MN')} = ${fmt(c.L.SM)} × ${fmt(c.L.BC)} ÷ ${fmt(c.L.SB)} = ${fmt(c.L.MN)} cm.` };
    },
    () => { // papillon
      const c = cas(), n = noms(), quoi = pick(['BC', 'MN']);
      const cotes = { SM: fmt(c.L.SM), SB: fmt(c.L.SB) }; cotes[quoi] = '?'; cotes[quoi === 'BC' ? 'MN' : 'BC'] = fmt(c.L[quoi === 'BC' ? 'MN' : 'BC']);
      return { consigne: 'Configuration papillon : calcule la longueur.', html: `${fig({ type: 'pap', n, k: c.k, cotes })}<p class="eg-leg">(${seg(n, 'MN')}) // (${seg(n, 'BC')}), longueurs en cm.</p>${seg(n, quoi)} = {0} cm`,
        trous: [nb(c.L[quoi], { [quoi === 'BC' ? c.L.MN * c.k : c.L.BC / c.k]: 'Le rapport est à l’envers : petit triangle en haut, grand en bas.' }, { genre: L })],
        pourquoi: `${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'MN'), seg(n, 'BC'))} = ${fr(c.p, c.q)}, donc ${seg(n, quoi)} = ${fmt(c.L[quoi])} cm.` };
    },
    () => { // exercice du cours : en déduire une longueur EC = AC − AE
      const c = cas(), n = { S: 'A', M: 'D', N: 'E', B: 'B', C: 'C' };
      return { consigne: 'En déduire une longueur.', html: `${fig({ type: 'emb', n, k: c.k })}<p class="eg-leg">(DE) // (BC), AD = ${fmt(c.L.SM)} cm, AB = ${fmt(c.L.SB)} cm, AE = ${fmt(c.L.SN)} cm.</p>AC = {0} cm, donc EC = {1} cm.`,
        trous: [nb(c.L.SC, {}, { genre: L }), nb(c.L.NC, { [c.L.SC]: 'EC = AC − AE.' }, { genre: L })], pourquoi: `AC = ${fmt(c.L.SN)} × ${fmt(c.L.SB)} ÷ ${fmt(c.L.SM)} = ${fmt(c.L.SC)} cm, puis EC = ${fmt(c.L.SC)} − ${fmt(c.L.SN)} = ${fmt(c.L.NC)} cm.` };
    },
    () => { // M sur [AB] : AB = AM + MB
      const c = cas(), n = noms(true);
      return { consigne: 'Attention au piège !', html: `${fig({ type: 'emb', n, k: c.k, cotation: true, cotes: { SM: fmt(c.L.SM), MB: fmt(c.L.MB), MN: fmt(c.L.MN), BC: '?' } })}<p class="eg-leg">(${seg(n, 'MN')}) // (${seg(n, 'BC')}), longueurs en cm.</p>${seg(n, 'SB')} = {0} cm, donc ${seg(n, 'BC')} = {1} cm.`,
        trous: [nb(c.L.SB, { [c.L.MB]: `${seg(n, 'SB')} = ${seg(n, 'SM')} + ${seg(n, 'MB')}.` }, { genre: L }), nb(c.L.BC, { [c.L.MN * c.L.MB / c.L.SM]: `Le rapport utilise ${seg(n, 'SB')}, pas ${seg(n, 'MB')}.` }, { genre: L })],
        pourquoi: `${seg(n, 'SB')} = ${fmt(c.L.SM)} + ${fmt(c.L.MB)} = ${fmt(c.L.SB)} cm, puis ${seg(n, 'BC')} = ${fmt(c.L.MN)} × ${fmt(c.L.SB)} ÷ ${fmt(c.L.SM)} = ${fmt(c.L.BC)} cm.` };
    },
    () => ({ // méthode
      consigne: 'Complète la méthode.', html: 'On écrit l’égalité des trois rapports, on remplace par les longueurs connues, puis on calcule avec le {0}. On conclut avec l’{1}.',
      trous: [mot(['produit en croix']), mot(['unité', 'unite'])], etiquettes: ['produit en croix', 'unité', 'somme', 'théorème de Pythagore'], pourquoi: 'Produit en croix, puis conclusion avec l’unité.', taille: 16
    })
  ];

  /* ================= Partie III : problèmes ================= */
  const P3 = [
    () => { // l'arbre et l'ombre
      const [h, d, m] = pick([[1.6, 2, 4], [1.5, 2, 5], [1.5, 3, 4], [1.8, 2, 5], [1.2, 2, 6], [1.6, 2, 5], [1.5, 1, 8]]);
      return { consigne: 'La hauteur de l’arbre.', html: `${ombre({ grand: 'arbre', petit: 'perso', dP: d, dG: d * m, hP: h, labels: { hP: fmt(h) + ' m', dP: d + ' m', dG: d * m + ' m', hG: '?' } })}Lina mesure ${fmt(h)} m, son ombre ${d} m et l’ombre de l’arbre ${d * m} m. L’arbre mesure {0} m.`,
        trous: [nb(h * m, { [d * m * d / h]: 'Le rapport est à l’envers.', [h + d * m - d]: 'Ce n’est pas une addition : utilise le rapport des ombres.' }, { genre: L })], pourquoi: `${rap(d, d * m)} = ${rap(fmt(h), 'H')} donc H = ${d * m} × ${fmt(h)} ÷ ${d} = ${fmt(h * m)} m.` };
    },
    () => { // la pyramide de Thalès
      const [h, s, S] = pick([[1, 2, 140], [2, 3, 210], [1.5, 2, 180], [1, 1.5, 210], [2, 4, 280]]);
      return { consigne: 'Comme Thalès !', html: `${ombre({ grand: 'pyramide', petit: 'baton', dP: s, dG: S / 20, hP: h, labels: { hP: fmt(h) + ' m', dP: fmt(s) + ' m', dG: S + ' m', hG: '?' } })}Un bâton de ${fmt(h)} m a une ombre de ${fmt(s)} m. Au même instant, l’ombre de la pyramide (mesurée depuis son centre) est de ${S} m. La pyramide mesure {0} m.`,
        trous: [nb(h * S / s, {}, { genre: L })], pourquoi: `La pyramide est ${S / s} fois plus haute que le bâton : ${fmt(h)} × ${fmt(S / s)} = ${fmt(h * S / s)} m.` };
    },
    () => { // pourquoi parallèles
      return { consigne: 'Faire apparaître la configuration.', html: ombre({ grand: 'pyramide', petit: 'baton', dP: 3, dG: 12, hP: 1.2 }) + 'Le bâton et la hauteur de la pyramide (en pointillés) sont tous les deux {0}, donc ils sont {1}.', trous: [mot(['verticaux']), mot(['parallèles', 'paralleles'])], etiquettes: ['verticaux', 'horizontaux', 'parallèles', 'perpendiculaires'], pourquoi: 'Deux verticales sont parallèles : c’est la paire de droites parallèles de Thalès.', taille: 13 };
    },
    () => ({ // méthode face à un problème
      consigne: 'Complète la méthode.', html: 'Face à un problème concret : faire un {0}, repérer le sommet commun et les deux droites {1}, puis convertir toutes les longueurs dans la même {2}.',
      trous: [mot(['schéma', 'schema', 'dessin', 'croquis']), mot(['parallèles', 'paralleles']), mot(['unité', 'unite'])], etiquettes: ['schéma', 'parallèles', 'unité', 'perpendiculaires'], pourquoi: 'Schéma, sommet commun et parallèles, même unité.', taille: 13
    }),
    () => { // basket : unités
      const [plot, dp, dg] = pick([[40, 1.5, 11.25], [50, 2, 8], [40, 2, 10], [60, 1.5, 7.5], [50, 1, 6], [40, 1, 7.5]]);
      return { consigne: 'Le panneau de basket.', html: `${ombre({ grand: 'panneau', petit: 'plot', dP: dp, dG: dg, hP: plot / 100, visee: true, labels: { hP: plot + ' cm', dP: fmt(dp) + ' m', dG: fmt(dg) + ' m', hG: '?' } })}Depuis le ballon au sol, le haut d’un plot de ${plot} cm (à ${fmt(dp)} m) est aligné avec le haut du panneau (à ${fmt(dg)} m).<br>${plot} cm = {0} m, donc le panneau mesure {1} m.`,
        trous: [nb(plot / 100, { [plot / 10]: '1 m = 100 cm.' }), nb(plot / 100 * dg / dp, { [plot * dg / dp]: 'Convertis d’abord les centimètres en mètres.' }, { genre: L })], pourquoi: `${fmt(plot / 100)} × ${fmt(dg)} ÷ ${fmt(dp)} = ${fmt(plot / 100 * dg / dp)} m.` };
    },
    () => { // retrouver une ombre
      const [h, H, s] = pick([[1.5, 6, 2], [2, 10, 3], [1, 8, 1.5], [1.5, 9, 2], [1.6, 8, 2]]);
      return { consigne: 'La longueur de l’ombre.', html: `${ombre({ grand: 'obelisque', petit: 'baton', dP: s, dG: s * H / h, hP: h, labels: { hP: fmt(h) + ' m', dP: fmt(s) + ' m', hG: H + ' m', dG: '?' } })}Un bâton de ${fmt(h)} m a une ombre de ${fmt(s)} m. Un obélisque de ${H} m a, au même instant, une ombre de {0} m.`,
        trous: [nb(s * H / h, { [h * H / s]: 'L’ombre est ' + fmt(H / h) + ' fois plus longue que celle du bâton.' }, { genre: L })], pourquoi: `L’obélisque est ${fmt(H / h)} fois plus haut que le bâton, son ombre aussi : ${fmt(s)} × ${fmt(H / h)} = ${fmt(s * H / h)} m.` };
    },
    () => { // charpente : la poutre
      const c = casToit(), m = x => fmt(x) + ' m';
      return { consigne: 'La charpente.', html: `${charpente({ c, cotes: { SM: m(c.L.SM), SB: m(c.L.SB), BC: m(c.L.BC), MN: '?' } })}Un toit vu de face : AM = ${m(c.L.SM)} et AB = ${m(c.L.SB)}. La poutre [MN] et le plancher [BC] sont horizontaux, et BC = ${m(c.L.BC)}. La poutre mesure {0} m.`,
        trous: [nb(c.L.MN, { [c.L.BC / c.k]: 'La poutre est plus courte que le plancher.' }, { genre: L })], pourquoi: `AM/AB = MN/BC : MN = ${fmt(c.L.SM)} × ${fmt(c.L.BC)} ÷ ${fmt(c.L.SB)} = ${m(c.L.MN)}.` };
    },
    () => { // rampe du chantier : hauteur d'un support
      const [d1, h1, d2] = pick([[4, 1, 12], [5, 2, 10], [3, 1.5, 9], [2, 0.5, 8], [6, 2, 15]]);
      return { consigne: 'La rampe de la pyramide.', html: `${ombre({ grand: 'poteau', petit: 'poteau', dP: d1, dG: d2, hP: h1, labels: { hP: fmt(h1) + ' m', dP: d1 + ' m', dG: d2 + ' m', hG: '?' } })}Une rampe droite part du sol. À ${d1} m du départ, un poteau vertical de ${fmt(h1)} m la soutient. À ${d2} m du départ, il faut un poteau de {0} m.`,
        trous: [nb(h1 * d2 / d1, {}, { genre: L })], pourquoi: `Les poteaux sont verticaux donc parallèles : ${fmt(h1)} × ${d2} ÷ ${d1} = ${fmt(h1 * d2 / d1)} m.` };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.aideSaisie = 'Tape un nombre (7,5 ou 7.5 ou 15/2), un nom de segment (AM ou MA) ou un mot. L’unité est facultative.';
})(window.MJ);
