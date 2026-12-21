/* Mini-jeu « Le courant marin » (3e · distributivité, parties II à IV).
   La carte du plongeur affiche une expression développée réduite (par exemple x² + 5x + 6).
   Des bouteilles à la mer passent lentement dans le courant : touche celles dont l’expression est ÉGALE à la carte
   ((x + 2)(x + 3), x² + 2x + 3x + 6…) et laisse passer les messages trompeurs (erreurs classiques :
   un produit oublié, un signe pas changé, le facteur pas distribué). 3 vies, partie de 60 s. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, endScreen } = MJ.U;
  const { poly, bin, egal } = MJ.Dist;
  const DUREE = 60, VIES = 3, VITESSE = 50; // px par seconde : défilement lent

  /* Un plan : la cible, des écritures égales et des pièges */
  const PLANS = [
    () => { // (x + a)(x + b)
      const a = rand(1, 5), b = rand(1, 5), c = poly(1, a + b, a * b);
      return { cible: c, bonnes: [`(x + ${a})(x + ${b})`, `(x + ${b})(x + ${a})`, `x² + ${a}x + ${b}x + ${a * b}`, `x(x + ${a + b}) + ${a * b}`, `${a * b} + ${a + b}x + x²`],
        pieges: [`x² + ${a * b}`, `x² + ${a + b}x + ${a + b}`, `(x + ${a * b})(x + 1)`, `x² + ${a * b}x + ${a + b}`, `2x + ${a + b}`, `(x + ${a + 1})(x + ${b})`] };
    },
    () => { // k(x + b)
      const k = rand(2, 7), b = rand(1, 9), c = bin(k, k * b);
      return { cible: c, bonnes: [`${k}(x + ${b})`, `(x + ${b}) × ${k}`, `${k}x + ${k} × ${b}`, `${k * b} + ${k}x`, `${k - 1}x + x + ${k * b}`],
        pieges: [`${k}x + ${b}`, `${k}(x + ${k * b})`, `x + ${k * b}`, `${k + 1}(x + ${b})`, `${k}x − ${k * b}`] };
    },
    () => { // opposé et parenthèses
      const a = rand(2, 9), c = bin(-1, a);
      return { cible: c, bonnes: [`−(x − ${a})`, `${a} − x`, `${a + 3} − (x + 3)`, `x − (2x − ${a})`, `−1 × (x − ${a})`],
        pieges: [`−(x + ${a})`, `x − ${a}`, `−x − ${a}`, `${a + 3} − (x − 3)`, `x − (2x + ${a})`] };
    },
    () => { // kx(x + b)
      const k = rand(2, 5), b = rand(1, 6), c = poly(k, k * b, 0);
      return { cible: c, bonnes: [`${k}x(x + ${b})`, `x(${k}x + ${k * b})`, `${k}x × x + ${k}x × ${b}`, `(x + ${b}) × ${k}x`],
        pieges: [`${k}x² + ${b}`, `${k}x(x + ${k * b})`, `${k}x + ${k * b}x`, `${k}x² + ${k * b}`, `${k + b}x²`] };
    },
    () => { // (x − a)(x + a)
      const a = rand(1, 6), c = poly(1, 0, -a * a);
      return { cible: c, bonnes: [`(x − ${a})(x + ${a})`, `(x + ${a})(x − ${a})`, `x² + ${a}x − ${a}x − ${a * a}`, `x² − ${a * a}`],
        pieges: [`x² + ${a * a}`, `(x − ${a})(x − ${a})`, `x² − ${2 * a}x − ${a * a}`, `x² − ${2 * a}`, `(x − ${a * a})(x + 1)`] };
    }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0, raf = 0, alive = true;
    function start() {
      clearInterval(tick); cancelAnimationFrame(raf);
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false;
      let plan = null, caisses = [], depuis = 0, last = 0, nbPlan = 0, sac = [];

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche les bouteilles égales à la carte du plongeur.');
      const panneau = h('div', { class: 'oc-plan' });
      const piste = h('div', { class: 'oc-piste' }, h('div', { class: 'oc-tapis' }));
      const stage = h('div', { class: 'stage oc-stage oc-courant' }, h('div', { class: 'oc-plan-ligne' }, h('img', { class: 'oc-courant-img', src: art.img.plongeur, alt: '' }), panneau), piste);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), stage);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le courant marin'),
        h('p', {}, 'La carte du plongeur affiche une expression développée et réduite. Des bouteilles à la mer passent dans le courant.'),
        h('p', {}, 'Touche seulement les bouteilles dont l’expression est égale à la carte (développe et réduis de tête). Laisse passer les messages trompeurs !'),
        h('p', {}, `Une mauvaise bouteille touchée coûte une vie. Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🌊 Suivre le courant')));
      stage.append(intro);

      function nouveauPlan() {
        if (!sac.length) sac = shuffle(PLANS);
        plan = sac.pop()();
        // sécurité : chaque écriture est vérifiée par le calcul
        plan.bonnes = plan.bonnes.filter(e => egal(e, plan.cible));
        plan.pieges = plan.pieges.filter(e => !egal(e, plan.cible));
        nbPlan = 0;
        panneau.innerHTML = `<small>Carte du plongeur</small><strong>${plan.cible}</strong>`;
        panneau.classList.remove('oc-flash'); void panneau.offsetWidth; panneau.classList.add('oc-flash');
      }

      function nouvelleCaisse() {
        const bonne = Math.random() < .5;
        const t = pick(bonne ? plan.bonnes : plan.pieges);
        const el = h('button', { class: 'oc-caisse oc-bouteille', type: 'button' }, h('span', {}, t));
        const b = { el, bonne, x: piste.clientWidth + 10, fait: false,
          why: bonne ? `${t} = ${plan.cible}.` : `${t} ≠ ${plan.cible} : en développant et en réduisant, on trouve ${MJ.Dist.reduit(t)}.` };
        el.style.transform = `translateX(${b.x}px)`;
        el.addEventListener('pointerdown', e => { e.preventDefault(); toucher(b); });
        piste.append(el);
        caisses.push(b);
        nbPlan++;
      }

      function toucher(b) {
        if (fini || b.fait) return;
        b.fait = true;
        if (b.bonne) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          b.el.classList.add('oc-ok');
          info.innerHTML = `<strong>Bonne bouteille ! +${gain}</strong> ${b.why}`;
        } else {
          serie = 0; fautes++; sound('bad');
          b.el.classList.add('oc-ko');
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔';
          info.innerHTML = `<strong>Message trompeur !</strong> ${b.why}`;
          if (vies <= 0) fin();
        }
      }

      function frame(t) {
        if (!alive || fini) return;
        const dt = Math.min(.05, (t - last) / 1000); last = t;
        depuis += dt;
        const v = VITESSE + Math.min(justes, 12) * 1.5;
        if (depuis > 200 / v) { depuis = 0; if (nbPlan >= 7) nouveauPlan(); nouvelleCaisse(); }
        caisses.forEach(b => {
          b.x -= v * dt;
          b.el.style.transform = `translateX(${b.x}px)`;
          if (b.x < -200) {
            b.el.remove();
            if (b.bonne && !b.fait) { serie = 0; info.innerHTML = `Une bonne bouteille est passée… ${b.why}`; }
          }
        });
        caisses = caisses.filter(b => b.x >= -200);
        raf = requestAnimationFrame(frame);
      }

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        nouveauPlan();
        nouvelleCaisse();
        raf = requestAnimationFrame(t => { last = t; frame(t); });
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); cancelAnimationFrame(raf);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Trop de messages trompeurs !' : 'Le courant s’arrête !',
          message: `<strong>${justes}</strong> bonne${justes > 1 ? 's' : ''} bouteille${justes > 1 ? 's' : ''}, ${fautes} erreur${fautes > 1 ? 's' : ''}.`,
          score, best, stars: justes >= 8 && fautes <= 1 ? 3 : justes >= 4 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => { alive = false; clearInterval(tick); cancelAnimationFrame(raf); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.courant = mount;
})(window.MJ);
