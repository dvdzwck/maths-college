/* Contenu du chapitre 4 de 5e « Traiter des données statistiques » (univers « Le Safari photo des données »).
   Ce fichier contient :
   - MJ.Safari : diagramme en barres, diagramme circulaire et graphique cartésien en SVG, tableaux, animaux,
     lecture des réponses tapées (0,4 = 2/5 = 40 % = « 2 sur 5 » ; 90 = 90° ; unités facultatives) ;
   - le jeu de tri (choisir sa représentation), les dominos (une même fréquence) et les questions du jeu de bulles.
   Les calculs (moyenne, écriture des nombres) viennent de MJ.Stat (3e, chapitre 7).
   Source : la leçon de David « [cours]Traiter des donnees statistiques.tex » (Drive, Mes cours de collège, 5e, chapitre 4) :
   I. Organiser des données, II. Représenter des données, III. Calculer une moyenne. */
(function (MJ) {
  const { rand, pick, shuffle, frac, reduce } = MJ.U;
  const { fr, pc, somme, moyenne } = MJ.Stat;
  const O = '#3a2416', COUL = ['#ffc93c', '#4fb3c8', '#d9603b', '#8ccf5c', '#b48ad6'];

  /* ================= Les animaux de la savane ================= */
  const ANIM = {
    zebre: ['zèbre', 'zèbres'], girafe: ['girafe', 'girafes'], elephant: ['éléphant', 'éléphants'], lion: ['lion', 'lions'], hippo: ['hippopotame', 'hippopotames'],
    rhino: ['rhinocéros', 'rhinocéros'], autruche: ['autruche', 'autruches'], phacochere: ['phacochère', 'phacochères'], gazelle: ['gazelle', 'gazelles'], flamant: ['flamant rose', 'flamants roses']
  };
  const pl = a => ANIM[a][1];
  const nbA = (n, a) => `${n} ${ANIM[a][n > 1 ? 1 : 0]}`;
  const animaux = n => shuffle(Object.keys(ANIM)).slice(0, n);
  const mini = (a, c = 'sf-mini') => `<img class="${c}" src="img/savane/${a}.png" alt="${ANIM[a][0]}">`;

  /* ================= Lecture des réponses tapées ================= */
  /* « 12 zèbres » → « 12 » ; « 2 sur 5 » → « 2/5 » ; « 90° » → « 90 » (le signe % est gardé) */
  const nu = s => String(s || '').trim().replace(/(\d)\s*sur\s*(\d)/i, '$1/$2').replace(/^(.*\d)\s*[a-zà-ÿœ°²' ]+\.?$/i, '$1');
  const autour = t => ({ rep: t.rep, check: s => t.check(nu(s)) });
  const nb = (x, msgs = {}, o = {}) => autour(MJ.Stat.num(x, msgs, o));
  /* Un pourcentage : « 40 » ou « 40 % » ; 0,4 est la bonne fréquence, mais pas l'écriture demandée */
  const pct = (x, msgs = {}) => nb(x, Object.assign({ [x / 100]: 'C’est la bonne fréquence, mais on la demande en pourcentage.' }, msgs), { pct: true });
  const freq = (k, n, o = {}) => autour(MJ.Stat.freq(k, n, o));
  const angle = (x, msgs = {}) => { const t = nb(x, msgs); return { rep: `${fr(x)}°`, check: t.check }; };

  /* ================= Tableaux ================= */
  /* tab([['Animal', 'zèbre'…], ['Effectif', 5, …]]) : la première case de chaque ligne est un titre ; la première ligne est l'en-tête */
  const tab = (lignes, o = {}) => `<div class="sf-tab-wrap"><table class="sf-tab${o.classe ? ' ' + o.classe : ''}">${lignes.map((l, i) => `<tr>${l.map((c, j) => (i && j ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table></div>`;

  /* ================= Diagramme en barres =================
     barres({ labels, vals, pas, max, axe (nom de l'axe vertical), titre, girafes: true (cous de girafes), regle: [i…] (barres à régler), larg })
     La géométrie est renvoyée par geoB, pour lire un clic. */
  const geoB = o => { const n = o.labels.length, cw = o.larg || 84, x0 = 52, y0 = 250, H = 186; return { n, cw, x0, y0, H, W: x0 + n * cw + 16, X: i => x0 + cw * (i + .5), Y: v => y0 - v / o.max * H }; };
  function barres(o) {
    const g = geoB(o), haut = o.girafes ? 0 : 26;
    let s = `<svg class="sf-fig sf-barres${o.girafes ? ' sf-regler' : ''}" viewBox="0 ${haut} ${g.W} ${292 - haut}" role="img" aria-label="Diagramme en barres">`;
    if (o.regle) o.regle.forEach(i => { s += `<rect x="${g.X(i) - g.cw / 2 + 3}" y="${g.Y(o.max)}" width="${g.cw - 6}" height="${g.H}" rx="8" fill="#ffe9a8" opacity=".75"/>`; });
    for (let v = 0; v <= o.max + 1e-9; v += o.pas) s += `${v ? `<path class="sf-lig" d="M${g.x0} ${g.Y(v)}H${g.W - 10}"/>` : ''}<text class="sf-num" x="${g.x0 - 8}" y="${g.Y(v) + 6}" text-anchor="end">${fr(v)}</text>`;
    o.labels.forEach((l, i) => {
      if (o.girafes) s += MJ.ART.savane.cou(g.X(i), g.y0, g.y0 - g.Y(o.vals[i]), 32, 50);
      else s += `<rect x="${g.X(i) - g.cw * .29}" y="${g.Y(o.vals[i])}" width="${g.cw * .58}" height="${g.y0 - g.Y(o.vals[i])}" fill="${COUL[i % COUL.length]}" stroke="${O}" stroke-width="2.5"/>`;
      s += `<text class="sf-lab" x="${g.X(i)}" y="${g.y0 + 20}" text-anchor="middle">${l}</text>`;
    });
    s += `<path class="sf-axe" d="M${g.x0} ${g.Y(o.max) - 14}V${g.y0}H${g.W - 6}"/>`;
    if (o.axe) s += `<text class="sf-axe-nom" x="${g.x0 + 8}" y="${g.Y(o.max) - (o.girafes ? 46 : 8)}">${o.axe}</text>`;
    if (o.titre) s += `<text class="sf-axe-nom" x="${(g.x0 + g.W) / 2}" y="${g.y0 + 39}" text-anchor="middle">${o.titre}</text>`;
    return s + '</svg>';
  }

  /* ================= Diagramme circulaire =================
     camembert([{ nom, val }], { texte: p => étiquette, r }) : secteurs dans le sens inverse des aiguilles d'une montre, à partir de la droite */
  const pol = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const p2 = ([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;
  const arc = (cx, cy, r, a, b, attrs) => (b - a >= 360 ? `<circle cx="${cx}" cy="${cy}" r="${r}" ${attrs}/>` : `<path d="M${cx} ${cy}L${p2(pol(cx, cy, r, a))}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${p2(pol(cx, cy, r, b))}Z" ${attrs}/>`);
  function camembert(parts, o = {}) {
    const N = somme(parts.map(p => p.val)), r = 92, cx = 170, cy = 112, texte = o.texte || (p => p.nom);
    let a = 0, s = '', t = '';
    parts.forEach((p, i) => {
      const b = a + 360 * p.val / N, m = (a + b) / 2, grand = b - a >= 58, [x, y] = pol(cx, cy, grand ? r * .6 : r + 12, m);
      s += arc(cx, cy, r, a, b, `fill="${COUL[i % COUL.length]}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"`);
      t += `<text class="sf-lab" x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="${grand ? 'middle' : Math.cos(m * Math.PI / 180) > .25 ? 'start' : Math.cos(m * Math.PI / 180) < -.25 ? 'end' : 'middle'}">${texte(p)}</text>`;
      a = b;
    });
    return `<svg class="sf-fig sf-cam" viewBox="0 0 340 226" role="img" aria-label="Diagramme circulaire">${s}${t}</svg>`;
  }
  /* Petit disque des dominos : un secteur et son angle */
  const part = p => `<span class="sf-dom-part"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="#fff3d6" stroke="${O}" stroke-width="2.5"/>${arc(30, 30, 26, 0, p * 3.6, `fill="#4fb3c8" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"`)}</svg><small>${fr(p * 3.6)}°</small></span>`;

  /* ================= Graphique cartésien =================
     courbe({ xs, ys, pas, max, ux: ' h', axe: '°C', titre }) ; geoC donne la position des points. */
  const geoC = o => { const x0 = 46, y0 = 236, W = 520, H = 190, L = W - x0 - 30; return { x0, y0, W, H, X: i => x0 + L * i / (o.xs.length - 1), Y: v => y0 - v / o.max * H }; };
  function courbe(o) {
    const g = geoC(o);
    let s = `<svg class="sf-fig sf-courbe" viewBox="0 8 ${g.W} 272" role="img" aria-label="Graphique cartésien">`;
    for (let v = 0; v <= o.max; v += o.pas) s += `<path class="sf-lig" d="M${g.x0} ${g.Y(v)}H${g.W - 22}"/><text class="sf-num" x="${g.x0 - 8}" y="${g.Y(v) + 6}" text-anchor="end">${v}</text>`;
    o.xs.forEach((x, i) => { s += `<path class="sf-lig" d="M${g.X(i)} ${g.y0}V${g.Y(o.max)}"/><text class="sf-num" x="${g.X(i)}" y="${g.y0 + 20}" text-anchor="middle">${x}${o.ux || ''}</text>`; });
    s += `<path class="sf-axe" d="M${g.x0} ${g.Y(o.max) - 14}V${g.y0}H${g.W - 8}"/><path class="sf-trace" d="M${o.ys.map((y, i) => `${g.X(i).toFixed(1)} ${g.Y(y).toFixed(1)}`).join('L')}"/>`;
    o.ys.forEach((y, i) => { s += `<circle class="sf-pt" data-i="${i}" cx="${g.X(i).toFixed(1)}" cy="${g.Y(y).toFixed(1)}" r="6"/>`; });
    if (o.axe) s += `<text class="sf-axe-nom" x="${g.x0 + 8}" y="${g.Y(o.max) - 10}">${o.axe}</text>`;
    if (o.titre) s += `<text class="sf-axe-nom" x="${(g.x0 + g.W) / 2}" y="${g.y0 + 39}" text-anchor="middle">${o.titre}</text>`;
    return s + '</svg>';
  }
  /* Une journée dans la savane : température toutes les 2 h, qui monte puis redescend, sans deux valeurs égales */
  function journee() {
    const xs = [6, 8, 10, 12, 14, 16, 18, 20], m = rand(3, 5);   // m = position du maximum
    const pairs = shuffle([12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32]).slice(0, 7).sort((a, b) => a - b);
    const max = pairs.pop() + 2, ys = [];
    const gauche = shuffle(pairs), g = gauche.slice(0, m).sort((a, b) => a - b), d = gauche.slice(m).sort((a, b) => b - a);
    ys.push(...g, max, ...d);
    /* la valeur la plus basse : le matin ou le soir */
    if (Math.random() < .5) ys.push(Math.min(...ys) - 2); else ys.unshift(Math.min(...ys) - 2);
    return { xs, ys, pas: 4, max: 36, ux: ' h', axe: 'température (°C)', titre: 'heure de la journée' };
  }

  /* Des effectifs de somme N, tous multiples de u : parts(20, 3, 2) → [6, 10, 4] */
  function parts(N, n, u = 1) {
    const T = N / u, out = [];
    let reste = T;
    for (let i = n - 1; i > 0; i--) { const k = rand(1, Math.max(1, Math.min(reste - i, Math.ceil(reste * 2 / (i + 1)) - 1))); out.push(k); reste -= k; }
    out.push(reste);
    return shuffle(out).map(x => x * u);
  }
  const distinctes = (N, n, u) => { let p, t = 0; do { p = parts(N, n, u); } while (new Set(p).size < n && ++t < 200); return p; };
  /* n entiers entre a et b, dont la moyenne vaut m */
  function serieDe(n, m, a, b) {
    for (;;) { const s = Array.from({ length: n - 1 }, () => rand(a, b)), d = n * m - somme(s); if (Number.isInteger(d) && d >= a && d <= b && new Set([...s, d]).size > 1) return shuffle([...s, d]); }
  }
  const calcul = s => `(${s.map(fr).join(' + ')}) ÷ ${s.length} = ${fr(somme(s))} ÷ ${s.length} = ${fr(moyenne(s))}`;

  MJ.Safari = { O, COUL, ANIM, pl, nbA, animaux, mini, nu, nb, pct, freq, angle, tab, geoB, barres, pol, arc, camembert, part, geoC, courbe, journee, parts, distinctes, serieDe, calcul };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="sf-bul">${t}</span>`;

  /* ---------- Glisser-déposer : choisir la bonne représentation ---------- */
  C.triCategories = [
    { id: 'barres', label: 'en barres', hint: 'comparer des effectifs' },
    { id: 'circ', label: 'circulaire', hint: 'montrer la part d’un tout' },
    { id: 'cart', label: 'cartésien', hint: 'montrer une évolution' }
  ];
  const SITU = {
    barres: ['Comparer le nombre de photos de 5 photographes', 'Comparer le nombre de lions dans 4 réserves', 'Comparer la vitesse de 6 animaux', 'Comparer le nombre de visiteurs de 5 parcs', 'Comparer la masse de 4 éléphants', 'Comparer les médailles de 5 pays', 'Comparer le nombre de livres empruntés par 4 classes'],
    circ: ['La part de chaque espèce dans le troupeau', 'La répartition du budget du voyage', 'La part de sable, d’herbe et d’eau dans le parc', 'La répartition des votes entre 3 candidats', 'La part de chaque activité dans une journée de 24 h', 'La part des photos floues parmi toutes les photos', 'La répartition des repas : herbe, fruits, feuilles'],
    cart: ['La température au fil de la journée', 'La masse d’un éléphanteau, mois après mois', 'La taille d’une girafe de 0 à 5 ans', 'Le niveau du lac de janvier à décembre', 'La population de lions de 1980 à 2020', 'La vitesse du guépard pendant sa course', 'La hauteur d’un acacia, année après année']
  };
  const POURQUOI = { barres: 'On veut comparer des valeurs : diagramme en barres.', circ: 'On veut montrer les parts d’un tout : diagramme circulaire.', cart: 'On suit une évolution dans le temps : graphique cartésien.' };
  C.triItems = (count = 12) => shuffle(Object.keys(SITU).flatMap(c => shuffle(SITU[c]).slice(0, 4).map(t => ({ cat: c, html: `<span class="sf-carte">${t}</span>`, why: POURQUOI[c] })))).slice(0, count);
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Albums rangés !', parfait: 'Aucune erreur : quel œil de photographe !', reste: 'Légendes', unite: 'légende',
    consigne: 'Quelle représentation choisir ? Glisse chaque légende dans le bon album : barres, circulaire ou cartésien.',
    choisir: 'Choisis maintenant un album.', rate: 'Pas cet album !', nomCible: 'Album'
  };

  /* ---------- Dominos : une même fréquence, plusieurs écritures ---------- */
  const TOTAUX = [10, 20, 20, 50], ANGLES = [10, 20, 25, 30, 40, 50, 75];   // des calculs qui se font de tête
  function ecrituresDom(p) {
    const N = shuffle(TOTAUX).find(n => (p * n) % 100 === 0), [a, d] = reduce(p, 100), t = x => ({ html: `<span class="sf-dom">${x}</span>` });
    return shuffle([t(pc(p)), t(fr(p / 100)), t(frac(a, d)), { html: `<span class="sf-dom sf-dom-txt">${p * N / 100} ${p * N > 100 ? 'animaux' : 'animal'} sur ${N}</span>` }, ...(ANGLES.includes(p) ? [{ html: part(p), pic: true }] : [])]);
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const P = shuffle([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90]);
    const chaine = P.slice(0, nb + 2), autres = P.slice(nb + 2, nb + 2 + intrus), W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(p => { const c = pick(chaine.slice(2)); return { g: ecrituresDom(p)[0], d: ecrituresDom(c)[0], vg: p, vd: c, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est la même fréquence : pourcentage, décimal, fraction, « 5 animaux sur 20 » ou secteur de disque.',
    faux: 'Ces deux moitiés ne sont pas la même fréquence. Pense que 100 % correspond à 360°, et que 25 % correspond à 90°.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const deg = x => `${fr(x)}°`;
  const QB = [
    () => { // fréquence en %
      const [N, u] = pick([[10, 10], [20, 5], [25, 4], [50, 2]]), k = rand(1, N - 1), p = k * u, a = pick(animaux(1));
      return { q: `${nbA(k, a)} sur ${N} animaux${petit('fréquence en % ?')}`, why: `${k}/${N} = ${p}/100 = ${pc(p)}.`, choices: choix(pc(p), [pc(k), pc(100 - p), pc(Math.min(99, p + u)), pc(N)]) };
    },
    () => { // décimal → %
      const p = pick([5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 7, 3]);
      return { q: `${fr(p / 100)} en pourcentage ?`, why: `${fr(p / 100)} = ${frac(p, 100)} = ${pc(p)}.`, choices: choix(pc(p), [pc(p / 100), pc(p / 10), p < 50 ? pc(p * 10 > 100 ? p + 5 : p * 10) : pc(100 - p + 1), pc(p + 1)]) };
    },
    () => { // fraction → décimal
      const [a, d] = pick([[3, 4], [1, 4], [1, 2], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [9, 10]]);
      return { q: `${frac(a, d)} en décimal ?`, why: `${a} ÷ ${d} = ${fr(a / d)}.`, choices: choix(fr(a / d), [`${a},${d}`, `0,${a}${d}`, fr((a + 1) / 10 === a / d ? .85 : (a + 1) / 10), fr(1 - a / d === a / d ? .2 : 1 - a / d)]) };
    },
    () => { // effectif à partir de la fréquence
      const [p, N] = pick([[10, 300], [40, 50], [50, 84], [25, 40], [20, 60], [10, 70], [50, 36], [25, 80], [1, 600], [75, 40], [30, 20]]), k = p * N / 100;
      return { q: `${pc(p)} de ${N} animaux ?`, why: `${fr(p / 100)} × ${N} = ${k}.`, choices: choix(String(k), [String(p), String(k * 2), String(N - p > 0 ? N - p : k + 10), String(k + 5)]) };
    },
    () => { // % → angle
      const p = pick([50, 25, 75, 10, 20]);
      return { q: `${pc(p)} du total${petit('angle du secteur ?')}`, why: `${fr(p / 100)} × 360 = ${deg(p * 3.6)}.`, choices: choix(deg(p * 3.6), [deg(p), deg(360 - p * 3.6), deg(p * 2), deg(p * 3.6 + 30)]) };
    },
    () => { // angle pour un animal
      const [N, a] = pick([[36, 10], [12, 30], [18, 20], [30, 12], [20, 18], [10, 36], [6, 60], [4, 90]]);
      return { q: `Diagramme circulaire de ${N} animaux${petit('angle pour 1 animal ?')}`, why: `360 ÷ ${N} = ${a}°.`, choices: choix(deg(a), [deg(N), deg(a * 2), deg(360 - N), deg(a + 5)]) };
    },
    () => { // moyenne
      const n = pick([2, 3, 3, 4]), m = rand(5, 12), s = serieDe(n, m, 2, 18);
      return { q: `Moyenne de ${s.join(' ; ')} ?`, why: `${calcul(s)}.`, choices: choix(String(m), [String(somme(s)), String(m + 1), String(m - 1), String(m + 2)]) };
    },
    () => { // somme à partir de la moyenne
      const n = pick([3, 4, 5, 10]), m = rand(6, 15);
      return { q: `Moyenne ${m} sur ${n} notes${petit('somme des notes ?')}`, why: `Somme = moyenne × effectif = ${m} × ${n} = ${m * n}.`, choices: choix(String(m * n), [String(m + n), String(m), String(m * n + 10), String(m * (n - 1))]) };
    },
    () => pick([
      { q: 'Montrer l’évolution d’une température', why: 'Une évolution se montre avec un graphique cartésien.', choices: choix('cartésien', ['circulaire', 'barres']) },
      { q: 'Montrer les parts d’un budget', why: 'Les parts d’un tout se montrent avec un diagramme circulaire.', choices: choix('circulaire', ['cartésien', 'barres']) },
      { q: 'Comparer des effectifs', why: 'Pour comparer des effectifs : diagramme en barres.', choices: choix('barres', ['cartésien', 'circulaire']) },
      { q: 'Somme de toutes les fréquences ?', why: 'La somme des fréquences vaut toujours 1 (100 %).', choices: choix('1', ['0', '10', '360']) },
      { q: 'Le disque entier mesure…', why: 'Un tour complet : 360°.', choices: choix('360°', ['100°', '180°', '90°']) },
      { q: `Nombre de fois où une valeur apparaît`, why: 'C’est la définition de l’effectif.', choices: choix('effectif', ['fréquence', 'moyenne', 'caractère']) },
      { q: `Effectif ÷ effectif total`, why: 'C’est la définition de la fréquence.', choices: choix('fréquence', ['moyenne', 'effectif', 'population']) },
      { q: `Somme des valeurs ÷ nombre de valeurs`, why: 'C’est la définition de la moyenne.', choices: choix('moyenne', ['fréquence', 'effectif', 'angle']) }
    ])
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les bulles de l’hippopotame', intro: 'L’hippopotame fait des bulles dans le lac ! Une question s’affiche en haut : photographie la bulle qui porte la bonne réponse.',
    feu: '📸 Souriez !', perdu: 'La pellicule est finie !', fini: 'L’hippopotame va dormir !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch04'] = C;
})(window.MJ);
