/* Mini-jeu « Le plan du circuit » (5e · proportionnalité, partie IV : échelles).
   Une ligne droite du circuit est mesurée à la règle : quelle est sa longueur réelle ? quelle est l'échelle ? quelle longueur dessiner ?
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { nb } = MJ.Prop, { regle, ech, reel } = MJ.GP;
    const L = () => pick([2, 3, 4, 5, 6, 7, 2.5, 4.5]), ent = () => pick([2, 3, 4, 5, 6, 7]);
    const EPREUVES = [
      () => { const l = L(), N = pick([1000, 2000, 5000, 10000]), r = l * N; return { fig: regle(l), q: `Plan à l’échelle ${ech(N)}<br>Longueur réelle de [AB] ?`, bon: reel(r), faux: [r * 10, r / 10, r * 2, r * 100].map(reel), why: `${nb(l)} × ${nb(N)} = ${nb(r)} cm = ${reel(r)}.` }; },
      () => { const l = ent(), N = pick([50000, 100000, 200000]), r = l * N; return { fig: regle(l), q: `Carte à l’échelle ${ech(N)}<br>Longueur réelle de [AB] ?`, bon: reel(r), faux: [r * 10, r / 10, r / 100, r * 2].map(reel), why: `${l} × ${nb(N)} = ${nb(r)} cm = ${reel(r)} (1 km = 100 000 cm).` }; },
      () => { const l = ent(), N = pick([100, 200, 500, 1000, 2000]); return { fig: regle(l), q: `En réalité, [AB] mesure ${reel(l * N)}.<br>Quelle est l’échelle du plan ?`, bon: ech(N), faux: [N * 10, N / 10, N * l, N * 2].map(ech), why: `${reel(l * N)} = ${nb(l * N)} cm et ${nb(l * N)} ÷ ${l} = ${nb(N)} : 1 cm représente ${nb(N)} cm.` }; },
      () => { const l = ent(), N = pick([100, 200, 500, 1000]); return { q: `La tribune mesure ${reel(l * N)} de long.<br>Quelle longueur dessiner sur un plan au ${ech(N)} ?`, bon: `${l} cm`, faux: [l * 10, l / 10, l + 1, l * 2].map(x => `${nb(x)} cm`), why: `${reel(l * N)} = ${nb(l * N)} cm et ${nb(l * N)} ÷ ${nb(N)} = ${l} cm.` }; }
    ];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'gp-stage gp-plan', titre: 'Le plan du circuit', bouton: '🗺️ Déplier le plan', titreFin: 'Circuit dessiné !',
      consigne: 'Lis la règle, utilise l’échelle et touche la bonne réponse.', unite: ['mesure juste', 'mesures justes'],
      regles: [`Au ${ech(1000)}, 1 cm sur le plan représente 1 000 cm en réalité, soit 10 m.`,
        'Mets toujours les deux longueurs dans la même unité : 1 m = 100 cm et 1 km = 100 000 cm.'],
      tour(api) {
        const E = pick(EPREUVES)();
        const reps = [{ html: E.bon, bon: true }, ...shuffle([...new Set(E.faux)].filter(x => x !== E.bon)).slice(0, 3).map(x => ({ html: x, bon: false }))];
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'gp-panneau' }, h('strong', { html: E.q })),
          E.fig ? h('div', { class: 'gp-feuille', html: E.fig }) : '',
          MJ.Foire.choix(reps, ok => {
            if (api.fini()) return;
            if (ok) { api.bon(E.why); api.plus(1500, () => this.tour(api)); } else { api.faux(E.why); api.plus(3600, () => this.tour(api)); }
          }));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gp-plan'] = mount;
})(window.MJ);
