/* Mini-jeu « Les lapins du magicien » (6e · distance, cercle et triangles, partie II, distances à deux points).
   Deux lapins sont cachés à x m de A et à y m de B. Les cercles de centre A (bleus) et de centre B (rouges) sont dessinés de mètre en mètre :
   les bons chapeaux sont aux deux intersections. Série de 8 tours sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 480, H = 470, U = 47, D = 6, A = [W / 2 - 3 * U, H / 2], B = [W / 2 + 3 * U, H / 2], RAYONS = [2, 3, 4, 5];
  const PAIRES = RAYONS.flatMap(x => RAYONS.map(y => [x, y])).filter(([x, y]) => x + y > D);
  const place = ([x, y], s) => { const u = (x * x - y * y + D * D) / (2 * D), v = Math.sqrt(x * x - u * u); return [A[0] + u * U, A[1] + s * v * U]; };

  /* bon : [distance à A, distance à B] ; les leurres comprennent la paire inversée quand elle existe */
  function tirer(egal) {
    for (;;) {
      const bon = pick(PAIRES.filter(([x, y]) => (x === y) === egal)), inv = [bon[1], bon[0]];
      const L = [bon, ...(egal ? [] : [inv])], reste = shuffle(PAIRES.filter(p => !L.some(q => q[0] === p[0] && q[1] === p[1])));
      while (L.length < 3) L.push(reste.pop());
      const hauts = L.map(p => place(p, -1));
      if (hauts.some((p, i) => hauts.some((q, j) => j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 54))) continue;
      return { bon, chapeaux: shuffle(L.flatMap((p, i) => [-1, 1].map(s => ({ p: place(p, s), d: p, bon: i === 0 })))), egal };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, { cercle, COUL } = MJ.Cirq;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'cq-stage', titre: 'Les lapins du magicien', bouton: '🎩 Abracadabra !', titreFin: 'Tous les lapins sont retrouvés !', unite: ['tour réussi', 'tours réussis'],
      consigne: 'Trouve les deux chapeaux.',
      regles: ['Deux lapins se cachent à la bonne distance de <strong>A</strong> <em>et</em> de <strong>B</strong>.', 'Suis le bon cercle bleu (centre A), puis le bon cercle rouge (centre B) : les chapeaux sont là où ils se <strong>coupent</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle([false, false, false, false, false, false, true, true]);
        const E = tirer(sac.pop()), [x, y] = E.bon, zone = h('div', { class: 'cq-tapis' }), leves = new Set();
        let essais = 0, fait = false, faux = null;
        const txt = E.egal ? `Triangle $ABM$ isocèle en $M$ : <b class="cq-bleu">$AM$ = ${x} m</b> et <b class="cq-rouge">$BM$ = ${y} m</b>. Où peut être $M$ ?` : `Les lapins sont à <b class="cq-bleu">${x} m de $A$</b> et à <b class="cq-rouge">${y} m de $B$</b>. Trouve les deux !`;
        function dessiner() {
          const fort = (r, bon) => (fait && r === bon ? { w: 6 } : fait ? { w: 1.6 } : { w: 2.6 });
          const cercles = RAYONS.flatMap(r => [Object.assign({ c: A, r: r * U, col: 'bleu' }, fort(r, x)), Object.assign({ c: B, r: r * U, col: 'rouge' }, fort(r, y))]);
          const nb = RAYONS.map(r => `<text x="${A[0] + r * U}" y="${A[1] - 9}" text-anchor="middle" font-size="18" class="ob-mes" fill="${COUL.bleu}" stroke="#fffaf0" stroke-width="6">${r}</text><text x="${B[0] - r * U}" y="${B[1] + 23}" text-anchor="middle" font-size="18" class="ob-mes" fill="${COUL.rouge}" stroke="#fffaf0" stroke-width="6">${r}</text>`).join('');
          const ch = E.chapeaux.map((c, i) => {
            const ouvert = leves.has(i) || (fait && c.bon), [u, v] = c.p;
            return `<g class="cq-chapeau${ouvert ? ' cq-ok' : i === faux ? ' cq-ko' : ''}" ${fait || leves.has(i) ? '' : `data-p="${i}" role="button" tabindex="0" aria-label="chapeau à ${c.d[0]} mètres de A et ${c.d[1]} mètres de B"`}><circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="25"/><image href="${art.img[ouvert ? 'lapin' : 'haut']}" x="${(u - 20).toFixed(1)}" y="${(v - (ouvert ? 26 : 17)).toFixed(1)}" width="40" height="${ouvert ? 46 : 34}"/></g>`;
          }).join('');
          zone.innerHTML = cercle({ w: W, h: H, fs: 26, fond: false, classe: 'cq-fig', cercles, pts: { A, B }, traits: [{ t: 's', p: ['A', 'B'], c: COUL.ink }].concat(fait ? E.chapeaux.filter(c => c.bon).flatMap(c => [{ t: 's', p: [A, c.p], c: 'bleu', w: 4, dash: true }, { t: 's', p: [B, c.p], c: 'rouge', w: 4, dash: true }]) : []), plus: nb + ch, aria: 'Des cercles de centre A et de centre B, de rayons 2, 3, 4 et 5 mètres, et six chapeaux' });
        }
        ecoute(zone, k => {
          if (fait || api.fini()) return;
          const c = E.chapeaux[+k];
          faux = null;
          const why = `Les cercles de centre $A$ (rayon ${x} m) et de centre $B$ (rayon ${y} m) se coupent en deux points.`;
          if (c.bon) {
            leves.add(+k);
            if (leves.size < 2) { MJ.U.sound('pop'); dessiner(); api.info.innerHTML = 'Un lapin ! Où est l’autre ? Les deux cercles se coupent encore une fois.'; return; }
            fait = true; dessiner(); api.bon(T(why)); return api.continuer();
          }
          faux = +k;
          if (!essais++) { dessiner(); return api.essai(T(`Ce chapeau est à ${c.d[0]} m de $A$ et à ${c.d[1]} m de $B$.`)); }
          fait = true; dessiner(); api.faux(T(why)); api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'cq-question', html: T(txt) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cq-lapins'] = mount;
  MJ.GAMES['cq-lapins'].tirer = tirer;   // pour les vérifications
})(window.MJ);
