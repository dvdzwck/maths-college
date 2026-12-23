/* Mini-jeu « La danse en miroir » (6e · symétrie axiale, partie II).
   Un danseur masqué est au point A : on touche le croisement où danse son partenaire A′, symétrique de A par rapport à (d).
   Axe vertical, horizontal, en diagonale, ou point A sur l'axe. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, shuffle } = MJ.U;
  const H = 7;

  function tirer(type, W = 12) {
    const { sym, memePoint } = MJ.Sym, { dans, ecart } = MJ.Carn;
    const sur = type === 'sur';
    for (;;) {
      const t = sur ? shuffle(['vert', 'horiz'])[0] : type, s = t === 'vert' ? { type: t, x: rand(3, W - 3) } : t === 'horiz' ? { type: t, y: rand(2, H - 2) } : { type: t, O: [rand(0, W - H), 0] };
      const A = [rand(0, W), rand(0, H - 1)], B = sym(A, s), d = ecart(A, s);
      if (!dans(B, W, H - 1) || (sur ? d !== 0 : d < 1) || (!sur && memePoint(A, B))) continue;
      return { type, s, A, B, d };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, { plan, sym, memePoint, BLEU, ROUGE, VERT } = MJ.Sym, { ecart, dire } = MJ.Carn;
    const W = innerWidth < 620 ? 8 : 12;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ca-stage', titre: 'La danse en miroir', bouton: '💃 Entrer dans la danse', titreFin: 'Le bal est réussi !', unite: ['pas de danse réussi', 'pas de danse réussis'],
      consigne: T('Touche le croisement où danse $A′$, le symétrique de $A$ par rapport à $(d)$.'),
      regles: ['Deux danseurs masqués font les mêmes pas en miroir : <strong>A′</strong> est le symétrique de <strong>A</strong> par rapport à <strong>(d)</strong>.', 'Compte les carreaux : <strong>même distance</strong>, juste en face, <strong>de l’autre côté</strong> de l’axe. Si l’axe est en diagonale, suis les diagonales des carreaux.'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['diag', 'diag', 'sur', 'horiz']), ...shuffle(['vert', 'vert', 'horiz', 'vert'])];   // on commence par les plus simples
        const E = tirer(sac.pop(), W), zone = h('div', { class: 'ca-zone' });
        let essais = 0, fait = false;
        function dessiner(rate) {
          const G = plan(W, H, { trait: '#d9c5e6', M: 34, fs: 20 }).axe(E.s), meme = memePoint(E.A, E.B);
          const danse = p => G.img(art.img.loup, [p[0], p[1] + .62], 40);
          if (rate) G.seg(E.A, rate, { c: ROUGE, w: 3, dash: true }).brut(`<circle cx="${G.X(rate[0])}" cy="${G.Y(rate[1])}" r="8" fill="${ROUGE}" stroke="#fff" stroke-width="2.5"/>`);
          if (fait && !meme) { G.seg(E.A, E.B, { c: VERT, w: 3.5, dash: true }); }
          danse(E.A);
          if (fait && !meme) { danse(E.B); G.point(E.B, 'A′', { c: VERT, a: 285 }); }
          G.point(E.A, fait && meme ? 'A = A′' : 'A', { c: BLEU, a: fait && meme ? (E.A[0] > W / 2 ? 218 : 322) : 255 });
          if (!fait) for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) G.brut(`<g class="ca-noeud" data-p="${i},${j}" role="button" tabindex="0" aria-label="colonne ${i}, ligne ${j}"><circle cx="${G.X(i)}" cy="${G.Y(j)}" r="6"/><circle cx="${G.X(i)}" cy="${G.Y(j)}" r="15" fill="transparent" stroke="none"/></g>`);
          zone.innerHTML = G.svg({ classe: 'ca-grand', aria: 'Le point A et l’axe (d) sur un quadrillage' }).replace('role="img"', 'role="group"');
        }
        const conseil = q => {
          if (E.d === 0) return '$A$ est sur l’axe : bouge-t-il quand on plie ?';
          if (memePoint(q, E.A)) return 'C’est le point $A$ lui-même. Son symétrique est de l’autre côté de l’axe.';
          if (ecart(q, E.s) === 0) return 'Ce point est sur l’axe : va plus loin, de l’autre côté.';
          if (ecart(sym(q, E.s), E.s) === E.d && ecart(q, E.s) === E.d) return 'La distance est bonne, mais ce point n’est pas juste en face de $A$.';
          return E.s.type === 'diag' ? 'Suis les diagonales des carreaux pour traverser l’axe à angle droit.' : `$A$ est à ${dire(E.d, E.s)} de $(d)$. Compte autant de l’autre côté, juste en face.`;
        };
        ecoute(zone, t => {
          if (fait || api.fini()) return;
          const q = t.split(',').map(Number), ok = memePoint(q, E.B);
          if (!ok && !essais++) { dessiner(q); return api.essai(T(conseil(q))); }
          fait = true; dessiner(ok ? null : q);
          const why = T(E.d === 0 ? '$A$ est sur l’axe : il est son propre symétrique.' : `$A$ et $A′$ sont à ${dire(E.d, E.s)} de $(d)$, juste en face l’un de l’autre.`);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ca-pas'] = mount;
  MJ.GAMES['ca-pas'].tirer = tirer;   // pour les vérifications
})(window.MJ);
