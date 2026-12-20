/* Mini-jeu « La foire aux terrains » (5e · longueurs et aires, partie III : conversions d'unités d'aire).
   Trois terrains sont à vendre, leurs aires sont écrites dans des unités différentes (m², a, ha, km², dam²) :
   touche le plus grand (ou le plus petit). Entre deux ventes, une conversion express (3,5 m² = ? dm²). Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fmt } = MJ.Aire;
    /* Écritures d'une aire donnée en m² */
    const UNITES = [['m²', 1], ['a', 100], ['ha', 10000], ['km²', 1e6], ['dam²', 100]];
    const ecrire = m2 => {
      const ok = UNITES.filter(([, k]) => { const x = m2 / k; return x >= 0.01 && x <= 100000 && Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6; });
      const [u, k] = pick(ok);
      return { txt: `${fmt(m2 / k)} ${u}`, u };
    };
    const CONV = [
      () => { const k = pick([1, 3, 7, 2.5, 3.5, 12]); return { q: `${fmt(k)} m² = ? dm²`, bon: fmt(k * 100), faux: [fmt(k * 10), fmt(k * 1000), fmt(k / 100)], why: `1 m² = 100 dm² : ${fmt(k * 100)} dm².` }; },
      () => { const k = pick([4, 1.5, 6, 25]); return { q: `${fmt(k)} cm² = ? mm²`, bon: fmt(k * 100), faux: [fmt(k * 10), fmt(k * 1000), fmt(k / 100)], why: `1 cm² = 100 mm² : ${fmt(k * 100)} mm².` }; },
      () => { const k = pick([1250, 300, 4500, 80]); return { q: `${fmt(k)} cm² = ? dm²`, bon: fmt(k / 100), faux: [fmt(k / 10), fmt(k * 100), fmt(k / 1000)], why: `1 dm² = 100 cm² : ${fmt(k)} ÷ 100 = ${fmt(k / 100)} dm².` }; },
      () => { const k = pick([2, 2.4, 0.5, 3]); return { q: `${fmt(k)} ha = ? m²`, bon: fmt(k * 10000), faux: [fmt(k * 100), fmt(k * 1000), fmt(k * 100000)], why: `1 ha = 10 000 m² : ${fmt(k * 10000)} m².` }; },
      () => { const k = pick([3, 5, 12]); return { q: `${fmt(k)} a = ? m²`, bon: fmt(k * 100), faux: [fmt(k * 10), fmt(k * 1000), fmt(k * 10000)], why: `1 a = 100 m² : ${fmt(k * 100)} m².` }; },
      () => { const k = pick([1, 2, 0.5]); return { q: `${fmt(k)} m² = ? cm²`, bon: fmt(k * 10000), faux: [fmt(k * 100), fmt(k * 1000), fmt(k * 100000)], why: `1 m² = 100 dm² = 10 000 cm² : ${fmt(k * 10000)} cm².` }; }
    ];

    return MJ.Ferme.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fe-foire', titre: 'La foire aux terrains', bouton: '🏡 Ouvrir la foire !',
      consigne: 'Convertis les aires dans la même unité pour comparer les terrains.', seuils: [5, 9], unite: ['bonne affaire', 'bonnes affaires'],
      regles: ['Le fermier veut agrandir sa ferme : touche le terrain demandé. Les aires sont écrites dans des unités différentes !',
        '1 m² = 100 dm² ; 1 a = 100 m² ; 1 ha = 10 000 m² ; 1 km² = 100 ha. D’une colonne à l’autre du tableau : × 100.'],
      tour(api) {
        api.stage.innerHTML = '';
        let reps, panneau, why;
        if (Math.random() < .6) {
          const vals = shuffle([3000, 5000, 8000, 12000, 15000, 20000, 25000, 30000, 40000, 50000, 120000]).slice(0, 3);
          const grand = Math.random() < .65, cible = grand ? Math.max(...vals) : Math.min(...vals);
          const lots = vals.map(v => ({ v, ...ecrire(v) }));
          if (new Set(lots.map(l => l.u)).size < 2) return this.tour(api);   // au moins deux unités différentes
          panneau = h('div', { class: 'fe-panneau-q' }, h('strong', {}, grand ? 'Touche le plus GRAND terrain' : 'Touche le plus PETIT terrain'));
          reps = lots.map(l => ({ html: `<span class="fe-lot"><img src="${art.img.grange}" alt=""><b>${l.txt}</b></span>`, bon: l.v === cible }));
          why = 'En m² : ' + lots.map(l => `${l.txt} = ${fmt(l.v)} m²`).join(' ; ') + '.';
        } else {
          const E = pick(CONV)();
          panneau = h('div', { class: 'fe-panneau-q' }, h('small', {}, 'Conversion express'), h('strong', {}, E.q));
          reps = [{ html: E.bon, bon: true }, ...shuffle([...new Set(E.faux)].filter(f => f !== E.bon)).slice(0, 3).map(f => ({ html: f, bon: false }))];
          why = E.why;
        }
        const zone = MJ.Ferme.choix(reps, bon => {
          if (api.fini()) return;
          if (bon) { api.bon(why); api.plus(1400, () => this.tour(api)); }
          else { api.faux(why); api.plus(3000, () => this.tour(api)); }
        }, 'fe-lots');
        api.stage.append(panneau, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.terrains = mount;
})(window.MJ);
