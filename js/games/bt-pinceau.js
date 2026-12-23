/* Mini-jeu « Le pinceau de Rabot » (5e · espace, partie I : sommets, arêtes et faces).
   On fait tourner le solide et on peint ses sommets, ses arêtes ou ses faces pour ne pas en oublier, puis on donne leur nombre.
   Série de 8 solides, sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const reg = (n, r, a0 = .3) => Array.from({ length: n }, (_, i) => [r * Math.cos(a0 + 2 * Math.PI * i / n), r * Math.sin(a0 + 2 * Math.PI * i / n)]);
  const SOLIDES = [
    { nom: 'un pavé droit', n: 4, prisme: true, base: [[-1.3, -.8], [1.3, -.8], [1.3, .8], [-1.3, .8]], h: 1.5 },
    { nom: 'un prisme à base triangulaire', n: 3, prisme: true, base: reg(3, 1.25), h: 1.9 },
    { nom: 'un prisme à base pentagonale', n: 5, prisme: true, base: reg(5, 1.2), h: 1.7 },
    { nom: 'un prisme à base hexagonale', n: 6, prisme: true, base: reg(6, 1.25), h: 1.5 },
    { nom: 'une pyramide à base carrée', n: 4, base: reg(4, 1.5), h: 2.1 },
    { nom: 'une pyramide à base triangulaire', n: 3, base: reg(3, 1.5), h: 2 }
  ];
  const COMPTE = { sommets: s => (s.prisme ? 2 * s.n : s.n + 1), 'arêtes': s => (s.prisme ? 3 * s.n : 2 * s.n), faces: s => s.n + (s.prisme ? 2 : 1) };
  /* D'où vient le nombre, sur ce solide */
  const POURQUOI = {
    sommets: s => (s.prisme ? `${s.n} en bas et ${s.n} en haut` : `${s.n} en bas et 1 en haut`),
    'arêtes': s => (s.prisme ? `${s.n} en bas, ${s.n} en haut et ${s.n} sur les côtés` : `${s.n} en bas et ${s.n} qui montent vers le sommet`),
    faces: s => (s.prisme ? `2 bases et ${s.n} faces latérales` : `1 base et ${s.n} faces latérales`)
  };

  /* Sommets centrés sur l'origine ; faces : listes de sommets ; arêtes : paires */
  function construire(s) {
    const { n } = s, bas = s.base.map(([x, z]) => [x, -s.h / 2, z]), V = s.prisme ? [...bas, ...s.base.map(([x, z]) => [x, s.h / 2, z])] : [...bas, [0, s.h / 2, 0]];
    const I = [...Array(n).keys()], suiv = i => (i + 1) % n;
    return {
      V,
      F: [I, ...(s.prisme ? [I.map(i => n + i)] : []), ...I.map(i => (s.prisme ? [i, suiv(i), n + suiv(i), n + i] : [i, suiv(i), n]))],
      A: [...I.map(i => [i, suiv(i)]), ...(s.prisme ? I.map(i => [n + i, n + suiv(i)]) : []), ...I.map(i => [i, s.prisme ? n + i : n])]
    };
  }

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Le pinceau de Rabot', bouton: '🖌️ Prendre le pinceau', titreFin: 'La peinture est sèche !', unite: ['solide bien compté', 'solides bien comptés'],
      consigne: 'Tourne le solide, peins, puis compte.',
      regles: ['Rabot veut savoir combien ce solide a de <strong>sommets</strong>, d’<strong>arêtes</strong> ou de <strong>faces</strong>.', 'Touche-les pour les peindre. Fais glisser le solide pour le tourner : certains éléments se cachent derrière !'],
      tour(api) {
        if (!liste.length) {
          const q = shuffle(['sommets', 'arêtes', 'faces', 'sommets', 'arêtes', 'faces', 'faces', 'arêtes']), s = [...shuffle(SOLIDES), ...shuffle(SOLIDES)];
          liste = q.map((quoi, i) => [quoi, s[i]]);
        }
        const [quoi, sol] = liste.pop(), { V, F, A } = construire(sol), bon = COMPTE[quoi](sol), peints = new Set();
        let lacet = -.5, tangage = .45, fini = false, geste = null;
        const plan = h('div', { class: 'rj-plan bt-atelier' });
        function dessiner() {
          const cl = Math.cos(lacet), sl = Math.sin(lacet), ct = Math.cos(tangage), st = Math.sin(tangage);
          const P = V.map(([x, y, z]) => { const X = x * cl + z * sl, Z = -x * sl + z * cl; return [X * 72, -(y * ct + Z * st) * 72, Z * ct - y * st]; });   // profondeur : négatif = devant
          const vue = F.map(f => { const m = [0, 1, 2].map(k => f.reduce((s, i) => s + P[i][k], 0) / f.length), [a, b, c] = f.map(i => P[i]), u = b.map((x, k) => x - a[k]), w = c.map((x, k) => x - a[k]); let nz = u[0] * w[1] - u[1] * w[0]; const nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2]; if (nx * m[0] + ny * m[1] + nz * m[2] < 0) nz = -nz; return nz < -1e-6; });
          const areteVue = ([a, b]) => F.some((f, i) => vue[i] && f.includes(a) && f.includes(b)), sommetVu = i => F.some((f, k) => vue[k] && f.includes(i));
          const num = (x, y, i) => (fini ? `<text x="${x}" y="${y + 6}" class="bt-pt" text-anchor="middle" font-size="17" fill="#fff" stroke="#33261d" stroke-width="4" paint-order="stroke">${i + 1}</text>` : '');
          const pts = f => f.map(i => P[i].slice(0, 2).map(x => x.toFixed(1)).join(',')).join(' ');
          let s = '', haut = '';
          F.forEach((f, i) => { if (!vue[i]) return; s += `<polygon points="${pts(f)}" fill="${quoi === 'faces' && peints.has(i) ? '#6fb1f0' : ['#ffd9a0', '#fff0d2', '#f6bd74'][i % 3]}"${quoi === 'faces' ? ` data-i="${i}" class="rj-touche"` : ''}/>`; if (quoi === 'faces') { const m = [0, 1].map(k => f.reduce((t, j) => t + P[j][k], 0) / f.length); haut += num(...m, i); } });
          A.map((a, i) => [a, i, areteVue(a)]).sort((x, y) => x[2] - y[2]).forEach(([a, i, v]) => {
            const [p, q] = a.map(k => P[k]), l = `x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"`, peint = quoi === 'arêtes' && peints.has(i);
            s += `<line ${l} stroke="${peint ? '#1f6fd0' : v ? '#33261d' : '#8d7f70'}" stroke-width="${peint ? 6 : v ? 3 : 2.2}" stroke-linecap="round"${v ? '' : ' stroke-dasharray="6 6"'}/>`;
            if (quoi === 'arêtes') { s += `<line ${l} stroke="transparent" stroke-width="20" data-i="${i}" class="rj-touche"/>`; haut += num((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, i); }
          });
          if (quoi === 'sommets') P.map((p, i) => [p, i, sommetVu(i)]).sort((x, y) => x[2] - y[2]).forEach(([p, i, v]) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${peints.has(i) ? '#1f6fd0' : '#fff'}" stroke="#33261d" stroke-width="2.5"${v ? '' : ' opacity=".6" stroke-dasharray="3 3"'}/><circle cx="${p[0]}" cy="${p[1]}" r="18" fill="transparent" data-i="${i}" class="rj-touche"/>`; haut += num(p[0], p[1], i); });
          plan.innerHTML = `<svg viewBox="-165 -145 330 290" role="img" aria-label="${sol.nom}">${s}<g pointer-events="none">${haut}</g></svg>`;
        }
        const tourner = (dl, dt = 0) => { lacet += dl; tangage = Math.max(-1.2, Math.min(1.2, tangage + dt)); dessiner(); };
        plan.addEventListener('pointerdown', e => { plan.setPointerCapture(e.pointerId); const c = e.target.closest('[data-i]'); geste = { x: e.clientX, y: e.clientY, i: c ? +c.dataset.i : null, bouge: false }; });
        plan.addEventListener('pointermove', e => {
          if (!geste) return;
          const dx = e.clientX - geste.x, dy = e.clientY - geste.y;
          if (!geste.bouge && Math.hypot(dx, dy) < 7) return;
          geste.bouge = true; geste.x = e.clientX; geste.y = e.clientY; tourner(dx * .012, dy * .012);
        });
        plan.addEventListener('pointerup', () => {
          const g = geste; geste = null;
          if (!g || g.bouge || g.i == null || fini) return;
          peints.has(g.i) ? peints.delete(g.i) : peints.add(g.i); MJ.U.sound('pop'); dessiner();
        });
        plan.addEventListener('pointercancel', () => { geste = null; });
        const choix = shuffle([...new Set([bon, ...shuffle(Object.values(COMPTE).map(f => f(sol)).filter(x => x !== bon)).slice(0, 2), bon + 1, bon - 1, bon + 2])].slice(0, 4)).sort((a, b) => a - b);
        const R = MJ.Explo.essais(api, choix.map(n => ({ html: String(n), bon: n === bon })), {
          classe: 'bt-nombres',
          indice: quoi === 'faces' ? 'Tourne le solide pour peindre aussi les faces cachées.' : 'Peins-les un par un, même en pointillés.'.replace('un par un', quoi === 'arêtes' ? 'une par une' : 'un par un'),
          pourquoi: `${sol.nom[0].toUpperCase() + sol.nom.slice(1)} a ${bon} ${quoi} : ${POURQUOI[quoi](sol)}.`,
          fin() { fini = true; for (let i = 0; i < bon; i++) peints.add(i); dessiner(); }
        });
        const fl = (t, nom, a, b) => h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': nom, onclick: () => tourner(a, b) }, t);
        api.stage.replaceChildren(
          h('div', { class: 'rj-question', html: `Combien ${sol.nom} a‑t‑${sol.nom.startsWith('une') ? 'elle' : 'il'} ${quoi === 'arêtes' ? 'd’' : 'de '}<strong>${quoi}</strong> ?` }),
          h('div', { class: 'rj-ligne' }, plan, h('img', { class: 'rj-perso', src: art.img.rabot, alt: '' })),
          h('div', { class: 'rj-boutons' }, fl('◀', 'Tourner à gauche', -.35), fl('▲', 'Basculer vers le haut', 0, -.35), fl('▼', 'Basculer vers le bas', 0, .35), fl('▶', 'Tourner à droite', .35)), R.el);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bt-pinceau'] = mount;
})(window.MJ);
