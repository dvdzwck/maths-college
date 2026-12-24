/* Mini-jeu « L'ombre à la bonne taille » (4e · Thalès, partie I).
   La lampe et l'écran sont fixes. On fait glisser la marionnette sur le rail pour que son ombre remplisse exactement le contour dessiné
   sur l'écran, puis on allume : distance de la marionnette / distance de l'écran = hauteur de la marionnette / hauteur de l'ombre.
   Série de 8 scènes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const RAPPORTS = [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5], [3, 5]];

  /* longueurs en dm : D écran, d marionnette (à trouver), hp marionnette, H ombre */
  function tirer([p, q]) {
    const D = pick([8, 10, 12, 15, 16, 20].filter(x => x % q === 0)), m = pick([1, 2, 3].filter(x => q * x <= 12 && p * x > 0));
    return { p, q, D, d: D * p / q, hp: p * m, H: q * m };
  }

  function mount(root, { art, scoreId, backHref }) {
    const O = MJ.Omb, { fmt } = O, INK = O.INK;
    let sac = [], sil = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'om-stage', titre: 'L’ombre à la bonne taille', bouton: '🔦 Première scène', titreFin: 'Quel beau spectacle d’ombres !', unite: ['ombre parfaite', 'ombres parfaites'],
      regles: ['L’ombre doit remplir <strong>exactement</strong> le contour dessiné sur l’écran.', 'Fais glisser la marionnette sur son rail, puis allume la lampe. La marionnette et l’écran sont <strong>parallèles</strong> : pense à Thalès !'],
      tour(api) {
        if (!sac.length) sac = shuffle(RAPPORTS);
        if (!sil.length) sil = shuffle(art.ombres);
        const E = tirer(sac.pop()), S = sil.pop(), petit = innerWidth < 620, W = petit ? 440 : 760, ecran = petit ? 150 : 250, G = petit ? 196 : 256, x0 = 40, X = (W - x0 - ecran) / E.D, xe = x0 + E.D * X, Y = (petit ? 118 : 190) / E.H, fs = petit ? 21 : 19;
        let x = E.d === 1 ? 2 : 1, rates = 0, allume = false, fait = false;
        const zone = h('div', { class: 'om-zone om-salle' }), lecture = h('output', { class: 'om-lecture' });
        const image = (cx, haut, op, cl = '') => { const w = haut * S[1]; return `<image href="${S[0]}" x="${(cx - w / 2).toFixed(1)}" y="${(G - haut).toFixed(1)}" width="${w.toFixed(1)}" height="${haut.toFixed(1)}" opacity="${op}"${cl ? ` class="${cl}"` : ''}/>`; };
        const t = (a, b, s, c = INK, an = 'middle') => `<text x="${a.toFixed(1)}" y="${b.toFixed(1)}" text-anchor="${an}" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="5" class="ob-mes">${s}</text>`;
        const dessin = () => {
          const xm = x0 + x * X, hp = E.hp * Y, haut = E.hp * E.D / x * Y, HH = E.H * Y, xc = (xe + W - 6) / 2;
          let s = `<defs><clipPath id="omEcran"><rect x="${(xe + 2).toFixed(1)}" y="28" width="${(W - xe - 10).toFixed(1)}" height="${G - 28}"/></clipPath></defs><rect width="${W}" height="${G}" fill="${allume ? '#b592c4' : '#8b6b9c'}"/><rect y="${G}" width="${W}" height="78" fill="#b0753f"/><rect x="${xe.toFixed(1)}" y="26" width="${(W - xe - 6).toFixed(1)}" height="${G - 26}" fill="${allume ? '#fff3d0' : '#d9c8b8'}" stroke="${INK}" stroke-width="4"/>`;
          if (allume) s += `<path d="M${x0} ${G} L${xe} ${Math.max(-40, G - haut).toFixed(1)} V${G} Z" fill="#ffe066" opacity=".32"/>`;
          /* contour demandé et ombre obtenue, posés au sol ; ce qui dépasse de l'écran est coupé */
          const ombre = (H, extra) => { const w = H * S[1]; return `<image href="${S[0]}" clip-path="url(#omEcran)" x="${(xc - w / 2).toFixed(1)}" y="${(G - H).toFixed(1)}" width="${w.toFixed(1)}" height="${H.toFixed(1)}" ${extra}/>`; };
          s += `<path d="M${xe.toFixed(1)} ${G - HH} H${W - 8}" stroke="#e03131" stroke-width="3" stroke-dasharray="8 6"/>${ombre(HH, 'opacity=".2"')}`;
          if (allume) s += ombre(haut, `opacity="${fait ? .92 : .8}" class="om-apparait"`);
          s += `<path d="M0 ${G} H${W}" stroke="${INK}" stroke-width="4"/>`;
          for (let i = 0; i <= E.D; i++) s += `<path d="M${(x0 + i * X).toFixed(1)} ${G} v${i % 5 ? 8 : 13}" stroke="${INK}" stroke-width="2.4"/>`;
          if (allume) s += `<path d="M${x0} ${G} L${xe.toFixed(1)} ${(G - haut).toFixed(1)}" stroke="#ffd43b" stroke-width="3.5"/>`;
          s += `${image(xm, hp, 1)}<path d="M${xm.toFixed(1)} ${G} V${(G - hp).toFixed(1)}" stroke="#f2b632" stroke-width="5" stroke-linecap="round"/>`;
          s += `<g class="om-poignee"><circle cx="${xm.toFixed(1)}" cy="${G}" r="30" fill="#000" fill-opacity="0"/><circle cx="${xm.toFixed(1)}" cy="${G}" r="11" fill="#f2b632" stroke="${INK}" stroke-width="3.5"/></g>`;
          s += `<circle cx="${x0}" cy="${G}" r="${allume ? 20 : 12}" fill="#ffd43b" opacity=".5"/><circle cx="${x0}" cy="${G}" r="8" fill="${allume ? '#ffe066' : '#fff'}" stroke="${INK}" stroke-width="3.5"/>`;
          s += t(xm, G - hp - 10, `${E.hp} dm`) + t(xe - 12, G - HH + 7, `${E.H} dm`, '#c92a2a', 'end');
          const fl = (b, y, c) => `<path d="M${x0} ${y} H${b.toFixed(1)} M${x0 + 8} ${y - 5} L${x0} ${y} l8 5 M${(b - 8).toFixed(1)} ${y - 5} L${b.toFixed(1)} ${y} l-8 5" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
          s += fl(xe, G + 52, INK) + t((x0 + xe) / 2, G + 59, `${E.D} dm`);
          zone.innerHTML = `<svg class="om-fig" viewBox="0 0 ${W} ${G + 78}" fill="none" role="img" aria-label="Marionnette de ${E.hp} dm à ${x} dm de la lampe, écran à ${E.D} dm, ombre demandée de ${E.H} dm">${s}</svg>`;
          lecture.innerHTML = `Marionnette à <strong>${x} dm</strong> de la lampe`;
        };
        const placer = v => { if (fait || api.fini()) return; const n = Math.max(1, Math.min(E.D - 1, Math.round(v))); if (n === x && !allume) return; x = n; allume = false; feu.disabled = false; dessin(); };
        zone.addEventListener('pointerdown', e => {
          if (fait) return;
          e.preventDefault();
          const lire = ev => { const r = zone.querySelector('svg').getBoundingClientRect(); placer(((ev.clientX - r.left) / r.width * W - x0) / X); };
          const fin = () => { window.removeEventListener('pointermove', lire); window.removeEventListener('pointerup', fin); window.removeEventListener('pointercancel', fin); };
          lire(e); window.addEventListener('pointermove', lire); window.addEventListener('pointerup', fin); window.addEventListener('pointercancel', fin);
        });
        const moins = h('button', { class: 'btn ghost om-pas', type: 'button', 'aria-label': 'Rapprocher de la lampe', onclick: () => placer(x - 1) }, '◀'), plus = h('button', { class: 'btn ghost om-pas', type: 'button', 'aria-label': 'Éloigner de la lampe', onclick: () => placer(x + 1) }, '▶');
        const feu = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini() || allume) return;
          allume = true; feu.disabled = true;
          const ok = x === E.d, why = `Distance ${MJ.U.frac('?', E.D)} = ${O.val(E.hp, E.H)}, donc ${E.D} × ${E.hp} ÷ ${E.H} = ${E.d} dm.`;
          if (!ok && !rates++) { dessin(); return api.essai(`L’ombre est trop ${x < E.d ? 'grande : éloigne la marionnette de la lampe' : 'petite : rapproche la marionnette de la lampe'}. Cherche ${E.D} × ${E.hp} ÷ ${E.H}.`); }
          fait = true; if (!ok) x = E.d;
          dessin(); barre.remove();
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        } }, '💡 Allumer');
        const barre = h('div', { class: 'om-barre' }, moins, lecture, plus, feu);
        api.info.innerHTML = 'Où placer la marionnette ? Une graduation = 1 dm.';
        dessin();
        api.stage.replaceChildren(h('div', { class: 'om-question', html: `Marionnette : <strong>${E.hp} dm</strong>. Ombre voulue : <strong>${E.H} dm</strong>. Écran à <strong>${E.D} dm</strong> de la lampe.` }), zone, barre);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['om-taille'] = mount;
  Object.assign(MJ.GAMES['om-taille'], { tirer, RAPPORTS });   // pour les vérifications
})(window.MJ);
