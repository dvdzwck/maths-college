/* Mini-jeu « La file du carrousel » (3e · statistiques, partie III : médiane).
   Des enfants attendent rangés du plus petit au plus grand (David : les séries sont données rangées).
   Trouve la taille médiane : touche l'enfant du milieu (effectif impair) ou choisis la moyenne des deux
   tailles du milieu (effectif pair). Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const HABITS = ['#e63946', '#ffc93c', '#2ec4b6', '#7b2cbf', '#ff7eb6', '#3a86ff', '#f4a340', '#57cc99'];
  const PEAU = ['#ffd7b5', '#f1c27d', '#c68642', '#8d5524', '#ffdbac'];

  /* Un enfant dessiné, de hauteur proportionnelle à sa taille (cm) */
  const enfant = (cm, i) => {
    const H = 40 + (cm - 110) * 1.6, tete = 13, corps = H * .45, jambes = H - corps - 2 * tete;
    const p = PEAU[i % PEAU.length], c = HABITS[i % HABITS.length];
    return `<svg viewBox="-24 0 48 ${H + 4}" width="48" height="${H + 4}" aria-hidden="true">
      <circle cx="0" cy="${tete + 1}" r="${tete}" fill="${p}" stroke="#2b1d3f" stroke-width="2.5"/>
      <circle cx="-4" cy="${tete}" r="1.8" fill="#2b1d3f"/><circle cx="4" cy="${tete}" r="1.8" fill="#2b1d3f"/>
      <path d="M-4 ${tete + 6} q4 3 8 0" stroke="#2b1d3f" stroke-width="1.8" fill="none"/>
      <rect x="-12" y="${2 * tete}" width="24" height="${corps}" rx="7" fill="${c}" stroke="#2b1d3f" stroke-width="2.5"/>
      <path d="M-6 ${2 * tete + corps} v${jambes} M6 ${2 * tete + corps} v${jambes}" stroke="#2b1d3f" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  };

  function mount(root, { art, scoreId, backHref }) {
    const { fr, mediane } = MJ.Stat;
    return MJ.Foire.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fo-file', titre: 'La file du grand huit', bouton: '🎢 En file !',
      consigne: 'Les enfants sont rangés du plus petit au plus grand : trouve la taille médiane.', seuils: [5, 9], unite: ['médiane trouvée', 'médianes trouvées'],
      regles: ['Les enfants attendent rangés <strong>du plus petit au plus grand</strong> (ordre croissant).',
        'Trouve la <strong>taille médiane</strong> : celle de l’enfant du milieu si leur nombre est impair, la moyenne des deux tailles du milieu s’il est pair.'],
      tour(api) {
        const n = pick([5, 6, 7, 8, 9]);
        let tailles;
        do { tailles = Array.from({ length: n }, () => rand(118, 172)); } while (new Set(tailles).size < n);
        const ordre = tailles.slice().sort((a, b) => a - b), me = mediane(ordre);
        const panneau = h('div', { class: 'fo-panneau-q' }, h('small', {}, `${n} enfants rangés du plus petit au plus grand`),
          h('strong', {}, n % 2 ? 'Touche l’enfant qui a la taille médiane.' : 'Quelle est la taille médiane ?'));
        const file = h('div', { class: 'fo-queue fo-rangee', 'aria-label': 'La file rangée' });
        const bas = h('div', { class: 'fo-bas' });
        let fini = false;
        const conclure = (bon, msg) => {
          if (fini || api.fini()) return;
          fini = true;
          bon ? api.bon(msg) : api.faux(msg);
          api.plus(bon ? 1500 : 2800, () => this.tour(api));
        };
        const figures = ordre.map((cm, i) => {
          const bt = h('button', { class: 'fo-enfant', type: 'button', 'aria-label': `Enfant de ${cm} cm` }, h('span', { html: enfant(cm, i) }), h('b', {}, `${cm} cm`), h('small', { class: 'fo-rang-enf' }, `${i + 1}e`));
          bt.addEventListener('click', () => {
            if (fini || !(n % 2)) return;
            const bon = cm === me;
            bt.classList.add(bon ? 'fo-bon' : 'fo-mauvais');
            if (!bon) figures[(n - 1) / 2].classList.add('fo-bon');
            conclure(bon, `${n} enfants : la médiane est la taille du ${(n + 1) / 2}<sup>e</sup>, ${me} cm (${(n - 1) / 2} enfants plus petits, ${(n - 1) / 2} plus grands).`);
          });
          file.append(bt);
          return bt;
        });
        if (!(n % 2)) {
          const m = n / 2, a = ordre[m - 1], b = ordre[m];
          const faux = [a, b, (ordre[0] + ordre[n - 1]) / 2, Math.round(ordre.reduce((x, y) => x + y, 0) / n), ordre[m + 1]].filter(x => Math.abs(x - me) > 1e-9);
          bas.append(MJ.Foire.choix([{ html: `${fr(me)} cm`, bon: true }, ...shuffle([...new Set(faux.map(fr))]).slice(0, 3).map(x => ({ html: `${x} cm`, bon: false }))], bon =>
            conclure(bon, `${n} enfants (pair) : la médiane est la moyenne des ${m}<sup>e</sup> et ${m + 1}<sup>e</sup> tailles : (${a} + ${b}) ÷ 2 = ${fr(me)} cm.`)));
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'fo-quai' }, h('img', { class: 'fo-manege', src: art.img.carrousel, alt: '' }), file), bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.file = mount;
})(window.MJ);
