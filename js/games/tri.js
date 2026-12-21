/* Jeu « Glisser-déposer » : ranger chaque élément dans la bonne catégorie (coffre).
   Fonctionne à la souris, au doigt (tablette) et au clavier (clic sur la pièce puis sur le coffre).
   Données attendues : content.triItems(n), content.triCategories, content.triExplain(item). */
(function (MJ) {
  const { h, sound, endScreen } = MJ.U;

  function mount(root, { content, art, scoreId, backHref }) {
    let cleanup = () => {};

    function start() {
      cleanup();
      const items = content.triItems(12);
      const cats = content.triCategories;
      const T = Object.assign({ titre: 'Butin rangé !', parfait: 'Sans aucune erreur, bravo capitaine !', reste: 'Pièces', unite: 'pièce', consigne: 'Glisse chaque pièce dans le bon coffre.', choisir: 'Choisis maintenant un coffre.', rate: 'Pas ce coffre !', nomCible: 'Coffre' }, content.triTextes);
      let errors = 0, placed = 0, selected = null;
      const counts = {};

      const hudLeft = h('span', { class: 'pill' }, `${T.reste} : ${items.length}`);
      const hudErr = h('span', { class: 'pill' }, 'Erreurs : 0');
      const feedback = h('p', { style: 'margin:0;font-weight:700;min-height:1.5em', 'aria-live': 'polite' }, T.consigne);
      const pile = h('div', { class: 'tri-pile' });
      const chests = h('div', { class: 'tri-chests' });

      const chestEls = cats.map(c => {
        counts[c.id] = 0;
        const cnt = h('div', { class: 'count' }, '0 ' + T.unite);
        const el = h('button', { class: 'tri-chest', 'data-cat': c.id, style: 'border:0;background:none', 'aria-label': `${T.nomCible} ${c.label}` },
          h('div', { html: art.chest(c.label) }), h('div', { class: 'hint' }, c.hint), cnt);
        el._count = cnt;
        el.addEventListener('click', () => { if (selected) drop(selected, el); });
        chests.append(el);
        return el;
      });

      items.forEach(it => {
        const coin = h('div', { class: 'tri-coin', tabindex: 0, role: 'button', 'aria-label': 'Pièce', html: it.html });
        coin._item = it;
        coin.addEventListener('pointerdown', e => startDrag(e, coin));
        coin.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(coin); } });
        pile.append(coin);
      });

      function select(coin) {
        pile.querySelectorAll('.tri-coin').forEach(c => c.style.outline = '');
        selected = coin; coin.style.outline = '4px solid #c23a2b';
        feedback.textContent = T.choisir;
      }

      /* --- Glisser avec les Pointer Events (souris + tactile) --- */
      let drag = null;
      function startDrag(e, coin) {
        e.preventDefault();
        const r = coin.getBoundingClientRect();
        const ghost = coin.cloneNode(true);
        ghost.classList.add('dragging');
        ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px';
        document.body.append(ghost);
        coin.classList.add('placeholder');
        drag = { coin, ghost, dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp, { once: true });
      }
      function chestAt(x, y) {
        return chestEls.find(c => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
      }
      function onMove(e) {
        if (!drag) return;
        drag.ghost.style.left = (e.clientX - drag.dx) + 'px';
        drag.ghost.style.top = (e.clientY - drag.dy) + 'px';
        const over = chestAt(e.clientX, e.clientY);
        chestEls.forEach(c => c.classList.toggle('over', c === over));
      }
      function onUp(e) {
        window.removeEventListener('pointermove', onMove);
        if (!drag) return;
        const { coin, ghost, x0, y0 } = drag; drag = null;
        ghost.remove(); coin.classList.remove('placeholder');
        chestEls.forEach(c => c.classList.remove('over'));
        const target = chestAt(e.clientX, e.clientY);
        if (target) drop(coin, target);
        else if (Math.hypot(e.clientX - x0, e.clientY - y0) < 6) select(coin); // simple clic
      }

      function drop(coin, chest) {
        const it = coin._item, cat = chest.dataset.cat;
        selected = null; coin.style.outline = '';
        if (it.cat === cat) {
          sound('good');
          coin.remove();
          counts[cat]++; placed++;
          chest._count.textContent = `${counts[cat]} ${T.unite}${counts[cat] > 1 ? 's' : ''}`;
          hudLeft.textContent = `${T.reste} : ${items.length - placed}`;
          feedback.innerHTML = '✔ ' + content.triExplain(it);
          if (placed === items.length) finish();
        } else {
          sound('bad');
          errors++; hudErr.textContent = `Erreurs : ${errors}`;
          coin.classList.remove('shake'); void coin.offsetWidth; coin.classList.add('shake');
          feedback.innerHTML = '✘ ' + T.rate + ' ' + content.triExplain(it);
        }
      }

      function finish() {
        const score = Math.max(0, items.length * 10 - errors * 8);
        const best = MJ.Store.record(scoreId, score);
        const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
        endScreen({
          title: T.titre,
          message: errors === 0 ? T.parfait : `Tu as fait <strong>${errors} erreur${errors > 1 ? 's' : ''}</strong>.`,
          score, best, stars, onReplay: start, backHref
        });
      }

      root.innerHTML = '';
      root.append(
        h('div', { class: 'game-head' }, feedback, h('div', { class: 'hud' }, hudLeft, hudErr)),
        h('div', { class: 'stage tri-board' }, T.legende ? h('p', { class: 'g-legende-tri', html: T.legende }) : null, pile, chests)
      );
      cleanup = () => { window.removeEventListener('pointermove', onMove); document.querySelectorAll('.tri-coin.dragging').forEach(g => g.remove()); };
    }

    start();
    return () => cleanup();
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.tri = mount;
})(window.MJ);
