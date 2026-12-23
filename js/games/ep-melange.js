/* Mini-jeu « Le mélange secret » (6e · pourcentages, partie III : appliquer un pourcentage).
   Une recette donne la part de chaque épice en pourcentage et la masse totale. L'élève calcule la masse de chaque épice ;
   le bocal se remplit couche par couche, et le total sert de vérification. Série de 6 mélanges, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const EPICES = { cumin: ['Cumin', '#d9a441'], paprika: ['Paprika', '#cf3a1c'], curry: ['Curry', '#f5a81c'], cannelle: ['Cannelle', '#8a4a1c'], poivre: ['Poivre', '#4a3b33'], cardamome: ['Cardamome', '#a9c26b'] };
  /* [parts en %, masses totales qui se calculent de tête] */
  const RECETTES = [
    [[50, 50], [36, 70, 90, 120]], [[75, 25], [40, 80, 20, 60]], [[90, 10], [50, 60, 200]],
    [[50, 25, 25], [40, 80, 20, 200]], [[50, 40, 10], [20, 50, 60, 200]], [[60, 30, 10], [50, 20, 200]], [[50, 30, 20], [50, 40, 200]], [[70, 20, 10], [50, 20, 200]]
  ];

  function mount(root, { art, scoreId, backHref }) {
    const { nb, num, valeur } = MJ.Prop, { part, calcul } = MJ.Epi, { saisie, fige, panneau } = MJ.EpiJeu;
    let sac = [];
    /* Le bocal : L = [[clé, masse], …], M = masse totale (haut du bocal = M) */
    function bocal(L, M) {
      const H = 190, y0 = 232; let y = y0, s = '';
      L.forEach(([c, m]) => {
        const hh = Math.max(0, Math.min(y - (y0 - H * 1.08), m / M * H));
        if (hh > 0) { y -= hh; s += `<rect x="24" y="${y}" width="152" height="${hh + 1}" fill="${EPICES[c][1]}"/><path d="M24 ${y}H176" stroke="#3a1730" stroke-width="2.5"/>${hh > 20 ? `<text x="100" y="${y + hh / 2 + 7}" text-anchor="middle" class="ep-svgt ep-clair" font-size="20">${nb(m)} g</text>` : ''}`; }
      });
      return `<svg class="ep-bocal" viewBox="0 0 200 250" role="img" aria-label="Bocal : ${L.map(([c, m]) => `${nb(m)} g de ${EPICES[c][0].toLowerCase()}`).join(', ')}">
        <clipPath id="ep-verre"><path d="M44 26H156V40Q176 46 176 66V214Q176 236 154 236H46Q24 236 24 214V66Q24 46 44 40Z"/></clipPath>
        <path d="M44 26H156V40Q176 46 176 66V214Q176 236 154 236H46Q24 236 24 214V66Q24 46 44 40Z" fill="#fffaf0"/><g clip-path="url(#ep-verre)">${s}</g>
        <path d="M24 ${y0 - H}H176" stroke="#b8432f" stroke-width="3" stroke-dasharray="8 6"/>
        <path d="M44 26H156V40Q176 46 176 66V214Q176 236 154 236H46Q24 236 24 214V66Q24 46 44 40Z" fill="none" stroke="#3a1730" stroke-width="5"/><rect x="38" y="8" width="124" height="20" rx="6" fill="#f2b45c" stroke="#3a1730" stroke-width="4"/></svg>`;
    }

    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'ep-stage', titre: 'Le mélange secret', bouton: '🥣 Préparer le mélange', unite: ['mélange réussi', 'mélanges réussis'], titreFin: 'Tes mélanges sentent bon !',
      regles: ['Chaque recette donne la part de chaque épice <strong>en pourcentage</strong>. Calcule sa masse en grammes et tape-la : le bocal se remplit.',
        'Pense aux pourcentages que tu connais : 50 %, la moitié ; 25 %, le quart ; 10 %, le dixième. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle([...shuffle(RECETTES.slice(0, 3)).slice(0, 2), ...shuffle(RECETTES.slice(3)).slice(0, 4)]).sort((a, b) => b[0].length - a[0].length);
        const [parts, masses] = sac.pop(), M = pick(masses), cles = shuffle(Object.keys(EPICES)).slice(0, parts.length);
        const bons = parts.map(p => part(p, M));
        let essais = 0, fini = false;
        api.info.textContent = 'Calcule la masse de chaque épice.';
        const pot = h('div', { class: 'ep-pot' }), total = h('p', { class: 'ep-total', 'aria-live': 'polite' });
        const S = parts.map((p, i) => saisie({ apres: 'g', label: `Masse de ${EPICES[cles[i]][0].toLowerCase()} en grammes`, change: () => maj(), valider: () => { const v = S.find(x => !x.input.value.trim()); v ? v.input.focus() : valider(); } }));
        const T = bons.map((m, i) => num(m, { [parts[i]]: `${parts[i]} %, c’est ${parts[i]} g seulement si le mélange pèse 100 g.`, [M - m]: 'C’est ce qui reste quand on enlève cette épice.' }));
        function maj() {
          const L = S.map((s, i) => [cles[i], Math.max(0, valeur(s.input.value) || 0)]), t = L.reduce((a, x) => a + x[1], 0);
          pot.innerHTML = bocal(L, M);
          total.textContent = `Total : ${nb(t)} g sur ${M} g`; total.classList.toggle('ep-plein', Math.abs(t - M) < 1e-6);
        }
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Goûter le mélange');
        function valider() {
          if (fini || api.fini()) return;
          if (S.some(s => !s.input.value.trim())) { api.info.textContent = 'Il manque une épice : remplis toutes les cases.'; return; }
          const R = T.map((t, i) => t.check(S[i].input.value)), ok = R.every(r => r.ok);
          if (!ok && !essais++) {
            R.forEach((r, i) => S[i].input.classList.toggle('ko', !r.ok));
            const i = R.findIndex(r => !r.ok);
            return api.essai(R[i].msg || (parts[i] === 50 ? '50 %, c’est la moitié.' : parts[i] === 25 ? '25 %, c’est le quart : divise par 4.' : parts[i] === 75 ? '75 %, c’est 3 fois le quart.' : `10 % de ${M} g, c’est ${nb(M / 10)} g. Et ${parts[i]} % ?`));
          }
          fini = true;
          S.forEach((s, i) => fige(s.input, nb(bons[i]), R[i].ok));
          maj(); go.remove();
          const why = parts.map((p, i) => calcul(p, M, 'g')).filter((t, i, L) => L.indexOf(t) === i).join('<br>');
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau(art.img.chameau, 'La recette du jour', `Un mélange de ${M} g`),
          h('div', { class: 'ep-duo' }, h('div', { class: 'ep-pot-zone' }, pot, total),
            h('div', { class: 'ep-recette' }, parts.map((p, i) => h('div', { class: 'ep-epice' }, h('img', { src: art.img[cles[i]], alt: '' }), h('span', { class: 'ep-part' }, h('b', {}, `${p} %`), h('small', {}, EPICES[cles[i]][0])), S[i].el)))), go);
        maj();
        S[0].input.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ep-melange'] = mount;
  MJ.GAMES['ep-melange'].RECETTES = RECETTES;   // pour les vérifications
})(window.MJ);
