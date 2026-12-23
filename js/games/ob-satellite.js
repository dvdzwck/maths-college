/* Mini-jeu « Le satellite du milieu » (6e · points et droites, milieu d'un segment).
   Sur une droite graduée en centimètres (sans nombres), on place le milieu I de [AB], l'extrémité B quand I est connu,
   ou le milieu d'un demi-segment. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  let W = 640, H = 270, N = 14;
  const PAS = 42;

  /* positions en graduations (0 à N) ; bon : la graduation à toucher */
  function tirer(type) {
    const { lettres } = MJ.Ciel, [a, b, i, m] = [...lettres(2), 'I', 'J'];
    for (;;) {
      const d = type === 'quart' ? pick([2, 4, 6]) : rand(2, N > 10 ? 6 : 5), s = pick([1, -1]), A = rand(0, N), I = A + s * d, B = A + 2 * s * d;
      if (B < 0 || B > N) continue;
      if (type === 'milieu') return { type, place: { [a]: A, [b]: B }, seg: [a, b], cherche: i, bon: I, entre: [a, b], txt: `Place le satellite en $${i}$, le milieu de $[${a}${b}]$.`, pourquoi: `$${a}${b}$ = ${2 * d} cm, donc $${a}${i}$ = $${i}${b}$ = ${2 * d} ÷ 2 = ${d} cm.`, indice: `Compte les graduations de $${a}$ à $${b}$, puis prends la moitié.` };
      if (type === 'bout') return { type, place: { [a]: A, [i]: I }, seg: [a, i], cherche: b, bon: B, entre: [a, b], mil: i, txt: `$${i}$ est le milieu de $[${a}${b}]$. Place le satellite en $${b}$.`, pourquoi: `$${i}${b}$ = $${a}${i}$ = ${d} cm : on reporte la même longueur de l’autre côté de $${i}$.`, indice: `$${b}$ est aussi loin de $${i}$ que $${a}$, mais de l’autre côté.` };
      const [x, X] = pick([[a, A], [b, B]]);
      return { type, place: { [a]: A, [b]: B, [i]: I }, seg: [a, b], cherche: m, bon: (I + X) / 2, entre: [x, i], txt: `$${i}$ est le milieu de $[${a}${b}]$. Place le satellite en $${m}$, le milieu de $[${x}${i}]$.`, pourquoi: `$${x}${i}$ = ${d} cm, donc $${x}${m}$ = ${d} ÷ 2 = ${d / 2} cm.`, indice: `Regarde seulement le segment $[${x}${i}]$ et prends sa moitié.` };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [W, H, N] = [450, 280, 10];   // téléphone : cadre moins large, donc étoiles et lettres plus grandes
    const { fig, T, sur } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ob-stage', titre: 'Le satellite du milieu', bouton: '🛰️ Lancer le satellite', titreFin: 'Tous les satellites sont en place !', unite: ['satellite bien placé', 'satellites bien placés'],
      consigne: 'Touche la graduation où placer le satellite.',
      regles: ['Le <strong>milieu</strong> d’un segment est sur le segment, à <strong>égale distance</strong> des deux extrémités.', 'Une graduation vaut 1 cm. Compte, calcule, puis touche la bonne graduation.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['milieu', 'milieu', 'milieu', 'milieu', 'bout', 'bout', 'bout', 'quart']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'ob-ciel' }), pente = pick([-5, -3, 0, 3, 5]) * Math.PI / 180, u = [Math.cos(pente), Math.sin(pente)], P0 = sur([W / 2, 150], u, -N * PAS / 2), pos = k => sur(P0, u, k * PAS), v = [-u[1], u[0]];
        let essais = 0, fait = false;
        const grads = essai => Array.from({ length: N + 1 }, (_, k) => { const p = pos(k), a = sur(p, v, 11), b = sur(p, v, -11); return `<g ${fait ? '' : `class="ob-grad" data-p="${k}" role="button" tabindex="0" aria-label="graduation ${k + 1}"`}><line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${k === essai ? '#ff6b6b' : '#c5ccff'}" stroke-width="${k === essai ? 7 : 3}" stroke-linecap="round"/>${fait ? '' : `<rect x="${(p[0] - PAS / 2).toFixed(1)}" y="${(p[1] - 50).toFixed(1)}" width="${PAS}" height="100" fill="transparent"/>`}</g>`; }).join('');
        function dessiner(essai) {
          const pts = Object.fromEntries(Object.entries(E.place).map(([n, k]) => [n, pos(k)]));
          if (fait) pts[E.cherche] = pos(E.bon);
          const milieu = fait && (E.type === 'bout' ? E.mil : E.cherche), g = pos(0), c = pos(1), s = pos(E.bon);
          zone.innerHTML = fig({ w: W, h: H, nuit: true, pts, juste: fait ? [E.cherche] : [], traits: [{ t: 's', p: [pos(0), pos(N)], c: '#6673c9', w: 3 }, { t: 's', p: fait && E.type === 'bout' ? E.entre : E.seg, c: 'bleu', w: 6 }],
            marques: fait ? [[E.entre[0], milieu], [milieu, E.entre[1]]] : [], cotes: fait ? [] : [[g, c, '1 cm', -1, 48, 'orange']], aria: 'Une droite graduée tous les centimètres',
            plus: grads(essai) + (fait ? '' : `<path d="M${sur(g, v, 24).map(Math.round).join(' ')} L${sur(c, v, 24).map(Math.round).join(' ')}" stroke="#ffb35c" stroke-width="5" stroke-linecap="round"/>`) + (fait ? `<image class="ob-sat" href="${art.img.satellite}" x="${Math.min(W - 92, Math.max(2, s[0] - 45)).toFixed(1)}" y="${(s[1] - 118).toFixed(1)}" width="90" height="66"/>` : '') });
        }
        MJ.Ciel.ecoute(zone, k => {
          if (fait || api.fini()) return;
          const ok = +k === E.bon;
          if (!ok && !essais++) { dessiner(+k); return api.essai(T(E.indice)); }
          fait = true; dessiner(ok ? null : +k);
          ok ? api.bon(T(E.pourquoi)) : api.faux(T(E.pourquoi));
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'ob-question ob-phrase', html: T(E.txt) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ob-satellite'] = mount;
  MJ.GAMES['ob-satellite'].tirer = tirer;   // pour les vérifications
})(window.MJ);
