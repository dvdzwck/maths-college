/* Mini-jeu « La journée au campement » (5e · statistiques, partie II : graphique cartésien).
   La courbe des températures de la journée est affichée : l'élève touche vite le point qui répond à la question.
   Jeu de réflexes : 60 s, 3 vies. Une nouvelle courbe toutes les trois questions. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { courbe, geoC, journee } = MJ.Safari;

  /* Questions sur une journée J : { q, i (indice du point), why } */
  function questions(J) {
    const { xs, ys } = J, n = xs.length, M = ys.indexOf(Math.max(...ys)), m = ys.indexOf(Math.min(...ys)), dit = i => `À ${xs[i]} h, il fait ${ys[i]} °C.`;
    const Q = [
      { q: 'La température la plus haute', i: M, why: `Le point le plus haut : ${ys[M]} °C à ${xs[M]} h.` },
      { q: 'La température la plus basse', i: m, why: `Le point le plus bas : ${ys[m]} °C à ${xs[m]} h.` }
    ];
    shuffle(xs.map((_, i) => i)).slice(0, 3).forEach(i => Q.push({ q: `La température à ${xs[i]} h`, i, why: dit(i) }));
    shuffle(xs.map((_, i) => i)).slice(0, 3).forEach(i => Q.push({ q: `L’heure où il fait ${ys[i]} °C`, i, why: dit(i) }));
    if (M < n - 1) Q.push({ q: 'Juste après, la température diminue pour la première fois', i: M, why: `La courbe monte jusqu’à ${xs[M]} h, puis elle descend.` });
    const s = pick([20, 24]), p = ys.findIndex(y => y > s);
    if (p > 0) Q.push({ q: `Le premier relevé au-dessus de ${s} °C`, i: p, why: dit(p) });
    return Q;
  }

  function mount(root, { art, scoreId, backHref }) {
    let J = null, reste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'sf-stage', titre: 'La journée au campement', bouton: '⛺ Bonne journée !', titreTemps: 'La nuit tombe sur la savane !', unite: ['point touché', 'points touchés'], seuils: [8, 14],
      consigne: 'Touche le bon point de la courbe.',
      regles: ['Au campement, Suri relève la <strong>température</strong> toutes les deux heures. Une question s’affiche : touche vite le bon <strong>point</strong> du graphique.', 'Les heures se lisent sur l’axe horizontal, les températures sur l’axe vertical.'],
      tour(api) {
        if (!reste.length) { J = journee(); reste = shuffle(questions(J)).slice(0, 3); }
        const Q = reste.pop(), g = geoC(J); let fait = false;
        const zone = h('div', { class: 'sf-toile sf-releves', html: courbe(J) });
        const pts = J.ys.map((y, i) => {
          const b = h('button', { class: 'sf-point', type: 'button', 'aria-label': `Point ${i + 1}`, style: `left:${g.X(i) / g.W * 100}%;top:${(g.Y(y) - 8) / 272 * 100}%` });
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true; pts[Q.i].classList.add('sf-ok');
            const ok = i === Q.i;
            if (ok) api.bon(Q.why); else { b.classList.add('sf-ko'); api.faux(Q.why); }
            api.suivant(ok ? 700 : 2400);
          });
          return b;
        });
        zone.append(...pts);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sf-entete' }, h('img', { class: 'sf-tente', src: art.img.tente, alt: '' }), h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Touche le point qui montre'), h('strong', {}, Q.q))), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sf-journee'] = mount;
  MJ.GAMES['sf-journee'].questions = questions;   // pour les vérifications
})(window.MJ);
