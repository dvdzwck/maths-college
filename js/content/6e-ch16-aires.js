/* Contenu du chapitre 16 de 6e « Aires et périmètres » (univers « Le Village des cabanes perchées »).
   Ce fichier contient :
   - MJ.Cab : figures à l'échelle en planches ou sur quadrillage (rectangles, figures en L, escaliers, plancher percé d'une trappe,
     terrasse à deux demi-cercles), aire et périmètre calculés d'après les sommets, figures de carreaux du duel,
     tableau de conversion des aires, panneau de réponses tapées à deux essais ;
   - le jeu de tri et les questions du jeu de bulles.
   Les nombres tapés, leurs unités et la valeur approchée de π × d viennent de MJ.Aire (js/content/5e-ch08-aires.js, chargé avant).
   Source : la leçon de David « [cours]Aires et perimetres », sa fiche d'exercices et ses questions flash
   (Drive, Mes cours de collège, 6e, chapitre 16). Les calculs restent faisables de tête. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const { fmt, arr, v } = MJ.Aire;
  const INK = '#3b2a1a';

  /* ================= Figures =================
     Un polygone est une liste de sommets [x, y] en unités de longueur (y vers le bas), dans le sens des aiguilles d'une montre. */
  const rect = (L, l) => [[0, 0], [L, 0], [L, l], [0, l]];
  /* Figure en L : rectangle L × H privé d'un coin a × b en haut à droite */
  const elle = (L, H, a, b) => [[0, 0], [L - a, 0], [L - a, b], [L, b], [L, H], [0, H]];
  /* Escalier de n marches carrées de côté s */
  const escalier = (n, s) => { const p = [[0, 0]]; for (let i = 1; i <= n; i++) p.push([i * s, (i - 1) * s], [i * s, i * s]); p.push([0, n * s]); return p; };
  const cotes = pts => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return arr(Math.hypot(q[0] - p[0], q[1] - p[1])); });
  const perimetre = pts => arr(cotes(pts).reduce((a, b) => a + b, 0));
  const aire = pts => arr(Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2);

  const MOTIF = `<defs><pattern id="cbPlanches" width="46" height="16" patternUnits="userSpaceOnUse"><rect width="46" height="16" fill="#e3b277"/><path d="M0 .8 H46 M12 0 V8 M35 8 V16 M0 8.4 H46" stroke="#b98348" stroke-width="1.4"/></pattern></defs>`;
  const tx = (x, y, t, fs, a = 'middle', c = INK) => `<text x="${x}" y="${y}" text-anchor="${a}" class="cb-lab" font-size="${fs}" fill="${c}">${t}</text>`;

  /* fig(pts, { labels: un texte par côté ('' : rien), w, h (taille maximale du dessin), grille, fond, trou: { x, y, L, l, lab: [L, l] },
     guirlande (ampoules sur le contour), traits: [[x1, y1, x2, y2, id]…], pieces: [{ pts, c, n }], aria, classe }) */
  function fig(pts, o = {}) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), W = Math.max(...xs), H = Math.max(...ys);
    const e = o.echelle || Math.min((o.w || 260) / W, (o.h || 180) / H), fs = o.fs || 17;
    const P = pts.map(([x, y]) => [x * e, y * e]), d = l => `M${l.map(p => p.map(n => arr(n, 2)).join(' ')).join(' L')} Z`;
    let s = MOTIF + `<path d="${d(P)}" fill="${o.fond || 'url(#cbPlanches)'}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
    (o.pieces || []).forEach(p => {
      const q = p.pts.map(([x, y]) => [x * e, y * e]), cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2;
      s += `<path class="cb-piece" d="${d(q)}" fill="${p.c}" fill-opacity=".72" stroke="${INK}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="14" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${tx(cx, cy + 6, p.n, 18)}`;
    });
    if (o.grille) {
      let g = '';
      for (let x = 0; x <= W; x++) g += `M${x * e} 0 V${H * e} `;
      for (let y = 0; y <= H; y++) g += `M0 ${y * e} H${W * e} `;
      s = MOTIF + `<path d="${d(P)}" fill="${o.fond || '#f0b95f'}"/><path d="${g}" stroke="#8f8a78" stroke-width="1.2" fill="none"/><path d="${d(P)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    }
    if (o.trou) {
      const t = o.trou, x = t.x * e, y = t.y * e, w = t.L * e, l = t.l * e;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${l}" fill="#5c8f5a" stroke="${INK}" stroke-width="3"/>`;
      if (t.lab) s += tx(x + w / 2, y - 6, t.lab[0], fs) + tx(x + w + 6, y + l / 2 + 6, t.lab[1], fs, 'start');
    }
    (o.traits || []).forEach(([x1, y1, x2, y2, id]) => {
      s += `<g class="cb-trait" data-coupe="${id}"><path d="M${x1 * e} ${y1 * e} L${x2 * e} ${y2 * e}" stroke="transparent" stroke-width="30"/><path class="cb-trait-l" d="M${x1 * e} ${y1 * e} L${x2 * e} ${y2 * e}" stroke="#c22f2f" stroke-width="4" stroke-dasharray="8 6"/></g>`;
    });
    if (o.guirlande) s += ampoules(P);
    if (o.labels) P.forEach((p, i) => {
      const t = o.labels[i], q = P[(i + 1) % P.length];
      if (!t) return;
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / L, ny = -(q[0] - p[0]) / L, r = o.guirlande ? 15 : 9;
      const a = Math.abs(nx) > .6 ? (nx > 0 ? 'start' : 'end') : 'middle';
      s += tx((p[0] + q[0]) / 2 + nx * r, (p[1] + q[1]) / 2 + ny * r + (a !== 'middle' ? fs * .35 : ny > 0 ? fs * .75 : 0), t, fs, a);
    });
    const ml = o.labels ? 62 : 8, mh = o.labels ? 34 : 8;
    return `<svg class="cb-fig ${o.classe || ''}" viewBox="${-ml} ${-mh} ${arr(W * e + 2 * ml, 1)} ${arr(H * e + 2 * mh, 1)}" style="max-width:${Math.round(W * e + 2 * ml)}px" role="img" aria-label="${o.aria || 'Figure'}">${s}</svg>`;
  }
  /* Ampoules régulièrement espacées sur un contour ; elles s'allument l'une après l'autre avec la classe « cb-allume » */
  const ampoule = (x, y, i) => `<circle class="cb-ampoule" cx="${arr(x, 1)}" cy="${arr(y, 1)}" r="5" style="transition-delay:${i * 28}ms"/>`;
  function ampoules(P) {
    const l = [];
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 17));
      for (let k = 0; k < n; k++) l.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]);
    });
    return l.map((p, i) => ampoule(...p, i)).join('');
  }
  /* Terrasse : un rectangle L × d avec un demi-cercle de diamètre d à chaque bout */
  function piste(L, d, u = 'm', o = {}) {
    const e = Math.min(200 / L, 110 / d), w = L * e, D = d * e, r = D / 2, l = [], nl = Math.round(w / 17), na = Math.round(Math.PI * r / 17);
    for (let k = 0; k < nl; k++) l.push([w * k / nl, 0]);
    for (let k = 0; k < na; k++) { const a = -Math.PI / 2 + Math.PI * k / na; l.push([w + r * Math.cos(a), r + r * Math.sin(a)]); }
    for (let k = 0; k < nl; k++) l.push([w - w * k / nl, D]);
    for (let k = 0; k < na; k++) { const a = Math.PI / 2 + Math.PI * k / na; l.push([r * Math.cos(a), r + r * Math.sin(a)]); }
    return `<svg class="cb-fig" viewBox="${-r - 14} -32 ${w + D + 28} ${D + 64}" style="max-width:${Math.round(w + D + 28)}px" role="img" aria-label="Rectangle de ${fmt(L)} ${u} de long, avec un demi-cercle de diamètre ${fmt(d)} ${u} à chaque bout">${MOTIF}
      <path d="M0 0 H${w} A${r} ${r} 0 0 1 ${w} ${D} H0 A${r} ${r} 0 0 1 0 0 Z" fill="url(#cbPlanches)" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0 0 V${D} M${w} 0 V${D}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 5"/><rect x="6" y="${r - 13}" width="66" height="26" rx="6" fill="#fff8e6"/>${tx(39, r + 6, `${fmt(d)} ${u}`, 17)}
      ${o.guirlande === false ? '' : l.map((p, i) => ampoule(...p, i)).join('')}${tx(w / 2, -14, `${fmt(L)} ${u}`, 17)}${tx(w / 2, D + 26, `${fmt(L)} ${u}`, 17)}</svg>`;
  }

  /* ================= Figures de carreaux (jeu du duel) ================= */
  const VOIS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const cle = (x, y) => `${x},${y}`;
  /* Tire une figure de n carreaux d'un seul morceau et sans trou, dans une boîte de 5 × 4 */
  function carreaux(n) {
    for (;;) {
      const S = new Set([cle(rand(1, 3), rand(1, 2))]);
      while (S.size < n) {
        const [x, y] = pick([...S]).split(',').map(Number), [dx, dy] = pick(VOIS), X = x + dx, Y = y + dy;
        if (X >= 0 && X < 5 && Y >= 0 && Y < 4) S.add(cle(X, Y));
      }
      const dehors = new Set(['-1,-1']), file = [[-1, -1]];
      while (file.length) { const [x, y] = file.pop(); VOIS.forEach(([dx, dy]) => { const X = x + dx, Y = y + dy, k = cle(X, Y); if (X >= -1 && X <= 5 && Y >= -1 && Y <= 4 && !S.has(k) && !dehors.has(k)) { dehors.add(k); file.push([X, Y]); } }); }
      if (dehors.size + S.size === 42) return [...S].map(k => k.split(',').map(Number));
    }
  }
  const bords = C => { const S = new Set(C.map(([x, y]) => cle(x, y))); return C.flatMap(([x, y]) => VOIS.filter(([dx, dy]) => !S.has(cle(x + dx, y + dy))).map(([dx, dy]) => [x, y, dx, dy])); };
  const mesures = C => ({ aire: C.length, perimetre: bords(C).length });
  /* Dessin : montre = 'perimetre' (contour rouge) ou 'aire' (carreaux numérotés) pour la correction */
  function dessinCarreaux(C, montre) {
    const e = 34, seg = bords(C).map(([x, y, dx, dy]) => (dx ? `M${(x + (dx > 0)) * e} ${y * e} v${e}` : `M${x * e} ${(y + (dy > 0)) * e} h${e}`)).join(' ');
    let g = '';
    for (let x = 0; x <= 5; x++) g += `M${x * e} 0 V${4 * e} `;
    for (let y = 0; y <= 4; y++) g += `M0 ${y * e} H${5 * e} `;
    return `<svg class="cb-carreaux" viewBox="-5 -5 ${5 * e + 10} ${4 * e + 10}" role="img" aria-label="Plancher dessiné sur un quadrillage"><rect width="${5 * e}" height="${4 * e}" fill="#eef7e4"/>${C.map(([x, y]) => `<rect x="${x * e}" y="${y * e}" width="${e}" height="${e}" fill="#e3b277"/>`).join('')}
      <path d="${g}" stroke="#a9a48e" stroke-width="1.3" fill="none"/><path d="${seg}" stroke="${montre === 'perimetre' ? '#c22f2f' : INK}" stroke-width="${montre === 'perimetre' ? 6 : 4}" stroke-linecap="round" fill="none"/>
      ${montre === 'aire' ? [...C].sort((a, b) => a[1] - b[1] || a[0] - b[0]).map(([x, y], i) => tx((x + .5) * e, (y + .5) * e + 6, i + 1, 17)).join('') : ''}</svg>`;
  }
  /* Deux figures à comparer. critere : 'aire' ou 'perimetre' ; issue voulue : 'A', 'B' ou '=' */
  function duel(critere, issue) {
    const autre = critere === 'aire' ? 'perimetre' : 'aire';
    for (let i = 0; ; i++) {
      const A = carreaux(rand(4, 9)), B = carreaux(rand(4, 9)), a = mesures(A), b = mesures(B), d = a[critere] - b[critere];
      if ((d > 0 ? 'A' : d < 0 ? 'B' : '=') !== issue) continue;
      /* le plus souvent, l'autre grandeur mènerait à une autre réponse : il faut vraiment savoir ce qu'on compare */
      if (i < 150 && Math.sign(a[autre] - b[autre]) === Math.sign(d)) continue;
      return { A, B, a, b };
    }
  }

  /* ================= Conversions ================= */
  const UN = ['m²', 'dm²', 'cm²', 'mm²'];
  /* x unités de rang i → rang j */
  const convertir = (x, i, j) => arr(x * 100 ** (j - i), 8);
  /* Tableau de conversion : deux chiffres par colonne ; la virgule éventuelle suit la colonne de l'unité j */
  function tableau(x, i, j) {
    const n = Math.round(convertir(x, i, 3)), ch = String(n).padStart(2 * (3 - Math.min(i, j)) + 1, '0').padStart(8, ' ').split('');
    const fin = 2 * (Math.max(j, x % 1 ? 0 : i) + 1);
    let der = 7; while (der >= fin && ch[der] === '0') der--;
    return `<table class="cb-conv"><tbody><tr>${UN.map((u, k) => `<th colspan="2" class="${k === j ? 'cb-cible' : ''}">${u}</th>`).join('')}</tr>
      <tr>${ch.map((c, k) => `<td class="${k % 2 ? 'cb-fincol' : ''}">${k <= der ? c.trim() : ''}${k === 2 * j + 1 && der > k ? '<b>,</b>' : ''}</td>`).join('')}</tr></tbody></table>`;
  }

  /* ================= Réponses tapées dans un mini-jeu, avec deux essais =================
     saisie(api, { html (trous {0}, {1}…), trous: [{ check, rep }], pourquoi, indice?, verif?() → { ok, msg } en plus des trous,
       bouton?, fin?(juste), rate?() }) → l'élément à poser dans la scène */
  function saisie(api, o) {
    let essais = 0, fait = false;
    const corps = h('div', { class: 'cb-corps', html: o.html.replace(/\{(\d)\}/g, (_, i) => `<input class="q-trou" data-i="${i}" size="5" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Réponse ${+i + 1}">`) });
    const ch = [...corps.querySelectorAll('.q-trou')].sort((a, b) => a.dataset.i - b.dataset.i);
    const bt = h('button', { class: 'btn', type: 'button', onclick: valider }, o.bouton || 'Valider');
    ch.forEach((c, i) => {
      c.addEventListener('input', () => c.classList.remove('ok', 'ko'));
      c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const vide = ch.find(x => !x.value.trim()); vide && vide !== c ? vide.focus() : valider(); } });
    });
    function valider() {
      if (fait || api.fini()) return;
      if (ch.some(c => !c.value.trim())) { api.info.textContent = ch.length > 1 ? 'Complète toutes les cases.' : 'Écris ta réponse dans la case.'; return; }
      const plus = o.verif ? o.verif() : { ok: true };
      if (plus.attente) { api.info.textContent = plus.attente; return; }
      const res = o.trous.map((t, i) => t.check(ch[i].value));
      res.forEach((r, i) => { ch[i].classList.toggle('ok', r.ok); ch[i].classList.toggle('ko', !r.ok); });
      const juste = plus.ok && res.every(r => r.ok);
      if (!juste && !essais++) {
        const m = [plus, ...res].filter(r => !r.ok && r.msg).map(r => r.msg);
        if (o.rate) o.rate();
        return api.essai(m.length ? [...new Set(m)].join(' ') : o.indice || '');
      }
      fait = true; bt.remove();
      ch.forEach((c, i) => { c.readOnly = true; if (!res[i].ok) { c.value = o.trous[i].rep; c.classList.remove('ko'); c.classList.add('corrige'); } });
      juste ? api.bon(o.pourquoi) : api.faux(o.pourquoi);
      if (o.fin) o.fin(juste);
      api.continuer();
    }
    const el = h('div', { class: 'cb-saisie' }, corps, bt);
    /* le curseur n'arrive tout seul que là où il n'ouvre pas de clavier par-dessus la figure */
    if (window.matchMedia && matchMedia('(pointer: fine)').matches) setTimeout(() => ch[0].isConnected && ch[0].focus({ preventScroll: true }), 40);
    return el;
  }

  MJ.Cab = { rect, elle, escalier, cotes, perimetre, aire, fig, piste, carreaux, mesures, dessinCarreaux, duel, UN, convertir, tableau, saisie };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : aire (le plancher) ou périmètre (la barrière) ? ---------- */
  C.triCategories = [
    { id: 'aire', label: 'Aire', hint: 'le plancher : une surface' },
    { id: 'per', label: 'Périmètre', hint: 'la barrière : une longueur' }
  ];
  const TRI = {
    aire: {
      sit: [['Semer du gazon', 'Le gazon recouvre toute la surface'], ['Peindre un mur', 'La peinture recouvre toute la surface'], ['Acheter de la moquette', 'La moquette recouvre le sol'], ['Vernir le plancher', 'Le vernis recouvre toute la surface'], ['Carreler la cuisine', 'Le carrelage recouvre le sol'], ['Bâcher tout le toit', 'La bâche recouvre toute la surface']],
      mes: [['24 m²', 'm² est une unité d’aire'], ['8,5 cm²', 'cm² est une unité d’aire'], ['50 dm²', 'dm² est une unité d’aire']],
      form: [[`${v('L')} × ${v('ℓ')}`, 'C’est la formule de l’aire d’un rectangle'], [`${v('c')} × ${v('c')}`, 'C’est la formule de l’aire d’un carré']]
    },
    per: {
      sit: [['Clôturer un champ', 'La clôture suit le contour'], ['Poser une plinthe autour d’une pièce', 'La plinthe suit le bord de la pièce'], ['Coudre un galon autour d’une nappe', 'Le galon suit le bord de la nappe'], ['Mettre une frise autour d’un cadre', 'La frise suit le contour'], ['Faire le tour du terrain en courant', 'On parcourt la longueur du contour'], ['Installer la barrière de la terrasse', 'La barrière suit le bord']],
      mes: [['24 m', 'm est une unité de longueur'], ['8,5 cm', 'cm est une unité de longueur'], ['3 km', 'km est une unité de longueur']],
      form: [[`4 × ${v('c')}`, 'C’est la formule du périmètre d’un carré'], [`2 × (${v('L')} + ${v('ℓ')})`, 'C’est la formule du périmètre d’un rectangle'], [`π × ${v('d')}`, 'C’est la formule du périmètre d’un cercle']]
    }
  };
  C.triItems = () => shuffle(Object.entries(TRI).flatMap(([cat, g]) => [...shuffle(g.sit).slice(0, 4), pick(g.mes), pick(g.form)].map(([t, why]) => ({ cat, html: `<span class="cb-carte-tri">${t}</span>`, why }))));
  C.triBanque = TRI;
  C.triExplain = it => `${it.why} : c’est ${it.cat === 'aire' ? 'une aire' : 'un périmètre'}.`;
  C.triTextes = {
    titre: 'Le chantier est bien rangé !', parfait: 'Aucune erreur : tu ne confonds plus plancher et barrière !', reste: 'Pancartes', unite: 'pancarte',
    consigne: 'Aire ou périmètre ? Glisse chaque pancarte sur la bonne cabane.', choisir: 'Choisis maintenant une cabane.', rate: 'Pas cette cabane !', nomCible: 'Cabane'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="cb-bul">${s}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const m = x => `${fmt(x)} m`, m2 = x => `${fmt(x)} m²`;
  const RECT = [[4, 3], [5, 3], [6, 4], [7, 3], [8, 2], [10, 4], [9, 2], [6, 5], [7, 5]];
  const QB = [
    () => { const c = pick([2, 3, 5, 6, 7, 8, 9, 10]); return { q: `Périmètre d’un carré<br><small>de côté ${c} m ?</small>`, why: `4 × ${c} = ${4 * c} m.`, choices: choix(m(4 * c), [m2(c * c), m(2 * c), m(4 * c + 4), m(4 + c)]) }; },
    () => { const [L, l] = pick(RECT); return { q: `Périmètre d’un rectangle<br><small>de ${L} m sur ${l} m ?</small>`, why: `2 × (${L} + ${l}) = ${2 * (L + l)} m.`, choices: choix(m(2 * (L + l)), [m(L + l), m2(L * l), m(2 * L + l), m(L + 2 * l)]) }; },
    () => { const c = pick([2, 3, 5, 6, 7, 8, 9, 10]); return { q: `Aire d’un carré<br><small>de côté ${c} m ?</small>`, why: `${c} × ${c} = ${c * c} m².`, choices: choix(m2(c * c), [m(4 * c), m2(2 * c === c * c ? 3 * c : 2 * c), m2(c * c + c), m2(c * c - 1)]) }; },
    () => { const [L, l] = pick(RECT); return { q: `Aire d’un rectangle<br><small>de ${L} m sur ${l} m ?</small>`, why: `${L} × ${l} = ${L * l} m².`, choices: choix(m2(L * l), [m(2 * (L + l)), m2(L + l), m2(L * l + l), m2(L * l - 2)]) }; },
    () => { const c = pick([3, 5, 6, 7, 8, 10]); return { q: `Carré de périmètre ${4 * c} m :<br><small>son côté ?</small>`, why: `${4 * c} ÷ 4 = ${c} m.`, choices: choix(m(c), [m(2 * c), m(c + 1), m(4 * c - 4), m(c + 4)]) }; },
    () => { const c = pick([3, 4, 5, 6, 7, 8, 9, 10]); return { q: `Carré d’aire ${c * c} m² :<br><small>son côté ?</small>`, why: `${c} × ${c} = ${c * c}.`, choices: choix(m(c), [m(c + 1), m(c * c / 2), m(c + 2), m(c - 1)]) }; },
    () => ({ q: 'π vaut environ…', why: 'π ≈ 3,14.', choices: choix('3,14', ['3,41', '31,4', '4,13', '1,34']) }),
    () => { const d = pick([1, 2, 10, 100, 20]); return { q: `Périmètre d’un cercle<br><small>de diamètre ${d} m ?</small>`, why: `π × ${d} ≈ ${fmt(3.14 * d)} m.`, choices: choix(`≈ ${m(3.14 * d)}`, [`≈ ${m(6.28 * d)}`, `≈ ${m(1.57 * d)}`, `≈ ${m(4 * d)}`, `≈ ${m(31.4 * d)}`]) }; },
    () => { const r = pick([1, 5, 10, 50]); return { q: `Périmètre d’un cercle<br><small>de rayon ${r} m ?</small>`, why: `Le diamètre vaut ${2 * r} m : π × ${2 * r} ≈ ${fmt(6.28 * r)} m.`, choices: choix(`≈ ${m(6.28 * r)}`, [`≈ ${m(3.14 * r)}`, `≈ ${m(12.56 * r)}`, `≈ ${m(8 * r)}`]) }; },
    () => { const r = pick([2, 3, 4, 6, 7, 12]); return { q: `Rayon : ${r} cm.<br><small>Le diamètre ?</small>`, why: `Le diamètre est le double du rayon : ${2 * r} cm.`, choices: choix(`${2 * r} cm`, [`${fmt(r / 2)} cm`, `${r + 2 === 2 * r ? 3 * r : r + 2} cm`, `${4 * r} cm`]) }; },
    () => { const k = rand(2, 9), i = pick([0, 1, 2]); return { q: `${k} ${UN[i]} = ? ${UN[i + 1]}`, why: `1 ${UN[i]} = 100 ${UN[i + 1]}.`, choices: choix(fmt(100 * k), [fmt(10 * k), fmt(1000 * k), fmt(k / 100)]) }; },
    () => { const k = rand(2, 9) * 100, i = pick([1, 2, 3]); return { q: `${k} ${UN[i]} = ? ${UN[i - 1]}`, why: `100 ${UN[i]} = 1 ${UN[i - 1]}.`, choices: choix(fmt(k / 100), [fmt(k / 10), fmt(k * 100), fmt(k / 1000)]) }; },
    () => { const [q, bon, why] = pick([['Clôturer un champ :', 'périmètre', 'La clôture suit le contour.'], ['Semer du gazon :', 'aire', 'Le gazon recouvre la surface.'], ['Peindre un mur :', 'aire', 'La peinture recouvre la surface.'], ['Une frise autour d’un cadre :', 'périmètre', 'La frise suit le contour.']]); return { q: `${q}<br><small>que faut-il calculer ?</small>`, why, choices: choix(bon, ['aire', 'périmètre', 'volume']) }; },
    () => { const [q, bon, why] = pick([['Une unité d’aire ?', 'cm²', 'cm² se lit « centimètre carré ».'], ['Une unité de périmètre ?', 'cm', 'Un périmètre est une longueur.']]); return { q, why, choices: choix(bon, bon === 'cm' ? ['cm²', 'm²', 'kg', 'mm²'] : ['cm', 'm', 'kg', 'mm']) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesGens = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Les bulles de la canopée', intro: 'Des bulles montent entre les arbres. Lis la question en haut, puis touche la bonne bulle : Noisette lance un gland !',
    feu: '🌰 Lancer les glands !', perdu: 'Plus un seul gland !', fini: 'La nuit tombe sur la canopée !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch16'] = C;
})(window.MJ);
