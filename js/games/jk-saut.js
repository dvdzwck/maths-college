/* Mini-jeu « Le saut de la grenouille » (5e · symétries, parties I et II).
   Une grenouille est au point A d'un quadrillage : elle saute sur son symétrique par rapport au point O ou à la droite (d).
   Après la réponse, le demi-tour (ou le pliage) est montré. Série de 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, rand, shuffle } = MJ.U;
  const { plan, sym, memePoint, depl, BLEU, ROUGE, VERT } = MJ.Sym;
  const W = 12, H = 8;

  function tirer(type) {
    for (;;) {
      const s = { type, O: [rand(3, W - 3), rand(2, H - 2)], x: rand(4, W - 4), y: rand(3, H - 3) }, A = [rand(0, W), rand(0, H)], B = sym(A, s);
      if (B[0] < 0 || B[0] > W || B[1] < 0 || B[1] > H) continue;
      const d = Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]);
      if (d < 4 || (type === 'centre' && (A[0] === s.O[0] || A[1] === s.O[1]) && Math.random() < .8)) continue;
      return { s, A, B };
    }
  }
  function dessin(art, { s, A, B }, o = {}) {
    const G = plan(W, H, { K: 40, M: 26, fs: 25, eau: '#bfe9ea', trait: '#7cc3c7' }), feuille = (p, c) => G.brut(`<ellipse cx="${G.X(p[0])}" cy="${G.Y(p[1])}" rx="20" ry="16" fill="${c}" stroke="#1f3a3d" stroke-width="2.5"/>`, 'bas');
    feuille(A, '#7bc17a');
    if (o.fini) feuille(B, '#a9e08a');
    if (s.type === 'centre') G.croix(s.O, 'O', { a: 315 }); else G.axe(s);
    if (o.fini) {
      if (s.type === 'centre') G.trajet(A, s.O, { c: BLEU }).trajet(s.O, B, { c: VERT });
      else { const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; G.seg(A, B, { c: BLEU, dash: true }).traits(A, m).traits(m, B).droit(m, s.type === 'diag' ? 45 : 0); }
      if (o.essai) G.brut(`<path d="M${G.X(o.essai[0]) - 11} ${G.Y(o.essai[1]) - 11} l22 22 m0 -22 l-22 22" stroke="${ROUGE}" stroke-width="6" stroke-linecap="round" opacity=".75"/>`);
      const t = 44, x0 = G.X(A[0]) - t / 2, y0 = G.Y(A[1]) - t / 2, im = `<image href="${art.img.grenouille}" x="${x0}" y="${y0}" width="${t}" height="${t}"`;
      if (s.type === 'centre') G.brut(`<g transform="rotate(180 ${G.X(s.O[0])} ${G.Y(s.O[1])})">${im}/><animateTransform attributeName="transform" type="rotate" from="0 ${G.X(s.O[0])} ${G.Y(s.O[1])}" to="180 ${G.X(s.O[0])} ${G.Y(s.O[1])}" dur="1.1s" begin="indefinite" class="jk-anim"/></g>`);
      else G.brut(`<g transform="translate(${G.X(B[0]) - G.X(A[0])} ${G.Y(B[1]) - G.Y(A[1])})">${im}/><animateTransform attributeName="transform" type="translate" from="0 0" to="${G.X(B[0]) - G.X(A[0])} ${G.Y(B[1]) - G.Y(A[1])}" dur=".8s" begin="indefinite" class="jk-anim"/></g>`);
      G.texte([B[0] + (B[0] > W - 1 ? -.75 : .75), B[1] + (B[1] > H - 1 ? -.55 : .55)], 'A′', ROUGE, 'cf-nom');
    } else {
      G.img(art.img.grenouille, A, 44);
      for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) if (!memePoint([i, j], A)) G.brut(`<circle class="jk-noeud" data-x="${i}" data-y="${j}" cx="${G.X(i)}" cy="${G.Y(j)}" r="19"/>`);
    }
    G.texte([A[0] + (A[0] > W - 1 ? -.75 : .75), A[1] + (A[1] > H - 1 ? -.55 : .55)], 'A', BLEU, 'cf-nom');
    return G.svg({ classe: 'jk-grand', aria: `Une grenouille au point A sur un quadrillage, ${s.type === 'centre' ? 'et le point O' : 'et la droite (d)'}` });
  }
  const pourquoi = ({ s, A, B }) => {
    if (s.type === 'centre') return `De A à O : ${depl(s.O[0] - A[0], s.O[1] - A[1])}. On refait le même déplacement à partir de O.`;
    if (s.type === 'diag') return '(d) passe par les diagonales des carreaux : c’est la médiatrice de [AA′].';
    const n = Math.abs(s.type === 'vert' ? s.x - A[0] : s.y - A[1]);
    return `A est à ${n} carreau${n > 1 ? 'x' : ''} de (d) : A′ aussi, juste en face, de l’autre côté.`;
  };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'jk-stage', titre: 'Le saut de la grenouille', bouton: '🐸 Hop, au bassin !',
      consigne: 'Touche le point où la grenouille doit sauter.', unite: ['saut réussi', 'sauts réussis'],
      regles: ['La grenouille est au point A. Elle doit sauter exactement sur son <strong>symétrique</strong> A′.', 'Lis bien la consigne : par rapport au <strong>point O</strong> (demi-tour) ou à la <strong>droite (d)</strong> (pliage) ?'],
      tour(api) {
        if (!sac.length) sac = shuffle(['centre', 'centre', 'centre', 'centre', 'centre', 'vert', 'horiz', 'diag']);
        const E = tirer(sac.pop()), eau = h('div', { class: 'jk-plan' });
        let fait = false;
        eau.innerHTML = dessin(art, E);
        eau.addEventListener('click', e => {
          const c = e.target.closest('.jk-noeud');
          if (!c || fait || api.fini()) return;
          fait = true;
          const p = [+c.dataset.x, +c.dataset.y], ok = memePoint(p, E.B);
          eau.innerHTML = dessin(art, E, { fini: true, essai: ok ? null : p });
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) eau.querySelectorAll('.jk-anim').forEach(a => a.beginElement && a.beginElement());
          if (ok) api.bon(pourquoi(E)); else api.faux(pourquoi(E));
          api.plus(ok ? 2600 : 5000, () => this.tour(api));
        });
        api.info.textContent = 'Touche le point où la grenouille doit sauter.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'jk-ordre', html: `Saute sur le symétrique de A par rapport <strong>${E.s.type === 'centre' ? 'au point O' : 'à la droite (d)'}</strong>.` }), eau);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jk-saut'] = mount;
  MJ.GAMES['jk-saut'].tirer = tirer;   // pour les vérifications
})(window.MJ);
