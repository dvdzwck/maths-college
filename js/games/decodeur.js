/* Mini-jeu « Le décodeur de signaux » (3e · déterminer une fonction affine à partir de valeurs).
   Une soucoupe envoie un tableau de valeurs codé par une fonction affine : retrouve f(x) = ax + b.
   Toutes les écritures correctes sont acceptées (2x − 1, −1 + 2x, x/2 + 3…).
   Une partie dure 60 s ; chaque signal attend au plus 25 s. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { nb, par, expr, fonction } = MJ.Aff;
  const DUREE = 60, ATTENTE = 25;

  /* Un signal : a, b et les abscisses du tableau, de plus en plus difficile */
  function signal(niveau) {
    const a = pick(niveau === 0 ? [1, 2, 3, 4, 5, -1, -2] : [2, 3, -2, -3, 4, -4, 0.5, -0.5, 1.5]);
    const b = niveau === 0 && Math.random() < .4 ? 0 : pick([-6, -4, -3, -1, 1, 2, 3, 5, 7]);
    let xs;
    if (niveau === 0) xs = [0, 1, 2, 3];
    else if (niveau === 1) { const d = rand(1, 3); xs = [d, d + 1, d + 2, d + 3]; }
    else xs = shuffle([-3, -2, -1, 1, 2, 4, 5, 6]).slice(0, 4).sort((p, q) => p - q);
    if (a % 1 && niveau) xs = xs.map(x => 2 * Math.round(x / 2)).filter((x, i, t) => t.indexOf(x) === i);
    while (xs.length < 4) xs.push(xs[xs.length - 1] + 2);
    return { a, b, xs };
  }

  /* Explication : a = variation de f(x) / variation de x, puis b */
  function pourquoi({ a, b, xs }) {
    const [x1, x2] = xs, y1 = a * x1 + b, y2 = a * x2 + b;
    const ca = x2 - x1 === 1 ? `Quand x augmente de 1, f(x) varie de ${nb(y2 - y1)} : a = ${nb(a)}.`
      : `a = (f(${nb(x2)}) − f(${nb(x1)})) ÷ (${nb(x2)} − ${par(x1)}) = ${nb(y2 - y1)} ÷ ${nb(x2 - x1)} = ${nb(a)}.`;
    const cb = x1 === 0 ? `f(0) = ${nb(b)}, donc b = ${nb(b)}.` : `f(${nb(x1)}) = ${nb(a)} × ${x1 < 0 ? `(${nb(x1)})` : nb(x1)} + b = ${nb(y1)}, donc b = ${nb(b)}.`;
    return `${ca} ${cb} Le signal était f(x) = ${expr(a, b)}.`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, q = null, attente = ATTENTE, fini = false, essais = 0;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Tape la fonction qui code le signal et appuie sur Entrée.');
      const tableau = h('div', { class: 'dec-ecran' });
      const champ = h('input', { class: 'q-trou dec-champ', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Ta fonction', placeholder: 'ax + b' });
      const btn = h('button', { class: 'btn', onclick: () => valider() }, 'Décoder');
      const barre = h('div', { class: 'patience' }, h('span'));
      champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
      const stage = h('div', { class: 'stage e-stage dec-board' },
        h('div', { class: 'dec-haut' }, h('img', { src: art.img.soucoupe, alt: '', class: 'dec-soucoupe' }), tableau),
        h('p', { class: 'dec-question' }, 'f(x) = ', champ, ' ', btn), barre);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)), stage);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le décodeur de signaux'),
        h('p', {}, 'Une soucoupe envoie des tableaux de valeurs. Chaque signal est codé par une fonction affine f(x) = ax + b : à toi de la retrouver.'),
        h('p', {}, 'Astuce : regarde de combien f(x) varie quand x augmente, puis cherche f(0).'),
        h('p', {}, `Tu as ${DUREE} secondes et deux essais par signal.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '📡 Capter les signaux')));
      stage.append(intro);

      function jouer() {
        tick = setInterval(() => {
          temps--; hudT.textContent = `⏱ ${temps} s`;
          attente--; maj();
          if (temps <= 0) return fin();
          if (attente <= 0 && q) { total++; serie = 0; sound('bad'); info.innerHTML = `<strong>Signal perdu !</strong> ${pourquoi(q)}`; suivant(); }
        }, 1000);
        suivant();
      }
      function maj() {
        barre.firstChild.style.width = Math.max(0, attente / ATTENTE * 100) + '%';
        barre.classList.toggle('urgent', attente <= 6);
      }

      function suivant() {
        if (fini) return;
        q = signal(Math.min(2, Math.floor(justes / 3)));
        essais = 0;
        tableau.innerHTML = `<table class="dec-table"><tr><th>x</th>${q.xs.map(x => `<td>${nb(x)}</td>`).join('')}</tr>
          <tr><th>f(x)</th>${q.xs.map(x => `<td>${nb(q.a * x + q.b)}</td>`).join('')}</tr></table>`;
        tableau.classList.remove('dec-flash'); void tableau.offsetWidth; tableau.classList.add('dec-flash');
        champ.value = ''; champ.classList.remove('ok', 'ko'); champ.focus();
        attente = ATTENTE; maj();
      }

      function valider() {
        if (fini || !q || !champ.value.trim()) return;
        const r = fonction(q.a, q.b).check(champ.value);
        if (!r.ok && /Écris une expression/.test(r.msg || '')) { info.textContent = r.msg; return; }
        if (r.ok) {
          total++; serie++; justes++;
          const gain = (essais ? 8 : 15) + Math.min(serie - 1, 5) * 3;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Signal décodé ! +${gain}</strong> f(x) = ${expr(q.a, q.b)}.${serie >= 3 ? ` Série de ${serie} !` : ''}`;
          suivant();
        } else if (essais === 0) {
          essais++; sound('bad'); champ.classList.add('ko');
          info.innerHTML = `<strong>Pas encore.</strong> ${r.msg || 'Vérifie a et b avec deux colonnes du tableau.'} Encore un essai !`;
          champ.select();
        } else {
          total++; serie = 0; sound('bad');
          info.innerHTML = `<strong>Raté.</strong> ${pourquoi(q)}`;
          suivant();
        }
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); q = null;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin de la transmission !',
          message: `<strong>${justes}</strong> signal${justes > 1 ? 'aux' : ''} décodé${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 6 ? 3 : justes >= 3 ? 2 : justes > 0 ? 1 : 0, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.decodeur = mount;
})(window.MJ);
