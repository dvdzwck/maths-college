/* Mini-jeu « Les étoiles alignées » (6e · points et droites, points alignés).
   Dans un ciel de 6 ou 7 étoiles, trois exactement sont alignées. On touche deux étoiles : la règle laser montre la droite,
   puis on touche la troisième. Série de 8 ciels sans chrono, deux essais. */
(function (MJ) {
  const { h } = MJ.U;
  let W = 640, H = 380, gap = 86;

  function mount(root, { scoreId, backHref }) {
    if (innerWidth < 620) [W, H, gap] = [430, 420, 78];   // téléphone : cadre moins large, donc étoiles et lettres plus grandes
    const { fig, T, ciel, ecoute } = MJ.Ciel;
    let numero = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ob-stage', titre: 'Les étoiles alignées', bouton: '⭐ Observer le ciel', titreFin: 'Toutes les constellations sont trouvées !', unite: ['alignement trouvé', 'alignements trouvés'],
      consigne: 'Touche les trois étoiles alignées.',
      regles: ['Trois étoiles, et trois seulement, sont <strong>alignées</strong>. Trouve-les !', 'Touche deux étoiles : la règle laser trace la droite. Passe-t-elle par une troisième étoile ? Touche-la. Pour enlever une étoile, touche-la encore.'],
      tour(api) {
        const E = ciel(W, H, ++numero % 8 > 3 ? 7 : 6, { gap, bord: 46, net: 30 }), zone = h('div', { class: 'ob-ciel' }), t = E.trio;
        let choix = [], essais = 0, fait = false;
        const dessiner = (o = {}) => { zone.innerHTML = fig(Object.assign({ w: W, h: H, nuit: true, pts: E.pts, clic: !fait, choisis: choix, traits: choix.length > 1 ? [{ t: 'd', p: choix.slice(0, 2), c: '#8f9be0', dash: true, w: 3 }] : [], aria: 'Un ciel étoilé' }, o)); };
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          if (choix.includes(p)) { choix = choix.filter(x => x !== p); return dessiner(); }
          choix.push(p); MJ.U.sound('flip');
          if (choix.length < 3) { dessiner(); if (choix.length === 2) api.info.innerHTML = T(`Voici la droite $(${choix.join('')})$. Passe-t-elle par une autre étoile ?`); return; }
          const [a, b, c] = choix, ok = choix.every(x => t.includes(x));
          if (!ok && !essais++) { dessiner({ faux: [c], choisis: [a, b] }); choix = []; return api.essai(T(`$${c} ∉ (${a}${b})$ : la règle ne passe pas par $${c}$.`)); }
          fait = true; choix = [];
          dessiner({ juste: t, faux: ok ? [] : [a, b, c].filter(x => !t.includes(x)), traits: [{ t: 'd', p: [t[0], t[2]], c: 'vert', cl: 'ob-laser' }] });
          const why = T(`$${t[0]}$, $${t[1]}$ et $${t[2]}$ sont alignés : $${t[2]} ∈ (${t[0]}${t[1]})$.`);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ob-alignes'] = mount;
})(window.MJ);
