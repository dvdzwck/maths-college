/* Mini-jeu « Les costumes jumeaux » (6e · symétrie axiale, partie III : ce que la symétrie conserve).
   Le costume rouge est le symétrique du bleu : on trouve ses mesures sans mesurer. Série de 8 questions sans chrono, deux essais, calculs de tête. */
(function (MJ) {
  const { h, pick, rand, shuffle, dec } = MJ.U;

  /* { q, svg(fini), bon, faux, u (unité), indice, pourquoi } */
  function tirer(type) {
    const { TRI, paire, milieu, plan, perim, cm, deg, BLEU, ROUGE } = MJ.Sym;
    const t = pick(TRI), i = rand(0, 2), aide = (o, fini) => paire(t, Object.assign({ mode: 'axe', sansNoms: true }, o, fini ? o.fin : {}));
    const E = { type, u: ' cm' }, vide = () => [null, null, null];
    if (type === 'long') { const c = cm(t.cotes), x = t.cotes[i], c2 = vide(); c2[i] = '?'; Object.assign(E, { q: 'Quelle est la longueur « ? » de la cape rouge ?', svg: f => aide({ cotes: c, cotes2: c2, fin: { cotes2: c } }, f), bon: x, faux: [...t.cotes, 2 * x, x + 1, x + 2], indice: 'La symétrie conserve les longueurs. Quel côté bleu est en face ?', pourquoi: `La symétrie conserve les longueurs : ${dec(x)} cm.` }); }
    if (type === 'angle') { const k = pick([0, 1, 2].filter(j => t.angles[j] !== 90)), a = t.angles[k], a1 = deg(t.angles), a2 = vide(); a2[k] = '?'; Object.assign(E, { u: '°', q: 'Quelle est la mesure de l’angle « ? » de la cape rouge ?', svg: f => aide({ angles: a1, angles2: a2, fin: { angles2: a1 } }, f), bon: a, faux: [...t.angles, 180 - a, 2 * a, a + 10], indice: 'La symétrie conserve les angles. Quel angle bleu est en face ?', pourquoi: `La symétrie conserve les angles : ${a}°.` }); }
    if (type === 'perim') { const p = perim(t), c = cm(t.cotes); Object.assign(E, { q: 'Quelle longueur de galon faut-il pour faire le tour de la cape rouge ?', svg: () => aide({ cotes: c }), bon: p, faux: [2 * p, p + 2, p - 2, t.cotes[0] + t.cotes[1]], indice: 'Les deux capes ont le même périmètre : additionne les trois côtés.', pourquoi: `La symétrie conserve les périmètres : ${t.cotes.map(dec).join(' + ')} = ${dec(p)} cm.` }); }
    if (type === 'aire') Object.assign(E, { u: ' cm²', q: `L’aire de la cape bleue est ${t.aire} cm². Quelle est l’aire de la cape rouge ?`, svg: () => aide({}), bon: t.aire, faux: [2 * t.aire, t.aire / 2, t.aire + 2, t.aire + 10], indice: 'En pliant, les deux capes se superposent exactement.', pourquoi: `La symétrie conserve les aires : ${t.aire} cm².` });
    if (type === 'double' || type === 'moitie') {
      const m = pick([2, 3, 4, 5, 6, 7, 8, 9, 2.5, 4.5]), d = type === 'double', l = `${dec(m)} cm`, L = `${dec(2 * m)} cm`;
      Object.assign(E, { q: d ? 'Les boutons $A$ et $A′$ sont symétriques. Quelle est la longueur $AA′$ ?' : 'Les boutons $A$ et $A′$ sont symétriques. À quelle distance de $(d)$ est $A$ ?', svg: f => milieu({ type: 'axe', demi: d || f ? l : '?', tout: d && !f ? '?' : L }), bon: d ? 2 * m : m, faux: d ? [m, 3 * m, 2 * m + 1, 4 * m] : [2 * m, 4 * m, m + 1, m + 2], indice: '$(d)$ passe par le milieu de $[AA′]$.', pourquoi: d ? `$(d)$ passe par le milieu de $[AA′]$ : 2 × ${dec(m)} = ${L}.` : `$(d)$ passe par le milieu de $[AA′]$ : ${dec(2 * m)} ÷ 2 = ${l}.` });
    }
    if (type === 'rayon') {
      const r = pick([2, 3, 4, 5, 6, 7, 8, 9]), diam = Math.random() < .5;
      const svg = f => { const G = plan(10, 4, { grille: false }).axe({ type: 'vert', x: 5 }).cercle([2, 2], 1.7).cercle([8, 2], 1.7, { c: ROUGE }).seg([2, 2], [3.7, 2], { c: BLEU }).texte([2.75, 2.45], `${r} cm`, BLEU); return G.seg(diam ? [6.3, 2] : [8, 2], [9.7, 2], { c: ROUGE }).texte([diam ? 8 : 8.75, 2.45], f ? `${diam ? 2 * r : r} cm` : '?', ROUGE).point([2, 2], 'O', { c: BLEU, a: 250 }).point([8, 2], 'O′', { c: ROUGE, a: 270 }).svg({ aria: 'Deux tambours ronds symétriques par rapport à (d)' }); };
      Object.assign(E, { q: `Les deux tambours sont symétriques. Quel est le ${diam ? 'diamètre' : 'rayon'} du tambour rouge ?`, svg, bon: diam ? 2 * r : r, faux: diam ? [r, 3 * r, 2 * r + 2, 4 * r] : [2 * r, r + 1, r + 2, 3 * r], indice: diam ? 'Le rayon est le même. Le diamètre est le double du rayon.' : 'Le symétrique d’un cercle est un cercle de même rayon.', pourquoi: diam ? `Même rayon, donc même diamètre : 2 × ${r} = ${2 * r} cm.` : `Le symétrique d’un cercle est un cercle de même rayon : ${r} cm.` });
    }
    E.choix = shuffle([E.bon, ...shuffle([...new Set(E.faux)].filter(x => x !== E.bon && x > 0 && !(type === 'angle' && x >= 180))).slice(0, 3)]);
    return E;
  }

  function mount(root, { scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ca-stage', titre: 'Les costumes jumeaux', bouton: '🧵 Ouvrir l’atelier', titreFin: 'Les costumes sont cousus !', unite: ['mesure trouvée', 'mesures trouvées'],
      consigne: 'Trouve la mesure sans mesurer : le dessin n’est pas à l’échelle.',
      regles: ['Le costume <strong>rouge</strong> est le symétrique du costume <strong>bleu</strong> par rapport à (d).', 'La symétrie <strong>conserve</strong> les longueurs, les angles, les périmètres et les aires.'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['perim', 'aire', 'double', 'moitie']), ...shuffle(['long', 'long', 'angle', 'rayon'])];
        const E = tirer(sac.pop()), zone = h('div', { class: 'ca-zone ca-moyen', html: E.svg(false) });
        const R = MJ.Explo.essais(api, E.choix.map(x => ({ html: `${dec(x)}${E.u}`, bon: x === E.bon })), { classe: 'ca-quatre', indice: T(E.indice), pourquoi: T(E.pourquoi), fin: () => { zone.innerHTML = E.svg(true); } });
        api.stage.replaceChildren(h('div', { class: 'ca-question', html: T(E.q) }), zone, R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ca-costumes'] = mount;
  MJ.GAMES['ca-costumes'].tirer = tirer;   // pour les vérifications
})(window.MJ);
