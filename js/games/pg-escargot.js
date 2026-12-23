/* Mini-jeu « L'escargot sur le cordeau » (6e · chapitre 15, partie III) : une demi-droite graduée tendue entre deux piquets.
   Une fois sur deux environ, l'élève place l'escargot sur la bonne graduation (fraction, entier + fraction, fraction égale, nombre à virgule) ;
   sinon il lit l'abscisse de l'escargot parmi quatre réponses. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac, dec } = MJ.U;
  const { cordeau, mixte } = MJ.Pota;
  const UNITES = { 2: 4, 3: 3, 4: 2, 5: 2, 6: 2, 10: 1 };
  const TYPES = ['placer', 'lire', 'placer+', 'lire+', 'mixte', 'egale', 'virgule', 'lireMixte'];

  function question(type) {
    const tirer = grand => { const d = pick([3, 4, 5, 6]), U = UNITES[d]; let k; do k = grand ? rand(d + 1, U * d - 1) : rand(1, d - 1); while (k % d === 0); return { d, U, k }; };
    if (type === 'egale') { const [n, m, d] = pick([[1, 2, 4], [3, 2, 4], [5, 2, 4], [1, 2, 6], [1, 3, 6], [2, 3, 6], [4, 3, 6], [3, 2, 6]]); return { d, U: Math.max(UNITES[d], Math.ceil(n / m)), k: n * d / m, cible: frac(n, m), plus: `${frac(n, m)} = ${frac(n * d / m, d)}. ` }; }
    if (type === 'virgule') { const [k, d] = pick([[5, 2], [3, 2], [7, 2], [1, 4], [3, 4], [6, 4], [10, 4], [7, 10], [3, 10]]); return { d, U: Math.max(UNITES[d], Math.ceil(k / d)), k, cible: dec(k / d), plus: `${dec(k / d)} = ${frac(k, d)}. ` }; }
    const q = tirer(type !== 'placer' && type !== 'lire');
    return { ...q, lire: type.startsWith('lire'), mx: type === 'lireMixte', cible: type === 'mixte' ? mixte(q.k, q.d) : frac(q.k, q.d), plus: type === 'mixte' ? `${mixte(q.k, q.d)} = ${frac(q.k, q.d)}. ` : '' };
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pg-stage', serie: 8, titre: 'L’escargot sur le cordeau', bouton: '🐌 En piste !', titreFin: 'L’escargot connaît le chemin !', unite: ['arrêt juste', 'arrêts justes'],
      regles: ['Le cordeau du jardinier est une <strong>demi-droite graduée</strong>. Regarde d’abord en combien de parts égales chaque unité est partagée.',
        'Touche la graduation où l’escargot doit s’arrêter, ou lis son abscisse.'],
      tour(api) {
        const Q = question(TYPES[num++ % 8]), { d, U, k } = Q;
        let essais = 0, fait = false;
        const pct = i => (26 + i * (640 - 52 - 14) / (d * U)) / 640 * 100;
        const bete = h('img', { src: art.img.escargot, alt: '', class: 'pg-bete' });
        const aller = i => { bete.style.left = pct(i) + '%'; };
        aller(Q.lire ? k : 0);
        const piste = h('div', { class: 'pg-piste' }, bete, h('div', { html: cordeau(d, U, { touches: !Q.lire }) }));
        const why = `${Q.plus}L’unité est partagée en ${d} : on compte ${k} part${k > 1 ? 's' : ''} de ${frac(1, d)} à partir de 0${k > d && !Q.plus ? `, donc ${frac(k, d)} = ${mixte(k, d)}` : ''}.`;
        const ordre = t => h('div', { class: 'pg-ordre', html: t });
        if (Q.lire) {
          const ec = Q.mx ? (n, e) => mixte(n, e) : (n, e) => frac(n, e), vus = [k / d], faux = [];
          for (const [n, e] of shuffle([[k, d + 1], [k + 1, d], [k - 1, d], [k, d * U], [Q.mx ? k + d : d, Q.mx ? d : k], [k, d - 1], [k + 2, d]])) {
            if (faux.length < 3 && n > 0 && e > 1 && n % e && !vus.some(v => Math.abs(v - n / e) < 1e-9)) { vus.push(n / e); faux.push({ html: ec(n, e), n, e }); }
          }
          const R = shuffle([{ html: ec(k, d), bon: true }, ...faux]);
          const E = MJ.Explo.essais(api, R, { classe: 'pg-rep', pourquoi: why, indice: r => (r.e !== d ? `Compte les intervalles entre 0 et 1 : il y en a ${d}.` : 'Recompte les parts à partir de 0.') });
          api.stage._sol = () => E.repondre(R.findIndex(r => r.bon));
          api.stage.replaceChildren(ordre('Où est l’escargot ? <strong>Lis son abscisse.</strong>'), piste, E.el);
          return;
        }
        const grads = [...piste.querySelectorAll('.pg-grad')];
        grads.forEach(g => {
          g.addEventListener('click', () => toucher(+g.dataset.k));
          g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toucher(+g.dataset.k); } });
        });
        function toucher(i) {
          if (fait || api.fini()) return;
          aller(i);
          const fin = () => { fait = true; piste.classList.add('pg-fige'); grads[k].classList.add('pg-juste'); setTimeout(() => aller(k), i === k ? 0 : 700); api.continuer(); };
          if (i === k) { api.bon(why); return fin(); }
          grads[i].classList.add('pg-rate');
          if (!essais++) return api.essai(i === 0 ? 'L’escargot est encore au départ.' : `Ici, c’est ${MJ.Pota.ecr(i, d)}. L’unité est partagée en ${d} parts égales.`);
          api.faux(why); fin();
        }
        api.stage._sol = () => toucher(k);   // pour les vérifications automatiques
        api.stage.replaceChildren(ordre(`Place l’escargot à <strong>${Q.cible}</strong>`), piste, h('p', { class: 'pg-aide' }, 'Touche la bonne graduation.'));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pg-escargot'] = mount;
})(window.MJ);
