/* Mini-jeu « L’inspecteur du chantier » (3e · réciproque de Thalès, parties II et III). Jeu de réflexes : 60 s, 3 vies.
   Deux poutres orange sur un plan coté : parallèles ou pas ? La figure est à main levée, il faut comparer les rapports.
   Un plan sur six est piégé : rapports égaux, mais points pas dans le même ordre. */
(function (MJ) {
  const { h, pick } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { noms } = MJ.Th;
    const { mesures, figLeg, preuve, d1, d2, position } = MJ.Rec;

    return MJ.Cht.jeu(root, {
      scoreId, backHref, titre: 'L’inspecteur du chantier', bouton: '🔎 Inspecter',
      consigne: 'Les poutres orange sont-elles parallèles ? Compare les rapports !', seuils: [5, 9], unite: ['plan contrôlé', 'plans contrôlés'],
      regles: ['L’inspecteur contrôle les poutres orange de chaque plan. Les figures sont faites à main levée : ne te fie pas à tes yeux, <strong>compare les rapports</strong>.',
        'Rapports égaux <strong>et</strong> points dans le même ordre : parallèles. Sinon, non !'],
      tour(api) {
        const n = noms(), t = pick(['emb', 'emb', 'emb', 'pap', 'pap', 'ordre']);
        const m = mesures({ type: t, egal: Math.random() < .58, k: pick([[1, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4]]) });
        const plan = h('div', { class: 'ct-ligne' }, h('img', { src: art.img.architecte, alt: '', class: 'ct-deco' }), MJ.Cht.zoneFig(figLeg(n, m) + `<p class="ct-don">${position(n, m)}</p>`));
        const zone = MJ.Cht.choix([{ html: '✓ Parallèles', bon: m.para }, { html: '✗ Pas parallèles', bon: !m.para }], ok => {
          if (api.fini()) return;
          if (ok) { plan.classList.add('ct-ok'); api.bon(); api.plus(700, () => this.tour(api)); }
          else { api.faux(preuve(n, m)); api.plus(3000, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'eg-cartel' }, h('strong', {}, `${d1(n)} et ${d2(n)} : parallèles ?`)), plan, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.rcinspecteur = mount;
})(window.MJ);
