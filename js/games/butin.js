/* Mini-jeu « Le partage du butin » (fraction d'une quantité).
   Chaque pirate réclame une fraction du coffre. On glisse des pièces dans son sac (ou on touche le sac),
   puis on distribue avant que l'équipage perde patience. */
(function (MJ) {
  const { h, frac: F, rand, pick, shuffle, sound, endScreen, glisser } = MJ.U;
  const MANCHES = 6, PATIENCE = 45;
  const NOMS = ['Barbe-Rousse', 'Jambe-de-Bois', 'Œil-de-Lynx', 'Crochet-d’Or', 'La Sardine', 'Mouette'];

  /* Une manche : un coffre de Q pièces et 2 ou 3 parts a/b dont la somme reste ≤ 1 */
  function manche(k) {
    for (;;) {
      const b = pick(k < 2 ? [2, 3, 4, 5] : [3, 4, 5, 6, 8, 10]);
      const m = rand(2, k < 2 ? 5 : 8), Q = b * m;
      const nb = k < 2 ? 2 : 3;
      const parts = Array.from({ length: nb }, () => rand(1, b - 1));
      if (parts.reduce((s, a) => s + a, 0) > b) continue;
      const noms = shuffle(NOMS);
      return { Q, b, m, pirates: parts.map((a, i) => ({ nom: noms[i], a, b, du: a * m })) };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let timer = null;
    function start() {
      clearInterval(timer);
      let k = 0, score = 0, parfaites = 0;
      const hudM = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const zone = h('div', { class: 'stage butin-board' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudM, hudS)), zone);

      function jouer() {
        const M = manche(k);
        let reste = M.Q, t = PATIENCE, fini = false;
        hudM.textContent = `Manche ${k + 1} / ${MANCHES}`;
        info.innerHTML = `Le coffre contient <strong>${M.Q} pièces</strong>. Donne à chaque pirate sa part, ni plus ni moins !`;

        const pile = h('div', { class: 'butin-pile' });
        const compte = h('div', { class: 'butin-reste' });
        const barre = h('div', { class: 'patience' }, h('span'));
        const sacs = M.pirates.map(p => {
          const n = h('strong', { class: 'sac-n' }, '0');
          const el = h('div', { class: 'sac', tabindex: 0, role: 'button', 'aria-label': `Sac de ${p.nom}` },
            h('div', { class: 'sac-bulle', html: `Je veux les ${F(p.a, p.b)} du coffre !` }),
            h('div', { class: 'sac-corps' }, '💰', n),
            h('div', { class: 'sac-nom' }, p.nom),
            h('div', { class: 'row' },
              h('button', { class: 'btn ghost small', onclick: e => { e.stopPropagation(); ajouter(p, -1); } }, '−'),
              h('button', { class: 'btn ghost small', onclick: e => { e.stopPropagation(); ajouter(p, +1); } }, '+1'),
              h('button', { class: 'btn ghost small', onclick: e => { e.stopPropagation(); ajouter(p, +5); } }, '+5')));
          p.n = 0; p.el = el; p.nEl = n;
          el.addEventListener('click', () => ajouter(p, 1));
          return el;
        });
        function dessinerPile() {
          compte.textContent = `Reste dans le coffre : ${reste}`;
          pile.innerHTML = '';
          for (let i = 0; i < Math.min(reste, 40); i++) {
            const c = h('span', { class: 'piece', tabindex: -1 });
            glisser(c, { cibles: () => sacs, poser: s => ajouter(M.pirates[sacs.indexOf(s)], 1) });
            pile.append(c);
          }
          if (reste > 40) pile.append(h('span', { class: 'piece-plus' }, `+${reste - 40}`));
        }
        function ajouter(p, d) {
          if (fini) return;
          const v = Math.max(0, Math.min(p.n + d, p.n + reste));
          if (v === p.n) return;
          reste -= v - p.n; p.n = v; p.nEl.textContent = v;
          sound('flip'); dessinerPile();
        }
        const btn = h('button', { class: 'btn', onclick: () => distribuer(false) }, 'Distribuer le butin !');
        zone.innerHTML = '';
        zone.append(
          h('div', { class: 'butin-haut' },
            art.img ? h('img', { class: 'butin-coffre', src: art.img.coffre, alt: '' }) : null,
            h('div', {}, compte, barre)),
          pile,
          h('div', { class: 'sacs' }, sacs),
          h('div', { class: 'row', style: 'justify-content:center;margin-top:14px' }, btn));
        dessinerPile();

        timer = setInterval(() => {
          t--; barre.firstChild.style.width = (100 * t / PATIENCE) + '%';
          barre.classList.toggle('urgent', t <= 10);
          if (t <= 0) distribuer(true);
        }, 1000);

        function distribuer(tropTard) {
          if (fini) return;
          fini = true; clearInterval(timer);
          let justes = 0;
          M.pirates.forEach(p => {
            const ok = p.n === p.du;
            if (ok) justes++;
            p.el.classList.add(ok ? 'juste' : 'faux');
            p.el.querySelector('.sac-bulle').innerHTML = ok ? 'Le compte est bon !'
              : `Il me fallait ${p.du} : (${M.Q} ÷ ${p.b}) × ${p.a} = ${M.m} × ${p.a} !`;
          });
          const gain = justes * 10 + (justes === M.pirates.length ? Math.max(0, t) : 0);
          score += gain; if (justes === M.pirates.length) parfaites++;
          hudS.textContent = `Score : ${score}`;
          sound(justes === M.pirates.length ? 'win' : 'bad');
          info.innerHTML = tropTard ? 'Trop tard, l’équipage s’impatiente !' : justes === M.pirates.length ? `Partage parfait ! +${gain}` : `${justes} pirate${justes > 1 ? 's' : ''} sur ${M.pirates.length} satisfait${justes > 1 ? 's' : ''}. +${gain}`;
          btn.textContent = k + 1 < MANCHES ? 'Coffre suivant' : 'Voir mon score';
          btn.onclick = () => { k++; k < MANCHES ? jouer() : fin(); };
        }
      }
      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({ title: 'Butin partagé !', message: `<strong>${parfaites} partage${parfaites > 1 ? 's' : ''} parfait${parfaites > 1 ? 's' : ''}</strong> sur ${MANCHES}.`,
          score, best, stars: parfaites >= 5 ? 3 : parfaites >= 3 ? 2 : 1, onReplay: start, backHref });
      }
      jouer();
    }
    start();
    return () => clearInterval(timer);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.butin = mount;
})(window.MJ);
