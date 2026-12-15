/* Mini-jeu « La recette pour tous » (6e · proportionnalité, partie II : multiplier, diviser, ajouter).
   Une fiche recette est prévue pour un certain nombre de gourmands ; une commande arrive pour un autre nombre.
   Calcule la quantité de l'ingrédient demandé et tape-la (clavier ou pavé numérique). Partie de 60 s. */
(function (MJ) {
  const { h, pick, rand, sound, endScreen } = MJ.U;
  const DUREE = 60;

  const RECETTES = [
    { nom: 'Crêpes', pour: 'crêpes', n: 10, img: 'rouleau', ing: [['farine', 'g', 250], ['œufs', '', 4], ['lait', 'cL', 40]] },
    { nom: 'Gâteau au yaourt', pour: 'personnes', n: 4, img: 'gateau', ing: [['farine', 'g', 120], ['œufs', '', 2], ['sucre', 'g', 80], ['lait', 'cL', 10]] },
    { nom: 'Cookies', pour: 'cookies', n: 12, img: 'cookie', ing: [['farine', 'g', 180], ['œufs', '', 2], ['beurre', 'g', 120]] },
    { nom: 'Gâteau au chocolat', pour: 'personnes', n: 6, img: 'gateau', ing: [['chocolat', 'g', 200], ['œufs', '', 4], ['sucre', 'g', 150]] },
    { nom: 'Smoothie', pour: 'verres', n: 4, img: 'fraise', ing: [['fraises', 'g', 300], ['bananes', '', 2], ['lait', 'cL', 40]] },
    { nom: 'Cupcakes', pour: 'cupcakes', n: 8, img: 'cupcakeBleu', ing: [['farine', 'g', 200], ['sucre', 'g', 100], ['œufs', '', 2]] }
  ];
  const RAPPORTS = [[2, 'le double'], [3, 'le triple'], [0.5, 'la moitié'], [1.5, 'une fois et demie'], [2.5, 'deux fois et demie'], [4, '4 fois plus']];
  const qte = (q, u, ing) => (u ? `${q} ${u} de ${ing}` : `${q} ${ing}`);

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      const { nb, valeur, proche } = MJ.Prop;
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, n = 0;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Adapte la recette à la commande.');
      const fiche = h('div', { class: 'rc-fiche' });
      const ticket = h('div', { class: 'rc-ticket' });
      const champ = h('input', { class: 'rc-champ', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Ta réponse', onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } } });
      const unite = h('span', { class: 'rc-unite' });
      const touches = ['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].map(t => h('button', { class: 'rc-touche', type: 'button', onclick: () => { if (!q) return; champ.value = t === '⌫' ? champ.value.slice(0, -1) : champ.value + t; champ.focus(); } }, t));
      const btn = h('button', { class: 'btn', onclick: () => valider() }, '🧁 Servir');
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage pt-stage rc-board' },
          h('div', { class: 'rc-haut' }, fiche,
            h('div', { class: 'rc-droite' }, ticket, h('div', { class: 'rc-saisie' }, champ, unite), h('div', { class: 'rc-pave' }, touches), btn))));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'La recette pour tous'),
        h('p', {}, 'Chaque recette est prévue pour un certain nombre de gourmands. Les commandes arrivent pour plus ou moins de monde : calcule la quantité de l’ingrédient demandé.'),
        h('p', {}, `Multiplie, divise ou ajoute… mais n’ajoute jamais le même nombre aux deux ! Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '👩‍🍳 En cuisine !')));
      root.querySelector('.rc-board').append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function suivant() {
        if (fini) return;
        n++;
        const R = pick(RECETTES);
        const [t, mots] = n <= 2 ? pick(RAPPORTS.slice(0, 3)) : pick(RAPPORTS);
        const k = rand(0, R.ing.length - 1), [ing, u, quant] = R.ing[k];
        const cmd = R.n * t, rep = quant * t;
        fiche.innerHTML = `<img src="${art.img[R.img]}" alt="" class="rc-img"><h3>${R.nom}</h3><p class="rc-pour">Pour <strong>${R.n} ${R.pour}</strong></p>
          <ul>${R.ing.map(([i, uu, qq], j) => `<li class="${j === k ? 'rc-demande' : ''}">${qte(qq, uu, i)}</li>`).join('')}</ul>`;
        ticket.innerHTML = `<small>Commande n° ${n}</small><strong>${cmd} ${R.pour}</strong><span>Combien de ${ing} ?</span>`;
        unite.textContent = u || ing;
        champ.value = ''; champ.disabled = false; champ.classList.remove('ok', 'ko');
        q = { rep, why: `${cmd} ${R.pour}, c’est ${mots} de ${R.n} : ${nb(quant)} × ${nb(t)} = ${nb(rep)} ${u || ing}.`, piege: quant + cmd - R.n };
        setTimeout(() => champ.focus(), 30);
      }

      function valider() {
        if (fini || !q) return;
        const x = valeur(champ.value);
        if (x == null) { info.textContent = 'Tape un nombre, puis Servir.'; return; }
        total++;
        champ.disabled = true;
        const bon = proche(x, q.rep);
        champ.classList.add(bon ? 'ok' : 'ko');
        if (bon) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Commande servie ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad');
          info.innerHTML = `<strong>${proche(x, q.piege) ? 'Piège : on n’ajoute pas le même nombre aux deux !' : 'Raté.'}</strong> ${q.why}`;
          champ.value = nb(q.rep);
        }
        q = null;
        setTimeout(suivant, bon ? 700 : 2200);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'La cuisine ferme !',
          message: `<strong>${justes}</strong> commande${justes > 1 ? 's' : ''} réussie${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 8 ? 3 : justes >= 4 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.recette = mount;
})(window.MJ);
