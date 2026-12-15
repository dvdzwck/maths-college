/* Mini-jeu « La limonade parfaite » (6e · proportionnalité, parties II et III).
   La recette du chef donne a doses de sirop pour b doses d'eau. Une carafe reçoit c doses de sirop :
   verse le bon nombre de doses d'eau pour que la limonade ait exactement le même goût (la même couleur).
   La couleur de la carafe change avec le mélange : trop foncée = trop de sirop, trop pâle = trop d'eau. Partie de 60 s. */
(function (MJ) {
  const { h, pick, rand, sound, endScreen } = MJ.U;
  const DUREE = 60, MAXEAU = 40;

  /* Recettes : [sirop, eau] ; puis on choisit c pour que l'eau soit un nombre entier */
  const RECETTES = [[1, 3], [1, 4], [1, 5], [1, 6], [2, 5], [2, 7], [3, 4], [3, 5], [2, 3]];
  const SIROPS = [['fraise', [232, 74, 95]], ['menthe', [42, 157, 110]], ['citron', [240, 190, 40]], ['grenadine', [200, 30, 60]]];

  /* Couleur du mélange : plus il y a de sirop par rapport à l'eau, plus c'est foncé */
  const couleur = (rgb, sirop, eau) => {
    if (sirop + eau === 0) return '#ffffff';
    const f = Math.min(1, (sirop / (sirop + eau)) * 2.2);
    return `rgb(${rgb.map(c => Math.round(255 - (255 - c) * f)).join(',')})`;
  };

  function carafe(rgb, sirop, eau, total) {
    const H = 170, haut = Math.min(1, (sirop + eau) / total) * H;
    return `<svg viewBox="0 0 160 230" class="lm-svg" aria-hidden="true">
      <defs><clipPath id="lmClip"><path d="M30 40 h100 l-8 170 q-42 10 -84 0 z"/></clipPath></defs>
      <rect x="0" y="${210 - haut}" width="160" height="${haut}" fill="${couleur(rgb, sirop, eau)}" clip-path="url(#lmClip)"/>
      <path d="M30 40 h100 l-8 170 q-42 10 -84 0 z" fill="none" stroke="#5a2e1b" stroke-width="6" stroke-linejoin="round"/>
      <path d="M130 60 q26 6 22 40 q-4 30 -26 34" fill="none" stroke="#5a2e1b" stroke-width="6"/>
      <path d="M44 60 v120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    </svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      const { nb } = MJ.Prop;
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, eau = 0, n = 0;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Verse la bonne quantité d’eau.');
      const recette = h('div', { class: 'lm-recette' });
      const verre = h('div', { class: 'lm-verre' });
      const modele = h('div', { class: 'lm-modele' });
      const compteur = h('div', { class: 'lm-compteur' });
      const goutte = (d, t) => h('button', { class: 'lm-btn', type: 'button', onclick: () => verser(d) }, t);
      const btn = h('button', { class: 'btn', onclick: () => servir() }, '🍋 Servir');
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage pt-stage lm-board' },
          recette,
          h('div', { class: 'lm-milieu' }, h('div', { class: 'lm-col' }, h('small', {}, 'Goût du chef'), modele), h('div', { class: 'lm-col' }, h('small', {}, 'Ta carafe'), verre)),
          compteur,
          h('div', { class: 'lm-boutons' }, goutte(-1, '− 1'), goutte(1, '+ 1 dose d’eau'), goutte(5, '+ 5')),
          h('div', { class: 'row lm-row' }, btn)));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'La limonade parfaite'),
        h('p', {}, 'Le chef a sa recette : tant de doses de sirop pour tant de doses d’eau. Dans chaque carafe, on a déjà versé du sirop.'),
        h('p', {}, `Ajoute le nombre de doses d’eau qui donne exactement le même goût. Regarde la couleur, mais calcule ! Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🥤 Préparer')));
      root.querySelector('.lm-board').append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function dessiner() {
        verre.innerHTML = carafe(q.rgb, q.c, eau, q.c + q.rep + 6);
        compteur.innerHTML = `<span class="lm-sirop">${q.c} dose${q.c > 1 ? 's' : ''} de sirop</span> + <strong>${eau}</strong> dose${eau > 1 ? 's' : ''} d’eau`;
      }

      function suivant() {
        if (fini) return;
        n++;
        const [a, b] = n <= 2 ? pick(RECETTES.slice(0, 4)) : pick(RECETTES);
        let c; do { c = a * rand(2, 5); } while (c === a || c * b / a > MAXEAU - 4);
        const [nom, rgb] = pick(SIROPS);
        q = { a, b, c, rep: c * b / a, rgb, nom };
        eau = 0;
        recette.innerHTML = `<img src="${art.img.limonade}" alt="" class="lm-img"><div><small>Recette du chef</small><strong>${a} dose${a > 1 ? 's' : ''} de sirop de ${nom}</strong> pour <strong>${b} doses d’eau</strong></div>`;
        modele.innerHTML = carafe(rgb, a, b, a + b);
        dessiner();
        btn.disabled = false;
      }

      function verser(d) {
        if (fini || !q) return;
        eau = Math.max(0, Math.min(MAXEAU, eau + d));
        sound('pop');
        dessiner();
      }

      function servir() {
        if (fini || !q) return;
        total++;
        btn.disabled = true;
        const why = `${q.c} doses de sirop, c’est ${nb(q.c / q.a)} fois ${q.a} : il faut ${nb(q.c / q.a)} × ${q.b} = ${nb(q.rep)} doses d’eau.`;
        const bon = eau === q.rep;
        if (bon) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Délicieux ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad');
          const piege = eau === q.c + q.b - q.a ? ' Piège : on n’ajoute pas le même nombre !' : '';
          info.innerHTML = `<strong>${eau < q.rep ? 'Trop sucré !' : 'Trop d’eau !'}</strong>${piege} ${why}`;
          eau = q.rep; dessiner();
        }
        q = null;
        setTimeout(suivant, bon ? 800 : 2600);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Le stand de limonade ferme !',
          message: `<strong>${justes}</strong> carafe${justes > 1 ? 's' : ''} parfaite${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 7 ? 3 : justes >= 4 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.limonade = mount;
})(window.MJ);
