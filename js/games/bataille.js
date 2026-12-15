/* Mini-jeu « La bataille navale des fractions » (repérage avec des fractions).
   La mer est quadrillée ; les axes sont gradués en demis, tiers, quarts…
   Tour « Feu ! » : la vigie annonce des coordonnées, on touche le bon point pour tirer.
   Tour « Vigie » : un navire apparaît, on choisit ses coordonnées parmi quatre. */
(function (MJ) {
  const { h, frac, rand, pick, shuffle, reduce, sound, endScreen } = MJ.U;
  const TOURS = 10, XMAX = 3, YMAX = 2;
  const W = 760, H = 480, M = 60; // dessin et marges
  const ecrit = (n, d) => { const [a, b] = reduce(n, d); return b === 1 ? String(a) : frac(a, b); };
  const coord = (p, g) => `(${ecrit(p.i, g.bx)} ; ${ecrit(p.j, g.by)})`;

  function grilleDuTour(k) { return k < 3 ? { bx: 2, by: 2 } : k < 6 ? { bx: 4, by: 3 } : pick([{ bx: 3, by: 4 }, { bx: 5, by: 2 }, { bx: 4, by: 4 }]); }

  function mount(root, { art, scoreId, backHref }) {
    function start() {
      let k = 0, score = 0, touches = 0, justes = 0;
      const hudK = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudT = h('span', { class: 'pill' }, '💥 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const ordre = h('div', { class: 'bat-ordre' });
      const mer = h('div', { class: 'bat-mer' });
      const choix = h('div', { class: 'q-etiquettes bat-choix' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudK, hudT, hudS)),
        h('div', { class: 'stage bat-board' }, ordre, mer, choix));

      const X = (i, g) => M + (W - 2 * M) * i / (XMAX * g.bx);
      const Y = (j, g) => H - M - (H - 2 * M) * j / (YMAX * g.by);
      function dessiner(g) {
        let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mer quadrillée : axe horizontal de 0 à ${XMAX} gradué en ${g.bx}, axe vertical de 0 à ${YMAX} gradué en ${g.by}">`;
        for (let i = 0; i <= XMAX * g.bx; i++) s += `<line x1="${X(i, g)}" y1="${Y(0, g)}" x2="${X(i, g)}" y2="${Y(YMAX * g.by, g)}" class="${i % g.bx ? 'fin' : 'fort'}"/>`;
        for (let j = 0; j <= YMAX * g.by; j++) s += `<line x1="${X(0, g)}" y1="${Y(j, g)}" x2="${X(XMAX * g.bx, g)}" y2="${Y(j, g)}" class="${j % g.by ? 'fin' : 'fort'}"/>`;
        for (let u = 0; u <= XMAX; u++) s += `<text x="${X(u * g.bx, g)}" y="${H - M + 34}" text-anchor="middle">${u}</text>`;
        for (let u = 1; u <= YMAX; u++) s += `<text x="${M - 22}" y="${Y(u * g.by, g) + 10}" text-anchor="middle">${u}</text>`;
        s += `<g class="impacts"></g>`;
        for (let i = 0; i <= XMAX * g.bx; i++) for (let j = 0; j <= YMAX * g.by; j++)
          s += `<circle class="pt" data-i="${i}" data-j="${j}" cx="${X(i, g)}" cy="${Y(j, g)}" r="${Math.min(20, (W - 2 * M) / (XMAX * g.bx) / 2.2)}"/>`;
        mer.innerHTML = s + '</svg>';
      }
      const impact = (g, p, quoi) => {
        const gI = mer.querySelector('.impacts'), x = X(p.i, g), y = Y(p.j, g);
        const src = quoi === 'coule' ? art.img.navireCoule : quoi === 'navire' ? art.img.navireNoir : quoi === 'boom' ? art.img.explosion[0] : null;
        gI.insertAdjacentHTML('beforeend', src
          ? `<image href="${src}" x="${x - 22}" y="${y - 38}" width="44" height="76" transform="rotate(-90 ${x} ${y})"${quoi === 'boom' ? ` class="boom"` : ''}/>`
          : `<circle cx="${x}" cy="${y}" r="14" fill="#fff" opacity=".85"/><circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`);
      };
      const point = g => { let p; do { p = { i: rand(0, XMAX * g.bx), j: rand(0, YMAX * g.by) }; } while (p.i % g.bx === 0 && p.j % g.by === 0); return p; };
      const fini = () => { hudS.textContent = `Score : ${score}`; hudT.textContent = `💥 ${touches}`; setTimeout(() => { k++; k < TOURS ? tour() : fin(); }, 2000); };

      function tour() {
        const g = grilleDuTour(k);
        hudK.textContent = `Tir ${k + 1} / ${TOURS}`;
        dessiner(g); choix.innerHTML = '';
        const P = point(g);
        if (k % 3 !== 2) {
          const navire = Math.random() < .6;
          ordre.innerHTML = `🔭 La vigie crie : « Feu en <strong>${coord(P, g)}</strong> ! »`;
          info.textContent = `Touche le point. Horizontalement, l’unité est partagée en ${g.bx} ; verticalement, en ${g.by}.`;
          let joue = false;
          mer.querySelectorAll('.pt').forEach(c => c.addEventListener('click', () => {
            if (joue) return; joue = true;
            const p = { i: +c.dataset.i, j: +c.dataset.j };
            if (p.i === P.i && p.j === P.j) {
              justes++; score += 10; sound('boom');
              impact(g, P, 'boom');
              setTimeout(() => { mer.querySelector('.boom')?.remove(); impact(g, P, navire ? 'coule' : 'eau'); }, 400);
              if (navire) { touches++; score += 5; info.innerHTML = 'Touché, coulé ! +15'; } else info.innerHTML = 'Bon point, mais dans l’eau… +10';
            } else {
              sound('bad');
              impact(g, p, 'eau'); impact(g, P, 'boom');
              info.innerHTML = `Raté : tu as visé ${coord(p, g)}. Le point ${coord(P, g)} est marqué par l’explosion.`;
            }
            fini();
          }));
        } else {
          ordre.innerHTML = '🔭 La vigie aperçoit un navire ennemi ! <strong>Donne ses coordonnées</strong> au canonnier.';
          info.textContent = 'Choisis la bonne réponse.';
          impact(g, P, 'navire');
          const faux = new Set([coord(P, g)]);
          const options = [{ t: coord(P, g), ok: true }];
          const essais = [{ i: P.j * g.bx / g.by, j: P.i * g.by / g.bx }, { i: P.i + 1, j: P.j }, { i: P.i, j: P.j + 1 }, { i: Math.max(0, P.i - 1), j: P.j }, { i: P.i, j: Math.max(0, P.j - 1) }];
          for (const q of shuffle(essais).concat([point(g), point(g), point(g)])) {
            if (options.length === 4) break;
            if (!Number.isInteger(q.i) || !Number.isInteger(q.j) || q.i > XMAX * g.bx || q.j > YMAX * g.by) continue;
            const t = coord(q, g); if (faux.has(t)) continue;
            faux.add(t); options.push({ t, ok: false });
          }
          shuffle(options).forEach(o => {
            const b = h('button', { class: 'etiquette', html: o.t });
            b.onclick = () => {
              choix.querySelectorAll('button').forEach(x => { x.disabled = true; });
              if (o.ok) { justes++; touches++; score += 15; sound('boom'); b.classList.add('bonne'); info.innerHTML = 'Coordonnées exactes : le canonnier le coule ! +15'; mer.querySelector('.impacts').innerHTML = ''; impact(g, P, 'coule'); }
              else { sound('bad'); b.classList.add('mauvaise'); info.innerHTML = `Non, le navire est en ${coord(P, g)} : on lit d’abord l’axe horizontal, puis l’axe vertical.`; }
              fini();
            };
            choix.append(b);
          });
        }
      }
      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({ title: 'Fin de la bataille !', message: `<strong>${justes} tir${justes > 1 ? 's' : ''} précis</strong> sur ${TOURS} et ${touches} navire${touches > 1 ? 's' : ''} coulé${touches > 1 ? 's' : ''}.`,
          score, best, stars: justes >= 9 ? 3 : justes >= 6 ? 2 : 1, onReplay: start, backHref });
      }
      tour();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.bataille = mount;
})(window.MJ);
