/* Mini-jeu « L'arrimage du quatrième module » (5e · parallélogramme, partie IV).
   Trois modules sont placés dans un repère : on touche le croisement où arrimer le quatrième pour que ABCD soit un parallélogramme.
   Le sommet manquant change (D, puis A, B ou C). Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const BLEU = '#1c5fc4', ROUGE = '#e03131', VERT = '#2b8a3e', ORANGE = '#f76707', L = 'ABCD';

  function mount(root, { scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, X = MJ.Para, petit = innerWidth < 620, W = petit ? 7 : 11, H = petit ? 7 : 7;
    const meme = (p, q) => p[0] === q[0] && p[1] === q[1], xy = p => `(${p.join(' ; ')})`;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sp-stage', titre: 'L’arrimage du quatrième module', bouton: '🚀 Commencer l’arrimage', titreFin: 'Tous les modules sont arrimés !', unite: ['module arrimé', 'modules arrimés'],
      regles: ['Trois modules sont déjà en place. Touche le croisement où arrimer le quatrième, pour que <strong>ABCD</strong> soit un <strong>parallélogramme</strong>.', 'Les côtés opposés sont parallèles et de même longueur : c’est deux fois le <strong>même déplacement</strong>. Attention à l’ordre des lettres !'],
      tour(api) {
        if (!sac.length) sac = [...shuffle([0, 1, 2, 3]), 3, 3, 3, 3];
        const k = sac.pop(), P = X.quatre(W - 1, H - 1).map(p => p.map(x => x + 1)) /* jamais sur les axes : les nombres restent lisibles */, bon = P[k], n = L[k], zone = h('div', { class: 'sp-zone sp-repere' });
        /* le sommet cherché se rejoint depuis v comme p se rejoint depuis o : de o à p, puis de v à X */
        const o = (k + 2) % 4, p = (k + 3) % 4, v = (k + 1) % 4, dep = X.chemin(P[o], P[p]);
        let essais = 0, fait = false;
        const q = `Place $${n}$ pour que $ABCD$ soit un parallélogramme.`;
        api.info.innerHTML = 'Touche un croisement du quadrillage.';
        function dessiner(rate) {
          const G = X.repere(W, H, { eau: '#f3f6ff' }), suite = [1, 2, 3].map(i => (k + i) % 4);
          if (fait) G.poly(P, { c: VERT, fill: '#b2f2bb99' });
          else { G.seg(P[suite[0]], P[suite[1]], { c: BLEU, w: 5 }).seg(P[suite[1]], P[suite[2]], { c: BLEU, w: 5 }); if (rate) G.seg(P[suite[2]], rate, { c: ROUGE, w: 3.5, dash: true }).seg(rate, P[suite[0]], { c: ROUGE, w: 3.5, dash: true }); }
          if (essais || fait) { G.fleche(P[o], P[p], { c: ORANGE }); if (fait) G.fleche(P[v], bon, { c: ORANGE }); }
          if (!fait) for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) G.brut(`<g class="sp-noeud" data-p="${i},${j}" role="button" tabindex="0" aria-label="abscisse ${i}, ordonnée ${j}"><circle cx="${G.X(i)}" cy="${G.Y(j)}" r="17" fill="transparent"/><circle class="sp-point" cx="${G.X(i)}" cy="${G.Y(j)}" r="4.5"/></g>`);
          if (rate) G.point(rate, '', { c: ROUGE });
          suite.forEach(i => G.point(P[i], L[i], { c: BLEU, a: X.dehors(P, P[i]) }));
          if (fait) G.point(bon, n, { c: VERT, a: X.dehors(P, bon) });
          zone.innerHTML = G.svg({ classe: 'sp-grand', aria: 'Trois modules dans un repère' }).replace('role="img"', 'role="group"');
        }
        ecoute(zone, t => {
          if (fait || api.fini()) return;
          const r = t.split(',').map(Number), ok = meme(r, bon);
          if (!ok && P.some(z => !meme(z, bon) && meme(z, r))) { api.info.innerHTML = 'Il y a déjà un module ici.'; return; }
          if (!ok && !essais++) {
            const autre = meme(r, [0, 1].map(i => P[p][i] + P[o][i] - P[v][i])) || meme(r, [0, 1].map(i => P[v][i] + P[o][i] - P[p][i]));
            dessiner(r);
            return api.essai(T(`${autre ? 'Attention au sens et à l’ordre des lettres. ' : ''}De $${L[o]}$ à $${L[p]}$ : ${dep}. Fais le même déplacement depuis $${L[v]}$.`));
          }
          fait = true; dessiner();
          const why = T(`De $${L[o]}$ à $${L[p]}$, puis de $${L[v]}$ à $${n}$ : ${dep}. On obtient $${n}$${xy(bon)}.`);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'sp-question', html: T(q) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sp-module'] = mount;
})(window.MJ);
