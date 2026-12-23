/* Mini-jeu « Le quatrième piquet » (6e · quadrilatères, partie III).
   Trois piquets A, B, C sont plantés dans le sable : on touche le croisement où planter D pour que ABCD soit un rectangle, un losange ou un carré.
   Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, { plan, BLEU, ROUGE, VERT } = MJ.Sym, { tirerGrille } = MJ.Quad;
    const W = innerWidth < 620 ? 8 : 12, H = 7;
    const UN = { rectangle: 'un <strong>rectangle</strong>', losange: 'un <strong>losange</strong>', carre: 'un <strong>carré</strong>' };
    const meme = (p, q) => p[0] === q[0] && p[1] === q[1], d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
    let sac = [];

    function conseil(E, q) {
      const [A, B, C, D] = E.P;
      if ([A, B, C].some(p => meme(p, q))) return 'Il y a déjà un piquet ici.';
      if (E.nat === 'losange') return d2(q, A) === d2(A, B) || d2(q, C) === d2(A, B) ? 'Un seul des nouveaux côtés a la bonne longueur : il en faut <strong>deux</strong>.' : 'Dans un losange, les 4 côtés ont la même longueur. Pour aller de $C$ à $D$, refais le chemin de $B$ à $A$.';
      if (meme(q, [A[0] + B[0] - C[0], A[1] + B[1] - C[1]]) || meme(q, [B[0] + C[0] - A[0], B[1] + C[1] - A[1]])) return 'Les sommets se suivent en tournant : $D$ doit être relié à $C$ et à $A$.';
      return `Il faut un angle droit en $C$ et en $A$. Pour aller de $C$ à $D$, refais le chemin de $B$ à $A$.${E.nat === 'carre' ? ' Les 4 côtés ont la même longueur.' : ''}`;
    }
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'kt-stage', titre: 'Le quatrième piquet', bouton: '🏖️ Planter les piquets', titreFin: 'Toutes les toiles sont tendues !', unite: ['toile tendue', 'toiles tendues'],
      regles: ['Pour faire sécher une toile sur la plage, il faut quatre piquets. Trois sont déjà plantés : <strong>A</strong>, <strong>B</strong> et <strong>C</strong>.', 'Touche le croisement où planter <strong>D</strong> pour que <strong>ABCD</strong> soit la figure demandée. Aide-toi des carreaux.'],
      tour(api) {
        if (!sac.length) sac = [...shuffle([['rectangle', true], ['losange', true], ['carre', true], ['carre', true]]), ...shuffle([['rectangle', false], ['losange', false], ['carre', false], ['losange', false]])];
        const E = tirerGrille(...sac.pop(), W, H), [A, B, C, D] = E.P, zone = h('div', { class: 'kt-zone kt-sable' });
        const q = `Plante $D$ pour que $ABCD$ soit ${UN[E.nat]}.`, m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], dir = p => Math.atan2(p[1] - m[1], p[0] - m[0]) * 180 / Math.PI;
        let essais = 0, fait = false;
        api.info.innerHTML = T(q);
        function dessiner(rate) {
          const G = plan(W, H, { trait: '#dcb56a', M: 36, fs: 22 }), px = L => L.map(p => [G.X(p[0]), G.Y(p[1])]);
          if (fait) G.brut(art.toile(px(E.P), { w: 5 }), 'bas');
          else { G.seg(A, B, { c: BLEU, w: 5 }).seg(B, C, { c: BLEU, w: 5 }); if (rate) G.seg(C, rate, { c: ROUGE, w: 3.5, dash: true }).seg(rate, A, { c: ROUGE, w: 3.5, dash: true }); }
          if (!fait) for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) G.brut(`<g class="kt-noeud" data-p="${i},${j}" role="button" tabindex="0" aria-label="colonne ${i}, ligne ${j}"><circle cx="${G.X(i)}" cy="${G.Y(j)}" r="17" fill="transparent"/><circle class="kt-rond" cx="${G.X(i)}" cy="${G.Y(j)}" r="5"/></g>`);
          if (rate) G.point(rate, '', { c: ROUGE });
          [[A, 'A'], [B, 'B'], [C, 'C']].forEach(([p, n]) => G.point(p, n, { c: BLEU, a: dir(p) }));
          if (fait) G.point(D, 'D', { c: VERT, a: dir(D) });
          zone.innerHTML = G.svg({ classe: 'kt-grand', aria: 'Trois piquets A, B et C sur un quadrillage' }).replace('role="img"', 'role="group"');
        }
        ecoute(zone, t => {
          if (fait || api.fini()) return;
          const p = t.split(',').map(Number), ok = meme(p, D);
          if (!ok && !essais++) { dessiner(p); return api.essai(T(conseil(E, p))); }
          fait = true; dessiner();
          const why = T({ rectangle: `$ABCD$ a 4 angles droits : c’est un rectangle.`, losange: `$ABCD$ a 4 côtés de même longueur : c’est un losange.`, carre: `$ABCD$ a 4 angles droits et 4 côtés de même longueur : c’est un carré.` }[E.nat]);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'kt-question', html: T(q) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['kt-piquet'] = mount;
})(window.MJ);
