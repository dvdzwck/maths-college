/* Mini-jeu « Le drone livreur » (3e · se repérer dans un pavé droit).
   Le drone vole dans l'entrepôt (un pavé droit de 6 × 4 × 4, origine dans le coin du sol à gauche devant).
   Une adresse (x ; y ; z) s'affiche : déplace le drone avec les flèches, puis livre le colis.
   Le drone repart de l'endroit où il vient de livrer : il faut lire sa position sur la figure (ombre au sol, quadrillage).
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, rand, sound, endScreen } = MJ.U;
  const L = 6, P = 4, H = 4;

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    const onKey = e => root._onKey && root._onKey(e);
    document.addEventListener('keydown', onKey);

    function start() {
      clearInterval(tick);
      const { Pave, c3 } = MJ.Esp;
      const R = Pave({ L, P, H, u: 58, marge: 34, classe: 'dr-svg' });
      let pos = [0, 0, 0], cible = null, score = 0, justes = 0, total = 0, serie = 0, joue = false, fini = false;
      const S = MJ.U.serie();

      const { hudT, hudQ } = S, hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Amène le drone à l’adresse indiquée, puis livre le colis.');
      const adresse = h('div', { class: 'dr-adresse' });
      const zone = h('div', { class: 'dr-zone' });
      zone.innerHTML = R.svg(R.piece() + R.graduations(14) + R.axes()
        + `<g class="dr-ombre"></g><g class="dr-drone" style="transition:transform .18s"><image href="${art.img.drone}" x="-50" y="-36" width="100" height="31"/><image class="dr-colis" href="${art.img.colis}" x="-14" y="-12" width="28" height="19"/><circle r="6" fill="#e8892b" stroke="#fff" stroke-width="2.5"/></g>`
        + `<g class="dr-depot"></g>`)
        + `<p class="g-donnees">Entrepôt : <span class="g-x">${L} m</span> de longueur, <span class="g-y">${P} m</span> de profondeur, <span class="g-z">${H} m</span> de hauteur.<br>Origine : le coin du sol, devant à gauche. Un carreau = 1 m.</p>`;
      const svg = zone.querySelector('svg'), gDrone = svg.querySelector('.dr-drone'), gOmbre = svg.querySelector('.dr-ombre'), gDepot = svg.querySelector('.dr-depot');

      const bouton = (txt, titre, d) => h('button', { class: 'dr-btn', title: titre, 'aria-label': titre, onclick: () => bouger(d) }, txt);
      const manette = h('div', { class: 'dr-manette' },
        h('div', { class: 'dr-axe dr-x' }, h('span', {}, 'longueur ', h('span', { class: 'g-var' }, 'x')), bouton('◀', 'Reculer en longueur', [-1, 0, 0]), bouton('▶', 'Avancer en longueur', [1, 0, 0])),
        h('div', { class: 'dr-axe dr-y' }, h('span', {}, 'profondeur ', h('span', { class: 'g-var' }, 'y')), bouton('↙', 'Revenir vers l’avant', [0, -1, 0]), bouton('↗', 'S’enfoncer vers le fond', [0, 1, 0])),
        h('div', { class: 'dr-axe dr-z' }, h('span', {}, 'hauteur ', h('span', { class: 'g-var' }, 'z')), bouton('▼', 'Descendre', [0, 0, -1]), bouton('▲', 'Monter', [0, 0, 1])),
        h('button', { class: 'btn dr-livrer', onclick: () => livrer() }, '📦 Livrer'),
        h('p', { class: 'dr-clavier' }, 'Clavier : ← → longueur, Page↑ Page↓ profondeur, ↑ ↓ hauteur, Entrée pour livrer.'));

      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudQ, hudT, hudS)),
        h('div', { class: 'stage g-stage dr-board' }, adresse, h('div', { class: 'dr-haut' }, zone, manette)));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le drone livreur'),
        h('p', {}, 'L’entrepôt est un pavé droit : 6 m de longueur, 4 m de profondeur, 4 m de hauteur. L’unité est 1 m : un carreau = 1 m. Chaque colis a une adresse (abscisse ; ordonnée ; altitude). Déplace le drone, puis appuie sur « Livrer ».'),
        h('p', {}, `Attention : le drone repart de l’endroit de sa dernière livraison. Aide-toi de son ombre au sol. ${S.regle}`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🚁 Décoller')));
      root.querySelector('.dr-board').append(intro);

      function dessiner() {
        const [x, y] = R.X(...pos);
        gDrone.style.transform = `translate(${x}px, ${y}px)`;
        gOmbre.innerHTML = R.ombre(...pos);
      }
      function bouger(d) {
        if (!joue || fini) return;
        const n = pos.map((c, i) => c + d[i]);
        if (n[0] < 0 || n[0] > L || n[1] < 0 || n[1] > P || n[2] < 0 || n[2] > H) { sound('bad'); info.textContent = 'Le drone touche un mur de l’entrepôt !'; return; }
        pos = n; sound('flip'); dessiner();
      }
      function nouvelleCible() {
        if (!S.suivante()) { joue = false; setTimeout(fin, 1600); return; }
        let c;
        do c = [rand(0, L), rand(0, P), rand(1, H)];
        while (c.filter((v, i) => v !== pos[i]).length < 2);
        cible = c;
        adresse.innerHTML = `Adresse de livraison : <strong>${c3(c)}</strong>`;
        adresse.classList.remove('g-flash'); void adresse.offsetWidth; adresse.classList.add('g-flash');
      }
      function livrer() {
        if (!joue || fini) return;
        total++;
        if (pos.every((v, i) => v === cible[i])) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Colis livré en ${c3(pos)} ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
          const [x, y] = R.X(...pos);
          gDepot.innerHTML = `<g class="dr-pose" style="transform:translate(${x}px, ${y}px)"><image href="${art.img.colis}" x="-17" y="0" width="34" height="23"/></g>`;
        } else {
          serie = 0; sound('bad');
          info.innerHTML = `<strong>Mauvaise adresse !</strong> Le drone est en ${c3(pos)}, le client attendait en ${c3(cible)}.`;
        }
        nouvelleCible();
      }
      root._onKey = e => {
        if (!joue || fini || e.target.closest && e.target.closest('input')) return;
        const k = { ArrowLeft: [-1, 0, 0], ArrowRight: [1, 0, 0], PageUp: [0, 1, 0], PageDown: [0, -1, 0], ArrowUp: [0, 0, 1], ArrowDown: [0, 0, -1] }[e.key];
        if (k) { e.preventDefault(); bouger(k); } else if (e.key === 'Enter') { e.preventDefault(); livrer(); }
      };

      function jouer() {
        joue = true;
        S.demarrer();
        nouvelleCible();
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); S.stop();
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin de la tournée de livraison !',
          message: `<strong>${justes}</strong> colis livré${justes > 1 ? 's' : ''} à la bonne adresse sur ${total}, en ${S.duree()}.`,
          score, best, stars: MJ.U.etoilesSerie(justes, S.nb), onReplay: start, backHref
        });
      }
      dessiner();
    }
    start();
    return () => { clearInterval(tick); document.removeEventListener('keydown', onKey); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.drone = mount;
})(window.MJ);
