/* Mini-jeu « Le plan de vol » (4e · proportionnalité et fonctions, partie III : construire un graphique).
   La méthode de la leçon : une formule, un tableau de valeurs, des points à placer, puis la courbe se trace.
   Jeu de réflexion : 5 graphiques sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const REP = { nx: 6, ny: 10, u: 50, v: 28, lx: 'temps x (s)', ly: 'altitude h (m)' };
  /* e : formule écrite ; fn ; xs : valeurs à placer ; bout : dernière abscisse tracée ; dit : ce qu'on remarque */
  const OUI = 'Les points sont alignés avec l’origine : l’altitude est proportionnelle au temps.', NON = 'Les points sont alignés, mais pas avec l’origine : ce n’est pas proportionnel.', COURBE = 'Les points ne sont pas alignés : ce n’est pas proportionnel.';
  const VOLS = [
    { e: 'h = 2x', fn: x => 2 * x, xs: [0, 1, 3, 5], bout: 5, dit: OUI }, { e: 'h = 3x', fn: x => 3 * x, xs: [0, 1, 2, 3], bout: 10 / 3, dit: OUI }, { e: 'h = 1,5x', fn: x => 1.5 * x, xs: [0, 2, 4, 6], bout: 6, dit: OUI },
    { e: 'h = x + 3', fn: x => x + 3, xs: [0, 2, 4, 6], bout: 6, dit: NON }, { e: 'h = 2x + 1', fn: x => 2 * x + 1, xs: [0, 1, 3, 4], bout: 4.5, dit: NON }, { e: 'h = 8 − x', fn: x => 8 - x, xs: [0, 1, 4, 6], bout: 6, dit: NON },
    { e: 'h = 10 − 2x', fn: x => 10 - 2 * x, xs: [0, 1, 3, 5], bout: 5, dit: NON }, { e: 'h = 0,5x + 4', fn: x => .5 * x + 4, xs: [0, 2, 4, 6], bout: 6, dit: NON },
    { e: 'h = x²', fn: x => x * x, xs: [0, 1, 2, 3], bout: 3.15, dit: COURBE }, { e: 'h = x × (6 − x)', fn: x => x * (6 - x), xs: [0, 1, 3, 5], bout: 6, dit: COURBE }
  ];
  let sac = [];
  /* Jamais plus de deux droites du même genre à la suite : on mélange les trois familles */
  const tirer = () => { if (!sac.length) { const fam = [OUI, NON, COURBE].map(d => shuffle(VOLS.filter(v => v.dit === d))); sac = [fam[0][0], fam[1][0], fam[2][0], fam[1][1], fam[0][1]]; sac = shuffle(sac); } return sac.pop(); };

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Montg, nb = MJ.Prop.nb;
    return MJ.Explo.jeu(root, {
      serie: 5, scoreId, backHref, classe: 'mtg-stage', titre: 'Le plan de vol', bouton: '✏️ Prendre le crayon', titreFin: 'Tous les plans sont tracés !', unite: ['graphique bien tracé', 'graphiques bien tracés'],
      consigne: 'Calcule l’altitude pour chaque temps, puis place les points.',
      regles: ['La formule donne l’altitude <i class="m-var">h</i> en fonction du temps <i class="m-var">x</i>.', 'Pour chaque temps du tableau, calcule <i class="m-var">h</i> et touche le repère pour placer le point. Touche un autre endroit de la colonne pour le déplacer. Tu as deux essais.'],
      tour(api) {
        const E = tirer(), pos = {}; let essais = 0, fait = false, faux = [];
        const vue = h('div', { class: 'mtg-ecran mtg-actif mtg-etroit' }), table = h('div');
        const trace = () => {
          const pts = Array.from({ length: 61 }, (_, i) => E.bout * i / 60).map(x => [x, E.fn(x)]);
          vue.innerHTML = M.graphe({ ...REP, alt: `Repère à compléter pour ${E.e}`, courbes: fait ? [{ pts, col: '#2f8f4e' }] : [] });
          let s = '';
          if (!fait) E.xs.forEach(x => { s += `<rect x="${M.posX(REP, x) - 13}" y="${M.posY(REP, REP.ny)}" width="26" height="${REP.ny * REP.v}" fill="#ffc93c" opacity="${pos[x] == null ? .3 : .12}"/>`; });
          E.xs.forEach(x => { if (pos[x] != null) s += `<circle cx="${M.posX(REP, x)}" cy="${M.posY(REP, pos[x])}" r="9" fill="${faux.includes(x) ? '#d0342c' : fait ? '#2f8f4e' : '#1d6fb8'}" stroke="#1f3354" stroke-width="3"/>`; });
          if (fait) s += M.ballon(M.posX(REP, E.xs[2]), M.posY(REP, E.fn(E.xs[2])), .3, M.COULEURS[0]);
          vue.querySelector('.mtg-calque').innerHTML = s;
          table.innerHTML = M.tab([M.f('x'), ...E.xs], [M.f('h'), ...E.xs.map(x => (pos[x] == null ? '…' : `<span class="${faux.includes(x) ? 'mtg-non' : ''}">${nb(pos[x])}</span>`))]);
        };
        vue.addEventListener('pointerdown', e => {
          if (fait || api.fini()) return;
          const b = vue.querySelector('svg').getBoundingClientRect(), k = M.mesures(REP).W / b.width, X = (e.clientX - b.left) * k, [, y] = M.inverse(REP, X, (e.clientY - b.top) * k);
          const x = E.xs.reduce((a, c) => (Math.abs(M.posX(REP, c) - X) < Math.abs(M.posX(REP, a) - X) ? c : a));
          if (Math.abs(M.posX(REP, x) - X) > 30) { api.info.textContent = 'Place les points dans les colonnes jaunes : ce sont les temps du tableau.'; return; }
          if (y < 0 || y > REP.ny) return;
          pos[x] = y; faux = faux.filter(z => z !== x); sound('pop'); trace();
        });
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, '✏️ Tracer');
        const calcul = x => `${M.f(`x = ${x}`)} donne ${nb(E.fn(x))}`;
        function valider() {
          if (fait || api.fini()) return;
          if (E.xs.some(x => pos[x] == null)) { api.info.textContent = 'Il manque des points : place-en un pour chaque temps du tableau.'; return; }
          faux = E.xs.filter(x => pos[x] !== E.fn(x));
          const juste = !faux.length;
          if (!juste && !essais++) { trace(); return api.essai(`${faux.length > 1 ? 'Les points rouges sont mal placés' : 'Le point rouge est mal placé'}. Remplace ${M.f('x')} par ${faux[0]} dans ${M.f(E.e)}.`); }
          fait = true; ok.remove(); vue.classList.remove('mtg-actif');
          const rates = faux; faux = []; E.xs.forEach(x => { pos[x] = E.fn(x); }); trace();
          juste ? api.bon(E.dit) : api.faux(`${rates.map(calcul).join(', ')}. ${E.dit}`);
          api.continuer();
        }
        trace();
        api.stage.replaceChildren(h('div', { class: 'mtg-ligne' }, h('img', { class: 'mtg-perso', src: art.img.canard, alt: '' }), h('div', { class: 'mtg-panneau' }, h('div', { class: 'mtg-grandeformule', html: M.f(E.e) }), table)), vue, ok, M.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mtg-trace'] = mount;
  mount.VOLS = VOLS;   // pour les vérifications
})(window.MJ);
