/* Mini-jeu « Le brûleur » (4e · proportionnalité et fonctions, partie I : quatrième proportionnelle).
   L'altitude gagnée est proportionnelle à la durée de la flamme. On règle le brûleur pour monter exactement jusqu'à l'anneau.
   Jeu de réflexion : 8 vols sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, sound } = MJ.U;
  const O = '#1f3354', W = 560, H = 330, SOL = 292, HAUT = 70;

  /* a min -> a × k m ; anneau à b × k m */
  function tirer() {
    for (;;) {
      const a = pick([2, 3, 4, 5, 6, 8]), b = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), k = pick([5, 10, 15, 20, 25]);
      if (a !== b && a * k <= 160 && b * k <= 180 && b * k >= 20) return { a, b, k };
    }
  }

  /* z : altitude du ballon, en mètres */
  function scene(E, z, img, { feu = false, essai = null } = {}) {
    const max = E.b * E.k, y = m => SOL - m / max * (SOL - HAUT - 60), X = 300;
    let s = `<rect width="${W}" height="${H}" fill="#bfe6ff"/><path d="M0 ${SOL - 8} Q140 ${SOL - 46} 290 ${SOL - 12} T${W} ${SOL - 18} V${H} H0Z" fill="#8fcf7a" stroke="${O}" stroke-width="3"/><rect y="${SOL}" width="${W}" height="${H - SOL}" fill="#6fb55c"/>`;
    s += `<image href="${img.nuage}" x="26" y="30" width="96" height="70" class="mtg-derive"/><image href="${img.nuage}" x="440" y="110" width="76" height="56" class="mtg-derive"/>`;
    s += `<path d="M150 ${SOL}V${y(max) - 14}" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M140 ${SOL}h20M140 ${y(max)}h20" stroke="${O}" stroke-width="4"/><text x="132" y="${SOL + 6}" text-anchor="end" class="mtg-grad mtg-gros">0 m</text><text x="132" y="${y(max) + 6}" text-anchor="end" class="mtg-grad mtg-gros">${max} m</text>`;
    s += `<path d="M160 ${y(max)}H${X - 60}" stroke="${O}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
    const cy = y(max) - 6;
    s += `<ellipse cx="${X}" cy="${cy}" rx="62" ry="15" fill="none" stroke="${O}" stroke-width="13"/><ellipse cx="${X}" cy="${cy}" rx="62" ry="15" fill="none" stroke="#ffc93c" stroke-width="7"/>`;
    if (essai != null) s += `<text x="${X + 74}" y="${Math.max(28, Math.min(SOL, y(essai)))}" class="mtg-grad mtg-gros" fill="#b3261e">${essai} m</text>`;
    s += MJ.Montg.ballon(X, y(z), .62, MJ.Montg.COULEURS[0], { img: img.mouton }) + (feu ? MJ.Montg.flamme(X, y(z), .62) : '');
    s += `<path d="M${X - 62} ${cy} a62 15 0 0 0 124 0" fill="none" stroke="${O}" stroke-width="13"/><path d="M${X - 62} ${cy} a62 15 0 0 0 124 0" fill="none" stroke="#ffc93c" stroke-width="7"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Un ballon au sol et un anneau à ${max} mètres d’altitude">${s}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Montg; let raf = 0, avant = '';
    const demonte = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mtg-stage', titre: 'Le brûleur', bouton: '🔥 Allumer', titreFin: 'Atterrissage en douceur !', unite: ['anneau atteint', 'anneaux atteints'],
      consigne: 'Règle la durée de la flamme pour monter jusqu’à l’anneau.',
      regles: ['L’altitude gagnée est <strong>proportionnelle</strong> à la durée de la flamme.', 'Utilise l’exemple donné pour trouver combien de minutes il faut, puis lance le ballon. Tu as deux essais.'],
      tour(api) {
        let E; do E = tirer(); while (`${E.a}|${E.b}|${E.k}` === avant); avant = `${E.a}|${E.b}|${E.k}`;
        const but = E.b * E.k; let n = 0, essais = 0, vole = false, fait = false;
        const vue = h('div', { class: 'mtg-scene', html: scene(E, 0, art.img) }), aff = h('b', { class: 'mtg-duree', 'aria-live': 'polite' });
        const montrer = () => { aff.textContent = `${n} min`; };
        const regler = d => { if (fait || vole || api.fini()) return; n = Math.max(0, Math.min(15, n + d)); montrer(); sound('flip'); };
        const rond = (t, d, dit) => h('button', { class: 'mtg-rond', type: 'button', 'aria-label': dit, onclick: () => regler(d) }, t);
        const ok = h('button', { class: 'btn', type: 'button', onclick: lancer }, '🔥 Décoller');
        const boutons = h('div', { class: 'mtg-boutons' }, rond('−', -1, 'Une minute de moins'), aff, rond('+', 1, 'Une minute de plus'), ok);
        function monter(fin, apres) {
          const t0 = performance.now(), duree = 1100;
          (function pas(t) {
            if (!vue.isConnected) return;
            const p = Math.min(1, Math.max(0, (t - t0) / duree)); vue.innerHTML = scene(E, fin * p, art.img, { feu: p < 1 });
            if (p < 1) raf = requestAnimationFrame(pas); else apres();
          })(t0);
        }
        function lancer() {
          if (fait || vole || api.fini()) return;
          if (!n) { api.info.textContent = 'Règle d’abord la durée de la flamme.'; return; }
          vole = true; ok.disabled = true;
          const z = n * E.k, juste = z === but, why = `${E.a * E.k} ÷ ${E.a} = ${E.k} m par minute, et ${but} ÷ ${E.k} = ${E.b} min.`;
          monter(Math.min(z, but * 1.35), () => {
            vole = false; ok.disabled = false;
            if (juste) { fait = true; boutons.remove(); api.bon(why); return api.continuer(); }
            vue.innerHTML = scene(E, Math.min(z, but * 1.35), art.img, { essai: z });
            if (!essais++) return api.essai(`En ${n} min, le ballon monte à ${z} m et non à ${but} m. Combien de mètres gagne-t-il en 1 min ?`);
            fait = true; boutons.remove(); api.faux(why); api.continuer();
          });
        }
        montrer();
        api.stage.replaceChildren(h('div', { class: 'mtg-panneau', html: `${M.tab(['Flamme (min)', E.a, '?'], ['Altitude (m)', E.a * E.k, but])}` }), vue, boutons, M.echo(api));
      }
    });
    return () => { cancelAnimationFrame(raf); demonte(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mtg-bruleur'] = mount;
  mount.tirer = tirer;   // pour les vérifications
})(window.MJ);
