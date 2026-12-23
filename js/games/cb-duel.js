/* Mini-jeu « Plancher contre barrière » (6e · chapitre 16, partie III) : comparer vite deux figures sur quadrillage.
   Tantôt la plus grande aire (le plancher), tantôt le plus grand périmètre (la barrière) : les deux ne vont pas toujours ensemble !
   Jeu de réflexes : 60 secondes et 3 vies. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { duel, dessinCarreaux } = MJ.Cab;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cb-stage', titre: 'Plancher contre barrière', bouton: '🏁 C’est parti !', titreTemps: 'La récréation est finie !', unite: ['duel gagné', 'duels gagnés'], seuils: [4, 8],
      regles: ['Deux cabanes, deux planchers. Lis bien la question : qui a le <strong>plus grand plancher</strong> (l’aire) ? qui a la <strong>plus longue barrière</strong> (le périmètre) ?', 'Touche la bonne figure, ou « Égalité ». Attention : un petit plancher peut avoir une longue barrière !'],
      tour(api) {
        if (!sac.length) sac = shuffle([['aire', 'A'], ['aire', 'B'], ['aire', '='], ['perimetre', 'A'], ['perimetre', 'B'], ['perimetre', '=']]);
        const [critere, bon] = sac.pop(), Q = duel(critere, bon), aire = critere === 'aire';
        let fait = false;
        const valeur = x => (aire ? `${x.aire} carreaux` : `${x.perimetre} côtés`);
        const carte = (k, C) => h('button', { type: 'button', class: 'cb-carte', 'data-k': k, 'aria-label': `Cabane ${k}`, onclick: () => jouer(k), html: `<b>${k}</b>${dessinCarreaux(C)}<span class="cb-val">&nbsp;</span>` });
        const a = carte('A', Q.A), b = carte('B', Q.B), eg = h('button', { type: 'button', class: 'fo-rep cb-egal', 'data-k': '=', onclick: () => jouer('=') }, 'Égalité');
        function jouer(k) {
          if (fait || api.fini()) return;
          fait = true;
          [[a, Q.A, Q.a], [b, Q.B, Q.b]].forEach(([el, C, m]) => { el.querySelector('svg').outerHTML = dessinCarreaux(C, critere); el.querySelector('.cb-val').textContent = valeur(m); });
          [a, b, eg].forEach(el => { el.disabled = true; if (el.dataset.k === bon) el.classList.add('fo-bon'); else if (el.dataset.k === k) el.classList.add('fo-mauvais'); });
          const why = `${aire ? 'Aires' : 'Périmètres'} : ${valeur(Q.a)} pour A et ${valeur(Q.b)} pour B.`;
          k === bon ? api.bon(why) : api.faux(why);
          api.suivant(k === bon ? 1500 : 2800);
        }
        api.stage.dataset.rep = bon;
        api.stage.replaceChildren(
          h('div', { class: 'cb-ordre ' + (aire ? 'cb-o-aire' : 'cb-o-per'), html: aire ? 'Le plus grand <strong>plancher</strong> ? <small>(aire)</small>' : 'La plus longue <strong>barrière</strong> ? <small>(périmètre)</small>' }),
          h('div', { class: 'cb-duel' }, a, b), eg);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cb-duel'] = mount;
})(window.MJ);
