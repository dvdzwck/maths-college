/* Mini-jeu « La roue du tracteur » (5e · longueurs et aires, partie I : longueur d'un cercle).
   Le tracteur va faire un tour de roue (ou plusieurs) : de combien avance-t-il ? Avec π ≈ 3,14, ou en valeur exacte (10π).
   Aussi le problème inverse : le tour de roue est connu, quel est le diamètre ? Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, pi } = MJ.Aire;
    const a = x => fmt(Math.round(x * 1e4) / 1e4);

    const EPREUVES = [
      () => { const [d, u] = pick([[1, 'm'], [2, 'm'], [10, 'cm'], [20, 'cm'], [50, 'cm'], [100, 'cm'], [3, 'm']]);
        return { roue: `diamètre ${d} ${u}`, q: 'En 1 tour, il avance de… <small>(π ≈ 3,14)</small>', bon: `${a(3.14 * d)} ${u}`, faux: [`${a(3.14 * d / 2)} ${u}`, `${a(6.28 * d)} ${u}`, `${a(2 * d)} ${u}`, `${a(3.14 + d)} ${u}`], why: `P = π × d ≈ 3,14 × ${d} = ${a(3.14 * d)} ${u}.`, r: d }; },
      () => { const [r, u] = pick([[1, 'm'], [5, 'cm'], [10, 'cm'], [50, 'cm'], [2, 'm']]);
        return { roue: `rayon ${r} ${u}`, q: 'En 1 tour, il avance de… <small>(π ≈ 3,14)</small>', bon: `${a(6.28 * r)} ${u}`, faux: [`${a(3.14 * r)} ${u}`, `${a(3.14 * r * r)} ${u}`, `${a(12.56 * r)} ${u}`], why: `P = 2 × π × r ≈ 2 × 3,14 × ${r} = ${a(6.28 * r)} ${u}.`, r: 2 * r }; },
      () => { const d = pick([2, 4, 6, 8, 10, 12, 30, 70]);
        return { roue: `diamètre ${d} cm`, q: 'Valeur exacte du tour de roue ?', bon: `${pi(d)} cm`, faux: [`${pi(2 * d)} cm`, `${pi(d / 2)} cm`, `${pi(d * d)} cm`], why: `P = π × d = ${pi(d)} cm.`, r: d }; },
      () => { const r = pick([3, 4, 5, 6, 7, 10, 2.5]);
        return { roue: `rayon ${fmt(r)} cm`, q: 'Valeur exacte du tour de roue ?', bon: `${pi(2 * r)} cm`, faux: [`${pi(r)} cm`, `${pi(r * r)} cm`, `${pi(4 * r)} cm`], why: `P = 2 × π × r = ${pi(2 * r)} cm.`, r: 2 * r }; },
      () => { const n = pick([2, 3, 10]), d = pick([1, 2]);
        return { roue: `diamètre ${d} m`, q: `En ${n} tours, il avance de… <small>(π ≈ 3,14)</small>`, bon: `${a(3.14 * d * n)} m`, faux: [`${a(3.14 * d)} m`, `${a(3.14 * d * n / 2)} m`, `${a(d * n)} m`, `${a(6.28 * d * n)} m`], why: `1 tour : 3,14 × ${d} = ${a(3.14 * d)} m ; ${n} tours : ${a(3.14 * d * n)} m.`, r: d }; },
      () => { const d = pick([1, 2, 3, 5, 10, 20]);
        return { roue: `1 tour = ${a(3.14 * d)} m`, q: 'Quel est le diamètre de la roue ? <small>(π ≈ 3,14)</small>', bon: `${d} m`, faux: [`${d / 2} m`, `${2 * d} m`, `${a(3.14 * d * 3.14)} m`], why: `d = P ÷ π ≈ ${a(3.14 * d)} ÷ 3,14 = ${d} m.`, r: d }; }
    ];

    return MJ.Ferme.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fe-roue-jeu', titre: 'La roue du tracteur', bouton: '🚜 En route !',
      consigne: 'De combien le tracteur avance-t-il quand sa roue fait un tour ?', seuils: [5, 9], unite: ['tour réussi', 'tours réussis'],
      regles: ['Quand une roue fait un tour complet, le tracteur avance de la <strong>longueur du cercle</strong> de la roue.',
        'P = π × d = 2 × π × r. Valeur exacte : 10π. Valeur approchée : π ≈ 3,14.'],
      tour(api) {
        const E = pick(EPREUVES)();
        const piste = h('div', { class: 'fe-piste' },
          h('div', { class: 'fe-tracteur-roule' },
            h('img', { src: art.img.tracteur, alt: 'Le tracteur' }),
            h('span', { class: 'fe-etiq-roue' }, E.roue)),
          h('div', { class: 'fe-sol' }));
        const panneau = h('div', { class: 'fe-panneau-q' }, h('strong', { html: E.q }));
        const reps = [{ html: E.bon, bon: true }, ...shuffle([...new Set(E.faux)].filter(f => f !== E.bon)).slice(0, 3).map(f => ({ html: f, bon: false }))];
        const zone = MJ.Ferme.choix(reps, bon => {
          if (api.fini()) return;
          if (bon) { piste.classList.add('fe-roule'); api.bon(E.why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(2600, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, piste, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.roue = mount;
})(window.MJ);
