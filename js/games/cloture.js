/* Mini-jeu « La clôture du fermier » (5e · longueurs et aires, partie I : périmètres).
   Un animal attend dans son champ : combien de mètres de clôture faut-il pour en faire le tour ?
   Carrés, rectangles, polygones, unités mélangées (1,2 m et 80 cm) et carré dont on connaît le périmètre. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, fig } = MJ.Aire;
    const rep = (x, u, bon) => ({ html: `${fmt(x)} ${u}`, bon });

    const EPREUVES = [
      () => { const c = pick([3, 4, 5, 6, 7, 8, 9, 12, 2.5, 15]); return { f: { type: 'carre', c, u: 'm' }, q: 'Longueur de clôture ?', u: 'm', bon: 4 * c, faux: [c * c, 2 * c, 3 * c], why: `Carré : 4 × ${fmt(c)} = ${fmt(4 * c)} m.` }; },
      () => { const [L, l] = pick([[6, 4], [8, 5], [10, 3], [7, 2], [12, 6], [9, 4], [7.5, 4], [5, 2.5]]); return { f: { type: 'rect', L, l, u: 'm' }, q: 'Longueur de clôture ?', u: 'm', bon: 2 * (L + l), faux: [L + l, L * l, 2 * L + l], why: `Rectangle : 2 × (${fmt(L)} + ${fmt(l)}) = ${fmt(2 * (L + l))} m.` }; },
      () => { const n = rand(3, 6), c = Array.from({ length: n }, () => rand(2, 15)), s = c.reduce((a, b) => a + b, 0); return { f: { type: 'polygone', cotes: c, u: 'm' }, q: 'Longueur de clôture ?', u: 'm', bon: s, faux: [s - c[0], s + rand(1, 5), s - rand(1, 4)], why: `On additionne tous les côtés : ${c.join(' + ')} = ${s} m.` }; },
      () => { const Lm = pick([1, 1.5, 2]), l = pick([40, 50, 60, 80]); return { f: { type: 'rect', L: `${fmt(Lm)} m`, l: `${l} cm` }, q: 'Longueur de clôture (en cm) ?', u: 'cm', bon: 2 * (Lm * 100 + l), faux: [2 * (Lm + l), 2 * (Lm * 10 + l), Lm * 100 + l], why: `${fmt(Lm)} m = ${Lm * 100} cm ; 2 × (${Lm * 100} + ${l}) = ${2 * (Lm * 100 + l)} cm.` }; },
      () => { const c = rand(4, 15); return { f: null, q: `Un enclos carré a ${4 * c} m de clôture.<br>Combien mesure un côté ?`, u: 'm', bon: c, faux: [2 * c, c + 4, 4 * c - 4], why: `${4 * c} ÷ 4 = ${c} m.` }; }
    ];

    return MJ.Ferme.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fe-cloture', titre: 'La clôture du fermier', bouton: '🐄 Au travail !',
      consigne: 'Calcule la longueur de clôture qui fait le tour du champ.', seuils: [5, 9], unite: ['enclos fermé', 'enclos fermés'],
      regles: ['Chaque animal attend son enclos. Touche la longueur de clôture qui fait exactement le tour du champ : c’est son <strong>périmètre</strong>.',
        'Carré : 4 × c. Rectangle : 2 × (L + ℓ). Autre polygone : on additionne tous les côtés. Attention aux unités !'],
      tour(api) {
        const E = pick(EPREUVES)();
        const champ = h('div', { class: 'fe-champ' },
          E.f ? h('div', { class: 'fe-champ-fig', html: fig({ ...E.f, fs: 18 }) }) : null,
          h('img', { class: 'fe-animal', src: pick(art.animaux), alt: '' }));
        const panneau = h('div', { class: 'fe-panneau-q' }, h('strong', { html: E.q }));
        const reponses = [rep(E.bon, E.u, true), ...shuffle([...new Set(E.faux.filter(x => x > 0 && x !== E.bon))]).slice(0, 3).map(x => rep(x, E.u, false))];
        const zone = MJ.Ferme.choix(reponses, bon => {
          if (api.fini()) return;
          if (bon) { champ.classList.add('fe-clos'); api.bon(E.why); api.plus(1300, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(2600, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, champ, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.cloture = mount;
})(window.MJ);
