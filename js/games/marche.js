/* Mini-jeu « Le marché galactique » (3e · modéliser et comparer deux offres).
   Chaque marchand propose deux offres, l'une linéaire ou affine, l'autre affine. Les clients arrivent avec une quantité :
   conseille-leur l'offre la moins chère (ou « même prix »). Pour les deux derniers marchands, l'écran graphique
   tombe en panne : il faut calculer. 4 marchands × 3 clients, 3 vies, bonus de rapidité. */
(function (MJ) {
  const { h, pick, shuffle, sound, endScreen } = MJ.U;
  const { nb, expr } = MJ.Aff;
  const VIES = 3, CLIENTS = 3;

  /* [produit, unité, texte A, aA, bA, texte B, aB, bB] : les deux offres coûtent pareil pour une quantité entière */
  const MARCHANDS = [
    ['carburant', 'litres', '5 € le litre', 5, 0, '20 € de frais de pompe puis 3 € le litre', 3, 20],
    ['location de rover', 'heures', '12 € l’heure', 12, 0, '24 € de caution puis 8 € l’heure', 8, 24],
    ['bouteilles d’oxygène', 'bouteilles', '30 € de livraison puis 2 € la bouteille', 2, 30, '5 € la bouteille', 5, 0],
    ['recharge de batteries', 'recharges', '10 € d’adhésion puis 4 € la recharge', 4, 10, '30 € d’adhésion puis 2 € la recharge', 2, 30],
    ['holo-films', 'films', '0,50 € par film', 0.5, 0, '3 € par mois puis 0,20 € par film', 0.2, 3],
    ['repas lyophilisés', 'repas', '6 € de port puis 3 € le repas', 3, 6, '4,50 € le repas', 4.5, 0]
  ];

  function mount(root, { art, scoreId, backHref }) {
    let timer = 0;
    function start() {
      clearTimeout(timer);
      const liste = shuffle(MARCHANDS).slice(0, 4);
      let im = -1, client = 0, vies = VIES, score = 0, justes = 0, total = 0, M = null, x = 0, t0 = 0, actif = false;
      const hudN = h('span', { class: 'pill' }), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES)), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Conseille à chaque client l’offre la moins chère.');
      const offres = h('div', { class: 'mar-offres' });
      const ecran = h('div', { class: 'mar-ecran' });
      const bulle = h('div', { class: 'mar-bulle' });
      const choix = h('div', { class: 'mar-choix' },
        ['A', 'B', '='].map(c => h('button', { class: 'mar-btn mar-' + (c === '=' ? 'eg' : c), 'data-c': c, onclick: () => repondre(c) }, c === '=' ? 'Même prix' : `Offre ${c}`)));
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudN, hudV, hudS)),
        h('div', { class: 'stage e-stage mar-board' },
          h('div', { class: 'mar-haut' }, h('div', { class: 'mar-gauche' }, h('div', { class: 'mar-marchand' }, h('img', { src: art.img.soucoupe, alt: '' }), offres), h('div', { class: 'mar-client' }, h('img', { src: art.img.astronaute2, alt: '' }), bulle), choix), ecran)));

      function marchand() {
        im++; client = 0;
        if (im >= liste.length) return fin();
        const [prod, unite, tA, aA, bA, tB, aB, bB] = liste[im];
        M = { prod, unite, tA, aA, bA, tB, aB, bB, xi: (bB - bA) / (aA - aB), panne: im >= 2 };
        const d = pick([1, 2, Math.ceil(M.xi / 2)]);
        M.xs = shuffle([M.xi, Math.max(1, M.xi - d), M.xi + pick([1, 2, Math.ceil(M.xi / 2)])]);
        offres.innerHTML = `<strong>Marchand n° ${im + 1} : ${prod}</strong><span class="mar-A">Offre A : ${tA}<br><b>A(x) = ${expr(aA, bA)}</b></span><span class="mar-B">Offre B : ${tB}<br><b>B(x) = ${expr(aB, bB)}</b></span>`;
        nouveauClient();
      }

      function graphe() {
        const xmax = M.xi * 2, ymax = Math.max(M.aA * xmax + M.bA, M.aB * xmax + M.bB);
        const pasY = ymax > 60 ? 20 : ymax > 30 ? 10 : ymax > 12 ? 5 : 2, pasX = xmax > 12 ? 5 : xmax > 8 ? 2 : 1;
        const R = MJ.Repere({ xmin: 0, xmax, ymin: 0, ymax: Math.ceil(ymax / pasY) * pasY, ux: 300 / xmax, uy: 220 / (Math.ceil(ymax / pasY) * pasY), sx: pasX, gx: pasX, sy: pasY, gy: pasY, xlabel: M.unite, ylabel: '€', classe: 'mar-svg' });
        return R.svg(R.droite(M.aA, M.bA, { col: '#e5484d', nom: 'A', w: 3.5 }) + R.droite(M.aB, M.bB, { col: '#1d6fa3', nom: 'B', w: 3.5 }) +
          (x <= xmax ? `<line x1="${R.X(x)}" y1="${R.Y(0)}" x2="${R.X(x)}" y2="${R.Y(R.ymax)}" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="5 4"/>` : ''));
      }

      function nouveauClient() {
        if (vies <= 0) return fin();
        if (client >= CLIENTS) return marchand();
        client++; total++;
        hudN.textContent = `Client ${total} / ${liste.length * CLIENTS}`;
        x = M.xs[client - 1];
        bulle.innerHTML = `Il me faut <strong>${nb(x)} ${M.unite}</strong>. Quelle offre est la moins chère ?`;
        ecran.innerHTML = M.panne ? `<div class="mar-panne">📡 Écran en panne !<br><small>Calcule A(${nb(x)}) et B(${nb(x)}).</small></div>` : graphe();
        choix.querySelectorAll('button').forEach(b => { b.disabled = false; b.classList.remove('bonne', 'mauvaise'); });
        actif = true; t0 = performance.now();
      }

      function repondre(c) {
        if (!actif) return;
        actif = false;
        const A = M.aA * x + M.bA, B = M.aB * x + M.bB;
        const bon = Math.abs(A - B) < 1e-9 ? '=' : A < B ? 'A' : 'B';
        choix.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.dataset.c === bon) b.classList.add('bonne'); else if (b.dataset.c === c) b.classList.add('mauvaise'); });
        const why = `A(${nb(x)}) = ${nb(A)} € et B(${nb(x)}) = ${nb(B)} €.`;
        if (c === bon) {
          const gain = 10 + Math.max(0, Math.round(10 - (performance.now() - t0) / 1000));
          score += gain; justes++; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Client satisfait ! +${gain}</strong> ${why}`;
        } else {
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔'; sound('bad');
          info.innerHTML = `<strong>Le client a payé trop cher…</strong> ${why}`;
        }
        if (M.panne) ecran.innerHTML = graphe();
        timer = setTimeout(nouveauClient, c === bon ? 1800 : 3400);
      }

      function fin() {
        actif = false;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Le marché ferme ses portes…' : 'Journée de marché réussie !',
          message: `<strong>${justes}</strong> client${justes > 1 ? 's' : ''} bien conseillé${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 11 ? 3 : justes >= 8 ? 2 : 1, onReplay: start, backHref
        });
      }
      marchand();
    }
    start();
    return () => clearTimeout(timer);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.marche = mount;
})(window.MJ);
