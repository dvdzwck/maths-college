/* Mini-jeu « Le saut de la planche » (repérer une fraction sur une droite graduée).
   La planche est graduée ; on touche l'endroit exact où le moussaillon doit atterrir.
   À côté du bon point : plouf, les requins ! */
(function (MJ) {
  const { h, frac: F, rand, pick, dec, sound, endScreen } = MJ.U;
  const SAUTS = 10, VIES = 3;
  const X0 = 60, X1 = 940; // extrémités de la planche dans le dessin (viewBox 1000 × 300)

  function cible(k) {
    const b = pick(k < 3 ? [2, 3, 4] : k < 6 ? [3, 4, 5, 6] : [4, 5, 6, 8, 10]);
    const N = k < 3 ? 2 : 3;
    let a; do { a = rand(1, N * b); } while (a % b === 0);
    const forme = k < 3 ? 'frac' : pick(['frac', 'frac', 'mixte', b === 2 || b === 4 || b === 5 || b === 10 ? 'dec' : 'frac']);
    const html = forme === 'mixte' ? `${Math.floor(a / b)} + ${F(a % b, b)}` : forme === 'dec' ? dec(a / b) : F(a, b);
    return { a, b, N, html };
  }

  function mount(root, { art, scoreId, backHref }) {
    function start() {
      let k = 0, score = 0, vies = VIES, serie = 0, occupe = false;
      const hudK = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const consigne = h('div', { class: 'planche-cible' });
      const dessin = h('div', { class: 'planche-svg' });
      const pirate = h('img', { class: 'planche-pirate', src: art.img ? art.img.pirate : '', alt: 'Le moussaillon' });
      const stage = h('div', { class: 'stage planche-board' }, consigne, h('div', { class: 'planche-zone' }, dessin, pirate));
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudK, hudV, hudS)), stage);

      let C;
      const xDe = v => X0 + (X1 - X0) * v / C.N;
      function tour() {
        C = cible(k); occupe = false;
        hudK.textContent = `Saut ${k + 1} / ${SAUTS}`;
        consigne.innerHTML = `Saute sur ${C.html}`;
        info.textContent = 'Touche la planche à l’endroit exact.';
        let ticks = '';
        for (let i = 0; i <= C.N * C.b; i++) {
          const x = xDe(i / C.b), entier = i % C.b === 0;
          ticks += `<line x1="${x}" y1="${entier ? 150 : 158}" x2="${x}" y2="${entier ? 196 : 186}" stroke="#3b2a1a" stroke-width="${entier ? 5 : 3}"/>`;
          if (entier) ticks += `<text x="${x}" y="235" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="34" fill="#3b2a1a">${i / C.b}</text>`;
        }
        dessin.innerHTML = `<svg viewBox="0 0 1000 300" role="img" aria-label="Planche graduée de 0 à ${C.N}, chaque unité partagée en ${C.b}">
          <rect x="0" y="250" width="1000" height="50" fill="#1aa6c8"/>
          <path class="p-waves" d="M0 255 Q 25 245 50 255 T 100 255 T 150 255 T 200 255 T 250 255 T 300 255 T 350 255 T 400 255 T 450 255 T 500 255 T 550 255 T 600 255 T 650 255 T 700 255 T 750 255 T 800 255 T 850 255 T 900 255 T 950 255 T 1000 255 T 1050 255 T 1100 255 T 1150 255 T 1200 255 V 300 H 0 Z" fill="#0b6f9e"/>
          <g class="requin"><path d="M300 262 l18 -34 l22 34 z" fill="#5c6b7a" stroke="#3b2a1a" stroke-width="3"/></g>
          <g class="requin r2"><path d="M700 262 l18 -34 l22 34 z" fill="#5c6b7a" stroke="#3b2a1a" stroke-width="3"/></g>
          <rect x="${X0 - 20}" y="160" width="${X1 - X0 + 40}" height="24" rx="8" fill="#c97b35" stroke="#3b2a1a" stroke-width="4"/>
          ${ticks}
          <g class="marques"></g>
        </svg>`;
        pirate.style.left = (100 * xDe(0) / 1000) + '%';
        pirate.classList.remove('plouf', 'saute');
      }

      dessin.addEventListener('pointerdown', e => {
        if (occupe) return;
        const svg = dessin.querySelector('svg'), r = svg.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width * 1000;
        const i = Math.round((x - X0) / (X1 - X0) * C.N * C.b);
        if (i < 0 || i > C.N * C.b) return;
        occupe = true;
        const bon = i === C.a;
        pirate.classList.add('saute');
        pirate.style.left = (100 * xDe(i / C.b) / 1000) + '%';
        const g = svg.querySelector('.marques');
        g.innerHTML = `<circle cx="${xDe(C.a / C.b)}" cy="172" r="13" fill="${bon ? '#2fb36b' : '#ffcf3f'}" stroke="#3b2a1a" stroke-width="3"/>`;
        setTimeout(() => {
          pirate.classList.remove('saute');
          if (bon) {
            serie++; const gain = 10 + Math.min(serie - 1, 4) * 2; score += gain;
            hudS.textContent = `Score : ${score}`; sound('good');
            info.innerHTML = `Atterrissage parfait ! +${gain}`;
          } else {
            serie = 0; vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💀';
            pirate.classList.add('plouf'); sound('boom');
            const q = Math.floor(C.a / C.b);
            info.innerHTML = `Plouf ! ${C.html} = ${F(C.a, C.b)}${q ? ` = ${q} + ${F(C.a % C.b, C.b)}` : ''} : on compte ${C.a} ${['', '', 'demis', 'tiers', 'quarts', 'cinquièmes', 'sixièmes', '', 'huitièmes', '', 'dixièmes'][C.b] || 'parts'} depuis 0 (point jaune).`;
          }
          setTimeout(() => { k++; (k < SAUTS && vies > 0) ? tour() : fin(); }, bon ? 1000 : 2600);
        }, 550);
      });

      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({ title: vies > 0 ? 'Tous les sauts sont faits !' : 'Les requins ont gagné…', message: `Tu as fait <strong>${k} saut${k > 1 ? 's' : ''}</strong>.`,
          score, best, stars: vies === VIES ? 3 : vies >= 1 ? 2 : 1, onReplay: start, backHref });
      }
      tour();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.planche = mount;
})(window.MJ);
