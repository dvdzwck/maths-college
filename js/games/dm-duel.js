/* Mini-jeu « Le plus gros carton » (6e · chapitre 20, partie II) : comparer vite deux volumes.
   Deux cartons dessinés à la même échelle avec leurs dimensions : lequel a le plus grand volume ? Le plus haut n'est pas toujours le plus gros !
   Jeu de réflexes : 60 secondes et 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const D = [[2, 2, 2], [3, 3, 3], [4, 4, 4], [4, 3, 2], [5, 2, 2], [6, 2, 2], [4, 2, 2], [8, 2, 1], [5, 3, 2], [6, 5, 1], [5, 4, 2], [10, 2, 2], [10, 4, 1], [3, 2, 5], [2, 2, 5], [2, 2, 6], [2, 2, 10], [3, 2, 4], [4, 4, 1], [6, 3, 2], [3, 3, 4], [3, 2, 2], [6, 2, 1], [5, 2, 6], [6, 5, 2], [3, 2, 10], [1, 2, 8], [2, 3, 2], [2, 1, 6]];
  const V = d => d[0] * d[1] * d[2];

  function mount(root, { art, scoreId, backHref }) {
    const { boite } = MJ.Dem, { m } = MJ.Vol;
    let sac = [];
    /* bon : 'A', 'B' ou '=' ; deux volumes différents ne sont ni trop proches, ni trop faciles à départager */
    function tirer(bon) {
      for (;;) {
        const a = pick(D), b = pick(D), va = V(a), vb = V(b);
        if ([...a].sort().join() === [...b].sort().join()) continue;
        if (bon === '=') { if (va === vb) return [a, b]; continue; }
        const [g, p] = bon === 'A' ? [va, vb] : [vb, va];
        if (g > p && g <= 2.6 * p && g - p >= 2) return [a, b];
      }
    }
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dm-stage', titre: 'Le plus gros carton', bouton: '🏁 C’est parti !', titreTemps: 'La journée est finie !', unite: ['duel gagné', 'duels gagnés'], seuils: [4, 8],
      regles: ['Deux cartons, dimensions en cm. Lequel a le <strong>plus grand volume</strong> ?', 'Multiplie les trois dimensions, puis touche le bon carton, ou « Même volume ». Attention : le plus haut n’est pas toujours le plus gros !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['A', 'A', 'B', 'B', '=']);
        const bon = sac.pop(), [a, b] = tirer(bon), e = Math.min(...[a, b].map(d => Math.min(210 / (d[0] + .42 * d[1]), 160 / (d[2] + .42 * d[1]))));
        let fait = false;
        const taille = d => { const [L, l, H] = d.map(x => Math.max(x, Math.max(...d) * .2)); return { px: e * (L + .42 * l), py: e * (H + .42 * l) }; };
        const carte = (k, d) => h('button', { type: 'button', class: 'dm-carte', 'data-k': k, 'aria-label': `Carton ${k} : ${d.join(' sur ')} centimètres`, onclick: () => jouer(k), html: `<b>${k}</b><span class="dm-cadre">${boite(...d, taille(d))}</span><span class="dm-dims">${d.join(' × ')}</span><span class="dm-val">&nbsp;</span>` });
        const A = carte('A', a), B = carte('B', b), eg = h('button', { type: 'button', class: 'fo-rep', 'data-k': '=', onclick: () => jouer('=') }, 'Même volume');
        function jouer(k) {
          if (fait || api.fini()) return;
          fait = true;
          [[A, a], [B, b]].forEach(([el, d]) => { el.querySelector('.dm-val').textContent = m(V(d), 'cm³'); });
          [A, B, eg].forEach(el => { el.disabled = true; if (el.dataset.k === bon) el.classList.add('fo-bon'); else if (el.dataset.k === k) el.classList.add('fo-mauvais'); });
          const why = `A : ${a.join(' × ')} = ${m(V(a), 'cm³')} ; B : ${b.join(' × ')} = ${m(V(b), 'cm³')}.`;
          k === bon ? api.bon(why) : api.faux(why);
          api.suivant(k === bon ? 1500 : 2800);
        }
        api.stage.dataset.rep = bon;
        api.stage.replaceChildren(h('div', { class: 'dm-ordre', html: 'Quel carton a le plus grand <strong>volume</strong> ? <small>(dimensions en cm)</small>' }), h('div', { class: 'dm-duel' }, A, B), eg);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dm-duel'] = mount;
})(window.MJ);
