/* Mini-jeu « La pyramide engloutie » (4e · relatifs, parties II et III).
   D'après la pyramide des produits de la leçon : chaque brique est le produit des deux briques juste en dessous.
   Pyramides 1 et 2 : on monte (produits) ; 3 et 4 : une brique du bas manque (quotient) ; 5 et 6 : quatre briques à la base.
   Jeu de réflexion : 6 pyramides, deux essais. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;
  const K = 1000;

  const monter = base => { const R = [base]; while (R[0].length > 1) R.unshift(R[0].slice(1).map((x, i) => R[0][i] * x)); return R; };   // R[0] : le sommet
  function partie(n) {
    const nz = z => rand(1, z) * pick([-1, 1]);
    for (;;) {
      const base = n > 4 ? [nz(3), nz(2), nz(2), nz(3)] : [nz(n > 2 ? 5 : 4), n > 2 ? pick([-3, -2, 2, 3]) : nz(3), nz(n > 2 ? 5 : 4)];
      const neg = base.filter(x => x < 0).length, R = monter(base);
      if (neg < 1 || neg === base.length || base.filter(x => Math.abs(x) === 1).length > (n > 4 ? 2 : 1) || Math.abs(R[0][0]) > 60) continue;
      const vides = [];                                                                   // [rang, place]
      if (n <= 2) vides.push([1, 0], [1, 1], [0, 0]);
      else if (n <= 4) { const g = pick([0, 1]); vides.push([2, g * 2], [1, 1 - g], [0, 0]); }   // une brique du bas à retrouver par une division
      else vides.push([2, 0], [2, 1], [2, 2], [1, 0], [1, 1], [0, 0]);
      return { R, vides };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    const S = MJ.Som, A = MJ.Abys;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'aby-stage', titre: 'La pyramide engloutie', bouton: '🔺 Explorer', unite: ['pyramide reconstruite', 'pyramides reconstruites'], titreFin: 'La cité engloutie est restaurée !',
      consigne: 'Chaque brique est le produit des deux briques juste en dessous.',
      regles: ['Au fond de l’océan, une pyramide a perdu des briques. Chaque brique porte le <strong>produit</strong> des deux briques situées juste en dessous.', 'Complète les briques jaunes. Si une brique du bas manque, cherche le <strong>facteur manquant</strong> avec une division. Tu as deux essais.'],
      tour(api) {
        n = n % 6 + 1;
        const M = partie(n), cases = [];
        let essais = 0, fini = false;
        const go = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Valider');
        const pyr = h('div', { class: 'aby-pyr' + (M.R.length === 3 ? ' aby-trois' : '') }, M.R.map((L, i) => h('div', { class: 'aby-rang' }, L.map((x, j) => {
          if (!M.vides.some(([a, b]) => a === i && b === j)) return h('div', { class: 'aby-brique' }, S.ecr(x * K));
          const { c, el } = S.champ(`Brique ${j + 1} de l’étage ${M.R.length - i}`, valider, 4);
          c.addEventListener('input', () => c.classList.remove('ok', 'ko'));
          cases.push({ i, j, x, c }); return h('div', { class: 'aby-brique aby-vide' }, el);
        }))));
        const bas = z => (z.i === M.R.length - 1 ? null : [M.R[z.i + 1][z.j] * K, M.R[z.i + 1][z.j + 1] * K]);
        const expl = z => { const b = bas(z); if (b) return A.pourquoiMul(...b); const g = z.j === 0, voisin = M.R[z.i][g ? 1 : z.j - 1] * K, dessus = M.R[z.i - 1][g ? 0 : z.j - 1] * K; return `Facteur manquant : ${A.div(dessus, voisin)} = ${S.ecr(z.x * K)}.`; };
        function valider() {
          if (fini || api.fini()) return;
          if (cases.some(z => !z.c.value.trim())) { api.info.textContent = 'Complète toutes les briques jaunes avant de valider.'; return; }
          const faux = cases.filter(z => { const ok = S.valeur(z.c.value) === z.x * K; z.c.classList.toggle('ok', ok); z.c.classList.toggle('ko', !ok); return !ok; });
          const z = faux[faux.length - 1];                                                // la plus basse : les autres erreurs en viennent souvent
          if (z && !essais++) return api.essai(S.valeur(z.c.value) === -z.x * K ? 'Attention au signe d’une brique rouge.' : bas(z) ? 'Commence par le bas : multiplie les deux briques du dessous.' : 'Pour la brique du bas, divise la brique du dessus par sa voisine.');
          fini = true; go.remove();
          cases.forEach(q => { if (faux.includes(q)) { q.c.value = S.ecr(q.x * K); q.c.classList.remove('ko'); q.c.classList.add('corrige'); } q.c.readOnly = true; });
          if (z) api.faux(expl(z)); else api.bon(expl(cases[0]));
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('img', { class: 'aby-ruine aby-flotte', src: art.img.meduse, alt: '' }), pyr, go);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['aby-pyramide'] = mount;
  mount.partie = partie;
})(window.MJ);
