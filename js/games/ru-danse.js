/* Mini-jeu « La danse des abeilles » (5e · triangles, partie III).
   La reine trace une droite rouge dans un triangle : médiatrice, hauteur, médiane… ou aucune des trois ?
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const REPONSES = [['mediatrice', 'médiatrice'], ['hauteur', 'hauteur'], ['mediane', 'médiane'], ['aucune', 'aucune']];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'ru-stage', titre: 'La danse des abeilles', bouton: '🐝 Que la danse commence !', titreTemps: 'La danse est finie !',
      consigne: 'Quelle est cette droite rouge ?', unite: ['droite reconnue', 'droites reconnues'], seuils: [8, 15],
      regles: ['La reine dessine une droite rouge en dansant. Lis bien le <strong>codage</strong> : angle droit, milieu, sommet.', 'Médiatrice, hauteur, médiane… ou <strong>aucune des trois</strong> ? Attention aux pièges !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['mediatrice', 'mediatrice', 'hauteur', 'hauteur', 'mediane', 'mediane', 'perp', 'cevienne']);
        const type = sac.pop(), bon = MJ.Tri.REM[type] ? type : 'aucune';
        const R = MJ.Tri.remarquable(type, { obtus: Math.random() < .35, rot: pick([0, 0, 20, -20, 90, 160, 180, 200, 270]) });
        const boutons = REPONSES.map(([id, nom]) => {
          const bt = h('button', { class: 'fo-rep', type: 'button', 'data-id': id }, nom);
          bt.addEventListener('click', () => {
            if (api.fini() || bt.disabled) return;
            boutons.forEach(b => { b.disabled = true; if (b.dataset.id === bon) b.classList.add('fo-bon'); });
            const ok = id === bon;
            if (!ok) bt.classList.add('fo-mauvais');
            if (ok) api.bon(''); else api.faux(MJ.Tri.WHY_REM[type]);
            api.plus(ok ? 550 : 2600, () => this.tour(api));
          });
          return bt;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ru-duo' }, h('img', { class: 'ru-perso', src: art.img.reine, alt: '' }), h('div', { class: 'ru-plan ru-fixe', html: R.svg })), h('div', { class: 'fo-choix ru-quatre' }, boutons));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ru-danse'] = mount;
})(window.MJ);
