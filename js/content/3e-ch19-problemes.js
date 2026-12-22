/* Contenu du chapitre 19 de 3e « Problèmes ouverts : trigonométrie, Thalès et calcul littéral » (univers « Le Village viking des énigmes »).
   Ce fichier contient :
   - MJ.Vik : figures en SVG avec leurs lettres, leurs longueurs et l'unité (triangle rectangle habillé en échelle, mât, falaise, rampe ;
     visée dans un miroir, tyrolienne, enclos, schéma en barres), nombre avec unité tapé, noms des quatre outils,
     et une banque de problèmes complets (MJ.Vik.PB : données utiles et inutiles, outil, cinq étapes de la rédaction, réponse) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les configurations de Thalès viennent de MJ.Th.fig (chapitre 2).
   Calculs simples, à faire de tête : triangles 3-4-5, 6-8-10, 5-12-13…, valeurs de cos, sin, tan données au centième.
   Source : la leçon de David « [cours]Problemes ouverts.tex » (Drive, 3e, chapitre 19) :
   I. Démarche de résolution, II. Quel outil pour quel problème ?, III. Exemples rédigés. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { mot, vraiFaux } = MJ.Dec, { ang } = MJ.Trigo;
  const O = '#2b2018', ROUGE = '#b3202c', BLEU = '#17587a', BRUN = '#7a4a24';
  if (!MJ.Lit.themesItalique.includes('vikings')) MJ.Lit.themesItalique.push('vikings');   // x en italique, pour ne pas le confondre avec ×

  /* ================= Écriture et réponses tapées ================= */
  /* 1540 → « 1 540 » ; 0.75 → « 0,75 » ; −3 → « −3 » */
  const nb = x => { const [e, d] = String(Math.round(Math.abs(x) * 1e6) / 1e6).split('.'); return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (d ? ',' + d : ''); };
  const u = (x, un = 'm') => `${nb(x)}\u00a0${un}`;
  const proche = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
  const LONG = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001 };
  const normU = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/²/g, '2').replace(/\^/g, '').replace(/[\s.]/g, '')
    .replace(/^centimetres?/, 'cm').replace(/^metres?/, 'm').replace(/carres?$/, '2').replace(/^(degres?|deg)$/, '°').replace(/^euros?$/, '€').replace(/^ans?$/, 'ans');
  /* Trou « nombre v » : 7,5 = 7.5 = 15/2 = « 7,5 m » = « AC = 7,5 m ». un : unité attendue (facultative pour l'élève).
     msgs : { valeur fausse: conseil } ; o.tol : écart accepté */
  const num = (v, un = '', msgs = {}, o = {}) => ({
    rep: nb(v),
    check: s => {
      const m = String(s == null ? '' : s).replace(/[−–]/g, '-').replace(/^.*[=≈]/, '').trim().match(/^(-?\d[\d\s\u00a0\u202f]*(?:[.,]\d+)?)(?:\s*[/÷:]\s*(\d+(?:[.,]\d+)?))?\s*(.*)$/);
      if (!m) return { ok: false, msg: 'Tape un nombre.' };
      const val = t => Number(t.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
      const x = val(m[1]) / (m[2] ? val(m[2]) : 1), t = normU(m[3]);
      const juste = y => (o.tol ? Math.abs(y - v) <= o.tol : proche(y, v));
      if (t && un && t !== normU(un)) {
        if (LONG[t] && LONG[un]) return { ok: false, msg: juste(x * LONG[t] / LONG[un]) ? `C’est la bonne longueur, mais on demande le résultat en ${un}.` : `On demande le résultat en ${un}.` };
        if (LONG[t] || /2$/.test(t) || t === '°' || t === '€') return { ok: false, msg: `On attend une réponse en ${un}.` };
      }
      if (juste(x)) return { ok: true };
      const c = Object.keys(msgs).find(k => proche(Number(k), x));
      return { ok: false, msg: c != null ? msgs[c] : '' };
    }
  });

  /* ================= Les quatre outils du cours ================= */
  const OUTILS = {
    pyth: { nom: 'Pythagore', ok: ['Pythagore', 'théorème de Pythagore', 'le théorème de Pythagore', 'Pythagor', 'Pithagore'], quand: 'triangle rectangle, deux longueurs connues, on cherche la troisième' },
    trigo: { nom: 'Trigonométrie', ok: ['trigonométrie', 'la trigonométrie', 'trigo', 'cosinus', 'sinus', 'tangente'], quand: 'triangle rectangle, avec un angle aigu connu ou cherché' },
    thal: { nom: 'Thalès', ok: ['Thalès', 'théorème de Thalès', 'le théorème de Thalès', 'Thales'], quand: 'deux droites parallèles et deux droites sécantes' },
    equa: { nom: 'Équation', ok: ['équation', 'une équation', 'mise en équation', 'équations'], quand: 'un nombre inconnu : on l’appelle x et on traduit l’énoncé' }
  };
  const NOMS_OUTILS = ['pyth', 'trigo', 'thal', 'equa'].map(k => OUTILS[k].nom);
  const trouOutil = k => mot(OUTILS[k].ok, { Pythagore: 'Pythagore demande un triangle rectangle et deux longueurs connues.', trigonométrie: 'La trigonométrie sert quand un angle aigu est connu ou cherché.', Thalès: 'Thalès demande deux droites parallèles.', équation: 'Une équation sert quand on cherche un nombre que l’énoncé relie à d’autres.' });

  /* ================= Figures ================= */
  /* x en italique dans les textes des figures */
  const sx = t => String(t).replace(/(^|[^a-zA-ZÀ-ÿ])x(?![a-zA-ZÀ-ÿ])/g, '$1<tspan class="vk-x">x</tspan>');
  const T = (x, y, t, s = 20, c = O, a = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" class="vk-t" font-size="${s}" fill="${c}">${sx(t)}</text>`;
  const coul = (t, c) => (String(t).includes('?') ? ROUGE : c);
  const im = (n, x, y, w, h) => `<image href="img/vikings/${n}.png" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="xMidYMax meet"/>`;
  /* Sapin de pied (x ; y) et de hauteur exacte h : sa cime touche le point C de la figure */
  const sapin = (x, y, h) => `<image href="img/vikings/sapin.png" x="${(x - h * .27).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${(h * .54).toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none"/>`;
  const svg = (x, y, w, h, corps, aria, classe = '') => `<svg class="vk-fig ${classe}" viewBox="${x.toFixed(0)} ${y.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" role="img" aria-label="${aria.replace(/"/g, '')}">${corps}</svg>`;
  const pierres = (x, y, w, h) => { let s = ''; for (let j = 0, yy = y + h; yy > y + 4; j++, yy -= 16) { s += `<path d="M${x} ${yy.toFixed(1)} h${w}" stroke="#7d8a94" stroke-width="1.6"/>`; for (let i = j % 2 ? 12 : 24; i < w; i += 24) s += `<path d="M${x + i} ${yy.toFixed(1)} v-${Math.min(16, yy - y).toFixed(1)}" stroke="#7d8a94" stroke-width="1.6"/>`; } return s; };

  /* Triangle rectangle ABC, rectangle en A : A au pied du mur, B au sol, C en haut. À l'échelle (sauf si « forme » est donné).
     tri({ b: AB, h: AC, lab: { b, h, c, a (angle en B) }, n: ['A', 'B', 'C'], decor: 'tour' | 'mat' | 'sapin' | 'falaise' | '', lien: 'echelle' | 'corde' | 'vue' | 'planche' | '', fs, sym, sansCode (angle droit non codé) }) */
  function tri(o) {
    const n = o.n || ['A', 'B', 'C'], lab = o.lab || {}, fs = o.fs || 21, [fb, fh] = o.forme || [o.b, o.h];
    const k = Math.min(250 / fb, 200 / fh), b = fb * k, h = fh * k, s = o.sym ? -1 : 1, X = x => s * x;
    const anc = a => (s > 0 ? a : { start: 'end', end: 'start', middle: 'middle' }[a]);
    let d = '', g = 10;                                      // g : largeur du décor à gauche de [AC]
    if (o.decor === 'tour') { g = 58; const x = s > 0 ? -g : 0; d += `<rect x="${x}" y="${-h}" width="${g}" height="${h}" fill="#b9c3cb"/>${pierres(x, -h, g, h)}<path d="M${x} 0 V${-h - 14} h12 v14 h11 v-14 h12 v14 h11 v-14 h12 V0" fill="#b9c3cb" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`; }
    else if (o.decor === 'falaise') { g = 70; d += `<path d="M0 0 V${-h} L${X(-26)} ${-h - 7} L${X(-g)} ${-h + 3} V0 Z" fill="#9aa88f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M0 ${-h} L${X(-26)} ${-h - 7} L${X(-g)} ${-h + 3} v10 L${X(-26)} ${-h + 5} L0 ${-h + 9} Z" fill="#5f9e4b"/>`; }
    else if (o.decor === 'mat') { g = 14; d += `<path d="M0 0 V${-h - 4}" stroke="${BRUN}" stroke-width="10" stroke-linecap="round"/><path d="M0 ${-h - 2} h${X(-44)} l${X(10)} 11 l${X(-10)} 11 h${X(44)} Z" fill="#c8362e" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`; }
    else if (o.decor === 'sapin') { const w = h * .62; g = w / 2 + 4; d += im('sapin', -w / 2, -h, w, h); }
    if (o.lien === 'planche') d += `<path d="M0 0 V${-h} L${X(b)} 0 Z" fill="#e2b77e"/>`;
    const L = Math.hypot(b, h), [ux, uy] = [b / L, h / L];   // de C vers B
    let l = '';
    if (o.lien === 'echelle') {
      const e = 5; l += [1, -1].map(q => `<path d="M${X(q * e * uy)} ${-h - q * e * ux} L${X(b + q * e * uy)} ${-q * e * ux}" stroke="${BRUN}" stroke-width="4" stroke-linecap="round"/>`).join('');
      for (let t = 16; t < L - 6; t += 17) l += `<path d="M${X(ux * t + e * uy)} ${-h + uy * t - e * ux} L${X(ux * t - e * uy)} ${-h + uy * t + e * ux}" stroke="${BRUN}" stroke-width="3"/>`;
    } else l += `<path d="M0 ${-h} L${X(b)} 0" stroke="${o.lien === 'corde' ? '#a8762f' : o.lien === 'vue' ? BLEU : O}" stroke-width="${o.lien === 'planche' ? 6 : 4}" stroke-linecap="round"${o.lien === 'vue' ? ' stroke-dasharray="9 7"' : ''}/>`;
    const q = 14, cr = o.sansCode ? '' : `<path d="M${X(q)} 0 V${-q} H0" fill="none" stroke="${O}" stroke-width="2.4"/>`;
    const cotes = `<path d="M0 ${-h} V0 H${X(b)}" fill="none" stroke="${O}" stroke-width="3.4" stroke-linejoin="round"/>`;
    let a = '';
    if (lab.a) {
      const al = Math.atan2(h, b), R = 34, r2 = R + fs * .85 + (al < .4 ? 26 : 8), m = al < .4 ? al * .42 : al / 2;
      a = `<path d="M${X(b - R)} 0 A${R} ${R} 0 0 ${s > 0 ? 1 : 0} ${X(b - R * Math.cos(al))} ${-R * Math.sin(al)} L${X(b)} 0 Z" fill="#d4343433" stroke="${ROUGE}" stroke-width="2.6"/>${T(X(b - r2 * Math.cos(m)), -r2 * Math.sin(m) + fs * .34, lab.a, fs, ROUGE)}`;
    }
    const lh = lab.h ? T(X(o.decor === 'tour' || o.decor === 'falaise' ? -8 : -g - 6), -h / 2 + fs * .35, lab.h, fs, coul(lab.h, BLEU), anc('end')) : '';
    const lb = lab.b ? T(X(b / 2), fs * 1.35, lab.b, fs, coul(lab.b, BLEU)) : '';
    const lc = lab.c ? T(X(b / 2 + uy * 15), -h / 2 - ux * 15 + fs * .2, lab.c, fs, coul(lab.c, BLEU), anc('start')) : '';
    const pts = n[0] ? T(X(-fs * .55), fs * .95, n[0], fs) + T(X(b + fs * .6), fs * .75, n[1], fs) + T(X(o.decor === 'mat' ? 14 : 0), -h - (o.decor === 'tour' ? 20 : 11), n[2], fs) : '';
    const lar = t => String(t || '').length * fs * .54;
    const x0 = -Math.max(g + 12 + (o.decor === 'tour' || o.decor === 'falaise' ? Math.max(0, lar(lab.h) - g) : lar(lab.h)), o.decor === 'mat' ? 60 : 24), x1 = Math.max(b + fs * 1.4, b / 2 + uy * 15 + lar(lab.c) + 8);
    const sol = `<path d="M${X(x0)} 0 H${X(x1)}" stroke="#5f9e4b" stroke-width="5"/>`, ht = h + fs * 1.6 + (o.decor === 'tour' ? 18 : 8);
    return svg(s > 0 ? x0 : -x1, -ht, x1 - x0, ht + fs * 1.75, `${sol}${d}${cotes}${l}${cr}${a}${lh}${lb}${lc}${pts}`, o.aria || `Triangle ${n.join('')}${o.sansCode ? '' : ` rectangle en ${n[0]}`}${lab.b ? `, ${n[0]}${n[1]} : ${lab.b}` : ''}${lab.h ? `, ${n[0]}${n[2]} : ${lab.h}` : ''}${lab.c ? `, ${n[1]}${n[2]} : ${lab.c}` : ''}${lab.a ? `, angle en ${n[1]} : ${lab.a}` : ''}`, o.classe);
  }

  /* Visée dans un miroir posé au sol en M : l'œil O à la verticale de P, la cime C du sapin à la verticale de S. Schéma à main levée (angles égaux en M). */
  function miroir({ p, lab = {}, classe = '' }) {
    const a = 92, h = Math.max(62, Math.min(118, a * p)), k = 1.85, fs = 20;
    const G = a * k, H = h * k;
    return svg(-a - 98, -H - 34, a + G + 206, H + 82, `<path d="M${-a - 98} 0 H${G + 108}" stroke="#5f9e4b" stroke-width="5"/>${im('viking', -a - 30, -h - 14, 60, h + 14)}${sapin(G, 0, H)}
      <path d="M${-a} ${-h} V0 M${G} ${-H} V0" stroke="${O}" stroke-width="2.6" stroke-dasharray="6 5"/><path d="M${-a} ${-h} L0 0 L${G} ${-H}" fill="none" stroke="#d98a12" stroke-width="3.6"/>
      <path d="M-24 0 A24 24 0 0 1 ${-24 * Math.cos(Math.atan(p))} ${-24 * Math.sin(Math.atan(p))} M24 0 A24 24 0 0 0 ${24 * Math.cos(Math.atan(p))} ${-24 * Math.sin(Math.atan(p))}" fill="none" stroke="${ROUGE}" stroke-width="3"/>
      <rect x="-15" y="-3" width="30" height="8" rx="3" fill="#cfeaf5" stroke="${O}" stroke-width="2.4"/>
      ${lab.dP ? T(-a / 2, 44, lab.dP, fs, coul(lab.dP, BLEU)) : ''}${lab.dG ? T(G / 2, 44, lab.dG, fs, coul(lab.dG, BLEU)) : ''}${lab.hP ? T(-a - 34, -h * .35, lab.hP, fs, coul(lab.hP, BLEU), 'end') : ''}${lab.hG ? T(G + H * .3 + 4, -H * .42, lab.hG, fs, coul(lab.hG, BLEU), 'start') : ''}
      ${T(-a - 42, -h, 'O', fs)}${T(-a, 22, 'P', fs)}${T(0, 24, 'M', fs)}${T(G, 22, 'S', fs)}${T(G, -H - 9, 'C', fs)}`, 'Visée dans un miroir : le Viking OP, le miroir M et le sapin SC', classe);
  }

  /* Câble tendu entre une haute tour et un poteau. C : point de la tour à la hauteur de B ; ABC est rectangle en C. */
  function cable({ H, h, d, lab = {}, classe = '' }) {
    const k = Math.min(280 / d, 190 / H), D = Math.max(200, d * k), A = -Math.max(150, H * k), B = A * h / H, fs = 20;
    return svg(-112, A - 40, D + 200, -A + 86, `<path d="M-112 0 H${D + 88}" stroke="#5f9e4b" stroke-width="5"/><rect x="-46" y="${A}" width="46" height="${-A}" fill="#b9c3cb" stroke="${O}" stroke-width="3"/>${pierres(-46, A, 46, -A)}<path d="M${D} 0 V${B}" stroke="${BRUN}" stroke-width="9" stroke-linecap="round"/>
      <path d="M0 ${B} H${D}" stroke="${O}" stroke-width="2.6" stroke-dasharray="7 6"/><path d="M0 ${A} L${D} ${B}" stroke="#a8762f" stroke-width="4.5"/><path d="M0 ${B - 13} h13 v13" fill="none" stroke="${O}" stroke-width="2.4"/>
      ${T(-54, A * .5, lab.H || '', fs, coul(lab.H, BLEU), 'end')}${T(D + 12, B * .4, lab.h || '', fs, coul(lab.h, BLEU), 'start')}${T(D / 2, 30, lab.d || '', fs, coul(lab.d, BLEU))}${T(D / 2 + 12, (A + B) / 2 - 12, lab.c || '', fs, coul(lab.c, BLEU), 'start')}
      ${T(8, A - 10, 'A', fs)}${T(D + 14, B - 8, 'B', fs)}${T(14, B + 22, 'C', fs)}`, `Un câble relie le haut A de la tour au sommet B du poteau`, classe);
  }

  /* Enclos rectangulaire : L (en bas), l (à droite), centre (au milieu) ; mur : un mur sert de grand côté ; W, H : proportions */
  function enclos({ L = '', l = '', centre = '', mur = false, W = 210, H = 110, classe = '' }) {
    const c = String(l).length * 11 + 18;
    const pieux = (x1, y1, x2, y2, n) => Array.from({ length: n + 1 }, (_, i) => `<circle cx="${x1 + (x2 - x1) * i / n}" cy="${y1 + (y2 - y1) * i / n}" r="5" fill="#a8703a" stroke="${O}" stroke-width="2"/>`).join('');
    return svg(-14, mur ? -32 : -14, W + 26 + Math.max(24, c), H + (mur ? 76 : 58), `<rect width="${W}" height="${H}" fill="#bfe08f"/>${mur ? `<rect x="-14" y="-22" width="${W + 28}" height="22" fill="#b9c3cb" stroke="${O}" stroke-width="2.6"/>${pierres(-14, -22, W + 28, 22)}<path d="M0 0 V${H} H${W} V0" fill="none" stroke="${BRUN}" stroke-width="5"/>` : `<rect width="${W}" height="${H}" fill="none" stroke="${BRUN}" stroke-width="5"/>`}
      ${mur ? '' : pieux(0, 0, W, 0, 6)}${pieux(0, H, W, H, 6)}${pieux(0, 0, 0, H, 3)}${pieux(W, 0, W, H, 3)}
      ${T(W / 2, H + 32, L, 21, coul(L, BLEU))}${T(W + 14, H / 2 + 7, l, 21, coul(l, BLEU), 'start')}${T(W / 2, H / 2 + 7, centre, 19, coul(centre, '#2f5d1c'))}`, `Rectangle${L ? `, longueur ${L}` : ''}${l ? `, largeur ${l}` : ''}${centre ? `, ${centre}` : ''}`, classe);
  }

  /* Schéma en barres : lignes = [[nom, [[texte, largeur], …]], …] ; total : accolade à droite */
  function barres(lignes, total, classe = '') {
    const g = Math.max(...lignes.map(l => l[0].length)) * 10 + 12, wMax = Math.max(...lignes.map(l => l[1].reduce((s, p) => s + p[1], 0))), k = 200 / wMax, y = i => i * 42;
    const corps = lignes.map(([nom, parts], i) => { let x = g; return T(g - 9, y(i) + 25, nom, 18, O, 'end') + parts.map(([t, w]) => { const s = `<rect x="${x}" y="${y(i) + 2}" width="${w * k}" height="32" rx="4" fill="${/x/.test(t) ? '#f6cf6d' : t ? '#a9d8ea' : '#e6dccb'}" stroke="${O}" stroke-width="2.4"/>${T(x + w * k / 2, y(i) + 25, t || '…', 19)}`; x += w * k; return s; }).join(''); }).join('');
    const Y = y(lignes.length) - 8, X = g + 210;
    return svg(0, -4, X + (total ? 22 + String(total).length * 10.5 : 4), Y + 8, corps + (total ? `<path d="M${X} 2 q10 0 10 10 V${Y / 2 - 8} q0 8 8 8 q-8 0 -8 8 V${Y - 10} q0 10 -10 10" fill="none" stroke="${O}" stroke-width="2.6"/>${T(X + 24, Y / 2 + 7, total, 19, coul(total, BLEU), 'start')}` : ''), `Schéma en barres : ${lignes.map(([n, p]) => `${n} ${p.map(q => q[0] || '?').join(' plus ')}`).join(' ; ')}${total ? ` ; total ${total}` : ''}`, 'vk-barres ' + classe);
  }

  /* Ombres du bâton [MN] et du sapin [BC], rayon de soleil (CN) jusqu'au bout O des deux ombres. Les hauteurs sont adaptées au cadre. */
  const ombre = ({ dP, hP, dG, labels = {}, noms = { O: 'O', P: 'M', Q: 'N', G: 'B', H: 'C' } }, classe = '') => {
    const r = dG / dP, XG = 70, XO = 470, XP = XO - 400 / r, Y = 262, hG = Math.max(165, Math.min(215, hP / dP * 400)), hB = hG / r;
    const cote = (x, y, t, c) => (t ? `<path d="M${x} ${y} H${XO} M${x} ${y - 6} v12 M${XO} ${y - 6} v12" stroke="${BRUN}" stroke-width="2.4"/>${T((x + XO) / 2, y + 23, t, 23, coul(t, c))}` : '');
    return svg(-24, 14, 524, 345, `<circle cx="440" cy="48" r="22" fill="#f2b63c"/><path d="M-24 ${Y} H500" stroke="#79b056" stroke-width="7"/><path d="M${XG} ${Y} H${XO}" stroke="#4d6b3a" stroke-width="7"/>${sapin(XG, Y, hG)}
      <path d="M${XG} ${Y - hG} L${XO} ${Y}" stroke="#d98a12" stroke-width="3" stroke-dasharray="9 6"/><path d="M${XG} ${Y - hG} V${Y}" stroke="${O}" stroke-width="2" stroke-dasharray="5 5"/><path d="M${XP} ${Y - hB} V${Y}" stroke="${BRUN}" stroke-width="8" stroke-linecap="round"/>
      ${T(XG - 14, Y - hG + 6, noms.H || '', 23, O, 'end')}${T(XG - 14, Y + 25, noms.G || '', 23, O, 'end')}${T(XP + 6, Y - hB - 10, noms.Q || '', 23, O, 'start')}${T(XP - 14, Y + 25, noms.P || '', 23, O)}${T(XO + 14, Y - 10, noms.O || '', 23)}
      ${labels.hG ? T(XG - 60, Y - hG / 2, labels.hG, 27, coul(labels.hG, BLEU), 'end') : ''}${labels.hP ? T(XP - 10, Y - hB / 2 + 8, labels.hP, 23, coul(labels.hP, BLEU), 'end') : ''}${cote(XP, Y + 22, labels.dP, BLEU)}${cote(XG, Y + 60, labels.dG, BLEU)}`, 'Un sapin et un bâton verticaux, avec leurs ombres sur le sol', 'vk-ombre ' + classe);
  };
  const poutre = (k, cotes, classe = '') => MJ.Th.fig({ type: 'emb', n: { S: 'S', M: 'M', N: 'N', B: 'A', C: 'B' }, k, cotes, cotation: true, rot: 0, sym: false, g1: -.55, g2: .5, fs: 19, classe: 'vk-thal ' + classe });

  /* ================= Banque de problèmes complets =================
     { nom, img, outil, texte (sans les données), data: [{ k, t, ok }] (k : clé de la donnée utile sur la figure), question, note?,
       fig(vu) (vu : ensemble des clés déjà inscrites ; sans argument, tout est inscrit), etapes: [5 textes], rep, un, x?, eq?, fausses? } */
  const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
  const TAN = [[22, .4], [31, .6], [35, .7], [37, .75], [45, 1]], SIN = [[30, .5], [37, .6], [53, .8], [64, .9]], COS = [[60, .5], [37, .8], [53, .6], [26, .9]];
  const ega = a => (a === 45 || a === 30 || a === 60 ? '=' : '≈');
  const inutile = (...L) => shuffle(L).slice(0, 2).map(t => ({ t, ok: false }));
  const voir = vu => (k, t) => (!vu || vu.has(k) ? t : '');
  const d = (k, t) => ({ k, t, ok: true });

  const GEO = [
    () => { const [b, h, c] = pick(PYTH.filter(p => p[1] > 4)); return {
      nom: 'L’échelle de la tour', outil: 'pyth', texte: 'Sven pose une échelle contre la tour de guet, sur un sol horizontal.', question: 'À quelle hauteur arrive le haut de l’échelle ?', rep: h, un: 'm',
      data: [d('c', `L’échelle mesure ${u(c)}.`), d('b', `Son pied est à ${u(b)} de la tour.`), ...inutile('L’échelle pèse 18 kg.', 'Elle a 24 barreaux.', 'La tour a 40 ans.')],
      fig: vu => tri({ b, h, decor: 'tour', lien: 'echelle', lab: { h: '?', b: voir(vu)('b', u(b)), c: voir(vu)('c', u(c)) } }),
      etapes: ['On cherche la hauteur atteinte par l’échelle. On connaît sa longueur et la distance entre son pied et la tour.', `Sur ma figure, le triangle ABC est rectangle en A, avec AB = ${u(b)} et BC = ${u(c)}. On cherche AC.`, 'Triangle rectangle et deux longueurs connues : j’utilise le théorème de Pythagore.', `AC² = BC² − AB² = ${c * c} − ${b * b} = ${h * h}, donc AC = ${h}.`, `${u(h)}, c’est moins que ${u(c)} : c’est possible. L’échelle arrive à ${u(h)} de haut.`] }; },
    () => { const [b, h, c] = pick(PYTH.filter(p => p[1] > 4)); return {
      nom: 'La corde du mât', outil: 'pyth', texte: 'Une corde bien tendue relie le haut du mât, vertical, à un anneau fixé sur le pont du drakkar.', question: 'Quelle est la longueur de la corde ?', rep: c, un: 'm',
      data: [d('h', `Le mât mesure ${u(h)} de haut.`), d('b', `L’anneau est à ${u(b)} du pied du mât.`), ...inutile('Le drakkar a 24 rameurs.', 'La corde pèse 3 kg.', 'La voile a 5 bandes rouges.')],
      fig: vu => tri({ b, h, decor: 'mat', lien: 'corde', lab: { c: '?', b: voir(vu)('b', u(b)), h: voir(vu)('h', u(h)) } }),
      etapes: ['On cherche la longueur de la corde. On connaît la hauteur du mât et la distance entre l’anneau et le mât.', `Sur ma figure, le triangle ABC est rectangle en A, avec AB = ${u(b)} et AC = ${u(h)}. On cherche BC.`, 'Triangle rectangle et deux longueurs connues : j’utilise le théorème de Pythagore.', `BC² = AB² + AC² = ${b * b} + ${h * h} = ${c * c}, donc BC = ${c}.`, `BC est bien le plus long côté : c’est possible. La corde mesure ${u(c)}.`] }; },
    () => { const [a, t] = pick(TAN), b = pick([10, 20, 40, 100]), h = Math.round(b * t * 100) / 100; return {
      nom: 'La falaise du fjord', outil: 'trigo', texte: 'Depuis sa barque, Runa voit le sommet de la falaise.', question: 'Quelle est la hauteur de la falaise ?', rep: h, un: 'm', note: `tan ${a}° ${ega(a)} ${nb(t)}`,
      data: [d('b', `La barque est à ${u(b)} de la falaise.`), d('a', `L’angle de visée est de ${a}°.`), ...inutile('La barque mesure 4 m.', 'L’eau est à 8 °C.', 'Il y a 6 rames.')],
      fig: vu => tri({ b, h, decor: 'falaise', lien: 'vue', lab: { h: '?', b: voir(vu)('b', u(b)), a: voir(vu)('a', `${a}°`) } }),
      etapes: ['On cherche la hauteur de la falaise. On connaît la distance de la barque à la falaise et l’angle de visée.', `Sur ma figure, le triangle ABC est rectangle en A, avec AB = ${u(b)} et un angle de ${a}° en B. On cherche AC.`, 'Triangle rectangle et un angle connu : j’utilise la trigonométrie, avec la tangente.', `tan ${a}° = AC ÷ AB, donc AC = ${b} × ${nb(t)} = ${nb(h)}.`, `L’angle ne dépasse pas 45°, donc la hauteur ne dépasse pas ${u(b)} : c’est cohérent. La falaise mesure environ ${u(h)}.`] }; },
    () => { const [a, t] = pick(SIN), c = pick([10, 20, 50]), h = c * t, b = Math.sqrt(c * c - h * h); return {
      nom: 'La corde du guetteur', outil: 'trigo', texte: 'Une corde tendue relie le haut de la tour de guet à un piquet planté dans le sol.', question: 'À quelle hauteur la corde est-elle attachée ?', rep: h, un: 'm', note: `sin ${a}° ${ega(a)} ${nb(t)}`,
      data: [d('c', `La corde mesure ${u(c)}.`), d('a', `Elle fait un angle de ${a}° avec le sol.`), ...inutile('Le guetteur mesure 1,80 m.', 'Le piquet pèse 2 kg.', 'La tour a 3 étages.')],
      fig: vu => tri({ b, h, decor: 'tour', lien: 'corde', lab: { h: '?', c: voir(vu)('c', u(c)), a: voir(vu)('a', `${a}°`) } }),
      etapes: ['On cherche la hauteur du point d’attache. On connaît la longueur de la corde et son angle avec le sol.', `Sur ma figure, le triangle ABC est rectangle en A, avec BC = ${u(c)} et un angle de ${a}° en B. On cherche AC.`, 'Triangle rectangle et un angle connu : j’utilise la trigonométrie, avec le sinus.', `sin ${a}° = AC ÷ BC, donc AC = ${c} × ${nb(t)} = ${nb(h)}.`, `${u(h)}, c’est moins que la corde : c’est possible. Elle est attachée à environ ${u(h)} de haut.`] }; },
    () => { const [p, q, G, H] = pick(OMBRES); return {
      nom: 'L’ombre du sapin', outil: 'thal', texte: 'En plein soleil, Runa plante un bâton vertical à côté du grand sapin.', question: 'Quelle est la hauteur du sapin ?', rep: H, un: 'm',
      data: [d('p', `Le bâton mesure ${u(p)}.`), d('q', `L’ombre du bâton mesure ${u(q)}.`), d('g', `L’ombre du sapin mesure ${u(G)}.`), ...inutile('Le sapin a 80 ans.', 'Il est midi passé.', 'Le bâton pèse 500 g.')],
      fig: vu => ombre({ dP: q, hP: p, dG: Math.min(G, q * 4.5), labels: { hG: '?', hP: voir(vu)('p', u(p)), dP: voir(vu)('q', u(q)), dG: voir(vu)('g', u(G)) } }),
      etapes: ['On cherche la hauteur du sapin. On connaît le bâton, son ombre et l’ombre du sapin.', `Sur ma figure, le bâton est [MN] et le sapin [BC] : MN = ${u(p)}, OM = ${u(q)} et OB = ${u(G)}. On cherche BC.`, 'Le bâton et le sapin sont verticaux, donc parallèles : j’utilise le théorème de Thalès.', `BC ÷ MN = OB ÷ OM = ${nb(G)} ÷ ${nb(q)} = ${nb(G / q)}, donc BC = ${nb(p)} × ${nb(G / q)} = ${nb(H)}.`, `Pour un grand sapin, c’est vraisemblable. Le sapin mesure ${u(H)}.`] }; },
    () => { const [k, n] = pick([[.5, 1 / 2], [.4, 2 / 5], [.6, 3 / 5], [.25, 1 / 4], [.75, 3 / 4]]), SA = pick(k === .4 || k === .6 ? [5, 10] : [4, 8]), AB = pick(k === .4 || k === .6 ? [5, 10, 15] : [8, 12]), SM = SA * n, MN = AB * n; return {
      nom: 'La poutre de la grande salle', outil: 'thal', texte: 'Dans la charpente de la grande salle, S, M, A sont alignés, S, N, B aussi, et la poutre [MN] est parallèle au sol [AB].', question: 'Quelle est la longueur de la poutre [MN] ?', rep: MN, un: 'm',
      data: [d('SM', `SM = ${u(SM)}`), d('SB', `SA = ${u(SA)}`), d('BC', `AB = ${u(AB)}`), ...inutile('Le toit a deux pentes.', 'La poutre pèse 90 kg.', 'La salle accueille 50 guerriers.')],
      fig: vu => poutre(k, { MN: '?', SM: voir(vu)('SM', u(SM)), SB: voir(vu)('SB', u(SA)), BC: voir(vu)('BC', u(AB)) }),
      etapes: ['On cherche la longueur de la poutre [MN]. On connaît SM, SA et AB.', `Sur ma figure, M est sur [SA] et N sur [SB], avec SM = ${u(SM)}, SA = ${u(SA)} et AB = ${u(AB)}.`, 'Les droites (MN) et (AB) sont parallèles : j’utilise le théorème de Thalès.', `MN ÷ AB = SM ÷ SA = ${nb(SM)} ÷ ${SA} = ${nb(k)}, donc MN = ${nb(k)} × ${AB} = ${nb(MN)}.`, `${u(MN)}, c’est plus court que AB : c’est possible. La poutre mesure ${u(MN)}.`] }; }
  ];
  /* [bâton, ombre du bâton, ombre du sapin, hauteur du sapin] */
  const OMBRES = [[1, 2, 14, 7], [1.2, .8, 6, 9], [1.5, 2, 12, 9], [1, 1.5, 12, 8], [2, 3, 15, 10], [1.5, 1, 8, 12], [1, 2, 20, 10], [2, 1, 6, 12]];
  /* [distance œil-miroir, hauteur de l'œil, distance miroir-sapin, hauteur du sapin] */
  const MIROIRS = [[1.2, 1.5, 8, 10], [2, 1.5, 8, 6], [1, 1.5, 6, 9], [2, 1.6, 10, 8], [1.5, 1.5, 11, 11], [2, 1.5, 16, 12], [1, 1.6, 5, 8]];

  const LIT = [
    () => { const x = rand(3, 12), a = rand(2, 8), P = 4 * x + 2 * a; return {
      nom: 'L’enclos des moutons', img: 'mouton', texte: 'Olaf construit un enclos rectangulaire.', question: 'Quelle est la largeur de l’enclos ?', rep: x, un: 'm', inconnue: 'la largeur, en mètres',
      data: [d('p', `Le périmètre est de ${u(P)}.`), d('l', `La longueur fait ${u(a)} de plus que la largeur.`), ...inutile('Il y aura 12 moutons.', 'Les pieux mesurent 1,50 m.', 'L’enclos est à 200 m du village.')],
      eq: `2x + 2(x + ${a}) = ${P}`, fausses: [`x + (x + ${a}) = ${P}`, `x(x + ${a}) = ${P}`, `2x + ${a} = ${P}`],
      fig: vu => enclos({ l: 'x', L: voir(vu)('l', `x + ${a}`), centre: voir(vu)('p', `périmètre ${u(P)}`), W: 220, H: 110 }), calc: `4x + ${2 * a} = ${P}, donc 4x = ${4 * x} et x = ${x}`, fin: `Vérification : 2 × ${x} + 2 × ${x + a} = ${P}. La largeur est ${u(x)} et la longueur ${u(x + a)}.` }; },
    () => { const x = rand(5, 12), k = pick([2, 3]), n = rand(2, 6), S = (k + 1) * x + 2 * n; return {
      nom: 'Les âges', img: 'viking', texte: 'Freya est la grande sœur de Leif.', question: 'Quel est l’âge de Leif aujourd’hui ?', rep: x, un: 'ans', inconnue: 'l’âge de Leif aujourd’hui, en années',
      data: [d('k', `Freya a ${k} fois l’âge de Leif.`), d('s', `Dans ${n} ans, la somme de leurs âges sera ${S} ans.`), ...inutile('Leif mesure 1,40 m.', 'Leur père a 41 ans.', 'Freya a deux chèvres.')],
      eq: `(x + ${n}) + (${k}x + ${n}) = ${S}`, fausses: [`x + ${k}x = ${S}`, `x + ${k}x + ${n} = ${S}`, `${k}(x + ${n}) = ${S}`],
      fig: vu => { const s = !vu || vu.has('s'), f = !vu || vu.has('k'); return barres([['Leif', [['x', 3], ...(s ? [[`${n}`, 1.4]] : [])]], ['Freya', [...(f ? Array.from({ length: k }, () => ['x', 3]) : [['', 6]]), ...(s ? [[`${n}`, 1.4]] : [])]]], s ? u(S, 'ans') : ''); }, calc: `${k + 1}x + ${2 * n} = ${S}, donc ${k + 1}x = ${(k + 1) * x} et x = ${x}`, fin: `Vérification : ${x + n} + ${k * x + n} = ${S}. Leif a ${x} ans et Freya ${k * x} ans.` }; },
    () => { const x = rand(4, 15), a = rand(2, 9), S = 4 * x + a; return {
      nom: 'Le partage du butin', img: 'coffre', texte: 'Trois Vikings se partagent un coffre de pièces d’or.', question: 'Combien de pièces reçoit Sven ?', rep: x, un: 'pièces', inconnue: 'le nombre de pièces de Sven',
      data: [d('s', `Le coffre contient ${S} pièces.`), d('r', 'Runa reçoit le double de Sven.'), d('o', `Olaf reçoit ${a} pièces de plus que Sven.`), ...inutile('Le coffre pèse 30 kg.', 'Le voyage a duré 9 jours.', 'La clé est en bronze.')],
      eq: `x + 2x + (x + ${a}) = ${S}`, fausses: [`x + 2x + ${a} = ${S}`, `x + 2x + ${a}x = ${S}`, `2x + (x + ${a}) = ${S}`],
      fig: vu => { const v = voir(vu); return barres([['Sven', [['x', 3]]], ['Runa', v('r', 1) ? [['x', 3], ['x', 3]] : [['', 6]]], ['Olaf', v('o', 1) ? [['x', 3], [`${a}`, 1.6]] : [['', 4.6]]]], v('s', `${S} pièces`)); }, calc: `4x + ${a} = ${S}, donc 4x = ${4 * x} et x = ${x}`, fin: `Vérification : ${x} + ${2 * x} + ${x + a} = ${S}. Sven reçoit ${x} pièces.` }; },
    () => { const x = rand(4, 16), n = x + rand(4, 14), S = n + x; return {
      nom: 'La bourse du marchand', img: 'coffre', texte: 'Une bourse ne contient que des pièces de 1 couronne et de 2 couronnes.', question: 'Combien y a‑t‑il de pièces de 2 couronnes ?', rep: x, un: 'pièces', inconnue: 'le nombre de pièces de 2 couronnes',
      data: [d('n', `La bourse contient ${n} pièces.`), d('s', `Le total est de ${S} couronnes.`), ...inutile('La bourse est en cuir.', 'Le marchand vend du poisson.', 'Le marché dure 3 jours.')],
      eq: `2x + (${n} − x) = ${S}`, fausses: [`2x + ${n} = ${S}`, `2x + x = ${S}`, `x + (${n} − x) = ${S}`],
      fig: vu => { const v = voir(vu); return barres([['de 2', [['x', 4]]], ['de 1', [[v('n', `${n} − x`), 5]]]], v('n', `${n} pièces`) + (v('n', 1) && v('s', 1) ? ', ' : '') + v('s', `${S} cour.`)); }, calc: `x + ${n} = ${S}, donc x = ${x}`, fin: `Vérification : ${x} × 2 + ${n - x} × 1 = ${S}. Il y a ${x} pièces de 2 couronnes.` }; },
    () => { const x = rand(8, 40), S = 3 * x + 3; return {
      nom: 'Les trois drakkars', img: 'drakkar', texte: 'Trois drakkars partent en mer. On compte les rameurs de chaque bateau.', question: 'Combien de rameurs a le plus petit drakkar ?', rep: x, un: 'rameurs', inconnue: 'le nombre de rameurs du plus petit drakkar',
      data: [d('c', 'Les trois nombres sont des entiers consécutifs.'), d('s', `Il y a ${S} rameurs en tout.`), ...inutile('Les voiles sont rouges.', 'Le voyage dure 5 jours.', 'Chaque rame mesure 4 m.')],
      eq: `x + (x + 1) + (x + 2) = ${S}`, fausses: [`x + 1 + 2 = ${S}`, `3x = ${S}`, `x(x + 1)(x + 2) = ${S}`],
      fig: vu => { const c = !vu || vu.has('c'); return barres([['1er', [['x', 5]]], ['2e', c ? [['x', 5], ['1', .9]] : [['', 5.9]]], ['3e', c ? [['x', 5], ['2', 1.5]] : [['', 6.5]]]], voir(vu)('s', `${S} rameurs`)); }, calc: `3x + 3 = ${S}, donc 3x = ${3 * x} et x = ${x}`, fin: `Vérification : ${x} + ${x + 1} + ${x + 2} = ${S}. Le plus petit drakkar a ${x} rameurs.` }; }
  ].map(f => () => { const p = f(); return { ...p, outil: 'equa', etapes: [`On cherche ${p.inconnue.replace(/, en .*/, '')}. Je repère les données utiles : ${p.data.filter(x => x.ok).map(x => x.t.replace(/\.$/, '')).join(' ; ')}.`, `Je fais un schéma et je choisis une inconnue : x est ${p.inconnue}.`, `L’énoncé relie x à des nombres connus : j’écris une équation, ${p.eq}.`, `Je résous : ${p.calc}.`, p.fin] }; });

  /* Tirage sans répétition dans une liste de générateurs */
  const sac = gens => { let s = []; return () => { if (!s.length) s = shuffle(gens); return s.pop()(); }; };

  MJ.Vik = { nb, u, num, mot, vraiFaux, ang, OUTILS, NOMS_OUTILS, trouOutil, tri, miroir, cable, enclos, barres, ombre, poutre, GEO, LIT, PYTH, TAN, SIN, COS, OMBRES, MIROIRS, ega, sac, sx };

  const C = {};

  /* ================= Glisser-déposer : quel outil ? ================= */
  C.triCategories = [
    { id: 'pyth', label: 'Pythagore', hint: '2 longueurs connues' },
    { id: 'trigo', label: 'Trigonométrie', hint: 'un angle aigu' },
    { id: 'thal', label: 'Thalès', hint: 'des parallèles' },
    { id: 'equa', label: 'Équation', hint: 'un nombre inconnu' }
  ];
  const carte = (fig, t) => `<span class="vk-piece">${fig || ''}<small>${t}</small></span>`;
  const mini = o => tri({ n: ['', '', ''], fs: 30, classe: 'vk-mini', ...o });
  const TRI = {
    pyth: [
      () => { const [b, h, c] = pick(PYTH); return [carte(mini({ b, h, decor: 'tour', lien: 'echelle', lab: { b: u(b), h: '?', c: u(c) } }), 'Hauteur atteinte ?'), 'triangle rectangle, deux longueurs connues, on cherche la troisième']; },
      () => { const [b, h, c] = pick(PYTH); return [carte(mini({ b, h, decor: 'mat', lien: 'corde', lab: { b: u(b), h: u(h), c: '?' } }), 'Longueur de la corde ?'), 'triangle rectangle, deux longueurs connues, on cherche la troisième']; },
      () => { const [a, b, c] = pick(PYTH); return [carte('', `Un rectangle mesure ${u(b)} sur ${u(a)}. Longueur de sa diagonale ?`), 'la diagonale partage le rectangle en deux triangles rectangles, avec deux côtés connus']; },
      () => { const [a, b, c] = pick(PYTH); return [carte('', `Un triangle a pour côtés ${a} m, ${b} m et ${c} m. Est-il rectangle ?`), 'pour prouver qu’un triangle est rectangle, on utilise la réciproque de Pythagore']; }
    ],
    trigo: [
      () => { const a = pick([30, 40, 50]); return [carte(mini({ b: Math.cos(a / 57.3), h: Math.sin(a / 57.3), decor: 'tour', lien: 'echelle', lab: { c: u(pick([5, 6, 8])), h: '?', a: `${a}°` } }), 'Hauteur atteinte ?'), 'un angle aigu et une longueur connus']; },
      () => { const a = pick([30, 35, 40]); return [carte(mini({ b: 1, h: Math.tan(a / 57.3), decor: 'falaise', lien: 'vue', lab: { b: u(pick([20, 50, 100])), h: '?', a: `${a}°` } }), 'Hauteur de la falaise ?'), 'un angle aigu et une longueur connus']; },
      () => [carte(mini({ b: 4, h: 3, lien: 'planche', lab: { h: u(pick([1, 2])), c: u(pick([4, 5])), a: '?' } }), 'Mesure de l’angle ?'), 'on cherche un angle aigu dans un triangle rectangle'],
      () => { const a = pick([50, 60, 65]); return [carte('', `Une échelle de ${pick([5, 6, 8])} m fait un angle de ${a}° avec le sol. À quelle distance du mur est son pied ?`), 'un angle aigu et l’hypoténuse connus']; }
    ],
    thal: [
      () => [carte(ombre({ dP: 2, hP: 1.5, dG: 7, labels: { hP: '1 m', hG: '?', dP: '2 m', dG: u(pick([14, 16, 20])) }, noms: {} }, 'vk-mini'), 'Hauteur du sapin ?'), 'le bâton et le sapin sont parallèles'],
      () => { const k = pick([.4, .5, .6]); return [carte(poutre(k, { SM: u(10 * k), SB: '10 m', BC: '8 m', MN: '?' }, 'vk-mini'), '(MN) // (AB) : longueur MN ?'), 'deux droites parallèles coupent deux droites sécantes']; },
      () => [carte('', `Dans le triangle SAB, M est sur [SA], N est sur [SB] et (MN) // (AB). On connaît SM, SA et AB. MN ?`), 'deux droites parallèles coupent deux droites sécantes'],
      () => [carte('', 'S, M, A sont alignés, S, N, B aussi. On connaît SM, SA, SN et SB. (MN) et (AB) sont-elles parallèles ?'), 'pour prouver que deux droites sont parallèles, on utilise la réciproque de Thalès']
    ],
    equa: [
      () => [carte('', `Trois entiers consécutifs ont pour somme ${3 * rand(9, 60) + 3}. Quels sont-ils ?`), 'on appelle x le plus petit et on traduit l’énoncé'],
      () => [carte('', `Un rectangle a un périmètre de 34 m. Sa longueur fait ${pick([5, 3, 7])} m de plus que sa largeur. Dimensions ?`), 'on appelle x la largeur et on écrit le périmètre'],
      () => [carte('', `Freya a 3 fois l’âge de Leif. Dans 5 ans, la somme de leurs âges sera ${4 * rand(5, 10) + 10} ans. Âges ?`), 'on appelle x l’âge de Leif et on traduit l’énoncé'],
      () => [carte('', `Une bourse de ${pick([38, 40, 30])} pièces de 1 et 2 couronnes vaut ${pick([53, 55, 58])} couronnes. Combien de chaque ?`), 'on appelle x le nombre de pièces de 2 couronnes'],
      () => [carte('', 'Louer une barque : 5 couronnes par jour, ou 12 couronnes puis 2 par jour. Pour combien de jours est-ce le même prix ?'), 'on appelle x le nombre de jours et on compare les deux prix']
    ]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(TRI).forEach(cat => shuffle(TRI[cat]).slice(0, count / 4).forEach(f => { const [html, why] = f(); items.push({ cat, html, why }); }));
    return shuffle(items);
  };
  C.triExplain = it => `${OUTILS[it.cat].nom} : ${it.why}.`;
  C.triTextes = {
    titre: 'Outils bien rangés !', parfait: 'Aucune erreur : tu as la main sûre d’un maître charpentier !', reste: 'Problèmes', unite: 'problème',
    consigne: 'Ne calcule rien ! Demande-toi seulement quel outil relie ce que tu sais à ce que tu cherches, et glisse le problème sur le bon bouclier.', choisir: 'Choisis maintenant un bouclier.', rate: 'Pas ce bouclier !', nomCible: 'Bouclier'
  };

  /* ================= Dominos : des petits problèmes qui ont la même réponse ================= */
  const dTri = (b, h, c, x) => ({ html: `<span class="vk-dom">${tri({ b, h, n: ['', '', ''], fs: 58, classe: 'vk-dom-fig', lab: { b: x === 'b' ? '?' : `${b}`, h: x === 'h' ? '?' : `${h}`, c: x === 'c' ? '?' : `${c}` } })}</span>`, pic: true });
  const dAng = v => { const [b, h] = [Math.cos(Math.PI / 6), .5]; return { html: `<span class="vk-dom">${tri({ b, h, n: ['', '', ''], fs: 48, classe: 'vk-dom-fig', lab: { h: '?', c: `${2 * v}`, a: '30°' } })}</span>`, pic: true }; };
  const dTxt = t => ({ html: `<span class="vk-dom vk-dom-txt"><span>${t}</span></span>` });
  const dNb = v => ({ html: `<span class="vk-dom vk-dom-nb">${v}</span>` });
  const dEq = v => { const a = rand(2, 4), b = rand(1, 9); return dTxt(pick([`${a}x + ${b} = ${a * v + b}`, `${a}x − ${b} = ${a * v - b}`, `x + (x + ${b}) = ${2 * v + b}`])); };
  const dTh = v => { const [p, q] = pick([[1, 2], [1, 3], [2, 1], [1, 4]].filter(([p]) => v % p === 0)); return dTxt(`<span class="vk-colle">${frac('?', v * q / p)} = ${frac(p, q)}</span>`); };
  const VALS = { 3: [[3, 4, 5, 'b']], 4: [[3, 4, 5, 'h']], 5: [[3, 4, 5, 'c'], [5, 12, 13, 'b']], 6: [[6, 8, 10, 'b']], 8: [[6, 8, 10, 'h'], [8, 15, 17, 'b']], 9: [[9, 12, 15, 'b']], 10: [[6, 8, 10, 'c']], 12: [[5, 12, 13, 'h'], [9, 12, 15, 'h']], 13: [[5, 12, 13, 'c']], 15: [[9, 12, 15, 'c'], [8, 15, 17, 'h']], 16: [[12, 16, 20, 'h']], 17: [[8, 15, 17, 'c']], 20: [[12, 16, 20, 'c']] };
  const ecrit = v => { const f = Math.random() < .7 ? dTri(...pick(VALS[v])) : dAng(v); return [f, ...shuffle([dEq(v), dTh(v), dNb(v)]).slice(0, 2)]; };
  C.dominos = function (n = 8, intrus = 2) {
    const L = shuffle(Object.keys(VALS).map(Number)), ch = L.slice(0, n + 2), autres = L.slice(n + 2, n + 2 + intrus), W = ch.map(ecrit), dominos = [];
    for (let i = 0; i <= n; i++) dominos.push({ g: W[i][i === 0 ? 1 : 1 + (i % 2)], d: W[i + 1][0], vg: ch[i], vd: ch[i + 1] });
    const pieges = autres.map(v => { const cible = pick(ch.slice(2)); return { g: ecrit(v)[1], d: ecrit(cible)[0], vg: v, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: n };
  };
  C.dominosTextes = {
    consigne: 'Chaque moitié cache un nombre : le côté « ? » du triangle rectangle (longueurs en mètres), la solution d’une équation, un rapport de Thalès… Accroche les moitiés qui donnent le même nombre. Rappel : sin 30° = 0,5.',
    faux: 'Ces deux moitiés ne donnent pas le même nombre. Triangle rectangle : Pythagore, ou sin 30° = 0,5 si l’angle est marqué.'
  };

  /* ================= Bulles : questions de tout le chapitre ================= */
  const b = t => { const n = String(t).replace(/<[^>]*>/g, '').length; return `<span class="vk-bul${n > 11 ? ' vk-tres-long' : n > 8 ? ' vk-long' : ''}">${t}</span>`; };
  const choix = (bon, faux) => { const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }]; for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } } return shuffle(out); };
  const q = (t, bon, faux, why) => ({ q: t, why, choices: choix(bon, faux) });
  const autresOutils = k => NOMS_OUTILS.filter(n => n !== OUTILS[k].nom);
  const outilQ = (t, k) => q(`${t}<br><small>quel outil ?</small>`, OUTILS[k].nom, autresOutils(k), `${OUTILS[k].nom} : ${OUTILS[k].quand}.`);
  const QB = [
    () => outilQ('Triangle rectangle, 2 côtés connus', 'pyth'),
    () => outilQ('Triangle rectangle, 1 angle, 1 côté', 'trigo'),
    () => outilQ('2 parallèles, 2 sécantes', 'thal'),
    () => outilQ(`La somme de 3 entiers qui se suivent est ${pick([30, 171, 60])}`, 'equa'),
    () => { const [x, y, c] = pick(PYTH); return q(`Côtés de l’angle droit : ${x} et ${y}<br><small>hypoténuse ?</small>`, c, [x + y, c + 1, c - 1, c + 2], `${x}² + ${y}² = ${x * x + y * y} = ${c}².`); },
    () => { const [x, y, c] = pick(PYTH); return q(`Hypoténuse ${c}, un côté ${x}<br><small>l’autre côté ?</small>`, y, [c - x, y + 1, y - 1, c + x], `${c}² − ${x}² = ${y * y} = ${y}².`); },
    () => { const h = pick([10, 8, 12, 20, 6]); return q(`Hypoténuse ${h}, angle 30°<br><small>côté opposé ? (sin 30° = 0,5)</small>`, h / 2, [h * 2, h, h - 3, h + 5], `${h} × sin 30° = ${h} × 0,5 = ${h / 2}.`); },
    () => { const [n, d1, d2] = pick([['cos', 'adjacent', 'hypoténuse'], ['sin', 'opposé', 'hypoténuse'], ['tan', 'opposé', 'adjacent']]); const L = [['adjacent', 'hypoténuse'], ['opposé', 'hypoténuse'], ['opposé', 'adjacent'], ['hypoténuse', 'opposé']]; return q(`${n} = ?`, frac(d1, d2), L.filter(([p, r]) => p !== d1 || r !== d2).map(([p, r]) => frac(p, r)), `${n} = ${d1} ÷ ${d2} (CAH, SOH, TOA).`); },
    () => { const k = pick([2, 3, 4]), m = rand(2, 5); return q(`AM/AB = 1/${k} et BC = ${k * m}<br><small>MN ? ((MN) // (BC))</small>`, m, [k * k * m, k * m - k, m + 2, k * m + k], `MN = ${k * m} ÷ ${k} = ${m}.`); },
    () => { const [p, s, G, H] = pick(OMBRES); return q(`Bâton ${nb(p)} m, ombre ${nb(s)} m<br><small>ombre du sapin ${G} m : hauteur ?</small>`, u(H), [u(H + 2), u(G), u(H * 2), u(H - 3)], `${G} ÷ ${nb(s)} = ${nb(G / s)}, et ${nb(p)} × ${nb(G / s)} = ${H} m.`); },
    () => { const x = rand(3, 12), a = rand(1, 9); return q(`Le double d’un nombre plus ${a}<br><small>vaut ${2 * x + a}. Le nombre ?</small>`, x, [x + a, 2 * x, x + 1, x - 2], `2x + ${a} = ${2 * x + a}, donc 2x = ${2 * x} et x = ${x}.`); },
    () => { const x = rand(5, 30); return q(`3 entiers consécutifs, somme ${3 * x + 3}<br><small>le plus petit ?</small>`, x, [x + 1, x + 2, x - 1, x + 3], `3x + 3 = ${3 * x + 3}, donc x = ${x}.`); },
    () => { const c = pick([5, 6, 7, 8, 9, 12]); return q(`Périmètre d’un carré : ${u(4 * c)}<br><small>côté ?</small>`, u(c), [u(2 * c), u(c + 2), u(c - 1), u(16 * c)], `4x = ${4 * c}, donc x = ${c}.`); },
    () => q('Pour prouver que 2 droites<br><small>sont parallèles :</small>', 'réciproque de Thalès', ['réciproque de Pythagore', 'théorème de Thalès', 'cosinus'], 'La réciproque de Thalès (ou sa contraposée si elles ne le sont pas).'),
    () => q('Pour prouver qu’un triangle<br><small>est rectangle :</small>', 'réciproque de Pythagore', ['réciproque de Thalès', 'théorème de Pythagore', 'sinus'], 'La réciproque de Pythagore.'),
    () => { const [t, r, f] = pick([['Relire, repérer la question', 'comprendre', ['calculer', 'conclure', 'schématiser']], ['Faire une figure codée', 'schématiser', ['comprendre', 'calculer', 'conclure']], ['Le résultat est-il vraisemblable ?', 'contrôler', ['schématiser', 'comprendre', 'choisir']]]); return q(`${t}<br><small>quelle étape ?</small>`, r, f, `C’est l’étape « ${r} ».`); }
  ];
  C.bubbleQuestion = sac(QB);
  C.bullesTextes = {
    titre: 'Les bulles du fjord', intro: 'Une question s’affiche en haut. Fais tourner la catapulte et vise la bulle qui porte la bonne réponse.',
    feu: '🪨 À la catapulte !', perdu: 'La catapulte est cassée !', fini: 'Le soleil se couche sur le fjord !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch19'] = C;
})(window.MJ);
