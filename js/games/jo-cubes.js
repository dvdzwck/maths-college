/* Mini-jeu « Les cubes glisseurs » (6e · chapitre 10, partie II) : le glisse-nombre, avec des cubes en bois.
   Les chiffres sont des cubes posés sur une étagère à sept rangs. Pour multiplier ou diviser par 10, 100, 1 000 (ou par 0,1 ; 0,01),
   on fait glisser tous les cubes du bon nombre de rangs ; les zéros utiles apparaissent en clair. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [['× 10'], ['× 100'], ['÷ 10'], ['÷ 100'], ['× 1 000', '÷ 1 000'], ['× 0,1'], ['× 0,01'], ['× 0,1', '× 0,01', '× 0,001']];
  const RANGS = [['milliers', 1e6], ['centaines', 1e5], ['dizaines', 1e4], ['unités', 1000], ['dixièmes', 100], ['centièmes', 10], ['millièmes', 1]];
  const COUL = ['#ffb3b0', '#ffd97a', '#a5e0c2', '#a9ccf5'];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jo-stage', serie: 8, titre: 'Les cubes glisseurs', bouton: '🧱 Pousser les cubes', titreFin: 'Tous les cubes sont en place !', unite: ['glissade réussie', 'glissades réussies'],
      regles: ['Chaque chiffre est un <strong>cube</strong> posé sur son rang. Fais glisser les cubes pour faire le calcul demandé.',
        'Multiplier par 10 : chaque chiffre devient 10 fois plus grand, il avance d’<strong>un rang vers la gauche</strong>. Diviser, c’est le contraire. La virgule, elle, ne bouge jamais !'],
      tour(api) {
        const { op, n, m, r } = MJ.Ope.glisse(NIV[num++ % 8]), { ecr } = MJ.Dec;
        let d = 0, essais = 0, fini = false;
        const val = k => (k >= 0 ? m * 10 ** k : m / 10 ** -k);
        const possible = k => { const x = val(k); return Number.isInteger(x) && x < 1e7; };
        const cases = RANGS.map(([nom]) => h('div', { class: 'jo-rang' }));
        const etagere = h('div', { class: 'jo-etagere', role: 'img' }, RANGS.map(([nom], i) => h('div', { class: `jo-col${i === 3 ? ' jo-unite' : ''}${i > 3 ? ' jo-dec' : ''}` }, h('span', { class: 'jo-nom' }, nom), cases[i])));
        const fl = (t, s, nom) => h('button', { class: 'jo-fleche', type: 'button', 'aria-label': nom, onclick: () => { if (fini || api.fini()) return; if (!possible(d + s)) { api.info.textContent = 'Les cubes tomberaient de l’étagère !'; return; } d += s; sound('flip'); montrer(); } }, t);
        const gauche = fl('⬅ 1 rang', 1, 'Un rang vers la gauche'), droite = fl('1 rang ➡', -1, 'Un rang vers la droite');
        const egal = h('p', { class: 'jo-egal' });
        function montrer() {
          const x = val(d); let k = 0;
          RANGS.forEach(([, w], i) => {
            const c = Math.floor(x / w) % 10, utile = c || (w >= 1000 ? w === 1000 || x >= w : x % (w * 10) !== 0);
            cases[i].replaceChildren(...(utile ? [h('span', { class: `jo-cube${c ? '' : ' jo-zero'}`, style: c ? `background:${COUL[k++ % 4]}` : null }, String(c))] : []));
          });
          etagere.classList.toggle('jo-avec-virgule', x % 1000 !== 0);
          etagere.setAttribute('aria-label', `Nombre sur l’étagère : ${ecr(x)}`);
        }
        const btn = h('button', { class: 'btn', onclick: valider }, 'C’est le résultat !');
        function valider() {
          if (fini || api.fini()) return;
          const why = MJ.Ope.pourquoiGlisse(m, op);
          const fin = () => { fini = true; d = n; montrer(); gauche.disabled = droite.disabled = true; btn.remove(); egal.innerHTML = `${ecr(m)} ${op} = <strong>${ecr(r)}</strong>`; api.continuer(); };
          if (d === n) { api.bon(why); return fin(); }
          if (++essais === 1) return api.essai(!d ? 'Les cubes n’ont pas bougé !' : Math.sign(d) !== Math.sign(n) ? `Avec ${op}, le nombre devient plus ${n > 0 ? 'grand' : 'petit'}.` : 'C’est le bon sens, mais compte bien les rangs.');
          api.faux(why); fin();
        }
        egal.textContent = `${ecr(m)} ${op} = ?`;
        montrer();
        api.stage.dataset.rep = n;
        api.stage.replaceChildren(h('div', { class: 'jo-ordre', html: `Calcule <strong>${ecr(m)} ${op}</strong> en faisant glisser les cubes.` }),
          etagere, egal, h('div', { class: 'jo-ligne' }, gauche, droite), btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jo-cubes'] = mount;
})(window.MJ);
