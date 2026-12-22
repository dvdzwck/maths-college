/* Mini-jeu « Le chantier du temple » (3e · théorème de Thalès, partie III). Jeu de réflexion : 8 questions sans chrono.
   Des problèmes concrets du chantier : la poutre de la charpente du toit (situation du cours), les poteaux qui soutiennent
   la rampe de la pyramide, la passerelle en papillon au-dessus du canal. Il faut faire apparaître la configuration,
   parfois convertir les unités, puis calculer de tête. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fig, ombre, fmt, cas } = MJ.Th;
    const m = x => fmt(x) + ' m';
    const AMNBC = { S: 'A', M: 'M', N: 'N', B: 'B', C: 'C' };

    const EPREUVES = [
      () => { // la charpente : longueur de la poutre MN
        const c = cas({ k: pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [1, 3]]) }), L = c.L;
        return { html: fig({ type: 'emb', n: AMNBC, k: c.k, rot: 0, sym: false, g1: -.8, g2: .8, cotation: true, cotes: { SM: m(L.SM), SB: m(L.SB), BC: m(L.BC), MN: '?' }, fs: 19 }),
          q: 'Longueur de la poutre [MN] ?', txt: 'Les chevrons partent du faîte A. La poutre [MN] et le plancher [BC] sont horizontaux.',
          bon: L.MN, faux: [L.BC / c.k, L.BC - (L.SB - L.SM), L.BC / 2], why: `(MN) // (BC) : AM/AB = MN/BC, donc MN = ${fmt(L.SM)} × ${fmt(L.BC)} ÷ ${fmt(L.SB)} = ${m(L.MN)}.` };
      },
      () => { // la charpente : longueur du chevron AC
        const c = cas({ k: pick([[1, 2], [2, 3], [3, 4], [1, 3]]) }), L = c.L;
        return { html: fig({ type: 'emb', n: AMNBC, k: c.k, rot: 0, sym: false, g1: -.8, g2: .8, cotation: true, cotes: { SM: m(L.SM), SB: m(L.SB), SN: m(L.SN), SC: '?' }, fs: 19 }),
          q: 'Longueur du chevron [AC] ?', txt: 'La poutre [MN] et le plancher [BC] sont horizontaux, donc parallèles.',
          bon: L.SC, faux: [L.SN * c.k, L.SN + L.SB - L.SM, L.SC + L.SN], why: `AM/AB = AN/AC : AC = ${fmt(L.SN)} × ${fmt(L.SB)} ÷ ${fmt(L.SM)} = ${m(L.SC)}.` };
      },
      () => { // la rampe et ses poteaux
        const [d1, h1, d2] = pick([[4, 1, 12], [5, 2, 10], [3, 1.5, 9], [2, .5, 8], [6, 2, 15], [4, 1.5, 10]]);
        return { html: ombre({ grand: 'poteau', petit: 'poteau', dP: d1, dG: d2, hP: h1, labels: { hP: m(h1), dP: m(d1), dG: m(d2), hG: '?' }, aria: 'Une rampe droite qui part du sol, soutenue par deux poteaux verticaux' }),
          q: 'Hauteur du grand poteau ?', txt: 'La rampe part du sol en O. Les poteaux sont verticaux, donc parallèles. Distances mesurées depuis O.',
          bon: h1 * d2 / d1, faux: [h1 + d2 - d1, d2 * d1 / h1 / 10, h1 * d2], why: `${fmt(d2)} ÷ ${fmt(d1)} = ${fmt(d2 / d1)} : le poteau mesure ${fmt(h1)} × ${fmt(d2 / d1)} = ${m(h1 * d2 / d1)}.` };
      },
      () => { // la rampe : où placer le poteau ?
        const [d1, h1, k] = pick([[2, .5, 4], [3, 1, 3], [4, 1, 2.5], [2, .4, 5], [5, 1.5, 2]]);
        return { html: ombre({ grand: 'poteau', petit: 'poteau', dP: d1, dG: d1 * k, hP: h1, labels: { hP: m(h1), dP: m(d1), hG: m(h1 * k), dG: '?' }, aria: 'Une rampe droite soutenue par deux poteaux verticaux' }),
          q: `À quelle distance de O placer le poteau de ${m(h1 * k)} ?`, txt: 'Les poteaux sont verticaux, donc parallèles. La rampe part du sol en O.',
          bon: d1 * k, faux: [d1 + h1 * k - h1, h1 * k * h1 / d1, d1 * k * 2], why: `Le grand poteau est ${fmt(k)} fois plus haut : ${fmt(d1)} × ${fmt(k)} = ${m(d1 * k)}.` };
      },
      () => { // unités : poteau en cm
        const [cm, d1, k] = pick([[50, 2, 4], [40, 1.5, 5], [80, 2, 3], [60, 3, 4], [25, 1, 8]]);
        return { html: ombre({ grand: 'poteau', petit: 'poteau', dP: d1, dG: d1 * k, hP: cm / 100, labels: { hP: cm + ' cm', dP: m(d1), dG: m(d1 * k), hG: '?' }, aria: 'Une rampe et deux poteaux' }),
          q: 'Hauteur du grand poteau (en m) ?', txt: 'Attention aux unités ! Les poteaux sont verticaux.',
          bon: cm / 100 * k, faux: [cm * k, cm / 10 * k, cm / 100 + d1 * k], why: `${cm} cm = ${m(cm / 100)}, puis ${fmt(cm / 100)} × ${fmt(k)} = ${m(cm / 100 * k)}.` };
      },
      () => { // la passerelle en papillon
        const c = cas({ k: pick([[1, 2], [2, 3], [3, 4], [1, 3], [2, 5]]) }), L = c.L, n = { S: 'O', M: 'M', N: 'N', B: 'B', C: 'C' };
        return { html: fig({ type: 'pap', n, k: Math.min(1.1, c.k + .25), rot: 90, sym: false, cotes: { SM: m(L.SM), SB: m(L.SB), MN: m(L.MN), BC: '?' }, fs: 19 }),
          q: 'Longueur du quai [BC] ?', txt: 'Deux cordes se croisent en O au-dessus du canal. Les quais [MN] et [BC] sont parallèles.',
          bon: L.BC, faux: [L.MN * c.k, L.MN + L.SB - L.SM, L.MN * 2], why: `Configuration papillon : OM/OB = MN/BC, donc BC = ${fmt(L.MN)} × ${fmt(L.SB)} ÷ ${fmt(L.SM)} = ${m(L.BC)}.` };
      }
    ];

    return MJ.Egy.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'eg-chantier', titre: 'Le chantier du temple', bouton: '🏗️ Au travail !',
      consigne: 'Repère le sommet commun et les parallèles, puis calcule.', unite: ['problème résolu', 'problèmes résolus'],
      regles: ['Le maître d’œuvre du temple a besoin de toi : charpente, rampe, passerelle…',
        'Repère le <strong>sommet commun</strong> et les <strong>deux droites parallèles</strong>, mets les longueurs dans la même unité, puis applique le théorème de Thalès.'],
      tour(api) {
        const E = pick(EPREUVES)();
        const panneau = h('div', { class: 'eg-cartel' }, h('strong', {}, E.q), h('small', {}, E.txt));
        const plan = h('div', { class: 'eg-terrain' }, h('div', { class: 'eg-figzone', html: E.html }), h('img', { src: art.img.chameauRigolo, alt: '', class: 'eg-deco-chameau' }));
        const reps = [{ html: m(E.bon), bon: true }, ...shuffle([...new Set(E.faux.filter(x => x > 0 && Math.abs(x - E.bon) > 1e-9).map(x => Math.round(x * 100) / 100))]).slice(0, 3).map(x => ({ html: m(x), bon: false }))];
        const zone = MJ.Egy.choix(reps, ok => {
          if (api.fini()) return;
          if (ok) { plan.classList.add('eg-tendu'); api.bon(E.why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(3200, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, plan, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thchantier = mount;
})(window.MJ);
