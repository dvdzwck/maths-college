/* Mini-jeu « Le plan de la gare » (6e · tracer des parallèles et des perpendiculaires sur quadrillage).
   Sur un quadrillage, la voie 1 est déjà tracée. On trace chaque nouvelle voie en touchant deux nœuds
   du quadrillage, en respectant la consigne : « la voie 2 est parallèle à la voie 1 et passe par la gare B ».
   La vérification est exacte : on compare les directions sur le quadrillage. */
(function (MJ) {
  const { h, pick, shuffle, sound, endScreen } = MJ.U;
  const { S, point, O } = MJ.Rails;
  const C = 40, NX = 15, NY = 10, W = C * NX, H = C * NY, PLANS = 3;
  const COUL = ['#24324a', '#d6336c', '#1d6fa3', '#2c7a4b', '#e8590c'];
  const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, -3]];

  /* Une voie = un point du quadrillage (i, j) et une direction entière (p, q) */
  const para = (u, v) => u[0] * v[1] - u[1] * v[0] === 0;
  const perp = (u, v) => u[0] * v[0] + u[1] * v[1] === 0;
  const surVoie = (M, V) => para([M[0] - V.P[0], M[1] - V.P[1]], V.u);

  function mount(root, { scoreId, backHref }) {
    function start() {
      let plan = 0, score = 0, erreurs = 0;
      const hudP = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const liste = h('ol', { class: 'gare-liste' });
      const svg = S('svg', { viewBox: `-20 -20 ${W + 40} ${H + 40}`, class: 'r-svg gare-svg', role: 'img', 'aria-label': 'Quadrillage du plan de la gare' });
      const annuler = h('button', { class: 'btn ghost small', onclick: () => { premier = null; dessiner(); } }, '↩ Annuler le premier point');
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudP, hudS)),
        h('div', { class: 'stage gare-board' }, h('div', { class: 'gare-cote' }, h('h3', {}, 'Le cahier des charges'), liste, annuler), h('div', { class: 'gare-plan' }, svg)));

      let voies = [], gares = [], consignes = [], etape = 0, premier = null, survol = null, essai = 1;

      /* Construit un plan : la voie 1 et trois consignes qui s'enchaînent */
      function nouveauPlan() {
        plan++; hudP.textContent = `Plan ${plan} / ${PLANS}`;
        voies = []; gares = []; consignes = []; etape = 0; premier = null; essai = 1;
        const u1 = pick(DIRS);
        let P1; do { P1 = [3 + Math.floor(Math.random() * 9), 3 + Math.floor(Math.random() * 4)]; } while (false);
        voies.push({ P: P1, u: u1, nom: 'voie 1' });
        const libres = [];
        for (let i = 1; i < NX; i++) for (let j = 1; j < NY; j++) libres.push([i, j]);
        const noms = ['A', 'B', 'C', 'D'];
        const types = shuffle(['para', 'perp', pick(['para', 'perp'])]);
        for (let k = 0; k < 3; k++) {
          const ref = k === 0 ? 0 : pick([0, k]);       // on se réfère à la voie 1 ou à la voie précédente
          const g = shuffle(libres).find(M => voies.every(V => !surVoie(M, V)) && gares.every(G => Math.abs(G[0] - M[0]) + Math.abs(G[1] - M[1]) > 3));
          gares.push(g);
          consignes.push({ type: types[k], ref, gare: noms[k], G: g, num: k + 2 });
          // la voie attendue (pour placer les gares suivantes ailleurs)
          const uref = voies[ref] ? voies[ref].u : u1;
          voies.push({ P: g, u: types[k] === 'para' ? uref : [-uref[1], uref[0]], nom: `voie ${k + 2}`, cachee: true });
        }
        voies = voies.filter(V => !V.cachee);
        afficherConsignes(); dessiner();
        info.textContent = 'Touche deux nœuds du quadrillage pour tracer la voie demandée.';
      }

      function afficherConsignes() {
        liste.innerHTML = consignes.map((c, k) => `<li class="${k < etape ? 'fait' : k === etape ? 'actif' : ''}">La <b style="color:${COUL[c.num - 1]}">voie ${c.num}</b> est <strong>${c.type === 'para' ? 'parallèle' : 'perpendiculaire'}</strong> à la voie ${c.ref + 1} et passe par la gare <b>${c.gare}</b>.</li>`).join('');
      }

      function ligne(V, col, large = 3) {
        // segment de la voie, coupé aux bords du quadrillage
        const [p, q] = V.u; let t0 = -1e9, t1 = 1e9;
        [[V.P[0], p, NX], [V.P[1], q, NY]].forEach(([a, d, L]) => { if (!d) return; const x = (0 - a) / d, y = (L - a) / d; t0 = Math.max(t0, Math.min(x, y)); t1 = Math.min(t1, Math.max(x, y)); });
        const A = [(V.P[0] + p * t0) * C, (V.P[1] + q * t0) * C], B = [(V.P[0] + p * t1) * C, (V.P[1] + q * t1) * C];
        return MJ.Rails.voie(A[0], A[1], B[0], B[1], { couleur: col, traverse: col, ecart: 4, pas: 14 }).replace(/stroke-width="6"/g, 'stroke-width="3" opacity=".6"') + `<text x="${B[0] + 4}" y="${B[1] - 6}" font-family="Nunito" font-weight="800" font-size="15" fill="${col}" paint-order="stroke" stroke="#fff" stroke-width="4">${V.nom}</text>`;
      }

      function dessiner() {
        let s = `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="#fff"/>`;
        let g = ''; for (let i = 0; i <= NX; i++) g += `M${i * C} 0 V${H} `; for (let j = 0; j <= NY; j++) g += `M0 ${j * C} H${W} `;
        s += `<path d="${g}" stroke="#a9c7e8" stroke-width="1.2"/>`;
        voies.forEach((V, k) => { s += ligne(V, COUL[k]); });
        gares.forEach((G, k) => { s += `<g transform="translate(${G[0] * C} ${G[1] * C})"><rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd43b" stroke="${O}" stroke-width="2.5"/><text y="6" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="17" fill="${O}">${'ABCD'[k]}</text></g>`; });
        if (premier) {
          s += `<circle cx="${premier[0] * C}" cy="${premier[1] * C}" r="9" fill="${COUL[etape + 1]}" stroke="${O}" stroke-width="2"/>`;
          if (survol && (survol[0] !== premier[0] || survol[1] !== premier[1])) {
            s += `<line x1="${premier[0] * C}" y1="${premier[1] * C}" x2="${survol[0] * C}" y2="${survol[1] * C}" stroke="${COUL[etape + 1]}" stroke-width="3" stroke-dasharray="6 5"/>`;
          }
        }
        if (survol) s += `<circle cx="${survol[0] * C}" cy="${survol[1] * C}" r="6" fill="none" stroke="${O}" stroke-width="2"/>`;
        svg.innerHTML = s;
      }

      const noeud = e => { const [x, y] = point(svg, e); const i = Math.round(x / C), j = Math.round(y / C); return i >= 0 && i <= NX && j >= 0 && j <= NY ? [i, j] : null; };
      svg.addEventListener('pointermove', e => { const n = noeud(e); if (String(n) !== String(survol)) { survol = n; dessiner(); } });
      svg.addEventListener('pointerdown', e => {
        e.preventDefault();
        const n = noeud(e); if (!n || etape >= consignes.length) return;
        if (!premier) { premier = n; sound('pop'); info.textContent = 'Touche maintenant un deuxième nœud sur ta voie.'; dessiner(); return; }
        if (n[0] === premier[0] && n[1] === premier[1]) return;
        verifier(premier, n);
        premier = null; dessiner();
      });

      function verifier(A, B) {
        const c = consignes[etape], ref = voies[c.ref];
        const g = [B[0] - A[0], B[1] - A[1]];
        const V = { P: A, u: g };
        const parG = surVoie(c.G, V);
        const bonneDir = c.type === 'para' ? para(g, ref.u) : perp(g, ref.u);
        if (parG && bonneDir) {
          const gain = essai === 1 ? 20 : 8;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          voies.push({ P: A, u: g, nom: `voie ${c.num}` });
          info.textContent = `Voie ${c.num} posée ! +${gain}`;
          etape++; essai = 1; afficherConsignes();
          if (etape >= consignes.length) setTimeout(() => (plan < PLANS ? nouveauPlan() : fin()), 1200);
        } else {
          erreurs++; essai = 2; sound('bad');
          info.textContent = !parG && bonneDir ? `La direction est bonne, mais ta voie ne passe pas par la gare ${c.gare}.`
            : parG ? `Ta voie passe bien par ${c.gare}, mais elle n’est pas ${c.type === 'para' ? 'parallèle' : 'perpendiculaire'} à la voie ${c.ref + 1}. Compte les carreaux : ${c.type === 'para' ? 'même déplacement que la voie ' + (c.ref + 1) : 'on échange les deux déplacements et on change un sens'}.`
              : `Ta voie ne passe pas par ${c.gare} et n’a pas la bonne direction. Réessaie.`;
        }
      }

      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'La gare est construite !', message: erreurs === 0 ? 'Toutes les voies du premier coup !' : `${erreurs} voie${erreurs > 1 ? 's' : ''} à refaire.`,
          score, best, stars: erreurs === 0 ? 3 : erreurs <= 3 ? 2 : 1, onReplay: start, backHref
        });
      }
      nouveauPlan();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.plangare = mount;
})(window.MJ);
