/* Carnet de cours : un carnet qui s'ouvre par-dessus la page, avec un onglet par grande partie.
   MJ.Carnet.open(chapitre, 'p2') ouvre le carnet du chapitre sur la partie II. */
(function (MJ) {
  const { h } = MJ.U;
  const NOMS = { def: 'Définition', prop: 'Propriété', meth: 'Méthode', ex: 'Exemple', att: 'Attention', ret: 'À retenir' };
  let ouvert = null;

  function close() {
    if (!ouvert) return;
    ouvert.remove(); ouvert = null;
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') close(); }

  function open(chapitre, partieId) {
    close();
    const key = Object.keys(MJ.CONTENT).find(k => MJ.CONTENT[k].carnet && MJ.DATA.chapitre(...k.split('/')) === chapitre);
    const parties = key ? MJ.CONTENT[key].carnet : [];
    if (!parties.length) return;
    const art = MJ.ART[chapitre.theme] || {};
    let courant = parties.find(p => p.id === partieId) || parties[0];

    const onglets = h('div', { class: 'carnet-tabs', role: 'tablist' });
    const page = h('div', { class: 'carnet-page', role: 'tabpanel', tabindex: -1 });

    function montrer(p) {
      courant = p;
      onglets.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.id === p.id));
      const exo = (chapitre.games || []).find(g => g.partie === p.id);
      page.innerHTML = '';
      page.append(
        h('h2', {}, `${p.num}. ${p.titre}`),
        ...p.blocs.map(b => h('section', { class: `c-bloc c-${b.t}` },
          h('h3', {}, h('span', { class: 'c-tag' }, NOMS[b.t]), b.titre ? ' ' + b.titre : ''),
          h('div', { html: b.html }))),
        h('div', { class: 'carnet-foot' },
          exo ? h('a', { class: 'btn', href: `#/${key}/${exo.id}`, onclick: close }, `✏️ S'entraîner sur la partie ${p.num}`) : null,
          chapitre.cours && chapitre.cours.url ? h('a', { class: 'btn ghost small', href: chapitre.cours.url, target: '_blank', rel: 'noopener' }, '📄 Le cours complet (PDF)') : null)
      );
      page.scrollTop = 0;
    }

    parties.forEach(p => {
      const b = h('button', { role: 'tab', 'data-id': p.id, onclick: () => montrer(p) },
        h('span', { class: 'num' }, p.num), h('span', { class: 'lbl' }, p.court));
      onglets.append(b);
    });

    ouvert = h('div', { class: 'carnet', onclick: e => { if (e.target === ouvert) close(); } },
      h('div', { class: 'carnet-livre', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Carnet de cours' },
        h('div', { class: 'carnet-head' },
          art.img && (art.img.carnet || art.img.carte) ? h('img', { src: art.img.carnet || art.img.carte, alt: '' }) : null,
          h('div', {}, h('small', {}, `Chapitre ${chapitre.num}`), h('strong', {}, 'Carnet de cours')),
          h('button', { class: 'carnet-x', 'aria-label': 'Fermer le carnet', onclick: close }, '✕')),
        onglets,
        page));
    document.body.append(ouvert);
    document.addEventListener('keydown', onKey);
    montrer(courant);
    page.focus({ preventScroll: true });
  }

  MJ.Carnet = { open, close };
})(window.MJ);
