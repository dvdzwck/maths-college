/* Mini-jeu « Le funambule » (6e · distance, cercle et triangles, partie I).
   Le fil est tendu entre deux mâts : milieu (moitié, double), points sur le fil (somme, différence), détour ou chemin direct.
   On tape la distance, puis le funambule avance. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, dec } = MJ.U;
  const W = 640, H = 270, X0 = 90, X1 = 550, Y = 165;

  /* fil : points sur le fil avec leur position (0 à 1) ; cotes : [de, à, texte, étage] ; va : le funambule va de va[0] à va[1] */
  function tirer(type) {
    const { lettres } = MJ.Ciel, [a, b, c] = lettres(3);
    if (type === 'moitie') { const n = pick([6, 8, 10, 12, 14, 16, 18, 20, 7, 9]); return { type, a, b, fil: { [a]: 0, I: .5, [b]: 1 }, code: true, cotes: [[a, b, `${n} m`, 1]], cherche: [a, 'I'], rep: n / 2, txt: `$I$ est le milieu du fil $[${a}${b}]$. Quelle distance de $${a}$ à $I$ ?`, pourquoi: `$I$ est le milieu : ${n} ÷ 2 = ${dec(n / 2)} m.`, indice: `$I$ est à la même distance de $${a}$ et de $${b}$ : prends la moitié.` }; }
    if (type === 'double') { const n = pick([3, 4, 5, 6, 7, 8, 9, 2.5, 4.5]); return { type, a, b, fil: { [a]: 0, I: .5, [b]: 1 }, code: true, cotes: [[a, 'I', `${dec(n)} m`, 1]], cherche: [a, b], rep: 2 * n, txt: `$I$ est le milieu du fil $[${a}${b}]$. Quelle distance de $${a}$ à $${b}$ ?`, pourquoi: `$${a}${b}$ = 2 × ${dec(n)} = ${dec(2 * n)} m.`, indice: `$I${b}$ est égal à $${a}I$ : le fil entier mesure le double.` }; }
    const x = rand(3, 9), y = rand(3, 9);
    if (type === 'somme') return { type, a, b: c, fil: { [a]: 0, [b]: x / (x + y), [c]: 1 }, cotes: [[a, b, `${x} m`, 1], [b, c, `${y} m`, 1]], cherche: [a, c], rep: x + y, txt: `$${b}$ est sur le fil. Quelle distance de $${a}$ à $${c}$ ?`, pourquoi: `$${b}$ est sur le segment $[${a}${c}]$ : ${x} + ${y} = ${x + y} m.`, indice: `$${b}$ est sur le fil : on ajoute les deux morceaux.` };
    if (type === 'reste') return { type, a, b: c, fil: { [a]: 0, [b]: x / (x + y), [c]: 1 }, cotes: [[a, c, `${x + y} m`, 1], [a, b, `${x} m`, 0]], cherche: [b, c], rep: y, txt: `$${b}$ est sur le fil. Quelle distance de $${b}$ à $${c}$ ?`, pourquoi: `${x + y} − ${x} = ${y} m.`, indice: `Du fil entier, enlève le morceau $[${a}${b}]$.` };
    const [p, q, d] = pick([[5, 6, 9], [4, 6, 8], [7, 5, 10], [6, 6, 10], [8, 4, 10], [3, 6, 7], [7, 7, 12]]);
    return { type, a, b: c, haut: b, fil: { [a]: 0, [c]: 1 }, L: [d, p, q], cherche: [a, c], rep: p + q - d, txt: `Le clown passe par $${b}$, le funambule va tout droit. Combien de mètres en moins pour le funambule ?`, cotesHaut: [`${p} m`, `${q} m`, `${d} m`], pourquoi: `Par $${b}$ : ${p} + ${q} = ${p + q} m. Tout droit : ${d} m. ${p + q} − ${d} = ${p + q - d} m de moins.`, indice: `Calcule d’abord le chemin qui passe par $${b}$, puis enlève le chemin direct.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    const { fig, T } = MJ.Ciel, { champ } = MJ.Cirq;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'cq-stage', titre: 'Le funambule', bouton: '🤸 Monter sur le fil', titreFin: 'Le funambule est arrivé !', unite: ['traversée réussie', 'traversées réussies'],
      consigne: 'Observe le fil, calcule la distance et tape-la.',
      regles: ['Aide le funambule : lis les distances sur le fil et calcule celle qui manque.', 'Souviens-toi : le <strong>milieu</strong> partage le fil en deux longueurs égales, et le <strong>chemin direct</strong> est le plus court.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['moitie', 'moitie', 'double', 'double', 'somme', 'reste', 'detour', 'detour']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'cq-fil' }), px = t => X0 + t * (X1 - X0);
        let essais = 0;
        const pts = Object.fromEntries(Object.entries(E.fil).map(([n, t]) => [n, [px(t), Y]]));
        let traits = [{ t: 's', p: [E.a, E.b], c: '#5b3a1e', w: 6 }], plus = '', evite = [];
        if (E.haut) {
          const [d, p, q] = E.L, k = (X1 - X0) / d, x = (d * d + p * p - q * q) / (2 * d), y = Math.sqrt(p * p - x * x) * k;
          const s = [px(0) + x * k, Y - Math.min(y, 112)];
          pts[E.haut] = s;
          traits = traits.concat([{ t: 's', p: [E.a, E.haut], c: 'rouge', dash: true, w: 5 }, { t: 's', p: [E.haut, E.b], c: 'rouge', dash: true, w: 5 }]);
          const t = (x0, y0, txt, c) => { evite.push([[x0 - 20, y0], [x0 + 20, y0]]); plus += `<text x="${x0.toFixed(1)}" y="${(y0 + 8).toFixed(1)}" text-anchor="middle" font-size="23" class="ob-mes" fill="${c}" stroke="#fff" stroke-width="7">${txt}</text>`; };
          t(px(0) * .4 + s[0] * .6 - 34, Y * .4 + s[1] * .6 - 14, E.cotesHaut[0], '#d6336c'); t(px(1) * .4 + s[0] * .6 + 34, Y * .4 + s[1] * .6 - 14, E.cotesHaut[1], '#d6336c'); t((px(0) + px(1)) / 2, Y + 34, E.cotesHaut[2], '#2b8a3e');
        }
        const depart = pts[E.cherche[0]], arrivee = pts[E.cherche[1]];
        /* les noms des points se placent hors du chemin du funambule */
        evite.push(...[depart, arrivee].flatMap(p => [-30, -10, 10, 30].map(d => [[p[0] + d, Y - 79], [p[0] + d, Y]])));
        const mat = x => `<path d="M${x} ${Y - 14} V${H}" stroke="#8f1d2c" stroke-width="12"/><path d="M${x} ${Y - 14} V${H}" stroke="#fff" stroke-width="12" stroke-dasharray="12 14"/>`;
        zone.innerHTML = fig({ w: W, h: H, fs: 25, fond: false, classe: 'cq-fig', sous: mat(X0) + mat(X1), pts, traits, evite, marques: E.code ? [[E.a, 'I'], ['I', E.b]] : [],
          cotes: (E.cotes || []).map(([p, q, t, haut]) => [p, q, t, -1, haut ? 86 : 54]), plus: plus + `<image class="cq-marcheur" href="${art.img.funambule}" x="${depart[0] - 38}" y="${Y - 79}" width="76" height="79" preserveAspectRatio="xMidYMax meet"/>`, aria: 'Un fil tendu entre deux mâts, avec des distances' });
        const f = champ('m', (texte, input) => {
          if (api.fini()) return;
          const r = MJ.Ciel.num(E.rep).check(texte);
          if (r.msg === 'Écris un nombre.') { api.info.textContent = 'Écris un nombre, par exemple 4,5.'; return; }
          if (!r.ok && !essais++) { input.classList.add('ko'); input.select(); return api.essai(T(E.indice)); }
          f.fermer(); input.classList.remove('ko'); input.classList.add(r.ok ? 'ok' : 'corrige'); input.value = dec(E.rep);
          const m = zone.querySelector('.cq-marcheur'); m.style.transform = `translateX(${arrivee[0] - depart[0]}px)`;
          r.ok ? api.bon(T(E.pourquoi)) : api.faux(T(E.pourquoi));
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'cq-question', html: T(E.txt) }), zone, f.el);
        if (matchMedia('(hover: hover)').matches) f.input.focus({ preventScroll: true });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cq-funambule'] = mount;
  MJ.GAMES['cq-funambule'].tirer = tirer;   // pour les vérifications
})(window.MJ);
