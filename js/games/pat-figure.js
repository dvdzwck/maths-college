/* Mini-jeu « La figure imposée » (4e · Translations, partie I : construire une image).
   On fait glisser le calque orange (au doigt, à la souris ou avec les flèches) jusqu'à l'image de la figure bleue par la translation demandée.
   Série de 8 figures sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  /* mode 'fleche' : une flèche M → N à l'écart ; mode 'sommet' : la flèche part d'un sommet A de la figure */
  function tirer(mode, W, H) {
    const X = MJ.Glace;
    for (;;) {
      const F = pick(X.FORMES), v = X.vecteur(Math.min(8, W - 3), Math.min(5, H - 3), .1), b = X.boite(F), P = X.deplace(F, [rand(0, W - b[2]), rand(0, H - b[3])]), I = X.deplace(P, v);
      if (!I.every(p => X.dans(p, W, H))) continue;
      if (mode === 'sommet') { const i = rand(0, P.length - 1); return { mode, F, P, I, v, M: P[i], N: I[i] }; }
      const M = [rand(0, W), rand(0, H)], N = X.plus(M, v), c = [X.boite(P), X.boite(I)], a = X.boite([M, N]);
      if (!X.dans(N, W, H) || c.some(q => a[0] < q[2] + 1 && a[2] > q[0] - 1 && a[1] < q[3] + 1 && a[3] > q[1] - 1)) continue;
      return { mode, F, P, I, v, M, N };
    }
  }

  function mount(root, { scoreId, backHref, art }) {
    const X = MJ.Glace;
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'pat-stage', titre: 'La figure imposée', bouton: '⛸️ Entrer en piste', titreFin: 'Le jury applaudit !', unite: ['figure réussie', 'figures réussies'],
      regles: ['Le calque orange est posé sur la figure bleue. Fais-le <strong>glisser</strong> jusqu’à l’image de la figure par la translation de la flèche.', 'Déplace-le avec le doigt, la souris ou les flèches, puis valide.'],
      tour(api) {
        const petit = innerWidth < 620, W = petit ? 9 : 14, H = petit ? 9 : 7, K = petit ? 38 : 44, E = tirer(n++ % 2 ? 'sommet' : 'fleche', W, H), [m, m2] = E.mode === 'sommet' ? ['A', 'A′'] : ['M', 'N'];
        const G = X.glace(W, H, { K, M: 36, fs: 24 }).poly(E.P, { c: X.BLEU });
        G.brut('<g class="pat-reponse"></g>');
        const xy = p => `${G.X(p[0])},${G.Y(p[1])}`, bt = X.boite(E.P);
        G.brut(`<g class="pat-calque"><rect x="${G.X(bt[0]) - 10}" y="${G.Y(bt[3]) - 10}" width="${(bt[2] - bt[0]) * K + 20}" height="${(bt[3] - bt[1]) * K + 20}" fill="transparent"/><polygon points="${E.P.map(xy).join(' ')}" fill="#ffa94d" fill-opacity=".6" stroke="${X.ORANGE}" stroke-width="4" stroke-linejoin="round"/></g>`);
        G.fleche(E.M, E.N, { c: X.ROUGE }).point(E.M, m, { c: X.ROUGE, a: E.v[1] > 0 ? 270 : 90 }).point(E.N, m2, { c: X.ROUGE, a: E.v[1] < 0 ? 270 : 90 });
        const zone = h('div', { class: 'pat-zone', html: G.svg({ classe: 'pat-jeu', aria: 'Une figure bleue, son calque orange et une flèche' }) }), svg = zone.querySelector('svg'), calque = zone.querySelector('.pat-calque');
        svg.querySelectorAll(':scope > :not(.pat-calque)').forEach(el => el.setAttribute('pointer-events', 'none'));
        let pos = [0, 0], rates = 0, fait = false;
        const aller = q => { pos = [Math.max(-bt[0], Math.min(W - bt[2], q[0])), Math.max(-bt[1], Math.min(H - bt[3], q[1]))]; calque.setAttribute('transform', `translate(${pos[0] * K} ${-pos[1] * K})`); };
        calque.addEventListener('pointerdown', e => {
          if (fait || e.button > 0) return;
          e.preventDefault();
          const p0 = pos.slice(), k = svg.viewBox.baseVal.width / svg.getBoundingClientRect().width / K;
          const move = ev => { if (!fait) aller([p0[0] + Math.round((ev.clientX - e.clientX) * k), p0[1] - Math.round((ev.clientY - e.clientY) * k)]); };
          const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
          addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
        });
        const valider = () => {
          if (fait || api.fini()) return;
          if (!pos[0] && !pos[1]) { api.info.innerHTML = 'Fais d’abord glisser le calque orange.'; return; }
          const ok = X.egal(pos, E.v);
          if (!ok && !rates++) return api.essai(`Ton calque a glissé de ${X.depl(pos)}. Compte les carreaux de ${m} à ${m2}.`);
          fait = true; barre.remove();
          if (!ok) { zone.querySelector('.pat-reponse').innerHTML = `<polygon points="${X.deplace(E.P, pos).map(xy).join(' ')}" fill="none" stroke="#e03131" stroke-width="3" stroke-dasharray="7 6"/>`; aller(E.v); }
          calque.classList.add('pat-place');
          const w = `De ${m} à ${m2} : ${X.depl(E.v)}. Chaque sommet fait ce même déplacement.`;
          ok ? api.bon(w) : api.faux(w);
          api.continuer();
        };
        const barre = X.fleches(d => { if (!fait) aller(X.plus(pos, d)); }, h('button', { class: 'btn', onclick: valider }, 'Valider'));
        api.info.innerHTML = 'Place le calque orange sur l’image, puis valide.';
        api.stage.replaceChildren(h('div', { class: 'pat-question pat-avec' }, h('img', { src: art.img.axel, alt: '' }), h('span', { html: MJ.Ciel.T(`Fais glisser la figure par la translation qui transforme $${m}$ en $${m2}$.`) })), zone, barre);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pat-figure'] = mount;
  MJ.GAMES['pat-figure'].tirer = tirer;   // pour les vérifications
})(window.MJ);
