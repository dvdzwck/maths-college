/* Mini-jeu « La chasse aux angles droits » (6e · reconnaître des droites perpendiculaires).
   Le train défile : derrière chaque fenêtre, deux droites se coupent. On ne touche que les fenêtres
   où elles sont vraiment perpendiculaires. Attention aux pièges, des angles proches de 90°.
   Une partie dure 90 s, avec 3 vies ; les fenêtres défilent lentement. */
(function (MJ) {
  const { h, rand, pick, sound, endScreen } = MJ.U;
  const { fig } = MJ.Geo;
  const DUREE = 90, VIES = 3, LARG = 150, ESPACE = 20;

  function mount(root, { scoreId, backHref }) {
    let raf = 0, tick = 0, alive = true;

    function setup() {
      cancelAnimationFrame(raf); clearInterval(tick);
      const hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES)), hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`);
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche seulement les fenêtres où les droites sont perpendiculaires.');
      const piste = h('div', { class: 'ang-piste' });
      const stage = h('div', { class: 'stage ang-stage' }, h('div', { class: 'ang-ciel' }), piste, h('div', { class: 'ang-rails' }));
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudS, hudV, hudT)), stage);
      MJ.Rails.accueil(stage, 'La chasse aux angles droits', [
        'Le train passe devant toi. Derrière chaque fenêtre, deux droites se coupent.',
        'Touche <strong>uniquement</strong> les fenêtres où elles forment un <strong>angle droit</strong>. Attention aux pièges à 80° ou à 100° !',
        `${DUREE} secondes, ${VIES} vies : une fenêtre touchée à tort coûte une vie.`
      ], '🔍 À l’affût !', play);

      function play() {
        let score = 0, vies = VIES, temps = DUREE, trouves = 0, serie = 0, fenetres = [], last = performance.now(), over = false, prochain = 0;
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        const vitesse = () => 44 + (DUREE - temps) * 0.25;   // px/s, lente au début

        function creer(x) {
          // un peu plus d'une fenêtre sur trois est un vrai angle droit ; les pièges se resserrent avec le temps
          const vrai = Math.random() < .4;
          const piege = Math.max(5, 14 - (DUREE - temps) / 10);
          const ecart = vrai ? 0 : pick([-1, 1]) * (piege + rand(0, 6));
          const a = rand(0, 179);
          const svg = fig({ w: 120, h: 120, droites: [{ x: 60, y: 60, a }, { x: 60 + rand(-14, 14), y: 60 + rand(-14, 14), a: a + 90 + ecart }], classe: 'ang-svg' });
          const el = h('button', { class: 'ang-fenetre', 'aria-label': 'Fenêtre', html: svg });
          const f = { el, x, vrai, ecart, fait: false };
          el.addEventListener('pointerdown', e => { e.preventDefault(); toucher(f); });
          el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toucher(f); } });
          piste.append(el); fenetres.push(f);
        }
        function toucher(f) {
          if (over || f.fait) return;
          f.fait = true;
          if (f.vrai) {
            serie++; trouves++;
            const gain = 10 + Math.min(serie - 1, 5) * 2;
            score += gain; hudS.textContent = `Score : ${score}`;
            f.el.classList.add('ok'); f.el.insertAdjacentHTML('beforeend', '<span class="ang-badge">90°</span>');
            sound('good'); info.textContent = serie >= 3 ? `Série de ${serie} ! +${gain}` : `Angle droit ! +${gain}`;
          } else {
            serie = 0; vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💀';
            f.el.classList.add('ko'); f.el.insertAdjacentHTML('beforeend', `<span class="ang-badge">${Math.round(90 - Math.abs(f.ecart))}°</span>`);
            sound('bad'); info.textContent = `Piège ! Ces droites forment un angle d’environ ${Math.round(90 - Math.abs(f.ecart))}°, pas 90°.`;
            if (vies <= 0) fin();
          }
        }
        function frame(now) {
          if (!alive || over) return;
          const dt = Math.min(.05, (now - last) / 1000); last = now;
          const v = vitesse(), Wp = piste.clientWidth;
          prochain -= v * dt;
          if (prochain <= 0) { creer(Wp + 10); prochain = LARG + ESPACE; }
          fenetres.forEach(f => {
            f.x -= v * dt; f.el.style.transform = `translateX(${f.x}px)`;
            if (f.x < -LARG - 10) {
              f.el.remove();
              if (f.vrai && !f.fait) { serie = 0; info.textContent = 'Un angle droit t’a échappé… Ouvre l’œil !'; }
            }
          });
          fenetres = fenetres.filter(f => f.el.isConnected);
          raf = requestAnimationFrame(frame);
        }
        function fin() {
          if (over) return;
          over = true; clearInterval(tick); cancelAnimationFrame(raf);
          const best = MJ.Store.record(scoreId, score);
          endScreen({
            title: vies <= 0 ? 'Trop de pièges !' : 'Terminus !',
            message: `Tu as repéré <strong>${trouves} angle${trouves > 1 ? 's' : ''} droit${trouves > 1 ? 's' : ''}</strong>.`,
            score, best, stars: score >= 200 ? 3 : score >= 100 ? 2 : score > 0 ? 1 : 0, onReplay: setup, backHref
          });
        }
        raf = requestAnimationFrame(t => { last = t; frame(t); });
      }
    }

    setup();
    return () => { alive = false; cancelAnimationFrame(raf); clearInterval(tick); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.angles = mount;
})(window.MJ);
