/* Mini-jeu « Le radar » (3e · fonctions affines, lecture graphique).
   Un astéroïde fonce en ligne droite sur l'écran radar : trouve vite l'expression de sa trajectoire.
   Une manche sur deux, c'est l'inverse : l'ordinateur de bord donne l'expression, il faut trouver la bonne trajectoire.
   12 astéroïdes, 3 boucliers, bonus de rapidité. */
(function (MJ) {
  const { h, pick, shuffle, sound, endScreen } = MJ.U;
  const { nb, expr, miniGraphe } = MJ.Aff;
  const MANCHES = 12, VIES = 3;
  const AS = [-3, -2, -1, -0.5, 0.5, 1, 2, 3], BS = [-3, -2, -1, 0, 1, 2, 3];

  /* La bonne fonction et trois pièges proches (a et b inversés, signe de a, b changé…) */
  function tirage() {
    const a = pick(AS), b = pick(BS);
    const cles = new Set([a + '|' + b]);
    const pieges = [];
    const essais = shuffle([[b, a], [-a, b], [a, -b], [a, b + pick([-1, 1])], [a + pick([-1, 1]), b], [-a, -b], [a * 2, b]]);
    for (const [x, y] of essais) {
      if (pieges.length >= 3) break;
      if (x === 0 || Math.abs(x) > 3 || Math.abs(y) > 4) continue;
      const k = x + '|' + y; if (cles.has(k)) continue;
      cles.add(k); pieges.push([x, y]);
    }
    while (pieges.length < 3) { const x = pick(AS), y = pick(BS), k = x + '|' + y; if (!cles.has(k)) { cles.add(k); pieges.push([x, y]); } }
    return { a, b, pieges };
  }

  /* La soucoupe-astéroïde, posée au bout visible de la trajectoire */
  function ovni(R, T, art) {
    let x = 4.2, y = T.a * x + T.b;
    if (y > 4.5) { y = 4.5; x = (y - T.b) / T.a; } else if (y < -4.5) { y = -4.5; x = (y - T.b) / T.a; }
    return `<image href="${art.img.soucoupe}" x="${R.X(x) - 26}" y="${R.Y(y) - 13}" width="52" height="26" class="rad-ovni"/>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let timer = 0;
    function start() {
      clearTimeout(timer);
      let n = 0, vies = VIES, score = 0, justes = 0, t0 = 0, fini = false, enCours = false;
      const hudN = h('span', { class: 'pill' }), hudV = h('span', { class: 'pill' }, '🛡️'.repeat(VIES)), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Trouve la trajectoire de l’astéroïde avant l’impact !');
      const ecran = h('div', { class: 'rad-ecran' });
      const consigne = h('div', { class: 'rad-consigne' });
      const choix = h('div', { class: 'rad-choix' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudN, hudV, hudS)),
        h('div', { class: 'stage rad-board' }, h('div', { class: 'rad-haut' }, ecran, h('div', { class: 'rad-droite' }, consigne, choix))));

      function manche() {
        if (vies <= 0 || n >= MANCHES) return fin();
        n++; hudN.textContent = `Astéroïde ${n} / ${MANCHES}`;
        const T = tirage();
        const inverse = n % 2 === 0;
        const options = shuffle([[T.a, T.b, true], ...T.pieges.map(([a, b]) => [a, b, false])]);
        const R = MJ.Repere({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, ux: 28, classe: 'rad-svg', fondCol: '#0f3b2e', grilleCol: '#1f5e49', axeCol: '#8ff0b0' });
        if (!inverse) {
          ecran.innerHTML = R.svg(R.droite(T.a, T.b, { col: '#ffd84a', w: 4, classe: 'rad-traj' }) + ovni(R, T, art));
          consigne.innerHTML = 'Quelle est l’équation de la trajectoire ?';
          choix.className = 'rad-choix';
          choix.innerHTML = '';
          options.forEach(([a, b, ok]) => choix.append(h('button', { class: 'rad-btn', onclick: e => repondre(ok, e.currentTarget, T) }, `f(x) = ${expr(a, b)}`)));
        } else {
          ecran.innerHTML = `<div class="rad-ordre"><small>Ordinateur de bord</small><strong>f(x) = ${expr(T.a, T.b)}</strong><span>Touche la bonne trajectoire.</span></div>`;
          consigne.innerHTML = 'Quelle trajectoire correspond ?';
          choix.className = 'rad-choix rad-graphes';
          choix.innerHTML = '';
          options.forEach(([a, b, ok]) => choix.append(h('button', { class: 'rad-btn rad-mini', 'aria-label': 'Une trajectoire', onclick: e => repondre(ok, e.currentTarget, T), html: miniGraphe(a, b, { classe: 'rad-mini-svg', n: 5 }) })));
        }
        enCours = true; t0 = performance.now();
      }

      function repondre(ok, bouton, T) {
        if (!enCours || fini) return;
        enCours = false;
        choix.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const why = `L’ordonnée à l’origine est b = ${nb(T.b)} et quand x augmente de 1, y ${T.a > 0 ? 'monte' : 'descend'} de ${nb(Math.abs(T.a))} : a = ${nb(T.a)}.`;
        if (ok) {
          const sec = (performance.now() - t0) / 1000, gain = 10 + Math.max(0, Math.round(12 - sec));
          score += gain; justes++; hudS.textContent = `Score : ${score}`; sound('good');
          bouton.classList.add('bonne');
          info.innerHTML = `<strong>Astéroïde dévié ! +${gain}</strong> ${why}`;
        } else {
          vies--; hudV.textContent = vies > 0 ? '🛡️'.repeat(vies) : '💥'; sound('bad');
          bouton.classList.add('mauvaise');
          info.innerHTML = `<strong>Impact !</strong> ${why}`;
        }
        timer = setTimeout(manche, ok ? 1500 : 3200);
      }

      function fin() {
        fini = true;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Boucliers détruits…' : 'Ciel dégagé !',
          message: `<strong>${justes}</strong> astéroïde${justes > 1 ? 's' : ''} dévié${justes > 1 ? 's' : ''} sur ${n}.`,
          score, best, stars: justes >= 11 ? 3 : justes >= 8 ? 2 : 1, onReplay: start, backHref
        });
      }
      manche();
    }
    start();
    return () => clearTimeout(timer);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.radar = mount;
})(window.MJ);
