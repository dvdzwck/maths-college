/* Mini-jeu « Au décollage ! » (4e · proportionnalité et fonctions, partie II : reconnaître la proportionnalité).
   Un graphique, un tableau ou une formule s'affiche. Proportionnel : le ballon décolle ; sinon il reste au sol.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const G = { nx: 6, ny: 6, u: 34, muet: true };
  const DROITES = [[6, 6], [6, 3], [4, 6], [6, 4], [3, 6], [6, 5], [2, 6]];
  const COURBES = [[[0, 0], [1, .3], [2, 1], [3, 2.1], [4, 3.6], [5, 5.6]], [[0, 0], [.5, 2], [1.5, 3.6], [3, 4.7], [6, 5.6]], [[0, 0], [1, 2.6], [2, 4.4], [3, 5], [4, 4.4], [5, 2.6], [6, 0]]];
  const AFFINES = [[[0, 1], [5, 6]], [[0, 2], [6, 5]], [[0, 3], [6, 6]], [[0, 5], [6, 1]], [[0, 6], [6, 0]], [[1, 0], [5, 6]]];
  const OK = 'Droite qui passe par l’origine : proportionnel.';

  function tirer(oui = Math.random() < .5) {
    const M = MJ.Montg, genre = pick(['droite', 'droite', 'points', 'points', 'tableau', 'formule']);
    if (genre === 'formule') {
      const [e, w] = oui ? pick([['P = 8x', 'On multiplie toujours par 8.'], ['h = 1,5x', 'On multiplie toujours par 1,5.'], ['L = π × d', 'On multiplie toujours par π.'], ['P = 4c', 'On multiplie toujours par 4.']])
        : pick([['P = 15 + 5x', 'Pour x = 0, on trouve 15 et pas 0.'], ['h = 18 − 2x', 'Pour x = 0, on trouve 18 et pas 0.'], ['A = c²', 'Côté 1 : aire 1. Côté 2 : aire 4. Le quotient change.'], ['P = 3x + 2', 'Pour x = 0, on trouve 2 et pas 0.']]);
      return { oui, genre, html: `<div class="mtg-grandeformule">${M.f(e)}</div>`, why: w };
    }
    if (genre === 'tableau') {
      const T = MJ.GP.tableauOuNon(oui);
      return { oui, genre, html: M.tab([M.f('x'), ...T.xs], [M.f('y'), ...T.ys]), why: T.why };
    }
    if (genre === 'points') {
      const k = pick([.5, 1, 1.5, 2]), xs = { .5: [2, 4, 6], 1: [1, 3, 4, 6], 1.5: [2, 4], 2: [1, 2, 3] }[k];
      const pts = oui ? xs.map(x => [x, x * k]) : pick([[[1, 2], [2, 3], [4, 5]], [[0, 2], [2, 3], [4, 4], [6, 5]], [[1, 1], [2, 4], [3, 5]], [[1, 5], [3, 4], [5, 3]], [[2, 1], [3, 3], [4, 5]]]);
      return { oui, genre, html: M.graphe({ ...G, points: pts, alt: 'Points placés dans un repère' }), why: oui ? 'Les points sont alignés avec l’origine : proportionnel.' : 'Les points ne sont pas alignés avec l’origine : pas proportionnel.' };
    }
    if (oui) return { oui, genre, html: M.graphe({ ...G, courbes: [{ pts: [[0, 0], pick(DROITES)] }], alt: 'Une droite dans un repère' }), why: OK };
    const courbe = Math.random() < .5;
    return { oui, genre, html: M.graphe({ ...G, courbes: [courbe ? { pts: pick(COURBES), lisse: true } : { pts: pick(AFFINES) }], alt: 'Une courbe dans un repère' }), why: courbe ? 'Ce n’est pas une droite : pas proportionnel.' : 'La droite ne passe pas par l’origine : pas proportionnel.' };
  }

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Montg; let avant = '', n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'mtg-stage mtg-piste', titre: 'Au décollage !', bouton: '🎈 À la piste !', titreTemps: 'Le soleil se couche !', seuils: [10, 18], unite: ['ballon bien dirigé', 'ballons bien dirigés'],
      consigne: 'Proportionnel ? Le ballon décolle. Sinon, il reste au sol.',
      regles: ['Regarde le graphique, le tableau ou la formule du ballon.', 'Il décolle seulement si les deux grandeurs sont <strong>proportionnelles</strong> : points alignés avec l’<strong>origine</strong>, quotients égaux, ou multiplication par un même nombre.'],
      tour(api) {
        let E; do E = tirer(); while (E.html === avant); avant = E.html; n++;
        let fait = false;
        const vol = h('div', { class: 'mtg-vol', html: `<svg viewBox="0 0 130 172" aria-hidden="true">${M.ballon(65, 168, 1, M.COULEURS[n % M.COULEURS.length], { img: art.img[['mouton', 'canard', 'coq'][n % 3]] })}</svg>` });
        const bts = [[true, '🎈 Décollage', 'proportionnel'], [false, '⚓ Reste au sol', 'pas proportionnel']].map(([v, t, s]) => {
          const b = h('button', { class: 'fo-rep', type: 'button' }, t, h('small', {}, s));
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true; bts.forEach(x => { x.disabled = true; });
            const ok = v === E.oui; b.classList.add(ok ? 'fo-bon' : 'fo-mauvais');
            if (!ok) bts[E.oui ? 0 : 1].classList.add('fo-bon');
            vol.classList.add(E.oui ? 'mtg-monte' : 'mtg-reste');
            ok ? api.bon(E.why) : api.faux(E.why);
            api.suivant(ok ? 900 : 2800);
          });
          return b;
        });
        api.stage.replaceChildren(h('div', { class: 'mtg-pistevue' }, vol, h('div', { class: 'mtg-fiche', html: E.html })), h('div', { class: 'fo-choix mtg-deux' }, bts), M.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mtg-decollage'] = mount;
  mount.tirer = tirer;   // pour les vérifications
})(window.MJ);
