/* Mini-jeu « Les cordes de l’arpenteur » (3e · théorème de Thalès, partie II). Jeu de réflexion : 8 questions sans chrono.
   Les arpenteurs égyptiens tendent des cordes en configuration emboîtée ou papillon : quelle longueur de corde manque ?
   Les longueurs sont choisies pour que le produit en croix se fasse de tête.
   Les mauvaises réponses viennent des erreurs classiques : rapport à l'envers, addition au lieu du rapport, MB au lieu de SB. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { noms, seg, cas, fig, fmt, rap } = MJ.Th;

    function epreuve() {
      const t = pick(['emb', 'emb', 'pap']), n = noms(), c = cas({ demi: Math.random() < .3 }), L = c.L;
      const quoi = pick(t === 'emb' ? ['SC', 'MN', 'BC', 'SN', 'NC'] : ['SC', 'MN', 'BC', 'SN']);
      let cotes, bon = L[quoi], faux;
      if (quoi === 'SC') { cotes = { SM: L.SM, SB: L.SB, SN: L.SN }; faux = [L.SN * c.k, L.SN + L.SB - L.SM, L.SN * 2]; }
      else if (quoi === 'SN') { cotes = { SM: L.SM, SB: L.SB, SC: L.SC }; faux = [L.SC / c.k, L.SC - (L.SB - L.SM), L.SC / 2]; }
      else if (quoi === 'MN') { cotes = { SM: L.SM, SB: L.SB, BC: L.BC }; faux = [L.BC / c.k, L.BC - (L.SB - L.SM), L.BC / 2]; }
      else if (quoi === 'BC') {
        if (t === 'emb' && Math.random() < .5) { cotes = { SM: L.SM, MB: L.MB, MN: L.MN }; faux = [L.MN * L.MB / L.SM, L.MN * c.k, L.MN + L.MB]; }
        else { cotes = { SM: L.SM, SB: L.SB, MN: L.MN }; faux = [L.MN * c.k, L.MN + L.SB - L.SM, L.MN * 2]; }
      } else { cotes = { SM: L.SM, SB: L.SB, SN: L.SN }; faux = [L.SC, L.SN / c.k, L.NC + 1]; }
      const lab = {}; Object.entries(cotes).forEach(([k, x]) => { lab[k] = fmt(x); });
      if (quoi !== 'NC') lab[quoi] = '?';
      const donnees = Object.entries(cotes).map(([k, x]) => `${seg(n, k)} = ${fmt(x)}`).join(' ; ');
      const sb = cotes.MB != null ? `${seg(n, 'SB')} = ${fmt(L.SM)} + ${fmt(L.MB)} = ${fmt(L.SB)}, puis ` : '';
      const why = quoi === 'NC'
        ? `${seg(n, 'SC')} = ${fmt(L.SN)} × ${fmt(L.SB)} ÷ ${fmt(L.SM)} = ${fmt(L.SC)}, donc ${seg(n, 'NC')} = ${fmt(L.SC)} − ${fmt(L.SN)} = ${fmt(L.NC)}.`
        : `${sb}${rap(seg(n, 'SM'), seg(n, 'SB'))} = ${rap(seg(n, quoi === 'SC' || quoi === 'SN' ? 'SN' : 'MN'), seg(n, quoi === 'SC' || quoi === 'SN' ? 'SC' : 'BC'))} (rapport ${MJ.Th.fr(c.p, c.q)}) : ${seg(n, quoi)} = ${fmt(bon)}.`;
      return { t, n, c, lab, bon, faux, quoi, donnees, why };
    }

    return MJ.Egy.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'eg-cordes', titre: 'Les cordes de l’arpenteur', bouton: '🪢 Tendre les cordes',
      consigne: 'Quelle longueur de corde manque ? Les cordes bleues sont parallèles.', unite: ['corde juste', 'cordes justes'],
      regles: ['Les arpenteurs du pharaon tendent des cordes : les deux cordes bleues sont <strong>parallèles</strong>.',
        'Écris dans ta tête l’égalité des rapports, puis fais le <strong>produit en croix</strong>. Gare au piège : le rapport part toujours du sommet commun.'],
      tour(api) {
        const E = epreuve();
        const titre = E.quoi === 'NC' ? `Longueur ${seg(E.n, 'NC')} ?` : `Longueur ${seg(E.n, E.quoi)} ?`;
        const panneau = h('div', { class: 'eg-cartel' }, h('strong', {}, titre), h('small', {}, `${E.donnees} (en m) · (${seg(E.n, 'MN')}) // (${seg(E.n, 'BC')})`));
        const terrain = h('div', { class: 'eg-terrain' },
          h('div', { class: 'eg-figzone', html: fig({ type: E.t, n: E.n, k: E.t === 'pap' ? Math.min(1.1, E.c.k + .2) : E.c.k, cotes: E.lab, cotation: true, fs: 20 }) }),
          h('img', { src: art.img.pyramides, alt: '', class: 'eg-deco-pyr' }));
        const reps = [{ html: fmt(E.bon) + ' m', bon: true }, ...shuffle([...new Set(E.faux.filter(x => x > 0 && Math.abs(x - E.bon) > 1e-9).map(x => Math.round(x * 100) / 100))]).slice(0, 3).map(x => ({ html: fmt(x) + ' m', bon: false }))];
        const zone = MJ.Egy.choix(reps, ok => {
          if (api.fini()) return;
          if (ok) { terrain.classList.add('eg-tendu'); api.bon(E.why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(3200, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, terrain, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thcordes = mount;
})(window.MJ);
