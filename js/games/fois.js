/* Mini-jeu « Les × invisibles » (5e · calcul littéral, partie II : conventions d'écriture).
   Une formule est écrite avec tous ses signes ×. D'un coup de baguette, fais disparaître ceux qu'on a le droit
   de supprimer : entre un nombre et une lettre, entre deux lettres, devant une parenthèse.
   Mais jamais entre deux nombres : 3 × 5 ≠ 35 ! Partie de 60 s, 3 vies. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const DUREE = 60, VIES = 3;

  /* Un terme : des facteurs dans l'ordre nombres, lettres, parenthèse (comme dans le cours) */
  function terme(niveau) {
    const F = [];
    const nbNombres = pick(niveau < 2 ? [1, 1, 2] : [1, 2, 2]);
    for (let i = 0; i < nbNombres; i++) F.push({ t: 'n', v: String(rand(2, 9)) });
    const lettres = shuffle(['a', 'b', 'x', 'y']).slice(0, pick([0, 1, 1, 2]));
    lettres.forEach(l => F.push({ t: 'l', v: l }));
    if (Math.random() < .25) F.push({ t: 'p', v: `(${pick(['x', 'a', 'y'])} + ${rand(1, 9)})` });
    if (F.length < 2) F.push({ t: 'l', v: pick(['a', 'x', 'y']) });
    return F;
  }
  function formule(niveau) {
    for (;;) {
      const T = Array.from({ length: pick(niveau < 1 ? [1, 2] : [2, 2, 3]) }, () => terme(niveau));
      const fois = T.flatMap(F => F.slice(1).map((f, i) => ({ ok: f.t !== 'n' })));
      if (fois.some(f => f.ok) && (niveau === 0 || fois.some(f => !f.ok))) return T;
    }
  }
  /* Écriture simplifiée d'un terme */
  const simplifie = F => F.map((f, i) => (i && F[i - 1].t === 'n' && f.t === 'n' ? ' × ' : '') + f.v).join('');

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, vies = VIES, score = 0, formules = 0, serie = 0, fini = false, reste = 0, T = null, ops = [];
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES)), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche les signes × qu’on peut supprimer.');
      const ligne = h('div', { class: 'fois-formule', 'aria-live': 'polite' });
      const resultat = h('p', { class: 'fois-resultat' });
      const board = h('div', { class: 'stage m-stage fois-board' },
        h('img', { class: 'fois-chapeau', src: art.img.chapeau, alt: '' }),
        h('p', { class: 'fois-consigne' }, 'Fais disparaître les × inutiles. Garde ceux qui sont entre deux nombres !'),
        ligne, resultat);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), board);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Les × invisibles'),
        h('p', {}, 'Touche chaque signe × qu’on a le droit de supprimer : entre un nombre et une lettre, entre deux lettres, ou devant une parenthèse.'),
        h('p', {}, h('strong', {}, 'Piège : '), 'on ne supprime jamais le × entre deux nombres (3 × 5 ≠ 35).'),
        h('p', {}, `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🪄 C’est parti !')));
      board.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivante();
      }
      function suivante() {
        if (fini) return;
        T = formule(Math.min(2, Math.floor(formules / 3)));
        ops = T.map(() => pick(['+', '+', '−']));
        ligne.innerHTML = ''; resultat.textContent = ''; reste = 0;
        T.forEach((F, k) => {
          if (k) ligne.append(h('span', { class: 'fois-op' }, ops[k]));
          F.forEach((f, i) => {
            if (i) {
              const ok = f.t !== 'n';
              if (ok) reste++;
              const b = h('button', { class: 'fois-x', 'aria-label': 'signe fois' }, '×');
              b.addEventListener('click', () => toucher(b, ok, F[i - 1], f));
              ligne.append(b);
            }
            ligne.append(h('span', { class: 'fois-f' + (f.t === 'n' ? ' n' : '') }, f.v));
          });
        });
      }
      function toucher(b, ok, avant, apres) {
        if (fini || b.disabled) return;
        if (ok) {
          b.disabled = true; b.classList.add('pouf'); sound('pop');
          reste--;
          if (reste === 0) {
            serie++; formules++;
            const gain = 10 + Math.min(serie - 1, 5) * 2;
            score += gain; hudS.textContent = `Score : ${score}`; sound('good');
            resultat.textContent = '✨ ' + T.map((F, k) => (k ? ` ${ops[k]} ` : '') + simplifie(F)).join('');
            info.innerHTML = `<strong>Formule simplifiée ! +${gain}</strong>`;
            setTimeout(suivante, 900);
          }
        } else {
          serie = 0; sound('bad');
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          info.innerHTML = `Non ! ${avant.v} × ${apres.v} = ${Number(avant.v) * Number(apres.v)} : sans le ×, on lirait ${avant.v}${apres.v}. On garde le signe × entre deux nombres.`;
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💀';
          if (vies <= 0) fin();
        }
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Ta baguette a fait des étincelles…' : 'Le grimoire est tout propre !',
          message: `Tu as simplifié <strong>${formules} formule${formules > 1 ? 's' : ''}</strong>.`,
          score, best, stars: formules >= 12 ? 3 : formules >= 7 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.fois = mount;
})(window.MJ);
