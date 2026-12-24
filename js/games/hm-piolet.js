/* Mini-jeu « Plante ton piolet » (4e · cosinus, partie I : hypoténuse et côté adjacent).
   Un triangle rectangle est gravé dans la glace : on touche vite l'hypoténuse ou le côté adjacent à l'angle demandé.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  /* sorte : 'hyp', 'adj' (angle marqué), 'nom' (angle seulement nommé), 'num' ou 'den' (place dans le cosinus) */
  function tirer(sorte) {
    const S = MJ.Cordee.situ(), { ang } = MJ.Trigo, A = S.A, r = sorte === 'hyp' || sorte === 'den' ? 'hyp' : 'adj', n = ang(A.nom);
    const q = { hyp: 'Touche l’hypoténuse !', adj: 'Touche le côté adjacent à l’angle marqué !', nom: `Touche le côté adjacent à l’angle ${n} !`, num: `cos(${n}) = ? ÷ $${A.hyp}$. Touche le côté qui manque !`, den: `cos(${n}) = $${A.adj}$ ÷ ? Touche le côté qui manque !` }[sorte];
    const why = r === 'hyp' ? `$[${A.hyp}]$ est en face de l’angle droit : c’est l’hypoténuse.` : `$[${A.adj}]$ touche $${S.X}$ et n’est pas l’hypoténuse : c’est le côté adjacent.`;
    return { S, sorte, r, bon: S.cle(r), q, why };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'hm-stage', titre: 'Plante ton piolet', bouton: '⛏️ Attaquer la paroi', titreTemps: 'Fin de l’entraînement !', unite: ['prise trouvée', 'prises trouvées'], seuils: [9, 16],
      consigne: 'Repère d’abord l’angle droit : l’hypoténuse est en face.',
      regles: ['Un triangle rectangle est gravé dans la glace. Plante ton piolet sur le bon côté en le <strong>touchant</strong>.', '<strong>Hypoténuse</strong> : en face de l’angle droit. <strong>Côté adjacent</strong> : il touche l’angle, mais ce n’est pas l’hypoténuse.'],
      tour(api) {
        const { T } = MJ.Ciel;
        if (!sac.length) sac = shuffle(['hyp', 'adj', 'adj', 'nom', 'nom', 'num', 'den']);
        const E = tirer(sac.pop()), petit = innerWidth < 620, zone = h('div', { class: 'hm-zone hm-glace' });
        let fait = false;
        const dessin = couleurs => { zone.innerHTML = E.S.f({ clic: true, fill: '#f4fbff', fs: petit ? 24 : 19, pad: 36, classe: 'hm-cible', angle: E.sorte === 'nom' && !fait ? null : E.S.X, couleurs }); };
        const toucher = k => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = k === E.bon, role = c => ['hyp', 'adj', 'opp'].find(r => E.S.cle(r) === c);
          dessin({ [E.r]: '#2b8a3e', ...(ok ? {} : { [role(k)]: '#e03131' }) });
          const l = zone.querySelector(`[data-cote="${k}"] .tr-seg`), m = a => (+l.getAttribute(`${a}1`) + +l.getAttribute(`${a}2`)) / 2;
          zone.querySelector('svg').insertAdjacentHTML('beforeend', `<g transform="translate(${m('x').toFixed(1)} ${m('y').toFixed(1)})"><g class="hm-coup">${art.piolet}</g></g>`);
          ok ? api.bon(T(E.why)) : api.faux(T(E.why));
          api.suivant(ok ? 1000 : 2800);
        };
        zone.addEventListener('click', e => { const g = e.target.closest('[data-cote]'); if (g) toucher(g.dataset.cote); });
        zone.addEventListener('keydown', e => { const g = e.target.closest('[data-cote]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toucher(g.dataset.cote); } });
        dessin();
        zone.querySelectorAll('[data-cote]').forEach(g => { g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Côté ${E.S.A[['hyp', 'adj', 'opp'].find(r => E.S.cle(r) === g.dataset.cote)]}`); });
        api.stage.replaceChildren(h('div', { class: 'hm-question', html: T(E.q) }), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hm-piolet'] = mount;
  MJ.GAMES['hm-piolet'].tirer = tirer;   // pour les vérifications
})(window.MJ);
