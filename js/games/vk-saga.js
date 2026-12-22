/* Mini-jeu « La saga dans l'ordre » (3e · problèmes ouverts, parties I et III : rédiger une démarche).
   Les cinq étapes de la solution d'un problème sont mélangées : on les touche dans l'ordre pour raconter la saga.
   Jeu de réflexion : 6 problèmes, une erreur permise à chaque fois. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { GEO, LIT, sac } = MJ.Vik;
  const NOMS = ['Comprendre', 'Schématiser', 'Choisir un outil', 'Calculer', 'Contrôler et conclure'];
  const AIDE = ['On commence toujours par lire l’énoncé : que cherche-t-on ?', 'Ensuite, on fait une figure ou un schéma et on nomme.', 'Avant de calculer, il faut dire quel outil on utilise.', 'L’outil est choisi : place au calcul.', 'On termine en vérifiant et en répondant par une phrase.'];

  function mount(root, { art, scoreId, backHref }) {
    const geo = sac(GEO), lit = sac(LIT);
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'vk-stage vk-saga', titre: 'La saga dans l’ordre', bouton: '🔥 Raconte !', unite: ['saga racontée', 'sagas racontées'], titreFin: 'Le village applaudit !',
      consigne: 'Touche les étapes de la solution dans l’ordre.',
      regles: ['Autour du feu, le conteur a mélangé les morceaux de sa solution. Touche les pierres <strong>dans l’ordre</strong> : comprendre, schématiser, choisir un outil, calculer, conclure.', 'C’est exactement ce qu’on attend sur une copie de brevet.'],
      tour(api) {
        if (!file.length) file = shuffle([geo, geo, geo, geo, lit, lit]);
        const p = file.shift()();
        let n = 0, erreurs = 0, fini = false;
        const recit = h('ol', { class: 'vk-recit' }), pose = (bt, i, cls = '') => { bt.remove(); recit.append(h('li', { class: cls }, h('b', {}, NOMS[i]), h('span', {}, p.etapes[i]))); };
        const pierres = h('div', { class: 'vk-pierres vk-longues' }), B = [];
        shuffle([0, 1, 2, 3, 4]).forEach(i => {
          const bt = h('button', { class: 'vk-pierre', type: 'button' }, p.etapes[i]);
          B[i] = bt;
          bt.addEventListener('click', () => {
            if (fini || api.fini()) return;
            if (i === n) {
              pose(bt, i); n++;
              if (n === 4) { pose(B[4], 4); n = 5; }        // la dernière pierre se place toute seule
              if (n === 5) { fini = true; api.bon('La démarche est complète, du début à la fin.'); api.continuer(); } else sound('pop');
              return;
            }
            bt.classList.remove('vk-secoue'); void bt.offsetWidth; bt.classList.add('vk-secoue');
            if (!erreurs++) { api.essai(AIDE[n]); return; }
            fini = true; for (let j = n; j < 5; j++) pose(B[j], j, 'vk-corrige');
            api.faux(`${AIDE[n]} Relis la solution dans l’ordre.`); api.continuer();
          });
          pierres.append(bt);
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vk-duo-jeu' }, h('div', { class: 'vk-figzone', html: p.fig() }), h('div', { class: 'vk-parchemin' }, h('strong', {}, p.nom), h('p', {}, `${p.texte} ${p.data.filter(x => x.ok).map(x => x.t.replace(/([^.])$/, '$1.')).join(' ')}`), p.note ? h('p', {}, p.note) : null, h('p', { class: 'vk-question' }, p.question)), h('img', { class: 'vk-perso vk-feu', src: art.img.feu, alt: '' })), recit, pierres);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vk-saga'] = mount;
})(window.MJ);
