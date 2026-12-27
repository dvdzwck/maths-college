/* Contenu du chapitre 2 de 3e « Théorème de Thalès » (univers « L’Expédition de Thalès », Égypte ancienne).
   Ce fichier contient :
   - MJ.Th : noms des points tirés au hasard, configurations avec des longueurs simples (calculables de tête),
     figures en SVG (configuration emboîtée, papillon, ou fausse configuration), écriture des rapports,
     trous de cours (nom de segment AM = MA, nombre, mot) ;
   - le jeu de tri et les questions du jeu de bulles.
   Les nombres tapés sont lus par MJ.Aire.nb (js/content/5e-ch08-aires.js) : 7,5 = 7.5 = 15/2 = 7,5 cm.
   Les mots utilisent MJ.Dec.mot (js/content/6e-ch08-decimaux.js).
   Source : la leçon de David « [cours]Theoreme de Thales.tex » (Drive, Mes cours de collège, 3e, chapitre 2). */
(function (MJ) {
  const { rand, pick, shuffle, frac, reduce } = MJ.U;
  const C = {};

  /* ================= Écriture ================= */
  const arr = x => Math.round(x * 1e6) / 1e6;
  const fmt = x => { const r = arr(x); return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ','); };
  /* Une lettre de formule (italique arrondi, pour ne pas la confondre avec ×) */
  const v = l => `<span class="eg-var">${l}</span>`;
  /* Rapport a/b en écriture fractionnaire, et égalité de plusieurs rapports */
  const rap = (a, b) => frac(a, b);
  const egalite = paires => paires.map(([a, b]) => rap(a, b)).join(' = ');
  /* Fraction p/q réduite en texte (« 2/5 ») et en HTML */
  const fr = (p, q) => { const [a, b] = reduce(p, q); return b === 1 ? String(a) : `${a}/${b}`; };
  const frH = (p, q) => { const [a, b] = reduce(p, q); return b === 1 ? String(a) : frac(a, b); };

  /* ================= Noms des points =================
     S : sommet commun ; M, N : sommets du petit triangle ; B, C : sommets du grand triangle.
     Les triangles sont S M N et S B C, avec M sur (SB), N sur (SC) et (MN) // (BC). */
  const LETTRES = 'ABCDEFGHIJKLMNOPRSTUVZ'.split('');
  const JEUX = [['A', 'M', 'N', 'B', 'C'], ['A', 'D', 'E', 'B', 'C'], ['O', 'R', 'S', 'T', 'U'], ['K', 'R', 'C', 'F', 'T'], ['E', 'F', 'G', 'H', 'O']];
  function noms(classique = false) {
    if (classique) { const [S, M, N, B, C2] = pick(JEUX.slice(0, 2)); return { S, M, N, B, C: C2 }; }
    const L = shuffle(LETTRES).slice(0, 5);
    return { S: L[0], M: L[1], N: L[2], B: L[3], C: L[4] };
  }
  /* Segments de la configuration, à partir des rôles : seg(n, 'SM') → « AM » */
  const seg = (n, roles) => roles.split('').map(r => n[r]).join('');
  /* Les trois rapports du théorème (petit triangle en haut) */
  const rapports = n => [[seg(n, 'SM'), seg(n, 'SB')], [seg(n, 'SN'), seg(n, 'SC')], [seg(n, 'MN'), seg(n, 'BC')]];

  /* ================= Longueurs simples =================
     Rapport k = p/q ; les côtés du grand triangle sont q × (a, b, c) et ceux du petit p × (a, b, c) :
     tous les calculs du produit en croix tombent juste. */
  const K = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]];
  const TRIPLETS = [[2, 3, 4], [3, 4, 5], [2, 4, 5], [3, 3, 4], [4, 5, 6], [2, 3, 3], [3, 5, 6], [4, 4, 6], [3, 4, 6], [5, 6, 8], [2, 5, 6]];
  function cas(o = {}) {
    const [p, q] = o.k || pick(K);
    const [a, b, c] = shuffle(pick(TRIPLETS));
    const s = o.demi && Math.random() < .5 ? .5 : 1;   // de temps en temps des longueurs décimales (2,5 ; 7,5)
    const L = { SM: p * a * s, SN: p * b * s, MN: p * c * s, SB: q * a * s, SC: q * b * s, BC: q * c * s };
    L.MB = L.SB - L.SM; L.NC = L.SC - L.SN;
    return { p, q, k: p / q, L };
  }
  /* Cas du chapitre 2 (demande de David) : le grand triangle est 2, 3, 4 ou 5 fois plus grand que le petit,
     toutes les longueurs sont entières et chaque division se fait de tête. */
  const SIMPLES = [[2, 3, 4], [3, 4, 5], [2, 4, 5], [4, 5, 6], [3, 5, 6], [3, 4, 6]];
  function casSimple(o = {}) {
    const q = o.q || pick([2, 3, 4, 5]), [a, b, c] = shuffle(pick(SIMPLES));
    return { p: 1, q, k: 1 / q, L: { SM: a, SN: b, MN: c, SB: q * a, SC: q * b, BC: q * c, MB: (q - 1) * a, NC: (q - 1) * b } };
  }
  /* Longueurs d'un toit, en mètres : [BC] est le plus long côté (le sommet A est bien au-dessus du plancher),
     le toit est 2, 3 ou 4 fois plus grand que le triangle du haut, tout est entier, le plancher ne dépasse pas 18 m. pentes: true : [AB] et [AC] de longueurs différentes */
  const TOITS = [[2, 3, 4], [3, 4, 5], [4, 5, 6], [3, 5, 6], [5, 6, 8], [3, 3, 4], [4, 4, 6]];
  function casToit(o = {}) {
    const [p, q] = pick([[1, 2], [1, 3], [1, 4]]);
    const [x, y, c] = pick(TOITS.filter(t => t[2] * q <= 18 && !(o.pentes && t[0] === t[1])));
    const [a, b] = shuffle([x, y]);
    return { p, q, k: p / q, L: { SM: p * a, SN: p * b, MN: p * c, SB: q * a, SC: q * b, BC: q * c, MB: (q - p) * a, NC: (q - p) * b } };
  }

  /* ================= Figures =================
     fig({ type: 'emb' | 'pap' | 'non' | 'nonpap', n: noms, k, cotes: { SM: '4', MN: '?' }, rot, sym, classe, fs })
     'non' et 'nonpap' : les points sont bien alignés mais (MN) et (BC) ne sont pas parallèles.
     Réciproque (chapitre 11) : kN place N à part (SN = kN × SC ; négatif : N de l'autre côté de S),
     couleurs: '#…' colorie (MN) et (BC) sans annoncer qu'elles sont parallèles ;
     cotation: true écrit les longueurs à l'extérieur, avec une double flèche pour les côtés entiers [SB] et [SC]. */
  const INK = '#3b2a14', PAR = '#1d5fbf', INC = '#d6336c';
  const FLECHE = '<defs><marker id="egCote" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#8a4b0f"/></marker></defs>';
  function fig(o) {
    const type = o.type || 'emb', n = o.n || noms(true), fs = o.fs || 18;
    const pap = type === 'pap' || type === 'nonpap';
    let kv = o.k == null ? .45 : o.k;
    kv = pap ? Math.max(.45, Math.min(1.2, kv)) : Math.max(.32, Math.min(.72, kv));
    const g1 = o.g1 || -.5 + Math.random() * .25, g2 = o.g2 || .45 + Math.random() * .3;
    const dB = [g1 * 200, 200], dC = [g2 * 200, 200];
    const kN = o.kN != null ? o.kN : type === 'non' ? (kv > .5 ? kv - .25 : kv + .25) : type === 'nonpap' ? kv * (kv > .8 ? .6 : 1.55) : kv;
    const sg = pap ? -1 : 1;
    let P = { S: [0, 0], B: dB, C: dC, M: [sg * kv * dB[0], sg * kv * dB[1]], N: [sg * kN * dC[0], sg * kN * dC[1]] };
    const rot = (o.rot == null ? rand(-35, 35) : o.rot) * Math.PI / 180, sym = o.sym == null ? Math.random() < .5 : o.sym;
    for (const k in P) {
      let [x, y] = P[k]; if (sym) x = -x;
      P[k] = [x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)];
    }
    const tous = Object.values(P), cx = tous.reduce((s, p) => s + p[0], 0) / 5, cy = tous.reduce((s, p) => s + p[1], 0) / 5;
    const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
    const ligne = (a, b, c = INK, w = 3) => `<path d="M${P[a][0].toFixed(1)} ${P[a][1].toFixed(1)} L${P[b][0].toFixed(1)} ${P[b][1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    let corps = '';
    if (pap) corps += ligne('B', 'M') + ligne('C', 'N');
    else corps += ligne('S', 'B') + ligne(kN < 0 ? 'N' : 'S', 'C');
    const cMN = o.couleurs === false ? INK : o.couleurs || PAR;
    corps += ligne('M', 'N', cMN) + ligne('B', 'C', cMN);
    const ext = [];   // points occupés par du texte, pour cadrer la figure
    const texte = (x, y, t, cls = 'eg-pt', col = INK) => { ext.push([x, y]); return `<text x="${x.toFixed(1)}" y="${(y + fs * .36).toFixed(1)}" text-anchor="middle" class="${cls}" font-size="${fs}" fill="${col}">${t}</text>`; };
    /* Lettres des points */
    const dirs = {};
    const bis = unit(...unit(P.B[0] - P.S[0], P.B[1] - P.S[1]).map((x, i) => x + unit(P.C[0] - P.S[0], P.C[1] - P.S[1])[i]));
    dirs.S = pap ? [-bis[1], bis[0]] : [-bis[0], -bis[1]];
    if (!pap && kN < 0) {   // N de l'autre côté de S : la lettre S s'écarte du segment [SN]
      const c = unit(P.C[0] - P.S[0], P.C[1] - P.S[1]), s = (-c[1] * P.B[0] + c[0] * P.B[1]) > (-c[1] * P.S[0] + c[0] * P.S[1]) ? -1 : 1;
      dirs.S = unit(-c[1] * s + c[0] * .5, c[0] * s + c[1] * .5);
    }
    ['B', 'C', 'M', 'N'].forEach(k => {
      const autre = k === 'B' || k === 'M' ? 'C' : 'B';
      const lig = unit(P[k][0] - P.S[0], P[k][1] - P.S[1]);
      let d = [-lig[1], lig[0]];
      const vers = [P[autre][0] - P.S[0], P[autre][1] - P.S[1]];
      if (d[0] * vers[0] + d[1] * vers[1] > 0) d = [-d[0], -d[1]];
      dirs[k] = unit(d[0] + lig[0] * .7 * (k === 'B' || k === 'C' ? 1 : (pap ? 1 : 0)), d[1] + lig[1] * .7 * (k === 'B' || k === 'C' ? 1 : (pap ? 1 : 0)));
    });
    let lettres = '';
    for (const k of ['S', 'M', 'N', 'B', 'C']) {
      const d = dirs[k], r = fs * 1.05;
      lettres += texte(P[k][0] + d[0] * r, P[k][1] + d[1] * r, n[k]);
      lettres += `<circle cx="${P[k][0].toFixed(1)}" cy="${P[k][1].toFixed(1)}" r="3.4" fill="${INK}"/>`;
    }
    /* Longueurs écrites sur les segments */
    let cotes = '';
    /* Emboîtée : SM, SN à l'intérieur au milieu de [SM] ; SB, SC à l'extérieur, écrits « AB = 6 » pour lever l'ambiguïté ;
       MB, NC à l'extérieur au milieu de [MB]. */
    Object.entries(o.cotes || {}).forEach(([cle, t0]) => {
      if (t0 == null || t0 === '') return;
      const a = cle[0], b = cle[1];
      let t = t0, f = kN < 0 && !pap && cle === 'SN' ? .62 : .5, dedans = false;
      const surCote = o.cotation && a === 'S';
      if (!o.cotation && !pap && (cle === 'SB' || cle === 'SC')) t = `${n[a]}${n[b]} = ${t0}`;
      if (!pap && kN < 0 && cle === 'SM') dedans = true;   // [MN] passe à l'extérieur
      if (!surCote && !pap && (cle === 'SM' || (cle === 'SN' && kN > 0))) { dedans = true; }
      const mx = P[a][0] + (P[b][0] - P[a][0]) * f, my = P[a][1] + (P[b][1] - P[a][1]) * f;
      const u = unit(P[b][0] - P[a][0], P[b][1] - P[a][1]);
      let nrm = [-u[1], u[0]];
      let ref = [cx, cy];
      if (pap && (cle === 'BC' || cle === 'MN')) ref = P.S;
      if (!pap && cle === 'MN') ref = [(P.B[0] + P.C[0]) / 2, (P.B[1] + P.C[1]) / 2];
      if (!pap && cle === 'BC') ref = P.S;
      if (surCote) { const w = P[{ B: 'C', C: 'B', M: pap ? 'N' : 'C', N: pap ? 'M' : 'B' }[b]]; ref = [w[0] / 2, w[1] / 2]; }   // à l'opposé de l'autre droite
      const out = nrm[0] * (mx - ref[0]) + nrm[1] * (my - ref[1]) > 0;
      if (!out) nrm = [-nrm[0], -nrm[1]];
      if (dedans) nrm = [-nrm[0], -nrm[1]];
      let r = fs * .8 + String(t).length * fs * .2 * Math.abs(nrm[0]);
      if (surCote && !pap && (b === 'B' || b === 'C')) {   // ligne de cote parallèle au côté
        const e = fs * 2.3, q = i => `${(P[i][0] + nrm[0] * e).toFixed(1)} ${(P[i][1] + nrm[1] * e).toFixed(1)}`;
        cotes += `<path d="M${q(a)} L${q(b)}" stroke="#8a4b0f" stroke-width="1.8" marker-start="url(#egCote)" marker-end="url(#egCote)"/>`;
        ext.push([P[a][0] + nrm[0] * e, P[a][1] + nrm[1] * e], [P[b][0] + nrm[0] * e, P[b][1] + nrm[1] * e]);
        r += e;
      }
      const inc = String(t0).includes('?');
      cotes += texte(mx + nrm[0] * r, my + nrm[1] * r, t, 'eg-cote', inc ? INC : '#8a4b0f');
    });
    const xs = [...tous.map(p => p[0]), ...ext.map(p => p[0])], ys = [...tous.map(p => p[1]), ...ext.map(p => p[1])];
    const pad = fs * 1.1;
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(...xs) - Math.min(...xs) + 2 * pad, hh = Math.max(...ys) - Math.min(...ys) + 2 * pad;
    const aria = o.aria || `Figure de sommet ${n.S}, avec les points ${n.M}, ${n.N}, ${n.B} et ${n.C}`;
    return `<svg class="eg-fig ${o.classe || ''}" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${hh.toFixed(1)}" role="img" aria-label="${aria}">${o.cotation ? FLECHE : ''}${corps}${cotes}${lettres}</svg>`;
  }


  /* ================= Schéma « ombre » (problèmes concrets) =================
     ombre({ grand: 'pyramide' | 'arbre' | 'panneau' | 'obelisque' | 'poteau', petit: 'baton' | 'perso' | 'plot',
             dP, hP, dG, hG : rapports de taille (dG > dP), labels: { hP, dP, dG, hG }, noms: { O, P, Q, G, H } })
     O est au bout de l'ombre (ou l'œil au sol) ; le petit objet est à dP de O, le grand à dG de O. */
  function ombre(o) {
    const W = 460, G = 210, x0 = 40, lab = o.labels || {}, nm = o.noms || {};
    const dP = o.dP || 2, dG = o.dG || 8, hP = o.hP || 1.5;
    const sx = (W - 2 * x0 - 30) / dG, hG = hP * dG / dP;
    const sy = 150 / hG;
    const xO = W - x0, xP = xO - dP * sx, xG = xO - dG * sx, yP = G - hP * sy, yG = G - hG * sy;
    const t = (x, y, s, col = INK, a = 'middle', cls = 'eg-cote') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" class="${cls}" font-size="17" fill="${col}">${s}</text>`;
    let s = `<rect x="0" y="${G}" width="${W}" height="40" fill="#f2d79b"/><path d="M0 ${G} H${W}" stroke="${INK}" stroke-width="3"/>`;
    // le grand objet
    const demi = Math.min(hG * sy * .9, xG - 4);   // la pyramide reste dans le dessin
    if (o.grand === 'pyramide') s += `<path d="M${xG - demi} ${G} L${xG} ${yG} L${xG + demi} ${G} Z" fill="#f4c96b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${xG} ${yG} L${xG + hG * sy * .2} ${G}" stroke="#d9a441" stroke-width="2"/><path d="M${xG} ${yG} V${G}" stroke="${INK}" stroke-width="2" stroke-dasharray="6 4"/>`;
    else if (o.grand === 'arbre') s += `<path d="M${xG} ${G} V${yG + 30}" stroke="#7a4a1d" stroke-width="9"/><circle cx="${xG}" cy="${yG + 22}" r="26" fill="#58b368" stroke="${INK}" stroke-width="3"/><path d="M${xG} ${G} V${yG}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>`;
    else if (o.grand === 'panneau') s += `<path d="M${xG} ${G} V${yG}" stroke="#6b6b6b" stroke-width="6"/><rect x="${xG - 26}" y="${yG - 4}" width="30" height="24" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${xG + 10}" cy="${yG + 22}" r="8" fill="none" stroke="#e8590c" stroke-width="3"/>`;
    else if (o.grand === 'poteau') s += `<rect x="${xG - 5}" y="${yG}" width="10" height="${G - yG}" fill="#c98b4a" stroke="${INK}" stroke-width="2.5"/>`;
    else s += `<path d="M${xG - 9} ${G} L${xG - 4} ${yG + 10} L${xG} ${yG} L${xG + 4} ${yG + 10} L${xG + 9} ${G} Z" fill="#e9c46a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    // le petit objet
    if (o.petit === 'perso') s += `<path d="M${xP} ${G} L${xP - 5} ${yP + (G - yP) * .55} M${xP} ${G} L${xP + 5} ${yP + (G - yP) * .55}" stroke="#1d5fbf" stroke-width="4"/><path d="M${xP} ${yP + (G - yP) * .55} V${yP + 9}" stroke="#d6336c" stroke-width="6"/><circle cx="${xP}" cy="${yP + 5}" r="5" fill="#f1c27d" stroke="${INK}" stroke-width="2"/>`;
    else if (o.petit === 'plot') s += `<path d="M${xP - 6} ${G} L${xP} ${yP} L${xP + 6} ${G} Z" fill="#ff922b" stroke="${INK}" stroke-width="2.5"/>`;
    else s += `<path d="M${xP} ${G} V${yP}" stroke="#7a4a1d" stroke-width="5" stroke-linecap="round"/>`;
    // le rayon de soleil (ou la ligne de visée)
    s += `<path d="M${xG} ${yG} L${xO} ${G}" stroke="#f08c00" stroke-width="3" stroke-dasharray="${o.visee ? '7 5' : '0'}"/>`;
    // longueurs
    if (lab.dP) s += `<path d="M${xP} ${G + 12} H${xO}" stroke="#8a4b0f" stroke-width="2" marker-start="url(#egFl)" marker-end="url(#egFl)"/>` + t((xP + xO) / 2, G + 30, lab.dP, String(lab.dP).includes('?') ? INC : '#8a4b0f');
    if (lab.dG) s += `<path d="M${xG} ${G + 38} H${xO}" stroke="#8a4b0f" stroke-width="2" marker-start="url(#egFl)" marker-end="url(#egFl)"/>` + t((xG + xO) / 2, G + 56, lab.dG, String(lab.dG).includes('?') ? INC : '#8a4b0f');
    if (lab.hP) s += t(xP - 9, (yP + G) / 2 + 6, lab.hP, String(lab.hP).includes('?') ? INC : '#1d5fbf', 'end');
    if (lab.hG) s += t(xG - (o.grand === 'pyramide' ? 6 : 14), (yG + G) / 2, lab.hG, String(lab.hG).includes('?') ? INC : '#1d5fbf', 'end');
    // lettres
    const L = (x, y, l) => l ? t(x, y, l, INK, 'middle', 'eg-pt') : '';
    s += L(xO + 12, G - 6, nm.O) + L(xP - 10, G - 6, nm.P) + L(xP - 12, yP, nm.Q) + L(xG + 14, G - 6, nm.G) + L(xG + 14, yG - 2, nm.H);
    const defs = `<defs><marker id="egFl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#8a4b0f"/></marker></defs>`;
    const top = Math.min(yG, yP) - 30;
    return `<svg class="eg-fig eg-ombre ${o.classe || ''}" viewBox="0 ${top.toFixed(0)} ${W} ${(G + 66 - top).toFixed(0)}" role="img" aria-label="${o.aria || 'Schéma : un petit objet et un grand objet verticaux, et la ligne qui passe par leurs sommets'}">${defs}<rect x="0" y="${top}" width="${W}" height="${G - top}" fill="#fff6e0"/>${s}</svg>`;
  }

  /* ================= Schéma « charpente » (le toit d'une maison vu de face) =================
     charpente({ c: casToit() à dessiner à l'échelle (sinon un toit simple), cotes: { SM: '4 m', MN: '?' }, classe })
     A : sommet du toit ; [AB] et [AC] : ses deux pentes ; [MN] : la poutre ; [BC] : le plancher.
     Aucune couleur ne signale les droites parallèles, et rien n'indique le type de configuration. */
  function charpente(o = {}) {
    const L = o.c ? o.c.L : { SB: 5, SC: 5, BC: 8 }, k = o.c ? o.c.k : .5, cotes = o.cotes || {}, W = 300;
    const e = W / L.BC, bx = (L.SB ** 2 - L.SC ** 2 + L.BC ** 2) / (2 * L.BC), H = Math.sqrt(L.SB ** 2 - bx ** 2) * e;
    const A = [bx * e, 0], B = [0, H], D = [W, H], sur = P => [A[0] + (P[0] - A[0]) * k, H * k], M = sur(B), N = sur(D);
    const pt = P => P.map(x => x.toFixed(1)).join(' ');
    const poutre = (P, Q) => `<path d="M${pt(P)} L${pt(Q)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${pt(P)} L${pt(Q)}" stroke="#d9a066" stroke-width="8" stroke-linecap="round"/>`;
    const t = (x, y, s, cls = 'eg-cote', col = '#8a4b0f', a = 'middle') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" class="${cls}" font-size="${cls === 'eg-pt' ? 20 : 17}" fill="${col}">${s}</text>`;
    const col = s => (String(s).includes('?') ? INC : '#8a4b0f');
    const nomme = (nom, s) => (s == null ? nom : `${nom} : ${s}`);
    let s = `<rect x="14" y="${H}" width="${W - 28}" height="74" fill="#fbe9c8" stroke="${INK}" stroke-width="3"/><rect x="${W - 74}" y="${H + 34}" width="24" height="40" fill="#9c5a2b" stroke="${INK}" stroke-width="2.5"/><path d="M-30 ${H + 74} H${W + 30}" stroke="${INK}" stroke-width="3"/>`
      + `<path d="M${pt(A)} L${pt(B)} L${pt(D)} Z" fill="#fff6e0"/>` + poutre(B, D) + poutre(M, N) + poutre(A, B) + poutre(A, D);
    // points et lettres
    [[A, 0, -14, 'A'], [B, -20, 8, 'B'], [D, 20, 8, 'C'], [M, -18, -5, 'M'], [N, 18, -5, 'N']].forEach(([P, dx, dy, l]) => { s += `<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="4" fill="${INK}"/>` + t(P[0] + dx, P[1] + dy, l, 'eg-pt', INK); });
    s += t((M[0] + N[0]) / 2, M[1] + (k > .6 ? -13 : 23), nomme('poutre', cotes.MN), 'eg-cote', col(cotes.MN)) + t(W / 2 - 20, H + 25, nomme('plancher', cotes.BC), 'eg-cote', col(cotes.BC));
    // longueurs le long des pentes : [AM] contre le toit, [AB] entier avec une double flèche (de même à droite)
    let g = 34, d = 34;
    [['SB', 'SM', B, M, -1], ['SC', 'SN', D, N, 1]].forEach(([grand, petit, P, Q, cote]) => {
      const lg = Math.hypot(P[0] - A[0], P[1] - A[1]), n = [cote * (P[1] - A[1]) / lg, -cote * (P[0] - A[0]) / lg], a = cote < 0 ? 'end' : 'start';
      const bord = x => { if (cote < 0) g = Math.max(g, 8 - x); else d = Math.max(d, x + 8 - W); };
      const ecrire = (T, dist, s0) => { const x = (A[0] + T[0]) / 2 + n[0] * dist, y = (A[1] + T[1]) / 2 + n[1] * dist; s += t(x, y + 2, s0, 'eg-cote', col(s0), a); bord(x + cote * String(s0).length * 9.5); };
      if (cotes[petit] != null) ecrire(Q, 12, cotes[petit]);
      if (cotes[grand] != null) {
        const f = T => pt([T[0] + n[0] * 48, T[1] + n[1] * 48]);
        s += `<path d="M${f(A)} L${f(P)}" stroke="#8a4b0f" stroke-width="1.8" marker-start="url(#egCote)" marker-end="url(#egCote)"/>`; ecrire(P, 56, cotes[grand]); bord(P[0] + n[0] * 48);
      }
    });
    const haut = cotes.SB != null || cotes.SC != null ? 54 : 36;
    return `<svg class="eg-fig eg-charpente ${o.classe || ''}" viewBox="${(-g).toFixed(1)} ${-haut} ${(W + g + d).toFixed(1)} ${(H + 78 + haut).toFixed(1)}" role="img" aria-label="Un toit de maison vu de face : A est au sommet, B et C sont en bas des deux pentes, la poutre va de M à N et le plancher de B à C">${FLECHE}${s}</svg>`;
  }

  /* Trois points alignés, avec les deux longueurs écrites : A —3— M —9— B */
  const segment = (a, m, b0, l1, l2) => {
    const x = 20 + 200 * Math.max(.25, Math.min(.75, l1 / (l1 + l2))), T = (X, y, s, c = INK) => `<text x="${X}" y="${y}" text-anchor="middle" class="eg-pt" font-size="17" fill="${c}">${s}</text>`;
    return `<svg class="eg-fig eg-segment" viewBox="0 0 240 50" role="img" aria-label="${m} est sur le segment [${a}${b0}]"><path d="M20 24 H220" stroke="${INK}" stroke-width="3"/>${[[20, a], [x, m], [220, b0]].map(([X, l]) => `<path d="M${X} 18 V30" stroke="${INK}" stroke-width="3"/>` + T(X, 46, l)).join('')}${T((20 + x) / 2, 16, l1, '#8a4b0f')}${T((x + 220) / 2, 16, l2, '#8a4b0f')}</svg>`;
  };

  /* ================= Trous de cours ================= */
  const { nb } = MJ.Aire, { mot, vraiFaux } = MJ.Dec;
  const lettres = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, '');
  /* Nom d'un segment ou d'une droite : AM = MA = [AM] = (AM). msgs : { 'AB': conseil } */
  const nomSeg = (bon, msgs = {}) => ({
    rep: bon,
    check: s => {
      const t = lettres(s);
      if (t === bon || t === [...bon].reverse().join('')) return { ok: true };
      if (t.length !== 2) return { ok: false, msg: 'Écris le nom d’un segment avec deux lettres, par exemple ' + bon[0] + 'X.' };
      const k = Object.keys(msgs).find(m => m === t || m === [...t].reverse().join(''));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Les trois rapports écrits dans six cases [haut, bas, haut, bas, haut, bas] : tout ordre des rapports et les rapports inverses sont acceptés,
     à condition de garder le même triangle en haut partout. Renvoie le résultat de chaque case. */
  const verifierRapports = n => vals => {
    const R = rapports(n), norme = x => lettres(x).split('').sort().join('');
    const cle = (a, b) => norme(a) + '/' + norme(b), bons = R.map(([a, b]) => cle(a, b)), inv = R.map(([a, b]) => cle(b, a));
    const ks = [0, 2, 4].map(i => cle(vals[i], vals[i + 1]));
    const enHaut = ks.filter(k => bons.includes(k)).length >= ks.filter(k => inv.includes(k)).length ? bons : inv;
    const res = [];
    ks.forEach((k, i) => {
      const connu = bons.includes(k) || inv.includes(k), r = !enHaut.includes(k)
        ? { ok: false, msg: connu ? 'Garde le même triangle en haut dans les trois rapports.' : `Pars du sommet commun ${n.S}, et mets l’un sur l’autre deux côtés qui se correspondent.` }
        : ks.indexOf(k) < i ? { ok: false, msg: 'Tu as écrit deux fois le même rapport.' } : { ok: true };
      res.push(r, r);
    });
    return res;
  };

  /* ================= Jeu de tri : emboîtée, papillon ou pas de Thalès ================= */
  C.triCategories = [
    { id: 'emb', label: 'Emboîtée', hint: 'configuration de Thalès' },
    { id: 'pap', label: 'Papillon', hint: 'configuration de Thalès' },
    { id: 'non', label: 'Pas de Thalès', hint: 'pas de parallèles' }
  ];
  const legende = (n, type) => type === 'non' || type === 'nonpap'
    ? `(${seg(n, 'MN')}) et (${seg(n, 'BC')}) se coupent`
    : `(${seg(n, 'MN')}) // (${seg(n, 'BC')})`;
  C.triItems = function (count = 12) {
    const types = shuffle(['emb', 'emb', 'emb', 'emb', 'pap', 'pap', 'pap', 'pap', 'non', 'non', 'nonpap', 'nonpap']);
    return types.slice(0, count).map(t => {
      const n = noms();
      return {
        cat: t === 'nonpap' ? 'non' : t,
        html: `${fig({ type: t, n, k: t.includes('pap') ? rand(6, 11) / 10 : rand(35, 65) / 100, fs: 22, classe: 'eg-fig-tri' })}<small class="eg-leg">${legende(n, t)}</small>`,
        why: t === 'emb' ? `Sommet commun ${n.S}, (${seg(n, 'MN')}) // (${seg(n, 'BC')}) et le petit triangle est dans le grand : configuration emboîtée.`
          : t === 'pap' ? `Sommet commun ${n.S}, (${seg(n, 'MN')}) // (${seg(n, 'BC')}) et les triangles sont de part et d’autre de ${n.S} : configuration papillon.`
            : `(${seg(n, 'MN')}) et (${seg(n, 'BC')}) ne sont pas parallèles : ce n’est pas une configuration de Thalès.`
      };
    });
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Figures rangées !', parfait: 'Aucune erreur : digne de Thalès de Milet !', reste: 'Figures', unite: 'figure',
    consigne: 'Glisse chaque figure dans le bon temple : configuration emboîtée, papillon, ou pas de Thalès (pas de droites parallèles).',
    choisir: 'Choisis maintenant un temple.', rate: 'Pas ce temple !', nomCible: 'Temple'
  };

  /* ================= Bulles : questions de tout le chapitre ================= */
  const b = t => `<span class="eg-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  /* Toute question qui parle de points montre sa figure, avec des lettres tirées au hasard */
  const mini = (t, n, o = {}) => fig({ type: t, n, k: t === 'pap' ? .7 : .5, rot: t === 'pap' ? pick([75, 90, 105]) : rand(-15, 15), fs: 38, classe: 'eg-fig-bulle', ...o });
  const confBulle = () => { const n = noms(), t = pick(['emb', 'pap']); return { n, t }; };
  const QB = [
    () => { const { q, L } = casSimple(); return { q: `Le petit côté mesure ${L.SM} cm,<br><small>le grand ${L.SB} cm : combien de fois plus grand ?</small>`, why: `${L.SB} ÷ ${L.SM} = ${q}.`, choices: choix(b(q + ' fois'), [2, 3, 4, 5, 6].filter(x => x !== q).map(x => b(x + ' fois'))) }; },
    () => { const { q, L } = casSimple(); return { q: `Grand triangle ${q} fois plus grand :<br><small>petit côté ${L.SM} cm, grand côté ?</small>`, why: `${L.SM} × ${q} = ${L.SB} cm.`, choices: choix(b(L.SB), [b(L.SM + q), b(L.SB + q), b(L.SB - L.SM)]) }; },
    () => { const { q, L } = casSimple(); return { q: `Petit triangle ${q} fois plus petit :<br><small>grand côté ${L.SB} cm, petit côté ?</small>`, why: `${L.SB} ÷ ${q} = ${L.SM} cm.`, choices: choix(b(L.SM), [b(L.SB - q), b(L.SM + 1), b(L.SM + q)]) }; },
    () => { const a = pick([2, 3, 4, 5]), c = pick([2, 3, 4, 5]), d = pick([2, 3, 4, 5]); return { q: `${frac(a, a * c)} = ${frac(d, '?')}`, why: `${a * c} = ${a} × ${c}, donc on cherche ${d} × ${c} = ${c * d}.`, choices: choix(b(c * d), [b(d + a * c - a), b(c + d), b(c * d + d)]) }; },
    () => { const { n, t } = confBulle(); return { q: `${mini(t, n)}<small>Thalès : (${seg(n, 'MN')}) et (${seg(n, 'BC')}) sont…</small>`, why: `Il faut (${seg(n, 'MN')}) // (${seg(n, 'BC')}).`, choices: choix(b('parallèles'), [b('sécantes'), b('égales')]) }; },
    () => { const { n, t } = confBulle(); return { q: `${mini(t, n)}<small>(${seg(n, 'BM')}) et (${seg(n, 'CN')}) sont…</small>`, why: `Les droites (${seg(n, 'BM')}) et (${seg(n, 'CN')}) se coupent en ${n.S}.`, choices: choix(b('sécantes'), [b('parallèles'), b('égales')]) }; },
    ...[0, 1].map(() => () => { const { n, t } = confBulle(); return { q: `${mini(t, n)}<small>(${seg(n, 'MN')}) // (${seg(n, 'BC')}) : configuration…</small>`, why: t === 'pap' ? 'Triangles de part et d’autre du sommet : papillon.' : 'Le petit triangle est dans le grand : emboîtée.', choices: choix(b(t === 'pap' ? 'papillon' : 'emboîtée'), [b(t === 'pap' ? 'emboîtée' : 'papillon'), b('aucune')]) }; }),
    () => { const { n, t } = confBulle(); return { q: `${mini(t, n)}<small>Le sommet commun ?</small>`, why: `Les deux droites se coupent en ${n.S}.`, choices: choix(b(n.S), [b(n.M), b(n.B), b(n.C)]) }; },
    () => { const { n, t } = confBulle(); return { q: `${mini(t, n)}<small>${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'SN'), '?')}</small>`, why: `Petit côté ${seg(n, 'SN')}, grand côté ${seg(n, 'SC')}.`, choices: choix(b(seg(n, 'SC')), [b(seg(n, 'NC')), b(seg(n, 'BC')), b(seg(n, 'MN'))]) }; },
    () => { const { n, t } = confBulle(); return { q: `${mini(t, n)}<small>${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, 'MN'), '?')}</small>`, why: `[${seg(n, 'MN')}] et [${seg(n, 'BC')}] sont les côtés parallèles.`, choices: choix(b(seg(n, 'BC')), [b(seg(n, 'SC')), b(seg(n, 'NC')), b(seg(n, 'MB'))]) }; },
    () => ({ q: 'Les longueurs des côtés<br><small>des deux triangles sont…</small>', why: 'Théorème de Thalès : elles sont proportionnelles.', choices: choix(b('<span style="font-size:.78em">proportionnelles</span>'), [b('égales'), b('parallèles')]) }),
    () => { const n = noms(), x = pick([2, 3, 4, 5]), y = pick([2, 3, 4]); return { q: `${segment(n.S, n.M, n.B, x, x * (y - 1))}${seg(n, 'SB')} = ?`, why: `${seg(n, 'SB')} = ${x} + ${x * (y - 1)} = ${x * y}.`, choices: choix(b(x * y), [b(x * (y - 1)), b(x * y + 1), b(x)]) }; },
    () => { const c = pick([20, 40, 50, 80]); return { q: `${c} cm = ? m`, why: `Même unité avant d’appliquer Thalès : ${c} cm = ${fmt(c / 100)} m.`, choices: choix(b(fmt(c / 100)), [b(fmt(c / 10)), b(fmt(c / 1000)), b(fmt(c * 10))]) }; }
  ];
  C.QB = QB;   // pour les vérifications
  let sacQB = [];
  C.bubbleQuestion = function () {
    if (!sacQB.length) sacQB = shuffle(QB);
    const Q = sacQB.pop()();
    return Q.choices.length >= 2 ? Q : C.bubbleQuestion();
  };
  C.bullesTextes = {
    titre: 'Les bulles de l’oasis', intro: 'Une question s’affiche en haut. Vise avec le jet de la fontaine la bulle qui porte la bonne réponse.',
    feu: '💦 C’est parti !', perdu: 'L’oasis est à sec !', fini: 'Fin de la pause à l’oasis !'
  };

  MJ.Th = { fmt, v, rap, egalite, fr, frH, noms, seg, rapports, cas, casSimple, casToit, K, fig, ombre, charpente, legende, nomSeg, verifierRapports, nb, mot, vraiFaux };
  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch02'] = C;
})(window.MJ);
