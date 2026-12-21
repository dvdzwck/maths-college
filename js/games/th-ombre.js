/* Mini-jeu « L’ombre de la pyramide » (3e · théorème de Thalès, partie III). Jeu de réflexion : 8 questions sans chrono.
   Comme Thalès de Milet : un bâton, son ombre, l'ombre de la pyramide (ou d'un obélisque, d'un palmier, d'un panneau)…
   Quelle hauteur ? Quelle ombre ? Avec parfois des unités à convertir (cm et m). Les calculs se font de tête. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { ombre, fmt } = MJ.Th;
    const m = x => fmt(x) + ' m';

    const EPREUVES = [
      () => { // la pyramide (cours, activité d'accroche)
        const [hb, s, S] = pick([[1, 2, 140], [2, 3, 210], [1.5, 2, 180], [1, 1.5, 210], [2, 4, 280], [1, 2, 160]]);
        const H = hb * S / s;
        return { grand: 'pyramide', petit: 'baton', dP: s, dG: S / 20, hP: hb, labels: { hP: m(hb), dP: m(s), dG: m(S), hG: '?' },
          q: 'Hauteur de la pyramide ?', bon: H, faux: [S * s / hb, hb + S - s, S / s], why: `L’ombre de la pyramide est ${fmt(S / s)} fois celle du bâton : ${fmt(hb)} × ${fmt(S / s)} = ${m(H)}.` };
      },
      () => { // l'obélisque
        const [hb, s, k] = pick([[1, 2, 10], [1.5, 2, 8], [2, 3, 6], [1.2, 1, 15], [1, 1.5, 12]]);
        return { grand: 'obelisque', petit: 'baton', dP: s, dG: s * k, hP: hb, labels: { hP: m(hb), dP: m(s), dG: m(s * k), hG: '?' },
          q: 'Hauteur de l’obélisque ?', bon: hb * k, faux: [s * k * s / hb, hb + s * k - s, hb * k / 10], why: `${fmt(s * k)} ÷ ${fmt(s)} = ${k} : l’obélisque mesure ${k} × ${fmt(hb)} = ${m(hb * k)}.` };
      },
      () => { // retrouver l'ombre
        const [hb, s, k] = pick([[1, 2, 6], [1.5, 2, 4], [2, 3, 5], [1, 1.5, 8], [1.5, 1, 6]]);
        return { grand: 'obelisque', petit: 'baton', dP: s, dG: s * k, hP: hb, labels: { hP: m(hb), dP: m(s), hG: m(hb * k), dG: '?' },
          q: 'Longueur de l’ombre de l’obélisque ?', bon: s * k, faux: [hb * k * hb / s, s + hb * k - hb, hb * k], why: `L’obélisque est ${k} fois plus haut que le bâton, son ombre aussi : ${k} × ${fmt(s)} = ${m(s * k)}.` };
      },
      () => { // le palmier et l'exploratrice
        const [hp, s, k] = pick([[1.6, 2, 4], [1.5, 2, 5], [1.5, 3, 3], [1.8, 2, 4], [1.2, 1, 6]]);
        return { grand: 'arbre', petit: 'perso', dP: s, dG: s * k, hP: hp, labels: { hP: m(hp), dP: m(s), dG: m(s * k), hG: '?' },
          q: 'Hauteur du palmier ?', bon: hp * k, faux: [s * k * s / hp, hp + s * k - s, hp * s * k], why: `${rapTxt(s, s * k)} : le palmier mesure ${k} × ${fmt(hp)} = ${m(hp * k)}.` };
      },
      () => { // unités : le plot en cm
        const [cm, dp, k] = pick([[40, 1.5, 5], [50, 2, 4], [40, 2, 5], [60, 1.5, 5], [50, 1, 6], [80, 2, 3]]);
        const H = cm / 100 * k;
        return { grand: 'panneau', petit: 'plot', visee: true, dP: dp, dG: dp * k, hP: cm / 100, labels: { hP: cm + ' cm', dP: m(dp), dG: m(dp * k), hG: '?' },
          q: 'Hauteur du panneau (en m) ?', bon: H, faux: [cm * k, cm / 10 * k, cm / 100 + dp * k], why: `${cm} cm = ${m(cm / 100)}, puis ${fmt(cm / 100)} × ${k} = ${m(H)} (même unité partout !).` };
      }
    ];
    const rapTxt = (a, b) => `${fmt(b)} ÷ ${fmt(a)} = ${fmt(b / a)}`;

    return MJ.Egy.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'eg-ombre-jeu', titre: 'L’ombre de la pyramide', bouton: '☀️ Planter le bâton',
      consigne: 'Les rayons du soleil sont parallèles : à toi de mesurer comme Thalès.', unite: ['mesure juste', 'mesures justes'],
      regles: ['Vers 600 avant J.-C., Thalès a mesuré la grande pyramide avec un simple bâton et les ombres.',
        'Le petit objet et le grand sont <strong>verticaux</strong>, donc parallèles : leurs hauteurs et leurs ombres sont <strong>proportionnelles</strong>. Convertis d’abord dans la même unité.'],
      tour(api) {
        const E = pick(EPREUVES)();
        const panneau = h('div', { class: 'eg-cartel' }, h('strong', {}, E.q));
        const scene = h('div', { class: 'eg-desert', html: ombre({ ...E, classe: 'eg-fig-jeu' }) });
        const reps = [{ html: m(E.bon), bon: true }, ...shuffle([...new Set(E.faux.filter(x => x > 0 && Math.abs(x - E.bon) > 1e-9).map(x => Math.round(x * 100) / 100))]).slice(0, 3).map(x => ({ html: m(x), bon: false }))];
        const zone = MJ.Egy.choix(reps, ok => {
          if (api.fini()) return;
          if (ok) { scene.classList.add('eg-mesure'); api.bon(E.why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(3200, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, scene, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.thombre = mount;
})(window.MJ);
