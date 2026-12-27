/* Mini-jeu « L’ombre de la pyramide » (3e · théorème de Thalès, partie III). Jeu de réflexion : 8 questions sans chrono.
   Comme Thalès de Milet : un bâton, son ombre, l'ombre de la pyramide (ou d'un obélisque, d'un palmier, d'un panneau)…
   Quelle hauteur ? Quelle ombre ? Avec parfois des unités à convertir (cm et m). Le grand objet est 2, 3, 4 ou 5 fois plus grand
   que le petit (10 fois pour la pyramide) et les longueurs sont entières : les calculs se font de tête. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { ombre, fmt } = MJ.Th;
    const m = x => fmt(x) + ' m';

    const FOIS = [2, 3, 4, 5], OBJETS = [[2, 3], [2, 1], [3, 2], [2, 5], [3, 4], [4, 3]];   // [hauteur, ombre] du petit objet
    /* On connaît les deux ombres : hauteur du grand objet */
    const hauteur = (grand, petit, nom, h0, s, k) => ({ grand, petit, dP: s, dG: s * k, hP: h0, labels: { hP: m(h0), dP: m(s), dG: m(s * k), hG: '?' },
      q: `Hauteur ${nom} ?`, bon: h0 * k, faux: [h0 + s * k - s, h0 * k + h0, s * k, h0 + k], why: `${s * k} ÷ ${s} = ${k} : ${k} fois plus grand, donc ${fmt(h0)} × ${k} = ${m(h0 * k)}.` });
    const EPREUVES = [
      () => { const [h0, s] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 3]]); return hauteur('pyramide', 'baton', 'de la pyramide', h0, s, 10); },
      () => hauteur('obelisque', 'baton', 'de l’obélisque', ...pick(OBJETS), pick(FOIS)),
      () => hauteur('arbre', 'baton', 'du palmier', ...pick(OBJETS), pick([2, 3])),
      () => { // retrouver l'ombre
        const [h0, s] = pick(OBJETS), k = pick(FOIS);
        return { grand: 'obelisque', petit: 'baton', dP: s, dG: s * k, hP: h0, labels: { hP: m(h0), dP: m(s), hG: m(h0 * k), dG: '?' },
          q: 'Longueur de l’ombre de l’obélisque ?', bon: s * k, faux: [s + h0 * k - h0, h0 * k, s * k + s, s + k], why: `${h0 * k} ÷ ${h0} = ${k} : ${k} fois plus grand, son ombre aussi : ${s} × ${k} = ${m(s * k)}.` };
      },
      () => { // unités : le plot en cm
        const [cm, dp, k] = pick([[50, 2, 4], [50, 1, 2], [40, 2, 5], [60, 1, 5], [80, 2, 5], [20, 3, 5]]), H = cm / 100 * k;
        return { grand: 'panneau', petit: 'plot', visee: true, dP: dp, dG: dp * k, hP: cm / 100, labels: { hP: cm + ' cm', dP: m(dp), dG: m(dp * k), hG: '?' },
          q: 'Hauteur du panneau (en m) ?', bon: H, faux: [cm * k, cm / 10 * k, H + 1], why: `${dp * k} ÷ ${dp} = ${k} : ${cm} cm × ${k} = ${cm * k} cm = ${m(H)}.` };
      }
    ];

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
