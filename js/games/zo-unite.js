/* Mini-jeu « Quelle unité ? » (6e · chapitre 13, partie IV) : la pancarte d'un animal a perdu son unité.
   On choisit l'unité qui donne une mesure possible. Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'zo-stage', titre: 'Quelle unité ?', bouton: '🪧 Réparer les pancartes', seuils: [8, 14], unite: ['pancarte réparée', 'pancartes réparées'], titreTemps: 'Le zoo ferme !',
      regles: ['Le vent a emporté les <strong>unités</strong> des pancartes du zoo !', 'Un éléphant de 5 kg ? Absurde ! Imagine l’animal et choisis l’unité qui <strong>convient</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(MJ.Uni.REPERES);
        const [img, t, u, autres, why] = sac.pop(), us = shuffle([u, ...autres]); let fait = false;
        const trou = h('span', { class: 'zo-trou' }, '?'), [avant, apres] = t.split('…');
        const bts = us.map(x => h('button', { class: 'zo-bt', type: 'button', onclick: () => repondre(x) }, x, h('small', {}, MJ.Uni.NOM[x])));
        function repondre(x) {
          if (fait || api.fini()) return;
          fait = true; trou.textContent = u; trou.classList.add('zo-plein');
          bts.forEach((b, i) => { b.disabled = true; b.classList.toggle('zo-ok', us[i] === u); b.classList.toggle('zo-ko', us[i] === x && x !== u); });
          if (x === u) { api.bon(why); api.suivant(900); } else { api.faux(`${t.replace('…', u)}. ${why}`); api.suivant(2600); }
        }
        api.stage.dataset.rep = us.indexOf(u);
        api.stage.replaceChildren(
          h('div', { class: 'zo-fiche' }, h('img', { class: 'zo-bete', src: art.img[img], alt: '' }), h('p', { class: 'zo-pancarte' }, avant, trou, apres)),
          h('div', { class: 'zo-ligne' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['zo-unite'] = mount;
})(window.MJ);
