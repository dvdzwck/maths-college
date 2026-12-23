/* Outils communs aux mini-jeux du marché aux épices (6e · proportionnalité et pourcentages) :
   un champ de saisie validé avec Entrée, un panneau d'énoncé avec un personnage, et la ligne de résultat.
   Les parties (60 s ou série de questions, deux essais) viennent de MJ.Explo.jeu. */
(function (MJ) {
  const { h } = MJ.U;

  /* Champ de saisie : { el, input }. avant / apres : texte autour ; label : nom lu par les lecteurs d'écran */
  function saisie({ avant = '', apres = '', label, valider, change }) {
    const input = h('input', { class: 'ep-saisie', inputmode: 'decimal', autocomplete: 'off', size: 5, 'aria-label': label });
    input.addEventListener('input', () => { input.classList.remove('ko'); if (change) change(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !input.readOnly) { e.preventDefault(); valider(); } });
    return { input, el: h('label', { class: 'ep-champ' }, avant ? h('span', {}, avant) : null, input, apres ? h('span', {}, apres) : null) };
  }
  /* Le champ après correction : bonne réponse affichée, verte ou jaune */
  function fige(input, rep, ok) {
    input.value = rep; input.readOnly = true; input.classList.remove('ko'); input.classList.add(ok ? 'ok' : 'corrige');
  }
  const panneau = (img, petit, grand) => h('div', { class: 'ep-ligne' },
    img ? h('img', { class: 'ep-perso', src: img, alt: '' }) : null,
    h('div', { class: 'ep-panneau' }, h('small', { html: petit }), h('strong', { html: grand })));

  MJ.EpiJeu = { saisie, fige, panneau };
})(window.MJ);
