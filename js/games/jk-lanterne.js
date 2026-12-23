/* Mini-jeu « La lanterne du milieu » (5e · symétries, partie II : retrouver le centre).
   Deux massifs symétriques par rapport à un point : place la lanterne sur ce point O.
   Un coup de pouce nomme les sommets et leurs symétriques. Série de 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;
  const { plan, sym, memePoint, BLEU, ROUGE, INK } = MJ.Sym;
  const W = 14, H = 8;
  const FORMES = [[[0, 0], [3, 0], [0, 2]], [[0, 0], [3, 1], [1, 3]], [[0, 0], [4, 0], [1, 2]], [[0, 0], [3, 0], [3, 2], [1, 2]], [[0, 0], [2, 0], [3, 2], [0, 3]], [[1, 0], [3, 1], [0, 3]], [[0, 0], [2, 1], [3, 3], [0, 2]]];

  function tirer() {
    for (;;) {
      const f = pick(FORMES), fx = pick([1, -1]), fy = pick([1, -1]), dx = rand(0, W), dy = rand(0, H), O = [rand(4, W - 4), rand(2, H - 2)];
      const P = f.map(([x, y]) => [dx + fx * x, dy + fy * y]), Q = P.map(p => sym(p, { type: 'centre', O }));
      if (![...P, ...Q].every(p => p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H)) continue;
      const b = (L, k) => [Math.min(...L.map(p => p[k])), Math.max(...L.map(p => p[k]))], [a1, a2] = b(P, 0), [b1, b2] = b(Q, 0), [c1, c2] = b(P, 1), [d1, d2] = b(Q, 1);
      if (!(a2 < b1 || b2 < a1 || c2 < d1 || d2 < c1)) continue;   // les deux figures ne se touchent pas
      return { O, P, Q };
    }
  }
  function dessin(art, E, o = {}) {
    const G = plan(W, H, { K: 38, M: 30, fs: 24, eau: '#e4f0cd', trait: '#b7cf96' }), N = ['A', 'B', 'C', 'D'].slice(0, E.P.length), lie = (i, w = 2.5) => G.seg(E.P[i], E.Q[i], { c: INK, w, dash: true });
    G.poly(E.P, { noms: N }).poly(E.Q, { c: ROUGE, noms: o.noms ? N.map(x => x + '′') : null });
    (o.liens || []).forEach(i => lie(i));
    if (o.essai) G.brut(`<path d="M${G.X(o.essai[0]) - 10} ${G.Y(o.essai[1]) - 10} l20 20 m0 -20 l-20 20" stroke="${ROUGE}" stroke-width="6" stroke-linecap="round" opacity=".75"/>`);
    if (o.fini) G.brut(`<circle class="jk-halo" cx="${G.X(E.O[0])}" cy="${G.Y(E.O[1])}" r="42" fill="#ffd43b" opacity=".6"/>`).img(art.img.lampion, E.O, 46).texte([E.O[0] + .95, E.O[1]], 'O', ROUGE, 'cf-nom');
    else for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) if (![...E.P, ...E.Q].some(p => memePoint(p, [i, j]))) G.brut(`<circle class="jk-noeud" data-x="${i}" data-y="${j}" cx="${G.X(i)}" cy="${G.Y(j)}" r="18"/>`);
    return G.svg({ classe: 'jk-grand', aria: 'Deux figures symétriques par rapport à un point, sur un quadrillage' });
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'jk-stage', titre: 'La lanterne du milieu', bouton: '🏮 Allumer les lanternes',
      consigne: 'Touche le centre de la symétrie.', unite: ['lanterne allumée', 'lanternes allumées'],
      regles: ['Le massif rouge est le symétrique du massif bleu par rapport à un point O. <strong>Où est O ?</strong>', 'Relie dans ta tête un sommet et son symétrique : O est au <strong>milieu</strong>. Attention, la figure a fait un demi-tour !'],
      tour(api) {
        const E = tirer(), sol = h('div', { class: 'jk-plan' });
        let fait = false;
        const aide = h('button', { class: 'btn ghost', type: 'button' }, '💡 Coup de pouce : nommer les sommets');
        sol.innerHTML = dessin(art, E);
        aide.addEventListener('click', () => {
          if (fait) return;
          aide.disabled = true; sol.innerHTML = dessin(art, E, { noms: true });
          api.info.textContent = 'O est le milieu de [AA′], et aussi celui de [BB′].';
        });
        sol.addEventListener('click', e => {
          const c = e.target.closest('.jk-noeud');
          if (!c || fait || api.fini()) return;
          fait = true; aide.disabled = true;
          const p = [+c.dataset.x, +c.dataset.y], ok = memePoint(p, E.O);
          sol.innerHTML = dessin(art, E, { fini: true, noms: true, liens: E.P.map((_, i) => i), essai: ok ? null : p });
          const why = 'O est le milieu de [AA′], de [BB′] et de [CC′] : tous ces segments s’y croisent.';
          if (ok) api.bon(why); else api.faux(why);
          api.plus(ok ? 2400 : 4600, () => this.tour(api));
        });
        api.info.textContent = 'Touche le centre de la symétrie.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'jk-ordre', html: 'Place la lanterne au <strong>centre de symétrie O</strong> des deux massifs.' }), sol, h('div', { class: 'jk-centre' }, aide));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jk-lanterne'] = mount;
  MJ.GAMES['jk-lanterne'].tirer = tirer;   // pour les vérifications
})(window.MJ);
