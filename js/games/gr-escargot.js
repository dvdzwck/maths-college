/* Mini-jeu « L'escargot de Pythagore » (4e · Pythagore, partie II, d'après l'exercice 11 du cours).
   On part d'un triangle rectangle isocèle de côtés 1. À chaque question, un triangle rectangle de côté 1 s'ajoute sur l'hypoténuse :
   √2, √3, 2, √5… La coquille grandit pendant toute la partie. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 420, INK = '#1f2f56', LET = 'ABCDEFGHIJ', TEINTES = ['#ffe3a8', '#ffd08a', '#fbb871', '#f59f5c', '#ec874c', '#de7142', '#cf5f3b', '#bb4c36', '#a43e31'];
  /* étapes de la partie : n = carré de l'hypoténuse ajoutée */
  const PLAN = [[2, 'exact'], [3, 'exact'], [4, 'parfait'], [5, 'cadre'], [6, 'carre'], [7, 'cadre'], [9, 'parfait'], [9, 'loin']];

  function tirer(j) {
    const { rac } = MJ.Pyth, [n, sorte] = PLAN[j], P = `O${LET[n - 1]}`, Q = `O${LET[n - 2]}`, E = { n, sorte }, av = Number.isInteger(Math.sqrt(n - 1)) ? String(Math.sqrt(n - 1)) : rac(n - 1), S = '²';
    const pyth = `$${P}$² = $${Q}$² + 1² = ${n - 1} + 1 = ${n}`;
    if (sorte === 'exact') { E.q = `Nouveau triangle : ses côtés de l’angle droit mesurent $${Q}$ = ${av} et 1. Combien mesure exactement $${P}$ ?`; E.bon = rac(n); E.faux = [[String(n), `${n}, c’est le carré de la longueur.`], [n === 2 ? rac(3) : rac(n + 1), `Calcule $${Q}$² + 1².`], [n === 2 ? '1' : rac(n - 1), `C’est la longueur $${Q}$. L’hypoténuse est plus longue.`]]; E.why = `${pyth}, donc $${P}$ = ${rac(n)}.`; }
    else if (sorte === 'carre') { E.q = `$${Q}$ = ${av} et le nouveau côté mesure 1. Combien vaut $${P}$${S} ?`; E.bon = String(n); E.faux = [[String(n - 1), `C’est $${Q}$² : il faut ajouter 1².`], [String(n * n), `$${Q}$${S} vaut déjà ${n - 1} : ajoute 1.`], [String(n + 1), `$${Q}$² = ${n - 1} et 1² = 1.`]]; E.why = `${pyth}.`; }
    else if (sorte === 'parfait') { const r = Math.sqrt(n); E.q = `On a ajouté des triangles : $${P}$² = ${n}. Combien mesure $${P}$ ?`; E.bon = String(r); E.faux = [[String(n), `C’est $${P}$² : prends la racine carrée.`], [String(n / 2).replace('.', ','), 'La racine carrée n’est pas la moitié.'], [String(r + 1), `Cherche : ? × ? = ${n}.`]].filter(x => x[0] !== E.bon); if (E.faux.length < 3) E.faux.push(['1', `1² = 1, pas ${n}.`]); E.why = `${r} × ${r} = ${n}, donc $${P}$ = ${r} : un nombre entier !`; }
    else if (sorte === 'cadre') { const e = Math.floor(Math.sqrt(n)); E.q = `$${P}$ = ${rac(n)}. Entre quels entiers se trouve cette longueur ?`; E.bon = `${e} et ${e + 1}`; E.faux = [[`${e - 1} et ${e}`, `${e}² = ${e * e} : c’est trop petit.`], [`${e + 1} et ${e + 2}`, `${e + 1}² = ${(e + 1) ** 2} : c’est trop grand.`], [`${n - 1} et ${n}`, 'Ce sont les carrés qu’il faut comparer.']]; E.why = `${e}² = ${e * e} et ${e + 1}² = ${(e + 1) ** 2} : ${n} est entre les deux.`; }
    else { const r = pick([4, 5, 6]), m = r * r; E.q = `La 1<sup>re</sup> hypoténuse mesure ${rac(2)}, la 2<sup>e</sup> ${rac(3)}, la 3<sup>e</sup> ${rac(4)}… Combien mesure la ${m - 1}<sup>e</sup> ?`; E.bon = String(r); E.faux = [[rac(m - 1), `Regarde : la 3e mesure ${rac(4)}, pas ${rac(3)}.`], [String(m), `Il manque la racine carrée : cherche ${rac(m)}.`], [String(r + 1), `La ${m - 1}e mesure ${rac(m)}.`]]; E.why = `La ${m - 1}<sup>e</sup> hypoténuse mesure ${rac(m)} = ${r}.`; }
    return E;
  }

  /* la coquille jusqu'à l'hypoténuse de carré n (triangles 1 à n − 1) ; connu : l'étiquette de la dernière hypoténuse est écrite */
  function dessin(art, n, connu) {
    const petit = innerWidth < 620, fs = petit ? 30 : 21, a0 = .35, P = [[1, a0]]; let a = a0;
    for (let k = 1; k < 9; k++) { a += Math.atan(1 / Math.sqrt(k)); P.push([Math.sqrt(k + 1), a]); }
    /* la coquille est cadrée sur ses triangles : grande au début, puis de plus en plus serrée */
    const V = [[0, 0], ...P.slice(0, n).map(([r, t]) => [r * Math.cos(t), -r * Math.sin(t)])], X = V.map(v => v[0]), Y = V.map(v => v[1]), [x1, x2, y1, y2] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)];
    const K = Math.min(170, (W - 260) / (x2 - x1), (H - 124) / (y2 - y1)), O = [(W - 60) / 2 - (x1 + x2) / 2 * K, (H - 4) / 2 - (y1 + y2) / 2 * K], p = P.map(([r, t]) => [O[0] + r * K * Math.cos(t), O[1] - r * K * Math.sin(t)]), f = x => x.toFixed(1), xy = q => q.map(f).join(' ');
    const vrai = x => (Number.isInteger(Math.sqrt(x)) ? Math.sqrt(x) : `√${x}`);
    let s = '', t = '';
    for (let k = 1; k < n; k++) {
      const A = p[k - 1], B = p[k], neuf = k === n - 1;
      s += `<g${neuf ? ' class="gr-pousse"' : ''}><path d="M${xy(O)} L${xy(A)} L${xy(B)} Z" fill="${TEINTES[k - 1]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${MJ.Med.angleDroit(A, O, B, INK, 9)}</g>`;
      const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = [m[0] - O[0], m[1] - O[1]], L = Math.hypot(...u);
      t += `<text x="${f(m[0] + u[0] / L * (petit ? 16 : 13))}" y="${f(m[1] + u[1] / L * (petit ? 16 : 13) + 5)}" text-anchor="middle" font-size="${petit ? 23 : 17}" fill="#2b8a3e" stroke="#eef6da" stroke-width="4" class="ob-mes">1</text>`;
    }
    for (let k = 0; k < n; k++) { const u = [p[k][0] - O[0], p[k][1] - O[1]], L = Math.hypot(...u), d = petit ? 27 : 22; t += `<text x="${f(p[k][0] + u[0] / L * d)}" y="${f(p[k][1] + u[1] / L * d + fs * .33)}" text-anchor="middle" font-size="${fs * 1.05}" fill="${INK}" stroke="#eef6da" stroke-width="5" class="ob-nom">${LET[k]}</text>`; }
    /* longueur des deux dernières hypoténuses seulement, pour rester lisible */
    const lab = (k, txt, c) => { const q = [O[0] + (p[k][0] - O[0]) * .64, O[1] + (p[k][1] - O[1]) * .64]; return `<text x="${f(q[0])}" y="${f(q[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="6" class="ob-mes">${txt}</text>`; };
    t += lab(n - 2, vrai(n - 1), INK) + lab(n - 1, connu ? vrai(n) : '?', '#c2361d');
    const fin = p[n - 1];
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Une spirale de ${n - 1} triangles rectangles autour du point O"><rect width="${W}" height="${H}" fill="#eef6da"/>${s}<path d="M${xy(O)} L${xy(fin)}" stroke="#c2361d" stroke-width="6" stroke-linecap="round"/>${t}<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="${INK}"/><text x="${O[0] + 4}" y="${O[1] + (petit ? 30 : 24)}" text-anchor="middle" font-size="${fs * 1.05}" fill="${INK}" stroke="#eef6da" stroke-width="5" class="ob-nom">O</text><image href="${art.img.escargot}" x="${W - 148}" y="${H - 92}" width="136" height="81"/></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let partie = null, j = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: PLAN.length, classe: 'gr-stage', titre: 'L’escargot de Pythagore', bouton: '🐌 Commencer la coquille', titreFin: 'La coquille est finie !', unite: ['longueur trouvée', 'longueurs trouvées'],
      regles: ['Un triangle rectangle avec deux côtés de longueur 1, puis un autre posé sur son <strong>hypoténuse</strong>, puis un autre… et voilà une coquille d’escargot !', 'Le nouveau côté mesure toujours <strong>1</strong>. Trouve la longueur de chaque nouvelle hypoténuse avec le théorème de Pythagore.'],
      tour(api) {
        if (partie !== api) { partie = api; j = 0; }   // nouvelle partie : la coquille repart de zéro
        const E = tirer(j++), zone = h('div', { class: 'gr-zone' }), connu = E.sorte === 'cadre' || E.sorte === 'loin';
        zone.innerHTML = dessin(art, E.n, connu);
        api.info.innerHTML = 'Hypoténuse² = (hypoténuse précédente)² + 1².';
        const R = MJ.Explo.essais(api, shuffle([{ html: E.bon, bon: true }, ...E.faux.map(([html, indice]) => ({ html, indice: T(indice) }))]), { classe: 'gr-quatre', pourquoi: T(E.why), fin: () => { zone.innerHTML = dessin(art, E.n, true); } });
        api.stage.replaceChildren(h('div', { class: 'gr-question', html: T(E.q) }), zone, R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gr-escargot'] = mount;
  Object.assign(MJ.GAMES['gr-escargot'], { tirer, PLAN });   // pour les vérifications
})(window.MJ);
