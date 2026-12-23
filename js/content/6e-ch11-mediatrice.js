/* Contenu du chapitre 11 de 6e « La médiatrice d'un segment » (univers « La Brigade de la médiatrice », les pompiers).
   Ce fichier contient :
   - MJ.Med : figures de médiatrices (fig : les figures de MJ.Ciel, avec en plus les angles droits, les longueurs écrites le long d'un trait et un
     calque du dessous ; croisee : un segment et une droite qui est, ou non, sa médiatrice ; equi : des points sur la médiatrice), plan de ville pour les
     mini-jeux (plan, lieu, image), cercle circonscrit (cercle3) ;
   - le jeu de tri (médiatrice, perpendiculaire seulement, par le milieu seulement) et les questions du jeu de bulles.
   Chaque question montre sa figure (règle de David). À charger après 6e-ch02-points.js (MJ.Ciel).
   Source : la leçon de David « [cours]La mediatrice d'un segment.tex », ses exercices et ses questions flash (Drive, 6e, chapitre 11). */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { sur, vers, milieu, dist, N, T, lettres, JOUR } = MJ.Ciel;
  const RAD = Math.PI / 180, n1 = x => Math.round(x * 10) / 10;

  /* ================= Figures =================
     fig : options de MJ.Ciel.fig, plus
       droits: [[sommet, versP, versQ]]   angles droits codés ;
       mes: [[a, b, '5 cm', côté]]        longueur écrite le long de [ab] ;
       dessous: '<…>'                     SVG placé sous la figure. */
  function angleDroit(s, p, q, col = JOUR.ink, k = 13) {
    const u = vers(s, p), v = vers(s, q), a = sur(s, u, k), b = sur(a, v, k), c = sur(s, v, k);
    return `<path d="M${n1(a[0])} ${n1(a[1])} L${n1(b[0])} ${n1(b[1])} L${n1(c[0])} ${n1(c[1])}" fill="none" stroke="${col}" stroke-width="2.4"/>`;
  }
  function fig(o) {
    const P = o.pts || {}, pt = n => (typeof n === 'string' ? P[n] : n), fs = o.fs || 20;
    let plus = (o.droits || []).map(([s, p, q]) => angleDroit(pt(s), pt(p), pt(q))).join('');
    const evite = (o.evite || []).slice();
    (o.droits || []).forEach(([s, p, q]) => { const a = pt(s), u = vers(a, pt(p)), v = vers(a, pt(q)); evite.push([a, sur(sur(a, u, 24), v, 24)]); });   // aucun nom sur le codage
    (o.mes || []).forEach(([a, b, txt, cote = 1]) => {
      const p = pt(a), q = pt(b), u = vers(p, q), dx = fs * .3 * txt.length, e = Math.abs(u[1]) * dx + Math.abs(u[0]) * fs * .7 + 9, m = sur(milieu(p, q), [u[1] * cote, -u[0] * cote], e);
      evite.push([[m[0] - dx, m[1]], [m[0] + dx, m[1]]]);
      plus += `<text x="${n1(m[0])}" y="${n1(m[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="${JOUR.vert}" class="ob-mes" stroke="#fff" stroke-width="5">${txt}</text>`;
    });
    const s = MJ.Ciel.fig(Object.assign({}, o, { evite, plus: plus + (o.plus || '') }));
    return o.dessous ? s.replace(/^<svg[^>]*>(<rect[^>]*>)?/, m => m + o.dessous) : s;
  }

  /* Un segment [ab] et une droite (d) : type 'med' (médiatrice), 'perp' (perpendiculaire, pas au milieu) ou 'mil' (par le milieu, pas perpendiculaire).
     Renvoie { pts, traits, marques, droits }, à compléter puis à donner à fig. */
  function croisee(type, { a = 'A', b = 'B', i = null, nom = null, w = 380, h = 200, L = 190, ang = null } = {}) {
    const t = (ang == null ? rand(-24, 24) : ang) * RAD, u = [Math.cos(t), Math.sin(t)], v = [-u[1], u[0]], c = [w / 2, h / 2];
    const A = sur(c, u, -L / 2), B = sur(c, u, L / 2), s = pick([1, -1]);
    const pied = type === 'perp' ? sur(c, u, s * L * .24) : c;
    const k = s * rand(28, 36) * RAD, d = type === 'mil' ? [v[0] * Math.cos(k) - v[1] * Math.sin(k), v[0] * Math.sin(k) + v[1] * Math.cos(k)] : v;
    const pts = { [a]: A, [b]: B };
    if (i) pts[i] = pied;
    return {
      w, h, pts, pied, u, v,
      traits: [{ t: 's', p: [a, b] }, { t: 'd', p: [pied, sur(pied, d, 60)], c: 'rouge', nom }],
      marques: type === 'perp' ? [] : [[A, c], [c, B]],
      droits: type === 'mil' ? [] : [[pied, B, sur(pied, v, -60)]]
    };
  }
  /* La médiatrice (d) de [ab], horizontale ou presque, et des points posés dessus : { M: 80, N: -50 } (hauteur en pixels) */
  function equi(points, { a = 'A', b = 'B', i = null, nom = 'd', w = 380, h = 220, L = 200, y = 150 } = {}) {
    const A = [w / 2 - L / 2, y], B = [w / 2 + L / 2, y], I = [w / 2, y], pts = { [a]: A, [b]: B };
    if (i) pts[i] = I;
    Object.entries(points).forEach(([n, k]) => { pts[n] = [w / 2, y - k]; });
    return {
      w, h, pts,
      traits: [{ t: 's', p: [a, b] }, { t: 'd', p: [I, [I[0], I[1] - 60]], c: 'rouge', nom }, ...Object.keys(points).flatMap(n => [[a, n], [n, b]].map(p => ({ t: 's', p, c: '#5c677d', w: 2.4 })))],
      marques: [[A, I], [I, B]], droits: [[I, B, [I[0], I[1] - 60]]]
    };
  }
  /* Centre du cercle qui passe par trois points */
  function cercle3(p, q, r) {
    const perp = (a, b) => { const m = milieu(a, b), u = vers(a, b); return [m, [m[0] - u[1] * 50, m[1] + u[0] * 50]]; };
    return MJ.Ciel.inter(...perp(p, q), ...perp(q, r));
  }

  /* ================= Plan de ville (mini-jeux) ================= */
  const INK = '#1f2a44';
  /* Une image dont le bas est posé sur le point p */
  const image = (src, p, l, r, cl = '') => `<image href="${src}" x="${n1(p[0] - l / 2)}" y="${n1(p[1] - l * r)}" width="${l}" height="${n1(l * r)}"${cl ? ` class="${cl}"` : ''}/>`;
  /* Un lieu : son image, le point exact et son nom dans une pastille (dessous par défaut) */
  const pastille = (p, nom, c = '#c92a2a', dy = 21, dx = 0) => `<circle cx="${n1(p[0] + dx)}" cy="${n1(p[1] + dy)}" r="13.5" fill="${c}" stroke="#fff" stroke-width="2.5"/><text x="${n1(p[0] + dx)}" y="${n1(p[1] + dy + 6.5)}" text-anchor="middle" font-size="19" fill="#fff" class="ob-nom">${nom}</text>`;
  const lieu = (src, p, nom, { l = 74, r = .85, c = '#c92a2a', dy = 21, dx = 0 } = {}) => `${image(src, p, l, r)}<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="5.5" fill="#fff" stroke="${INK}" stroke-width="3"/>${nom ? pastille(p, nom, c, dy, dx) : ''}`;
  /* Fond de plan : pâtés de maisons et parcs très pâles, toujours les mêmes */
  function plan(W, H, contenu, { aria = 'Plan de la ville', classe = '', role = 'img' } = {}) {
    let s = '', g = 5;
    for (let x = -30; x < W; x += 96) for (let y = -20; y < H; y += 82) { g = (g * 37 + 11) % 101; s += `<rect x="${x + 6}" y="${y + 6}" width="84" height="70" rx="9" fill="${g % 4 === 0 ? '#d3ecc4' : g % 3 ? '#eee6d8' : '#e7ddca'}"/>`; }
    return `<svg class="pom-plan ${classe}" viewBox="0 0 ${W} ${H}" role="${role}" aria-label="${aria}"><rect width="${W}" height="${H}" fill="#fbf8f1"/>${s}${contenu}</svg>`;
  }
  const trait = (p, q, c, w = 4, plus = '') => `<line x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
  /* Médiatrice de [pq] dans un cadre W × H, avec son codage */
  function mediatrice(p, q, W, H, { c = '#d6336c', w = 4, code = true } = {}) {
    const m = milieu(p, q), u = vers(p, q), v = [-u[1], u[0]], [t0, t1] = MJ.Ciel.bornes(m, v, W, H, 0);
    const tic = x => trait(sur(x, v, 9), sur(x, v, -9), '#d9480f', 3.4);
    return trait(sur(m, v, t0), sur(m, v, t1), c, w) + (code ? angleDroit(m, q, sur(m, v, 40), INK, 14) + [milieu(p, m), milieu(m, q)].map(x => tic(sur(x, u, -3.5)) + tic(sur(x, u, 3.5))).join('') : '');
  }

  MJ.Med = { fig, angleDroit, croisee, equi, cercle3, image, lieu, pastille, plan, trait, mediatrice, INK };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : médiatrice ou pas ? ---------- */
  C.triCategories = [
    { id: 'med', label: 'Médiatrice', hint: 'angle droit ET milieu' },
    { id: 'perp', label: 'Angle droit', hint: 'mais pas au milieu' },
    { id: 'mil', label: 'Milieu', hint: 'mais pas d’angle droit' }
  ];
  const WHY = { med: 'La droite est perpendiculaire au segment et passe par son milieu : c’est la médiatrice.', perp: 'Il y a un angle droit, mais la droite ne passe pas par le milieu.', mil: 'La droite passe par le milieu, mais il n’y a pas d’angle droit.' };
  const mini = (type, ang) => { const [a, b] = lettres(2); return fig(Object.assign(croisee(type, { a, b, w: 150, h: 104, L: ang === 90 ? 62 : 84, ang }), { fs: 19, fond: false, classe: 'pom-mini', aria: 'Un segment et une droite rouge' })); };
  const DIT = {
    med: ['Le pli quand on amène $A$ sur $B$', 'Tous ses points sont à égale distance de $A$ et de $B$', 'Perpendiculaire à $[AB]$ en son milieu', 'Elle passe par $E$ et $F$ : $EA$ = $EB$ et $FA$ = $FB$'],
    perp: ['Angle droit en $I$, mais $IA$ = 3 cm et $IB$ = 5 cm', 'Perpendiculaire à $[AB]$ en $A$', 'Perpendiculaire à $[AB]$, plus près de $B$ que de $A$'],
    mil: ['Coupe $[AB]$ en son milieu, mais de travers', 'Passe par le milieu $I$, avec un angle de 60°', '$IA$ = $IB$, mais elle n’est pas perpendiculaire à $[AB]$']
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(WHY).forEach(t => {
      shuffle([0, 90, rand(14, 30), -rand(14, 30)]).slice(0, 2).forEach(a => items.push({ cat: t, html: mini(t, a), why: WHY[t] }));
      shuffle(DIT[t]).slice(0, 2).forEach(d => items.push({ cat: t, html: `<span class="pom-dit">${T(d)}</span>`, why: `« ${T(d)} » : ${WHY[t][0].toLowerCase()}${WHY[t].slice(1)}` }));
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout est rangé !', parfait: 'Sans aucune erreur : la caserne est prête à partir !', reste: 'Fiches', unite: 'fiche',
    consigne: 'La droite rouge est-elle la médiatrice du segment ? Glisse chaque fiche dans le bon garage.', choisir: 'Choisis maintenant un garage.', rate: 'Pas ce garage !', nomCible: 'Garage'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = (t, petit) => `<span class="pom-bul${petit ? ' pom-petit' : ''}">${t}</span>`;
  const choix = (bon, faux, petit) => shuffle([{ html: b(bon, petit), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f, petit), good: false }))]);
  const Q = (txt, f = '') => `<div class="ob-bul-q">${f}<span>${T(txt)}</span></div>`;
  const petite = o => fig(Object.assign(o, { fs: 21, fond: false, classe: 'ob-fig-bul' }));
  const OUI = (ok, why) => ({ why, choices: choix(ok ? 'oui' : 'non', [ok ? 'non' : 'oui']) });
  const QB = [
    () => { const t = pick(['med', 'med', 'perp', 'mil']); return Object.assign({ q: Q('La droite rouge est-elle la médiatrice ?', petite(croisee(t, { w: 260, h: 120, L: 130 }))) }, OUI(t === 'med', WHY[t])); },
    () => { const n = rand(3, 15), [m] = lettres(9).filter(x => !'AB'.includes(x)); return { q: Q(`$${m}$ est sur la médiatrice de $[AB]$ et $${m}A$ = ${n} m. $${m}B$ = ?`), why: T(`$${m}$ est à égale distance de $A$ et de $B$ : $${m}B$ = ${n} m.`), choices: choix(`${n} m`, [`${2 * n} m`, `${n + 1} m`, `${n + 3} m`, `${3 * n} m`]) }; },
    () => { const n = rand(2, 12); return { q: Q(`La médiatrice de $[AB]$ coupe $[AB]$ en $I$. $AB$ = ${2 * n} m, $IA$ = ?`), why: `I est le milieu : ${2 * n} ÷ 2 = ${n} m.`, choices: choix(`${n} m`, [`${2 * n} m`, `${4 * n} m`, `${n + 1} m`, `${n + 2} m`]) }; },
    () => { const n = rand(2, 12); return { q: Q(`La médiatrice de $[AB]$ coupe $[AB]$ en $I$. $IB$ = ${n} m, $AB$ = ?`), why: `I est le milieu : 2 × ${n} = ${2 * n} m.`, choices: choix(`${2 * n} m`, [`${n} m`, `${3 * n} m`, `${2 * n + 1} m`, `${2 * n + 3} m`]) }; },
    () => { const x = rand(3, 9), ok = Math.random() < .5, y = ok ? x : x + pick([-1, 1]); return Object.assign({ q: Q(`$PA$ = ${x} m et $PB$ = ${y} m. $P$ est-il sur la médiatrice de $[AB]$ ?`) }, OUI(ok, T(ok ? '$PA$ = $PB$ : $P$ est sur la médiatrice de $[AB]$.' : '$PA$ et $PB$ sont différents : $P$ n’est pas sur la médiatrice.'))); },
    () => ({ q: Q('La médiatrice d’un segment passe par son…'), why: 'La médiatrice passe par le milieu du segment.', choices: choix('milieu', ['extrémité', 'origine', 'bout'], true) }),
    () => ({ q: Q('La médiatrice et le segment sont…'), why: 'La médiatrice est perpendiculaire au segment.', choices: choix('perpendi&shy;culaires', ['parallèles', 'confondus', 'alignés'], true) }),
    () => ({ q: Q('Une médiatrice, c’est…'), why: 'La médiatrice est une droite.', choices: choix('une droite', ['un segment', 'un point', 'un cercle'], true) }),
    () => ({ q: Q('Combien de médiatrices a un segment ?'), why: 'Un segment a une seule médiatrice.', choices: choix('une seule', ['aucune', 'deux', 'une infinité'], true) }),
    () => ({ q: Q('Pour tracer une médiatrice sans équerre, on utilise une règle et…'), why: 'On trace des arcs de cercle au compas, puis la droite à la règle.', choices: choix('un compas', ['un rapporteur', 'une gomme', 'une balance'], true) }),
    () => { const n = pick([6, 8, 10, 12]); return { q: Q(`$AB$ = ${n} cm. Quel écart de compas permet de tracer la médiatrice ?`), why: `Il faut plus que la moitié de ${n} cm, donc plus que ${n / 2} cm.`, choices: choix(`${n / 2 + 1} cm`, [`${n / 2 - 1} cm`, `${n / 2 - 2} cm`, '0,5 cm']) }; },
    () => ({ q: Q('Les trois médiatrices d’un triangle sont…'), why: 'Elles se coupent en un même point : elles sont concourantes.', choices: choix('concou&shy;rantes', ['parallèles', 'égales', 'perpendi&shy;culaires'], true) }),
    () => ({ q: Q('Le cercle qui passe par les trois sommets d’un triangle est le cercle…'), why: 'C’est le cercle circonscrit au triangle.', choices: choix('circonscrit', ['inscrit', 'carré', 'médian'], true) }),
    () => { const n = rand(3, 12); return { q: Q(`$O$ est le centre du cercle circonscrit à $ABC$. $OA$ = ${n} m, $OC$ = ?`), why: T(`$OA$ = $OB$ = $OC$ = ${n} m.`), choices: choix(`${n} m`, [`${2 * n} m`, `${3 * n} m`, `${n + 1} m`, `${n + 2} m`]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'La lance à incendie', intro: 'Une question apparaît en haut. Arrose la boule de feu qui porte la bonne réponse.', feu: '💦 Ouvrir l’eau !', perdu: 'Plus d’eau dans la citerne !', fini: 'Le feu est éteint !' };

  C.aideSaisie = 'Tape ta réponse : l’unité n’est pas obligatoire.';
  C.WHY = WHY;

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch11'] = C;
})(window.MJ);
