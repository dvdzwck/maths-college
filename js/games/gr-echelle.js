/* Mini-jeu « Les défis du chantier » (4e · Pythagore, partie II).
   Échelle, cordage, raccourci, rampe, ficelle : on choisit la bonne égalité (ajouter ou soustraire les carrés), puis on calcule la longueur.
   Série de 8 questions sans chrono, deux essais par étape. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 340, INK = '#1f2f56', BOIS = '#8a5a2b';

  /* chaque scène : le côté cherché ('sol', 'haut' ou 'hyp') et la phrase ; b = au sol, v = vertical, c = hypoténuse */
  const SCENES = {
    echelle: { quoi: ['haut', 'sol', 'hyp'], q: { haut: (b, v, c) => `L’échelle mesure ${c} m et son pied est à ${b} m de la colonne. À quelle hauteur touche-t-elle la colonne ?`, sol: (b, v, c) => `L’échelle mesure ${c} m et touche la colonne à ${v} m de hauteur. À quelle distance de la colonne est son pied ?`, hyp: (b, v) => `L’échelle doit toucher la colonne à ${v} m de hauteur, avec son pied à ${b} m. Quelle longueur d’échelle faut-il ?` } },
    bateau: { quoi: ['hyp', 'haut'], q: { hyp: (b, v) => `Un cordage relie le haut du mât (${v} m) au pont, à ${b} m du mât. Quelle est sa longueur ?`, haut: (b, v, c) => `Un cordage tendu de ${c} m relie le haut du mât au pont, à ${b} m du mât. Quelle est la hauteur du mât ?` } },
    agora: { quoi: ['hyp', 'sol'], q: { hyp: (b, v) => `La place est un rectangle de ${b} m sur ${v} m. Combien mesure le raccourci en diagonale ?`, sol: (b, v, c) => `La place est un rectangle large de ${v} m. Sa diagonale mesure ${c} m. Quelle est sa longueur ?` } },
    ficelle: { quoi: ['haut', 'hyp'], q: { haut: (b, v, c) => `La chouette tient le bout d’une ficelle tendue de ${c} m, juste au-dessus de l’olivier planté à ${b} m de Hypo. À quelle hauteur vole-t-elle ?`, hyp: (b, v) => `La chouette vole à ${v} m de hauteur, juste au-dessus de l’olivier planté à ${b} m de Hypo. Quelle est la longueur de la ficelle ?` } },
    rampe: { quoi: ['hyp', 'sol'], q: { hyp: (b, v) => `Une rampe monte de ${v} m sur une longueur de ${b} m au sol. Combien mesure la rampe ?`, sol: (b, v, c) => `Une rampe de ${c} m permet de monter de ${v} m. Quelle longueur occupe-t-elle au sol ?` } }
  };

  function tirer(scene, quoi = pick(SCENES[scene].quoi), exact = false) {
    const { rac } = MJ.Pyth;
    let [v, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]].filter(t => (scene === 'rampe' || scene === 'agora' ? t[1] > t[0] : scene === 'echelle' || scene === 'bateau' ? t[0] >= t[1] : true)));
    if (exact) { [b, v] = pick([[2, 3], [2, 5], [3, 5], [1, 4]]); if (scene === 'agora' || scene === 'rampe') [b, v] = [v, b]; quoi = 'hyp'; c = Math.sqrt(b * b + v * v); }
    const val = { sol: b, haut: v, hyp: c }, x = val[quoi], S = Math.round(x * x), [p, q] = quoi === 'hyp' ? [b, v] : [c, quoi === 'sol' ? v : b], X = '$x$';
    const E = { scene, quoi, b, v, c, x, S, exact, q: SCENES[scene].q[quoi](b, v, c) }, plus = `${X}² = ${p}² + ${q}²`, moins = `${X}² = ${Math.max(p, q)}² − ${Math.min(p, q)}²`;
    const simple = quoi === 'hyp' ? `${X} = ${p} + ${q}` : `${X} = ${p} − ${q}`;
    E.r1 = [{ html: plus, bon: quoi === 'hyp', indice: '$x$ n’est pas en face de l’angle droit : ce n’est pas l’hypoténuse.' }, { html: moins, bon: quoi !== 'hyp', indice: '$x$ est en face de l’angle droit : c’est l’hypoténuse.' }, { html: simple, bon: false, indice: 'Pythagore parle des carrés des longueurs, pas des longueurs.' }];
    E.calc = `${X}² = ${p * p} ${quoi === 'hyp' ? '+' : '−'} ${q * q} = ${S}`;
    E.bon = exact ? rac(S) : `${x} m`;
    if (exact) E.bon += ' m';
    const faux = exact ? [[`${S} m`, `${S}, c’est $x$². Il faut $x$.`], [`${b + v} m`, 'On ajoute les carrés, pas les longueurs.'], [`${rac(b + v)} m`, 'Relis la valeur de $x$².']]
      : [[S, `${S}, c’est $x$². Il faut $x$.`], [quoi === 'hyp' ? p + q : p - q, 'On calcule avec les carrés, pas avec les longueurs.'], [S / 2, 'La racine carrée n’est pas la moitié.'], [x + 1, `Cherche : ? × ? = ${S}.`], [x - 1, `Cherche : ? × ? = ${S}.`]].map(([y, i]) => [`${String(y).replace('.', ',')} m`, i]);
    const vus = new Set([E.bon]); E.f2 = faux.filter(([y]) => !vus.has(y) && vus.add(y)).slice(0, 3);
    E.why = exact ? `${E.calc}, donc ${X} = ${rac(S)} m (valeur exacte).` : `${E.calc}, et ${x} × ${x} = ${S} : ${X} = ${x} m.`;
    return E;
  }

  function dessin(art, E, fini) {
    const petit = innerWidth < 620, fs = petit ? 36 : 25, f = z => z.toFixed(1), sol = H - 52, r = Math.max(.5, Math.min(1.9, E.v / E.b)), bl = Math.min(330, 218 / r), vl = bl * r;
    const plan = E.scene === 'agora', x1 = W / 2 + bl / 2 + (petit ? 10 : 0), x0 = x1 - bl, P = [x0, sol], D = [x1, sol], T1 = [x1, sol - vl], c = fini ? '#2b8a3e' : '#c2361d';
    const lab = { sol: `${E.b} m`, haut: `${E.v} m`, hyp: `${E.c} m` }; lab[E.quoi] = fini ? E.bon.replace(/<[^>]*>/g, '') : 'x';
    const t = (x, y, s, k) => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" font-size="${s === 'x' ? fs * 1.3 : fs}" fill="${k === E.quoi ? c : INK}" stroke="#fff" stroke-width="7" class="${s === 'x' ? 'ob-nom' : 'ob-mes'}">${s}</text>`;
    const l = (p, q, col, w, plus = '') => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
    const ciel = `<rect width="${W}" height="${H}" fill="#cfeaff"/><path d="M0 ${sol} H${W} V${H} H0 Z" fill="#cdbb7f"/>`, u = [(x1 - x0) / Math.hypot(bl, vl), -vl / Math.hypot(bl, vl)];
    let fond, objet;
    if (E.scene === 'echelle') {
      const n = 7, w = 13; let b = ''; for (let i = 1; i < n; i++) { const m = [P[0] + (T1[0] - P[0]) * i / n, P[1] + (T1[1] - P[1]) * i / n]; b += l([m[0] + u[1] * w, m[1] - u[0] * w], m, BOIS, 5); }
      fond = `${ciel}${art.colonne(x1 + 34, sol, 80, Math.min(sol - 8, vl + 58), 4)}<image href="${art.img.hypo}" x="${petit ? 0 : 24}" y="${sol - 88}" width="78" height="92"/>`; objet = b + l([P[0] + u[1] * w, P[1] - u[0] * w], [T1[0] + u[1] * w, T1[1] - u[0] * w], BOIS, 7) + l(P, T1, BOIS, 7);
    } else if (E.scene === 'bateau') {
      fond = `<rect width="${W}" height="${H}" fill="#cfeaff"/><path d="M0 ${sol + 22} H${W} V${H} H0 Z" fill="#2f7fc4"/><path d="M${x1 + 10} ${sol - vl + 14} H${x1 + 96} Q${x1 + 116} ${sol - vl / 2} ${x1 + 96} ${sol - 30} H${x1 + 10} Z" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M${x0 - 62} ${sol} H${x1 + 120} Q${x1 + 108} ${sol + 46} ${x1 + 60} ${sol + 46} H${x0} Q${x0 - 44} ${sol + 40} ${x0 - 62} ${sol} Z" fill="#c8553d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`; objet = l(D, T1, BOIS, 12) + l(P, T1, '#e0b252', 5);
    } else if (plan) {
      fond = `<rect width="${W}" height="${H}" fill="#b7c178"/><rect x="${f(x0)}" y="${f(sol - vl)}" width="${f(bl)}" height="${f(vl)}" fill="#fbf6e9" stroke="${INK}" stroke-width="5"/>`; objet = l(P, T1, '#c8553d', 6, 'stroke-dasharray="4 13"') + `<image href="${art.img.hypo}" x="${f(x0 - 74)}" y="${sol - 60}" width="64" height="76"/>`;
    } else if (E.scene === 'ficelle') {
      fond = `${ciel}<path d="M${x1 - 5} ${sol} V${sol - 40} h10 V${sol} Z" fill="${BOIS}" stroke="${INK}" stroke-width="3"/><circle cx="${x1}" cy="${sol - 52}" r="26" fill="#7f9b4b" stroke="${INK}" stroke-width="3"/><image href="${art.img.hypo}" x="${f(x0 - 76)}" y="${sol - 88}" width="78" height="92"/>`; objet = l(P, T1, '#8a5a2b', 4) + `<image href="${art.img.chouette}" x="${f(x1 - 18)}" y="${f(sol - vl - 40)}" width="48" height="64"/>`;
    } else {
      fond = `${ciel}<path d="M${x1} ${sol} V${f(sol - vl)} H${W} V${sol} Z" fill="#fbf6e9" stroke="${INK}" stroke-width="4"/><path d="M${P.map(f).join(' ')} L${D.map(f).join(' ')} L${T1.map(f).join(' ')} Z" fill="#e2c68e"/>`; objet = l(P, T1, BOIS, 10) + `<image href="${art.img.amphore}" x="${x1 + 50}" y="${f(sol - vl - 70)}" width="46" height="72"/>`;
    }
    const m = [(P[0] + T1[0]) / 2, (P[1] + T1[1]) / 2], cote = { sol: [P, D], haut: [D, T1], hyp: [P, T1] }[E.quoi];
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Schéma de la situation, avec un angle droit au sol">${fond}${l(P, D, INK, 4, 'stroke-dasharray="9 8"')}${l(D, T1, INK, 4, 'stroke-dasharray="9 8"')}${objet}${l(cote[0], cote[1], c, 7, 'opacity=".75"')}${MJ.Med.angleDroit(D, P, T1, INK, 20)}
      ${t((P[0] + D[0]) / 2, sol + fs + 6, lab.sol, 'sol')}${t(x1 + (petit ? 54 : 42), sol - vl * .45 + fs * .3, lab.haut, 'haut')}${t(m[0] + u[1] * (petit ? 52 : 40) - 6, m[1] - u[0] * (petit ? 30 : 22), lab.hyp, 'hyp')}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'gr-stage', titre: 'Les défis du chantier', bouton: '🪜 Au travail !', titreFin: 'Le temple est construit !', unite: ['défi relevé', 'défis relevés'],
      regles: [T('Sur le chantier, il faut calculer des longueurs. Sur le schéma, la longueur cherchée s’appelle $x$.'), 'D’abord, choisis la bonne <strong>égalité</strong> : on <strong>ajoute</strong> les carrés pour l’hypoténuse, on les <strong>soustrait</strong> pour un côté de l’angle droit. Ensuite, calcule la longueur.'],
      tour(api) {
        if (!sac.length) sac = [[pick(['agora', 'rampe']), 'hyp', true], ['ficelle', 'haut'], ...shuffle([['echelle', 'haut'], ['bateau'], ['agora', 'hyp'], ['rampe'], ['echelle', pick(['sol', 'hyp'])], ['ficelle', 'hyp']])];
        const E = tirer(...sac.pop()), zone = h('div', { class: 'gr-zone' }), etape = h('p', { class: 'gr-etape' }, 'Étape 1 : quelle est la bonne égalité ?');
        api.info.innerHTML = 'Repère l’angle droit, puis l’hypoténuse en face.';
        zone.innerHTML = dessin(art, E);
        const rep1 = MJ.Grece.etape(api, shuffle(E.r1).map(r => ({ html: T(r.html), bon: r.bon, indice: T(r.indice) })), () => {
          etape.innerHTML = T(`Étape 2 : ${E.calc}. Combien mesure $x$${E.exact ? ' exactement' : ''} ?`);
          api.info.innerHTML = '<strong>Oui, bonne égalité !</strong>';
          rep1.replaceWith(MJ.Explo.essais(api, shuffle([{ html: E.bon, bon: true }, ...E.f2.map(([html, indice]) => ({ html, indice: T(indice) }))]), { classe: 'gr-quatre', pourquoi: T(E.why), fin: () => { zone.innerHTML = dessin(art, E, true); } }).el);
        }, 'gr-egalites');
        api.stage.replaceChildren(h('div', { class: 'gr-question', html: E.q }), zone, etape, rep1);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gr-echelle'] = mount;
  Object.assign(MJ.GAMES['gr-echelle'], { tirer, SCENES });   // pour les vérifications
})(window.MJ);
