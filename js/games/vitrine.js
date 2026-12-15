/* Mini-jeu « L'étiquette ratée » (6e · proportionnalité, partie III : tableaux de proportionnalité).
   Les prix de la vitrine forment un tableau de proportionnalité… sauf UNE étiquette, qui s'est trompée.
   Touche l'étiquette fausse. Pièges : un prix « ajouté » au lieu d'être multiplié, une erreur de virgule. Partie de 60 s. */
(function (MJ) {
  const { h, pick, shuffle, rand, sound, endScreen } = MJ.U;
  const DUREE = 60;

  const VITRINES = [
    ['Cupcakes', 'cupcakeViolet', 'cupcakes', [1.5, 2, 2.5, 3]],
    ['Cookies', 'cookie', 'cookies', [0.5, 0.8, 1.2, 1.5]],
    ['Croissants', 'croissant', 'croissants', [0.9, 1.1, 1.2, 1.5]],
    ['Fraises', 'fraise', 'kg', [4, 5, 6, 8]],
    ['Parts de gâteau', 'gateau', 'parts', [2.5, 3, 3.5, 4]]
  ];

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      const { prix, nb } = MJ.Prop;
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, n = 0;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche l’étiquette qui n’est pas proportionnelle.');
      const titre = h('div', { class: 'vt-titre' });
      const etal = h('div', { class: 'vt-etal' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage pt-stage vt-board' }, titre, etal,
          h('p', { class: 'vt-aide' }, 'Astuce : trouve le prix d’un article, puis vérifie chaque étiquette.')));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'L’étiquette ratée'),
        h('p', {}, 'Dans la vitrine, le prix est proportionnel au nombre d’articles… mais l’apprenti s’est trompé sur une étiquette !'),
        h('p', {}, `Touche l’étiquette fausse avant que le client ne la voie. Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🏷️ Inspecter la vitrine')));
      root.querySelector('.vt-board').append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function suivant() {
        if (fini) return;
        n++;
        const [nom, img, unite, prixU] = pick(VITRINES);
        const u = pick(prixU);
        const xs = shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, n <= 2 ? 4 : 5).sort((a, b) => a - b);
        const ys = xs.map(x => x * u);
        const i = rand(1, xs.length - 1);
        /* l'erreur : on a ajouté au lieu de multiplier, ou un petit écart */
        const base = xs[0];
        const fausses = [ys[0] + (xs[i] - base), ys[i] + u, ys[i] - u, ys[i] + 1, ys[i] - 1, ys[i] + 0.5].filter(v => v > 0 && Math.abs(v - ys[i]) > 1e-6);
        const faux = pick(fausses);
        const affiche = ys.slice(); affiche[i] = faux;
        q = { i, why: `1 ${unite === 'kg' ? 'kg' : 'article'} coûte ${prix(u)}, donc ${xs[i]} ${unite === 'kg' ? 'kg' : unite} coûtent ${xs[i]} × ${prix(u)} = ${prix(ys[i])}, et non ${prix(faux)}.` };
        titre.innerHTML = `<img src="${art.img[img]}" alt=""><span>${nom}</span>`;
        etal.innerHTML = '';
        xs.forEach((x, k) => etal.append(h('button', { class: 'vt-etiquette', onclick: e => repondre(k, e.currentTarget) },
          h('span', { class: 'vt-qte' }, `${nb(x)} ${unite === 'kg' ? 'kg' : (x > 1 ? unite : unite.replace(/s$/, ''))}`),
          h('span', { class: 'vt-prix' }, prix(affiche[k])))));
      }

      function repondre(k, b) {
        if (fini || !q) return;
        total++;
        const boutons = [...etal.querySelectorAll('button')];
        boutons.forEach(x => { x.disabled = true; });
        boutons[q.i].classList.add('fausse');
        const bon = k === q.i;
        if (bon) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bien vu ! +${gain}</strong> ${q.why}`;
        } else {
          serie = 0; sound('bad'); b.classList.add('juste-mais');
          info.innerHTML = `<strong>Cette étiquette était juste.</strong> ${q.why}`;
        }
        q = null;
        setTimeout(suivant, bon ? 1400 : 2600);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Vitrine inspectée !',
          message: `<strong>${justes}</strong> étiquette${justes > 1 ? 's' : ''} ratée${justes > 1 ? 's' : ''} trouvée${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 8 ? 3 : justes >= 4 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.vitrine = mount;
})(window.MJ);
