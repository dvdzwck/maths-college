/* Contenu du chapitre 8 de 3e « Se repérer dans l'espace » (univers « Les Globe-Trotteurs »).
   Ce fichier contient :
   - MJ.Esp : écriture et lecture des coordonnées (M(4 ; 3 ; 2), 45° N ; 30° O), dessin d'un pavé droit en
     perspective cavalière, d'un planisphère et d'un globe (carnet, exercices, mini-jeux) ;
   - le jeu de tri, les dominos et les questions du jeu de ballons.
   Le carnet (3e-ch08-carnet.js) et les exercices (3e-ch08-exos.js) complètent MJ.CONTENT['3e/ch08'].
   Les contours des continents sont dans terre-contours.js (MJ.TERRE). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre } = MJ.U;

  /* ================= Écriture des nombres et des coordonnées ================= */
  const nb = x => {
    const r = Math.round(x * 1e6) / 1e6;
    return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  };
  const proche = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
  /* Lettre en italique (x, y, z) pour ne pas la confondre avec le signe × */
  const v = l => `<span class="g-var">${l}</span>`;
  const c3 = p => `(${p.map(nb).join(' ; ')})`;
  const latTxt = lat => (lat === 0 ? '0°' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`);
  const lonTxt = lon => (lon === 0 || Math.abs(lon) === 180 ? `${Math.abs(lon)}°` : `${Math.abs(lon)}° ${lon > 0 ? 'E' : 'O'}`);
  const geo = (lat, lon) => `${latTxt(lat)} ; ${lonTxt(lon)}`;
  const memeLon = (a, b) => proche(a, b) || (Math.abs(a) === 180 && Math.abs(b) === 180);

  /* ================= Lecture des réponses tapées ================= */
  /* Un nombre, en ignorant les unités et les degrés : « 40 000 km », « 83 jours », « 2,5 » */
  const valeur = s => {
    const t = String(s || '').replace(/[−–]/g, '-').replace(/°|degr[eé]s?|km|jours?|j\b/gi, '').trim();
    const x = lireNombre(t);
    return x ? x.n / x.d : null;
  };
  const num = (val, msgs = {}, tol = 1e-6) => ({
    rep: nb(val),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      if (proche(x, val, tol)) return { ok: true };
      const k = Object.keys(msgs).find(k => proche(Number(k), x, tol));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });

  /* Trois coordonnées : « (4 ; 3 ; 2) », « 4;3;2 », « 4 3 2 », « (4,3,2) », « (4 ; 1,5 ; 2) » */
  function lire3(s) {
    let t = String(s || '').replace(/[−–]/g, '-').replace(/^[a-z]\s*(=\s*)?/i, '').replace(/[()[\]{}]/g, '').trim();
    let parts;
    if (t.includes(';')) parts = t.split(';');
    else if (/\s/.test(t.replace(/(\d) (?=\d{3}\b)/g, '$1'))) parts = t.split(/\s+/);
    else if ((t.match(/,/g) || []).length === 2) parts = t.split(',');
    else if (t.includes('/') && t.split('/').length === 3) parts = t.split('/');
    else return null;
    parts = parts.map(p => p.trim()).filter(p => p !== '');
    if (parts.length !== 3) return null;
    const vals = parts.map(p => { const x = lireNombre(p); return x ? x.n / x.d : null; });
    return vals.some(x => x == null) ? null : vals;
  }
  /* Question à trou : les coordonnées d'un point de l'espace */
  const trou3 = (p, msgs = {}) => ({
    rep: c3(p),
    check: s => {
      const q = lire3(s);
      if (!q) return { ok: false, msg: 'Écris trois nombres séparés par des points-virgules, par exemple (4 ; 3 ; 2).' };
      if (q.every((x, i) => proche(x, p[i]))) return { ok: true };
      const k = Object.keys(msgs).find(k => k === q.map(nb).join('|'));
      if (k) return { ok: false, msg: msgs[k] };
      if ([...q].sort().join() === [...p].sort().join()) return { ok: false, msg: 'Les bons nombres, mais pas dans le bon ordre : abscisse (longueur), puis ordonnée (profondeur), puis altitude (hauteur).' };
      return { ok: false, msg: '' };
    }
  });

  /* Un angle de latitude ou de longitude : « 45° N », « 45 nord », « 30°O », « 30 W », « −30 » (sud ou ouest) */
  const sansAccent = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const DIRS = { n: 'n', nord: 'n', s: 's', sud: 's', e: 'e', est: 'e', o: 'o', ouest: 'o', w: 'o', west: 'o' };
  const RE_ANGLE = /(-?\d+(?:[.,]\d+)?)\s*(?:°|degres?|deg)?\s*(nord|sud|est|ouest|west|n|s|e|o|w)?(?![a-z])/g;
  function angles(s) {
    let t = sansAccent(s).replace(/[−–]/g, '-').replace(/latitude|longitude|lat|long/g, ' ');
    // direction écrite avant le nombre : « N 45 » -> « 45 N »
    t = t.replace(/\b(nord|sud|est|ouest|n|s|e|o|w)\s*(-?\d+(?:[.,]\d+)?)\s*°?/g, '$2 $1');
    const out = [];
    let m;
    RE_ANGLE.lastIndex = 0;
    while ((m = RE_ANGLE.exec(t))) out.push({ v: Number(m[1].replace(',', '.')), d: m[2] ? DIRS[m[2]] : null });
    return out;
  }
  function signe(a, type) {
    if (a.v < 0) { if (a.d) return { err: 'Un nombre négatif et une direction, c’est l’un ou l’autre.' }; return { v: a.v }; }
    if (!a.d) {
      if (a.v === 0 || (type === 'lon' && a.v === 180)) return { v: a.v };
      return { err: type === 'lat' ? 'Précise Nord ou Sud (par exemple 45° N).' : 'Précise Est ou Ouest (par exemple 30° O).' };
    }
    if (type === 'lat' && (a.d === 'e' || a.d === 'o')) return { err: 'Une latitude se repère au Nord ou au Sud de l’équateur.' };
    if (type === 'lon' && (a.d === 'n' || a.d === 's')) return { err: 'Une longitude se repère à l’Est ou à l’Ouest du méridien de Greenwich.' };
    return { v: (a.d === 'n' || a.d === 'e') ? a.v : -a.v };
  }
  function lireAngle(s, type) {
    const a = angles(s);
    if (a.length !== 1) return { err: type === 'lat' ? 'Écris une latitude, par exemple 45° N.' : 'Écris une longitude, par exemple 30° O.' };
    const r = signe(a[0], type);
    if (r.err) return r;
    if (Math.abs(r.v) > (type === 'lat' ? 90 : 180)) return { err: type === 'lat' ? 'Une latitude ne dépasse pas 90°.' : 'Une longitude ne dépasse pas 180°.' };
    return r;
  }
  function lireGeo(s) {
    const a = angles(s);
    if (a.length !== 2) return { err: 'Écris la latitude puis la longitude, par exemple 45° N ; 30° O.' };
    if (a[0].d && 'eo'.includes(a[0].d) && (!a[1].d || 'ns'.includes(a[1].d))) return { err: 'On écrit d’abord la latitude (Nord ou Sud), puis la longitude (Est ou Ouest).' };
    const la = signe(a[0], 'lat'), lo = signe(a[1], 'lon');
    if (la.err) return la; if (lo.err) return lo;
    return { lat: la.v, lon: lo.v };
  }
  const trouAngle = (val, type, msgs = {}) => ({
    rep: type === 'lat' ? latTxt(val) : lonTxt(val),
    check: s => {
      const r = lireAngle(s, type);
      if (r.err) return { ok: false, msg: r.err };
      if (type === 'lat' ? proche(r.v, val) : memeLon(r.v, val)) return { ok: true };
      if (proche(r.v, -val)) return { ok: false, msg: msgs.signe || (type === 'lat' ? 'Bonne mesure, mauvais côté de l’équateur.' : 'Bonne mesure, mauvais côté du méridien de Greenwich.') };
      return { ok: false, msg: msgs.autre || '' };
    }
  });
  const trouGeo = (lat, lon) => ({
    rep: geo(lat, lon),
    check: s => {
      const r = lireGeo(s);
      if (r.err) return { ok: false, msg: r.err };
      if (proche(r.lat, lat) && memeLon(r.lon, lon)) return { ok: true };
      if (proche(r.lat, lat)) return { ok: false, msg: 'La latitude est bonne, vérifie la longitude.' };
      if (memeLon(r.lon, lon)) return { ok: false, msg: 'La longitude est bonne, vérifie la latitude.' };
      return { ok: false, msg: '' };
    }
  });

  /* ================= Pavé droit en perspective cavalière ================= */
  /* Pave({ L, P, H, u }) : longueur L (abscisses), profondeur P (ordonnées, fuyante à 45° réduite de moitié), hauteur H (altitudes).
     L'origine est le sommet A, en bas à gauche devant. Sommets : A B C D en bas, E F G H en haut (comme dans le cours). */
  const COL = { x: '#e5484d', y: '#1d6fa3', z: '#2f9a5a', pt: '#e8892b', ink: '#1e3a4c' };
  function Pave(o) {
    const L = o.L, P = o.P, H = o.H, u = o.u || 40, m = o.marge == null ? 26 : o.marge, k = o.k || 0.5;
    const cx = Math.cos(Math.PI / 4) * k, cy = Math.sin(Math.PI / 4) * k;
    const W = (L + P * cx) * u + 2 * m, Ht = (H + P * cy) * u + 2 * m;
    const X = (x, y, z) => [m + (x + y * cx) * u, Ht - m - (z + y * cy) * u];
    const pt = (x, y, z) => X(x, y, z).map(t => t.toFixed(1)).join(' ');
    const S = { A: [0, 0, 0], B: [L, 0, 0], C: [L, P, 0], D: [0, P, 0], E: [0, 0, H], F: [L, 0, H], G: [L, P, H], H: [0, P, H] };
    const seg = (a, b, attrs) => `<path d="M${pt(...a)} L${pt(...b)}" ${attrs}/>`;
    const R = { L, P, H, u, W, Ht, X, S };
    R.svg = (contenu, classe = '') => `<svg viewBox="0 0 ${W.toFixed(0)} ${Ht.toFixed(0)}" class="${classe || o.classe || ''}" role="img" aria-label="Pavé droit en perspective">${contenu}</svg>`;
    /* Arêtes : visibles en trait plein, cachées (issues de D) en pointillés */
    R.aretes = (col = COL.ink, ep = 3) => {
      const vis = [['A', 'B'], ['B', 'F'], ['F', 'E'], ['E', 'A'], ['B', 'C'], ['C', 'G'], ['G', 'F'], ['E', 'H'], ['H', 'G']];
      const cach = [['A', 'D'], ['D', 'C'], ['D', 'H']];
      return `<path d="M${pt(...S.E)} L${pt(...S.F)} L${pt(...S.G)} L${pt(...S.H)} Z" fill="${o.fondHaut || '#ffffff'}" opacity=".55"/>`
        + `<path d="M${pt(...S.A)} L${pt(...S.B)} L${pt(...S.F)} L${pt(...S.E)} Z" fill="${o.fondFace || '#ffffff'}" opacity=".35"/>`
        + cach.map(([a, b]) => seg(S[a], S[b], `stroke="${col}" stroke-width="${ep * .7}" stroke-dasharray="6 5"`)).join('')
        + vis.map(([a, b]) => seg(S[a], S[b], `stroke="${col}" stroke-width="${ep}" stroke-linejoin="round" stroke-linecap="round"`)).join('');
    };
    /* Noms des sommets */
    R.noms = (taille = 16, autres = {}) => {
      const dec = { A: [-12, 14], B: [16, 6], C: [12, 6], D: [10, -8], E: [-6, -10], F: [-6, -8], G: [10, -6], H: [-4, -10], ...autres };
      return Object.entries(S).map(([n, p]) => { const [x, y] = X(...p); return `<text x="${(x + dec[n][0]).toFixed(1)}" y="${(y + dec[n][1]).toFixed(1)}" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${COL.ink}" text-anchor="middle">${n}</text>`; }).join('');
    };
    /* Graduations le long des trois arêtes issues de A */
    R.graduations = (taille = 12) => {
      let s = '';
      for (let i = 1; i <= L; i++) { const [x, y] = X(i, 0, 0); s += `<path d="M${x} ${y - 4} v8" stroke="${COL.x}" stroke-width="2"/>` + (o.chiffres !== false ? `<text x="${x}" y="${y + 18}" font-size="${taille}" font-weight="800" fill="${COL.x}" text-anchor="middle">${i}</text>` : ''); }
      for (let i = 1; i <= P; i++) { const [x, y] = X(0, i, 0); s += `<circle cx="${x}" cy="${y}" r="2.6" fill="${COL.y}"/>` + (o.chiffres !== false ? `<text x="${x - 9}" y="${y + 3}" font-size="${taille}" font-weight="800" fill="${COL.y}" text-anchor="end">${i}</text>` : ''); }
      for (let i = 1; i <= H; i++) { const [x, y] = X(0, 0, i); s += `<path d="M${x - 4} ${y} h8" stroke="${COL.z}" stroke-width="2"/>` + (o.chiffres !== false ? `<text x="${x - 9}" y="${y + 4}" font-size="${taille}" font-weight="800" fill="${COL.z}" text-anchor="end">${i}</text>` : ''); }
      return s;
    };
    /* Une pièce vue de face : sol, mur du fond et mur de gauche quadrillés (pour le drone) */
    R.piece = () => {
      const lignes = [];
      for (let i = 0; i <= L; i++) lignes.push(seg([i, 0, 0], [i, P, 0], ''), seg([i, P, 0], [i, P, H], ''));
      for (let j = 0; j <= P; j++) lignes.push(seg([0, j, 0], [L, j, 0], ''), seg([0, j, 0], [0, j, H], ''));
      for (let k2 = 0; k2 <= H; k2++) lignes.push(seg([0, P, k2], [L, P, k2], ''), seg([0, 0, k2], [0, P, k2], ''));
      const face = (a, b, c, d, f) => `<path d="M${pt(...a)} L${pt(...b)} L${pt(...c)} L${pt(...d)} Z" fill="${f}"/>`;
      return face(S.A, S.B, S.C, S.D, '#f3e2bd') + face(S.D, S.C, S.G, S.H, '#d9eef8') + face(S.A, S.D, S.H, S.E, '#c4e2f2')
        + `<g stroke="#7da7bd" stroke-width="1.2" opacity=".8">${lignes.join('')}</g>`
        + seg(S.A, S.B, `stroke="${COL.x}" stroke-width="4"`) + seg(S.A, S.D, `stroke="${COL.y}" stroke-width="4"`) + seg(S.A, S.E, `stroke="${COL.z}" stroke-width="4"`)
        + `<path d="M${pt(...S.B)} L${pt(...S.F)} L${pt(...S.E)} M${pt(...S.F)} L${pt(...S.G)} L${pt(...S.C)} L${pt(...S.B)} M${pt(...S.G)} L${pt(...S.H)}" stroke="${COL.ink}" stroke-width="1.5" stroke-dasharray="4 4" fill="none" opacity=".5"/>`;
    };
    /* Le chemin depuis l'origine : longueur (rouge), puis profondeur (bleu), puis hauteur (vert) */
    R.chemin = (x, y, z, ep = 3) => seg([0, 0, 0], [x, 0, 0], `stroke="${COL.x}" stroke-width="${ep}" stroke-dasharray="7 4"`)
      + seg([x, 0, 0], [x, y, 0], `stroke="${COL.y}" stroke-width="${ep}" stroke-dasharray="7 4"`)
      + seg([x, y, 0], [x, y, z], `stroke="${COL.z}" stroke-width="${ep}" stroke-dasharray="7 4"`);
    /* Les pas d'une unité sur le chemin (profondeur et hauteur), pour pouvoir les compter */
    R.pas = (x, y, z) => {
      const rond = (p, col) => { const [a, b] = X(...p); return `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="3.4" fill="#fff" stroke="${col}" stroke-width="2"/>`; };
      let s = '';
      for (let i = 1; i <= x; i++) s += rond([i, 0, 0], COL.x);
      for (let i = 1; i <= y; i++) s += rond([x, i, 0], COL.y);
      for (let i = 1; i <= z; i++) s += rond([x, y, i], COL.z);
      return s;
    };
    /* Longueurs écrites le long des arêtes : AB (devant), BC = AD (à droite), AE (à gauche) */
    R.cotes = (unite = 'cm', taille = 15) => {
      const t = (p, dx, dy, val, col, ancre) => { const [a, b] = X(...p); return `<text x="${(a + dx).toFixed(1)}" y="${(b + dy).toFixed(1)}" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" stroke="#fff" stroke-width="3" paint-order="stroke" text-anchor="${ancre}">${nb(val)} ${unite}</text>`; };
      return t([L / 2, 0, 0], 0, taille + 2, L, COL.x, 'middle') + t([L, P * .55, 0], 9, taille * .75, P, COL.y, 'start') + t([0, 0, H / 2], -6, taille * .35, H, COL.z, 'end');
    };
    /* Ombre au sol et fil à plomb (pour lire la position d'un objet qui vole) */
    R.ombre = (x, y, z) => { const [a, b] = X(x, y, 0); return `<ellipse cx="${a}" cy="${b}" rx="${u * .32}" ry="${u * .12}" fill="#1e3a4c" opacity=".3"/>` + (z > 0 ? seg([x, y, 0], [x, y, z], 'stroke="#1e3a4c" stroke-width="2" stroke-dasharray="3 4" opacity=".6"') : ''); };
    R.point = (x, y, z, opt = {}) => {
      const [a, b] = X(x, y, z);
      return `<circle cx="${a}" cy="${b}" r="${opt.r || 6}" fill="${opt.col || COL.pt}" stroke="#fff" stroke-width="2.5"/>`
        + (opt.nom ? `<text x="${a + (opt.dx || 10)}" y="${b + (opt.dy || -8)}" font-family="Baloo 2" font-weight="800" font-size="${opt.taille || 16}" fill="${opt.col || COL.pt}" stroke="#fff" stroke-width="4" paint-order="stroke">${opt.nom}</text>` : '');
    };
    R.axes = () => {
      const fl = (p, q, col, lab) => { const [a, b] = X(...p), [c, d] = X(...q); const ang = Math.atan2(d - b, c - a); const t = (dx, dy) => `${c + dx * Math.cos(ang) - dy * Math.sin(ang)} ${d + dx * Math.sin(ang) + dy * Math.cos(ang)}`;
        return `<path d="M${a} ${b} L${c} ${d}" stroke="${col}" stroke-width="2.5"/><path d="M${c} ${d} L${t(-10, -5)} L${t(-10, 5)} Z" fill="${col}"/><text x="${c + 8 * Math.cos(ang) + (lab === 'z' ? 10 : 0)}" y="${d + 8 * Math.sin(ang) + (lab === 'x' ? 14 : 0)}" font-family="STIX Two Text, serif" font-style="italic" font-weight="700" font-size="18" fill="${col}">${lab}</text>`; };
      return fl([0, 0, 0], [L + 1, 0, 0], COL.x, 'x') + fl([0, 0, 0], [0, P + 1.6, 0], COL.y, 'y') + fl([0, 0, 0], [0, 0, H + .9], COL.z, 'z');
    };
    return R;
  }

  /* ================= La Terre : planisphère et globe ================= */
  const RAD = Math.PI / 180;
  /* Planisphère (projection équirectangulaire) : la longitude en abscisse, la latitude en ordonnée */
  function Planis(o = {}) {
    const W = o.w || 720, H = o.h || 360, m = o.marge == null ? 0 : o.marge;
    const X = lon => m + (lon + 180) / 360 * W, Y = lat => m + (90 - lat) / 180 * H;
    const R = { W: W + 2 * m, H: H + 2 * m, X, Y };
    R.lonDe = px => (px - m) / W * 360 - 180;
    R.latDe = py => 90 - (py - m) / H * 180;
    R.terres = (fill = '#8cc56b', stroke = '#4f7f3a') => `<path d="${(MJ.TERRE || []).map(r => { let d = ''; for (let i = 0; i < r.length; i += 2) d += (i ? 'L' : 'M') + X(r[i]).toFixed(1) + ' ' + Y(r[i + 1]).toFixed(1); return d + 'Z'; }).join('')}" fill="${fill}" stroke="${stroke}" stroke-width="${o.trait || .8}" stroke-linejoin="round"/>`;
    R.grille = (pas = 15, opts = {}) => {
      let s = '';
      for (let lat = -90 + pas; lat < 90; lat += pas) if (lat !== 0) s += `<path d="M${X(-180)} ${Y(lat)} H${X(180)}"/>`;
      for (let lon = -180 + pas; lon < 180; lon += pas) if (lon !== 0) s += `<path d="M${X(lon)} ${Y(90)} V${Y(-90)}"/>`;
      return `<g stroke="${opts.col || '#ffffff'}" stroke-width="${opts.ep || 1}" opacity="${opts.op || .55}">${s}</g>`
        + `<path d="M${X(-180)} ${Y(0)} H${X(180)}" stroke="#e5484d" stroke-width="${opts.epRef || 2.4}"/>`
        + `<path d="M${X(0)} ${Y(90)} V${Y(-90)}" stroke="#2f9a5a" stroke-width="${opts.epRef || 2.4}"/>`;
    };
    /* Étiquettes des parallèles (à gauche) et des méridiens (en bas) */
    R.etiquettes = (pas = 30, taille = 11) => {
      let s = '';
      for (let lat = -90 + pas; lat < 90; lat += pas) s += `<text x="${X(-180) + 3}" y="${Y(lat) - 3}" font-size="${taille}" font-weight="800" fill="#1e3a4c">${latTxt(lat)}</text>`;
      for (let lon = -180 + pas; lon < 180; lon += pas) s += `<text x="${X(lon)}" y="${Y(-90) - 4}" font-size="${taille}" font-weight="800" fill="#1e3a4c" text-anchor="middle">${lonTxt(lon)}</text>`;
      return s;
    };
    R.fond = (col = '#4fa6d6') => `<rect x="${m}" y="${m}" width="${W}" height="${H}" fill="${col}"/>`;
    R.point = (lat, lon, opt = {}) => `<circle cx="${X(lon)}" cy="${Y(lat)}" r="${opt.r || 6}" fill="${opt.col || '#e8892b'}" stroke="${opt.bord || '#fff'}" stroke-width="${opt.ep || 2.5}"/>`;
    R.svg = (contenu, classe = '') => `<svg viewBox="0 0 ${R.W} ${R.H}" class="${classe || o.classe || ''}" role="img" aria-label="Planisphère avec l’équateur et le méridien de Greenwich">${contenu}</svg>`;
    R.carte = (opts = {}) => R.fond() + R.terres() + R.grille(opts.pas || 15, opts) + (opts.etiquettes === false ? '' : R.etiquettes(opts.pasEt || 30, opts.taille));
    return R;
  }

  /* Point dans les terres ? (test du rayon sur les contours) */
  function surTerre(lat, lon) {
    let dedans = false;
    for (const r of MJ.TERRE || []) {
      for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
        const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
        if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) dedans = !dedans;
      }
    }
    return dedans;
  }
  /* En mer et loin des côtes (aucune terre à moins de « marge » degrés) */
  function enMer(lat, lon, marge = 4) {
    for (const [a, b] of [[0, 0], [marge, 0], [-marge, 0], [0, marge], [0, -marge], [marge, marge], [-marge, -marge], [marge, -marge], [-marge, marge]]) if (surTerre(lat + a, lon + b)) return false;
    return true;
  }

  /* Globe vu en perspective (projection orthographique), centré sur la longitude lon0 et incliné de lat0 */
  function Globe(o = {}) {
    const r = o.r || 120, cx = o.cx || r + 20, cy = o.cy || r + 20, lon0 = o.lon0 || 0, lat0 = o.lat0 == null ? 20 : o.lat0;
    const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
    const P = (lat, lon) => {
      const f = lat * RAD, l = (lon - lon0) * RAD, cf = Math.cos(f), sf = Math.sin(f), cl = Math.cos(l);
      return { x: cx + r * cf * Math.sin(l), y: cy - r * (c0 * sf - s0 * cf * cl), vu: s0 * sf + c0 * cf * cl };
    };
    const G = { r, cx, cy, P, W: o.W || 2 * cx, H: o.H || 2 * cy };
    const ligne = pts => { let d = '', on = false; for (const p of pts) { if (p.vu > 0) { d += (on ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); on = true; } else on = false; } return d; };
    G.parallele = lat => { const pts = []; for (let lon = -180; lon <= 180; lon += 3) pts.push(P(lat, lon)); return ligne(pts); };
    G.meridien = lon => { const pts = []; for (let lat = -90; lat <= 90; lat += 3) pts.push(P(lat, lon)); return ligne(pts); };
    G.mer = (col = '#4fa6d6') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/>`;
    G.terres = (fill = '#8cc56b', stroke = '#4f7f3a') => {
      let d = '';
      for (const ring of MJ.TERRE || []) {
        const pts = []; let vus = 0;
        for (let i = 0; i < ring.length; i += 2) { const p = P(ring[i + 1], ring[i]); if (p.vu > 0) vus++; pts.push(p); }
        if (!vus) continue;
        d += pts.map((p, i) => {
          let x = p.x, y = p.y;
          if (p.vu <= 0) { const dx = x - cx, dy = y - cy, n = Math.hypot(dx, dy) || 1; x = cx + dx / n * r; y = cy + dy / n * r; }
          return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
        }).join('') + 'Z';
      }
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width=".8" stroke-linejoin="round"/>`;
    };
    G.grille = (pas = 15, opts = {}) => {
      let s = '';
      for (let lat = -90 + pas; lat < 90; lat += pas) if (lat !== 0) s += `<path d="${G.parallele(lat)}"/>`;
      for (let lon = -180; lon < 180; lon += pas) if (lon !== 0) s += `<path d="${G.meridien(lon)}"/>`;
      return `<g fill="none" stroke="#fff" stroke-width="1" opacity="${opts.op || .55}">${s}</g>`
        + `<path d="${G.parallele(0)}" fill="none" stroke="#e5484d" stroke-width="2.6"/>`
        + `<path d="${G.meridien(0)}" fill="none" stroke="#2f9a5a" stroke-width="2.6"/>`;
    };
    G.bord = () => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gReflet)" stroke="#1e3a4c" stroke-width="3"/>`;
    G.defs = () => `<defs><radialGradient id="gReflet" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b2a44" stop-opacity=".35"/></radialGradient></defs>`;
    G.point = (lat, lon, opt = {}) => { const p = P(lat, lon); return p.vu > 0 ? `<circle cx="${p.x}" cy="${p.y}" r="${opt.r || 6}" fill="${opt.col || '#e8892b'}" stroke="#fff" stroke-width="2.5"/>` : ''; };
    G.svg = (contenu, classe = '') => `<svg viewBox="0 0 ${G.W} ${G.H}" class="${classe || o.classe || ''}" role="img" aria-label="Globe terrestre avec l’équateur et le méridien de Greenwich">${G.defs()}${contenu}</svg>`;
    G.complet = (opts = {}) => G.mer() + G.terres() + G.grille(opts.pas || 15, opts) + G.bord();
    return G;
  }

  /* Longueurs du pavé et unité, à écrire sous toute figure de pavé droit */
  const longueurs = (L, P, H, unite = 'cm') => `<span class="g-x">AB = ${nb(L)} ${unite}</span> (longueur), <span class="g-y">AD = ${nb(P)} ${unite}</span> (profondeur), <span class="g-z">AE = ${nb(H)} ${unite}</span> (hauteur)`;
  const legendePave = (L, P, H, unite = 'cm') => `<span class="g-donnees">Pavé droit ABCDEFGH : ${longueurs(L, P, H, unite)}.<br>Repère d’origine A, unité : 1 ${unite} sur chaque axe.</span>`;
  /* Légende des cartes et du globe */
  const legendeCarte = (pas = 15) => `<span class="g-donnees"><span class="g-x">━ équateur (latitude 0°)</span> · <span class="g-z">━ méridien de Greenwich (longitude 0°)</span>${pas ? ` · une ligne tous les ${pas}°` : ''}</span>`;
  /* Pavé avec sommets et longueurs, dans une taille à peu près constante (ballons, dominos) */
  const paveCote = (L, P, H, point) => {
    const R = Pave({ L, P, H, u: Math.min(150 / (L + P * .354), 90 / (H + P * .354)), marge: 48, classe: 'g-cote' });
    const svg = R.svg(R.aretes(COL.ink, 2.4) + R.cotes('cm', 16) + R.noms(17, { B: [3, 19] }) + (point ? R.point(...point, { r: 6 }) : ''));
    return svg.replace('<svg ', `<svg width="${R.W.toFixed(0)}" height="${R.Ht.toFixed(0)}" `);
  };

  /* Petites figures pour les dominos et le tri */
  const miniPave = p => {
    const R = Pave({ L: 4, P: 3, H: 2, u: 21, marge: 27, classe: 'g-mini' });
    const [ax, ay] = R.X(0, 0, 0);
    return R.svg(R.aretes(COL.ink, 2.2) + R.cotes('', 16) + R.chemin(...p, 2) + R.point(...p, { r: 6 })
      + `<text x="${ax - 9}" y="${ay + 13}" font-family="Baloo 2" font-weight="800" font-size="16" fill="${COL.ink}" text-anchor="middle">A</text>`);
  };
  const miniCarte = (lat, lon) => {
    const R = Planis({ w: 180, h: 90 });
    return R.svg(R.fond() + R.terres('#8cc56b', 'none') + R.grille(30, { op: .35, ep: .8, epRef: 1.8 }) + R.point(lat, lon, { r: 5, ep: 2 }), 'g-mini-carte');
  };

  MJ.Esp = { nb, v, c3, latTxt, lonTxt, geo, valeur, num, lire3, trou3, lireAngle, lireGeo, trouAngle, trouGeo, proche, memeLon, Pave, Planis, Globe, surTerre, enMer, longueurs, legendePave, legendeCarte, paveCote, miniPave, miniCarte, COL };

  /* ================= Données du chapitre ================= */
  const C = {};
  /* Villes du cours (latitudes et longitudes arrondies au degré) */
  C.villes = [
    { nom: 'Paris', lat: 49, lon: 2 }, { nom: 'New York', lat: 41, lon: -74 }, { nom: 'Sydney', lat: -34, lon: 151 },
    { nom: 'Quito', lat: 0, lon: -78 }, { nom: 'Le Cap', lat: -34, lon: 18 }, { nom: 'Tokyo', lat: 36, lon: 140 },
    { nom: 'Rio de Janeiro', lat: -23, lon: -43 }, { nom: 'Montréal', lat: 46, lon: -74 }, { nom: 'Moscou', lat: 56, lon: 38 },
    { nom: 'Buenos Aires', lat: -35, lon: -58 }, { nom: 'Nairobi', lat: -1, lon: 37 }, { nom: 'Mumbai', lat: 19, lon: 73 },
    { nom: 'Los Angeles', lat: 34, lon: -118 }, { nom: 'Reykjavik', lat: 64, lon: -22 }, { nom: 'Lima', lat: -12, lon: -77 },
    { nom: 'Pékin', lat: 40, lon: 116 }, { nom: 'Dakar', lat: 15, lon: -17 }, { nom: 'Wellington', lat: -41, lon: 175 },
    { nom: 'Singapour', lat: 1, lon: 104 }, { nom: 'Le Caire', lat: 30, lon: 31 }
  ];

  /* ---------- Glisser-déposer : ranger les cartes postales par hémisphères ---------- */
  C.triCategories = [
    { id: 'NO', label: 'Nord-Ouest', hint: 'latitude N · longitude O' },
    { id: 'NE', label: 'Nord-Est', hint: 'latitude N · longitude E' },
    { id: 'SO', label: 'Sud-Ouest', hint: 'latitude S · longitude O' },
    { id: 'SE', label: 'Sud-Est', hint: 'latitude S · longitude E' }
  ];
  const quart = (lat, lon) => (lat > 0 ? 'N' : 'S') + (lon > 0 ? 'E' : 'O');
  const GEN_TRI = [
    (lat, lon) => `<span class="g-carte-txt">${geo(lat, lon)}</span>`,
    (lat, lon) => miniCarte(lat, lon),
    () => null // ville
  ];
  C.triItems = function (count = 12) {
    const items = [];
    const villes = shuffle(C.villes.filter(c => c.lat !== 0));
    C.triCategories.forEach(cat => {
      const sl = cat.id[0] === 'N' ? 1 : -1, so = cat.id[1] === 'E' ? 1 : -1;
      const ville = villes.find(c => quart(c.lat, c.lon) === cat.id && !items.some(i => i.ville === c.nom));
      const gens = shuffle([0, 1, 0, 1]).slice(0, ville ? 2 : 3);
      /* sur une petite carte, le point reste bien à l'écart de l'équateur et de Greenwich */
      gens.forEach(g => { const lat = sl * rand(g === 1 ? 4 : 1, g === 1 ? 14 : 15) * 5, lon = so * rand(g === 1 ? 5 : 1, g === 1 ? 32 : 34) * 5; items.push({ cat: cat.id, lat, lon, html: GEN_TRI[g](lat, lon) }); });
      if (ville) items.push({ cat: cat.id, lat: ville.lat, lon: ville.lon, ville: ville.nom, html: `<span class="g-carte-txt"><b>${ville.nom}</b><br>${geo(ville.lat, ville.lon)}</span>` });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => `${it.ville ? it.ville + ' : ' : ''}${geo(it.lat, it.lon)}, c’est au ${it.lat > 0 ? 'nord' : 'sud'} de l’équateur et à l’${it.lon > 0 ? 'est' : 'ouest'} du méridien de Greenwich : hémisphères ${it.lat > 0 ? 'Nord' : 'Sud'} et ${it.lon > 0 ? 'Est' : 'Ouest'}.`;
  C.triTextes = {
    titre: 'Courrier distribué !', parfait: 'Aucune carte égarée, le facteur des globe-trotteurs te dit bravo !', reste: 'Cartes', unite: 'carte',
    consigne: 'Glisse chaque carte postale dans la boîte de son quart de globe.', legende: `Sur les cartes : ${legendeCarte(0)}`, choisir: 'Choisis maintenant une boîte aux lettres.', rate: 'Pas cette boîte !', nomCible: 'Boîte'
  };

  /* ---------- Dominos : un même point, plusieurs écritures ---------- */
  /* Pavé ABCDEFGH de 4 cm × 3 cm × 2 cm, origine A : sa figure reste affichée pendant toute la partie */
  const POINTS = [
    { id: 'B', p: [4, 0, 0], txt: 'le sommet B' }, { id: 'C', p: [4, 3, 0], txt: 'le sommet C' }, { id: 'D', p: [0, 3, 0], txt: 'le sommet D' },
    { id: 'E', p: [0, 0, 2], txt: 'le sommet E' }, { id: 'F', p: [4, 0, 2], txt: 'le sommet F' }, { id: 'G', p: [4, 3, 2], txt: 'le sommet G' },
    { id: 'H', p: [0, 3, 2], txt: 'le sommet H' }, { id: 'I', p: [4, 1.5, 2], txt: 'le milieu de [FG]' }, { id: 'O', p: [2, 1.5, 1], txt: 'le centre du pavé' },
    { id: 'J', p: [2, 0, 0], txt: 'le milieu de [AB]' }, { id: 'K', p: [0, 1.5, 2], txt: 'le milieu de [EH]' }, { id: 'M', p: [2, 3, 2], txt: 'le milieu de [HG]' }
  ];
  function ecrituresPoint(P) {
    return shuffle([
      { html: `<span class="g-dom">${c3(P.p)}</span>` },
      { html: `<span class="g-dom-txt">${P.txt}</span>` },
      { html: miniPave(P.p), pic: true },
      { html: `<span class="g-dom-txt">${v('x')} = ${nb(P.p[0])}<br>${v('y')} = ${nb(P.p[1])}<br>${v('z')} = ${nb(P.p[2])}</span>` }
    ]);
  }
  function ecrituresVille(V) {
    return shuffle([
      { html: `<span class="g-dom-txt"><b>${V.nom}</b></span>` },
      { html: `<span class="g-dom">${latTxt(V.lat)}<br>${lonTxt(V.lon)}</span>` },
      { html: miniCarte(V.lat, V.lon), pic: true }
    ]);
  }
  /* Cinq villes bien séparées sur la carte (New York et Montréal ne tombent pas dans la même partie) */
  function villesEcartees(n) {
    for (;;) {
      const out = [];
      for (const V of shuffle(C.villes)) if (out.length < n && out.every(W => Math.abs(V.lat - W.lat) >= 20 || Math.abs(V.lon - W.lon) >= 80)) out.push(V);
      if (out.length === n) return out;
    }
  }
  /* Les deux figures de référence du jeu : le pavé avec ses lettres et ses longueurs, la carte avec les villes de la partie */
  function repereDominos(villes) {
    const R = Planis({ w: 480, h: 240 });
    const noms = villes.map(V => {
      const droite = V.lon < 60;
      return R.point(V.lat, V.lon, { r: 6 }) + `<text x="${R.X(V.lon) + (droite ? 10 : -10)}" y="${R.Y(V.lat) + 6}" font-family="Baloo 2" font-weight="800" font-size="19" fill="${COL.ink}" stroke="#fff" stroke-width="4" paint-order="stroke" text-anchor="${droite ? 'start' : 'end'}">${V.nom}</text>`;
    }).join('');
    return `<figure>${paveCote(4, 3, 2)}<figcaption>Pavé droit, origine A, unité : 1 cm</figcaption></figure>`
      + `<figure>${R.svg(R.carte({ pas: 30, pasEt: 30, taille: 12 }) + noms, 'g-repere-carte')}<figcaption>Les villes du jeu (une ligne tous les 30°)</figcaption></figure>`;
  }
  C.dominos = function (nb_ = 8, intrus = 2) {
    const choisies = villesEcartees(5);
    const villes = choisies.map(V => ({ cle: V.nom, W: () => ecrituresVille(V) }));
    const points = shuffle(POINTS).slice(0, nb_ + 2 + intrus - villes.length).map(P => ({ cle: P.id, W: () => ecrituresPoint(P) }));
    const tous = shuffle([...villes, ...points]);
    const chaine = tous.slice(0, nb_ + 2), autres = tous.slice(nb_ + 2, nb_ + 2 + intrus);
    const W = chaine.map(t => t.W());
    const dominos = [];
    for (let i = 0; i <= nb_; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i].cle, vd: chaine[i + 1].cle });
    const pieges = autres.map(t => { const cible = pick(chaine.slice(2)); return { g: t.W()[0], d: cible.W()[0], vg: t.cle, vd: cible.cle, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_, repere: repereDominos(choisies) };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche désigne le même point (ou la même ville) que la moitié qui l’attend. Aide-toi des deux figures.',
    faux: 'Ces deux moitiés ne désignent pas le même point : vérifie l’ordre abscisse, ordonnée, altitude, ou Nord/Sud et Est/Ouest.'
  };

  /* ---------- Ballons-sondes : coordonnées, latitude et longitude ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const cc = p => `<span class="g-bul3">${c3(p)}</span>`;
  /* Toute question sur un pavé montre sa figure : lettres, longueurs, point cherché en orange */
  const questionPave = (L, P, H, p, txt) => `<span class="g-q-pave">${paveCote(L, P, H, p)}<span>${txt}<br><small>Origine A, unité : 1 cm</small></span></span>`;
  const QB = [
    () => { // sommet d'un pavé
      const L = pick([4, 5, 6]), [P, H] = shuffle([2, 3, 4, 5].filter(x => x !== L));   // trois longueurs différentes : l'ordre compte
      const [n, p] = pick([['G', [L, P, H]], ['F', [L, 0, H]], ['C', [L, P, 0]], ['H', [0, P, H]]]);
      return { q: questionPave(L, P, H, p, `Coordonnées de ${n}\u00a0?`), why: `${n}${c3(p)} : on avance de ${p[0]}, on s’enfonce de ${p[1]} et on monte de ${p[2]}.`, choices: choix(cc(p), [cc([p[1], p[0], p[2]]), cc([p[0], p[2], p[1]]), cc([L, P, H].map((x, i) => (p[i] ? 0 : x))), cc([p[2], p[1], p[0]])]) };
    },
    () => { // centre du pavé
      const L = pick([6, 8]), P = pick([2, 4]), H = pick([2, 4, 6, 8].filter(x => x !== L && x !== P));   // le centre ne tombe pas sur un sommet du dessin
      const p = [L / 2, P / 2, H / 2];
      return { q: questionPave(L, P, H, p, 'Coordonnées du centre\u00a0?'), why: `Chaque coordonnée du centre est la moitié de la dimension : ${c3(p)}.`, choices: choix(cc(p), [cc([L, P, H]), cc([L / 2, P / 2, 0]), cc([P / 2, L / 2, H / 2]), cc([L / 2, P / 2, H])]) };
    },
    () => { // lire une coordonnée
      const p = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const [nom, i] = pick([['abscisse', 0], ['ordonnée', 1], ['altitude', 2]]);
      return { q: `M${c3(p)}<br><small>${nom} de M ?</small>`, why: `Dans M(${v('x')} ; ${v('y')} ; ${v('z')}), l’${nom} est le ${['premier', 'deuxième', 'troisième'][i]} nombre : ${p[i]}.`, choices: choix(String(p[i]), p.filter((_, k) => k !== i).concat([p[i] + 1, p[i] + 2, 10 - p[i]]).map(String)) };
    },
    () => { // latitude d'une ville
      const V = pick(C.villes.filter(c => c.lat !== 0));
      return { q: `${V.nom} : ${geo(V.lat, V.lon)}<br><small>latitude ?</small>`, why: `On écrit d’abord la latitude : ${latTxt(V.lat)}.`, choices: choix(latTxt(V.lat), [latTxt(-V.lat), lonTxt(V.lon), `${Math.abs(V.lon)}° ${V.lat > 0 ? 'N' : 'S'}`]) };
    },
    () => { // hémisphère
      const V = pick(C.villes.filter(c => c.lat !== 0));
      const q4 = ['Nord-Est', 'Nord-Ouest', 'Sud-Est', 'Sud-Ouest'].map(t => `<span class="g-bul3">${t}</span>`);
      const bon = q4[(V.lat > 0 ? 0 : 2) + (V.lon > 0 ? 0 : 1)];
      return { q: `${V.nom} : ${geo(V.lat, V.lon)}<br><small>dans quel quart du globe ?</small>`, why: `Latitude ${latTxt(V.lat)} : hémisphère ${V.lat > 0 ? 'Nord' : 'Sud'} ; longitude ${lonTxt(V.lon)} : hémisphère ${V.lon > 0 ? 'Est' : 'Ouest'}.`, choices: choix(bon, q4) };
    },
    () => pick([
      { q: 'Latitude d’un point<br><small>de l’équateur ?</small>', why: 'L’équateur est la ligne de latitude 0°.', choices: choix('0°', ['90°', '180°', '45°']) },
      { q: 'Latitude du pôle Nord ?', why: 'Le pôle Nord est à 90° au nord de l’équateur.', choices: choix('90° N', ['0°', '180° N', '90° E']) },
      { q: 'Longitude maximale ?', why: 'La longitude va de 0° à 180° Est ou Ouest.', choices: choix('180°', ['90°', '360°', '100°']) },
      { q: 'Latitude maximale ?', why: 'La latitude va de 0° à 90° Nord ou Sud.', choices: choix('90°', ['180°', '360°', '60°']) },
      { q: 'Longitude de Greenwich ?', why: 'Le méridien de Greenwich est le méridien de référence : longitude 0°.', choices: choix('0°', ['90°', '180°', '51° N']) },
      { q: 'Rayon de la Terre ?', why: 'La Terre est une sphère de rayon environ 6 370 km.', choices: choix('6 370 km', ['40 000 km', '637 km', '12 740 km']) },
      { q: 'Longueur de l’équateur ?', why: '2π × 6 370 ≈ 40 000 km.', choices: choix('40 000 km', ['6 370 km', '20 000 km', '12 740 km']) },
      { q: 'Diamètre de la Terre ?', why: 'Diamètre = 2 × rayon = 2 × 6 370 = 12 740 km.', choices: choix('12 740 km', ['6 370 km', '40 000 km', '3 185 km']) }
    ]),
    () => { // déplacement vers le nord ou le sud
      const lat = pick([10, 20, 30, 40, -10, -20, -30]), d = pick([20, 30, 40, 50].filter(x => x !== Math.abs(lat)));
      const sud = lat > 0, lat2 = sud ? lat - d : lat + d;
      return { q: `De ${latTxt(lat)}, cap au ${sud ? 'sud' : 'nord'} de ${d}°<br><small>nouvelle latitude ?</small>`, why: `${sud ? `${lat} − ${d}` : `${lat} + ${d}`} = ${lat2} : ${latTxt(lat2)}${lat2 * lat < 0 ? ', on a franchi l’équateur' : ''}.`, choices: choix(latTxt(lat2), [latTxt(-lat2), latTxt(sud ? lat + d : lat - d), `${Math.abs(lat) + d}° ${lat > 0 ? 'N' : 'S'}`]) };
    },
    () => { // grand cercle
      const [nom, ok] = pick([['l’équateur', true], ['le parallèle 45° N', false], ['le méridien de Greenwich et son opposé', true], ['le parallèle 60° S', false]]);
      return { q: `${nom[0].toUpperCase() + nom.slice(1)}<br><small>grand cercle ?</small>`, why: ok ? 'Il a le même centre et le même rayon que la Terre : c’est un grand cercle.' : 'Un parallèle autre que l’équateur a un rayon plus petit que la Terre : ce n’est pas un grand cercle.', choices: choix(ok ? 'oui' : 'non', [ok ? 'non' : 'oui', 'parfois', 'on ne sait pas']) };
    }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les ballons-sondes', intro: 'Une question sur les coordonnées s’affiche en haut. Lance une fléchette sur le ballon qui porte la bonne réponse.',
    feu: '🎈 Lâcher des ballons !', perdu: 'Tous les ballons sont partis !', fini: 'Fin du lâcher de ballons !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch08'] = C;
})(window.MJ);
