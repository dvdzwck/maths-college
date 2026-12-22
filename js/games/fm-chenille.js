/* Mini-jeu « La chenille aux facteurs » (3e · puissances, partie II : règles de calcul).
   Chaque anneau de la chenille est un facteur. Produit, quotient, puissance de puissance : ajoute ou retire des anneaux
   pour écrire le calcul avec une seule puissance. Une somme n'a pas de règle : il faut le dire.
   « Voir les facteurs » montre les anneaux du calcul. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;
  const { H, P, v, deci } = MJ.Puis;
  const MAX = 12, base = () => pick([2, 3, 5, 7, 10, 'x']);

  /* { q : calcul en HTML, b : base du résultat, r : exposant (null : pas de règle), rangs : [[facteur, combien, combien sont barrés]], signe, pourquoi } */
  const GENS = [
    () => { const b = base(), m = rand(2, 6), n = rand(2, 5); return { q: H(`${P(b, m)} × ${P(b, n)}`), b, r: m + n, rangs: [[b, m, 0], [b, n, 0]], pourquoi: `${m} + ${n} = ${m + n} facteurs` }; },
    () => { const b = base(), m = rand(3, 7), n = rand(2, 4); return { q: H(`${P(b, n)} × ${P(b, m)}`), b, r: m + n, rangs: [[b, n, 0], [b, m, 0]], pourquoi: `${n} + ${m} = ${m + n} facteurs` }; },
    () => { const b = base(), n = rand(2, 4), m = n + rand(2, 5); return { q: frac(H(P(b, m)), H(P(b, n))), b, r: m - n, rangs: [[b, m, n], [b, n, n]], quotient: true, pourquoi: `on simplifie ${n} facteurs, il en reste ${m} − ${n} = ${m - n}` }; },
    () => { const b = base(), n = rand(2, 5), m = n + rand(2, 4); return { q: frac(H(P(b, m)), H(P(b, n))), b, r: m - n, rangs: [[b, m, n], [b, n, n]], quotient: true, pourquoi: `on simplifie ${n} facteurs, il en reste ${m} − ${n} = ${m - n}` }; },
    () => { const b = base(), m = rand(2, 4), n = pick([2, 3]); return { q: H(`(${P(b, m)})^${n}`), b, r: m * n, rangs: Array(n).fill([b, m, 0]), pourquoi: `${n} paquets de ${m} facteurs, ${m} × ${n} = ${m * n}` }; },
    () => { const b = base(), m = pick([2, 3]), n = rand(3, 4); return { q: H(`(${P(b, m)})^${n}`), b, r: m * n, rangs: Array(n).fill([b, m, 0]), pourquoi: `${n} paquets de ${m} facteurs, ${m} × ${n} = ${m * n}` }; },
    () => { const [a, c] = pick([[2, 5], [2, 3], [3, 5]]), n = rand(3, 6); return { q: H(`${a}^${n} × ${c}^${n}`), b: a * c, r: n, rangs: [[a, n, 0], [c, n, 0]], pourquoi: `on forme ${n} paires ${a} × ${c} = ${a * c}` }; },
    () => { const [b, m, n] = pick([[2, 3, 2], [2, 4, 3], [3, 2, 3], [10, 2, 3], [5, 2, 3]]); return { q: H(`${b}^${m} + ${b}^${n}`), b, r: null, rangs: [[b, m, 0], [b, n, 0]], signe: '+', pourquoi: `${deci(b ** m)} + ${deci(b ** n)} = ${deci(b ** m + b ** n)} : on n’ajoute pas les exposants dans une somme` }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'fm-stage', titre: 'La chenille aux facteurs', bouton: '🐛 Appeler la chenille',
      consigne: 'Donne à la chenille le bon nombre d’anneaux.', unite: ['chenille réussie', 'chenilles réussies'],
      regles: [`Chaque anneau de la chenille est un <strong>facteur</strong> : ${H('2^3 × 2^4')}, c’est 3 anneaux puis 4 anneaux.`,
        'Ajoute ou retire des anneaux pour écrire le calcul avec une seule puissance. Si aucune règle ne marche, appuie sur « Pas de règle ».'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), lettre = b => (b === 'x' ? v('x') : String(b));
        let k = 1, fait = false;

        const corps = h('div', { class: 'fm-chenille', role: 'img' }), res = h('div', { class: 'fm-formule', 'aria-live': 'polite' });
        const montrer = (n, classe = '') => {
          corps.innerHTML = art.tete + Array.from({ length: n }, () => `<span class="fm-anneau ${classe}">${lettre(E.b)}</span>`).join('');
          corps.setAttribute('aria-label', `Chenille de ${n} anneaux`);
          res.innerHTML = `${E.q} = ${H(P(E.b, n))}`;
        };
        const loupe = h('div', { class: 'fm-facteurs' });
        const facteurs = () => {
          if (loupe.childElementCount) return;
          E.rangs.forEach(([f, n, barres], i) => {
            if (i && E.quotient) loupe.append(h('div', { class: 'fm-trait' }));
            loupe.append(h('div', { class: 'fm-rang' }, i && !E.quotient ? h('b', {}, E.signe || '×') : null, Array.from({ length: n }, (_, j) => h('span', { class: `fm-anneau fm-petit${j < barres ? ' fm-barre' : ''}`, html: lettre(f) }))));
          });
        };
        const changer = d => { if (fait || k + d < 1 || k + d > MAX) return; k += d; sound('pop'); montrer(k); };
        const finir = rep => {
          if (fait || api.fini()) return;
          fait = true; boutons.querySelectorAll('button').forEach(b => { b.disabled = true; }); voir.disabled = true;
          const ok = rep === E.r;
          facteurs();
          if (E.r) montrer(E.r, ok ? 'fm-ok' : 'fm-ko'); else { corps.innerHTML = ''; res.innerHTML = `${E.q} : pas de règle`; }
          const msg = `${E.pourquoi[0].toUpperCase()}${E.pourquoi.slice(1)}${E.r ? `, donc ${H(P(E.b, E.r))}` : ''}.`;
          if (ok) api.bon(msg); else api.faux(msg);
          api.plus(ok ? 2300 : 4400, () => this.tour(api));
        };
        const bt = (t, fn, c = '') => h('button', { class: `btn ${c}`, type: 'button', onclick: fn }, t);
        const boutons = h('div', { class: 'row fm-centre' }, bt('− anneau', () => changer(-1), 'ghost'), bt('+ anneau', () => changer(1), 'ghost'), bt('✔ Valider', () => finir(k)), bt('🚫 Pas de règle', () => finir(null), 'fm-rouge'));
        const voir = bt('🔍 Voir les facteurs', () => facteurs(), 'ghost small');

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Écris avec une seule puissance'), h('strong', { html: E.q })), h('div', { class: 'fm-centre row' }, voir), loupe, corps, res, boutons);
        montrer(k);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fm-chenille'] = mount;
  MJ.GAMES['fm-chenille'].GENS = GENS;   // pour les vérifications
})(window.MJ);
