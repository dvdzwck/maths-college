/* Mini-jeu « Le téléporteur » (3e · images et antécédents).
   Des astronautes entrent dans le téléporteur réglé sur une fonction f. Calcule le numéro de sortie (l'image),
   ou retrouve le numéro d'entrée (l'antécédent) quand la machine fonctionne à l'envers.
   Partie de 90 s ; chaque voyageur attend au plus 20 s. La fonction change tous les 4 voyageurs. */
(function (MJ) {
  const { h, pick, sound, endScreen } = MJ.U;
  const { nb, par, expr, valeur, proche } = MJ.Aff;
  const DUREE = 90, ATTENTE = 20;

  function nouvelleFonction(niveau) {
    const a = pick(niveau < 2 ? [2, 3, 4, 5, -2] : [2, 3, -2, -3, 4, -4, 0.5, 1.5]);
    const b = niveau === 0 ? 0 : pick([-5, -3, -1, 1, 2, 4, 6]);
    return { a, b };
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, F = null, nbF = 0, q = null, attente = ATTENTE, fini = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Tape le numéro de sortie et appuie sur Entrée.');
      const machine = h('div', { class: 'tel-machine' });
      const entree = h('div', { class: 'tel-capsule tel-in' });
      const sortie = h('div', { class: 'tel-capsule tel-out' });
      const question = h('p', { class: 'tel-question' });
      const champ = h('input', { class: 'q-trou tel-champ', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Ta réponse', size: 6 });
      const btn = h('button', { class: 'btn', onclick: () => valider() }, 'Téléporter');
      const barre = h('div', { class: 'patience' }, h('span'));
      champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });

      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage e-stage tel-board' },
          h('div', { class: 'tel-ligne' }, h('div', { class: 'tel-quai' }, h('img', { src: art.img.astronaute2, alt: '', class: 'tel-astro' }), entree), machine, h('div', { class: 'tel-quai' }, sortie, h('img', { src: art.img.astronaute, alt: '', class: 'tel-astro' }))),
          question, h('div', { class: 'tel-saisie' }, champ, btn), barre));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le téléporteur'),
        h('p', {}, 'Le téléporteur transforme le numéro x de chaque astronaute en f(x). Calcule le numéro de sortie, ou retrouve celui d’entrée quand la machine marche à l’envers.'),
        h('p', {}, `Tu as ${DUREE} secondes. Les bonnes réponses à la suite rapportent des bonus.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🚀 Démarrer')));
      root.querySelector('.tel-board').append(intro);

      function jouer() {
        tick = setInterval(() => {
          temps--; hudT.textContent = `⏱ ${temps} s`;
          attente--; maj();
          if (temps <= 0) return fin();
          if (attente <= 0 && q) { total++; serie = 0; sound('bad'); info.innerHTML = `<strong>Trop tard !</strong> ${q.why}`; suivant(); }
        }, 1000);
        suivant();
      }
      function maj() {
        barre.firstChild.style.width = Math.max(0, attente / ATTENTE * 100) + '%';
        barre.classList.toggle('urgent', attente <= 5);
      }

      function suivant() {
        if (fini) return;
        if (!F || nbF >= 4) { F = nouvelleFonction(Math.min(2, Math.floor(total / 4))); nbF = 0; machine.classList.remove('tel-flash'); void machine.offsetWidth; machine.classList.add('tel-flash'); }
        nbF++;
        machine.innerHTML = `<small>Réglage</small><strong>f(x) = ${expr(F.a, F.b)}</strong>`;
        const x = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 10]), y = F.a * x + F.b;
        const envers = total >= 2 && Math.random() < .4;
        const calc = `f(${nb(x)}) = ${nb(F.a)} × ${par(x)}${F.b ? ` ${F.b < 0 ? '−' : '+'} ${nb(Math.abs(F.b))}` : ''} = ${nb(y)}`;
        if (!envers) {
          q = { rep: y, why: `${calc}.` };
          entree.textContent = nb(x); sortie.textContent = '?';
          question.innerHTML = `Quelle est l’<strong>image</strong> de ${nb(x)} ? f(${nb(x)}) = `;
        } else {
          q = { rep: x, why: `${expr(F.a, F.b)} = ${nb(y)} donne x = ${nb(x)}. Vérification : ${calc}.` };
          entree.textContent = '?'; sortie.textContent = nb(y);
          question.innerHTML = `Machine à l’envers ! Quel est l’<strong>antécédent</strong> de ${nb(y)} ? x = `;
        }
        question.append(champ);
        champ.value = ''; champ.classList.remove('ok', 'ko'); champ.focus();
        attente = ATTENTE; maj();
      }

      function valider() {
        if (fini || !q || !champ.value.trim()) return;
        const v = valeur(champ.value);
        if (v == null) { info.textContent = 'Tape un nombre (par exemple −3 ou 2,5).'; return; }
        total++;
        if (proche(v, q.rep)) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Téléportation réussie ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
          entree.classList.remove('tel-zap'); void entree.offsetWidth; entree.classList.add('tel-zap');
        } else {
          serie = 0; sound('bad');
          info.innerHTML = `<strong>Erreur de téléportation.</strong> ${q.why}`;
        }
        suivant();
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); q = null;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin du service de téléportation !',
          message: `<strong>${justes}</strong> astronaute${justes > 1 ? 's' : ''} téléporté${justes > 1 ? 's' : ''} sans erreur sur ${total}.`,
          score, best, stars: justes >= 14 ? 3 : justes >= 8 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.teleporteur = mount;
})(window.MJ);
