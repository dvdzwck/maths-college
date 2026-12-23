/* Mini-jeu « L'escalier de glace » (5e · nombres relatifs, partie III : ranger).
   Cinq blocs de glace portent des nombres : l'élève les touche dans l'ordre demandé. Chaque bloc devient une marche dont la hauteur
   est celle du nombre, au-dessus ou au-dessous du niveau de la mer, et Flocon avance. Série de 6 escaliers, une erreur permise. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr, pourquoiComp } = MJ.Rel;
  const NB = 5;

  function epreuve() {
    const a = rand(2, 5), d = rand(2, 8);
    const L = pick([
      [-a * 1000, -(a + 2) * 1000, a * 1000, 0, -1000, (a + 2) * 1000],
      [-a * 1000 - 500, -a * 1000, a * 1000 + 500, -500, 1000, -(a + 1) * 1000],
      [-a * 1000 - d * 100, -a * 1000 - (d + 1) * 100, -a * 1000 - d * 10, 0, a * 1000, 1500],
      [-500, -5000, 50, -50, 500, 5000],                                             // fiche, exercice 8
      [-a * 1000, a * 1000, -a * 1000 - 500, a * 1000 - 500, -1000, 0]
    ]);
    return shuffle([...new Set(L)]).slice(0, NB);
  }

  /* Les marches : hauteur proportionnelle au nombre, avec un minimum pour que deux nombres proches se distinguent */
  function dessin(art, S, n, cr) {
    const W = 600, H = 290, y0 = 150, dx = 104, x0 = 40, k = 92 / Math.max(...S.map(m => Math.abs(m)), 1), T = S.map(m => y0 - m * k);
    let s = `<svg class="bq-marches" viewBox="0 0 ${W} ${H}" role="img" aria-label="Escalier de glace, ${n} marche${n > 1 ? 's' : ''} sur ${NB}"><rect width="${W}" height="${y0}" fill="#d9f2ff"/><rect y="${y0}" width="${W}" height="${H - y0}" fill="#3a93cf"/>`;
    for (let i = 0; i < NB; i++) {
      const x = x0 + i * dx;
      if (i < n) s += `<rect x="${x}" y="${T[i]}" width="${dx}" height="${H - 8 - T[i]}" fill="${S[i] < 0 ? '#9fd6f3' : '#f4fbff'}" stroke="#12304f" stroke-width="4"/><text class="bq-num bq-gros" x="${x + dx / 2}" y="${H - 18}" text-anchor="middle">${ecr(S[i])}</text>`;
      else s += `<rect x="${x + 6}" y="${H - 50}" width="${dx - 12}" height="42" rx="8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/><text class="bq-num bq-blanc" x="${x + dx / 2}" y="${H - 22}" text-anchor="middle">${i + 1}</text>`;
    }
    for (let i = 1; i < n; i++) s += `<circle cx="${x0 + i * dx}" cy="${H - 25}" r="13" fill="#ffd84a" stroke="#12304f" stroke-width="3"/><text class="bq-num bq-comp" x="${x0 + i * dx}" y="${H - 18}" text-anchor="middle">${cr ? '&lt;' : '&gt;'}</text>`;   // par-dessus les marches
    s += `<path d="M0 ${y0}H${W}" stroke="#fff" stroke-width="3" stroke-dasharray="12 7"/><text class="bq-num" x="${W - 8}" y="${y0 - 6}" text-anchor="end">0</text>`;
    if (n) s += `<image href="${art.img.flocon}" x="${x0 + (n - 1) * dx + dx / 2 - 22}" y="${T[n - 1] - 56}" width="44" height="58"/>`;
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let manche = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'bq-stage', titre: 'L’escalier de glace', bouton: '🧊 Construire', unite: ['escalier réussi', 'escaliers réussis'], titreFin: 'Tous les escaliers tiennent debout !',
      regles: ['Touche les blocs de glace <strong>dans l’ordre demandé</strong> : chaque bloc devient une marche, au-dessus ou au-dessous du niveau de la mer.', 'Attention au sens : croissant ou décroissant. Une erreur est permise par escalier, pas deux.'],
      tour(api) {
        const cr = manche++ % 2 === 0, B = epreuve(), S = B.slice().sort((x, y) => (cr ? x - y : y - x));
        let n = 0, erreurs = 0, fini = false;
        api.info.textContent = `Touche d’abord le plus ${cr ? 'petit' : 'grand'} nombre.`;
        const zone = h('div', { class: 'bq-escalier' }), pile = h('div', { class: 'bq-blocs' });
        const dessine = () => { zone.innerHTML = dessin(art, S, n, cr); };
        const ligne = `${S.map(m => ecr(m)).join(cr ? ' &lt; ' : ' &gt; ')}.`;
        const fin = ok => { fini = true; n = NB; dessine(); pile.remove(); if (ok) api.bon(ligne); else api.faux(`L’ordre était : ${ligne}`); api.continuer(); };
        shuffle(B).forEach(m => {
          const b = h('button', { class: 'bq-bloc', type: 'button' }, ecr(m));
          b.addEventListener('click', () => {
            if (fini || api.fini()) return;
            if (m === S[n]) { n++; b.remove(); sound('flip'); dessine(); if (n === NB) fin(true); return; }
            b.classList.remove('bq-ko'); void b.offsetWidth; b.classList.add('bq-ko');
            if (erreurs++) return fin(false);
            const autre = S[n];
            api.essai(`${pourquoiComp(Math.min(m, autre), Math.max(m, autre))} Il reste un nombre plus ${cr ? 'petit' : 'grand'} que ${ecr(m)}.`);
          });
          pile.append(b);
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Range les blocs'), h('strong', {}, cr ? 'Ordre croissant ↗' : 'Ordre décroissant ↘')), pile, zone);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bq-escalier'] = mount;
  MJ.GAMES['bq-escalier'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
