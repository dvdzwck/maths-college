/* Mini-jeu « Le scanner des nombres premiers » (3e · arithmétique, partie II : nombres premiers).
   Neuf écrans de surveillance affichent chacun un nombre : touche tous les nombres premiers (les agents à repérer),
   sans toucher les autres. Pièges : 1, 51 = 3 × 17, 91 = 7 × 13, 57 = 3 × 19… Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { estPremier, decomp, PREMIERS } = MJ.Arith;
    const PIEGES = [1, 9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 57, 63, 69, 77, 81, 85, 87, 91, 93, 95, 99];
    const why = n => {
      if (n === 1) return '1 n’a qu’un seul diviseur : il n’est pas premier.';
      const p = decomp(n)[0][0];
      return `${n} = ${p} × ${n / p} : il n’est pas premier.`;
    };
    let manche = 0;

    return MJ.Agents.jeu(root, {
      scoreId, backHref, classe: 'ag-scanner', titre: 'Le scanner des nombres premiers', bouton: '🔎 Allumer le scanner',
      consigne: 'Touche tous les nombres premiers des écrans.', seuils: [14, 24], unite: ['nombre premier repéré', 'nombres premiers repérés'],
      regles: ['Les écrans de surveillance affichent des nombres. Touche <strong>tous les nombres premiers</strong> : ils n’ont que deux diviseurs, 1 et eux-mêmes.',
        'Ne touche pas les autres : 1 n’est pas premier, et méfie-toi de 51, 57 ou 91 ! Quand tous les premiers d’un écran sont repérés, un nouvel écran s’allume.'],
      tour(api) {
        manche++;
        const nbP = rand(2, 4);
        const premiers = shuffle(PREMIERS.filter(p => manche > 2 || p < 60)).slice(0, nbP);
        const autres = shuffle([...PIEGES, ...shuffle([4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 38, 40, 44, 46, 50, 52, 56, 62, 74, 86, 98]).slice(0, 3)]).slice(0, 9 - nbP);
        let reste = nbP;
        const grille = h('div', { class: 'ag-grille' });
        shuffle([...premiers, ...autres]).forEach(n => {
          const bt = h('button', { class: 'ag-ecran', type: 'button' }, String(n));
          bt.addEventListener('click', () => {
            if (api.fini() || bt.disabled) return;
            bt.disabled = true;
            if (estPremier(n)) {
              bt.classList.add('ag-ok'); reste--;
              api.bon(`${n} est premier${n === 2 ? ' (le seul pair !)' : ''}.`);
              if (reste === 0) { grille.classList.add('ag-fini'); api.plus(700, () => this.tour(api)); }
            } else {
              bt.classList.add('ag-ko');
              api.faux(why(n));
            }
          });
          grille.append(bt);
        });
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'ag-scan-tete' },
            h('img', { src: art.img.jumelles, alt: '', class: 'ag-scan-img' }),
            h('strong', {}, `Écran n° ${manche} : ${nbP} nombres premiers à repérer`),
            h('img', { src: art.img.oeil, alt: '', class: 'ag-scan-img' })),
          grille);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.crible = mount;
})(window.MJ);
