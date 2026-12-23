/* Jeu « Canon à bulles » : une question s'affiche, des bulles portant des réponses montent.
   Il faut tirer (clic ou toucher) sur la bonne bulle avant qu'elle ne s'échappe.
   Données attendues : content.bubbleQuestion() -> { q, why, choices:[{ html, good }] }. */
(function (MJ) {
  const { h, sound, endScreen, shuffle } = MJ.U;
  const DUREE = 60, VIES = 3, TAILLE = 96;

  function mount(root, { content, art, scoreId, backHref }) {
    let raf = 0, tick = 0, alive = true;

    function setup() {
      cancelAnimationFrame(raf); clearInterval(tick);
      /* Textes propres à l'univers (facultatif) : content.bullesTextes */
      const T = Object.assign({ titre: 'Canon à bulles', intro: 'Un calcul apparaît en haut. Clique ou touche la bulle qui porte la bonne réponse.', feu: '💥 Feu !', perdu: 'Le navire a coulé !', fini: 'Fin de la bataille !' }, content.bullesTextes);
      const hudScore = h('span', { class: 'pill' }, 'Score : 0');
      const hudLives = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const hudTime = h('span', { class: 'pill' }, `⏱ ${DUREE} s`);
      const info = h('p', { style: 'margin:0;font-weight:700;min-height:1.5em', 'aria-live': 'polite' }, 'Vise la bulle qui porte le bon résultat !');
      const stage = h('div', { class: 'stage bul-stage', html: art.bullesBg() });
      const question = h('div', { class: 'bul-question' });
      const cannon = h('div', { class: 'bul-cannon', html: art.cannon() });
      cannon.querySelector('.barrel').setAttribute('transform', 'rotate(-90)');
      stage.append(question, cannon);

      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudScore, hudLives, hudTime)), stage);

      const startLayer = h('div', { class: 'bul-start' },
        h('div', { class: 'modal-card' },
          h('h2', {}, T.titre),
          h('p', {}, T.intro),
          h('p', {}, `Tu as ${VIES} vies et ${DUREE} secondes. Une erreur ou une bonne bulle qui s'envole coûte une vie.`),
          h('button', { class: 'btn', onclick: () => { startLayer.remove(); play(); } }, T.feu)
        ));
      stage.append(startLayer);

      function play() {
        let score = 0, lives = VIES, time = DUREE, streak = 0, answered = 0, bubbles = [], busy = false, last = performance.now(), over = false;

        tick = setInterval(() => {
          time--; hudTime.textContent = `⏱ ${time} s`;
          if (time <= 0) end();
        }, 1000);

        /* Vitesse de montée en px/s : lente au début, accélère un peu avec les bonnes réponses */
        function speed() { return 24 + Math.min(answered, 15) * 1.6; }

        function newQuestion() {
          if (over) return;   // bonne bulle touchée juste avant la fin : pas de nouvelle question
          bubbles.forEach(b => b.el.remove()); bubbles = [];
          const Q = content.bubbleQuestion();
          question.innerHTML = Q.q;
          const W = stage.clientWidth, H = stage.clientHeight;
          const lanes = shuffle([0, 1, 2, 3]);
          const laneW = (W - 40) / 4;
          Q.choices.forEach((c, i) => {
            const el = h('div', { class: 'bul-bubble', html: c.html });
            const b = {
              el, good: c.good, html: c.html,
              x: 20 + lanes[i] * laneW + (laneW - TAILLE) / 2 + (Math.random() - .5) * 20,
              y: H - TAILLE * .6 + Math.random() * 60,
              v: speed() * (0.85 + Math.random() * 0.35),
              phase: Math.random() * 6.28
            };
            el.addEventListener('pointerdown', e => { e.stopPropagation(); shoot(b); });
            stage.append(el);
            bubbles.push(b);
          });
          question.dataset.why = Q.why;
          busy = false;
        }

        function aim(x, y) {
          const r = cannon.getBoundingClientRect(), s = stage.getBoundingClientRect();
          const cx = r.left - s.left + r.width / 2, cy = r.top - s.top + r.height / 2;
          const ang = Math.atan2(y - cy, x - cx) * 180 / Math.PI;
          cannon.querySelector('.barrel').setAttribute('transform', `rotate(${Math.max(-175, Math.min(-5, ang))})`);
          return [cx, cy];
        }

        function floatText(x, y, txt, color) {
          const f = h('div', { class: 'bul-float', style: `left:${x}px;top:${y}px;color:${color}` }, txt);
          stage.append(f); setTimeout(() => f.remove(), 900);
        }

        /* Explosion en 3 images (sprites du thème), sinon rien */
        function boom(x, y) {
          const frames = art.img && art.img.explosion;
          if (!frames) return;
          const fx = h('img', { class: 'bul-boom', src: frames[0], alt: '', style: `left:${x}px;top:${y}px` });
          stage.append(fx);
          frames.slice(1).forEach((src, i) => setTimeout(() => { fx.src = src; }, 90 * (i + 1)));
          setTimeout(() => fx.remove(), 90 * frames.length + 60);
        }

        function shoot(b) {
          if (busy || over || !b.el.isConnected) return;
          const tx = b.x + TAILLE / 2, ty = b.y + TAILLE / 2;
          const [cx, cy] = aim(tx, ty);
          sound('boom');
          const ball = art.img && art.img.boulet
            ? h('img', { class: 'bul-ball', src: art.img.boulet, alt: '' })
            : h('div', { class: 'bul-ball' });
          stage.append(ball);
          const t0 = performance.now(), D = 180;
          busy = true;
          (function fly(now) {
            const k = Math.min(1, (now - t0) / D);
            const x = cx + (b.x + TAILLE / 2 - cx) * k, y = cy + (b.y + TAILLE / 2 - cy) * k;
            ball.style.transform = `translate(${x - 9}px, ${y - 9}px)`;
            if (k < 1) requestAnimationFrame(fly); else { ball.remove(); hit(b); }
          })(t0);
        }

        function hit(b) {
          if (over) return;
          if (b.good) {
            sound('pop');
            streak++; answered++;
            const gain = 10 + Math.min(streak - 1, 5) * 2;
            score += gain; hudScore.textContent = `Score : ${score}`;
            floatText(b.x + 20, b.y, `+${gain}`, '#1b8a4c');
            b.el.classList.add('pop');
            boom(b.x + TAILLE / 2, b.y + TAILLE / 2);
            info.textContent = streak >= 3 ? `Série de ${streak} ! Bonus de précision.` : 'Touché !';
            bubbles = bubbles.filter(x => x !== b);
            setTimeout(newQuestion, 450);
          } else {
            sound('bad');
            streak = 0;
            b.el.classList.add('wrong');
            floatText(b.x + 20, b.y, '−1 ❤️', '#c23a2b');
            info.innerHTML = 'Raté ! ' + (question.dataset.why || '');
            setTimeout(() => { b.el.remove(); }, 350);
            bubbles = bubbles.filter(x => x !== b);
            busy = false;
            loseLife();
          }
        }

        function loseLife() {
          lives--; hudLives.textContent = lives > 0 ? '❤️'.repeat(lives) : '💀';
          if (lives <= 0) end();
        }

        // Tir dans le vide : le canon vise quand même, pour le plaisir
        stage.addEventListener('pointerdown', e => {
          if (over) return;
          const s = stage.getBoundingClientRect(); aim(e.clientX - s.left, e.clientY - s.top);
        });

        function frame(now) {
          if (!alive || over) return;
          const dt = Math.min(.05, (now - last) / 1000); last = now;
          for (const b of bubbles) {
            b.y -= b.v * dt; b.phase += dt * 2;
            b.el.style.transform = `translate(${b.x + Math.sin(b.phase) * 10}px, ${b.y}px)`;
          }
          const escaped = bubbles.find(b => b.good && b.y < -TAILLE);
          if (escaped && !busy) {
            streak = 0;
            info.innerHTML = 'La bonne bulle s’est envolée… ' + (question.dataset.why || '');
            floatText(stage.clientWidth / 2, 70, '−1 ❤️', '#c23a2b');
            sound('bad');
            loseLife();
            if (!over) newQuestion();
          }
          // les mauvaises bulles parties trop haut redescendent par le bas
          bubbles.forEach(b => { if (!b.good && b.y < -TAILLE) b.y = stage.clientHeight + 30; });
          raf = requestAnimationFrame(frame);
        }

        function end() {
          if (over) return;
          over = true; clearInterval(tick); cancelAnimationFrame(raf);
          bubbles.forEach(b => b.el.remove());
          const best = MJ.Store.record(scoreId, score);
          const stars = score >= 140 ? 3 : score >= 70 ? 2 : score > 0 ? 1 : 0;
          endScreen({
            title: lives <= 0 ? T.perdu : T.fini,
            message: `Tu as trouvé <strong>${answered} bonne${answered > 1 ? 's' : ''} réponse${answered > 1 ? 's' : ''}</strong>.`,
            score, best, stars, onReplay: setup, backHref
          });
        }

        newQuestion();
        raf = requestAnimationFrame(t => { last = t; frame(t); });
      }
    }

    setup();
    return () => { alive = false; cancelAnimationFrame(raf); clearInterval(tick); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.bulles = mount;
})(window.MJ);
