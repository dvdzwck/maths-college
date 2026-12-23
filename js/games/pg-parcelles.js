/* Mini-jeu « Les parcelles à planter » (6e · chapitre 15, parties IV et VII) : planter une fraction d'une parcelle de n cases.
   Planter 2/3 d'une parcelle de 12 cases, c'est trouver 2/3 = 8/12, et aussi 2/3 de 12 = 8. Les quatre dernières parcelles ont deux légumes.
   On touche les cases, ou on glisse le doigt dessus. Les cases peuvent être n'importe où. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, frac, reduce } = MJ.U;
  const COLS = { 8: 4, 10: 5, 12: 4, 15: 5, 16: 4, 18: 6, 20: 5, 24: 6 };
  const LEG = { tomate: ['tomates', 'tomate'], carotte: ['carottes', 'carotte'], chou: ['choux', 'chou'], fraise: ['fraises', 'fraise'] };
  const NIV = [
    [[[1, 2], 12], [[1, 4], 12], [[1, 3], 12], [[1, 4], 8], [[1, 5], 10]],
    [[[2, 3], 12], [[3, 4], 8], [[2, 5], 10], [[3, 4], 12], [[2, 3], 15]],
    [[[3, 4], 16], [[5, 6], 12], [[3, 5], 20], [[2, 5], 15], [[5, 6], 18]],
    [[[1, 2], [1, 4], 8], [[1, 2], [1, 3], 12], [[1, 4], [1, 3], 12], [[1, 2], [1, 4], 16]],
    [[[2, 3], [1, 6], 12], [[2, 5], [1, 2], 10], [[1, 2], [1, 6], 18], [[3, 5], [1, 4], 20], [[1, 4], [2, 3], 12], [[3, 8], [1, 2], 16]]
  ];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, avant = null;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pg-stage', serie: 8, titre: 'Les parcelles à planter', bouton: '🌱 Au jardin !', titreFin: 'Tout le potager est planté !', unite: ['parcelle réussie', 'parcelles réussies'],
      regles: ['Paillou te donne une <strong>fraction de la parcelle</strong> à planter. Toutes les cases sont de la même taille.',
        'Touche les cases, ou glisse le doigt dessus. Tu peux planter où tu veux : seul le <strong>nombre de cases</strong> compte. Touche une case plantée pour l’arracher.'],
      tour(api) {
        const L = NIV[[0, 1, 1, 2, 3, 3, 4, 4][num++ % 8]]; let D; do D = pick(L); while (D === avant);
        avant = D;
        const N = D[D.length - 1], fr = D.slice(0, -1), noms = shuffle(Object.keys(LEG)).slice(0, fr.length), but = fr.map(([a, b]) => a * N / b);
        const cases = Array(N).fill(-1);
        let pinceau = 0, essais = 0, fait = false, geste = null;
        const compte = i => cases.filter(c => c === i).length;
        const dessiner = i => { const c = cases[i], b = grille.children[i]; b.innerHTML = c < 0 ? '' : `<img src="${art.img[noms[c]]}" alt="" draggable="false">`; b.classList.toggle('pg-plein', c >= 0); b.setAttribute('aria-label', `Case ${i + 1}, ${c < 0 ? 'vide' : LEG[noms[c]][1]}`); };
        const agir = (i, mode) => { if (cases[i] === mode) return; cases[i] = mode; dessiner(i); };
        const debut = i => (cases[i] === pinceau ? -1 : pinceau);
        const grille = h('div', { class: 'pg-grille', role: 'group', 'aria-label': `Parcelle de ${N} cases`, style: `grid-template-columns:repeat(${COLS[N]},minmax(0,1fr));max-width:${COLS[N] * 78}px` },
          Array.from({ length: N }, (_, i) => h('button', { type: 'button', class: 'pg-case', 'data-i': i, 'aria-label': `Case ${i + 1}, vide`, onclick: e => { if (e.detail === 0 && !fait && !api.fini()) agir(i, debut(i)); } })));
        const caseSous = e => { const c = document.elementFromPoint(e.clientX, e.clientY), b = c && c.closest('.pg-case'); return b && grille.contains(b) ? +b.dataset.i : -1; };
        grille.addEventListener('pointerdown', e => { const i = caseSous(e); if (i < 0 || fait || api.fini() || e.button > 0) return; e.preventDefault(); try { grille.setPointerCapture(e.pointerId); } catch { /* pointeur simulé */ } geste = debut(i); agir(i, geste); });
        grille.addEventListener('pointermove', e => { if (geste === null || fait) return; const i = caseSous(e); if (i >= 0) agir(i, geste); });
        ['pointerup', 'pointercancel'].forEach(t => grille.addEventListener(t, () => { geste = null; }));

        const brosses = fr.length < 2 ? null : h('div', { class: 'pg-brosses', role: 'group', 'aria-label': 'Légume à planter' }, noms.map((n, i) => {
          const b = h('button', { type: 'button', class: 'pg-brosse', 'aria-pressed': String(!i), onclick: () => { pinceau = i; [...brosses.children].forEach((x, j) => x.setAttribute('aria-pressed', String(j === i))); } }, h('img', { src: art.img[n], alt: '' }), LEG[n][0]);
          return b;
        }));
        const valider = h('button', { class: 'btn', onclick: verifier }, 'C’est planté !');
        const calcul = i => { const [a, b] = fr[i], m = N / b; return `${frac(a, b)} de ${N} cases : ${N} ÷ ${b} = ${m}${a > 1 ? `, puis ${a} × ${m} = ${but[i]}` : ''}${b === N ? '' : `. Donc ${frac(a, b)} = ${frac(but[i], N)}`}.`; };
        function verifier() {
          if (fait || api.fini()) return;
          const faux = fr.map((_, i) => i).filter(i => compte(i) !== but[i]);
          const reste = N - but.reduce((x, y) => x + y, 0), bilan = fr.map((_, i) => calcul(i)).join(' ') + (fr.length > 1 && reste ? ` Il reste ${frac(...reduce(reste, N))} de la parcelle.` : '');
          const fin = () => { fait = true; valider.remove(); grille.classList.add('pg-fige'); api.continuer(); };
          if (!faux.length) { api.bon(bilan); return fin(); }
          const i = faux[0], [, b] = fr[i], c = compte(i);
          const msg = `Tu as planté ${c} case${c > 1 ? 's' : ''} de ${LEG[noms[i]][0]} sur ${N}.`;
          if (!essais++) return api.essai(`${msg} Partage d’abord les ${N} cases en ${b} parts égales.`);
          api.faux(`${msg} ${bilan}`);
          let k = 0; const modele = but.flatMap((n, j) => Array(n).fill(j));
          for (; k < N; k++) agir(k, k < modele.length ? modele[k] : -1);
          fin();
        }
        api.stage._sol = () => { const m = but.flatMap((n, j) => Array(n).fill(j)); cases.forEach((_, i) => agir(i, i < m.length ? m[i] : -1)); valider.click(); };   // pour les vérifications automatiques
        api.stage.replaceChildren(
          h('div', { class: 'pg-ordre', html: `Plante ${fr.map(([a, b], i) => `<strong>${frac(a, b)}</strong> de la parcelle en ${LEG[noms[i]][0]}`).join(' et ')}` }),
          ...(brosses ? [brosses] : []), grille, valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pg-parcelles'] = mount;
})(window.MJ);
