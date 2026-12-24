/* Mini-jeu « Le tapis de champignons » (4e · racine carrée, partie I : carrés parfaits).
   Radix a N champignons : quel est le plus grand carré qu'il peut planter ? On règle le côté, puis on plante.
   S'il ne reste rien, N est un carré parfait. Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;

  /* Une partie : 3 carrés parfaits et 5 autres nombres, de plus en plus grands */
  const partie = () => {
    const { PARFAITS, nonParfait } = MJ.Rac, p = shuffle(PARFAITS.slice(1, 10)).slice(0, 3), L = [nonParfait(5, 15), nonParfait(17, 35), nonParfait(26, 63), nonParfait(50, 99), nonParfait(65, 120)];
    return [...p, ...L].sort((a, b) => a - b);
  };

  function mount(root, { scoreId, backHref }) {
    let L = [], n = 0;
    const { mosaique, IMG } = MJ.Rac;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rm-stage', titre: 'Le tapis de champignons', bouton: '🍄 Planter !', titreFin: 'Quel beau jardin !', unite: ['tapis réussi', 'tapis réussis'],
      consigne: 'Règle le côté du plus grand carré possible, puis plante.',
      regles: ['Radix veut planter ses champignons en <strong>carré</strong>, le plus grand possible.', 'Règle le nombre de champignons <strong>par côté</strong>. S’il ne reste aucun champignon, leur nombre est un <strong>carré parfait</strong> !'],
      tour(api) {
        if (n % 8 === 0) L = partie();
        const N = L[n++ % 8], k = Math.floor(Math.sqrt(N)), reste = N - k * k;
        let c = pick([2, 3, 4].filter(x => x !== k)), essais = 0, fait = false;
        const cadre = h('div', { class: 'rm-cadre' }), valeur = h('b', { 'aria-live': 'polite' }), restes = h('div', { class: 'rm-restes' }), sortie = h('p', { class: 'rm-sortie' });
        const moins = h('button', { type: 'button', 'aria-label': 'Un de moins par côté', onclick: () => regler(c - 1) }, '−'), plus = h('button', { type: 'button', 'aria-label': 'Un de plus par côté', onclick: () => regler(c + 1) }, '+');
        const planter = h('button', { class: 'btn', type: 'button', onclick: juger }, '🍄 Planter');
        const montrer = m => { cadre.innerHTML = mosaique(c, m); valeur.textContent = `${c} × ${c}`; moins.disabled = fait || c <= 1; plus.disabled = fait || c >= 12; };
        function regler(x) { if (fait || api.fini() || x < 1 || x > 12) return; c = x; restes.replaceChildren(); sortie.textContent = ''; sound('flip'); montrer(0); }
        const resteDessin = r => restes.replaceChildren(...Array.from({ length: Math.min(r, 40) }, () => h('img', { src: `${IMG}amanite.png`, alt: '' })));
        const dire = () => (reste ? `${k}² = ${k * k} et ${k + 1}² = ${(k + 1) ** 2} : il reste ${reste} champignon${reste > 1 ? 's' : ''}. ${N} n’est pas un carré parfait.` : `${k}² = ${N} : il ne reste rien, ${N} est un carré parfait.`);
        function juger() {
          if (fait || api.fini()) return;
          const ok = c === k; montrer(Math.min(N, c * c));
          if (!ok && !essais++) { c * c > N ? sortie.textContent = `Il manque ${c * c - N} champignon${c * c - N > 1 ? 's' : ''}.` : resteDessin(N - c * c); return api.essai(c * c > N ? `${c}² = ${c * c}, c’est plus que ${N}.` : `${c}² = ${c * c} : on peut faire un carré plus grand.`); }
          fait = true; c = k; montrer(N - reste); resteDessin(reste); planter.disabled = true;
          sortie.textContent = reste ? `Reste : ${reste}` : 'Carré parfait !';
          ok ? api.bon(dire()) : api.faux(dire());
          api.continuer();
        }
        montrer(0);
        api.stage.replaceChildren(
          h('div', { class: 'rm-ligne' }, h('img', { class: 'rm-perso', src: `${IMG}radix.png`, alt: '' }), h('div', { class: 'rm-question', html: `J’ai <b>${N} champignons</b>.<br>Quel est le plus grand carré possible ?` })),
          h('div', { class: 'rm-atelier' }, cadre, h('div', { class: 'rm-reglage' }, h('span', {}, 'Champignons par côté'), h('div', { class: 'rm-pas' }, moins, valeur, plus), planter, sortie, restes)));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rm-tapis'] = mount;
  Object.assign(MJ.GAMES['rm-tapis'], { partie });   // pour les vérifications
})(window.MJ);
