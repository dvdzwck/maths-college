/* Mini-jeu « Le tir au trébuchet » (5e · angles, partie II : vocabulaire).
   Deux remparts coupés par une route (la sécante) forment huit angles : le capitaine demande l'angle alterne-interne, correspondant
   ou opposé par le sommet à l'angle rouge ; on touche le bon angle et le trébuchet tire. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { scoreId, backHref, art }) {
    const { secante, partenaire, relation, REL, mesT, pose } = MJ.Angl;
    const ORDRE = { alt: 'l’angle <strong>alterne-interne</strong> avec l’angle rouge', cor: 'l’angle <strong>correspondant</strong> à l’angle rouge', opp: 'l’angle <strong>opposé par le sommet</strong> à l’angle rouge' };
    let sac = [];

    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'cf-stage', titre: 'Le tir au trébuchet', bouton: '🎯 Chargez !', titreTemps: 'Plus de boulets !',
      consigne: 'Touche l’angle demandé par le capitaine.', seuils: [7, 13], unite: ['tir réussi', 'tirs réussis'],
      regles: ['Une route coupe deux remparts : elle forme huit angles. Le capitaine montre l’<strong style="color:#c92a2a">angle rouge</strong> et te demande de viser un autre angle.', 'Touche le bon angle : alterne-interne, correspondant ou opposé par le sommet.'],
      tour: function tour(api) {
        if (!sac.length) sac = MJ.U.shuffle(['alt', 'alt', 'cor', 'cor', 'opp']);
        const r = sac.pop(), n = r === 'alt' ? pick([1, 2, 7, 8]) : rand(1, 8), m = partenaire(n, r);
        const cible = h('div', { class: 'cf-cible', html: secante({ t: mesT(), rot: pose(), tilt: pick([0, 0, 7, -7]), clic: true, marques: { [n]: {} }, classe: 'cf-fig-grande' }) });
        const engin = h('img', { class: 'cf-engin', src: art.img.trebuchet, alt: '' });
        const terrain = h('div', { class: 'cf-terrain' }, engin, cible);
        let fait = false;
        cible.querySelectorAll('.cf-sect').forEach(g => {
          const k = +g.dataset.n;
          if (k === n) { g.classList.add('cf-donne'); return; }
          g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Angle ${k}`);
          const tirer = () => {
            if (fait || api.fini()) return;
            fait = true; tir(g);
            cible.querySelector(`[data-n="${m}"]`).classList.add('cf-touche');
            if (k === m) { api.bon(`Angles ${REL[r]} !`); api.plus(950, () => tour(api)); }
            else {
              g.classList.add('cf-manque');
              const q = REL[relation(n, k)];
              api.faux(`${q ? `Celui-ci et l’angle rouge sont ${q}` : 'Cet angle n’a pas de relation particulière avec l’angle rouge'}. La bonne réponse est en vert.`);
              api.plus(2500, () => tour(api));
            }
          };
          g.addEventListener('click', tirer);
          g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tirer(); } });
        });
        /* Le boulet vole du trébuchet jusqu'à l'angle touché */
        function tir(g) {
          const T = terrain.getBoundingClientRect(), E = engin.getBoundingClientRect(), G = g.getBoundingClientRect();
          const x0 = E.left - T.left + E.width * .5, y0 = E.top - T.top + E.height * .1, x1 = G.left - T.left + G.width / 2, y1 = G.top - T.top + G.height / 2;
          const bl = h('div', { class: 'cf-boulet' });
          terrain.append(bl);
          if (bl.animate) bl.animate([{ transform: `translate(${x0}px, ${y0}px)` }, { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 40}px)` }, { transform: `translate(${x1}px, ${y1}px)` }], { duration: 380, easing: 'linear', fill: 'forwards' });
          setTimeout(() => bl.remove(), 700);
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'cf-ordre', html: `Vise ${ORDRE[r]} !` }), terrain);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.trebuchet = mount;
})(window.MJ);
