/* Mini-jeu « Le ballet synchronisé » (4e · Translations, partie II : translation et parallélogramme).
   Sans quadrillage : deux patineurs font la même glissade dans un parallélogramme, un hexagone, deux parallélogrammes ou un pavage.
   On touche le point où arrive le second. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const SORTES = ['para', 'para', 'hexa', 'hexa', 'double', 'double', 'pavage', 'pavage'];

  function mount(root, { scoreId, backHref, art }) {
    const X = MJ.Glace, { T, ecoute } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'pat-stage', titre: 'Le ballet synchronisé', bouton: '🩰 En place !', titreFin: 'Le ballet est terminé !', unite: ['glissade synchronisée', 'glissades synchronisées'],
      regles: ['Plus de quadrillage ! Deux patineurs font <strong>exactement la même glissade</strong>.', 'La flèche montre le premier. Touche le point où arrive le second : pense aux <strong>parallélogrammes</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(SORTES);
        const petit = innerWidth < 620, K = X.config(sac.pop(), petit ? { w: 400, h: 330, m: 46 } : { w: 640, h: 340, m: 54 }), q = pick(K.Q), zone = h('div', { class: 'pat-zone' }), dessin = o => { zone.innerHTML = X.figConfig(K, Object.assign({ q, fs: petit ? 27 : 25, classe: 'pat-jeu' }, o)); };
        let rates = 0, fait = false, faux = null;
        ecoute(zone, p => {
          if (fait || api.fini() || p === faux) return;
          const ok = p === q.r;
          if (!ok && !rates++) { faux = p; dessin({ clic: true, etat: { [p]: '#e03131' } }); return api.essai(T(p === q.x ? `$${q.x}$ est le point de départ : il doit glisser !` : q.plat ? `À partir de $${q.x}$, continue dans la même direction, de la même longueur.` : `Cherche le parallélogramme qui commence par $${q.u}$, $${q.v}$ et qui finit par $${q.x}$.`)); }
          fait = true;
          dessin({ reponse: true, etat: Object.assign({ [q.r]: X.VERT }, ok ? {} : { [p]: '#e03131' }) });
          ok ? api.bon(T(raison())) : api.faux(T(raison()));
          api.continuer();
        });
        const raison = () => X.raison(q);
        api.info.innerHTML = 'Touche le point d’arrivée du second patineur.';
        dessin({ clic: true });
        api.stage.replaceChildren(h('div', { class: 'pat-question pat-avec' }, h('img', { src: art.img.panda, alt: '' }), h('span', { html: T(`${K.dit}<br>$${q.u}$ glisse en $${q.v}$. Où arrive $${q.x}$ ?`) })), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pat-ballet'] = mount;
})(window.MJ);
