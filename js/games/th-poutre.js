/* Mini-jeu « La poutre du sphinx » (3e · Thalès, partie II : calculer une longueur).
   La pyramide ABC a 2, 3, 4 ou 5 étages égaux, numérotés. On pose la poutre [MN], parallèle à la base [BC], à l'étage voulu :
   le premier étage est le plus court, et la poutre s'allonge d'autant à chaque étage. Rien à compter ni à mesurer. Série de 8 poutres, sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const INK = '#3b2a14';
  /* [étages, longueur de la poutre du 1er étage] : la base mesure étages × longueur */
  const CAS = [[2, 4], [2, 6], [3, 2], [3, 4], [3, 5], [4, 2], [4, 3], [4, 5], [4, 10], [5, 2], [5, 3], [5, 4], [5, 10]];

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'La poutre du sphinx', bouton: '🏺 Poser les poutres', titreFin: 'La pyramide tient debout !', unite: ['poutre bien posée', 'poutres bien posées'],
      consigne: 'Choisis l’étage, puis fixe la poutre.',
      regles: ['La pyramide a des étages <strong>tous égaux</strong>. La poutre reste <strong>parallèle</strong> à la base.', 'D’après Thalès, si la base est au 4<sup>e</sup> étage, la poutre du 1<sup>er</sup> étage est 4 fois plus courte. Trouve l’étage où la poutre a la longueur demandée.'],
      tour(api) {
        const { rap } = MJ.Th;
        if (!liste.length) liste = shuffle(CAS);
        const [etages, u] = liste.pop(), BC = etages * u, but = 1 + Math.floor(Math.random() * (etages - 1)), MN = but * u;
        const nieme = k => `${k}<sup>${k === 1 ? 'er' : 'e'}</sup> étage`;
        let pos = etages, essais = 0, fini = false;
        const W = 300, H = 230, A = [W * .42, 0], sur = (q, t) => [A[0] + (q[0] - A[0]) * t, H * t], B = [0, H], C = [W, H];
        const T = (x, y, t, c = INK, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="19" class="rj-txt" fill="${c}">${t}</text>`;
        const plan = h('div', { class: 'rj-plan eg-glisse' }), mesure = h('strong', { class: 'rj-valeur' });
        function dessiner() {
          const M = sur(B, pos / etages), N = sur(C, pos / etages);
          let niveaux = '';
          for (let i = 1; i <= etages; i++) {
            const P = sur(B, i / etages), Q = sur(C, i / etages);
            niveaux += `<path d="M${P} L${Q}" stroke="${INK}" stroke-width="2" stroke-dasharray="${i < etages ? '6 6' : '0'}"/><circle cx="-62" cy="${P[1]}" r="15" fill="${i === pos ? '#8a4b0f' : '#fff'}" stroke="${INK}" stroke-width="2.5"/>${T(-62, P[1] + 7, i, i === pos ? '#fff' : INK)}`;
          }
          plan.innerHTML = `<svg viewBox="-100 -34 480 ${H + 76}" role="img" aria-label="Pyramide ABC à ${etages} étages égaux, de base BC = ${BC} m, et la poutre MN parallèle à BC à l’étage ${pos}">
            <path d="M${A} L${B} L${C} Z" fill="#f4c96b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${A} L${M} L${N} Z" fill="#fbe3a6"/>${niveaux}
            <path d="M${M} L${N}" stroke="#8a4b0f" stroke-width="12" stroke-linecap="round"/>
            ${T(A[0], -12, 'A')}${T(-18, H + 24, 'B')}${T(W + 18, H + 24, 'C')}${pos < etages ? T(M[0] - 22, M[1] - 4, 'M') + T(N[0] + 22, N[1] - 4, 'N') : ''}
            ${T(W / 2, H + 32, `BC = ${BC} m`, '#1d5fbf')}${fini ? T((M[0] + N[0]) / 2, M[1] - 12, `${MN} m`, '#a61e4d') : ''}</svg>`;
          mesure.innerHTML = nieme(pos);
        }
        const regler = p => { if (fini) return; pos = Math.max(1, Math.min(etages, Math.round(p))); curseur.value = pos; dessiner(); };
        const curseur = h('input', { type: 'range', min: 1, max: etages, step: 1, value: pos, 'aria-label': 'Étage de la poutre', oninput: () => regler(+curseur.value) });
        const viser = e => { const m = plan.querySelector('svg').getScreenCTM(); regler((e.clientY - m.f) / m.d / H * etages); };
        plan.addEventListener('pointerdown', e => { plan.setPointerCapture(e.pointerId); viser(e); });
        plan.addEventListener('pointermove', e => { if (plan.hasPointerCapture(e.pointerId)) viser(e); });
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Fixer la poutre');
        function valider() {
          if (fini || api.fini()) return;
          const ok = pos === but;
          if (!ok && !essais++) return api.essai(`La base mesure ${BC} m pour ${etages} étages : la poutre du 1<sup>er</sup> étage mesure ${BC} ÷ ${etages} = ${u} m.`);
          fini = true; pos = but; dessiner();
          const why = `${rap('AM', 'AB')} = ${rap('MN', 'BC')} : ${rap(but, etages)} = ${rap(MN, BC)}. Au 1<sup>er</sup> étage, ${BC} ÷ ${etages} = ${u} m${but > 1 ? `, puis ${but} × ${u} = ${MN} m` : ''}.`;
          ok ? api.bon(why) : api.faux(why);
          reglage.remove(); btn.remove(); api.continuer();
        }
        const reglage = h('label', { class: 'rj-regle' }, mesure, curseur);
        api.stage.replaceChildren(
          h('div', { class: 'rj-question', html: `La base mesure <strong>${BC} m</strong>. Je veux une poutre de <strong>${MN} m</strong> : à quel étage ?` }),
          h('div', { class: 'rj-ligne' }, plan, h('img', { class: 'rj-perso', src: art.img.sphinx, alt: '' })), reglage, btn);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['th-poutre'] = mount;
})(window.MJ);
