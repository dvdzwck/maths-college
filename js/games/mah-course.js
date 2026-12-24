/* Mini-jeu « La course des fantômes » (4e · probabilités, parties II et III : somme de deux dés, fréquence).
   Trois fantômes avancent d'un pas quand leur événement se réalise avec deux dés. On compte les cases du tableau pour parier sur celui
   qui a le plus de chances, puis la course a lieu avec 100 vrais lancers. Le bon pari ne gagne pas toujours : c'est le hasard !
   Jeu de réflexion : 6 courses, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, frac } = MJ.U;
  const LANCERS = 100;
  /* [texte, condition sur la somme s et les dés i, j] */
  const SOMMES = Array.from({ length: 11 }, (_, k) => [`somme ${k + 2}`, s => s === k + 2]);
  const PARIS = [
    ['un double', (s, i, j) => i === j], ['somme paire', s => s % 2 === 0], ['somme 7', s => s === 7], ['somme 10 ou plus', s => s >= 10], ['somme 4 ou moins', s => s <= 4], ['somme 6 ou 8', s => s === 6 || s === 8],
    ['au moins un 6', (s, i, j) => i === 6 || j === 6], ['somme 11 ou 12', s => s >= 11], ['somme 5', s => s === 5], ['somme 9', s => s === 9], ['deux 6', s => s === 12]
  ];

  /* { L: [{ t, f, n }], i : indice du favori } ; le favori a au moins 2 cases d'avance (1 pour les simples sommes) */
  function course(num = 0) {
    const { casesDes } = MJ.Manoir, simple = num < 3;
    for (;;) {
      const L = shuffle(simple ? SOMMES : PARIS).slice(0, 3).map(([t, f]) => ({ t, f, n: casesDes(f) })), max = Math.max(...L.map(x => x.n)), i = L.findIndex(x => x.n === max);
      if (L.some((x, k) => k !== i && max - x.n < 2)) continue;
      if (simple && num && !L.some(x => parseInt(x.t.slice(6), 10) > parseInt(L[i].t.slice(6), 10))) continue;   // piège : une somme plus grande n'est pas plus probable
      return { L, i };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    const COUREURS = ['drapo', 'citrouillon', 'porcelaine'];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'mah-stage', titre: 'La course des fantômes', bouton: '🏁 À vos draps !', unite: ['bon pari', 'bons paris'], titreFin: 'Tous les fantômes sont essoufflés\u00a0!',
      consigne: 'Compte les cases du tableau : quel fantôme a le plus de chances d’avancer ?',
      regles: ['On lance <strong>deux dés</strong>. Chaque fantôme avance d’un pas quand son événement se réalise.', 'Les 36 cases du tableau ont toutes la même chance. Compte-les et parie sur le fantôme qui a <strong>le plus de chances</strong> d’avancer.'],
      tour(api) {
        const { L, i: bon } = course(num++ % 6), { nb } = MJ.Proba; let essais = 0, fait = false;
        const cases = h('table', { class: 'mah-des' }), dessiner = montre => {
          cases.innerHTML = `<tr><th>+</th>${[1, 2, 3, 4, 5, 6].map(x => `<th>${x}</th>`).join('')}</tr>` + [1, 2, 3, 4, 5, 6].map(i => `<tr><th>${i}</th>${[1, 2, 3, 4, 5, 6].map(j => `<td${montre && L[bon].f(i + j, i, j) ? ' class="mah-fav"' : ''}>${i + j}</td>`).join('')}</tr>`).join('');
        };
        const sortie = h('p', { class: 'mah-sortie', 'aria-live': 'polite' });
        const pistes = L.map((x, k) => {
          const f = h('img', { src: art.img[COUREURS[k]], alt: '' }), compte = h('b', {}, '');
          const bt = h('button', { type: 'button', class: 'mah-piste', onclick: () => parier(k) }, h('strong', {}, x.t), h('span', { class: 'mah-couloir' }, f), compte);
          return { bt, f, compte, n: 0 };
        });
        function parier(k) {
          if (fait || api.fini() || pistes[k].bt.disabled) return;
          const ok = k === bon; pistes[k].bt.classList.add(ok ? 'mah-ok' : 'mah-ko');
          if (!ok && !essais++) { pistes[k].bt.disabled = true; return api.essai(`« ${L[k].t} » : ${L[k].n} case${L[k].n > 1 ? 's' : ''} sur 36. Un autre fantôme en a plus.`); }
          fait = true; pistes.forEach((p, j) => { p.bt.disabled = true; if (j === bon) p.bt.classList.add('mah-ok'); });
          dessiner(true);
          (ok ? api.bon : api.faux)(`Cases sur 36 : ${L.map(x => `${x.t}, ${x.n}`).join(' ; ')}. P(${L[bon].t}) = ${frac(L[bon].n, 36)}.`);
          courir(); api.continuer();
        }
        function courir() {
          const T = Array.from({ length: LANCERS }, () => [1, 2].map(() => 1 + Math.floor(Math.random() * 6))), fins = L.map(x => T.filter(([a, b]) => x.f(a + b, a, b)).length), but = Math.max(...fins, 1);
          for (let e = 1; e <= 20; e++) api.plus(110 * e, () => {
            T.slice((e - 1) * 5, e * 5).forEach(([a, b]) => L.forEach((x, k) => { if (x.f(a + b, a, b)) pistes[k].n++; }));
            pistes.forEach(p => { p.f.style.setProperty('--x', p.n / but); p.compte.textContent = p.n; });
            sortie.innerHTML = `Lancers : <b>${e * 5}</b> sur ${LANCERS}`;
            if (e === 20) {
              const g = fins.filter(x => x === but).length > 1 ? null : fins.indexOf(but);
              sortie.innerHTML = `${g == null ? 'Égalité à l’arrivée !' : g === bon ? 'Le favori gagne la course !' : 'Surprise : le favori est battu, c’est le hasard !'} Fréquence de « ${L[bon].t} » : <b>${nb(fins[bon] / LANCERS)}</b>, probabilité ≈ <b>${nb(Math.round(L[bon].n / 36 * 100) / 100)}</b>.`;
            }
          });
        }
        dessiner(false);
        api.stage.replaceChildren(h('div', { class: 'mah-duo mah-haut' }, h('div', { class: 'mah-tableau' }, h('small', {}, 'Somme de deux dés'), cases), h('div', { class: 'mah-cote' }, h('p', { class: 'mah-question' }, 'Sur quel fantôme paries-tu ?'), h('div', { class: 'mah-pistes' }, pistes.map(p => p.bt)), sortie, MJ.Manoir.echo(api))));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mah-course'] = mount;
  Object.assign(mount, { course });   // pour les vérifications
})(window.MJ);
