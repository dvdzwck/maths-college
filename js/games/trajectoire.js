/* Mini-jeu « Le plan de vol » (3e · représentation graphique d'une fonction affine).
   L'ordinateur de bord donne la trajectoire f(x) = ax + b. Place deux points de la droite sur le quadrillage,
   puis lance la fusée : elle suit la droite tracée par tes deux points. 8 missions, 2 essais chacune. */
(function (MJ) {
  const { h, pick, sound, endScreen } = MJ.U;
  const { nb, par, expr } = MJ.Aff;
  const MISSIONS = 8;
  const AS = [1, 2, 3, -1, -2, -3, 0.5, -0.5], BS = [-3, -2, -1, 0, 1, 2, 3];

  function mount(root, { art, scoreId, backHref }) {
    let raf = 0;
    function start() {
      cancelAnimationFrame(raf);
      let m = 0, score = 0, parfaits = 0;
      const hudN = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Clique sur deux points du quadrillage qui sont sur la trajectoire.');
      const ordre = h('div', { class: 'r-consigne e-consigne' });
      const zone = h('div', { class: 'traj-zone' });
      const btnEff = h('button', { class: 'btn ghost small', onclick: () => { if (!bloque) { pts = []; dessiner(); } } }, '🧽 Effacer');
      const btnGo = h('button', { class: 'btn', onclick: () => lancer() }, '🚀 Lancer la fusée');
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudN, hudS)),
        h('div', { class: 'stage e-stage' }, ordre, zone, h('div', { class: 'r-outils' }, btnEff, btnGo)));

      const R = MJ.Repere({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, ux: 32, classe: 'traj-svg' });
      let a, b, pts = [], essai = 1, bloque = false, extra = '';

      function mission() {
        if (m >= MISSIONS) return fin();
        m++; hudN.textContent = `Mission ${m} / ${MISSIONS}`;
        do { a = pick(AS); b = pick(BS); } while (m <= 2 && Math.abs(a) === 0.5);
        if (m === 1) b = 0;
        pts = []; essai = 1; bloque = false; extra = '';
        ordre.innerHTML = `Trajectoire demandée : <strong>f(x) = ${expr(a, b)}</strong>`;
        info.textContent = b === 0 ? 'Fonction linéaire : la droite passe par l’origine. Place deux points de la droite.' : 'Clique sur deux points du quadrillage qui sont sur la trajectoire.';
        btnGo.disabled = true;
        dessiner();
      }

      function dessiner(fusee = '') {
        let c = extra;
        if (pts.length === 2) {
          const [p, q] = pts;
          if (p[0] !== q[0]) { const aa = (q[1] - p[1]) / (q[0] - p[0]); c += R.droite(aa, p[1] - aa * p[0], { col: '#ff7a1a', w: 3, dash: true }); }
          else c += `<line x1="${R.X(p[0])}" y1="${R.Y(-6)}" x2="${R.X(p[0])}" y2="${R.Y(6)}" stroke="#ff7a1a" stroke-width="3" stroke-dasharray="7 5"/>`;
        }
        pts.forEach(([x, y], i) => { c += R.point(x, y, { col: '#5b3df5', r: 7, nom: `(${nb(x)} ; ${nb(y)})` }); });
        zone.innerHTML = R.svg(c + fusee);
        const svg = zone.querySelector('svg');
        svg.addEventListener('pointerdown', clic);
      }

      function clic(e) {
        if (bloque) return;
        const svg = e.currentTarget, r = svg.getBoundingClientRect();
        const px = (e.clientX - r.left) * R.W / r.width, py = (e.clientY - r.top) * R.H / r.height;
        const [x, y] = R.inv(px, py).map(Math.round);
        if (x < -6 || x > 6 || y < -6 || y > 6) return;
        const i = pts.findIndex(p => p[0] === x && p[1] === y);
        if (i >= 0) pts.splice(i, 1);
        else { if (pts.length === 2) pts.shift(); pts.push([x, y]); }
        sound('pop');
        btnGo.disabled = pts.length < 2;
        info.textContent = pts.length < 2 ? 'Encore un point.' : 'Deux points posés : lance la fusée !';
        dessiner();
      }

      function lancer() {
        if (bloque || pts.length < 2) return;
        const faux = pts.filter(([x, y]) => Math.abs(a * x + b - y) > 1e-9);
        bloque = true; btnGo.disabled = true;
        const [p, q] = pts;
        if (p[0] === q[0]) { voler(null, false, faux); return; }
        const aa = (q[1] - p[1]) / (q[0] - p[0]);
        voler([aa, p[1] - aa * p[0]], !faux.length, faux);
      }

      /* La fusée suit la droite de l'élève, de gauche à droite */
      function voler(d, ok, faux) {
        if (!d) return resultat(ok, faux);
        const bb = R.bornes(d[0], d[1]); if (!bb) return resultat(ok, faux);
        const [lo, hi] = bb, t0 = performance.now(), D = 1600;
        const ang = -Math.atan2(R.Y(d[0] * hi + d[1]) - R.Y(d[0] * lo + d[1]), R.X(hi) - R.X(lo)) * 180 / Math.PI;
        (function pas(now) {
          const k = Math.min(1, (now - t0) / D), x = lo + (hi - lo) * k, y = d[0] * x + d[1];
          const X = R.X(x), Y = R.Y(y);
          dessiner(`<image href="${art.img.fusee}" x="${X - 22}" y="${Y - 22}" width="44" height="44" transform="rotate(${45 - ang} ${X} ${Y})"/>`);
          if (k < 1) raf = requestAnimationFrame(pas); else resultat(ok, faux);
        })(t0);
      }

      function resultat(ok, faux) {
        const verif = ([x, y]) => `f(${nb(x)}) = ${nb(a)} × ${par(x)}${b ? ` ${b < 0 ? '−' : '+'} ${nb(Math.abs(b))}` : ''} = ${nb(a * x + b)}${Math.abs(a * x + b - y) > 1e-9 ? `, pas ${nb(y)}` : ' ✔'}`;
        if (ok) {
          const gain = essai === 1 ? 10 : 5; score += gain; if (essai === 1) parfaits++;
          hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Trajectoire parfaite ! +${gain}</strong> ${pts.map(verif).join(' ; ')}.`;
          setTimeout(mission, 2200);
        } else if (essai === 1) {
          essai = 2; sound('bad');
          info.innerHTML = `<strong>La fusée sort de sa route.</strong> ${faux.length ? faux.map(verif).join(' ; ') + '.' : ''} Corrige tes points et relance.`;
          bloque = false; btnGo.disabled = false;
        } else {
          sound('bad');
          extra = R.droite(a, b, { col: '#2f9a5a', w: 4, nom: 'bonne trajectoire' });
          const xs = [-4, -2, 0, 2, 4].filter(x => Math.abs(a * x + b) <= 6);
          info.innerHTML = `<strong>Voici la bonne trajectoire (en vert).</strong> Par exemple f(0) = ${nb(b)} et f(${xs[xs.length - 1]}) = ${nb(a * xs[xs.length - 1] + b)} : on place (0 ; ${nb(b)}) et (${xs[xs.length - 1]} ; ${nb(a * xs[xs.length - 1] + b)}).`;
          dessiner();
          setTimeout(mission, 4200);
        }
      }

      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Toutes les fusées sont en orbite !',
          message: `<strong>${parfaits}</strong> trajectoire${parfaits > 1 ? 's' : ''} réussie${parfaits > 1 ? 's' : ''} du premier coup sur ${MISSIONS}.`,
          score, best, stars: parfaits >= 7 ? 3 : parfaits >= 5 ? 2 : 1, onReplay: start, backHref
        });
      }
      mission();
    }
    start();
    return () => cancelAnimationFrame(raf);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.trajectoire = mount;
})(window.MJ);
