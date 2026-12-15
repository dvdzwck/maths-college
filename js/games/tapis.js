/* Mini-jeu « Le tapis roulant des commandes » (6e · proportionnalité, partie I : reconnaître).
   Le tarif du jour est affiché (par exemple 2 croissants → 3 €). Des boîtes défilent lentement sur le tapis :
   touche celles dont le prix respecte le même tarif (situation de proportionnalité) et laisse passer les autres.
   Pièges : on a ajouté au lieu de multiplier, un prix fixe ajouté, un prix presque juste. 3 vies, partie de 60 s. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, endScreen } = MJ.U;
  const DUREE = 60, VIES = 3, VITESSE = 55; // px par seconde : défilement lent

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0, raf = 0, alive = true;
    function start() {
      clearInterval(tick); cancelAnimationFrame(raf);
      const { prix } = MJ.Prop;
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false;
      let tarif = null, boites = [], depuis = 0, last = 0, nbTarif = 0;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Touche les boîtes au bon prix.');
      const panneau = h('div', { class: 'tp-panneau' });
      const piste = h('div', { class: 'tp-piste' }, h('div', { class: 'tp-tapis' }));
      const stage = h('div', { class: 'stage pt-stage tp-board' }, panneau, piste);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), stage);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le tapis roulant des commandes'),
        h('p', {}, 'Le tarif du jour est affiché en haut. Les boîtes défilent sur le tapis avec leur prix.'),
        h('p', {}, `Touche seulement les boîtes dont le prix est proportionnel au tarif du jour. Une mauvaise boîte touchée coûte une vie. Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '📦 Lancer le tapis')));
      stage.append(intro);

      function nouveauTarif() {
        const P = pick(art.produits), u = pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), n = rand(2, 4);
        tarif = { P, u, n };
        nbTarif = 0;
        panneau.innerHTML = `<img src="${P.img}" alt=""><div><small>Tarif du jour</small><strong>${n} ${P.des} → ${prix(n * u)}</strong></div>`;
        panneau.classList.remove('tp-flash'); void panneau.offsetWidth; panneau.classList.add('tp-flash');
      }

      function nouvelleBoite() {
        const { P, u, n } = tarif;
        let m; do { m = rand(1, 10); } while (m === n);
        const bonne = Math.random() < .5;
        let p = m * u, why = `${m} × ${prix(u)} = ${prix(m * u)}`;
        if (!bonne) {
          const faux = shuffle([
            n * u + (m - n),                 // on a ajouté m − n au prix
            m * u + pick([1, 2]),            // un prix fixe en plus
            m * u + (u >= 1 ? 0.5 : 0.1) * pick([1, -1]), // presque juste
            (n * u) * m                      // multiplié par le mauvais nombre
          ]).find(v => v > 0 && Math.abs(v - m * u) > 1e-6);
          p = faux;
        }
        const el = h('button', { class: 'tp-boite', type: 'button' },
          h('img', { src: P.img, alt: '' }), h('span', { class: 'tp-qte' }, `${m} ${m > 1 ? P.des : P.un}`), h('span', { class: 'tp-prix' }, prix(p)));
        const b = { el, bonne, x: piste.clientWidth + 10, why: `1 ${P.un} coûte ${prix(u)}, donc ${m} ${m > 1 ? P.des : P.un} : ${why}.`, fait: false };
        el.style.transform = `translateX(${b.x}px)`;
        el.addEventListener('pointerdown', e => { e.preventDefault(); toucher(b); });
        piste.append(el);
        boites.push(b);
        nbTarif++;
      }

      function toucher(b) {
        if (fini || b.fait) return;
        b.fait = true;
        if (b.bonne) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          b.el.classList.add('tp-ok');
          info.innerHTML = `<strong>Bonne boîte ! +${gain}</strong> ${b.why}`;
        } else {
          serie = 0; fautes++; sound('bad');
          b.el.classList.add('tp-ko');
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔';
          info.innerHTML = `<strong>Mauvais prix !</strong> ${b.why}`;
          if (vies <= 0) fin();
        }
      }

      function frame(t) {
        if (!alive || fini) return;
        const dt = Math.min(.05, (t - last) / 1000); last = t;
        depuis += dt;
        const v = VITESSE + Math.min(justes, 12) * 2;
        if (depuis > 150 / v) { depuis = 0; if (nbTarif >= 8) nouveauTarif(); nouvelleBoite(); }
        boites.forEach(b => {
          b.x -= v * dt;
          b.el.style.transform = `translateX(${b.x}px)`;
          if (b.x < -140) {
            b.el.remove();
            if (b.bonne && !b.fait) { serie = 0; info.innerHTML = `Une bonne boîte est passée… ${b.why}`; }
          }
        });
        boites = boites.filter(b => b.x >= -140);
        raf = requestAnimationFrame(frame);
      }

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        nouveauTarif();
        nouvelleBoite();
        raf = requestAnimationFrame(t => { last = t; frame(t); });
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); cancelAnimationFrame(raf);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Trop de mauvaises boîtes !' : 'Le tapis s’arrête !',
          message: `<strong>${justes}</strong> bonne${justes > 1 ? 's' : ''} boîte${justes > 1 ? 's' : ''} attrapée${justes > 1 ? 's' : ''}, ${fautes} erreur${fautes > 1 ? 's' : ''}.`,
          score, best, stars: justes >= 10 && fautes <= 1 ? 3 : justes >= 5 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => { alive = false; clearInterval(tick); cancelAnimationFrame(raf); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.tapis = mount;
})(window.MJ);
