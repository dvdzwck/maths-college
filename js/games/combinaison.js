/* Mini-jeu « Le coffre à combinaison » (5e · comparer des fractions, partie III du cours).
   Le coffre a quatre serrures : touche les fractions dans l'ordre demandé (croissant ou décroissant)
   pour l'ouvrir. Une erreur fait perdre 5 secondes. Une partie dure 60 s. */
(function (MJ) {
  const { h, frac: F, rand, pick, shuffle, gcd, sound, endScreen } = MJ.U;
  const DUREE = 60, PENALITE = 5;

  /* Quatre fractions distinctes, comparables avec une méthode du cours */
  function tirage(niveau) {
    const cas = pick(niveau === 0 ? ['memeDen', 'memeNum'] : niveau === 1 ? ['memeDen', 'memeNum', 'multiple', 'un'] : ['multiple', 'un', 'multiple', 'memeNum']);
    const out = [], vus = new Set();
    const add = (n, d) => { if (n <= 0 || d <= 0) return; const v = n / d; if (vus.has(v)) return; vus.add(v); out.push({ n, d, v }); };
    let garde = 0;
    const D = rand(5, 12), N = rand(2, 9), base = pick([2, 3, 4, 5]);
    while (out.length < 4 && garde++ < 300) {
      if (cas === 'memeDen') add(rand(1, Math.round(1.7 * D)), D);
      else if (cas === 'memeNum') add(N, rand(Math.max(1, Math.ceil(N / 2)), 3 * N));
      else if (cas === 'multiple') { const d = base * pick([1, 2, 3, 4]); add(rand(1, 2 * d), d); }
      else { const d = rand(3, 9); add(rand(Math.max(1, d - 4), d + 4), d); }
    }
    return { cas, liste: shuffle(out) };
  }

  /* Explication en cas d'erreur, selon la méthode du cours */
  function explication(liste, ordre) {
    const tri = liste.slice().sort((a, b) => ordre * (a.v - b.v));
    const signe = ordre > 0 ? ' &lt; ' : ' &gt; ';
    const rang = tri.map(x => F(x.n, x.d)).join(signe);
    if (liste.every(x => x.d === liste[0].d)) return `Même dénominateur : on compare les numérateurs. ${rang}`;
    if (liste.every(x => x.n === liste[0].n)) return `Même numérateur : la plus grande fraction a le plus petit dénominateur. ${rang}`;
    const D = liste.reduce((a, x) => a * x.d / gcd(a, x.d), 1);
    if (D <= 60) return `Avec le même dénominateur ${D} : ${tri.map(x => `${F(x.n, x.d)} = ${F(x.n * D / x.d, D)}`).join(', ')}. Donc ${rang}`;
    return `Compare chaque fraction à 1 (numérateur plus petit ou plus grand que le dénominateur). ${rang}`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, coffres = 0, serie = 0, erreurs = 0, fini = false, T = null, ordre = 1, attendu = [], rang = 0, slots = [];
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudC = h('span', { class: 'pill' }, '🔓 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche les fractions dans l’ordre demandé.');
      const consigne = h('p', { class: 'comb-consigne' });
      const serrures = h('div', { class: 'comb-serrures' });
      const coffre = h('div', { class: 'comb-coffre' }, h('img', { src: art.img.coffre, alt: '' }), serrures);
      const pieces = h('div', { class: 'comb-pieces' });
      const stage = h('div', { class: 'stage comb-board' }, consigne, coffre, pieces);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudC, hudS)), stage);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le coffre à combinaison'),
        h('p', {}, 'Le coffre du capitaine a quatre serrures. Pour l’ouvrir, touche les quatre fractions dans le bon ordre : du plus petit au plus grand, ou du plus grand au plus petit.'),
        h('p', {}, `Tu as ${DUREE} secondes. Chaque erreur coûte ${PENALITE} secondes !`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🗝️ À l’abordage !')));
      stage.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${Math.max(0, temps)} s`; if (temps <= 0) fin(); }, 1000);
        nouveau();
      }

      function nouveau() {
        if (fini) return;
        T = tirage(Math.min(2, Math.floor(coffres / 2)));
        ordre = coffres >= 1 && Math.random() < .4 ? -1 : 1;
        attendu = T.liste.slice().sort((a, b) => ordre * (a.v - b.v));
        rang = 0;
        consigne.innerHTML = ordre > 0 ? 'Ordre <strong>croissant</strong> : du plus petit au plus grand' : 'Ordre <strong>décroissant</strong> : du plus grand au plus petit';
        coffre.classList.remove('ouvert');
        serrures.innerHTML = ''; slots = [];
        attendu.forEach((_, i) => {
          if (i) serrures.append(h('span', { class: 'comb-signe' }, ordre > 0 ? '<' : '>'));
          const s = h('span', { class: 'comb-serrure' }, '🔒'); slots.push(s); serrures.append(s);
        });
        pieces.innerHTML = '';
        T.liste.forEach(f => {
          const b = h('button', { class: 'comb-piece', html: F(f.n, f.d), 'aria-label': `${f.n} sur ${f.d}` });
          b.addEventListener('click', () => choisir(f, b));
          pieces.append(b);
        });
      }

      function choisir(f, b) {
        if (fini || b.disabled) return;
        if (f === attendu[rang] || f.v === attendu[rang].v) {
          b.disabled = true; b.classList.add('pose');
          const s = slots[rang];
          s.innerHTML = F(f.n, f.d); s.classList.add('pleine');
          rang++; sound('pop');
          if (rang === 4) {
            serie++; coffres++;
            const gain = 20 + Math.min(serie - 1, 5) * 5;
            score += gain; hudS.textContent = `Score : ${score}`; hudC.textContent = `🔓 ${coffres}`;
            coffre.classList.add('ouvert'); sound('good');
            info.innerHTML = `<strong>Coffre ouvert ! +${gain}</strong>${serie >= 2 ? ` Série de ${serie} !` : ''}`;
            setTimeout(nouveau, 900);
          } else info.textContent = 'Bien ! Continue la combinaison.';
        } else {
          serie = 0; erreurs++; temps -= PENALITE; hudT.textContent = `⏱ ${Math.max(0, temps)} s`;
          sound('bad');
          b.classList.remove('faux'); void b.offsetWidth; b.classList.add('faux');
          info.innerHTML = `<strong>Mauvaise serrure ! −${PENALITE} s.</strong> ${explication(T.liste, ordre)}`;
          if (temps <= 0) fin();
        }
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin du pillage !',
          message: `Tu as ouvert <strong>${coffres} coffre${coffres > 1 ? 's' : ''}</strong> avec ${erreurs} erreur${erreurs > 1 ? 's' : ''}.`,
          score, best, stars: coffres >= 6 ? 3 : coffres >= 3 ? 2 : coffres > 0 ? 1 : 0, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.combinaison = mount;
})(window.MJ);
