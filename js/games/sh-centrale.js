/* Mini-jeu « La centrale de Volt » (3e · vitesses et débits, partie I : énergie = puissance × durée, prix du kWh).
   Règle la durée de chaque machine pour utiliser exactement l'énergie (ou le budget) demandée.
   Toutes les solutions justes sont acceptées. Jeu de réflexion : 8 missions, deux essais chacune. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { nb, prix } = MJ.Vit;
  const MACHINES = [['Le four du QG', 2, '🍕'], ['Le radiateur', 1.5, '🔥'], ['Le projecteur', .5, '🔦'], ['L’ordinateur', .2, '💻'], ['Le chargeur de cape', 1, '🔌'], ['L’aspirateur géant', 3, '🌀']];
  const MAX = 10, arrondi = x => Math.round(x * 1000) / 1000;

  /* { L: machines, but: énergie en kWh, titre, sol: durées possibles, fin: phrase de fin } */
  function epreuve(n) {
    const type = n < 2 ? 'une' : n % 3 === 2 ? 'cout' : 'deux';
    if (type === 'une') { const m = pick(MACHINES), t = m[1] === .2 ? 5 : pick([1.5, 2, 2.5, 3, 4]); return { L: [m], but: arrondi(m[1] * t), sol: [t] }; }
    if (type === 'cout') { const m = pick(MACHINES.filter(x => x[1] >= 1)), t = pick([2, 4, 6, 8]), p = pick([.25, .2]); return { L: [m], but: arrondi(m[1] * t), sol: [t], prix: p }; }
    const L = shuffle(MACHINES.filter(x => x[1] !== .2)).slice(0, 2), sol = [rand(1, 4), pick([1, 2, 3, 4])];
    return { L, but: arrondi(L[0][1] * sol[0] + L[1][1] * sol[1]), sol };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sh-stage sh-centrale', titre: 'La centrale de Volt', bouton: '⚡ Allumer les machines', unite: ['batterie bien gérée', 'batteries bien gérées'], titreFin: 'Pas un kilowattheure gaspillé !',
      consigne: 'Règle la durée de chaque machine, puis allume.',
      regles: ['Volt déteste le gaspillage. Chaque machine a une <strong>puissance</strong> en kW : règle sa <strong>durée</strong> pour utiliser <strong>exactement</strong> l’énergie ou le budget annoncé.', 'Énergie = puissance × durée. Tu as deux essais. Avec deux machines, chacune doit fonctionner, et il y a souvent plusieurs solutions !'],
      tour(api) {
        const E = epreuve(n++), T = E.L.map(() => 0);
        let essais = 0, fini = false;
        const energie = () => arrondi(E.L.reduce((a, m, i) => a + m[1] * T[i], 0)), calcul = S => E.L.map((m, i) => `${nb(m[1])} × ${nb(S[i])}`).join(' + ');
        const euros = x => `${prix(x)}\u00a0€`;
        const charge = h('span', {}), batterie = h('div', { class: 'sh-batterie', 'aria-hidden': 'true' }, charge);
        const maj = () => lignes.forEach((l, i) => { l._v.textContent = `${nb(T[i])} h`; l._m.disabled = fini || T[i] <= 0; l._p.disabled = fini || T[i] >= MAX; });
        const lignes = E.L.map((m, i) => {
          const pas = d => { T[i] += d; sound('pop'); maj(); };
          const moins = h('button', { class: 'sh-rond', type: 'button', 'aria-label': 'Une demi-heure de moins', onclick: () => pas(-.5) }, '−'), plus = h('button', { class: 'sh-rond', type: 'button', 'aria-label': 'Une demi-heure de plus', onclick: () => pas(.5) }, '+'), v = h('b', { 'aria-live': 'polite' });
          const l = h('div', { class: 'sh-machine' }, h('span', { class: 'sh-emoji', 'aria-hidden': 'true' }, m[2]), h('span', { class: 'sh-nom' }, m[0], h('strong', {}, `${nb(m[1])} kW`)), moins, v, plus);
          return Object.assign(l, { _v: v, _m: moins, _p: plus });
        });
        const bilan = S => { const e = `${calcul(S)} = ${nb(E.but)} kWh`; return E.prix ? `${euros(E.but * E.prix)} ÷ ${nb(E.prix)} = ${nb(E.but)} kWh, et ${e}.` : `${e}.`; };
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (T.some(t => !t)) { api.info.textContent = T.length > 1 ? 'Chaque machine doit fonctionner au moins une demi-heure.' : 'Règle d’abord la durée.'; return; }
          const e = energie(); charge.style.width = `${Math.max(0, 100 - 100 * e / E.but)}%`;
          if (e === E.but) { fini = true; api.bon(bilan(T)); batterie.classList.add('sh-juste'); }
          else if (!essais++) { api.essai(`${calcul(T)} = ${nb(e)} kWh${E.prix ? `, soit ${euros(e * E.prix)}` : ''} : ${e < E.but ? 'pas assez' : 'trop'} !`); api.plus(1200, () => { if (!fini) charge.style.width = '100%'; }); return; }
          else { fini = true; E.sol.forEach((t, i) => { T[i] = t; }); api.faux(`Une solution : ${bilan(E.sol)}`); }
          maj(); go.remove(); api.continuer();
        } }, '⚡ Allumer');
        charge.style.width = '100%';
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'sh-ligne' }, h('img', { class: 'sh-perso', src: art.img.volt, alt: 'Volt' }), h('div', { class: 'sh-panneau' }, h('small', {}, E.prix ? `Le kWh coûte ${euros(E.prix)}` : 'Vide exactement la batterie'), h('strong', {}, E.prix ? `Dépense exactement ${euros(E.but * E.prix)}` : `Énergie à utiliser : ${nb(E.but)} kWh`), batterie),
            h('img', { class: 'sh-perso', src: art.img.ampoule, alt: '' })),
          h('div', { class: 'sh-machines' }, lignes), go);
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sh-centrale'] = mount;
})(window.MJ);
