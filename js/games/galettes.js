/* Mini-jeu « Les galettes du four » (5e · longueurs et aires, partie II : aire d'un disque).
   Le four à pain de la ferme cuit des galettes rondes : aire exacte (9π), rayon ou diamètre donné, demi-galette,
   bord de la galette (longueur, pas aire !) et la grande question : rayon doublé, combien de fois plus de pâte ? Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { fmt, pi } = MJ.Aire;
    /* Une galette (disque doré avec des pépites), rayon en pixels */
    const galette = (R, label, demi = false) => {
      const pep = [[-.4, -.3], [.3, -.45], [.45, .2], [-.2, .35], [.05, .02]].map(([x, y]) => `<circle cx="${x * R}" cy="${y * R}" r="${Math.max(2, R / 12)}" fill="#7a3d12"/>`).join('');
      const forme = demi ? `<path d="M${-R} 0 A${R} ${R} 0 0 1 ${R} 0 Z" fill="#e8a04f" stroke="#3d2b1f" stroke-width="3"/>` : `<circle r="${R}" fill="#e8a04f" stroke="#3d2b1f" stroke-width="3"/><circle r="${R * .82}" fill="none" stroke="#c97a2e" stroke-width="2" stroke-dasharray="5 4"/>`;
      return `<svg class="fe-galette" viewBox="${-R - 6} ${-R - 6} ${2 * R + 12} ${demi ? R + 12 : 2 * R + 12}" width="${2 * R + 12}" role="img" aria-label="${label}">${forme}${demi ? '' : pep}
        <path d="M0 0 H${R}" stroke="#d6336c" stroke-width="3"/><circle r="3" fill="#3d2b1f"/></svg>`;
    };
    const EPREUVES = [
      () => { const r = pick([2, 3, 4, 5, 6, 10]); return { vis: [[r, `rayon ${r} cm`]], q: 'Aire exacte de la galette ?', bon: `${pi(r * r)} cm²`, faux: [`${pi(2 * r)} cm²`, `${pi(r)} cm²`, `${pi(4 * r * r)} cm²`], why: `π × ${r} × ${r} = ${pi(r * r)} cm².` }; },
      () => { const d = pick([4, 6, 8, 10, 20]); return { vis: [[d / 2, `diamètre ${d} cm`]], q: 'Aire exacte de la galette ?', bon: `${pi(d * d / 4)} cm²`, faux: [`${pi(d * d)} cm²`, `${pi(d)} cm²`, `${pi(d / 2)} cm²`], why: `Rayon : ${d} ÷ 2 = ${d / 2} cm ; π × ${d / 2} × ${d / 2} = ${pi(d * d / 4)} cm².` }; },
      () => { const r = pick([2, 4, 6]); return { vis: [[r, `demi-galette, rayon ${r} cm`, true]], q: 'Aire exacte de la demi-galette ?', bon: `${pi(r * r / 2)} cm²`, faux: [`${pi(r * r)} cm²`, `${pi(r)} cm²`, `${pi(r * r / 4)} cm²`], why: `Galette entière : π × ${r} × ${r} = ${pi(r * r)} ; la moitié : ${pi(r * r / 2)} cm².` }; },
      () => { const k = pick([2, 2, 3]), r = pick([3, 4, 5]); return { vis: [[r, `rayon ${r} cm`], [k * r, `rayon ${k * r} cm`]], q: 'La grande galette a combien de fois plus de pâte ?', bon: `${k * k} fois`, faux: [`${k} fois`, `${2 * k} fois`, `${k + 1} fois`], why: `Rayon × ${k} : aire × ${k} × ${k} = × ${k * k} (π × ${k * r}² = ${pi(k * k * r * r)} et π × ${r}² = ${pi(r * r)}).` }; },
      () => { const r = pick([3, 4, 5, 10]); return { vis: [[r, `rayon ${r} cm`]], q: 'Longueur exacte du bord de la galette ?', bon: `${pi(2 * r)} cm`, faux: [`${pi(r * r)} cm`, `${pi(r)} cm`, `${pi(2 * r)} cm²`], why: `Le bord est un cercle : 2 × π × ${r} = ${pi(2 * r)} cm (une longueur, en cm).` }; },
      () => { const r = pick([10, 1, 2]); return { vis: [[r, `rayon ${r} cm`]], q: 'Aire de la galette ? <small>(π ≈ 3,14)</small>', bon: `${fmt(3.14 * r * r)} cm²`, faux: [`${fmt(6.28 * r)} cm²`, `${fmt(3.14 * r)} cm²`, `${fmt(3.14 * 4 * r * r)} cm²`], why: `π × ${r} × ${r} ≈ 3,14 × ${r * r} = ${fmt(3.14 * r * r)} cm².` }; }
    ];

    return MJ.Ferme.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fe-four', titre: 'Les galettes du four', bouton: '🔥 Au four !',
      consigne: 'Combien de pâte (quelle aire) pour chaque galette ?', seuils: [5, 9], unite: ['galette réussie', 'galettes réussies'],
      regles: ['Aire d’un disque : π × r × r. Avec le diamètre, prends d’abord le rayon (la moitié).',
        'Attention : le <strong>bord</strong> de la galette est une longueur (2 × π × r), et si le rayon double, l’aire n’est pas multipliée par 2…'],
      tour(api) {
        const E = pick(EPREUVES)();
        const max = Math.max(...E.vis.map(v => v[0]));
        const four = h('div', { class: 'fe-plaque' }, E.vis.map(([r, label, demi]) => h('figure', { class: 'fe-gal' },
          h('div', { html: galette(Math.round(18 + 52 * r / max), label, demi) }), h('figcaption', {}, label))));
        const panneau = h('div', { class: 'fe-panneau-q' }, h('strong', { html: E.q }));
        const reps = [{ html: E.bon, bon: true }, ...shuffle([...new Set(E.faux)].filter(f => f !== E.bon)).slice(0, 3).map(f => ({ html: f, bon: false }))];
        const zone = MJ.Ferme.choix(reps, bon => {
          if (api.fini()) return;
          if (bon) { four.classList.add('fe-cuit'); api.bon(E.why); api.plus(1300, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(2800, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, four, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.galettes = mount;
})(window.MJ);
