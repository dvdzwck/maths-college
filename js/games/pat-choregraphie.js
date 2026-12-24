/* Mini-jeu « La chorégraphie » (4e · Translations, partie I, d'après l'exercice « Le jeu de plateforme » du cours).
   Axel enchaîne deux ou trois glissades : on trouve l'unique translation qui les remplace, ou celle qui le ramène au départ.
   On règle une flèche avec quatre touches. Série de 8 chorégraphies sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, shuffle } = MJ.U;
  const PLAN = [['unique', 2], ['unique', 2], ['unique', 2], ['unique', 3], ['unique', 3], ['retour', 2], ['retour', 2], ['retour', 3]];

  function tirer([mode, nb], W, H) {
    const X = MJ.Glace;
    for (;;) {
      const D = [rand(0, W), rand(0, H)], S = Array.from({ length: nb }, () => { const v = [rand(-7, 7), rand(-5, 5)]; if (Math.random() < .3) v[rand(0, 1)] = 0; return v; });
      const P = S.reduce((L, v) => [...L, X.plus(L[L.length - 1], v)], [D]), v = X.moins(P[nb], D);
      if (S.some(s => !s[0] && !s[1]) || !P.every(p => X.dans(p, W, H)) || Math.abs(v[0]) + Math.abs(v[1]) < 2) continue;
      if (!S.some((s, i) => i && (s[0] * S[i - 1][0] < 0 || s[1] * S[i - 1][1] < 0))) continue;   // au moins un changement de sens
      return { mode, S, P, v, bon: mode === 'retour' ? [0 - v[0], 0 - v[1]] : v, depart: mode === 'retour' ? P[nb] : D };
    }
  }

  function mount(root, { scoreId, backHref, art }) {
    const X = MJ.Glace;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'pat-stage', titre: 'La chorégraphie', bouton: '🎵 Lancer la musique', titreFin: 'Fin du programme !', unite: ['chorégraphie réussie', 'chorégraphies réussies'],
      regles: ['Axel enchaîne plusieurs glissades. Trouve <strong>la seule translation</strong> qui les remplace toutes.', 'Parfois, il faut au contraire le <strong>ramener au départ</strong>. Règle la flèche avec les touches, puis valide.'],
      tour(api) {
        if (!sac.length) sac = shuffle(PLAN);
        const petit = innerWidth < 620, W = petit ? 9 : 13, H = petit ? 8 : 7, K = petit ? 38 : 44, E = tirer(sac.pop(), W, H), retour = E.mode === 'retour', zone = h('div', { class: 'pat-zone' }), affiche = h('strong', { class: 'pat-vec', 'aria-live': 'polite' }, '0');
        let v = [0, 0], rates = 0, fait = false;
        const dessin = trajet => {
          const G = X.glace(W, H, { K, M: 28, fs: 24 }), t = X.plus(E.depart, v);
          if (trajet) E.S.forEach((s, i) => { G.fleche(E.P[i], E.P[i + 1], { c: X.BLEU }); });
          if (v[0] || v[1]) G.fleche(E.depart, t, { c: trajet && !X.egal(v, E.bon) ? '#868e96' : X.ROUGE });
          if (trajet && !X.egal(v, E.bon)) G.fleche(E.depart, X.plus(E.depart, E.bon), { c: X.ROUGE });
          G.brut(`<g class="pat-mobile"><image href="${art.img.axel}" x="${G.X(E.depart[0]) - 21}" y="${G.Y(E.depart[1]) - 22}" width="42" height="44"/></g>`, trajet ? 'haut' : 'bas');
          zone.innerHTML = G.svg({ classe: 'pat-jeu', aria: 'Axel sur la patinoire quadrillée' });
          return G;
        };
        const regler = d => { if (fait) return; const w = X.plus(v, d); if (!X.dans(X.plus(E.depart, w), W, H)) { api.info.innerHTML = 'La flèche sortirait de la glace.'; return; } v = w; affiche.textContent = X.court(v); dessin(); };
        const valider = () => {
          if (fait || api.fini()) return;
          if (!v[0] && !v[1]) { api.info.innerHTML = 'Règle d’abord la flèche avec les touches.'; return; }
          const ok = X.egal(v, E.bon);
          if (!ok && !rates++) return api.essai(retour ? 'Trouve d’abord la translation unique, puis prends le sens contraire.' : 'Compte à part : les carreaux vers la droite ou la gauche, puis ceux vers le haut ou le bas.');
          fait = true; barre.remove();
          dessin(true);
          X.glisser(zone.querySelector('.pat-mobile'), E.bon[0] * K, -E.bon[1] * K);
          const w = `En une fois : ${X.depl(E.v)}.${retour ? ` Retour : ${X.depl(E.bon)}.` : ''}`;
          ok ? api.bon(w) : api.faux(w);
          api.continuer();
        };
        const barre = X.fleches(regler, affiche, h('button', { class: 'btn', onclick: valider }, 'Valider'));
        api.info.innerHTML = retour ? 'Axel a fini ses glissades. Une seule translation pour revenir au départ ?' : 'Une seule translation pour tout remplacer ?';
        dessin();
        api.stage.replaceChildren(
          h('div', { class: 'pat-question pat-avec' }, h('img', { src: art.img.patins, alt: '' }), h('div', {}, h('div', {}, retour ? 'Axel vient de faire :' : 'Axel va faire :'), h('div', { class: 'pat-pas' }, E.S.flatMap((s, i) => [i ? h('small', {}, 'puis') : null, h('span', { 'aria-label': X.depl(s) }, X.court(s))])), retour ? h('div', {}, 'Ramène-le au départ !') : null)),
          zone, barre);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pat-choregraphie'] = mount;
  Object.assign(MJ.GAMES['pat-choregraphie'], { tirer, PLAN });   // pour les vérifications
})(window.MJ);
