/* Ouverture d’un escape game : une petite scène qui raconte l’histoire, puis l’objectif écrit en grand.
   Chaque jeu a la sienne dans <jeu>/ouverture.js : E.ouverture({ ms, decor, film, sons, dire }), et son objectif dans E.BUT = { sur, titre, etapes: [[image, texte]…], bouton }.
   Le chronomètre attend que l’élève ferme l’objectif. Carnet > « Revoir l’objectif » le remontre. À charger après effets.js. */
(function (MJ) {
  const E = MJ.Escape, U = MJ.U, { h } = U;
  const O = E.O = {
    /* un groupe animable, caché au départ (sauf vu = true) ; il tourne et grandit autour de son centre */
    g: (cl, svg, vu) => `<g class="${cl}" style="transform-box:fill-box;transform-origin:center;opacity:${vu ? 1 : 0}">${svg}</g>`,
    im: (n, x, y, w, hh = w, plus = '') => `<image href="${E.IMG[n]}" x="${x}" y="${y}" width="${w}" height="${hh}" ${plus}/>`,
    /* un décor complet du jeu posé dans la scène */
    plan: svg => svg.replace('<svg ', '<svg width="1600" height="900" '),
    T: (x, y, t, s = 40, c = '#fff', plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${s}" fill="${c}" stroke="#12101a" stroke-width="${s / 6}" paint-order="stroke" stroke-linejoin="round" ${plus}>${t}</text>`,
    /* film : [sélecteur, début, durée, étapes, options] ; raccourcis : */
    vient: (q, t, ms = 500) => [q, t, ms, [{ opacity: 0 }, { opacity: 1 }]],
    part: (q, t, ms = 500) => [q, t, ms, [{ opacity: 1 }, { opacity: 0 }]],
    surgit: (q, t, ms = 550) => [q, t, ms, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1.15)', offset: .7 }, { opacity: 1, transform: 'none' }]],
    va: (q, t, ms, ...tr) => [q, t, ms, tr.map(x => ({ transform: x })), { easing: 'ease-in-out' }],
    tremble: (q, t, ms, a = 9) => [q, t, ms, Array.from({ length: 25 }, (_, i) => ({ transform: i % 24 ? `translate(${(i % 2 ? 1 : -1) * a * (1 - i / 30)}px,${(i % 3 - 1) * a * .6}px)` : 'none' }))],
    /* la caméra va d’un cadre [x, y, largeur] à l’autre */
    cam: (t, ms, ...vues) => ['.cam', t, ms, vues.map(([x, y, w]) => ({ transform: `scale(${1600 / w}) translate(${-x}px,${-y}px)` })), { easing: 'ease-in-out' }]
  };
  E.ouverture = f => {
    E.EFFETS.ouverture = { plein: true, fond: true, ms: f.ms, sons: f.sons, dire: f.dire,
      decor: () => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f.defs === false ? '' : E.defs || ''}<g class="cam" style="transform-box:view-box;transform-origin:0 0">${f.decor()}</g></svg>`,
      jouer: k => f.film.forEach(([q, t, ms, etapes, o]) => k.tous(q).forEach(e => k.anime(e, etapes, { delay: t, duration: ms, fill: 'forwards', ...o }))) };
  };
  /* L’objectif : une fenêtre aux couleurs du jeu, avec le but en une phrase et le chemin en trois images */
  E.montrerBut = () => new Promise(ok => {
    const b = E.BUT; if (!b) return ok();
    const img = s => h('span', { class: 'but-image', html: s.startsWith('<') ? s : `<img src="${E.IMG[s]}" alt="">` });
    const f = E.fenetre('Ton objectif', b.sur, h('div', { class: 'corps but' }, h('p', { class: 'but-titre' }, b.titre),
      h('ol', { class: 'but-etapes' }, ...b.etapes.map(([i, t]) => h('li', {}, img(i), h('span', {}, t)))), E.bouton(b.bouton, () => E.fermer(), 'brillant')), 'console-but');
    E.enPause = true; E.quandFerme = () => { E.enPause = false; ok(); };
    f.querySelector('.but > .btn').focus({ preventScroll: true });
  });
})(window.MJ);
