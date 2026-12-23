/* Mini-jeu « Les grandes échelles » (6e · médiatrice, parties I et II : calculer des longueurs).
   Deux échelles partent de A et de B et se rejoignent sur la façade, qui suit la médiatrice de [AB].
   Série de 8 questions sans chrono, deux essais. Calculs simples, de tête. */
(function (MJ) {
  const { h, pick, rand, shuffle, dec } = MJ.U;

  /* [type] -> { mes : longueurs données, q : question, bon, faux, indice, pourquoi, bas : seconde rencontre sous [AB] } */
  function tirer(type) {
    const n = rand(5, 12), i = rand(2, n - 2), k = pick([4, 6, 7, 8, 9, 4.5, 6.5, 7.5]);
    const E = { type, n, i };
    if (type === 'egal') Object.assign(E, { mes: { MA: k }, q: 'Quelle est la longueur de l’échelle $[MB]$ ?', bon: k, faux: [2 * k, k + 1, k - 1, k / 2], indice: '$M$ est sur la médiatrice : que sait-on de $MA$ et de $MB$ ?', pourquoi: `$M$ est sur la médiatrice de $[AB]$, donc $MB$ = $MA$ = ${dec(k)} m.` });
    if (type === 'moitie') Object.assign(E, { mes: { AB: 2 * i }, q: 'Quelle est la longueur $IB$ ?', bon: i, faux: [2 * i, i + 1, 4 * i, i + 2], indice: 'La médiatrice passe par le milieu $I$ de $[AB]$.', pourquoi: `$I$ est le milieu de $[AB]$ : ${2 * i} ÷ 2 = ${i} m.` });
    if (type === 'double') Object.assign(E, { mes: { IA: i }, q: 'Quelle est la longueur $AB$ ?', bon: 2 * i, faux: [i, 2 * i + 2, 3 * i, 2 * i + 3], indice: '$I$ est le milieu de $[AB]$ : $AB$ est le double de $IA$.', pourquoi: `$I$ est le milieu de $[AB]$ : 2 × ${i} = ${2 * i} m.` });
    if (type === 'tour') Object.assign(E, { mes: { MA: n, IA: i }, q: 'Quel est le périmètre du triangle $MAB$ ?', bon: 2 * n + 2 * i, faux: [n + i, 2 * n + i, n + 2 * i, 2 * n + 2 * i + 2], indice: `$MB$ = $MA$ et $AB$ est le double de $IA$.`, pourquoi: `$MA$ + $MB$ + $AB$ = ${n} + ${n} + ${2 * i} = ${2 * n + 2 * i} m.` });
    if (type === 'bas') { const p = rand(3, 8); Object.assign(E, { bas: true, mes: { MA: n, NB: p }, q: 'Quelle est la longueur $NA$ ?', bon: p, faux: [n, 2 * p, n + p, p + 1, p + 2], indice: '$N$ est aussi sur la médiatrice : compare $NA$ et $NB$.', pourquoi: `$N$ est sur la médiatrice de $[AB]$, donc $NA$ = $NB$ = ${p} m.` }); }
    if (type === 'cerf') { const p = rand(3, 8); Object.assign(E, { bas: true, mes: { MA: n, NB: p }, q: 'Quel est le périmètre du quadrilatère $AMBN$ ?', bon: 2 * (n + p), faux: [n + p, 2 * n + p, n + 2 * p, 4 * n + 2], indice: '$MB$ = $MA$ et $NA$ = $NB$ : il y a quatre côtés.', pourquoi: `$AM$ + $MB$ + $BN$ + $NA$ = ${n} + ${n} + ${p} + ${p} = ${2 * (n + p)} m.` }); }
    E.choix = shuffle([E.bon, ...shuffle([...new Set(E.faux)].filter(x => x !== E.bon && x > 0)).slice(0, 3)]);
    return E;
  }

  /* Une échelle de p à q : deux montants et des barreaux */
  function echelle(p, q, fin) {
    const { vers, sur, dist } = MJ.Ciel, { trait } = MJ.Med, u = vers(p, q), v = [-u[1], u[0]], L = dist(p, q), c = fin ? '#2b8a3e' : '#e8590c';
    let s = '';
    for (let t = 12; t < L - 6; t += 17) s += trait(sur(sur(p, u, t), v, 6), sur(sur(p, u, t), v, -6), '#adb5bd', 3.5);
    return s + trait(sur(p, v, 6), sur(q, v, 6), c, 4) + trait(sur(p, v, -6), sur(q, v, -6), c, 4);
  }

  function dessin(art, E, fini) {
    const { fig, image } = MJ.Med, W = 420, H = E.bas ? 372 : 290, y = E.bas ? 212 : 240, c = W / 2, A = [c - 112, y], B = [c + 112, y], I = [c, y], M = [c, y - 172], P = [c, y + 118];
    const pts = { A, B, I, M }, seg = (p, q) => ({ t: 's', p: [p, q], c: '#e8590c', w: 1 });
    if (E.bas) pts.N = P;
    const cote = { MA: ['A', 'M', 1], IA: ['A', 'I', -1], NB: ['N', 'B', -1] };
    let s = `<rect width="${W}" height="${H}" fill="#e7f5ff"/>`;
    if (!E.bas) s += `<rect y="${y}" width="${W}" height="${H - y}" fill="#ced4da"/>`;
    s += `<rect x="${c - 44}" y="${y - 196}" width="88" height="${196 + (E.bas ? 140 : 0)}" fill="#f1e3d0" stroke="#c9b697" stroke-width="2"/>` + [0, 1, 2, 3].map(r => [-30, 14].map(x => `<rect x="${c + x}" y="${y - 180 + r * 42}" width="16" height="24" rx="2" fill="#a5d8ff"/>`).join('')).join('');
    s += echelle(A, M, fini) + echelle(B, M, fini) + (E.bas ? echelle(A, P, fini) + echelle(B, P, fini) : '');
    s += image(art.img.pompier, [A[0] - 46, y + 8], 52, 1.92) + image(art.img.pompiere, [B[0] + 46, y + 8], 52, 1.92);
    return fig({ w: W, h: H, fs: 21, fond: false, pts, dessous: s, classe: 'pom-facade', aria: 'Deux échelles égales appuyées sur la médiatrice du segment [AB]',
      traits: [{ t: 's', p: ['A', 'B'], c: '#1f2a44', w: 4 }, { t: 'd', p: ['I', 'M'], c: 'rouge', nom: 'd' }], marques: [['A', 'I'], ['I', 'B']], droits: [['I', 'B', 'M']],
      evite: [['A', 'M'], ['M', 'B'], ...(E.bas ? [['A', 'N'], ['N', 'B']] : [])].map(([p, q]) => [pts[p], pts[q]]),
      cotes: E.mes.AB ? [['A', 'B', `${dec(E.mes.AB)} m`, -1, 32]] : [],
      mes: Object.entries(E.mes).filter(([k]) => k !== 'AB').map(([k, v]) => [...cote[k].slice(0, 2), `${dec(v)} m`, cote[k][2]]) });
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'pom-stage', titre: 'Les grandes échelles', bouton: '🪜 Déployer les échelles', titreFin: 'Tout le monde est sauvé !', unite: ['échelle bien réglée', 'échelles bien réglées'],
      consigne: 'Utilise la médiatrice pour calculer.',
      regles: ['La droite rouge (d) est la <strong>médiatrice</strong> de [AB]. Chaque point de (d) est à <strong>égale distance</strong> de A et de B.', 'Elle coupe aussi [AB] en son <strong>milieu</strong> I. Le dessin n’est pas à l’échelle : calcule, ne mesure pas !'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['tour', 'tour', 'cerf', 'bas']), ...shuffle(['egal', 'egal', 'moitie', 'double'])];   // on commence par les plus simples
        const E = tirer(sac.pop()), zone = h('div', { class: 'pom-zone pom-etroit', html: dessin(art, E) });
        const R = MJ.Explo.essais(api, E.choix.map(x => ({ html: `${dec(x)} m`, bon: x === E.bon })), { classe: 'pom-quatre', indice: T(E.indice), pourquoi: T(E.pourquoi), fin: () => { zone.innerHTML = dessin(art, E, true); } });
        api.stage.replaceChildren(h('div', { class: 'pom-question', html: T(E.q) }), zone, R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pom-echelles'] = mount;
  MJ.GAMES['pom-echelles'].tirer = tirer;   // pour les vérifications
})(window.MJ);
