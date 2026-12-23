/* Mini-jeu « Ça déborde ? » (5e · chapitre 15) : on veut verser un liquide (en mL, cL, L ou dm³) dans un récipient dont on connaît les dimensions.
   Ça rentre ou ça déborde ? Il faut calculer le volume et convertir, vite. Le récipient se remplit après la réponse. Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const CYL = [[20, 5], [30, 4], [50, 6], [10, 9], [25, 4], [12, 10], [40, 5]];   // aire de la base (cm²), hauteur (cm)

  /* Un récipient : volume en cm³, dessin selon le niveau du liquide, calcul */
  function recipient() {
    const { pave, cylindre, cube, PAVES, labPave } = MJ.Vol;
    return pick([
      () => { const p = pick(PAVES); return { V: p.V, fig: eau => pave({ ...p, lab: labPave(p), eau, py: 120 }), calc: `${p.L} × ${p.l} × ${p.h}` }; },
      () => { const p = pick(PAVES); return { V: p.V, fig: eau => pave({ ...p, lab: labPave(p), eau, py: 120 }), calc: `${p.L} × ${p.l} × ${p.h}` }; },
      () => { const c = pick([2, 3, 4, 5, 10]); return { V: c ** 3, fig: eau => cube(c, c + ' cm', { eau }), calc: `${c} × ${c} × ${c}` }; },
      () => { const [A, H] = pick(CYL); return { V: A * H, fig: eau => cylindre({ r: 3, h: 3 + H * .4, lab: { aire: `base : ${A} cm²`, h: H + ' cm' }, eau, py: 120 }), calc: `${A} × ${H}` }; }
    ])();
  }
  /* Un volume de liquide nettement plus petit ou plus grand, dans une unité simple à lire */
  function liquide(V, deborde) {
    const brut = V * (deborde ? pick([1.3, 1.5, 2, 3]) : pick([.4, .5, .7, .8])), pas = V >= 200 ? 50 : V >= 50 ? 10 : 5;
    let x = Math.max(pas, Math.round(brut / pas) * pas);
    if (deborde && x <= V) x = (Math.floor(V / pas) + 1) * pas;
    if (!deborde) while (x >= V && x > 1) x -= x > 5 ? 5 : 1;
    const us = ['mL', 'cm³'];
    if (x % 10 === 0) us.push('cL', 'cL');
    if (x % 100 === 0) us.push('L', 'dm³');
    const u = pick(us);
    return { x, u, t: MJ.Vol.m(MJ.Vol.convertir(x, 'cm³', u), u) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'lv-stage', titre: 'Ça déborde ?', bouton: '💧 Ouvrir le robinet', seuils: [7, 13], unite: ['récipient bien jugé', 'récipients bien jugés'],
      titreTemps: 'Le robinet est fermé !',
      regles: ['Litron veut verser un liquide dans un récipient. Calcule vite le volume du récipient : <strong>ça rentre</strong> ou <strong>ça déborde</strong> ?', 'Attention aux unités : 1 mL = 1 cm³, 1 cL = 10 cm³ et 1 L = 1 000 cm³.'],
      tour(api) {
        const trop = Math.random() < .5, R = recipient(), q = liquide(R.V, trop), { m } = MJ.Vol;
        const cuve = h('div', { class: 'lv-cuve', html: R.fig(0) });
        const rep = MJ.Explo.choix([{ html: '✅ Ça rentre', bon: !trop }, { html: '💦 Ça déborde', bon: trop }], ok => {
          cuve.innerHTML = R.fig(trop ? 1 : q.x / R.V);
          cuve.classList.toggle('lv-trop', trop);
          const why = `Récipient : ${R.calc} = ${m(R.V, 'cm³')}. Liquide : ${q.u === 'cm³' ? '' : q.t + ' = '}${m(q.x, 'cm³')}.`;
          if (ok) { api.bon(why); api.suivant(1300); } else { api.faux(why); api.suivant(3200); }
        }, 'lv-deux');
        api.stage.replaceChildren(
          h('div', { class: 'lv-ordre' }, h('img', { src: art.img[['pichet', 'fiole', 'erlenmeyer'][num++ % 3]], alt: '' }), h('span', {}, 'Je verse ', h('strong', {}, q.t), ' dans ce récipient.')),
          cuve, rep);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lv-deborde'] = mount;
})(window.MJ);
