/* Mini-jeu « Le robot démonstrateur » (3e · distributivité, partie V : prouver avec le calcul littéral).
   Le robot affiche une affirmation « pour tout nombre x ». Est-elle toujours vraie, ou fausse ?
   - Toujours vraie : choisis le calcul littéral qui la démontre.
   - Fausse : un exemple suffit ! Calcule les deux membres pour la valeur proposée (contre-exemple).
   Jeu de réflexion : 8 affirmations, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;

  /* Affirmations : { aff, vrai, g(x), d(x), preuve, fausses } (calculs simples) */
  const BANQUE = [
    () => { const a = rand(1, 6);
      return { aff: `(x + ${a})(x − ${a}) = x² − ${a * a}`, vrai: true,
        preuve: `(x + ${a})(x − ${a}) = x² − ${a}x + ${a}x − ${a * a} = x² − ${a * a}`,
        fausses: [`(x + ${a})(x − ${a}) = x² − ${a}x + ${a}x + ${a * a} = x² + ${a * a}`, `(x + ${a})(x − ${a}) = x² − ${a * a}x`] }; },
    () => { const a = rand(2, 6), k = rand(2, 5);
      return { aff: `${k}(x + ${a}) − ${k * a} = ${k}x`, vrai: true, preuve: `${k}(x + ${a}) − ${k * a} = ${k}x + ${k * a} − ${k * a} = ${k}x`,
        fausses: [`${k}(x + ${a}) − ${k * a} = ${k}x + ${a} − ${k * a} = ${k}x − ${k * a - a}`, `${k}(x + ${a}) − ${k * a} = ${k}x × ${a} − ${k * a} = 0`] }; },
    () => ({ aff: '(x + 1)² − x² = 2x + 1', vrai: true, preuve: '(x + 1)(x + 1) − x² = x² + x + x + 1 − x² = 2x + 1',
      fausses: ['(x + 1)² − x² = x² + 1 − x² = 1', '(x + 1)² − x² = 2x + 2 − x² = 2x + 1'] }),
    () => ({ aff: 'x(x + 1) + (x + 1) = (x + 1)²', vrai: true, preuve: 'x² + x + x + 1 = x² + 2x + 1 et (x + 1)(x + 1) = x² + 2x + 1',
      fausses: ['x² + 1 + x + 1 = x² + x + 2 et (x + 1)² = x² + 1', 'x(x + 1) + (x + 1) = 2x + 2 = (x + 1)²'] }),
    () => { const a = rand(1, 5);
      return { aff: `(x + ${a})² = x² + ${2 * a}x + ${a * a}`, vrai: true, preuve: `(x + ${a})(x + ${a}) = x² + ${a}x + ${a}x + ${a * a} = x² + ${2 * a}x + ${a * a}`,
        fausses: [`(x + ${a})² = x² + ${a * a} : il n’y a que deux carrés`, `(x + ${a})² = 2x + ${2 * a}`] }; },
    () => ({ aff: 'x + (x + 1) + (x + 2) = 3(x + 1)', vrai: true, preuve: 'x + x + 1 + x + 2 = 3x + 3 et 3(x + 1) = 3x + 3',
      fausses: ['x + x + 1 + x + 2 = x³ + 3', 'x + (x + 1) + (x + 2) = 3x + 2 = 3(x + 1)'] }),
    () => { const a = rand(1, 4), b = rand(1, 4);
      return { aff: `(x + ${a})(x + ${b}) − ${a * b} = x(x + ${a + b})`, vrai: true, preuve: `x² + ${b}x + ${a}x + ${a * b} − ${a * b} = x² + ${a + b}x = x(x + ${a + b})`,
        fausses: [`x² + ${a * b} − ${a * b} = x²`, `x² + ${a + b}x + ${a + b} − ${a * b} = x(x + ${a + b})`] }; },
    () => { const a = rand(1, 5); return { aff: `(x + ${a})² = x² + ${a * a}`, vrai: false, g: x => (x + a) ** 2, d: x => x * x + a * a }; },
    () => { const a = rand(1, 9); return { aff: `−(x − ${a}) = −x − ${a}`, vrai: false, g: x => -(x - a), d: x => -x - a }; },
    () => { const k = rand(2, 6), a = rand(1, 9); return { aff: `${k}(x + ${a}) = ${k}x + ${a}`, vrai: false, g: x => k * (x + a), d: x => k * x + a }; },
    () => { const a = rand(1, 5), b = rand(1, 5); return { aff: `(x + ${a})(x + ${b}) = x² + ${a * b}`, vrai: false, g: x => (x + a) * (x + b), d: x => x * x + a * b }; },
    () => ({ aff: 'x² + x² = x⁴', vrai: false, g: x => 2 * x * x, d: x => x ** 4 }),
    () => { const a = rand(2, 5); return { aff: `${a}x + ${a} = ${2 * a}x`, vrai: false, g: x => a * x + a, d: x => 2 * a * x }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Robots.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 affirmations sans chrono
      scoreId, backHref, classe: 'ro-demo', titre: 'Le robot démonstrateur', bouton: '💡 Allumer le robot',
      consigne: 'L’affirmation est-elle toujours vraie ? Démontre-la, ou trouve un contre-exemple.', unite: ['affirmation tranchée', 'affirmations tranchées'],
      regles: ['Le robot affiche une affirmation valable « pour tout nombre x ». Est-elle <strong>toujours vraie</strong> ou <strong>fausse</strong> ?',
        'Si elle est toujours vraie, choisis le calcul littéral qui la <strong>démontre</strong>. Si elle est fausse, un seul <strong>contre-exemple</strong> suffit : calcule les deux membres pour la valeur proposée.'],
      tour(api) {
        if (!sac.length) sac = shuffle(BANQUE);
        const A = sac.pop()();
        const zone = h('div', { class: 'ro-suite' });
        const ampoule = h('img', { class: 'ro-ampoule', src: art.img.ampoule, alt: '' });
        const ecran = h('div', { class: 'ro-ecran-demo' }, h('small', {}, 'Pour tout nombre x :'), h('strong', {}, A.aff));

        const suite = vraiChoisi => {
          if (api.fini()) return;
          if (vraiChoisi !== A.vrai) {
            const msg = A.vrai ? `Elle est toujours vraie : ${A.preuve}.` : (() => { const v = [1, 2, 3, 0].find(x => A.g(x) !== A.d(x)); return `Elle est fausse : pour x = ${v}, on trouve ${A.g(v)} d’un côté et ${A.d(v)} de l’autre.`; })();
            api.faux(msg); api.plus(3600, () => this.tour(api)); return;
          }
          sound('pop');
          zone.innerHTML = '';
          if (A.vrai) {
            api.info.innerHTML = '<strong>Oui, toujours vraie !</strong> Mais des exemples ne suffisent pas : choisis la démonstration.';
            zone.append(h('p', { class: 'ro-q' }, 'Quel calcul la démontre ?'),
              MJ.Robots.choix([{ html: A.preuve, bon: true }, ...A.fausses.map(f => ({ html: f, bon: false }))], ok => {
                if (api.fini()) return;
                if (ok) { ampoule.classList.add('ro-allume'); api.bon('Démontré pour tous les nombres x.'); api.plus(1600, () => this.tour(api)); }
                else { api.faux(`La bonne démonstration : ${A.preuve}.`); api.plus(3600, () => this.tour(api)); }
              }, 'ro-preuves'));
          } else {
            const v = shuffle([1, 2, 3]).find(x => A.g(x) !== A.d(x));
            const G = A.g(v), D = A.d(v);
            const paire = (a, b) => `${a} et ${b}`;
            const faux = [paire(G, G), paire(D, G), paire(G + 1, D), paire(G, D + v)].filter(p => p !== paire(G, D));
            api.info.innerHTML = '<strong>Oui, elle est fausse !</strong> Prouve-le avec un contre-exemple.';
            zone.append(h('p', { class: 'ro-q' }, `Pour x = ${v}, combien valent le membre de gauche et le membre de droite ?`),
              MJ.Robots.choix([{ html: paire(G, D), bon: true }, ...[...new Set(faux)].slice(0, 2).map(f => ({ html: f, bon: false }))], ok => {
                if (api.fini()) return;
                if (ok) { ampoule.classList.add('ro-allume'); api.bon(`${G} ≠ ${D} : x = ${v} est un contre-exemple, l’affirmation est fausse.`); api.plus(1700, () => this.tour(api)); }
                else { api.faux(`Pour x = ${v} : gauche = ${G}, droite = ${D}. ${G} ≠ ${D} : c’est un contre-exemple.`); api.plus(3600, () => this.tour(api)); }
              }));
          }
        };

        const boutons = h('div', { class: 'fo-choix' },
          h('button', { class: 'fo-rep ro-vrai', type: 'button', onclick: e => { boutons.classList.add('fo-fait'); e.currentTarget.classList.add('ro-choisi'); suite(true); } }, '✅ Toujours vraie'),
          h('button', { class: 'fo-rep ro-faux', type: 'button', onclick: e => { boutons.classList.add('fo-fait'); e.currentTarget.classList.add('ro-choisi'); suite(false); } }, '❌ Fausse'));
        boutons.addEventListener('click', e => { if (boutons.dataset.fait) e.stopImmediatePropagation(); boutons.dataset.fait = '1'; }, true);
        zone.append(boutons);

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ro-atelier' }, h('img', { class: 'ro-robot-cote', src: art.img.robotOrange, alt: '' }), ecran, ampoule), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.demonstrateur = mount;
})(window.MJ);
