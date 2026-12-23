/* Mini-jeu « Où est l'axe ? » (6e · symétrie axiale, parties I et II).
   Une bannière et son image : parmi quatre cordes de couleur, laquelle est l'axe de symétrie ? Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const TEINTES = ['#7b3fb5', '#d9480f', '#2b8a3e', '#343a40'];

  function mount(root, { scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, { plan, sym, BLEU, ROUGE, VERT } = MJ.Sym;
    const W = innerWidth < 620 ? 9 : 12, H = 7;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ca-stage', titre: 'Où est l’axe ?', bouton: '🪢 Tendre les cordes', titreFin: 'Les bannières sont accrochées !', unite: ['axe retrouvé', 'axes retrouvés'],
      consigne: 'Quelle corde est l’axe de symétrie des deux bannières ?',
      regles: ['La bannière <strong>rouge</strong> est l’image de la bannière <strong>bleue</strong>, mais l’axe s’est mélangé à d’autres cordes.', 'Relie un point à son image : l’axe passe par le <strong>milieu</strong>, à <strong>angle droit</strong>.'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['diag', 'horiz', 'diag', 'vert']), ...shuffle(['vert', 'horiz', 'vert', 'horiz'])];
        const E = MJ.Carn.corde(sac.pop(), W, H), zone = h('div', { class: 'ca-zone' });
        let fait = false;
        function dessiner(rate) {
          const G = plan(W, H, { trait: '#e6dcec', M: 34 }).poly(E.P).poly(E.Q, { c: ROUGE });
          if (rate != null) G.brut(`<polygon points="${E.P.map(p => sym(p, E.L[rate])).map(p => `${G.X(p[0])},${G.Y(p[1])}`).join(' ')}" fill="none" stroke="${TEINTES[rate]}" stroke-width="3.5" stroke-dasharray="7 6"/>`, 'bas');
          E.L.forEach((s, i) => {
            if (fait && i !== E.bon) return;
            G.axe(s, { c: TEINTES[i], nom: false });
            const k = s.type === 'diag' ? Math.min(W - s.O[0], H - s.O[1]) : 0;
            const [p, q, n] = s.type === 'vert' ? [[s.x, 0], [s.x, H], [s.x, H + .65]] : s.type === 'horiz' ? [[0, s.y], [W, s.y], [W + .65, s.y]] : [s.O, [s.O[0] + k, s.O[1] + k], [s.O[0] - .45, -.55]];
            G.brut(`<g${fait ? '' : ` class="ca-corde" data-p="${i}" role="button" tabindex="0" aria-label="corde ${i + 1}"`}><line x1="${G.X(p[0])}" y1="${G.Y(p[1])}" x2="${G.X(q[0])}" y2="${G.Y(q[1])}" stroke="transparent" stroke-width="20"/><circle cx="${G.X(n[0])}" cy="${G.Y(n[1])}" r="12" fill="${TEINTES[i]}" stroke="#fff" stroke-width="2"/><text x="${G.X(n[0])}" y="${G.Y(n[1]) + 5.5}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${i + 1}</text></g>`);
          });
          if (fait) E.P.forEach((p, i) => G.seg(p, E.Q[i], { c: VERT, w: 2.5, dash: true }));
          zone.innerHTML = G.svg({ classe: 'ca-grand', aria: 'Deux bannières symétriques et des cordes numérotées' }).replace('role="img"', 'role="group"');
        }
        const R = MJ.Explo.essais(api, E.L.map((s, i) => ({ html: `<span class="ca-num" style="--pot:${TEINTES[i]}">${i + 1}</span>`, bon: i === E.bon })), {
          classe: 'ca-quatre', indice: 'Le pointillé montre où arrive la bannière bleue si on plie le long de cette corde.', pourquoi: 'L’axe passe au milieu entre chaque point et son image, à angle droit.',
          rate: dessiner, fin: () => { fait = true; dessiner(); }
        });
        ecoute(zone, i => R.repondre(+i));
        api.stage.replaceChildren(zone, R.el);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ca-corde'] = mount;
})(window.MJ);
