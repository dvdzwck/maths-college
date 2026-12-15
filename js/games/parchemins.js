/* Mini-jeu « Les parchemins volants » (5e · calcul littéral, partie I : produire une expression).
   Un parchemin portant une phrase (« le triple de n, plus 1 ») tombe lentement du haut de la tour.
   Touche le chaudron qui porte l'expression littérale correspondante avant que le parchemin touche le sol.
   Partie de 60 s, 3 vies. Le parchemin tombe un peu plus vite à chaque bonne réponse. */
(function (MJ) {
  const { h, pick, shuffle, sound, endScreen } = MJ.U;
  const DUREE = 60, VIES = 3;

  /* [phrase, bonne expression, pièges] */
  const PHRASES = [
    ['le double de n', '2n', ['n²', 'n + 2', 'n ÷ 2']],
    ['le triple de n', '3n', ['n³', 'n + 3', '3 + n']],
    ['le quadruple de n', '4n', ['n⁴', 'n + 4', '4 ÷ n']],
    ['la moitié de n', 'n ÷ 2', ['2n', 'n − 2', 'n²']],
    ['le carré de n', 'n²', ['2n', 'n + 2', 'n × 2']],
    ['le cube de n', 'n³', ['3n', 'n + 3', 'n × 3']],
    ['le successeur de n', 'n + 1', ['n − 1', '2n', 'n + 2']],
    ['le prédécesseur de n', 'n − 1', ['n + 1', '1 − n', 'n ÷ 2']],
    ['un nombre pair', '2n', ['2n + 1', 'n + 2', 'n²']],
    ['un nombre impair', '2n + 1', ['2n', 'n + 1', 'n²']],
    ['la somme de n et de 7', 'n + 7', ['7n', 'n − 7', '7 − n']],
    ['le produit de n par 7', '7n', ['n + 7', 'n − 7', 'n⁷']],
    ['la différence entre n et 3', 'n − 3', ['3 − n', '3n', 'n + 3']],
    ['le triple de n, plus 1', '3n + 1', ['3(n + 1)', '3 + n + 1', 'n³ + 1']],
    ['le double de n, moins 5', '2n − 5', ['2(n − 5)', 'n² − 5', '5 − 2n']],
    ['n plus 5, le tout multiplié par 2', '2(n + 5)', ['2n + 5', 'n + 10', '5n + 2']],
    ['n moins 1, le tout multiplié par 3', '3(n − 1)', ['3n − 1', 'n − 3', '3 − n']],
    ['le carré de n, plus 4', 'n² + 4', ['2n + 4', '(n + 4)²', '4n²']],
    ['le périmètre d’un carré de côté n', '4n', ['n²', 'n⁴', 'n + 4']],
    ['l’aire d’un carré de côté n', 'n²', ['4n', '2n', 'n + n']],
    ['le prix de n baguettes à 3 €', '3n', ['n + 3', 'n³', 'n ÷ 3']],
    ['n multiplié par 5, puis diminué de 4', '5n − 4', ['5(n − 4)', '4 − 5n', 'n − 9']]
  ];

  function mount(root, { art, scoreId, backHref }) {
    let raf = 0, tick = 0;
    function start() {
      cancelAnimationFrame(raf); clearInterval(tick);
      let temps = DUREE, vies = VIES, score = 0, justes = 0, serie = 0, fini = false, q = null, y = 0, duree = 11, last = 0, sac = [];
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES)), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche le chaudron qui porte la bonne expression.');
      const parch = h('div', { class: 'parch-rouleau' });
      const ciel = h('div', { class: 'parch-ciel' }, parch);
      const chaudrons = h('div', { class: 'parch-chaudrons' });
      const board = h('div', { class: 'stage m-stage parch-board' }, ciel, chaudrons);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), board);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Les parchemins volants'),
        h('p', {}, 'Des parchemins tombent de la tour, avec une phrase écrite dessus. Touche le chaudron qui porte l’expression littérale qui correspond, avant que le parchemin touche le sol.'),
        h('p', {}, `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🪄 C’est parti !')));
      board.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
        last = performance.now();
        raf = requestAnimationFrame(boucle);
      }
      function boucle(now) {
        if (fini) return;
        const dt = Math.min(.05, (now - last) / 1000); last = now;
        if (q) {
          y += dt / duree;
          parch.style.top = `calc(${(y * 100).toFixed(2)}% - ${(y * 70).toFixed(1)}px)`;
          if (y >= 1) { rate('Le parchemin a touché le sol !'); }
        }
        raf = requestAnimationFrame(boucle);
      }
      function suivant() {
        if (fini) return;
        if (!sac.length) sac = shuffle(PHRASES);
        const [phrase, bon, faux] = sac.pop();
        q = { phrase, bon };
        y = 0; parch.style.top = '0';
        parch.innerHTML = `<span>${phrase[0].toUpperCase() + phrase.slice(1)}</span>`;
        parch.classList.remove('parch-entre'); void parch.offsetWidth; parch.classList.add('parch-entre');
        chaudrons.innerHTML = '';
        shuffle([bon, ...faux]).forEach(e => {
          const b = h('button', { class: 'parch-chaudron', 'aria-label': 'Chaudron ' + e }, h('img', { src: art.img.chaudronFeu, alt: '' }), h('span', { class: 'm-plaque' }, e));
          b.addEventListener('click', () => choisir(e, b));
          chaudrons.append(b);
        });
      }
      function choisir(e, b) {
        if (!q || fini) return;
        if (e === q.bon) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`;
          sound('good'); b.classList.add('juste');
          info.innerHTML = `<strong>Bien vu ! +${gain}</strong> ${q.phrase[0].toUpperCase() + q.phrase.slice(1)} s’écrit ${q.bon}.`;
          duree = Math.max(5, duree - .5);
          q = null; setTimeout(suivant, 450);
        } else {
          b.classList.add('faux');
          rate(`${q.phrase[0].toUpperCase() + q.phrase.slice(1)} s’écrit <strong>${q.bon}</strong>, pas ${e}.`);
        }
      }
      function rate(msg) {
        if (!q) return;
        serie = 0; sound('bad');
        const bon = [...chaudrons.children].find(c => c.textContent === q.bon);
        bon && bon.classList.add('juste');
        info.innerHTML = msg.includes('sol') ? `${msg} ${q.phrase[0].toUpperCase() + q.phrase.slice(1)} s’écrit <strong>${q.bon}</strong>.` : msg;
        q = null;
        vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💀';
        if (vies <= 0) return fin();
        setTimeout(suivant, 1100);
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); cancelAnimationFrame(raf); q = null;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Plus de parchemins pour toi !' : 'La tour est rangée !',
          message: `Tu as traduit <strong>${justes} phrase${justes > 1 ? 's' : ''}</strong> en expression littérale.`,
          score, best, stars: justes >= 12 ? 3 : justes >= 7 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => { cancelAnimationFrame(raf); clearInterval(tick); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.parchemins = mount;
})(window.MJ);
