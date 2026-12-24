/* Mini-jeu « La cible d'atterrissage » (4e · proportionnalité et fonctions, partie I : comparer deux taux).
   Deux équipages n'ont pas fait le même nombre d'essais : on ramène leurs réussites à 100 pour savoir qui est le meilleur.
   Jeu de réflexion : 8 duels sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, frac } = MJ.U;
  const O = '#1f3354';
  const TAUX = [[1, 2], [3, 10], [7, 10], [9, 10], [2, 5], [3, 5], [4, 5], [1, 4], [3, 4], [6, 10], [12, 20], [13, 20], [9, 20], [16, 20], [15, 20], [7, 20], [12, 25], [14, 25], [16, 25], [20, 25], [18, 25], [24, 50], [30, 50], [35, 50], [41, 50], [60, 200], [130, 200], [8, 10], [6, 20], [12, 40], [20, 40], [28, 40], [36, 40]];
  const pct = ([a, n]) => a * 100 / n;
  /* Deux taux différents, sur deux totaux différents ; celui qui a le plus de réussites n'est pas toujours le meilleur */
  function tirer() {
    for (;;) {
      const a = pick(TAUX), b = pick(TAUX), d = Math.abs(pct(a) - pct(b));
      if (a[1] === b[1] || d < 2 || d > 30 || a[0] < 3 || b[0] < 3) continue;
      if ((a[0] > b[0]) === (pct(a) > pct(b)) && Math.random() < .55) continue;
      return shuffle([a, b]);
    }
  }
  /* Une cible qui se remplit ; t : pourcentage affiché, null tant qu'il est inconnu */
  const cible = t => {
    const R = 50, a = (t || 0) / 100 * 2 * Math.PI, x = 60 + R * Math.sin(a), y = 60 - R * Math.cos(a);
    const part = t == null ? '' : t >= 100 ? `<circle cx="60" cy="60" r="${R}" fill="#ffc93c"/>` : `<path d="M60 60V10A${R} ${R} 0 ${t > 50 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z" fill="#ffc93c"/>`;
    return `<svg viewBox="0 0 120 120" class="mtg-rondcible" aria-hidden="true"><circle cx="60" cy="60" r="${R}" fill="#fff"/>${part}<g fill="none" stroke="${O}"><circle cx="60" cy="60" r="${R}" stroke-width="5"/><circle cx="60" cy="60" r="34" stroke="#d0342c" stroke-width="5"/></g><circle cx="60" cy="60" r="20" fill="#fff" stroke="${O}" stroke-width="3"/><text x="60" y="67" text-anchor="middle" class="mtg-grad mtg-gros">${t == null ? '?' : t}</text></svg>`;
  };

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Montg, NOMS = [['Le canard', art.img.canard], ['Le coq', art.img.coq]]; let avant = '';
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mtg-stage', titre: 'La cible d’atterrissage', bouton: '🎯 Voir les résultats', titreFin: 'Le jury a tranché !', unite: ['duel bien jugé', 'duels bien jugés'],
      consigne: 'Calcule les deux pourcentages de réussite.',
      regles: ['Le canard et le coq doivent atterrir dans la cible, mais ils n’ont pas fait le même nombre d’essais.', 'Pour comparer, <strong>ramène tout à 100</strong> : 12 réussites sur 20, c’est 60 sur 100, donc 60 %. Tu as deux essais.'],
      tour(api) {
        let D; do D = tirer(); while (D.join() === avant); avant = D.join();
        const T = D.map(pct); let essais = 0, fait = false;
        const why = `${D.map((d, i) => `${frac(...d)} = ${frac(T[i], 100)} = ${T[i]} %`).join(' et ')} : ${T[0] > T[1] ? 'le canard' : 'le coq'} a le meilleur taux.`;
        const champs = NOMS.map(([n]) => h('input', { class: 'mtg-saisie', size: 4, inputmode: 'decimal', autocomplete: 'off', 'aria-label': `Pourcentage de réussite : ${n.toLowerCase()}` }));
        const ronds = D.map(() => h('div', { html: cible(null) })), medailles = D.map(() => h('span', { class: 'mtg-medaille' }));
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Valider');
        champs.forEach((c, i) => {
          c.addEventListener('input', () => c.classList.remove('ko'));
          c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); i === 0 && !champs[1].value ? champs[1].focus() : valider(); } });
        });
        function valider() {
          if (fait || api.fini()) return;
          if (champs.some(c => !c.value.trim())) { api.info.textContent = 'Écris les deux pourcentages.'; return; }
          const bons = champs.map((c, i) => MJ.GP.pc(T[i]).check(c.value).ok);
          champs.forEach((c, i) => { c.classList.toggle('ok', bons[i]); c.classList.toggle('ko', !bons[i]); });
          const juste = bons.every(Boolean);
          if (!juste && !essais++) { const i = bons.indexOf(false), [, n] = D[i]; return api.essai(n > 100 ? `${n} ÷ ${n / 100} = 100 : divise aussi le nombre de réussites par ${n / 100}.` : Number.isInteger(100 / n) ? `${n} × ${100 / n} = 100 : multiplie aussi le nombre de réussites par ${100 / n}.` : `Divise d’abord les deux nombres par 4 : ${D[i][0] / 4} sur ${n / 4}.`); }
          fait = true; ok.remove();
          champs.forEach((c, i) => { c.readOnly = true; if (!bons[i]) { c.value = T[i]; c.classList.remove('ko'); c.classList.add('corrige'); } ronds[i].innerHTML = cible(T[i]); });
          const g = T[0] > T[1] ? 0 : 1; medailles[g].textContent = '🏅 Meilleur taux'; medailles[g].parentNode.classList.add('mtg-gagne');
          juste ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'mtg-duel' }, NOMS.map(([n, src], i) => h('div', { class: 'mtg-equipage' },
          h('div', { class: 'mtg-tete' }, h('img', { src, alt: '' }), ronds[i]),
          h('p', { html: `<b>${n}</b><br>${D[i][0]} réussites sur ${D[i][1]}` }), h('label', { class: 'mtg-champ' }, champs[i], ' %'), medailles[i]))), ok, M.echo(api));
        champs[0].focus({ preventScroll: true });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mtg-cible'] = mount;
  mount.tirer = tirer;   // pour les vérifications
})(window.MJ);
