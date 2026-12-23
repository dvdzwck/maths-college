/* Mini-jeu « L'ascenseur de la tour » (5e · relatifs, partie III : sommes algébriques).
   Situation de la leçon : l'ascenseur part d'un étage, monte et descend. L'élève calcule la somme et touche l'étage d'arrivée,
   puis l'ascenseur fait le trajet terme après terme. Les dernières sommes ont des parenthèses à supprimer.
   Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, pick, sound } = MJ.U;
  const HAUT = 9, BAS = -7, K = 1000;                       // étages de la tour

  function partie(n) {
    const nbT = n <= 2 ? 2 : n <= 5 ? 3 : pick([3, 4]);
    for (;;) {
      const L = [rand(-4, 5)]; let e = L[0], ok = e !== 0;
      for (let i = 0; i < nbT && ok; i++) { const t = rand(2, 9) * pick([-1, 1]); e += t; L.push(t); ok = e >= BAS && e <= HAUT; }
      if (!ok || e === L[0] || !L.slice(1).some(t => t < 0) || !L.slice(1).some(t => t > 0)) continue;
      const ops = n > 5 ? L.map((_, i) => (i ? pick(['+', '−']) : '')) : null;
      if (ops && !ops.includes('−')) continue;
      return { L, ops, fin: e };
    }
  }

  const H = 27, W = 330, Y = e => (HAUT - e) * H + 6, HT = (HAUT - BAS + 1) * H + 12;
  function tour(depart, img) {
    const S = MJ.Som;
    let s = `<svg class="jt-tour" viewBox="0 0 ${W} ${HT}" role="group" aria-label="La tour, de l’étage ${BAS} à l’étage ${HAUT}"><rect width="${W}" height="${Y(0) + H}" fill="#ffe0b0"/><rect y="${Y(0) + H}" width="${W}" height="${HT}" fill="#7a5138"/>`;
    for (let e = HAUT; e >= BAS; e--) s += `<g class="jt-etage" data-e="${e}" role="button" tabindex="0" aria-label="Étage ${S.ecr(e * K)}"><rect x="60" y="${Y(e)}" width="${W - 66}" height="${H}" fill="${e < 0 ? '#c9d6d8' : e ? '#fffaf0' : '#ffd34d'}" stroke="#0d2f36" stroke-width="2"/><text class="jt-num" x="48" y="${Y(e) + 20}" text-anchor="end" style="fill:${e < 0 ? '#fff' : '#0d2f36'}">${S.ecr(e * K)}</text>${[190, 230, 270].map(x => `<rect x="${x}" y="${Y(e) + 7}" width="24" height="13" fill="${e < 0 ? '#8fa3a6' : '#9fd8e8'}" stroke="#0d2f36" stroke-width="1.5"/>`).join('')}</g>`;
    return s + `<path d="M0 ${Y(0) + H}H${W}" stroke="#0d2f36" stroke-width="4"/><rect x="92" y="6" width="60" height="${HT - 12}" fill="#0d2f36" opacity=".16" pointer-events="none"/>
      <g class="jt-cabine" transform="translate(0 ${Y(depart)})" pointer-events="none"><rect x="96" y="1" width="52" height="${H - 2}" rx="3" fill="#ff9a3c" stroke="#0d2f36" stroke-width="3"/><image href="${img}" x="104" y="2" width="36" height="${H - 4}"/></g></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    const S = MJ.Som;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'jt-stage', titre: 'L’ascenseur de la tour', bouton: '🛗 Fermer les portes', unite: ['étage trouvé', 'étages trouvés'], titreFin: 'Tout le monde est arrivé !',
      consigne: 'Calcule la somme, puis touche l’étage d’arrivée.',
      regles: ['Le premier nombre est l’étage de <strong>départ</strong>. Ensuite, + fait <strong>monter</strong> et − fait <strong>descendre</strong>.', 'Calcule la somme et touche l’<strong>étage d’arrivée</strong>. Tu as deux essais. À la fin, il faudra d’abord supprimer les parenthèses !'],
      tour(api) {
        n = n % 8 + 1;
        const M = partie(n), LK = M.L.map(x => x * K);
        let fini = false, essais = 0;
        const vue = h('div', { class: 'jt-vue', html: tour(M.L[0], art.joueurs[(n - 1) % art.joueurs.length]) }), cab = vue.querySelector('.jt-cabine');
        const journal = h('div', { class: 'jt-journal', 'aria-live': 'polite' });
        const etages = [...vue.querySelectorAll('.jt-etage')], etage = e => etages.find(x => +x.dataset.e === e);
        const choisir = e => {
          if (fini || api.fini()) return;
          const ok = e === M.fin;
          if (!ok && !essais++) { const { pos, neg } = S.termes(LK); etage(e).classList.add('jt-non'); return api.essai(M.ops ? `Sans parenthèses, la somme s’écrit ${S.nw(S.simple(LK))}.` : `Regroupe : ${S.ecr(S.somme(pos))} pour les termes positifs, ${S.ecr(-S.somme(neg))} à soustraire.`); }
          fini = true; etages.forEach(x => x.classList.remove('jt-non')); etage(e).classList.add(ok ? 'jt-oui' : 'jt-non');
          const etape = (i, x) => {
            if (api.fini()) return;
            if (i === M.L.length) {
              etage(M.fin).classList.add('jt-oui');
              const msg = `${M.ops ? `${S.nw(S.simple(LK))} = ${S.ecr(M.fin * K)}. ` : ''}${S.pourquoiSomme(LK)}`;
              if (ok) api.bon(msg); else api.faux(msg);
              return api.continuer();
            }
            const y = x + M.L[i]; sound('flip');
            journal.append(h('span', { class: `jt-pas-j ${M.L[i] < 0 ? 'jt-moins' : 'jt-plus'}` }, `${S.ecr(x * K)} ${S.signe(M.L[i])} ${Math.abs(M.L[i])} = ${S.ecr(y * K)}`));
            MJ.Arcade.animer(300 + Math.abs(M.L[i]) * 80, t => { const k = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2; cab.setAttribute('transform', `translate(0 ${Y(x + (y - x) * k)})`); }, () => etape(i + 1, y));
          };
          etape(1, M.L[0]);
        };
        etages.forEach(g => { const e = +g.dataset.e; g.addEventListener('click', () => choisir(e)); g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); choisir(e); } }); });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'jt-duo' }, h('div', { class: 'jt-cote' }, h('p', { class: 'jt-etq jt-clair' }, `Départ : étage ${S.ecr(LK[0])}`), h('p', { class: 'jt-calcul', html: M.ops ? S.longue(LK, M.ops) : S.simple(LK) }), journal), vue));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jt-ascenseur'] = mount;
  mount.partie = partie;
})(window.MJ);
