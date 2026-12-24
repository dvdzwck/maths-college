/* Contenu du chapitre 4 de 3e « Algorithmique : Scratch, déplacements et boucles » (univers « L’Atelier des robots »).
   Ce fichier contient :
   - MJ.Scr : les blocs façon Scratch écrits en HTML (mouvement, stylo, contrôle, variables), l’exécution d’un script
     (position, orientation, tracé, variables), la scène en SVG (repère, quadrillage, tracé, robot-lutin),
     la lecture des réponses tapées (coordonnées (50 ; −30), 50;-30, 50 -30 ; orientations 90, −90 = 270) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Scratch deplacements et boucles.tex » et la fiche d’exercices du même dossier
   (Drive, Mes cours de collège, 3e, chapitre 4) : I. Se repérer sur la scène, II. Les instructions de base,
   III. Répéter des instructions : la boucle, IV. Utiliser une variable. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;

  /* ================= Orientation et nombres ================= */
  /* Orientation Scratch : entre −179 et 180 (0 vers le haut, 90 vers la droite, 180 vers le bas, −90 vers la gauche) */
  const norm = d => { let r = ((d % 360) + 360) % 360; if (r > 180) r -= 360; return Math.round(r * 1e6) / 1e6; };
  const arr = x => Math.round(x * 1e6) / 1e6;
  /* Écriture française : −30 avec le vrai signe moins, 2,5 avec une virgule */
  const fr = x => (x < 0 ? '−' : '') + MJ.U.dec(Math.abs(arr(x)));
  const xi = '<i class="ro-var">x</i>', yi = '<i class="ro-var">y</i>';
  const pt = (x, y) => `(${fr(x)}&nbsp;;&nbsp;${fr(y)})`;
  const pttxt = (x, y) => `(${fr(x)} ; ${fr(y)})`;
  const DIR = { 0: 'vers le haut', 90: 'vers la droite', 180: 'vers le bas', '-90': 'vers la gauche' };
  const FLECHE = { 0: '↑', 90: '→', 180: '↓', '-90': '←' };
  const dirMot = d => DIR[norm(d)] || `orienté à ${fr(norm(d))}`;

  /* ================= Blocs façon Scratch (HTML) =================
     Un script est une liste de blocs :
     { op: 'drapeau' } · { op: 'touche', t: 'espace' } · { op: 'recu', m: 'message' } (événements) · { op: 'aller', x, y } · { op: 'orienter', d } · { op: 'avancer', n } · { op: 'droite', a } · { op: 'gauche', a }
     { op: 'ajx', n } · { op: 'ajy', n } · { op: 'stylo' } · { op: 'lever' } · { op: 'effacer' }
     { op: 'repeter', n, corps: [...] } · { op: 'mettre', v, n } · { op: 'ajouter', v, n } · { op: 'dire', n, s? } · { op: 'demander', q }
     { op: 'si', c, corps } · { op: 'sinon', c, corps, autre } (si… alors… sinon) · { op: 'jusqua', c, corps } (répéter jusqu’à)
     { op: 'definir', nom, par?, corps } (bloc personnalisé, avec ou sans paramètre) · { op: 'bloc', nom, n? } (appel de ce bloc)
     Une valeur est un nombre, { par: 'côté' } (paramètre d’un bloc personnalisé), { racine: a }, { v: 'côté' } (variable), { rep: true } (réponse), { div: [a, b] } (a / b),
     { plus: [a, b] }, { moins: [a, b] }, { fois: [a, b] }, { mod: [a, b] } (modulo), { hasard: [a, b] }, { regrouper: [a, b] },
     ou du HTML déjà prêt (chaîne qui commence par « < », par exemple un champ à compléter).
     Une condition (c) est { cmp: [a, '<' | '=' | '>', b] }, { et: [c, d] }, { ou: [c, d] }, { non: c }, { vide: true },
     un capteur { touche: 'espace' }, { couleur: '#e03131', nom: 'rouge' }, { lutin: 'Lutin 2' }, ou du HTML déjà prêt. */
  const DRAPEAU = '<svg class="sb-flag" viewBox="0 0 20 20" aria-label="drapeau vert"><path d="M4 2 v17" stroke="#3d7a1a" stroke-width="2.4" stroke-linecap="round"/><path d="M5 3 q4 -2 7 0 t7 0 v8 q-4 2 -7 0 t-7 0 z" fill="#4cbf56" stroke="#3d7a1a" stroke-width="1.4"/></svg>';
  const OPS = { plus: '+', moins: '−', fois: '*', mod: 'modulo' };
  const ovale = val => {
    if (typeof val === 'string' && val.startsWith('<')) return `<span class="sb-o sb-trou">${val}</span>`;
    if (val && typeof val === 'object') {
      if (val.v) return `<span class="sb-o sb-ov">${val.v.length === 1 ? `<i class="ro-var">${val.v}</i>` : val.v}</span>`;
      if (val.rep) return `<span class="sb-o sb-oc">réponse</span>`;
      if (val.par) return `<span class="sb-o sb-opar">${val.par}</span>`;
      if (val.racine) return `<span class="sb-o sb-oop">racine de ${ovale(val.racine)}</span>`;
      if (val.div) return `<span class="sb-o sb-oop">${ovale(val.div[0])} / ${ovale(val.div[1])}</span>`;
      const op = Object.keys(OPS).find(k => val[k]);
      if (op) return `<span class="sb-o sb-oop">${ovale(val[op][0])} ${OPS[op]} ${ovale(val[op][1])}</span>`;
      if (val.hasard) return `<span class="sb-o sb-oop">nombre aléatoire entre ${ovale(val.hasard[0])} et ${ovale(val.hasard[1])}</span>`;
      if (val.regrouper) return `<span class="sb-o sb-oop">regrouper ${ovale(val.regrouper[0])} et ${ovale(val.regrouper[1])}</span>`;
    }
    return `<span class="sb-o">${typeof val === 'number' ? fr(val) : val}</span>`;
  };
  const menu = v => `<span class="sb-menu">${v} ▾</span>`;
  /* Condition : bloc hexagonal, comme dans Scratch */
  const hexa = (html, cl = 'sb-hop') => `<span class="sb-h ${cl}">${html}</span>`;
  function condition(c) {
    if (typeof c === 'string') return hexa(c, 'sb-hop sb-htrou');
    if (c.cmp) return hexa(`${ovale(c.cmp[0])} ${{ '<': '&lt;', '>': '&gt;' }[c.cmp[1]] || c.cmp[1]} ${ovale(c.cmp[2])}`);
    if (c.et) return hexa(`${condition(c.et[0])} et ${condition(c.et[1])}`);
    if (c.ou) return hexa(`${condition(c.ou[0])} ou ${condition(c.ou[1])}`);
    if (c.non) return hexa(`non ${condition(c.non)}`);
    if (c.touche) return hexa(`touche <span class="sb-menu sb-mcap">${c.touche} ▾</span> pressée ?`, 'sb-hcap');
    if (c.lutin) return hexa(`<span class="sb-menu sb-mcap">${c.lutin} ▾</span> touché ?`, 'sb-hcap');
    if (c.couleur) return hexa(`couleur <span class="sb-coul" style="background:${c.couleur}" role="img" aria-label="${c.nom || ''}"></span> touchée ?`, 'sb-hcap');
    return hexa('&nbsp;', 'sb-hvide');
  }
  const vide = '<div class="sb-rien"></div>';
  function bloc(b) {
    const B = (cl, html) => `<div class="sb sb-${cl}">${html}</div>`;
    switch (b.op) {
      case 'drapeau': return `<div class="sb sb-evt sb-hat">quand ${DRAPEAU} est cliqué</div>`;
      case 'touche': return `<div class="sb sb-evt sb-hat">quand la touche <span class="sb-menu sb-mevt">${b.t} ▾</span> est pressée</div>`;
      case 'recu': return `<div class="sb sb-evt sb-hat">quand je reçois <span class="sb-menu sb-mevt">${b.m} ▾</span></div>`;
      case 'aller': return B('mvt', `aller à ${xi}: ${ovale(b.x)} ${yi}: ${ovale(b.y)}`);
      case 'orienter': return B('mvt', `s’orienter à ${ovale(b.d)}`);
      case 'avancer': return B('mvt', `avancer de ${ovale(b.n)} pas`);
      case 'droite': return B('mvt', `tourner <b class="sb-rot">↻</b> de ${ovale(b.a)} degrés`);
      case 'gauche': return B('mvt', `tourner <b class="sb-rot">↺</b> de ${ovale(b.a)} degrés`);
      case 'ajx': return B('mvt', `ajouter ${ovale(b.n)} à ${xi}`);
      case 'ajy': return B('mvt', `ajouter ${ovale(b.n)} à ${yi}`);
      case 'stylo': return B('pen', '✏️ stylo en position d’écriture');
      case 'lever': return B('pen', '✏️ relever le stylo');
      case 'effacer': return B('pen', '✏️ effacer tout');
      case 'mettre': return B('var', `mettre ${menu(b.v)} à ${ovale(b.n)}`);
      case 'ajouter': return B('var', `ajouter ${ovale(b.n)} à ${menu(b.v)}`);
      case 'dire': return B('look', `dire ${ovale(b.n)}${b.s ? ` pendant ${ovale(b.s)} seconde${b.s > 1 ? 's' : ''}` : ''}`);
      case 'demander': return B('sense', `demander ${ovale(b.q)} et attendre`);
      case 'definir': return `<div class="sb sb-moi sb-hat">définir <span class="sb-proto">${b.nom}${b.par ? ` ${ovale({ par: b.par })}` : ''}</span></div>${b.corps.map(bloc).join('')}`;
      case 'bloc': return B('moi', `${b.nom}${b.n === undefined ? '' : ` ${ovale(b.n)}`}`);
      case 'repeter': return `<div class="sb-c"><div class="sb sb-ctl sb-tete">répéter ${ovale(b.n)} fois</div><div class="sb-corps">${b.corps.map(bloc).join('')}</div><div class="sb-pied"></div></div>`;
      case 'si': return `<div class="sb-c"><div class="sb sb-ctl sb-tete">si ${condition(b.c)} alors</div><div class="sb-corps">${b.corps.map(bloc).join('') || vide}</div><div class="sb-pied"></div></div>`;
      case 'sinon': return `<div class="sb-c"><div class="sb sb-ctl sb-tete">si ${condition(b.c)} alors</div><div class="sb-corps">${b.corps.map(bloc).join('') || vide}</div><div class="sb sb-ctl sb-sinon">sinon</div><div class="sb-corps">${b.autre.map(bloc).join('') || vide}</div><div class="sb-pied"></div></div>`;
      case 'jusqua': return `<div class="sb-c"><div class="sb sb-ctl sb-tete">répéter jusqu’à ${condition(b.c)}</div><div class="sb-corps">${b.corps.map(bloc).join('') || vide}</div><div class="sb-pied"></div></div>`;
      default: return '';
    }
  }
  /* Script complet (o.petit : version réduite pour les étiquettes et les cartes) */
  const script = (blocs, o = {}) => `<div class="sb-script${o.petit ? ' sb-petit' : ''}${o.classe ? ' ' + o.classe : ''}">${blocs.map(bloc).join('')}</div>`;

  /* ================= Exécution d'un script =================
     executer(blocs, { x, y, d, stylo, vars, reponse, capteur, hasard }) -> { x, y, d, stylo, vars, traits, etats, longueur, dits, tests }
     capteur(c, E) -> vrai ou faux : la réponse d’un bloc capteur (touche, couleur, lutin).
     hasard(a, b) -> le nombre tiré par « nombre aléatoire entre a et b » (par défaut, un vrai tirage).
     Les blocs personnalisés sont définis par { op: 'definir' }, n’importe où dans la liste.
     tests : les conditions évaluées, dans l’ordre ({ b, vrai, vars }).
     etats : la suite des états (x, y, d, stylo, trait) après chaque instruction élémentaire, pour l’animation. */
  function executer(blocs, init = {}) {
    const E = { x: init.x ?? 0, y: init.y ?? 0, d: norm(init.d ?? 90), stylo: init.stylo ?? true, vars: { ...(init.vars || {}) }, traits: [], longueur: 0, dits: [], tests: [] };
    E.etats = [{ x: E.x, y: E.y, d: E.d, stylo: E.stylo }];
    let garde = 0;
    const defs = Object.fromEntries(blocs.filter(b => b.op === 'definir').map(b => [b.nom, b])), pars = [];
    const val = v => {
      if (typeof v === 'number') return v;
      if (v && v.par) return (pars[pars.length - 1] || {})[v.par] ?? 0;
      if (v && v.racine) return arr(Math.sqrt(val(v.racine)));
      if (v && v.hasard) { const a = val(v.hasard[0]), b = val(v.hasard[1]); return init.hasard ? init.hasard(a, b) : rand(a, b); }
      if (v && v.v) return E.vars[v.v] ?? 0;
      if (v && v.rep) return init.reponse ?? 0;
      if (v && v.div) return val(v.div[0]) / val(v.div[1]);
      if (v && v.plus) return arr(val(v.plus[0]) + val(v.plus[1]));
      if (v && v.moins) return arr(val(v.moins[0]) - val(v.moins[1]));
      if (v && v.fois) return arr(val(v.fois[0]) * val(v.fois[1]));
      if (v && v.mod) { const m = val(v.mod[1]); return arr(((val(v.mod[0]) % m) + m) % m); }
      return Number(String(v).replace(',', '.').replace('−', '-')) || 0;
    };
    const vraie = c => {
      if (c.cmp) { const a = val(c.cmp[0]), b = val(c.cmp[2]); return c.cmp[1] === '<' ? a < b : c.cmp[1] === '>' ? a > b : Math.abs(a - b) < 1e-9; }
      if (c.et) return vraie(c.et[0]) && vraie(c.et[1]);
      if (c.ou) return vraie(c.ou[0]) || vraie(c.ou[1]);
      if (c.non) return !vraie(c.non);
      return !!(init.capteur && init.capteur(c, E));
    };
    const tester = b => { const vrai = vraie(b.c); E.tests.push({ b, vrai, vars: { ...E.vars } }); return vrai; };
    const deplacer = (x, y) => {
      x = arr(x); y = arr(y);
      const trait = E.stylo && (x !== E.x || y !== E.y);
      if (trait) { E.traits.push([E.x, E.y, x, y]); E.longueur = arr(E.longueur + Math.hypot(x - E.x, y - E.y)); }
      E.x = x; E.y = y;
      E.etats.push({ x, y, d: E.d, stylo: E.stylo, trait });
    };
    /* delta : l'angle réellement tourné (↻ positif, ↺ négatif), pour animer le virage dans le bon sens */
    const tourner = (d, delta) => { const nd = norm(d); E.etats.push({ x: E.x, y: E.y, d: nd, stylo: E.stylo, rot: true, delta: delta ?? norm(nd - E.d) }); E.d = nd; };
    const run = liste => liste.forEach(b => {
      if (++garde > 5000) return;
      const r = E.d * Math.PI / 180;
      switch (b.op) {
        case 'aller': deplacer(val(b.x), val(b.y)); break;
        case 'orienter': tourner(val(b.d)); break;
        case 'avancer': { const n = val(b.n); deplacer(E.x + n * Math.sin(r), E.y + n * Math.cos(r)); break; }
        case 'droite': tourner(E.d + val(b.a), val(b.a)); break;
        case 'gauche': tourner(E.d - val(b.a), -val(b.a)); break;
        case 'ajx': deplacer(E.x + val(b.n), E.y); break;
        case 'ajy': deplacer(E.x, E.y + val(b.n)); break;
        case 'stylo': E.stylo = true; break;
        case 'lever': E.stylo = false; break;
        case 'effacer': E.traits = []; break;
        case 'mettre': E.vars[b.v] = val(b.n); break;
        case 'ajouter': E.vars[b.v] = arr((E.vars[b.v] ?? 0) + val(b.n)); break;
        case 'dire': E.dits.push(typeof b.n === 'string' ? b.n : val(b.n)); break;
        case 'si': if (tester(b)) run(b.corps); break;
        case 'sinon': run(tester(b) ? b.corps : b.autre); break;
        case 'jusqua': while (garde <= 5000 && !tester(b)) { garde++; run(b.corps); } break;
        case 'bloc': { const d = defs[b.nom]; if (d && pars.length < 20) { pars.push(d.par ? { [d.par]: val(b.n) } : {}); run(d.corps); pars.pop(); } break; }
        case 'repeter': { const n = Math.round(val(b.n)); for (let i = 0; i < n; i++) run(b.corps); break; }
      }
    });
    run(blocs);
    return E;
  }
  /* Une condition est-elle vraie pour ces variables ? evaluer(c, { x: 5 }) */
  const evaluer = (c, vars = {}, init = {}) => executer([{ op: 'si', c, corps: [] }], { ...init, vars }).tests[0].vrai;
  /* Le tracé se referme-t-il ? (le robot revient à son point de départ) */
  const referme = (E, x0 = 0, y0 = 0) => Math.abs(E.x - x0) < 1e-6 && Math.abs(E.y - y0) < 1e-6;

  /* ================= La scène en SVG =================
     scene({ de: [xmin, xmax, ymin, ymax], pas: 50, axes: true, nombres: true, traits, lutin: { x, y, d }, cible: { x, y },
             depart: { x, y }, points: [{ x, y, nom }], classe, label, quadrillage: true, marge })
     dessinLutin(k) : un autre dessin que le robot, tourné vers le haut.
     Le repère est celui de Scratch : les ordonnées montent ; on dessine en (x ; −y). */
  const ROBOT = (k = 1) => `<g class="ro-lutin-svg" transform="scale(${k})">
      <path d="M0 -31 l10 12 h-20 z" fill="#ff8c1a" stroke="#1d2b53" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="-19" y="-9" width="7" height="20" rx="3" fill="#1d2b53"/><rect x="12" y="-9" width="7" height="20" rx="3" fill="#1d2b53"/>
      <rect x="-14" y="-17" width="28" height="30" rx="9" fill="#4c97ff" stroke="#1d2b53" stroke-width="3"/>
      <circle cx="-6" cy="-8" r="4.2" fill="#fff" stroke="#1d2b53" stroke-width="1.6"/><circle cx="6" cy="-8" r="4.2" fill="#fff" stroke="#1d2b53" stroke-width="1.6"/>
      <circle cx="-6" cy="-9.5" r="1.8" fill="#1d2b53"/><circle cx="6" cy="-9.5" r="1.8" fill="#1d2b53"/>
      <path d="M-5 4 q5 4 10 0" stroke="#1d2b53" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  function scene(o = {}) {
    const [x0, x1, y0, y1] = o.de || [-240, 240, -180, 180], W = x1 - x0, H = y1 - y0;
    const m = o.marge ?? W / 14, pas = o.pas || 50, fs = Math.max(W, H * 1.2) / 26, k = o.taille || Math.max(W, H * 1.3) / 300;
    let s = `<svg class="ro-scene ${o.classe || ''}" data-fs="${fs}" data-k="${k}" viewBox="${x0 - m} ${-y1 - m} ${W + 2 * m} ${H + 2 * m}" role="img" aria-label="${o.label || 'La scène de Scratch avec son repère'}">`;
    s += `<rect x="${x0}" y="${-y1}" width="${W}" height="${H}" fill="#fff" stroke="#1d2b53" stroke-width="${fs / 6}" rx="${fs / 4}"/>`;
    if (o.quadrillage !== false) {
      for (let x = Math.ceil(x0 / pas) * pas; x <= x1; x += pas) if (x > x0 && x < x1) s += `<line x1="${x}" y1="${-y1}" x2="${x}" y2="${-y0}" class="ro-grille"/>`;
      for (let y = Math.ceil(y0 / pas) * pas; y <= y1; y += pas) if (y > y0 && y < y1) s += `<line x1="${x0}" y1="${-y}" x2="${x1}" y2="${-y}" class="ro-grille"/>`;
    }
    if (o.axes !== false && x0 < 0 && x1 > 0 && y0 < 0 && y1 > 0) {
      s += `<line x1="${x0}" y1="0" x2="${x1}" y2="0" class="ro-axe" stroke-width="${fs / 8}"/><line x1="0" y1="${-y0}" x2="0" y2="${-y1}" class="ro-axe" stroke-width="${fs / 8}"/>`;
      if (o.nombres !== false) {
        /* o.grad : nombres aux bords de la scène ; o.gradX / o.gradY : liste des nombres à écrire sur chaque axe */
        const gx = o.gradX || (o.grad ? [x0, x1] : []), gy = o.gradY || (o.grad ? [y0, y1] : []);
        gx.forEach(x => { s += `<text x="${x}" y="${fs * 1.1}" class="ro-num" font-size="${fs}" text-anchor="${x === x0 ? 'start' : x === x1 ? 'end' : 'middle'}">${fr(x)}</text>`; });
        gy.forEach(y => { s += `<text x="${fs * .4}" y="${y === y1 ? -y + fs : y === y0 ? -y - fs * .3 : -y + fs * .35}" class="ro-num" font-size="${fs}">${fr(y)}</text>`; });
        if (gx.length || gy.length) s += `<text x="${-fs * .3}" y="${fs * 1.1}" class="ro-num" font-size="${fs}" text-anchor="end">0</text>`;
        s += `<text x="${x1 - fs * .3}" y="${-fs * .4}" class="ro-num ro-it" font-size="${fs * 1.1}" text-anchor="end">x</text><text x="${fs * .4}" y="${-y1 + fs * 1.1}" class="ro-num ro-it" font-size="${fs * 1.1}">y</text>`;
      }
    }
    (o.traits || []).forEach(([a, b, c, d]) => { s += `<line x1="${a}" y1="${-b}" x2="${c}" y2="${-d}" class="ro-trait ${o.classeTrait || ''}" stroke-width="${fs / 3.2}"/>`; });
    s += `<g class="ro-traits"></g>`;
    if (o.depart) s += `<circle cx="${o.depart.x}" cy="${-o.depart.y}" r="${fs * .35}" class="ro-depart"/>`;
    (o.points || []).forEach(p => {
      s += `<circle cx="${p.x}" cy="${-p.y}" r="${fs * .3}" fill="${p.couleur || '#d6336c'}" stroke="#1d2b53" stroke-width="${fs / 10}"/>`;
      if (p.nom) s += `<text x="${p.x + fs * .4}" y="${-p.y - fs * .4}" class="ro-num" font-size="${fs * 1.05}" fill="${p.couleur || '#d6336c'}">${p.nom}</text>`;
    });
    if (o.cible) s += `<g class="ro-cible" transform="translate(${o.cible.x} ${-o.cible.y}) scale(${k})"><circle r="16" fill="#ffd43b" stroke="#1d2b53" stroke-width="3"/><path d="M-3 -11 h6 v8 h6 l-9 14 v-9 h-6 z" fill="#1d2b53"/></g>`;
    if (o.lutin) s += `<g class="ro-lutin" transform="translate(${o.lutin.x} ${-o.lutin.y}) rotate(${o.lutin.d ?? 90})">${(o.dessinLutin || ROBOT)(k)}</g>`;
    return s + '</svg>';
  }
  /* Petite figure seule (le tracé d'un script, centré, sans repère) */
  function figure(blocs, o = {}) {
    const E = executer(blocs, { x: 0, y: 0, d: o.d ?? 90 });
    const xs = E.traits.flatMap(t => [t[0], t[2]]).concat(0), ys = E.traits.flatMap(t => [t[1], t[3]]).concat(0);
    const a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), mg = Math.max(b - a, d - c) * .12 + 4;
    let s = `<svg class="ro-fig ${o.classe || ''}" viewBox="${a - mg} ${-d - mg} ${b - a + 2 * mg} ${d - c + 2 * mg}" role="img" aria-label="${o.label || 'Figure tracée par le script'}">`;
    E.traits.forEach(([p, q, r, t]) => { s += `<line x1="${p}" y1="${-q}" x2="${r}" y2="${-t}" stroke="${o.couleur || '#4c97ff'}" stroke-width="${Math.max(b - a, d - c) / 22}" stroke-linecap="round"/>`; });
    if (o.depart !== false) s += `<circle cx="0" cy="0" r="${Math.max(b - a, d - c) / 22}" fill="#ff8c1a"/>`;
    return s + '</svg>';
  }

  /* ================= Lecture des réponses tapées ================= */
  const nombres = s => (String(s || '').replace(/[−–]/g, '-').match(/-?\d+(?:[.,]\d+)?/g) || []).map(t => Number(t.replace(',', '.')));
  /* Trou « coordonnées » : (50 ; −30), 50;-30, 50 -30, x = 50 y = −30 */
  const coord = (x, y) => ({
    rep: pttxt(x, y),
    check: s => {
      const n = nombres(s);
      if (n.length !== 2) return { ok: false, msg: 'Écris deux nombres : (abscisse ; ordonnée).' };
      if (Math.abs(n[0] - x) < 1e-6 && Math.abs(n[1] - y) < 1e-6) return { ok: true };
      if (Math.abs(n[0] - y) < 1e-6 && Math.abs(n[1] - x) < 1e-6) return { ok: false, msg: 'Attention à l’ordre : l’abscisse x d’abord, puis l’ordonnée y.' };
      return { ok: false, msg: '' };
    }
  });
  /* Trou nombre (entier ou décimal, unité « pas », « ° », « degrés », « fois », « côtés » ignorée) */
  const num = (x, msgs = {}) => ({
    rep: fr(x),
    check: s => {
      const t = String(s || '').trim().replace(/\s*(pas|°|degrés?|degres?|fois|côtés?|cotes?|€|euros?|semaines?)\.?\s*$/i, '');
      const v = MJ.U.lireNombre(t);
      if (!v) return { ok: false, msg: 'Écris un nombre.' };
      const val = v.n / v.d;
      if (Math.abs(val - x) < 1e-6) return { ok: true };
      const k = Object.keys(msgs).find(k => Math.abs(Number(k) - val) < 1e-6);
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Trou orientation : 90, 90°, −90 = 270 (même direction), ou « droite », « vers le haut »… */
  const MOTS_DIR = { 0: ['haut', 'vers le haut', 'en haut', 'nord'], 90: ['droite', 'vers la droite', 'a droite', 'est'], 180: ['bas', 'vers le bas', 'en bas', 'sud'], '-90': ['gauche', 'vers la gauche', 'a gauche', 'ouest'] };
  const orient = (d, o = {}) => ({
    rep: o.mots ? DIR[norm(d)] : fr(norm(d)),
    check: s => {
      const t = normTexte(s).replace(/^(il )?(regarde |va |est oriente )?/, '');
      const cle = String(norm(d));
      if (MOTS_DIR[cle] && MOTS_DIR[cle].some(m => normTexte(m) === t || normTexte(m).replace(/^vers (le|la) /, '') === t)) return { ok: true };
      const n = nombres(s);
      if (n.length === 1 && !o.mots && norm(n[0]) === norm(d)) return { ok: true };
      if (n.length === 1 && !o.mots && norm(-n[0]) === norm(d)) return { ok: false, msg: 'Tu as tourné dans le mauvais sens : ↻ ajoute les degrés, ↺ les enlève.' };
      return { ok: false, msg: o.mots ? 'Réponds par haut, bas, droite ou gauche.' : '' };
    }
  });
  const mot = (...a) => MJ.Dec.mot(...a);
  const vraiFaux = (...a) => MJ.Dec.vraiFaux(...a);

  /* ================= Polygones réguliers ================= */
  const NOMS = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone', 6: 'hexagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' };
  const nomPoly = n => NOMS[n] ? (n > 4 ? NOMS[n] + ' régulier' : NOMS[n]) : `polygone régulier à ${n} côtés`;
  const nomCourt = n => NOMS[n] || `polygone à ${n} côtés`;
  const poly = (n, L, sens = 'droite') => [{ op: 'repeter', n, corps: [{ op: 'avancer', n: L }, { op: sens, a: 360 / n }] }];

  MJ.Scr = { norm, arr, fr, pt, pttxt, xi, yi, DIR, FLECHE, dirMot, bloc, script, ovale, condition, executer, evaluer, referme, scene, figure, ROBOT, nombres, coord, num, orient, mot, vraiFaux, NOMS, nomPoly, nomCourt, poly, DRAPEAU };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="ro-bul">${t}</span>`;
  const sp = (blocs) => script(blocs, { petit: true });

  /* ---------- Glisser-déposer : quelle figure trace le programme ? ---------- */
  C.triCategories = [
    { id: 'tri', label: 'Triangle', hint: 'équilatéral' },
    { id: 'carre', label: 'Carré', hint: '4 côtés égaux' },
    { id: 'hexa', label: 'Hexagone', hint: 'régulier' },
    { id: 'ouvert', label: 'Pas fermé', hint: 'la figure ne se referme pas' }
  ];
  const L = () => pick([40, 50, 60, 80, 100]);
  const GEN_TRI = {
    tri: [
      () => poly(3, L(), pick(['droite', 'gauche'])),
      () => [{ op: 'repeter', n: 3, corps: [{ op: pick(['droite', 'gauche']), a: 120 }, { op: 'avancer', n: L() }] }],
      () => { const l = L(), s = pick(['droite', 'gauche']); return [{ op: 'avancer', n: l }, { op: s, a: 120 }, { op: 'avancer', n: l }, { op: s, a: 120 }, { op: 'avancer', n: l }]; }
    ],
    carre: [
      () => poly(4, L(), pick(['droite', 'gauche'])),
      () => { const l = L(), s = pick(['droite', 'gauche']); return [{ op: 'repeter', n: 2, corps: [{ op: 'avancer', n: l }, { op: s, a: 90 }, { op: 'avancer', n: l }, { op: s, a: 90 }] }]; },
      () => [{ op: 'repeter', n: 4, corps: [{ op: pick(['droite', 'gauche']), a: 90 }, { op: 'avancer', n: L() }] }]
    ],
    hexa: [
      () => poly(6, L(), pick(['droite', 'gauche'])),
      () => { const l = L(), s = pick(['droite', 'gauche']); return [{ op: 'repeter', n: 3, corps: [{ op: 'avancer', n: l }, { op: s, a: 60 }, { op: 'avancer', n: l }, { op: s, a: 60 }] }]; }
    ],
    ouvert: [
      () => [{ op: 'repeter', n: 3, corps: [{ op: 'avancer', n: L() }, { op: pick(['droite', 'gauche']), a: 60 }] }],   // l'erreur d'Inès
      () => [{ op: 'repeter', n: 4, corps: [{ op: 'avancer', n: L() }, { op: pick(['droite', 'gauche']), a: 60 }] }],
      () => [{ op: 'repeter', n: 3, corps: [{ op: 'avancer', n: L() }, { op: pick(['droite', 'gauche']), a: 90 }] }],
      () => [{ op: 'repeter', n: 6, corps: [{ op: 'avancer', n: L() }, { op: pick(['droite', 'gauche']), a: 45 }] }],
      () => [{ op: 'repeter', n: 2, corps: [{ op: 'avancer', n: L() }, { op: pick(['droite', 'gauche']), a: 120 }] }]
    ]
  };
  const pourquoiTri = (cat, blocs) => {
    const E = executer(blocs), rep = blocs.find(x => x.op === 'repeter');
    const nb = E.traits.length, ang = blocs.flatMap(x => x.corps || [x]).find(x => x.a)?.a;
    if (cat === 'ouvert') return `Le robot trace ${nb} côtés et tourne de ${nb} × ${ang} = ${nb * ang}° en tout : il faut 360° pour revenir au départ, la figure ne se referme pas.`;
    const n = { tri: 3, carre: 4, hexa: 6 }[cat];
    return `${n} côtés égaux, et à chaque sommet le robot tourne de 360 ÷ ${n} = ${360 / n}° : c’est un ${nomCourt(n)}.${rep && rep.corps.length > 2 ? ' La boucle contient deux côtés : elle tourne ' + rep.n + ' fois.' : ''}`;
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.entries(GEN_TRI).forEach(([cat, gens]) => {
      const nb = cat === 'ouvert' ? 3 : 3;
      shuffle(gens.concat(gens)).slice(0, nb).forEach(g => { const bl = g(); items.push({ cat, html: sp(bl), why: pourquoiTri(cat, bl) }); });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Programmes rangés !', parfait: 'Aucune erreur : tu lis les scripts comme un vrai robot !', reste: 'Programmes', unite: 'programme',
    consigne: 'Le robot part en avançant. Glisse chaque programme dans le bac de la figure qu’il trace.',
    choisir: 'Choisis maintenant un bac.', rate: 'Pas ce bac !', nomCible: 'Bac'
  };

  /* ---------- Dominos : un polygone régulier, plusieurs écritures ---------- */
  function ecrituresDom(n) {
    const w = [
      { html: `<span class="ro-dom-txt">${nomCourt(n)}</span>` },
      { html: `<span class="ro-dom">tourner de ${360 / n}°</span>` },
      { html: `<span class="ro-dom">360 ÷ ${n}</span>` }
    ];
    if (n <= 12) w.push({ html: figure(poly(n, 40), { classe: 'ro-dom-fig', label: nomCourt(n), depart: false }), pic: true });
    if (n <= 12 && NOMS[n]) w.push({ html: `<span class="ro-dom">répéter ${n} fois</span>` });
    return shuffle(w).slice(0, 3);
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const P = shuffle([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30]);
    const chaine = P.slice(0, nb + 2), autres = P.slice(nb + 2, nb + 2 + intrus);
    const W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(p => { const cible = pick(chaine.slice(2)); return { g: ecrituresDom(p)[0], d: ecrituresDom(cible)[0], vg: p, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche décrit le même polygone régulier : son nom, sa figure, son nombre de côtés ou l’angle dont tourne le robot.',
    faux: 'Ce n’est pas le même polygone. Rappel : pour n côtés, le robot tourne de 360 ÷ n degrés.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const QB = [
    () => { // angle d'un polygone
      const n = pick([3, 4, 5, 6, 8, 9, 10, 12]);
      return { q: `${nomCourt(n)}<br><small>le robot tourne de… ?</small>`, why: `360 ÷ ${n} = ${360 / n}°.`, choices: choix(`${360 / n}°`, [`${180 - 360 / n}°`, `${n}°`, `${360 / n * 2}°`, `${180 / n}°`].filter(x => x !== `${360 / n}°`)) };
    },
    () => { // nombre de côtés
      const n = pick([5, 6, 8, 9, 10, 12, 18, 20]);
      return { q: `Le robot tourne de ${360 / n}°<br><small>à chaque sommet : combien de côtés ?</small>`, why: `360 ÷ ${360 / n} = ${n} côtés.`, choices: choix(String(n), [String(n + 1), String(n - 1), String(360 / n), String(n * 2)]) };
    },
    () => { // orientation après un virage
      const d = pick([0, 90, 180, -90]), a = pick([90, 180]), s = pick(['droite', 'gauche']), fin = norm(d + (s === 'droite' ? a : -a));
      return { q: `Orienté à ${fr(d)},<br><small>il tourne ${s === 'droite' ? '↻' : '↺'} de ${a}° :</small>`, why: `${fr(d)} ${s === 'droite' ? '+' : '−'} ${a} → ${fr(fin)} (${DIR[fin]}).`, choices: choix(fr(fin), ['0', '90', '180', '−90'].filter(x => x !== fr(fin))) };
    },
    () => { // direction d'une orientation
      const d = pick([0, 90, 180, -90]);
      return { q: `Orienté à ${fr(d)},<br><small>le robot regarde…</small>`, why: `0 : haut, 90 : droite, 180 : bas, −90 : gauche.`, choices: choix(FLECHE[d], Object.values(FLECHE)) };
    },
    () => { // position après avancer
      const x = pick([-100, -50, 0, 50, 100]), y = pick([-50, 0, 50]), d = pick([0, 90, 180, -90]), n = pick([50, 100, 150]);
      const E = executer([{ op: 'avancer', n }], { x, y, d });
      const faux = [pttxt(E.y, E.x), pttxt(x + n, y + n), pttxt(x - (E.x - x), y - (E.y - y)), pttxt(x + n, y), pttxt(x, y + n)];
      return { q: `En ${pttxt(x, y)}, orienté à ${fr(d)} :<br><small>avancer de ${n} pas</small>`, why: `Orienté ${DIR[d]}, il arrive en ${pttxt(E.x, E.y)}.`, choices: choix(pttxt(E.x, E.y), faux.filter(f => f !== pttxt(E.x, E.y))) };
    },
    () => { // ajouter à x / y
      const x = pick([-60, -20, 20, 40]), y = pick([-40, 10, 30]), dx = pick([-30, 50, 60, -50]), axe = pick(['x', 'y']);
      const X = axe === 'x' ? x + dx : x, Y = axe === 'y' ? y + dx : y;
      return { q: `En ${pttxt(x, y)} :<br><small>ajouter ${fr(dx)} à ${axe}</small>`, why: `Seule ${axe === 'x' ? 'l’abscisse' : 'l’ordonnée'} change : ${pttxt(X, Y)}.`, choices: choix(pttxt(X, Y), [pttxt(axe === 'x' ? x : x + dx, axe === 'x' ? y + dx : y), pttxt(x + dx, y + dx), pttxt(axe === 'x' ? x - dx : x, axe === 'y' ? y - dx : y)]) };
    },
    () => { // périmètre d'un polygone
      const n = pick([3, 4, 5, 6, 8]), l = pick([10, 20, 30, 40, 50]);
      return { q: `répéter ${n} fois :<br><small>avancer de ${l} ; tourner de ${360 / n}</small><br>longueur tracée ?`, why: `${n} côtés de ${l} pas : ${n} × ${l} = ${n * l} pas.`, choices: choix(String(n * l), [String(n + l), String(l), String((n - 1) * l), String(360 / n * l)]) };
    },
    () => { // variable
      const a = pick([0, 5, 10, 20]), p = pick([2, 5, 10]), k = pick([3, 4, 5]);
      return { q: `mettre score à ${a}<br><small>répéter ${k} fois : ajouter ${p} à score</small><br>score = ?`, why: `${a} + ${k} × ${p} = ${a + k * p}.`, choices: choix(String(a + k * p), [String(a + p), String(k * p), String(a + (k - 1) * p), String(a + k + p)]) };
    },
    () => pick([
      { q: 'Coin en haut à droite<br><small>de la scène ?</small>', why: 'x va de −240 à 240 et y de −180 à 180 : (240 ; 180).', choices: choix('(240 ; 180)', ['(180 ; 240)', '(−240 ; 180)', '(480 ; 360)']) },
      { q: 'Coin en bas à gauche<br><small>de la scène ?</small>', why: '(−240 ; −180).', choices: choix('(−240 ; −180)', ['(−180 ; −240)', '(240 ; −180)', '(0 ; 0)']) },
      { q: 'Centre de la scène ?', why: 'L’origine du repère est au centre : (0 ; 0).', choices: choix('(0 ; 0)', ['(240 ; 180)', '(480 ; 360)', '(−240 ; −180)']) },
      { q: 'Largeur de la scène ?', why: 'De −240 à 240 : 480 pas.', choices: choix('480 pas', ['240 pas', '360 pas', '180 pas']) },
      { q: '« tourner » déplace le robot ?', why: 'Tourner change seulement la direction, sans déplacer le robot.', choices: choix('non', ['oui']) },
      { q: 'Triangle équilatéral :<br><small>angle tourné ?</small>', why: 'L’angle extérieur : 180 − 60 = 120° (et 360 ÷ 3 = 120).', choices: choix('120°', ['60°', '90°', '180°']) },
      { q: 'Après un polygone complet,<br><small>le robot a tourné de…</small>', why: 'Exactement un tour complet : 360°.', choices: choix('360°', ['180°', '90°', '720°']) },
      { q: 'Un nombre qui change<br><small>pendant le programme ?</small>', why: 'C’est une variable.', choices: choix('variable', ['boucle', 'lutin', 'stylo']) },
      { q: 'Le robot trace seulement si…', why: 'Le stylo doit être en position d’écriture.', choices: choix('stylo posé', ['stylo relevé', 'il tourne', 'drapeau']) },
      { q: 'Angle intérieur 140° :<br><small>le robot tourne de…</small>', why: '180 − 140 = 40°, donc 360 ÷ 40 = 9 côtés.', choices: choix('40°', ['140°', '220°', '9°']) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les boulons de l’atelier', intro: 'Une question s’affiche en haut. Avec le lance-aimant, attrape le boulon qui porte la bonne réponse avant qu’il s’envole.',
    feu: '🧲 Allumer l’aimant', perdu: 'Batterie vide !', fini: 'Fin de la journée à l’atelier !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch04'] = C;
})(window.MJ);
