/* Mini-jeu « La pose des rails » (6e · tracer à l'équerre).
   Une voie (d) et une gare A. On déplace et on fait tourner une équerre virtuelle, puis on trace
   le long d'un de ses côtés. But : tracer la voie perpendiculaire (ou parallèle) à (d) qui passe par A.
   Pour la parallèle, on suit la méthode du cours : deux perpendiculaires successives. */
(function (MJ) {
  const { h, rand, pick, sound, endScreen } = MJ.U;
  const { S, voie, point, accueil, O } = MJ.Rails;
  const W = 640, H = 420, MANCHES = 5;
  const rad = a => a * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const ecart = (a, b) => { const d = Math.abs(((a - b) % 180 + 180) % 180); return Math.min(d, 180 - d); };
  const LA = 230, LB = 150;  // longueurs des côtés de l'angle droit de l'équerre

  function mount(root, { scoreId, backHref }) {
    let cleanup = () => {};

    function setup() {
      cleanup();
      const hudM = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const consigne = h('div', { class: 'r-consigne' });
      const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'r-svg r-svg-drag', role: 'img', 'aria-label': 'Une voie, une gare et une équerre' });
      const btn = (txt, f, cls = 'btn ghost small') => h('button', { class: cls, onclick: f }, txt);
      const outils = h('div', { class: 'r-outils' },
        btn('⟲ 15°', () => tourner(15)), btn('⟲ 1°', () => tourner(1)), btn('1° ⟳', () => tourner(-1)), btn('15° ⟳', () => tourner(-15)),
        btn('✏️ Tracer le côté orange', () => tracer(0), 'btn small'), btn('✏️ Tracer le côté bleu', () => tracer(1), 'btn small'),
        btn('🧽 Effacer mes traits', () => effacer()));
      const stage = h('div', { class: 'stage r-stage' }, consigne, svg, outils);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudM, hudS)), stage);

      let manche = 0, score = 0, eq = null, cible = null, traits = [], essais = 0, fini = false;
      const fond = S('g'), calqueTraits = S('g'), equerre = S('g', { class: 'r-equerre', tabindex: 0, 'aria-label': 'Équerre : glisse-la, fais-la tourner avec la poignée ou les boutons' });
      svg.append(fond, calqueTraits, equerre);

      /* L'équerre : sommet de l'angle droit en (x, y), côté orange dans la direction a, côté bleu à a + 90° */
      function dessinerEquerre() {
        const u = [Math.cos(rad(eq.a)), -Math.sin(rad(eq.a))], v = [Math.cos(rad(eq.a + 90)), -Math.sin(rad(eq.a + 90))];
        const P = [eq.x, eq.y], A = [P[0] + u[0] * LA, P[1] + u[1] * LA], B = [P[0] + v[0] * LB, P[1] + v[1] * LB];
        const k = .32, I = [P[0] + (A[0] - P[0]) * k + (B[0] - P[0]) * k, P[1] + (A[1] - P[1]) * k + (B[1] - P[1]) * k];
        const trou = [[.16, .16], [.16 + .5, .16], [.16, .16 + .5]].map(([s, t]) => [P[0] + u[0] * LA * s * .8 + v[0] * LB * t * .8, P[1] + u[1] * LA * s * .8 + v[1] * LB * t * .8]);
        equerre.innerHTML = `<path d="M${P} L${A} L${B} Z M${trou[0]} L${trou[2]} L${trou[1]} Z" fill="rgba(170,150,240,.55)" fill-rule="evenodd" stroke="#7048e8" stroke-width="2" class="r-eq-corps"/>
          <line x1="${P[0]}" y1="${P[1]}" x2="${A[0]}" y2="${A[1]}" stroke="#e8590c" stroke-width="4"/>
          <line x1="${P[0]}" y1="${P[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#1d6fa3" stroke-width="4"/>
          <path d="M${P[0] + u[0] * 12} ${P[1] + u[1] * 12} l${v[0] * 12} ${v[1] * 12} l${-u[0] * 12} ${-u[1] * 12}" fill="none" stroke="${O}" stroke-width="2"/>
          <circle cx="${A[0]}" cy="${A[1]}" r="13" fill="#ffd43b" stroke="${O}" stroke-width="3" class="r-eq-poignee"/>
          <text x="${A[0]}" y="${A[1] + 5}" text-anchor="middle" font-size="14" pointer-events="none">⟳</text>`;
        void I;
      }
      function tourner(d) { if (fini || !eq) return; eq.a = (eq.a + d + 360) % 360; dessinerEquerre(); }

      /* Glisser l'équerre (corps) ou la faire tourner (poignée jaune) */
      let drag = null;
      const down = e => {
        if (fini) return;
        const [x, y] = point(svg, e);
        const poignee = e.target.classList.contains('r-eq-poignee');
        drag = poignee ? { mode: 'tourne' } : { mode: 'glisse', dx: x - eq.x, dy: y - eq.y };
        e.preventDefault();
      };
      const move = e => {
        if (!drag) return;
        const [x, y] = point(svg, e);
        if (drag.mode === 'glisse') { eq.x = Math.max(0, Math.min(W, x - drag.dx)); eq.y = Math.max(0, Math.min(H, y - drag.dy)); }
        else eq.a = Math.round(deg(Math.atan2(-(y - eq.y), x - eq.x)) * 2) / 2;
        dessinerEquerre();
      };
      const up = () => { drag = null; };
      equerre.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      cleanup = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };

      /* Distance d'un point à une droite (passant par P, direction a) */
      const dist = (M, P, a) => Math.abs((M[0] - P[0]) * -Math.sin(rad(a)) - (M[1] - P[1]) * Math.cos(rad(a)));

      function tracer(cote) {
        if (fini) return;
        if (!eq) return;
        const a = eq.a + (cote ? 90 : 0);
        essais++;
        traits.push({ x: eq.x, y: eq.y, a });
        const u = [Math.cos(rad(a)), -Math.sin(rad(a))];
        calqueTraits.insertAdjacentHTML('beforeend', `<line x1="${eq.x - u[0] * 900}" y1="${eq.y - u[1] * 900}" x2="${eq.x + u[0] * 900}" y2="${eq.y + u[1] * 900}" stroke="${cote ? '#1d6fa3' : '#e8590c'}" stroke-width="2.5" stroke-dasharray="${traits.length > 1 ? '' : ''}"/>`);
        sound('pop');
        verifier(traits[traits.length - 1]);
      }
      function effacer() { traits = []; calqueTraits.innerHTML = ''; info.textContent = 'Traits effacés. Replace ton équerre.'; }

      function verifier(t) {
        const dA = dist(cible.A, [t.x, t.y], t.a);
        const angle = ecart(t.a, cible.a);
        const voulu = cible.type === 'perp' ? 90 : 0;
        const err = Math.abs(angle - voulu);
        if (dA <= 8 && err <= 3) {
          const gain = Math.max(10, 40 - Math.round(dA * 2) - Math.round(err * 5) - (essais - (cible.type === 'para' ? 2 : 1)) * 5);
          score += gain; hudS.textContent = `Score : ${score}`;
          sound('good');
          info.innerHTML = `<strong>Voie posée ! +${gain}</strong> Écart à la gare : ${dA.toFixed(1)} px, erreur d’angle : ${err.toFixed(1)}°.`;
          // on pose une belle voie sur le trait réussi
          const u = [Math.cos(rad(t.a)), -Math.sin(rad(t.a))];
          calqueTraits.insertAdjacentHTML('beforeend', voie(cible.A[0] - u[0] * 700, cible.A[1] - u[1] * 700, cible.A[0] + u[0] * 700, cible.A[1] + u[1] * 700, { couleur: '#ffd43b' }));
          fini = true;
          setTimeout(() => (manche < MANCHES ? nouvelle() : fin()), 1700);
        } else if (cible.type === 'para' && dA <= 8 && Math.abs(angle - 90) <= 3) {
          info.innerHTML = 'Bien : c’est la perpendiculaire à (d) passant par A. Maintenant, trace la perpendiculaire à <strong>ce trait</strong> qui passe par A.';
        } else if (dA > 8 && err <= 3) {
          info.innerHTML = `La direction est bonne, mais le trait ne passe pas par la gare A (il passe à ${Math.round(dA)} px). Fais glisser l’équerre jusqu’à A.`;
        } else if (dA <= 8) {
          info.innerHTML = `Le trait passe bien par A, mais l’angle avec (d) fait ${angle.toFixed(0)}° au lieu de ${voulu === 90 ? '90°' : '0° (même direction)'}. Pose un côté de l’angle droit bien le long de (d).`;
        } else {
          info.textContent = 'Ce trait ne convient pas. Pose un côté de l’angle droit le long de (d), puis fais glisser l’équerre jusqu’à A.';
        }
      }

      function nouvelle() {
        manche++; fini = false; traits = []; essais = 0; calqueTraits.innerHTML = '';
        hudM.textContent = `Voie ${manche} / ${MANCHES}`;
        const type = manche <= 3 ? (manche === 2 ? 'para' : 'perp') : pick(['perp', 'para']);
        const a = rand(-40, 40) + (Math.random() < .3 ? 90 : 0);
        const P = [W / 2 + rand(-60, 60), H / 2 + rand(20, 70)];
        const n = [-Math.sin(rad(a)), -Math.cos(rad(a))];
        const off = rand(90, 130) * (Math.random() < .5 ? 1 : -1);
        let A = [P[0] + n[0] * off + rand(-60, 60) * Math.cos(rad(a)), P[1] + n[1] * off - rand(-60, 60) * Math.sin(rad(a))];
        A = [Math.max(50, Math.min(W - 50, A[0])), Math.max(50, Math.min(H - 50, A[1]))];
        cible = { a, P, A, type };
        const u = [Math.cos(rad(a)), -Math.sin(rad(a))];
        fond.innerHTML = `<rect width="${W}" height="${H}" fill="#e9f5d9"/>`
          + voie(P[0] - u[0] * 800, P[1] - u[1] * 800, P[0] + u[0] * 800, P[1] + u[1] * 800)
          + `<text x="${Math.max(20, Math.min(W - 40, P[0] + u[0] * 200 - u[1] * 24))}" y="${Math.max(24, Math.min(H - 10, P[1] + u[1] * 200 + u[0] * 24))}" font-family="Nunito" font-weight="800" font-size="18" fill="${O}">(d)</text>`
          + `<g transform="translate(${A[0]} ${A[1]})"><rect x="-26" y="-34" width="52" height="24" rx="5" fill="#ffd43b" stroke="${O}" stroke-width="2.5"/><text y="-17" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="15" fill="${O}">gare A</text>
             <path d="M-6 -6 l12 12 M6 -6 l-12 12" stroke="#d6336c" stroke-width="3"/></g>`;
        eq = { x: 90, y: H - 60, a: 0 };
        dessinerEquerre();
        consigne.innerHTML = `Trace la voie <strong>${type === 'perp' ? 'perpendiculaire' : 'parallèle'}</strong> à (d) qui passe par la gare A.`;
        info.innerHTML = type === 'perp'
          ? 'Glisse l’équerre, pose un côté de l’angle droit le long de (d), fais-la glisser jusqu’à A, puis trace l’autre côté.'
          : 'Méthode du cours : trace d’abord la perpendiculaire à (d) passant par A, puis la perpendiculaire à ce trait passant par A.';
      }

      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Le réseau est posé !', message: `Tu as posé <strong>${MANCHES} voies</strong> à l’équerre.`,
          score, best, stars: score >= 150 ? 3 : score >= 100 ? 2 : 1, onReplay: setup, backHref
        });
      }

      accueil(stage, 'La pose des rails', [
        'Fais glisser l’équerre avec la souris ou le doigt. Fais-la tourner avec la poignée jaune ou les boutons ⟲ ⟳.',
        'Quand elle est bien placée, trace le long du côté <span style="color:#e8590c;font-weight:800">orange</span> ou du côté <span style="color:#1d6fa3;font-weight:800">bleu</span>.',
        'Plus ton tracé est précis, plus tu gagnes de points.'
      ], '📐 Au travail !', nouvelle);
    }

    setup();
    return () => cleanup();
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.poserails = mount;
})(window.MJ);
