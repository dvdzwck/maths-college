/* Mini-jeu « La poutre du sphinx » (3e · Thalès, partie II : calculer une longueur).
   Dans la pyramide ABC, la poutre [MN] est parallèle à la base [BC]. On la fait glisser jusqu'à la longueur demandée :
   il faut trouver AM avec les rapports égaux. Série de 8 poutres, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, dec } = MJ.U;
  const INK = '#3b2a14';
  /* [AB, BC, AM, MN] : rapports simples (1/2, 1/4, 3/4, 1/5, 2/5…), tout en nombres entiers */
  const CAS = [[10, 8, 5, 4], [12, 6, 6, 3], [8, 12, 2, 3], [8, 12, 6, 9], [10, 5, 4, 2], [10, 15, 2, 3], [10, 15, 8, 12], [9, 12, 3, 4], [9, 6, 6, 4], [12, 8, 3, 2], [12, 16, 9, 12], [10, 20, 6, 12], [6, 9, 2, 3], [6, 12, 4, 8]];

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'La poutre du sphinx', bouton: '🏺 Poser les poutres', titreFin: 'La pyramide tient debout !', unite: ['poutre bien posée', 'poutres bien posées'],
      consigne: 'Fais glisser la poutre, puis fixe-la.',
      regles: ['La poutre [MN] reste toujours <strong>parallèle</strong> à la base [BC] : d’après Thalès, AM / AB = MN / BC.', 'Fais-la glisser jusqu’à ce qu’elle ait la longueur demandée par le sphinx.'],
      tour(api) {
        const { v, rap } = MJ.Th;
        if (!liste.length) liste = shuffle(CAS);
        const [AB, BC, AM, MN] = liste.pop();
        let pos, essais = 0, fini = false;
        do pos = pick([...Array(AB - 1).keys()]) + 1; while (pos === AM);
        /* La pyramide est à l'échelle de AB et BC (hauteur bornée) */
        const W = 300, H = Math.max(190, Math.min(250, W * AB / BC * .8)), A = [W * .42, 0], sur = (q, t) => [A[0] + (q[0] - A[0]) * t, H * t], B = [0, H], C = [W, H];
        const T = (x, y, t, c = INK, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="19" class="rj-txt" fill="${c}">${t}</text>`;
        const plan = h('div', { class: 'rj-plan eg-glisse' }), mesure = h('strong', { class: 'rj-valeur' });
        function dessiner() {
          const M = sur(B, pos / AB), N = sur(C, pos / AB);
          let grad = '';
          for (let i = 0; i <= AB; i++) { const [x, y] = sur(B, i / AB); grad += `<path d="M${x} ${y} l-9 -5" stroke="${INK}" stroke-width="2"/>`; }
          plan.innerHTML = `<svg viewBox="-100 -34 480 ${H + 76}" role="img" aria-label="Triangle ABC, avec AB = ${AB} m et BC = ${BC} m, et la poutre MN parallèle à BC">
            <path d="M${A} L${B} L${C} Z" fill="#f4c96b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${A} L${M} L${N} Z" fill="#fbe3a6"/>${grad}
            <path d="M${M} L${N}" stroke="transparent" stroke-width="44"/><path d="M${M} L${N}" stroke="#8a4b0f" stroke-width="12" stroke-linecap="round"/>
            ${T(A[0], -12, 'A')}${T(-16, H + 16, 'B')}${T(W + 16, H + 16, 'C')}${T(M[0] - 24, M[1] + 2, 'M')}${T(N[0] + 24, N[1] + 6, 'N')}
            ${T(W / 2, H + 32, `BC = ${BC} m`, '#1d5fbf')}${T(-6, H * .32, `AB = ${AB} m`, '#1d5fbf')}${fini ? T((M[0] + N[0]) / 2, M[1] - 14, `${MN} m`, '#a61e4d') : ''}</svg>`;
          mesure.textContent = `AM = ${dec(pos)} m`;
        }
        const regler = p => { if (fini) return; pos = Math.max(1, Math.min(AB, Math.round(p))); curseur.value = pos; dessiner(); };
        const curseur = h('input', { type: 'range', min: 1, max: AB, step: 1, value: pos, 'aria-label': 'Longueur AM en mètres', oninput: () => regler(+curseur.value) });
        const viser = e => { const m = plan.querySelector('svg').getScreenCTM(); regler((e.clientY - m.f) / m.d / H * AB); };
        plan.addEventListener('pointerdown', e => { plan.setPointerCapture(e.pointerId); viser(e); });
        plan.addEventListener('pointermove', e => { if (plan.hasPointerCapture(e.pointerId)) viser(e); });
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Fixer la poutre');
        function valider() {
          if (fini || api.fini()) return;
          const ok = pos === AM;
          if (!ok && !essais++) {
            const facteur = Number.isInteger(BC / MN) ? `BC est ${BC / MN} fois plus long que MN` : `MN / BC = ${MN}/${BC}`;
            return api.essai(`${facteur}. Compare AM et AB de la même façon.`);
          }
          fini = true; pos = AM; dessiner();
          const why = `${rap('MN', 'BC')} = ${MJ.U.frac(MN, BC)} et ${rap('AM', 'AB')} = ${MJ.U.frac(AM, AB)} : les deux rapports sont égaux.`;
          ok ? api.bon(why) : api.faux(why);
          reglage.remove(); btn.remove(); api.continuer();
        }
        const reglage = h('label', { class: 'rj-regle' }, mesure, curseur);
        api.stage.replaceChildren(
          h('div', { class: 'rj-question', html: `Je veux une poutre [${v('MN')}] de <strong>${MN} m</strong>.` }),
          h('div', { class: 'rj-ligne' }, plan, h('img', { class: 'rj-perso', src: art.img.sphinx, alt: '' })), reglage, btn);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['th-poutre'] = mount;
})(window.MJ);
