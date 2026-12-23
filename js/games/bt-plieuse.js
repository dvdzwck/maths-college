/* Mini-jeu « La plieuse de carton » (5e · chapitre 14, partie III) : une figure de 6 carrés arrive sur la plieuse. Est-ce un patron du cube ?
   Après la réponse, la figure se plie vraiment : le cube se ferme, ou deux faces se superposent (en rouge). Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h } = MJ.U;
  function mount(root, { art, scoreId, backHref }) {
    let suite = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bt-stage', titre: 'La plieuse de carton', bouton: '📦 Lancer la plieuse', seuils: [7, 13], unite: ['carton bien jugé', 'cartons bien jugés'], titreTemps: 'La plieuse s’arrête !',
      regles: ['Des cartons de 6 carrés défilent. Plie-les dans ta tête : est-ce un <strong>patron du cube</strong> ?', 'Après ta réponse, la machine plie le carton : tu vois tout de suite si le cube se ferme.'],
      tour(api) {
        if (!suite.length) suite = MJ.U.shuffle([true, true, true, false, false, false]);
        const z = MJ.Bati.tireCube(suite.pop()), zone = h('div', { class: 'bt-machine', html: MJ.Bati.pliage(z.N, { px: 250 }) });
        let fait = false;
        const rep = oui => {
          if (fait || api.fini()) return;
          fait = true;
          const juste = oui === z.bon;
          boutons.querySelectorAll('button').forEach(b => { b.disabled = true; });
          boutons.children[z.bon ? 0 : 1].classList.add('fo-bon');
          if (!juste) boutons.children[z.bon ? 1 : 0].classList.add('fo-mauvais');
          juste ? api.bon(z.why) : api.faux(z.why);
          MJ.Bati.animer(zone, z.N, { px: 250, couleur: i => (z.bon ? '#a9e2b4' : z.double.includes(i) ? '#f08a7c' : '#ffd9a0') }, juste ? 600 : 1100);
          api.suivant(juste ? 1100 : 3000);
        };
        const boutons = h('div', { class: 'fo-choix' },
          h('button', { class: 'fo-rep', type: 'button', onclick: () => rep(true) }, '📦 Ça fait un cube'),
          h('button', { class: 'fo-rep', type: 'button', onclick: () => rep(false) }, '✖ Ça ne marche pas'));
        api.stage.replaceChildren(h('div', { class: 'bt-ordre' }, 'Patron du cube, ou pas ?'), h('div', { class: 'bt-ligne' }, h('img', { src: art.img.marteau, alt: '', class: 'bt-petit' }), zone, h('img', { src: art.img.rabot, alt: '', class: 'bt-petit' })), boutons);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bt-plieuse'] = mount;
})(window.MJ);
