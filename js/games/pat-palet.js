/* Mini-jeu « Le tir au palet » (4e · Translations, partie I : image d'un point sur quadrillage).
   Une flèche dessinée sur la glace montre la translation : on touche le nœud où le palet va s'arrêter.
   Jeu de réflexes : 60 s, 3 vies. Le palet glisse ensuite pour vérifier. */
(function (MJ) {
  const { h } = MJ.U;

  function mount(root, { scoreId, backHref, art }) {
    const X = MJ.Glace, { ecoute } = MJ.Ciel;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pat-stage', titre: 'Le tir au palet', bouton: '🏒 Premier tir', titreTemps: 'Fin du match !', unite: ['but', 'buts'], seuils: [6, 11],
      consigne: 'Le palet glisse comme la flèche. Où s’arrête-t-il ?',
      regles: ['La flèche rouge, de M vers N, montre une <strong>translation</strong>.', 'Le palet fait exactement le même déplacement : touche l’endroit de la glace où il va s’arrêter.'],
      tour(api) {
        const petit = innerWidth < 620, W = petit ? 8 : 12, H = petit ? 8 : 7, K = petit ? 42 : 44, t = X.translation(W, H, { X: 6, Y: 4 }), zone = h('div', { class: 'pat-zone' });
        const G = X.glace(W, H, { K, M: 36, fs: 24 }).fleche(t.M, t.N, { c: X.ROUGE }).point(t.M, 'M', { c: X.ROUGE, a: t.v[1] > 0 ? 270 : 90 }).point(t.N, 'N', { c: X.ROUGE, a: t.v[1] < 0 ? 270 : 90 });
        G.brut('<g class="pat-reponse"></g>');
        G.brut(`<g class="pat-mobile" pointer-events="none"><image href="${art.img.palet}" x="${G.X(t.A[0]) - 23}" y="${G.Y(t.A[1]) - 16}" width="46" height="32"/></g>`);
        X.noeuds(G, W, H, [t.A]);
        zone.innerHTML = G.svg({ classe: 'pat-jeu', aria: 'La patinoire quadrillée, une flèche de M vers N et un palet' });
        let fait = false;
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          fait = true;
          const q = p.split(',').map(Number), ok = X.egal(q, t.B), g = zone.querySelector('.pat-reponse'), rond = (z, c) => `<circle cx="${G.X(z[0])}" cy="${G.Y(z[1])}" r="17" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="4"/>`;
          g.innerHTML = rond(t.B, X.VERT) + (ok ? '' : rond(q, '#e03131'));
          X.glisser(zone.querySelector('.pat-mobile'), t.v[0] * K, -t.v[1] * K);
          ok ? api.bon(`${X.depl(t.v)}.`) : api.faux(`De M à N : ${X.depl(t.v)}.`);
          api.suivant(ok ? 1100 : 2800);
        });
        api.stage.replaceChildren(zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pat-palet'] = mount;
})(window.MJ);
