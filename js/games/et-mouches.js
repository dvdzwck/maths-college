/* Mini-jeu « Gobe-mouches » (6e · demi-droite graduée, partie II : lire une abscisse). Jeu de réflexes, 60 s et 3 vies.
   Une mouche se pose au-dessus d'une graduation : il faut toucher vite son abscisse pour que la grenouille la gobe. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { SYST, en, ecr, texte, libres, phraseLire, erreurs, egal } = MJ.Grad;
  const FACILES = [SYST.entier, SYST.demi, SYST.dixieme], TOUS = [SYST.entier, SYST.entier, SYST.dixieme, SYST.centieme, SYST.demi, SYST.quart, SYST.quartF, SYST.tiersF, SYST.cinquiemeF];

  function tirage(k) {
    const S = pick(k < 3 ? FACILES : TOUS)(), i = pick(libres(S)), v = en(S, i), L = [v];
    for (const w of shuffle(erreurs(S, i))) if (L.length < 4 && !L.some(x => egal(x, w))) L.push(w);
    return { S, i, v, L: shuffle(L) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let k = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'et-stage', titre: 'Gobe-mouches', bouton: '🪰 À table !', seuils: [7, 12], unite: ['mouche gobée', 'mouches gobées'], titreTemps: 'Rainette a le ventre plein !',
      consigne: 'Touche vite l’abscisse de la mouche.',
      regles: ['Une mouche se pose sur l’étang. <strong>Lis son abscisse</strong> et touche la bonne réponse : Rainette la gobe !', 'Combien vaut un intervalle ? Il change à chaque mouche.'],
      tour(api) {
        if (!api.stage.querySelector('.et-reps')) k = 0;
        const { S, i, v, L } = tirage(k++), z = MJ.Mare.zone(art), pts = { ...S, points: [{ i, img: 'mouche' }], vises: [i] };
        let fait = false;
        const bts = L.map(w => h('button', { class: 'fo-rep', type: 'button', html: S.den && w.d === 1 ? texte(w) : ecr(w, S.den), onclick: e => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = egal(w, v);
          bts.forEach((b, j) => { b.disabled = true; if (egal(L[j], v)) b.classList.add('fo-bon'); });
          if (ok) { z.montrer({ ...S, perso: { i, de: i > S.n / 2 ? i - 3 : i + 3 }, vises: [i] }); api.bon(phraseLire(S, i)); api.suivant(750); }
          else { e.currentTarget.classList.add('fo-mauvais'); api.faux(phraseLire(S, i)); api.suivant(3000); }
        } }));
        z.montrer(pts);
        api.stage.innerHTML = '';
        api.stage.append(z.el, h('div', { class: 'fo-choix et-reps' }, bts));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['et-mouches'] = mount;
  MJ.GAMES['et-mouches'].tirage = tirage;   // pour les vérifications
})(window.MJ);
