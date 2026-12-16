/* Mini-jeu « Le tableau d'affichage » (6e · nombres décimaux, partie II : valeur de chaque chiffre).
   Un résultat s'affiche sur le grand tableau du stade (3 052,718 s). Le speaker demande « le chiffre des centièmes ! » :
   touche le bon chiffre avant tout le monde. 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { RANGS, RANG_POIDS, chiffreRang, ecr } = MJ.Dec;
    return MJ.Stade.jeu(root, {
      scoreId, backHref, classe: 'st-tableau', titre: 'Le tableau d’affichage', bouton: '📣 Le speaker est prêt !',
      consigne: 'Touche le chiffre demandé par le speaker.', seuils: [6, 12], unite: ['bon chiffre', 'bons chiffres'],
      regles: ['Un nombre s’affiche sur le tableau du stade. Le speaker demande un rang : le chiffre des dixièmes, des centaines…',
        'Touche le bon chiffre. Pense au tableau de numération : unités, puis dixièmes, centièmes, millièmes après la virgule.'],
      tour(api) {
        // de 2 à 4 chiffres avant la virgule, 3 après
        const nbE = pick([2, 3, 4, 4]), m = 1000 * rand(10 ** (nbE - 1), 10 ** nbE - 1) + rand(1, 999);
        const rangs = RANGS.map((_, r) => r).filter(r => r >= 3 || m >= RANG_POIDS[r]);
        const r0 = pick(rangs.filter(r => r !== 3 || Math.random() < .5));
        const panneau = h('div', { class: 'st-speaker' }, h('small', {}, 'Le speaker :'), h('strong', {}, `« Le chiffre des ${RANGS[r0]} ! »`));
        const ecran = h('div', { class: 'st-ecran', role: 'group', 'aria-label': `Le nombre ${ecr(m, 3)}` });
        let joue = false;
        rangs.forEach(r => {
          if (r === 4) ecran.append(h('span', { class: 'st-virgule' }, ','));
          const b = h('button', { class: 'st-chiffre', type: 'button' }, String(chiffreRang(m, r)));
          b.addEventListener('pointerdown', e => {
            e.preventDefault();
            if (joue || api.fini()) return;
            joue = true;
            const bonBtn = ecran.querySelectorAll('.st-chiffre')[rangs.indexOf(r0)];
            bonBtn.classList.add('st-bon');
            if (r === r0) api.bon(`Dans ${ecr(m, 3)}, le chiffre des ${RANGS[r0]} est ${chiffreRang(m, r0)}.`);
            else { b.classList.add('st-mauvais'); api.faux(`Ce chiffre est celui des ${RANGS[r]}. Le chiffre des ${RANGS[r0]} est ${chiffreRang(m, r0)}.`); }
            api.plus(r === r0 ? 700 : 1700, () => this.tour(api));
          });
          ecran.append(b);
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'st-panneau-tab' }, ecran), panneau);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.chiffres = mount;
})(window.MJ);
