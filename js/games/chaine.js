/* Mini-jeu « La chaîne de montage » (3e · distributivité, parties II à IV).
   Le plan de montage affiche une expression développée réduite (par exemple x² + 5x + 6).
   Des caisses défilent lentement sur le tapis roulant : touche celles dont l’expression est ÉGALE au plan
   ((x + 2)(x + 3), x² + 2x + 3x + 6…) et laisse passer les pièces défectueuses (erreurs classiques :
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
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche les caisses égales au plan de montage.');
      const panneau = h('div', { class: 'ro-plan' });
      const piste = h('div', { class: 'ro-piste' }, h('div', { class: 'ro-tapis' }));
      const stage = h('div', { class: 'stage ro-stage ro-chaine' }, h('div', { class: 'ro-plan-ligne' }, h('img', { class: 'ro-chaine-img', src: art.img.chaine, alt: '' }), panneau), piste);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), stage);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'La chaîne de montage'),
        h('p', {}, 'Le plan de montage affiche une expression développée et réduite. Des caisses défilent sur le tapis roulant.'),
        h('p', {}, 'Touche seulement les caisses dont l’expression est égale au plan (développe et réduis de tête). Laisse passer les pièces défectueuses !'),
        h('p', {}, `Une mauvaise caisse touchée coûte une vie. Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🏭 Lancer la chaîne')));
      stage.append(intro);

      function nouveauPlan() {
        if (!sac.length) sac = shuffle(PLANS);
        plan = sac.pop()();
        // sécurité : chaque écriture est vérifiée par le calcul
        plan.bonnes = plan.bonnes.filter(e => egal(e, plan.cible));
        plan.pieges = plan.pieges.filter(e => !egal(e, plan.cible));
        nbPlan = 0;
        panneau.innerHTML = `<small>Plan de montage</small><strong>${plan.cible}</strong>`;
        panneau.classList.remove('ro-flash'); void panneau.offsetWidth; panneau.classList.add('ro-flash');
      }

      function nouvelleCaisse() {
        const bonne = Math.random() < .5;
        const t = pick(bonne ? plan.bonnes : plan.pieges);
        const el = h('button', { class: 'ro-caisse', type: 'button' }, h('span', {}, t));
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
          b.el.classList.add('ro-ok');
          info.innerHTML = `<strong>Pièce conforme ! +${gain}</strong> ${b.why}`;
        } else {
          serie = 0; fautes++; sound('bad');
          b.el.classList.add('ro-ko');
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔';
          info.innerHTML = `<strong>Pièce défectueuse !</strong> ${b.why}`;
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
            if (b.bonne && !b.fait) { serie = 0; info.innerHTML = `Une pièce conforme est passée… ${b.why}`; }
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
          title: vies <= 0 ? 'Trop de pièces défectueuses !' : 'La chaîne s’arrête !',
          message: `<strong>${justes}</strong> pièce${justes > 1 ? 's' : ''} conforme${justes > 1 ? 's' : ''}, ${fautes} erreur${fautes > 1 ? 's' : ''}.`,
          score, best, stars: justes >= 8 && fautes <= 1 ? 3 : justes >= 4 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => { alive = false; clearInterval(tick); cancelAnimationFrame(raf); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.chaine = mount;
})(window.MJ);
