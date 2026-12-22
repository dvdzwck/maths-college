/* Contenu du chapitre 11 de 3e « Réciproque et contraposée du théorème de Thalès » (univers « Le Grand Chantier des parallèles »).
   Ce fichier contient :
   - MJ.Rec : tirage de longueurs simples (rapports égaux ou non), figures cotées, justification rédigée ;
   - le jeu de tri (quel outil choisir ?), les dominos (quotients égaux) et les questions du jeu de bulles.
   Les figures et les noms des points viennent de MJ.Th (js/content/3e-ch02-thales.js) : S est le sommet commun,
   M et N les points du petit triangle, B et C ceux du grand.
   Source : la leçon de David « [cours]Reciproque de Thales.tex » et ses questions flash (Drive, 3e, chapitre 11). */
(function (MJ) {
  const { pick, shuffle, frac } = MJ.U;
  const { fmt, rap, fr, noms, seg, fig: figTh } = MJ.Th;
  const C = {};
  const ORANGE = '#d9480f';
  const fig = o => figTh(Object.assign({ cotation: true }, o));

  /* ================= Longueurs =================
     mesures({ type: 'emb' | 'pap' | 'ordre', egal, k: [p, q], demi, u }) → { SM, SB, SN, SC, … }
     egal : SM/SB = SN/SC ; sinon SC est décalée d'une unité (les produits en croix sont proches mais différents).
     'ordre' : rapports égaux, mais N et C sont de part et d'autre de S alors que M et B sont du même côté. */
  const K = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]];
  function mesures(o = {}) {
    const type = o.type || pick(['emb', 'emb', 'pap']);
    const egal = type === 'ordre' ? true : o.egal == null ? Math.random() < .5 : o.egal;
    const [p, q] = o.k || pick(K);
    const [a, b] = shuffle([1, 2, 3, 4, 5, 6].filter(x => x * q >= 4 && x * q <= 15)).slice(0, 2);
    const s = o.demi && Math.random() < .4 ? .5 : 1;
    const m = { type, egal, p, q, u: o.u || 'cm', SM: p * a * s, SB: q * a * s, SN: p * b * s, SC: q * b * s };
    if (!egal) m.SC += (m.SC - s > m.SN && Math.random() < .5) ? -s : s;
    m.para = egal && type !== 'ordre';
    return m;
  }
  const croix = m => [m.SM * m.SC, m.SN * m.SB];
  const CLES = ['SM', 'SB', 'SN', 'SC'];
  /* « AM = 4 cm ; AB = 10 cm ; … » */
  const donnees = (n, m) => CLES.map(k => `${seg(n, k)} = ${fmt(m[k])} ${m.u}`).join(' ; ');
  /* Les deux droites à comparer : « (MN) » et « (BC) » */
  const d1 = n => `(${seg(n, 'MN')})`, d2 = n => `(${seg(n, 'BC')})`;
  /* Position des points, dite avec des mots (elle compte pour la réciproque) */
  const position = (n, m) => m.type === 'emb' ? `${n.M} ∈ [${n.S}${n.B}] et ${n.N} ∈ [${n.S}${n.C}]`
    : m.type === 'pap' ? `${n.S} est entre ${n.M} et ${n.B}, et entre ${n.N} et ${n.C}`
      : `${n.M} ∈ [${n.S}${n.B}], mais ${n.S} est entre ${n.N} et ${n.C}`;

  /* Figure à main levée : l'écart entre les deux droites est tiré au hasard, que les rapports soient égaux ou non,
     pour que l'élève calcule au lieu de se fier à l'œil. */
  function figure(n, m, o = {}) {
    const k0 = m.SM / m.SB, k = m.type === 'pap' ? Math.max(.5, Math.min(.95, k0)) : Math.max(.38, Math.min(.68, k0));
    const kN = o.exact ? k : m.type === 'ordre' ? -k * .8 : k + pick([-.035, -.02, .02, .035]);
    const cotes = o.cotes || Object.fromEntries(CLES.map(c => [c, fmt(m[c])]));
    return fig(Object.assign({ type: m.type === 'pap' ? 'pap' : 'emb', n, k, kN, cotes, couleurs: ORANGE, fs: 19,
      aria: `Figure à main levée : ${position(n, m)}. ${donnees(n, m)}` }, o.fig));
  }
  /* Figure avec sa légende : unité et « pas en vraie grandeur » */
  const figLeg = (n, m, o = {}) => `${figure(n, m, o)}<p class="eg-leg ct-leg">Longueurs en ${m.u}. Figure à main levée.</p>`;

  /* Justification complète */
  function preuve(n, m) {
    const [x, y] = croix(m), M = c => seg(n, c);
    if (m.type === 'ordre') return `Les rapports sont égaux, mais ${n.M} et ${n.B} sont du même côté de ${n.S} alors que ${n.N} et ${n.C} sont de part et d’autre : pas le même ordre, donc ${d1(n)} et ${d2(n)} ne sont pas parallèles.`;
    const calc = `${M('SM')} × ${M('SC')} = ${fmt(m.SM)} × ${fmt(m.SC)} = ${fmt(x)} et ${M('SN')} × ${M('SB')} = ${fmt(m.SN)} × ${fmt(m.SB)} = ${fmt(y)}`;
    return m.egal ? `${calc} : rapports égaux (${fr(m.p, m.q)}), même ordre, donc ${d1(n)} // ${d2(n)} (réciproque).`
      : `${calc} : rapports différents, donc ${d1(n)} et ${d2(n)} ne sont pas parallèles (contraposée).`;
  }

  /* ================= Jeu de tri : quel outil choisir ? ================= */
  C.triCategories = [
    { id: 'th', label: 'Théorème', hint: 'je calcule une longueur' },
    { id: 'rec', label: 'Réciproque', hint: 'elles sont parallèles' },
    { id: 'con', label: 'Contraposée', hint: 'elles ne sont pas parallèles' }
  ];
  C.triItems = function (count = 12) {
    const cats = shuffle(['th', 'th', 'th', 'th', 'rec', 'rec', 'rec', 'rec', 'con', 'con', 'con', 'con']).slice(0, count);
    return cats.map(cat => {
      const n = noms(), m = mesures({ egal: cat !== 'con', type: pick(['emb', 'emb', 'pap']) });
      const f = figure(n, m, { cotes: {}, exact: cat === 'th', fig: { fs: 28, rot: pick([-12, 0, 12]), classe: 'eg-fig-tri' } });
      const L = c => `${seg(n, c)} = ${fmt(m[c])}`;
      const texte = cat === 'th' ? `${d1(n)} // ${d2(n)}<br>${L('SM')} ; ${L('SB')} ; ${L('SN')}<br>${seg(n, 'SC')} = ?`
        : `${L('SM')} ; ${L('SB')}<br>${L('SN')} ; ${L('SC')}<br>${d1(n)} // ${d2(n)} ?`;
      return { cat, html: `${f}<small class="eg-leg ct-leg">${texte}<br>(en ${m.u})</small>`,
        why: cat === 'th' ? `On sait que ${d1(n)} // ${d2(n)} et on cherche une longueur : théorème de Thalès.` : preuve(n, m) };
    });
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Plans rangés !', parfait: 'Aucune erreur : tu choisis toujours le bon outil !', reste: 'Plans', unite: 'plan',
    consigne: 'Quel outil faut-il pour ce plan ? Compare les rapports, puis glisse-le dans la bonne benne.',
    choisir: 'Choisis maintenant une benne.', rate: 'Pas cette benne !', nomCible: 'Benne'
  };

  /* ================= Dominos : des quotients égaux ================= */
  const VALS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [3, 2], [5, 2], [5, 4]];
  const S = t => `<span class="eg-dom">${t}</span>`;
  /* Quotient de décimaux : 2,1/3 pour 7/10 ; le multiplicateur évite de retomber sur des entiers */
  function quotient([p, q]) {
    const c = shuffle([.5, 1.5, 2.5, .2, .4, .6, 1.2]).find(x => (p * x) % 1 || (q * x) % 1) || .5;
    return S(frac(fmt(p * c), fmt(q * c)));
  }
  function ecrituresDom(v) {
    const [p, q] = v, k = pick([2, 3, 4]), n = noms();
    const w = [{ html: S(frac(p, q)) }, { html: S(frac(p * (k + 1), q * (k + 1))) }];
    if (Number.isInteger(p / q * 100)) w.push({ html: S(fmt(p / q)) });
    const long = { html: `<span class="eg-dom-seg">${n.S}${n.M} = ${fmt(p * k)}<br>${n.S}${n.B} = ${fmt(q * k)}<br>${frac(n.S + n.M, n.S + n.B)}</span>` };
    return [pick([long, { html: quotient(v) }]), ...shuffle(w)];
  }
  C.dominos = function (nbD = 8, intrus = 2) {
    const vals = shuffle(VALS).slice(0, nbD + 2 + intrus);
    const chaine = vals.slice(0, nbD + 2), autres = vals.slice(nbD + 2);
    const W = chaine.map(ecrituresDom), cle = ([p, q]) => fr(p, q);
    const dominos = [];
    for (let i = 0; i <= nbD; i++) dominos.push({ g: W[i][1], d: W[i + 1][0], vg: cle(chaine[i]), vd: cle(chaine[i + 1]) });
    const pieges = autres.map(v => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(v)[1], d: ecrituresDom(cible)[0], vg: cle(v), vd: cle(cible), intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nbD };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale au quotient qui l’attend (longueurs en cm). Compare sans arrondir !',
    faux: 'Ces deux quotients ne sont pas égaux : vérifie avec les produits en croix (2,1/3 = 7/10 car 2,1 × 10 = 21 = 3 × 7).'
  };

  /* ================= Bulles ================= */
  const b = t => `<span class="eg-bul">${t}</span>`;
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(f => f !== String(bon))).slice(0, 3).map(f => ({ html: b(f), good: false }))]);
  const QB = [
    () => { const [p, q] = pick(K), k = pick([2, 3, 4]); return { q: `${p * k}/${q * k} = ?`, why: `${p * k}/${q * k} = ${fr(p, q)}.`, choices: choix(fr(p, q), [fr(q, p), fr(p, q + p), fr(p + 1, q + 1), fr(p, q + 1)]) }; },
    () => { const [p, q] = pick(K), k = pick([2, 3]), j = k + pick([1, 2]); return { q: `Rapports égaux :<br><small>${p * k}/${q * k} = ${p * j}/?</small>`, why: `Produit en croix : ${q * k} × ${p * j} ÷ ${p * k} = ${q * j}.`, choices: choix(q * j, [q * j + 1, q * k, p * j, q * j - 2]) }; },
    () => { const m = mesures({ type: 'emb' }), [x, y] = croix(m); return { q: `${fmt(m.SM)}/${fmt(m.SB)} et ${fmt(m.SN)}/${fmt(m.SC)} :<br><small>ces quotients sont…</small>`, why: `${fmt(m.SM)} × ${fmt(m.SC)} = ${fmt(x)} et ${fmt(m.SB)} × ${fmt(m.SN)} = ${fmt(y)}.`, choices: choix(m.egal ? 'égaux' : 'différents', [m.egal ? 'différents' : 'égaux']) }; },
    () => ({ q: '2/3 et 0,66 :<br><small>ces nombres sont…</small>', why: '2 ÷ 3 = 0,666… ne tombe pas juste : 0,66 est un arrondi.', choices: choix('différents', ['égaux']) }),
    () => ({ q: 'Droites parallèles connues,<br><small>je cherche une longueur :</small>', why: 'Quand on sait que les droites sont parallèles, le théorème donne les longueurs.', choices: choix('théorème', ['réciproque', 'contraposée']) }),
    () => ({ q: 'Je veux prouver que deux<br><small>droites sont parallèles :</small>', why: 'Des longueurs vers le parallélisme : c’est la réciproque.', choices: choix('réciproque', ['théorème', 'contraposée']) }),
    () => ({ q: 'Rapports différents :<br><small>j’utilise la…</small>', why: 'Rapports différents, donc droites non parallèles : contraposée.', choices: choix('contraposée', ['réciproque', 'moyenne']) }),
    () => ({ q: 'Réciproque : rapports égaux<br><small>et points dans le même…</small>', why: 'Deux conditions : rapports égaux et points dans le même ordre.', choices: choix('ordre', ['triangle', 'cercle', 'sens']) }),
    () => ({ q: 'Rapports égaux, mais points<br><small>pas dans le même ordre : droites…</small>', why: 'Sans le même ordre, les droites ne sont pas parallèles.', choices: choix('non parallèles', ['parallèles', 'égales']) }),
    () => ({ q: 'Dans un papillon AMN et ABC,<br><small>le point A est…</small>', why: 'A est entre M et B, et entre N et C.', choices: choix('entre M et B', ['entre B et C', 'entre M et N']) }),
    () => ({ q: 'M ∈ [AB] et N ∈ [AC] :<br><small>le même ordre ?</small>', why: 'A, M, B et A, N, C : même ordre.', choices: choix('oui', ['non']) }),
    () => ({ q: 'Pour comparer sans arrondir :<br><small>les produits…</small>', why: 'Les produits en croix donnent des valeurs exactes.', choices: choix('en croix', ['en ligne', 'arrondis']) }),
    () => { const x = pick([6, 9, 12, 15, 30]); return { q: `(MN) // (BC), rapport 1/3,<br><small>BC = ${x} cm : MN = ?</small>`, why: `MN = ${x} ÷ 3 = ${x / 3} cm.`, choices: choix(`${x / 3} cm`, [`${x * 3} cm`, `${x - 3} cm`, `${x / 3 + 1} cm`]) }; },
    () => { const [p, q] = pick([[1, 2], [3, 4], [2, 5], [3, 5], [4, 5], [1, 4]]), k = pick([2, 3]); return { q: `AM = ${p * k} cm, AB = ${q * k} cm :<br><small>AM/AB = ?</small>`, why: `${p * k}/${q * k} = ${fmt(p / q)}.`, choices: choix(fmt(p / q), [fmt(q / p === Math.round(q / p) ? q / p : (q - p) / q), fmt(p / q + .1), fmt(p / 10 + q / 100)]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du niveau', intro: 'Le niveau à bulle du chantier s’est ouvert ! Une question s’affiche en haut : vise la bulle qui porte la bonne réponse.',
    feu: '🫧 C’est parti !', perdu: 'Le niveau est vide !', fini: 'Fin de la pause !'
  };

  MJ.Rec = { K, mesures, croix, donnees, d1, d2, position, fig, figure, figLeg, preuve };
  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch11'] = C;
})(window.MJ);
