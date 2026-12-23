/* Mini-jeu « La roue de la gardienne » (5e · probabilités, partie III : problème inverse, équiprobabilité).
   La roue désigne la couleur des œufs à réchauffer. On peint ses secteurs pour obtenir la probabilité commandée, puis on la lance.
   Jeu de réflexion : 8 roues sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;

  /* { n : secteurs, but : { couleur: nombre }, regle, why } ; les secteurs restants sont jaunes */
  function tirer(type) {
    const { COUL, contraire } = MJ.Oeufs, { nb, egal, fracT } = MJ.Proba;
    const [c, d] = shuffle(['r', 'b', 'v']), ecrit = (k, n) => { const L = [frac(...MJ.U.reduce(k, n))]; if ([4, 5, 10].includes(n)) L.push(nb(k / n), `${nb(100 * k / n)} %`); return pick(L); };
    const why = (k, n, x) => `${k} secteur${k > 1 ? 's' : ''} sur ${n} : P(${COUL[x].un}) = ${egal(k, n)}.`;
    if (type === 'simple') { const n = pick([4, 5, 6, 8, 10]), k = rand(1, n - 1); return { n, but: { [c]: k }, regle: `P(${COUL[c].un}) = ${ecrit(k, n)}`, why: why(k, n, c) }; }
    if (type === 'reduite') { const [a, b, n] = pick([[1, 2, 8], [1, 2, 6], [1, 2, 10], [1, 4, 8], [3, 4, 8], [1, 3, 6], [2, 3, 6], [1, 5, 10], [2, 5, 10], [3, 5, 10]]), k = a * n / b; return { n, but: { [c]: k }, regle: `P(${COUL[c].un}) = ${frac(a, b)}`, why: `${frac(a, b)} = ${frac(k, n)} : il faut ${k} secteur${k > 1 ? 's' : ''} ${k > 1 ? COUL[c].des : COUL[c].un} sur ${n}.` }; }
    if (type === 'contraire') { const n = pick([4, 5, 8, 10]), k = rand(1, n - 1); return { n, but: { [c]: k }, regle: `P(pas ${COUL[c].un}) = ${frac(n - k, n)}`, why: `P(${COUL[c].un}) = ${contraire(n - k, n, 'fraction')} : ${k} secteur${k > 1 ? 's' : ''} sur ${n}.` }; }
    if (type === 'mot') { const n = pick([4, 6, 8]), [t, k] = pick([['est impossible', 0], ['est certain', n], ['a une chance sur deux', n / 2]]); return { n, but: { [c]: k }, depart: k ? null : { [c]: pick([1, 2]) }, regle: `L’événement « ${COUL[c].un} » ${t}`, why: k ? `P(${COUL[c].un}) = ${k === n ? '1 : tous les secteurs sont ' + COUL[c].des : `${frac(1, 2)} : ${k} secteurs sur ${n}`}.` : `P(${COUL[c].un}) = 0 : aucun secteur ${COUL[c].un}.` }; }
    const [a, b, n] = pick([[4, 2, 8], [2, 1, 4], [3, 2, 6], [5, 2, 10], [2, 2, 8], [1, 3, 6], [2, 1, 5], [4, 1, 8]]);
    return { n, but: { [c]: a, [d]: b }, regle: `P(${COUL[c].un}) = ${ecrit(a, n)} &nbsp;et&nbsp; P(${COUL[d].un}) = ${ecrit(b, n)}`, why: `${why(a, n, c)} ${why(b, n, d)}` };
  }

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ov-stage', titre: 'La roue de la gardienne', bouton: '🎡 Peindre la roue', titreFin: 'Toutes les roues tournent !', unite: ['roue réussie', 'roues réussies'],
      consigne: 'Peins les secteurs de la roue, puis lance-la.',
      regles: ['Chaque matin, la roue désigne au hasard la couleur des œufs à réchauffer. Ses secteurs sont tous <strong>identiques</strong>.', 'Au départ, la roue est jaune. Choisis une couleur, touche des secteurs pour les peindre et obtiens <strong>exactement</strong> la probabilité demandée.'],
      tour(api) {
        const { COUL, roue } = MJ.Oeufs, { egal } = MJ.Proba;
        if (!sac.length) sac = [...shuffle(['contraire', 'mot', 'double', 'double']), ...shuffle(['reduite', 'reduite', 'simple']), 'simple'];
        const E = tirer(sac.pop()), cs = Object.keys(E.but), L = Array(E.n).fill('j');
        if (E.depart) cs.forEach(c => shuffle([...L.keys()]).slice(0, E.depart[c]).forEach(i => { L[i] = c; }));
        let essais = 0, fait = false, pot = cs[0];
        const nbDe = c => L.filter(x => x === c).length;
        const zone = h('div', { class: 'ov-roue-zone' }), dessine = () => { zone.innerHTML = roue(L, { clic: !fait }); };
        const pots = [...cs, 'j'].map(c => h('button', { class: 'ov-pot', type: 'button', style: `--c:${COUL[c].c}`, 'data-c': c, onclick: () => { pot = c; montre(); } }, COUL[c].un));
        const montre = () => pots.forEach(p => { p.classList.toggle('ov-actif', p.dataset.c === pot); p.setAttribute('aria-pressed', p.dataset.c === pot); });
        const peindre = i => { if (fait || api.fini()) return; L[i] = L[i] === pot ? 'j' : pot; sound('pop'); dessine(); };
        zone.addEventListener('click', e => { const g = e.target.closest('[data-i]'); if (g) peindre(+g.dataset.i); });
        zone.addEventListener('keydown', e => { const g = e.target.closest('[data-i]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); peindre(+g.dataset.i); const x = zone.querySelector(`[data-i="${g.dataset.i}"]`); x && x.focus(); } });
        const sortie = h('p', { class: 'ov-sortie', 'aria-live': 'polite' });
        /* La roue tourne pour de vrai : un secteur au hasard */
        const tourner = () => {
          const i = rand(0, E.n - 1), fin = 1080 - (i + .5) * 360 / E.n;
          zone.innerHTML = roue(L, { tourne: fin });
          const g = zone.querySelector('.ov-disque');
          if (g.animate) g.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${fin}deg)` }], { duration: 1500, easing: 'cubic-bezier(.15, .7, .2, 1)' });
          api.plus(1500, () => { sortie.innerHTML = `La roue s’arrête sur le <b>${COUL[L[i]].un}</b>.`; });
        };
        const lancer = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const faux = cs.find(c => nbDe(c) !== E.but[c]);
          if (faux && !essais++) return api.essai(`La roue a ${E.n} secteurs et tu en as peint ${nbDe(faux)} en ${COUL[faux].un} : P(${COUL[faux].un}) = ${egal(nbDe(faux), E.n)}.`);
          fait = true;
          if (faux) { L.fill('j'); let i = 0; cs.forEach(c => { for (let k = 0; k < E.but[c]; k++) L[i++] = c; }); }
          faux ? api.faux(E.why) : api.bon(E.why);
          pots.forEach(p => { p.disabled = true; }); lancer.remove(); tourner(); api.continuer();
        } }, '🎡 Lancer la roue');
        api.stage.replaceChildren(h('div', { class: 'ov-ligne' }, h('img', { class: 'ov-perso', src: 'img/oeufs/ankylo.png', alt: '' }), h('div', { class: 'ov-question' }, h('small', {}, 'Commande'), h('span', { html: E.regle }))),
          h('div', { class: 'ov-atelier' }, zone, h('div', { class: 'ov-pots' }, h('span', {}, 'Peinture :'), pots)), sortie, lancer);
        montre(); dessine();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ov-roue'] = mount;
  Object.assign(MJ.GAMES['ov-roue'], { tirer });   // pour les vérifications
})(window.MJ);
