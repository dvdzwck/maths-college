/* Mini-jeu « Les cordes de l’arpenteur » (3e · théorème de Thalès, partie II). Jeu de réflexion : 8 questions sans chrono.
   Deux petites étapes, sans brouillon : combien de fois le grand triangle est-il plus grand (2, 3, 4 ou 5) ?
   Puis la longueur qui manque, en multipliant ou en divisant par ce nombre. Une erreur à la première étape donne un indice, sans pénalité. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { noms, seg, casSimple, fig } = MJ.Th;

    function epreuve() {
      const t = pick(['emb', 'emb', 'pap']), n = noms(), c = casSimple(), L = c.L, q = c.q;
      const quoi = pick(['SC', 'MN', 'BC', 'SN']), autre = { SC: 'SN', SN: 'SC', MN: 'BC', BC: 'MN' }[quoi], grand = quoi === 'SC' || quoi === 'BC';
      const bon = L[quoi], x = L[autre];
      return { t, n, c, q, L, quoi, grand, bon, lab: { SM: L.SM, SB: L.SB, [autre]: x, [quoi]: '?' },
        faux: grand ? [x + q, x + L.SB - L.SM, bon + q, bon - x] : [x - q, x - (L.SB - L.SM), bon + 1, bon + q, x * q],
        why: `${seg(n, quoi)} = ${x} ${grand ? '×' : '÷'} ${q} = ${bon} m.` };
    }

    return MJ.Egy.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'eg-cordes', titre: 'Les cordes de l’arpenteur', bouton: '🪢 Tendre les cordes',
      consigne: 'Compare d’abord les deux triangles. Les cordes bleues sont parallèles.', unite: ['corde juste', 'cordes justes'],
      regles: ['Les arpenteurs du pharaon tendent des cordes : les deux cordes bleues sont <strong>parallèles</strong>.',
        'Trouve d’abord <strong>combien de fois</strong> le grand triangle est plus grand que le petit. Avec Thalès, ce nombre est le même pour les trois côtés : sers-t’en pour la corde qui manque.'],
      tour(api) {
        const E = epreuve(), { n, L, q } = E;
        const titre = h('strong', {}), rappel = h('small', {});
        const terrain = h('div', { class: 'eg-terrain' },
          h('div', { class: 'eg-figzone', html: fig({ type: E.t, n, k: E.t === 'pap' ? Math.min(1.1, E.c.k + .2) : E.c.k, cotes: E.lab, cotation: true, fs: 20 }) }),
          h('img', { src: art.img.pyramides, alt: '', class: 'eg-deco-pyr' }));
        const zone = h('div', { class: 'eg-zone-rep' });
        api.stage.replaceChildren(h('div', { class: 'eg-cartel' }, titre, rappel), terrain, zone);
        etape1();

        function etape1() {
          titre.textContent = 'Le grand triangle est combien de fois plus grand ?';
          rappel.textContent = `${seg(n, 'SM')} = ${L.SM} m et ${seg(n, 'SB')} = ${L.SB} m`;
          zone.replaceChildren(h('div', { class: 'fo-choix eg-fois' }, [2, 3, 4, 5].map(k => {
            const bt = h('button', { class: 'fo-rep', type: 'button', onclick: () => {
              if (api.fini()) return;
              if (k === q) { sound('pop'); api.info.innerHTML = `Oui : ${L.SM} × ${q} = ${L.SB}.`; return etape2(); }
              sound('bad'); bt.disabled = true; bt.classList.add('fo-mauvais');
              api.info.innerHTML = `${L.SM} × ${k} = ${L.SM * k}. Cherche le nombre qui donne ${L.SB}.`;
            } }, `${k} fois`);
            return bt;
          })));
        }
        const suite = () => this.tour(api);
        function etape2() {
          titre.textContent = `Longueur ${seg(n, E.quoi)} ?`;
          rappel.textContent = `Le grand triangle est ${q} fois plus grand que le petit.`;
          const faux = shuffle([...new Set(E.faux.filter(x => x > 0 && x !== E.bon))]).slice(0, 3);
          zone.replaceChildren(MJ.Egy.choix([{ html: E.bon + ' m', bon: true }, ...faux.map(x => ({ html: x + ' m', bon: false }))], ok => {
            if (api.fini()) return;
            if (ok) { terrain.classList.add('eg-tendu'); api.bon(E.why); api.plus(1500, suite); }
            else { api.faux(E.why); api.plus(3200, suite); }
          }));
        }
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thcordes = mount;
})(window.MJ);
