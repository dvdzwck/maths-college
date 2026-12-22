/* Mini-jeu « La grue des produits en croix » (3e · réciproque de Thalès, méthode « comparer deux quotients »).
   Jeu de réflexion : 8 questions sans chrono. Chaque charge de la grue pèse un produit en croix.
   L'élève calcule les deux produits ; la flèche de la grue s'équilibre s'ils sont égaux, sinon elle penche.
   Il conclut ensuite : parallèles ou pas ? Deux essais pour les calculs. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const O = '#2b2b33';

  function mount(root, { art, scoreId, backHref }) {
    const { noms, seg, fmt, nb } = MJ.Th;
    const { mesures, croix, figLeg, preuve, d1, d2 } = MJ.Rec;

    const grue = () => {
      const charge = (x, c, id) => `<g class="ct-ch${id}"><path d="M${x} 62 V100 M${x} 100 L${x - 30} 118 M${x} 100 L${x + 30} 118" stroke="${O}" stroke-width="3"/><rect x="${x - 40}" y="118" width="80" height="46" rx="4" fill="${c}" stroke="${O}" stroke-width="4"/><text x="${x}" y="150" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#fff">?</text></g>`;
      return `<svg viewBox="0 0 360 250" role="img" aria-label="Une grue porte deux charges, une par produit en croix">
        <rect x="0" y="226" width="360" height="24" fill="#d9a566"/><path d="M0 226 H360" stroke="${O}" stroke-width="3"/>
        <path d="M168 226 V60 M192 226 V60" stroke="${O}" stroke-width="9"/><path d="M168 226 V60 M192 226 V60" stroke="#ffc93c" stroke-width="5"/>
        <path d="M168 222 L192 198 L168 174 L192 150 L168 126 L192 102 L168 78" fill="none" stroke="${O}" stroke-width="3"/>
        <image href="${art.img.parpaing}" x="140" y="196" width="36" height="31"/><image href="${art.img.parpaing}" x="184" y="196" width="36" height="31"/>
        <g class="ct-fleau" style="transform-origin:180px 54px"><path d="M40 54 H320" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M40 54 H320" stroke="#ffc93c" stroke-width="10" stroke-linecap="round"/>${charge(62, '#d9480f', 1)}${charge(298, '#1c6dd0', 2)}</g>
        <circle cx="180" cy="54" r="12" fill="#8a929c" stroke="${O}" stroke-width="4"/></svg>`;
    };

    return MJ.Cht.jeu(root, {
      serie: 8,
      scoreId, backHref, titre: 'La grue des produits en croix', bouton: '🏗️ Lever les charges',
      consigne: 'Calcule les deux produits en croix, puis pèse les charges.', unite: ['pesée juste', 'pesées justes'],
      regles: ['Pour comparer deux quotients <strong>sans arrondir</strong>, on compare leurs produits en croix : chaque charge de la grue pèse un produit.',
        'Calcule les deux charges (deux essais), regarde si la flèche s’équilibre, puis conclus : parallèles ou pas ?'],
      tour(api) {
        const n = noms(), m = mesures({ demi: true }), P = croix(m);
        const plan = MJ.Cht.zoneFig(figLeg(n, m)), engin = h('div', { class: 'ct-grue', html: grue() });
        const champ = lib => h('input', { class: 'q-trou', size: 5, inputmode: 'decimal', autocomplete: 'off', 'aria-label': lib });
        const lib = [`${seg(n, 'SM')} × ${seg(n, 'SC')}`, `${seg(n, 'SN')} × ${seg(n, 'SB')}`], I = lib.map(champ);
        let essai = 1, justeCalcul = true, clos = false;
        const bas = h('div', { style: 'display:grid;gap:12px;justify-items:center' });
        const btn = h('button', { class: 'btn', type: 'button', onclick: peser }, 'Peser');
        I.forEach((c, i) => c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); i === 0 && !I[1].value ? I[1].focus() : peser(); } }));

        const self = this;
        function peser() {
          if (clos || api.fini()) return;
          if (I.some(c => !c.value.trim())) { api.info.textContent = 'Calcule les deux produits avant de peser.'; return; }
          const ok = I.map((c, i) => nb(P[i]).check(c.value).ok);
          I.forEach((c, i) => { c.classList.toggle('ok', ok[i]); c.classList.toggle('ko', !ok[i]); });
          if (ok.includes(false)) {
            sound('bad');
            if (essai === 1) { essai = 2; api.info.innerHTML = `Vérifie : ${lib.map((l, i) => ok[i] ? '' : `${l} = ${i ? `${fmt(m.SN)} × ${fmt(m.SB)}` : `${fmt(m.SM)} × ${fmt(m.SC)}`}`).filter(Boolean).join(' et ')}.`; return; }
            justeCalcul = false; I.forEach((c, i) => { if (!ok[i]) { c.value = fmt(P[i]); c.classList.remove('ko'); c.classList.add('corrige'); } });
          }
          clos = true; I.forEach(c => { c.readOnly = true; }); btn.remove();
          const a = P[0] === P[1] ? 0 : P[0] > P[1] ? -8 : 8;
          engin.querySelector('.ct-fleau').style.transform = `rotate(${a}deg)`;
          [1, 2].forEach(i => {
            const g = engin.querySelector('.ct-ch' + i); g.querySelector('text').textContent = fmt(P[i - 1]);
            g.style.transformOrigin = (i === 1 ? 62 : 298) + 'px 58px'; g.style.transform = `rotate(${-a}deg)`;
          });
          api.info.innerHTML = justeCalcul ? 'Bien calculé ! Regarde la flèche de la grue, puis conclus.' : 'Les produits sont corrigés en jaune. Conclus quand même !';
          bas.append(MJ.Cht.choix([{ html: `${d1(n)} // ${d2(n)}`, bon: m.para }, { html: 'Pas parallèles', bon: !m.para }], bon => {
            if (api.fini()) return;
            if (bon && justeCalcul) { api.bon(preuve(n, m)); api.plus(2000, () => self.tour(api)); }
            else { api.faux(preuve(n, m)); api.plus(3800, () => self.tour(api)); }
          }));
        }

        bas.append(h('div', { class: 'ct-saisie' }, h('label', {}, lib[0] + ' = ', I[0]), h('label', {}, lib[1] + ' = ', I[1])), btn);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'eg-cartel' }, h('strong', { html: `${MJ.Th.rap(seg(n, 'SM'), seg(n, 'SB'))} et ${MJ.Th.rap(seg(n, 'SN'), seg(n, 'SC'))} : égaux ?` })),
          h('div', { class: 'ct-ligne' }, plan, engin), bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.rcgrue = mount;
})(window.MJ);
