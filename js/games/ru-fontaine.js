/* Mini-jeu « La fontaine des trois fleurs » (5e · triangles, partie III : médiatrices et cercle circonscrit).
   Trois fleurs A, B et C sur un quadrillage : place la fontaine à égale distance des trois (centre du cercle circonscrit).
   Un coup de pouce trace une médiatrice. Série de 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { BLEU, ROUGE, INK } = MJ.Angl;
  const NX = 14, NY = 10, K = 40, M = 30;
  const X = x => M + x * K, Y = y => M + (NY - y) * K;
  const VECT = [[[3, 4], [4, 3], [5, 0], [0, 5]], [[1, 3], [3, 1]], [[2, 3], [3, 2]], [[1, 4], [4, 1]], [[2, 4], [4, 2]]]
    .map(L => { const s = new Set(); L.forEach(([x, y]) => [1, -1].forEach(i => [1, -1].forEach(j => s.add([x * i || 0, y * j || 0].join())))); return [...s].map(t => t.split(',').map(Number)); });

  function tirer(rect) {
    for (;;) {
      const L = pick(VECT), r = Math.max(...L.flat().map(Math.abs)), P = shuffle(L).slice(0, 3);
      const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
      const C = [[P[0], P[1]], [P[1], P[2]], [P[2], P[0]]];
      if (C.some(([p, q]) => d(p, q) < 2.5) || !C.some(([p, q]) => p[0] === q[0] || p[1] === q[1])) continue;   // un côté horizontal ou vertical, pour raisonner facilement
      if (C.some(([p, q]) => p[0] === -q[0] && p[1] === -q[1]) !== rect) continue;
      const O = [rand(r + 1, NX - r - 1), rand(r, NY - r)];
      return { O, P: P.map(p => [p[0] + O[0], p[1] + O[1]]) };
    }
  }
  /* Médiatrice de [pq], coupée au cadre */
  function mediatrice(p, q) {
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = [-(q[1] - p[1]), q[0] - p[0]];
    const e = Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI;
    const code = `<path d="M10 0 v-10 h-10" transform="translate(${X(m[0])} ${Y(m[1])}) rotate(${e})" fill="none" stroke="${BLEU}" stroke-width="2.5"/>`;
    return `<line x1="${X(m[0] - u[0] * 20)}" y1="${Y(m[1] - u[1] * 20)}" x2="${X(m[0] + u[0] * 20)}" y2="${Y(m[1] + u[1] * 20)}" stroke="${BLEU}" stroke-width="3.5"/>${code}`;
  }

  function dessin(art, E, o = {}) {
    const W = NX * K + 2 * M, H = NY * K + 2 * M, l = (p, q, c, w, d = '') => `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" stroke="${c}" stroke-width="${w}" ${d}/>`;
    let s = `<svg class="ru-pre" viewBox="0 0 ${W} ${H}" role="img" aria-label="Un quadrillage avec trois fleurs A, B et C"><rect width="${W}" height="${H}" fill="#d9f0c1"/>`;
    for (let i = 0; i <= NX; i++) s += l([i, 0], [i, NY], '#a9cf85', 1.5);
    for (let j = 0; j <= NY; j++) s += l([0, j], [NX, j], '#a9cf85', 1.5);
    s += `<polygon points="${E.P.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="#ffc93c44" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    (o.med || []).forEach(([i, j]) => { s += mediatrice(E.P[i], E.P[j]); });
    if (o.cercle) s += `<circle cx="${X(E.O[0])}" cy="${Y(E.O[1])}" r="${Math.hypot(E.P[0][0] - E.O[0], E.P[0][1] - E.O[1]) * K}" fill="none" stroke="#1c7ed6" stroke-width="4"/>` + E.P.map(p => l(E.O, p, '#1c7ed6', 3, 'stroke-dasharray="8 6"')).join('');
    if (o.essai) s += E.P.map(p => l(o.essai, p, ROUGE, 2.5, 'stroke-dasharray="5 5"')).join('') + `<circle cx="${X(o.essai[0])}" cy="${Y(o.essai[1])}" r="9" fill="${ROUGE}"/>`;
    E.P.forEach((p, i) => {
      const G = [0, 1].map(k => (E.P[0][k] + E.P[1][k] + E.P[2][k]) / 3), a = Math.atan2(p[1] - G[1], p[0] - G[0]);
      let lx = X(p[0]) + Math.cos(a) * 30, ly = Y(p[1]) - Math.sin(a) * 30;
      if (lx < 12 || lx > W - 12) lx = X(p[0]); if (ly < 14 || ly > H - 14) { ly = Y(p[1]) + 8; lx = X(p[0]) + (Math.cos(a) < 0 ? -30 : 30); }
      s += `<image href="${art.img.tournesol}" x="${X(p[0]) - 18}" y="${Y(p[1]) - 18}" width="36" height="36"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="${ROUGE}"/><text x="${lx}" y="${ly + 8}" text-anchor="middle" font-size="25" class="cf-nom ru-lettre">${'ABC'[i]}</text>`;
    });
    if (o.cercle) s += `<path d="M0 -20 q19 22 0 34 q-19 -12 0 -34" transform="translate(${X(E.O[0])} ${Y(E.O[1])})" fill="#4dabf7" stroke="${INK}" stroke-width="3"/>`;
    if (!o.fini) for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) if (!E.P.some(p => p[0] === i && p[1] === j)) s += `<circle class="ru-noeud" data-x="${i}" data-y="${j}" cx="${X(i)}" cy="${Y(j)}" r="19"/>`;
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ru-stage', titre: 'La fontaine des trois fleurs', bouton: '⛲ Au jardin !',
      consigne: 'Touche le point du quadrillage à égale distance de A, B et C.', unite: ['fontaine bien placée', 'fontaines bien placées'],
      regles: ['Place la fontaine à <strong>égale distance des trois fleurs</strong>, sur un point du quadrillage.', 'Pense aux <strong>médiatrices</strong> des côtés : celle d’un côté horizontal ou vertical se voit tout de suite ! Le coup de pouce en trace une autre.'],
      tour(api) {
        const E = tirer(n++ % 4 === 2);
        let fait = false, med = [];
        const pre = h('div', { class: 'ru-plan ru-plan-pre' });
        const PAIRES = [[0, 1], [1, 2], [2, 0]], droite = ([i, j]) => E.P[i][0] === E.P[j][0] || E.P[i][1] === E.P[j][1];
        const maj = o => { pre.innerHTML = dessin(art, E, { med, ...o }); };
        const aide = h('button', { class: 'btn ghost', type: 'button' }, '💡 Coup de pouce : tracer une médiatrice');
        aide.addEventListener('click', () => {
          if (fait) return;
          const p = PAIRES.find(q => !droite(q)) || PAIRES[0];
          med = [p]; aide.disabled = true; maj();
          api.info.innerHTML = `Voici la médiatrice de [${'ABC'[p[0]]}${'ABC'[p[1]]}]. Trouves-en une deuxième : la fontaine est à leur intersection.`;
        });
        pre.addEventListener('click', e => {
          const c = e.target.closest('.ru-noeud');
          if (!c || fait || api.fini()) return;
          fait = true; aide.disabled = true;
          const p = [+c.dataset.x, +c.dataset.y], ok = p[0] === E.O[0] && p[1] === E.O[1];
          med = PAIRES.slice(0, 2);
          maj({ fini: true, cercle: true, essai: ok ? null : p });
          const rect = PAIRES.some(([i, j]) => E.P[i][0] + E.P[j][0] === 2 * E.O[0] && E.P[i][1] + E.P[j][1] === 2 * E.O[1]);
          const why = `C’est l’intersection des médiatrices, centre du cercle circonscrit.${rect ? ' Le triangle est rectangle : c’est le milieu de l’hypoténuse.' : ''}`;
          if (ok) api.bon(why); else api.faux('Les trois distances en rouge ne sont pas égales. ' + why);
          api.plus(ok ? 2600 : 4600, () => this.tour(api));
        });
        maj();
        api.info.textContent = 'Touche le point du quadrillage à égale distance de A, B et C.';
        api.stage.innerHTML = '';
        api.stage.append(pre, h('div', { class: 'ru-centre' }, aide));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ru-fontaine'] = mount;
  MJ.GAMES['ru-fontaine'].tirer = tirer;   // pour les vérifications
})(window.MJ);
