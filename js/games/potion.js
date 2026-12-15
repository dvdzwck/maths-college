/* Mini-jeu « La potion exacte » (5e · calcul littéral, partie II : réduire une expression).
   Le grimoire demande une potion, écrite sous forme réduite (par exemple 7x + 5).
   Verse des fioles (3x, 4x, 2, x²…) dans le chaudron : il affiche toujours son contenu réduit.
   Il faut obtenir exactement la potion demandée. Trop d'un ingrédient, et la potion déborde !
   Partie de 60 s. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { lire, poly, ecrire } = MJ.Lit;
  const DUREE = 60;

  const terme = (c, l) => (l ? (c === 1 ? l : c + l) : String(c));
  /* Découpe n en k parts entières positives */
  const decoupe = (n, k) => {
    if (k <= 1 || n < k) return [n];
    const coupes = shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, k - 1).sort((a, b) => a - b);
    return [...coupes, n].map((c, i, t) => c - (i ? t[i - 1] : 0));
  };

  function recette(niveau) {
    const v = pick(['x', 'x', 'a', 'y']);
    const a = rand(3, 9 + niveau * 2), b = rand(2, 8 + niveau * 2), c = niveau >= 2 && Math.random() < .5 ? rand(2, 4) : 0;
    const cible = { [v]: a, '': b };
    if (c) cible[v + '^2'] = c;
    const fioles = [];
    decoupe(a, pick([2, 2, 3])).forEach(k => fioles.push(terme(k, v)));
    decoupe(b, pick([1, 2])).forEach(k => fioles.push(terme(k, '')));
    if (c) fioles.push(terme(c, v + '²'));
    // pièges : une autre famille, une fiole de trop
    const pieges = [terme(rand(1, 3), v + '²'), terme(rand(2, 5), pick(['b', 'n'])), terme(rand(a + 1, a + 4), v), String(rand(b + 1, b + 5)), terme(rand(2, 6), v), String(rand(1, 6))];
    if (c) pieges[0] = terme(rand(c + 1, c + 3), v + '²');
    shuffle(pieges).slice(0, 8 - fioles.length).forEach(p => fioles.push(p));
    return { cible, texte: ecrire(cible), fioles: shuffle(fioles) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, potions = 0, serie = 0, erreurs = 0, fini = false, R = null, contenu = {}, bloque = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Verse les fioles qui donnent exactement la potion demandée.');
      const commande = h('div', { class: 'pot-commande' });
      const etagere = h('div', { class: 'pot-etagere' });
      const dedans = h('div', { class: 'pot-dedans' }, 'vide');
      const chaudron = h('div', { class: 'pot-chaudron' }, h('img', { src: art.img.chaudron, alt: '' }), dedans);
      const vider = h('button', { class: 'btn ghost small', onclick: () => remplir() }, '🫗 Vider le chaudron');
      const board = h('div', { class: 'stage m-stage pot-board' },
        h('div', { class: 'pot-haut' }, commande, h('div', { class: 'pot-centre' }, chaudron, vider)), etagere);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)), board);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'La potion exacte'),
        h('p', {}, 'Le grimoire demande une potion écrite sous forme réduite, par exemple 7x + 5. Touche les fioles pour les verser dans le chaudron : il affiche son contenu réduit.'),
        h('p', {}, 'Obtiens exactement la potion demandée. Attention aux fioles pièges : x² et x ne sont pas de la même famille !'),
        h('p', {}, `Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🧪 Allumer le feu')));
      board.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        nouvelle();
      }
      function nouvelle() {
        if (fini) return;
        R = recette(Math.min(2, Math.floor(potions / 3)));
        commande.innerHTML = `<small>Potion demandée</small><strong>${R.texte}</strong>`;
        remplir();
      }
      function remplir() {
        if (fini || !R) return;
        contenu = {}; bloque = false;
        dedans.textContent = 'vide'; chaudron.classList.remove('deborde', 'reussi');
        etagere.innerHTML = '';
        R.fioles.forEach((f, i) => {
          const b = h('button', { class: 'pot-fiole', 'aria-label': 'Fiole ' + f },
            h('img', { src: art.img.potions[i % art.img.potions.length], alt: '' }), h('span', {}, f));
          b.addEventListener('click', () => verser(f, b));
          etagere.append(b);
        });
      }
      function verser(f, b) {
        if (fini || bloque || b.disabled) return;
        b.disabled = true; b.classList.add('versee'); sound('pop');
        const P = poly(lire(f).arbre);
        for (const k in P) contenu[k] = (contenu[k] || 0) + P[k];
        dedans.textContent = ecrire(contenu);
        const cles = new Set([...Object.keys(contenu), ...Object.keys(R.cible)]);
        const trop = [...cles].find(k => (contenu[k] || 0) > (R.cible[k] || 0));
        const exact = [...cles].every(k => (contenu[k] || 0) === (R.cible[k] || 0));
        if (exact) {
          bloque = true; serie++; potions++;
          const gain = 10 + Math.min(serie - 1, 5) * 3;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          chaudron.classList.add('reussi');
          info.innerHTML = `<strong>Potion réussie ! +${gain}</strong> ${dedans.textContent} = ${R.texte}.`;
          setTimeout(nouvelle, 900);
        } else if (trop != null) {
          bloque = true; serie = 0; erreurs++; sound('bad');
          chaudron.classList.add('deborde');
          const fam = trop === '' ? 'nombres seuls' : `termes en ${trop.replace('^2', '²')}`;
          info.innerHTML = R.cible[trop] ? `La potion déborde : trop de ${fam} ! On repart de zéro.` : `Cette potion ne contient pas de ${fam} ! On repart de zéro.`;
          setTimeout(remplir, 1100);
        }
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Le feu s’éteint !',
          message: `Tu as préparé <strong>${potions} potion${potions > 1 ? 's' : ''}</strong>${erreurs ? ` (et fait déborder ${erreurs} chaudron${erreurs > 1 ? 's' : ''})` : ''}.`,
          score, best, stars: potions >= 8 ? 3 : potions >= 4 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.potion = mount;
})(window.MJ);
