/* Mini-jeu « Le carré magique » (5e · relatifs, parties I et II), d'après la fiche d'exercices de David.
   Chaque ligne, chaque colonne et chaque diagonale a la même somme, affichée sur la borne. L'élève retrouve les nombres
   effacés avec des additions et des soustractions ; il y a toujours une ligne où un seul nombre manque.
   Jeu de réflexion : 6 grilles, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const K = 1000, LIGNES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

  /* Une ligne dont un seul nombre manque, ou null */
  const ouverte = trous => { for (const l of LIGNES) { const m = l.filter(i => trous.includes(i)); if (m.length === 1) return { l, i: m[0] }; } return null; };
  function faisable(trous) { let T = trous.slice(), o; while (T.length && (o = ouverte(T))) T = T.filter(i => i !== o.i); return !T.length; }

  function partie(n) {
    const c = rand(-3, 2); let a, b; do { a = rand(1, 4); b = rand(1, 4); } while (a === b || a === 2 * b || b === 2 * a);
    let g = [c - b, c + a + b, c - a, c - a + b, c, c + a - b, c + a, c - a - b, c + b];
    for (let k = rand(0, 3); k--;) g = [6, 3, 0, 7, 4, 1, 8, 5, 2].map(i => g[i]);
    const nbT = n <= 2 ? 2 : n <= 4 ? 3 : 4; let trous; do { trous = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, nbT); } while (!faisable(trous));
    return { g, S: 3 * c, trous: trous.sort((x, y) => x - y) };
  }

  function mount(root, { scoreId, backHref }) {
    let n = 0;
    const S = MJ.Som;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'jt-stage', titre: 'Le carré magique', bouton: '✨ Allumer la grille', unite: ['grille complétée', 'grilles complétées'], titreFin: 'Toutes les grilles brillent !',
      consigne: 'Complète la grille : chaque ligne, colonne et diagonale a la même somme.',
      regles: ['Dans un carré magique, chaque <strong>ligne</strong>, chaque <strong>colonne</strong> et chaque <strong>diagonale</strong> a la même somme.', 'Commence par une ligne où <strong>un seul</strong> nombre manque. La touche ± change le signe. Tu as deux essais.'],
      tour(api) {
        n = n % 6 + 1;
        const M = partie(n); let essais = 0, fini = false;
        const champs = {};
        const cases = M.g.map((x, i) => {
          if (!M.trous.includes(i)) return h('div', { class: 'jt-px' }, S.ecr(x * K));
          champs[i] = S.champ(`ligne ${Math.floor(i / 3) + 1}, colonne ${i % 3 + 1}`, valider, 3);
          champs[i].c.addEventListener('input', () => champs[i].c.classList.remove('ok', 'ko'));
          return h('div', { class: 'jt-px jt-vide' }, champs[i].el);
        });
        const go = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Valider');
        const explique = (o, reste) => { const [x, y] = o.l.filter(i => i !== o.i).map(i => M.g[i] * K), r = M.S * K; return `${reste ? 'Regarde cette ligne : ' : ''}${S.par(x)} + ${S.par(y)} = ${S.plus(x + y)}, et ${S.sou(r, x + y)} = ${reste ? '…' : S.plus(r - x - y)}`; };
        function valider() {
          if (fini || api.fini()) return;
          if (M.trous.some(i => !champs[i].c.value.trim())) { api.info.textContent = 'Complète toutes les cases avant de valider.'; return; }
          const faux = M.trous.filter(i => { const ok = S.valeur(champs[i].c.value) === M.g[i] * K; champs[i].c.classList.toggle('ok', ok); champs[i].c.classList.toggle('ko', !ok); return !ok; });
          if (faux.length && !essais++) { const o = ouverte(faux); cases.forEach((x, i) => x.classList.toggle('jt-aide', !!o && o.l.includes(i))); return api.essai(o ? `${explique(o, true)}.` : 'Corrige les cases en rouge.'); }
          fini = true; go.remove(); cases.forEach(x => x.classList.remove('jt-aide'));
          M.trous.forEach(i => { const c = champs[i].c; c.readOnly = true; if (faux.includes(i)) { c.value = S.ecr(M.g[i] * K); c.classList.remove('ko'); c.classList.add('corrige'); } });
          const o = ouverte(M.trous), msg = `${explique(o)}. Somme magique : ${S.ecr(M.S * K)}.`;
          if (faux.length) api.faux(msg); else { cases.forEach((x, i) => { x.style.animationDelay = `${i * 60}ms`; x.classList.add('jt-brille'); }); api.bon(msg); }
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'jt-calcul', html: `Somme magique : <strong>${S.ecr(M.S * K)}</strong>` }), h('div', { class: 'jt-grille' }, cases), go);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jt-carre'] = mount;
  mount.partie = partie; mount.faisable = faisable;
})(window.MJ);
