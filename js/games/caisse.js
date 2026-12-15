/* Mini-jeu « La caisse du marché » (6e · proportionnalité, partie III : le retour à l'unité).
   Un client achète plusieurs articles au même prix. En deux temps : trouve le prix d'UN article (ou d'un kilo),
   puis le prix de la nouvelle quantité demandée. Quatre tickets à chaque étape. Partie de 60 s. */
(function (MJ) {
  const { h, pick, shuffle, sound, endScreen } = MJ.U;
  const DUREE = 60;

  /* [quantité au pluriel, « 1 » au singulier, image, prix unitaires possibles] */
  const ARTICLES = [
    ['croissants', '1 croissant', 'croissant', [0.9, 1.1, 1.2, 1.5]],
    ['cookies', '1 cookie', 'cookie', [0.5, 0.8, 1.5, 2]],
    ['cupcakes', '1 cupcake', 'cupcakeArc', [2, 2.5, 3, 3.5]],
    ['kg de fraises', '1 kg', 'fraise', [4, 5, 6, 7.5]],
    ['kg de bananes', '1 kg', 'banane', [1.5, 2, 2.5, 3]],
    ['kg de citrons', '1 kg', 'citron', [3, 3.5, 4, 4.5]],
    ['L de limonade', '1 L', 'limonade', [1.5, 2, 2.5, 3]]
  ];

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      const { prix } = MJ.Prop;
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, etape = 1;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Reviens à l’unité, puis calcule.');
      const client = h('div', { class: 'cs-client' });
      const ecran = h('div', { class: 'cs-ecran', 'aria-live': 'polite' });
      const question = h('p', { class: 'cs-question' });
      const choix = h('div', { class: 'cs-choix' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage pt-stage cs-board' },
          h('div', { class: 'cs-haut' }, client, h('div', { class: 'cs-caisse' }, h('img', { src: art.img.caisse, alt: '' }), ecran)),
          question, choix));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'La caisse du marché'),
        h('p', {}, 'Les clients achètent plusieurs articles au même prix, puis changent d’avis !'),
        h('p', {}, `D’abord, trouve le prix d’un seul article (le retour à l’unité), puis le prix de la nouvelle quantité. Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🧾 Ouvrir la caisse')));
      root.querySelector('.cs-board').append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function proposer(bon, faux) {
        const opts = [bon];
        for (const f of shuffle(faux)) { if (opts.length >= 4) break; if (!opts.includes(f) && !/^(−|0 )/.test(f)) opts.push(f); }
        let k = 1; while (opts.length < 4) { const f = prix(parseFloat(bon.replace(',', '.')) + k * 0.5); if (!opts.includes(f)) opts.push(f); k++; }
        choix.innerHTML = '';
        shuffle(opts).forEach(o => choix.append(h('button', { class: 'cs-ticket', onclick: e => repondre(o, e.currentTarget) }, o)));
      }

      function suivant() {
        if (fini) return;
        const [plur, un, img, prixU] = pick(ARTICLES);
        const u = pick(prixU), n = pick([2, 3, 4, 5, 6, 8]), m = pick([3, 5, 7, 9, 10, 12].filter(x => x !== n));
        q = { plur, un, u, n, m };
        etape = 1;
        client.innerHTML = `<div class="cs-panier">${Array.from({ length: Math.min(n, 6) }, () => `<img src="${art.img[img]}" alt="">`).join('')}</div>
          <p class="cs-bulle">« J’ai pris <strong>${n} ${plur}</strong> pour <strong>${prix(n * u)}</strong>. »</p>`;
        ecran.textContent = `${n} → ${prix(n * u)}`;
        question.innerHTML = `Étape 1 : combien coûte <strong>${un}</strong> ?`;
        proposer(prix(u), [prix(n * u * n), prix(n * u - n), prix(u + 1), prix(u * 10), prix(n * u / 2)]);
      }

      function repondre(o, b) {
        if (fini || !q) return;
        const bon = etape === 1 ? prix(q.u) : prix(q.m * q.u);
        choix.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.textContent === bon) x.classList.add('bonne'); });
        total++;
        if (o === bon) {
          serie++; justes++;
          const gain = 8 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Juste ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad'); b.classList.add('mauvaise');
          info.innerHTML = etape === 1
            ? `<strong>Non.</strong> ${maj(q.un)} : ${prix(q.n * q.u)} ÷ ${q.n} = ${prix(q.u)}.`
            : `<strong>Non.</strong> ${q.m} × ${prix(q.u)} = ${prix(q.m * q.u)}.`;
        }
        const ok = o === bon;
        if (etape === 1) {
          setTimeout(() => {
            if (fini || !q) return;
            etape = 2;
            ecran.textContent = `1 → ${prix(q.u)}`;
            client.querySelector('.cs-bulle').innerHTML = `« Finalement, je voudrais <strong>${q.m} ${q.plur}</strong>. »`;
            question.innerHTML = `Étape 2 : combien coûtent <strong>${q.m} ${q.plur}</strong> ?`;
            proposer(prix(q.m * q.u), [prix(q.n * q.u + q.m - q.n), prix(q.m * q.u + q.u), prix(q.m + q.u), prix(q.n * q.u * q.m), prix((q.m - 1) * q.u)]);
          }, ok ? 600 : 1800);
        } else {
          q = null;
          setTimeout(suivant, ok ? 700 : 1900);
        }
      }
      const maj = t => t[0].toUpperCase() + t.slice(1);

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Le marché ferme !',
          message: `<strong>${justes}</strong> bon${justes > 1 ? 's' : ''} ticket${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 12 ? 3 : justes >= 6 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.caisse = mount;
})(window.MJ);
