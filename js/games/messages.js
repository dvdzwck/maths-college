/* Mini-jeu « Les messages chiffrés » (3e · arithmétique, partie IV : fractions irréductibles).
   Un message est caché dans une fraction : son numérateur et son dénominateur sont écrits en produit de facteurs premiers.
   Touche un facteur premier commun pour le barrer en haut et en bas, puis décode quand la fraction est irréductible.
   Toucher un facteur qui n'est pas commun, ou décoder trop tôt, compte comme une erreur. Jeu de réflexion : 8 messages. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const FRACS = [[12, 18], [24, 36], [30, 45], [84, 126], [60, 84], [90, 150], [72, 120], [42, 56], [35, 50], [340, 140], [30, 66], [45, 60], [28, 42], [54, 90], [63, 105], [48, 80], [20, 50], [66, 110], [18, 42], [40, 56]];

  function mount(root, { art, scoreId, backHref }) {
    const { facteurs, frac, fmt } = MJ.Arith;
    let sac = [];

    return MJ.Agents.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 messages sans chrono
      scoreId, backHref, classe: 'ag-messages', titre: 'Les messages chiffrés', bouton: '✉️ Ouvrir le premier message',
      consigne: 'Barre les facteurs premiers communs, puis décode le message.', unite: ['message décodé sans erreur', 'messages décodés sans erreur'],
      regles: ['Chaque message est une fraction dont le numérateur et le dénominateur sont décomposés en facteurs premiers.',
        'Touche un facteur <strong>commun</strong> aux deux : il est barré en haut et en bas. Quand il n’y a plus de facteur commun, la fraction est <strong>irréductible</strong> : appuie sur « Décoder ».'],
      tour(api) {
        if (!sac.length) sac = shuffle(FRACS);
        const [n, d] = sac.pop();
        let erreurs = 0, fini = false;
        const haut = facteurs(n).map(p => ({ p, barre: false })), bas = facteurs(d).map(p => ({ p, barre: false }));
        const ligneH = h('div', { class: 'ag-facteurs' }), ligneB = h('div', { class: 'ag-facteurs' });
        const reste = l => l.filter(f => !f.barre).map(f => f.p);
        const prod = l => l.reduce((a, b) => a * b, 1);
        const communs = () => reste(haut).filter((p, i, t) => reste(bas).includes(p));

        function dessiner() {
          [[ligneH, haut, bas], [ligneB, bas, haut]].forEach(([el, liste, autre]) => {
            el.innerHTML = '';
            liste.forEach((f, i) => {
              if (i) el.append(h('span', { class: 'ag-fois' }, '×'));
              const bt = h('button', { class: 'ag-facteur' + (f.barre ? ' ag-barre-f' : ''), type: 'button', disabled: f.barre || fini }, String(f.p));
              bt.addEventListener('click', () => toucher(f, autre, bt));
              el.append(bt);
            });
          });
        }
        function toucher(f, autre, bt) {
          if (fini || api.fini() || f.barre) return;
          const partenaire = autre.find(g => !g.barre && g.p === f.p);
          if (!partenaire) {
            erreurs++; MJ.U.sound('bad');
            bt.classList.remove('shake'); void bt.offsetWidth; bt.classList.add('shake');
            api.info.innerHTML = `<strong>${f.p} n’est pas un facteur commun :</strong> il n’apparaît pas (ou plus) de l’autre côté.`;
            return;
          }
          f.barre = true; partenaire.barre = true; MJ.U.sound('pop');
          api.info.textContent = `On simplifie par ${f.p}.`;
          dessiner();
        }
        const decoder = h('button', { class: 'btn', type: 'button' }, '🔍 Décoder');
        const resultat = h('div', { class: 'ag-resultat', 'aria-live': 'polite' }, ' ');
        decoder.addEventListener('click', () => {
          if (fini || api.fini()) return;
          if (communs().length) {
            erreurs++; MJ.U.sound('bad');
            api.info.innerHTML = `<strong>Pas encore !</strong> Il reste un facteur commun en haut et en bas : la fraction n’est pas irréductible.`;
            return;
          }
          fini = true; dessiner();
          const N = prod(reste(haut)), D = prod(reste(bas));
          resultat.innerHTML = `${frac(fmt(n), fmt(d))} = <b>${D === 1 ? N : frac(N, D)}</b> : message décodé !`;
          decoder.disabled = true;
          const msg = `${fmt(n)}/${fmt(d)} = ${D === 1 ? N : `${N}/${D}`}, irréductible.`;
          if (erreurs === 0) { api.bon(msg); api.plus(2000, () => this.tour(api)); }
          else { api.faux(`${erreurs} erreur${erreurs > 1 ? 's' : ''} en route. ${msg}`); api.plus(3000, () => this.tour(api)); }
        });
        dessiner();
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'ag-message' },
            h('img', { src: art.img.hibou, alt: '', class: 'ag-hibou' }),
            h('div', { class: 'ag-message-frac' },
              h('div', { class: 'ag-ligne' }, h('span', { class: 'ag-nb' }, fmt(n)), h('span', {}, '='), ligneH),
              h('div', { class: 'ag-trait' }),
              h('div', { class: 'ag-ligne' }, h('span', { class: 'ag-nb' }, fmt(d)), h('span', {}, '='), ligneB)),
            h('img', { src: art.img.loupe, alt: '', class: 'ag-loupe' })),
          h('div', { class: 'ag-actions' }, decoder),
          resultat);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.messages = mount;
})(window.MJ);
