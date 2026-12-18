/* Mini-jeu « La file du grand huit » (3e · statistiques, partie III : médiane).
   Des enfants attendent dans le désordre. 1) Touche-les du plus petit au plus grand pour les ranger dans la file
   (ordre croissant). 2) Trouve la taille médiane : l'enfant du milieu (effectif impair) ou la moyenne des deux
   tailles du milieu (effectif pair). 60 s, 3 vies. */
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
      scoreId, backHref, classe: 'fo-file', titre: 'La file du grand huit', bouton: '🎢 En file !',
      consigne: 'Range les enfants du plus petit au plus grand, puis trouve la taille médiane.', seuils: [3, 6], unite: ['file réussie', 'files réussies'],
      regles: ['1. Touche les enfants <strong>du plus petit au plus grand</strong> : ils se rangent dans la file (ordre croissant).',
        '2. Trouve la <strong>taille médiane</strong> : la taille du milieu si le nombre d’enfants est impair, la moyenne des deux tailles du milieu s’il est pair.'],
      tour(api) {
        const n = pick([5, 6, 7, 8]);
        let tailles;
        do { tailles = Array.from({ length: n }, () => rand(118, 172)); } while (new Set(tailles).size < n);
        const ordre = tailles.slice().sort((a, b) => a - b), me = mediane(tailles);
        const panneau = h('div', { class: 'fo-panneau-q' }, h('small', {}, `${n} enfants veulent monter dans le grand huit`), h('strong', {}, 'Touche-les du plus petit au plus grand.'));
        const foule = h('div', { class: 'fo-foule' }), file = h('div', { class: 'fo-queue', 'aria-label': 'La file rangée' });
        const bas = h('div', { class: 'fo-bas' });
        let rang = 0, fini = false;
        const figures = tailles.map((cm, i) => {
          const bt = h('button', { class: 'fo-enfant', type: 'button', 'aria-label': `Enfant de ${cm} cm` }, h('span', { html: enfant(cm, i) }), h('b', {}, `${cm} cm`));
          bt._cm = cm;
          bt.addEventListener('click', () => {
            if (fini || api.fini()) return;
            if (bt.parentNode === foule) {
              if (cm === ordre[rang]) { MJ.U.sound('pop'); file.append(bt); rang++; if (rang === n) etape2(); }
              else {
                fini = true; bt.classList.add('fo-mauvais');
                api.faux(`Le plus petit qui reste mesure ${ordre[rang]} cm. Ordre croissant : ${ordre.join(' ; ')}.`);
                api.plus(2600, () => this.tour(api));
              }
            } else if (bt.parentNode === file && n % 2) {
              fini = true;
              const bon = cm === me;
              bt.classList.add(bon ? 'fo-bon' : 'fo-mauvais');
              if (!bon) figures.find(f => f._cm === me).classList.add('fo-bon');
              const msg = `${n} enfants : la médiane est la taille du ${(n + 1) / 2}<sup>e</sup>, ${me} cm (autant d’enfants plus petits que plus grands).`;
              bon ? api.bon(msg) : api.faux(msg);
              api.plus(bon ? 1500 : 2800, () => this.tour(api));
            }
          });
          foule.append(bt);
          return bt;
        });
        const etape2 = () => {
          panneau.lastChild.textContent = n % 2 ? 'Touche l’enfant qui a la taille médiane.' : 'Quelle est la taille médiane ?';
          file.classList.add('fo-rangee');
          if (n % 2) return;
          const m = n / 2, a = ordre[m - 1], b = ordre[m];
          const faux = [a, b, (ordre[0] + ordre[n - 1]) / 2, Math.round(tailles.reduce((x, y) => x + y, 0) / n), (tailles[m - 1] + tailles[m]) / 2].filter(x => Math.abs(x - me) > 1e-9);
          bas.append(MJ.Foire.choix([{ html: `${fr(me)} cm`, bon: true }, ...shuffle([...new Set(faux.map(fr))]).slice(0, 3).map(x => ({ html: `${x} cm`, bon: false }))], bon => {
            if (fini || api.fini()) return;
            fini = true;
            const msg = `${n} enfants (pair) : la médiane est la moyenne des ${m}<sup>e</sup> et ${m + 1}<sup>e</sup> tailles : (${a} + ${b}) ÷ 2 = ${fr(me)} cm.`;
            bon ? api.bon(msg) : api.faux(msg);
            api.plus(bon ? 1500 : 2800, () => this.tour(api));
          }));
        };
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'fo-quai' }, h('img', { class: 'fo-manege', src: art.img.carrousel, alt: '' }), file), foule, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.file = mount;
})(window.MJ);
