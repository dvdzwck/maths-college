/* Mini-jeu « L'entrepôt des colis » (3e · lire les coordonnées dans un pavé droit).
   Un colis est posé sur un sommet, au milieu d'une arête, au centre d'une face ou au centre du pavé.
   Choisis ses coordonnées parmi quatre étiquettes (les pièges : l'ordre des coordonnées, la moitié oubliée).
   Partie de 60 s. */
(function (MJ) {
  const { h, pick, shuffle, rand, sound, endScreen } = MJ.U;
  const DUREE = 60;

  function emplacements(L, P, H) {
    const S = { A: [0, 0, 0], B: [L, 0, 0], C: [L, P, 0], D: [0, P, 0], E: [0, 0, H], F: [L, 0, H], G: [L, P, H], H: [0, P, H] };
    const mil = (a, b) => S[a].map((x, i) => (x + S[b][i]) / 2);
    const out = [];
    ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach(n => out.push({ txt: `sur le sommet ${n}`, p: S[n] }));
    [['A', 'B'], ['B', 'C'], ['C', 'D'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E'], ['B', 'F'], ['C', 'G'], ['D', 'H'], ['A', 'E']].forEach(([a, b]) => out.push({ txt: `au milieu de l’arête [${a}${b}]`, p: mil(a, b) }));
    [['ABCD', 'A', 'C'], ['EFGH', 'E', 'G'], ['ABFE', 'A', 'F'], ['BCGF', 'B', 'G'], ['DCGH', 'D', 'G'], ['ADHE', 'A', 'H']].forEach(([f, a, b]) => out.push({ txt: `au centre de la face ${f}`, p: mil(a, b) }));
    out.push({ txt: 'au centre du pavé', p: [L / 2, P / 2, H / 2] });
    return out;
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      const { Pave, c3, longueurs } = MJ.Esp;
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, n = 0;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Choisis les coordonnées du colis.');
      const fig = h('div', { class: 'ent-fig' });
      const enonce = h('p', { class: 'ent-enonce' });
      const choix = h('div', { class: 'ent-choix' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage g-stage ent-board' }, h('div', { class: 'ent-haut' }, fig, h('div', { class: 'ent-panneau' }, enonce, choix))));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'L’entrepôt des colis'),
        h('p', {}, 'Les colis sont rangés sur les sommets, au milieu des arêtes ou au centre des faces de l’entrepôt. L’origine est le sommet A et l’unité est 1 m.'),
        h('p', {}, `Trouve les coordonnées de chaque colis. Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '📦 Ouvrir l’entrepôt')));
      root.querySelector('.ent-board').append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function suivant() {
        if (fini) return;
        n++;
        const L = rand(3, 6), P = rand(2, 4), H = n < 3 ? rand(2, 3) : rand(2, 4);
        const pool = emplacements(L, P, H);
        const E = n <= 2 ? pick(pool.slice(0, 7)) : pick(pool);
        const p = E.p;
        const R = Pave({ L, P, H, u: L + P > 9 ? 44 : 52, marge: 32, classe: 'ent-svg' });
        const [x, y] = R.X(...p);
        fig.innerHTML = R.svg(R.aretes() + R.graduations(14) + R.noms(18)
          + `<circle cx="${x}" cy="${y}" r="6" fill="#e8892b" stroke="#fff" stroke-width="2.5"/>`
          + `<image href="${art.img.colis}" x="${x - 22}" y="${y - 32}" width="44" height="29" class="ent-colis"/>`);
        enonce.innerHTML = `<span class="g-donnees">Entrepôt : ${longueurs(L, P, H, 'm')}.<br>Origine A, unité : 1 m.</span>Le colis est <strong>${E.txt}</strong>.`;
        const bon = c3(p);
        const faux = [[p[1], p[0], p[2]], [p[0], p[2], p[1]], [p[2], p[1], p[0]], p.map((c, i) => (c % 1 ? c * 2 : c)), p.map((c, i) => (c === [L, P, H][i] / 2 ? [L, P, H][i] : c)), [p[0], p[1], p[2] === 0 ? H : 0]].map(c3);
        const opts = [bon];
        for (const f of shuffle(faux)) { if (opts.length >= 4) break; if (!opts.includes(f)) opts.push(f); }
        let k = 1; while (opts.length < 4) { const f = c3(p.map((c, i) => (i === k % 3 ? c + 1 : c))); if (!opts.includes(f)) opts.push(f); k++; }
        q = { bon, why: `${E.txt[0].toUpperCase() + E.txt.slice(1)} : ${bon}.` };
        choix.innerHTML = '';
        shuffle(opts).forEach(o => choix.append(h('button', { class: 'ent-btn', onclick: e => repondre(o, e.currentTarget) }, o)));
      }

      function repondre(o, btn) {
        if (fini || !q) return;
        total++;
        choix.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.textContent === q.bon) b.classList.add('bonne'); });
        if (o === q.bon) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bien rangé ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad'); btn.classList.add('mauvaise');
          info.innerHTML = `<strong>Pas ce casier.</strong> ${q.why}`;
        }
        q = null;
        setTimeout(suivant, o === btn.textContent && btn.classList.contains('bonne') ? 500 : 1400);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'L’entrepôt ferme ses portes !',
          message: `<strong>${justes}</strong> colis bien repéré${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 10 ? 3 : justes >= 6 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.entrepot = mount;
})(window.MJ);
