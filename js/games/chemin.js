/* Mini-jeu « Le chemin du trésor » (fractions égales, un même nombre sous plusieurs écritures).
   On traverse l'île case par case, en ne marchant que sur les cases égales au nombre du jour.
   Une mauvaise case : une trappe ! Il faut atteindre la colonne du trésor. */
(function (MJ) {
  const { h, frac: F, dec, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const COLS = 6, ROWS = 4, VIES = 3;
  const CIBLES = [[3, 4], [2, 5], [3, 2], [1, 4], [4, 5], [5, 2], [7, 10], [6, 5]];

  const pct = (n, d) => Number.isInteger(100 * n / d * 100) ? dec(100 * n / d) + ' %' : null;
  const decimal = (n, d) => Number.isInteger(n / d * 1000) ? dec(n / d) : null;

  /* Écritures justes de n/d (toutes différentes) */
  function justes(n, d) {
    const l = [];
    for (let k = 1; k <= 8; k++) l.push(F(n * k, d * k));
    [decimal(n, d), pct(n, d), n > d ? `${Math.floor(n / d)} + ${F(n % d, d)}` : null, `${n * 2} ÷ ${d * 2}`, `${n} ÷ ${d}`].forEach(x => x && l.push(x));
    return shuffle(l);
  }
  /* Pièges : les erreurs classiques */
  function pieges(n, d) {
    const fr = (a, b) => [F(a, b), a / b];
    const l = [fr(d, n), fr(n + 1, d + 1), fr(n + 2, d + 2), fr(n, d + 1), fr(n + 1, d), fr(n * 2, d * 3), fr(n * 3, d * 2), fr(n * 2, d + 2), fr(n * 10 + d, 100),
      [`${n},${d}`, Number(`${n}.${d}`)], [`${d},${n}`, Number(`${d}.${n}`)], [`${n}${d} %`, (10 * n + d) / 100], [`${d} ÷ ${n}`, d / n]];
    return shuffle(l.filter(([, v]) => Math.abs(v - n / d) > 1e-9).map(([x]) => x));
  }
  /* Chemin de la colonne 0 à la dernière, en avançant à droite et en montant ou descendant */
  function chemin() {
    let r = rand(0, ROWS - 1);
    const cases = [];
    for (let c = 0; c < COLS; c++) {
      cases.push([r, c]);
      if (c < COLS - 1 && Math.random() < .6) {
        const r2 = Math.max(0, Math.min(ROWS - 1, r + pick([-2, -1, 1, 2])));
        const pas = r2 > r ? 1 : -1;
        while (r !== r2) { r += pas; cases.push([r, c]); }
      }
    }
    return cases;
  }

  function mount(root, { art, scoreId, backHref }) {
    function start() {
      let niveau = 0, score = 0, vies = VIES;
      const cibles = shuffle(CIBLES).slice(0, 3);
      const hudN = h('span', { class: 'pill' }), hudV = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const titre = h('div', { class: 'chemin-cible' });
      const grille = h('div', { class: 'chemin-grille', style: `grid-template-columns: repeat(${COLS}, 1fr)` });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudN, hudV, hudS)),
        h('div', { class: 'stage chemin-board' }, titre, h('div', { class: 'chemin-ile' }, h('div', { class: 'chemin-depart' }, '⛵'), grille, h('div', { class: 'chemin-tresor' }, art.img ? h('img', { src: art.img.coffre, alt: 'Le trésor' }) : '💰'))));

      function niveauSuivant() {
        const [n, d] = cibles[niveau];
        hudN.textContent = `Île ${niveau + 1} / ${cibles.length}`;
        hudV.textContent = '❤️'.repeat(vies);
        titre.innerHTML = `Ne marche que sur les cases égales à <span class="cible">${F(n, d)}</span>`;
        info.textContent = 'Pars de la plage à gauche : avance d’une case à la fois (gauche, droite, haut ou bas).';
        const ch = chemin(), surChemin = new Set(ch.map(([r, c]) => r + ',' + c));
        const J = justes(n, d), P = pieges(n, d);
        let ji = 0, pi = 0, pos = null;
        grille.innerHTML = '';
        const cases = [];
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
          const bon = surChemin.has(r + ',' + c);
          const html = bon ? J[ji++ % J.length] : P[pi++ % P.length];
          const el = h('button', { class: 'chemin-case', html, 'aria-label': `Case ligne ${r + 1}, colonne ${c + 1}` });
          const cs = { r, c, bon, el };
          el.onclick = () => marcher(cs);
          cases.push(cs); grille.append(el);
        }
        const voisin = cs => pos ? Math.abs(cs.r - pos.r) + Math.abs(cs.c - pos.c) === 1 : cs.c === 0;
        function marcher(cs) {
          if (cs.el.classList.contains('trou') || cs === pos) return;
          if (!voisin(cs)) { info.textContent = pos ? 'Une seule case à la fois, à côté de toi !' : 'Commence par une case de la première colonne, au bord de la plage.'; sound('bad'); return; }
          if (cs.bon) {
            sound('good'); score += 5; hudS.textContent = `Score : ${score}`;
            pos && pos.el.classList.remove('ici');
            pos = cs; cs.el.classList.add('pas', 'ici');
            if (cs.c === COLS - 1) {
              score += 20 + vies * 5; hudS.textContent = `Score : ${score}`;
              sound('win'); info.innerHTML = 'Trésor trouvé ! +20';
              cases.filter(x => x.bon).forEach(x => x.el.classList.add('pas'));
              niveau++;
              setTimeout(() => (niveau < cibles.length ? niveauSuivant() : fin(true)), 1800);
            } else info.textContent = 'Bon pas ! Continue.';
          } else {
            sound('boom'); vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💀';
            cs.el.classList.add('trou');
            info.innerHTML = `Trappe ! Cette case n’est pas égale à ${F(n, d)}.`;
            if (vies <= 0) setTimeout(() => fin(false), 1400);
          }
        }
      }
      function fin(ok) {
        const best = MJ.Store.record(scoreId, score);
        endScreen({ title: ok ? 'Tous les trésors sont à toi !' : 'Tombé dans une trappe…', message: `Tu as traversé <strong>${niveau} île${niveau > 1 ? 's' : ''}</strong> sur ${cibles.length}.`,
          score, best, stars: ok ? (vies === VIES ? 3 : 2) : 1, onReplay: start, backHref });
      }
      niveauSuivant();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.chemin = mount;
})(window.MJ);
