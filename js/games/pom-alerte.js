/* Mini-jeu « Alerte à la caserne ! » (6e · médiatrice, partie II).
   Un feu se déclare : quelle caserne est la plus proche, ou sont-elles à égale distance ? La médiatrice de [AB] est tracée.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;
  let W = 640, H = 340, LONG = [250, 330];
  let avant = '';

  function tirer() {
    const { dist, milieu, vers, sur } = MJ.Ciel;
    for (;;) {
      const t = pick([0, 0, 90, rand(-40, 40)]) * Math.PI / 180, L = t > 1 ? 180 : rand(...LONG), c = [W / 2 + rand(-30, 30), H / 2 + 14], u = [Math.cos(t), Math.sin(t)];
      const P = pick([1, -1]), A = sur(c, u, -P * L / 2), B = sur(c, u, P * L / 2), m = milieu(A, B), a = vers(A, B), v = [-a[1], a[0]];
      const bon = pick(['A', 'B', '=', '=']);
      const F = sur(sur(m, v, pick([1, -1]) * rand(55, 190)), a, bon === '=' ? 0 : (bon === 'A' ? -1 : 1) * rand(48, 130));
      const cadre = (p, x, haut, bas) => p[0] > x && p[0] < W - x && p[1] > haut && p[1] < H - bas;
      if (![A, B].every(p => cadre(p, 44, 72, 40)) || !cadre(F, 30, 62, 14)) continue;
      if ([A, B].some(p => Math.abs(p[0] - F[0]) < 66 && F[1] - p[1] > -78 && F[1] - p[1] < 96)) continue;   // rien ne se chevauche
      if (Math.abs(A[0] - B[0]) < 80 && Math.abs(A[1] - B[1]) < 120) continue;
      return { A, B, F, bon, dA: dist(A, F), dB: dist(B, F) };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [W, H, LONG] = [430, 340, [210, 280]];   // téléphone : cadre moins large
    const { T } = MJ.Ciel, { plan, lieu, image, mediatrice, trait } = MJ.Med;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pom-stage', titre: 'Alerte à la caserne !', bouton: '🚨 Prendre la garde', titreTemps: 'Fin de la garde !', unite: ['départ réussi', 'départs réussis'], seuils: [9, 16],
      consigne: 'Quelle caserne est la plus proche du feu ?',
      regles: ['La ligne rouge est la <strong>médiatrice</strong> de [AB]. Un feu <strong>sur</strong> la médiatrice est à <strong>égale distance</strong> des deux casernes.', 'Sinon, la caserne la plus proche est celle qui est <strong>du même côté</strong> que le feu.'],
      tour(api) {
        let E; do E = tirer(); while (E.bon === avant && Math.random() < .5); avant = E.bon;
        const zone = h('div', { class: 'pom-zone' });
        const camion = (p, i) => { const g = E.F[0] < p[0]; return `<g><animateMotion class="pom-anim" dur=".9s" begin="indefinite" fill="freeze" path="M${p.map(Math.round).join(' ')} L${E.F.map((x, k) => Math.round(x + (p[k] - x) * .22)).join(' ')}"/><g${g ? ' transform="scale(-1 1)"' : ''}>${image(art.img.camion, [0, 14], 58, .565)}</g></g>`; };
        const dessiner = fini => {
          const part = { A: ['A'], B: ['B'], '=': ['A', 'B'] }[E.bon];
          zone.innerHTML = plan(W, H, trait(E.A, E.B, '#1f2a44', 4) + mediatrice(E.A, E.B, W, H)
            + (fini ? ['A', 'B'].map(k => trait(E[k], E.F, part.includes(k) ? '#2b8a3e' : '#868e96', 4, 'stroke-dasharray="4 9"')).join('') : '')
            + lieu(art.img.caserne, E.A, 'A') + lieu(art.img.caserne, E.B, 'B') + image(art.img.feu, E.F, 42, 1.22, 'pom-flamme') + `<circle cx="${E.F[0]}" cy="${E.F[1]}" r="5" fill="#fff" stroke="#1f2a44" stroke-width="3"/>`
            + (fini ? part.map(k => camion(E[k])).join('') : ''), { aria: 'Plan avec deux casernes A et B, la médiatrice de [AB] et un feu' });
          if (fini) zone.querySelectorAll('.pom-anim').forEach(a => a.beginElement && a.beginElement());
        };
        const why = T(E.bon === '=' ? 'Le feu est sur la médiatrice : il est à égale distance de $A$ et de $B$.' : `Le feu est du côté de $${E.bon}$ : il est plus près de $${E.bon}$.`);
        /* toujours dans le même ordre, pour pouvoir répondre vite */
        const bts = [['A', 'Caserne A'], ['=', 'Égale distance'], ['B', 'Caserne B']].map(([k, t]) => h('button', { class: 'fo-rep', type: 'button', 'data-k': k, onclick: () => repondre(k) }, t));
        const rep = h('div', { class: 'fo-choix pom-trois-rep' }, bts);
        function repondre(k) {
          if (api.fini() || bts[0].disabled) return;
          const ok = k === E.bon;
          bts.forEach(b => { b.disabled = true; if (b.dataset.k === E.bon) b.classList.add('fo-bon'); else if (b.dataset.k === k) b.classList.add('fo-mauvais'); });
          dessiner(true);
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1250 : 3000);
        }
        api.stage.replaceChildren(zone, rep);
        dessiner(false);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pom-alerte'] = mount;
  MJ.GAMES['pom-alerte'].tirer = tirer;   // pour les vérifications
})(window.MJ);
