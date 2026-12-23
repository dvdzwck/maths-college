/* Contenu du chapitre 20 de 6e « Pavé droit et volume » (univers « Les Déménageurs de Costaud »).
   Ce fichier contient :
   - MJ.Dem : carton (pavé droit) en perspective cavalière avec ses cotes, ses lettres, ses arêtes et ses sommets à toucher (boite) ;
     cartons cubiques rangés dans une cage (pile), noms de faces tapés (trouFace), banque de pavés aux calculs simples ;
   - le jeu de tri et les questions du jeu de bulles.
   Patrons et pliages : MJ.Bati (5e, chapitre 14). Volumes tapés avec ou sans unité : MJ.Vol (5e, chapitre 15).
   Réponses à deux essais : MJ.Cab.saisie (6e, chapitre 16). Ces trois fichiers sont chargés avant.
   Source : la leçon de David « [cours]Pave droit et volume », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 6e, chapitre 20). Les calculs restent faisables de tête. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { fmt } = MJ.Aire;
  const { m } = MJ.Vol;
  const INK = '#33251c', BLEU = '#0f5f96', GRIS = '#8a7766', ROUGE = '#c2361b';
  const F = .42;   // une arête fuyante de longueur 1 se dessine (0,42 ; 0,42)
  const n1 = x => String(Math.round(x * 10) / 10);
  const P = l => l.map(p => `${n1(p[0])} ${n1(p[1])}`).join(' L');
  const poly = (l, c, w = 2.6, s = INK, plus = '') => `<path d="M${P(l)} Z" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${plus}/>`;
  const trait = (a, b, c = INK, w = 2.8, plus = '') => `<path d="M${P([a, b])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const txt = (x, y, t, c = BLEU, a = 'middle', fs = 17) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" class="dm-lab" font-size="${fs}" fill="${c}">${t}</text>`;
  const nu = t => String(t).replace(/<[^>]+>/g, '');
  const larg = (t, fs) => nu(t || '').length * fs * .56 + 6;
  const svg = (x0, y0, x1, y1, s, aria, classe = '') => `<svg class="dm-fig ${classe}" viewBox="${n1(x0)} ${n1(y0)} ${n1(x1 - x0)} ${n1(y1 - y0)}" style="--w:${Math.round(x1 - x0)}px" role="img" aria-label="${aria}">${s}</svg>`;

  /* ================= Le carton =================
     Sommets numérotés comme dans la leçon : 0 à 3 pour ABCD (dessous), 4 à 7 pour EFGH (dessus) ; D, le n° 3, est caché. */
  const FACES = { avant: [0, 1, 5, 4], arriere: [3, 2, 6, 7], dessous: [0, 1, 2, 3], dessus: [4, 5, 6, 7], droite: [1, 2, 6, 5], gauche: [0, 3, 7, 4] };
  const OPPOSEE = { avant: 'arriere', arriere: 'avant', dessous: 'dessus', dessus: 'dessous', droite: 'gauche', gauche: 'droite' };
  const NOM_FACE = { avant: 'de devant', arriere: 'de derrière', dessous: 'du dessous', dessus: 'du dessus', droite: 'de droite', gauche: 'de gauche' };
  const ARETES = { L: [[0, 1], [3, 2], [4, 5], [7, 6]], l: [[1, 2], [0, 3], [4, 7], [5, 6]], h: [[0, 4], [1, 5], [2, 6], [3, 7]] };
  const TOUTES = [...ARETES.L, ...ARETES.l, ...ARETES.h];
  const CACHEES = [[0, 3], [3, 2], [3, 7]];
  const cle = ([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`;
  const estCachee = a => CACHEES.some(c => cle(c) === cle(a));

  /* boite(L, l, h, { px, py (taille maximale), lab: { L, l, h } (cotes), lettres: 'ABCDEFGH', face (nom d'une face à colorer), eau: 0 à 1,
       clic: 'aretes' | 'sommets' (zones à toucher : data-a="0-1", data-s="3"), fs, verre, classe }) */
  function boite(L, l, H, o = {}) {
    const lab = o.lab || {}, fs = o.fs || 17, mx = Math.max(L, l, H), [a, b, c] = [L, l, H].map(x => Math.max(x, mx * .2));
    const e = Math.min((o.px || 200) / (a + F * b), (o.py || 150) / (c + F * b)), p = (x, y, z) => [(x + F * z) * e, -(y + F * z) * e];
    const S = [p(0, 0, 0), p(a, 0, 0), p(a, 0, b), p(0, 0, b), p(0, c, 0), p(a, c, 0), p(a, c, b), p(0, c, b)], f = n => FACES[n].map(i => S[i]);
    let s = o.verre ? poly(f('avant'), '#eefaff', 0) + poly(f('droite'), '#dff3fa', 0) + poly(f('dessus'), '#f7fdff', 0) : poly(f('avant'), '#e9b779', 0) + poly(f('droite'), '#c98f52', 0) + poly(f('dessus'), '#f6d3a0', 0);
    if (o.eau > 0) {
      const y = c * Math.min(1, o.eau), w = [p(0, 0, 0), p(a, 0, 0), p(a, 0, b), p(0, y, 0), p(a, y, 0), p(a, y, b), p(0, y, b)];
      s += poly([w[0], w[1], w[4], w[3]], '#4cb8dc', 0) + poly([w[1], w[2], w[5], w[4]], '#2f9cc2', 0) + poly([w[3], w[4], w[5], w[6]], '#a5e4f5', 0);
    }
    if (o.face) s += poly(f(o.face), '#4aa3df', 0, 'none', 'opacity=".6"');
    s += CACHEES.map(([i, j]) => trait(S[i], S[j], o.verre ? '#7d95a0' : '#7a5533', 2.2, 'stroke-dasharray="6 5"')).join('');
    s += TOUTES.filter(x => !estCachee(x)).map(([i, j]) => trait(S[i], S[j])).join('');
    let g = 5, d = S[2][0] + 5, haut = S[6][1] - 5, bas = 5;
    if (o.clic === 'aretes') s += TOUTES.map(x => `<g class="dm-arete" data-a="${cle(x)}">${trait(S[x[0]], S[x[1]], '#e4572e', 9, 'class="dm-ruban"')}${trait(S[x[0]], S[x[1]], 'transparent', 24, 'pointer-events="stroke"')}</g>`).join('');
    if (o.clic === 'sommets') s += S.map((q, i) => `<g class="dm-sommet" data-s="${i}"><circle class="dm-gomme" cx="${n1(q[0])}" cy="${n1(q[1])}" r="9"/><circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="19" fill="transparent"/></g>`).join('');
    if (lab.L) { s += txt((S[0][0] + S[1][0]) / 2, fs + (o.lettres ? 8 : 4), lab.L, BLEU, 'middle', fs); bas = fs + 12; }
    if (lab.l) { const x = (S[1][0] + S[2][0]) / 2 + 8; s += txt(x, (S[1][1] + S[2][1]) / 2 + fs * .8, lab.l, BLEU, 'start', fs); d = Math.max(d, x + larg(lab.l, fs)); bas = Math.max(bas, fs * .8 + 4); }
    if (lab.h) { s += txt(-9, S[4][1] / 2 + fs * .35, lab.h, BLEU, 'end', fs); g = 9 + larg(lab.h, fs); }
    if (o.lettres) {
      const dec = [[-11, 16], [9, 18], [14, 8], [-12, -5], [-13, 3], [-11, 19], [13, -3], [-10, -7]];
      s += S.map((q, i) => txt(q[0] + dec[i][0], q[1] + dec[i][1], o.lettres[i], INK, 'middle', 19)).join('');
      g = Math.max(g, 26); d = Math.max(d, S[2][0] + 28); haut -= 20; bas = Math.max(bas, 24);
    }
    const dit = Object.values(lab).map(nu).filter(Boolean);
    return svg(-g, haut, d, bas, s, o.aria || `${L === l && l === H ? 'Cube' : 'Pavé droit'}${o.lettres ? ' ' + o.lettres : ''}${dit.length ? ` : ${dit.join(', ')}` : ''}`, o.classe);
  }
  const labs = (L, l, H, u) => ({ L: m(L, u), l: m(l, u), h: m(H, u) });
  /* Un carton avec ses trois longueurs et leur unité */
  const carton = (d, u = 'cm', o = {}) => boite(...d, { lab: labs(...d, u), ...o });

  /* ================= Cartons cubiques rangés dans une cage =================
     pile(L, l, H, couleur(x, y, z) → nom de teinte ou null, { px, py, lab, cage, camion })
     x : de gauche à droite, y : étage, z : de l'avant (0) vers l'arrière. Seules les faces visibles sont dessinées. */
  const TEINTES = { carton: ['#e9b779', '#c98f52', '#f6d3a0'], fonce: ['#dba262', '#b97e42', '#eec48c'], vert: ['#9fdb9a', '#6fb96c', '#c9f0c2'], bleu: ['#9ed0ee', '#66a9d3', '#c8e8f8'] };
  function pile(L, l, H, couleur, o = {}) {
    const fs = o.fs || 17, e = Math.min((o.px || 230) / (L + F * l), (o.py || 180) / (H + F * l)), p = (x, y, z) => [(x + F * z) * e, -(y + F * z) * e];
    const w = Math.min(2.2, e / 9), lab = o.lab || {}, c = (x, y, z) => (x < 0 || y < 0 || z < 0 || x >= L || y >= H || z >= l ? null : couleur(x, y, z));
    let s = '';
    const G = [p(0, 0, 0), p(L, 0, 0), p(L, 0, l), p(0, 0, l), p(0, H, 0), p(L, H, 0), p(L, H, l), p(0, H, l)];
    if (o.camion) {
      const y = 0, x1 = G[1][0], r = Math.min(20, e * .6 + 8);
      s += `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M${n1(-88)} ${y + 22} V-34 Q-88 -40 -82 -42 L-68 -88 Q-66 -94 -60 -94 H-14 V22 Z" fill="#e4572e"/><path d="M-72 -46 L-61 -82 H-34 V-46 Z" fill="#cdeefa"/><path d="M-28 -80 V10" fill="none"/><rect x="-92" y="6" width="${n1(x1 + 92)}" height="16" rx="4" fill="#5b6470"/><circle cx="-58" cy="28" r="${n1(r)}" fill="#33251c"/><circle cx="-58" cy="28" r="${n1(r * .45)}" fill="#e8e2d6"/><circle cx="${n1(x1 - r - 8)}" cy="28" r="${n1(r)}" fill="#33251c"/><circle cx="${n1(x1 - r - 8)}" cy="28" r="${n1(r * .45)}" fill="#e8e2d6"/></g>`;
    }
    if (o.cage) s += poly([G[0], G[1], G[2], G[6], G[7], G[4]], '#fffaf0', 0, 'none') + poly([G[0], G[1], G[2], G[3]], '#efe2c8', 0, 'none') + CACHEES.map(([i, j]) => trait(G[i], G[j], GRIS, 2, 'stroke-dasharray="6 5"')).join('');
    for (let z = l - 1; z >= 0; z--) for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) {
      const t = c(x, y, z); if (!t) continue;
      const [c1, c2, c3] = TEINTES[t];
      if (!c(x, y, z - 1)) s += poly([p(x, y, z), p(x + 1, y, z), p(x + 1, y + 1, z), p(x, y + 1, z)], c1, w);
      if (!c(x + 1, y, z)) s += poly([p(x + 1, y, z), p(x + 1, y, z + 1), p(x + 1, y + 1, z + 1), p(x + 1, y + 1, z)], c2, w);
      if (!c(x, y + 1, z)) s += poly([p(x, y + 1, z), p(x + 1, y + 1, z), p(x + 1, y + 1, z + 1), p(x, y + 1, z + 1)], c3, w);
    }
    if (o.cage) s += TOUTES.filter(x => !estCachee(x)).map(([i, j]) => trait(G[i], G[j], ROUGE, 2.6)).join('');
    let g = o.camion ? 96 : 5, d = G[2][0] + 5, bas = o.camion ? 52 : 5;
    if (lab.L) { const y = o.camion ? 50 : 0; s += txt(G[1][0] / 2, y + fs + 4, lab.L, BLEU, 'middle', fs); bas = y + fs + 10; }
    if (lab.l) { const x = (G[1][0] + G[2][0]) / 2 + 8; s += txt(x, G[2][1] / 2 + fs * .8, lab.l, BLEU, 'start', fs); d = Math.max(d, x + larg(lab.l, fs)); bas = Math.max(bas, fs); }
    /* la hauteur : à gauche, ou à droite quand la cabine du camion est à gauche */
    if (lab.h) { if (o.camion) { s += txt(G[2][0] + 8, (G[2][1] + G[6][1]) / 2, lab.h, BLEU, 'start', fs); d = Math.max(d, G[2][0] + 8 + larg(lab.h, fs)); } else { s += txt(-9, G[4][1] / 2 + fs * .35, lab.h, BLEU, 'end', fs); g = 9 + larg(lab.h, fs); } }
    return svg(-g, Math.min(G[6][1] - 5, o.camion ? -100 : 0), d, bas, s, o.aria || `Cartons cubiques rangés : ${L} en longueur, ${l} en largeur, ${H} en hauteur`, o.classe);
  }
  const plein = (L, l, H, o) => pile(L, l, H, (x, y) => (y % 2 ? 'fonce' : 'carton'), o);
  /* Rangement incomplet : haut[z][x] cartons dans chaque colonne ; les hauteurs baissent vers la droite et vers l'avant, on voit donc toutes les colonnes */
  function tireRangement(L, l, H, min, max) {
    for (;;) {
      const t = [];
      for (let z = l - 1; z >= 0; z--) { t[z] = []; for (let x = 0; x < L; x++) t[z][x] = rand(1, Math.min(z < l - 1 ? t[z + 1][x] : H, x ? t[z][x - 1] : H)); }
      const n = t.flat().reduce((a, b) => a + b, 0);
      if (t[l - 1][0] === H && L * l * H - n >= min && L * l * H - n <= max) return { haut: t, n, manque: L * l * H - n };
    }
  }
  const etages = t => Array.from({ length: Math.max(...t.flat()) }, (_, y) => t.flat().filter(c => c > y).length);

  /* ================= Réponses tapées ================= */
  const normF = s => { const r = i => s.slice(i) + s.slice(0, i), t = [...s].reverse().join(''), q = i => t.slice(i) + t.slice(0, i); return [0, 1, 2, 3].flatMap(i => [r(i), q(i)]).sort()[0]; };
  /* Une face : « ABFE » = « BFEA » = « EFBA » (on tourne autour de la face) */
  const trouFace = bonne => ({
    rep: bonne,
    check: s => {
      const t = String(s).toUpperCase().replace(/[^A-Z]/g, '');
      if (t.length !== 4) return { ok: false, msg: 'Une face se nomme avec ses 4 sommets.' };
      if (normF(t) === normF(bonne)) return { ok: true };
      return { ok: false, msg: [...t].sort().join('') === [...bonne].sort().join('') ? 'Ce sont les bons sommets : écris-les dans l’ordre, en tournant autour de la face.' : '' };
    }
  });
  const nomFace = (n, S = 'ABCDEFGH') => FACES[n].map(i => S[i]).join('');
  const nomArete = ([a, b], S = 'ABCDEFGH') => `[${S[a]}${S[b]}]`;

  /* Pavés aux calculs simples (longueurs en cm) */
  const PAVES = [[3, 2, 2], [4, 3, 2], [5, 3, 2], [5, 4, 2], [5, 2, 2], [4, 3, 3], [5, 4, 3], [6, 5, 2], [8, 5, 2], [10, 5, 2], [10, 4, 3], [6, 5, 3], [10, 6, 2], [7, 5, 2], [10, 10, 3], [10, 8, 5]];

  MJ.Dem = { INK, BLEU, FACES, OPPOSEE, NOM_FACE, ARETES, TOUTES, CACHEES, cle, boite, carton, labs, pile, plein, tireRangement, etages, trouFace, nomFace, nomArete, PAVES };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : cube, pavé droit ou autre solide ? ---------- */
  C.triCategories = [
    { id: 'cube', label: 'Cube', hint: '6 faces carrées' },
    { id: 'pave', label: 'Pavé droit', hint: '6 faces rectangles, mais pas un cube' },
    { id: 'autre', label: 'Autre solide', hint: 'ni cube, ni pavé droit' }
  ];
  const T = { px: 92, py: 66 }, B = { px: 92, py: 74 };
  const objet = (e, t) => `<span class="dm-objet"><b>${e}</b>${t}</span>`, dit = t => `<span class="dm-carte-tri">${t}</span>`;
  const TRI = {
    cube: { fig: [() => [boite(2, 2, 2, T), '6 faces carrées : c’est un cube.']],
      dit: [[objet('🎲', 'un dé à jouer'), 'Les 6 faces d’un dé sont des carrés.'], [dit('Toutes les arêtes mesurent 5 cm'), '12 arêtes de même longueur : c’est un cube.'], [dit('4 cm sur 4 cm sur 4 cm'), 'Les trois dimensions sont égales : c’est un cube.'], [dit('Mes 6 faces sont des carrés'), 'C’est la définition du cube.']] },
    pave: { fig: [() => [boite(...pick([[4, 2, 2], [2, 2, 3.4], [4, 3, 1.4]]), T), 'Ses 6 faces sont des rectangles : c’est un pavé droit.']],
      dit: [[objet('👟', 'une boîte à chaussures'), 'Une boîte à chaussures a 6 faces rectangles.'], [objet('🧃', 'une brique de jus'), 'Une brique de jus a 6 faces rectangles.'], [dit('6 cm sur 4 cm sur 3 cm'), 'Trois dimensions différentes : un pavé droit, mais pas un cube.'], [dit('5 cm sur 5 cm sur 2 cm'), 'Deux faces sont des carrés, mais pas les quatre autres.'], [objet('🧱', 'une brique pleine'), 'Une brique a 6 faces rectangles.']] },
    autre: { fig: [() => [MJ.Bati.prisme(3, 'face', B), 'Il a deux faces triangulaires.'], () => [MJ.Bati.pyramide(4, B), 'C’est une pyramide : ses faces latérales sont des triangles.'], () => [MJ.Bati.cylindre({ px: 74 }), 'C’est un cylindre : il a deux faces rondes.']],
      dit: [[objet('⚽', 'un ballon'), 'Un ballon est une boule : il n’a pas de face plane.'], [objet('🥫', 'une boîte de conserve'), 'Une boîte de conserve a deux faces rondes : c’est un cylindre.'], [objet('🎉', 'un chapeau pointu'), 'C’est un cône.'], [dit('J’ai une face en triangle'), 'Toutes les faces d’un pavé droit sont des rectangles.']] }
  };
  C.triItems = () => shuffle(Object.entries(TRI).flatMap(([cat, g]) => { const f = shuffle(g.fig).slice(0, cat === 'autre' ? 2 : 1).map(x => x()); return [...f, ...shuffle(g.dit).slice(0, 4 - f.length)].map(([html, why]) => ({ cat, html, why })); }));
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout est dans le bon camion !', parfait: 'Aucune erreur : Costaud t’embauche !', reste: 'Étiquettes', unite: 'étiquette', legende: 'Un cube est un pavé droit <strong>particulier</strong> : ici, il a son propre camion.',
    consigne: 'Glisse chaque étiquette dans le bon camion.', choisir: 'Choisis maintenant un camion.', rate: 'Pas ce camion !', nomCible: 'Camion'
  };

  /* ---------- Le papier bulle (questions de tout le chapitre) ---------- */
  const b = s => `<span class="dm-bul">${s}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const cm3 = x => m(x, 'cm³'), conv = (q, bon, faux, why) => ({ q, why, choices: choix(fmt(bon), faux.map(fmt)) });
  const QB = [
    () => { const [q, n, why] = pick([['Combien de faces', 6, 'Un pavé droit a 6 faces.'], ['Combien d’arêtes', 12, 'Un pavé droit a 12 arêtes.'], ['Combien de sommets', 8, 'Un pavé droit a 8 sommets.']]); return { q: `${q}<br><small>a un pavé droit ?</small>`, why, choices: choix(String(n), ['4', '6', '8', '12', '10']) }; },
    () => ({ q: 'Les faces d’un cube<br><small>sont des…</small>', why: 'Les 6 faces d’un cube sont des carrés.', choices: choix('carrés', ['triangles', 'cercles', 'losanges']) }),
    () => ({ q: 'Les arêtes cachées<br><small>se tracent en…</small>', why: 'En perspective cavalière, les arêtes cachées sont en pointillés.', choices: choix('pointillés', ['rouge', 'gras', 'courbe']) }),
    () => ({ q: 'Un patron de cube :<br><small>combien de carrés ?</small>', why: 'Un cube a 6 faces, donc 6 carrés.', choices: choix('6', ['4', '5', '8', '12']) }),
    () => { const [a, c] = pick([[4, 3], [5, 2], [6, 3], [5, 4], [10, 2]]); return { q: `${c} rangées de ${a} cubes,<br><small>une seule couche ?</small>`, why: `${c} × ${a} = ${a * c} cubes.`, choices: choix(`${a * c} cubes`, [a + c, a * c + a, a * c * 2, a * c - 1].map(x => `${x} cubes`)) }; },
    () => { const [a, c] = pick([[10, 5], [6, 3], [8, 2], [12, 2], [20, 4], [9, 3]]); return { q: `${a} cubes par couche,<br><small>${c} couches ?</small>`, why: `${a} × ${c} = ${a * c} cubes.`, choices: choix(`${a * c} cubes`, [a + c, a * c + a, a * c - c, a * c * 2].map(x => `${x} cubes`)) }; },
    ...[0, 1].map(() => () => { const [L, l, H] = pick(PAVES), V = L * l * H; return { q: `Volume d’un pavé de<br><small>${L} cm sur ${l} cm sur ${H} cm ?</small>`, why: `${L} × ${l} × ${H} = ${cm3(V)}.`, choices: choix(cm3(V), [L + l + H, L * l, 2 * V, V + L].map(cm3)) }; }),
    () => { const c = pick([2, 3, 4, 5, 10]); return { q: `Volume d’un cube<br><small>d’arête ${c} cm ?</small>`, why: `${c} × ${c} × ${c} = ${cm3(c ** 3)}.`, choices: choix(cm3(c ** 3), [3 * c, c * c, 12 * c, c ** 3 + c].map(cm3)) }; },
    () => { const [t, f] = pick([['d’un pavé droit', ['L × ℓ × h', ['L + ℓ + h', '2 × (L + ℓ)', 'L × ℓ']]], ['d’un cube d’arête c', ['c × c × c', ['3 × c', 'c × c', '12 × c']]]]), it = s => s.replace(/[Lℓhc]/g, x => `<i class="cb-it">${x}</i>`); return { q: `Le volume<br><small>${t.replace(/ c$/, ' <i class="cb-it">c</i>')} ?</small>`, why: `${it(f[0])}.`, choices: choix(it(f[0]), f[1].map(it)) }; },
    () => { const k = pick([1, 2, 3, 5, 7]); return conv(`${k} dm³ = ? cm³`, 1000 * k, [10 * k, 100 * k, k / 1000], '1 dm³ = 1 000 cm³.'); },
    () => { const k = pick([2, 4, 6, 9]); return conv(`${fmt(1000 * k)} cm³ = ? dm³`, k, [10 * k, 100 * k, k / 10], '1 000 cm³ = 1 dm³.'); },
    () => { const k = pick([1, 2, 5, 8]); return conv(`${k} m³ = ? L`, 1000 * k, [10 * k, 100 * k, k], '1 m³ = 1 000 dm³ = 1 000 L.'); },
    () => { const k = pick([3, 5, 12, 20]); return conv(`${k} dm³ = ? L`, k, [10 * k, 100 * k, 1000 * k], '1 dm³ = 1 L.'); },
    () => { const k = pick([250, 330, 750, 500]); return conv(`${k} cm³ = ? mL`, k, [k / 10, k * 10, k / 1000], '1 cm³ = 1 mL.'); },
    () => { const [t, u] = pick([['Un camion', 'm³'], ['Une boîte d’allumettes', 'cm³'], ['Une piscine', 'm³'], ['Un dé à jouer', 'cm³']]); return { q: `${t} :<br><small>volume en… ?</small>`, why: u === 'm³' ? 'Pour un grand volume, on utilise le m³.' : 'Pour un petit objet, on utilise le cm³.', choices: choix(u, u === 'm³' ? ['cm³', 'm²', 'cm'] : ['m³', 'cm²', 'cm']) }; },
    () => { const [a, c] = pick([[12, 2], [10, 4], [20, 3], [15, 2], [6, 5]]); return { q: `Dessous de ${a} cm², volume ${a * c} cm³ :<br><small>la hauteur ?</small>`, why: `${a} × ${c} = ${a * c}, donc ${c} cm.`, choices: choix(m(c, 'cm'), [c + 1, c * 2, a, c + 3].map(x => m(x, 'cm'))) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Le papier bulle', intro: 'Pop ! Le papier bulle s’envole. Lis la question en haut, puis éclate la bulle qui porte la bonne réponse.',
    feu: '🫧 Éclater les bulles !', perdu: 'Plus de papier bulle !', fini: 'La journée est finie !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch20'] = C;
})(window.MJ);
