/* Mini-jeu « L'abaque romain » (6e · nombres entiers, partie III : unités de numération).
   Des jetons sont posés dans les colonnes de l'abaque, parfois plus de 9 dans une colonne (« 4 milliers 12 centaines »).
   L'élève échange 10 jetons contre 1 jeton de la colonne de gauche, puis écrit le nombre. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, shuffle, sound } = MJ.U;
  const { ecr, lire } = MJ.Ent;
  const COLS = [['millier', 1000], ['centaine', 100], ['dizaine', 10], ['unité', 1]];

  /* Nombre de jetons par colonne : [milliers, centaines, dizaines, unités] */
  const GENS = [
    () => [rand(2, 8), rand(1, 9), 0, rand(1, 9)],
    () => [rand(2, 7), rand(11, 15), 0, rand(1, 9)],
    () => [0, rand(2, 8), rand(11, 15), 0],
    () => [rand(1, 8), 0, rand(11, 15), rand(1, 9)],
    () => [0, rand(1, 8), rand(1, 8), rand(11, 15)],
    () => [rand(1, 7), rand(11, 15), rand(11, 14), 0],
    () => [0, rand(11, 15), 0, rand(1, 9)],
    () => [rand(1, 8), rand(1, 8), 9, rand(11, 15)]
  ];
  const valeur = J => J.reduce((a, k, i) => a + k * COLS[i][1], 0);
  const phrase = J => J.map((k, i) => (k ? `${k} ${COLS[i][0]}${k > 1 ? 's' : ''}` : '')).filter(Boolean).join(' ');

  function mount(root, { art, scoreId, backHref }) {
    let i = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mu-stage', titre: 'L’abaque romain', bouton: '🪙 Poser les jetons', unite: ['compte juste', 'comptes justes'], titreFin: 'Les comptes de Rome sont bons !',
      consigne: 'Dix jetons dans une colonne ? Échange-les contre un jeton de la colonne de gauche.',
      regles: ['Les Romains comptaient avec un <strong>abaque</strong>. Chaque colonne a sa valeur : milliers, centaines, dizaines, unités.',
        'Quand il y a <strong>10 jetons ou plus</strong> dans une colonne, touche <strong>⬅ 10 contre 1</strong> pour les échanger. Puis écris le nombre. Tu as deux essais.'],
      tour(api) {
        const D = GENS[i++ % GENS.length](), J = D.slice(), n = valeur(D);
        let essais = 0, fini = false;
        const cols = COLS.map(([nom], c) => {
          const jetons = h('div', { class: 'mu-jetons', 'aria-hidden': 'true' }), nb = h('b', {});
          const bt = c ? h('button', { class: 'mu-troc', type: 'button', onclick: () => { if (fini || J[c] < 10) return; J[c] -= 10; J[c - 1]++; sound('flip'); voir(c - 1); } }, '⬅ 10 contre 1') : h('span', { class: 'mu-troc mu-vide' });
          return { maj(neuf) { nb.textContent = J[c]; jetons.innerHTML = Array.from({ length: J[c] }, (_, k) => `<i${neuf === c && k === J[c] - 1 ? ' class="mu-neuf"' : ''}></i>`).join(''); if (c) bt.disabled = J[c] < 10; },
            el: h('div', { class: `mu-col mu-col${c}` }, h('small', {}, `${nom}s`), jetons, nb, bt) };
        });
        const voir = neuf => cols.forEach(c => c.maj(neuf));
        const champ = h('input', { class: 'q-trou mu-saisie', size: 7, inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Le nombre en chiffres' });
        champ.addEventListener('keydown', e => { if (e.key === 'Enter' && !fini) { e.preventDefault(); valider(); } });
        champ.addEventListener('input', () => champ.classList.remove('ko'));
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider');
        function valider() {
          if (fini || api.fini()) return;
          const x = lire(champ.value);
          if (!x) { api.info.textContent = 'Écris le nombre en chiffres.'; return; }
          const ok = x.n === n && !x.mots, why = `${phrase(D)} = ${D.map((k, c) => (k ? ecr(k * COLS[c][1]) : '')).filter(Boolean).join(' + ')} = <strong>${ecr(n)}</strong>.`;
          champ.classList.toggle('ko', !ok);
          if (!ok && !essais++) return api.essai(J.some(k => k > 9) ? 'Il reste une colonne avec 10 jetons ou plus : fais l’échange.' : 'Lis les colonnes de gauche à droite, et écris 0 pour une colonne vide.');
          fini = true; go.remove();
          for (let c = 3; c; c--) while (J[c] > 9) { J[c] -= 10; J[c - 1]++; }
          voir(); cols.forEach(c => { const t = c.el.querySelector('button'); if (t) t.disabled = true; });
          champ.value = ecr(n); champ.readOnly = true; champ.classList.remove('ko'); champ.classList.add(ok ? 'ok' : 'corrige');
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'mu-cartel' }, h('strong', {}, phrase(D))), h('div', { class: 'mu-abaque' }, cols.map(c => c.el)),
          h('div', { class: 'mu-ligne mu-reponse' }, h('span', {}, 'Le nombre est'), champ, go));
        voir();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mu-abaque'] = mount;
  Object.assign(MJ.GAMES['mu-abaque'], { GENS, valeur, phrase });   // pour les vérifications
})(window.MJ);
