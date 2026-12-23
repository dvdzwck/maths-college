/* Contenu du chapitre 13 de 5e « Découvrir les nombres décimaux relatifs » (univers « La Banquise des relatifs »).
   Ce fichier contient :
   - MJ.Rel : lecture des nombres relatifs tapés (−7,5 = -7.5 = – 7,50 = « moins 7,5 » ; +3 = 3), trous de cours, coordonnées,
     repère du plan à quatre quadrants (plan, lirePlan), petite droite graduée (mini), case de réponse avec touche ± (champ) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres sont manipulés en MILLIÈMES ENTIERS, comme dans MJ.Dec (−2,5 → −2500). Dans le repère, les coordonnées sont des entiers ordinaires.
   Source : la leçon de David « [cours]Decouvrir les nombres decimaux relatifs.tex » et sa fiche d'exercices (Drive, 5e, chapitre 13). */
(function (MJ) {
  const { rand, pick, shuffle, h } = MJ.U;
  const { ecr, droite, mot } = MJ.Dec;
  const O = '#12304f';

  /* ================= Écriture ================= */
  const plus = m => (m > 0 ? '+' : '') + ecr(m);                                     // « +3 », « −3 »
  const co = v => ecr(v * 1000);                                                     // coordonnée entière
  const cpl = (x, y) => `<span class="bq-cpl">(${co(x)}&nbsp;; ${co(y)})</span>`;
  const signeDe = m => (m < 0 ? '−' : m > 0 ? '+' : 'aucun');

  /* ================= Lecture des réponses tapées ================= */
  const valeur = s => {
    const t = String(s == null ? '' : s).trim().replace(/^\((.*)\)$/, '$1').trim().replace(/[—–−]/g, '-').replace(/^moins\s*/i, '-').replace(/^(plus\s*|\+\s*)/i, '').replace(/°\s*c?$/i, '');
    return MJ.Dec.valeur(t);
  };
  /* Trou « nombre relatif » : toute écriture du bon nombre ; une erreur de signe a son propre message */
  const nb = (m, msgs = {}) => ({
    rep: ecr(m),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre, avec son signe s’il est négatif.' };
      if (x === m) return { ok: true };
      const k = Object.keys(msgs).find(c => Number(c) === x);
      return { ok: false, msg: k ? msgs[k] : x === -m ? 'Attention au signe !' : '' };
    }
  });
  const lireSigne = s => { const t = String(s).trim().toLowerCase(); return /^(<|inf[ée]rieur|plus petit)/.test(t) ? '<' : /^(>|sup[ée]rieur|plus grand)/.test(t) ? '>' : /^(=|[ée]gal)/.test(t) ? '=' : null; };
  const pourquoiComp = (a, b) => {
    const s = a < b ? '&lt;' : a > b ? '&gt;' : '=', f = `${ecr(a)} ${s} ${ecr(b)}`;
    if (a === b) return `${f} : c’est le même nombre.`;
    if (a < 0 && b < 0) return `${f} : deux négatifs, le plus petit est le plus loin de zéro.`;
    if (a > 0 && b > 0) return `${f} : deux positifs, le plus petit est le plus près de zéro.`;
    if (!a || !b) return `${f} : un nombre négatif est plus petit que 0, un nombre positif est plus grand.`;
    return `${f} : un négatif est toujours plus petit qu’un positif.`;
  };
  /* Trou <, > ou = entre deux nombres relatifs */
  const comp = (a, b) => ({
    rep: a < b ? '<' : a > b ? '>' : '=',
    check: s => {
      const x = lireSigne(s);
      if (!x) return { ok: false, msg: 'Réponds avec <, > ou =.' };
      return x === (a < b ? '<' : a > b ? '>' : '=') ? { ok: true } : { ok: false, msg: a < 0 && b < 0 ? 'Entre deux négatifs, lequel est le plus à gauche sur la droite graduée ?' : 'Imagine les deux nombres sur la droite graduée.' };
    }
  });
  const entre = (a, b) => ({
    rep: ecr((a + b) / 2),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      return x > a && x < b ? { ok: true } : { ok: false, msg: x === a || x === b ? 'Il faut un nombre strictement entre les deux.' : `${ecr(x)} n’est pas entre ${ecr(a)} et ${ecr(b)}.` };
    }
  });
  /* Trou « signe » : + ou − (aussi « plus », « moins », « positif », « négatif », « aucun » pour 0) */
  const sgn = m => ({
    rep: signeDe(m),
    check: s => {
      const t = String(s).trim().toLowerCase().replace(/[—–−]/g, '-');
      const x = /^(-|moins|n[ée]gatif)$/.test(t) ? '−' : /^(\+|plus|positif)$/.test(t) ? '+' : /^(aucun|pas de signe|rien)$/.test(t) ? 'aucun' : null;
      return x === signeDe(m) ? { ok: true } : { ok: false, msg: x ? '' : 'Réponds avec + ou −.' };
    }
  });

  /* ================= Repère du plan à quatre quadrants =================
     plan({ x: [-5, 5], y: [-4, 4], points: [{ x, y, nom, couleur, texte, img }], pointilles: { x, y }, relier: [[x, y]…], trajet: [[x, y]…], viseur, axes, classe }) */
  const U = 40, M = 30;
  const px = (o, x) => M + (x - o.x[0]) * U, py = (o, y) => M + (o.y[1] - y) * U;
  function plan(o) {
    const [xa, xb] = o.x, [ya, yb] = o.y, W = 2 * M + (xb - xa) * U, H = 2 * M + (yb - ya) * U, X = x => px(o, x), Y = y => py(o, y);
    let g = '';
    for (let i = xa; i <= xb; i++) g += `M${X(i)} ${Y(ya)}V${Y(yb)}`;
    for (let j = ya; j <= yb; j++) g += `M${X(xa)} ${Y(j)}H${X(xb)}`;
    let s = `<svg class="bq-plan ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Repère du plan, abscisses de ${xa} à ${xb}, ordonnées de ${ya} à ${yb}">
      <rect class="bq-feuille" x="${X(xa)}" y="${Y(yb)}" width="${X(xb) - X(xa)}" height="${Y(ya) - Y(yb)}"/><path class="bq-grille" d="${g}"/>
      <path class="bq-axe" d="M${X(xa) - 12} ${Y(0)}H${X(xb) + 14}M${X(0)} ${Y(ya) + 12}V${Y(yb) - 14}"/><path class="bq-fleche" d="M${X(xb) + 25} ${Y(0)}l-13 -6v12zM${X(0)} ${Y(yb) - 25}l-6 13h12z"/>`;
    for (let i = xa; i <= xb; i++) if (i) s += `<text class="bq-num" x="${X(i) - (i < 0 ? 4 : 0)}" y="${Y(0) + 17}" text-anchor="middle">${co(i)}</text>`;
    for (let j = ya; j <= yb; j++) if (j) s += `<text class="bq-num" x="${X(0) - 7}" y="${Y(j) + 5}" text-anchor="end">${co(j)}</text>`;
    s += `<text class="bq-num bq-ital" x="${X(0) - 7}" y="${Y(0) + 17}" text-anchor="end">O</text>`;
    if (o.axes) s += `<text class="bq-num bq-ital" x="${X(xb) + 18}" y="${Y(0) + 22}" text-anchor="middle">x</text><text class="bq-num bq-ital" x="${X(0) + 12}" y="${Y(yb) - 13}">y</text>`;
    if (o.relier) s += `<path class="bq-relie" d="M${o.relier.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}"/>`;
    if (o.trajet) s += `<path class="bq-trajet" d="M${o.trajet.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}"/>`;
    if (o.pointilles) s += `<path class="bq-pointille" d="M${X(o.pointilles.x)} ${Y(0)}V${Y(o.pointilles.y)}H${X(0)}"/>`;
    (o.points || []).forEach(p => {
      const a = X(p.x), b = Y(p.y), c = p.couleur || '#c2341f';
      if (p.texte) s += `<circle cx="${a + 17}" cy="${b - 18}" r="15" fill="#fff" stroke="${O}" stroke-width="1.5"/><text x="${a + 17}" y="${b - 11}" text-anchor="middle" font-size="20">${p.texte}</text>`;
      if (p.img) s += `<image href="${p.img}" x="${a - 24}" y="${b - 34}" width="48" height="32"/>`;
      s += `<circle class="bq-pt" cx="${a}" cy="${b}" r="5.5" fill="${c}"/>`;
      if (p.nom) s += `<text class="bq-nom" x="${a + (p.g ? -8 : 8)}" y="${b - 8}" text-anchor="${p.g ? 'end' : 'start'}" fill="${c}">${p.nom}</text>`;
    });
    if (o.viseur) { const a = X(o.viseur.x), b = Y(o.viseur.y); s += `<g class="bq-viseur"><circle cx="${a}" cy="${b}" r="13"/><path d="M${a - 20} ${b}h40M${a} ${b - 20}v40"/></g>`; }
    return s + '</svg>';
  }
  /* Nœud du quadrillage le plus proche d'un clic ; null hors du quadrillage */
  function lirePlan(svg, o, e) {
    const r = svg.getBoundingClientRect(), k = svg.viewBox.baseVal.width / r.width;
    const x = ((e.clientX - r.left) * k - M) / U + o.x[0], y = o.y[1] - ((e.clientY - r.top) * k - M) / U;
    if (x < o.x[0] - .5 || x > o.x[1] + .5 || y < o.y[0] - .5 || y > o.y[1] + .5) return null;
    const a = (v, [i, j]) => Math.min(j, Math.max(i, Math.round(v))) + 0;
    return { x: a(x, o.x), y: a(y, o.y) };
  }

  /* Petite droite graduée de −5 à 5, avec un point : pour les dominos */
  const mini = m => {
    let s = '<svg class="bq-mini" viewBox="-7 0 134 56" role="img" aria-label="Un point sur une droite graduée"><path d="M4 30H116" stroke="#12304f" stroke-width="3"/>';
    for (let i = -5; i <= 5; i++) s += `<path d="M${60 + i * 10} ${i % 5 ? 25 : 21}V${i % 5 ? 35 : 39}" stroke="#12304f" stroke-width="2"/>`;
    [-5, 0, 5].forEach(i => { s += `<text x="${60 + i * 10 - (i < 0 ? 3 : 0)}" y="54" text-anchor="middle" class="bq-num">${co(i)}</text>`; });
    return s + `<path d="M${60 + m / 100} 27l-7 -15h14z" fill="#c2341f"/></svg>`;
  };

  /* Case de réponse avec une touche ± : le clavier numérique d'un téléphone n'a pas toujours le signe − */
  function champ(label, valider, size = 5) {
    const c = h('input', { class: 'q-trou', size, inputmode: 'decimal', autocomplete: 'off', 'aria-label': label });
    c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
    const b = h('button', { class: 'bq-signe', type: 'button', 'aria-label': `Changer le signe (${label})`, onclick: () => {
      if (c.readOnly) return;
      c.value = /^\s*[-−–]/.test(c.value) ? c.value.replace(/^\s*[-−–]\s*/, '') : '−' + c.value.replace(/^\s*\+\s*/, '');
      c.focus({ preventScroll: true });
    } }, '±');
    return { c, el: h('span', { class: 'bq-champ' }, b, c) };
  }

  MJ.Rel = { ecr, plus, co, cpl, signeDe, valeur, nb, comp, entre, sgn, mot, pourquoiComp, plan, lirePlan, mini, champ };

  /* ================= Situations de la vie courante ================= */
  const SITU = [
    () => { const n = rand(2, 25); return [`Il fait ${n} degrés sous zéro.`, -n * 1000]; },
    () => { const n = rand(2, 25); return [`Il fait ${n} degrés au-dessus de zéro.`, n * 1000]; },
    () => { const n = rand(2, 5); return [`Le garage est au ${n}<sup>e</sup> sous-sol.`, -n * 1000]; },
    () => { const n = rand(3, 40); return [`Une orque nage à ${n} m de profondeur.`, -n * 1000]; },
    () => { const n = rand(3, 40); return [`Un drapeau flotte à ${n} m au-dessus de la mer.`, n * 1000]; },
    () => { const n = rand(5, 48) * 1000 + 500; return [`Le compte de Léo a un découvert de ${ecr(n, 2)} €.`, -n]; },
    () => { const [q, a] = pick([['Archimède est né', 287], ['Jules César est mort', 44], ['Alexandre le Grand est né', 356]]); return [`${q} en ${a} av. J.-C.`, -a * 1000]; },
    () => { const n = rand(3, 28) * 1000 + 500; return [`Un phoque plonge à ${ecr(n)} m sous la glace.`, -n]; }
  ];

  /* ================= Données du chapitre ================= */
  const C = {};
  C.SITU = SITU;
  const b = t => `<span class="bq-bul">${t}</span>`;
  C.touches = [{ texte: '−', ajoute: '−' }];   // sous les exercices à taper

  /* ---------- Glisser-déposer : au fond, sous la glace ou à l'air libre ---------- */
  let pivot = -3000;
  Object.defineProperty(C, 'triCategories', { enumerable: true, get: () => [
    { id: 'fond', label: `moins de ${ecr(pivot)}`, hint: 'dans les profondeurs' },
    { id: 'eau', label: `entre ${ecr(pivot)} et 0`, hint: 'juste sous la glace' },
    { id: 'air', label: 'plus de 0', hint: 'à l’air libre' }
  ] });
  C.triItems = function (count = 12) {
    pivot = -pick([2, 3, 4, 5]) * 1000;
    const p = pivot, G = { fond: [p - 100, p - 1000, p - 10, p - 4500, p - 500, p * 10], eau: [p + 100, p + 10, -500, -1000, -10, p + 500], air: [-p + 1000, 100, -p, 10, 1500, -p * 10] };
    const items = [];
    Object.entries(G).forEach(([cat, L]) => shuffle([...new Set(L)]).slice(0, 4).forEach((m, i) => {
      const t = i === 0 ? `<small>l’opposé de</small> ${ecr(-m)}` : i === 1 && Math.abs(m) >= 500 ? `<small>${ecr(Math.abs(m))} m ${m < 0 ? 'sous' : 'au-dessus de'} la mer</small>` : cat === 'air' ? plus(m) : ecr(m);
      items.push({ cat, m, html: `<span class="bq-carte">${t}</span>`, why: `${i < 2 && t !== ecr(m) && t !== plus(m) ? `C’est ${ecr(m)}. ` : ''}${cat === 'fond' ? `${ecr(m)} &lt; ${ecr(p)} : plus loin de zéro que ${ecr(p)}, du côté négatif.` : cat === 'eau' ? `${ecr(p)} &lt; ${ecr(m)} &lt; 0.` : `${ecr(m)} est positif.`}` });
    }));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout est rangé sur l’iceberg !', parfait: 'Aucune erreur : Flocon bat des ailerons !', reste: 'Glaçons', unite: 'glaçon',
    consigne: 'Compare chaque nombre à ceux des icebergs, puis glisse le glaçon sur le bon iceberg.', choisir: 'Choisis maintenant un iceberg.', rate: 'Pas cet iceberg !', nomCible: 'Iceberg'
  };

  /* ---------- Dominos : un même nombre relatif, dit de plusieurs façons ---------- */
  function ecrituresDom(m) {
    const a = Math.abs(m), n = m < 0, t = (s, petit) => ({ html: `<span class="bq-dom${petit ? ' bq-petit' : ''}">${s}</span>` });
    return shuffle([t(n ? ecr(m) : pick([ecr(m), plus(m)])), t(`l’opposé de ${ecr(-m)}`, true), t(`signe ${n ? '−' : '+'}<br>distance à zéro ${ecr(a)}`, true), t(`${ecr(a)} °C ${n ? 'sous' : 'au-dessus de'} zéro`, true), t(mini(m))]);
  }
  C.dominos = function (nb2 = 8, intrus = 2) {
    const L = shuffle([1000, 2000, 3000, 4000, 5000, 500, 1500, 2500, 3500, 4500]).slice(0, Math.ceil((nb2 + 2 + intrus) / 2));   // toujours un nombre et son opposé
    const vals = shuffle(L.flatMap(x => [x, -x])).slice(0, nb2 + 2 + intrus), chaine = vals.slice(0, nb2 + 2), autres = vals.slice(nb2 + 2);
    const W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb2; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const c = pick(chaine.slice(2)); return { g: ecrituresDom(k)[0], d: ecrituresDom(c)[0], vg: k, vd: c, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb2 };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est le même nombre relatif : température, opposé, distance à zéro ou point sur la droite.',
    faux: 'Ces deux moitiés ne sont pas le même nombre. Vérifie le signe et la distance à zéro.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const nz = (a, z) => { let v; do { v = rand(a, z); } while (!v); return v; };                 // entier non nul
  const rel = () => nz(-12, 12) * 1000 + (Math.random() < .3 ? 500 : 0) || 500;
  const quatre = () => { const a = rand(2, 9); return shuffle([-a * 1000, -(a - 1) * 1000 - 500, (a + 1) * 1000, pick([0, -500, -1000 * (a + 3)])]); };
  const QB = [
    () => { const m = rel(); return { q: `L’opposé de ${ecr(m)} ?`, why: `Même distance à zéro, signe contraire : ${ecr(-m)}.`, choices: choix(ecr(-m), [ecr(m), ecr(-m + 1000), '0', ecr(-m - 1000)]) }; },
    () => { const m = -Math.abs(rel()); return { q: `Distance à zéro de ${ecr(m)} ?`, why: `Une distance est toujours positive : ${ecr(-m)}.`, choices: choix(ecr(-m), [ecr(m), '0', ecr(-m + 1000)]) }; },
    () => { const L = quatre(), g = Math.random() < .5, v = g ? Math.max(...L) : Math.min(...L); return { q: `Le plus ${g ? 'grand' : 'petit'} ?`, why: `${L.slice().sort((x, y) => x - y).map(x => ecr(x)).join(' &lt; ')}.`, choices: choix(ecr(v), L.map(x => ecr(x))) }; },
    () => { const a = rand(1, 9), [x, y] = pick([[-a * 1000, -(a + rand(1, 5)) * 1000], [-(a + 3) * 1000, -a * 1000], [-a * 1000, rand(0, 5) * 1000], [-a * 1000 - 300, -a * 1000 - 30], [0, -a * 100]]); return { q: `${ecr(x)} … ${ecr(y)}${petit('&lt;, &gt; ou = ?')}`, why: pourquoiComp(x, y), choices: choix(x < y ? '&lt;' : '&gt;', ['&lt;', '&gt;', '=']) }; },
    () => { const [t, m] = pick(SITU)(); return { q: `<small>${t}</small>`, why: `On le note ${ecr(m)}.`, choices: choix(ecr(m), [ecr(-m), '0', ecr(m * 10)]) }; },
    () => { const p = pick([500, 1000, 200]), k = p === 500 ? 2 : p === 200 ? 5 : 1, i = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].filter(x => x % k || k === 1)), v = i * p; return { q: `${droite({ debut: -6 * p, pas: p, n: 12, labels: [6, 6 + k], largeur: 400, points: [{ i: 6 + i, nom: 'A' }] })}<small>abscisse de A ?</small>`, why: `Une graduation vaut ${ecr(p)} et A est à ${v < 0 ? 'gauche' : 'droite'} de 0 : ${ecr(v)}.`, choices: choix(ecr(v), [ecr(-v), ecr(i * 1000), ecr(v + p) === '0' ? ecr(v - p) : ecr(v + p)]) }; },
    () => { const x = nz(-9, 9); let y; do { y = nz(-9, 9); } while (Math.abs(x) === Math.abs(y)); const o = Math.random() < .5; return { q: `M${cpl(x, y)}${petit(o ? 'ordonnée de M ?' : 'abscisse de M ?')}`, why: `L’abscisse d’abord (${co(x)}), l’ordonnée ensuite (${co(y)}).`, choices: choix(co(o ? y : x), [co(o ? x : y), co(o ? -y : -x), '0']) }; },
    () => { const a = rand(1, 9) * 1000; return { q: `Entre ${ecr(-a - 1000)} et ${ecr(-a)} ?`, why: `${ecr(-a - 1000)} &lt; ${ecr(-a - 500)} &lt; ${ecr(-a)}.`, choices: choix(ecr(-a - 500), [ecr(-a + 500), ecr(a + 500), ecr(-a - 1500)]) }; },
    () => { const d = rand(2, 15) * 1000, n = Math.random() < .7; return { q: `Signe ${n ? '−' : '+'}${petit(`distance à zéro : ${ecr(d)}`)}`, why: `C’est ${ecr(n ? -d : d)}.`, choices: choix(ecr(n ? -d : d), [ecr(n ? d : -d), '0', ecr(n ? -d - 1000 : d + 1000)]) }; },
    () => { let x = nz(-5, 5), y; do { y = nz(-5, 5); } while (Math.abs(x) === Math.abs(y)); const f = (u, v) => `<span class="bq-cpl">(${co(u)};${co(v)})</span>`; return { q: `<small>Depuis O : ${Math.abs(x)} vers la ${x < 0 ? 'gauche' : 'droite'},<br>${Math.abs(y)} vers le ${y < 0 ? 'bas' : 'haut'}</small>`, why: `Gauche et bas : négatif. Droite et haut : positif. On arrive en ${cpl(x, y)}.`, choices: choix(f(x, y), [f(y, x), f(-x, y), f(x, -y)]) }; },
    () => { const a = rand(3, 9), L = [-a, -(a + rand(2, 9)), a + 9, 0].map(x => x * 1000), v = Math.min(...L); return { q: 'La température la plus froide ?', why: `${ecr(v)} °C : c’est le nombre le plus petit.`, choices: choix(`${ecr(v)} °C`, L.map(x => `${ecr(x)} °C`)) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les bulles du phoque', intro: 'Sous la glace, le phoque souffle des bulles ! Une question s’affiche en haut : vise la bulle qui porte la bonne réponse.',
    feu: '🫧 Sous la glace !', perdu: 'Le phoque a bu la tasse !', fini: 'Le phoque remonte respirer !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch13'] = C;
})(window.MJ);
