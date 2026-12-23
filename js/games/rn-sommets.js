/* Mini-jeu « La table d'orientation » (6e · arrondi, partie II.3 : arrondir un entier à la dizaine, à la centaine, au millier).
   Une fois sur deux, l'élève arrondit l'altitude d'un vrai sommet ; sinon, on donne l'altitude arrondie et il retrouve le sommet.
   Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { ecr } = MJ.Dec;
  const { A, arrondi, champ, pourquoi } = MJ.Arr;

  /* Altitudes en mètres (mont Blanc, Everest, Kilimandjaro et puy de Dôme : valeurs des leçons de David) */
  const SOMMETS = [['Mont Blanc', 4806], ['Everest', 8849], ['Kilimandjaro', 5895], ['Puy de Dôme', 1465], ['Cervin', 4478], ['Aiguille du Midi', 3842], ['La Meije', 3983], ['Grande Casse', 3855], ['Barre des Écrins', 4102], ['Vignemale', 3298], ['Canigou', 2784], ['Monte Cinto', 2706], ['Puy de Sancy', 1885], ['Grand Ballon', 1424], ['Aconcagua', 6961], ['Elbrouz', 5642], ['Pic du Midi', 2877]];
  const L = p => `${A[p * 1000]}`;
  const R = (n, p) => arrondi(n * 1000, p * 1000) / 1000;
  const m = n => `${ecr(n * 1000)} m`;

  function questionArrondir(p) { return { mode: 'arrondir', p, s: pick(SOMMETS) }; }
  /* Quatre sommets dont les altitudes arrondies sont toutes différentes, choisis parmi les plus proches */
  function questionTrouver(p) {
    const s = pick(SOMMETS), but = R(s[1], p), vus = new Set([but]), choix = [s];
    shuffle(SOMMETS).sort((a, b) => Math.round(Math.abs(a[1] - s[1]) / 900) - Math.round(Math.abs(b[1] - s[1]) / 900)).forEach(x => { const r = R(x[1], p); if (choix.length < 4 && !vus.has(r)) { vus.add(r); choix.push(x); } });
    return { mode: 'trouver', p, s, but, choix: shuffle(choix) };
  }
  const PLAN = [['arrondir', 100], ['trouver', 100], ['arrondir', 10], ['trouver', 1000], ['arrondir', 1000], ['trouver', 100], ['arrondir', 100], ['trouver', 10]];

  /* Un sommet dessiné, d'autant plus haut que son altitude est grande */
  const dessin = (art, n, i) => `<svg viewBox="0 0 200 150" aria-hidden="true">${art.mont(100, 146, 88, 62 + n / 8849 * 78, ['#8fa7b8', '#b29f86', '#93a98c', '#a79bb8'][i % 4])}</svg>`;

  function mount(root, { art, scoreId, backHref }) {
    let k = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rn-stage', titre: 'La table d’orientation', bouton: '🔭 Regarder le paysage', unite: ['sommet reconnu', 'sommets reconnus'], titreFin: 'Quel panorama !',
      regles: ['Arrondis l’altitude des sommets <strong>à la dizaine</strong>, <strong>à la centaine</strong> ou <strong>au millier</strong> de mètres, avec la règle du chiffre suivant.',
        'Une fois sur deux, c’est l’inverse : on te donne l’altitude arrondie, et tu retrouves le sommet. Tu as deux essais.'],
      tour(api) {
        const [mode, p] = PLAN[k++ % PLAN.length], E = mode === 'arrondir' ? questionArrondir(p) : questionTrouver(p), alt = E.s[1];
        const why = `${E.s[0]}, ${m(alt)} : ${pourquoi(alt * 1000, p * 1000).replace(/^Le/, 'le')}`;
        api.stage.innerHTML = '';
        const tete = (pt, gros) => h('div', { class: 'rn-ligne' }, h('img', { class: 'rn-perso rn-jum', src: art.img.jumelles, alt: '' }), h('div', { class: 'rn-panneau' }, h('small', {}, pt), h('strong', { class: 'rn-gros' }, gros)));
        if (mode === 'trouver') {
          api.info.textContent = 'Touche le sommet dont l’altitude s’arrondit ainsi.';
          const rep = E.choix.map((s, i) => ({ html: `${dessin(art, s[1], i)}<small>${s[0]}</small>${m(s[1])}`, bon: s === E.s, indice: `${m(s[1])} arrondi ${L(p)}, c’est ${m(R(s[1], p))}.` }));
          api.stage.append(tete(`Altitude arrondie ${L(p)}`, `≈ ${m(E.but)}`), MJ.Explo.essais(api, rep, { classe: 'rn-cartes', pourquoi: why }).el);
          return;
        }
        api.info.textContent = 'Tape l’altitude arrondie, puis valide.';
        let essais = 0, fini = false;
        const T = champ(alt * 1000, p * 1000);
        const c = h('input', { class: 'rn-saisie', inputmode: 'numeric', autocomplete: 'off', size: 6, 'aria-label': 'Altitude arrondie' });
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        c.addEventListener('input', () => c.classList.remove('ko'));
        c.addEventListener('keydown', e => { if (e.key === 'Enter' && !fini) { e.preventDefault(); valider(); } });
        function valider() {
          if (fini || api.fini()) return;
          if (!c.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
          const r = T.check(c.value);
          if (!r.ok && !essais++) { c.classList.add('ko'); return api.essai(r.msg || `Remplace par des zéros les chiffres après le rang demandé (${L(p)}).`); }
          fini = true; go.remove(); c.readOnly = true; c.value = T.rep; c.classList.remove('ko'); c.classList.add(r.ok ? 'ok' : 'corrige');
          if (r.ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.append(tete('Arrondis l’altitude', L(p)), h('div', { class: 'rn-sommet', html: `${dessin(art, alt, k)}<small>${E.s[0]}</small><b>${m(alt)}</b>` }), h('label', { class: 'rn-reponse' }, '≈ ', c, ' m'), go);
        c.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rn-sommets'] = mount;
  Object.assign(MJ.GAMES['rn-sommets'], { SOMMETS, PLAN, questionArrondir, questionTrouver, R });   // pour les vérifications
})(window.MJ);
