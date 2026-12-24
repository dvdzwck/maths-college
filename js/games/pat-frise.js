/* Mini-jeu « La frise de la balustrade » (4e · Translations, partie IV : frises).
   On règle la largeur du motif, puis le rouleau le répète par translation : la frise obtenue doit être celle du modèle.
   Un motif deux fois trop large marche aussi, mais on demande le plus petit. Série de 6 frises sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  /* variantes : frise renversée ou retournée, pour changer d'une partie à l'autre */
  function tirer(F) {
    const a = Math.random() < .5, b = Math.random() < .5;
    return { p: F.p, m: F.m.map(([c, P]) => [c, P.map(([x, y]) => [a ? F.p - x : x, b ? 2 - y : y])]) };
  }

  function mount(root, { scoreId, backHref, art }) {
    const X = MJ.Glace;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'pat-stage', titre: 'La frise de la balustrade', bouton: '🎨 Préparer le rouleau', titreFin: 'La balustrade est décorée !', unite: ['frise réussie', 'frises réussies'],
      regles: ['L’ours repeint la balustrade avec un rouleau. Le rouleau répète toujours le même <strong>motif</strong>, par une translation.', 'Règle la largeur du <strong>plus petit motif</strong> qui redonne la frise du modèle, puis roule !'],
      tour(api) {
        if (!sac.length) { const [c, l] = [X.FRISES.filter(f => f.p < 4), X.FRISES.filter(f => f.p > 3)]; sac = shuffle([...shuffle(c).slice(0, 2), ...shuffle(l).slice(0, 4)]); }
        const petit = innerWidth < 620, l = petit ? 14 : 18, F = tirer(sac.pop()), o = { K: petit ? 26 : 38, M: 10 };
        let p = 1, rates = 0, fait = false;
        const modele = h('div', { class: 'pat-bande' }), essai = h('div', { class: 'pat-bande pat-essai' }, h('span', { class: 'pat-attente' }, 'Ta frise apparaîtra ici.')), val = h('strong', { class: 'pat-vec', 'aria-live': 'polite' });
        const regler = d => { if (fait) return; p = Math.max(1, Math.min(8, p + d)); val.textContent = X.carreaux(p); modele.innerHTML = X.frise(F, l, Object.assign({ cadre: p }, o)); };
        const rouler = () => {
          if (fait || api.fini()) return;
          essai.innerHTML = X.frise(F, l, Object.assign({ p, cadre: p }, o));
          const svg = essai.querySelector('svg'); if (svg.animate) svg.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 800, easing: 'linear' });
          const ok = p === F.p;
          if (!ok && !rates++) return api.essai(p % F.p ? 'Compare les deux frises : elles ne sont pas pareilles.' : 'La frise est bonne, mais un motif plus petit suffit.');
          fait = true; barre.remove();
          if (!ok) { p = F.p; api.plus(1500, () => { essai.innerHTML = X.frise(F, l, Object.assign({ cadre: p, fleche: true }, o)); }); }
          modele.innerHTML = X.frise(F, l, Object.assign({ cadre: F.p, fleche: true }, o));
          const w = `Le motif se répète par une translation de ${X.carreaux(F.p)} vers la droite.`;
          ok ? api.bon(w) : api.faux(w);
          api.continuer();
        };
        const bt = (d, t, a) => h('button', { class: 'fo-rep pat-touche', type: 'button', 'aria-label': a, onclick: () => regler(d) }, t);
        const barre = h('div', { class: 'pat-barre' }, bt(-1, '−', 'Motif moins large'), val, bt(1, '+', 'Motif plus large'), h('button', { class: 'btn', onclick: rouler }, 'Rouler'));
        api.info.innerHTML = 'Le cadre noir montre le motif que le rouleau va répéter.';
        regler(0);
        api.stage.replaceChildren(h('div', { class: 'pat-question pat-avec' }, h('img', { src: art.img.ours, alt: '' }), h('span', {}, 'Quel est le plus petit motif qui se répète ?')), h('p', { class: 'pat-legende' }, 'Le modèle'), modele, barre, h('p', { class: 'pat-legende' }, 'Ton rouleau'), essai);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pat-frise'] = mount;
  MJ.GAMES['pat-frise'].tirer = tirer;   // pour les vérifications
})(window.MJ);
