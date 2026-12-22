/* Mini-jeu « Le chargement du drakkar » (3e · problèmes ouverts, partie I : comprendre, schématiser, choisir un outil).
   Des pierres portent les données d'un problème : on embarque les données utiles, elles s'inscrivent sur la figure ;
   une donnée inutile tombe à l'eau. Quand la figure est complète, on choisit l'outil. Jeu de réflexion : 8 problèmes, sans calcul. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { GEO, LIT, OUTILS, sac } = MJ.Vik;

  function mount(root, { art, scoreId, backHref }) {
    const geo = sac(GEO), lit = sac(LIT);
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vk-stage vk-sac', titre: 'Le chargement du drakkar', bouton: '⛵ On embarque !', unite: ['problème préparé', 'problèmes préparés'], titreFin: 'Le drakkar prend la mer !',
      consigne: 'Touche les données utiles pour répondre à la question.',
      regles: ['Avant de partir, on trie ! Touche seulement les <strong>données utiles</strong> : elles s’écrivent sur la figure. Les données inutiles tombent à l’eau.', 'Quand la figure est complète, choisis le bon <strong>outil</strong>. Il n’y a aucun calcul à faire.'],
      tour(api) {
        if (!file.length) file = shuffle([geo, geo, geo, lit, geo, lit, geo, lit]);
        const p = file.shift()(), vu = new Set(), total = p.data.filter(x => x.ok).length;
        const fig = h('div', { class: 'vk-figzone', html: p.fig(vu) }), bas = h('div', { class: 'vk-bas' });
        const pierres = h('div', { class: 'vk-pierres' }, shuffle(p.data).map(x => {
          const bt = h('button', { class: 'vk-pierre', type: 'button' }, x.t);
          bt.addEventListener('click', () => {
            if (api.fini() || bt.disabled) return;
            bt.disabled = true;
            if (!x.ok) { bt.classList.add('vk-plouf'); api.essai('Plouf ! Cette donnée ne sert pas à répondre à la question.'); return; }
            bt.classList.add('vk-pris'); vu.add(x.k); fig.innerHTML = p.fig(vu); sound('pop');
            if (vu.size < total) { api.info.innerHTML = 'Bien vu, cette donnée est sur la figure. Il en manque encore.'; return; }
            pierres.querySelectorAll('.vk-pierre:not(:disabled)').forEach(b => { b.disabled = true; b.classList.add('vk-reste'); });
            api.info.innerHTML = 'La figure est complète. <strong>Quel outil faut-il utiliser ?</strong>';
            bas.append(MJ.Explo.choix(Object.entries(OUTILS).map(([k, o]) => ({ html: o.nom, bon: k === p.outil })), ok => {
              api[ok ? 'bon' : 'faux'](`${OUTILS[p.outil].nom} : ${OUTILS[p.outil].quand}.`); api.continuer();
            }, 'vk-outils'));
            bas.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          });
          return bt;
        }));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vk-duo-jeu' }, fig, h('div', { class: 'vk-parchemin' }, h('strong', {}, p.nom), h('p', {}, p.texte), h('p', { class: 'vk-question' }, p.question))),
          h('div', { class: 'vk-quai' }, h('img', { class: 'vk-perso vk-bateau', src: art.img.drakkar, alt: '' }), pierres), bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vk-sac'] = mount;
})(window.MJ);
