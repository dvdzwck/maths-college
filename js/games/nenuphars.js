/* Mini-jeu « Le crapaud sauteur » (5e · calcul littéral, partie III : substituer).
   La boule de cristal donne la valeur de x. Devant le crapaud, trois nénuphars portent chacun une expression.
   Il doit sauter sur celui dont la valeur est égale au nombre magique. Les autres le font tomber à l'eau !
   Partie de 60 s, 3 vies. La valeur de x change tous les trois sauts. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { valeurDe } = MJ.Lit;
  const DUREE = 60, VIES = 3;

  /* Modèles d'expressions avec deux nombres a et b ; certains se ressemblent pour piéger */
  const MODELES = [
    (a, b) => `${a}x + ${b}`, (a, b) => `${a}(x + ${b})`, (a, b) => `${a}x² + ${b}`, (a, b) => `${b}x + ${a}`,
    (a, b) => `${b} + ${a}x`, (a, b) => `x² + ${b}`, (a) => `${a}x²`, (a, b) => `${a}x − ${b}`, (a, b) => `${a} + x + ${b}`,
    (a, b) => `x × x + ${a}`, (a, b) => `${a}x × ${b}`, (a, b) => `(x + ${a}) × ${b}`
  ];
  const calcul = (e, x) => e.replace(/(\d)\(/g, '$1 × (').replace(/(\d)x/g, '$1 × x').replace(/x²/g, `${x}²`).replace(/x/g, String(x)).replace(/(\d)²/g, '$1²');

  function rangee(x) {
    for (;;) {
      const a = rand(2, 5), b = rand(1, 6);
      const exprs = shuffle(MODELES).slice(0, 3).map(m => m(a, b));
      const vals = exprs.map(e => valeurDe(e, { x }));
      if (new Set(vals).size === 3 && vals.every(v => v > 0 && Number.isInteger(v))) {
        const k = rand(0, 2);
        return { exprs, vals, k, cible: vals[k] };
      }
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, vies = VIES, score = 0, sauts = 0, serie = 0, fini = false, x = 2, R = null, bloque = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES)), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Remplace x par sa valeur et calcule chaque nénuphar.');
      const boule = h('div', { class: 'nen-boule' }, h('img', { src: art.img.boule, alt: '' }), h('strong', {}));
      const cible = h('div', { class: 'nen-cible' });
      const pads = h('div', { class: 'nen-pads' });
      const crapaud = h('img', { class: 'nen-crapaud', src: art.img.crapaud, alt: 'Le crapaud' });
      const rive = h('div', { class: 'nen-rive' }, crapaud);
      const board = h('div', { class: 'stage m-stage nen-board' }, h('div', { class: 'nen-haut' }, boule, cible), pads, rive);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), board);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le crapaud sauteur'),
        h('p', {}, 'La boule de cristal donne la valeur de x. Fais sauter le crapaud sur le nénuphar dont l’expression vaut le nombre magique.'),
        h('p', {}, 'N’oublie pas les priorités : on calcule x² et les parenthèses avant de multiplier ou d’ajouter.'),
        h('p', {}, `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🐸 Hop !')));
      board.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivante();
      }
      function suivante() {
        if (fini) return;
        if (sauts % 3 === 0) { x = pick([2, 3, 4, 5].filter(v => v !== x)); boule.classList.remove('nen-flash'); void boule.offsetWidth; boule.classList.add('nen-flash'); }
        boule.querySelector('strong').textContent = `x = ${x}`;
        R = rangee(x); bloque = false;
        cible.innerHTML = `Saute sur le nénuphar qui vaut <strong>${R.cible}</strong>`;
        pads.innerHTML = '';
        R.exprs.forEach((e, i) => {
          const b = h('button', { class: 'nen-pad', 'aria-label': 'Nénuphar ' + e }, h('span', {}, e));
          b.addEventListener('click', () => sauter(i, b));
          pads.append(b);
        });
        crapaud.classList.remove('saute', 'plouf');
      }
      function sauter(i, b) {
        if (fini || bloque) return;
        bloque = true;
        const e = R.exprs[i], v = R.vals[i];
        const dx = b.getBoundingClientRect().left + b.offsetWidth / 2 - (crapaud.getBoundingClientRect().left + crapaud.offsetWidth / 2);
        crapaud.style.setProperty('--dx', dx + 'px');
        if (i === R.k) {
          serie++; sauts++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          b.classList.add('juste'); crapaud.classList.add('saute');
          info.innerHTML = `<strong>Hop ! +${gain}</strong> ${calcul(e, x)} = ${v}.`;
          setTimeout(suivante, 750);
        } else {
          serie = 0; sound('bad');
          b.classList.add('faux'); crapaud.classList.add('plouf');
          pads.children[R.k].classList.add('juste');
          info.innerHTML = `Plouf ! ${calcul(e, x)} = ${v}, pas ${R.cible}. Le bon nénuphar : ${calcul(R.exprs[R.k], x)} = ${R.cible}.`;
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💀';
          if (vies <= 0) return setTimeout(fin, 600);
          setTimeout(suivante, 1500);
        }
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Le crapaud est trempé !' : 'Le crapaud a traversé la mare !',
          message: `Le crapaud a fait <strong>${sauts} saut${sauts > 1 ? 's' : ''}</strong> réussi${sauts > 1 ? 's' : ''}.`,
          score, best, stars: sauts >= 12 ? 3 : sauts >= 7 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.nenuphars = mount;
})(window.MJ);
