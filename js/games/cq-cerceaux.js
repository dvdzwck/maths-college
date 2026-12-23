/* Mini-jeu « Le saut du tigre » (6e · distance, cercle et triangles, partie II).
   Quatre cerceaux portent chacun un rayon ou un diamètre dessiné et mesuré. On demande un cerceau de diamètre (ou de rayon) donné :
   il faut passer du rayon au diamètre. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  /* Rayons des quatre cerceaux, tous différents ; vu : ce qui est dessiné sur le cerceau ('r' ou 'd') */
  function tirer() {
    const r = pick([10, 20, 30, 40, 50, 60, 15, 25, 35]), dem = pick(['r', 'd']);   // dem : ce que demande l'affiche
    const bon = { r, vu: dem === 'r' ? 'd' : 'r' };                                   // le bon cerceau montre l'autre mesure
    const v = dem === 'r' ? r : 2 * r;                                                // nombre écrit sur l'affiche
    /* pièges : le même nombre que l'affiche, mais sur la mauvaise mesure ; puis deux tailles voisines */
    const piege = dem === 'r' ? { r: v / 2, vu: 'd' } : { r: v, vu: 'r' };
    const autres = shuffle([...new Set([r + 10, r + 5, r - 5, 3 * r, r + 20])].filter(x => x > 0 && x !== piege.r && x !== r && Number.isInteger(x))).slice(0, 2).map((x, i) => ({ r: x, vu: i ? bon.vu : pick(['r', 'd']) }));
    return { dem, v, r, cerceaux: shuffle([bon, piege, ...autres]).map(c => Object.assign(c, { bon: c === bon })) };
  }
  function dessin(c, max, coul) {
    const R = 34 + 34 * c.r / max, a = pick([-35, -20, 0, 20, 35]) * Math.PI / 180, x = R * Math.cos(a), y = R * Math.sin(a), val = c.vu === 'r' ? c.r : 2 * c.r;
    return `<svg class="cq-cerceau" viewBox="0 0 180 186" aria-hidden="true"><circle cx="90" cy="82" r="${(R + 6).toFixed(1)}" fill="none" stroke="#ff922b" stroke-width="12" stroke-dasharray="9 5" class="cq-feu"/><circle cx="90" cy="82" r="${R.toFixed(1)}" fill="#fff8e1" stroke="#1b2145" stroke-width="4"/>
      <line x1="${(c.vu === 'r' ? 90 : 90 - x).toFixed(1)}" y1="${(c.vu === 'r' ? 82 : 82 - y).toFixed(1)}" x2="${(90 + x).toFixed(1)}" y2="${(82 + y).toFixed(1)}" stroke="${coul}" stroke-width="5" stroke-linecap="round"/><path d="M85 77 l10 10 m0 -10 l-10 10" stroke="#1b2145" stroke-width="3" stroke-linecap="round"/>
      <text x="90" y="180" text-anchor="middle" font-size="25" class="ob-mes" fill="${coul}">${val} cm</text></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cq-stage', titre: 'Le saut du tigre', bouton: '🐯 En piste, le tigre !', titreTemps: 'Le tigre va dormir !', unite: ['saut réussi', 'sauts réussis'], seuils: [6, 12],
      consigne: 'Choisis le bon cerceau pour le tigre.',
      regles: ['Le tigre ne saute que dans le bon cerceau. Regarde bien si le trait dessiné est un <strong>rayon</strong> ou un <strong>diamètre</strong>.', 'Rappel : <strong>diamètre = 2 × rayon</strong>.'],
      tour(api) {
        const E = tirer(), max = Math.max(...E.cerceaux.map(c => c.r)), tigre = h('img', { class: 'cq-tigre', src: art.img.tigre, alt: '' });
        const why = E.dem === 'd' ? `Diamètre ${E.v} cm : le rayon mesure ${E.v} ÷ 2 = ${E.r} cm.` : `Rayon ${E.v} cm : le diamètre mesure 2 × ${E.v} = ${2 * E.r} cm.`;
        const rep = MJ.Explo.choix(E.cerceaux.map(c => ({ bon: c.bon, html: dessin(c, max, c.vu === 'r' ? '#c2255c' : '#2b7a3e') + `<span class="cq-sr">${c.vu === 'r' ? 'rayon' : 'diamètre'}</span>` })), (ok, bt) => {
          if (api.fini()) return;
          if (ok) { const a = tigre.getBoundingClientRect(), b = bt.getBoundingClientRect(); tigre.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height * .42 - a.top - a.height / 2}px) scale(.8)`; }
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1300 : 3000);
        }, 'cq-cerceaux');
        api.stage.replaceChildren(h('div', { class: 'cq-affiche' }, tigre, h('div', { class: 'cq-question', html: `Il faut un cerceau de <b>${E.dem === 'd' ? 'diamètre' : 'rayon'} ${E.v} cm</b>.` })), rep);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cq-cerceaux'] = mount;
  MJ.GAMES['cq-cerceaux'].tirer = tirer;   // pour les vérifications
})(window.MJ);
