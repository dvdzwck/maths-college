/* Mini-jeu « La plaque tournante » (6e · reconnaître et construire des droites parallèles ou perpendiculaires).
   Au dépôt, la locomotive est posée sur une plaque tournante. Fais tourner la plaque (boutons ou glisser)
   pour que sa voie soit parallèle ou perpendiculaire à la voie demandée, puis valide.
   Une partie dure 60 s ; une erreur coûte 5 s. */
(function (MJ) {
  const { h, rand, pick, sound, endScreen } = MJ.U;
  const { S, voie, LOCO, point, O } = MJ.Rails;
  const DUREE = 60, PENALITE = 5, W = 480, H = 300, R = 62, PAS = 15;
  const COUL = { d1: '#e03131', d2: '#1c7ed6' };
  const mod180 = x => ((x % 180) + 180) % 180;
  const rad = x => x * Math.PI / 180;

  /* Distance d'un point à une droite (point P, angle a en degrés) */
  const dist = (C, d) => Math.abs(-Math.sin(rad(d.a)) * (C[0] - d.p[0]) + Math.cos(rad(d.a)) * (C[1] - d.p[1]));

  function mount(root, { scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, reussis = 0, total = 0, serie = 0, fini = false, bloque = false;
      let D = null, C = null, theta = 0, cible = null;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Fais tourner la plaque, puis appuie sur « Départ ! ».');
      const consigne = h('p', { class: 'pla-consigne' });
      const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'pla-svg', tabindex: 0, 'aria-label': 'Dépôt avec la plaque tournante' });
      const fond = S('g'), aide = S('g'), table = S('g', { class: 'pla-table' });
      svg.append(fond, aide, table);
      const tourner = dt => { if (!bloque && C) { theta = mod180(theta + dt); dessinerTable(); } };
      const btnG = h('button', { class: 'btn ghost', 'aria-label': 'Tourner vers la gauche', onclick: () => tourner(-PAS) }, '⟲');
      const btnD = h('button', { class: 'btn ghost', 'aria-label': 'Tourner vers la droite', onclick: () => tourner(PAS) }, '⟳');
      const btnV = h('button', { class: 'btn', onclick: () => valider() }, '🚂 Départ !');
      const stage = h('div', { class: 'stage pla-board' }, consigne, svg, h('div', { class: 'pla-commandes' }, btnG, btnV, btnD));
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)), stage);
      MJ.Rails.accueil(stage, 'La plaque tournante', [
        'Au dépôt, la locomotive attend sur une <strong>plaque tournante</strong>.',
        'Fais tourner la plaque (avec ⟲ ⟳ ou en la faisant glisser) pour que sa voie soit <strong>parallèle</strong> ou <strong>perpendiculaire</strong> à la voie demandée, puis appuie sur « Départ ! ».',
        `Tu as ${DUREE} secondes. Une erreur coûte ${PENALITE} secondes.`
      ], '🔄 Au dépôt !', jouer);

      /* Glisser pour faire tourner la plaque (au doigt ou à la souris) */
      let drag = false;
      table.addEventListener('pointerdown', e => { if (bloque) return; drag = true; table.setPointerCapture(e.pointerId); e.preventDefault(); });
      table.addEventListener('pointermove', e => {
        if (!drag) return;
        const [x, y] = point(svg, e);
        const a = Math.atan2(y - C[1], x - C[0]) * 180 / Math.PI;
        const t = mod180(Math.round(a / PAS) * PAS);
        if (t !== theta) { theta = t; dessinerTable(); }
      });
      const lacher = () => { drag = false; };
      table.addEventListener('pointerup', lacher); table.addEventListener('pointercancel', lacher);
      svg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') tourner(-PAS); if (e.key === 'ArrowRight') tourner(PAS); });

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${Math.max(0, temps)} s`; if (temps <= 0) fin(); }, 1000);
        nouveau();
      }

      function nouveau() {
        if (fini) return;
        bloque = false; aide.innerHTML = '';
        const a1 = pick([0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165]);
        let a2 = a1; while (mod180(a2 - a1) === 0 || mod180(a2 - a1) === 90) a2 = rand(0, 11) * PAS;
        D = { d1: { a: a1, p: [rand(160, 320), rand(90, 210)] }, d2: { a: a2, p: [rand(160, 320), rand(90, 210)] } };
        let g = 0;
        do { C = [rand(R + 14, W - R - 14), rand(R + 14, H - R - 14)]; } while ((dist(C, D.d1) < R + 18 || dist(C, D.d2) < R + 18) && g++ < 400);
        const nom = total < 2 ? 'd1' : pick(['d1', 'd2']);
        const rel = pick(['par', 'perp']);
        cible = { nom, rel, angle: mod180(D[nom].a + (rel === 'perp' ? 90 : 0)) };
        do { theta = rand(0, 11) * PAS; } while (mod180(theta - cible.angle) === 0);
        consigne.innerHTML = `Tourne la plaque pour que la voie de la locomotive soit <strong>${rel === 'par' ? 'parallèle' : 'perpendiculaire'}</strong> à la voie <strong style="color:${COUL[nom]}">(${nom})</strong>.`;
        fond.innerHTML = `<rect width="${W}" height="${H}" fill="#e9f5d9"/>` + ['d1', 'd2'].map(k => ligne(D[k], COUL[k], k)).join('');
        dessinerTable();
      }

      /* Une voie qui traverse toute la scène, avec son nom */
      function ligne(d, coul, nom) {
        const u = [Math.cos(rad(d.a)), Math.sin(rad(d.a))], L = 700;
        let lab = d.p;
        for (let t = 260; t >= 0; t -= 10) {
          const P = [d.p[0] + u[0] * t, d.p[1] + u[1] * t];
          if (P[0] > 50 && P[0] < W - 50 && P[1] > 45 && P[1] < H - 45) { lab = P; break; }
        }
        return voie(d.p[0] - u[0] * L, d.p[1] - u[1] * L, d.p[0] + u[0] * L, d.p[1] + u[1] * L, { couleur: coul }) +
          `<text x="${lab[0] - u[1] * 26}" y="${lab[1] + u[0] * 26 + 7}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="${coul}" stroke="#fff" stroke-width="5" paint-order="stroke">(${nom})</text>`;
      }

      function dessinerTable() {
        const u = [Math.cos(rad(theta)), Math.sin(rad(theta))];
        table.innerHTML = `<circle cx="${C[0]}" cy="${C[1]}" r="${R + 10}" fill="#cdbb94" stroke="${O}" stroke-width="4"/>
          <circle cx="${C[0]}" cy="${C[1]}" r="${R + 2}" fill="none" stroke="#a88f62" stroke-width="2" stroke-dasharray="6 6"/>
          ${voie(C[0] - u[0] * R, C[1] - u[1] * R, C[0] + u[0] * R, C[1] + u[1] * R, { couleur: '#ffd43b' })}
          <g transform="translate(${C[0]} ${C[1]}) rotate(${theta})">${LOCO}</g>
          <circle cx="${C[0]}" cy="${C[1]}" r="5" fill="${O}"/>`;
      }

      function valider() {
        if (fini || bloque || !cible) return;
        bloque = true; total++;
        const ok = mod180(theta - cible.angle) === 0;
        const d = D[cible.nom], u = [Math.cos(rad(theta)), Math.sin(rad(theta))];
        // prolongement de la voie de la plaque, et codage de l'angle droit s'il y a lieu
        aide.innerHTML = `<line x1="${C[0] - u[0] * 700}" y1="${C[1] - u[1] * 700}" x2="${C[0] + u[0] * 700}" y2="${C[1] + u[1] * 700}" stroke="${ok ? '#2b8a3e' : '#e8590c'}" stroke-width="3" stroke-dasharray="10 7"/>`;
        if (cible.rel === 'perp' || mod180(theta - d.a) === 90) {
          const v = [Math.cos(rad(d.a)), Math.sin(rad(d.a))];
          const den = u[0] * v[1] - u[1] * v[0];
          if (Math.abs(den) > 1e-6) {
            const t = ((d.p[0] - C[0]) * v[1] - (d.p[1] - C[1]) * v[0]) / den;
            const I = [C[0] + u[0] * t, C[1] + u[1] * t], s = 14, sg = t > 0 ? -1 : 1;
            if (mod180(theta - d.a) === 90) aide.innerHTML += `<path d="M${I[0] + sg * u[0] * s} ${I[1] + sg * u[1] * s} l${v[0] * s} ${v[1] * s} l${-sg * u[0] * s} ${-sg * u[1] * s}" fill="none" stroke="${O}" stroke-width="3"/>`;
          }
        }
        const quoi = cible.rel === 'par' ? 'parallèle' : 'perpendiculaire';
        if (ok) {
          serie++; reussis++;
          const gain = 15 + Math.min(serie - 1, 5) * 3;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>En voiture ! +${gain}</strong> La voie est bien ${quoi} à (${cible.nom}).${serie >= 3 ? ` Série de ${serie} !` : ''}`;
          table.classList.remove('pla-go'); void table.getBBox(); table.classList.add('pla-go');
          setTimeout(nouveau, 1300);
        } else {
          serie = 0; temps -= PENALITE; hudT.textContent = `⏱ ${Math.max(0, temps)} s`; sound('bad');
          const dpar = mod180(theta - d.a) === 0, dperp = mod180(theta - d.a) === 90;
          info.innerHTML = `<strong>Déraillement ! −${PENALITE} s.</strong> ${dpar ? `Ta voie est parallèle à (${cible.nom}), il fallait qu’elle soit perpendiculaire.` : dperp ? `Ta voie est perpendiculaire à (${cible.nom}), il fallait qu’elle soit parallèle.` : `Le prolongement en pointillés coupe (${cible.nom}) sans angle droit : ce n’est pas encore ${quoi}.`} Réessaie !`;
          if (temps <= 0) return fin();
          setTimeout(() => { aide.innerHTML = ''; bloque = false; }, 1200);
        }
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); bloque = true;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Le dépôt ferme !',
          message: `<strong>${reussis}</strong> locomotive${reussis > 1 ? 's' : ''} bien orientée${reussis > 1 ? 's' : ''} en ${total} essai${total > 1 ? 's' : ''}.`,
          score, best, stars: reussis >= 7 ? 3 : reussis >= 4 ? 2 : reussis > 0 ? 1 : 0, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.plaque = mount;
})(window.MJ);
