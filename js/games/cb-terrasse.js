/* Mini-jeu « La terrasse sur commande » (6e · chapitre 16, partie III) : construire un rectangle d'aire ou de périmètre donnés.
   L'élève tire le coin de la terrasse sur le quadrillage (ou règle les deux dimensions). Commandes de plus en plus exigeantes :
   une aire, un périmètre, les deux à la fois, puis le moins de barrière possible ou le plus grand plancher possible.
   Série de 6 commandes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const NX = 10, NY = 8, E = 32;

  function mount(root, { art, scoreId, backHref }) {
    const tous = []; for (let L = 1; L <= NX; L++) for (let l = 1; l <= NY; l++) tous.push([L, l]);
    const A = ([L, l]) => L * l, P = ([L, l]) => 2 * (L + l);
    const COMMANDES = [
      () => { const a = pick([12, 18, 20, 24]); return { t: `Une terrasse d’<strong>aire ${a} m²</strong>.`, ok: r => A(r) === a, vise: { a } }; },
      () => { const p = pick([14, 16, 18, 20, 22]); return { t: `Une terrasse de <strong>périmètre ${p} m</strong>.`, ok: r => P(r) === p, vise: { p } }; },
      () => { const r = pick([[4, 3], [5, 2], [5, 3], [6, 2]]); return { t: `<strong>Aire ${A(r)} m²</strong> et <strong>périmètre ${P(r)} m</strong>.`, ok: s => A(s) === A(r) && P(s) === P(r), vise: { a: A(r), p: P(r) } }; },
      () => { const r = pick([[6, 3], [5, 4], [6, 4], [8, 2], [7, 3], [8, 3]]); return { t: `<strong>Aire ${A(r)} m²</strong> et <strong>périmètre ${P(r)} m</strong>.`, ok: s => A(s) === A(r) && P(s) === P(r), vise: { a: A(r), p: P(r) } }; },
      () => { const [a, L] = pick([[16, 4], [12, 4], [20, 5], [24, 6], [36, 6]]), p = 2 * (L + a / L); return { t: `<strong>Aire ${a} m²</strong>, avec le <strong>moins de barrière possible</strong>.`, ok: s => A(s) === a && P(s) === p, vise: { a }, mieux: `L’aire est bonne, mais il existe un rectangle de ${a} m² avec moins de barrière.`, fin: 'Plus le rectangle ressemble à un carré, plus son périmètre est petit.' }; },
      () => { const [p, m] = pick([[12, 9], [16, 16], [20, 25], [14, 12], [18, 20]]); return { t: `<strong>${p} m de barrière</strong> tout autour, et le <strong>plus grand plancher possible</strong>.`, ok: s => P(s) === p && A(s) === m, vise: { p }, mieux: `Il y a bien ${p} m de barrière, mais on peut avoir un plus grand plancher.`, fin: 'Avec le même périmètre, c’est le rectangle le plus proche du carré qui a la plus grande aire.' }; }
    ];
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cb-stage', serie: 6, titre: 'La terrasse sur commande', bouton: '🔨 Construire !', titreFin: 'Toutes les terrasses sont construites !', unite: ['commande réussie', 'commandes réussies'],
      regles: ['Les habitants commandent des terrasses rectangulaires. <strong>Tire le coin jaune</strong> pour donner la bonne taille.', 'Le <strong>plancher</strong>, c’est l’aire. La <strong>barrière</strong>, c’est le périmètre. Un carreau a 1 m de côté.'],
      tour(api) {
        const C = COMMANDES[num++ % 6]();
        let r = [2, 1], fige = false, essais = 0;
        const plan = h('div', { class: 'cb-plan', tabindex: 0, role: 'application', 'aria-label': 'Quadrillage : les flèches du clavier changent la taille de la terrasse' });
        const mesures = h('output', { class: 'cb-dims', 'aria-live': 'polite' });
        const verdict = h('div', { class: 'cb-verdict' });
        function dessiner(montre) {
          const [L, l] = r, w = L * E, k = l * E;
          let g = '', planches = '', poteaux = '';
          for (let x = 0; x <= NX; x++) g += `M${x * E} 0 V${NY * E} `;
          for (let y = 0; y <= NY; y++) g += `M0 ${y * E} H${NX * E} `;
          for (let y = 0; y < l; y++) for (let x = 0; x < L; x++) planches += `<rect x="${x * E}" y="${y * E}" width="${E}" height="${E}" fill="${(x + y) % 2 ? '#dba55f' : '#ecc48c'}" stroke="#a5713a" stroke-width="1.5"/>`;
          for (let x = 0; x <= L; x++) poteaux += `<circle cx="${x * E}" cy="0" r="5"/><circle cx="${x * E}" cy="${k}" r="5"/>`;
          for (let y = 1; y < l; y++) poteaux += `<circle cx="0" cy="${y * E}" r="5"/><circle cx="${w}" cy="${y * E}" r="5"/>`;
          plan.innerHTML = `<svg viewBox="-12 -12 ${NX * E + 28} ${NY * E + 28}" aria-hidden="true"><rect width="${NX * E}" height="${NY * E}" fill="#b9e09c"/><path d="${g}" stroke="#86b46c" stroke-width="1.5" fill="none"/>${planches}
            <rect width="${w}" height="${k}" fill="none" stroke="#3b2a1a" stroke-width="7"/><rect width="${w}" height="${k}" fill="none" stroke="#c22f2f" stroke-width="3"/><g fill="#fff8e6" stroke="#3b2a1a" stroke-width="2.5">${poteaux}</g>
            ${montre ? '' : `<circle cx="${w}" cy="${k}" r="13" fill="#ffd84a" stroke="#3b2a1a" stroke-width="4"/>`}</svg>`;
          mesures.innerHTML = `<strong>${L} m</strong> sur <strong>${l} m</strong>`;
        }
        const mettre = (L, l) => { if (fige || api.fini()) return; r = [Math.max(1, Math.min(NX, L)), Math.max(1, Math.min(NY, l))]; verdict.innerHTML = ''; dessiner(); };
        const lire = e => { const b = plan.firstChild.getBoundingClientRect(), k = (NX * E + 28) / b.width; mettre(Math.round(((e.clientX - b.left) * k - 12) / E), Math.round(((e.clientY - b.top) * k - 12) / E)); };
        plan.addEventListener('pointerdown', e => {
          if (fige) return;
          e.preventDefault(); plan.focus({ preventScroll: true }); lire(e);
          const up = () => { window.removeEventListener('pointermove', lire); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
          window.addEventListener('pointermove', lire); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
        });
        plan.addEventListener('keydown', e => { const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (d) { e.preventDefault(); mettre(r[0] + d[0], r[1] + d[1]); } });
        const calcul = s => `Aire : ${s[0]} × ${s[1]} = ${A(s)} m². Périmètre : 2 × (${s[0]} + ${s[1]}) = ${P(s)} m.`;
        const bt = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fige || api.fini()) return;
          const ok = C.ok(r), { a, p } = C.vise;
          if (!ok && !essais++) {
            verdict.textContent = `Ta terrasse. ${calcul(r)}`;
            const fa = a != null && A(r) !== a, fp = p != null && P(r) !== p;
            return api.essai(fa && fp ? `Il faut ${a} m² de plancher et ${p} m de barrière.` : fa ? `L’aire doit être ${a} m² : cherche deux nombres dont le produit est ${a}${p != null ? ' (le périmètre est déjà bon)' : ''}.` : fp ? `Le périmètre doit être ${p} m : longueur + largeur = ${p / 2}${a != null ? ' (l’aire est déjà bonne)' : ''}.` : C.mieux);
          }
          if (!ok) r = tous.find(C.ok);
          fige = true; bt.remove(); dessiner(true); verdict.innerHTML = '';
          const m = `${calcul(r)} ${C.fin || ''}`;
          ok ? api.bon(m) : api.faux(m);
          api.continuer();
        } }, 'Livrer !');
        dessiner();
        api.stage.dataset.rep = JSON.stringify(tous.find(C.ok));
        api.stage.replaceChildren(
          h('div', { class: 'cb-ordre', html: `Commande : ${C.t}` }),
          h('div', { class: 'cb-deux cb-chantier' }, plan, h('div', { class: 'cb-panneau' }, h('img', { src: art.img.marteau, alt: '', class: 'cb-outil' }), mesures, bt, verdict)));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cb-terrasse'] = mount;
})(window.MJ);
