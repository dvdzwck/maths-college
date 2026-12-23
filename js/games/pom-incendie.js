/* Mini-jeu « L'incendie à égale distance » (6e · médiatrice, partie II).
   Sur un plan quadrillé, l'incendie est dans une rue donnée et à égale distance des deux casernes : on touche le bon croisement.
   Il faut imaginer la médiatrice de [AB]. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const K = 46, M = 34;
  let NX = 12, NY = 7;
  const RUES = ['des Lilas', 'du Marché', 'de la Gare', 'du Port', 'des Écoles', 'du Moulin', 'des Tilleuls', 'du Stade'];

  /* type : 'hv' ([AB] horizontal ou vertical), 'diag' ([AB] en diagonale des carreaux), 'biais' ([AB] penché) */
  function tirer(type) {
    for (;;) {
      const A = [rand(0, NX), rand(1, NY)], d = type === 'hv' ? pick([[4, 0], [6, 0], [8, 0], [0, 4], [0, 6], [2, 0]]) : type === 'diag' ? pick([[4, 4], [2, 2], [4, -4], [2, -2], [3, 3], [3, -3]]) : pick([[4, 2], [2, 4], [4, -2], [2, -4]]);
      const B = [A[0] + d[0], A[1] + d[1]];
      if (B[0] < 0 || B[0] > NX || B[1] < 1 || B[1] > NY) continue;
      const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], n = type === 'hv' ? (d[0] ? [0, 1] : [1, 0]) : type === 'diag' ? [1, -Math.sign(d[1])] : [-d[1] / 2, d[0] / 2];
      const pas = type === 'diag' && d[0] % 2 ? .5 : 1, t = pick([-3, -2, -1, 0, 1, 2, 3]) + (pas === .5 ? .5 : 0), F = [m[0] + t * n[0], m[1] + t * n[1]];
      if (F[0] < 0 || F[0] > NX || F[1] < 0 || F[1] > NY || (t === 0 && Math.random() < .8)) continue;
      /* la rue : horizontale ou verticale, elle ne suit pas la médiatrice et ne passe pas par une caserne */
      const sens = type === 'hv' ? (d[0] ? 'h' : 'v') : pick(['h', 'v']), rue = sens === 'h' ? F[1] : F[0], k = sens === 'h' ? 1 : 0;
      if (A[k] === rue || B[k] === rue) continue;
      if ([A, B].some(p => Math.abs(p[0] - F[0]) < 2 && Math.abs(p[1] - F[1]) < 2)) continue;
      return { type, A, B, F, sens, rue, nom: pick(RUES) };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [NX, NY] = [8, 7];   // téléphone : moins de colonnes, donc des carreaux plus grands
    const { T, ecoute, dist } = MJ.Ciel, { plan, lieu, image, mediatrice, trait } = MJ.Med;
    const W = NX * K + 2 * M, H = NY * K + 2 * M + 14, px = p => [M + p[0] * K, M + 6 + p[1] * K];
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'pom-stage', titre: 'L’incendie à égale distance', bouton: '🚒 Partir en mission', titreFin: 'Tous les incendies sont éteints !', unite: ['incendie localisé', 'incendies localisés'],
      consigne: 'Touche le croisement où se trouve l’incendie.',
      regles: ['L’incendie est à <strong>égale distance</strong> des casernes A et B, et dans la rue <strong>jaune</strong>.', 'Imagine la <strong>médiatrice</strong> de [AB] : le milieu, puis l’angle droit. Où coupe-t-elle la rue ?'],
      tour(api) {
        if (!sac.length) sac = shuffle(['hv', 'hv', 'hv', 'hv', 'diag', 'diag', 'biais', 'biais']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'pom-zone' }), A = px(E.A), B = px(E.B), F = px(E.F);
        let essais = 0, fait = false;
        const bouts = E.sens === 'h' ? [px([-.5, E.rue]), px([NX + .5, E.rue])] : [px([E.rue, -.5]), px([E.rue, NY + .5])];
        const rayons = (p, c) => trait(A, p, c, 3.5, 'stroke-dasharray="3 9"') + trait(B, p, c, 3.5, 'stroke-dasharray="3 9"');
        function dessiner(rate) {
          let s = '';
          for (let i = 0; i <= NX; i++) s += trait(px([i, 0]), px([i, NY]), '#cdbfa3', 1.5);
          for (let j = 0; j <= NY; j++) s += trait(px([0, j]), px([NX, j]), '#cdbfa3', 1.5);
          s += trait(...bouts, '#1f2a44', 19) + trait(...bouts, '#ffd43b', 14) + trait(A, B, '#1f2a44', 4);
          if (fait) s += mediatrice(A, B, W, H) + rayons(F, '#2b8a3e');
          if (rate) s += rayons(rate, '#c92a2a');
          s += lieu(art.img.caserne, A, 'A', { l: 56 }) + lieu(art.img.caserne, B, 'B', { l: 56 });
          if (rate) s += `<circle cx="${rate[0]}" cy="${rate[1]}" r="8" fill="#c92a2a" stroke="#fff" stroke-width="2.5"/>`;
          if (fait) s += image(art.img.feu, [F[0], F[1] + 6], 42, 1.22, 'pom-flamme');
          else for (let k = 0; k <= (E.sens === 'h' ? NX : NY); k++) { const q = E.sens === 'h' ? [k, E.rue] : [E.rue, k], p = px(q); s += `<g class="pom-noeud" data-p="${q}" role="button" tabindex="0" aria-label="croisement ${k + 1}"><circle cx="${p[0]}" cy="${p[1]}" r="8"/><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="transparent" stroke="none"/></g>`; }
          zone.innerHTML = plan(W, H, s, { role: 'group', aria: 'Plan quadrillé avec deux casernes et une rue jaune' });
        }
        ecoute(zone, t => {
          if (fait || api.fini()) return;
          const q = t.split(',').map(Number), ok = Math.abs(dist(q, E.A) - dist(q, E.B)) < 1e-6;
          if (!ok && !essais++) { dessiner(px(q)); return api.essai(T(`Ce point est plus près de $${dist(q, E.A) < dist(q, E.B) ? 'A' : 'B'}$. Cherche d’abord le milieu de $[AB]$, puis l’angle droit.`)); }
          fait = true; dessiner(ok ? null : px(q));
          const why = T('L’incendie est au point d’intersection de la rue et de la médiatrice de $[AB]$.');
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'pom-question', html: T(`Incendie rue ${E.nom} (en jaune), à égale distance de $A$ et de $B$ !`) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pom-incendie'] = mount;
  MJ.GAMES['pom-incendie'].tirer = tirer;   // pour les vérifications
})(window.MJ);
