/* Mini-jeu « Flotte ou coule ? » (4e · vitesses, partie III : masse volumique ; exercice 8 de la leçon).
   Des colis mystère tombent du pont dans la rivière. Avec la masse et le volume, l'élève décide : masse volumique inférieure à 1 g/cm³, ça flotte.
   Le colis plonge, s'ouvre et montre l'objet. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, sound } = MJ.U;
  const { nb } = MJ.Vit;
  const { OBJETS } = MJ.Velo;

  let avant = null;
  function partie(n) {
    const flotte = Math.random() < .5, o = pick(OBJETS.filter(x => (x.L[0][0] < x.L[0][1]) === flotte && x !== avant)), [m, v] = pick(o.L);
    avant = o;
    const kg = n > 4 && m >= 100 && Math.random() < .5;                // plus tard, certaines masses sont en kilogrammes
    return { o, m, v, flotte, kg, t: kg ? `${nb(m / 1000)} kg` : `${m} g` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'vl-stage vl-riviere', titre: 'Flotte ou coule ?', bouton: '🌊 Au bord de l’eau', seuils: [7, 13], unite: ['colis bien jugé', 'colis bien jugés'], titreTemps: 'Le pont est vide !',
      consigne: 'Compare la masse volumique du colis à celle de l’eau : 1 g/cm³.',
      regles: ['Des colis mystère tombent du pont. Masse volumique = <strong>masse ÷ volume</strong>. Celle de l’eau est <strong>1 g/cm³</strong>.', 'Moins que 1 g/cm³ : ça <strong>flotte</strong>. Plus que 1 g/cm³ : ça <strong>coule</strong>. Vérifie bien l’unité de la masse !'],
      tour(api) {
        const P = partie(n++), r = P.m / P.v;
        let fait = false;
        const colis = h('div', { class: 'vl-colis' }, h('b', {}, '?'), h('span', {}, P.t), h('span', {}, `${P.v} cm³`));
        const vue = h('div', { class: 'vl-pont' }, h('div', { class: 'vl-tablier' }), h('div', { class: 'vl-flots' }), colis);
        const simple = Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? `= ${nb(r)}` : r < 1 ? '&lt; 1' : '&gt; 1';
        const why = `${P.kg ? `${P.t} = ${P.m} g. ` : ''}${P.m} ÷ ${P.v} ${simple}, donc ${P.o.nom} ${P.flotte ? 'flotte' : 'coule'}.`;
        const repondre = (dit, bt) => {
          if (fait || api.fini()) return;
          fait = true; bts.forEach(b => { b.disabled = true; });
          const ok = dit === P.flotte;
          bts[P.flotte ? 0 : 1].classList.add('vl-ok'); if (!ok) bt.classList.add('vl-ko');
          colis.innerHTML = ''; colis.classList.add('vl-ouvre', P.flotte ? 'vl-surface' : 'vl-fond'); colis.append(h('img', { src: art.img[P.o.img], alt: P.o.nom })); sound('pop');
          ok ? api.bon(why) : api.faux(why); api.suivant(ok ? 1300 : 3000);
        };
        const bts = [[true, '🛟 Flotte', 'moins que 1 g/cm³'], [false, '⚓ Coule', 'plus que 1 g/cm³']].map(([v, t, s], i) => { const b = h('button', { type: 'button', class: `vl-gros vl-g${i}`, onclick: () => repondre(v, b) }, h('strong', {}, t), h('small', {}, s)); return b; });
        api.stage.innerHTML = '';
        api.stage.append(vue, h('div', { class: 'vl-boutons' }, bts), MJ.Velo.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vl-flotte'] = mount;
  mount.partie = partie;
})(window.MJ);
