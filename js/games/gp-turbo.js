/* Mini-jeu « Le turbo des pourcentages » (5e · proportionnalité, partie III).
   Chaque bon calcul donne un coup de turbo à la voiture jaune ; la voiture bleue, elle, avance toute seule et arrive au bout en 60 s.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const TOUR = 12;   // bonnes réponses pour franchir la ligne d'arrivée

  function mount(root, { art, scoreId, backHref }) {
    const { nb } = MJ.Prop;
    const CALCULS = [[50, [64, 36, 86, 120, 18, 50]], [10, [350, 230, 85, 60, 120, 45]], [25, [48, 40, 80, 100, 12, 200]], [75, [20, 40, 80, 100, 12]], [20, [45, 150, 50, 100, 35]], [1, [700, 300, 1200]], [30, [50, 200, 60]], [5, [200, 40, 60]]];
    const TRUC = { 50: 'la moitié', 10: 'on divise par 10', 25: 'le quart', 75: 'trois quarts', 20: '2 fois 10 %', 1: 'on divise par 100', 30: '3 fois 10 %', 5: 'la moitié de 10 %' };

    function question() {
      if (Math.random() < .2) {
        const [p, bon, faux] = pick([[50, '1/2', ['1/5', '5/10 000', '1/50']], [25, '1/4', ['1/25', '2/5', '1/2']], [75, '3/4', ['7/5', '4/3', '1/75']], [10, '1/10', ['1/100', '10', '1/5']], [35, '0,35', ['3,5', '35', '0,035']], [8, '0,08', ['0,8', '8', '1/8']]]);
        return { q: `${p} % = ?`, bon, faux, why: `${p} % = ${p}/100 = ${bon}.` };
      }
      const [p, Qs] = pick(CALCULS), Q = pick(Qs), r = p * Q / 100;
      return { q: `${p} % de ${nb(Q)}`, bon: nb(r), faux: [r * 2, r * 10, r / 2, Q - p, r + 5, Q - r].filter(x => x > 0 && x !== r).map(nb), why: `${p} %, c’est ${TRUC[p]} : ${nb(r)}.` };
    }

    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'gp-stage gp-turbo', titre: 'Le turbo des pourcentages', bouton: '🚦 Partez !', titreTemps: 'Drapeau à damier !',
      consigne: 'Un bon calcul, un coup de turbo !', seuils: [7, 12], unite: ['coup de turbo', 'coups de turbo'],
      regles: ['Calcule le pourcentage et touche la bonne réponse : ta <strong>voiture jaune</strong> avance.',
        `La voiture bleue arrive au bout en 60 secondes. Il te faut ${TOUR} bonnes réponses pour la battre !`],
      tour(api) {
        /* La piste est créée une seule fois : elle reste en place d'une question à l'autre */
        let piste = api.stage.querySelector('.gp-piste');
        if (!piste) {
          piste = h('div', { class: 'gp-piste' },
            h('div', { class: 'gp-couloir' }, h('img', { class: 'gp-moi', src: art.img.voitureJaune, alt: 'Ta voiture' })),
            h('div', { class: 'gp-couloir' }, h('img', { class: 'gp-rival', src: art.img.voitureBleue, alt: 'La voiture rivale' })));
          piste._n = 0;
          api.stage.append(piste, h('div', { class: 'gp-zone' }));
        }
        const zone = api.stage.querySelector('.gp-zone'), moi = piste.querySelector('.gp-moi');
        const Q = question();
        const reps = [{ html: Q.bon, bon: true }, ...shuffle([...new Set(Q.faux)].filter(x => x !== Q.bon)).slice(0, 3).map(x => ({ html: x, bon: false }))];
        zone.innerHTML = '';
        zone.append(h('div', { class: 'gp-panneau' }, h('strong', { class: 'gp-gros' }, Q.q)),
          MJ.Foire.choix(reps, bon => {
            if (api.fini()) return;
            if (bon) {
              piste._n++; moi.style.setProperty('--p', Math.min(1, piste._n / TOUR));
              moi.classList.remove('gp-boost'); void moi.offsetWidth; moi.classList.add('gp-boost');
              api.bon(piste._n === TOUR ? 'Tu franchis la ligne d’arrivée ! Continue pour le bonus.' : Q.why); api.plus(500, () => this.tour(api));
            } else { api.faux(Q.why); api.plus(1700, () => this.tour(api)); }
          }));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gp-turbo'] = mount;
})(window.MJ);
