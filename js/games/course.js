/* Mini-jeu « La course des navires » (comparer des fractions).
   À chaque manche, on joue la carte qui fait avancer son navire le plus loin.
   Le navire adverse joue au hasard une de ses cartes. Premier à la ligne d'arrivée ! */
(function (MJ) {
  const { h, frac: F, rand, pick, shuffle, gcd, sound, endScreen } = MJ.U;
  const MANCHES = 7, ARRIVEE = 7; // la ligne d'arrivée est à 7 unités

  /* Trois fractions distinctes, à comparer selon un des cas du cours */
  function main(k) {
    const cas = pick(k < 2 ? ['memeDen', 'memeNum'] : ['memeDen', 'memeNum', 'multiple', 'un', 'multiple']);
    const out = [], vus = new Set();
    const add = (n, d) => { const v = n / d; if (vus.has(v) || n <= 0) return; vus.add(v); out.push({ n, d, v }); };
    let garde = 0;
    while (out.length < 3 && garde++ < 200) {
      if (cas === 'memeDen') { const d = out[0] ? out[0].d : rand(4, 12); add(rand(1, Math.round(1.6 * d)), d); }
      else if (cas === 'memeNum') { const n = out[0] ? out[0].n : rand(2, 9); add(n, rand(Math.ceil(n / 1.8), 3 * n)); }
      else if (cas === 'multiple') { const d = pick([3, 4, 5, 6]); add(rand(1, 2 * d), d * pick([1, 2, 3])); }
      else { const d = rand(3, 11); add(rand(1, 2 * d), d); }
    }
    return shuffle(out);
  }
  const meilleure = cartes => cartes.reduce((a, b) => (b.v > a.v ? b : a));
  function pourquoi(c, cartes) {
    const m = meilleure(cartes);
    if (cartes.every(x => x.d === m.d)) return `Même dénominateur : le plus grand numérateur gagne, ${F(m.n, m.d)}.`;
    if (cartes.every(x => x.n === m.n)) return `Même numérateur : le plus petit dénominateur gagne, ${F(m.n, m.d)}.`;
    const D = cartes.reduce((a, x) => a * x.d / gcd(a, x.d), 1);
    if (D <= 60) return `Avec le même dénominateur : ${cartes.map(x => `${F(x.n, x.d)} = ${F(x.n * D / x.d, D)}`).join(', ')}.`;
    return `La plus grande était ${F(m.n, m.d)}.`;
  }

  function mount(root, { art, scoreId, backHref }) {
    function start() {
      let k = 0, score = 0, bons = 0, moi = 0, lui = 0;
      const hudK = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const img = (src, cls) => h('img', { class: cls, src, alt: '' });
      const nav1 = h('div', { class: 'course-nav moi' }, img(art.img.navireRouge, ''), h('span', {}, 'Toi'));
      const nav2 = h('div', { class: 'course-nav lui' }, img(art.img.navireNoir, ''), h('span', {}, 'Le Kraken'));
      const piste = h('div', { class: 'course-piste' },
        h('div', { class: 'couloir' }, nav1), h('div', { class: 'couloir' }, nav2),
        h('div', { class: 'course-arrivee' }, '🏁'));
      const cartesEl = h('div', { class: 'course-cartes' });
      const adv = h('div', { class: 'course-adv' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudK, hudS)),
        h('div', { class: 'stage course-board' }, piste, adv, h('p', { class: 'dom-label' }, 'Tes cartes : joue celle qui fait avancer le plus loin'), cartesEl));

      const placer = () => {
        nav1.style.left = `calc(${Math.min(1, moi / ARRIVEE) * 88}% )`;
        nav2.style.left = `calc(${Math.min(1, lui / ARRIVEE) * 88}% )`;
      };
      function manche() {
        hudK.textContent = `Manche ${k + 1} / ${MANCHES}`;
        info.textContent = 'Choisis ta carte : ton navire avance de cette fraction de mille marin.';
        const mesCartes = main(k), sesCartes = main(k);
        adv.innerHTML = '';
        adv.append(h('span', {}, 'Le Kraken a 3 cartes cachées'), ...sesCartes.map(() => h('span', { class: 'carte dos' }, '?')));
        cartesEl.innerHTML = '';
        mesCartes.forEach(c => {
          const b = h('button', { class: 'carte', html: F(c.n, c.d), 'aria-label': `${c.n} sur ${c.d}` });
          b.onclick = () => jouer(c, b);
          cartesEl.append(b);
        });
        function jouer(c, b) {
          cartesEl.querySelectorAll('button').forEach(x => { x.disabled = true; });
          const m = meilleure(mesCartes), sa = pick(sesCartes);
          b.classList.add('jouee');
          const bon = c === m;
          if (bon) { bons++; score += 10; sound('good'); } else sound('bad');
          cartesEl.querySelectorAll('button').forEach((x, i) => { if (mesCartes[i] === m) x.classList.add('meilleure'); });
          hudS.textContent = `Score : ${score}`;
          adv.innerHTML = '';
          adv.append(h('span', {}, 'Le Kraken joue'), h('span', { class: 'carte', html: F(sa.n, sa.d) }));
          moi += c.v; lui += sa.v; placer();
          info.innerHTML = (bon ? 'Bien joué, c’était ta meilleure carte ! ' : 'Ce n’était pas ta meilleure carte. ') + pourquoi(c, mesCartes);
          setTimeout(() => { k++; (k < MANCHES && moi < ARRIVEE && lui < ARRIVEE) ? manche() : fin(); }, 2600);
        }
      }
      function fin() {
        const gagne = moi >= lui;
        if (gagne) score += 20;
        const best = MJ.Store.record(scoreId, score);
        endScreen({ title: gagne ? 'Tu gagnes la course !' : 'Le Kraken gagne la course…',
          message: `Tu as joué <strong>${bons} fois ta meilleure carte</strong> sur ${k}.${gagne ? ' Bonus de victoire : +20.' : ''}`,
          score, best, stars: bons >= k - 1 ? 3 : bons >= k / 2 ? 2 : 1, onReplay: start, backHref });
      }
      placer(); manche();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.course = mount;
})(window.MJ);
