/* Mini-jeu « Le partage du spot » (6e · angles, partie IV : la bissectrice).
   Des plots sont posés tous les 10° autour de O. On touche le plot par où passe la bissectrice [Oz) de l'angle xOy,
   ou, quand [Oz) est tracée, le plot par où passe le second côté [Oy). Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const PAS = 10, RP = 214;
  /* m : moitié de l'angle, en degrés ; sens : côté [Ox) à droite ou à gauche */
  const tirer = type => ({ type, m: type === 'moitie' ? pick([20, 30, 40, 50, 60, 70, 80, 90]) : pick([20, 30, 40, 50, 60, 70, 80]), sens: pick(['d', 'g']) });

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sk-stage', titre: 'Le partage du spot', bouton: '🛹 Partager le spot', titreFin: 'Le spot est bien partagé !', unite: ['partage juste', 'partages justes'],
      consigne: 'Il y a 10° entre deux plots voisins.',
      regles: ['La <strong>bissectrice</strong> d’un angle le partage en deux angles de <strong>même mesure</strong>.', 'Les plots sont posés tous les <strong>10°</strong>. Calcule, compte les plots depuis ' + MJ.Skate.dd('O', 'x') + ', puis touche le bon.'],
      tour(api) {
        const S = MJ.Skate, { it, dd, ang } = S, { INK } = MJ.Angl;
        if (!sac.length) sac = shuffle(['moitie', 'moitie', 'moitie', 'moitie', 'moitie', 'double', 'double', 'double']);
        const E = tirer(sac.pop()), moitie = E.type === 'moitie', bon = (moitie ? E.m : 2 * E.m) / PAS, zone = h('div', { class: 'sk-plan sk-plots' });
        const why = moitie ? `La moitié de ${2 * E.m}° : ${2 * E.m} ÷ 2 = ${E.m}°, soit ${bon} écart${bon > 1 ? 's' : ''} de 10°.${E.m === 90 ? ' La bissectrice d’un angle plat fait deux angles droits.' : ''}` : `${ang('zOy')} = ${ang('xOz')} = ${E.m}°, donc ${ang('xOy')} = 2 × ${E.m} = ${2 * E.m}°.`;
        const indice = moitie ? `Calcule ${2 * E.m} ÷ 2, puis compte les plots de 10 en 10 depuis ${dd('O', 'x')}.` : `Il faut autant de plots de ${it('z')} à ${it('y')} que de ${it('x')} à ${it('z')}.`;
        let essais = 0, fait = false;
        const p = (a, k) => { const t = S.dirRap(a, E.sens) * Math.PI / 180; return [Math.round(k * Math.cos(t) * 10) / 10, Math.round(-k * Math.sin(t) * 10) / 10]; };
        const cote = (a, n, c, w = 6) => { const [x, y] = p(a, 252), [u, v] = p(a, 274); return `<path d="M0 0 L${x} ${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><text x="${u}" y="${v}" dy=".35em" text-anchor="middle" font-size="30" class="cf-nom" fill="${c}">${n}</text>`; };
        const arc = (a, b, r, c) => { const [x1, y1] = p(a, r), [x2, y2] = p(b, r), s = E.sens === 'd' ? 0 : 1; return `<path d="M0 0 L${x1} ${y1} A${r} ${r} 0 0 ${s} ${x2} ${y2} Z" fill="${c}" opacity=".22"/><path d="M${x1} ${y1} A${r} ${r} 0 0 ${s} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="4"/>`; };
        const mesure = (a, r, t, c) => { const [x, y] = p(a, r); return `<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="27" class="cf-mes" fill="${c}">${t}</text>`; };
        function dessiner(rate) {
          let o = '';
          if (fait) o += arc(0, E.m, 92, '#2b8a3e') + arc(E.m, 2 * E.m, 92, '#2b8a3e') + arc(0, 2 * E.m, 82, '#2b8a3e').replace(/opacity=".22"/, 'opacity="0"') + mesure(E.m / 2, 128, `${E.m}°`, '#2b8a3e') + mesure(E.m * 1.5, 128, `${E.m}°`, '#2b8a3e');
          else o += moitie ? arc(0, 2 * E.m, 74, '#c22f1d') + mesure(E.m, 108, `${2 * E.m}°`, '#c22f1d') : arc(0, E.m, 74, '#c22f1d') + mesure(E.m / 2, 114, `${E.m}°`, '#c22f1d');
          o += cote(0, 'x', INK);
          if (moitie || fait) o += cote(2 * E.m, 'y', INK);
          if (!moitie || fait) o += cote(E.m, 'z', '#c22f1d', 7);
          for (let i = 1; i <= 180 / PAS; i++) {
            const [x, y] = p(i * PAS, RP), et = fait && i === bon ? ' sk-ok' : rate === i ? ' sk-ko' : '';
            o += `<g class="sk-plot${et}" ${fait ? '' : `data-n="${i}" role="button" tabindex="0" aria-label="plot ${i}"`}><circle cx="${x}" cy="${y}" r="18" fill="transparent" stroke="none"/><path d="M${x - 11} ${y + 9} L${x} ${y - 13} L${x + 11} ${y + 9} Z"/><path d="M${x - 14} ${y + 10} h28" class="sk-socle"/></g>`;
          }
          o += `<circle r="7" fill="${INK}"/><text x="0" y="34" dy=".35em" text-anchor="middle" font-size="30" class="cf-nom" fill="${INK}">O</text>`;
          if (fait) o += S.rider(art.img.grenouille, S.dirRap(E.m, E.sens), { d0: 250, d1: 176, k: 66 });
          zone.innerHTML = `<svg class="sk-figrap" viewBox="-300 -304 600 368" role="group" aria-label="Des plots tous les 10 degrés autour du point O"><path d="M-240 0 A240 240 0 0 1 240 0 Z" fill="#dfe3ec" stroke="#aab1c4" stroke-width="4"/>${o}</svg>`;
        }
        const lire = e => {
          const g = e.target.closest('[data-n]');
          if (!g || fait || api.fini()) return;
          e.preventDefault();
          const i = +g.dataset.n, ok = i === bon;
          if (!ok && !essais++) { dessiner(i); return api.essai(indice); }
          fait = true; dessiner(ok ? null : i);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        };
        zone.addEventListener('click', lire);
        zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') lire(e); });
        api.stage.replaceChildren(h('div', { class: 'sk-question sk-phrase', html: moitie ? `${ang('xOy')} = ${2 * E.m}°. Touche le plot par où passe sa bissectrice ${dd('O', 'z')}.` : `${dd('O', 'z')} est la bissectrice de ${ang('xOy')} et ${ang('xOz')} = ${E.m}°. Touche le plot par où passe ${dd('O', 'y')}.` }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sk-partage'] = mount;
  MJ.GAMES['sk-partage'].tirer = tirer;   // pour les vérifications
})(window.MJ);
