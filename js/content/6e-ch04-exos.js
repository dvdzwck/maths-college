/* Exercices (type A) du chapitre 4 de 6e « Droites parallèles et perpendiculaires ».
   Un exercice par grande partie du cours. Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : majuscules, accents, article, symbole ou mot (⊥ ou « perpendiculaires »). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { fig, paire, dir } = MJ.Geo;
  const C = MJ.CONTENT['6e/ch04'];

  /* ---------- Vérificateurs ---------- */
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d) /, '');
  /* Un mot parmi plusieurs (sans tenir compte des majuscules, des accents ni de l'article). msgs : { saisie: message } pour les erreurs fréquentes */
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const v = sansArticle(s);
      if (ok.some(m => sansArticle(m) === v)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === v);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });
  /* Une relation : ⊥ ou //, écrite avec le symbole ou avec le mot */
  const lireRel = s => {
    const brut = String(s || '').replace(/\s/g, '');
    const t = normTexte(s);
    if (['⊥', '⟂', '_|_', 'perp'].includes(brut) || /^perpendiculaires?$/.test(t)) return 'perp';
    if (['//', '∥', '||', '‖'].includes(brut) || /^paralleles?$/.test(t)) return 'para';
    if (/^secantes?$/.test(t)) return 'sec';
    return null;
  };
  const rel = r => ({ rep: r === 'perp' ? '⊥' : '//', check: s => ({ ok: lireRel(s) === r, msg: lireRel(s) ? '' : 'Écris ⊥ ou //.' }) });
  /* Le nom d'une droite : (d2), d2, ( d2 )… */
  const nomDroite = s => String(s || '').replace(/[\s()]/g, '').replace(/[’`]/g, "'").toLowerCase();
  const droite = (...noms) => ({ rep: noms[0], check: s => ({ ok: noms.some(n => nomDroite(n) === nomDroite(s)) }) });
  /* Une notation exacte (crochets et parenthèses comptent) */
  const notation = (...ok) => ({ rep: ok[0], check: s => ({ ok: ok.some(n => n.replace(/\s/g, '').toUpperCase() === String(s || '').replace(/\s/g, '').toUpperCase()) }) });

  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const NOMS = [['(d1)', '(d2)'], ['(d)', '(d’)'], ['(AB)', '(CD)'], ['(EF)', '(GH)'], ['(d3)', '(d4)']];
  const MOT = { perp: 'perpendiculaires', para: 'parallèles', sec: 'sécantes' };
  const SYMB = { perp: '⊥', para: '//' };

  /* ================= Partie I : positions relatives ================= */
  const P1 = [
    () => {
      const type = pick(['perp', 'para', 'sec']);
      return {
        consigne: 'Observe la figure et complète.',
        html: `${paire(type)}<br>Les droites (d1) et (d2) sont {0}.`,
        trous: [mot([MOT[type]], type === 'perp' ? { sécantes: 'Elles sont bien sécantes, mais le petit carré code un angle droit : sois plus précis !' } : {})],
        etiquettes: ['sécantes', 'perpendiculaires', 'parallèles'],
        pourquoi: { perp: 'Le petit carré code un angle droit : les droites sont perpendiculaires.', para: 'Elles ne se coupent pas, même prolongées : elles sont parallèles.', sec: 'Elles se coupent en un point, sans angle droit : elles sont sécantes.' }[type]
      };
    },
    () => ({
      consigne: 'Observe la figure et complète.',
      html: `${paire('sec', { point: 'A' })}<br>Les droites (d1) et (d2) sont {0} en A. Le point A est leur point d’{1}.`,
      trous: [mot(['sécantes']), mot(['intersection'])],
      etiquettes: ['sécantes', 'parallèles', 'intersection', 'origine', 'milieu'],
      pourquoi: 'Deux droites qui se coupent sont sécantes ; le point où elles se coupent est leur point d’intersection.'
    }),
    () => ({
      consigne: 'Complète la définition.',
      html: 'Deux droites sécantes ont un seul point {0}.',
      trous: [mot(['commun', 'en commun'])],
      etiquettes: ['commun', 'milieu', 'droit', 'parallèle'],
      pourquoi: 'Deux droites sécantes se coupent en un seul point : leur point d’intersection.'
    }),
    () => ({
      consigne: 'Complète la définition.',
      html: 'Deux droites perpendiculaires sont deux droites qui se coupent en formant un angle {0}.',
      trous: [mot(['droit'])],
      etiquettes: ['droit', 'aigu', 'obtus', 'plat'],
      pourquoi: 'Un angle droit mesure 90°. On le vérifie avec l’équerre.'
    }),
    () => ({
      consigne: 'Complète la définition.',
      html: 'Deux droites parallèles sont deux droites qui ne se {0} pas.',
      trous: [mot(['coupent', 'croisent', 'rencontrent', 'touchent', 'coupent jamais', 'croisent jamais'])],
      etiquettes: ['coupent', 'ressemblent', 'prolongent'],
      pourquoi: 'Même si on les prolonge, deux droites parallèles n’ont aucun point commun.'
    }),
    () => ({
      consigne: 'Complète.',
      html: 'Deux droites parallèles ont {0} point commun.',
      trous: [mot(['aucun', '0', 'zéro', 'pas de'], { un: 'Ça, ce sont des droites sécantes !' })],
      etiquettes: ['aucun', 'un seul', 'deux'],
      pourquoi: 'Des droites parallèles ne se coupent jamais : aucun point commun.'
    }),
    () => {
      const [enonce, rep, why] = pick([
        ['Deux droites perpendiculaires sont aussi sécantes.', 'vrai', 'Elles se coupent en un point : elles sont sécantes, avec en plus un angle droit.'],
        ['Deux droites sécantes sont toujours perpendiculaires.', 'faux', 'Des droites sécantes peuvent se couper sans angle droit.'],
        ['Deux droites parallèles peuvent avoir un point commun.', 'faux', 'Deux droites parallèles n’ont aucun point commun.'],
        ['Deux droites qui ne sont pas parallèles sont sécantes.', 'vrai', 'Si elles ne sont pas parallèles, elles finissent par se couper.']
      ]);
      return { consigne: 'Vrai ou faux ?', html: `${enonce} {0}`, trous: [mot([rep])], etiquettes: ['vrai', 'faux'], pourquoi: why };
    },
    () => {
      const type = pick(['perp', 'para']);
      return {
        consigne: 'Observe la figure et complète avec le symbole ⊥ ou //.',
        html: `${paire(type)}<br>(d1) {0} (d2)`,
        trous: [rel(type)],
        etiquettes: ['⊥', '//'],
        pourquoi: type === 'perp' ? '(d1) ⊥ (d2) se lit « (d1) est perpendiculaire à (d2) ».' : '(d1) // (d2) se lit « (d1) est parallèle à (d2) ».'
      };
    }
  ];

  /* ================= Partie II : tracer avec la règle et l'équerre ================= */
  /* Sur un quadrillage : une droite (d), un point A et trois droites candidates qui passent près de A */
  function candidats(cherche) {
    const G = 20, w = 240, h = 160;
    const dirs = [[2, -1], [1, -2], [3, -1], [1, 1], [2, 1], [1, 0], [0, 1]];
    const [p, q] = pick(dirs);
    const aD = Math.atan2(-q, p) * 180 / Math.PI;           // angle de (d) (y vers le bas sur l'écran)
    const A = { x: G * rand(4, 8), y: G * rand(2, 3) };
    let D;   // un point de (d), choisi pour que A soit loin de (d)
    do { D = { x: A.x + G * rand(-4, 4), y: A.y + G * rand(3, 4) }; }
    while (Math.abs((A.x - D.x) * q - (A.y - D.y) * p) / Math.hypot(p, q) < 30);
    const bonne = cherche === 'perp' ? aD + 90 : aD;
    const autre = cherche === 'perp' ? aD : aD + 90;
    const noms = shuffle(['(d1)', '(d2)', '(d3)']);
    const B = { x: A.x + G * pick([-3, 3]), y: A.y + G * pick([1, 2]) };
    const list = [
      { x: A.x, y: A.y, a: bonne, nom: noms[0], ok: true },                 // la bonne : par A, bonne direction
      { x: A.x, y: A.y, a: bonne + pick([-1, 1]) * rand(18, 26), nom: noms[1] }, // par A, mais mauvaise direction
      { x: B.x, y: B.y, a: pick([bonne, autre]), nom: noms[2] }                 // bonne direction (ou l'autre), mais pas par A
    ];
    const droites = [{ x: D.x, y: D.y, a: aD, nom: '(d)', col: '#24324a' }, ...shuffle(list).map((d, i) => ({ ...d, col: ['#d6336c', '#1d6fa3', '#2c7a4b'][i], cote: i % 2 ? -1 : 1 }))];
    return { svg: fig({ w, h, grille: G, droites, points: [{ x: A.x, y: A.y, nom: 'A', dx: -16, dy: -6 }] }), rep: noms[0] };
  }
  const P2 = [
    () => {
      const c = candidats('perp');
      return { consigne: 'Utilise le quadrillage (ou ton équerre sur l’écran).', html: `${c.svg}<br>La droite perpendiculaire à (d) qui passe par A est {0}.`, trous: [droite(c.rep)], etiquettes: ['(d1)', '(d2)', '(d3)'], pourquoi: `${c.rep} passe par A et forme un angle droit avec (d). Les autres ne passent pas par A, ou ne forment pas d’angle droit.` };
    },
    () => {
      const c = candidats('para');
      return { consigne: 'Utilise le quadrillage.', html: `${c.svg}<br>La droite parallèle à (d) qui passe par A est {0}.`, trous: [droite(c.rep)], etiquettes: ['(d1)', '(d2)', '(d3)'], pourquoi: `${c.rep} passe par A et garde toujours le même écart avec (d) : elle ne la coupera jamais.` };
    },
    () => ({
      consigne: 'Complète avec le nom de l’instrument.',
      html: 'Pour tracer une droite perpendiculaire à une autre, on utilise une règle et une {0}.',
      trous: [mot(['équerre'], { compas: 'Le compas sert à tracer des cercles et à reporter des longueurs.', rapporteur: 'On pourrait, mais l’instrument du cours est l’équerre.' })],
      etiquettes: ['équerre', 'compas', 'rapporteur'],
      pourquoi: 'L’équerre a un angle droit : elle sert à tracer et à vérifier les angles droits.'
    }),
    () => ({
      consigne: 'Complète la méthode.',
      html: 'Pour tracer la perpendiculaire à (d) passant par A, on place un côté de l’angle droit de l’équerre le long de (d), puis on fait {0} l’équerre jusqu’à ce que l’autre côté passe par {1}.',
      trous: [mot(['glisser']), droite('A')],
      etiquettes: ['glisser', 'tourner', 'A', '(d)'],
      pourquoi: 'L’équerre reste collée à (d) : elle glisse sans tourner, l’angle droit reste donc sur (d).'
    }),
    () => ({
      consigne: 'Complète la méthode.',
      html: 'Pour tracer la parallèle à (d) passant par A, on trace la {0} à (d) passant par A, puis la {1} à cette nouvelle droite passant par A.',
      trous: [mot(['perpendiculaire']), mot(['perpendiculaire'])],
      etiquettes: ['perpendiculaire', 'parallèle', 'sécante'],
      pourquoi: 'Deux droites perpendiculaires à une même droite sont parallèles : la deuxième droite tracée est donc parallèle à (d).'
    }),
    () => {
      const q = pick(['perpendiculaire', 'parallèle']);
      return {
        consigne: 'Complète.',
        html: `Par un point A, on peut tracer {0} droite ${q} à la droite (d).`,
        trous: [mot(['une seule', 'une', '1', 'un seul', 'seulement une'], { deux: 'Essaie avec ton équerre : il n’y a qu’une position possible.', 'une infinité': 'Il y en a une infinité qui passent par A, mais une seule est ' + q + ' à (d).' })],
        etiquettes: ['une seule', 'deux', 'une infinité'],
        pourquoi: `Il n’existe qu’une seule droite ${q} à (d) qui passe par A.`
      };
    },
    () => ({
      consigne: 'Complète.',
      html: 'Pour vérifier que deux droites sont perpendiculaires, j’utilise {0}.',
      trous: [mot(['équerre', 'une équerre', 'mon équerre'])],
      etiquettes: ['l’équerre', 'le compas', 'mes yeux'],
      pourquoi: 'À l’œil, on peut se tromper : c’est l’équerre qui vérifie l’angle droit.'
    })
  ];

  /* ================= Partie III : propriétés ================= */
  const PROPS = [
    { d: 'Si deux droites sont {0} à une même droite, alors elles sont {1} entre elles.', a: ['para', 'para'], nom: 'propriété 1' },
    { d: 'Si deux droites sont {0} à une même droite, alors elles sont {1} entre elles.', a: ['perp', 'para'], nom: 'propriété 2' },
    { d: 'Si deux droites sont {0} et si une troisième droite est perpendiculaire à l’une, alors elle est {1} à l’autre.', a: ['para', 'perp'], nom: 'propriété 3' }
  ];
  const motRel = r => ({ rep: r === 'perp' ? 'perpendiculaires' : 'parallèles', check: s => ({ ok: lireRel(s) === r }) });
  /* Relation entre (a) et (c) quand on connaît (a) R1 (b) et (c) R2 (b) */
  const deduire = (r1, r2) => (r1 === r2 ? 'para' : 'perp');
  const P3 = [
    () => {
      const p = pick(PROPS);
      return { consigne: 'Complète la propriété du cours.', html: p.d, trous: p.a.map(motRel), etiquettes: ['parallèles', 'perpendiculaires'], pourquoi: `C’est la ${p.nom} du cours.` };
    },
    () => {
      const [a, b, c] = shuffle(['(d1)', '(d2)', '(d3)', '(d4)']).slice(0, 3);
      const r1 = pick(['perp', 'para']), r2 = pick(['perp', 'para']), r = deduire(r1, r2);
      const why = r1 === 'para' && r2 === 'para' ? 'Deux droites parallèles à une même droite sont parallèles.'
        : r1 === 'perp' && r2 === 'perp' ? 'Deux droites perpendiculaires à une même droite sont parallèles.'
          : 'Si deux droites sont parallèles, une droite perpendiculaire à l’une est perpendiculaire à l’autre.';
      return {
        consigne: 'Complète avec ⊥ ou //.',
        html: `On sait que ${a} ${SYMB[r1]} ${b} et que ${c} ${SYMB[r2]} ${b}.<br>Donc ${a} {0} ${c}.`,
        trous: [rel(r)], etiquettes: ['⊥', '//'], pourquoi: why
      };
    },
    () => {
      // Chaîne comme dans le contrôle : d1 ? d2 ? d3 ? d4 ? d5
      const n = rand(4, 5), rels = Array.from({ length: n - 1 }, () => pick(['perp', 'para']));
      const ori = [0]; rels.forEach(r => ori.push(ori[ori.length - 1] ^ (r === 'perp' ? 1 : 0)));
      let i, j; do { i = rand(0, n - 1); j = rand(0, n - 1); } while (Math.abs(i - j) < 2);
      if (i > j) [i, j] = [j, i];
      const r = ori[i] === ori[j] ? 'para' : 'perp';
      const nbPerp = rels.slice(i, j).filter(x => x === 'perp').length;
      return {
        consigne: 'Complète avec ⊥ ou //.',
        html: `On sait que : ${rels.map((x, k) => `(d${k + 1}) ${SYMB[x]} (d${k + 2})`).join(' ; ')}.<br>Donc (d${i + 1}) {0} (d${j + 1}).`,
        trous: [rel(r)], etiquettes: ['⊥', '//'],
        pourquoi: `Entre (d${i + 1}) et (d${j + 1}), il y a ${nbPerp} symbole${nbPerp > 1 ? 's' : ''} ⊥ : ${nbPerp % 2 ? 'un nombre impair, les droites sont perpendiculaires' : 'un nombre pair, les droites sont parallèles'}. Fais un schéma à main levée pour t’en convaincre !`
      };
    },
    () => {
      const p = pick(PROPS);
      const [r1, r2] = p.a;
      const enonce = p === PROPS[2] ? '(d1) // (d2) et (d3) ⊥ (d1)' : `(d1) ${SYMB[r1]} (d3) et (d2) ${SYMB[r1]} (d3)`;
      const concl = p === PROPS[2] ? '(d3) ⊥ (d2)' : '(d1) // (d2)';
      return {
        consigne: 'Complète la démonstration avec la bonne propriété.',
        html: `On sait que ${enonce}.<br>Or, ${p.d.charAt(0).toLowerCase() + p.d.slice(1)}<br>Donc ${concl}.`,
        trous: [motRel(r1), motRel(r2)], etiquettes: ['parallèles', 'perpendiculaires'],
        pourquoi: `On utilise la ${p.nom} du cours.`
      };
    },
    () => ({
      consigne: 'Problème (comme dans le contrôle).',
      html: 'La droite (d1) passe par A et elle est parallèle à (d). La droite (d2) passe par B et elle est perpendiculaire à (d).<br>Donc les droites (d1) et (d2) sont {0}.',
      trous: [motRel('perp')], etiquettes: ['parallèles', 'perpendiculaires'],
      pourquoi: '(d1) // (d) et (d2) ⊥ (d). Or si deux droites sont parallèles, une droite perpendiculaire à l’une est perpendiculaire à l’autre. Donc (d1) ⊥ (d2).'
    }),
    () => ({
      consigne: 'Problème.',
      html: 'Sur une voie ferrée, chaque rail est perpendiculaire aux traverses.<br>Donc les deux rails sont {0} entre eux.',
      trous: [motRel('para')], etiquettes: ['parallèles', 'perpendiculaires'],
      pourquoi: 'Les deux rails sont perpendiculaires à une même traverse : ils sont parallèles. Heureusement pour le train !'
    })
  ];

  /* ================= Partie IV : notations et codage ================= */
  const P4 = [
    () => {
      const r = pick(['perp', 'para']);
      return { consigne: 'Complète.', html: `Le symbole ${SYMB[r]} veut dire « est {0} à ».`, trous: [{ rep: r === 'perp' ? 'perpendiculaire' : 'parallèle', check: s => ({ ok: lireRel(s) === r }) }], etiquettes: ['perpendiculaire', 'parallèle', 'égal'], pourquoi: r === 'perp' ? '⊥ ressemble à un angle droit : il veut dire « est perpendiculaire à ».' : '// ressemble à deux droites parallèles : il veut dire « est parallèle à ».' };
    },
    () => {
      const [a, b] = pick(NOMS), r = pick(['perp', 'para']);
      return { consigne: 'Traduis la phrase avec un symbole.', html: `« La droite ${a} est ${r === 'perp' ? 'perpendiculaire' : 'parallèle'} à la droite ${b} » s’écrit : ${a} {0} ${b}`, trous: [rel(r)], etiquettes: ['⊥', '//', '='], pourquoi: `On écrit ${a} ${SYMB[r]} ${b}.` };
    },
    () => {
      const [a, b] = pick(NOMS), r = pick(['perp', 'para']);
      return { consigne: 'Écris la phrase en français.', html: `${a} ${SYMB[r]} ${b} se lit : la droite ${a} est {0} à la droite ${b}.`, trous: [{ rep: r === 'perp' ? 'perpendiculaire' : 'parallèle', check: s => ({ ok: lireRel(s) === r }) }], etiquettes: ['perpendiculaire', 'parallèle', 'sécante'], pourquoi: `${SYMB[r]} se lit « est ${r === 'perp' ? 'perpendiculaire' : 'parallèle'} à ».` };
    },
    () => ({
      consigne: 'Observe le codage.',
      html: `${paire('perp')}<br>Le petit carré tracé sur la figure indique un angle {0}.`,
      trous: [mot(['droit'])], etiquettes: ['droit', 'aigu', 'plat'],
      pourquoi: 'Le petit carré est le codage de l’angle droit.'
    }),
    () => {
      const code = Math.random() < .5;
      return {
        consigne: 'Sont-elles perpendiculaires ou le semblent-elles seulement ?',
        html: `${paire(code ? 'perp' : 'semble')}<br>D’après la figure, les droites (d1) et (d2) {0} perpendiculaires.`,
        trous: [mot([code ? 'sont' : 'semblent'], code ? {} : { sont: 'Il n’y a pas de codage : on ne peut pas en être sûr.' })],
        etiquettes: ['sont', 'semblent'],
        pourquoi: code ? 'L’angle droit est codé : on peut affirmer que les droites sont perpendiculaires.' : 'Sans codage, on peut seulement dire qu’elles semblent perpendiculaires (et vérifier avec l’équerre).'
      };
    },
    () => {
      const [nom, rep, alt] = pick([['la droite qui passe par A et B', '(AB)', '(BA)'], ['le segment d’extrémités A et B', '[AB]', '[BA]'], ['la demi-droite d’origine A qui passe par B', '[AB)', null]]);
      return {
        consigne: 'Écris la notation.',
        html: `On note {0} ${nom}.`,
        trous: [alt ? notation(rep, alt) : notation(rep)],
        etiquettes: shuffle(['(AB)', '[AB]', '[AB)']),
        pourquoi: '(AB) : la droite ; [AB] : le segment ; [AB) : la demi-droite d’origine A. Le crochet est du côté où l’on s’arrête.'
      };
    },
    () => {
      const r = pick(['perp', 'para']);
      const g = r === 'perp'
        ? fig({ droites: [{ x: 110, y: 75, a: 25, nom: '(AB)' }, { x: 110, y: 75, a: 115, nom: '(CD)', cote: -1 }], codes: [[0, 1]] })
        : paire('para', { noms: ['(AB)', '(CD)'] });
      return {
        consigne: 'Choisis la notation qui décrit la figure.',
        html: `${g}<br>{0}`,
        trous: [{ rep: `(AB) ${SYMB[r]} (CD)`, check: s => { const t = String(s || '').replace(/\s/g, ''); return { ok: [`(AB)${SYMB[r]}(CD)`, `(CD)${SYMB[r]}(AB)`].includes(t) }; } }],
        etiquettes: shuffle(['(AB) ⊥ (CD)', '(AB) // (CD)', '[AB] = [CD]']),
        pourquoi: r === 'perp' ? 'Les droites (AB) et (CD) forment un angle droit codé : (AB) ⊥ (CD).' : 'Les droites (AB) et (CD) ne se coupent pas : (AB) // (CD).'
      };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 7), p3: () => tirer(P3, 7), p4: () => tirer(P4, 8) };
  C.aideSaisie = 'Tape ta réponse : un mot, le nom d’une droite comme (d1), ou un symbole ⊥ ou //.';
})(window.MJ);
